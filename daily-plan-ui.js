/**
 * Hub daily plan UI (#101) — caption, domain chips, exam-day copy.
 */
(function (root, factory) {
  var api = factory();
  root.CloudCramDailyPlanUi = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var stylesInjected = false;

  function hub() {
    return typeof CloudCramDailyPlanHub !== 'undefined' ? CloudCramDailyPlanHub : null;
  }

  function launch() {
    return typeof CloudCramDailyPlanLaunch !== 'undefined' ? CloudCramDailyPlanLaunch : null;
  }

  function persist() {
    return typeof CloudCramReadinessPersist !== 'undefined' ? CloudCramReadinessPersist : null;
  }

  function injectStyles() {
    if (stylesInjected || typeof document === 'undefined') return;
    stylesInjected = true;
    var st = document.createElement('style');
    st.textContent = [
      '.daily-plan-caption { flex: 1 1 100%; margin: 0.25rem 0 0; font-size: 0.9rem; color: var(--text-muted); }',
      '.daily-plan-chips { display: flex; flex-wrap: wrap; gap: 0.35rem; flex: 1 1 100%; margin-top: 0.35rem; }',
      '.daily-plan-chip { min-height: 44px; padding: 0.35rem 0.65rem; border-radius: 999px; border: 1px solid var(--accent-dim); background: var(--surface); font-size: 0.85rem; }',
      '.daily-plan-exam-day { font-size: 1.1rem; margin: 1rem 0; }'
    ].join('\n');
    document.head.appendChild(st);
  }

  function quizHref(quizId) {
    var list = typeof window !== 'undefined' && window.QUIZ_CONFIG ? window.QUIZ_CONFIG : [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === quizId) return list[i].href;
    }
    return null;
  }

  function logPersistRejection(context, err) {
    if (typeof console !== 'undefined' && console.warn) {
      console.warn('[CloudCramDailyPlanUi] ' + context, err);
    }
  }

  function ensureQuotaRow(plan) {
    var rp = persist();
    if (!rp || !plan || !plan.active) return Promise.resolve(false);
    var ls = typeof localStorage !== 'undefined' ? localStorage : null;
    var locks = typeof navigator !== 'undefined' ? navigator.locks : null;
    if (!ls || (window.cloudCramStorageWritesBlocked && window.cloudCramStorageWritesBlocked())) {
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

  function renderExamDay(host) {
    host.textContent = '';
    var p = document.createElement('p');
    p.className = 'daily-plan-exam-day';
    p.setAttribute('role', 'status');
    p.textContent = 'Good luck today \uD83C\uDF40';
    host.appendChild(p);
  }

  function renderPlanChrome(host, plan) {
    var existingCap = host.querySelector('.daily-plan-caption');
    var existingChips = host.querySelector('.daily-plan-chips');
    if (existingCap) existingCap.remove();
    if (existingChips) existingChips.remove();

    var cap = document.createElement('p');
    cap.className = 'daily-plan-caption';
    cap.textContent = plan.caption || '';
    host.appendChild(cap);

    var chips = document.createElement('div');
    chips.className = 'daily-plan-chips';
    chips.setAttribute('aria-label', 'Today plan by area');
    if (plan.split && plan.split.reviews > 0) {
      var rev = document.createElement('span');
      rev.className = 'daily-plan-chip';
      rev.textContent = 'Reviews ' + String(plan.split.reviews);
      chips.appendChild(rev);
    }
    var byDom = (plan.split && plan.split.byDomain) || {};
    Object.keys(byDom).forEach(function (domId) {
      var row = plan.domains.find(function (d) {
        return String(d.id) === String(domId);
      });
      var label = row && row.label ? row.label : domId;
      var chip = document.createElement('span');
      chip.className = 'daily-plan-chip';
      chip.textContent = label + ' ' + String(byDom[domId]);
      chips.appendChild(chip);
    });
    host.appendChild(chips);

    var startBtn = host.querySelector('.game-start-btn');
    if (startBtn) {
      var href = quizHref(plan.quizId);
      var labelCount = Math.max(0, plan.planTotal - plan.answersOnCert);
      startBtn.textContent =
        labelCount > 0
          ? 'Start ' + labelCount + ' question' + (labelCount === 1 ? '' : 's')
          : 'Keep going';
      if (!startBtn.dataset.dailyPlanWired) {
        startBtn.dataset.dailyPlanWired = '1';
        startBtn.addEventListener('click', function (ev) {
          var live = hub() && hub().computePlan();
          if (!live || !live.active || live.examDay) return;
          ensureQuotaRow(live);
          var ln = launch();
          if (ln) ln.stash(live);
          var targetHref = quizHref(live.quizId);
          if (targetHref) {
            ev.preventDefault();
            ev.stopImmediatePropagation();
            window.location.href = targetHref.split('?')[0] + '?mode=plan';
          }
        });
      }
    }
  }

  function refresh(opts) {
    opts = opts || {};
    if (typeof document === 'undefined') return;
    var h = hub();
    if (!h) return;
    var plan = h.computePlan();
    var host = document.getElementById('game-launcher');
    if (!host) return;
    injectStyles();
    if (opts.lockQuota && plan && plan.active && !plan.examDay) {
      ensureQuotaRow(plan);
    }
    if (!plan || !plan.active) {
      var old = host.querySelector('.daily-plan-exam-day');
      if (old) old.remove();
      return;
    }
    if (plan.examDay) {
      renderExamDay(host);
      return;
    }
    renderPlanChrome(host, plan);
  }

  function install() {
    if (typeof document === 'undefined') return;
    injectStyles();
    var game = typeof CloudCramGame !== 'undefined' ? CloudCramGame : null;
    if (game && game.onUiRefresh) {
      game.onUiRefresh(function () {
        refresh();
      });
    }
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') refresh({ lockQuota: true });
    });
    refresh({ lockQuota: true });
  }

  return {
    refresh: refresh,
    lockQuotaForPlan: ensureQuotaRow,
    install: install
  };
});