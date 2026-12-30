/**
 * Hub daily plan context (#101) — exams + readiness + quotaLog.
 */
(function (root, factory) {
  var api = factory();
  root.CloudCramDailyPlanHub = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function engine() {
    return typeof CloudCramDailyPlanEngine !== 'undefined' ? CloudCramDailyPlanEngine : null;
  }

  function examsApi() {
    return typeof CloudCramExamsPersist !== 'undefined' ? CloudCramExamsPersist : null;
  }

  function readinessPersist() {
    return typeof CloudCramReadinessPersist !== 'undefined' ? CloudCramReadinessPersist : null;
  }

  function readinessHub() {
    return typeof CloudCramReadinessHub !== 'undefined' ? CloudCramReadinessHub : null;
  }

  function srsApi() {
    return typeof CloudCramSrs !== 'undefined' ? CloudCramSrs : null;
  }

  function gameApi() {
    return typeof CloudCramGame !== 'undefined' ? CloudCramGame : null;
  }

  function catalogFor(quizId) {
    if (typeof window !== 'undefined' && window.CLOUDCRAM_READINESS_CATALOG) {
      return window.CLOUDCRAM_READINESS_CATALOG[quizId] || null;
    }
    return null;
  }

  function readExamsState(ls) {
    var ex = examsApi();
    if (!ex || !ls) return null;
    try {
      var raw = ls.getItem(ex.STORAGE_KEY);
      return ex.stateFromRaw(raw);
    } catch (e0) {
      return ex.defaultState();
    }
  }

  function readReadinessState(ls) {
    var rp = readinessPersist();
    if (!rp || !ls) return null;
    try {
      return rp.stateFromRaw(ls.getItem(rp.STORAGE_KEY));
    } catch (e1) {
      return rp.defaultState();
    }
  }

  function domainRows(quizId, readiness) {
    var cat = catalogFor(quizId);
    if (!cat || !cat.domains) return [];
    var D = (readiness && readiness.D) || {};
    return cat.domains.map(function (d) {
      return {
        id: String(d.id),
        weight: Number(d.weight) || 0,
        mastery: D[String(d.id)] != null ? Number(D[String(d.id)]) : readiness ? readiness.R : 0,
        label: d.title || d.id
      };
    });
  }

  function countDueReviews(quizId, today) {
    var srs = srsApi();
    if (!srs || !srs.countDueForQuiz) return 0;
    return srs.countDueForQuiz(quizId, today) || 0;
  }

  function countQuizAnswersOnDay(gameState, quizId, day) {
    if (!gameState || !gameState.answerDedup) return 0;
    var prefix = day + ':';
    var qPrefix = String(quizId) + ':';
    var n = 0;
    Object.keys(gameState.answerDedup).forEach(function (key) {
      if (key.indexOf(prefix) !== 0) return;
      var rest = key.slice(prefix.length);
      var qidPart = rest.split(':').slice(1).join(':');
      if (qidPart.indexOf(qPrefix) === 0) n += 1;
    });
    return n;
  }

  function computePlan(opts) {
    opts = opts || {};
    var eng = engine();
    var ls = opts.localStorage || (typeof localStorage !== 'undefined' ? localStorage : null);
    if (!eng || !ls) return null;
    var nowMs = opts.nowMs != null ? opts.nowMs : Date.now();
    var today = eng.localTodayYmd(nowMs);
    var configs = typeof window !== 'undefined' && window.QUIZ_CONFIG ? window.QUIZ_CONFIG : [];
    var exams = readExamsState(ls);
    var target = eng.pickNearestFutureExam(exams, configs, nowMs);
    if (!target) return null;

    var days = eng.daysUntilExam(target.date, nowMs);
    var phase = eng.phaseForDaysLeft(days);
    var pickerGoal = 3;
    var game = gameApi();
    if (game && game.getSnapshot) {
      var snap = game.getSnapshot();
      if (snap && snap.goal) pickerGoal = snap.goal;
    }
    var computedTotal = eng.rawPhaseTotal(phase, pickerGoal);
    var rp = readinessPersist();
    var readinessState = readReadinessState(ls);
    var storedRow =
      readinessState && readinessState.quotaLog && readinessState.quotaLog[target.quizId]
        ? readinessState.quotaLog[target.quizId][today]
        : null;
    var planTotal = eng.freezePlanTotalForDay(computedTotal, storedRow ? storedRow.total : null);

    var hub = readinessHub();
    var readiness = hub && hub.computeQuizReadiness ? hub.computeQuizReadiness(target.quizId, nowMs) : null;
    var domains = domainRows(target.quizId, readiness);
    var dueReviews = countDueReviews(target.quizId, today);
    var split = eng.splitDomainQuotas(planTotal, domains, {
      dueReviews: dueReviews,
      taperWeakReviewsOnly: phase === eng.PHASE_TAPER
    });

    var answersOnCert = 0;
    if (game && game.loadState) {
      answersOnCert = countQuizAnswersOnDay(game.loadState(), target.quizId, today);
    }

    return {
      active: true,
      quizId: target.quizId,
      examDate: target.date,
      daysUntil: days,
      phase: phase,
      planTotal: planTotal,
      computedTotal: computedTotal,
      caption: eng.captionForPhase(phase, planTotal),
      examDay: phase === eng.PHASE_EXAM_DAY,
      split: split,
      domains: domains,
      answersOnCert: answersOnCert,
      quotaMet: !!(storedRow && storedRow.met),
      today: today
    };
  }

  return {
    computePlan: computePlan,
    countQuizAnswersOnDay: countQuizAnswersOnDay,
    catalogFor: catalogFor,
    domainRows: domainRows
  };
});