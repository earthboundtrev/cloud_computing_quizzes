#!/usr/bin/env node
'use strict';

const path = require('path');

const srsPath = path.join(__dirname, '..', 'srs.js');

class ChromeStaleLocalStorage {
  constructor(initial) {
    this.live = Object.assign(Object.create(null), initial || {});
    this.committed = Object.assign(Object.create(null), this.live);
    this.stale = false;
  }
  getItem(k) {
    if (this.stale && Object.prototype.hasOwnProperty.call(this.committed, k)) {
      return this.committed[k];
    }
    return Object.prototype.hasOwnProperty.call(this.live, k) ? this.live[k] : null;
  }
  setItem(k, v) {
    if (Object.prototype.hasOwnProperty.call(this.live, k)) {
      this.committed[k] = this.live[k];
    }
    this.live[k] = String(v);
    this.stale = true;
    queueMicrotask(() => {
      this.committed[k] = this.live[k];
      this.stale = false;
    });
  }
}

class PerTabLock {
  request(_name, fn) {
    return Promise.resolve(fn());
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'Assertion failed');
}

function loadSrs() {
  delete require.cache[require.resolve(srsPath)];
  return require(srsPath);
}

function knownQuizIds() {
  const o = Object.create(null);
  for (let i = 1; i <= 60; i++) {
    o['cissp'] = true;
    o['t' + i] = true;
  }
  return o;
}

function wirePeerBroadcast(a, b) {
  a.setDeps({
    onSrsBroadcast: function (raw) {
      queueMicrotask(function () {
        if (b.handleBroadcastMessageForTests) {
          b.handleBroadcastMessageForTests({ kind: 'srs', raw: raw, writeSeq: 0 });
        } else {
          b.ingestPeerStorageValue(raw);
        }
      });
    }
  });
  b.setDeps({
    onSrsBroadcast: function (raw) {
      queueMicrotask(function () {
        if (a.handleBroadcastMessageForTests) {
          a.handleBroadcastMessageForTests({ kind: 'srs', raw: raw, writeSeq: 0 });
        } else {
          a.ingestPeerStorageValue(raw);
        }
      });
    }
  });
}

async function main() {
  const TRIALS = 100;
  let losses = 0;

  for (let trial = 0; trial < TRIALS; trial++) {
    const shared = new ChromeStaleLocalStorage();
    const lock = new PerTabLock();
    const now = () => Date.parse('2026-11-05T15:00:00Z');
    const baseDeps = {
      localStorage: shared,
      locks: lock,
      now: now,
      fetchRetired: false,
      knownQuizIds: knownQuizIds()
    };

    const tabA = loadSrs();
    const tabB = loadSrs();
    tabA.shutdownForTests();
    tabB.shutdownForTests();
    tabA.setDeps(baseDeps);
    tabB.setDeps(baseDeps);
    wirePeerBroadcast(tabA, tabB);

    await tabA.ensureMigrated();

    const idA = 'a-' + trial;
    const idB = 'b-' + trial;
    await Promise.all([
      tabA.recordResult('cissp', idA, false, {}),
      tabB.recordResult('cissp', idB, false, {})
    ]);

    const st = tabA.loadState();
    if (!st.items['cissp:' + idA] || !st.items['cissp:' + idB]) {
      losses++;
    }
  }

  assert(losses === 0, '0 ms dual-writer stress: ' + losses + ' losses in ' + TRIALS + ' trials');
  console.log('✓ SRS concurrent stress ' + TRIALS + ' trials, 0 losses');
}

main().catch(function (e) {
  console.error('✗ SRS concurrent stress');
  console.error('  ' + e.message);
  process.exit(1);
});