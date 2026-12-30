#!/usr/bin/env node
'use strict';

/**
 * BroadcastChannel ingest validation (#90).
 * Malformed or oversize messages must not alter localStorage or pending queues.
 */

const path = require('path');

const ROOT = path.join(__dirname, '..');
const mergePath = path.join(ROOT, 'storage-tab-merge.js');
const vm = require('vm');
const fs = require('fs');

function bootReadinessForMerge() {
  global.CloudCramReadiness = require(path.join(ROOT, 'readiness-engine.js'));
  const hubSrc = fs.readFileSync(path.join(ROOT, 'readiness-hub.js'), 'utf8');
  vm.runInNewContext(hubSrc, global);
  global.CloudCramReadinessPersist = require(path.join(ROOT, 'readiness-persist.js'));
  global.CloudCramExamsPersist = require(path.join(ROOT, 'exams-persist.js'));
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'Assertion failed');
}

class LocalStorageMock {
  constructor(initial) {
    this.store = Object.assign(Object.create(null), initial || {});
    this.snapshot = JSON.stringify(this.store);
  }
  getItem(k) {
    return Object.prototype.hasOwnProperty.call(this.store, k) ? this.store[k] : null;
  }
  setItem(k, v) {
    this.store[k] = String(v);
  }
  unchanged() {
    return JSON.stringify(this.store) === this.snapshot;
  }
}

function loadMerge() {
  bootReadinessForMerge();
  delete require.cache[require.resolve(mergePath)];
  return require(mergePath);
}

const PROFILE_KEY = 'study_sessions_profile_az900';

function validGameAnswer(overrides) {
  return Object.assign(
    {
      type: 'game-answer',
      today: '2026-09-01',
      sessionId: 'sess-1',
      questionId: 'q-1'
    },
    overrides || {}
  );
}

function validProfileAttempt(overrides) {
  return Object.assign(
    {
      type: 'profile-attempt',
      storageKey: PROFILE_KEY,
      attempt: {
        id: 'attempt-1',
        topicStats: { Compute: { correct: 1, total: 1 } }
      }
    },
    overrides || {}
  );
}

function validImportBatch(overrides) {
  return Object.assign(
    {
      type: 'import-batch',
      storageKey: PROFILE_KEY,
      batch: {
        id: 'batch-1',
        topicMisses: { Net: 1 }
      }
    },
    overrides || {}
  );
}

function validQuotaKeyedRecord(overrides) {
  return Object.assign(
    {
      type: 'keyed-record',
      storageKey: 'cloudcram_readiness_v1',
      patch: {
        quizId: 'az900',
        date: '2026-09-01',
        quota: { total: 15, met: false }
      }
    },
    overrides || {}
  );
}

function validKeyedRecord(overrides) {
  return Object.assign(
    {
      type: 'keyed-record',
      storageKey: 'cloudcram_readiness_v1',
      patch: {
        quizId: 'az900',
        date: '2026-09-01',
        snap: { R: 55, D: { '1': 50 } }
      }
    },
    overrides || {}
  );
}

function validProfileExamRun(overrides) {
  return Object.assign(
    {
      type: 'profile-exam-run',
      storageKey: PROFILE_KEY,
      run: {
        id: 'exam-run-1',
        mode: 'exam',
        quizId: 'az900',
        at: Date.now(),
        n: 40,
        perDomain: { '1': { c: 30, t: 40 } }
      }
    },
    overrides || {}
  );
}

function assertQueuesEmpty(merge, key) {
  assert(merge.peekGameAnswers().length === 0, 'game answer queue must stay empty');
  assert(merge.peekProfileAttempts(key).length === 0, 'profile attempt queue must stay empty');
  assert(merge.peekImportBatches(key).length === 0, 'import batch queue must stay empty');
  if (merge.peekKeyedRecords) {
    assert(merge.peekKeyedRecords('cloudcram_readiness_v1').length === 0, 'keyed queue empty');
  }
  if (merge.peekProfileExamRuns) {
    assert(merge.peekProfileExamRuns(key).length === 0, 'exam run queue empty');
  }
}

function rejectCase(name, merge, ls, key, msg) {
  merge.ingestMessage(msg);
  assert(ls.unchanged(), name + ': localStorage unchanged');
  assertQueuesEmpty(merge, key);
}

