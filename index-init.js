(function () {
  function escapeHtml(s) {
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  var REORDER_HINT_KEY = 'quiz_reorder_hint_dismissed';
  var sortableInstance = null;

  function getLiveRegion() {
    var el = document.getElementById('quiz-reorder-live');
    if (!el) {
      el = document.createElement('div');
      el.id = 'quiz-reorder-live';
      el.className = 'visually-hidden';
      el.setAttribute('aria-live', 'polite');
      el.setAttribute('aria-atomic', 'true');
      document.body.appendChild(el);
    }
    return el;
  }

  function announceReorder(message) {
    var live = getLiveRegion();
    live.textContent = '';
    window.setTimeout(function () {
      live.textContent = message;
    }, 30);
  }

  function certLabelFromItem(item) {
    var nameEl = item && item.querySelector('.quiz-card .name');
    return nameEl ? nameEl.textContent : 'Quiz';
  }

  function positionOfItem(item, listEl) {
    var items = listEl.querySelectorAll('.quiz-card-item');
    for (var i = 0; i < items.length; i++) {
      if (items[i] === item) return i + 1;
    }
    return 0;
  }

  function persistQuizOrder(listEl) {
    var ids = [];
    var items = listEl.querySelectorAll('.quiz-card-item');
    for (var j = 0; j < items.length; j++) ids.push(items[j].getAttribute('data-id'));
    if (window.cloudCramStorageWritesBlocked && window.cloudCramStorageWritesBlocked()) return;
    try {
      localStorage.setItem('quizOrder', JSON.stringify(ids));
    } catch (e) {}
    if (window.refreshQuizNav) window.refreshQuizNav();
  }

  function updateMoveButtonStates(listEl) {
    var items = listEl.querySelectorAll('.quiz-card-item');
    for (var i = 0; i < items.length; i++) {
      var up = items[i].querySelector('.quiz-move-up');
      var down = items[i].querySelector('.quiz-move-down');
      if (up) up.disabled = i === 0;
      if (down) down.disabled = i === items.length - 1;
    }
  }

  function focusItemHandle(item) {
    var handle = item && item.querySelector('.drag-handle');
    if (handle && typeof handle.focus === 'function') handle.focus();
  }

  function moveQuizItem(item, delta, listEl) {
    if (!item || !listEl) return;
    var items = listEl.querySelectorAll('.quiz-card-item');
    var idx = -1;
    for (var i = 0; i < items.length; i++) {
      if (items[i] === item) {
        idx = i;
        break;
      }
    }
    var target = idx + delta;
    if (idx < 0 || target < 0 || target >= items.length) return;
    var ref = delta < 0 ? items[target] : items[target].nextSibling;
    listEl.insertBefore(item, ref);
    updateMoveButtonStates(listEl);
    persistQuizOrder(listEl);
    var label = certLabelFromItem(item);
    var pos = positionOfItem(item, listEl);
    announceReorder(label + ' moved to position ' + pos + ' of ' + items.length);
    focusItemHandle(item);
  }

  function destroySortable() {
    if (sortableInstance && typeof sortableInstance.destroy === 'function') {
      sortableInstance.destroy();
    }
    sortableInstance = null;
  }

  function initSortable(listEl) {
    destroySortable();
    if (!listEl || !window.Sortable) return;
    var coarsePointer =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches;
    sortableInstance = window.Sortable.create(listEl, {
      animation: 150,
      handle: '.drag-handle',
      delay: 200,
      delayOnTouchOnly: true,
      ghostClass: 'quiz-card-item-ghost',
      dragClass: 'quiz-card-item-drag',
      forceFallback: coarsePointer,
      fallbackTolerance: coarsePointer ? 5 : 0,
      onEnd: function (evt) {
        var item = evt.item;
        updateMoveButtonStates(listEl);
        persistQuizOrder(listEl);
        if (item) {
          var label = certLabelFromItem(item);
          var total = listEl.querySelectorAll('.quiz-card-item').length;
          var pos = positionOfItem(item, listEl);
          announceReorder(label + ' moved to position ' + pos + ' of ' + total);
          focusItemHandle(item);
        }
      }
    });
  }

  function wireQuizListInteractions(container, listEl) {
    container.querySelectorAll('.quiz-complete-checkbox').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var id = this.getAttribute('data-quiz-id');
        var completed = this.checked;
        if (window.setQuizCompleted) window.setQuizCompleted(id, completed);
        var item = this.closest('.quiz-card-item');
        var card = item && item.querySelector('.quiz-card');
        var badge = item && item.querySelector('.completed-badge');
        if (card) card.classList.toggle('completed', completed);
        if (completed && card && !badge) {
          var span = document.createElement('span');
          span.className = 'completed-badge';
          span.textContent = 'Completed';
          card.appendChild(span);
        } else if (badge) badge.remove();
      });
    });

    listEl.querySelectorAll('.quiz-move-up').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = this.closest('.quiz-card-item');
        moveQuizItem(item, -1, listEl);
      });
    });
    listEl.querySelectorAll('.quiz-move-down').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = this.closest('.quiz-card-item');
        moveQuizItem(item, 1, listEl);
      });
    });

    listEl.querySelectorAll('.drag-handle').forEach(function (handle) {
      handle.addEventListener('keydown', function (ev) {
        if (ev.key !== 'ArrowUp' && ev.key !== 'ArrowDown') return;
        ev.preventDefault();
        var item = this.closest('.quiz-card-item');
        moveQuizItem(item, ev.key === 'ArrowUp' ? -1 : 1, listEl);
      });
    });

    var hintDismiss = container.querySelector('.quiz-reorder-hint-dismiss');
    if (hintDismiss) {
      hintDismiss.addEventListener('click', function () {
        var wrap = container.querySelector('.quiz-reorder-hint');
        if (wrap) wrap.remove();
        if (window.cloudCramStorageWritesBlocked && window.cloudCramStorageWritesBlocked()) return;
        try {
          localStorage.setItem(REORDER_HINT_KEY, 'true');
        } catch (e) {}
      });
    }

    var resetBtn = container.querySelector('#quiz-reset-order-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (window.cloudCramStorageWritesBlocked && window.cloudCramStorageWritesBlocked()) return;
        try {
          localStorage.removeItem('quizOrder');
        } catch (e) {}
        renderQuizList();
        if (window.refreshQuizNav) window.refreshQuizNav();
        announceReorder('Quiz order reset to default');
        var focusReset = document.getElementById('quiz-reset-order-btn');
        if (focusReset) focusReset.focus();
      });
    }

    updateMoveButtonStates(listEl);
    initSortable(listEl);
  }

  function hubCardDesc(q) {
    if (q.hubBankVar && window[q.hubBankVar] && Array.isArray(window[q.hubBankVar])) {
      var n = window[q.hubBankVar].length;
      var tail = q.descTail || q.examCode || '';
      return String(n) + ' Q • ' + tail;
    }
    return q.desc;
  }

  function renderQuizList() {
    var getOrdered = window.getQuizOrderedConfig;
    var getCompleted = window.getQuizCompletedIds;
    var config = getOrdered ? getOrdered() : window.QUIZ_CONFIG;
    var completedIds = getCompleted ? getCompleted() : [];
    var container = document.getElementById('quiz-list-container');
    if (!config || !container) return;

    destroySortable();

    var showHint = true;
    try {
      if (localStorage.getItem(REORDER_HINT_KEY) === 'true') showHint = false;
    } catch (eHint) {}

    var html = '<div class="quiz-list-toolbar">';
    if (showHint) {
      html +=
        '<div class="quiz-reorder-hint" role="status">' +
        '<span>Tip: hold ⋮⋮ to reorder</span>' +
        '<button type="button" class="quiz-reorder-hint-dismiss" aria-label="Dismiss reorder tip">Dismiss</button>' +
        '</div>';
    }
    html +=
      '<button type="button" class="quiz-reset-order-btn" id="quiz-reset-order-btn">Reset order</button>' +
      '</div><nav class="quiz-list" id="quiz-sortable-list">';

    for (var i = 0; i < config.length; i++) {
      var q = config[i];
      var isCompleted = q.closed || completedIds.indexOf(q.id) >= 0;
      var cardClass = 'quiz-card ' + q.cardClass + (isCompleted ? ' completed' : '');
      html +=
        '<div class="quiz-card-item" data-id="' + escapeHtml(q.id) + '">' +
        '<button type="button" class="drag-handle" aria-label="Reorder ' + escapeHtml(q.name) + '" title="Drag to reorder">' +
        '<span aria-hidden="true">⋮⋮</span></button>' +
        '<div class="quiz-move-col">' +
        '<button type="button" class="quiz-move-btn quiz-move-up" aria-label="Move ' + escapeHtml(q.name) + ' up">Up</button>' +
        '<button type="button" class="quiz-move-btn quiz-move-down" aria-label="Move ' + escapeHtml(q.name) + ' down">Down</button>' +
        '</div>' +
        '<a href="' + q.href + '" class="' + cardClass + '">' +
        '<span class="name">' +
        escapeHtml(q.name) +
        (window.CloudCramSrs && window.CloudCramSrs.renderTrackChip
          ? window.CloudCramSrs.renderTrackChip(q.id)
          : '') +
        '</span>' +
        '<span class="desc">' + (q.hubBankVar ? escapeHtml(hubCardDesc(q)) : q.desc) + '</span>' +
        (function () {
          if (!window.CloudCramReadinessHub || !window.CloudCramReadinessHub.computeQuizReadiness) {
            return '';
          }
          var out = window.CloudCramReadinessHub.computeQuizReadiness(q.id);
          var pct = window.CloudCramReadinessHub.formatReadinessPct(out);
          var est = out && out.estimate ? '<span class="quiz-readiness-estimate"> (estimate)</span>' : '';
          return '<span class="quiz-readiness-pct">Readiness ' + pct + '%' + est + '</span>';
        })() +
        (isCompleted ? '<span class="completed-badge">Completed</span>' : '') +
        '</a>' +
        (function () {
          var due =
            window.CloudCramSrs && window.CloudCramSrs.countDueForQuiz
              ? window.CloudCramSrs.countDueForQuiz(q.id)
              : 0;
          if (!due) return '';
          return (
            '<a class="srs-track-review-link" href="' +
            escapeHtml(q.href.replace(/\?.*$/, '') + '?review=1') +
            '">Review due</a>'
          );
        })() +
        '<label class="quiz-complete-label" title="Mark as complete">' +
        '<input type="checkbox" class="quiz-complete-checkbox" data-quiz-id="' + escapeHtml(q.id) + '"' +
        (isCompleted ? ' checked' : '') + '>' +
        '<span class="quiz-complete-text">Done</span></label></div>';
    }
    html += '</nav>';
    container.innerHTML = html;

    var listEl = document.getElementById('quiz-sortable-list');
    wireQuizListInteractions(container, listEl);
    maybeShowAi901MigrationNotice();
    if (window.CloudCramExamsUi && typeof window.CloudCramExamsUi.paintAllCards === 'function') {
      window.CloudCramExamsUi.paintAllCards();
    }
  }

  function maybeShowAi901MigrationNotice() {
      if (window.cloudCramStorageWritesBlocked && window.cloudCramStorageWritesBlocked()) return;
      try {
        if (localStorage.getItem('ai901_notice_seen') === 'true') return;
        if (localStorage.getItem('ai901_migration_data_moved') !== 'true') return;
        var item = document.querySelector('.quiz-card-item[data-id="ai901"]');
        if (!item) return;
        item.classList.add('ai901-notice-wrap');
        var notice = document.createElement('div');
        notice.className = 'ai901-launcher-notice';
        notice.setAttribute('role', 'status');
        var text = document.createElement('span');
        text.textContent = 'Azure AI Fundamentals moved to AI-901. Your progress and completed mark came with it.';
        var dismiss = document.createElement('button');
        dismiss.type = 'button';
        dismiss.className = 'ai901-launcher-notice-dismiss';
        dismiss.textContent = 'Dismiss';
        dismiss.addEventListener('click', function () {
          try {
            localStorage.setItem('ai901_notice_seen', 'true');
          } catch (e) {}
          notice.remove();
          item.classList.remove('ai901-notice-wrap');
        });
        notice.appendChild(text);
        notice.appendChild(dismiss);
        item.insertBefore(notice, item.firstChild);
      } catch (eNotice) {}
  }

  function refreshSrsLauncher() {
    if (window.CloudCramSrs && window.CloudCramSrs.renderQuotaNotice) {
      window.CloudCramSrs.renderQuotaNotice();
    }
    if (window.CloudCramSrs && window.CloudCramSrs.renderReviewCard) {
      window.CloudCramSrs.renderReviewCard();
    }
    renderQuizList();
  }

  if (window.CloudCramSrs && window.CloudCramSrs.ensureMigrated) {
    window.CloudCramSrs.ensureMigrated().then(refreshSrsLauncher).catch(refreshSrsLauncher);
  } else {
    renderQuizList();
  }

  if (window.CloudCramSrs && window.CloudCramSrs.onUiRefresh) {
    window.CloudCramSrs.onUiRefresh(function () {
      if (window.CloudCramSrs.renderQuotaNotice) window.CloudCramSrs.renderQuotaNotice();
      if (window.CloudCramSrs.renderReviewCard) window.CloudCramSrs.renderReviewCard();
      renderQuizList();
    });
  }

  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('storage', function (ev) {
      if (ev && ev.key === 'cloudcram_srs_v1') refreshSrsLauncher();
      if (ev && ev.key === 'cloudcram_exams_v1' && window.CloudCramExamsUi && window.CloudCramExamsUi.paintAllCards) {
        window.CloudCramExamsUi.paintAllCards();
      }
    });
    window.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') refreshSrsLauncher();
    });
    window.addEventListener('focus', refreshSrsLauncher);
  }

  var btn = document.getElementById('review-dumps-btn');
  if (btn && window.BrainDump) {
    btn.addEventListener('click', function () {
      window.BrainDump.init({}).then(function () { window.BrainDump.openReview(); });
    });
  }

  function trapFocusInDialog(dialogEl, focusables, ev) {
    if (ev.key !== 'Tab' || !focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    var active = document.activeElement;
    if (ev.shiftKey) {
      if (active === first || !dialogEl.contains(active)) {
        ev.preventDefault();
        last.focus();
      }
    } else if (active === last || !dialogEl.contains(active)) {
      ev.preventDefault();
      first.focus();
    }
  }

  function openDeleteConfirmDialog(triggerEl) {
    var overlay = document.createElement('div');
    overlay.className = 'delete-data-dialog-overlay';
    overlay.setAttribute('role', 'presentation');

    var dialog = document.createElement('div');
    dialog.className = 'delete-data-dialog';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'delete-data-dialog-title');

    var title = document.createElement('h3');
    title.id = 'delete-data-dialog-title';
    title.textContent = 'Delete all my data?';

    var body = document.createElement('p');
    body.textContent =
      'Delete all my data removes everything from this device and the reminder server.';

    var alsoSettings = document.createElement('p');
    alsoSettings.className = 'settings-help';
    alsoSettings.textContent = 'Also in Settings > Your data.';

    var actions = document.createElement('div');
    actions.className = 'delete-data-dialog-actions';

    var cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'delete-data-dialog-cancel';
    cancelBtn.textContent = 'Cancel';

    var exportBtn = document.createElement('button');
    exportBtn.type = 'button';
    exportBtn.className = 'delete-data-dialog-export';
    exportBtn.textContent = 'Export first';

    var confirmBtn = document.createElement('button');
    confirmBtn.type = 'button';
    confirmBtn.className = 'delete-data-dialog-confirm';
    confirmBtn.textContent = 'Delete everything';

    actions.appendChild(cancelBtn);
    actions.appendChild(exportBtn);
    actions.appendChild(confirmBtn);
    dialog.appendChild(title);
    dialog.appendChild(body);
    dialog.appendChild(alsoSettings);
    dialog.appendChild(actions);
    overlay.appendChild(dialog);
    document.body.appendChild(overlay);

    var focusables = [cancelBtn, exportBtn, confirmBtn];

    function closeDialog() {
      overlay.remove();
      document.removeEventListener('keydown', onKeyDown);
      if (triggerEl && typeof triggerEl.focus === 'function') {
        triggerEl.focus();
      }
    }

    function onKeyDown(ev) {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        closeDialog();
        return;
      }
      trapFocusInDialog(dialog, focusables, ev);
    }

    document.addEventListener('keydown', onKeyDown);

    cancelBtn.addEventListener('click', closeDialog);
    overlay.addEventListener('click', function (ev) {
      if (ev.target === overlay) closeDialog();
    });

    exportBtn.addEventListener('click', function () {
      if (window.CloudCramDataExport && typeof window.CloudCramDataExport.exportAllUserData === 'function') {
        window.CloudCramDataExport.exportAllUserData();
      }
    });

    confirmBtn.addEventListener('click', function () {
      closeDialog();
      if (typeof window.deleteAllMyData === 'function') {
        window.deleteAllMyData();
      }
    });

    cancelBtn.focus();
  }

  var deleteBtn = document.getElementById('delete-all-data-btn');
  if (deleteBtn) {
    deleteBtn.addEventListener('click', function () {
      openDeleteConfirmDialog(deleteBtn);
    });
  }

  function setSettingsStatus(message) {
    var status = document.getElementById('settings-status');
    if (status) status.textContent = message || '';
  }

  function openImportConfirmDialog(summary, payload, triggerEl, fileInput) {
    var overlay = document.createElement('div');
    overlay.className = 'delete-data-dialog-overlay';
    overlay.setAttribute('role', 'presentation');

    var dialog = document.createElement('div');
    dialog.className = 'delete-data-dialog';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'import-progress-dialog-title');

    var title = document.createElement('h3');
    title.id = 'import-progress-dialog-title';
    title.textContent = 'Import progress?';

    var body = document.createElement('p');
    if (window.CloudCramDataImport && typeof window.CloudCramDataImport.confirmSummaryText === 'function') {
      body.textContent = window.CloudCramDataImport.confirmSummaryText(summary);
    } else {
      body.textContent = 'Your current progress is kept and combined, nothing is deleted.';
    }

    var actions = document.createElement('div');
    actions.className = 'delete-data-dialog-actions';

    var cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'delete-data-dialog-cancel';
    cancelBtn.textContent = 'Cancel';

    var importBtn = document.createElement('button');
    importBtn.type = 'button';
    importBtn.className = 'delete-data-dialog-export';
    importBtn.textContent = 'Import';

    actions.appendChild(cancelBtn);
    actions.appendChild(importBtn);
    dialog.appendChild(title);
    dialog.appendChild(body);
    dialog.appendChild(actions);
    overlay.appendChild(dialog);
    document.body.appendChild(overlay);

    var focusables = [cancelBtn, importBtn];

    function closeDialog() {
      overlay.remove();
      document.removeEventListener('keydown', onKeyDown);
      if (triggerEl && typeof triggerEl.focus === 'function') triggerEl.focus();
      if (fileInput) fileInput.value = '';
    }

    function onKeyDown(ev) {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        closeDialog();
        return;
      }
      trapFocusInDialog(dialog, focusables, ev);
    }

    document.addEventListener('keydown', onKeyDown);
    cancelBtn.addEventListener('click', closeDialog);
    overlay.addEventListener('click', function (ev) {
      if (ev.target === overlay) closeDialog();
    });

    importBtn.addEventListener('click', function () {
      importBtn.disabled = true;
      var run =
        window.CloudCramDataImport && typeof window.CloudCramDataImport.runValidatedImport === 'function'
          ? window.CloudCramDataImport.runValidatedImport(payload)
          : Promise.resolve({ ok: false });
      run
        .then(function (res) {
          closeDialog();
          if (!res || !res.ok) {
            var failMsg =
              res && typeof res.message === 'string' && res.message
                ? res.message
                : 'This isn\'t a Cloud Cram progress file. Nothing was changed.';
            setSettingsStatus(failMsg);
            return;
          }
          if (res.noop) {
            setSettingsStatus('Already up to date. Nothing new in this file.');
            return;
          }
          var s = res.summary || summary;
          var parts = [];
          if (s.streak) parts.push('Streak ' + s.streak + ' days');
          if (s.tracks) parts.push(s.tracks + ' track' + (s.tracks === 1 ? '' : 's'));
          setSettingsStatus(parts.length ? 'Imported ✓ ' + parts.join(' · ') : 'Imported ✓');
          if (window.CloudCramGame && typeof window.CloudCramGame.renderLauncher === 'function') {
            window.CloudCramGame.renderLauncher(
              window.CloudCramGame.loadState ? window.CloudCramGame.loadState() : null
            );
          }
          if (window.CloudCramReminders && typeof window.CloudCramReminders.rescheduleAll === 'function') {
            window.CloudCramReminders.rescheduleAll('import');
          }
          if (window.refreshQuizNav) window.refreshQuizNav();
          if (window.CloudCramExamsUi && window.CloudCramExamsUi.paintAllCards) {
            window.CloudCramExamsUi.paintAllCards();
          }
          if (typeof window.getQuizCompletedIds === 'function' && document.getElementById('quiz-sortable-list')) {
            var completedIds = window.getQuizCompletedIds();
            document.querySelectorAll('.quiz-complete-checkbox').forEach(function (cb) {
              var id = cb.getAttribute('data-quiz-id');
              var done = completedIds.indexOf(id) >= 0;
              cb.checked = done;
            });
          }
        })
        .catch(function () {
          closeDialog();
          setSettingsStatus('This isn\'t a Cloud Cram progress file. Nothing was changed.');
        });
    });

    cancelBtn.focus();
  }

  var exportBtn = document.getElementById('export-progress-btn');
  if (exportBtn && window.CloudCramDataExport) {
    exportBtn.addEventListener('click', function () {
      window.CloudCramDataExport.exportAllUserData().then(function () {
        var msg = 'Saved to Downloads';
        if (window.CloudCramCapacitor && window.CloudCramCapacitor.isNativePlatform()) {
          msg = 'Use the share sheet to save your progress file.';
        }
        setSettingsStatus(msg);
      }).catch(function () {
        setSettingsStatus('Could not export progress.');
      });
    });
  }

  var importFile = document.getElementById('import-progress-file');
  var importTrigger = document.getElementById('import-progress-btn');
  function startImportPicker() {
    if (importFile) importFile.click();
  }
  if (importTrigger && importFile) {
    importTrigger.addEventListener('click', function (ev) {
      ev.preventDefault();
      startImportPicker();
    });
    importFile.addEventListener('change', function () {
      var file = importFile.files && importFile.files[0];
      if (!file || !window.CloudCramDataImport) return;
      window.CloudCramDataImport.applyImportFromFile(file).then(function (parsed) {
        if (!parsed || !parsed.ok) {
          setSettingsStatus(
            (parsed && parsed.message) ||
              'This isn\'t a Cloud Cram progress file. Nothing was changed.'
          );
          importFile.value = '';
          return;
        }
        var summary = window.CloudCramDataImport.buildImportSummary(parsed.payload);
        openImportConfirmDialog(summary, parsed.payload, importTrigger, importFile);
      });
    });
  }
  if (window.CloudCramDailyPlanUi && window.CloudCramDailyPlanUi.install) {
    window.CloudCramDailyPlanUi.install();
  }
})();
