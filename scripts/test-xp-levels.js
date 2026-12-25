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

test('due review hook awards once', function () {
  var state = { xpEvents: Object.create(null), totalXp: 0 };
  assert.strictEqual(xp.awardDueReviewXp(state, 'rev1').awarded, 12);
  assert.strictEqual(xp.awardDueReviewXp(state, 'rev1').awarded, 0);
});

if (process.exitCode) {
  process.exit(process.exitCode);
}
console.log('All xp-levels tests passed.');