#!/usr/bin/env node
'use strict';

var assert = require('assert');
var path = require('path');
var xp = require(path.join(__dirname, '..', 'xp-levels.js'));

function test(name, fn) {
  try {
    fn();
    console.log('OK', name);
  } catch (e) {
    console.error('FAIL', name, e.message);
    process.exitCode = 1;
  }
}

test('level thresholds 99/100/101 and 249/250', function () {
  assert.strictEqual(xp.levelFromTotalXp(99), 1);
  assert.strictEqual(xp.levelFromTotalXp(100), 2);
  assert.strictEqual(xp.levelFromTotalXp(101), 2);
  assert.strictEqual(xp.levelFromTotalXp(249), 2);
  assert.strictEqual(xp.levelFromTotalXp(250), 3);
  assert.strictEqual(xp.xpToNextLevel(1), 100);
  assert.strictEqual(xp.xpToNextLevel(2), 150);
});

test('double level-up span', function () {
  var span = xp.levelUpSpan(90, 260);
  assert(span && span.from === 1 && span.to === 3);
});

test('correct/wrong/full/extra caps', function () {
  var state = { xpEvents: Object.create(null), totalXp: 0 };
  var r1 = xp.awardAnswerXp(state, {
    sessionId: 's1',
    questionId: 'q1',
    isCorrect: true,
    today: '2026-12-01',
  });
  assert.strictEqual(r1.awarded, 10);
  assert.strictEqual(state.totalXp, 10);
  var r2 = xp.awardAnswerXp(state, {
    sessionId: 's1',
    questionId: 'q1',
    isCorrect: true,
    today: '2026-12-01',
  });
  assert.strictEqual(r2.awarded, 0);
  var r3 = xp.awardAnswerXp(state, {
    sessionId: 's2',
    questionId: 'q1',
    isCorrect: true,
    today: '2026-12-01',
  });
  assert.strictEqual(r3.awarded, 2);
  var r4 = xp.awardAnswerXp(state, {
    sessionId: 's3',
    questionId: 'q1',
    isCorrect: true,
    today: '2026-12-01',
  });
  assert.strictEqual(r4.awarded, 0);
  var r5 = xp.awardAnswerXp(state, {
    sessionId: 's4',
    questionId: 'q1',
    isCorrect: true,
    today: '2026-12-02',
  });
  assert.strictEqual(r5.awarded, 10);
});

test('goal and session bonuses once', function () {
  var state = { xpEvents: Object.create(null), totalXp: 0 };
  assert.strictEqual(xp.awardDailyGoalBonus(state, '2026-12-01').awarded, 20);
  assert.strictEqual(xp.awardDailyGoalBonus(state, '2026-12-01').awarded, 0);
  assert.strictEqual(xp.awardSessionCompleteBonus(state, 'sess1').awarded, 50);
  assert.strictEqual(xp.awardSessionCompleteBonus(state, 'sess1').awarded, 0);
});

test('bad totalXp clamps', function () {
  var state = { xpEvents: Object.create(null), totalXp: 'nope' };
  xp.reconcileTotalXp(state);
  assert.strictEqual(state.totalXp, 0);
  state.totalXp = -5;
  xp.reconcileTotalXp(state);
  assert.strictEqual(state.totalXp, 0);
});

test('xp ledger prunes old days and caps keys below import limit', function () {
  var state = { xpEvents: Object.create(null), totalXp: 0 };
  var baseDay = Date.parse('2026-01-01T12:00:00Z');
  var today = '2026-06-01';
  var totalAwarded = 0;
  for (var d = 0; d < 80; d++) {
    var day = new Date(baseDay + d * 86400000).toISOString().slice(0, 10);
    for (var s = 0; s < 2; s++) {
      var sid = 's-' + day + '-' + s;
      for (var q = 0; q < 40; q++) {
        var r = xp.awardAnswerXp(state, {
          sessionId: sid,
          questionId: 'q' + q,
          isCorrect: true,
          today: day,
        });
        totalAwarded += r.awarded;
      }
      xp.awardSessionCompleteBonus(state, sid);
    }
  }
  var xpBeforePrune = state.totalXp;
  xp.reconcileTotalXp(state, { today: today });
  assert.ok(xpBeforePrune > 0);
  assert.strictEqual(state.totalXp, xpBeforePrune, 'totalXp unchanged after prune');
  var serialized = JSON.stringify(state.xpEvents);
  assert.ok(
    serialized.length < 350000,
    'ledger JSON should stay well under 512KB cap, got ' + serialized.length
  );
  var keyCount = Object.keys(state.xpEvents).length;
  assert.ok(keyCount <= xp.XP_MAX_EVENT_KEYS, 'key count ' + keyCount);
  var rDup = xp.awardAnswerXp(state, {
    sessionId: 'fresh-sess',
    questionId: 'q1',
    isCorrect: true,
    today: today,
  });
  assert.strictEqual(rDup.awarded, 10, 'after prune, new day full XP for q1');
  var rCap = xp.awardAnswerXp(state, {
    sessionId: 'fresh-sess-2',
    questionId: 'q1',
    isCorrect: true,
    today: today,
  });
  assert.strictEqual(rCap.awarded, 2, 'same calendar day +2 cap still enforced');
});

test('prune cap keeps active session markers', function () {
  var state = { xpEvents: Object.create(null), totalXp: 0 };
  var sid = 'active-sess';
  var today = '2026-12-10';
  for (var i = 0; i < xp.XP_MAX_EVENT_KEYS + 5; i++) {
    state.xpEvents['xp:dayfull:2020-01-' + String((i % 28) + 1).padStart(2, '0') + ':q' + i] = 10;
  }
  state.totalXp = 40000;
  var first = xp.awardAnswerXp(state, {
    sessionId: sid,
    questionId: 'keep-q',
    isCorrect: true,
    today: today,
  });
  assert.strictEqual(first.awarded, 10);
  var second = xp.awardAnswerXp(state, {
    sessionId: sid,
    questionId: 'keep-q',
    isCorrect: true,
    today: today,
  });
  assert.strictEqual(second.awarded, 0);
  assert.ok(Object.prototype.hasOwnProperty.call(state.xpEvents, 'xp:sess:' + sid + ':keep-q'));
});

test('due review hook awards once', function () {
  var state = { xpEvents: Object.create(null), totalXp: 0 };
  assert.strictEqual(xp.awardDueReviewXp(state, 'rev1').awarded, 12);
  assert.strictEqual(xp.awardDueReviewXp(state, 'rev1').awarded, 0);
});

if (process.exitCode) {
  process.exit(process.exitCode);
}
console.log('All xp-levels tests passed.');