/**
 * Approved on-device reminder copy (#112, #203). No banned guilt phrases.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.CloudCramReminderCopy = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var LOCK_SCREEN_GENERIC = 'Cloud Cram: study reminder';
  var EXAM_DAY = 'Good luck today.';
  var PATTERN_INTERRUPT = 'Pausing nudges for now. Tap anytime for 3 questions.';
  var BANNED_FRAGMENTS = [
    "don't break",
    "don't lose",
    'lose your',
    'last chance',
    'before it is too late',
    "before it's too late",
    'ends tonight',
    'you missed',
    'streak ends tonight'
  ];

  var GENERIC_DAILY = [
    "Time for today's {goal} questions.",
    '{goal} quick questions? About a minute.',
    'Ready when you are. {goal} questions today.',
    'Five minutes can finish today\'s {goal}.',
    'Open Cloud Cram for {goal} quick questions.',
    'Your daily {goal} questions are waiting.',
    'Quick session: {goal} questions today.',
    'Start with {goal} questions — keep it light.'
  ];

  var LIVE_DAILY = [
    'Day {n} — {goal} questions keeps it going.',
    '{due} reviews due. Start with those?',
    'Day {n}: {goal} questions to stay on track.'
  ];

  var AFTER_MISS_DAILY = ['Ready when you are. {goal} questions to start.'];

  var FRESH_START = [
    'Fresh start: {goal} questions today.',
    'New day — knock out {goal} questions.',
    'Jump back in with {goal} quick questions.'
  ];

  var SLOT2_HOOK = [
    '{due} reviews waiting — start with a few.',
    'Keep momentum: {goal} questions still open.',
    'Quick check-in: {goal} questions today?'
  ];

  var SLOT3_URGENCY = [
    "Today's goal is still open — {goal} questions?",
    'Still time for {goal} questions today.',
    'Wrap today with {goal} quick questions.'
  ];

  var SLOT3_FREEZE = [
    'Save your freeze — {goal} questions still count today.',
    'Freeze in hand: {goal} questions keep progress honest.',
    'Easy day? Still room for {goal} quick questions.'
  ];

  var EVENING = [
    "Today's goal is still open. {goal} questions?",
    "Still time for today's {goal} questions."
  ];

  var WEEKLY = [
    'Whenever you are ready: {goal} quick questions.',
    'Cloud Cram is here — {goal} questions anytime.',
    'Pick up with {goal} questions when you have a minute.'
  ];

  function fill(template, ctx) {
    var streakVal =
      ctx.streakDay != null ? ctx.streakDay : ctx.n != null ? ctx.n : 0;
    return template
      .replace(/\{goal\}/g, String(ctx.goal != null ? ctx.goal : 3))
      .replace(/\{n\}/g, String(streakVal))
      .replace(/\{due\}/g, String(ctx.due != null ? ctx.due : 0));
  }

  function pickIndex(seed, len) {
    if (len <= 1) return 0;
    var n = 0;
    for (var i = 0; i < String(seed).length; i++) {
      n = (n + String(seed).charCodeAt(i)) % len;
    }
    return n;
  }

  function selectFromPool(seed, pool, ctx) {
    var idx = pickIndex(seed, pool.length);
    return fill(pool[idx], ctx);
  }

  function selectDailyBody(ctx) {
    if (ctx.examDay) return EXAM_DAY;
    var pool;
    if (ctx.isToday && ctx.due > 0) {
      pool = [LIVE_DAILY[1]];
    } else if (ctx.isToday && ctx.streakDay > 0) {
      pool = [LIVE_DAILY[0], LIVE_DAILY[2]];
    } else if (ctx.hadRecentMiss) {
      pool = AFTER_MISS_DAILY;
    } else {
      pool = GENERIC_DAILY;
    }
    return selectFromPool((ctx.date || '') + '-daily', pool, ctx);
  }

  function selectFreshStartBody(ctx) {
    return selectFromPool((ctx.date || '') + '-fresh', FRESH_START, ctx);
  }

  function selectSlot2Body(ctx) {
    if (ctx.isToday && ctx.due > 0) {
      return selectFromPool((ctx.date || '') + '-s2', [SLOT2_HOOK[0]], ctx);
    }
    var pool = ctx.isToday ? SLOT2_HOOK : SLOT2_HOOK.slice(1);
    return selectFromPool((ctx.date || '') + '-s2', pool, ctx);
  }

  function selectSlot3Body(ctx) {
    return selectFromPool((ctx.date || '') + '-s3', SLOT3_URGENCY, ctx);
  }

  function selectFreezeSlot3Body(ctx) {
    return selectFromPool((ctx.date || '') + '-s3f', SLOT3_FREEZE, ctx);
  }

  function selectEveningBody(ctx) {
    return selectFromPool((ctx.date || '') + '-eve', EVENING, ctx);
  }

  function selectWeeklyBody(ctx) {
    return selectFromPool((ctx.date || '') + '-wk', WEEKLY, ctx);
  }

  function allBundledStrings() {
    var list = [LOCK_SCREEN_GENERIC, EXAM_DAY, PATTERN_INTERRUPT];
    var pools = GENERIC_DAILY.concat(
      LIVE_DAILY,
      AFTER_MISS_DAILY,
      FRESH_START,
      SLOT2_HOOK,
      SLOT3_URGENCY,
      SLOT3_FREEZE,
      EVENING,
      WEEKLY
    );
    pools.forEach(function (t) {
      list.push(fill(t, { goal: 9, n: 9, due: 9 }));
    });
    return list;
  }

  return {
    LOCK_SCREEN_GENERIC: LOCK_SCREEN_GENERIC,
    EXAM_DAY: EXAM_DAY,
    PATTERN_INTERRUPT: PATTERN_INTERRUPT,
    BANNED_FRAGMENTS: BANNED_FRAGMENTS,
    selectDailyBody: selectDailyBody,
    selectFreshStartBody: selectFreshStartBody,
    selectSlot2Body: selectSlot2Body,
    selectSlot3Body: selectSlot3Body,
    selectFreezeSlot3Body: selectFreezeSlot3Body,
    selectEveningBody: selectEveningBody,
    selectWeeklyBody: selectWeeklyBody,
    allBundledStrings: allBundledStrings,
    fill: fill
  };
});