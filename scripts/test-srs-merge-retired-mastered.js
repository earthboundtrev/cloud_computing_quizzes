#!/usr/bin/env node
'use strict';

/**
 * mergeItems must not restore mastered bits for retired/replaced keys with no live item
 * (e.g. genai-ramp-022 beside genai-main-0036 after v75->v77).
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

let merged = srs.mergeItems(local, incoming);
srs.applyRetiredMap(merged);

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

incoming.mastered = { 'aws_genai:genai-ramp-022': true };
incoming.items = Object.create(null);
merged = srs.mergeItems(local, incoming);
if (merged.mastered['aws_genai:genai-ramp-022']) {
  console.error('Incoming orphaned mastered for retired id must be rejected when no live item');
  process.exit(1);
}

console.log('✓ SRS mergeItems retired mastered guard');