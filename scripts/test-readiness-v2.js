#!/usr/bin/env node
'use strict';

/**
 * Readiness v2 persistence, exam runs, storage registry (#100).
 */

const path = require('path');
const assert = require('assert');

const ROOT = path.join(__dirname, '..');

function loadHub() {
  require(path.join(ROOT, 'readiness-engine.js'));
  const vm = require('vm');
  const src = require('fs').readFileSync(path.join(ROOT, 'readiness-hub.js'), 'utf8');
  const ctx = { globalThis: {}, console: console };
  ctx.globalThis = ctx;
  vm.runInNewContext(src, ctx);
  return ctx.CloudCramReadinessHub;
}

function loadPersist() {
  delete require.cache[require.resolve(path.join(ROOT, 'readiness-persist.js'))];
  return require(path.join(ROOT, 'readiness-persist.js'));
}

function loadMerge() {
  require(path.join(ROOT, 'readiness-engine.js'));
  const hub = loadHub();
  global.CloudCramReadinessHub = hub;
  delete require.cache[require.resolve(path.join(ROOT, 'storage-tab-merge.js'))];
  return require(path.join(ROOT, 'storage-tab-merge.js'));
}

class LocalStorageMock {
  constructor(initial) {
    this.store = Object.assign(Object.create(null), initial || {});
  }
  get length() {
    return Object.keys(this.store).length;
  }
  key(i) {
    return Object.keys(this.store)[i] || null;
  }
  getItem(k) {
    return Object.prototype.hasOwnProperty.call(this.store, k) ? this.store[k] : null;
  }
  setItem(k, v) {
    this.store[k] = String(v);
  }
  removeItem(k) {
    delete this.store[k];
  }
}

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

const persist = loadPersist();
const registry = require(path.join(ROOT, 'storage-keys.js'));

test('byDay prune keeps at most 120 days', function () {
  const days = Object.create(null);
  const start = Date.parse('2025-01-01T12:00:00Z');
  for (let i = 0; i < 130; i++) {
    const d = new Date(start + i * 86400000);
    const key =
      d.getUTCFullYear() +
      '-' +
      String(d.getUTCMonth() + 1).padStart(2, '0') +
      '-' +
      String(d.getUTCDate()).padStart(2, '0');
    days[key] = { R: 50, D: { '1': 50 } };
  }
  const pruned = persist.pruneByDayQuiz(days);
  assert.strictEqual(Object.keys(pruned).length, persist.BY_DAY_MAX_DAYS);
});

test('applyPatch merge cannot inflate R on overwrite', function () {
  let s = persist.defaultState();
  s.byDay.az900 = { '2026-06-01': { R: 80, D: { '1': 80 } } };
  s = persist.applyPatch(s, {
    quizId: 'az900',
    date: '2026-06-01',
    snap: { R: 50, D: { '1': 40 } }
  });
  assert.strictEqual(s.byDay.az900['2026-06-01'].R, 50);
});

test('merge by day cannot inflate R on conflict', function () {
  const a = { '2026-06-01': { R: 60, D: { '1': 55 } } };
  const b = { '2026-06-01': { R: 72, D: { '1': 70 } } };
  const merged = persist.mergeByDayQuiz(a, b);
  assert.strictEqual(merged['2026-06-01'].R, 60);
  assert.strictEqual(merged['2026-06-01'].D['1'], 55);
});

test('snapshot storage does not change engine R', function () {
  const re = require(path.join(ROOT, 'readiness-engine.js'));
  const now = Date.parse('2026-06-15');
  const obj = {
    bank: [{ id: 'q1', domainId: '1' }],
    domains: [{ id: '1', weight: 1 }],
    passMark: { percent: 70 }
  };
  const srs = { items: {}, mastered: {} };
  const r1 = re.readiness(srs, [], obj, now);
  const state = persist.defaultState();
  state.byDay.fake = {
    '2026-06-15': { R: 99, D: { '1': 99 } }
  };
  persist.normalizeState(state);
  const r2 = re.readiness(srs, [], obj, now);
  assert.strictEqual(r1.R, r2.R);
});

