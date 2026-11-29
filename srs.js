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
  var writeQueue = Promise.resolve();
  var sessionClearedCounter = 0;
  var persistRequested = false;
  var reviewListeners = [];
  var memoryState = null;
  var QUOTA_SHOW_KEY = 'cloudcram_srs_quota_show';

  function qKey(quizId, questionId) {
    return String(quizId) + ':' + String(questionId);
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
      migratedAt: null,
      lastSeenDate: null
    };
  }

  function normalizeItem(raw) {
    if (!raw || typeof raw !== 'object') return null;
    return {
      step: Math.max(0, parseInt(raw.step, 10) || 0),
      due: raw.due ? String(raw.due) : null,
      lastReviewed: raw.lastReviewed ? String(raw.lastReviewed) : null,
      lastForwardDate: raw.lastForwardDate ? String(raw.lastForwardDate) : null,
      rev: Math.max(0, parseInt(raw.rev, 10) || 0),
      phase: raw.phase === 'mastered_check' ? 'mastered_check' : 'ladder'
    };
  }

  function normalizeState(raw) {
    var s = defaultState();
    if (!raw || typeof raw !== 'object') return s;
    s.v = raw.v === STATE_VERSION ? STATE_VERSION : STATE_VERSION;
    s.migratedAt = raw.migratedAt ? String(raw.migratedAt) : null;
    s.lastSeenDate = raw.lastSeenDate ? String(raw.lastSeenDate) : null;
    s.items = Object.create(null);
    s.mastered = Object.create(null);
    if (raw.items && typeof raw.items === 'object') {
      Object.keys(raw.items).forEach(function (k) {
        var it = normalizeItem(raw.items[k]);
        if (it && it.due) s.items[k] = it;
      });
    }
    if (raw.mastered && typeof raw.mastered === 'object') {
      Object.keys(raw.mastered).forEach(function (k) {
        if (raw.mastered[k]) s.mastered[k] = true;
      });
    }
    return s;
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
    if (peerSrsRaw && raw) {
      try {
        var merged = mergeItems(normalizeState(JSON.parse(raw)), normalizeState(JSON.parse(peerSrsRaw)));
        return JSON.stringify(merged);
      } catch (e) {}
    }
    return raw;
  }

  function persistState(state) {
    if (typeof window !== 'undefined' && window.cloudCramStorageWritesBlocked && window.cloudCramStorageWritesBlocked()) {
      return;
    }
    var ls = deps.getLocalStorage();
    if (!ls) return;
    maybePersistStorage();
    try {
      ls.setItem(STORAGE_KEY, JSON.stringify(state));
      memoryState = null;
    } catch (e) {
      memoryState = normalizeState(state);
      markQuotaNoticePending();
    }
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

  function renderQuotaNotice() {
    if (typeof document === 'undefined') return;
    if (!quotaNoticePending()) return;
    var hostId = 'srs-quota-notice-host';
    var host = document.getElementById(hostId);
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
    if (memoryState) return normalizeState(memoryState);
    var raw = readRawMerged();
    if (!raw) return defaultState();
    try {
      var parsed = JSON.parse(raw);
      return normalizeState(parsed);
    } catch (e) {
      return defaultState();
    }
  }

  function mergeItems(local, incoming) {
    var out = normalizeState(local);
    var other = normalizeState(incoming);
    Object.keys(other.mastered).forEach(function (k) {
      out.mastered[k] = out.mastered[k] || other.mastered[k];
    });
    Object.keys(other.items).forEach(function (k) {
      var a = out.items[k];
      var b = other.items[k];
      if (!b) return;
      if (!a || (b.rev || 0) > (a.rev || 0)) out.items[k] = normalizeItem(b);
    });
    if (other.migratedAt && !out.migratedAt) out.migratedAt = other.migratedAt;
    if (other.lastSeenDate && (!out.lastSeenDate || compareDateStr(other.lastSeenDate, out.lastSeenDate) > 0)) {
      out.lastSeenDate = other.lastSeenDate;
    }
    return out;
  }

  function nextStepAfterCorrect(step) {
    var s = parseInt(step, 10) || 0;
    if (s >= STEP_INTERVALS.length) return null;
    return s + 1;
  }

  function isDue(item, today) {
    if (!item || !item.due) return false;
    return compareDateStr(item.due, today) <= 0;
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
    if (examDate && compareDateStr(examDate, due) < 0 && compareDateStr(examDate, today) > 0) {
      due = examDate;
    }
    return due;
  }

  function hashKey(key) {
    var h = 0;
    var s = String(key);
    for (var i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
    return h;
  }

  function eventId(qk, today, step) {
    return qk + ':' + today + ':' + step;
  }

  function emitReview(payload) {
    var g = rootGlobal();
    if (g && g.CloudCramGame && typeof g.CloudCramGame.onReview === 'function') {
      g.CloudCramGame.onReview(payload);
    }
    reviewListeners.forEach(function (fn) {
      try {
        fn(payload);
      } catch (e) {}
    });
  }

  function registerOnReview(fn) {
    if (typeof fn !== 'function') return;
    if (reviewListeners.indexOf(fn) >= 0) return;
    reviewListeners.push(fn);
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
    }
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
        eventId: eventId(key, today, prevStep || 1)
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
      delete state.items[key];
      state.mastered[key] = true;
      cleared = true;
      hook = {
        qKey: key,
        quizId: quizId,
        wasDue: true,
        correct: true,
        step: 'mastered_check',
        eventId: eventId(key, today, 'mc')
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
        eventId: eventId(key, today, item.step)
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
      eventId: eventId(key, today, item.step)
    };
    if (item.step >= STEP_INTERVALS.length) {
      /* next interval is mastered_check scheduling on following correct */
    }
    return { state: state, cleared: cleared, hook: hook };
  }

  function withLockedWrite(mutator) {
    var chained = writeQueue.then(function () {
      function doWrite() {
        var current = normalizeState(stateFromRaw(readRawMerged()));
        var next = mutator(current);
        if (!next) return current;
        persistState(next);
        return next;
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
    try {
      return normalizeState(JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }

  function recordResult(quizId, questionId, correct, opts) {
    var hookOut = null;
    var cleared = false;
    return withLockedWrite(function (state) {
      var res = applyRecord(state, quizId, questionId, correct, opts);
      hookOut = res.hook;
      cleared = res.cleared;
      return res.state;
    }).then(function () {
      if (cleared) sessionClearedCounter++;
      if (hookOut) emitReview(hookOut);
      refreshUiSoon();
      return hookOut;
    });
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
      return compareDateStr(a.item.due, b.item.due);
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

  function formatResultsLine(sessionCleared) {
    var n = typeof sessionCleared === 'number' ? sessionCleared : sessionClearedCounter;
    if (n > 0) {
      return n + ' review' + (n === 1 ? '' : 's') + ' cleared · next review scheduled';
    }
    if (countDueTotal() === 0) return 'All caught up';
    return '';
  }

  function importState(raw) {
    return withLockedWrite(function (state) {
      var current = stateFromRaw(readRawMerged());
      var incoming = null;
      if (typeof raw === 'string') {
        try {
          incoming = normalizeState(JSON.parse(raw));
        } catch (e) {
          return null;
        }
      } else if (raw && typeof raw === 'object') {
        incoming = normalizeState(raw);
      }
      if (!incoming) return null;
      var merged = mergeItems(current, incoming);
      applyRetiredMap(merged);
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
        if (!validIdSet[qid]) delete state.items[k];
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
    Object.keys(state.items).forEach(function (k) {
      var colon = k.indexOf(':');
      if (colon < 0) return;
      var quizId = k.slice(0, colon);
      var qid = k.slice(colon + 1);
      if (map.replace[qid]) {
        var nk = qKey(quizId, map.replace[qid]);
        if (!state.items[nk]) state.items[nk] = state.items[k];
        delete state.items[k];
        if (state.mastered[k]) {
          state.mastered[nk] = true;
          delete state.mastered[k];
        }
        return;
      }
      if (map.retired[qid]) {
        delete state.items[k];
        delete state.mastered[k];
      }
    });
  }

  function fetchRetiredIdsIfNeeded() {
    if (!deps.fetchRetired || deps.retiredMap || typeof fetch !== 'function') return Promise.resolve();
    return fetch('/data/retired-ids.json')
      .then(function (r) {
        if (!r.ok) return null;
        return r.json();
      })
      .then(function (data) {
        if (data) deps.retiredMap = loadRetiredMapFromData(data);
      })
      .catch(function () {});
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
    if (!summary.total) {
      container.classList.add('hidden');
      return;
    }
    container.classList.remove('hidden');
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
      var href = id + '_quiz.html';
      if (typeof window !== 'undefined' && window.QUIZ_CONFIG) {
        for (var i = 0; i < window.QUIZ_CONFIG.length; i++) {
          if (window.QUIZ_CONFIG[i].id === id) {
            href = window.QUIZ_CONFIG[i].href;
            break;
          }
        }
      }
      return href + '?review=1';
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
        if (ev.newValue != null) peerSrsRaw = ev.newValue;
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
    return writeQueue;
  }

  function initDom() {
    if (typeof document === 'undefined') return;
    fetchRetiredIdsIfNeeded().then(function () {
      return ensureMigrated();
    }).then(function () {
      return withLockedWrite(function (state) {
        applyRetiredMap(state);
        return state;
      });
    }).then(function () {
      renderQuotaNotice();
      renderReviewCard();
      onUiRefresh(function () {
        renderQuotaNotice();
        renderReviewCard();
      });
      scheduleMidnightRefresh();
      initStorageListener();
    });
  }

  function shutdownForTests() {
    if (midnightTimer) {
      clearTimeout(midnightTimer);
      midnightTimer = null;
    }
    uiListeners.length = 0;
    reviewListeners.length = 0;
    peerSrsRaw = null;
    sessionClearedCounter = 0;
    persistRequested = false;
    memoryState = null;
    writeQueue = Promise.resolve();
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
    recordResult: recordResult,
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
    importState: importState,
    ensureMigrated: ensureMigrated,
    pruneBankIds: pruneBankIds,
    loadState: loadState,
    persistState: persistState,
    mergeItems: mergeItems,
    setDeps: function (overrides) {
      if (overrides.localStorage) deps._localStorage = overrides.localStorage;
      if (overrides.now) deps.now = overrides.now;
      if (overrides.locks !== undefined) deps.locks = overrides.locks;
      if (overrides.storageEventTarget !== undefined) deps.storageEventTarget = overrides.storageEventTarget;
      if (overrides.retiredMap !== undefined) deps.retiredMap = overrides.retiredMap;
      if (overrides.fetchRetired !== undefined) deps.fetchRetired = overrides.fetchRetired;
      if (overrides.storagePersist !== undefined) deps.storagePersist = overrides.storagePersist;
    },
    onUiRefresh: onUiRefresh,
    renderReviewCard: renderReviewCard,
    renderQuotaNotice: renderQuotaNotice,
    quotaNoticePending: quotaNoticePending,
    markQuotaNoticePending: markQuotaNoticePending,
    clearQuotaNoticePending: clearQuotaNoticePending,
    renderTrackChip: renderTrackChip,
    registerOnReview: registerOnReview,
    eventId: eventId,
    shutdownForTests: shutdownForTests,
    todayStr: todayStr,
    addDaysStr: addDaysStr,
    loadRetiredMapFromData: loadRetiredMapFromData,
    applyRetiredMap: applyRetiredMap,
    resetSessionClearedCounter: function () {
      sessionClearedCounter = 0;
    },
    getSessionClearedCounter: function () {
      return sessionClearedCounter;
    }
  };
});