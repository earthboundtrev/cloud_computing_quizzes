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
  srs.shutdownForTests();
  srs.setDeps(deps);
  return srs;
}

const shared = new LocalStorageMock();
const stateKey = 'cloudcram_srs_v1';
const map = {
  retired: Object.create(null),
  replace: { 'genai-main-old': 'genai-main-new' }
};

shared.setItem(
  stateKey,
  JSON.stringify({
    items: {
      'aws_genai:genai-main-old': { rev: 4, step: 2, due: '2026-12-01', phase: 'ladder' },
      'aws_genai:genai-main-new': { rev: 1, step: 1, due: '2026-12-02', phase: 'ladder' }
    },
    mastered: { 'aws_genai:genai-main-old': true },
    tombstones: Object.create(null)
  })
);

const srs = loadSrs({ localStorage: shared, retiredMap: map, fetchRetired: false });
const st = srs.loadState();
srs.applyRetiredMap(st);
srs.persistState(st);

const after = JSON.parse(shared.getItem(stateKey));
const destIt = after.items['aws_genai:genai-main-new'];
if ((destIt.rev || 0) !== 5) {
  console.error('Incoming higher rev should win on replace (rev bumps +1 when promoting migrated mastered)');
  process.exit(1);
}
if (destIt.phase !== 'mastered_check') {
  console.error('Migrated mastered destination should promote off ladder');
  process.exit(1);
}
if (!after.mastered['aws_genai:genai-main-new']) {
  console.error('Mastered should copy when incoming rev wins');
  process.exit(1);
}
if (after.items['aws_genai:genai-main-old']) {
  console.error('Old key should be removed');
  process.exit(1);
}
console.log('✓ SRS replace branch mastered + tombstone');