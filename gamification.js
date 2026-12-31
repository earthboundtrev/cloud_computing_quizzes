/**
 * Goal-based study streak, daily goal, freezes, repair, vacation — local-only (#68).
 * window.CloudCramGame
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.CloudCramGame = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var STORAGE_KEY = 'cloudcram_game_v1';
  var STORAGE_CORRUPT = 'cloudcram_game_v1_corrupt';
  var LOCK_NAME = 'cloudcram_game_v1';
  var OLD_STREAK_KEY = 'cloudcram_study_streak';
  var OLD_LAST_DATE_KEY = 'cloudcram_study_last_date';
  var STATE_VERSION = 1;
  var REPAIR_OFFER_MS = 48 * 60 * 60 * 1000;
  var REPAIR_WINDOW_MS = 72 * 60 * 60 * 1000;
  var REPAIR_COOLDOWN_MS = 30 * 24 * 60 * 60 * 1000;
  var VACATION_MAX_DAYS = 14;
  var VACATION_MAX_USES_PER_YEAR = 2;
  var GOAL_CHOICES = [3, 10, 20, 40];
  var FULL_SESSION_QUESTIONS = 40;

  function xpApi() {
    var g = typeof globalThis !== 'undefined' ? globalThis : null;
    return (g && g.CloudCramXp) || null;
  }

  function badgesApi() {
    var g = typeof globalThis !== 'undefined' ? globalThis : null;
    return (g && g.CloudCramBadges) || null;
  }

  function rhcsa10IdApi() {
    var g = typeof globalThis !== 'undefined' ? globalThis : null;
    return (g && g.CloudCramRhcsa10Ids) || null;
  }

  function rhcsa10CanonQuestionId(raw) {
    var api = rhcsa10IdApi();
    return api ? api.canonicalQuestionId(raw) : raw;
  }

  function reservedKeyNameApi() {
    var g = typeof globalThis !== 'undefined' ? globalThis : null;
    if (g && g.CloudCramReservedKeyNames) {
      return g.CloudCramReservedKeyNames;
    }
    if (g && g.CloudCramDataImport && g.CloudCramDataImport.isReservedKeyName) {
      return { isReservedKeyName: g.CloudCramDataImport.isReservedKeyName };
    }
    try {
      return require('./reserved-key-names.js');
    } catch (e0) {
      return null;
    }
  }

  function isReservedKeyName(key) {
    var api = reservedKeyNameApi();
    if (api && typeof api.isReservedKeyName === 'function') {
      return api.isReservedKeyName(key);
    }
    return key === '__proto__' || key === 'constructor' || key === 'prototype';
  }

  function copyAllowedAnswerDedup(raw) {
    var out = Object.create(null);
    if (!raw || typeof raw !== 'object') {
      return out;
    }
    Object.keys(raw).forEach(function (k) {
      if (isReservedKeyName(k)) {
        return;
      }
      if (raw[k]) {
        out[k] = true;
      }
    });
    return out;
  }

  function rhcsa10NormalizeDedup(dedup) {
    var api = rhcsa10IdApi();
    var allowed = copyAllowedAnswerDedup(dedup);
    if (api) {
      return api.normalizeAnswerDedup(allowed);
    }
    return allowed;
  }
  var MS_DAY = 24 * 60 * 60 * 1000;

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
    storageMerge: null
  };

  function getStorageMerge() {
    if (deps.storageMerge) return deps.storageMerge;
    return typeof CloudCramStorageMerge !== 'undefined' ? CloudCramStorageMerge : null;
  }

  var uiListeners = [];
  var midnightTimer = null;
  var peerGameRaw = null;
  var storageHealTimer = null;
  var MAX_RMW_ATTEMPTS = 24;
  var RMW_YIELD_MS = 8;

  function delayMs(ms) {
    return Promise.resolve().then(function () {
      return new Promise(function (resolve) {
        setTimeout(resolve, ms);
      });
    });
  }

  function todayStr(d) {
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
    var p = s.split('-');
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

  function daysBetween(a, b) {
    var da = parseDateStr(a).getTime();
    var db = parseDateStr(b).getTime();
    return Math.round((db - da) / MS_DAY);
  }

  function defaultState() {
    return {
      v: STATE_VERSION,
      dailyGoal: 3,
      pendingGoal: null,
      soundOn: true,
      firstRunDone: false,
      streak: 0,
      best: 0,
      freezes: 0,
      lastSeenDate: null,
      freezeEarnProgress: 0,
      dayRecords: {},
      answerDedup: {},
      repair: null,
      vacation: null,
      notices: {},
      migratedFrom: null,
      migratedAt: null,
      lastProcessedDate: null,
      maxTimestampSeen: 0,
      repairUses: [],
      vacationUses: [],
      hadStreakBreak: false,
      lastProcessWallMs: 0,
      lastRepairCompletedAt: 0,
      vacationStartedAt: 0,
      vacationEndedAt: 0,
      settingsRevision: { soundOn: 0, goal: 0 },
      xpEvents: Object.create(null),
      totalXp: 0,
      badges: {
        earned: Object.create(null),
        examSessions: Object.create(null),
        reviewEvents: Object.create(null),
        reviewsCleared: 0,
        certPassedDate: null,
        certPassedRevision: 0,
        backfillDone: false,
        comebackPending: false
      }
    };
  }

  function normalizeSettingsRevision(raw) {
    var rev = raw && typeof raw === 'object' ? raw : {};
    return {
      soundOn: Math.max(0, parseInt(rev.soundOn, 10) || 0),
      goal: Math.max(0, parseInt(rev.goal, 10) || 0)
    };
  }

  function bumpSettingsRevision(state, key) {
    if (!state.settingsRevision) state.settingsRevision = normalizeSettingsRevision(null);
    var ts = effectiveNow(state, deps.now());
    var prev = state.settingsRevision[key] || 0;
    state.settingsRevision[key] = Math.max(ts, prev + 1);
  }

  function mergeSettingsFields(base, other, out) {
    var baseRev = normalizeSettingsRevision(base.settingsRevision);
    var otherRev = normalizeSettingsRevision(other.settingsRevision);
    if (otherRev.goal > baseRev.goal) {
      out.dailyGoal = other.dailyGoal;
      out.pendingGoal = other.pendingGoal ? Object.assign({}, other.pendingGoal) : null;
      out.settingsRevision.goal = otherRev.goal;
    } else if (otherRev.goal < baseRev.goal) {
      out.dailyGoal = base.dailyGoal;
      out.pendingGoal = base.pendingGoal ? Object.assign({}, base.pendingGoal) : null;
      out.settingsRevision.goal = baseRev.goal;
    } else {
      out.dailyGoal = Math.max(base.dailyGoal, other.dailyGoal);
      if (base.pendingGoal && other.pendingGoal) {
        out.pendingGoal =
          compareDateStr(base.pendingGoal.fromDate, other.pendingGoal.fromDate) >= 0
            ? Object.assign({}, base.pendingGoal)
            : Object.assign({}, other.pendingGoal);
      } else {
        out.pendingGoal = base.pendingGoal || other.pendingGoal || null;
        if (out.pendingGoal) out.pendingGoal = Object.assign({}, out.pendingGoal);
      }
      out.settingsRevision.goal = baseRev.goal;
    }
    if (otherRev.soundOn > baseRev.soundOn) {
      out.soundOn = other.soundOn;
      out.settingsRevision.soundOn = otherRev.soundOn;
    } else if (otherRev.soundOn < baseRev.soundOn) {
      out.soundOn = base.soundOn;
      out.settingsRevision.soundOn = baseRev.soundOn;
    } else {
      out.soundOn = other.soundOn;
      out.settingsRevision.soundOn = baseRev.soundOn;
    }
  }

  function ensureRepairMissedDays(repair) {
    if (!repair) return [];
    if (!Array.isArray(repair.missedDays)) {
      repair.missedDays = repair.missedDay ? [repair.missedDay] : [];
    }
    return repair.missedDays;
  }

  function addRepairMissedDay(repair, dateStr) {
    var days = ensureRepairMissedDays(repair);
    if (days.indexOf(dateStr) < 0) days.push(dateStr);
    if (!repair.missedDay) repair.missedDay = dateStr;
    return days;
  }

  function syncRepairMissedDaysFromRecords(state) {
    if (!state.repair) return [];
    var repair = state.repair;
    ensureRepairMissedDays(repair);
    var anchor = repair.missedDay;
    if (!anchor) return repair.missedDays;
    addRepairMissedDay(repair, anchor);
    Object.keys(state.dayRecords).forEach(function (d) {
      if (compareDateStr(d, anchor) < 0) return;
      var rec = state.dayRecords[d];
      if (rec && rec.kind === 'missed' && !rec.met) {
        addRepairMissedDay(repair, d);
      }
    });
    return repair.missedDays;
  }

  function allRepairGapDaysMet(state) {
    if (!state.repair) return false;
    syncRepairMissedDaysFromRecords(state);
    var list = ensureRepairMissedDays(state.repair);
    if (!list.length) return false;
    return list.every(function (day) {
      var rec = state.dayRecords[day];
      return rec && rec.met;
    });
  }

  function markRepairMissedDaysRepaired(state) {
    if (!state.repair) return;
    syncRepairMissedDaysFromRecords(state);
    ensureRepairMissedDays(state.repair).forEach(function (d) {
      markDayKind(state, d, 'repaired');
    });
  }

  function completeRepairSuccess(state) {
    if (!state.repair) return;
    var restore = state.repair.streakAtBreak || 0;
    state.streak = restore;
    if (state.streak > state.best) state.best = state.streak;
    markRepairMissedDaysRepaired(state);
    state.hadStreakBreak = false;
    state.lastRepairCompletedAt = effectiveNow(state, deps.now());
    state.repairUses.push(state.lastRepairCompletedAt);
    state.repair = null;
  }

  function normalizeDayRecord(rec) {
    if (!rec || typeof rec !== 'object') rec = {};
    return {
      answers: Math.max(0, parseInt(rec.answers, 10) || 0),
      met: !!rec.met,
      celebrated: !!rec.celebrated,
      streakAwarded: !!rec.streakAwarded,
      kind: rec.kind || 'normal',
      shortOnly: !!rec.shortOnly,
      hadFullSession: !!rec.hadFullSession
    };
  }

  function normalizeState(raw) {
    if (!raw || typeof raw !== 'object') return defaultState();
    var s = defaultState();
    if (raw.v !== STATE_VERSION) return s;
    s.dailyGoal = GOAL_CHOICES.indexOf(raw.dailyGoal) >= 0 ? raw.dailyGoal : 3;
    s.pendingGoal =
      raw.pendingGoal && GOAL_CHOICES.indexOf(raw.pendingGoal.goal) >= 0
        ? { goal: raw.pendingGoal.goal, fromDate: String(raw.pendingGoal.fromDate || '') }
        : null;
    s.soundOn = raw.soundOn !== false;
    s.firstRunDone = !!raw.firstRunDone;
    s.streak = Math.max(0, parseInt(raw.streak, 10) || 0);
    s.best = Math.max(s.streak, Math.max(0, parseInt(raw.best, 10) || 0));
    s.freezes = Math.min(2, Math.max(0, parseInt(raw.freezes, 10) || 0));
    s.lastSeenDate = raw.lastSeenDate ? String(raw.lastSeenDate) : null;
    s.freezeEarnProgress = Math.max(0, Math.min(6, parseInt(raw.freezeEarnProgress, 10) || 0));
    s.dayRecords = {};
    if (raw.dayRecords && typeof raw.dayRecords === 'object') {
      Object.keys(raw.dayRecords).forEach(function (k) {
        s.dayRecords[k] = normalizeDayRecord(raw.dayRecords[k]);
      });
    }
    s.answerDedup = rhcsa10NormalizeDedup(raw.answerDedup);
    if (raw.repair && typeof raw.repair === 'object') {
      s.repair = Object.assign({ metDays: [] }, raw.repair);
      if (!Array.isArray(s.repair.metDays)) s.repair.metDays = [];
    } else {
      s.repair = null;
    }
    s.vacation = raw.vacation && typeof raw.vacation === 'object' ? Object.assign({}, raw.vacation) : null;
    s.notices = raw.notices && typeof raw.notices === 'object' ? Object.assign({}, raw.notices) : {};
    s.migratedFrom = raw.migratedFrom || null;
    s.migratedAt = raw.migratedAt || null;
    s.lastProcessedDate = raw.lastProcessedDate ? String(raw.lastProcessedDate) : null;
    s.maxTimestampSeen = Math.max(0, parseInt(raw.maxTimestampSeen, 10) || 0);
    s.repairUses = Array.isArray(raw.repairUses) ? raw.repairUses.slice() : [];
    s.vacationUses = Array.isArray(raw.vacationUses) ? raw.vacationUses.slice() : [];
    s.hadStreakBreak = !!raw.hadStreakBreak;
    s.lastProcessWallMs = parseInt(raw.lastProcessWallMs, 10) || 0;
    s.lastRepairCompletedAt = parseInt(raw.lastRepairCompletedAt, 10) || 0;
    s.vacationStartedAt = parseInt(raw.vacationStartedAt, 10) || 0;
    s.vacationEndedAt = parseInt(raw.vacationEndedAt, 10) || 0;
    s.settingsRevision = normalizeSettingsRevision(raw.settingsRevision);
    var xp = xpApi();
    if (xp) {
      s.xpEvents = xp.normalizeXpEvents(raw.xpEvents);
      s.totalXp = xp.clampTotalXp(raw.totalXp);
      xp.reconcileTotalXp(s);
    } else {
      s.xpEvents = Object.create(null);
      s.totalXp = 0;
    }
    var badges = badgesApi();
    if (badges && badges.normalizeBadges) {
      s.badges = badges.normalizeBadges(raw.badges);
    } else if (raw.badges && typeof raw.badges === 'object') {
      s.badges = defaultState().badges;
    }
    if (s.repair) ensureRepairMissedDays(s.repair);
    return s;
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
    var local = readRaw();
    if (!peerGameRaw) return local;
    if (!local) return peerGameRaw;
    try {
      return JSON.stringify(mergeStates(stateFromRaw(local), stateFromRaw(peerGameRaw)));
    } catch (e) {
      return local;
    }
  }

  function stateCoversDedup(diskRaw, expected) {
    if (!expected || !expected.answerDedup) return true;
    if (!diskRaw) return false;
    var disk = stateFromRaw(diskRaw);
    return Object.keys(expected.answerDedup).every(function (k) {
      return disk.answerDedup && disk.answerDedup[k];
    });
  }

  function diskCoversPendingAnswers(diskRaw, expected) {
    if (!stateCoversDedup(diskRaw, expected)) return false;
    var merge = getStorageMerge();
    if (!merge || !merge.peekGameAnswers) return true;
    var disk = stateFromRaw(diskRaw);
    var pending = merge.peekGameAnswers();
    for (var i = 0; i < pending.length; i++) {
      var msg = pending[i];
      var todayKey = msg.today || effectiveToday(disk, deps.now());
      var key = todayKey + ':' + String(msg.sessionId) + ':' + String(msg.questionId);
      if (!disk.answerDedup || !disk.answerDedup[key]) return false;
    }
    return true;
  }

  function mergeGameStorageEvent(ev) {
    if (!ev || !ev.newValue) return null;
    try {
      var merged = stateFromRaw(ev.newValue);
      if (ev.oldValue) merged = mergeStates(stateFromRaw(ev.oldValue), merged);
      if (peerGameRaw) merged = mergeStates(stateFromRaw(peerGameRaw), merged);
      return JSON.stringify(merged);
    } catch (e) {
      return ev.newValue;
    }
  }

  function loadState() {
    var raw = readRaw();
    if (!raw) {
      var s = defaultState();
      migrateFromLegacy(s);
      return s;
    }
    try {
      var parsed = JSON.parse(raw);
      if (!parsed || parsed.v !== STATE_VERSION) {
        storeCorruptOnce(raw);
        return defaultState();
      }
      var s = normalizeState(parsed);
      if (!s.migratedFrom && !deps.getLocalStorage().getItem(STORAGE_CORRUPT)) {
        migrateFromLegacy(s);
      }
      return s;
    } catch (e) {
      storeCorruptOnce(raw);
      return defaultState();
    }
  }

  function storeCorruptOnce(raw) {
    var ls = deps.getLocalStorage();
    if (!ls) return;
    try {
      if (!ls.getItem(STORAGE_CORRUPT)) ls.setItem(STORAGE_CORRUPT, raw);
    } catch (err) {}
  }

  function writesBlocked() {
    return typeof window !== 'undefined' && window.cloudCramStorageWritesBlocked && window.cloudCramStorageWritesBlocked();
  }

  function persistState(state) {
    if (writesBlocked()) return;
    var ls = deps.getLocalStorage();
    if (!ls) return;
    try {
      ls.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  var DAY_KIND_RANK = { normal: 0, missed: 1, frozen: 2, vacation: 2, repaired: 3 };

  function hasMissedDayRecord(state) {
    return unmetMissedDays(state).length > 0;
  }

  function unmetMissedDays(state) {
    var days = state.dayRecords || {};
    return Object.keys(days).filter(function (k) {
      var r = days[k];
      return r.kind === 'missed' && !r.met;
    });
  }

  function newestUnmetMissDate(state) {
    var list = unmetMissedDays(state);
    if (!list.length) return null;
    list.sort();
    return list[list.length - 1];
  }

  function mergeDayKind(a, b) {
    var ra = DAY_KIND_RANK[a] || 0;
    var rb = DAY_KIND_RANK[b] || 0;
    return ra >= rb ? a : b;
  }

  function mergeRepairState(base, other) {
    var br = base.repair;
    var or = other.repair;
    var completedAt = Math.max(base.lastRepairCompletedAt || 0, other.lastRepairCompletedAt || 0);
    if (br && or) {
      var pick = (or.openedAt || 0) >= (br.openedAt || 0) ? or : br;
      if (completedAt >= (pick.openedAt || 0)) return null;
      var metDays = pick.metDays || [];
      var missedDays = ensureRepairMissedDays(pick);
      if ((br.openedAt || 0) === (or.openedAt || 0) || br.missedDay === or.missedDay) {
        metDays = dedupeNumericList((br.metDays || []).concat(or.metDays || []));
        missedDays = dedupeNumericList(
          ensureRepairMissedDays(br).concat(ensureRepairMissedDays(or))
        );
      }
      return Object.assign({}, pick, { metDays: metDays, missedDays: missedDays });
    }
    var open = br || or;
    if (!open) return null;
    if (completedAt >= (open.openedAt || 0)) return null;
    return open;
  }

  function mergeVacationState(base, other) {
    var endedAt = Math.max(base.vacationEndedAt || 0, other.vacationEndedAt || 0);
    var startedAt = Math.max(base.vacationStartedAt || 0, other.vacationStartedAt || 0);
    if (endedAt > 0 && startedAt > 0 && endedAt >= startedAt) return null;
    if (!base.vacation && !other.vacation) return null;
    if (base.vacation && other.vacation) {
      return compareDateStr(base.vacation.start, other.vacation.start) >= 0 ? base.vacation : other.vacation;
    }
    return base.vacation || other.vacation;
  }

  function countAnswersForDay(state, day) {
    return Object.keys(state.answerDedup || {}).filter(function (k) {
      return k.indexOf(day + ':') === 0;
    }).length;
  }

  function reconcileAnswersFromDedup(state) {
    var now = deps.now();
    var today = effectiveToday(state, now);
    Object.keys(state.answerDedup).forEach(function (key) {
      var day = key.split(':')[0];
      if (day.length === 10) ensureDay(state, day);
    });
    Object.keys(state.dayRecords).forEach(function (day) {
      var rec = ensureDay(state, day);
      rec.answers = Math.max(rec.answers, countAnswersForDay(state, day));
    });
    var recToday = ensureDay(state, today);
    var goalToday = goalForDate(state, today);
    if (recToday.answers >= goalToday && !recToday.met) {
      onGoalMet(state, today);
    }
    if (
      state.lastProcessedDate &&
      compareDateStr(state.lastProcessedDate, today) < 0
    ) {
      var closing = state.lastProcessedDate;
      var recClose = ensureDay(state, closing);
      var goalClose = goalForDate(state, closing);
      if (recClose.answers >= goalClose && !recClose.met) {
        onGoalMet(state, closing);
      }
    }
  }

  function dedupeNumericList(list) {
    var seen = Object.create(null);
    var out = [];
    (list || []).forEach(function (item) {
      var key =
        typeof item === 'object' && item !== null
          ? String(item.at) + ':' + String(item.days || '')
          : String(item);
      if (seen[key]) return;
      seen[key] = true;
      out.push(item);
    });
    return out;
  }

  function mergeStates(a, b) {
    var base = normalizeState(a);
    var other = normalizeState(b);
    var out = normalizeState(base);
    out.lastRepairCompletedAt = Math.max(base.lastRepairCompletedAt || 0, other.lastRepairCompletedAt || 0);
    out.vacationStartedAt = Math.max(base.vacationStartedAt || 0, other.vacationStartedAt || 0);
    out.vacationEndedAt = Math.max(base.vacationEndedAt || 0, other.vacationEndedAt || 0);
    var mergedRepair = mergeRepairState(base, other);
    out.repair = mergedRepair;
    var openRepair = base.repair || other.repair;
    var resolvedStaleRepair =
      !mergedRepair &&
      !!openRepair &&
      out.lastRepairCompletedAt >= (openRepair.openedAt || 0);
    out.best = Math.max(base.best, other.best, base.streak, other.streak);
    out.freezes = Math.max(base.freezes, other.freezes);
    out.freezeEarnProgress = Math.max(base.freezeEarnProgress, other.freezeEarnProgress);
    out.settingsRevision = normalizeSettingsRevision(base.settingsRevision);
    mergeSettingsFields(base, other, out);
    out.maxTimestampSeen = Math.max(base.maxTimestampSeen, other.maxTimestampSeen);
    if (other.lastSeenDate && (!out.lastSeenDate || compareDateStr(other.lastSeenDate, out.lastSeenDate) > 0)) {
      out.lastSeenDate = other.lastSeenDate;
    }
    Object.keys(other.dayRecords).forEach(function (day) {
      var da = normalizeDayRecord(out.dayRecords[day]);
      var db = normalizeDayRecord(other.dayRecords[day]);
      var met = da.met || db.met;
      var kind = mergeDayKind(da.kind, db.kind);
      if (met && kind === 'missed') {
        kind = da.met && da.kind !== 'missed' ? da.kind : db.kind !== 'missed' ? db.kind : 'normal';
      }
      out.dayRecords[day] = {
        answers: Math.max(da.answers, db.answers),
        met: met,
        celebrated: da.celebrated || db.celebrated,
        streakAwarded: da.streakAwarded || db.streakAwarded,
        kind: kind,
        hadFullSession: da.hadFullSession || db.hadFullSession,
        shortOnly:
          !(da.hadFullSession || db.hadFullSession) && (da.shortOnly || db.shortOnly)
      };
    });
    var xp = xpApi();
    if (xp) {
      out.xpEvents = xp.mergeXpEvents(base.xpEvents, other.xpEvents);
      xp.reconcileTotalXp(out);
      out.totalXp = Math.max(xp.clampTotalXp(base.totalXp), xp.clampTotalXp(other.totalXp), out.totalXp);
    }
    Object.keys(base.dayRecords).forEach(function (day) {
      if (!out.dayRecords[day]) out.dayRecords[day] = normalizeDayRecord(base.dayRecords[day]);
    });
    var mergedDedup = Object.create(null);
    var baseDedup = copyAllowedAnswerDedup(base.answerDedup);
    var otherDedup = copyAllowedAnswerDedup(other.answerDedup);
    Object.keys(baseDedup).forEach(function (k) {
      mergedDedup[k] = true;
    });
    Object.keys(otherDedup).forEach(function (k) {
      mergedDedup[k] = true;
    });
    out.answerDedup = rhcsa10NormalizeDedup(mergedDedup);
    Object.keys(out.dayRecords).forEach(function (day) {
      out.dayRecords[day].answers = Math.max(out.dayRecords[day].answers, countAnswersForDay(out, day));
    });
    out.firstRunDone = base.firstRunDone || other.firstRunDone;
    out.vacation = mergeVacationState(base, other);
    out.notices = Object.assign({}, base.notices, other.notices);
    if (other.migratedFrom && !out.migratedFrom) {
      out.migratedFrom = other.migratedFrom;
      out.migratedAt = other.migratedAt;
    }
    if (other.lastProcessedDate && out.lastProcessedDate) {
      out.lastProcessedDate =
        compareDateStr(other.lastProcessedDate, out.lastProcessedDate) > 0
          ? other.lastProcessedDate
          : out.lastProcessedDate;
    } else if (other.lastProcessedDate) {
      out.lastProcessedDate = other.lastProcessedDate;
    }
    out.repairUses = dedupeNumericList((base.repairUses || []).concat(other.repairUses || []));
    out.vacationUses = dedupeNumericList((base.vacationUses || []).concat(other.vacationUses || []));
    var outMissed = hasMissedDayRecord(out);
    var repairMergedComplete = false;
    if (out.repair && out.repair.metDays && out.repair.metDays.length >= 2) {
      completeRepairSuccess(out);
      outMissed = hasMissedDayRecord(out);
      repairMergedComplete = true;
    } else if (out.repair && allRepairGapDaysMet(out)) {
      out.repair = null;
      outMissed = hasMissedDayRecord(out);
    }
    if (!repairMergedComplete) {
      if (resolvedStaleRepair && !outMissed) {
        out.streak = Math.max(base.streak, other.streak);
        out.repair = null;
      } else if (out.repair) {
        var repairBaseMiss = unmetMissedDays(base).length;
        var repairOtherMiss = unmetMissedDays(other).length;
        var repairBaseNew = newestUnmetMissDate(base);
        var repairOtherNew = newestUnmetMissDate(other);
        if (repairBaseMiss && !repairOtherMiss) {
          out.streak = base.streak;
        } else if (repairOtherMiss && !repairBaseMiss) {
          out.streak = other.streak;
        } else if (repairBaseNew && repairOtherNew && compareDateStr(repairBaseNew, repairOtherNew) > 0) {
          out.streak = base.streak;
        } else if (repairBaseNew && repairOtherNew && compareDateStr(repairOtherNew, repairBaseNew) > 0) {
          out.streak = other.streak;
        } else {
          out.streak = Math.max(base.streak, other.streak);
        }
      } else if (outMissed) {
        var baseMiss = unmetMissedDays(base).length;
        var otherMiss = unmetMissedDays(other).length;
        if (baseMiss && !otherMiss) {
          out.streak = base.streak;
        } else if (otherMiss && !baseMiss) {
          out.streak = other.streak;
        } else if (baseMiss && otherMiss) {
          var baseNewMiss = newestUnmetMissDate(base);
          var otherNewMiss = newestUnmetMissDate(other);
          if (baseNewMiss && otherNewMiss && compareDateStr(baseNewMiss, otherNewMiss) > 0) {
            out.streak = base.streak;
          } else if (baseNewMiss && otherNewMiss && compareDateStr(otherNewMiss, baseNewMiss) > 0) {
            out.streak = other.streak;
          } else if (baseNewMiss && otherNewMiss && compareDateStr(baseNewMiss, otherNewMiss) === 0) {
            out.streak = Math.max(base.streak, other.streak);
          } else if (base.streak === 0 || other.streak === 0) {
            out.streak = Math.min(base.streak, other.streak);
          } else {
            out.streak = Math.max(base.streak, other.streak);
          }
        } else if (base.streak === 0 || other.streak === 0) {
          out.streak = Math.min(base.streak, other.streak);
        } else {
          out.streak = Math.max(base.streak, other.streak);
        }
      } else {
        out.streak = Math.max(base.streak, other.streak);
      }
    }
    out.best = Math.max(out.best, out.streak);
    out.hadStreakBreak = !!out.repair || (outMissed && out.streak === 0);
    var badges = badgesApi();
    if (badges && badges.mergeBadges) {
      out.badges = badges.mergeBadges(base.badges, other.badges);
    }
    return out;
  }

  var writeQueue = Promise.resolve();

  function loadMergedState() {
    var current = loadState();
    var fresh = readRaw();
    if (fresh) {
      try {
        var parsed = JSON.parse(fresh);
        if (parsed && parsed.v === STATE_VERSION) {
          current = mergeStates(current, normalizeState(parsed));
        }
      } catch (e) {}
    }
    return current;
  }

  function stateFromRaw(raw) {
    if (!raw) {
      var s = loadState();
      return s;
    }
    try {
      var parsed = JSON.parse(raw);
      if (!parsed || parsed.v !== STATE_VERSION) {
        storeCorruptOnce(raw);
        return defaultState();
      }
      return normalizeState(parsed);
    } catch (e) {
      storeCorruptOnce(raw);
      return defaultState();
    }
  }

  function applyAnswerDelta(state, sessionId, questionId, todayOverride) {
    if (!state || !sessionId || !questionId) return state;
    var now = deps.now();
    var today = todayOverride || processCalendar(state, now);
    var key = today + ':' + String(sessionId) + ':' + String(rhcsa10CanonQuestionId(questionId));
    if (state.answerDedup[key]) return state;
    state.answerDedup[key] = true;
    reconcileAnswersFromDedup(state);
    return state;
  }

  function freshStateForWrite() {
    var current = stateFromRaw(readRaw());
    reconcileAnswersFromDedup(current);
    processCalendar(current, deps.now());
    return current;
  }

  function applyPendingRemoteAnswers(state) {
    var merge = getStorageMerge();
    if (!merge || !merge.peekGameAnswers) return state;
    merge.peekGameAnswers().forEach(function (msg) {
      var api = rhcsa10IdApi();
      var normalized = api && api.normalizePendingGameAnswer ? api.normalizePendingGameAnswer(msg) : msg;
      applyAnswerDelta(state, normalized.sessionId, normalized.questionId, normalized.today);
    });
    return state;
  }

  function clearPendingRemoteAnswers() {
    var merge = getStorageMerge();
    if (merge && merge.drainGameAnswers) merge.drainGameAnswers();
  }

  function buildNextState(current, mutator, answerDelta) {
    reconcileAnswersFromDedup(current);
    processCalendar(current, deps.now());
    applyPendingRemoteAnswers(current);
    var next;
    if (answerDelta) {
      next = applyAnswerDelta(current, answerDelta.sessionId, answerDelta.questionId);
      if (mutator) {
        next = mutator(next) || next;
      }
    } else {
      next = mutator(current);
    }
    if (!next) return null;
    reconcileAnswersFromDedup(next);
    return next;
  }

  function gameStateJsonEqual(a, b) {
    try {
      return JSON.stringify(a) === JSON.stringify(b);
    } catch (eGameEq) {
      return false;
    }
  }

  function runWriteSync(mutator, answerDelta) {
    var lastNext = null;
    for (var attempt = 0; attempt < MAX_RMW_ATTEMPTS; attempt++) {
      var current = stateFromRaw(readRawMerged());
      var beforeJson = JSON.stringify(current);
      var next = buildNextState(current, mutator, answerDelta);
      if (!next) return null;
      lastNext = next;
      if (beforeJson !== JSON.stringify(next)) {
        persistState(next);
      }
      var diskAfter = readRaw();
      if (diskCoversPendingAnswers(diskAfter, next)) {
        clearPendingRemoteAnswers();
        return next;
      }
    }
    return lastNext;
  }

  async function runWrite(mutator, answerDelta) {
    var lastNext = null;
    for (var attempt = 0; attempt < MAX_RMW_ATTEMPTS; attempt++) {
      var current = stateFromRaw(readRawMerged());
      var beforeJson = JSON.stringify(current);
      var next = buildNextState(current, mutator, answerDelta);
      if (!next) return null;
      lastNext = next;
      if (beforeJson !== JSON.stringify(next)) {
        persistState(next);
      }
      var diskAfter = readRaw();
      if (diskCoversPendingAnswers(diskAfter, next)) {
        clearPendingRemoteAnswers();
        return next;
      }
      if (attempt < MAX_RMW_ATTEMPTS - 1) await delayMs(RMW_YIELD_MS);
    }
    if (answerDelta && lastNext) {
      var finalState = buildNextState(stateFromRaw(readRawMerged()), mutator, answerDelta);
      if (finalState) {
        persistState(finalState);
        if (diskCoversPendingAnswers(readRaw(), finalState)) {
          clearPendingRemoteAnswers();
          return finalState;
        }
      }
    }
    return lastNext;
  }

  function withLockedWrite(mutator, answerDelta) {
    function doWrite() {
      var mergeApi = getStorageMerge();
      if (answerDelta && mergeApi && mergeApi.publishGameAnswer) {
        var snap = freshStateForWrite();
        var todayKey = effectiveToday(snap, deps.now());
        mergeApi.publishGameAnswer(todayKey, answerDelta.sessionId, answerDelta.questionId);
      }
      return runWrite(mutator, answerDelta);
    }
    var chained = writeQueue.then(function () {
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

  function syncWrite(mutator) {
    return runWriteSync(mutator, null);
  }

  function importState(gameRaw) {
    return withLockedWrite(function (state) {
      var current = stateFromRaw(readRawMerged());
      reconcileAnswersFromDedup(current);
      applyPendingRemoteAnswers(current);
      var importedState = null;
      if (typeof gameRaw === 'string') {
        try {
          var parsed = JSON.parse(gameRaw);
          if (!parsed || parsed.v !== STATE_VERSION) return null;
          importedState = normalizeState(parsed);
        } catch (e) {
          return null;
        }
      } else if (gameRaw && typeof gameRaw === 'object') {
        if (gameRaw.v !== STATE_VERSION) return null;
        importedState = normalizeState(gameRaw);
      }
      if (!importedState) return null;
      return mergeStates(current, importedState);
    });
  }

  function flushPendingGameWrites() {
    return writeQueue.then(function () {
      var healed = runWriteSync(function (state) {
        applyPendingRemoteAnswers(state);
        if (peerGameRaw) return mergeStates(state, stateFromRaw(peerGameRaw));
        return state;
      }, null);
      return healed;
    });
  }

  function effectiveToday(state, now) {
    var actual = todayStr(new Date(now || deps.now()));
    if (state.lastSeenDate && compareDateStr(actual, state.lastSeenDate) < 0) {
      return state.lastSeenDate;
    }
    return actual;
  }

  function observeDate(state, now) {
    var actual = todayStr(new Date(now || deps.now()));
    if (!state.lastSeenDate || compareDateStr(actual, state.lastSeenDate) > 0) {
      state.lastSeenDate = actual;
    }
    var ts = now || deps.now();
    if (ts > state.maxTimestampSeen) state.maxTimestampSeen = ts;
    return effectiveToday(state, now);
  }

  function goalForDate(state, dateStr) {
    if (state.pendingGoal && compareDateStr(dateStr, state.pendingGoal.fromDate) >= 0) {
      return state.pendingGoal.goal;
    }
    return state.dailyGoal;
  }

  function isVacationDay(state, dateStr) {
    if (!state.vacation || !state.vacation.start || !state.vacation.end) return false;
    return compareDateStr(dateStr, state.vacation.start) >= 0 && compareDateStr(dateStr, state.vacation.end) <= 0;
  }

  function ensureDay(state, dateStr) {
    if (!state.dayRecords[dateStr]) {
      state.dayRecords[dateStr] = normalizeDayRecord(null);
    }
    return state.dayRecords[dateStr];
  }

  function markDayKind(state, dateStr, kind) {
    var rec = ensureDay(state, dateStr);
    if (rec.kind === 'normal' || kind === 'frozen' || kind === 'repaired' || kind === 'vacation') {
      rec.kind = kind;
    }
  }

  function repairAllowedNow(state, now) {
    var ts = now || deps.now();
    var cutoff = ts - REPAIR_COOLDOWN_MS;
    var uses = state.repairUses || [];
    for (var i = 0; i < uses.length; i++) {
      if (uses[i] > cutoff) return false;
    }
    return true;
  }

  function effectiveNow(state, now) {
    now = now || deps.now();
    var maxTs = state.maxTimestampSeen || 0;
    if (state.repair && state.repair.maxNow) maxTs = Math.max(maxTs, state.repair.maxNow);
    return Math.max(now, maxTs);
  }

  function expireRepairIfNeeded(state, now) {
    if (!state.repair || !state.repair.openedAt) return;
    var opened = state.repair.openedAt;
    now = now || deps.now();
    if (effectiveNow(state, now) - opened > REPAIR_OFFER_MS + REPAIR_WINDOW_MS) {
      state.repair = null;
    }
  }

  function processMissedDay(state, dateStr, now) {
    if (isVacationDay(state, dateStr)) {
      markDayKind(state, dateStr, 'vacation');
      return;
    }
    var rec = ensureDay(state, dateStr);
    if (rec.met || rec.kind === 'frozen' || rec.kind === 'repaired' || rec.kind === 'vacation') {
      return;
    }
    if (state.freezes > 0) {
      state.freezes -= 1;
      rec.kind = 'frozen';
      state.notices.freezeSavedYesterday = true;
      return;
    }
    if (state.repair) {
      addRepairMissedDay(state.repair, dateStr);
    } else if (repairAllowedNow(state, now)) {
      state.repair = {
        openedAt: now || deps.now(),
        streakAtBreak: state.streak,
        metDays: [],
        missedDay: dateStr,
        missedDays: [dateStr],
        maxNow: state.maxTimestampSeen
      };
      state.repairUses.push(now || deps.now());
    }
    state.streak = 0;
    state.freezeEarnProgress = 0;
    state.hadStreakBreak = true;
    rec.kind = 'missed';
  }

  function yesterdayStrFrom(now) {
    var d = new Date(now || deps.now());
    d.setDate(d.getDate() - 1);
    return todayStr(d);
  }

  function processCalendar(state, now) {
    now = now || deps.now();
    expireRepairIfNeeded(state, now);
    var today = observeDate(state, now);
    if (state.lastProcessedDate == null) {
      state.lastProcessedDate = today;
      state.lastProcessWallMs = now;
      return today;
    }
    if (compareDateStr(today, state.lastProcessedDate) > 0) {
      var d = state.lastProcessedDate;
      while (compareDateStr(d, today) < 0) {
        processMissedDay(state, d, now);
        d = addDaysStr(d, 1);
      }
    }
    if (state.vacation && compareDateStr(today, state.vacation.end) > 0) {
      state.vacationEndedAt = Math.max(state.vacationEndedAt || 0, now);
      state.vacation = null;
    }
    state.lastProcessedDate = today;
    state.lastProcessWallMs = now;
    return today;
  }

  function awardFreezeIfEarned(state) {
    if (state.freezeEarnProgress >= 7) {
      if (state.freezes < 2) state.freezes += 1;
      state.freezeEarnProgress = 0;
    }
  }

  function trackRepairProgress(state, dateStr) {
    if (!state.repair || !state.repair.openedAt) return;
    if (isVacationDay(state, dateStr)) return;
    var opened = state.repair.openedAt;
    var elapsed = effectiveNow(state, deps.now()) - opened;
    if (elapsed > REPAIR_WINDOW_MS) return;
    if (state.repair.metDays.indexOf(dateStr) < 0) {
      state.repair.metDays.push(dateStr);
    }
    if (state.repair.metDays.length >= 2) {
      completeRepairSuccess(state);
    }
  }

  function onGoalMet(state, dateStr) {
    var rec = ensureDay(state, dateStr);
    var xp = xpApi();
    if (xp) {
      xp.awardDailyGoalBonus(state, dateStr);
    }
    if (rec.met) {
      trackRepairProgress(state, dateStr);
      return;
    }
    rec.met = true;
    var onVacation = isVacationDay(state, dateStr);
    if (onVacation) {
      markDayKind(state, dateStr, 'vacation');
    }
    if (!onVacation && !rec.streakAwarded) {
      rec.streakAwarded = true;
      state.streak += 1;
      if (state.streak > state.best) state.best = state.streak;
      state.hadStreakBreak = false;
      if (rec.kind === 'normal' || rec.kind === 'repaired' || rec.kind === 'missed') {
        state.freezeEarnProgress += 1;
        awardFreezeIfEarned(state);
      }
    }
    trackRepairProgress(state, dateStr);
    if (
      typeof window !== 'undefined' &&
      window.CloudCramReminders &&
      typeof window.CloudCramReminders.onGoalMet === 'function'
    ) {
      try {
        window.CloudCramReminders.onGoalMet();
      } catch (e) {}
    }
    var badgeMod = badgesApi();
    if (badgeMod) {
      if (badgeMod.onGoalMetHook) {
        badgeMod.onGoalMetHook(state, dateStr, {
          addDaysStr: addDaysStr
        });
      }
      if (badgeMod.onGoalMetAfter) {
        var silentGoal = typeof document !== 'undefined' && badgeMod.isQuizAreaVisible && badgeMod.isQuizAreaVisible();
        badgeMod.onGoalMetAfter(state, { silent: silentGoal });
      }
    }
  }

  function migrateFromLegacy(state) {
    if (state.migratedFrom) return state;
    var ls = deps.getLocalStorage();
    if (!ls) return state;
    try {
      var streakRaw = ls.getItem(OLD_STREAK_KEY);
      var lastRaw = ls.getItem(OLD_LAST_DATE_KEY);
      if (streakRaw == null && lastRaw == null) return state;
      var streak = Math.max(0, parseInt(streakRaw || '0', 10) || 0);
      state.streak = streak;
      state.best = Math.max(state.best, streak);
      if (lastRaw) {
        state.lastSeenDate = String(lastRaw);
        var y = yesterdayStrFrom(deps.now());
        if (compareDateStr(String(lastRaw), y) >= 0) {
          state.lastProcessedDate = todayStr(new Date(deps.now()));
        } else {
          state.lastProcessedDate = String(lastRaw);
        }
      }
      state.firstRunDone = true;
      state.migratedFrom = 'study_streak_v0';
      state.migratedAt = deps.now();
      return state;
    } catch (e) {
      return state;
    }
  }

  function getTodayProgress(state, now) {
    var today = observeDate(state, now);
    processCalendar(state, now);
    var rec = ensureDay(state, today);
    var goal = goalForDate(state, today);
    return {
      today: today,
      answers: rec.answers,
      goal: goal,
      met: rec.met,
      celebrated: rec.celebrated
    };
  }

  function applyXpForAnswer(state, sessionId, questionId, isCorrect) {
    var xp = xpApi();
    if (!xp || !state) return 0;
    var today = effectiveToday(state, deps.now());
    var before = xp.clampTotalXp(state.totalXp);
    xp.awardAnswerXp(state, {
      sessionId: sessionId,
      questionId: questionId,
      isCorrect: isCorrect,
      today: today
    });
    xp.reconcileTotalXp(state, { today: today, protectSessionId: sessionId });
    return xp.clampTotalXp(state.totalXp) - before;
  }

  function recordQuizAnswer(sessionId, questionId, isCorrect) {
    if (!sessionId || !questionId) return Promise.resolve({ sessionDelta: 0, state: null });
    var awarded = 0;
    return withLockedWrite(function (state) {
      awarded = applyXpForAnswer(state, sessionId, questionId, isCorrect);
      return state;
    }, { sessionId: sessionId, questionId: questionId }).then(function (state) {
      if (state) {
        var snap = getSnapshot();
        if (snap.met && !snap.celebrated) {
          maybeCelebrate(snap);
        }
      }
      notifyUi();
      return { state: state, sessionDelta: awarded };
    });
  }

  function recordAnswer(sessionId, questionId) {
    if (!sessionId || !questionId) return Promise.resolve(null);
    return recordQuizAnswer(sessionId, questionId, true).then(function (r) {
      return r && r.state;
    });
  }

  function consecutiveShortOnlyDays(state, today) {
    var count = 0;
    var d = today;
    while (count < 30) {
      var rec = state.dayRecords[d];
      if (!rec || !rec.shortOnly || rec.hadFullSession) break;
      count += 1;
      d = addDaysStr(d, -1);
    }
    return count;
  }

  function finalizeQuizSession(opts) {
    opts = opts || {};
    var sessionId = opts.sessionId;
    var total = parseInt(opts.totalQuestions, 10) || 0;
    var answered = parseInt(opts.answeredCount, 10) || 0;
    var isExam = !!opts.isExam;
    var allAnswered = answered >= total && total > 0;
    if (!sessionId) return Promise.resolve(null);
    return withLockedWrite(function (state) {
      var xp = xpApi();
      var today = processCalendar(state, deps.now());
      var rec = ensureDay(state, today);
      var isFull = allAnswered && (isExam || total >= FULL_SESSION_QUESTIONS);
      if (isFull) {
        rec.hadFullSession = true;
        rec.shortOnly = false;
        if (xp && allAnswered) {
          xp.awardSessionCompleteBonus(state, sessionId);
          xp.reconcileTotalXp(state);
        }
      }
      if (isExam && allAnswered) {
        var badgeMod = badgesApi();
        if (badgeMod && badgeMod.recordFullExamSession) {
          var passed = false;
          if (opts.scorePercent != null) {
            passed = Number(opts.scorePercent) >= Number(opts.passingPercent != null ? opts.passingPercent : 70);
          }
          badgeMod.recordFullExamSession(state, sessionId, passed);
        }
        if (badgeMod && badgeMod.evaluateBadges) {
          badgeMod.evaluateBadges(state, {
            silent: typeof document !== 'undefined' && badgeMod.isQuizAreaVisible && badgeMod.isQuizAreaVisible()
          });
        }
      } else if (allAnswered && !isExam) {
        if (!rec.hadFullSession) rec.shortOnly = true;
      }
      return state;
    }).then(function (state) {
      notifyUi();
      return state;
    });
  }

  function maybeCelebrate(snap) {
    if (typeof document === 'undefined') return;
    if (prefersReducedMotion()) {
      markCelebrated();
      return;
    }
    var existing = document.getElementById('game-celebrate-banner');
    if (existing) return;
    var banner = document.createElement('div');
    banner.id = 'game-celebrate-banner';
    banner.className = 'game-neutral-banner';
    banner.setAttribute('role', 'status');
    banner.textContent = 'Daily goal complete. Keep going?';
    var keep = document.createElement('button');
    keep.type = 'button';
    keep.className = 'game-start-btn';
    keep.style.marginLeft = '0.75rem';
    keep.textContent = 'Keep going';
    keep.addEventListener('click', function () {
      banner.remove();
    });
    banner.appendChild(keep);
    var host = document.getElementById('game-launcher') || document.body;
    host.insertBefore(banner, host.firstChild);
    markCelebrated();
  }

  function markCelebrated() {
    return withLockedWrite(function (state) {
      var today = processCalendar(state, deps.now());
      var rec = ensureDay(state, today);
      rec.celebrated = true;
      return state;
    }).then(notifyUi);
  }

  function setDailyGoal(goal, opts) {
    goal = parseInt(goal, 10);
    if (GOAL_CHOICES.indexOf(goal) < 0) return Promise.resolve({ ok: false });
    opts = opts || {};
    return withLockedWrite(function (state) {
      var today = processCalendar(state, deps.now());
      var rec = ensureDay(state, today);
      var currentGoal = goalForDate(state, today);
      if (rec.met && goal !== currentGoal) {
        state.pendingGoal = { goal: goal, fromDate: addDaysStr(today, 1) };
        bumpSettingsRevision(state, 'goal');
        return state;
      }
      state.dailyGoal = goal;
      state.pendingGoal = null;
      bumpSettingsRevision(state, 'goal');
      if (rec.answers >= goal) onGoalMet(state, today);
      return state;
    }).then(function () {
      notifyUi();
      var pending = loadState().pendingGoal;
      return {
        ok: true,
        message: pending ? 'Your new goal starts tomorrow' : null
      };
    });
  }

  function completeFirstRun(options) {
    options = options || {};
    return withLockedWrite(function (state) {
      state.firstRunDone = true;
      if (options.goal) {
        state.dailyGoal = options.goal;
        if (!options.implicitDefaultGoal) {
          bumpSettingsRevision(state, 'goal');
        }
      }
      if (options.soundOn === false) {
        state.soundOn = false;
        bumpSettingsRevision(state, 'soundOn');
      } else if (options.soundOn !== false) {
        state.soundOn = true;
        bumpSettingsRevision(state, 'soundOn');
      }
      return state;
    }).then(notifyUi);
  }

  function startVacation(days) {
    days = parseInt(days, 10);
    if (days < 1 || days > VACATION_MAX_DAYS) return Promise.resolve({ ok: false, error: 'invalid_days' });
    return withLockedWrite(function (state) {
      var now = deps.now();
      var yearAgo = now - 365 * MS_DAY;
      var uses = (state.vacationUses || []).filter(function (u) {
        return u.at > yearAgo;
      });
      if (uses.length >= VACATION_MAX_USES_PER_YEAR) return null;
      var today = processCalendar(state, now);
      if (state.vacation && state.vacation.end && compareDateStr(today, state.vacation.end) <= 0) {
        return null;
      }
      var end = addDaysStr(today, days - 1);
      state.vacation = { start: today, end: end, days: days };
      state.vacationStartedAt = now;
      state.vacationEndedAt = 0;
      state.vacationUses = uses.concat([{ at: now, days: days }]);
      return state;
    }).then(function (state) {
      if (!state) return { ok: false, error: 'limit' };
      notifyUi();
      return { ok: true };
    });
  }

  function endVacationEarly() {
    return withLockedWrite(function (state) {
      if (!state.vacation) return state;
      var today = observeDate(state, deps.now());
      state.vacation.end = addDaysStr(today, -1);
      state.vacationEndedAt = deps.now();
      if (compareDateStr(state.vacation.end, state.vacation.start) < 0) {
        state.vacation = null;
      }
      return state;
    }).then(notifyUi);
  }

  function loadStateMergedPeer() {
    var base = normalizeState(JSON.parse(JSON.stringify(loadState())));
    applyPendingRemoteAnswers(base);
    if (!peerGameRaw) return base;
    try {
      return mergeStates(base, stateFromRaw(peerGameRaw));
    } catch (ePeer) {
      return base;
    }
  }

  function getSnapshot() {
    var state = normalizeState(JSON.parse(JSON.stringify(loadStateMergedPeer())));
    processCalendar(state, deps.now());
    reconcileAnswersFromDedup(state);
    var prog = getTodayProgress(state, deps.now());
    var xp = xpApi();
    var progXp = xp ? xp.levelProgress(state.totalXp) : { level: 1, totalXp: 0, inLevel: 0, toNext: 100, pct: 0 };
    return {
      streak: state.streak,
      best: state.best,
      freezes: state.freezes,
      dailyGoal: state.dailyGoal,
      pendingGoal: state.pendingGoal,
      soundOn: state.soundOn,
      firstRunDone: state.firstRunDone,
      today: prog.today,
      answers: prog.answers,
      goal: prog.goal,
      met: prog.met,
      celebrated: prog.celebrated,
      repair: state.repair,
      vacation: state.vacation,
      notices: Object.assign({}, state.notices),
      migratedFrom: state.migratedFrom,
      totalXp: progXp.totalXp,
      level: progXp.level,
      levelInLevel: progXp.inLevel,
      levelToNext: progXp.toNext,
      levelPct: progXp.pct,
      shortOnlyStreak: consecutiveShortOnlyDays(state, prog.today)
    };
  }

  function consumeNotice(name) {
    return withLockedWrite(function (state) {
      if (state.notices[name]) {
        delete state.notices[name];
      }
      return state;
    });
  }

  function repairOfferActive(state, now) {
    if (!state || !state.repair || !state.repair.openedAt) return false;
    now = now || deps.now();
    var opened = state.repair.openedAt;
    var effectiveNow = Math.max(now, state.maxTimestampSeen, state.repair.maxNow || 0);
    return effectiveNow - opened <= REPAIR_OFFER_MS;
  }

  var storageNotifyTimer = null;

  function notifyUi(opts) {
    opts = opts || {};
    uiListeners.forEach(function (fn) {
      try {
        fn();
      } catch (e) {}
    });
    if (
      !opts.fromStorage &&
      typeof window !== 'undefined' &&
      window.CloudCramDailyPlanTrack &&
      window.CloudCramDailyPlanTrack.onProgress
    ) {
      try {
        window.CloudCramDailyPlanTrack.onProgress();
      } catch (ePlan) {}
    }
  }

  function scheduleNotifyUiFromStorage() {
    if (storageNotifyTimer) return;
    storageNotifyTimer = setTimeout(function () {
      storageNotifyTimer = null;
      notifyUi({ fromStorage: true });
    }, 80);
  }

  function onUiRefresh(fn) {
    if (typeof fn === 'function') uiListeners.push(fn);
  }

  function scheduleMidnightRefresh() {
    if (midnightTimer) clearTimeout(midnightTimer);
    var now = new Date(deps.now());
    var next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1);
    var ms = next.getTime() - now.getTime();
    midnightTimer = setTimeout(function () {
      withLockedWrite(function (state) {
        processCalendar(state, deps.now());
        return state;
      }).then(function () {
        notifyUi();
        scheduleMidnightRefresh();
      });
    }, ms);
  }

  function scheduleStorageHeal() {
    if (storageHealTimer) return;
    storageHealTimer = setTimeout(function () {
      storageHealTimer = null;
      if (!peerGameRaw) return;
      withLockedWrite(function (state) {
        if (!peerGameRaw) return null;
        var peerState = stateFromRaw(peerGameRaw);
        var merged = mergeStates(state, peerState);
        if (gameStateJsonEqual(state, merged)) return null;
        return merged;
      }, null);
    }, 80);
  }

  function initStorageListener() {
    if (!deps.storageEventTarget) return;
    deps.storageEventTarget.addEventListener('storage', function (ev) {
      if (ev.key !== STORAGE_KEY) return;
      if (ev.newValue === ev.oldValue) return;
      if (ev.newValue) {
        var localRaw = readRaw();
        var gameDiffers = true;
        if (localRaw) {
          try {
            gameDiffers =
              JSON.stringify(stateFromRaw(ev.newValue)) !== JSON.stringify(stateFromRaw(localRaw));
          } catch (eStorageEq) {
            gameDiffers = ev.newValue !== localRaw;
          }
        }
        if (gameDiffers) {
          peerGameRaw = ev.newValue;
          scheduleNotifyUiFromStorage();
        }
      } else {
        peerGameRaw = null;
        scheduleNotifyUiFromStorage();
      }
    });
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible' && peerGameRaw) {
          scheduleStorageHeal();
        }
      });
    }
  }

  /* --- DOM UI (text nodes only) --- */

  function prefersReducedMotion() {
    return (
      typeof matchMedia === 'function' &&
      matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function injectStyles() {
    if (typeof document === 'undefined') return;
    if (document.getElementById('gamification-styles')) return;
    var style = document.createElement('style');
    style.id = 'gamification-styles';
    style.textContent = [
      '.game-launcher { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; margin: 1.25rem 0; }',
      '.game-goal-ring { position: relative; width: 88px; height: 88px; min-width: 88px; min-height: 88px; }',
      '.game-goal-ring svg { width: 100%; height: 100%; transform: rotate(-90deg); }',
      '.game-goal-ring .ring-track { fill: none; stroke: rgba(148,163,184,0.25); stroke-width: 8; }',
      '.game-goal-ring .ring-fill { fill: none; stroke: var(--accent, #64748b); stroke-width: 8; stroke-linecap: round; transition: stroke-dashoffset 0.4s ease; }',
      '.game-goal-ring.no-motion .ring-fill { transition: none; }',
      '.game-goal-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; font-size: 0.75rem; color: var(--text-muted); text-align: center; padding: 0.25rem; }',
      '.game-goal-center strong { font-size: 1.1rem; color: var(--text); }',
      '.game-start-btn { min-height: 44px; min-width: 44px; padding: 0.65rem 1.1rem; border-radius: 8px; border: none; background: var(--accent); color: #fff; font-family: inherit; cursor: pointer; font-size: 0.95rem; }',
      '.game-streak-chip { display: inline-flex; align-items: center; gap: 0.35rem; min-height: 44px; padding: 0.35rem 0.75rem; border-radius: 999px; background: var(--surface); border: 1px solid rgba(148,163,184,0.25); cursor: pointer; font-size: 0.9rem; }',
      '.game-streak-expand { width: 100%; margin-top: 0.5rem; }',
      '.game-week-dots { display: flex; gap: 0.35rem; list-style: none; padding: 0; flex-wrap: wrap; }',
      '.game-week-dots li { width: 12px; height: 12px; border-radius: 50%; background: rgba(148,163,184,0.35); }',
      '.game-week-dots li.met { background: var(--accent); }',
      '.game-week-dots li.ice { background: #7dd3fc; }',
      '.game-neutral-banner { margin: 0.75rem 0; padding: 0.75rem 1rem; background: var(--surface); border-radius: 8px; color: var(--text-muted); font-size: 0.9rem; }',
      '.game-first-run-overlay { position: fixed; inset: 0; z-index: 10050; background: rgba(15,20,25,0.85); display: flex; align-items: center; justify-content: center; padding: 1rem; }',
      '.game-first-run-dialog { background: var(--surface); border-radius: 12px; padding: 1.25rem; max-width: 360px; width: 100%; }',
      '.game-goal-choices { display: flex; flex-wrap: wrap; gap: 0.5rem; margin: 1rem 0; }',
      '.game-goal-choices button { min-height: 44px; min-width: 44px; padding: 0.5rem 0.75rem; border-radius: 8px; border: 1px solid rgba(148,163,184,0.35); background: transparent; color: var(--text); cursor: pointer; }',
      '.game-goal-choices button.selected { border-color: var(--accent); background: rgba(100,116,139,0.2); }',
      '.game-first-run-actions { display: flex; gap: 0.75rem; flex-wrap: wrap; }',
      '.game-first-run-actions button { min-height: 44px; min-width: 44px; padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer; font-family: inherit; }',
      '.game-quiz-goal { font-variant-numeric: tabular-nums; }',
      '.settings-block-game { margin-top: 1rem; }',
      '.game-sound-toggle, .game-vacation-row { margin-top: 0.75rem; }',
      '.game-sound-toggle label, .game-vacation-row label { display: flex; align-items: center; gap: 0.5rem; min-height: 44px; cursor: pointer; }',
      '.visually-hidden { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); border: 0; }',
      '.game-level-chip { display: inline-flex; flex-direction: column; gap: 0.35rem; min-height: 44px; min-width: 5.5rem; padding: 0.35rem 0.65rem; border-radius: 999px; background: var(--surface); border: 1px solid rgba(148,163,184,0.25); font-size: 0.75rem; color: var(--text-muted); }',
      '.game-level-chip strong { font-size: 0.95rem; color: var(--text); }',
      '.game-level-bar { height: 6px; border-radius: 999px; background: rgba(148,163,184,0.25); overflow: hidden; width: 100%; max-width: 120px; }',
      '.game-level-bar-fill { height: 100%; background: var(--accent, #64748b); border-radius: 999px; transition: width 0.35s ease; }',
      '.game-level-chip.no-motion .game-level-bar-fill { transition: none; }',
      '.game-results-progress { margin: 1.25rem 0; display: flex; flex-direction: column; gap: 0.85rem; max-width: 100%; }',
      '.game-results-readiness { font-size: 1.65rem; font-weight: 700; line-height: 1.25; color: var(--text); font-variant-numeric: tabular-nums; }',
      '.game-results-readiness-delta { font-size: 1.65rem; font-weight: 600; color: var(--text-muted); margin-left: 0.35rem; }',
      '.game-results-goal { font-size: 1rem; color: var(--text); min-height: 44px; display: flex; align-items: center; }',
      '.game-results-xp { font-size: 1.05rem; color: var(--text-muted); }',
      '.game-results-level { font-size: 0.95rem; color: var(--text-muted); }',
      '.game-results-level-up { font-size: 1rem; color: var(--text); font-weight: 600; }',
      '.quiz-readiness-pct { display: block; font-size: 1.05rem; font-weight: 700; color: var(--text); margin-top: 0.35rem; font-variant-numeric: tabular-nums; }',
      '.quiz-readiness-estimate { font-size: 0.75rem; color: var(--text-muted); font-weight: 400; }'
    ].join('\n');
    document.head.appendChild(style);
  }

  function renderGoalRing(container, snap) {
    container.textContent = '';
    var wrap = document.createElement('div');
    wrap.className = 'game-goal-ring' + (prefersReducedMotion() ? ' no-motion' : '');
    wrap.setAttribute('role', 'img');
    wrap.setAttribute(
      'aria-label',
      'Daily goal ' + snap.answers + ' of ' + snap.goal + ' questions'
    );
    var pct = snap.goal > 0 ? Math.min(1, snap.answers / snap.goal) : 0;
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    var track = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    track.setAttribute('class', 'ring-track');
    track.setAttribute('cx', '50');
    track.setAttribute('cy', '50');
    track.setAttribute('r', '42');
    var fill = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    fill.setAttribute('class', 'ring-fill');
    fill.setAttribute('cx', '50');
    fill.setAttribute('cy', '50');
    fill.setAttribute('r', '42');
    var circ = 2 * Math.PI * 42;
    fill.setAttribute('stroke-dasharray', String(circ));
    fill.setAttribute('stroke-dashoffset', String(circ * (1 - pct)));
    svg.appendChild(track);
    svg.appendChild(fill);
    var center = document.createElement('div');
    center.className = 'game-goal-center';
    var strong = document.createElement('strong');
    strong.textContent = String(snap.answers) + '/' + String(snap.goal);
    center.appendChild(strong);
    center.appendChild(document.createTextNode('today'));
    wrap.appendChild(svg);
    wrap.appendChild(center);
    container.appendChild(wrap);
  }

  function renderLevelChip(container, snap) {
    if (!container) return;
    container.textContent = '';
    var badgeMod = badgesApi();
    var useBtn = badgeMod && badgeMod.openBadgeGrid;
    var chip = document.createElement(useBtn ? 'button' : 'div');
    chip.className =
      'game-level-chip' +
      (prefersReducedMotion() ? ' no-motion' : '') +
      (useBtn ? ' game-level-chip-btn' : '');
    if (useBtn) {
      chip.type = 'button';
      chip.setAttribute('aria-label', 'Level ' + snap.level + ', open badges');
    } else {
      chip.setAttribute('role', 'status');
      chip.setAttribute(
        'aria-label',
        'Level ' + snap.level + ', ' + snap.levelInLevel + ' of ' + snap.levelToNext + ' XP to next level'
      );
    }
    var label = document.createElement('span');
    label.textContent = 'Level';
    var strong = document.createElement('strong');
    strong.textContent = String(snap.level);
    chip.appendChild(label);
    chip.appendChild(strong);
    var bar = document.createElement('div');
    bar.className = 'game-level-bar';
    bar.setAttribute('role', 'progressbar');
    bar.setAttribute('aria-valuemin', '0');
    bar.setAttribute('aria-valuemax', String(snap.levelToNext));
    bar.setAttribute('aria-valuenow', String(snap.levelInLevel));
    var fill = document.createElement('div');
    fill.className = 'game-level-bar-fill';
    fill.style.width = String(Math.round(Math.max(0, Math.min(100, snap.levelPct * 100)))) + '%';
    bar.appendChild(fill);
    chip.appendChild(bar);
    if (useBtn) {
      chip.addEventListener('click', function () {
        badgeMod.openBadgeGrid(function () {
          return loadState();
        });
      });
    }
    container.appendChild(chip);
  }

  function renderResultsSummary(host, opts) {
    if (!host) return;
    opts = opts || {};
    host.textContent = '';
    var wrap = document.createElement('div');
    wrap.className = 'game-results-progress';
    var readRow = document.createElement('div');
    readRow.className = 'game-results-readiness';
    readRow.setAttribute('aria-label', 'Cert readiness');
    var ui =
      typeof CloudCramReadinessUi !== 'undefined' ? CloudCramReadinessUi : null;
    var afterPct = opts.readinessAfter != null ? opts.readinessAfter : '—';
    if (ui && ui.formatResultsHeadline && opts.readinessAfter != null) {
      readRow.appendChild(
        document.createTextNode(ui.formatResultsHeadline(afterPct, opts.readinessEstimate))
      );
    } else {
      readRow.appendChild(document.createTextNode(String(afterPct) + '% ready'));
    }
    wrap.appendChild(readRow);
    var goal = document.createElement('div');
    goal.className = 'game-results-goal';
    goal.textContent =
      opts.goalMet
        ? 'Daily goal complete for today.'
        : 'Daily goal: ' + String(opts.answers || 0) + ' / ' + String(opts.goal || 0);
    wrap.appendChild(goal);
    var xp = document.createElement('div');
    xp.className = 'game-results-xp';
    xp.textContent = '+' + String(opts.sessionXp != null ? opts.sessionXp : 0) + ' XP this session';
    wrap.appendChild(xp);
    var lv = document.createElement('div');
    lv.className = 'game-results-level';
    lv.textContent =
      'Level ' +
      String(opts.level || 1) +
      ' \u2022 ' +
      String(opts.levelInLevel || 0) +
      ' / ' +
      String(opts.levelToNext || 100) +
      ' XP';
    wrap.appendChild(lv);
    if (opts.levelUp && opts.levelUp.to > opts.levelUp.from) {
      var up = document.createElement('div');
      up.className = 'game-results-level-up';
      up.setAttribute('role', 'status');
      up.textContent = 'Level up! You reached level ' + String(opts.levelUp.to) + '.';
      wrap.appendChild(up);
    }
    if (opts.shortSessionHint) {
      var hint = document.createElement('p');
      hint.className = 'game-neutral-banner';
      hint.textContent = 'Try a full exam run this week.';
      wrap.appendChild(hint);
    }
    host.appendChild(wrap);
  }

  function renderLauncher(stateView) {
    if (typeof document === 'undefined') return;
    if (typeof window !== 'undefined') {
      window.__cloudCramRenderLauncherCount = (window.__cloudCramRenderLauncherCount || 0) + 1;
    }
    var host = document.getElementById('game-launcher');
    if (!host) return;
    var snap = getSnapshot();
    if (!stateView) stateView = snap;
    host.textContent = '';
    var row = document.createElement('div');
    row.className = 'game-launcher';
    var ringHost = document.createElement('div');
    renderGoalRing(ringHost, snap);
    var startBtn = document.createElement('button');
    startBtn.type = 'button';
    startBtn.className = 'game-start-btn';
    var remaining = Math.max(0, snap.goal - snap.answers);
    startBtn.textContent =
      remaining > 0 ? 'Start ' + remaining + ' question' + (remaining === 1 ? '' : 's') : 'Keep going';
    startBtn.addEventListener('click', function () {
      var link = document.querySelector('#quiz-sortable-list .quiz-card');
      if (link) link.focus();
      if (link && link.href) window.location.href = link.getAttribute('href') || link.href;
    });
    var chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'game-streak-chip';
    chip.setAttribute(
      'aria-label',
      snap.streak + '-day streak' + (snap.freezes ? ', ' + snap.freezes + ' freeze' + (snap.freezes === 1 ? '' : 's') : '')
    );
    chip.appendChild(document.createTextNode('\uD83D\uDD25 ' + String(snap.streak)));
    var expand = document.createElement('div');
    expand.className = 'game-streak-expand hidden';
    expand.id = 'game-streak-expand';
    chip.addEventListener('click', function () {
      expand.classList.toggle('hidden');
    });
    var levelHost = document.createElement('div');
    renderLevelChip(levelHost, snap);
    row.appendChild(ringHost);
    row.appendChild(startBtn);
    row.appendChild(chip);
    row.appendChild(levelHost);
    host.appendChild(row);
    host.appendChild(expand);
    renderWeekDots(expand, snap, stateView);
    renderBanners(host, snap, stateView);
    if (
      typeof window !== 'undefined' &&
      window.CloudCramDailyPlanUi &&
      typeof window.CloudCramDailyPlanUi.refresh === 'function'
    ) {
      window.CloudCramDailyPlanUi.refresh();
    }
  }

  function renderWeekDots(container, snap, stateView) {
    container.textContent = '';
    var list = document.createElement('ul');
    list.className = 'game-week-dots';
    list.setAttribute('aria-label', 'Last 7 days');
    var today = snap.today;
    var days = (stateView && stateView.dayRecords) || {};
    for (var i = 6; i >= 0; i--) {
      var d = addDaysStr(today, -i);
      var li = document.createElement('li');
      var rec = days[d] || {};
      if (rec.kind === 'frozen' || rec.kind === 'repaired' || rec.kind === 'vacation') li.className = 'ice';
      else if (rec.met) li.className = 'met';
      list.appendChild(li);
    }
    container.appendChild(list);
  }

  function renderBanners(host, snap, stateView) {
    stateView = stateView || snap;
    if (snap.notices && snap.notices.freezeSavedYesterday) {
      var n = document.createElement('p');
      n.className = 'game-neutral-banner';
      n.textContent = 'A freeze saved your streak yesterday.';
      host.appendChild(n);
      consumeNotice('freezeSavedYesterday');
    }
    if (repairOfferActive(stateView)) {
      var r = document.createElement('p');
      r.className = 'game-neutral-banner';
      var atBreak = (stateView.repair && stateView.repair.streakAtBreak) || snap.streak;
      r.textContent = 'Repair your ' + atBreak + '-day streak';
      host.appendChild(r);
    }
    if (
      snap.streak === 0 &&
      !snap.met &&
      !repairOfferActive(stateView) &&
      (stateView.hadStreakBreak || hasMissedDayRecord(stateView))
    ) {
      var w = document.createElement('p');
      w.className = 'game-neutral-banner';
      w.textContent = 'Welcome back. ' + snap.goal + ' questions gets you going again.';
      host.appendChild(w);
    }
  }

  function renderQuizBar() {
    if (typeof document === 'undefined') return;
    var el = document.getElementById('session-streak');
    if (!el) return;
    var snap = getSnapshot();
    el.textContent = '';
    var goalSpan = document.createElement('span');
    goalSpan.className = 'game-quiz-goal';
    goalSpan.textContent = snap.answers + '/' + snap.goal;
    goalSpan.setAttribute('aria-label', 'Daily goal ' + snap.answers + ' of ' + snap.goal + ' questions');
    el.appendChild(goalSpan);
    if (snap.streak > 0) {
      el.appendChild(document.createTextNode(' \u2022 '));
      var st = document.createElement('span');
      st.textContent = String(snap.streak) + '-day streak';
      el.appendChild(st);
    }
  }

  function trapFocusInDialog(dialogEl, focusables, ev) {
    if (ev.key !== 'Tab' || !focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    var active = document.activeElement;
    if (ev.shiftKey) {
      if (active === first || !dialogEl.contains(active)) {
        ev.preventDefault();
        last.focus();
      }
    } else if (active === last || !dialogEl.contains(active)) {
      ev.preventDefault();
      first.focus();
    }
  }

  function setFirstRunBackgroundInert(overlay, active) {
    var children = document.body.children;
    for (var i = 0; i < children.length; i++) {
      var el = children[i];
      if (el === overlay) continue;
      if (active) el.setAttribute('inert', '');
      else el.removeAttribute('inert');
    }
  }

  function focusAfterFirstRunDismiss() {
    var startBtn = document.querySelector('#game-launcher .game-start-btn');
    if (startBtn && typeof startBtn.focus === 'function') {
      startBtn.focus();
      return;
    }
    var heading = document.querySelector('.container h1');
    if (heading) {
      if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
      heading.focus();
    }
  }

  function showFirstRunIfNeeded() {
    if (typeof document === 'undefined') return;
    var snap = getSnapshot();
    if (snap.firstRunDone || snap.migratedFrom) return;
    injectStyles();
    var overlay = document.createElement('div');
    overlay.className = 'game-first-run-overlay';
    overlay.setAttribute('role', 'presentation');
    var dialog = document.createElement('div');
    dialog.className = 'game-first-run-dialog';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'game-first-run-title');
    var title = document.createElement('h2');
    title.id = 'game-first-run-title';
    title.textContent = 'Daily goal';
    var hint = document.createElement('p');
    hint.textContent = 'Pick how many questions count as a study day.';
    var choices = document.createElement('div');
    choices.className = 'game-goal-choices';
    choices.setAttribute('role', 'radiogroup');
    choices.setAttribute('aria-labelledby', 'game-first-run-title');
    var selected = 3;
    var goalExplicit = false;
    var goalButtons = [];
    function syncGoalSelection(goal) {
      goalExplicit = true;
      selected = goal;
      goalButtons.forEach(function (btn) {
        var g = parseInt(btn.textContent, 10);
        var on = g === goal;
        btn.classList.toggle('selected', on);
        btn.setAttribute('aria-checked', on ? 'true' : 'false');
      });
    }
    GOAL_CHOICES.forEach(function (g) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.textContent = String(g);
      b.setAttribute('aria-checked', g === 3 ? 'true' : 'false');
      if (g === 3) b.className = 'selected';
      b.addEventListener('click', function () {
        syncGoalSelection(g);
      });
      goalButtons.push(b);
      choices.appendChild(b);
    });
    var actions = document.createElement('div');
    actions.className = 'game-first-run-actions';
    var start = document.createElement('button');
    start.type = 'button';
    start.textContent = 'Start';
    var skip = document.createElement('button');
    skip.type = 'button';
    skip.textContent = 'Skip';
    var defaultSound = !prefersReducedMotion();
    var focusables = goalButtons.concat([start, skip]);

    function removeFirstRunOverlay() {
      setFirstRunBackgroundInert(overlay, false);
      document.removeEventListener('keydown', onKeyDown);
      overlay.remove();
      focusAfterFirstRunDismiss();
      try {
        document.dispatchEvent(new CustomEvent('cloudcram:first-run-closed'));
      } catch (e) {
        /* CustomEvent unavailable in very old browsers */
      }
    }

    function finishFirstRun(options) {
      return completeFirstRun(options).then(removeFirstRunOverlay);
    }

    function onKeyDown(ev) {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        finishFirstRun({ goal: 3, soundOn: defaultSound, implicitDefaultGoal: true });
        return;
      }
      trapFocusInDialog(dialog, focusables, ev);
    }

    start.addEventListener('click', function () {
      finishFirstRun({
        goal: selected,
        soundOn: defaultSound,
        implicitDefaultGoal: !goalExplicit
      });
    });
    skip.addEventListener('click', function () {
      finishFirstRun({ goal: 3, soundOn: defaultSound, implicitDefaultGoal: true });
    });
    actions.appendChild(start);
    actions.appendChild(skip);
    dialog.appendChild(title);
    dialog.appendChild(hint);
    dialog.appendChild(choices);
    dialog.appendChild(actions);
    overlay.appendChild(dialog);
    document.body.appendChild(overlay);
    setFirstRunBackgroundInert(overlay, true);
    document.addEventListener('keydown', onKeyDown);
    goalButtons[0].focus();
  }

  function wireSettingsPanel() {
    if (typeof document === 'undefined') return;
    var panel = document.getElementById('settings-panel');
    if (!panel || document.getElementById('game-settings-block')) return;
    injectStyles();
    var block = document.createElement('div');
    block.className = 'settings-block settings-block-game';
    block.id = 'game-settings-block';
    var h = document.createElement('h3');
    h.className = 'settings-subheading';
    h.textContent = 'Daily goal';
    block.appendChild(h);
    var goalRow = document.createElement('div');
    goalRow.className = 'game-goal-choices';
    GOAL_CHOICES.forEach(function (g) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = String(g);
      b.addEventListener('click', function () {
        setDailyGoal(g).then(function (res) {
          var status = document.getElementById('settings-status');
          if (status && res && res.message) status.textContent = res.message;
          if (status && res && res.ok && loadState().pendingGoal) {
            status.textContent = 'Your new goal starts tomorrow';
          }
          renderLauncher(loadStateMergedPeer());
        });
      });
      goalRow.appendChild(b);
    });
    block.appendChild(goalRow);
    var sound = document.createElement('div');
    sound.className = 'game-sound-toggle';
    var soundLabel = document.createElement('label');
    var soundCb = document.createElement('input');
    soundCb.type = 'checkbox';
    soundCb.checked = getSnapshot().soundOn;
    soundCb.addEventListener('change', function () {
      withLockedWrite(function (state) {
        state.soundOn = soundCb.checked;
        bumpSettingsRevision(state, 'soundOn');
        return state;
      });
    });
    soundLabel.appendChild(soundCb);
    soundLabel.appendChild(document.createTextNode(' Sound effects'));
    sound.appendChild(soundLabel);
    block.appendChild(sound);
    var vac = document.createElement('div');
    vac.className = 'game-vacation-row';
    var vacLabel = document.createElement('label');
    vacLabel.appendChild(document.createTextNode('Vacation days (1–14) '));
    var vacInput = document.createElement('input');
    vacInput.type = 'number';
    vacInput.min = '1';
    vacInput.max = '14';
    vacInput.value = '7';
    vacInput.style.width = '4em';
    vacLabel.appendChild(vacInput);
    var vacBtn = document.createElement('button');
    vacBtn.type = 'button';
    vacBtn.textContent = 'Start vacation';
    vacBtn.style.marginLeft = '0.5rem';
    vacBtn.addEventListener('click', function () {
      startVacation(parseInt(vacInput.value, 10)).then(function (res) {
        var status = document.getElementById('settings-status');
        if (status) {
          status.textContent = res.ok ? 'Vacation started' : 'Could not start vacation';
        }
      });
    });
    vac.appendChild(vacLabel);
    vac.appendChild(vacBtn);
    var vacEndBtn = document.createElement('button');
    vacEndBtn.type = 'button';
    vacEndBtn.textContent = 'End vacation early';
    vacEndBtn.style.marginLeft = '0.5rem';
    vacEndBtn.addEventListener('click', function () {
      endVacationEarly().then(function () {
        var status = document.getElementById('settings-status');
        if (status) status.textContent = 'Vacation ended';
        renderLauncher(loadStateMergedPeer());
      });
    });
    vac.appendChild(vacEndBtn);
    block.appendChild(vac);
    var badgeMod = badgesApi();
    if (badgeMod) {
      badgeMod.injectStyles();
      var certRow = document.createElement('div');
      certRow.className = 'settings-cert-passed-row';
      var certLabel = document.createElement('label');
      certLabel.appendChild(document.createTextNode('I passed the cert (date) '));
      var certInput = document.createElement('input');
      certInput.type = 'date';
      certInput.className = 'settings-cert-date-input';
      certInput.min = '2000-01-01';
      certInput.max = '2099-12-31';
      var snapBadges = normalizeState(loadState()).badges;
      if (snapBadges && snapBadges.certPassedDate) {
        certInput.value = snapBadges.certPassedDate;
      }
      certLabel.appendChild(certInput);
      certRow.appendChild(certLabel);
      var certSave = document.createElement('button');
      certSave.type = 'button';
      certSave.className = 'settings-open-badges-btn';
      certSave.textContent = 'Save cert date';
      certSave.addEventListener('click', function () {
        var raw = certInput.value;
        withLockedWrite(function (state) {
          var res = badgeMod.setCertPassedDateOnState(state, raw || null, Date.now());
          if (!res.ok) return null;
          badgeMod.evaluateBadges(state, { silent: true });
          return state;
        }).then(function (st) {
          var status = document.getElementById('settings-status');
          if (!st) {
            if (status) status.textContent = 'Enter a valid date (YYYY-MM-DD)';
            return;
          }
          badgeMod.evaluateBadges(st, {});
          badgeMod.flushToasts('home');
          if (status) status.textContent = raw ? 'Cert date saved' : 'Cert date cleared';
        });
      });
      certRow.appendChild(certSave);
      var openBadges = document.createElement('button');
      openBadges.type = 'button';
      openBadges.className = 'settings-open-badges-btn';
      openBadges.textContent = 'View badges';
      openBadges.addEventListener('click', function () {
        badgeMod.openBadgeGrid(function () {
          return loadState();
        });
      });
      certRow.appendChild(openBadges);
      block.appendChild(certRow);
    }
    panel.insertBefore(block, panel.firstChild.nextSibling);
  }

  function initDom() {
    if (typeof document === 'undefined') return;
    injectStyles();
    withLockedWrite(function (state) {
      var raw = readRaw();
      if (raw) {
        try {
          JSON.parse(raw);
        } catch (e) {
          return null;
        }
      }
      var ls = deps.getLocalStorage();
      if (ls && ls.getItem(STORAGE_CORRUPT) && !ls.getItem(STORAGE_KEY)) {
        return null;
      }
      return state;
    }).then(function () {
      onUiRefresh(function () {
        renderLauncher(loadStateMergedPeer());
        renderQuizBar();
      });
      renderLauncher(loadStateMergedPeer());
      renderQuizBar();
      showFirstRunIfNeeded();
      wireSettingsPanel();
      scheduleMidnightRefresh();
      initStorageListener();
      var badgeMod = badgesApi();
      if (badgeMod && badgeMod.initDom) {
        badgeMod.initDom();
      }
      onUiRefresh(function () {
        if (!badgeMod || !badgeMod.flushToasts || !badgeMod.isQuizAreaVisible) return;
        if (badgeMod.isQuizAreaVisible()) {
          if (badgeMod.dismissAllToasts) badgeMod.dismissAllToasts();
          return;
        }
        var onResults =
          typeof document !== 'undefined' &&
          document.getElementById('results-screen') &&
          !document.getElementById('results-screen').classList.contains('hidden');
        badgeMod.flushToasts(onResults ? 'results' : 'home');
      });
    });
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initDom);
    } else {
      initDom();
    }
    if (typeof window.addEventListener === 'function') {
      window.addEventListener('pagehide', function () {
        flushPendingGameWrites();
      });
    }
  }

  return {
    todayStr: todayStr,
    addDaysStr: addDaysStr,
    compareDateStr: compareDateStr,
    defaultState: defaultState,
    normalizeState: normalizeState,
    mergeStates: mergeStates,
    loadState: loadState,
    loadStateMergedPeer: loadStateMergedPeer,
    persistState: persistState,
    processCalendar: processCalendar,
    recordAnswer: recordAnswer,
    recordQuizAnswer: recordQuizAnswer,
    finalizeQuizSession: finalizeQuizSession,
    renderResultsSummary: renderResultsSummary,
    renderLevelChip: renderLevelChip,
    applyXpForAnswer: applyXpForAnswer,
    consecutiveShortOnlyDays: consecutiveShortOnlyDays,
    markCelebrated: markCelebrated,
    setDailyGoal: setDailyGoal,
    completeFirstRun: completeFirstRun,
    startVacation: startVacation,
    endVacationEarly: endVacationEarly,
    getSnapshot: getSnapshot,
    migrateFromLegacy: migrateFromLegacy,
    repairOfferActive: repairOfferActive,
    effectiveToday: effectiveToday,
    onGoalMet: onGoalMet,
    goalForDate: goalForDate,
    REPAIR_OFFER_MS: REPAIR_OFFER_MS,
    setDeps: function (overrides) {
      if (overrides.localStorage) deps._localStorage = overrides.localStorage;
      if (overrides.now) deps.now = overrides.now;
      if (overrides.locks !== undefined) deps.locks = overrides.locks;
      if (overrides.storageEventTarget !== undefined) {
        deps.storageEventTarget = overrides.storageEventTarget;
      }
      if (overrides.storageMerge !== undefined) {
        deps.storageMerge = overrides.storageMerge;
      }
    },
    getDeps: function () {
      return deps;
    },
    syncWrite: syncWrite,
    importState: importState,
    flushPendingGameWrites: flushPendingGameWrites,
    initDom: initDom,
    onUiRefresh: onUiRefresh,
    notifyUiFromStorage: scheduleNotifyUiFromStorage,
    renderLauncher: renderLauncher,
    renderQuizBar: renderQuizBar,
    shutdownForTests: function () {
      if (midnightTimer) {
        clearTimeout(midnightTimer);
        midnightTimer = null;
      }
      if (storageHealTimer) {
        clearTimeout(storageHealTimer);
        storageHealTimer = null;
      }
      peerGameRaw = null;
      uiListeners.length = 0;
    }
  };
});
