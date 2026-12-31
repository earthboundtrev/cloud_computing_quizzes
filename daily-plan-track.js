/**
 * Track plan quota met vs cert answers (#101).
 */
(function (root, factory) {
  var api = factory();
  root.CloudCramDailyPlanTrack = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function onProgress() {
    var hub = typeof CloudCramDailyPlanHub !== 'undefined' ? CloudCramDailyPlanHub : null;
    var rp = typeof CloudCramReadinessPersist !== 'undefined' ? CloudCramReadinessPersist : null;
    if (!hub || !rp) return;
    var plan = hub.computePlan();
    if (!plan || !plan.active || plan.examDay || plan.quotaMet) return;
    if (plan.answersOnCert < plan.planTotal) return;
    var ls = typeof localStorage !== 'undefined' ? localStorage : null;
    var locks = typeof navigator !== 'undefined' ? navigator.locks : null;
    if (!ls) return;
    rp.markQuotaMet({
      quizId: plan.quizId,
      dateStr: plan.today,
      localStorage: ls,
      locks: locks
    })
      .then(function () {
        if (typeof CloudCramDailyPlanUi !== 'undefined' && CloudCramDailyPlanUi.refresh) {
          CloudCramDailyPlanUi.refresh();
        }
      })
      .catch(function (err) {
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('[CloudCramDailyPlanTrack] markQuotaMet failed', err);
        }
      });
  }

  return {
    onProgress: onProgress
  };
});