#!/usr/bin/env node
'use strict';

/**
 * Unit tests for readiness-engine.js (#99).
 */

var assert = require('assert');
var path = require('path');
var re = require('../readiness-engine.js');

var ROOT = path.join(__dirname, '..');

var tests = 0;
var passed = 0;
var pending = [];

function test(name, fn) {
  tests += 1;
  try {
    var r = fn();
    if (r && typeof r.then === 'function') {
      pending.push(
        r.then(function () {
          passed += 1;
          console.log('OK', name);
        })
      );
      return;
    }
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

function srsItemFromState(state, key) {
  var it = state.items[key];
  if (!it) return null;
  return {
    step: it.step,
    phase: it.phase,
    due: it.due,
    lastReviewed: it.lastReviewed,
    lastForwardDate: it.lastForwardDate
  };
}

function loadSrs() {
  delete require.cache[require.resolve(path.join(ROOT, 'srs.js'))];
  return require(path.join(ROOT, 'srs.js'));
}

function LocalStorageMock() {
  this.store = Object.create(null);
}
LocalStorageMock.prototype.getItem = function (k) {
  return Object.prototype.hasOwnProperty.call(this.store, k) ? this.store[k] : null;
};
LocalStorageMock.prototype.setItem = function (k, v) {
  this.store[k] = String(v);
};
LocalStorageMock.prototype.removeItem = function (k) {
  delete this.store[k];
};

test('SRS ladder steps from real srs.js map to #99 mastery values', function () {
  return (function () {
    var ls = new LocalStorageMock();
    var nowMs = Date.parse('2026-11-02T10:00:00Z');
    var srs = loadSrs();
    srs.setDeps({
      localStorage: ls,
      locks: null,
      storageEventTarget: null,
      now: function () {
        return nowMs;
      },
      fetchRetired: false,
      knownQuizIds: { t: true }
    });

    var key = 't:lad';
    return srs
      .recordResult('t', 'lad', false, {})
      .then(function () {
        var miss = srsItemFromState(srs.loadState(), key);
        assert.strictEqual(re.baseMasteryFromRecord(miss, false), 0.1);
        nowMs = Date.parse('2026-11-04T10:00:00Z');
        return srs.recordResult('t', 'lad', true, {});
      })
      .then(function () {
        assert.strictEqual(re.baseMasteryFromRecord(srsItemFromState(srs.loadState(), key), false), 0.3);
        nowMs = Date.parse('2026-11-08T10:00:00Z');
        return srs.recordResult('t', 'lad', true, {});
      })
      .then(function () {
        assert.strictEqual(re.baseMasteryFromRecord(srsItemFromState(srs.loadState(), key), false), 0.5);
        nowMs = Date.parse('2026-11-16T10:00:00Z');
        return srs.recordResult('t', 'lad', true, {});
      })
      .then(function () {
        assert.strictEqual(re.baseMasteryFromRecord(srsItemFromState(srs.loadState(), key), false), 0.7);
        nowMs = Date.parse('2026-11-30T10:00:00Z');
        return srs.recordResult('t', 'lad', true, {});
      })
      .then(function () {
        assert.strictEqual(re.baseMasteryFromRecord(srsItemFromState(srs.loadState(), key), false), 0.85);
      });
  })();
});

test('profile mastered flag wins over SRS ladder item (#69)', function () {
  var bank = buildBank(20, '1', 'm');
  var obj = {
    bank: bank,
    domains: [{ id: '1', weight: 1 }],
    passMark: { percent: 70 }
  };
  var now = msAt('2026-06-01');
  var srsLow = { items: Object.create(null), mastered: Object.create(null) };
  bank.forEach(function (q) {
    srsLow.items[q.id] = {
      step: 2,
      phase: 'ladder',
      due: '2099-01-01',
      lastReviewed: '2026-01-01',
      lastForwardDate: '2026-01-01'
    };
  });
  var rLow = re.readiness(srsLow, [], obj, now);
  var srsHigh = { items: srsLow.items, mastered: { 'm-q0': true } };
  var rHigh = re.readiness(srsHigh, [], obj, now);
  assert.ok(rHigh.R > rLow.R);
});

test('mastery lookup: real srs steps 2-5 and mastered_check', function () {
  assert.strictEqual(re.masteryForSrsStep(2), 0.3);
  assert.strictEqual(re.masteryForSrsStep(3), 0.5);
  assert.strictEqual(re.masteryForSrsStep(4), 0.7);
  assert.strictEqual(re.masteryForSrsStep(5), 0.85);
  assert.strictEqual(re.baseMasteryFromRecord({ step: 5, phase: 'mastered_check', due: '2026-12-01' }, false), 1);
  assert.strictEqual(re.baseMasteryFromRecord(null, true), 1);
  assert.strictEqual(re.baseMasteryFromRecord(null, false), 0);
});

test('STEP_MASTERY lookup ignores prototype pollution keys', function () {
  var polluted = { step: 'toString', phase: 'ladder', lastForwardDate: '2026-12-01' };
  assert.strictEqual(re.baseMasteryFromRecord(polluted, false), 0);
  var proto = { step: '__proto__', phase: 'ladder', lastForwardDate: '2026-12-01' };
  assert.strictEqual(re.baseMasteryFromRecord(proto, false), 0);
});

test('SRS miss fingerprint (step 1, lastForwardDate null) is 0.1', function () {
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

  var t7 = msAt('2026-11-09', 0);
  var days7 = re.daysOverdueFractional(due, t7);
  assert.ok(Math.abs(days7 - 7) < 1, 'days7=' + days7);
  var got = re.decayMultiplier(days7);
  assert.ok(Math.abs(got - 0.707) < 0.02, 'got ' + got);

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
    srs.items[q.id] = {
      step: 3,
      phase: 'ladder',
      due: '2026-12-15',
      lastForwardDate: '2026-11-20',
      lastReviewed: '2026-11-20'
    };
  });
  var obj = { bank: bank, domains: [{ id: '1', weight: 1 }], passMark: { percent: 70 } };
  var base = re.readiness(srs, [], obj, now);
  assert.strictEqual(base.D['1'], 50);

  var recent = [
    {
      at: msAt('2026-11-20'),
      mode: 'exam',
      perDomain: { 1: { c: 9, t: 10 } }
    }
  ];
  var blended = re.readiness(srs, recent, obj, now);
  assert.ok(Math.abs(blended.D['1'] - 62) < 0.1, 'D=' + blended.D['1']);

  var old = [
    {
      at: msAt('2026-10-01'),
      mode: 'exam',
      perDomain: { 1: { c: 10, t: 10 } }
    }
  ];
  assert.strictEqual(re.readiness(srs, old, obj, now).D['1'], base.D['1']);

  var practice = [
    {
      at: msAt('2026-11-20'),
      mode: 'comparison',
      perDomain: { 1: { c: 10, t: 10 } }
    }
  ];
  assert.strictEqual(re.readiness(srs, practice, obj, now).D['1'], base.D['1']);
});

