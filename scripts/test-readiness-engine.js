#!/usr/bin/env node
'use strict';

/**
 * Unit tests for readiness-engine.js (#99).
 */

var assert = require('assert');
var re = require('../readiness-engine.js');

var tests = 0;
var passed = 0;

function test(name, fn) {
  tests += 1;
  try {
    fn();
    passed += 1;
    console.log('OK', name);
  } catch (e) {
    console.error('FAIL', name, e.message);
    process.exitCode = 1;
  }
}

function msAt(ymd, hour) {
  var d = new Date(ymd + 'T' + String(hour || 12).padStart(2, '0') + ':00:00');
  return d.getTime();
}

function buildBank(n, domainId, idPrefix) {
  domainId = domainId == null ? '1' : String(domainId);
  idPrefix = idPrefix || 'd' + domainId;
  var bank = [];
  for (var i = 0; i < n; i++) {
    bank.push({ id: idPrefix + '-q' + i, domainId: domainId });
  }
  return bank;
}

function twoDomainObjectives(bankA, bankB, wA, wB) {
  return {
    bank: bankA.concat(bankB),
    domains: [
      { id: '1', weight: wA },
      { id: '2', weight: wB }
    ],
    passMark: { percent: 70 }
  };
}

test('mastery states: never seen, wrong, steps 1-4, mastered_check, mastered map', function () {
  assert.strictEqual(re.baseMasteryFromRecord(null, false), 0);
  assert.strictEqual(re.baseMasteryFromRecord({ step: 1, lastOutcome: 'wrong' }, false), 0.1);
  assert.strictEqual(re.baseMasteryFromRecord({ step: 1, lastOutcome: 'correct' }, false), 0.3);
  assert.strictEqual(re.baseMasteryFromRecord({ step: 2 }, false), 0.5);
  assert.strictEqual(re.baseMasteryFromRecord({ step: 3 }, false), 0.7);
  assert.strictEqual(re.baseMasteryFromRecord({ step: 4 }, false), 0.85);
  assert.strictEqual(re.baseMasteryFromRecord({ step: 5, phase: 'mastered_check' }, false), 1);
  assert.strictEqual(re.baseMasteryFromRecord(null, true), 1);
});

test('SRS miss fingerprint (step 1, lastForwardDate null, no lastOutcome) is 0.1 not 0.3', function () {
  var miss = { step: 1, phase: 'ladder', due: '2026-12-02', lastReviewed: '2026-12-01', lastForwardDate: null };
  assert.strictEqual(re.baseMasteryFromRecord(miss, false), 0.1);
  var now = msAt('2026-12-01');
  var bank = buildBank(20, '1', 'miss');
  var srs = { items: Object.create(null), mastered: Object.create(null) };
  bank.forEach(function (q) {
    srs.items[q.id] = {
      step: 1,
      phase: 'ladder',
      due: '2026-12-02',
      lastReviewed: '2026-12-01',
      lastForwardDate: null
    };
  });
  var obj = { bank: bank, domains: [{ id: '1', weight: 1 }], passMark: { percent: 70 } };
  var out = re.readiness(srs, [], obj, now);
  assert.strictEqual(out.D['1'], 10);
  assert.strictEqual(out.R, 10);
});

test('decay at 0 and 14 days overdue; 7 days ~0.707', function () {
  var due = '2026-11-01';
  var t0 = msAt('2026-11-01', 12);
  assert.strictEqual(re.daysOverdueFractional(due, t0), 0);
  assert.strictEqual(re.decayMultiplier(0), 1);

  var t14 = msAt('2026-11-15', 12);
  var days14 = re.daysOverdueFractional(due, t14);
  assert.ok(days14 >= 13 && days14 <= 15, 'days14=' + days14);
  assert.strictEqual(re.decayMultiplier(14), 0.5);

  var mBase = 1;
  var t7 = msAt('2026-11-09', 0);
  var days7 = re.daysOverdueFractional(due, t7);
  assert.ok(Math.abs(days7 - 7) < 1, 'days7=' + days7);
  var got = mBase * re.decayMultiplier(days7);
  assert.ok(Math.abs(got - 0.707) < 0.02, 'got ' + got);

  var rec = { step: 5, phase: 'mastered_check', due: due };
  var decayAt14 = re.decayMultiplier(re.daysOverdueFractional(due, t14));
  assert.ok(Math.abs(decayAt14 - 0.5) < 0.05, 'decayAt14=' + decayAt14);
});

