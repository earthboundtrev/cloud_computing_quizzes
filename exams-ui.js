/**
 * Exam date + target UI on hub quiz cards (#97). textContent / value only.
 */
(function (root, factory) {
  var api = factory();
  root.CloudCramExamsUi = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var stylesInjected = false;
  var sheetOpen = false;

  function persist() {
    return typeof CloudCramExamsPersist !== 'undefined' ? CloudCramExamsPersist : null;
  }

  function passDefaults() {
    return typeof CloudCramExamsPassDefaults !== 'undefined' ? CloudCramExamsPassDefaults : null;
  }

  function postExam() {
    return typeof CloudCramPostExam !== 'undefined' ? CloudCramPostExam : null;
  }

  var SAVE_FAIL_MSG = 'Could not save exam settings. Free storage and try again.';

  /** Shared Save / Exam taken target validation (#97). Exported for node tests. */
  function parseTargetPct(raw) {
    if (raw === '' || (typeof raw === 'string' && raw.trim() === '')) {
      return { ok: false, message: 'Enter a target score.' };
    }
    var tp = Number(raw);
    if (!Number.isFinite(tp)) {
      return { ok: false, message: 'Enter a target score.' };
    }
    if (tp < 0 || tp > 100) {
      return { ok: false, message: 'Enter a target from 0 to 100.' };
    }
    return { ok: true, targetPct: tp };
  }

  function isWriteSuccess(state, quizId, opts) {
    opts = opts || {};
    var p = persist();
    if (!p || state == null) return false;
    if (opts.taken) {
      var rec = p.getActiveRecord(state, quizId);
      return !!(rec && rec.taken === true);
    }
    var active = p.getActiveRecord(state, quizId);
    return active != null;
  }

  function injectStyles() {
    if (stylesInjected || typeof document === 'undefined') return;
    stylesInjected = true;
    var style = document.createElement('style');
    style.textContent = [
      '.quiz-exam-target-wrap { flex: 1 1 100%; margin: 0.15rem 0 0.35rem 3.25rem; font-size: 0.85rem; }',
      '.quiz-exam-set-link { background: none; border: none; padding: 0.35rem 0; color: var(--text-muted); cursor: pointer; text-decoration: underline; min-height: 44px; text-align: left; }',
      '.quiz-exam-set-link:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }',
      '.quiz-exam-line { color: var(--text-muted); font-variant-numeric: tabular-nums; }',
      '.quiz-exam-line-btn { background: none; border: none; padding: 0.35rem 0; color: inherit; cursor: pointer; text-decoration: underline; min-height: 44px; text-align: left; font: inherit; }',
      '.exam-target-sheet-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.45); z-index: 1200; display: flex; align-items: flex-end; justify-content: center; }',
      '.exam-target-sheet { width: 100%; max-width: 420px; background: var(--surface, #1e1e2e); border: 1px solid var(--accent-dim, #444); border-radius: 12px 12px 0 0; padding: 1rem 1rem 1.25rem; box-sizing: border-box; }',
      '.exam-target-sheet h3 { margin: 0 0 0.75rem; font-size: 1.05rem; }',
      '.exam-target-field { margin-bottom: 0.75rem; }',
      '.exam-target-field label { display: block; font-size: 0.85rem; margin-bottom: 0.25rem; }',
      '.exam-target-field input { width: 100%; box-sizing: border-box; min-height: 44px; padding: 0.5rem; font-size: 1rem; }',
      '.exam-target-error { color: #e57373; font-size: 0.85rem; min-height: 1.2rem; margin: 0.25rem 0 0.5rem; }',
      '.exam-target-actions { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.5rem; }',
      '.exam-target-actions button { min-height: 44px; min-width: 44px; padding: 0.5rem 0.85rem; font-size: 0.95rem; cursor: pointer; }',
      '.exam-target-clear { background: transparent; border: 1px solid var(--accent-dim, #555); color: var(--text-muted); }',
      '@media (max-width: 360px) { .quiz-exam-target-wrap { margin-left: 0; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  function quizConfigById(quizId) {
    var list = typeof window !== 'undefined' && window.QUIZ_CONFIG ? window.QUIZ_CONFIG : [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === quizId) return list[i];
    }
    return null;
  }

  function shortMonthDay(dateYmd) {
    var p = persist();
    if (!p) return dateYmd;
    var parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateYmd);
    if (!parts) return dateYmd;
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[Number(parts[2]) - 1] + ' ' + Number(parts[3]);
  }

  function targetLabelCopy(quizId, passHint) {
    var defs = passDefaults();
    var practice = defs && defs.usesPracticeTargetCopy && defs.usesPracticeTargetCopy(quizId);
    if (practice) {
      return 'Target score (practice target = ' + String(passHint) + '%)';
    }
    return 'Target score (pass = ' + String(passHint) + '%)';
  }

  function lineText(quizId, record, nowMs) {
    var cfg = quizConfigById(quizId);
    var code = cfg && cfg.examCode ? String(cfg.examCode) : quizId.toUpperCase();
    var p = persist();
    if (!p || !record) return '';
    var days = p.daysUntilLocal(record.date, nowMs);
    var md = shortMonthDay(record.date);
    if (days === 0) return code + ' · ' + md + ' · Today';
    if (days === 1) return code + ' · ' + md + ' · 1 day';
    if (days != null && days > 1) return code + ' · ' + md + ' · ' + String(days) + ' days';
    return code + ' · ' + md;
  }

  function getLocks() {
    if (typeof navigator !== 'undefined' && navigator.locks) return navigator.locks;
    return null;
  }

  function openSheet(quizId, triggerEl) {
    if (sheetOpen || typeof document === 'undefined') return;
    injectStyles();
    var p = persist();
    if (!p) return;
    sheetOpen = true;
    var cfg = quizConfigById(quizId);
    var title = cfg ? cfg.name : quizId;
    var passHint = p.defaultTargetForQuiz(quizId);
    var statePromise = p.readState(localStorage, getLocks());
    statePromise.catch(function () {
      sheetOpen = false;
    });
    statePromise.then(function (state) {
      var active = p.getActiveRecord(state, quizId);
      var overlay = document.createElement('div');
      overlay.className = 'exam-target-sheet-overlay';
      overlay.setAttribute('role', 'presentation');

      var sheet = document.createElement('div');
      sheet.className = 'exam-target-sheet';
      sheet.setAttribute('role', 'dialog');
      sheet.setAttribute('aria-modal', 'true');

      var h = document.createElement('h3');
      h.textContent = 'Exam date — ' + title;

      var dateField = document.createElement('div');
      dateField.className = 'exam-target-field';
      var dateLabel = document.createElement('label');
      dateLabel.setAttribute('for', 'exam-target-date-input');
      dateLabel.textContent = 'Exam date';
      var dateInput = document.createElement('input');
      dateInput.type = 'date';
      dateInput.id = 'exam-target-date-input';
      if (active && active.date) dateInput.value = active.date;
      dateField.appendChild(dateLabel);
      dateField.appendChild(dateInput);

      var targetField = document.createElement('div');
      targetField.className = 'exam-target-field';
      var targetLabel = document.createElement('label');
      targetLabel.setAttribute('for', 'exam-target-pct-input');
      targetLabel.textContent = targetLabelCopy(quizId, passHint);
      var targetInput = document.createElement('input');
      targetInput.type = 'number';
      targetInput.id = 'exam-target-pct-input';
      targetInput.min = '0';
      targetInput.max = '100';
      targetInput.step = '1';
      targetInput.value = String(active && active.targetPct != null ? active.targetPct : passHint);
      targetField.appendChild(targetLabel);
      targetField.appendChild(targetInput);

      var err = document.createElement('p');
      err.className = 'exam-target-error';
      err.setAttribute('role', 'alert');

      var examTakenRow = document.createElement('div');
      examTakenRow.className = 'exam-target-field';
      examTakenRow.hidden = true;
      var takenBtn = document.createElement('button');
      takenBtn.type = 'button';
      takenBtn.textContent = 'Exam taken';
      takenBtn.className = 'exam-target-actions';
      examTakenRow.appendChild(takenBtn);

      var actions = document.createElement('div');
      actions.className = 'exam-target-actions';
      var cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.textContent = 'Cancel';
      var saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      saveBtn.textContent = 'Save';
      var clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'exam-target-clear';
      clearBtn.textContent = 'Clear date';
      actions.appendChild(cancelBtn);
      actions.appendChild(clearBtn);
      actions.appendChild(saveBtn);

      sheet.appendChild(h);
      sheet.appendChild(dateField);
      sheet.appendChild(targetField);
      sheet.appendChild(err);
      sheet.appendChild(examTakenRow);
      sheet.appendChild(actions);
      overlay.appendChild(sheet);
      document.body.appendChild(overlay);

      var focusables = [dateInput, targetInput, takenBtn, cancelBtn, clearBtn, saveBtn];

      function refreshPastUi() {
        var val = dateInput.value;
        var past = p.isPastLocalDate(val);
        examTakenRow.hidden = !past;
        if (past && !err.textContent) {
          err.textContent = 'That date is in the past. Save only works with Exam taken.';
        } else if (!past) {
          err.textContent = '';
        }
      }

      dateInput.addEventListener('change', refreshPastUi);
      refreshPastUi();

      function close() {
        sheetOpen = false;
        overlay.remove();
        document.removeEventListener('keydown', onKey);
        if (triggerEl && typeof triggerEl.focus === 'function') triggerEl.focus();
      }

      function onKey(ev) {
        if (ev.key === 'Escape') {
          ev.preventDefault();
          close();
          return;
        }
        if (ev.key !== 'Tab') return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (ev.shiftKey) {
          if (document.activeElement === first) {
            ev.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last) {
          ev.preventDefault();
          first.focus();
        }
      }

      document.addEventListener('keydown', onKey);
      overlay.addEventListener('click', function (ev) {
        if (ev.target === overlay) close();
      });
      cancelBtn.addEventListener('click', close);

      clearBtn.addEventListener('click', function () {
        clearBtn.disabled = true;
        p.clearExamTarget({ quizId: quizId, localStorage: localStorage, locks: getLocks() }).then(function (state) {
          if (state == null) {
            err.textContent = SAVE_FAIL_MSG;
            clearBtn.disabled = false;
            return;
          }
          close();
          paintAllCards();
        }).catch(function () {
          err.textContent = SAVE_FAIL_MSG;
          clearBtn.disabled = false;
        });
      });

      takenBtn.addEventListener('click', function () {
        var dateYmd = dateInput.value;
        if (!p.ISO_DATE_RE.test(dateYmd)) {
          err.textContent = 'Pick a valid date.';
          return;
        }
        if (!p.isPastLocalDate(dateYmd)) {
          err.textContent = 'Pick a date in the past for Exam taken.';
          return;
        }
        var takenTarget = parseTargetPct(targetInput.value);
        if (!takenTarget.ok) {
          err.textContent = takenTarget.message;
          return;
        }
        takenBtn.disabled = true;
        p.setExamTarget({
          quizId: quizId,
          dateYmd: dateYmd,
          targetPct: takenTarget.targetPct,
          taken: true,
          localStorage: localStorage,
          locks: getLocks()
        }).then(function (state) {
          if (!isWriteSuccess(state, quizId, { taken: true })) {
            err.textContent = SAVE_FAIL_MSG;
            takenBtn.disabled = false;
            return;
          }
          var hook = postExam();
          if (hook && hook.onExamTaken) hook.onExamTaken(quizId, dateYmd);
          close();
          paintAllCards();
        }).catch(function () {
          err.textContent = SAVE_FAIL_MSG;
          takenBtn.disabled = false;
        });
      });

      saveBtn.addEventListener('click', function () {
        var dateYmd = dateInput.value;
        if (!p.ISO_DATE_RE.test(dateYmd)) {
          err.textContent = 'Pick a valid date.';
          return;
        }
        if (p.isPastLocalDate(dateYmd)) {
          err.textContent = 'That date is in the past. Use Exam taken.';
          return;
        }
        var saveTarget = parseTargetPct(targetInput.value);
        if (!saveTarget.ok) {
          err.textContent = saveTarget.message;
          return;
        }
        saveBtn.disabled = true;
        p.setExamTarget({
          quizId: quizId,
          dateYmd: dateYmd,
          targetPct: saveTarget.targetPct,
          localStorage: localStorage,
          locks: getLocks()
        }).then(function (state) {
          if (!isWriteSuccess(state, quizId, {})) {
            err.textContent = SAVE_FAIL_MSG;
            saveBtn.disabled = false;
            return;
          }
          close();
          paintAllCards();
        }).catch(function () {
          err.textContent = SAVE_FAIL_MSG;
          saveBtn.disabled = false;
        });
      });

      dateInput.focus();
    }).catch(function () {
      sheetOpen = false;
    });
  }

  function paintCardItem(item, state, nowMs) {
    if (!item) return;
    injectStyles();
    var quizId = item.getAttribute('data-id');
    var p = persist();
    if (!quizId || !p) return;
    var wrap = item.querySelector('.quiz-exam-target-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'quiz-exam-target-wrap';
      var anchor = item.querySelector('a.quiz-card');
      if (anchor && anchor.nextSibling) item.insertBefore(wrap, anchor.nextSibling);
      else if (anchor) item.insertBefore(wrap, anchor.nextSibling);
      else item.appendChild(wrap);
    }
    wrap.textContent = '';
    var active = p.getActiveRecord(state, quizId);
    if (!active) {
      var setLink = document.createElement('button');
      setLink.type = 'button';
      setLink.className = 'quiz-exam-set-link';
      setLink.textContent = 'Set exam date';
      setLink.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        openSheet(quizId, setLink);
      });
      wrap.appendChild(setLink);
      return;
    }
    var lineBtn = document.createElement('button');
    lineBtn.type = 'button';
    lineBtn.className = 'quiz-exam-line-btn';
    lineBtn.setAttribute('aria-label', 'Edit exam date for ' + quizId);
    lineBtn.textContent = lineText(quizId, active, nowMs);
    lineBtn.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      openSheet(quizId, lineBtn);
    });
    wrap.appendChild(lineBtn);
  }

  function paintAllCards() {
    var p = persist();
    if (!p || typeof document === 'undefined') return Promise.resolve();
    var list = document.querySelectorAll('.quiz-card-item');
    if (!list.length) return Promise.resolve();
    return p.readState(localStorage, getLocks()).then(function (state) {
      var nowMs = Date.now();
      for (var i = 0; i < list.length; i++) {
        paintCardItem(list[i], state, nowMs);
      }
    });
  }

  function wireStorageRefresh() {
    if (typeof window === 'undefined' || !window.addEventListener) return;
    window.addEventListener('storage', function (ev) {
      if (ev && ev.key === 'cloudcram_exams_v1') paintAllCards();
    });
  }

  wireStorageRefresh();

  return {
    injectStyles: injectStyles,
    paintAllCards: paintAllCards,
    paintCardItem: paintCardItem,
    openSheet: openSheet,
    lineText: lineText,
    parseTargetPct: parseTargetPct
  };
});