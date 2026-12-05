#!/usr/bin/env node
'use strict';

/**
 * Real sync path: mergeItems then applyRetiredMap.
 * Retired genai-ramp-022 mastered must not survive beside genai-main-0036.
 * Check-pass tombstones are separate (see test-gamification.js).
 */
const path = require('path');
const srsPath = path.join(__dirname, '..', 'srs.js');

function loadSrs() {
  delete require.cache[require.resolve(srsPath)];
  const srs = require(srsPath);
  srs.shutdownForTests();
  srs.setDeps({ fetchRetired: false });
  return srs;
}

const srs = loadSrs();
const map = srs.loadRetiredMapFromData({ 'genai-ramp-022': 'genai-main-0036' });
srs.setDeps({ retiredMap: map, fetchRetired: false });

function mergeThenRetired(local, incoming) {
  let merged = srs.mergeItems(local, incoming);
  srs.applyRetiredMap(merged);
  return merged;
}

const local = {
  items: Object.create(null),
  mastered: Object.create(null),
  tombstones: Object.create(null),
  writeSeq: 2
};
local.items['aws_genai:genai-main-0036'] = {
  rev: 6,
  step: 4,
  due: '2026-12-10',
  phase: 'mastered_check'
};
local.mastered['aws_genai:genai-main-0036'] = true;
local.tombstones['aws_genai:genai-ramp-022'] = 12;

const incoming = {
  items: Object.create(null),
  mastered: Object.create(null),
  tombstones: Object.create(null),
  writeSeq: 1
};
incoming.items['aws_genai:genai-ramp-022'] = {
  rev: 3,
  step: 2,
  due: '2025-11-01',
  phase: 'mastered_check'
};
incoming.mastered['aws_genai:genai-ramp-022'] = true;
incoming.mastered['aws_genai:genai-main-0036'] = true;

const merged = mergeThenRetired(local, incoming);

if (merged.mastered['aws_genai:genai-ramp-022']) {
  console.error('Retired genai-ramp-022 must not remain in mastered after merge+retired map');
  process.exit(1);
}
if (!merged.mastered['aws_genai:genai-main-0036']) {
  console.error('Replacement genai-main-0036 should remain mastered');
  process.exit(1);
}
if (merged.items['aws_genai:genai-ramp-022']) {
  console.error('Retired item key must not remain in items');
  process.exit(1);
}

const incomingOrphan = {
  items: Object.create(null),
  mastered: { 'aws_genai:genai-ramp-022': true },
  tombstones: Object.create(null),
  writeSeq: 1
};
const merged2 = mergeThenRetired(local, incomingOrphan);
if (merged2.mastered['aws_genai:genai-ramp-022']) {
  console.error('Incoming orphaned mastered for retired id must not survive merge+retired cleanup');
  process.exit(1);
}

console.log('✓ SRS mergeItems retired mastered guard');