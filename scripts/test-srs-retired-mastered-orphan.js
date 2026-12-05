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

function loadSrs(deps) {
  delete require.cache[require.resolve(srsPath)];
  const srs = require(srsPath);
  srs.setDeps(deps);
  return srs;
}

const map = {
  retired: Object.create(null),
  replace: { 'genai-ramp-022': 'genai-main-0036' }
};

const shared = new LocalStorageMock();
const stateKey = 'cloudcram_srs_v1';
shared.setItem(
  stateKey,
  JSON.stringify({
    items: {
      'aws_genai:genai-main-0036': { rev: 2, step: 1, due: '2026-12-02', phase: 'ladder' }
    },
    mastered: {
      'aws_genai:genai-ramp-022': true,
      'aws_genai:genai-main-0036': true
    },
    tombstones: Object.create(null)
  })
);

const srs = loadSrs({ localStorage: shared, retiredMap: map, fetchRetired: false });
const st = srs.loadState();
srs.applyRetiredMap(st);
srs.persistState(st);

const after = JSON.parse(shared.getItem(stateKey));
if (after.mastered['aws_genai:genai-ramp-022']) {
  console.error('Orphan mastered key for replaced id must be removed');
  process.exit(1);
}
console.log('✓ SRS mastered orphan cleanup after replace map');