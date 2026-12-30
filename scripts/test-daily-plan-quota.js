#!/usr/bin/env node
'use strict';

const path = require('path');
const assert = require('assert');

const ROOT = path.join(__dirname, '..');
require(path.join(ROOT, 'daily-plan-engine.js'));
const persist = require(path.join(ROOT, 'readiness-persist.js'));
const registry = require(path.join(ROOT, 'storage-keys.js'));

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    const r = fn();
    if (r && typeof r.then === 'function') {
      return r
        .then(function () {
          console.log('✓ ' + name);
          passed++;
        })
        .catch(function (e) {
          console.error('✗ ' + name);
          console.error('  ' + e.message);
          failed++;
        });
    }
    console.log('✓ ' + name);
    passed++;
  } catch (e) {
    console.error('✗ ' + name);
    console.error('  ' + e.message);
    failed++;
  }
}

class LocalStorageMock {
  constructor() {
    this.store = Object.create(null);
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

function makeLocks() {
  let chain = Promise.resolve();
  return {
    request: function (_n, fn) {
      const run = chain.then(function () {
        return Promise.resolve(fn());
      });
      chain = run.catch(function () {});
      return run;
    }
  };
}

test('quotaLog prune keeps at most 120 days', function () {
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
    days[key] = { total: 10, met: false };
  }
  const pruned = persist.pruneQuotaLogQuiz(days);
  assert.strictEqual(Object.keys(pruned).length, persist.BY_DAY_MAX_DAYS);
});

test('freeze total on ensureQuotaDay #86', function () {
  const ls = new LocalStorageMock();
  const locks = makeLocks();
  return persist
    .ensureQuotaDay({ quizId: 'az900', dateStr: '2026-06-10', total: 10, localStorage: ls, locks: locks })
    .then(function () {
      return persist.ensureQuotaDay({
        quizId: 'az900',
        dateStr: '2026-06-10',
        total: 25,
        localStorage: ls,
        locks: locks
      });
    })
    .then(function () {
      const st = persist.stateFromRaw(ls.getItem(persist.STORAGE_KEY));
      assert.strictEqual(st.quotaLog.az900['2026-06-10'].total, 10);
    });
});

test('markQuotaMet once', function () {
  const ls = new LocalStorageMock();
  const locks = makeLocks();
  return persist
    .ensureQuotaDay({ quizId: 'az900', dateStr: '2026-06-11', total: 15, localStorage: ls, locks: locks })
    .then(function () {
      return persist.markQuotaMet({
        quizId: 'az900',
        dateStr: '2026-06-11',
        localStorage: ls,
        locks: locks
      });
    })
    .then(function (r1) {
      assert.strictEqual(r1.met, true);
      return persist.markQuotaMet({
        quizId: 'az900',
        dateStr: '2026-06-11',
        localStorage: ls,
        locks: locks
      });
    })
    .then(function (r2) {
      assert.strictEqual(r2.met, false);
    });
});

test('mergeQuotaCell met OR', function () {
  const m = persist.mergeQuotaCell({ total: 15, met: false }, { total: 15, met: true });
  assert.strictEqual(m.met, true);
});

test('readiness registry export delete includes quotaLog container', function () {
  const launch = require(path.join(ROOT, 'daily-plan-launch.js'));
  const sessionKey = launch.SESSION_KEY;
  assert.ok(registry.isRegisteredKey(sessionKey));
  assert.ok(!registry.shouldKeepOnUpdate(sessionKey));
  assert.ok(registry.shouldDeleteOnDelete(sessionKey));
  const ls = new LocalStorageMock();
  const st = persist.defaultState();
  st.quotaLog.az900 = { '2026-06-12': { total: 10, met: false } };
  ls.setItem(persist.STORAGE_KEY, JSON.stringify(st));
  const exp = registry.collectExportableLocalStorage(ls);
  assert.ok(Object.prototype.hasOwnProperty.call(exp, persist.STORAGE_KEY));
  const parsed = JSON.parse(exp[persist.STORAGE_KEY]);
  assert.ok(parsed.quotaLog && parsed.quotaLog.az900);
  registry.clearLocalStorageForDelete(ls);
  assert.strictEqual(ls.getItem(persist.STORAGE_KEY), null);
});

Promise.resolve()
  .then(function () {
    return new Promise(function (resolve) {
      setTimeout(resolve, 50);
    });
  })
  .then(function () {
    console.log('\n' + passed + ' passed, ' + failed + ' failed');
    process.exit(failed > 0 ? 1 : 0);
  });