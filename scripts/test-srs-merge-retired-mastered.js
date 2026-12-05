#!/usr/bin/env node
'use strict';

/**
 * mergeItems + persist path: retired mastered must not survive in either argument
 * order when the retired map is loaded; check-pass tombstone mastered must survive
 * both orders (see also test-gamification.js).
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

function knownQuizIds() {
  const o = Object.create(null);
  ['t', 'aws_genai'].forEach(function (id) {
    o[id] = true;
  });
  return o;
}

function loadSrs(deps) {
  delete require.cache[require.resolve(srsPath)];
  const srs = require(srsPath);
  srs.shutdownForTests();
  srs.setDeps(
    Object.assign(
      {
        fetchRetired: false,
        knownQuizIds: knownQuizIds()
      },
      deps || {}
    )
  );
  return srs;
}

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

function assertNoRetiredMastered(merged, label) {
  if (merged.mastered['aws_genai:genai-ramp-022']) {
    fail(label + ': genai-ramp-022 must not remain in mastered');
  }
  if (merged.items['aws_genai:genai-ramp-022']) {
    fail(label + ': genai-ramp-022 must not remain in items when retired map applied');
  }
}

function assertMainMastered(merged, label) {
  if (!merged.mastered['aws_genai:genai-main-0036']) {
    fail(label + ': genai-main-0036 should remain mastered');
  }
}

const retiredJson = JSON.parse(fs.readFileSync(retiredPath, 'utf8'));
const srsBoot = loadSrs({});
const map = srsBoot.loadRetiredMapFromData(retiredJson);
if (!map.replace['genai-ramp-022'] || map.replace['genai-ramp-022'] !== 'genai-main-0036') {
  fail('fixture needs genai-ramp-022 -> genai-main-0036 in retired-ids.json');
}

function makeClean() {
  return {
    items: Object.create(null),
    mastered: Object.create(null),
    tombstones: Object.create(null),
    writeSeq: 10
  };
}

function makeDirty() {
  const dirty = {
    items: Object.create(null),
    mastered: Object.create(null),
    tombstones: Object.create(null),
    writeSeq: 5
  };
  dirty.items['aws_genai:genai-main-0036'] = {
    rev: 6,
    step: 4,
    due: '2026-12-10',
    phase: 'mastered_check',
    lastReviewed: '2026-11-01'
  };
  dirty.items['aws_genai:genai-ramp-022'] = {
    rev: 8,
    step: 3,
    due: '2025-06-01',
    phase: 'mastered_check',
    lastReviewed: '2025-05-01'
  };
  dirty.mastered['aws_genai:genai-main-0036'] = true;
  dirty.mastered['aws_genai:genai-ramp-022'] = true;
  dirty.tombstones['aws_genai:genai-ramp-022'] = 12;
  return dirty;
}

function clone(o) {
  return JSON.parse(JSON.stringify(o));
}

const srs = loadSrs({ retiredMap: map });
const clean = makeClean();
clean.mastered['aws_genai:genai-main-0036'] = true;

const dirty = makeDirty();
const orders = [
  ['clean', 'dirty'],
  ['dirty', 'clean']
];

orders.forEach(function (pair) {
  const local = pair[0] === 'clean' ? clone(clean) : clone(dirty);
  const incoming = pair[1] === 'dirty' ? clone(dirty) : clone(clean);
  const label = 'mergeItems(' + pair[0] + ',' + pair[1] + ')';
  const merged = srs.mergeItems(local, incoming);
  assertNoRetiredMastered(merged, label);
  assertMainMastered(merged, label);
});

/* Incoming-only orphan mastered for replace id */
const incomingOrphan = {
  items: Object.create(null),
  mastered: { 'aws_genai:genai-ramp-022': true },
  tombstones: Object.create(null),
  writeSeq: 1
};
const localBase = clone(dirty);
delete localBase.mastered['aws_genai:genai-ramp-022'];
orders.forEach(function (pair) {
  const local = pair[0] === 'clean' ? clone(clean) : clone(localBase);
  const incoming =
    pair[1] === 'dirty' ? clone(Object.assign(makeDirty(), { items: incomingOrphan.items })) : clone(incomingOrphan);
  if (pair[1] === 'dirty') {
    incoming.mastered = clone(dirty.mastered);
  }
  const merged = srs.mergeItems(local, incoming);
  assertNoRetiredMastered(merged, 'orphan ' + pair.join(','));
});