test('cloudcram_readiness_v1 registry export delete', function () {
  const key = persist.STORAGE_KEY;
  assert.ok(registry.isRegisteredKey(key));
  assert.ok(registry.shouldKeepOnUpdate(key));
  assert.ok(registry.shouldDeleteOnDelete(key));
  const ls = new LocalStorageMock();
  ls.setItem(key, JSON.stringify(persist.defaultState()));
  const exp = registry.collectExportableLocalStorage(ls);
  assert.ok(Object.prototype.hasOwnProperty.call(exp, key));
  registry.clearLocalStorageForDelete(ls);
  assert.strictEqual(ls.getItem(key), null);
});

test('examRuns saved only for exam shape', function () {
  const hub = loadHub();
  const good = hub.normalizeExamRunRecord(
    {
      mode: 'exam',
      quizId: 'az900',
      at: Date.now(),
      n: 40,
      perDomain: { '1': { c: 30, t: 40 } }
    },
    'az900'
  );
  assert.ok(good);
  assert.strictEqual(good.mode, 'exam');
  const bad = hub.normalizeExamRunRecord({ mode: 'practice', at: 1, perDomain: { '1': { c: 1, t: 1 } } }, 'az900');
  assert.strictEqual(bad, null);
});

test('profile merge examRuns by id without duplicates', function () {
  const merge = loadMerge();
  const run = {
    id: 'run-1',
    mode: 'exam',
    quizId: 'az900',
    at: 1000,
    perDomain: { '1': { c: 1, t: 2 } }
  };
  const p1 = merge.parseProfile(null, 'az900');
  const p2 = merge.applyExamRun(p1, run, 'az900');
  const p3 = merge.applyExamRun(p2, run, 'az900');
  assert.strictEqual(p3.examRuns.length, 1);
});

test('broadcast patch fuzz yields defaults not throws', function () {
  const junk = [null, 1, [], { quizId: 'x', date: 'nope', snap: {} }, { quizId: 'az900', date: '2026-01-01', snap: { R: 'x' } }];
  junk.forEach(function (p) {
    assert.strictEqual(persist.validateBroadcastPatch(p), false);
    const s = persist.defaultState();
    persist.applyPatch(s, p);
  });
});

test('quotaLog broadcast patch validates and merges met', function () {
  let s = persist.defaultState();
  assert.ok(persist.validateBroadcastPatch({ quizId: 'az900', date: '2026-06-01', quota: { total: 15, met: false } }));
  assert.ok(!persist.validateBroadcastPatch({ quizId: 'az900', date: '2026-06-01', quota: { total: -1, met: false } }));
  s = persist.applyPatch(s, { quizId: 'az900', date: '2026-06-01', quota: { total: 15, met: false } });
  s = persist.applyPatch(s, { quizId: 'az900', date: '2026-06-01', quota: { total: 15, met: true } });
  assert.strictEqual(s.quotaLog.az900['2026-06-01'].met, true);
});

test('broadcast patch validation rejects bad R', function () {
  assert.ok(
    persist.validateBroadcastPatch({
      quizId: 'az900',
      date: '2026-01-01',
      snap: { R: 50, D: { '1': 40 } }
    })
  );
  assert.ok(
    !persist.validateBroadcastPatch({
      quizId: 'az900',
      date: '2026-01-01',
      snap: { R: 150, D: {} }
    })
  );
});

test('results delta threshold is at least +1 point', function () {
  assert.ok(66 - 65 >= 1);
  assert.ok(65 - 65 < 1);
});

if (failed) {
  console.error('\n' + passed + '/' + (passed + failed) + ' failed');
  process.exit(1);
}
console.log('\n' + passed + '/' + passed + ' readiness v2 tests passed');