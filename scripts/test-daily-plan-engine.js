#!/usr/bin/env node
'use strict';

const path = require('path');
const assert = require('assert');

const ROOT = path.join(__dirname, '..');
const engine = require(path.join(ROOT, 'daily-plan-engine.js'));

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log('✓ ' + name);
    passed++;
  } catch (e) {
    console.error('✗ ' + name);
    console.error('  ' + e.message);
    failed++;
  }
}

test('phase boundaries 46/45/15/14/4/3/0', function () {
  assert.strictEqual(engine.phaseForDaysLeft(46), engine.PHASE_BUILD);
  assert.strictEqual(engine.phaseForDaysLeft(47), engine.PHASE_BUILD);
  assert.strictEqual(engine.phaseForDaysLeft(45), engine.PHASE_PUSH);
  assert.strictEqual(engine.phaseForDaysLeft(15), engine.PHASE_PUSH);
  assert.strictEqual(engine.phaseForDaysLeft(14), engine.PHASE_SPRINT);
  assert.strictEqual(engine.phaseForDaysLeft(4), engine.PHASE_SPRINT);
  assert.strictEqual(engine.phaseForDaysLeft(3), engine.PHASE_TAPER);
  assert.strictEqual(engine.phaseForDaysLeft(1), engine.PHASE_TAPER);
  assert.strictEqual(engine.phaseForDaysLeft(0), engine.PHASE_EXAM_DAY);
});

test('raw phase totals respect picker floor', function () {
  assert.strictEqual(engine.rawPhaseTotal(engine.PHASE_BUILD, 3), 3);
  assert.strictEqual(engine.rawPhaseTotal(engine.PHASE_PUSH, 3), 15);
  assert.strictEqual(engine.rawPhaseTotal(engine.PHASE_PUSH, 20), 20);
  assert.strictEqual(engine.rawPhaseTotal(engine.PHASE_SPRINT, 10), 25);
  assert.strictEqual(engine.rawPhaseTotal(engine.PHASE_TAPER, 40), 10);
  assert.strictEqual(engine.rawPhaseTotal(engine.PHASE_EXAM_DAY, 40), 0);
});

test('freeze total #86 mid-day phase bump', function () {
  assert.strictEqual(engine.freezePlanTotalForDay(15, 10), 10);
  assert.strictEqual(engine.freezePlanTotalForDay(8, 10), 8);
  assert.strictEqual(engine.freezePlanTotalForDay(15, null), 15);
});

test('daysUntilExam whole local calendar days', function () {
  const now = Date.parse('2026-06-01T15:00:00-04:00');
  assert.strictEqual(engine.daysUntilExam('2026-06-16', now), 15);
  assert.strictEqual(engine.daysUntilExam('2026-06-01', now), 0);
});

test('DST spring-forward still counts whole days in America/New_York', function () {
  const prevTz = process.env.TZ;
  process.env.TZ = 'America/New_York';
  try {
    const now = Date.parse('2026-03-07T10:00:00-05:00');
    assert.strictEqual(engine.localTodayYmd(now), '2026-03-07');
    assert.strictEqual(engine.daysUntilExam('2026-03-09', now), 2);
    assert.strictEqual(engine.phaseForDaysLeft(2), engine.PHASE_TAPER);
  } finally {
    if (prevTz == null) delete process.env.TZ;
    else process.env.TZ = prevTz;
  }
});

test('split sums exactly and review cap 50%', function () {
  const split = engine.splitDomainQuotas(
    20,
    [
      { id: '1', weight: 0.5, mastery: 50 },
      { id: '2', weight: 0.5, mastery: 50 }
    ],
    { dueReviews: 100 }
  );
  assert.strictEqual(split.sum, 20);
  assert.strictEqual(split.reviews, 10);
  const domSum = Object.keys(split.byDomain).reduce(function (a, k) {
    return a + split.byDomain[k];
  }, 0);
  assert.strictEqual(split.reviews + domSum, 20);
});

test('weight-0 domain gets no minimum', function () {
  const split = engine.splitDomainQuotas(
    6,
    [
      { id: '1', weight: 1, mastery: 0 },
      { id: '2', weight: 0, mastery: 0 }
    ],
    { dueReviews: 0 }
  );
  assert.strictEqual(split.sum, 6);
  assert.ok(!split.byDomain['2']);
});

test('pickNearestFutureExam skips closed and past', function () {
  const exams = {
    closed: { date: '2026-12-01', setAt: '2026-01-01', targetPct: 70 },
    past: { date: '2020-01-01', setAt: '2019-12-01', targetPct: 70 },
    far: { date: '2026-08-01', setAt: '2026-01-01', targetPct: 80 },
    near: { date: '2026-06-15', setAt: '2026-01-01', targetPct: 75 }
  };
  const configs = [
    { id: 'closed', closed: true },
    { id: 'past' },
    { id: 'far' },
    { id: 'near' }
  ];
  const now = Date.parse('2026-06-01T12:00:00Z');
  const pick = engine.pickNearestFutureExam(exams, configs, now);
  assert.strictEqual(pick.quizId, 'near');
});

console.log('\n' + passed + ' passed, ' + failed + ' failed');
process.exit(failed > 0 ? 1 : 0);