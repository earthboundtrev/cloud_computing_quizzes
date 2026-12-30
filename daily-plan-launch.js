/**
 * Stash in-memory plan for ?mode=plan quiz launch (#101).
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.CloudCramDailyPlanLaunch = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var SESSION_KEY = 'cloudcram_plan_session_v1';

  function writesBlocked() {
    return (
      typeof window !== 'undefined' &&
      window.cloudCramStorageWritesBlocked &&
      window.cloudCramStorageWritesBlocked()
    );
  }

  function stash(plan) {
    if (!plan || !plan.quizId || writesBlocked()) return false;
    try {
      sessionStorage.setItem(
        SESSION_KEY,
        JSON.stringify({
          quizId: String(plan.quizId),
          phase: plan.phase,
          total: plan.planTotal,
          split: plan.split,
          taper: plan.phase === 'taper',
          at: Date.now()
        })
      );
      return true;
    } catch (e) {
      return false;
    }
  }

  function peek(quizId) {
    try {
      var raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || String(parsed.quizId) !== String(quizId)) return null;
      return parsed;
    } catch (e2) {
      return null;
    }
  }

  function clear() {
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch (e3) {}
  }

  return {
    SESSION_KEY: SESSION_KEY,
    stash: stash,
    peek: peek,
    clear: clear
  };
});