test('estimate flag: 1 vs 2 passing exam runs; future runs ignored', function () {
  var obj = { bank: buildBank(5, '1'), domains: [{ id: '1', weight: 1 }], passMark: { percent: 70 } };
  var now = msAt('2026-12-01');
  var pass70 = { at: now, mode: 'exam', percent: 72 };
  var pass68 = { at: now, mode: 'exam', percent: 68 };
  var futurePass = { at: msAt('2027-01-01'), mode: 'exam', percent: 99 };

  assert.strictEqual(re.readiness({ items: {}, mastered: {} }, [pass70], obj, now).estimate, true);
  assert.strictEqual(re.readiness({ items: {}, mastered: {} }, [pass70, pass70], obj, now).estimate, false);
  assert.strictEqual(re.readiness({ items: {}, mastered: {} }, [pass70, pass68], obj, now).estimate, true);
  assert.strictEqual(re.readiness({ items: {}, mastered: {} }, [pass70, futurePass], obj, now).estimate, true);
  var badDate = { at: 'not-a-date', mode: 'exam', percent: 99 };
  assert.strictEqual(re.readiness({ items: {}, mastered: {} }, [badDate, badDate], obj, now).estimate, true);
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
  assert.strictEqual(re.readiness({}, [scaledOnly, scaledOnly], obj, now).estimate, false);
});

test('inflated c>t in perDomain does not clear estimate without explicit percent', function () {
  var now = msAt('2026-12-01');
  var obj = { bank: buildBank(1, '1'), domains: [{ id: '1', weight: 1 }], passMark: { percent: 70 } };
  var inflated = { at: now, mode: 'exam', perDomain: { 1: { c: 99, t: 10 } } };
  assert.strictEqual(re.readiness({ items: {}, mastered: {} }, [inflated], obj, now).estimate, true);
  assert.strictEqual(re.readiness({ items: {}, mastered: {} }, [inflated, inflated], obj, now).estimate, false);
});

test('exam per-domain counts clamped to 0..t', function () {
  var now = msAt('2026-12-01');
  var bank = buildBank(1, '1', 'clamp');
  var srs = {
    items: {
      'clamp-q0': { step: 2, phase: 'ladder', due: '2026-12-15', lastForwardDate: '2026-12-01' }
    },
    mastered: {}
  };
  var obj = { bank: bank, domains: [{ id: '1', weight: 1 }], passMark: { percent: 70 } };
  var runs = [{ at: now, mode: 'exam', perDomain: { 1: { c: 99, t: 10 } } }];
  var out = re.readiness(srs, runs, obj, now);
  assert.strictEqual(out.D['1'], 51);
});

