#!/usr/bin/env node
'use strict';

var assert = require('assert');
var copy = require('../reminder-copy.js');
var schedule = require('../reminder-schedule.js');
var pushLocal = require('../push-local-settings.js');

var tests = 0;
var passed = 0;

function test(name, fn) {
  tests++;
  try {
    fn();
    passed++;
    console.log('OK', name);
  } catch (e) {
    console.error('FAIL', name, e.message);
    process.exitCode = 1;
  }
}

function baseCtx(overrides) {
  return Object.assign(
    {
      today: '2026-11-23',
      intensity: 'gentle',
      dailyEnabled: true,
      eveningEnabled: true,
      streakNudgeEnabled: true,
      dailyTimeMinutes: 19 * 60,
      quietStartMinutes: 22 * 60,
      quietEndMinutes: 8 * 60,
      showLockScreenDetails: false,
      goalMetToday: false,
      streak: 8,
      goal: 3,
      inVacation: false,
      repairActive: false,
      freezeHeld: false,
      dueReviews: 0
    },
    overrides || {}
  );
}

test('v1->v2 migration: absent key defaults persistent 12:00', function () {
  var d = pushLocal.defaultSettings();
  assert.strictEqual(d.intensity, 'persistent');
  assert.strictEqual(d.time, '12:00');
  assert.strictEqual(d.quietStart, '22:00');
  assert.strictEqual(d.quietEnd, '08:00');
  assert.strictEqual(d.showLockScreenDetails, false);
  assert.strictEqual(d.enabled, true);
});

test('v1 enabled true migrates to gentle keeping time', function () {
  var n = pushLocal.normalizeSettings({ enabled: true, time: '18:30' });
  assert.strictEqual(n.intensity, 'gentle');
  assert.strictEqual(n.time, '18:30');
  assert.strictEqual(n.enabled, true);
});

test('v1 enabled false without explicitTime migrates persistent', function () {
  var n = pushLocal.normalizeSettings({ enabled: false, time: '19:00' });
  assert.strictEqual(n.intensity, 'persistent');
  assert.strictEqual(n.time, '12:00');
});

test('v1 explicit off preserved', function () {
  var n = pushLocal.normalizeSettings({ enabled: false, explicitTime: '19:00', time: '19:00' });
  assert.strictEqual(n.intensity, 'off');
  assert.strictEqual(n.enabled, false);
});

test('quiet hours rejects start === end', function () {
  var v = schedule.validateQuietHours(22 * 60, 22 * 60);
  assert.strictEqual(v.ok, false);
  var fixed = pushLocal.normalizeSettings({ quietStart: '22:00', quietEnd: '22:00' });
  assert.strictEqual(fixed.quietStart, '22:00');
  assert.strictEqual(fixed.quietEnd, '08:00');
});

test('overnight quiet hours wrap', function () {
  assert.strictEqual(schedule.isInQuietHours(23 * 60, 22 * 60, 8 * 60), true);
  assert.strictEqual(schedule.isInQuietHours(7 * 60, 22 * 60, 8 * 60), true);
  assert.strictEqual(schedule.isInQuietHours(12 * 60, 22 * 60, 8 * 60), false);
});

test('same-day quiet window', function () {
  assert.strictEqual(schedule.isInQuietHours(13 * 60, 12 * 60, 14 * 60), true);
  assert.strictEqual(schedule.isInQuietHours(11 * 60, 12 * 60, 14 * 60), false);
});

test('slot2 clamp to quietStart when anchor+5h in quiet and far enough', function () {
  var anchor = 17 * 60;
  var s2 = schedule.computeSlot2Minutes(anchor, 22 * 60, 8 * 60);
  assert.strictEqual(s2, 22 * 60);
});

test('slot2 skipped when quietStart is under anchor+90m', function () {
  var anchor = 21 * 60 + 45;
  var s2 = schedule.computeSlot2Minutes(anchor, 22 * 60, 8 * 60);
  assert.strictEqual(s2, null);
});

