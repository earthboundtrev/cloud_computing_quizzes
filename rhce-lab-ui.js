(function () {
  'use strict';
  function boot() {
  if (!window.RHCE_LAB_TASKS || !window.RHCE_LAB_TASKS.length) {
    return;
  }
  var KEY = 'study_sessions_rhce_lab_progress';
  var root = document.getElementById('rhce-lab-track');
  if (!root) {
    return;
  }

  function loadDone() {
    try {
      var raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveDone(map) {
    try {
      localStorage.setItem(KEY, JSON.stringify(map));
    } catch (e) {
      /* ignore */
    }
  }

  var done = loadDone();
  var list = document.createElement('ol');
  list.className = 'rhce-lab-list';
  window.RHCE_LAB_TASKS.forEach(function (task) {
    var li = document.createElement('li');
    var cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = !!done[task.id];
    cb.addEventListener('change', function () {
      done[task.id] = cb.checked;
      saveDone(done);
    });
    var label = document.createElement('label');
    label.textContent = task.title + ' (obj ' + task.obj + ')';
    var detail = document.createElement('p');
    detail.className = 'rhce-lab-detail';
    detail.textContent = task.scenario;
    li.appendChild(cb);
    li.appendChild(label);
    li.appendChild(detail);
    list.appendChild(li);
  });
  root.appendChild(list);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();