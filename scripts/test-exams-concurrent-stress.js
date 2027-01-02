#!/usr/bin/env node
'use strict';

/**
 * Cross-tab stress: exam targets keyed merge (#97).
 */

const path = require('path');

const ROOT = path.join(__dirname, '..');
const mergePath = path.join(ROOT, 'storage-tab-merge.js');

function futureLocalYmd(daysAhead) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + daysAhead);
  return (
    d.getFullYear() +
    '-' +
    String(d.getMonth() + 1).padStart(2, '0') +
    '-' +
    String(d.getDate()).padStart(2, '0')
  );
}

const EXAM_FUTURE_A = futureLocalYmd(180);
const EXAM_FUTURE_B = futureLocalYmd(200);
const EXAM_FUTURE_C = futureLocalYmd(210);
const EXAM_FUTURE_D = futureLocalYmd(230);
const EXAM_FUTURE_E = futureLocalYmd(250);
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

function loadPersist() {
  delete require.cache[require.resolve(path.join(ROOT, 'exams-persist.js'))];
  return require(path.join(ROOT, 'exams-persist.js'));
}

function loadMerge() {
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

function silenceBroadcast() {
  const merge = loadMerge();
  merge.resetPendingForTests();
  merge.setTestBroadcast(function () {});
}

async function stressParallelThreeWrites() {
  const persist = loadPersist();
  const key = persist.STORAGE_KEY;
  let pass = 0;
  for (let run = 0; run < STRESS_RUNS; run++) {
    silenceBroadcast();
    const ls = new LocalStorageMock();
    const locks = makeSharedLocksMock();
    const dates = [EXAM_FUTURE_A, EXAM_FUTURE_B, EXAM_FUTURE_C];
    await Promise.all(
      dates.map(function (dateYmd, t) {
        return persist.setExamTarget({
          quizId: 'az900',
          dateYmd: dateYmd,
          targetPct: 70 + t,
          setAt: '2026-06-0' + String(t + 1),
          localStorage: ls,
          locks
        });
      })
    );
    const state = persist.stateFromRaw(ls.getItem(key));
    const active = persist.getActiveRecord(state, 'az900');
    assert(active && active.date === EXAM_FUTURE_C, 'run ' + run + ' latest setAt must win, got ' + (active && active.date));
    pass++;
  }
  return pass;
}

async function stressTombstoneBeatsStale() {
  const persist = loadPersist();
  const key = persist.STORAGE_KEY;
  let pass = 0;
  for (let run = 0; run < STRESS_RUNS; run++) {
    silenceBroadcast();
    const ls = new LocalStorageMock();
    const locks = makeSharedLocksMock();
    await persist.setExamTarget({
      quizId: 'oci',
      dateYmd: EXAM_FUTURE_D,
      targetPct: 68,
      setAt: '2026-01-01',
      localStorage: ls,
      locks
    });
    await persist.clearExamTarget({
      quizId: 'oci',
      setAt: '2026-01-03',
      localStorage: ls,
      locks
    });
    await persist.setExamTarget({
      quizId: 'oci',
      dateYmd: EXAM_FUTURE_E,
      targetPct: 68,
      setAt: '2026-01-02',
      localStorage: ls,
      locks
    });
    const state = persist.stateFromRaw(ls.getItem(key));
    assert(persist.getActiveRecord(state, 'oci') === null, 'tombstone run ' + run);
    pass++;
  }
  return pass;
}

(async function main() {
  const a = await stressParallelThreeWrites();
  console.log('OK stress 3-way parallel exam targets ' + a + '/' + STRESS_RUNS);
  const b = await stressTombstoneBeatsStale();
  console.log('OK stress tombstone beats stale ' + b + '/' + STRESS_RUNS);
  if (typeof process !== 'undefined' && process.exit) process.exit(0);
})().catch(function (e) {
  console.error(e);
  process.exit(1);
});