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

function assertSplitEqualsTotal(split, total, msg) {
  assert.strictEqual(split.sum, total, msg || 'sum field');
  const domSum = Object.keys(split.byDomain).reduce(function (a, k) {
    return a + split.byDomain[k];
  }, 0);
  assert.strictEqual(split.reviews + domSum, total, msg || 'reviews+domains');
}

test('split sums to total for each phase baseline', function () {
  const domains = [
    { id: '1', weight: 0.4, mastery: 55 },
    { id: '2', weight: 0.35, mastery: 70 },
    { id: '3', weight: 0.25, mastery: 40 }
  ];
  [engine.PHASE_BUILD, engine.PHASE_PUSH, engine.PHASE_SPRINT, engine.PHASE_TAPER].forEach(function (phase) {
    const total = engine.rawPhaseTotal(phase, 12);
  const split = engine.splitDomainQuotas(total, domains, { dueReviews: 4 });
    assertSplitEqualsTotal(split, total, phase);
  });
});

test('all domains at 100% mastery still fills total by weight', function () {
  const domains = [
    { id: '1', weight: 0.5, mastery: 100 },
    { id: '2', weight: 0.5, mastery: 100 }
  ];
  const split = engine.splitDomainQuotas(15, domains, { dueReviews: 0 });
  assertSplitEqualsTotal(split, 15);
  assert.ok(split.reviews + Object.keys(split.byDomain).length > 0);
  assert.strictEqual(split.reviews + Object.values(split.byDomain).reduce((a, n) => a + n, 0), 15);
});

test('taper fills remainder after due reviews up to total 10', function () {
  const domains = [
    { id: '1', weight: 0.5, mastery: 40 },
    { id: '2', weight: 0.5, mastery: 80 }
  ];
  const split3 = engine.splitDomainQuotas(10, domains, { dueReviews: 3 });
  assertSplitEqualsTotal(split3, 10);
  assert.strictEqual(split3.reviews, 3);
  const split0 = engine.splitDomainQuotas(10, domains, { dueReviews: 0 });
  assertSplitEqualsTotal(split0, 10);
  assert.strictEqual(split0.reviews, 0);
});

test('zero-question domain gets no slots; weight redistributed', function () {
  const domains = [
    { id: '1', weight: 0.9, mastery: 50 },
    { id: '2', weight: 0.1, mastery: 50 }
  ];
  const split = engine.splitDomainQuotas(
    10,
    domains,
    { dueReviews: 0, questionCountByDomain: { '1': 5, '2': 0 } }
  );
  assertSplitEqualsTotal(split, 10);
  assert.strictEqual(split.byDomain['2'] || 0, 0);
  assert.ok((split.byDomain['1'] || 0) > 0);
});

test('when total below domain count weakest get one slot first', function () {
  const domains = [
    { id: 'a', weight: 1, mastery: 90 },
    { id: 'b', weight: 1, mastery: 10 },
    { id: 'c', weight: 1, mastery: 50 },
    { id: 'd', weight: 1, mastery: 30 }
  ];
  const split = engine.splitDomainQuotas(3, domains, { dueReviews: 0 });
  assertSplitEqualsTotal(split, 3);
  assert.strictEqual(split.byDomain['b'], 1);
  assert.strictEqual(split.byDomain['d'], 1);
  assert.strictEqual(split.byDomain['c'], 1);
  assert.strictEqual(split.byDomain['a'], undefined);
});

test('OCI total 4 gives each domain one when four or fewer eligible gaps', function () {
  const domains = [
    { id: '1', weight: 0.25, mastery: 0 },
    { id: '2', weight: 0.25, mastery: 0 },
    { id: '3', weight: 0.25, mastery: 0 },
    { id: '4', weight: 0.25, mastery: 0 }
  ];
  const split4 = engine.splitDomainQuotas(4, domains, {
    dueReviews: 0,
    questionCountByDomain: { '1': 1, '2': 1, '3': 1, '4': 1 }
  });
  assertSplitEqualsTotal(split4, 4);
  assert.deepStrictEqual(
    domains.map(function (d) {
      return split4.byDomain[d.id];
    }),
    [1, 1, 1, 1]
  );
});

test('OCI total 4 gives weakest domains one each when more than four gaps', function () {
  const domains = [
    { id: '1', weight: 0.2, mastery: 80 },
    { id: '2', weight: 0.2, mastery: 10 },
    { id: '3', weight: 0.2, mastery: 40 },
    { id: '4', weight: 0.15, mastery: 0 },
    { id: '5', weight: 0.15, mastery: 5 },
    { id: '6', weight: 0.1, mastery: 60 }
  ];
  const split = engine.splitDomainQuotas(4, domains, {
    dueReviews: 0,
    questionCountByDomain: { '1': 1, '2': 1, '3': 1, '4': 1, '5': 1, '6': 1 }
  });
  assertSplitEqualsTotal(split, 4);
  assert.strictEqual(split.byDomain['2'], 1);
  assert.strictEqual(split.byDomain['5'], 1);
  assert.strictEqual(split.byDomain['4'], 1);
  assert.strictEqual(split.byDomain['3'], 1);
  assert.strictEqual(split.byDomain['1'] || 0, 0);
});

test('ten equal domains largest-remainder not piled on one', function () {
  const domains = [];
  for (let i = 1; i <= 10; i++) {
    domains.push({ id: String(i), weight: 0.1, mastery: 0 });
  }
  const split15 = engine.splitDomainQuotas(15, domains, { dueReviews: 0 });
  assertSplitEqualsTotal(split15, 15);
  const counts15 = domains.map(function (d) {
    return split15.byDomain[d.id] || 0;
  });
  assert.deepStrictEqual(
    counts15.sort(function (a, b) {
      return a - b;
    }),
    [1, 1, 1, 1, 1, 2, 2, 2, 2, 2]
  );
  const split25 = engine.splitDomainQuotas(25, domains, { dueReviews: 0 });
  assertSplitEqualsTotal(split25, 25);
  const counts25 = domains.map(function (d) {
    return split25.byDomain[d.id] || 0;
  });
  assert.deepStrictEqual(
    counts25.sort(function (a, b) {
      return a - b;
    }),
    [2, 2, 2, 2, 2, 3, 3, 3, 3, 3]
  );
});

test('AWS AIF sprint 25 deficit-weight split', function () {
  const domains = [
    { id: '1', weight: 0.2, mastery: 0 },
    { id: '2', weight: 0.24, mastery: 0 },
    { id: '3', weight: 0.28, mastery: 0 },
    { id: '4', weight: 0.14, mastery: 0 },
    { id: '5', weight: 0.14, mastery: 0 }
  ];
  const split = engine.splitDomainQuotas(25, domains, { dueReviews: 0 });
  assertSplitEqualsTotal(split, 25);
  assert.deepStrictEqual(
    domains.map(function (d) {
      return split.byDomain[d.id];
    }),
    [5, 6, 6, 4, 4]
  );
});

test('AWS AIF push 15 deficit-weight split at mastery 0', function () {
  const domains = [
    { id: '1', weight: 0.2, mastery: 0 },
    { id: '2', weight: 0.24, mastery: 0 },
    { id: '3', weight: 0.28, mastery: 0 },
    { id: '4', weight: 0.14, mastery: 0 },
    { id: '5', weight: 0.14, mastery: 0 }
  ];
  const split = engine.splitDomainQuotas(15, domains, { dueReviews: 0 });
  assertSplitEqualsTotal(split, 15);
  assert.deepStrictEqual(
    domains.map(function (d) {
      return split.byDomain[d.id];
    }),
    [3, 3, 4, 3, 2]
  );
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