/* Check-pass tombstone: mastered survives with no live item (both orders) */
const localItem = {
  items: {
    't:q': {
      step: 5,
      due: '2027-01-01',
      rev: 5,
      phase: 'mastered_check',
      lastReviewed: '2026-11-02'
    }
  },
  mastered: Object.create(null),
  tombstones: Object.create(null),
  writeSeq: 2
};
const passSide = {
  items: Object.create(null),
  mastered: { 't:q': true },
  tombstones: { 't:q': 6 },
  writeSeq: 3
};
[
  [localItem, passSide],
  [passSide, localItem]
].forEach(function (pair, idx) {
  const merged = srs.mergeItems(clone(pair[0]), clone(pair[1]));
  if (merged.mastered['t:q'] !== true) {
    fail('check-pass order ' + idx + ': mastered must survive tombstone without item');
  }
  if (merged.items['t:q']) {
    fail('check-pass order ' + idx + ': item must be removed');
  }
});

/* Persist path: disk dirty + in-memory clean (readFreshStateForWrite → persist) */
const stateKey = 'cloudcram_srs_v1';
const shared = new LocalStorageMock();
const diskDirty = makeDirty();
shared.setItem(stateKey, JSON.stringify(diskDirty));

const srsPersist = loadSrs({ localStorage: shared, retiredMap: map, locks: null });
const memClean = makeClean();
memClean.mastered['aws_genai:genai-main-0036'] = true;
memClean.writeSeq = 11;
srsPersist.setMemoryStateForTests(memClean);

const fresh = srsPersist.readFreshStateForWriteForTests();
assertNoRetiredMastered(fresh, 'readFreshStateForWrite');
assertMainMastered(fresh, 'readFreshStateForWrite');
srsPersist.persistState(fresh);
const onDisk = JSON.parse(shared.getItem(stateKey));
if (onDisk.mastered['aws_genai:genai-ramp-022']) {
  fail('persist after disk+memory merge must not keep retired mastered on disk');
}
if (!onDisk.mastered['aws_genai:genai-main-0036']) {
  fail('persist must keep replacement main mastered');
}

/* v75-style upgrade: orphaned mastered ramp-022 only on disk, map loads, init write */
const shared2 = new LocalStorageMock();
shared2.setItem(
  stateKey,
  JSON.stringify({
    items: {
      'aws_genai:genai-main-0036': {
        rev: 4,
        step: 2,
        due: '2026-12-01',
        phase: 'ladder',
        lastReviewed: '2026-11-15'
      }
    },
    mastered: {
      'aws_genai:genai-ramp-022': true,
      'aws_genai:genai-main-0036': true
    },
    tombstones: Object.create(null),
    writeSeq: 42
  })
);
const srsUpgrade = loadSrs({ localStorage: shared2, retiredMap: map, locks: null });
const upgraded = srsUpgrade.readFreshStateForWriteForTests();
assertNoRetiredMastered(upgraded, 'v75-style readFresh');
srsUpgrade.persistState(upgraded);
const after = JSON.parse(shared2.getItem(stateKey));
if (after.mastered['aws_genai:genai-ramp-022']) {
  fail('v75-style orphan mastered must be stripped on persist path');
}
if (!after.mastered['aws_genai:genai-main-0036']) {
  fail('v75-style upgrade must keep main mastered');
}
/* Orphan mastered on replace id migrates to destination (import / disk-only upgrade) */
const orphanOnly = {
  items: Object.create(null),
  mastered: { 'aws_genai:genai-ramp-022': true },
  tombstones: Object.create(null),
  writeSeq: 3
};
const incomingDest = {
  items: {
    'aws_genai:genai-main-0036': {
      rev: 5,
      step: 2,
      due: '2026-12-01',
      phase: 'ladder',
      lastReviewed: '2026-11-20'
    }
  },
  mastered: Object.create(null),
  tombstones: Object.create(null),
  writeSeq: 4
};
[
  [orphanOnly, incomingDest],
  [incomingDest, orphanOnly]
].forEach(function (pair, idx) {
  const merged = srs.mergeItems(clone(pair[0]), clone(pair[1]));
  if (merged.mastered['aws_genai:genai-ramp-022']) {
    fail('orphan migrate order ' + idx + ': replace id must not stay in mastered');
  }
  if (merged.mastered['aws_genai:genai-main-0036'] !== true) {
    fail('orphan migrate order ' + idx + ': mastered must move to replacement qid');
  }
  if (
    merged.items['aws_genai:genai-main-0036'] &&
    merged.items['aws_genai:genai-main-0036'].phase !== 'mastered_check'
  ) {
    fail('orphan migrate order ' + idx + ': dest item must promote off ladder when mastered migrates');
  }
});

