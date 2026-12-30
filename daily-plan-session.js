/**
 * Build quiz session from stashed daily plan (#101).
 */
(function (root, factory) {
  var api = factory();
  root.CloudCramDailyPlanSession = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function catalogFor(quizId) {
    if (typeof window !== 'undefined' && window.CLOUDCRAM_READINESS_CATALOG) {
      return window.CLOUDCRAM_READINESS_CATALOG[quizId] || null;
    }
    return null;
  }

  function domainByQuestionId(cat) {
    var map = Object.create(null);
    if (!cat || !cat.bank) return map;
    cat.bank.forEach(function (row) {
      if (row.id) map[row.id] = String(row.domainId);
    });
    return map;
  }

  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i];
      arr[i] = arr[j];
      arr[j] = t;
    }
    return arr;
  }

  function build(bank, quizId, planPayload) {
    bank = bank || [];
    var split = (planPayload && planPayload.split) || { reviews: 0, byDomain: {} };
    var taper = !!(planPayload && planPayload.taper);
    var totalTarget =
      (split.reviews || 0) +
      Object.keys(split.byDomain || {}).reduce(function (a, k) {
        return a + split.byDomain[k];
      }, 0);
    var cat = catalogFor(quizId);
    var domMap = domainByQuestionId(cat);
    var srs = typeof CloudCramSrs !== 'undefined' ? CloudCramSrs : null;
    var picked = [];
    var used = Object.create(null);

    function take(q, review) {
      if (!q || !q.id || used[q.id]) return;
      used[q.id] = true;
      var copy = Object.assign({}, q);
      if (review) copy._srsReview = true;
      picked.push(copy);
    }

    if (taper && srs && srs.buildReviewOnlySession) {
      var revOnly = srs.buildReviewOnlySession(bank, quizId, { limit: totalTarget || 10 });
      return { questions: revOnly.questions || [], plan: true };
    }

    if (srs && srs.getDueItemsForQuiz && split.reviews > 0) {
      var due = srs.getDueItemsForQuiz(quizId, null, split.reviews);
      var byId = Object.create(null);
      bank.forEach(function (q) {
        if (q && q.id) byId[q.id] = q;
      });
      due.forEach(function (row) {
        if (picked.length >= split.reviews) return;
        take(byId[row.questionId], true);
      });
    }

    var byDomain = split.byDomain || {};
    Object.keys(byDomain).forEach(function (domId) {
      var need = byDomain[domId];
      var pool = bank.filter(function (q) {
        return q && q.id && !used[q.id] && domMap[q.id] === String(domId);
      });
      shuffle(pool);
      for (var i = 0; i < need && i < pool.length; i++) {
        take(pool[i], false);
      }
    });

  if (picked.length < totalTarget) {
      var rest = bank.filter(function (q) {
        return q && q.id && !used[q.id];
      });
      shuffle(rest);
      for (var j = 0; j < rest.length && picked.length < totalTarget; j++) {
        take(rest[j], false);
      }
    }

    shuffle(picked);
    return { questions: picked, plan: true };
  }

  return {
    build: build
  };
});