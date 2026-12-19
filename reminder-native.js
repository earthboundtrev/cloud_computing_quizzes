/**
 * Android local reminders via @capacitor/local-notifications (#112, #203). No-op in browser/PWA.
 */
(function () {
  'use strict';

  var QUICK_URL = '/index.html?quick=1';
  var rescheduleInFlight = null;
  var reschedulePending = false;
  var HUB_PROMPT_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000;
  var PERMISSION_BANNER_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000;
  var FIRST_RUN_CLOSED_EVENT = 'cloudcram:first-run-closed';

  function native() {
    return window.CloudCramCapacitor && window.CloudCramCapacitor.isNativePlatform();
  }

  function getPlugin() {
    return window.Capacitor &&
      window.Capacitor.Plugins &&
      window.Capacitor.Plugins.LocalNotifications
      ? window.Capacitor.Plugins.LocalNotifications
      : null;
  }

  function pushApi() {
    return window.CloudCramPushLocal || null;
  }

  function scheduleApi() {
    return window.CloudCramReminderSchedule || null;
  }

  function copyApi() {
    return window.CloudCramReminderCopy || null;
  }

  function readSettings() {
    var api = pushApi();
    return api ? api.readSettings(localStorage) : { enabled: false, intensity: 'off' };
  }

  function writeSettings(next) {
    var api = pushApi();
    if (!api) return;
    api.writeSettings(localStorage, next);
    rescheduleAll('settings');
  }

  function gameSnapshot() {
    return window.CloudCramGame && window.CloudCramGame.getSnapshot
      ? window.CloudCramGame.getSnapshot()
      : null;
  }

  function gameState() {
    return window.CloudCramGame && window.CloudCramGame.loadState
      ? window.CloudCramGame.loadState()
      : null;
  }

  function todayStr() {
    return window.CloudCramGame && window.CloudCramGame.todayStr
      ? window.CloudCramGame.todayStr()
      : new Date().toISOString().slice(0, 10);
  }

  function hasFreezeHeld() {
    var snap = gameSnapshot();
    if (!snap) return false;
    if ((snap.freezes || 0) > 0) return true;
    if (snap.notices && snap.notices.freezeSavedYesterday) return true;
    return false;
  }

  function dueReviewsCount() {
    try {
      if (window.CloudCramSrs && typeof window.CloudCramSrs.countDueTotal === 'function') {
        return window.CloudCramSrs.countDueTotal(todayStr()) || 0;
      }
    } catch (eDue) {}
    return 0;
  }

  function intensityFromSettings(settings) {
    var api = pushApi();
    if (settings.intensity) return settings.intensity;
    if (api && api.normalizeIntensity) return api.normalizeIntensity(settings.intensity);
    return settings.enabled === false ? 'off' : 'persistent';
  }

  function buildScheduleContext() {
    var snap = gameSnapshot();
    var settings = readSettings();
    var push = pushApi();
    var sch = scheduleApi();
    var intensity = intensityFromSettings(settings);
    var mins = push ? push.parseHourMinute(settings.time) : 12 * 60;
    if (mins == null) mins = 12 * 60;
    var qs = push ? push.parseHourMinute(settings.quietStart || push.DEFAULT_QUIET_START) : 22 * 60;
    var qe = push ? push.parseHourMinute(settings.quietEnd || push.DEFAULT_QUIET_END) : 8 * 60;
    if (sch && typeof sch.minutesUntilAwake === 'function') {
      mins = sch.minutesUntilAwake(mins, qs, qe);
    }
    return {
      today: snap ? snap.today : todayStr(),
      intensity: intensity,
      dailyEnabled: intensity !== 'off',
      eveningEnabled: settings.streakNudgeEnabled === true,
      streakNudgeEnabled: settings.streakNudgeEnabled === true,
      dailyTimeMinutes: mins,
      quietStartMinutes: qs,
      quietEndMinutes: qe,
      showLockScreenDetails: settings.showLockScreenDetails === true,
      goalMetToday: !!(snap && snap.met),
      goal: snap ? snap.goal : 3,
      streak: snap ? snap.streak : 0,
      inVacation: !!(snap && snap.vacation),
      freezesHeld: snap ? snap.freezes || 0 : 0,
      repairActive:
        window.CloudCramGame && window.CloudCramGame.repairOfferActive
          ? window.CloudCramGame.repairOfferActive(gameState())
          : false,
      freezeHeld: hasFreezeHeld(),
      freezeSavedYesterday: !!(snap && snap.notices && snap.notices.freezeSavedYesterday),
      examDate: settings.examDate || null,
      dueReviews: dueReviewsCount(),
      hadRecentMiss:
        snap &&
        snap.streak === 0 &&
        !snap.met &&
        (snap.notices || {}).hadStreakBreak !== undefined
    };
  }

  function formatTimeLabel(mins) {
    var h = Math.floor(mins / 60);
    var m = mins % 60;
    var h12 = ((h + 11) % 12) + 1;
    var ampm = h < 12 ? 'AM' : 'PM';
    return h12 + ':' + String(m).padStart(2, '0') + ' ' + ampm;
  }

  function formatQuietSummary(startTime, endTime) {
    return formatTimeLabel(parseMinutes(startTime)) + ' \u2013 ' + formatTimeLabel(parseMinutes(endTime));
  }

  function parseMinutes(timeStr) {
    var push = pushApi();
    var p = push ? push.parseHourMinute(timeStr) : null;
    return p != null ? p : 0;
  }

  var permPromise = null;
  function refreshPermission() {
    var LN = getPlugin();
    if (!LN || typeof LN.checkPermissions !== 'function') {
      permPromise = Promise.resolve('unknown');
      return permPromise;
    }
    permPromise = LN.checkPermissions()
      .then(function (res) {
        var display = (res && res.display) || (res && res.notifications);
        if (display === 'granted') return 'granted';
        if (display === 'denied') return 'denied';
        return 'prompt';
      })
      .catch(function () {
        return 'unknown';
      });
    return permPromise;
  }

  function permissionState() {
    return permPromise || Promise.resolve('unknown');
  }

  function exactAlarmGranted() {
    var LN = getPlugin();
    if (!LN || typeof LN.checkExactNotificationSetting !== 'function') {
      return Promise.resolve(false);
    }
    return LN.checkExactNotificationSetting()
      .then(function (res) {
        return !!(res && res.exact_alarm === 'granted');
      })
      .catch(function () {
        return false;
      });
  }

  function openAppNotificationSettings() {
    if (!native()) return;
    try {
      window.location.href =
        'intent:#Intent;action=android.settings.APP_NOTIFICATION_SETTINGS;' +
        'S.android.provider.extra.APP_PACKAGE=com.earthboundtrev.cloudcram;end';
    } catch (e) {}
  }

  function ensureChannels() {
    var LN = getPlugin();
    if (!LN || typeof LN.createChannel !== 'function' || !scheduleApi()) return Promise.resolve();
    var sch = scheduleApi();
    return Promise.all([
      LN.createChannel({
        id: sch.CHANNEL_DAILY,
        name: 'Daily reminder',
        importance: 3,
        visibility: 0,
        vibration: true
      }),
      LN.createChannel({
        id: sch.CHANNEL_EVENING,
        name: 'Streak nudge',
        importance: 3,
        visibility: 0,
        vibration: true
      })
    ]).catch(function () {});
  }

  function clearDeliveredShade() {
    var LN = getPlugin();
    if (!LN || typeof LN.removeAllDeliveredNotifications !== 'function') return Promise.resolve();
    return LN.removeAllDeliveredNotifications().catch(function () {});
  }

  function planToNotifications(plan) {
    var now = Date.now();
    var today = todayStr();
    var sch = scheduleApi();
    return plan
      .map(function (item) {
        var at = item.at;
        if (!at || !(at instanceof Date)) return null;
        if (at.getTime() <= now) {
          if (item.date === today) return null;
        }
        if (!sch || typeof sch.pluginNotificationFromPlanItem !== 'function') return null;
        return sch.pluginNotificationFromPlanItem(Object.assign({}, item, { at: at }));
      })
      .filter(Boolean);
  }

  function nextPlanLabel(plan) {
    var now = Date.now();
    var soonest = null;
    plan.forEach(function (item) {
      if (!item.at || item.at.getTime() <= now) return;
      if (!soonest || item.at < soonest) soonest = item.at;
    });
    if (!soonest) return '';
    return soonest.toLocaleString(undefined, {
      weekday: 'short',
      hour: 'numeric',
      minute: '2-digit'
    });
  }

  function rescheduleAll(reason) {
    if (!native()) return Promise.resolve();
    if (rescheduleInFlight) {
      reschedulePending = true;
      return rescheduleInFlight;
    }
    var LN = getPlugin();
    var sch = scheduleApi();
    if (!LN || !sch) return Promise.resolve();

    var clearDelivered = reason === 'open' || reason === 'resume' || reason === 'goal-met';
    if (clearDelivered) {
      clearDeliveredShade();
    }

    rescheduleInFlight = refreshPermission()
      .then(function (perm) {
        var settings = readSettings();
        var intensity = intensityFromSettings(settings);
        if (perm !== 'granted' || intensity === 'off') {
          return LN.cancel({
            notifications: sch.allScheduledIds().map(function (id) {
              return { id: id };
            })
          });
        }
        return ensureChannels()
          .then(function () {
            return LN.cancel({
              notifications: sch.allScheduledIds().map(function (id) {
                return { id: id };
              })
            });
          })
          .then(function () {
            var ctx = buildScheduleContext();
            var plan = sch.buildNotificationPlan(ctx);
            var notifications = planToNotifications(plan);
            if (!notifications.length) return null;
            return LN.schedule({ notifications: notifications });
          });
      })
      .then(function () {
        refreshStatusLine();
      })
      .catch(function () {})
      .finally(function () {
        rescheduleInFlight = null;
        if (reschedulePending) {
          reschedulePending = false;
          rescheduleAll('coalesced');
        }
      });
    return rescheduleInFlight;
  }

  function cancelAllPending() {
    if (!native()) return Promise.resolve();
    var LN = getPlugin();
    var sch = scheduleApi();
    if (!LN || !sch) return Promise.resolve();
    return LN.cancel({
      notifications: sch.allScheduledIds().map(function (id) {
        return { id: id };
      })
    }).catch(function () {});
  }

  function refreshStatusLine() {
    var el = document.getElementById('reminder-status-line');
    if (!el) return;
    Promise.all([refreshPermission(), exactAlarmGranted()]).then(function (parts) {
      var perm = parts[0];
      var exact = parts[1];
      var ctx = buildScheduleContext();
      var settings = readSettings();
      var push = pushApi();
      var sch = scheduleApi();
      var mins = push ? push.parseHourMinute(settings.time) : 12 * 60;
      if (mins != null) ctx.nextDailyAt = formatTimeLabel(mins);
      if (sch) {
        var previewPlan = sch.buildNotificationPlan(ctx);
        ctx.nextReminderLabel = nextPlanLabel(previewPlan);
      }
      var status = sch ? sch.describeStatus(ctx, perm, exact) : { text: '', key: '' };
      el.textContent = status.text;
      el.dataset.state = status.key;

      var openBtn = document.getElementById('reminder-open-settings-btn');
      if (openBtn) {
        openBtn.style.display = status.showOpenSettings ? '' : 'none';
      }
      var exactBtn = document.getElementById('reminder-exact-time-btn');
      if (exactBtn) {
        var off = intensityFromSettings(settings) === 'off';
        exactBtn.style.display = status.showExactLink && !off && perm === 'granted' ? '' : 'none';
      }
    });
  }

  function requestPermissionFromGesture() {
    var LN = getPlugin();
    if (!LN || typeof LN.requestPermissions !== 'function') {
      return Promise.resolve('denied');
    }
    return LN.requestPermissions()
      .then(function (res) {
        var display = (res && res.display) || (res && res.notifications);
        return display === 'granted' ? 'granted' : 'denied';
      })
      .catch(function () {
        return 'denied';
      });
  }

  function wireSettingsReminders() {
    if (!native()) return;
    var panel = document.getElementById('settings-panel');
    if (!panel || document.getElementById('reminder-settings-block')) return;

    var block = document.createElement('div');
    block.className = 'settings-block';
    block.id = 'reminder-settings-block';
    var h = document.createElement('h3');
    h.className = 'settings-subheading';
    h.textContent = 'Reminders';
    block.appendChild(h);

    var help = document.createElement('p');
    help.className = 'settings-help';
    help.textContent =
      'Local reminders only on this device. Meeting today\'s goal cancels remaining nudges for today.';
    block.appendChild(help);

    var settings = readSettings();
    var push = pushApi();
    var intensity = intensityFromSettings(settings);

    var intensityField = document.createElement('fieldset');
    intensityField.className = 'reminder-intensity-fieldset';
    var legend = document.createElement('legend');
    legend.className = 'settings-help';
    legend.textContent = 'Reminder intensity';
    intensityField.appendChild(legend);

    var intensityOptions = [
      {
        value: 'persistent',
        label: 'Persistent',
        desc: 'Daily reminder plus follow-up nudges until you hit today\'s goal.'
      },
      {
        value: 'gentle',
        label: 'Gentle',
        desc: 'One daily reminder at your preferred time.'
      },
      { value: 'off', label: 'Off', desc: 'No study reminders.' }
    ];

    var intensityRadios = [];
    intensityOptions.forEach(function (opt) {
      var row = document.createElement('div');
      row.className = 'reminder-intensity-option';
      var lbl = document.createElement('label');
      lbl.className = 'reminder-intensity-label';
      var input = document.createElement('input');
      input.type = 'radio';
      input.name = 'reminder-intensity';
      input.value = opt.value;
      input.checked = intensity === opt.value;
      lbl.appendChild(input);
      var titleSpan = document.createElement('span');
      titleSpan.className = 'reminder-intensity-title';
      titleSpan.textContent = opt.label;
      lbl.appendChild(titleSpan);
      var desc = document.createElement('p');
      desc.className = 'settings-help reminder-intensity-desc';
      desc.textContent = opt.desc;
      row.appendChild(lbl);
      row.appendChild(desc);
      intensityField.appendChild(row);
      intensityRadios.push(input);
    });
    block.appendChild(intensityField);

    var timeLbl = document.createElement('label');
    timeLbl.className = 'settings-help reminder-time-row';
    timeLbl.appendChild(document.createTextNode('Preferred time '));
    var timeInput = document.createElement('input');
    timeInput.type = 'time';
    timeInput.className = 'reminder-time-input';
    timeInput.value = settings.time || '12:00';
    timeLbl.appendChild(timeInput);
    block.appendChild(timeLbl);

    var clampNote = document.createElement('p');
    clampNote.className = 'settings-help';
    clampNote.id = 'reminder-clamp-note';
    block.appendChild(clampNote);

    var quietRow = document.createElement('div');
    quietRow.className = 'reminder-quiet-row';
    var quietSummary = document.createElement('p');
    quietSummary.className = 'settings-help';
    quietSummary.id = 'reminder-quiet-summary';
    var quietEdit = document.createElement('button');
    quietEdit.type = 'button';
    quietEdit.className = 'reminder-quiet-edit settings-data-btn settings-data-btn-secondary';
    quietEdit.textContent = 'Edit';
    quietRow.appendChild(quietSummary);
    quietRow.appendChild(quietEdit);
    block.appendChild(quietRow);

    var quietEditor = document.createElement('div');
    quietEditor.id = 'reminder-quiet-editor';
    quietEditor.className = 'reminder-quiet-editor';
    quietEditor.hidden = true;
    quietEditor.appendChild(document.createTextNode('Quiet hours '));
    var quietStartInput = document.createElement('input');
    quietStartInput.type = 'time';
    quietStartInput.value = settings.quietStart || '22:00';
    quietEditor.appendChild(quietStartInput);
    quietEditor.appendChild(document.createTextNode(' to '));
    var quietEndInput = document.createElement('input');
    quietEndInput.type = 'time';
    quietEndInput.value = settings.quietEnd || '08:00';
    quietEditor.appendChild(quietEndInput);
    block.appendChild(quietEditor);

    var lockRow = document.createElement('div');
    lockRow.className = 'game-sound-toggle';
    var lockLbl = document.createElement('label');
    var lockCb = document.createElement('input');
    lockCb.type = 'checkbox';
    lockCb.checked = settings.showLockScreenDetails === true;
    lockLbl.appendChild(lockCb);
    lockLbl.appendChild(document.createTextNode(' Show details on the lock screen'));
    lockRow.appendChild(lockLbl);
    block.appendChild(lockRow);

    var lockHelp = document.createElement('p');
    lockHelp.className = 'settings-help';
    lockHelp.id = 'reminder-lock-help';
    lockHelp.textContent =
      'Off by default — notifications show a generic title on the lock screen.';
    block.appendChild(lockHelp);

    var lockExtra = document.createElement('p');
    lockExtra.className = 'settings-help';
    lockExtra.id = 'reminder-lock-extra';
    lockExtra.textContent = "Your phone's lock-screen settings can still hide these.";
    lockExtra.style.display = 'none';
    block.appendChild(lockExtra);

    var status = document.createElement('p');
    status.className = 'settings-status';
    status.id = 'reminder-status-line';
    status.setAttribute('role', 'status');
    block.appendChild(status);

    var testBtn = document.createElement('button');
    testBtn.type = 'button';
    testBtn.className = 'settings-data-btn settings-data-btn-secondary reminder-action-btn';
    testBtn.id = 'reminder-test-btn';
    testBtn.textContent = 'Send test notification';
    block.appendChild(testBtn);

    var openSettingsBtn = document.createElement('button');
    openSettingsBtn.type = 'button';
    openSettingsBtn.className = 'settings-data-btn settings-data-btn-secondary reminder-action-btn';
    openSettingsBtn.id = 'reminder-open-settings-btn';
    openSettingsBtn.textContent = 'Open settings';
    openSettingsBtn.style.display = 'none';

    var exactLink = document.createElement('button');
    exactLink.type = 'button';
    exactLink.className = 'settings-data-btn settings-data-btn-secondary reminder-action-btn';
    exactLink.id = 'reminder-exact-time-btn';
    exactLink.textContent = 'Allow exact time';
    exactLink.style.display = 'none';

    block.appendChild(openSettingsBtn);
    block.appendChild(exactLink);

    var dataBlock = panel.querySelector('.settings-block-data');
    panel.insertBefore(block, dataBlock || panel.firstChild);

    function syncQuietSummary() {
      var s = readSettings();
      quietSummary.textContent = 'Quiet hours: ' + formatQuietSummary(s.quietStart, s.quietEnd);
    }

    function updateClampNote() {
      var s = readSettings();
      var sch = scheduleApi();
      var parsed = push ? push.parseHourMinute(timeInput.value) : null;
      if (parsed == null || !sch) {
        clampNote.textContent = '';
        return;
      }
      var qs = push.parseHourMinute(s.quietStart);
      var qe = push.parseHourMinute(s.quietEnd);
      var awake = sch.minutesUntilAwake(parsed, qs, qe);
      if (awake !== parsed) {
        clampNote.textContent =
          'Your preferred time falls in quiet hours — reminders use ' +
          formatTimeLabel(awake) +
          ' instead.';
      } else {
        clampNote.textContent = '';
      }
    }

    function setOffUi(off) {
      timeInput.disabled = off;
      quietEdit.disabled = off;
      quietStartInput.disabled = off;
      quietEndInput.disabled = off;
      lockCb.disabled = off;
      testBtn.disabled = off;
      intensityRadios.forEach(function (r) {
        r.disabled = false;
      });
      lockExtra.style.display = !off && lockCb.checked ? '' : 'none';
      lockHelp.textContent = off
        ? ''
        : 'Off by default — notifications show a generic title on the lock screen.';
    }

    function applyIntensity(val) {
      var next = readSettings();
      next.intensity = val;
      next.enabled = push.intensityToEnabled(val);
      if (val === 'off') {
        if (!next.explicitTime) next.explicitTime = timeInput.value || next.time;
      } else if (!next.explicitTime) {
        next.explicitTime = null;
      }
      if (val === 'gentle' && next.time === '12:00' && !next.explicitTime) {
        next.time = push.DEFAULT_TIME_GENTLE || '19:00';
        timeInput.value = next.time;
      }
      writeSettings(next);
      setOffUi(val === 'off');
      updateClampNote();
      refreshAuxButtons();
    }

    intensityRadios.forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (radio.checked) applyIntensity(radio.value);
      });
    });

    quietEdit.addEventListener('click', function () {
      quietEditor.hidden = !quietEditor.hidden;
    });

    function saveQuiet() {
      var next = readSettings();
      next.quietStart = quietStartInput.value;
      next.quietEnd = quietEndInput.value;
      writeSettings(next);
      syncQuietSummary();
      updateClampNote();
    }

    quietStartInput.addEventListener('change', saveQuiet);
    quietEndInput.addEventListener('change', saveQuiet);

    timeInput.addEventListener('change', function () {
      var next = readSettings();
      var parsed = push ? push.parseHourMinute(timeInput.value) : null;
      if (parsed == null) return;
      next.time = timeInput.value;
      next.explicitTime = intensityFromSettings(next) === 'off' ? next.time : next.explicitTime || next.time;
      writeSettings(next);
      updateClampNote();
    });

    lockCb.addEventListener('change', function () {
      var next = readSettings();
      next.showLockScreenDetails = lockCb.checked;
      writeSettings(next);
      lockExtra.style.display = lockCb.checked ? '' : 'none';
    });

    function refreshAuxButtons() {
      refreshPermission().then(function (perm) {
        var off = intensityFromSettings(readSettings()) === 'off';
        testBtn.disabled = off || perm !== 'granted';
      });
    }

    testBtn.addEventListener('click', function () {
      var LN = getPlugin();
      var sch = scheduleApi();
      var cpy = copyApi();
      if (!LN || !sch || !cpy) return;
      ensureChannels().then(function () {
        var ctx = buildScheduleContext();
        var body = cpy.selectDailyBody({
          isToday: true,
          date: ctx.today,
          goal: ctx.goal,
          streakDay: ctx.streak,
          due: ctx.dueReviews
        });
        var testItem = {
          id: 91001,
          kind: 'daily',
          title: cpy.LOCK_SCREEN_GENERIC,
          body: body,
          channelId: sch.CHANNEL_DAILY,
          visibility: 'secret',
          lockScreenBody: cpy.LOCK_SCREEN_GENERIC,
          at: new Date(Date.now() + 1500)
        };
        var testPayload = sch.pluginNotificationFromPlanItem(testItem);
        LN.schedule({ notifications: [testPayload] }).then(refreshStatusLine);
      });
    });

    openSettingsBtn.addEventListener('click', openAppNotificationSettings);
    exactLink.addEventListener('click', function () {
      var LN = getPlugin();
      if (LN && typeof LN.changeExactNotificationSetting === 'function') {
        LN.changeExactNotificationSetting().then(refreshStatusLine);
        return;
      }
      openAppNotificationSettings();
    });

    setOffUi(intensity === 'off');
    syncQuietSummary();
    updateClampNote();
    refreshAuxButtons();
    refreshStatusLine();
  }

  function maybePermissionBanner() {
    if (!native() || !isLauncher()) return;
    refreshPermission().then(function (perm) {
      if (perm !== 'denied') return;
      var settings = readSettings();
      var now = Date.now();
      if (now - settings.permissionBannerAt < PERMISSION_BANNER_COOLDOWN_MS) return;
      if (document.getElementById('reminder-permission-banner')) return;
      var banner = document.createElement('div');
      banner.id = 'reminder-permission-banner';
      banner.className = 'app-update-banner';
      banner.setAttribute('role', 'status');
      var text = document.createElement('span');
      text.className = 'app-update-banner-text';
      text.textContent = 'Notifications are blocked in Android settings.';
      var open = document.createElement('button');
      open.type = 'button';
      open.className = 'app-update-banner-dismiss reminder-hub-btn';
      open.textContent = 'Open settings';
      open.addEventListener('click', function () {
        openAppNotificationSettings();
      });
      var dismiss = document.createElement('button');
      dismiss.type = 'button';
      dismiss.className = 'app-update-banner-dismiss';
      dismiss.textContent = 'Dismiss';
      dismiss.addEventListener('click', function () {
        var next = readSettings();
        next.permissionBannerAt = Date.now();
        writeSettings(next);
        banner.remove();
      });
      banner.appendChild(text);
      banner.appendChild(open);
      banner.appendChild(dismiss);
      var launcher = document.getElementById('game-launcher');
      if (launcher && launcher.parentNode) {
        launcher.parentNode.insertBefore(banner, launcher);
      }
    });
  }

  function shouldShowHubPrePrompt() {
    var settings = readSettings();
    if (intensityFromSettings(settings) === 'off') return false;
    if (settings.hubPrePromptDismissCount >= 2) return false;
    var now = Date.now();
    if (settings.lastHubPrePromptAt && now - settings.lastHubPrePromptAt < HUB_PROMPT_COOLDOWN_MS) {
      return false;
    }
    return true;
  }

  function showHubPrePromptCard() {
    if (!native() || !isLauncher()) return;
    if (document.getElementById('reminder-hub-preprompt')) return;
    if (!shouldShowHubPrePrompt()) return;

    refreshPermission().then(function (perm) {
      if (perm === 'granted' || perm === 'denied') return;
      if (!shouldShowHubPrePrompt()) return;
      if (document.getElementById('reminder-hub-preprompt')) return;

      var card = document.createElement('div');
      card.id = 'reminder-hub-preprompt';
      card.className = 'reminder-hub-preprompt game-neutral-banner';
      card.setAttribute('role', 'region');
      var title = document.createElement('p');
      title.className = 'reminder-hub-preprompt-title';
      title.textContent = 'Stay on track with daily reminders';
      var body = document.createElement('p');
      body.className = 'settings-help';
      body.textContent =
        'Cloud Cram will nudge you during the day until you hit your daily goal. Quiet hours: 10 PM–8 AM.';
      var actions = document.createElement('div');
      actions.className = 'reminder-hub-preprompt-actions';
      var allow = document.createElement('button');
      allow.type = 'button';
      allow.className = 'game-start-btn reminder-hub-btn';
      allow.textContent = 'Allow notifications';
      var notNow = document.createElement('button');
      notNow.type = 'button';
      notNow.className = 'game-start-btn reminder-hub-btn reminder-hub-btn-secondary';
      notNow.textContent = 'Not now';
      actions.appendChild(allow);
      actions.appendChild(notNow);
      card.appendChild(title);
      card.appendChild(body);
      card.appendChild(actions);

      var launcher = document.getElementById('game-launcher');
      if (launcher && launcher.parentNode) {
        launcher.parentNode.insertBefore(card, launcher);
      }

      function dismissCard(dismissCount) {
        var next = readSettings();
        next.lastHubPrePromptAt = Date.now();
        if (dismissCount) next.hubPrePromptDismissCount += 1;
        writeSettings(next);
        card.remove();
      }

      notNow.addEventListener('click', function () {
        dismissCard(true);
      });

      allow.addEventListener('click', function () {
        requestPermissionFromGesture().then(function (p) {
          dismissCard(false);
          if (p === 'granted') {
            rescheduleAll('permission-granted');
          } else {
            maybePermissionBanner();
            refreshStatusLine();
          }
        });
      });
    });
  }

  function isLauncher() {
    var path = (window.location.pathname || '').split('/').pop() || '';
    return path === '' || path === 'index.html';
  }

  function handleQuickOpen() {
    var href = window.location.pathname || '';
    var search = window.location.search || '';
    if (href.indexOf('index.html') < 0 && !/\/$/.test(href)) return;
    var quickParam = null;
    try {
      quickParam = new URLSearchParams(search).get('quick');
    } catch (eQuick) {}
    if (quickParam !== '1') return;
    window.history.replaceState({}, '', '/index.html');
    var focus = document.getElementById('game-launcher');
    if (focus) focus.scrollIntoView({ block: 'start' });
    var start = document.querySelector('#game-launcher .game-start-btn');
    if (start) start.focus();
  }

  function registerNotificationListeners() {
    var LN = getPlugin();
    if (!LN) return;
    if (typeof LN.addListener === 'function') {
      LN.addListener('localNotificationActionPerformed', function () {
        window.location.href = QUICK_URL;
      });
    }
    if (typeof LN.registerActionTypes === 'function') {
      LN.registerActionTypes({
        types: [
          {
            id: 'OPEN_QUICK',
            actions: [{ id: 'start-5', title: 'Start 5 min' }]
          }
        ]
      });
    }
  }

  function wireResumeRefresh() {
    function onActive() {
      refreshPermission().then(function () {
        clearDeliveredShade();
        rescheduleAll('resume');
        refreshStatusLine();
        maybePermissionBanner();
      });
    }
    if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App) {
      var App = window.Capacitor.Plugins.App;
      if (typeof App.addListener === 'function') {
        App.addListener('appStateChange', function (state) {
          if (state && state.isActive) onActive();
        });
      }
    }
    if (typeof document.addEventListener === 'function') {
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible') onActive();
      });
    }
  }

  function onGameGoalMet() {
    clearDeliveredShade();
    rescheduleAll('goal-met');
  }

  function init() {
    if (!native()) return;
    registerNotificationListeners();
    wireResumeRefresh();
    if (window.CloudCramGame && window.CloudCramGame.onUiRefresh) {
      window.CloudCramGame.onUiRefresh(function () {
        rescheduleAll('ui');
        refreshStatusLine();
      });
    }
    function onDomReady() {
      wireSettingsReminders();
      maybePermissionBanner();
      handleQuickOpen();
      clearDeliveredShade();
      rescheduleAll('open');
      showHubPrePromptCard();
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', onDomReady);
    } else {
      onDomReady();
    }
    if (typeof window.addEventListener === 'function') {
      document.addEventListener(FIRST_RUN_CLOSED_EVENT, function () {
        showHubPrePromptCard();
      });
      window.addEventListener('storage', function (ev) {
        var key = pushApi() ? pushApi().STORAGE_KEY : 'cloudcram_push_local_v1';
        if (ev.key === key) rescheduleAll('storage');
      });
    }
  }

  window.CloudCramReminders = {
    rescheduleAll: rescheduleAll,
    cancelAllPending: cancelAllPending,
    onGoalMet: onGameGoalMet,
    refreshStatusLine: refreshStatusLine,
    showHubPrePromptCard: showHubPrePromptCard
  };

  init();
})();