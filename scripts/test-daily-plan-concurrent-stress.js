#!/usr/bin/env node
'use strict';

const path = require('path');
const ROOT = path.join(__dirname, '..');
const mergePath = path.join(ROOT, 'storage-tab-merge.js');
const STRESS_RUNS = Math.max(20, parseInt(process.env.STRESS_RUNS || '20', 10) || 20);

function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'assert failed');
}

class LocalStorageMock {
  constructor() {
    this.store = Object.create(null);
  }
  getItem(k) {
    return Object.prototype.hasOwnProperty.call(this.store, k) ? this.store[k] : null;
  }
  setItem(k, v) {
    this.store[k] = String(v);
  }
}

function boot() {
  require(path.join(ROOT, 'daily-plan-engine.js'));
  global.CloudCramReadinessPersist = require(path.join(ROOT, 'readiness-persist.js'));
}

function loadMerge() {
  boot();
  delete require.cache[require.resolve(mergePath)];
  return require(mergePath);
}

function makeSharedLocksMock() {
  let chain = Promise.resolve();
  return {
    request: function (_name, fn) {
      const run = chain.then(function () {
        return Promise.resolve(fn());
      });
      chain = run.catch(function () {});
      return run;
    }
  };
}

function linkRing(merges) {
  merges.forEach(function (m, i) {
    m.resetPendingForTests();
    m.setTestBroadcast(function (msg) {
      merges[(i + 1) % merges.length].ingestMessage(msg);
    });
  });
}

async function stressQuotaMetThreeTabs() {
  const persist = require(path.join(ROOT, 'readiness-persist.js'));
  for (let run = 0; run < STRESS_RUNS; run++) {
    const ls = new LocalStorageMock();
    const locks = makeSharedLocksMock();
    const merges = [loadMerge(), loadMerge(), loadMerge()];
    linkRing(merges);
    const dateStr = '2026-07-' + String((run % 27) + 1).padStart(2, '0');
    await persist.ensureQuotaDay({
      quizId: 'az900',
      dateStr: dateStr,
      total: 15,
      localStorage: ls,
      locks: locks
    });
    await Promise.all(
      merges.map(function () {
        return persist.markQuotaMet({
          quizId: 'az900',
          dateStr: dateStr,
          localStorage: ls,
          locks: locks
        });
      })
    );
    const st = persist.stateFromRaw(ls.getItem(persist.STORAGE_KEY));
    assert(st.quotaLog.az900[dateStr].met === true, 'met set');
    let metCount = 0;
    Object.keys(st.quotaLog.az900).forEach(function (d) {
      if (st.quotaLog.az900[d].met) metCount++;
    });
    assert(metCount >= 1, 'at least one met day');
  }
  console.log('OK quota met stress ' + STRESS_RUNS + ' x 3 tabs');
}

stressQuotaMetThreeTabs()
  .then(function () {
    process.exit(0);
  })
  .catch(function (e) {
    console.error(e);
    process.exit(1);
  });