async function main() {
  const merge = loadMerge();
  const key = PROFILE_KEY;
  const seed = {
    quizId: 'az900',
    topicStats: { Compute: { correct: 2, total: 4 } }
  };
  const ls = new LocalStorageMock();
  ls.setItem(key, JSON.stringify(seed));
  ls.snapshot = JSON.stringify(ls.store);
  merge.resetPendingForTests();

  rejectCase('unknown type', merge, ls, key, { type: 'evil-payload' });
  rejectCase('non-object message', merge, ls, key, null);
  rejectCase('array message', merge, ls, key, []);
  rejectCase('missing game-answer sessionId', merge, ls, key, validGameAnswer({ sessionId: '' }));
  rejectCase('numeric game-answer sessionId', merge, ls, key, validGameAnswer({ sessionId: 42 }));
  rejectCase('overlong game-answer sessionId', merge, ls, key, validGameAnswer({ sessionId: 'x'.repeat(129) }));
  rejectCase('bad today format', merge, ls, key, validGameAnswer({ today: '01-09-2026' }));
  rejectCase('wrong storageKey prefix profile', merge, ls, key, validProfileAttempt({ storageKey: 'evil_key' }));
  rejectCase('string topicStats total', merge, ls, key, validProfileAttempt({
    attempt: { id: 'a', topicStats: { T: { correct: 1, total: '3' } } }
  }));
  rejectCase('NaN topicStats total', merge, ls, key, validProfileAttempt({
    attempt: { id: 'a', topicStats: { T: { correct: 0, total: NaN } } }
  }));
  rejectCase('negative topicStats correct', merge, ls, key, validProfileAttempt({
    attempt: { id: 'a', topicStats: { T: { correct: -1, total: 3 } } }
  }));
  rejectCase('float topicStats total', merge, ls, key, validProfileAttempt({
    attempt: { id: 'a', topicStats: { T: { correct: 1, total: 1.5 } } }
  }));
  rejectCase('correct greater than total', merge, ls, key, validProfileAttempt({
    attempt: { id: 'a', topicStats: { T: { correct: 5, total: 2 } } }
  }));
  rejectCase('reserved attempt id', merge, ls, key, validProfileAttempt({
    attempt: { id: '__proto__', topicStats: { T: { correct: 1, total: 1 } } }
  }));
  rejectCase('reserved batch id', merge, ls, key, validImportBatch({
    batch: { id: 'constructor', topicMisses: { T: 1 } }
  }));
  rejectCase('reserved topicStats key', merge, ls, key, validProfileAttempt({
    attempt: { id: 'ok', topicStats: { __proto__: { correct: 1, total: 1 } } }
  }));

  const oversize = validProfileAttempt({
    attempt: {
      id: 'big',
      topicStats: { Compute: { correct: 0, total: 0 } }
    }
  });
  oversize._pad = 'z'.repeat(20000);
  rejectCase('payload over 16KB', merge, ls, key, oversize);
  rejectCase('keyed-record bad date', merge, ls, key, validKeyedRecord({ patch: { quizId: 'az900', date: 'bad', snap: { R: 1, D: {} } } }));
  rejectCase('keyed-record R 101', merge, ls, key, validKeyedRecord({ patch: { quizId: 'az900', date: '2026-01-01', snap: { R: 101, D: {} } } }));
  rejectCase('profile-exam-run practice mode', merge, ls, key, validProfileExamRun({ run: { id: 'x', mode: 'practice', at: 1, perDomain: { '1': { c: 1, t: 1 } } } }));

  merge.ingestMessage(validGameAnswer());
  assert(merge.peekGameAnswers().length === 1, 'valid game-answer queued');
  merge.resetPendingForTests();

  merge.ingestMessage(validProfileAttempt());
  assert(merge.peekProfileAttempts(key).length === 1, 'valid profile-attempt queued');
  merge.resetPendingForTests();

  merge.ingestMessage(validImportBatch());
  assert(merge.peekImportBatches(key).length === 1, 'valid import-batch queued');
  merge.resetPendingForTests();

  merge.ingestMessage(validKeyedRecord());
  assert(merge.peekKeyedRecords('cloudcram_readiness_v1').length === 1, 'valid keyed-record queued');
  merge.resetPendingForTests();

  merge.ingestMessage(validQuotaKeyedRecord());
  assert(merge.peekKeyedRecords('cloudcram_readiness_v1').length === 1, 'valid quota keyed-record queued');
  merge.resetPendingForTests();
  rejectCase(
    'quota total negative',
    merge,
    ls,
    key,
    validQuotaKeyedRecord({ patch: { quizId: 'az900', date: '2026-09-01', quota: { total: -1, met: false } } })
  );
  rejectCase(
    'snap D poison key prototype',
    merge,
    ls,
    'cloudcram_readiness_v1',
    validKeyedRecord({ patch: { quizId: 'az900', date: '2026-09-01', snap: { R: 50, D: { prototype: 40 } } } })
  );

  merge.ingestMessage(validProfileExamRun());
  assert(merge.peekProfileExamRuns(key).length === 1, 'valid profile-exam-run queued');
  merge.resetPendingForTests();

  assert(typeof merge.validateMessage === 'function', 'validateMessage exported');
  assert(merge.validateMessage(validGameAnswer()), 'validateMessage accepts valid game-answer');

  console.log('OK broadcast message validation (#90)');
}

main().catch(function (err) {
  console.error(err);
  process.exit(1);
});