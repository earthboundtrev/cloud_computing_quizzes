/**
 * Spaced-repetition review schedule (#75). window.CloudCramSrs
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.CloudCramSrs = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var STORAGE_KEY = 'cloudcram_srs_v1';
  var LOCK_NAME = 'cloudcram_srs_v1';
  var STATE_VERSION = 1;
  var STEP_INTERVALS = [1, 3, 7, 14, 30];
  var MASTERED_CHECK_MIN = 60;
  var MASTERED_CHECK_MAX = 90;
  var REVIEW_SESSION_CAP = 15;
  var REVIEW_SESSION_CAP_SMALL = 10;
  var MIXED_CAP_RATIO = 0.3;
  var MAX_SRS_BLOB_CHARS = 512 * 1024;
  var MAX_SRS_ITEMS = 15000;
  var MAX_SRS_MASTERED_KEYS = 15000;
  var MAX_REV = 10000000;
  var ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  var QKEY_RE = /^[a-z0-9_]+:[a-z0-9_-]+$/;
  var QUIZ_ID_RE = /^[a-z0-9_]+$/;

  var deps = {
    _localStorage: null,
    getLocalStorage: function () {
      if (deps._localStorage) return deps._localStorage;
      return typeof localStorage !== 'undefined' ? localStorage : null;
    },
    now: function () {
      return Date.now();
    },
    locks: typeof navigator !== 'undefined' ? navigator.locks : null,
    storageEventTarget: typeof window !== 'undefined' ? window : null,
    retiredMap: null,
    fetchRetired: true,
    storagePersist: typeof navigator !== 'undefined' && navigator.storage ? navigator.storage : null
  };

  var uiListeners = [];
  var midnightTimer = null;
  var peerSrsRaw = null;
  var peerBroadcastRaw = null;
  var srsBroadcast = null;
  var MAX_WRITE_VERIFY_ATTEMPTS = 8;
  var WRITE_PEER_WAIT_MS = 60;
  var WRITE_ACK_WAIT_MS = 50;
  var BROADCAST_CHANNEL_NAME = 'cloudcram_srs_v1';
  var latestSeenWriteSeq = 0;
  var pendingWriteAcks = Object.create(null);
  var pendingAckOrder = [];
  var MAX_PENDING_ACKS = 64;
  var MAX_BC_ENVELOPE_CHARS = 512;
  var ACK_TOKEN_RE = /^[rw]-\d{1,12}-\d{1,3}$/;
  var writeQueue = Promise.resolve();
  var coalescedRecords = [];
  var coalesceFlushScheduled = false;
  var peerWriteSeen = false;
  var bcPeerRisk = false;
  var FLUSH_CAP_MS = 150;
  var sessionClearedCounter = 0;
  var persistRequested = false;
  var reviewListeners = [];
  var memoryState = null;
  var QUOTA_SHOW_KEY = 'cloudcram_srs_quota_show';
  var emittedReviewEventIds = Object.create(null);
  var cachedKnownQuizIds = null;
  /** @type {'ready'|'failed'|'skipped'|null} */
  var lastRetiredFetchOutcome = null;

  function qKey(quizId, questionId) {
    return String(quizId) + ':' + String(questionId);
  }

  function questionIdFromStorageKey(k) {
    var colon = String(k).indexOf(':');
    return colon >= 0 ? k.slice(colon + 1) : String(k);
  }

  function isRetiredOrReplaceQid(qid) {
    var map = getRetiredMap();
    if (!map) return false;
    if (map.retired && map.retired[qid]) return true;
    if (map.replace && map.replace[qid]) return true;
    return false;
  }

  function promoteMasteredDestItem(state, destKey) {
    if (!state.mastered[destKey]) return;
    var it = state.items[destKey];
    if (!it || it.phase !== 'ladder') return;
    var today = todayStr(new Date(deps.now()));
    it.phase = 'mastered_check';
    it.step = STEP_INTERVALS.length;
    it.due = scheduleMasteredCheck(today, getExamDate(), destKey);
    it.rev = (it.rev || 0) + 1;
    state.items[destKey] = it;
  }

  function ensureMasteredDestinationsConsistent(state) {
    if (!state || !state.mastered) return;
    Object.keys(state.mastered).forEach(function (k) {
      if (state.mastered[k] !== true) return;
      promoteMasteredDestItem(state, k);
    });
  }

  function applyReplacedMasteredMigrations(state, peerStates) {
    if (!deps.retiredMap || !peerStates || !peerStates.length) return;
    var map = getRetiredMap();
    state.mastered = state.mastered || Object.create(null);
    for (var p = 0; p < peerStates.length; p++) {
      var raw = peerStates[p];
      if (!raw || !raw.mastered || typeof raw.mastered !== 'object') continue;
      Object.keys(raw.mastered).forEach(function (k) {
        if (raw.mastered[k] !== true) return;
        var qid = questionIdFromStorageKey(k);
        var dest = map.replace[qid];
        if (!dest) return;
        var colon = String(k).indexOf(':');
        if (colon <= 0) return;
        var destKey = qKey(k.slice(0, colon), dest);
        state.mastered[destKey] = true;
        promoteMasteredDestItem(state, destKey);
      });
    }
  }

  function rootGlobal() {
    if (typeof globalThis !== 'undefined') return globalThis;
    if (typeof window !== 'undefined') return window;
    return null;
  }

  function todayStr(d) {
    var g = rootGlobal();
    if (g && g.CloudCramGame && g.CloudCramGame.todayStr) {
      return g.CloudCramGame.todayStr(d || new Date(deps.now()));
    }
    d = d || new Date(deps.now());
    return (
      d.getFullYear() +
      '-' +
      String(d.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(d.getDate()).padStart(2, '0')
    );
  }

  function parseDateStr(s) {
    var p = String(s).split('-');
    return new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
  }

  function addDaysStr(dateStr, n) {
    var d = parseDateStr(dateStr);
    d.setDate(d.getDate() + n);
    return todayStr(d);
  }

  function compareDateStr(a, b) {
    if (a === b) return 0;
    return a < b ? -1 : 1;
  }

  function defaultState() {
    return {
      v: STATE_VERSION,
      items: Object.create(null),
      mastered: Object.create(null),
      tombstones: Object.create(null),
      migratedAt: null,
      lastSeenDate: null,
      writeSeq: 0
    };
  }

  function getKnownQuizIds() {
    if (deps.knownQuizIds) return deps.knownQuizIds;
    if (cachedKnownQuizIds) return cachedKnownQuizIds;
    var g = rootGlobal();
    if (g && g.QUIZ_CONFIG) {
      cachedKnownQuizIds = Object.create(null);
      for (var i = 0; i < g.QUIZ_CONFIG.length; i++) {
        cachedKnownQuizIds[g.QUIZ_CONFIG[i].id] = true;
      }
      return cachedKnownQuizIds;
    }
    if (typeof require !== 'undefined') {
      try {
        var vm = require('vm');
        var fs = require('fs');
        var pathMod = require('path');
        var src = fs.readFileSync(pathMod.join(__dirname, 'quiz-config.js'), 'utf8');
        var sandbox = { window: { QUIZ_CONFIG: [] }, QUIZ_CONFIG: [] };
        vm.runInNewContext(src + ';QUIZ_CONFIG=window.QUIZ_CONFIG;', sandbox);
        var list = sandbox.QUIZ_CONFIG || sandbox.window.QUIZ_CONFIG;
        if (list && list.length) {
          cachedKnownQuizIds = Object.create(null);
          for (var j = 0; j < list.length; j++) {
            cachedKnownQuizIds[list[j].id] = true;
          }
          return cachedKnownQuizIds;
        }
      } catch (eLoad) {}
    }
    return null;
  }

  function isKnownQuizId(quizId) {
    var known = getKnownQuizIds();
    if (!known) return true;
    return !!known[quizId];
  }

  function isReservedKeyName(key) {
    var g = rootGlobal();
    if (g && g.CloudCramReservedKeyNames && typeof g.CloudCramReservedKeyNames.isReservedKeyName === 'function') {
      return g.CloudCramReservedKeyNames.isReservedKeyName(key);
    }
    try {
      var api = require('./reserved-key-names.js');
      if (api && typeof api.isReservedKeyName === 'function') {
        return api.isReservedKeyName(key);
      }
    } catch (e0) {}
    return key === '__proto__' || key === 'constructor' || key === 'prototype';
  }

  function isValidIsoDate(s) {
    return typeof s === 'string' && ISO_DATE_RE.test(s);
  }

  function isValidScheduleQKey(key) {
    if (typeof key !== 'string' || !QKEY_RE.test(key)) return false;
    if (isReservedKeyName(key)) return false;
    var colon = key.indexOf(':');
    if (colon <= 0) return false;
    var quizId = key.slice(0, colon);
    var qid = key.slice(colon + 1);
    if (!QUIZ_ID_RE.test(quizId) || isReservedKeyName(quizId)) return false;
    if (!qid || isReservedKeyName(qid)) return false;
    if (!isKnownQuizId(quizId)) return false;
    return true;
  }

  function noteDeletion(state, key, rev) {
    if (!state.tombstones) state.tombstones = Object.create(null);
    var r = parseInt(rev, 10) || 0;
    state.tombstones[key] = Math.max(state.tombstones[key] || 0, r);
  }

  function applyTombstonesToItems(state) {
    if (!state.tombstones) return;
    Object.keys(state.tombstones).forEach(function (k) {
      var tr = state.tombstones[k];
      var it = state.items[k];
      if (it && (it.rev || 0) <= tr) delete state.items[k];
    });
  }

  function mergeTombstones(out, other) {
    out.tombstones = out.tombstones || Object.create(null);
    var ot = (other && other.tombstones) || Object.create(null);
    Object.keys(ot).forEach(function (k) {
      if (!isValidScheduleQKey(k)) return;
      var tr = parseInt(ot[k], 10);
      if (!isFinite(tr) || tr < 0 || tr > MAX_REV) return;
      out.tombstones[k] = Math.max(out.tombstones[k] || 0, tr);
    });
  }

  function clampMasteredCheckDue(due, examDate, today) {
    if (!due || !isValidIsoDate(due)) return due;
    today = today || todayStr(new Date(deps.now()));
    if (examDate && isValidIsoDate(examDate)) {
      var examVsToday = compareDateStr(examDate, today);
      if (examVsToday < 0) {
        /* past exam: ignore exam date; keep normal mastered-check schedule */
      } else if (examVsToday === 0) {
        due = today;
      } else {
        var beforeExam = addDaysStr(examDate, -1);
        var cap = compareDateStr(beforeExam, today) < 0 ? today : beforeExam;
        if (compareDateStr(due, cap) > 0) due = cap;
      }
    }
    if (compareDateStr(due, today) < 0) due = today;
    return due;
  }

  function applyExamDateToState(state, opts) {
    opts = opts || {};
    var examDate = getExamDate();
    if (!examDate || !isValidIsoDate(examDate)) return false;
    var today = todayStr(new Date(deps.now()));
    if (state.lastSeenDate && compareDateStr(today, state.lastSeenDate) < 0) {
      today = state.lastSeenDate;
    }
    var changed = false;
    Object.keys(state.items).forEach(function (k) {
      var it = state.items[k];
      if (!it || it.phase !== 'mastered_check') return;
      var clamped = clampMasteredCheckDue(it.due, examDate, today);
      if (clamped !== it.due) {
        it.due = clamped;
        if (opts.persistRev) it.rev = (it.rev || 0) + 1;
        changed = true;
      }
    });
    return changed;
  }

  function itemEffectiveDue(item, today, examDate) {
    if (!item || !item.due) return null;
    examDate = examDate == null ? getExamDate() : examDate;
    if (item.phase === 'mastered_check') return clampMasteredCheckDue(item.due, examDate, today);
    return item.due;
  }

  function normalizeItem(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    return {
      step: Math.max(0, parseInt(raw.step, 10) || 0),
      due: raw.due ? String(raw.due) : null,
      lastReviewed: raw.lastReviewed ? String(raw.lastReviewed) : null,
      lastForwardDate: raw.lastForwardDate ? String(raw.lastForwardDate) : null,
      rev: Math.max(0, parseInt(raw.rev, 10) || 0),
      phase: raw.phase === 'mastered_check' ? 'mastered_check' : 'ladder'
    };
  }

  function sanitizeItem(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    var revRaw = raw.rev;
    if (typeof revRaw === 'boolean') return null;
    if (typeof revRaw !== 'number' && typeof revRaw !== 'string') return null;
    var rev = parseInt(revRaw, 10);
    if (!isFinite(rev) || rev < 0 || rev > MAX_REV) return null;
    if (typeof revRaw === 'number' && revRaw !== rev) return null;
    if (typeof revRaw === 'string' && String(rev) !== revRaw.trim()) return null;
    var step = parseInt(raw.step, 10);
    if (!step || step < 1 || step > STEP_INTERVALS.length) return null;
    var due = raw.due ? String(raw.due) : null;
    if (!due || !isValidIsoDate(due)) return null;
    var lastReviewed = raw.lastReviewed ? String(raw.lastReviewed) : null;
    if (lastReviewed && !isValidIsoDate(lastReviewed)) return null;
    var lastForwardDate = raw.lastForwardDate ? String(raw.lastForwardDate) : null;
    if (lastForwardDate && !isValidIsoDate(lastForwardDate)) return null;
    var phase = raw.phase === 'mastered_check' ? 'mastered_check' : 'ladder';
    return {
      step: step,
      due: due,
      lastReviewed: lastReviewed,
      lastForwardDate: lastForwardDate,
      rev: rev,
      phase: phase
    };
  }

  function sanitizeState(raw) {
    var s = defaultState();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return s;
    if (raw.migratedAt && isValidIsoDate(String(raw.migratedAt).slice(0, 10))) {
      s.migratedAt = String(raw.migratedAt).slice(0, 10);
    }
    if (raw.lastSeenDate && isValidIsoDate(String(raw.lastSeenDate).slice(0, 10))) {
      s.lastSeenDate = String(raw.lastSeenDate).slice(0, 10);
    }
    s.items = Object.create(null);
    if (raw.items && typeof raw.items === 'object' && !Array.isArray(raw.items)) {
      var keys = Object.keys(raw.items);
      var kept = 0;
      for (var i = 0; i < keys.length && kept < MAX_SRS_ITEMS; i++) {
        var k = keys[i];
        if (isReservedKeyName(k) || !isValidScheduleQKey(k)) continue;
        var it = sanitizeItem(raw.items[k]);
        if (it) {
          s.items[k] = it;
          kept++;
        }
      }
    }
    s.mastered = Object.create(null);
    if (raw.mastered && typeof raw.mastered === 'object' && !Array.isArray(raw.mastered)) {
      var mk = Object.keys(raw.mastered);
      var mc = 0;
      for (var j = 0; j < mk.length && mc < MAX_SRS_MASTERED_KEYS; j++) {
        var mkKey = mk[j];
        if (isReservedKeyName(mkKey) || !isValidScheduleQKey(mkKey)) continue;
        if (raw.mastered[mkKey] !== true) continue;
        s.mastered[mkKey] = true;
        mc++;
      }
    }
    s.tombstones = Object.create(null);
    if (raw.tombstones && typeof raw.tombstones === 'object' && !Array.isArray(raw.tombstones)) {
      var tk = Object.keys(raw.tombstones);
      for (var ti = 0; ti < tk.length && ti < MAX_SRS_ITEMS; ti++) {
        var tKey = tk[ti];
        if (isReservedKeyName(tKey) || !isValidScheduleQKey(tKey)) continue;
        var tRev = parseInt(raw.tombstones[tKey], 10);
        if (!isFinite(tRev) || tRev < 0 || tRev > MAX_REV) continue;
        s.tombstones[tKey] = tRev;
      }
    }
    applyTombstonesToItems(s);
    if (raw.writeSeq !== undefined && raw.writeSeq !== null) {
      var ws = parseInt(raw.writeSeq, 10);
      if (isFinite(ws) && ws >= 0 && ws <= MAX_REV) s.writeSeq = ws;
    }
    return s;
  }

  function parseSrsRawString(raw) {
    if (raw == null || typeof raw !== 'string') return { ok: false };
    if (raw.length > MAX_SRS_BLOB_CHARS) return { ok: false };
    try {
      var parsed = JSON.parse(raw);
      return { ok: true, state: sanitizeState(parsed) };
    } catch (e) {
      return { ok: false };
    }
  }

  function normalizeState(raw) {
    return sanitizeState(raw);
  }

  function noteWriteSeqFromRaw(raw) {
    if (!raw) return;
    var p = parseSrsRawString(raw);
    if (p.ok && p.state && typeof p.state.writeSeq === 'number') {
      if (p.state.writeSeq > latestSeenWriteSeq) latestSeenWriteSeq = p.state.writeSeq;
    }
  }

  function ingestPeerStorageValue(raw) {
    if (raw == null) {
      peerSrsRaw = null;
      return;
    }
    if (typeof raw !== 'string' || raw.length > MAX_SRS_BLOB_CHARS) return;
    if (!parseSrsRawString(raw).ok) return;
    peerSrsRaw = raw;
    noteWriteSeqFromRaw(raw);
    peerWriteSeen = true;
  }

  function readStateFromDiskOnly() {
    var diskRaw = readRaw();
    if (!diskRaw) return defaultState();
    var diskParsed = parseSrsRawString(diskRaw);
    if (!diskParsed.ok) return null;
    return diskParsed.state;
  }

  function mergePeerSnapshots(state) {
    var out = state;
    var peers = [peerSrsRaw, peerBroadcastRaw];
    for (var i = 0; i < peers.length; i++) {
      var raw = peers[i];
      if (!raw || raw.length > MAX_SRS_BLOB_CHARS) continue;
      var peerParsed = parseSrsRawString(raw);
      if (peerParsed.ok) out = mergeItems(out, peerParsed.state);
    }
    return out;
  }

  function readCurrentStateForWrite() {
    var diskState = null;
    var diskRaw = readRaw();
    if (diskRaw) {
      var diskParsed = parseSrsRawString(diskRaw);
      if (diskParsed.ok) diskState = diskParsed.state;
      else {
        maybeWarnCorruptDisk();
        if (memoryState) return sanitizeState(memoryState);
        return defaultState();
      }
    }
    if (!diskState) diskState = defaultState();
    if (memoryState) diskState = mergeItems(diskState, sanitizeState(memoryState));
    diskState = mergePeerSnapshots(diskState);
    if (deps.retiredMap) {
      applyRetiredMap(diskState);
    }
    return diskState;
  }

  function readFreshStateForWrite() {
    return readCurrentStateForWrite();
  }

  function isValidAckToken(tok) {
    return typeof tok === 'string' && tok.length > 0 && tok.length <= 64 && ACK_TOKEN_RE.test(tok);
  }

  function envelopeWriteSeqOk(seq) {
    if (seq === undefined || seq === null) return true;
    if (!Number.isInteger(seq)) return false;
    return seq >= 0 && seq <= MAX_REV;
  }

  function nowMs() {
    if (typeof performance !== 'undefined' && typeof performance.now === 'function') {
      return performance.now();
    }
    return Date.now();
  }

  function effectivePeerWaitMs() {
    if (bcPeerRisk || peerWriteSeen) return WRITE_PEER_WAIT_MS;
    return 0;
  }

  function effectiveAckWaitMs() {
    if (bcPeerRisk || peerWriteSeen) return WRITE_ACK_WAIT_MS;
    return 0;
  }

  function broadcastAckEnvelopeSizeOk(data) {
    if (!data || typeof data !== 'object') return false;
    try {
      return JSON.stringify(data).length <= MAX_BC_ENVELOPE_CHARS;
    } catch (eSize) {
      return false;
    }
  }

  function clearPendingAck(token) {
    if (!token) return;
    delete pendingWriteAcks[token];
    for (var i = 0; i < pendingAckOrder.length; i++) {
      if (pendingAckOrder[i] === token) {
        pendingAckOrder.splice(i, 1);
        break;
      }
    }
  }

  function registerPendingAck(token) {
    if (!isValidAckToken(token)) return false;
    if (Object.prototype.hasOwnProperty.call(pendingWriteAcks, token)) return true;
    while (pendingAckOrder.length >= MAX_PENDING_ACKS) {
      var oldest = pendingAckOrder.shift();
      if (oldest) delete pendingWriteAcks[oldest];
    }
    pendingWriteAcks[token] = false;
    pendingAckOrder.push(token);
    return true;
  }

  function acceptWriteAck(token) {
    if (!isValidAckToken(token)) return;
    if (!Object.prototype.hasOwnProperty.call(pendingWriteAcks, token)) return;
    pendingWriteAcks[token] = true;
  }

  function publishSrsWrite(state, ackToken) {
    var raw;
    try {
      raw = JSON.stringify(state);
    } catch (ePub) {
      return;
    }
    noteWriteSeqFromRaw(raw);
    if (srsBroadcast) {
      try {
        var ws = state && state.writeSeq ? state.writeSeq : 0;
        if (!envelopeWriteSeqOk(ws)) ws = 0;
        var msg = { kind: 'srs', raw: raw, writeSeq: ws };
        if (ackToken && isValidAckToken(ackToken)) msg.ackToken = ackToken;
        srsBroadcast.postMessage(msg);
      } catch (eBc) {}
    }
    if (deps.onSrsBroadcast) {
      try {
        deps.onSrsBroadcast(raw);
      } catch (eHook) {}
    }
  }

  function delayMs(ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
  }

  function waitForPeerWriteCatchUp(deadlineMs) {
    if ((!bcPeerRisk && !peerWriteSeen) || deadlineMs <= 0) return Promise.resolve();
    var start = nowMs();
    function diskSeq() {
      var d = readStateFromDiskOnly();
      return d && d.writeSeq ? d.writeSeq : 0;
    }
    return (function poll() {
      if (diskSeq() >= latestSeenWriteSeq) return Promise.resolve();
      if (nowMs() - start >= deadlineMs) return Promise.resolve();
      return delayMs(5).then(poll);
    })();
  }

  function waitForWriteAck(token, deadlineMs) {
    if ((!bcPeerRisk && !peerWriteSeen) || deadlineMs <= 0) {
      if (token) clearPendingAck(token);
      return Promise.resolve();
    }
    if (!token || !registerPendingAck(token)) return Promise.resolve();
    var start = nowMs();
    return (function poll() {
      if (pendingWriteAcks[token] === true) {
        clearPendingAck(token);
        return Promise.resolve();
      }
      if (nowMs() - start >= deadlineMs) {
        clearPendingAck(token);
        return Promise.resolve();
      }
      return delayMs(5).then(poll);
    })();
  }

  function handleBroadcastMessage(data) {
    if (!data || typeof data !== 'object') return;
    if (data.kind === 'srs_ack') {
      if (!broadcastAckEnvelopeSizeOk(data)) return;
      if (!isValidAckToken(data.ackToken)) return;
      if (!envelopeWriteSeqOk(data.writeSeq)) return;
      acceptWriteAck(data.ackToken);
      return;
    }
    if (data.kind !== 'srs' || typeof data.raw !== 'string') return;
    if (data.raw.length > MAX_SRS_BLOB_CHARS) return;
    if (data.writeSeq !== undefined && !envelopeWriteSeqOk(data.writeSeq)) return;
    if (envelopeWriteSeqOk(data.writeSeq) && typeof data.writeSeq === 'number' && data.writeSeq > latestSeenWriteSeq) {
      latestSeenWriteSeq = data.writeSeq;
    }
    ingestPeerStorageValue(data.raw);
    peerBroadcastRaw = data.raw;
    peerWriteSeen = true;
    if (data.ackToken && isValidAckToken(data.ackToken) && srsBroadcast) {
      try {
        srsBroadcast.postMessage({ kind: 'srs_ack', ackToken: data.ackToken });
      } catch (eAck) {}
    }
    refreshUiSoon();
  }

  function verifyPersistedState(expected, baselineItems) {
    if (!expected) return true;
    var merged = readFreshStateForWrite();
    if (!merged) merged = defaultState();
    var disk = merged;
    var keys = expected.items || Object.create(null);
    for (var k in keys) {
      if (!Object.prototype.hasOwnProperty.call(keys, k)) continue;
      var wantRev = (keys[k] && keys[k].rev) || 0;
      var got = disk.items[k];
      var gotRev = got ? got.rev || 0 : 0;
      if (gotRev < wantRev) return false;
    }
    if (baselineItems) {
      for (var bk in baselineItems) {
        if (!Object.prototype.hasOwnProperty.call(baselineItems, bk)) continue;
        var baseRev = (baselineItems[bk] && baselineItems[bk].rev) || 0;
        var gotBase = disk.items[bk];
        var gotBaseRev = gotBase ? gotBase.rev || 0 : 0;
        if (gotBaseRev < baseRev) return false;
      }
    }
    var tombs = expected.tombstones || Object.create(null);
    for (var tk in tombs) {
      if (!Object.prototype.hasOwnProperty.call(tombs, tk)) continue;
      var wantT = tombs[tk] || 0;
      var gotT = disk.tombstones && disk.tombstones[tk] ? disk.tombstones[tk] : 0;
      if (gotT < wantT) return false;
    }
    var expMastered = expected.mastered || Object.create(null);
    for (var mk in expMastered) {
      if (!Object.prototype.hasOwnProperty.call(expMastered, mk)) continue;
      if (expMastered[mk] !== true) continue;
      if (disk.mastered[mk] !== true) return false;
    }
    return true;
  }

  function initBroadcastChannel() {
    if (srsBroadcast || typeof BroadcastChannel === 'undefined') return;
    try {
      srsBroadcast = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
      srsBroadcast.onmessage = function (ev) {
        if (!ev || !ev.data) return;
        handleBroadcastMessage(ev.data);
      };
      bcPeerRisk = true;
    } catch (eInit) {
      srsBroadcast = null;
    }
  }

  function effectiveToday(state) {
    var actual = todayStr(new Date(deps.now()));
    if (state.lastSeenDate && compareDateStr(actual, state.lastSeenDate) < 0) {
      return state.lastSeenDate;
    }
    state.lastSeenDate = actual;
    return actual;
  }

  function readRaw() {
    var ls = deps.getLocalStorage();
    if (!ls) return null;
    try {
      return ls.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function readRawMerged() {
    var raw = readRaw();
    if (!peerSrsRaw) return raw;
    if (peerSrsRaw.length > MAX_SRS_BLOB_CHARS) return raw;
    var localParsed = raw ? parseSrsRawString(raw) : { ok: true, state: defaultState() };
    var peerParsed = parseSrsRawString(peerSrsRaw);
    if (!peerParsed.ok) return raw;
    if (!localParsed.ok) return raw;
    try {
      return JSON.stringify(mergeItems(localParsed.state, peerParsed.state));
    } catch (e) {
      return raw;
    }
  }

  function persistState(state) {
    if (typeof window !== 'undefined' && window.cloudCramStorageWritesBlocked && window.cloudCramStorageWritesBlocked()) {
      return;
    }
    var ls = deps.getLocalStorage();
    if (!ls) return;
    maybePersistStorage();
    var toStore = sanitizeState(state);
    if (deps.retiredMap) {
      applyRetiredMap(toStore);
    }
    var diskSeq = 0;
    try {
      var diskOnly = readStateFromDiskOnly();
      if (diskOnly && diskOnly.writeSeq) diskSeq = diskOnly.writeSeq;
    } catch (eDisk) {}
    toStore.writeSeq = Math.max(toStore.writeSeq || 0, latestSeenWriteSeq, diskSeq) + 1;
    latestSeenWriteSeq = toStore.writeSeq;
    try {
      ls.setItem(STORAGE_KEY, JSON.stringify(toStore));
      memoryState = null;
      peerSrsRaw = null;
    } catch (e) {
      memoryState = sanitizeState(toStore);
      markQuotaNoticePending();
    }
    return toStore;
  }

  function maybePersistStorage() {
    if (persistRequested || !deps.storagePersist || !deps.storagePersist.persist) return;
    persistRequested = true;
    try {
      var p = deps.storagePersist.persist();
      if (p && typeof p.catch === 'function') p.catch(function () {});
    } catch (e) {}
  }

  function markQuotaNoticePending() {
    var ls = deps.getLocalStorage();
    if (!ls) return;
    try {
      ls.setItem(QUOTA_SHOW_KEY, '1');
    } catch (e2) {}
    if (typeof document !== 'undefined') {
      renderQuotaNotice();
    }
  }

  function quotaNoticePending() {
    var ls = deps.getLocalStorage();
    if (!ls) return false;
    try {
      return ls.getItem(QUOTA_SHOW_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  function clearQuotaNoticePending() {
    var ls = deps.getLocalStorage();
    if (!ls) return;
    try {
      ls.removeItem(QUOTA_SHOW_KEY);
    } catch (e) {}
  }

  function maybeWarnCorruptDisk() {
    if (typeof console !== 'undefined' && console.warn) {
      console.warn('[CloudCramSrs] Review schedule data could not be parsed; using defaults until saved again.');
    }
  }

  function ensureQuotaNoticeHost() {
    if (typeof document === 'undefined') return null;
    var hostId = 'srs-quota-notice-host';
    var host = document.getElementById(hostId);
    if (host) return host;
    host = document.createElement('div');
    host.setAttribute('id', hostId);
    host.className = 'srs-quota-notice-host hidden';
    host.setAttribute('aria-live', 'polite');
    var container = document.querySelector('.container');
    if (container) {
      if (container.firstChild) container.insertBefore(host, container.firstChild);
      else container.appendChild(host);
    } else {
      var body = document.body;
      if (body && body.firstChild) body.insertBefore(host, body.firstChild);
      else if (body) body.appendChild(host);
    }
    return host;
  }

  function renderQuotaNotice() {
    if (typeof document === 'undefined') return;
    if (!quotaNoticePending()) return;
    var host = ensureQuotaNoticeHost();
    if (!host) return;
    if (host.getAttribute('data-srs-quota-shown') === '1') return;
    host.textContent = '';
    host.classList.remove('hidden');
    host.removeAttribute('aria-hidden');
    var notice = document.createElement('div');
    notice.className = 'srs-quota-notice';
    notice.setAttribute('role', 'status');
    var text = document.createElement('p');
    text.className = 'srs-quota-notice-text';
    text.textContent =
      'Storage is full on this device. Your review schedule is kept in memory until space is free.';
    var actions = document.createElement('div');
    actions.className = 'srs-quota-notice-actions';
    var dismiss = document.createElement('button');
    dismiss.type = 'button';
    dismiss.className = 'srs-quota-notice-dismiss';
    dismiss.textContent = 'Dismiss';
    dismiss.addEventListener('click', function () {
      clearQuotaNoticePending();
      host.textContent = '';
      host.classList.add('hidden');
      host.setAttribute('aria-hidden', 'true');
      host.removeAttribute('data-srs-quota-shown');
    });
    actions.appendChild(dismiss);
    notice.appendChild(text);
    notice.appendChild(actions);
    host.appendChild(notice);
    host.setAttribute('data-srs-quota-shown', '1');
    clearQuotaNoticePending();
  }

  function loadState() {
    if (memoryState) return sanitizeState(memoryState);
    var raw = readRaw();
    if (!raw) return defaultState();
    var parsed = parseSrsRawString(raw);
    if (parsed.ok) {
      var loaded = parsed.state;
      applyExamDateToState(loaded, { persistRev: false });
      return loaded;
    }
    maybeWarnCorruptDisk();
    return defaultState();
  }

  function mergeItems(local, incoming) {
    var out = normalizeState(local);
    var other = normalizeState(incoming);
    mergeTombstones(out, other);
    Object.keys(other.items).forEach(function (k) {
      var a = out.items[k];
      var b = other.items[k];
      if (!b) return;
      var tomb = out.tombstones[k] || 0;
      if ((b.rev || 0) <= tomb) return;
      if (!a || (b.rev || 0) > (a.rev || 0)) out.items[k] = b;
    });
    applyTombstonesToItems(out);
    Object.keys(other.mastered).forEach(function (k) {
      if (other.mastered[k] !== true) return;
      if (isRetiredOrReplaceQid(questionIdFromStorageKey(k))) return;
      var it = out.items[k];
      var tomb = out.tombstones[k] || 0;
      if (it && (it.rev || 0) <= tomb) return;
      var incomingIt = other.items[k];
      var incomingRev = incomingIt ? (incomingIt.rev || 0) : 0;
      if (it && it.phase === 'ladder' && (it.rev || 0) > incomingRev) return;
      out.mastered[k] = true;
      if (it && it.phase === 'ladder') promoteMasteredDestItem(out, k);
    });
    Object.keys(out.mastered).forEach(function (k) {
      if (out.mastered[k] !== true) {
        delete out.mastered[k];
        return;
      }
      var it = out.items[k];
      var tomb = out.tombstones[k] || 0;
      if (it && (it.rev || 0) <= tomb) {
        delete out.mastered[k];
        return;
      }
      if (it && it.phase === 'ladder') promoteMasteredDestItem(out, k);
      it = out.items[k];
      if (it && it.phase === 'ladder') delete out.mastered[k];
    });
    applyReplacedMasteredMigrations(out, [local, incoming]);
    ensureMasteredDestinationsConsistent(out);
    if (other.writeSeq && (!out.writeSeq || other.writeSeq > out.writeSeq)) out.writeSeq = other.writeSeq;
    if (other.migratedAt && !out.migratedAt) out.migratedAt = other.migratedAt;
    if (other.lastSeenDate && (!out.lastSeenDate || compareDateStr(other.lastSeenDate, out.lastSeenDate) > 0)) {
      out.lastSeenDate = other.lastSeenDate;
    }
    if (deps.retiredMap) {
      applyRetiredMap(out);
    }
    return out;
  }

  function nextStepAfterCorrect(step) {
    var s = parseInt(step, 10) || 0;
    if (s >= STEP_INTERVALS.length) return null;
    return s + 1;
  }

  function isDue(item, today, examDate) {
    if (!item || !item.due) return false;
    var due = itemEffectiveDue(item, today, examDate);
    if (!due) return false;
    return compareDateStr(due, today) <= 0;
  }

  function getExamDate() {
    var g0 = rootGlobal();
    var api = g0 && g0.CloudCramPushLocal ? g0.CloudCramPushLocal : null;
    if (api && api.readSettings) {
      var s = api.readSettings(deps.getLocalStorage());
      if (s && s.examDate) return s.examDate;
    }
    try {
      var pushLocal = require('./push-local-settings.js');
      if (pushLocal && pushLocal.readSettings) {
        var s2 = pushLocal.readSettings(deps.getLocalStorage());
        if (s2 && s2.examDate) return s2.examDate;
      }
    } catch (e) {}
    return null;
  }

  function scheduleMasteredCheck(today, examDate, key) {
    var due = addDaysStr(today, MASTERED_CHECK_MIN + Math.floor((MASTERED_CHECK_MAX - MASTERED_CHECK_MIN) / 2));
    var slice = Math.abs(hashKey(key)) % (MASTERED_CHECK_MAX - MASTERED_CHECK_MIN + 1);
    due = addDaysStr(today, MASTERED_CHECK_MIN + slice);
    return clampMasteredCheckDue(due, examDate, today);
  }

  function hashKey(key) {
    var h = 0;
    var s = String(key);
    for (var i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
    return h;
  }

  function eventId(qk, today, step, tag) {
    return qk + ':' + today + ':' + String(step) + ':' + (tag || 'e');
  }

  function emitReview(payload) {
    if (!payload || !payload.eventId) return;
    if (emittedReviewEventIds[payload.eventId]) return;
    emittedReviewEventIds[payload.eventId] = true;
    var g = rootGlobal();
    if (g && g.CloudCramGame && typeof g.CloudCramGame.onReview === 'function') {
      g.CloudCramGame.onReview(payload);
      return;
    }
    reviewListeners.forEach(function (fn) {
      try {
        fn(payload);
      } catch (e) {}
    });
  }

  function registerOnReview(fn) {
    if (typeof fn !== 'function') return;
    var g = rootGlobal();
    if (g && g.CloudCramGame) {
      if (!g.CloudCramGame._srsReviewListeners) g.CloudCramGame._srsReviewListeners = [];
      if (g.CloudCramGame._srsReviewListeners.indexOf(fn) < 0) {
        g.CloudCramGame._srsReviewListeners.push(fn);
      }
      if (!g.CloudCramGame.onReview) {
        g.CloudCramGame.onReview = function (payload) {
          (g.CloudCramGame._srsReviewListeners || []).forEach(function (f) {
            try {
              f(payload);
            } catch (e) {}
          });
        };
      }
      return;
    }
    if (reviewListeners.indexOf(fn) >= 0) return;
    reviewListeners.push(fn);
  }

  function applyRecord(state, quizId, questionId, correct, opts) {
    opts = opts || {};
    if (opts.examMode) return { state: state, cleared: false, hook: null };
    var today = effectiveToday(state);
    var key = qKey(quizId, questionId);
    var item = state.items[key];
    var wasDue = item && isDue(item, today);
    var hook = null;

    if (!correct) {
      var prevStep = item ? item.step : 0;
      if (!item) {
        item = { step: 1, due: addDaysStr(today, STEP_INTERVALS[0]), lastReviewed: today, rev: 1, phase: 'ladder', lastForwardDate: null };
      } else {
        item.step = 1;
        item.due = addDaysStr(today, STEP_INTERVALS[0]);
        item.phase = 'ladder';
        item.lastReviewed = today;
        item.rev = (item.rev || 0) + 1;
        item.lastForwardDate = null;
        delete state.mastered[key];
      }
      state.items[key] = item;
      hook = {
        qKey: key,
        quizId: quizId,
        wasDue: wasDue,
        correct: false,
        step: item.step,
        eventId: eventId(key, today, prevStep || 0, 'miss')
      };
      return { state: state, cleared: false, hook: hook };
    }

    if (!item) return { state: state, cleared: false, hook: null };
    if (!wasDue) return { state: state, cleared: false, hook: null };
    if (item.lastForwardDate === today && item.phase === 'ladder') {
      return { state: state, cleared: false, hook: null };
    }

    var cleared = false;
  if (item.phase === 'mastered_check') {
      noteDeletion(state, key, (item.rev || 0) + 1);
      delete state.items[key];
      state.mastered[key] = true;
      cleared = true;
      hook = {
        qKey: key,
        quizId: quizId,
        wasDue: true,
        correct: true,
        step: 'mastered_check',
        eventId: eventId(key, today, 'mc', 'ok')
      };
      return { state: state, cleared: cleared, hook: hook };
    }

    if (item.step >= STEP_INTERVALS.length) {
      state.mastered[key] = true;
      item.phase = 'mastered_check';
      item.due = scheduleMasteredCheck(today, getExamDate(), key);
      item.lastReviewed = today;
      item.lastForwardDate = today;
      item.rev = (item.rev || 0) + 1;
      state.items[key] = item;
      hook = {
        qKey: key,
        quizId: quizId,
        wasDue: true,
        correct: true,
        step: item.step,
        eventId: eventId(key, today, item.step, 'mc-sched')
      };
      return { state: state, cleared: false, hook: hook };
    }

    var next = nextStepAfterCorrect(item.step);
    if (next == null) {
      return { state: state, cleared: false, hook: null };
    }
    item.step = next;
    item.due = addDaysStr(today, STEP_INTERVALS[next - 1]);
    item.lastReviewed = today;
    item.lastForwardDate = today;
    item.rev = (item.rev || 0) + 1;
    state.items[key] = item;
    hook = {
      qKey: key,
      quizId: quizId,
      wasDue: true,
      correct: true,
      step: item.step,
      eventId: eventId(key, today, item.step, 'ok')
    };
    return { state: state, cleared: cleared, hook: hook };
  }

  function withLockedWrite(mutator) {
    var chained = writeQueue.then(function () {
      function doWrite() {
        return Promise.resolve()
          .then(function () {
            var current = readFreshStateForWrite();
            if (current === null) return null;
            var next = mutator(current);
            if (next === null) return null;
            if (!next) return current;
            var pending = sanitizeState(next);
            var attempt = 0;
            function writeVerifyFailed() {
              return Promise.reject(new Error('CloudCramSrs persist verify failed'));
            }
            function tryPersist() {
              if (attempt >= MAX_WRITE_VERIFY_ATTEMPTS) {
                var rescue = readFreshStateForWrite();
                if (rescue) {
                  var finalWrite = mergeItems(rescue, pending);
                  return waitForPeerWriteCatchUp(effectivePeerWaitMs()).then(function () {
                    persistState(finalWrite);
                    var ackTok = 'r-' + (finalWrite.writeSeq || 0) + '-' + attempt;
                    publishSrsWrite(finalWrite, ackTok);
                    return waitForWriteAck(ackTok, effectiveAckWaitMs()).then(function () {
                      if (verifyPersistedState(finalWrite, rescue.items)) return finalWrite;
                      return writeVerifyFailed();
                    });
                  });
                }
                return writeVerifyFailed();
              }
              return waitForPeerWriteCatchUp(effectivePeerWaitMs()).then(function () {
                var prePersist = readFreshStateForWrite();
                var toWrite = mergeItems(prePersist, pending);
                persistState(toWrite);
                var ackTok = 'w-' + (toWrite.writeSeq || 0) + '-' + attempt;
                publishSrsWrite(toWrite, ackTok);
                return waitForWriteAck(ackTok, effectiveAckWaitMs()).then(function () {
                  if (verifyPersistedState(toWrite, prePersist.items)) return toWrite;
                  var reread = readRaw();
                  if (reread) ingestPeerStorageValue(reread);
                  pending = toWrite;
                  attempt++;
                  return tryPersist();
                });
              });
            }
            return tryPersist();
          })
          .then(function (result) {
            return result;
          });
      }
      if (deps.locks && deps.locks.request) {
        return deps.locks.request(LOCK_NAME, function () {
          return doWrite();
        });
      }
      return doWrite();
    });
    writeQueue = chained.catch(function () {
      writeQueue = Promise.resolve();
    });
    return chained;
  }

  function stateFromRaw(raw) {
    if (!raw) return defaultState();
    if (typeof raw === 'string') {
      var p = parseSrsRawString(raw);
      return p.ok ? p.state : null;
    }
    if (raw && typeof raw === 'object') return sanitizeState(raw);
    return defaultState();
  }

  function flushCoalescedRecords() {
    var batch = coalescedRecords.splice(0);
    coalesceFlushScheduled = false;
    if (!batch.length) return Promise.resolve();
    var hookOutcomes = [];
    return withLockedWrite(function (state) {
      for (var i = 0; i < batch.length; i++) {
        var b = batch[i];
        var res = applyRecord(state, b.quizId, b.questionId, b.correct, b.opts);
        state = res.state;
        hookOutcomes.push({
          hook: res.hook,
          cleared: res.cleared,
          resolve: b.resolve,
          reject: b.reject
        });
      }
      return state;
    })
      .then(function () {
        for (var j = 0; j < hookOutcomes.length; j++) {
          var h = hookOutcomes[j];
          if (h.cleared) sessionClearedCounter++;
          if (h.hook) emitReview(h.hook);
          h.resolve(h.hook);
        }
        refreshUiSoon();
      })
      .catch(function (err) {
        for (var k = 0; k < hookOutcomes.length; k++) {
          hookOutcomes[k].reject(err);
        }
      })
      .finally(function () {
        if (coalescedRecords.length) scheduleCoalescedFlush();
      });
  }

  function scheduleCoalescedFlush() {
    if (coalesceFlushScheduled) return;
    coalesceFlushScheduled = true;
    var kick = typeof queueMicrotask === 'function'
      ? function (fn) {
          queueMicrotask(fn);
        }
      : function (fn) {
          Promise.resolve().then(fn);
        };
    kick(function () {
      var flushRun = flushCoalescedRecords();
      if (flushRun && typeof flushRun.catch === 'function') {
        flushRun.catch(function () {});
      }
    });
  }

  function recordResult(quizId, questionId, correct, opts) {
    opts = opts || {};
    return new Promise(function (resolve, reject) {
      coalescedRecords.push({
        quizId: quizId,
        questionId: questionId,
        correct: correct,
        opts: opts,
        resolve: resolve,
        reject: reject
      });
      scheduleCoalescedFlush();
    });
  }

  function previewDueCorrectReview(quizId, questionId, correct, opts) {
    opts = opts || {};
    if (!correct || opts.examMode) return false;
    var state = loadState();
    var today = effectiveToday(state);
    var key = qKey(quizId, questionId);
    var item = state.items[key];
    if (!item || !isDue(item, today)) return false;
    if (item.lastForwardDate === today && item.phase === 'ladder') return false;
    return true;
  }

  function getFeedbackLine(quizId, questionId, correct) {
    return previewFeedbackLine(quizId, questionId, correct);
  }

  /** Next-interval copy before persist (quiz feedback runs before recordResult). */
  function previewFeedbackLine(quizId, questionId, correct) {
    var state = loadState();
    var today = effectiveToday(state);
    var key = qKey(quizId, questionId);
    var item = state.items[key];
    if (!correct) {
      return " We'll bring it back tomorrow.";
    }
    if (!item || !isDue(item, today)) return '';
    if (item.phase === 'mastered_check') {
      return ' Mastered check cleared.';
    }
    if (item.step >= STEP_INTERVALS.length) {
      return ' Marked mastered · check scheduled.';
    }
    var next = nextStepAfterCorrect(item.step);
    if (next == null) return '';
    var days = STEP_INTERVALS[next - 1];
    return ' Next review in ' + days + ' day' + (days === 1 ? '' : 's') + '.';
  }

  function countDueTotal(today) {
    today = today || effectiveToday(loadState());
    var state = loadState();
    var n = 0;
    Object.keys(state.items).forEach(function (k) {
      if (isDue(state.items[k], today)) n++;
    });
    return n;
  }

  function countDueForQuiz(quizId, today) {
    today = today || effectiveToday(loadState());
    var state = loadState();
    var prefix = String(quizId) + ':';
    var n = 0;
    Object.keys(state.items).forEach(function (k) {
      if (k.indexOf(prefix) !== 0) return;
      if (isDue(state.items[k], today)) n++;
    });
    return n;
  }

  function getDueItemsForQuiz(quizId, today, limit) {
    today = today || effectiveToday(loadState());
    var state = loadState();
    var prefix = String(quizId) + ':';
    var list = [];
    Object.keys(state.items).forEach(function (k) {
      if (k.indexOf(prefix) !== 0) return;
      var it = state.items[k];
      if (isDue(it, today)) {
        list.push({ qKey: k, questionId: k.slice(prefix.length), item: it });
      }
    });
    list.sort(function (a, b) {
      var da = itemEffectiveDue(a.item, today) || a.item.due;
      var db = itemEffectiveDue(b.item, today) || b.item.due;
      return compareDateStr(da, db);
    });
    if (limit && list.length > limit) list = list.slice(0, limit);
    return list;
  }

  function quizLabel(quizId) {
    if (typeof window !== 'undefined' && window.QUIZ_CONFIG) {
      for (var i = 0; i < window.QUIZ_CONFIG.length; i++) {
        if (window.QUIZ_CONFIG[i].id === quizId) {
          return window.QUIZ_CONFIG[i].navLabel || window.QUIZ_CONFIG[i].name;
        }
      }
    }
    return quizId;
  }

  function getDueSummaryForLauncher() {
    var today = effectiveToday(loadState());
    var state = loadState();
    var byQuiz = Object.create(null);
    var total = 0;
    Object.keys(state.items).forEach(function (k) {
      var it = state.items[k];
      if (!isDue(it, today)) return;
      total++;
      var colon = k.indexOf(':');
      var qz = colon >= 0 ? k.slice(0, colon) : k;
      byQuiz[qz] = (byQuiz[qz] || 0) + 1;
    });
    var labels = Object.keys(byQuiz)
      .sort()
      .map(function (id) {
        return quizLabel(id);
      })
      .slice(0, 3);
    return {
      total: total,
      byQuiz: byQuiz,
      tracksLabel: labels.join(', '),
      estMinutes: Math.max(1, Math.ceil(total * 0.35))
    };
  }

  function bankIdSet(bankIds) {
    var set = Object.create(null);
    (bankIds || []).forEach(function (id) {
      set[String(id)] = true;
    });
    return set;
  }

  function pickMixedReviewIds(quizId, bankIds, sessionSize, today) {
    today = today || effectiveToday(loadState());
    var cap = Math.floor(sessionSize * MIXED_CAP_RATIO);
    if (cap < 1) return [];
    var due = getDueItemsForQuiz(quizId, today);
    var valid = bankIdSet(bankIds);
    var out = [];
    for (var i = 0; i < due.length && out.length < cap; i++) {
      var qid = due[i].questionId;
      if (valid[qid]) out.push(qid);
    }
    return out;
  }

  function buildReviewOnlySession(bank, quizId, opts) {
    opts = opts || {};
    var today = effectiveToday(loadState());
    var due = getDueItemsForQuiz(quizId, today);
    var byId = Object.create(null);
    (bank || []).forEach(function (q) {
      if (q && q.id) byId[q.id] = q;
    });
    var totalDue = due.length;
    var cap = totalDue;
    var capped = false;
    if (totalDue > 20) {
      cap = REVIEW_SESSION_CAP;
      capped = true;
    }
    if (opts.limit) cap = Math.min(cap, opts.limit);
    var picked = [];
    for (var i = 0; i < due.length && picked.length < cap; i++) {
      var q = byId[due[i].questionId];
      if (q) {
        var copy = Object.assign({}, q);
        copy._srsReview = true;
        picked.push(copy);
      }
    }
    return {
      questions: picked,
      capped: capped || totalDue > picked.length,
      totalDue: totalDue,
      keepGoing: totalDue > picked.length,
      sessionCount: picked.length
    };
  }

  function daysBetweenDates(fromStr, toStr) {
    var n = 0;
    var cur = fromStr;
    while (compareDateStr(cur, toStr) < 0 && n < 400) {
      cur = addDaysStr(cur, 1);
      n++;
    }
    return n;
  }

  function formatNextReviewLabel(dueStr, today) {
    if (!dueStr || !isValidIsoDate(dueStr)) return '';
    today = today || effectiveToday(loadState());
    if (compareDateStr(dueStr, today) <= 0) return 'today';
    var tomorrow = addDaysStr(today, 1);
    if (compareDateStr(dueStr, tomorrow) <= 0) return 'tomorrow';
    var days = daysBetweenDates(today, dueStr);
    if (days > 0 && days <= 6) {
      var d = parseDateStr(dueStr);
      var names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      return names[d.getDay()];
    }
    var d2 = parseDateStr(dueStr);
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[d2.getMonth()] + ' ' + d2.getDate();
  }

  function earliestNextDueForQuiz(quizId, today) {
    today = today || effectiveToday(loadState());
    if (countDueForQuiz(quizId, today) > 0) return today;
    var state = loadState();
    var prefix = String(quizId) + ':';
    var best = null;
    Object.keys(state.items).forEach(function (k) {
      if (k.indexOf(prefix) !== 0) return;
      var it = state.items[k];
      var due = itemEffectiveDue(it, today);
      if (!due || compareDateStr(due, today) <= 0) return;
      if (!best || compareDateStr(due, best) < 0) best = due;
    });
    return best;
  }

  function earliestNextDueGlobal(today) {
    today = today || effectiveToday(loadState());
    if (countDueTotal(today) > 0) return today;
    var state = loadState();
    var best = null;
    Object.keys(state.items).forEach(function (k) {
      var it = state.items[k];
      var due = itemEffectiveDue(it, today);
      if (!due || compareDateStr(due, today) <= 0) return;
      if (!best || compareDateStr(due, best) < 0) best = due;
    });
    return best;
  }

  function getNextReviewDayLabel(quizId) {
    var today = effectiveToday(loadState());
    var due = quizId ? earliestNextDueForQuiz(quizId, today) : earliestNextDueGlobal(today);
    if (!due) return '';
    return formatNextReviewLabel(due, today);
  }

  function formatResultsLine(sessionCleared, quizId) {
    var n = typeof sessionCleared === 'number' ? sessionCleared : sessionClearedCounter;
    var today = effectiveToday(loadState());
    var nextDue = quizId ? earliestNextDueForQuiz(quizId, today) : earliestNextDueGlobal(today);
    var dayPart = nextDue ? 'Next review: ' + formatNextReviewLabel(nextDue, today) : '';
    if (n > 0) {
      var line = n + ' review' + (n === 1 ? '' : 's') + ' cleared';
      if (dayPart) line += ' · ' + dayPart;
      return line;
    }
    if (countDueTotal(today) === 0) {
      if (dayPart) return 'All caught up · ' + dayPart;
      return 'All caught up';
    }
    if (dayPart) return dayPart;
    return '';
  }

  function importState(raw) {
    if (typeof raw === 'string' && raw.length > MAX_SRS_BLOB_CHARS) return Promise.resolve(null);
    return withLockedWrite(function (state) {
      var incoming = null;
      if (typeof raw === 'string') {
        var parsed = parseSrsRawString(raw);
        if (!parsed.ok) return null;
        incoming = parsed.state;
      } else if (raw && typeof raw === 'object') {
        incoming = sanitizeState(raw);
      }
      if (!incoming) return null;
      var merged = mergeItems(state, incoming);
      applyRetiredMap(merged);
      ensureMasteredDestinationsConsistent(merged);
      applyExamDateToState(merged, { persistRev: true });
      return merged;
    });
  }

  function ensureMigrated(profileQuizId) {
    return withLockedWrite(function (state) {
      if (state.migratedAt) return state;
      state.migratedAt = todayStr(new Date(deps.now()));
      state.items = state.items || Object.create(null);
      state.mastered = state.mastered || Object.create(null);
      return state;
    });
  }

  function pruneBankIds(quizId, validIdSet) {
    return withLockedWrite(function (state) {
      var prefix = String(quizId) + ':';
      Object.keys(state.items).forEach(function (k) {
        if (k.indexOf(prefix) !== 0) return;
        var qid = k.slice(prefix.length);
        if (!validIdSet[qid]) {
          var it = state.items[k];
          if (it) noteDeletion(state, k, (it.rev || 0) + 1);
          delete state.items[k];
          delete state.mastered[k];
        }
      });
      return state;
    });
  }

  function loadRetiredMapFromData(data) {
    var map = { retired: Object.create(null), replace: Object.create(null) };
    if (Array.isArray(data)) {
      data.forEach(function (id) {
        map.retired[String(id)] = true;
      });
    } else if (data && typeof data === 'object') {
      Object.keys(data).forEach(function (k) {
        var v = data[k];
        if (v == null || v === '') map.retired[k] = true;
        else map.replace[k] = String(v);
      });
    }
    return map;
  }

  function getRetiredMap() {
    if (deps.retiredMap) return deps.retiredMap;
    return { retired: Object.create(null), replace: Object.create(null) };
  }

  function applyRetiredMap(state) {
    var map = getRetiredMap();
    state.mastered = state.mastered || Object.create(null);
    Object.keys(state.items).forEach(function (k) {
      var colon = k.indexOf(':');
      if (colon < 0) return;
      var quizId = k.slice(0, colon);
      var qid = k.slice(colon + 1);
      if (map.replace[qid]) {
        var nk = qKey(quizId, map.replace[qid]);
        var incoming = state.items[k];
        var existing = state.items[nk];
        if (incoming) {
          var incRev = incoming.rev || 0;
          var exRev = existing ? existing.rev || 0 : -1;
          if (!existing || incRev > exRev) {
            state.items[nk] = incoming;
          }
          if (state.mastered[k]) {
            state.mastered[nk] = true;
            promoteMasteredDestItem(state, nk);
          }
          var it = state.items[k];
          if (it) {
            noteDeletion(state, k, (it.rev || 0) + 1);
          }
        }
        delete state.items[k];
        delete state.mastered[k];
        return;
      }
      if (map.retired[qid]) {
        var it = state.items[k];
        if (it) noteDeletion(state, k, (it.rev || 0) + 1);
        delete state.items[k];
        delete state.mastered[k];
      }
    });
    Object.keys(state.mastered).forEach(function (k) {
      var colonM = k.indexOf(':');
      if (colonM < 0) return;
      var qidM = k.slice(colonM + 1);
      if (map.replace[qidM]) {
        var quizM = k.slice(0, colonM);
        var destKey = qKey(quizM, map.replace[qidM]);
        state.mastered[destKey] = true;
        promoteMasteredDestItem(state, destKey);
        delete state.mastered[k];
        return;
      }
      if (map.retired[qidM]) {
        delete state.mastered[k];
      }
    });
    ensureMasteredDestinationsConsistent(state);
  }

  function isRetiredMapReady() {
    return !!deps.retiredMap;
  }

  function hadRetiredFetchFailure() {
    return !!deps.fetchRetired && lastRetiredFetchOutcome === 'failed';
  }

  function reviewQueueBlockedByRetiredMap(quizId, bankIds) {
    if (isRetiredMapReady() || !deps.fetchRetired) return false;
    var due = getDueItemsForQuiz(quizId);
    if (!due.length) return false;
    var valid = bankIdSet(bankIds);
    for (var i = 0; i < due.length; i++) {
      if (!valid[due[i].questionId]) return true;
    }
    return false;
  }

  function retryRetiredFetch() {
    if (!deps.fetchRetired) {
      return Promise.resolve(true);
    }
    lastRetiredFetchOutcome = null;
    return fetchRetiredIdsIfNeeded().then(function (ready) {
      if (!ready) {
        lastRetiredFetchOutcome = 'failed';
        return false;
      }
      return withLockedWrite(function (state) {
        applyRetiredMap(state);
        return state;
      })
        .then(function () {
          lastRetiredFetchOutcome = 'ready';
          return true;
        })
        .catch(function () {
          lastRetiredFetchOutcome = 'failed';
          return false;
        });
    });
  }

  function applyRetiredBeforePrune() {
    return fetchRetiredIdsIfNeeded().then(function (ready) {
      if (!ready) {
        if (deps.fetchRetired) lastRetiredFetchOutcome = 'failed';
        return null;
      }
      return withLockedWrite(function (state) {
        applyRetiredMap(state);
        return state;
      });
    });
  }

  function fetchRetiredIdsIfNeeded() {
    if (!deps.fetchRetired || deps.retiredMap) {
      if (!deps.fetchRetired) lastRetiredFetchOutcome = 'skipped';
      else if (deps.retiredMap) lastRetiredFetchOutcome = 'ready';
      return Promise.resolve(true);
    }
    if (typeof fetch !== 'function') {
      lastRetiredFetchOutcome = 'failed';
      return Promise.resolve(false);
    }
    var timeoutMs =
      typeof deps.retiredFetchTimeoutMs === 'number' && deps.retiredFetchTimeoutMs > 0
        ? deps.retiredFetchTimeoutMs
        : 5000;
    return new Promise(function (resolve) {
      var resolved = false;
      var timedOut = false;
      var timer = setTimeout(function () {
        timedOut = true;
        if (!resolved) {
          resolved = true;
          var timedOk = !!deps.retiredMap;
          lastRetiredFetchOutcome = timedOk ? 'ready' : 'failed';
          resolve(timedOk);
        }
      }, timeoutMs);
      fetch('/data/retired-ids.json')
        .then(function (r) {
          if (!r.ok) return null;
          return r.json();
        })
        .then(function (data) {
          if (data) deps.retiredMap = loadRetiredMapFromData(data);
        })
        .catch(function () {})
        .then(function () {
          clearTimeout(timer);
          if (timedOut && deps.retiredMap) {
            return withLockedWrite(function (state) {
              applyRetiredMap(state);
              return state;
            }).then(function () {
              lastRetiredFetchOutcome = 'ready';
              return true;
            });
          }
          if (!resolved) {
            resolved = true;
            var ok = !!deps.retiredMap;
            lastRetiredFetchOutcome = ok ? 'ready' : 'failed';
            resolve(ok);
          }
          return null;
        })
        .catch(function () {
          clearTimeout(timer);
          if (!resolved) {
            resolved = true;
            var okCatch = !!deps.retiredMap;
            lastRetiredFetchOutcome = okCatch ? 'ready' : 'failed';
            resolve(okCatch);
          }
        });
    });
  }

  function onUiRefresh(fn) {
    if (typeof fn === 'function') uiListeners.push(fn);
  }

  function refreshUiSoon() {
    uiListeners.forEach(function (fn) {
      try {
        fn();
      } catch (e) {}
    });
  }

  function renderReviewCard(container) {
    if (!container) {
      container = typeof document !== 'undefined' ? document.getElementById('srs-review-card-host') : null;
    }
    if (!container) return;
    var summary = getDueSummaryForLauncher();
    container.textContent = '';
    container.classList.remove('hidden');
    if (!summary.total) {
      var caught = document.createElement('div');
      caught.className = 'srs-review-card srs-review-card-caught-up';
      caught.setAttribute('role', 'status');
      caught.setAttribute('aria-label', 'All caught up');
      caught.appendChild(document.createTextNode('All caught up'));
      container.appendChild(caught);
      return;
    }
    var card = document.createElement('a');
    card.className = 'srs-review-card';
    card.href = pickReviewHref(summary.byQuiz);
    card.setAttribute('aria-label', 'Review due, ' + summary.total + ' questions');
    var title = document.createElement('span');
    title.className = 'srs-review-card-title';
    var titleText = 'Review due (' + summary.total + ')';
    if (summary.total > 20) {
      titleText = 'Review ' + REVIEW_SESSION_CAP + ' of ' + summary.total;
    }
    title.textContent = titleText;
    var sub = document.createElement('span');
    sub.className = 'srs-review-card-sub';
    sub.textContent =
      '~' + summary.estMinutes + ' min' + (summary.tracksLabel ? ' · ' + summary.tracksLabel : '');
    card.appendChild(title);
    card.appendChild(sub);
    container.appendChild(card);
  }

  function pickReviewHref(byQuiz) {
    var ids = Object.keys(byQuiz || {});
    if (ids.length === 1) {
      var id = ids[0];
      var href = null;
      if (typeof window !== 'undefined' && window.QUIZ_CONFIG) {
        for (var i = 0; i < window.QUIZ_CONFIG.length; i++) {
          if (window.QUIZ_CONFIG[i].id === id) {
            href = window.QUIZ_CONFIG[i].href;
            break;
          }
        }
      }
      if (href) return href + '?review=1';
    }
    return '#quiz-list-container';
  }

  function renderTrackChip(quizId) {
    var n = countDueForQuiz(quizId);
    if (!n) return '';
    return (
      '<span class="srs-due-chip" aria-label="' +
      n +
      ' due for review">' +
      n +
      ' due</span>'
    );
  }

  function scheduleMidnightRefresh() {
    if (midnightTimer) clearTimeout(midnightTimer);
    var now = new Date(deps.now());
    var next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1);
    var ms = next.getTime() - now.getTime();
    midnightTimer = setTimeout(function () {
      refreshUiSoon();
      scheduleMidnightRefresh();
    }, Math.max(1000, ms));
  }

  function initStorageListener() {
    var target = deps.storageEventTarget;
    if (!target || !target.addEventListener) return;
    target.addEventListener('storage', function (ev) {
      if (ev && ev.key === STORAGE_KEY) {
        ingestPeerStorageValue(ev.newValue);
        refreshUiSoon();
      }
    });
    target.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') refreshUiSoon();
    });
    target.addEventListener('focus', function () {
      refreshUiSoon();
    });
  }

  function flushPendingWrites() {
    if (coalescedRecords.length) scheduleCoalescedFlush();
    var kick =
      typeof queueMicrotask === 'function'
        ? new Promise(function (resolve) {
            queueMicrotask(resolve);
          })
        : Promise.resolve();
    return kick.then(function () {
      return Promise.race([
        writeQueue,
        delayMs(FLUSH_CAP_MS).then(function () {
          return undefined;
        })
      ]);
    });
  }

  function initDom() {
    if (typeof document === 'undefined') return;
    fetchRetiredIdsIfNeeded().then(function () {
      return ensureMigrated();
    }).then(function () {
      return withLockedWrite(function (state) {
        applyRetiredMap(state);
        applyExamDateToState(state, { persistRev: true });
        return state;
      });
    }).then(function () {
      return touchLastSeenOnRead();
    }).then(function () {
      renderQuotaNotice();
      renderReviewCard();
      onUiRefresh(function () {
        renderQuotaNotice();
        renderReviewCard();
      });
      scheduleMidnightRefresh();
      initStorageListener();
      initBroadcastChannel();
    });
  }

  function onExamDateChanged() {
    return withLockedWrite(function (state) {
      applyExamDateToState(state, { persistRev: true });
      return state;
    }).then(function () {
      refreshUiSoon();
    });
  }

  function touchLastSeenOnRead() {
    return withLockedWrite(function (state) {
      effectiveToday(state);
      return state;
    });
  }

  function shutdownForTests() {
    if (midnightTimer) {
      clearTimeout(midnightTimer);
      midnightTimer = null;
    }
    uiListeners.length = 0;
    reviewListeners.length = 0;
    emittedReviewEventIds = Object.create(null);
    peerSrsRaw = null;
    peerBroadcastRaw = null;
    sessionClearedCounter = 0;
    persistRequested = false;
    memoryState = null;
    writeQueue = Promise.resolve();
    latestSeenWriteSeq = 0;
    peerWriteSeen = false;
    bcPeerRisk = false;
    coalescedRecords = [];
    coalesceFlushScheduled = false;
    pendingWriteAcks = Object.create(null);
    pendingAckOrder = [];
    peerSrsRaw = null;
    peerBroadcastRaw = null;
    lastRetiredFetchOutcome = null;
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initDom);
    } else {
      initDom();
    }
  }

  return {
    qKey: qKey,
    STORAGE_KEY: STORAGE_KEY,
    LOCK_NAME: LOCK_NAME,
    STEP_INTERVALS: STEP_INTERVALS,
    nextStepAfterCorrect: nextStepAfterCorrect,
    isDue: isDue,
    scheduleMasteredCheck: scheduleMasteredCheck,
    clampMasteredCheckDue: clampMasteredCheckDue,
    applyExamDateToState: applyExamDateToState,
    onExamDateChanged: onExamDateChanged,
    recordResult: recordResult,
    previewDueCorrectReview: previewDueCorrectReview,
    getFeedbackLine: getFeedbackLine,
    previewFeedbackLine: previewFeedbackLine,
    flushPendingWrites: flushPendingWrites,
    countDueTotal: countDueTotal,
    countDueForQuiz: countDueForQuiz,
    getDueItemsForQuiz: getDueItemsForQuiz,
    getDueSummaryForLauncher: getDueSummaryForLauncher,
    pickMixedReviewIds: pickMixedReviewIds,
    buildReviewOnlySession: buildReviewOnlySession,
    formatResultsLine: formatResultsLine,
    formatNextReviewLabel: formatNextReviewLabel,
    getNextReviewDayLabel: getNextReviewDayLabel,
    importState: importState,
    ensureMigrated: ensureMigrated,
    pruneBankIds: pruneBankIds,
    loadState: loadState,
    persistState: persistState,
    mergeItems: mergeItems,
    sanitizeState: sanitizeState,
    parseSrsRawString: parseSrsRawString,
    pickReviewHref: pickReviewHref,
    ingestPeerStorageValue: ingestPeerStorageValue,
    MAX_SRS_BLOB_CHARS: MAX_SRS_BLOB_CHARS,
    setDeps: function (overrides) {
      if (overrides.localStorage) deps._localStorage = overrides.localStorage;
      if (overrides.now) deps.now = overrides.now;
      if (overrides.locks !== undefined) deps.locks = overrides.locks;
      if (overrides.storageEventTarget !== undefined) deps.storageEventTarget = overrides.storageEventTarget;
      if (overrides.retiredMap !== undefined) deps.retiredMap = overrides.retiredMap;
      if (overrides.fetchRetired !== undefined) deps.fetchRetired = overrides.fetchRetired;
      if (overrides.retiredFetchTimeoutMs !== undefined) {
        deps.retiredFetchTimeoutMs = overrides.retiredFetchTimeoutMs;
      }
      if (overrides.storagePersist !== undefined) deps.storagePersist = overrides.storagePersist;
      if (overrides.knownQuizIds !== undefined) deps.knownQuizIds = overrides.knownQuizIds;
      if (overrides.knownQuizIds === null) deps.knownQuizIds = null;
      if (overrides.onSrsBroadcast !== undefined) deps.onSrsBroadcast = overrides.onSrsBroadcast;
    },
    onUiRefresh: onUiRefresh,
    renderReviewCard: renderReviewCard,
    renderQuotaNotice: renderQuotaNotice,
    quotaNoticePending: quotaNoticePending,
    markQuotaNoticePending: markQuotaNoticePending,
    clearQuotaNoticePending: clearQuotaNoticePending,
    renderTrackChip: renderTrackChip,
    registerOnReview: registerOnReview,
    emitReview: emitReview,
    eventId: eventId,
    compareDateStr: compareDateStr,
    shutdownForTests: shutdownForTests,
    todayStr: todayStr,
    addDaysStr: addDaysStr,
    loadRetiredMapFromData: loadRetiredMapFromData,
    applyRetiredMap: applyRetiredMap,
    applyRetiredBeforePrune: applyRetiredBeforePrune,
    fetchRetiredIdsIfNeeded: fetchRetiredIdsIfNeeded,
    isRetiredMapReady: isRetiredMapReady,
    hadRetiredFetchFailure: hadRetiredFetchFailure,
    reviewQueueBlockedByRetiredMap: reviewQueueBlockedByRetiredMap,
    retryRetiredFetch: retryRetiredFetch,
    resetSessionClearedCounter: function () {
      sessionClearedCounter = 0;
    },
    getSessionClearedCounter: function () {
      return sessionClearedCounter;
    },
    serializeForExport: function () {
      var st = sanitizeState(loadState());
      if (!st) return null;
      try {
        return JSON.stringify(st);
      } catch (eSer) {
        return null;
      }
    },
    handleBroadcastMessageForTests: handleBroadcastMessage,
    pendingWriteAckCountForTests: function () {
      return pendingAckOrder.length;
    },
    registerPendingAckForTests: registerPendingAck,
    waitForWriteAckForTests: waitForWriteAck,
    getLatestSeenWriteSeqForTests: function () {
      return latestSeenWriteSeq;
    },
    setMemoryStateForTests: function (raw) {
      memoryState = raw ? sanitizeState(raw) : null;
    },
    readFreshStateForWriteForTests: readFreshStateForWrite,
    getPeerBroadcastRawForTests: function () {
      return peerBroadcastRaw;
    }
  };
});