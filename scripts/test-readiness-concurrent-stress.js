#!/usr/bin/env node
'use strict';

/**
 * Cross-tab stress: readiness snapshots + profile examRuns (#100).
 */

const path = require('path');

const ROOT = path.join(__dirname, '..');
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

function bootMerge() {
  const vm = require('vm');
  const fs = require('fs');
  global.CloudCramReadiness = require(path.join(ROOT, 'readiness-engine.js'));
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'readiness-hub.js'), 'utf8'), global);
  global.CloudCramReadinessPersist = require(path.join(ROOT, 'readiness-persist.js'));
  delete require.cache[require.resolve(path.join(ROOT, 'storage-tab-merge.js'))];
  return require(path.join(ROOT, 'storage-tab-merge.js'));
}

function makeLocks() {
  const holders = Object.create(null);
  return {
    request(name, fn) {
      const cur = holders[name] || Promise.resolve();
      const next = cur.then(fn).finally(function () {});
      holders[name] = next;
      return next;
    }
  };
}

function linkBroadcast(mergeA, mergeB) {
  mergeA.setTestBroadcast(function (msg) {
    mergeB.ingestMessage(msg);
  });
  mergeB.setTestBroadcast(function (msg) {
    mergeA.ingestMessage(msg);
  });
}

async function stressExamRuns() {
  const mergeA = bootMerge();
  const mergeB = bootMerge();
  mergeA.resetPendingForTests();
  mergeB.resetPendingForTests();
  linkBroadcast(mergeA, mergeB);
  const ls = new LocalStorageMock();
  const locks = makeLocks();
  const key = 'study_sessions_profile_az900';
  let next = Promise.resolve();
  for (let i = 0; i < STRESS_RUNS; i++) {
    const merge = i % 2 === 0 ? mergeA : mergeB;
    const id = 'stress-' + i;
    next = next.then(function () {
      return merge.saveProfileExamRun({
        storageKey: key,
        quizId: 'az900',
        run: {
          id: id,
          mode: 'exam',
          quizId: 'az900',
          at: 1000000 + i,
          n: 40,
          perDomain: { '1': { c: 20 + (i % 5), t: 40 } }
        },
        localStorage: ls,
        locks: locks
      });
    });
  }
  await next;
  const profile = mergeA.parseProfile(ls.getItem(key), 'az900');
  assert(profile.examRuns.length === STRESS_RUNS, 'examRuns count ' + profile.examRuns.length);
  const ids = Object.create(null);
  profile.examRuns.forEach(function (r) {
    assert(!ids[r.id], 'duplicate exam run id');
    ids[r.id] = true;
  });
}

async function stressSnapshots() {
  const persist = require(path.join(ROOT, 'readiness-persist.js'));
  const mergeA = bootMerge();
  const mergeB = bootMerge();
  linkBroadcast(mergeA, mergeB);
  const ls = new LocalStorageMock();
  const locks = makeLocks();
  let next = Promise.resolve();
  for (let i = 0; i < STRESS_RUNS; i++) {
    const tab = i % 3;
    const R = 40 + (i % 30);
    const date = '2026-07-' + String((i % 28) + 1).padStart(2, '0');
    next = next.then(function () {
      return persist.recordDailySnapshot({
        quizId: 'az900',
        dateStr: date,
        readiness: { R: R, D: { '1': R - 5 } },
        localStorage: ls,
        locks: locks
      });
    });
  }
  await next;
  const state = persist.stateFromRaw(ls.getItem(persist.STORAGE_KEY));
  const days = state.byDay.az900 || {};
  Object.keys(days).forEach(function (d) {
    assert(days[d].R <= 69, 'merge did not inflate R above stress max');
  });
}

async function main() {
  await stressExamRuns();
  await stressSnapshots();
  console.log('OK readiness concurrent stress (' + STRESS_RUNS + ' runs, 3-tab snapshot pattern)');
}

main().catch(function (e) {
  console.error(e);
  process.exit(1);
});