test('evening skipped when freeze inventory is held (gentle)', function () {
  var ctx = baseCtx({ freezesHeld: 1, streak: 8 });
  assert.strictEqual(schedule.shouldScheduleEveningTonight(ctx), false);
});

test('gentle evening requires streak 7+ and 90m gap', function () {
  var ctx = baseCtx({ streak: 7 });
  assert.strictEqual(schedule.shouldScheduleEveningTonight(ctx), true);
  ctx.dailyTimeMinutes = 19 * 60 + 31;
  assert.strictEqual(schedule.shouldScheduleEveningTonight(ctx), false);
});

test('slot2 at quietStart appears in persistent plan for 17:00 anchor', function () {
  var ctx = baseCtx({ intensity: 'persistent', dailyTimeMinutes: 17 * 60, streak: 0 });
  var plan = schedule.buildNotificationPlan(ctx);
  var slot2 = plan.filter(function (p) {
    return p.slot === 2 && p.date === ctx.today;
  });
  assert.strictEqual(slot2.length, 1);
  assert.strictEqual(slot2[0].at.getHours(), 22);
});

test('goal met today skips persistent slots for today', function () {
  var ctx = baseCtx({ intensity: 'persistent', dailyTimeMinutes: 12 * 60, goalMetToday: true });
  var plan = schedule.buildNotificationPlan(ctx);
  var today = plan.filter(function (p) {
    return p.date === ctx.today;
  });
  assert.strictEqual(today.length, 0);
});

test('vacation mode schedules nothing', function () {
  var ctx = baseCtx({ intensity: 'persistent', inVacation: true });
  assert.strictEqual(schedule.buildNotificationPlan(ctx).length, 0);
});

test('persistent schedules three slots on day 1', function () {
  var ctx = baseCtx({ intensity: 'persistent', dailyTimeMinutes: 12 * 60, streak: 0 });
  var plan = schedule.buildNotificationPlan(ctx);
  var today = plan.filter(function (p) {
    return p.date === ctx.today;
  });
  assert.strictEqual(today.length, 3);
  assert.strictEqual(today[0].id, schedule.planIdForDaySlot(0, 1));
  assert.strictEqual(today[1].id, schedule.planIdForDaySlot(0, 2));
  assert.strictEqual(today[2].id, schedule.planIdForDaySlot(0, 3));
});

test('persistent day 4 uses one anchor slot', function () {
  var ctx = baseCtx({ intensity: 'persistent', dailyTimeMinutes: 12 * 60 });
  var plan = schedule.buildNotificationPlan(ctx);
  var day4 = plan.filter(function (p) {
    return p.date === schedule.addDays(ctx.today, 3);
  });
  assert.strictEqual(day4.length, 1);
  assert.strictEqual(day4[0].id, schedule.planIdForDaySlot(3, 1));
});

test('day 7 pattern interrupt id 30000', function () {
  var ctx = baseCtx({ intensity: 'persistent', dailyTimeMinutes: 12 * 60 });
  var plan = schedule.buildNotificationPlan(ctx);
  var interrupt = plan.filter(function (p) {
    return p.id === schedule.ID_PATTERN_INTERRUPT;
  });
  assert.strictEqual(interrupt.length, 1);
  assert.ok(interrupt[0].body.indexOf('Pausing nudges') >= 0);
});

test('off intensity schedules nothing', function () {
  var ctx = baseCtx({ intensity: 'off', dailyEnabled: false });
  assert.strictEqual(schedule.buildNotificationPlan(ctx).length, 0);
});

test('allScheduledIds includes slots weekly and legacy evening', function () {
  var ids = schedule.allScheduledIds();
  assert.ok(ids.indexOf(schedule.ID_EVENING) >= 0);
  assert.ok(ids.indexOf(schedule.ID_PATTERN_INTERRUPT) >= 0);
  assert.ok(ids.indexOf(schedule.ID_WEEKLY_BASE) >= 0);
  assert.ok(ids.indexOf(schedule.planIdForDaySlot(0, 1)) >= 0);
});

