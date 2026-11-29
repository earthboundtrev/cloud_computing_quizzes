#!/usr/bin/env node
'use strict';

const path = require('path');

const srsPath = path.join(__dirname, '..', 'srs.js');

class LocalStorageMock {
  constructor(initial) {
    this.store = Object.assign(Object.create(null), initial || {});
  }
  getItem(k) {
    return Object.prototype.hasOwnProperty.call(this.store, k) ? this.store[k] : null;
  }
  setItem(k, v) {
    this.store[k] = String(v);
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'Assertion failed');
}

function loadSrs() {
  delete require.cache[require.resolve(srsPath)];
  return require(srsPath);
}

class SimpleLock {
  constructor() {
    this.queue = Promise.resolve();
  }
  request(_name, fn) {
    const run = this.queue.then(() => fn());
    this.queue = run.catch(() => {});
    return run;
  }
}

function knownQuizIds() {
  const o = Object.create(null);
  ['cissp', 'aws', 'azure', 'gcp', 'sec', 't1', 't2', 't3', 't4', 't5', 't6', 't7', 't8', 't9', 't10', 't11', 't12', 't13', 't14', 't15'].forEach(
    (id) => {
      o[id] = true;
    }
  );
  return o;
}

async function main() {
  const shared = new LocalStorageMock();
  const lock = new SimpleLock();
  const now = () => Date.parse('2026-11-05T15:00:00Z');
  const deps = { localStorage: shared, locks: lock, now: now, fetchRetired: false, knownQuizIds: knownQuizIds() };

  const tabA = loadSrs();
  tabA.setDeps(deps);

  const tabB = loadSrs();
  tabB.setDeps(deps);

  tabA.shutdownForTests();
  tabB.shutdownForTests();
  tabA.setDeps(deps);
  tabB.setDeps(deps);

  await tabA.ensureMigrated();
  await tabB.ensureMigrated();

  await Promise.all([
    tabA.recordResult('cissp', 'q-1', false, {}),
    tabB.recordResult('cissp', 'q-2', false, {})
  ]);

  const state = tabA.loadState();
  assert(state.items['cissp:q-1'] && state.items['cissp:q-2'], 'both tabs persisted');
  assert((state.items['cissp:q-1'].rev || 0) >= 1, 'rev on tab A item');

  shared.setItem(
    'cloudcram_srs_v1',
    JSON.stringify({
      v: 1,
      items: {
        'cissp:q-1': { step: 3, due: '2026-11-04', rev: 10, lastReviewed: '2026-11-01', phase: 'ladder' }
      },
      mastered: {}
    })
  );

  await tabA.importState(
    JSON.stringify({
      v: 1,
      items: {
        'cissp:q-1': { step: 2, due: '2026-11-03', rev: 5, lastReviewed: '2026-11-01', phase: 'ladder' }
      },
      mastered: {}
    })
  );

  const merged = tabA.loadState().items['cissp:q-1'];
  assert(merged.rev === 10, 'merge keeps higher rev across tabs');

  const interleaved = [];
  for (let i = 1; i <= 15; i++) {
    const tab = i % 2 ? tabA : tabB;
    interleaved.push(tab.recordResult('t' + i, 'q-x', false, {}));
  }
  await Promise.all(interleaved);

  const after = tabA.loadState().items;
  let found = 0;
  for (let i = 1; i <= 15; i++) {
    if (after['t' + i + ':q-x']) found++;
  }
  assert(found === 15, 'interleaved writers kept all 15 ids (' + found + '/15)');

  console.log('✓ SRS concurrent merge');
}

main().catch(function (e) {
  console.error('✗ SRS concurrent');
  console.error('  ' + e.message);
  process.exit(1);
});