test('invalid domain weights fall back to equal split', function () {
  var now = msAt('2026-12-01');
  var bankA = buildBank(20, '1', 'wa');
  var bankB = buildBank(20, '2', 'wb');
  var srs = { items: Object.create(null), mastered: Object.create(null) };
  bankA.forEach(function (q) {
    srs.mastered[q.id] = true;
  });
  bankB.forEach(function (q, idx) {
    if (idx < 8) srs.mastered[q.id] = true;
  });
  var obj = {
    bank: bankA.concat(bankB),
    domains: [
      { id: '1', weight: -1 },
      { id: '2', weight: Infinity }
    ],
    passMark: { percent: 70 }
  };
  var fair = re.readiness(srs, [], twoDomainObjectives(bankA, bankB, 0.5, 0.5), now);
  var badW = re.readiness(srs, [], obj, now);
  assert.strictEqual(badW.R, fair.R);
  assert.deepStrictEqual(badW.D, fair.D);
});

test('bank rows without domainId are ignored', function () {
  var now = msAt('2026-12-01');
  var obj = {
    bank: [
      { id: 'nodom', domainId: undefined },
      { id: 'ok', domainId: '1' }
    ],
    domains: [{ id: '1', weight: 1 }],
    passMark: { percent: 70 }
  };
  var srs = {
    items: { ok: { step: 2, phase: 'ladder', due: '2026-12-10', lastForwardDate: '2026-12-01' } },
    mastered: {}
  };
  var out = re.readiness(srs, [], obj, now);
  assert.strictEqual(out.R, 30);
  assert.strictEqual(out.D['1'], 30);
  assert.strictEqual(out.D['undefined'], undefined);
});

test('XP and extra gamification fields do not change R', function () {
  var now = msAt('2026-12-01');
  var bank = buildBank(10, '1', 'xp');
  var baseSrs = {
    items: { 'xp-q0': { step: 2, phase: 'ladder', due: '2026-12-10', lastForwardDate: '2026-12-01' } },
    mastered: {}
  };
  var junkSrs = {
    items: {
      'xp-q0': {
        step: 2,
        phase: 'ladder',
        due: '2026-12-10',
        lastForwardDate: '2026-12-01',
        rev: 99999,
        lastReviewed: '2026-12-01'
      }
    },
    mastered: {},
    xp: 99999,
    streak: 400
  };
  var obj = { bank: bank, domains: [{ id: '1', weight: 1 }], passMark: { percent: 70 } };
  var a = re.readiness(baseSrs, [], obj, now);
  var b = re.readiness(junkSrs, [], obj, now);
  assert.strictEqual(a.R, b.R);
  assert.deepStrictEqual(a.D, b.D);
});

test('readiness catalog az900 weights produce nonzero headline R', function () {
  var vm = require('vm');
  var fs = require('fs');
  var src = fs.readFileSync(path.join(ROOT, 'readiness-catalog.js'), 'utf8');
  var ctx = { window: {} };
  vm.runInNewContext(src, ctx);
  var cat = ctx.window.CLOUDCRAM_READINESS_CATALOG.az900;
  assert.ok(cat && cat.domains.length >= 2);
  var wSum = cat.domains.reduce(function (s, d) {
    return s + Number(d.weight);
  }, 0);
  assert.ok(wSum > 0.99 && wSum < 1.01);
  var srs = { items: Object.create(null), mastered: Object.create(null) };
  cat.bank.slice(0, 40).forEach(function (row) {
    srs.mastered[row.id] = true;
  });
  var obj = { bank: cat.bank, domains: cat.domains, passMark: cat.passMark };
  assert.ok(re.readiness(srs, [], obj, msAt('2026-06-01')).R > 0);
});

test('ladder step 2 on one item yields 30% R (real srs shape after first due correct)', function () {
  var now = msAt('2026-12-01');
  var bank = buildBank(1, '1', 'one');
  var obj = { bank: bank, domains: [{ id: '1', weight: 1 }], passMark: { percent: 70 } };
  var srs = {
    items: {
      'one-q0': { step: 2, phase: 'ladder', due: '2026-12-04', lastForwardDate: '2026-12-01', lastReviewed: '2026-12-01' }
    },
    mastered: {}
  };
  assert.strictEqual(re.readiness(srs, [], obj, now).R, 30);
});

Promise.all(pending)
  .then(function () {
    console.log('\n' + passed + '/' + tests + ' readiness-engine tests passed');
    if (passed !== tests) process.exit(1);
  })
  .catch(function (e) {
    console.error('FAIL (async)', e.message);
    process.exitCode = 1;
    console.log('\n' + passed + '/' + tests + ' readiness-engine tests passed');
    process.exit(1);
  });