test('gentle plan seven daily rows plus optional evening', function () {
  var ctx = baseCtx({ intensity: 'gentle', streak: 10 });
  var plan = schedule.buildNotificationPlan(ctx);
  var dailies = plan.filter(function (p) {
    return p.kind === 'daily';
  });
  assert.strictEqual(dailies.length, 7);
  var evening = plan.filter(function (p) {
    return p.kind === 'evening';
  });
  assert.strictEqual(evening.length, 1);
});

test('lock-screen secret when showLockScreenDetails false', function () {
  var ctx = baseCtx({ intensity: 'persistent', showLockScreenDetails: false, streak: 5 });
  var plan = schedule.buildNotificationPlan(ctx);
  plan.forEach(function (p) {
    assert.strictEqual(p.visibility, 'secret');
    assert.strictEqual(p.lockScreenBody, copy.LOCK_SCREEN_GENERIC);
  });
});

test('pluginNotificationFromPlanItem passes visibility and lockScreenBody', function () {
  var at = new Date('2026-11-25T19:00:00');
  var item = {
    id: 10001,
    kind: 'daily',
    title: copy.LOCK_SCREEN_GENERIC,
    body: "Time for today's 3 questions.",
    channelId: schedule.CHANNEL_DAILY,
    visibility: 'secret',
    lockScreenBody: copy.LOCK_SCREEN_GENERIC,
    at: at
  };
  var payload = schedule.pluginNotificationFromPlanItem(item);
  assert.strictEqual(payload.title, 'Cloud Cram: study reminder');
  assert.strictEqual(payload.visibility, 'secret');
  assert.strictEqual(payload.lockScreenBody, 'Cloud Cram: study reminder');
  assert.strictEqual(payload.body, item.body);
});

test('copy strings respect 60 char limit and ban guilt phrases', function () {
  var banned = copy.BANNED_FRAGMENTS;
  copy.allBundledStrings().forEach(function (s) {
    assert.ok(s.length <= 60, 'too long: ' + s);
    var lower = s.toLowerCase();
    banned.forEach(function (frag) {
      assert.ok(lower.indexOf(frag) < 0, 'banned phrase in: ' + s);
    });
  });
});

test('pattern interrupt copy length', function () {
  assert.ok(copy.PATTERN_INTERRUPT.length <= 60);
});

test('intensity ignores prototype pollution keys', function () {
  var n = pushLocal.normalizeSettings({ intensity: '__proto__' });
  assert.strictEqual(n.intensity, 'persistent');
  n = pushLocal.normalizeSettings({ intensity: 'constructor' });
  assert.strictEqual(n.intensity, 'persistent');
  assert.strictEqual(pushLocal.normalizeIntensity('__proto__'), 'persistent');
});

test('explicitTime accepts only valid HH:MM', function () {
  var n = pushLocal.normalizeSettings({ explicitTime: '19:00', enabled: false, time: '19:00' });
  assert.strictEqual(n.explicitTime, '19:00');
  assert.strictEqual(n.intensity, 'off');
  n = pushLocal.normalizeSettings({ explicitTime: 'not-a-time', enabled: false, time: '19:00' });
  assert.strictEqual(n.explicitTime, null);
  n = pushLocal.normalizeSettings({ explicitTime: '9:30', enabled: false, time: '19:00' });
  assert.strictEqual(n.explicitTime, '09:30');
});

test('prompt timestamps clamp to MAX_TIMESTAMP_MS', function () {
  var huge = pushLocal.MAX_TIMESTAMP_MS + 999999;
  var n = pushLocal.normalizeSettings({
    lastOptInAskAt: huge,
    lastHubPrePromptAt: huge,
    permissionBannerAt: huge
  });
  assert.strictEqual(n.lastOptInAskAt, pushLocal.MAX_TIMESTAMP_MS);
  assert.strictEqual(n.lastHubPrePromptAt, pushLocal.MAX_TIMESTAMP_MS);
  assert.strictEqual(n.permissionBannerAt, pushLocal.MAX_TIMESTAMP_MS);
});

console.log('\n' + passed + '/' + tests + ' reminder schedule tests passed');
if (passed !== tests) process.exit(1);