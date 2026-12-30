(function () {
  'use strict';

  var KEY = 'study_sessions_rhce_lab_progress';
  var memoryDone = null;

  function writesBlocked() {
    return typeof window.cloudCramStorageWritesBlocked === 'function' && window.cloudCramStorageWritesBlocked();
  }

  function knownTaskIds() {
    if (!window.RHCE_LAB_TASKS || !window.RHCE_LAB_TASKS.length) return [];
    return window.RHCE_LAB_TASKS.map(function (t) {
      return t.id;
    });
  }

  function normalizeDone(raw, ids) {
    var out = Object.create(null);
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      return out;
    }
    ids.forEach(function (id) {
      if (raw[id] === true) out[id] = true;
    });
    return out;
  }

  function loadDone() {
    if (writesBlocked()) {
      return normalizeDone(memoryDone || {}, knownTaskIds());
    }
    try {
      var raw = localStorage.getItem(KEY);
      if (raw == null || raw === '') return normalizeDone({}, knownTaskIds());
      var parsed = JSON.parse(raw);
      return normalizeDone(parsed, knownTaskIds());
    } catch (e) {
      return normalizeDone({}, knownTaskIds());
    }
  }

  function saveDone(map) {
    var ids = knownTaskIds();
    var normalized = normalizeDone(map, ids);
    if (writesBlocked()) {
      memoryDone = normalized;
      return true;
    }
    try {
      localStorage.setItem(KEY, JSON.stringify(normalized));
      return true;
    } catch (e) {
      return false;
    }
  }

  function showErr(root, msg) {
    var el = root.querySelector('.rhce-lab-error');
    if (!el) {
      el = document.createElement('p');
      el.className = 'rhce-lab-error';
      el.setAttribute('role', 'alert');
      root.insertBefore(el, root.firstChild);
    }
    el.textContent = msg;
  }

  function clearErr(root) {
    var el = root.querySelector('.rhce-lab-error');
    if (el) el.textContent = '';
  }

  function render(root, done) {
    root.textContent = '';
    var panel = document.createElement('details');
    panel.className = 'rhce-lab-more';
    panel.open = typeof window.matchMedia === 'function' && window.matchMedia('(min-width: 640px)').matches;
    var summary = document.createElement('summary');
    summary.className = 'rhce-lab-more-summary';
    summary.textContent = 'Hands-on lab checklist (28 tasks)';
    panel.appendChild(summary);
    var list = document.createElement('ol');
    list.className = 'rhce-lab-list';
    window.RHCE_LAB_TASKS.forEach(function (task) {
      var li = document.createElement('li');
      li.className = 'rhce-lab-item';

      var label = document.createElement('label');
      label.className = 'rhce-lab-check-label';

      var cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.id = 'rhce-lab-' + task.id;
      cb.checked = !!done[task.id];

      var titleSpan = document.createElement('span');
      titleSpan.className = 'rhce-lab-title';
      titleSpan.textContent = task.title + ' (obj ' + task.obj + ')';

      label.appendChild(cb);
      label.appendChild(titleSpan);

      cb.addEventListener('change', function () {
        if (writesBlocked()) {
          cb.checked = !cb.checked;
          showErr(root, 'Storage writes are paused. Finish or cancel data reset first.');
          return;
        }
        var prev = !!done[task.id];
        done[task.id] = cb.checked;
        if (!saveDone(done)) {
          done[task.id] = prev;
          cb.checked = prev;
          showErr(root, 'Could not save lab progress. Check browser storage quota.');
          return;
        }
        clearErr(root);
      });

      var detail = document.createElement('p');
      detail.className = 'rhce-lab-detail';
      detail.textContent = task.scenario;

      li.appendChild(label);
      li.appendChild(detail);
      if (task.commands) {
        var cmd = document.createElement('p');
        cmd.className = 'rhce-lab-cmd';
        cmd.textContent = 'Commands: ' + task.commands;
        li.appendChild(cmd);
      }
      if (task.verification) {
        var ver = document.createElement('p');
        ver.className = 'rhce-lab-verify';
        ver.textContent = 'Verify: ' + task.verification;
        li.appendChild(ver);
      }
      if (task.safety) {
        var safe = document.createElement('p');
        safe.className = 'rhce-lab-safety';
        safe.textContent = 'Safety: ' + task.safety;
        li.appendChild(safe);
      }
      list.appendChild(li);
    });
    panel.appendChild(list);
    root.appendChild(panel);
  }

  function boot() {
    if (!window.RHCE_LAB_TASKS || !window.RHCE_LAB_TASKS.length) return;
    var root = document.getElementById('rhce-lab-track');
    if (!root) return;

    var done = loadDone();
    render(root, done);

    window.addEventListener('storage', function (ev) {
      if (ev.key !== KEY) return;
      done = loadDone();
      render(root, done);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();