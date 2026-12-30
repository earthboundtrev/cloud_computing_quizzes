/**
 * Phase-scaled daily study plan (#101). Pure helpers — no storage.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.CloudCramDailyPlanEngine = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var PHASE_BUILD = 'build';
  var PHASE_PUSH = 'push';
  var PHASE_SPRINT = 'sprint';
  var PHASE_TAPER = 'taper';
  var PHASE_EXAM_DAY = 'exam_day';

  var ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

  function compareDateStr(a, b) {
    if (a === b) return 0;
    return a < b ? -1 : 1;
  }

  function parseLocalYmd(ymd, refMs) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(ymd || ''));
    if (!m) return null;
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0, 0);
  }

  function localTodayYmd(nowMs) {
    var d = nowMs != null ? new Date(nowMs) : new Date();
    var y = d.getFullYear();
    var mo = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + mo + '-' + day;
  }

  /** Whole local calendar days from today (inclusive) to examYmd. 0 = exam day. */
  function daysUntilExam(examYmd, nowMs) {
    if (!ISO_DATE_RE.test(String(examYmd || ''))) return null;
    var today = localTodayYmd(nowMs);
    var from = parseLocalYmd(today, nowMs);
    var to = parseLocalYmd(examYmd, nowMs);
    if (!from || !to) return null;
    return Math.round((to.getTime() - from.getTime()) / 86400000);
  }

  function phaseForDaysLeft(days) {
    if (days == null || !Number.isFinite(days)) return null;
    if (days <= 0) return PHASE_EXAM_DAY;
    if (days <= 3) return PHASE_TAPER;
    if (days <= 14) return PHASE_SPRINT;
    if (days <= 45) return PHASE_PUSH;
    return PHASE_BUILD;
  }

  function phaseLabel(phase) {
    if (phase === PHASE_BUILD) return 'Build';
    if (phase === PHASE_PUSH) return 'Push';
    if (phase === PHASE_SPRINT) return 'Sprint';
    if (phase === PHASE_TAPER) return 'Taper';
    if (phase === PHASE_EXAM_DAY) return 'Exam day';
    return '';
  }

  function rawPhaseTotal(phase, pickerGoal) {
    var g = parseInt(pickerGoal, 10);
    if (!Number.isFinite(g) || g < 0) g = 3;
    if (phase === PHASE_EXAM_DAY) return 0;
    if (phase === PHASE_TAPER) return 10;
    if (phase === PHASE_SPRINT) return Math.max(25, g);
    if (phase === PHASE_PUSH) return Math.max(15, g);
    return g;
  }

  /** #86 — never raise plan total mid-day; lowering OK if exam date moves out. */
  function freezePlanTotalForDay(computedTotal, storedTotalForToday) {
    var computed = Math.max(0, parseInt(computedTotal, 10) || 0);
    if (storedTotalForToday == null || storedTotalForToday === '') return computed;
    var stored = parseInt(storedTotalForToday, 10);
    if (!Number.isFinite(stored)) return computed;
    if (computed > stored) return stored;
    return computed;
  }

  function captionForPhase(phase, total) {
    var label = phaseLabel(phase);
    if (phase === PHASE_EXAM_DAY) return '';
    return label + ' phase · ' + String(total) + '/day';
  }

  function quizArchived(cfg) {
    return !!(cfg && cfg.closed === true);
  }

  function pickNearestFutureExam(examsByQuiz, quizConfigs, nowMs) {
    if (!examsByQuiz || typeof examsByQuiz !== 'object') return null;
    var configs = quizConfigs || [];
    var byId = Object.create(null);
    configs.forEach(function (c) {
      if (c && c.id) byId[c.id] = c;
    });
    var today = localTodayYmd(nowMs);
    var best = null;
    Object.keys(examsByQuiz).forEach(function (quizId) {
      var row = examsByQuiz[quizId];
      if (!row || row.cleared) return;
      if (row.taken) return;
      var cfg = byId[quizId];
      if (quizArchived(cfg)) return;
      var date = String(row.date || '');
      if (!ISO_DATE_RE.test(date)) return;
      if (compareDateStr(date, today) < 0) return;
      if (!best || compareDateStr(date, best.date) < 0) best = { quizId: quizId, date: date, targetPct: row.targetPct };
    });
    return best;
  }

  function splitDomainQuotas(total, domains, opts) {
    opts = opts || {};
    total = Math.max(0, parseInt(total, 10) || 0);
    var taperOnly = !!opts.taperWeakReviewsOnly;
    var dueTotal = Math.max(0, parseInt(opts.dueReviews, 10) || 0);
    if (total === 0) return { reviews: 0, byDomain: Object.create(null), sum: 0 };

    if (taperOnly) {
      var tRev = Math.min(total, dueTotal);
      return { reviews: tRev, byDomain: Object.create(null), sum: tRev };
    }

    var reviewCap = Math.floor(total / 2);
    var reviews = Math.min(dueTotal, reviewCap);
    var remaining = total - reviews;
    var byDomain = Object.create(null);
    if (remaining <= 0) return { reviews: reviews, byDomain: byDomain, sum: reviews };

    var list = (domains || []).slice();
    var scored = [];
    var minDomains = [];
    list.forEach(function (d) {
      if (!d || d.id == null) return;
      var w = Number(d.weight);
      if (!Number.isFinite(w) || w <= 0) return;
      var mastery = Number(d.mastery);
      if (!Number.isFinite(mastery)) mastery = 0;
      if (mastery > 100) mastery = 100;
      if (mastery < 0) mastery = 0;
      var gap = mastery < 100;
      var score = w * (1 - mastery / 100);
      scored.push({ id: String(d.id), weight: w, mastery: mastery, score: score, gap: gap });
      if (gap) minDomains.push(String(d.id));
    });

    if (!scored.length) return { reviews: reviews, byDomain: byDomain, sum: reviews };

    var mins = Math.min(remaining, minDomains.length);
    var alloc = remaining - mins;
    minDomains.slice(0, mins).forEach(function (id) {
      byDomain[id] = 1;
    });

    var scoreSum = 0;
    scored.forEach(function (s) {
      scoreSum += s.score;
    });
    if (alloc <= 0 || scoreSum <= 0) {
      var sumM = reviews + mins;
      return { reviews: reviews, byDomain: byDomain, sum: sumM };
    }

    var rawParts = [];
    var rawSum = 0;
    scored.forEach(function (s) {
      var extra = (s.score / scoreSum) * alloc;
      rawParts.push({ id: s.id, raw: extra });
      rawSum += extra;
    });
    rawParts.forEach(function (p) {
      var add = Math.floor(p.raw);
      byDomain[p.id] = (byDomain[p.id] || 0) + add;
    });
    var used = reviews;
    Object.keys(byDomain).forEach(function (k) {
      used += byDomain[k];
    });
    var slack = total - used;
    rawParts.sort(function (a, b) {
      return b.raw - Math.floor(b.raw) - (a.raw - Math.floor(a.raw));
    });
    for (var i = 0; i < rawParts.length && slack > 0; i++) {
      byDomain[rawParts[i].id] = (byDomain[rawParts[i].id] || 0) + 1;
      slack -= 1;
    }
    var sum = reviews;
    Object.keys(byDomain).forEach(function (k) {
      sum += byDomain[k];
    });
    return { reviews: reviews, byDomain: byDomain, sum: sum };
  }

  function sprintExamRunDue(daysUntil, lastExamRunYmd, todayYmd) {
    if (daysUntil == null || daysUntil < 4 || daysUntil > 14) return false;
    if (!lastExamRunYmd) return true;
    if (!ISO_DATE_RE.test(String(lastExamRunYmd || '')) || !ISO_DATE_RE.test(String(todayYmd || ''))) return true;
    var from = parseLocalYmd(lastExamRunYmd);
    var to = parseLocalYmd(todayYmd);
    if (!from || !to) return true;
    var diff = Math.round((to.getTime() - from.getTime()) / 86400000);
    return diff >= 3;
  }

  return {
    PHASE_BUILD: PHASE_BUILD,
    PHASE_PUSH: PHASE_PUSH,
    PHASE_SPRINT: PHASE_SPRINT,
    PHASE_TAPER: PHASE_TAPER,
    PHASE_EXAM_DAY: PHASE_EXAM_DAY,
    ISO_DATE_RE: ISO_DATE_RE,
    compareDateStr: compareDateStr,
    localTodayYmd: localTodayYmd,
    daysUntilExam: daysUntilExam,
    phaseForDaysLeft: phaseForDaysLeft,
    phaseLabel: phaseLabel,
    rawPhaseTotal: rawPhaseTotal,
    freezePlanTotalForDay: freezePlanTotalForDay,
    captionForPhase: captionForPhase,
    pickNearestFutureExam: pickNearestFutureExam,
    splitDomainQuotas: splitDomainQuotas,
    sprintExamRunDue: sprintExamRunDue,
    quizArchived: quizArchived
  };
});