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

  function sumByDomain(byDomain) {
    var s = 0;
    Object.keys(byDomain || {}).forEach(function (k) {
      s += byDomain[k];
    });
    return s;
  }

  function splitResult(reviews, byDomain, total) {
    var domSum = sumByDomain(byDomain);
    return { reviews: reviews, byDomain: byDomain, sum: reviews + domSum };
  }

  /** Distribute `amount` across ids by weightFn; respect optional cap per id. */
  function distributeByWeights(amount, entries, weightFn, capFn) {
    var byDomain = Object.create(null);
    if (amount <= 0 || !entries.length) return byDomain;

    var weights = entries.map(function (e) {
      var w = weightFn(e);
      if (!Number.isFinite(w) || w < 0) w = 0;
      return w;
    });
    var totalW = 0;
    weights.forEach(function (w) {
      totalW += w;
    });
    if (totalW <= 0) {
      weights = entries.map(function () {
        return 1;
      });
      totalW = entries.length;
    }

    var rawParts = [];
    var used = 0;
    entries.forEach(function (e, i) {
      var cap = capFn ? capFn(e) : Infinity;
      if (cap <= 0) return;
      var raw = (weights[i] / totalW) * amount;
      var flo = Math.floor(raw);
      flo = Math.min(flo, cap);
      byDomain[e.id] = (byDomain[e.id] || 0) + flo;
      used += flo;
      rawParts.push({
        id: e.id,
        frac: raw - Math.floor(raw),
        capLeft: cap - flo,
        extraGiven: false
      });
    });

    var slack = amount - used;
    while (slack > 0) {
      rawParts.sort(function (a, b) {
        if (b.frac !== a.frac) return b.frac - a.frac;
        return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
      });
      var progressed = false;
      for (var pi = 0; pi < rawParts.length && slack > 0; pi++) {
        var part = rawParts[pi];
        if (part.capLeft <= 0 || part.extraGiven) continue;
        byDomain[part.id] = (byDomain[part.id] || 0) + 1;
        part.capLeft -= 1;
        slack -= 1;
        part.extraGiven = true;
        progressed = true;
      }
      if (!progressed) break;
    }
    return byDomain;
  }

  function splitDomainQuotas(total, domains, opts) {
    opts = opts || {};
    total = Math.max(0, parseInt(total, 10) || 0);
    var dueTotal = Math.max(0, parseInt(opts.dueReviews, 10) || 0);
    var qCount = opts.questionCountByDomain || Object.create(null);
    var hasQMap = !!opts.questionCountByDomain;

    if (total === 0) return { reviews: 0, byDomain: Object.create(null), sum: 0 };

    var reviewCap = Math.floor(total / 2);
    var reviews = Math.min(dueTotal, reviewCap, total);
    var remaining = total - reviews;
    var byDomain = Object.create(null);

    var list = [];
    (domains || []).forEach(function (d) {
      if (!d || d.id == null) return;
      var w = Number(d.weight);
      if (!Number.isFinite(w) || w <= 0) return;
      var mastery = Number(d.mastery);
      if (!Number.isFinite(mastery)) mastery = 0;
      if (mastery > 100) mastery = 100;
      if (mastery < 0) mastery = 0;
      var available = hasQMap ? Math.max(0, parseInt(qCount[String(d.id)], 10) || 0) : null;
      if (hasQMap && available === 0) return;
      list.push({
        id: String(d.id),
        weight: w,
        mastery: mastery,
        gap: mastery < 100,
        available: available == null ? null : available
      });
    });

    if (remaining <= 0) {
      return splitResult(reviews, byDomain, total);
    }

    if (!list.length) {
      reviews = Math.min(total, reviews + remaining);
      return splitResult(reviews, byDomain, total);
    }

    var allMastered = list.every(function (x) {
      return !x.gap;
    });

    function capFor(e) {
      return e.available == null ? Infinity : e.available;
    }

    var gapList = list
      .filter(function (x) {
        return x.gap;
      })
      .sort(function (a, b) {
        if (a.mastery !== b.mastery) return a.mastery - b.mastery;
        return b.weight - a.weight;
      });

    if (!allMastered && gapList.length && remaining > 0) {
      var minSlots = Math.min(remaining, gapList.length);
      if (remaining < gapList.length) {
        for (var mi = 0; mi < minSlots; mi++) {
          var gWeak = gapList[mi];
          if (capFor(gWeak) < 1) continue;
          byDomain[gWeak.id] = 1;
        }
      } else {
        for (var mj = 0; mj < gapList.length; mj++) {
          var gAll = gapList[mj];
          if (capFor(gAll) < 1) continue;
          byDomain[gAll.id] = 1;
        }
      }
      remaining -= sumByDomain(byDomain);
    }

    if (remaining <= 0) {
      return splitResult(reviews, byDomain, total);
    }

    var allocEntries = list.map(function (e) {
      return {
        id: e.id,
        weight: e.weight,
        mastery: e.mastery,
        available: e.available,
        used: byDomain[e.id] || 0
      };
    });

    var weightFor = allMastered
      ? function (e) {
          return e.weight;
        }
      : function (e) {
          return e.weight * (1 - e.mastery / 100);
        };

    var eligible = allocEntries.filter(function (e) {
      var cap = capFor(e);
      return cap > (byDomain[e.id] || 0);
    });

    var extra = distributeByWeights(
      remaining,
      eligible,
      weightFor,
      function (e) {
        var cap = capFor(e);
        return cap - (byDomain[e.id] || 0);
      }
    );

    Object.keys(extra).forEach(function (k) {
      byDomain[k] = (byDomain[k] || 0) + extra[k];
    });

    var sum = reviews + sumByDomain(byDomain);
    if (sum < total) {
      var slack2 = total - sum;
      reviews = Math.min(total, reviews + slack2);
    }

    return splitResult(reviews, byDomain, total);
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