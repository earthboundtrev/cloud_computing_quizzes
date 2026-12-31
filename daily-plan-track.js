/**
 * Track plan quota met vs cert answers (#101).
 */
(function (root, factory) {
  var api = factory();
  root.CloudCramDailyPlanTrack = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function hub() {
    return typeof CloudCramDailyPlanHub !== 'undefined' ? CloudCramDailyPlanHub : null;
  }

  function persist() {
    return typeof CloudCramReadinessPersist !== 'undefined' ? CloudCramReadinessPersist : null;
  }

  function logPersistRejection(context, err) {
    if (typeof console !== 'undefined' && console.warn) {
      console.warn('[CloudCramDailyPlanTrack] ' + context, err);
    }
  }

  function lockQuotaForPlan(plan) {
    var rp = persist();
    if (!rp || !plan || !plan.active) return Promise.resolve(false);
    var ls = typeof localStorage !== 'undefined' ? localStorage : null;
    var locks = typeof navigator !== 'undefined' ? navigator.locks : null;
    if (!ls || (typeof window !== 'undefined' && window.cloudCramStorageWritesBlocked && window.cloudCramStorageWritesBlocked())) {
      return Promise.resolve(false);
    }
    var dayRow = null;
    try {
      var raw = ls.getItem(rp.STORAGE_KEY);
      var st = rp.stateFromRaw(raw);
      if (st && st.quotaLog && st.quotaLog[plan.quizId]) {
        dayRow = st.quotaLog[plan.quizId][plan.today];
      }
    } catch (eRead) {}
    if (dayRow && dayRow.total != null) return Promise.resolve(false);
    return rp
      .ensureQuotaDay({
        quizId: plan.quizId,
        dateStr: plan.today,
        total: plan.planTotal,
        localStorage: ls,
        locks: locks
      })
      .catch(function (err) {
        logPersistRejection('ensureQuotaDay failed', err);
        return null;
      });
  }

  function maybeMarkQuotaMet(plan, opts) {
    opts = opts || {};
    var rp = persist();
    if (!rp || !plan || !plan.active || plan.examDay || plan.quotaMet) return Promise.resolve(false);
    if (plan.answersOnCert < plan.planTotal) return Promise.resolve(false);
    var ls = typeof localStorage !== 'undefined' ? localStorage : null;
    var locks = typeof navigator !== 'undefined' ? navigator.locks : null;
    if (!ls) return Promise.resolve(false);
    return rp
      .markQuotaMet({
        quizId: plan.quizId,
        dateStr: plan.today,
        localStorage: ls,
        locks: locks
      })
      .then(function (result) {
        if (
          !opts.skipUiRefresh &&
          result &&
          result.met &&
          typeof CloudCramDailyPlanUi !== 'undefined' &&
          CloudCramDailyPlanUi.refresh
        ) {
          CloudCramDailyPlanUi.refresh();
        }
        return !!(result && result.met);
      })
      .catch(function (err) {
        logPersistRejection('markQuotaMet failed', err);
        return false;
      });
  }

  function onProgress() {
    var h = hub();
    if (!h) return Promise.resolve();
    var plan = h.computePlan();
    if (!plan || !plan.active || plan.examDay || plan.quotaMet) return Promise.resolve();
    return lockQuotaForPlan(plan).then(function () {
      var live = h.computePlan();
      return maybeMarkQuotaMet(live, { skipUiRefresh: false });
    });
  }

  return {
    onProgress: onProgress,
    lockQuotaForPlan: lockQuotaForPlan,
    maybeMarkQuotaMet: maybeMarkQuotaMet
  };
});