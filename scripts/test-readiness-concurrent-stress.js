#!/usr/bin/env node
'use strict';

/**
 * Cross-tab stress: readiness snapshots + profile examRuns (#100).
 */

const path = require('path');
const vm = require('vm');
const fs = require('fs');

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

function bootReadiness() {
  global.CloudCramReadiness = require(path.join(ROOT, 'readiness-engine.js'));
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'readiness-hub.js'), 'utf8'), global);
  global.CloudCramReadinessPersist = require(path.join(ROOT, 'readiness-persist.js'));
}

function loadMerge() {
  bootReadiness();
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
      chain = run.catch(function () {
        return undefined;
      });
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

async function stressExamRunsThreeTabs() {
  const key = 'study_sessions_profile_az900';
  let pass = 0;
  for (let run = 0; run < STRESS_RUNS; run++) {
    const ls = new LocalStorageMock();
    const locks = makeSharedLocksMock();
    const merges = [loadMerge(), loadMerge(), loadMerge()];
    linkRing(merges);
    await Promise.all(
      merges.map(function (merge, t) {
        return merge.saveProfileExamRun({
          storageKey: key,
          quizId: 'az900',
          run: {
            id: 'run-' + run + '-tab' + t,
            mode: 'exam',
            quizId: 'az900',
            at: 2000000 + run * 10 + t,
            n: 40,
            perDomain: { '1': { c: 28 + t, t: 40 } }
          },
          localStorage: ls,
          locks: locks
        });
      })
    );
    const fresh = loadMerge();
    const profile = fresh.parseProfile(ls.getItem(key), 'az900');
    assert(profile.examRuns.length === 3, 'run ' + run + ' expected 3 examRuns got ' + profile.examRuns.length);
    const ids = Object.create(null);
    profile.examRuns.forEach(function (r) {
      assert(!ids[r.id], 'duplicate id');
      ids[r.id] = true;
    });
    pass++;
  }
  return pass;
}

async function stressSnapshotsThreeTabs() {
  const persistPath = path.join(ROOT, 'readiness-persist.js');
  let pass = 0;
  for (let run = 0; run < STRESS_RUNS; run++) {
    const ls = new LocalStorageMock();
    const locks = makeSharedLocksMock();
    const merges = [loadMerge(), loadMerge(), loadMerge()];
    linkRing(merges);
    delete require.cache[require.resolve(persistPath)];
    const persist = require(persistPath);
    const date = '2026-08-' + String((run % 28) + 1).padStart(2, '0');
    await Promise.all(
      [0, 1, 2].map(function (t) {
        return persist.recordDailySnapshot({
          quizId: 'az900',
          dateStr: date,
          readiness: { R: 40 + t + (run % 5), D: { '1': 35 + t } },
          localStorage: ls,
          locks: locks
        });
      })
    );
    delete require.cache[require.resolve(persistPath)];
    const fresh = require(persistPath);
    const state = fresh.stateFromRaw(ls.getItem(fresh.STORAGE_KEY));
    const cell = state.byDay.az900 && state.byDay.az900[date];
    assert(cell, 'run ' + run + ' missing snapshot');
    assert(cell.R <= 44, 'run ' + run + ' inflated R ' + cell.R);
    pass++;
  }
  return pass;
}

async function main() {
  const e = await stressExamRunsThreeTabs();
  console.log('OK stress 3-tab examRuns ' + e + '/' + STRESS_RUNS);
  const s = await stressSnapshotsThreeTabs();
  console.log('OK stress 3-tab readiness snapshots ' + s + '/' + STRESS_RUNS);
}

main().catch(function (err) {
  console.error(err);
  process.exit(1);
});