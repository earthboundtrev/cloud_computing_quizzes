/**
 * Readiness v2 UI — start card, results domain bars, focus chip (#100).
 * All visible text via textContent; labels on bars.
 */
(function (root, factory) {
  var api = factory();
  root.CloudCramReadinessUi = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var stylesInjected = false;

  function injectStyles() {
    if (stylesInjected || typeof document === 'undefined') return;
    stylesInjected = true;
    var style = document.createElement('style');
    style.textContent = [
      '.readiness-card { margin: 1rem 0; padding: 0.85rem 1rem; background: var(--surface); border: 1px solid var(--accent-dim); border-radius: 8px; max-width: 100%; }',
      '.readiness-card-headline { font-size: 1.35rem; font-weight: 700; line-height: 1.3; color: var(--text); font-variant-numeric: tabular-nums; margin: 0 0 0.35rem; }',
      '.readiness-estimate-tag { font-size: 0.8rem; font-weight: 500; color: var(--text-muted); }',
      '.readiness-focus-chip { display: inline-block; margin-top: 0.45rem; padding: 0.25rem 0.55rem; font-size: 0.85rem; border-radius: 999px; background: var(--bg); color: var(--text-muted); border: 1px solid var(--accent-dim); }',
      '.readiness-domains-toggle { margin-top: 0.5rem; font-size: 0.9rem; color: var(--accent); background: none; border: none; padding: 0; cursor: pointer; text-decoration: underline; }',
      '.readiness-domains-toggle:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }',
      '.readiness-domains-panel { margin-top: 0.65rem; }',
      '.readiness-domains-panel[hidden] { display: none !important; }',
      '.readiness-domain-row { display: grid; grid-template-columns: minmax(0, 1fr) 3.25rem; gap: 0.35rem 0.5rem; align-items: center; margin-bottom: 0.45rem; font-size: 0.85rem; }',
      '.readiness-domain-label { color: var(--text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
      '.readiness-domain-pct { text-align: right; font-variant-numeric: tabular-nums; font-weight: 600; color: var(--text); }',
      '.readiness-domain-bar-wrap { grid-column: 1 / -1; height: 0.55rem; background: var(--bg); border-radius: 4px; overflow: hidden; }',
      '.readiness-domain-bar-fill { height: 100%; background: var(--accent); border-radius: 4px; width: 0%; }',
      '.readiness-results-bars { margin: 0.75rem 0 0.25rem; }',
      '.readiness-results-delta { font-size: 1.1rem; font-weight: 600; color: var(--text-muted); margin-left: 0.35rem; }',
      '@media (prefers-reduced-motion: reduce) { .readiness-domain-bar-fill { transition: none !important; } }',
      '@media (max-width: 360px) { .readiness-card-headline { font-size: 1.2rem; } .readiness-domain-row { font-size: 0.8rem; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  function hub() {
    return typeof CloudCramReadinessHub !== 'undefined' ? CloudCramReadinessHub : null;
  }

  function barWidth(pct) {
    var n = Number(pct);
    if (!isFinite(n)) n = 0;
    return String(Math.max(0, Math.min(100, Math.round(n)))) + '%';
  }

  function appendDomainRows(parent, domains, pctMap, compact) {
    domains.forEach(function (dom) {
      var row = document.createElement('div');
      row.className = 'readiness-domain-row';
      var label = document.createElement('span');
      label.className = 'readiness-domain-label';
      label.textContent = dom.label + ' ' + dom.pct + '%';
      label.setAttribute('title', dom.label);
      var pctEl = document.createElement('span');
      pctEl.className = 'readiness-domain-pct';
      pctEl.textContent = dom.pct + '%';
      var barWrap = document.createElement('div');
      barWrap.className = 'readiness-domain-bar-wrap';
      barWrap.setAttribute('role', 'progressbar');
      barWrap.setAttribute('aria-valuemin', '0');
      barWrap.setAttribute('aria-valuemax', '100');
      barWrap.setAttribute('aria-valuenow', String(dom.pct));
      barWrap.setAttribute('aria-label', dom.label + ' ' + dom.pct + ' percent');
      var fill = document.createElement('div');
      fill.className = 'readiness-domain-bar-fill';
      fill.style.width = barWidth(dom.pct);
      barWrap.appendChild(fill);
      row.appendChild(label);
      if (!compact) row.appendChild(pctEl);
      row.appendChild(barWrap);
      parent.appendChild(row);
    });
  }

  function renderStartCard(host, quizId) {
    if (!host) return;
    injectStyles();
    host.textContent = '';
    var h = hub();
    if (!h || !h.computeQuizReadiness) return;
    var r = h.computeQuizReadiness(quizId);
    if (!r || r.missing) return;
    var pct = h.formatReadinessPct(r);
    var card = document.createElement('section');
    card.className = 'readiness-card';
    card.setAttribute('aria-label', 'Cert readiness');
    var headline = document.createElement('p');
    headline.className = 'readiness-card-headline';
    headline.appendChild(document.createTextNode('Readiness ' + String(pct) + '%'));
    if (r.estimate) {
      var est = document.createElement('span');
      est.className = 'readiness-estimate-tag';
      est.textContent = ' (estimate)';
      headline.appendChild(est);
    }
    card.appendChild(headline);
    var focus = h.weakestDomainPresentation(quizId, r);
    if (focus) {
      var chip = document.createElement('p');
      chip.className = 'readiness-focus-chip';
      chip.textContent = 'Focus: ' + focus.label + ' ' + focus.pct + '%';
      card.appendChild(chip);
    }
    var domains = h.domainRowsForUi(quizId, r);
    if (domains.length) {
      var toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'readiness-domains-toggle';
      toggle.textContent = 'Domains';
      toggle.setAttribute('aria-expanded', 'false');
      var panel = document.createElement('div');
      panel.className = 'readiness-domains-panel';
      panel.hidden = true;
      toggle.addEventListener('click', function () {
        var open = panel.hidden;
        panel.hidden = !open;
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      appendDomainRows(panel, domains, r.D, true);
      card.appendChild(toggle);
      card.appendChild(panel);
    }
    host.appendChild(card);
  }

  function readinessHostInsertBefore(start) {
    if (!start) return null;
    var mode = start.querySelector('.mode-selector');
    /** Wide layout matches fresh load: card after hub links / pool hint, before mode block. */
    if (mode) {
      var block = mode;
      while (block.parentNode && block.parentNode !== start) {
        block = block.parentNode;
      }
      if (block.parentNode === start) {
        return block;
      }
    }
    var back = start.querySelector('.back-home');
    return back ? back.nextSibling : start.firstChild;
  }

  function placeReadinessHostOnStartScreen(start, host) {
    var before = readinessHostInsertBefore(start);
    if (before && before.parentNode === start) {
      start.insertBefore(host, before);
    } else if (before === null) {
      start.appendChild(host);
    } else {
      start.insertBefore(host, start.firstChild);
    }
  }

  function ensureStartCardHost() {
    var start = document.getElementById('start-screen');
    if (!start) return null;
    var existing = document.getElementById('readiness-card-host');
    if (existing) {
      if (existing.parentNode !== start) {
        placeReadinessHostOnStartScreen(start, existing);
      } else {
        var before = readinessHostInsertBefore(start);
        if (before && before !== existing && existing.nextSibling !== before) {
          placeReadinessHostOnStartScreen(start, existing);
        }
      }
      if (window.QuizEngine && typeof window.QuizEngine.noteReadinessHostInNarrowLayout === 'function') {
        window.QuizEngine.noteReadinessHostInNarrowLayout(start, existing);
      }
      return existing;
    }
    var host = document.createElement('div');
    host.id = 'readiness-card-host';
    placeReadinessHostOnStartScreen(start, host);
    if (window.QuizEngine && typeof window.QuizEngine.noteReadinessHostInNarrowLayout === 'function') {
      window.QuizEngine.noteReadinessHostInNarrowLayout(start, host);
    }
    return host;
  }

  function paintStartScreen(quizId) {
    var host = ensureStartCardHost();
    if (host) renderStartCard(host, quizId);
  }

  function renderResultsExtras(host, opts) {
    if (!host) return;
    injectStyles();
    opts = opts || {};
    var before = opts.readinessBefore != null ? Number(opts.readinessBefore) : null;
    var after = opts.readinessAfter != null ? Number(opts.readinessAfter) : null;
    var wrap = host.querySelector('.readiness-results-bars');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'readiness-results-bars';
      host.appendChild(wrap);
    }
    wrap.textContent = '';
    var h = hub();
    var quizId = opts.quizId;
    if (!h || !quizId) return;
    var r = h.computeQuizReadiness(quizId);
    var domains = h.domainRowsForUi(quizId, r);
    appendDomainRows(wrap, domains, r.D, false);
    var readRow = host.querySelector('.game-results-readiness');
    if (readRow && before != null && after != null && after - before >= 1) {
      var existing = readRow.querySelector('.readiness-results-delta');
      if (existing) existing.remove();
      var delta = document.createElement('span');
      delta.className = 'readiness-results-delta';
      delta.textContent = ' (' + String(Math.round(before)) + ' \u2192 ' + String(Math.round(after)) + ')';
      readRow.appendChild(delta);
    } else if (readRow) {
      var old = readRow.querySelector('.readiness-results-delta');
      if (old) old.remove();
      var legacy = readRow.querySelector('.game-results-readiness-delta');
      if (legacy) legacy.remove();
    }
  }

  function formatResultsHeadline(pct, estimate) {
    var line = 'Readiness ' + String(pct) + '%';
    return estimate ? line + ' (estimate)' : line;
  }

  return {
    injectStyles: injectStyles,
    renderStartCard: renderStartCard,
    ensureStartCardHost: ensureStartCardHost,
    paintStartScreen: paintStartScreen,
    renderResultsExtras: renderResultsExtras,
    formatResultsHeadline: formatResultsHeadline
  };
});