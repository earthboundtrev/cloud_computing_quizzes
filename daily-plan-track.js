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
    if (!hub || !rp) return Promise.resolve();
    var plan = hub.computePlan();
    if (!plan || !plan.active || plan.examDay || plan.quotaMet) return Promise.resolve();
    var lockP = Promise.resolve();
    if (
      typeof CloudCramDailyPlanUi !== 'undefined' &&
      CloudCramDailyPlanUi.lockQuotaForPlan
    ) {
      lockP = Promise.resolve(CloudCramDailyPlanUi.lockQuotaForPlan(plan));
    }
    return lockP
      .then(function () {
        var live = hub.computePlan();
        if (!live || !live.active || live.examDay || live.quotaMet) return;
        if (live.answersOnCert < live.planTotal) return;
        var ls = typeof localStorage !== 'undefined' ? localStorage : null;
        var locks = typeof navigator !== 'undefined' ? navigator.locks : null;
        if (!ls) return;
        return rp.markQuotaMet({
          quizId: live.quizId,
          dateStr: live.today,
          localStorage: ls,
          locks: locks
        }).then(function () {
          if (typeof CloudCramDailyPlanUi !== 'undefined' && CloudCramDailyPlanUi.refresh) {
            CloudCramDailyPlanUi.refresh();
          }
        });
      })
      .catch(function (err) {
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('[CloudCramDailyPlanTrack] onProgress failed', err);
        }
      });
  }

  return {
    onProgress: onProgress
  };
});