test('coverage: 20 mastered of 200 yields low R', function () {
  var bank = buildBank(200, '1', 'cov');
  var srs = { items: Object.create(null), mastered: Object.create(null) };
  for (var i = 0; i < 20; i++) {
    srs.mastered['cov-q' + i] = true;
  }
  var obj = { bank: bank, domains: [{ id: '1', weight: 1 }], passMark: { percent: 70 } };
  var out = re.readiness(srs, [], obj, msAt('2026-12-01'));
  assert.ok(out.R < 15, 'R=' + out.R);
  assert.strictEqual(out.D['1'], 10);
});

test('thin-bank cap: 19 vs 20 items all mastered', function () {
  var now = msAt('2026-12-01');
  var bank19 = buildBank(19, '1', 'thin');
  var srs19 = { items: Object.create(null), mastered: Object.create(null) };
  bank19.forEach(function (q) {
    srs19.mastered[q.id] = true;
  });
  var obj19 = { bank: bank19, domains: [{ id: '1', weight: 1 }], passMark: { percent: 70 } };
  var thin19 = re.readiness(srs19, [], obj19, now);
  assert.strictEqual(thin19.D['1'], 60);
  assert.ok(thin19.thin['1']);

  var bank20 = buildBank(20, '1', 'full');
  var srs20 = { items: Object.create(null), mastered: Object.create(null) };
  bank20.forEach(function (q) {
    srs20.mastered[q.id] = true;
  });
  var obj20 = { bank: bank20, domains: [{ id: '1', weight: 1 }], passMark: { percent: 70 } };
  var ok20 = re.readiness(srs20, [], obj20, now);
  assert.strictEqual(ok20.D['1'], 100);
  assert.strictEqual(ok20.thin['1'], undefined);
});

test('weak-domain cap boundary', function () {
  var now = msAt('2026-12-01');
  var bankA = buildBank(20, '1', 'a');
  var bankB = buildBank(20, '2', 'b');
  bankA.forEach(function (q) {
    /* full mastery domain 1 */
  });
  var srs = { items: Object.create(null), mastered: Object.create(null) };
  bankA.forEach(function (q) {
    srs.mastered[q.id] = true;
  });
  bankB.forEach(function (q, idx) {
    if (idx < 8) {
      srs.mastered[q.id] = true;
    }
  });
  var obj = twoDomainObjectives(bankA, bankB, 0.5, 0.5);
  var out = re.readiness(srs, [], obj, now);
  assert.strictEqual(out.D['1'], 100);
  assert.strictEqual(out.D['2'], 40);
  assert.strictEqual(out.R, 65);
  assert.strictEqual(out.capped, true);

  srs.items = Object.create(null);
  srs.mastered = Object.create(null);
  bankA.forEach(function (q) {
    srs.mastered[q.id] = true;
  });
  bankB.forEach(function (q, idx) {
    if (idx < 6) srs.mastered[q.id] = true;
  });
  var out2 = re.readiness(srs, [], obj, now);
  assert.strictEqual(out2.D['2'], 30);
  assert.strictEqual(out2.R, 55);
  assert.strictEqual(out2.capped, true);
});

test('exam blend inside vs outside 21-day window', function () {
  var now = msAt('2026-12-01');
  var bank = buildBank(20, '1', 'blend');
  var srs = { items: Object.create(null), mastered: Object.create(null) };
  bank.forEach(function (q) {
    srs.items[q.id] = { step: 3, phase: 'ladder', due: '2026-12-15', lastOutcome: 'correct' };
  });
  var obj = { bank: bank, domains: [{ id: '1', weight: 1 }], passMark: { percent: 70 } };
  var base = re.readiness(srs, [], obj, now);
  assert.strictEqual(base.D['1'], 70);

  var recent = [
    {
      at: msAt('2026-11-20'),
      mode: 'exam',
      perDomain: { 1: { c: 9, t: 10 } }
    }
  ];
  var blended = re.readiness(srs, recent, obj, now);
  assert.ok(Math.abs(blended.D['1'] - 76) < 0.1, 'D=' + blended.D['1']);

  var old = [
    {
      at: msAt('2026-10-01'),
      mode: 'exam',
      perDomain: { 1: { c: 10, t: 10 } }
    }
  ];
  var noBlend = re.readiness(srs, old, obj, now);
  assert.strictEqual(noBlend.D['1'], base.D['1']);

  var practice = [
    {
      at: msAt('2026-11-20'),
      mode: 'comparison',
      perDomain: { 1: { c: 10, t: 10 } }
    }
  ];
  var noPracticeBlend = re.readiness(srs, practice, obj, now);
  assert.strictEqual(noPracticeBlend.D['1'], base.D['1']);
});

