/**
 * Readiness snapshots (cloudcram_readiness_v1) — daily byDay history (#100).
 * Numbers only; prune 120 days per quiz on write; merge cannot inflate R.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.CloudCramReadinessPersist = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var STORAGE_KEY = 'cloudcram_readiness_v1';
  var LOCK_NAME = 'cloudcram_readiness_v1';
  var STATE_VERSION = 1;
  var BY_DAY_MAX_DAYS = 120;
  var ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  var QUIZ_ID_RE = /^[a-z0-9_]{1,40}$/;

  var writeQueue = Promise.resolve();

  function getMerge() {
    if (typeof CloudCramStorageMerge !== 'undefined') return CloudCramStorageMerge;
    try {
      return require('./storage-tab-merge.js');
    } catch (e0) {
      return null;
    }
  }

  function isPlainObject(o) {
    return !!o && typeof o === 'object' && !Array.isArray(o);
  }

  function clampPct(n) {
    if (!Number.isFinite(n)) return 0;
    if (n < 0) return 0;
    if (n > 100) return 100;
    return Math.round(n * 1000) / 1000;
  }

  function defaultState() {
    return { v: STATE_VERSION, byDay: Object.create(null), quotaLog: Object.create(null) };
  }

  function normalizeQuotaCell(raw) {
    if (!isPlainObject(raw)) return null;
    var total = parseInt(raw.total, 10);
    if (!Number.isFinite(total) || total < 0) return null;
    var met = raw.met === true;
    return { total: total, met: met };
  }

  function normalizeQuotaLogForQuiz(raw) {
    var out = Object.create(null);
    if (!isPlainObject(raw)) return out;
    Object.keys(raw).forEach(function (date) {
      if (!ISO_DATE_RE.test(date)) return;
      var cell = normalizeQuotaCell(raw[date]);
      if (cell) out[date] = cell;
    });
    return out;
  }

  function normalizeDomainMap(raw) {
    var out = Object.create(null);
    if (!isPlainObject(raw)) return out;
    Object.keys(raw).forEach(function (d) {
      if (d === '__proto__' || d === 'constructor' || d === 'prototype') return;
      var n = Number(raw[d]);
      if (!Number.isFinite(n)) return;
      out[String(d)] = clampPct(n);
    });
    return out;
  }

  function normalizeSnapshot(raw) {
    if (!isPlainObject(raw)) return null;
    if (!ISO_DATE_RE.test(String(raw.date || ''))) return null;
    var R = clampPct(Number(raw.R));
    return {
      date: String(raw.date),
      R: R,
      D: normalizeDomainMap(raw.D)
    };
  }

  function normalizeByDayForQuiz(raw) {
    var out = Object.create(null);
    if (!isPlainObject(raw)) return out;
    Object.keys(raw).forEach(function (date) {
      if (!ISO_DATE_RE.test(date)) return;
      var cell = raw[date];
      if (!isPlainObject(cell)) return;
      out[date] = {
        R: clampPct(Number(cell.R)),
        D: normalizeDomainMap(cell.D)
      };
    });
    return out;
  }

  function normalizeState(raw) {
    if (!isPlainObject(raw)) return defaultState();
    var s = defaultState();
    if (raw.v === STATE_VERSION && isPlainObject(raw.byDay)) {
      Object.keys(raw.byDay).forEach(function (quizId) {
        if (!QUIZ_ID_RE.test(quizId)) return;
        var days = normalizeByDayForQuiz(raw.byDay[quizId]);
        if (Object.keys(days).length) s.byDay[quizId] = days;
      });
    }
    if (raw.v === STATE_VERSION && isPlainObject(raw.quotaLog)) {
      Object.keys(raw.quotaLog).forEach(function (quizId) {
        if (!QUIZ_ID_RE.test(quizId)) return;
        var qd = normalizeQuotaLogForQuiz(raw.quotaLog[quizId]);
        if (Object.keys(qd).length) s.quotaLog[quizId] = qd;
      });
    }
    return s;
  }

  function compareDateStr(a, b) {
    if (a === b) return 0;
    return a < b ? -1 : 1;
  }

  function pruneByDayQuiz(days) {
    if (!days) return days;
    var keep = Object.create(null);
    Object.keys(days).forEach(function (d) {
      keep[d] = days[d];
    });
    var sorted = Object.keys(keep).sort();
    while (sorted.length > BY_DAY_MAX_DAYS) {
      delete keep[sorted.shift()];
    }
    return keep;
  }

  function mergeSnapshot(a, b) {
    if (!a) return b;
    if (!b) return a;
    var R = Math.min(clampPct(a.R), clampPct(b.R));
    var D = Object.create(null);
    var keys = Object.create(null);
    Object.keys(a.D || {}).forEach(function (k) {
      keys[k] = true;
    });
    Object.keys(b.D || {}).forEach(function (k) {
      keys[k] = true;
    });
    Object.keys(keys).forEach(function (k) {
      var va = a.D && a.D[k] != null ? clampPct(a.D[k]) : R;
      var vb = b.D && b.D[k] != null ? clampPct(b.D[k]) : R;
      D[k] = Math.min(va, vb);
    });
    return { date: a.date || b.date, R: R, D: D };
  }

  function mergeByDayQuiz(a, b) {
    var out = Object.create(null);
    var keys = Object.create(null);
    if (a) Object.keys(a).forEach(function (d) {
      keys[d] = true;
    });
    if (b) Object.keys(b).forEach(function (d) {
      keys[d] = true;
    });
    Object.keys(keys).forEach(function (date) {
      var merged = mergeSnapshot(
        a && a[date] ? { date: date, R: a[date].R, D: a[date].D } : null,
        b && b[date] ? { date: date, R: b[date].R, D: b[date].D } : null
      );
      if (merged) out[date] = { R: merged.R, D: merged.D };
    });
    return out;
  }

  function mergeQuotaCell(a, b) {
    if (!a) return b;
    if (!b) return a;
    var total = Math.min(a.total, b.total);
    if (!Number.isFinite(total)) total = a.total;
    return { total: total, met: !!(a.met || b.met) };
  }

  function mergeQuotaLogQuiz(a, b) {
    var out = Object.create(null);
    var keys = Object.create(null);
    if (a) Object.keys(a).forEach(function (d) {
      keys[d] = true;
    });
    if (b) Object.keys(b).forEach(function (d) {
      keys[d] = true;
    });
    Object.keys(keys).forEach(function (date) {
      var merged = mergeQuotaCell(a && a[date], b && b[date]);
      if (merged) out[date] = merged;
    });
    return out;
  }

  function pruneState(state) {
    state = normalizeState(state);
    Object.keys(state.byDay).forEach(function (qid) {
      state.byDay[qid] = pruneByDayQuiz(state.byDay[qid]);
    });
    Object.keys(state.quotaLog || {}).forEach(function (qid) {
      state.quotaLog[qid] = pruneQuotaLogQuiz(state.quotaLog[qid]);
    });
    return state;
  }

  function mergeStates(a, b) {
    var out = defaultState();
    var ids = Object.create(null);
    Object.keys((a && a.byDay) || {}).forEach(function (q) {
      ids[q] = true;
    });
    Object.keys((b && b.byDay) || {}).forEach(function (q) {
      ids[q] = true;
    });
    Object.keys(ids).forEach(function (quizId) {
      out.byDay[quizId] = mergeByDayQuiz(a && a.byDay && a.byDay[quizId], b && b.byDay && b.byDay[quizId]);
    });
    var qids = Object.create(null);
    Object.keys((a && a.quotaLog) || {}).forEach(function (q) {
      qids[q] = true;
    });
    Object.keys((b && b.quotaLog) || {}).forEach(function (q) {
      qids[q] = true;
    });
    Object.keys(qids).forEach(function (quizId) {
      out.quotaLog[quizId] = mergeQuotaLogQuiz(
        a && a.quotaLog && a.quotaLog[quizId],
        b && b.quotaLog && b.quotaLog[quizId]
      );
    });
    return out;
  }

  function validateQuotaPatchShape(quota) {
    if (!isPlainObject(quota)) return false;
    var total = Number(quota.total);
    if (!Number.isFinite(total) || total < 0 || total > 500) return false;
    if (quota.met != null && quota.met !== true && quota.met !== false) return false;
    return true;
  }

  function validateBroadcastPatch(patch) {
    if (!isPlainObject(patch)) return false;
    if (!QUIZ_ID_RE.test(String(patch.quizId || ''))) return false;
    if (!ISO_DATE_RE.test(String(patch.date || ''))) return false;
    if (isPlainObject(patch.quota)) {
      return validateQuotaPatchShape(patch.quota);
    }
    if (!isPlainObject(patch.snap)) return false;
    var R = Number(patch.snap.R);
    if (!Number.isFinite(R) || R < 0 || R > 100) return false;
    if (patch.snap.D != null && !isPlainObject(patch.snap.D)) return false;
    if (isPlainObject(patch.snap.D)) {
      var ok = true;
      Object.keys(patch.snap.D).forEach(function (k) {
        if (!Object.prototype.hasOwnProperty.call(patch.snap.D, k)) return;
        if (k === '__proto__' || k === 'constructor' || k === 'prototype') ok = false;
        var n = Number(patch.snap.D[k]);
        if (!Number.isFinite(n) || n < 0 || n > 100) ok = false;
      });
      if (!ok) return false;
    }
    return true;
  }

  function applyPatch(state, patch) {
    if (!validateBroadcastPatch(patch)) return state;
    state = normalizeState(state);
    var quizId = String(patch.quizId);
    var date = String(patch.date);
    if (isPlainObject(patch.quota)) {
      if (!state.quotaLog[quizId]) state.quotaLog[quizId] = Object.create(null);
      var prevQ = state.quotaLog[quizId][date];
      var incomingQ = normalizeQuotaCell(patch.quota);
      if (incomingQ) {
        state.quotaLog[quizId][date] = mergeQuotaCell(prevQ, incomingQ);
      }
      return state;
    }
    var incoming = {
      date: date,
      R: clampPct(Number(patch.snap.R)),
      D: normalizeDomainMap(patch.snap.D)
    };
    if (!state.byDay[quizId]) state.byDay[quizId] = Object.create(null);
    var prev = state.byDay[quizId][date];
    var merged = mergeSnapshot(
      prev ? { date: date, R: prev.R, D: prev.D } : null,
      incoming
    );
    state.byDay[quizId][date] = { R: merged.R, D: merged.D };
    return state;
  }

  function applyPendingPatches(state) {
    var merge = getMerge();
    if (!merge || !merge.peekKeyedRecords) return state;
    var patches = merge.peekKeyedRecords(STORAGE_KEY);
    patches.forEach(function (p) {
      state = applyPatch(state, p);
    });
    return state;
  }

  function stateFromRaw(raw) {
    if (raw == null || raw === '') return defaultState();
    if (typeof raw === 'string') {
      try {
        return normalizeState(JSON.parse(raw));
      } catch (e) {
        return defaultState();
      }
    }
    return normalizeState(raw);
  }

  function readRaw(ls) {
    if (!ls) return null;
    try {
      return ls.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function readRawMerged(ls) {
    var local = readRaw(ls);
    return local;
  }

  function writesBlocked() {
    return (
      typeof window !== 'undefined' &&
      window.cloudCramStorageWritesBlocked &&
      window.cloudCramStorageWritesBlocked()
    );
  }

  function pruneQuotaLogQuiz(days) {
    return pruneByDayQuiz(days);
  }

  var WRITE_FAILED = 'readiness_write_failed';
  var WRITE_BLOCKED = 'readiness_write_blocked';

  function persist(ls, state) {
    if (!ls) {
      var noLs = new Error(WRITE_FAILED);
      noLs.code = WRITE_FAILED;
      throw noLs;
    }
    if (writesBlocked()) {
      var blocked = new Error(WRITE_BLOCKED);
      blocked.code = WRITE_BLOCKED;
      throw blocked;
    }
    state = pruneState(state);
    var payload = JSON.stringify(state);
    try {
      ls.setItem(STORAGE_KEY, payload);
    } catch (e) {
      var fail = new Error(WRITE_FAILED);
      fail.code = WRITE_FAILED;
      throw fail;
    }
    try {
      if (ls.getItem(STORAGE_KEY) !== payload) {
        var verify = new Error(WRITE_FAILED);
        verify.code = WRITE_FAILED;
        throw verify;
      }
    } catch (e) {
      if (e && e.code === WRITE_FAILED) throw e;
      var readFail = new Error(WRITE_FAILED);
      readFail.code = WRITE_FAILED;
      throw readFail;
    }
  }

  function mergeQuotaTotalFrozen(prevCell, computedTotal) {
    var engine =
      typeof CloudCramDailyPlanEngine !== 'undefined'
        ? CloudCramDailyPlanEngine
        : null;
    if (engine && engine.freezePlanTotalForDay) {
      return engine.freezePlanTotalForDay(computedTotal, prevCell ? prevCell.total : null);
    }
    if (!prevCell || prevCell.total == null) return computedTotal;
    var stored = parseInt(prevCell.total, 10);
    var computed = parseInt(computedTotal, 10);
    if (!Number.isFinite(stored)) return computed;
    if (!Number.isFinite(computed)) return stored;
    return computed > stored ? stored : computed;
  }

  function ensureQuotaDay(opts) {
    opts = opts || {};
    var quizId = opts.quizId;
    var dateStr = opts.dateStr;
    var total = opts.total;
    var ls = opts.localStorage;
    var locks = opts.locks;
    if (!quizId || !dateStr || !ISO_DATE_RE.test(dateStr) || !ls || writesBlocked()) {
      return Promise.resolve(null);
    }
    var patchAfterWrite = null;
    return syncWrite(
      ls,
      locks,
      function (state) {
        patchAfterWrite = null;
        if (!state.quotaLog[quizId]) state.quotaLog[quizId] = Object.create(null);
        var prev = state.quotaLog[quizId][dateStr];
        var frozenTotal = mergeQuotaTotalFrozen(prev, total);
        var nextMet = !!(prev && prev.met === true);
        if (prev && prev.total === frozenTotal && prev.met === nextMet) return state;
        var nextCell = { total: frozenTotal, met: nextMet };
        state.quotaLog[quizId][dateStr] = nextCell;
        patchAfterWrite = { quizId: quizId, date: dateStr, quota: nextCell };
        return state;
      },
      function () {
        return patchAfterWrite;
      }
    );
  }

  function markQuotaMet(opts) {
    opts = opts || {};
    var quizId = opts.quizId;
    var dateStr = opts.dateStr;
    var ls = opts.localStorage;
    var locks = opts.locks;
    if (!quizId || !dateStr || !ISO_DATE_RE.test(dateStr) || !ls || writesBlocked()) {
      return Promise.resolve(false);
    }
    var changed = false;
    var patchAfterWrite = null;
    return syncWrite(
      ls,
      locks,
      function (state) {
        patchAfterWrite = null;
        if (!state.quotaLog[quizId] || !state.quotaLog[quizId][dateStr]) return state;
        var cell = state.quotaLog[quizId][dateStr];
        if (cell.met) return state;
        cell.met = true;
        changed = true;
        patchAfterWrite = { quizId: quizId, date: dateStr, quota: { total: cell.total, met: true } };
        return state;
      },
      function () {
        return patchAfterWrite;
      }
    ).then(function (state) {
      return { state: state, met: changed };
    });
  }

  function publishPatch(patch) {
    var merge = getMerge();
    if (!merge || !merge.publishKeyedRecord) return;
    merge.publishKeyedRecord(STORAGE_KEY, patch);
  }

  function runLocked(locks, fn) {
    if (locks && locks.request) {
      return locks.request(LOCK_NAME, fn);
    }
    return Promise.resolve(fn());
  }

  function stateJsonEqual(a, b) {
    try {
      return JSON.stringify(a) === JSON.stringify(b);
    } catch (eEq) {
      return false;
    }
  }

  function withLockedWrite(ls, locks, mutator, getPatchAfterWrite) {
    return runLocked(locks, function () {
      var merge = getMerge();
      var current = applyPendingPatches(stateFromRaw(readRawMerged(ls)));
      var beforeJson = JSON.stringify(normalizeState(current));
      var next = normalizeState(mutator(current) || current);
      if (beforeJson === JSON.stringify(next)) {
        return next;
      }
      persist(ls, next);
      var patchAfterWrite = getPatchAfterWrite ? getPatchAfterWrite() : null;
      if (patchAfterWrite) publishPatch(patchAfterWrite);
      if (merge && merge.drainKeyedRecords) {
        merge.drainKeyedRecords(STORAGE_KEY);
      }
      return next;
    });
  }

  function syncWrite(ls, locks, mutator, getPatchAfterWrite) {
    var chained = writeQueue.then(function () {
      return withLockedWrite(ls, locks, mutator, getPatchAfterWrite);
    });
    writeQueue = chained.catch(function () {
      writeQueue = Promise.resolve();
    });
    return chained;
  }

  function recordDailySnapshot(opts) {
    opts = opts || {};
    var quizId = opts.quizId;
    var dateStr = opts.dateStr;
    var readiness = opts.readiness;
    var ls = opts.localStorage;
    var locks = opts.locks;
    if (!quizId || !dateStr || !readiness || !ls) return Promise.resolve(null);
    if (!ISO_DATE_RE.test(dateStr)) return Promise.resolve(null);
  var snap = {
      R: clampPct(Number(readiness.R)),
      D: normalizeDomainMap(readiness.D)
    };
    var patch = { quizId: quizId, date: dateStr, snap: snap };
    if (writesBlocked()) return Promise.resolve(null);
    publishPatch(patch);
    return syncWrite(ls, locks, function (state) {
      if (!state.byDay[quizId]) state.byDay[quizId] = Object.create(null);
      var prev = state.byDay[quizId][dateStr];
      var merged = mergeSnapshot(
        prev ? { date: dateStr, R: prev.R, D: prev.D } : null,
        { date: dateStr, R: snap.R, D: snap.D }
      );
      state.byDay[quizId][dateStr] = { R: merged.R, D: merged.D };
      state.byDay[quizId] = pruneByDayQuiz(state.byDay[quizId]);
      return state;
    });
  }

  function mergeStorageEvent(ev) {
    if (!ev || !ev.newValue) return null;
    try {
      var merged = stateFromRaw(ev.newValue);
      if (ev.oldValue) merged = mergeStates(stateFromRaw(ev.oldValue), merged);
      merged = pruneState(merged);
      return JSON.stringify(merged);
    } catch (e) {
      return ev.newValue;
    }
  }

  return {
    STORAGE_KEY: STORAGE_KEY,
    BY_DAY_MAX_DAYS: BY_DAY_MAX_DAYS,
    defaultState: defaultState,
    normalizeState: normalizeState,
    normalizeDomainMap: normalizeDomainMap,
    normalizeQuotaCell: normalizeQuotaCell,
    mergeStates: mergeStates,
    mergeSnapshot: mergeSnapshot,
    mergeByDayQuiz: mergeByDayQuiz,
    mergeQuotaCell: mergeQuotaCell,
    pruneState: pruneState,
    pruneByDayQuiz: pruneByDayQuiz,
    pruneQuotaLogQuiz: pruneQuotaLogQuiz,
    WRITE_FAILED: WRITE_FAILED,
    validateBroadcastPatch: validateBroadcastPatch,
    validateQuotaPatchShape: validateQuotaPatchShape,
    applyPatch: applyPatch,
    stateFromRaw: stateFromRaw,
    recordDailySnapshot: recordDailySnapshot,
    ensureQuotaDay: ensureQuotaDay,
    markQuotaMet: markQuotaMet,
    mergeQuotaTotalFrozen: mergeQuotaTotalFrozen,
    syncWrite: syncWrite,
    mergeStorageEvent: mergeStorageEvent,
    compareDateStr: compareDateStr
  };
});