/**
 * Blocks localStorage/IDB writes while Delete all my data runs (all tabs).
 */
(function () {
  'use strict';

  var BROADCAST_CHANNEL = 'cloudcram-data-lifecycle';

  function writesBlocked() {
    return window.__cloudcramDeleteInProgress === true;
  }

  window.cloudCramStorageWritesBlocked = writesBlocked;

  if (typeof BroadcastChannel !== 'undefined') {
    try {
      var ch = new BroadcastChannel(BROADCAST_CHANNEL);
      ch.onmessage = function (ev) {
        if (ev.data && ev.data.type === 'DELETE_ALL_DATA') {
          window.__cloudcramDeleteInProgress = true;
          if (window.BrainDump && typeof window.BrainDump.closeConnection === 'function') {
            window.BrainDump.closeConnection();
          }
          try {
            if (
              window.CloudCramDailyPlanLaunch &&
              typeof window.CloudCramDailyPlanLaunch.clear === 'function'
            ) {
              window.CloudCramDailyPlanLaunch.clear();
            } else {
              sessionStorage.removeItem('cloudcram_plan_session_v1');
            }
          } catch (ePlan) {}
        }
      };
    } catch (e) {}
  }
})();