const mergedOnce = srs.mergeItems(clone(orphanOnly), clone(incomingDest));
const mergedTwice = srs.mergeItems(clone(mergedOnce), clone(mergedOnce));
if (!mergedTwice.mastered['aws_genai:genai-main-0036']) {
  fail('second mergeItems(merged,merged) must keep replacement mastered');
}

const sharedLock = new LocalStorageMock();
sharedLock.setItem(
  stateKey,
  JSON.stringify({
    items: {
      'aws_genai:genai-main-0036': {
        rev: 5,
        step: 2,
        due: '2026-12-01',
        phase: 'ladder',
        lastReviewed: '2026-11-20'
      }
    },
    mastered: { 'aws_genai:genai-ramp-022': true },
    tombstones: Object.create(null),
    writeSeq: 1
  })
);
const srsLock = loadSrs({ localStorage: sharedLock, retiredMap: map, locks: null });
const freshLock = srsLock.readFreshStateForWriteForTests();
const toWrite = srsLock.mergeItems(freshLock, freshLock);
srsLock.persistState(toWrite);
const onDiskLock = JSON.parse(sharedLock.getItem(stateKey));
if (!onDiskLock.mastered['aws_genai:genai-main-0036']) {
  fail('persist-shaped mergeItems(fresh,fresh) must keep migrated replacement mastered');
}

/* Both source + dest items: dest higher rev must still receive migrated mastered */
function makeBothItemsDestHigherRev() {
  return {
    items: {
      'aws_genai:genai-ramp-022': {
        rev: 4,
        step: 3,
        due: '2025-06-01',
        phase: 'mastered_check',
        lastReviewed: '2025-05-01'
      },
      'aws_genai:genai-main-0036': {
        rev: 7,
        step: 2,
        due: '2026-12-01',
        phase: 'ladder',
        lastReviewed: '2026-11-20'
      }
    },
    mastered: { 'aws_genai:genai-ramp-022': true },
    tombstones: Object.create(null),
    writeSeq: 6
  };
}

const emptyPeer = makeClean();
[makeBothItemsDestHigherRev(), emptyPeer].forEach(function (pair, idx) {
  const args =
    idx === 0
      ? [clone(makeBothItemsDestHigherRev()), clone(emptyPeer)]
      : [clone(emptyPeer), clone(makeBothItemsDestHigherRev())];
  const mergedBoth = srs.mergeItems(args[0], args[1]);
  if (!mergedBoth.mastered['aws_genai:genai-main-0036']) {
    fail('both-items dest-higher-rev order ' + idx + ': dest must stay mastered');
  }
  if (mergedBoth.mastered['aws_genai:genai-ramp-022']) {
    fail('both-items dest-higher-rev order ' + idx + ': replace id mastered must go');
  }
  const merged2 = srs.mergeItems(clone(mergedBoth), clone(mergedBoth));
  if (!merged2.mastered['aws_genai:genai-main-0036']) {
    fail('both-items dest-higher-rev order ' + idx + ': second merge must keep dest mastered');
  }
});

const sharedBoth = new LocalStorageMock();
sharedBoth.setItem(stateKey, JSON.stringify(makeBothItemsDestHigherRev()));
const srsBoth = loadSrs({ localStorage: sharedBoth, retiredMap: map, locks: null });
const freshBoth = srsBoth.readFreshStateForWriteForTests();
if (!freshBoth.mastered['aws_genai:genai-main-0036']) {
  fail('readFresh applyRetiredMap must keep dest mastered when dest rev wins on item');
}
const toWriteBoth = srsBoth.mergeItems(freshBoth, freshBoth);
srsBoth.persistState(toWriteBoth);
const onDiskBoth = JSON.parse(sharedBoth.getItem(stateKey));
if (!onDiskBoth.mastered['aws_genai:genai-main-0036']) {
  fail('both-items persist merge must keep dest mastered');
}

console.log('✓ SRS mergeItems retired mastered guard (both orders + persist path)');