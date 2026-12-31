#!/usr/bin/env node
'use strict';

const path = require('path');
const assert = require('assert');

const ROOT = path.join(__dirname, '..');
const launch = require(path.join(ROOT, 'daily-plan-launch.js'));

class SessionStorageMock {
  constructor() {
    this.store = Object.create(null);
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

const validPlan = {
  quizId: 'az900',
  phase: 'push',
  planTotal: 12,
  split: { reviews: 2, byDomain: { '1': 5, '2': 5 } }
};

test('validatePlanSession accepts good payload', function () {
  const v = launch.validatePlanSession(
    {
      quizId: 'az900',
      phase: 'push',
      total: 12,
      split: { reviews: 2, byDomain: { '1': 5 } },
      taper: false,
      at: 1
    },
    'az900'
  );
  assert.ok(v);
  assert.strictEqual(v.quizId, 'az900');
});

test('validatePlanSession rejects prototype domain key', function () {
  assert.strictEqual(
    launch.validatePlanSession(
      {
        quizId: 'az900',
        phase: 'push',
        total: 5,
        split: { reviews: 0, byDomain: { prototype: 5 } },
        taper: false,
        at: 1
      },
      null
    ),
    null
  );
});

test('stash and peek round-trip', function () {
  const ss = new SessionStorageMock();
  global.sessionStorage = ss;
  assert.ok(launch.stash(validPlan));
  const peeked = launch.peek('az900');
  assert.ok(peeked);
  assert.strictEqual(peeked.total, 12);
  delete global.sessionStorage;
});

test('peek rejects wrong quizId', function () {
  const ss = new SessionStorageMock();
  global.sessionStorage = ss;
  launch.stash(validPlan);
  assert.strictEqual(launch.peek('cissp'), null);
  assert.strictEqual(ss.getItem(launch.SESSION_KEY), null);
  delete global.sessionStorage;
});

test('oversized JSON rejected on stash', function () {
  const ss = new SessionStorageMock();
  global.sessionStorage = ss;
  const huge = Object.create(null);
  for (let i = 0; i < 4000; i++) {
    huge[String(i)] = 99;
  }
  const bad = {
    quizId: 'az900',
    phase: 'push',
    planTotal: 400,
    split: { reviews: 0, byDomain: huge }
  };
  assert.strictEqual(launch.stash(bad), false);
  delete global.sessionStorage;
});

test('registered session key deleted with clearLocalStorageForDelete path', function () {
  const registry = require(path.join(ROOT, 'storage-keys.js'));
  assert.ok(registry.shouldDeleteOnDelete(launch.SESSION_KEY));
});

if (failed) {
  console.error('\n' + passed + ' passed, ' + failed + ' failed');
  process.exit(1);
}
console.log('\n' + passed + ' passed, 0 failed');