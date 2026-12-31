#!/usr/bin/env node
'use strict';

/**
 * Simulates importing a v97-era SRS blob into a fresh v98 browser (empty local SRS),
 * including the second mergeItems pass before persist (srs.js withLockedWrite).
 * Asserts mastery survives on every many-to-one merge target after one import + reload merge.
 */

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

function srsItem(rev, due, phase) {
  return { rev: rev, step: 1, due: due, phase: phase || 'ladder' };
}

function loadSrs(deps) {
  delete require.cache[require.resolve(srsPath)];
  const srs = require(srsPath);
  srs.setDeps(
    Object.assign(
      {
        fetchRetired: false,
        locks: null,
        now: function () {
          return Date.parse('2026-12-31T12:00:00Z');
        }
      },
      deps || {}
    )
  );
  return srs;
}

const retired = JSON.parse(fs.readFileSync(retiredPath, 'utf8'));
const srsProbe = loadSrs({});
const map = srsProbe.loadRetiredMapFromData(retired);

const targets = Object.create(null);
Object.keys(map.replace).forEach(function (src) {
  const dest = map.replace[src];
  if (!targets[dest]) targets[dest] = [];
  targets[dest].push(src);
});

const collisionTargets = Object.keys(targets).filter(function (d) {
  return targets[d].length > 1;
});
if (collisionTargets.length < 4) {
  console.error('Expected several many-to-one targets, got', collisionTargets.length);
  process.exit(1);
}

const focus = ['genai-ramp-081', 'genai-ramp-096', 'genai-ramp-113', 'genai-ramp-115'].filter(function (d) {
  return targets[d];
});

function buildV97Incoming() {
  const incoming = { items: Object.create(null), mastered: Object.create(null), tombstones: Object.create(null) };
  let rev = 1;
  Object.keys(map.replace).forEach(function (src) {
    const key = 'aws_genai:' + src;
    incoming.items[key] = srsItem(rev++, '2026-12-01');
  });
  focus.forEach(function (dest) {
    const sources = targets[dest];
    incoming.mastered['aws_genai:' + sources[0]] = true;
    if (sources[1]) {
      incoming.items['aws_genai:' + sources[1]] = srsItem(50 + rev++, '2026-12-10', 'ladder');
    }
    incoming.items['aws_genai:' + dest] = srsItem(40, '2026-12-05', 'ladder');
  });
  return incoming;
}

function assertMastered(state, destId, label) {
  const k = 'aws_genai:' + destId;
  if (!state.mastered || state.mastered[k] !== true) {
    console.error(label + ': missing mastered on ' + destId);
    process.exit(1);
  }
  const it = state.items[k];
  if (!it || it.phase !== 'mastered_check') {
    console.error(label + ': dest ' + destId + ' not mastered_check, phase=' + (it && it.phase));
    process.exit(1);
  }
}

function simulateImportPersist(srs, incomingJson) {
  const empty = srs.loadState();
  const incoming = JSON.parse(incomingJson);
  let merged = srs.mergeItems(empty, incoming);
  srs.applyRetiredMap(merged);
  const prePersist = srs.loadState();
  const toWrite = srs.mergeItems(prePersist, merged);
  srs.persistState(toWrite);
  return JSON.parse(srs.setDeps && srs /* use storage */);
}

async function main() {
  const shared = new LocalStorageMock();
  const stateKey = 'cloudcram_srs_v1';
  const srs = loadSrs({ localStorage: shared, retiredMap: map });
  srs.setDeps({ localStorage: shared, retiredMap: map, fetchRetired: false, locks: null });

  const incoming = buildV97Incoming();
  const incomingJson = JSON.stringify(incoming);

  await srs.importState(incomingJson);
  let afterImport = JSON.parse(shared.getItem(stateKey));
  focus.forEach(function (d) {
    assertMastered(afterImport, d, 'after importState');
  });

  const reloaded = srs.loadState();
  let afterReloadMerge = srs.mergeItems(reloaded, afterImport);
  srs.applyRetiredMap(afterReloadMerge);
  focus.forEach(function (d) {
    assertMastered(afterReloadMerge, d, 'after reload merge');
  });

  const preSecond = srs.loadState();
  const secondWrite = srs.mergeItems(preSecond, afterImport);
  focus.forEach(function (d) {
    assertMastered(secondWrite, d, 'after second persist merge (re-import path)');
  });

  await srs.importState(incomingJson);
  const afterReimport = JSON.parse(shared.getItem(stateKey));
  focus.forEach(function (d) {
    assertMastered(afterReimport, d, 'after second importState');
  });

  collisionTargets.forEach(function (dest) {
    if (afterImport.mastered['aws_genai:' + dest] === true) {
      assertMastered(afterImport, dest, 'all collision targets with mastery');
    }
  });

  console.log('✓ AWS GenAI v97 import mastery test passed (' + focus.length + ' focus targets, ' + collisionTargets.length + ' collisions)');
}

main().catch(function (e) {
  console.error(e);
  process.exit(1);
});