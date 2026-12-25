/**
 * Learning badges, quiet toasts, badge grid (#73).
 * window.CloudCramBadges
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.CloudCramBadges = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  /** Ship hidden until spaced-repetition #75 is fully live in product UI. */
  var REVIEW_HERO_VISIBLE = false;
  var REVIEW_HERO_TARGET = 50;
  var READINESS_TOPIC_PCT = 80;
  var READINESS_EXAM_READY_PCT = 80;
  var PASSING_EXAM_RUNS_REQUIRED = 2;
  var ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  var TOAST_MS = 4000;
  var MAX_REVIEWS_CLEARED = 99999;
  var MAX_EXAM_SESSIONS = 200;
  var MAX_REVIEW_EVENTS = 500;
  var MAX_BADGE_MAP_KEY_LEN = 128;

  var BADGE_DEFS = [
    { id: 'first_step', label: 'First Step', criteria: 'Meet your daily goal once.' },
    { id: 'streak_7', label: '7-day streak', criteria: 'Study daily for 7 days in a row.' },
    { id: 'streak_30', label: '30-day streak', criteria: 'Study daily for 30 days in a row.' },
    { id: 'streak_100', label: '100-day streak', criteria: 'Study daily for 100 days in a row.' },
    { id: 'comeback', label: 'Comeback', criteria: 'Meet your daily goal after a missed day.' },
    {
      id: 'topic_mastered',
      label: 'Topic Mastered',
      criteria: 'Reach at least 80% readiness in one exam domain.',
    },
    {
      id: 'exam_run',
      label: 'Exam Run',
      criteria: 'Finish one full exam-mode session with every question answered.',
    },
    {
      id: 'exam_ready',
      label: 'Exam Ready',
      criteria: 'At least 80% overall readiness and two passing full exam runs.',
    },
    { id: 'cert_passed', label: 'Cert Passed', criteria: 'Self-reported in Settings when you passed your cert.' },
    {
      id: 'review_hero',
      label: 'Review Hero',
      criteria: 'Clear 50 due spaced-repetition reviews.',
      hiddenUntilShip: true,
    },
  ];

  function isReservedKeyName(key) {
    return key === '__proto__' || key === 'constructor' || key === 'prototype';
  }

  var ALLOWED_BADGE_IDS = Object.create(null);
  BADGE_DEFS.forEach(function (d) {
    ALLOWED_BADGE_IDS[d.id] = true;
  });

  function isAllowedBadgeMapKey(key) {
    if (typeof key !== 'string' || !key.length) return false;
    if (isReservedKeyName(key)) return false;
    if (key.length > MAX_BADGE_MAP_KEY_LEN) return false;
    return true;
  }

  function pruneReviewEventsMap(events) {
    var out = Object.create(null);
    if (!events || typeof events !== 'object') return out;
    var keys = Object.keys(events).filter(function (k) {
      return isAllowedBadgeMapKey(k) && events[k];
    });
    if (keys.length > MAX_REVIEW_EVENTS) {
      keys = keys.slice(keys.length - MAX_REVIEW_EVENTS);
    }
    keys.forEach(function (k) {
      out[k] = true;
    });
    return out;
  }

  function defaultBadges() {
    return {
      earned: Object.create(null),
      examSessions: Object.create(null),
      reviewEvents: Object.create(null),
      reviewsCleared: 0,
      certPassedDate: null,
      certPassedRevision: 0,
      backfillDone: false,
      comebackPending: false,
    };
  }

  function isValidIsoDate(s) {
    if (typeof s !== 'string' || !ISO_DATE_RE.test(s)) return false;
    var p = s.split('-');
    var y = parseInt(p[0], 10);
    var m = parseInt(p[1], 10);
    var d = parseInt(p[2], 10);
    if (y < 2000 || y > 2099) return false;
    if (m < 1 || m > 12 || d < 1 || d > 31) return false;
    var dt = new Date(y, m - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
  }

  function normalizeBadges(raw) {
    var out = defaultBadges();
    if (!raw || typeof raw !== 'object') return out;
    if (raw.earned && typeof raw.earned === 'object') {
      Object.keys(raw.earned).forEach(function (id) {
        if (!isAllowedBadgeMapKey(id) || !ALLOWED_BADGE_IDS[id]) return;
        var ts = parseInt(raw.earned[id], 10);
        if (ts > 0) out.earned[id] = ts;
      });
    }
    if (raw.examSessions && typeof raw.examSessions === 'object') {
      var n = 0;
      Object.keys(raw.examSessions).forEach(function (sid) {
        if (!isAllowedBadgeMapKey(sid) || n >= MAX_EXAM_SESSIONS) return;
        var cell = raw.examSessions[sid];
        if (!cell || typeof cell !== 'object') return;
        out.examSessions[String(sid)] = { passed: !!cell.passed, at: parseInt(cell.at, 10) || 0 };
        n += 1;
      });
    }
    out.reviewEvents = pruneReviewEventsMap(raw.reviewEvents);
    var revKeyCount = Object.keys(out.reviewEvents).length;
    out.reviewsCleared = Math.max(
      0,
      Math.min(MAX_REVIEWS_CLEARED, Math.max(parseInt(raw.reviewsCleared, 10) || 0, revKeyCount))
    );
    if (raw.certPassedDate != null && typeof raw.certPassedDate === 'string' && isValidIsoDate(raw.certPassedDate)) {
      out.certPassedDate = raw.certPassedDate;
    }
    out.certPassedRevision = Math.max(0, parseInt(raw.certPassedRevision, 10) || 0);
    if (!out.certPassedDate) {
      delete out.earned.cert_passed;
    }
    out.backfillDone = !!raw.backfillDone;
    out.comebackPending = !!raw.comebackPending;
    return out;
  }

  function mergeBadges(a, b) {
    var A = normalizeBadges(a);
    var B = normalizeBadges(b);
    var out = defaultBadges();
    Object.keys(A.earned).forEach(function (id) {
      out.earned[id] = A.earned[id];
    });
    Object.keys(B.earned).forEach(function (id) {
      if (!out.earned[id] || B.earned[id] < out.earned[id]) out.earned[id] = B.earned[id];
    });
    Object.keys(A.examSessions).forEach(function (k) {
      out.examSessions[k] = A.examSessions[k];
    });
    Object.keys(B.examSessions).forEach(function (k) {
      if (!out.examSessions[k]) out.examSessions[k] = B.examSessions[k];
    });
    Object.keys(A.reviewEvents).forEach(function (k) {
      out.reviewEvents[k] = true;
    });
    Object.keys(B.reviewEvents).forEach(function (k) {
      out.reviewEvents[k] = true;
    });
    out.reviewEvents = pruneReviewEventsMap(out.reviewEvents);
    out.reviewsCleared = Math.min(
      MAX_REVIEWS_CLEARED,
      Math.max(A.reviewsCleared, B.reviewsCleared, Object.keys(out.reviewEvents).length)
    );
    out.backfillDone = A.backfillDone || B.backfillDone;
    out.comebackPending = A.comebackPending || B.comebackPending;
    var revA = A.certPassedRevision || 0;
    var revB = B.certPassedRevision || 0;
    if (revA > revB) {
      out.certPassedDate = A.certPassedDate;
      out.certPassedRevision = revA;
    } else if (revB > revA) {
      out.certPassedDate = B.certPassedDate;
      out.certPassedRevision = revB;
    } else if (A.certPassedDate && B.certPassedDate) {
      out.certPassedDate = A.certPassedDate < B.certPassedDate ? A.certPassedDate : B.certPassedDate;
      out.certPassedRevision = revA;
    } else if (A.certPassedDate) {
      out.certPassedDate = A.certPassedDate;
      out.certPassedRevision = revA;
    } else if (B.certPassedDate) {
      out.certPassedDate = B.certPassedDate;
      out.certPassedRevision = revB;
    } else {
      out.certPassedDate = null;
      out.certPassedRevision = Math.max(revA, revB);
    }
    if (out.certPassedDate) {
      if (!out.earned.cert_passed) {
        out.earned.cert_passed = Math.max(A.earned.cert_passed || 0, B.earned.cert_passed || 0, out.certPassedRevision);
      }
    } else {
      delete out.earned.cert_passed;
    }
    return out;
  }

  function badgeDefById(id) {
    for (var i = 0; i < BADGE_DEFS.length; i++) {
      if (BADGE_DEFS[i].id === id) return BADGE_DEFS[i];
    }
    return null;
  }

  function visibleBadgeDefs() {
    return BADGE_DEFS.filter(function (d) {
      if (d.id === 'review_hero') return REVIEW_HERO_VISIBLE;
      return !d.hiddenUntilShip;
    });
  }

  function readinessApi() {
    return typeof CloudCramReadiness !== 'undefined' ? CloudCramReadiness : null;
  }

  function hubApi() {
    return typeof CloudCramReadinessHub !== 'undefined' ? CloudCramReadinessHub : null;
  }

  function quizIdsFromConfig() {
    if (typeof window === 'undefined' || !window.QUIZ_CONFIG || !window.QUIZ_CONFIG.length) return [];
    return window.QUIZ_CONFIG.map(function (q) {
      return q.id;
    });
  }

  function hasAnyGoalMet(state) {
    var days = state.dayRecords || {};
    return Object.keys(days).some(function (d) {
      return days[d] && days[d].met;
    });
  }

  function streakValue(state) {
    return Math.max(state.streak || 0, state.best || 0);
  }

  function countPassingFullExamRuns(badges, passMarkPct) {
    var n = 0;
    Object.keys(badges.examSessions).forEach(function (sid) {
      var cell = badges.examSessions[sid];
      if (cell && cell.passed) n += 1;
    });
    if (passMarkPct == null) return n;
    return n;
  }

  function countFullExamRuns(badges) {
    return Object.keys(badges.examSessions).length;
  }

  function scanReadinessScores(ctx) {
    var hub = (ctx && ctx.hub) || hubApi();
    var ids = (ctx && ctx.quizIds) || quizIdsFromConfig();
    var scores = [];
    var domains = [];
    if (!hub || !hub.computeQuizReadiness) return { scores: scores, domains: domains };
    ids.forEach(function (qid) {
      var r = hub.computeQuizReadiness(qid, ctx && ctx.now);
      if (!r || r.missing) return;
      var rounded = Math.round(Number(r.R) || 0);
      scores.push(rounded);
      if (r.D) {
        Object.keys(r.D).forEach(function (dom) {
          domains.push(Math.round(Number(r.D[dom]) || 0));
        });
      }
    });
    return { scores: scores, domains: domains };
  }

  function predicateMet(id, state, badges, ctx) {
    badges = normalizeBadges(badges);
    if (id === 'first_step') {
      return hasAnyGoalMet(state) || streakValue(state) > 0;
    }
    if (id === 'streak_7') return streakValue(state) >= 7;
    if (id === 'streak_30') return streakValue(state) >= 30;
    if (id === 'streak_100') return streakValue(state) >= 100;
    if (id === 'comeback') {
      if (badges.comebackPending) return true;
      var records = state.dayRecords || {};
      var keys = Object.keys(records).sort();
      for (var ci = 1; ci < keys.length; ci++) {
        var prev = records[keys[ci - 1]];
        var cur = records[keys[ci]];
        if (prev && prev.kind === 'missed' && cur && cur.met) return true;
      }
      return false;
    }
    if (id === 'cert_passed') {
      return !!badges.certPassedDate;
    }
    if (id === 'exam_run') {
      return countFullExamRuns(badges) >= 1;
    }
    if (id === 'review_hero') {
      return badges.reviewsCleared >= REVIEW_HERO_TARGET;
    }
    if (id === 'topic_mastered') {
      var doms = scanReadinessScores(ctx).domains;
      return doms.some(function (p) {
        return p >= READINESS_TOPIC_PCT;
      });
    }
    if (id === 'exam_ready') {
      var scan = scanReadinessScores(ctx);
      var readyReadiness = scan.scores.some(function (p) {
        return p >= READINESS_EXAM_READY_PCT;
      });
      if (!readyReadiness) return false;
      return countPassingFullExamRuns(badges) >= PASSING_EXAM_RUNS_REQUIRED;
    }
    return false;
  }

  function alreadyEarned(badges, id) {
    return !!(normalizeBadges(badges).earned[id]);
  }

  /**
   * opts: { silent: bool, migration: bool }
   */
  function evaluateBadges(state, opts) {
    opts = opts || {};
    state.badges = normalizeBadges(state.badges);
    var ctx = { now: opts.now, hub: opts.hub, quizIds: opts.quizIds };
    var newly = [];
    BADGE_DEFS.forEach(function (def) {
      if (alreadyEarned(state.badges, def.id)) return;
      if (def.id === 'review_hero' && !REVIEW_HERO_VISIBLE && !opts.includeHidden) {
        if (predicateMet(def.id, state, state.badges, ctx)) {
          state.badges.earned[def.id] = opts.now || Date.now();
        }
        return;
      }
      if (!predicateMet(def.id, state, state.badges, ctx)) return;
      var ts = opts.now || Date.now();
      state.badges.earned[def.id] = ts;
      if (def.id === 'comeback') state.badges.comebackPending = false;
      newly.push(def.id);
    });
    if (newly.length) {
      if (opts.silent) {
        deferredToastIds = deferredToastIds.concat(newly);
      } else {
        queueToasts(newly, opts);
      }
    }
    return newly;
  }

  var toastQueue = [];
  var deferredToastIds = [];
  var toastTimer = null;
  var toastExtra = 0;

  function isQuizAreaVisible() {
    if (typeof document === 'undefined') return false;
    var el = document.getElementById('quiz-area');
    return !!(el && !el.classList.contains('hidden'));
  }

  function canShowToasts(surface) {
    if (isQuizAreaVisible()) return false;
    if (surface !== 'home' && surface !== 'results') return false;
    var results = document.getElementById('results-screen');
    if (surface === 'results' && results && results.classList.contains('hidden')) return false;
    return true;
  }

  function queueToasts(ids, opts) {
    opts = opts || {};
    toastExtra = 0;
    if (opts.migrationSummary) {
      toastQueue = [{ kind: 'summary', count: ids.length, firstId: ids[0] }];
      return;
    }
    ids.forEach(function (id) {
      toastQueue.push({ kind: 'badge', id: id });
    });
  }

  function badgeToastRemainingLabel(remainingAfterCurrent) {
    var n = Math.max(0, parseInt(remainingAfterCurrent, 10) || 0);
    return n > 0 ? ' (+' + String(n) + ' more)' : '';
  }

  function primaryCtaBottomPx() {
    if (typeof document === 'undefined') return 0;
    var sel = [
      '#start-btn',
      '#game-launcher .game-start-btn',
      '#try-again-btn',
      '#quiz-retry-btn',
      '.quiz-try-again',
      '#results-screen button.primary',
      '#results-screen .retry',
    ];
    var maxBottom = 0;
    for (var i = 0; i < sel.length; i++) {
      var el = document.querySelector(sel[i]);
      if (!el || el.offsetParent === null) continue;
      var rect = el.getBoundingClientRect();
      if (rect.height > 0 && rect.width > 0) {
        var fromBottom = window.innerHeight - rect.top + 12;
        if (fromBottom > maxBottom) maxBottom = fromBottom;
      }
    }
    return maxBottom;
  }

  function dismissToast(el) {
    if (!el || !el.parentNode) return;
    el.parentNode.removeChild(el);
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    window.setTimeout(function () {
      flushToasts(flushSurface);
    }, 30);
  }

  function dismissAllToasts() {
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    var el = typeof document !== 'undefined' ? document.getElementById('badge-quiet-toast') : null;
    if (el && el.parentNode) el.parentNode.removeChild(el);
    toastQueue = [];
    toastExtra = 0;
  }

  var flushSurface = 'home';

  function showOneToast(item) {
    if (typeof document === 'undefined') return;
    var existing = document.getElementById('badge-quiet-toast');
    if (existing) existing.remove();
    var wrap = document.createElement('div');
    wrap.id = 'badge-quiet-toast';
    wrap.className = 'badge-quiet-toast' + (prefersReducedMotion() ? ' no-motion' : '');
    wrap.setAttribute('role', 'status');
    if (flushSurface === 'results') {
      var bottom = Math.max(120, primaryCtaBottomPx() + 20);
      wrap.style.bottom = String(bottom) + 'px';
    } else {
      wrap.style.top = '4.5rem';
      wrap.style.bottom = 'auto';
    }
    var text = document.createElement('span');
    text.className = 'badge-quiet-toast-text';
    if (item.kind === 'summary') {
      var def0 = badgeDefById(item.firstId);
      var title0 = def0 ? def0.label : 'Badge';
      text.textContent =
        item.count > 1
          ? 'Badges unlocked: ' + title0 + ' +' + String(item.count - 1) + ' more'
          : 'Badge unlocked: ' + title0;
    } else {
      var def = badgeDefById(item.id);
      var extra = badgeToastRemainingLabel(toastQueue.length);
      text.textContent = 'Badge unlocked: ' + (def ? def.label : item.id) + extra;
    }
    wrap.appendChild(text);
    wrap.tabIndex = 0;
    wrap.addEventListener('click', function () {
      dismissToast(wrap);
    });
    wrap.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Escape') {
        ev.preventDefault();
        dismissToast(wrap);
      }
    });
    document.body.appendChild(wrap);
    toastTimer = setTimeout(function () {
      dismissToast(wrap);
    }, TOAST_MS);
  }

  function flushDeferredToasts() {
    if (deferredToastIds.length) {
      queueToasts(deferredToastIds);
      deferredToastIds = [];
    }
  }

  function flushToasts(surface) {
    flushSurface = surface || 'home';
    flushDeferredToasts();
    if (!canShowToasts(flushSurface)) return;
    if (toastTimer) return;
    var existing = document.getElementById('badge-quiet-toast');
    if (existing) return;
    if (!toastQueue.length) return;
    var item = toastQueue.shift();
    showOneToast(item);
  }

  function onGoalMetHook(state, dateStr, gameApi) {
    state.badges = normalizeBadges(state.badges);
    var yesterday = gameApi && gameApi.addDaysStr ? gameApi.addDaysStr(dateStr, -1) : null;
    if (yesterday && state.dayRecords && state.dayRecords[yesterday]) {
      var yrec = state.dayRecords[yesterday];
      if (yrec.kind === 'missed' && !yrec.met) {
        state.badges.comebackPending = true;
      }
    }
    return evaluateBadges(state, { silent: true });
  }

  function onGoalMetAfter(state, opts) {
    return evaluateBadges(state, opts);
  }

  function recordFullExamSession(state, sessionId, passed) {
    if (!sessionId) return;
    state.badges = normalizeBadges(state.badges);
    if (!state.badges.examSessions[sessionId]) {
      state.badges.examSessions[sessionId] = { passed: !!passed, at: Date.now() };
      var keys = Object.keys(state.badges.examSessions);
      if (keys.length > MAX_EXAM_SESSIONS) {
        keys.sort(function (a, b) {
          return (state.badges.examSessions[a].at || 0) - (state.badges.examSessions[b].at || 0);
        });
        delete state.badges.examSessions[keys[0]];
      }
    }
  }

  function onReviewEvent(state, payload) {
    state.badges = normalizeBadges(state.badges);
    if (!payload || !payload.eventId) return state;
    var eid = String(payload.eventId);
    if (state.badges.reviewEvents[eid]) return state;
    state.badges.reviewEvents[eid] = true;
    state.badges.reviewEvents = pruneReviewEventsMap(state.badges.reviewEvents);
    state.badges.reviewsCleared = Math.min(
      MAX_REVIEWS_CLEARED,
      Math.max(state.badges.reviewsCleared + 1, Object.keys(state.badges.reviewEvents).length)
    );
    return state;
  }

  function runBackfill(state, opts) {
    state.badges = normalizeBadges(state.badges);
    if (state.badges.backfillDone) return [];
    opts = opts || {};
    var earned = [];
    BADGE_DEFS.forEach(function (def) {
      if (alreadyEarned(state.badges, def.id)) return;
      if (!predicateMet(def.id, state, state.badges, opts)) return;
      state.badges.earned[def.id] = opts.now || Date.now();
      earned.push(def.id);
    });
    state.badges.backfillDone = true;
    if (earned.length > 1) {
      queueToasts(earned, { migrationSummary: true, silent: false });
    } else if (earned.length === 1) {
      queueToasts(earned, {});
    }
    return earned;
  }

  function setCertPassedDateOnState(state, dateStr, nowMs) {
    state.badges = normalizeBadges(state.badges);
    if (!dateStr) {
      var revClear = nowMs != null ? parseInt(nowMs, 10) : Date.now();
      if (!isFinite(revClear) || revClear < 0) revClear = Date.now();
      state.badges.certPassedRevision = revClear;
      state.badges.certPassedDate = null;
      delete state.badges.earned.cert_passed;
      return { ok: true };
    }
    if (typeof dateStr !== 'string' || !isValidIsoDate(dateStr)) {
      return { ok: false, error: 'invalid_date' };
    }
    var rev = nowMs != null ? parseInt(nowMs, 10) : Date.now();
    if (!isFinite(rev) || rev < 0) rev = Date.now();
    state.badges.certPassedRevision = rev;
    state.badges.certPassedDate = dateStr;
    return { ok: true };
  }

  function prefersReducedMotion() {
    return (
      typeof matchMedia === 'function' &&
      matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function injectStyles() {
    if (typeof document === 'undefined') return;
    if (document.getElementById('learning-badges-styles')) return;
    var style = document.createElement('style');
    style.id = 'learning-badges-styles';
    style.textContent = [
      '.badge-quiet-toast { position: fixed; left: 1rem; right: 1rem; max-width: min(420px, calc(100vw - 2rem)); margin: 0 auto; z-index: 10040;',
      'padding: 0.75rem 1rem; background: var(--surface, #1a2332); border: 1px solid rgba(148,163,184,0.35); border-radius: 10px;',
      'color: var(--text, #e2e8f0); font-size: 0.9rem; box-shadow: 0 8px 24px rgba(0,0,0,0.35); cursor: pointer; outline: none; }',
      '.badge-quiet-toast:focus-visible { box-shadow: 0 0 0 2px var(--accent, #64748b); }',
      '.badge-quiet-toast.no-motion { transition: none; }',
      '.game-level-chip-btn { border: none; background: transparent; padding: 0; cursor: pointer; font: inherit; text-align: left; min-height: 44px; }',
      '.game-level-chip-btn:focus-visible { outline: 2px solid var(--accent, #64748b); outline-offset: 2px; border-radius: 999px; }',
      '.badge-grid-overlay { position: fixed; inset: 0; z-index: 10060; background: rgba(15,20,25,0.85); display: flex; align-items: center; justify-content: center; padding: 1rem; }',
      '.badge-grid-dialog { background: var(--surface); border-radius: 12px; padding: 1rem 1.1rem; width: 100%; max-width: 420px; max-height: min(90vh, 640px); overflow: auto; }',
      '.badge-grid-list { display: grid; grid-template-columns: 1fr; gap: 0.65rem; list-style: none; padding: 0; margin: 0.75rem 0 0; }',
      '.badge-grid-item { border: 1px solid rgba(148,163,184,0.25); border-radius: 10px; padding: 0.65rem 0.75rem; min-height: 44px; }',
      '.badge-grid-item.locked { opacity: 0.92; }',
      '.badge-grid-item strong { display: block; font-size: 0.95rem; color: var(--text); margin-bottom: 0.25rem; }',
      '.badge-grid-item span { font-size: 0.82rem; color: var(--text-muted); line-height: 1.35; }',
      '.badge-grid-close { min-height: 44px; min-width: 44px; margin-top: 0.75rem; padding: 0.5rem 1rem; border-radius: 8px; border: 1px solid rgba(148,163,184,0.35); background: transparent; color: var(--text); cursor: pointer; font-family: inherit; }',
      '.settings-cert-passed-row { margin-top: 0.75rem; }',
      '.settings-cert-passed-row label { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; min-height: 44px; }',
      '.settings-cert-date-input { min-height: 44px; min-width: 44px; box-sizing: border-box; padding: 0.35rem 0.5rem; }',
      '.settings-open-badges-btn { min-height: 44px; margin-top: 0.5rem; padding: 0.5rem 0.85rem; border-radius: 8px; border: 1px solid rgba(148,163,184,0.35); background: transparent; color: var(--text); cursor: pointer; font-family: inherit; }',
    ].join('\n');
    document.head.appendChild(style);
  }

  function renderBadgeGridList(ul, state) {
    ul.textContent = '';
    var badges = normalizeBadges(state && state.badges);
    visibleBadgeDefs().forEach(function (def) {
      var li = document.createElement('li');
      var earned = !!badges.earned[def.id];
      li.className = 'badge-grid-item' + (earned ? ' earned' : ' locked');
      var title = document.createElement('strong');
      title.textContent = def.label + (earned ? ' — earned' : '');
      var crit = document.createElement('span');
      crit.textContent = earned ? 'Unlocked on this device.' : def.criteria;
      li.appendChild(title);
      li.appendChild(crit);
      ul.appendChild(li);
    });
  }

  function openBadgeGrid(getState) {
    if (typeof document === 'undefined') return;
    injectStyles();
    var overlay = document.createElement('div');
    overlay.className = 'badge-grid-overlay';
    overlay.setAttribute('role', 'presentation');
    var dialog = document.createElement('div');
    dialog.className = 'badge-grid-dialog';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'badge-grid-title');
    var h2 = document.createElement('h2');
    h2.id = 'badge-grid-title';
    h2.textContent = 'Learning badges';
    var list = document.createElement('ul');
    list.className = 'badge-grid-list';
    renderBadgeGridList(list, typeof getState === 'function' ? getState() : getState);
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'badge-grid-close';
    close.textContent = 'Close';
    function closeGrid() {
      overlay.remove();
      document.removeEventListener('keydown', onKey);
    }
    function onKey(ev) {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        closeGrid();
      }
    }
    close.addEventListener('click', closeGrid);
    overlay.addEventListener('click', function (ev) {
      if (ev.target === overlay) closeGrid();
    });
    dialog.appendChild(h2);
    dialog.appendChild(list);
    dialog.appendChild(close);
    overlay.appendChild(dialog);
    document.body.appendChild(overlay);
    document.addEventListener('keydown', onKey);
    close.focus();
  }

  function wireReviewListener() {
    if (typeof CloudCramSrs === 'undefined' || !CloudCramSrs.registerOnReview) return;
    var game = typeof CloudCramGame !== 'undefined' ? CloudCramGame : null;
    CloudCramSrs.registerOnReview(function (payload) {
      if (!game || !game.syncWrite) return;
      game.syncWrite(function (state) {
        onReviewEvent(state, payload);
        evaluateBadges(state, { silent: true });
        return state;
      });
      evaluateBadges(game.loadState(), {});
    });
  }

  function wireGameOnReview() {
    var game = typeof CloudCramGame !== 'undefined' ? CloudCramGame : null;
    if (!game) return;
    var prior = game.onReview;
    game.onReview = function (payload) {
      if (game.syncWrite) {
        game.syncWrite(function (state) {
          onReviewEvent(state, payload);
          return state;
        });
      }
      if (typeof prior === 'function') prior(payload);
    };
  }

  function initDom() {
    if (typeof document === 'undefined') return;
    injectStyles();
    wireReviewListener();
    var game = typeof CloudCramGame !== 'undefined' ? CloudCramGame : null;
    if (game && game.syncWrite) {
      game.syncWrite(function (st) {
        runBackfill(st, { now: Date.now() });
        return st;
      });
      flushToasts('home');
    }
  }

  return {
    REVIEW_HERO_VISIBLE: REVIEW_HERO_VISIBLE,
    READINESS_EXAM_READY_PCT: READINESS_EXAM_READY_PCT,
    READINESS_TOPIC_PCT: READINESS_TOPIC_PCT,
    PASSING_EXAM_RUNS_REQUIRED: PASSING_EXAM_RUNS_REQUIRED,
    MAX_REVIEW_EVENTS: MAX_REVIEW_EVENTS,
    MAX_BADGE_MAP_KEY_LEN: MAX_BADGE_MAP_KEY_LEN,
    ALLOWED_BADGE_IDS: ALLOWED_BADGE_IDS,
    BADGE_DEFS: BADGE_DEFS,
    defaultBadges: defaultBadges,
    normalizeBadges: normalizeBadges,
    mergeBadges: mergeBadges,
    badgeDefById: badgeDefById,
    visibleBadgeDefs: visibleBadgeDefs,
    isValidIsoDate: isValidIsoDate,
    predicateMet: predicateMet,
    evaluateBadges: evaluateBadges,
    runBackfill: runBackfill,
    onGoalMetHook: onGoalMetHook,
    onGoalMetAfter: onGoalMetAfter,
    recordFullExamSession: recordFullExamSession,
    onReviewEvent: onReviewEvent,
    setCertPassedDateOnState: setCertPassedDateOnState,
    queueToasts: queueToasts,
    badgeToastRemainingLabel: badgeToastRemainingLabel,
    pruneReviewEventsMap: pruneReviewEventsMap,
    flushToasts: flushToasts,
    flushDeferredToasts: flushDeferredToasts,
    dismissAllToasts: dismissAllToasts,
    isQuizAreaVisible: isQuizAreaVisible,
    openBadgeGrid: openBadgeGrid,
    renderBadgeGridList: renderBadgeGridList,
    injectStyles: injectStyles,
    initDom: initDom,
    scanReadinessScores: scanReadinessScores,
    countPassingFullExamRuns: countPassingFullExamRuns,
    alreadyEarned: alreadyEarned,
    prefersReducedMotion: prefersReducedMotion,
    wireGameOnReview: wireGameOnReview,
    setReviewHeroVisibleForTests: function (v) {
      REVIEW_HERO_VISIBLE = !!v;
    },
  };
});