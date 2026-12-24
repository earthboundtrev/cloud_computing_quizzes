#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const srsPath = path.join(__dirname, '..', 'srs.js');
const retiredPath = path.join(__dirname, '..', 'data', 'retired-ids.json');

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

function srsItem(rev, due) {
  return { rev: rev, step: 1, due: due, phase: 'ladder' };
}

function loadSrs(deps) {
  delete require.cache[require.resolve(srsPath)];
  const srs = require(srsPath);
  srs.setDeps(
    Object.assign(
      {
        fetchRetired: false,
        now: function () {
          return Date.parse('2026-12-05T12:00:00Z');
        }
      },
      deps || {}
    )
  );
  return srs;
}

const retired = JSON.parse(fs.readFileSync(retiredPath, 'utf8'));
const map = (function () {
  const srs = loadSrs({});
  return srs.loadRetiredMapFromData(retired);
})();

const replaceKeys = Object.keys(map.replace);
if (replaceKeys.length < 48) {
  console.error('Expected 48 replace entries, got', replaceKeys.length);
  process.exit(1);
}

let gap66Targets = 0;
replaceKeys.forEach(function (k) {
  if (map.replace[k].indexOf('genai-gap66') === 0) {
    gap66Targets++;
  }
});
if (gap66Targets > 0) {
  console.error('Replace map must not target gap66 ids (false SRS attribution), got', gap66Targets);
  process.exit(1);
}

const retiredKeys = new Set(Object.keys(retired));
const { issue66LoadAll } = require('./lib/aws-genai-bank-io');
const liveIds = Object.create(null);
issue66LoadAll().forEach(function (q) {
  if (q && q.id) {
    liveIds[q.id] = true;
  }
});
replaceKeys.forEach(function (k) {
  let dest = map.replace[k];
  const seen = Object.create(null);
  while (dest && retiredKeys.has(dest) && !seen[dest]) {
    seen[dest] = true;
    dest = retired[dest];
  }
  if (!dest || !liveIds[dest]) {
    console.error('Replace target must be a live bank id:', k, '->', map.replace[k], 'resolved', dest);
    process.exit(1);
  }
});

const shared = new LocalStorageMock();
const srs = loadSrs({ localStorage: shared, locks: null });

const stateKey = 'cloudcram_srs_v1';
const sampleMain = replaceKeys.find(function (k) {
  return k.indexOf('genai-main') === 0;
});
const sampleRamp = replaceKeys.find(function (k) {
  return k.indexOf('genai-ramp') === 0;
});
if (!sampleMain || !sampleRamp) {
  console.error('Need main and ramp samples in replace map');
  process.exit(1);
}

const destMain = map.replace[sampleMain];
const destRamp = map.replace[sampleRamp];

const initial = {
  items: Object.create(null),
  mastered: Object.create(null),
  tombstones: Object.create(null)
};
initial.items['aws_genai:' + sampleMain] = srsItem(2, '2026-12-01');
initial.mastered['aws_genai:' + sampleMain] = true;
initial.items['aws_genai:' + sampleRamp] = srsItem(1, '2026-12-02');
initial.items['aws_genai:' + destMain] = srsItem(5, '2026-12-03');
shared.setItem(stateKey, JSON.stringify(initial));

srs.setDeps({
  localStorage: shared,
  retiredMap: map,
  fetchRetired: false,
  now: function () {
    return Date.parse('2026-12-05T12:00:00Z');
  }
});

const st0 = srs.loadState();
srs.applyRetiredMap(st0);
srs.persistState(st0);

const after = JSON.parse(shared.getItem(stateKey));
if (after.items['aws_genai:' + sampleMain]) {
  console.error('Retired SRS item was not remapped');
  process.exit(1);
}
if (!after.items['aws_genai:' + destMain]) {
  console.error('Replacement SRS item missing for main retiree');
  process.exit(1);
}
if (!after.mastered['aws_genai:' + destMain]) {
  console.error('Mastered on retired source must migrate to replacement even when dest item rev wins');
  process.exit(1);
}
if (!after.tombstones['aws_genai:' + sampleMain]) {
  console.error('Replaced SRS key must record a noteDeletion tombstone');
  process.exit(1);
}
if ((after.items['aws_genai:' + destMain].rev || 0) !== 6) {
  console.error('Collision merge should keep higher dest rev (+1 promote when mastered migrates)');
  process.exit(1);
}
if (after.items['aws_genai:' + destMain].phase !== 'mastered_check') {
  console.error('Migrated mastered destination must promote off ladder');
  process.exit(1);
}
if (!after.items['aws_genai:' + destRamp]) {
  console.error('Replacement SRS item missing for ramp retiree');
  process.exit(1);
}

const validIds = Object.create(null);
validIds[destMain] = true;
validIds[destRamp] = true;
srs.pruneBankIds('aws_genai', validIds);

const afterPrune = JSON.parse(shared.getItem(stateKey));
if (!afterPrune.items['aws_genai:' + destMain] || !afterPrune.items['aws_genai:' + destRamp]) {
  console.error('Prune removed live replacement SRS items');
  process.exit(1);
}

return (async function () {
  const shared2 = new LocalStorageMock();
  const srs2 = loadSrs({ localStorage: shared2, fetchRetired: false });
  srs2.setDeps({ retiredMap: map, fetchRetired: false, localStorage: shared2 });
  const st = {
    items: Object.create(null),
    mastered: Object.create(null),
    tombstones: Object.create(null)
  };
  st.items['aws_genai:' + sampleRamp] = srsItem(1, '2026-12-02');
  shared2.setItem(stateKey, JSON.stringify(st));

  await srs2.applyRetiredBeforePrune();
  const valid = Object.create(null);
  valid[map.replace[sampleRamp]] = true;
  srs2.pruneBankIds('aws_genai', valid);
  const final = JSON.parse(shared2.getItem(stateKey));
  if (!final.items['aws_genai:' + map.replace[sampleRamp]]) {
    console.error('applyRetiredBeforePrune + prune order lost SRS progress');
    process.exit(1);
  }
  console.log('✓ AWS GenAI retired SRS replace-map test passed (srs.js integration)');
})();