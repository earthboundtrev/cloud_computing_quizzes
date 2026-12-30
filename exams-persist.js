/**
 * Exam date + target score per cert (cloudcram_exams_v1) — #97.
 * Last writer wins per quizId by setAt; tombstones block stale revival.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.CloudCramExamsPersist = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var STORAGE_KEY = 'cloudcram_exams_v1';
  var LOCK_NAME = 'cloudcram_exams_v1';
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

  function getPassDefaults() {
    if (typeof CloudCramExamsPassDefaults !== 'undefined') return CloudCramExamsPassDefaults;
    try {
      return require('./exams-pass-defaults.js');
    } catch (e1) {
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
    return Math.round(n * 10) / 10;
  }

  function compareDateStr(a, b) {
    if (a === b) return 0;
    return a < b ? -1 : 1;
  }

  function localTodayYmd(nowMs) {
    var d = nowMs != null ? new Date(nowMs) : new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function parseLocalYmd(ymd) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(ymd || ''));
    if (!m) return null;
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0, 0);
  }

  function isPastLocalDate(dateYmd, nowMs) {
    if (!ISO_DATE_RE.test(String(dateYmd || ''))) return false;
    return compareDateStr(String(dateYmd), localTodayYmd(nowMs)) < 0;
  }

  function defaultState() {
    return Object.create(null);
  }

  function normalizeQuizEntry(raw, opts) {
    opts = opts || {};
    var nowMs = opts.nowMs != null ? opts.nowMs : Date.now();
    if (!isPlainObject(raw)) return null;
    var setAt = String(raw.setAt || '');
    if (!ISO_DATE_RE.test(setAt)) return null;
    if (raw.cleared === true) {
      return { cleared: true, setAt: setAt };
    }
    var date = String(raw.date || '');
    if (!ISO_DATE_RE.test(date)) return null;
    var targetPct = clampPct(Number(raw.targetPct));
    if (!Number.isFinite(Number(raw.targetPct))) return null;
    var taken = raw.taken === true;
    if (isPastLocalDate(date, nowMs) && !taken) return null;
    return {
      date: date,
      targetPct: targetPct,
      setAt: setAt,
      taken: taken
    };
  }

  function normalizeState(raw, opts) {
    var out = defaultState();
    if (!isPlainObject(raw)) return out;
    Object.keys(raw).forEach(function (quizId) {
      if (!QUIZ_ID_RE.test(quizId)) return;
      var norm = normalizeQuizEntry(raw[quizId], opts);
      if (!norm) return;
      if (norm.cleared) {
        out[quizId] = { cleared: true, setAt: norm.setAt };
      } else {
        out[quizId] = {
          date: norm.date,
          targetPct: norm.targetPct,
          setAt: norm.setAt,
          taken: norm.taken
        };
      }
    });
    return out;
  }

  function mergeQuizEntry(a, b, opts) {
    if (!a && !b) return null;
    if (!a) return normalizeQuizEntry(b, opts);
    if (!b) return normalizeQuizEntry(a, opts);
    var cmp = compareDateStr(String(a.setAt || ''), String(b.setAt || ''));
    var pick = cmp > 0 ? a : b;
    return normalizeQuizEntry(pick, opts);
  }

  function mergeStates(a, b, opts) {
    var out = defaultState();
    var ids = Object.create(null);
    Object.keys(a || {}).forEach(function (q) {
      ids[q] = true;
    });
    Object.keys(b || {}).forEach(function (q) {
      ids[q] = true;
    });
    Object.keys(ids).forEach(function (quizId) {
      var merged = mergeQuizEntry(a && a[quizId], b && b[quizId], opts);
      if (!merged) return;
      if (merged.cleared) out[quizId] = { cleared: true, setAt: merged.setAt };
      else {
        out[quizId] = {
          date: merged.date,
          targetPct: merged.targetPct,
          setAt: merged.setAt,
          taken: merged.taken
        };
      }
    });
    return out;
  }

  function getActiveRecord(state, quizId) {
    if (!state || !quizId) return null;
    var row = state[quizId];
    if (!row || row.cleared) return null;
    return row;
  }

  function validateBroadcastPatch(patch) {
    if (!isPlainObject(patch)) return false;
    if (!QUIZ_ID_RE.test(String(patch.quizId || ''))) return false;
    if (!isPlainObject(patch.record)) return false;
    var rec = patch.record;
    if (!ISO_DATE_RE.test(String(rec.setAt || ''))) return false;
    if (rec.cleared === true) return true;
    if (!ISO_DATE_RE.test(String(rec.date || ''))) return false;
    var tp = Number(rec.targetPct);
    if (!Number.isFinite(tp) || tp < 0 || tp > 100) return false;
    if (rec.taken != null && rec.taken !== true && rec.taken !== false) return false;
    return true;
  }

  function applyPatch(state, patch) {
    if (!validateBroadcastPatch(patch)) return state;
    state = normalizeState(state);
    var quizId = String(patch.quizId);
    var merged = mergeQuizEntry(state[quizId], patch.record, {});
    if (!merged) {
      delete state[quizId];
      return state;
    }
    if (merged.cleared) state[quizId] = { cleared: true, setAt: merged.setAt };
    else {
      state[quizId] = {
        date: merged.date,
        targetPct: merged.targetPct,
        setAt: merged.setAt,
        taken: merged.taken
      };
    }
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

  function stateFromRaw(raw, opts) {
    if (raw == null || raw === '') return defaultState();
    if (typeof raw === 'string') {
      try {
        return normalizeState(JSON.parse(raw), opts);
      } catch (e) {
        return defaultState();
      }
    }
    return normalizeState(raw, opts);
  }

  function readRaw(ls) {
    if (!ls) return null;
    try {
      return ls.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function writesBlocked() {
    return (
      typeof window !== 'undefined' &&
      window.cloudCramStorageWritesBlocked &&
      window.cloudCramStorageWritesBlocked()
    );
  }

  var WRITE_FAILED = 'exams_write_failed';
  var WRITE_BLOCKED = 'exams_write_blocked';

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

  function publishPatch(patch) {
    var merge = getMerge();
    if (!merge || !merge.publishKeyedRecord) return;
    merge.publishKeyedRecord(STORAGE_KEY, patch);
  }

  function runLocked(locks, fn) {
    if (locks && locks.request) {
      return locks.request(LOCK_NAME, fn);
    }
    return new Promise(function (resolve, reject) {
      try {
        resolve(fn());
      } catch (e) {
        reject(e);
      }
    });
  }

  function withLockedWrite(ls, locks, mutator, patchAfterWrite) {
    return runLocked(locks, function () {
      var merge = getMerge();
      var current = applyPendingPatches(stateFromRaw(readRaw(ls)));
      var next = mutator(current) || current;
      next = normalizeState(next);
      persist(ls, next);
      if (patchAfterWrite) {
        publishPatch(patchAfterWrite);
      }
      if (merge && merge.drainKeyedRecords) {
        merge.drainKeyedRecords(STORAGE_KEY);
      }
      return next;
    });
  }

  function syncWrite(ls, locks, mutator, patchAfterWrite) {
    var chained = writeQueue.then(function () {
      return withLockedWrite(ls, locks, mutator, patchAfterWrite);
    });
    writeQueue = chained.catch(function () {
      writeQueue = Promise.resolve();
    });
    return chained;
  }

  function readState(ls, locks) {
    if (locks && locks.request) {
      return runLocked(locks, function () {
        return applyPendingPatches(stateFromRaw(readRaw(ls)));
      });
    }
    return Promise.resolve(applyPendingPatches(stateFromRaw(readRaw(ls))));
  }

  function defaultTargetForQuiz(quizId) {
    var api = getPassDefaults();
    if (api && api.defaultTargetPct) return api.defaultTargetPct(quizId);
    return 70;
  }

  function buildSetRecord(quizId, dateYmd, targetPct, opts) {
    opts = opts || {};
    var setAt = opts.setAt || localTodayYmd(opts.nowMs);
    return {
      date: String(dateYmd),
      targetPct: clampPct(targetPct != null ? Number(targetPct) : defaultTargetForQuiz(quizId)),
      setAt: setAt,
      taken: opts.taken === true
    };
  }

  function setExamTarget(opts) {
    opts = opts || {};
    var quizId = opts.quizId;
    var dateYmd = opts.dateYmd;
    var ls = opts.localStorage || (typeof localStorage !== 'undefined' ? localStorage : null);
    var locks = opts.locks;
    if (!quizId || !ISO_DATE_RE.test(String(dateYmd || '')) || !ls) {
      return Promise.resolve(null);
    }
    var record = buildSetRecord(quizId, dateYmd, opts.targetPct, {
      setAt: opts.setAt,
      nowMs: opts.nowMs,
      taken: opts.taken
    });
    var patch = { quizId: quizId, record: record };
    return syncWrite(
      ls,
      locks,
      function (state) {
        var merged = mergeQuizEntry(state[quizId], record, { nowMs: opts.nowMs });
        if (!merged) delete state[quizId];
        else if (merged.cleared) state[quizId] = { cleared: true, setAt: merged.setAt };
        else {
          state[quizId] = {
            date: merged.date,
            targetPct: merged.targetPct,
            setAt: merged.setAt,
            taken: merged.taken
          };
        }
        return state;
      },
      patch
    );
  }

  function clearExamTarget(opts) {
    opts = opts || {};
    var quizId = opts.quizId;
    var ls = opts.localStorage || (typeof localStorage !== 'undefined' ? localStorage : null);
    var locks = opts.locks;
    if (!quizId || !ls) return Promise.resolve(null);
    var record = { cleared: true, setAt: opts.setAt || localTodayYmd(opts.nowMs) };
    var patch = { quizId: quizId, record: record };
    return syncWrite(
      ls,
      locks,
      function (state) {
        var merged = mergeQuizEntry(state[quizId], record, { nowMs: opts.nowMs });
        if (!merged || !merged.cleared) {
          if (merged && !merged.cleared) state[quizId] = {
            date: merged.date,
            targetPct: merged.targetPct,
            setAt: merged.setAt,
            taken: merged.taken
          };
          else delete state[quizId];
        } else state[quizId] = { cleared: true, setAt: merged.setAt };
        return state;
      },
      patch
    );
  }

  function mergeStorageEvent(ev) {
    if (!ev || !ev.newValue) return null;
    try {
      var merged = stateFromRaw(ev.newValue);
      if (ev.oldValue) merged = mergeStates(stateFromRaw(ev.oldValue), merged);
      return JSON.stringify(merged);
    } catch (e) {
      return ev.newValue;
    }
  }

  function daysUntilLocal(dateYmd, nowMs) {
    var today = localTodayYmd(nowMs);
    var from = parseLocalYmd(today);
    var to = parseLocalYmd(dateYmd);
    if (!from || !to) return null;
    return Math.round((to.getTime() - from.getTime()) / 86400000);
  }

  return {
    STORAGE_KEY: STORAGE_KEY,
    ISO_DATE_RE: ISO_DATE_RE,
    QUIZ_ID_RE: QUIZ_ID_RE,
    defaultState: defaultState,
    normalizeState: normalizeState,
    normalizeQuizEntry: normalizeQuizEntry,
    mergeStates: mergeStates,
    mergeQuizEntry: mergeQuizEntry,
    getActiveRecord: getActiveRecord,
    validateBroadcastPatch: validateBroadcastPatch,
    applyPatch: applyPatch,
    stateFromRaw: stateFromRaw,
    readState: readState,
    setExamTarget: setExamTarget,
    clearExamTarget: clearExamTarget,
    syncWrite: syncWrite,
    mergeStorageEvent: mergeStorageEvent,
    localTodayYmd: localTodayYmd,
    isPastLocalDate: isPastLocalDate,
    daysUntilLocal: daysUntilLocal,
    compareDateStr: compareDateStr,
    defaultTargetForQuiz: defaultTargetForQuiz,
    clampPct: clampPct,
    WRITE_FAILED: WRITE_FAILED,
    WRITE_BLOCKED: WRITE_BLOCKED
  };
});