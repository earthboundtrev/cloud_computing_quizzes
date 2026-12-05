#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const engine = fs.readFileSync(path.join(ROOT, 'quiz-engine.js'), 'utf8');
const srsPath = path.join(ROOT, 'srs.js');

function assert(cond, msg) {
  if (!cond) {
    console.error('✗', msg);
    process.exit(1);
  }
}

assert(/engineBootstrapped/.test(engine), 'quiz-engine must guard against double bootstrap');
assert(/RETIRED_BOOT_TIMEOUT_MS/.test(engine), 'quiz-engine must time out retired-id boot');
assert(/isRetiredMapReady/.test(fs.readFileSync(srsPath, 'utf8')), 'srs must expose isRetiredMapReady');
assert(/skip prune|isRetiredMapReady/.test(engine), 'quiz-engine must skip prune when retired map not ready');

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

function loadSrs(deps) {
  delete require.cache[require.resolve(srsPath)];
  const srs = require(srsPath);
  srs.shutdownForTests();
  srs.setDeps(deps);
  return srs;
}

(async function () {
  const shared = new LocalStorageMock();
  let fetchCalls = 0;
  global.fetch = function () {
    fetchCalls++;
    return new Promise(function () {});
  };
  const srs = loadSrs({
    localStorage: shared,
    fetchRetired: true,
    retiredFetchTimeoutMs: 40
  });
  const t0 = Date.now();
  const ready = await srs.fetchRetiredIdsIfNeeded();
  const elapsed = Date.now() - t0;
  assert(!ready, 'slow fetch should time out without ready map');
  assert(elapsed < 1500, 'fetchRetiredIdsIfNeeded should not hang beyond timeout');
  assert(fetchCalls >= 1, 'fetch should be attempted');

  global.fetch = function () {
    return Promise.reject(new Error('fail'));
  };
  const srs2 = loadSrs({
    localStorage: new LocalStorageMock(),
    fetchRetired: true,
    retiredFetchTimeoutMs: 30
  });
  const ready2 = await srs2.fetchRetiredIdsIfNeeded();
  assert(!ready2 && !srs2.isRetiredMapReady(), 'failed fetch leaves map not ready');

  srs.shutdownForTests();
  srs2.shutdownForTests();
  console.log('✓ quiz-engine retired boot guards + runtime fetch behavior');
  process.exit(0);
})().catch(function (e) {
  console.error(e);
  process.exit(1);
});