test('estimate flag: 1 vs 2 passing exam runs', function () {
  var obj = { bank: buildBank(5, '1'), domains: [{ id: '1', weight: 1 }], passMark: { percent: 70 } };
  var now = msAt('2026-12-01');
  var pass70 = { at: now, mode: 'exam', percent: 72 };
  var pass68 = { at: now, mode: 'exam', percent: 68 };
  var one = re.readiness({ items: {}, mastered: {} }, [pass70], obj, now);
  assert.strictEqual(one.estimate, true);

  var two = re.readiness({ items: {}, mastered: {} }, [pass70, pass70], obj, now);
  assert.strictEqual(two.estimate, false);

  var oneFailOnePass = re.readiness({ items: {}, mastered: {} }, [pass70, pass68], obj, now);
  assert.strictEqual(oneFailOnePass.estimate, true);
});

test('scaled pass mark (720/1000)', function () {
  var obj = {
    bank: buildBank(5, '1'),
    domains: [{ id: '1', weight: 1 }],
    passMark: { scaled: 720, scale: 1000, percent: 72 }
  };
  var now = msAt('2026-12-01');
  var runPass = { at: now, mode: 'exam', scaledScore: 725, scale: 1000 };
  var runFail = { at: now, mode: 'exam', scaledScore: 700, scale: 1000 };
  assert.strictEqual(re.readiness({}, [runPass], obj, now).estimate, true);
  assert.strictEqual(re.readiness({}, [runPass, runPass], obj, now).estimate, false);
  assert.strictEqual(re.readiness({}, [runPass, runFail], obj, now).estimate, true);

  var scaledOnly = { at: now, mode: 'exam', scaledScore: 725 };
  var scaledFailOnly = { at: now, mode: 'exam', scaledScore: 700 };
  assert.strictEqual(re.readiness({}, [scaledOnly, scaledOnly], obj, now).estimate, false);
  assert.strictEqual(re.readiness({}, [scaledOnly, scaledFailOnly], obj, now).estimate, true);
});

test('XP, streaks, and extra gamification fields do not change R', function () {
  var now = msAt('2026-12-01');
  var bank = buildBank(10, '1', 'xp');
  var baseSrs = {
    items: { 'xp-q0': { step: 2, phase: 'ladder', due: '2026-12-10', lastOutcome: 'correct' } },
    mastered: {}
  };
  var junkSrs = {
    items: {
      'xp-q0': {
        step: 2,
        phase: 'ladder',
        due: '2026-12-10',
        lastOutcome: 'correct',
        rev: 99999,
        lastReviewed: '2026-12-01'
      }
    },
    mastered: {},
    xp: 99999,
    streak: 400,
    dayRecords: { '2026-12-01': { xp: 500 } }
  };
  var obj = { bank: bank, domains: [{ id: '1', weight: 1 }], passMark: { percent: 70 } };
  var a = re.readiness(baseSrs, [], obj, now);
  var b = re.readiness(junkSrs, [], obj, now);
  assert.strictEqual(a.R, b.R);
  assert.deepStrictEqual(a.D, b.D);
});

test('same-day repeat: ladder step unchanged keeps mastery at step 1 value', function () {
  var now = msAt('2026-12-01');
  var bank = buildBank(1, '1', 'sd');
  var obj = { bank: bank, domains: [{ id: '1', weight: 1 }], passMark: { percent: 70 } };
  var once = {
    items: {
      'sd-q0': { step: 1, phase: 'ladder', due: '2026-12-02', lastReviewed: '2026-12-01', lastOutcome: 'correct' }
    },
    mastered: {}
  };
  var out1 = re.readiness(once, [], obj, now);
  assert.strictEqual(out1.R, 30);

  var dupedStep = {
    items: {
      'sd-q0': { step: 1, phase: 'ladder', due: '2026-12-02', lastReviewed: '2026-12-01', lastOutcome: 'correct' },
      _sameDayGhost: { step: 2 }
    },
    mastered: {}
  };
  var out2 = re.readiness(dupedStep, [], obj, now);
  assert.strictEqual(out2.R, out1.R);
});

console.log('\n' + passed + '/' + tests + ' readiness-engine tests passed');
if (passed !== tests) process.exit(1);
