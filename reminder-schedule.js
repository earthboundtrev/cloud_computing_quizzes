/**
 * Pure scheduling rules for local notifications (#112, #203). Node-testable.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.CloudCramReminderSchedule = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var copyApi = null;
  if (typeof module !== 'undefined' && module.exports) {
    try {
      copyApi = require('./reminder-copy.js');
    } catch (e) {}
  }
  if (!copyApi && typeof CloudCramReminderCopy !== 'undefined') {
    copyApi = CloudCramReminderCopy;
  }

  var SCHEDULE_DAYS = 7;
  var WEEKLY_SHOTS = 4;
  var EVENING_MINUTES = 21 * 60;
  var MIN_GAP_EVENING = 90;
  var SLOT2_OFFSET_MINUTES = 5 * 60;
  var MIN_GAP_SLOT23 = 90;
  var CHANNEL_DAILY = 'cloudcram-daily-reminder';
  var CHANNEL_EVENING = 'cloudcram-streak-nudge';
  var ID_DAILY_BASE = 10000;
  var ID_EVENING = 20000;
  var ID_PATTERN_INTERRUPT = 30000;
  var ID_WEEKLY_BASE = 30100;
  var GENERIC_LOCK_FALLBACK = 'Cloud Cram: study reminder';

  function parseYmd(s) {
    var p = String(s || '').split('-');
    if (p.length !== 3) return null;
    return new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
  }

  function formatYmd(d) {
    return (
      d.getFullYear() +
      '-' +
      String(d.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(d.getDate()).padStart(2, '0')
    );
  }

  function addDays(ymd, n) {
    var d = parseYmd(ymd);
    if (!d) return ymd;
    d.setDate(d.getDate() + n);
    return formatYmd(d);
  }

  function compareYmd(a, b) {
    if (a === b) return 0;
    return a < b ? -1 : 1;
  }

  function validateQuietHours(quietStartMin, quietEndMin) {
    if (quietStartMin == null || quietEndMin == null) return { ok: false };
    if (quietStartMin === quietEndMin) return { ok: false, reason: 'equal' };
    return { ok: true };
  }

  function isInQuietHours(minutes, quietStartMin, quietEndMin) {
    var v = validateQuietHours(quietStartMin, quietEndMin);
    if (!v.ok) return false;
    if (quietStartMin < quietEndMin) {
      return minutes > quietStartMin && minutes < quietEndMin;
    }
    if (minutes === quietStartMin) return false;
    return minutes > quietStartMin || minutes < quietEndMin;
  }

  function minutesUntilAwake(minutes, quietStartMin, quietEndMin) {
    if (!isInQuietHours(minutes, quietStartMin, quietEndMin)) return minutes;
    return quietEndMin;
  }

  function isExamDay(ctx, dateStr) {
    if (!ctx.examDate) return false;
    return dateStr === ctx.examDate;
  }

  function isDayAfterExam(ctx, dateStr) {
    if (!ctx.examDate) return false;
    return dateStr === addDays(ctx.examDate, 1);
  }

  function shouldSkipDailyForDate(ctx, dateStr) {
    if (ctx.goalMetByDate && ctx.goalMetByDate[dateStr]) return true;
    if (isDayAfterExam(ctx, dateStr)) return true;
    if (dateStr === ctx.today && ctx.goalMetToday) return true;
    return false;
  }

  function freezeHeld(ctx) {
    if ((ctx.freezesHeld || 0) > 0) return true;
    return !!(ctx.freezeHeld || ctx.freezeSavedYesterday);
  }

  function intensityMode(ctx) {
    var mode = (ctx.intensity || 'persistent').toLowerCase();
    if (mode === 'gentle' || mode === 'off' || mode === 'persistent') return mode;
    if (ctx.dailyEnabled === false) return 'off';
    return 'persistent';
  }

  function shouldScheduleEveningTonight(ctx) {
    if (intensityMode(ctx) !== 'gentle') return false;
    if (!ctx.dailyEnabled) return false;
    if (ctx.goalMetToday) return false;
    if ((ctx.streak || 0) < 7) return false;
    if (freezeHeld(ctx)) return false;
    if (ctx.inVacation) return false;
    if (ctx.repairActive) return false;
    if (isExamDay(ctx, ctx.today) || isDayAfterExam(ctx, ctx.today)) return false;
    var gap = EVENING_MINUTES - ctx.dailyTimeMinutes;
    if (gap < MIN_GAP_EVENING) return false;
    if (
      isInQuietHours(
        EVENING_MINUTES,
        ctx.quietStartMinutes,
        ctx.quietEndMinutes
      )
    ) {
      return false;
    }
    return true;
  }

  function atLocalTime(dateStr, minutesFromMidnight) {
    var d = parseYmd(dateStr);
    if (!d) return null;
    d.setHours(0, 0, 0, 0);
    d.setMinutes(minutesFromMidnight % 60);
    d.setHours(Math.floor(minutesFromMidnight / 60));
    return d;
  }

  function planIdForDaySlot(dayOffset, slot) {
    return ID_DAILY_BASE + dayOffset * 10 + slot;
  }

  function missDayNumberForOffset(offset, ctx) {
    return offset + 1;
  }

  function slotsForMissDay(missDayNum) {
    if (missDayNum >= 1 && missDayNum <= 3) return 3;
    if (missDayNum >= 4 && missDayNum <= 6) return 1;
    if (missDayNum === 7) return 0;
    return -1;
  }

  function computeSlot2Minutes(anchorMin, quietStartMin, quietEndMin) {
    var dayMin = 24 * 60;
    var candidate = (anchorMin + SLOT2_OFFSET_MINUTES) % dayMin;
    if (!isInQuietHours(candidate, quietStartMin, quietEndMin)) return candidate;
    if (quietStartMin >= anchorMin + MIN_GAP_SLOT23) {
      return quietStartMin;
    }
    return null;
  }

  function computeSlot3Minutes(slot2Min, quietStartMin, quietEndMin) {
    var slot3 = EVENING_MINUTES;
    if (isInQuietHours(slot3, quietStartMin, quietEndMin)) return null;
    if (slot2Min != null && slot3 < slot2Min + MIN_GAP_SLOT23) return null;
    return slot3;
  }

  function pickCopyForSlot(copyCtx, slot, kind) {
    var copy = copyApi;
    if (!copy) return '';
    if (kind === 'pattern_interrupt') return copy.PATTERN_INTERRUPT;
    if (kind === 'weekly') return copy.selectWeeklyBody(copyCtx);
    if (slot === 3 && copyCtx.freezeHeld) return copy.selectFreezeSlot3Body(copyCtx);
    if (slot === 3) return copy.selectSlot3Body(copyCtx);
    if (slot === 1 && copyCtx.freshStart) return copy.selectFreshStartBody(copyCtx);
    if (slot === 2) return copy.selectSlot2Body(copyCtx);
    return copy.selectDailyBody(copyCtx);
  }

  function makePlanItem(opts) {
    var copy = copyApi;
    var showDetails = !!opts.showLockScreenDetails;
    var generic = copy ? copy.LOCK_SCREEN_GENERIC : GENERIC_LOCK_FALLBACK;
    var body = opts.body || '';
    var title = generic;
    var lockBody = generic;
    var visibility = 'secret';
    if (showDetails && opts.isToday) {
      lockBody = body;
      visibility = 'public';
    }
    return {
      id: opts.id,
      kind: opts.kind,
      date: opts.date,
      at: opts.at,
      channelId: opts.channelId || CHANNEL_DAILY,
      title: title,
      body: body,
      visibility: visibility,
      lockScreenBody: lockBody,
      slot: opts.slot
    };
  }

  function addPersistentDaySlots(ctx, dateStr, dayOffset, missDayNum, plan) {
    var anchor = ctx.dailyTimeMinutes;
    var qs = ctx.quietStartMinutes;
    var qe = ctx.quietEndMinutes;
    var slotBudget = slotsForMissDay(missDayNum);

    if (missDayNum === 7) {
      var interruptBody = pickCopyForSlot(
        { goal: ctx.goal, date: dateStr, isToday: dateStr === ctx.today },
        0,
        'pattern_interrupt'
      );
      plan.push(
        makePlanItem({
          id: ID_PATTERN_INTERRUPT,
          kind: 'pattern_interrupt',
          date: dateStr,
          at: atLocalTime(dateStr, anchor),
          channelId: CHANNEL_EVENING,
          body: interruptBody,
          showLockScreenDetails: ctx.showLockScreenDetails,
          isToday: dateStr === ctx.today
        })
      );
      return;
    }

    if (slotBudget < 0) return;
    if (slotBudget === 0) return;

    var isToday = dateStr === ctx.today;
    var useLive = isToday;
    var copyCtx = {
      goal: ctx.goal || 3,
      streakDay: ctx.streak || 0,
      due: useLive ? ctx.dueReviews || 0 : 0,
      hadRecentMiss: isToday && !!ctx.hadRecentMiss,
      examDay: isExamDay(ctx, dateStr),
      isToday: isToday,
      date: dateStr,
      freezeHeld: freezeHeld(ctx),
      freshStart: missDayNum >= 4 && missDayNum <= 6
    };

    if (isExamDay(ctx, dateStr)) {
      var examBody = copyApi ? copyApi.EXAM_DAY : 'Good luck today.';
      plan.push(
        makePlanItem({
          id: planIdForDaySlot(dayOffset, 1),
          kind: 'daily',
          date: dateStr,
          at: atLocalTime(dateStr, anchor),
          body: examBody,
          showLockScreenDetails: false,
          isToday: isToday,
          slot: 1
        })
      );
      return;
    }

    var anchorAwake = minutesUntilAwake(anchor, qs, qe);
    var bodies = [];

    if (slotBudget >= 1) {
      bodies.push({ slot: 1, min: anchorAwake });
    }
    if (slotBudget >= 3) {
      var s2 = computeSlot2Minutes(anchorAwake, qs, qe);
      if (s2 != null) {
        var slot2Date = dateStr;
        if (s2 < anchorAwake) slot2Date = addDays(dateStr, 1);
        bodies.push({ slot: 2, min: s2, date: slot2Date });
      }
      var lastMin = bodies.length ? bodies[bodies.length - 1].min : anchorAwake;
      var s3 = computeSlot3Minutes(lastMin === anchorAwake ? computeSlot2Minutes(anchorAwake, qs, qe) : lastMin, qs, qe);
      if (s3 == null) {
        s3 = computeSlot3Minutes(bodies.length > 1 ? bodies[1].min : null, qs, qe);
      }
      if (s3 != null) {
        bodies.push({ slot: 3, min: s3 });
      }
    }

    bodies.forEach(function (b) {
      var body = pickCopyForSlot(copyCtx, b.slot, 'daily');
      var fireDate = b.date || dateStr;
      plan.push(
        makePlanItem({
          id: planIdForDaySlot(dayOffset, b.slot),
          kind: b.slot === 3 ? 'evening' : 'daily',
          date: fireDate,
          at: atLocalTime(fireDate, b.min),
          channelId: b.slot === 3 ? CHANNEL_EVENING : CHANNEL_DAILY,
          body: body,
          showLockScreenDetails: ctx.showLockScreenDetails,
          isToday: isToday,
          slot: b.slot
        })
      );
    });
  }

  function addWeeklyOneShots(ctx, plan) {
    var anchor = ctx.dailyTimeMinutes;
    for (var w = 0; w < WEEKLY_SHOTS; w++) {
      var dateStr = addDays(ctx.today, 7 + w * 7);
      var body = pickCopyForSlot({ goal: ctx.goal, date: dateStr, isToday: false }, 0, 'weekly');
      plan.push(
        makePlanItem({
          id: ID_WEEKLY_BASE + w,
          kind: 'weekly',
          date: dateStr,
          at: atLocalTime(dateStr, anchor),
          channelId: CHANNEL_DAILY,
          body: body,
          showLockScreenDetails: false,
          isToday: false
        })
      );
    }
  }

  function buildGentlePlan(ctx, plan) {
    for (var offset = 0; offset < SCHEDULE_DAYS; offset++) {
      var dateStr = addDays(ctx.today, offset);
      if (shouldSkipDailyForDate(ctx, dateStr)) continue;
      var isToday = dateStr === ctx.today;
      var copyCtx = {
        goal: ctx.goal || 3,
        streakDay: ctx.streak || 0,
        due: isToday ? ctx.dueReviews || 0 : 0,
        hadRecentMiss: isToday && !!ctx.hadRecentMiss,
        examDay: isExamDay(ctx, dateStr),
        isToday: isToday,
        date: dateStr
      };
      var body = copyApi ? copyApi.selectDailyBody(copyCtx) : '';
      if (isExamDay(ctx, dateStr)) body = copyApi ? copyApi.EXAM_DAY : 'Good luck today.';
      var mins = minutesUntilAwake(ctx.dailyTimeMinutes, ctx.quietStartMinutes, ctx.quietEndMinutes);
      plan.push(
        makePlanItem({
          id: planIdForDaySlot(offset, 1),
          kind: 'daily',
          date: dateStr,
          at: atLocalTime(dateStr, mins),
          body: body,
          showLockScreenDetails: ctx.showLockScreenDetails,
          isToday: isToday,
          slot: 1
        })
      );
    }
    if (shouldScheduleEveningTonight(ctx)) {
      var eveBody = copyApi ? copyApi.selectEveningBody({ goal: ctx.goal || 3, date: ctx.today }) : '';
      plan.push(
        makePlanItem({
          id: ID_EVENING,
          kind: 'evening',
          date: ctx.today,
          at: atLocalTime(ctx.today, EVENING_MINUTES),
          channelId: CHANNEL_EVENING,
          body: eveBody,
          showLockScreenDetails: ctx.showLockScreenDetails,
          isToday: true,
          slot: 3
        })
      );
    }
  }

  function buildPersistentPlan(ctx, plan) {
    var sawInterrupt = false;
    for (var offset = 0; offset < SCHEDULE_DAYS; offset++) {
      var dateStr = addDays(ctx.today, offset);
      if (shouldSkipDailyForDate(ctx, dateStr)) continue;
      var missNum = missDayNumberForOffset(offset, ctx);
      if (missNum > 7) continue;
      if (missNum === 7) sawInterrupt = true;
      addPersistentDaySlots(ctx, dateStr, offset, missNum, plan);
    }
    if (sawInterrupt) {
      addWeeklyOneShots(ctx, plan);
    }
  }

  function buildNotificationPlan(ctx) {
    ctx = ctx || {};
    var plan = [];
    var today = ctx.today;
    if (!today) return plan;
    var mode = intensityMode(ctx);
    if (mode === 'off') return plan;
    if (ctx.inVacation) return plan;
    ctx.quietStartMinutes = ctx.quietStartMinutes != null ? ctx.quietStartMinutes : 22 * 60;
    ctx.quietEndMinutes = ctx.quietEndMinutes != null ? ctx.quietEndMinutes : 8 * 60;

    if (mode === 'gentle') {
      ctx.dailyEnabled = true;
      buildGentlePlan(ctx, plan);
      return plan;
    }

    buildPersistentPlan(ctx, plan);
    return plan;
  }

  function idsForToday() {
    var ids = [];
    for (var slot = 1; slot <= 3; slot++) ids.push(planIdForDaySlot(0, slot));
    ids.push(ID_EVENING);
    ids.push(ID_PATTERN_INTERRUPT);
    return ids;
  }

  function allScheduledIds() {
    var ids = [];
    for (var day = 0; day < SCHEDULE_DAYS; day++) {
      ids.push(ID_DAILY_BASE + day);
      for (var slot = 1; slot <= 3; slot++) {
        ids.push(planIdForDaySlot(day, slot));
      }
    }
    ids.push(ID_EVENING);
    ids.push(ID_PATTERN_INTERRUPT);
    for (var w = 0; w < WEEKLY_SHOTS; w++) {
      ids.push(ID_WEEKLY_BASE + w);
    }
    return ids;
  }

  function pluginNotificationFromPlanItem(item) {
    item = item || {};
    var copy = copyApi;
    var generic = copy ? copy.LOCK_SCREEN_GENERIC : GENERIC_LOCK_FALLBACK;
    var visibility = item.visibility || 'secret';
    var lockBody = item.lockScreenBody || generic;
    var title = item.title || generic;
    if (visibility === 'secret') {
      title = generic;
      lockBody = generic;
    }
    return {
      id: item.id,
      title: title,
      body: item.body,
      largeBody: item.body,
      summaryText: lockBody,
      channelId: item.channelId,
      visibility: visibility,
      lockScreenBody: lockBody,
      schedule: {
        at: item.at,
        allowWhileIdle: true
      },
      sound: 'default',
      actionTypeId: 'OPEN_QUICK',
      extra: {
        reminderKind: item.kind
      }
    };
  }

  function describeStatus(ctx, permission, exactAlarms) {
    ctx = ctx || {};
    var mode = intensityMode(ctx);
    if (permission === 'denied') {
      return {
        key: 'denied',
        text: 'Notifications are blocked in Android settings.',
        showOpenSettings: true
      };
    }
    if (mode === 'off' || (!ctx.dailyEnabled && mode === 'off')) {
      return { key: 'off', text: 'Reminders are off.' };
    }
    if (permission !== 'granted') {
      return {
        key: 'prompt',
        text: 'Allow notifications to schedule study reminders.'
      };
    }
    if (ctx.inVacation) {
      return { key: 'vacation', text: 'Paused for vacation mode.' };
    }
    if (ctx.goalMetToday) {
      var t = ctx.nextDailyAt || ctx.nextReminderLabel || '';
      return {
        key: 'goal_met',
        text: t
          ? "Today's goal is done — next reminder tomorrow at " + t + '.'
          : "Today's goal is done — next reminder tomorrow."
      };
    }
    var intensityLabel =
      mode === 'gentle' ? 'Gentle' : mode === 'persistent' ? 'Persistent' : 'Off';
    var next = ctx.nextReminderLabel || ctx.nextDailyAt || '';
    if (!next) {
      return { key: 'active', text: 'Reminders active (' + intensityLabel + ').' };
    }
    if (exactAlarms === false) {
      return {
        key: 'inexact',
        text:
          'Next reminder around ' +
          next +
          ' (may arrive within ~10 min).',
        showExactLink: true,
        intensityLabel: intensityLabel
      };
    }
    return {
      key: 'active',
      text: 'Next reminder: ' + next + ' (' + intensityLabel + ').'
    };
  }

  return {
    SCHEDULE_DAYS: SCHEDULE_DAYS,
    WEEKLY_SHOTS: WEEKLY_SHOTS,
    EVENING_MINUTES: EVENING_MINUTES,
    CHANNEL_DAILY: CHANNEL_DAILY,
    CHANNEL_EVENING: CHANNEL_EVENING,
    ID_DAILY_BASE: ID_DAILY_BASE,
    ID_EVENING: ID_EVENING,
    ID_PATTERN_INTERRUPT: ID_PATTERN_INTERRUPT,
    ID_WEEKLY_BASE: ID_WEEKLY_BASE,
    addDays: addDays,
    compareYmd: compareYmd,
    validateQuietHours: validateQuietHours,
    isInQuietHours: isInQuietHours,
    minutesUntilAwake: minutesUntilAwake,
    computeSlot2Minutes: computeSlot2Minutes,
    computeSlot3Minutes: computeSlot3Minutes,
    shouldScheduleEveningTonight: shouldScheduleEveningTonight,
    shouldSkipDailyForDate: shouldSkipDailyForDate,
    buildNotificationPlan: buildNotificationPlan,
    pluginNotificationFromPlanItem: pluginNotificationFromPlanItem,
    GENERIC_LOCK_FALLBACK: GENERIC_LOCK_FALLBACK,
    idsForToday: idsForToday,
    allScheduledIds: allScheduledIds,
    describeStatus: describeStatus,
    isExamDay: isExamDay,
    isDayAfterExam: isDayAfterExam,
    intensityMode: intensityMode,
    planIdForDaySlot: planIdForDaySlot,
    missDayNumberForOffset: missDayNumberForOffset,
    slotsForMissDay: slotsForMissDay
  };
});