#!/usr/bin/env node
'use strict';

/**
 * Exam date + target score storage and merge (#97).
 */

const path = require('path');
const assert = require('assert');
const fs = require('fs');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');

/** Local-calendar YYYY-MM-DD `daysAhead` days after today (exam-target wall-clock tests). */
function futureLocalYmd(daysAhead) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + daysAhead);
  return (
    d.getFullYear() +
    '-' +
    String(d.getMonth() + 1).padStart(2, '0') +
    '-' +
    String(d.getDate()).padStart(2, '0')
  );
}

const EXAM_FUTURE_A = futureLocalYmd(180);
const EXAM_FUTURE_B = futureLocalYmd(200);
const EXAM_FUTURE_C = futureLocalYmd(220);
const EXAM_FUTURE_D = futureLocalYmd(240);
const EXAM_FUTURE_E = futureLocalYmd(260);
const EXAM_FUTURE_G = futureLocalYmd(300);

function loadPersist() {
  delete require.cache[require.resolve(path.join(ROOT, 'exams-persist.js'))];
  return require(path.join(ROOT, 'exams-persist.js'));
}

function loadMerge() {
  delete require.cache[require.resolve(path.join(ROOT, 'storage-tab-merge.js'))];
  return require(path.join(ROOT, 'storage-tab-merge.js'));
}

class LocalStorageMock {
  constructor(initial) {
    this.store = Object.assign(Object.create(null), initial || {});
  }
  get length() {
    return Object.keys(this.store).length;
  }
  key(i) {
    return Object.keys(this.store)[i] || null;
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
    const r = fn();
    if (r && typeof r.then === 'function') {
      return r
        .then(function () {
          console.log('✓ ' + name);
          passed++;
        })
        .catch(function (e) {
          console.error('✗ ' + name);
          console.error('  ' + e.message);
          failed++;
        });
    }
    console.log('✓ ' + name);
    passed++;
  } catch (e) {
    console.error('✗ ' + name);
    console.error('  ' + e.message);
    failed++;
  }
}

const persist = loadPersist();
const registry = require(path.join(ROOT, 'storage-keys.js'));
const defaults = require(path.join(ROOT, 'exams-pass-defaults.js'));

const quizList = (function () {
  const ctx = { window: {}, console };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'quiz-config.js'), 'utf8'), ctx);
  return ctx.window.QUIZ_CONFIG;
})();

const pending = [];

pending.push(
  test('every quiz config id has a passing default', function () {
    quizList.forEach(function (q) {
      assert(
        Object.prototype.hasOwnProperty.call(defaults.BY_QUIZ_ID, q.id),
        'missing BY_QUIZ_ID entry for ' + q.id
      );
      assert(Number.isFinite(defaults.defaultTargetPct(q.id)), 'missing default for ' + q.id);
    });
  })
);

pending.push(
  test('set edit and clear round-trip', function () {
    const ls = new LocalStorageMock();
    const locks = {
      request: function (_n, fn) {
        return Promise.resolve(fn());
      }
    };
    return persist
      .setExamTarget({
        quizId: 'az900',
        dateYmd: EXAM_FUTURE_C,
        targetPct: 72,
        setAt: '2026-06-01',
        localStorage: ls,
        locks
      })
      .then(function () {
        let state = persist.stateFromRaw(ls.getItem(persist.STORAGE_KEY));
        assert.strictEqual(persist.getActiveRecord(state, 'az900').date, EXAM_FUTURE_C);
        return persist.setExamTarget({
          quizId: 'az900',
          dateYmd: EXAM_FUTURE_D,
          targetPct: 80,
          setAt: '2026-06-02',
          localStorage: ls,
          locks
        });
      })
      .then(function () {
        const state = persist.stateFromRaw(ls.getItem(persist.STORAGE_KEY));
        assert.strictEqual(persist.getActiveRecord(state, 'az900').targetPct, 80);
        return persist.clearExamTarget({
          quizId: 'az900',
          setAt: '2026-06-03',
          localStorage: ls,
          locks
        });
      })
      .then(function () {
        const state = persist.stateFromRaw(ls.getItem(persist.STORAGE_KEY));
        assert.strictEqual(persist.getActiveRecord(state, 'az900'), null);
        assert.ok(state.az900 && state.az900.cleared);
      });
  })
);

pending.push(
  test('invalid stored values clamp to unset', function () {
    const now = Date.parse('2026-06-15T15:00:00');
    const raw = {
      az900: { date: '2020-01-01', targetPct: 70, setAt: '2026-01-01' },
      bad1: { date: '2027-01-01', targetPct: 'nope', setAt: '2026-01-01' },
      bad2: { date: 'not-a-date', targetPct: 70, setAt: '2026-01-01' }
    };
    const norm = persist.normalizeState(raw, { nowMs: now });
    assert.strictEqual(persist.getActiveRecord(norm, 'az900'), null);
    assert.strictEqual(persist.getActiveRecord(norm, 'bad1'), null);
    assert.strictEqual(persist.getActiveRecord(norm, 'bad2'), null);
  })
);

pending.push(
  test('past date kept when exam taken flag set', function () {
    const now = Date.parse('2026-06-15T12:00:00');
    const norm = persist.normalizeState(
      {
        cissp: { date: '2026-06-01', targetPct: 70, setAt: '2026-06-10', taken: true }
      },
      { nowMs: now }
    );
    assert.ok(persist.getActiveRecord(norm, 'cissp'));
  })
);

pending.push(
  test('local calendar day rolls at local midnight', function () {
    const late = new Date(2026, 2, 9, 23, 50, 0);
    const early = new Date(2026, 2, 10, 0, 10, 0);
    assert.strictEqual(persist.localTodayYmd(late.getTime()), '2026-03-09');
    assert.strictEqual(persist.localTodayYmd(early.getTime()), '2026-03-10');
    assert.strictEqual(persist.isPastLocalDate('2026-03-09', early.getTime()), true);
  })
);

pending.push(
  test('merge later setAt wins per quiz', function () {
    const a = { date: EXAM_FUTURE_A, targetPct: 70, setAt: '2026-01-01' };
    const b = { date: EXAM_FUTURE_B, targetPct: 75, setAt: '2026-01-02' };
    const merged = persist.mergeQuizEntry(a, b);
    assert.strictEqual(merged.date, EXAM_FUTURE_B);
  })
);

pending.push(
  test('same-day edit incoming wins tie on setAt', function () {
    const stale = { date: EXAM_FUTURE_A, targetPct: 70, setAt: '2026-06-01' };
    const newer = { date: EXAM_FUTURE_G, targetPct: 80, setAt: '2026-06-01' };
    const merged = persist.mergeQuizEntry(stale, newer);
    assert.strictEqual(merged.date, EXAM_FUTURE_G);
  })
);

pending.push(
  test('same-day storage merge keeps tombstone over stale set', function () {
    const oldVal = JSON.stringify({
      az900: { date: EXAM_FUTURE_A, targetPct: 70, setAt: '2026-06-01' }
    });
    const newVal = JSON.stringify({
      az900: { cleared: true, setAt: '2026-06-01' }
    });
    const merged = persist.mergeStorageEvent({ oldValue: oldVal, newValue: newVal });
    const state = persist.stateFromRaw(merged);
    assert.strictEqual(persist.getActiveRecord(state, 'az900'), null);
  })
);

pending.push(
  test('tombstone beats stale set', function () {
    const stale = { date: EXAM_FUTURE_A, targetPct: 70, setAt: '2026-01-01' };
    const tomb = { cleared: true, setAt: '2026-01-02' };
    const merged = persist.mergeQuizEntry(stale, tomb);
    assert.strictEqual(merged.cleared, true);
    let state = persist.applyPatch(persist.defaultState(), {
      quizId: 'az900',
      record: stale
    });
    state = persist.applyPatch(state, { quizId: 'az900', record: tomb });
    assert.strictEqual(persist.getActiveRecord(state, 'az900'), null);
  })
);

pending.push(
  test('downgrade-safe legacy JSON does not throw', function () {
    const legacy = { az900: { date: EXAM_FUTURE_A, targetPct: 70, setAt: '2026-01-01' } };
    assert.doesNotThrow(function () {
      persist.stateFromRaw(JSON.stringify(legacy));
    });
  })
);

pending.push(
  test('cloudcram_exams_v1 registry export delete', function () {
    const key = persist.STORAGE_KEY;
    assert.ok(registry.isRegisteredKey(key));
    assert.ok(registry.shouldKeepOnUpdate(key));
    assert.ok(registry.shouldDeleteOnDelete(key));
    const ls = new LocalStorageMock();
    ls.setItem(key, JSON.stringify({ az900: { date: EXAM_FUTURE_A, targetPct: 70, setAt: '2026-01-01' } }));
    const exp = registry.collectExportableLocalStorage(ls);
    assert.ok(Object.prototype.hasOwnProperty.call(exp, key));
    registry.clearLocalStorageForDelete(ls);
    assert.strictEqual(ls.getItem(key), null);
  })
);

pending.push(
  test('broadcast patch fuzz rejects bad input', function () {
    const junk = [
      null,
      { quizId: 'az900', record: { cleared: true, setAt: 'x' } },
      { quizId: 'bad id', record: { date: '2027-01-01', targetPct: 70, setAt: '2026-01-01' } },
      { quizId: 'az900', record: { date: '2027-01-01', targetPct: 500, setAt: '2026-01-01' } }
    ];
    junk.forEach(function (p) {
      assert.strictEqual(persist.validateBroadcastPatch(p), false);
    });
  })
);

function loadExamsUi() {
  const sandbox = { globalThis: {} };
  sandbox.globalThis = sandbox;
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'exams-ui.js'), 'utf8'), sandbox);
  return sandbox.CloudCramExamsUi;
}

pending.push(
  test('parseTargetPct rejects blank (Exam taken must not coerce to 0)', function () {
    const ui = loadExamsUi();
    assert.strictEqual(ui.parseTargetPct('').ok, false);
    assert.strictEqual(ui.parseTargetPct('   ').ok, false);
    assert.strictEqual(ui.parseTargetPct('101').ok, false);
    assert.strictEqual(ui.parseTargetPct('-1').ok, false);
    const ok = ui.parseTargetPct('72');
    assert.strictEqual(ok.ok, true);
    assert.strictEqual(ok.targetPct, 72);
  })
);

pending.push(
  test('import normalizes out-of-range targetPct on load', function () {
    const norm = persist.normalizeState({
      az900: { date: EXAM_FUTURE_A, targetPct: 150, setAt: '2026-01-01' }
    });
    assert.strictEqual(persist.getActiveRecord(norm, 'az900').targetPct, 100);
    const low = persist.normalizeState({
      az900: { date: EXAM_FUTURE_A, targetPct: -5, setAt: '2026-01-01' }
    });
    assert.strictEqual(persist.getActiveRecord(low, 'az900').targetPct, 0);
  })
);

function throwOnExamsKeyLs() {
  class ThrowLs extends LocalStorageMock {
    setItem(k, v) {
      if (k === persist.STORAGE_KEY) throw new Error('QuotaExceededError');
      super.setItem(k, v);
    }
  }
  return new ThrowLs();
}

pending.push(
  test('setExamTarget rejects when localStorage setItem throws', function () {
    const ls = throwOnExamsKeyLs();
    const locks = {
      request: function (_n, fn) {
        return Promise.resolve(fn());
      }
    };
    return persist
      .setExamTarget({
        quizId: 'az900',
        dateYmd: EXAM_FUTURE_C,
        targetPct: 72,
        setAt: '2026-06-01',
        localStorage: ls,
        locks
      })
      .then(
        function () {
          throw new Error('expected rejection');
        },
        function (err) {
          assert.ok(err);
          assert.strictEqual(ls.getItem(persist.STORAGE_KEY), null);
        }
      );
  })
);

pending.push(
  test('setExamTarget rejects as promise without navigator locks when setItem throws', function () {
    const ls = throwOnExamsKeyLs();
  const p = loadPersist();
    return p
      .setExamTarget({
        quizId: 'az900',
        dateYmd: EXAM_FUTURE_C,
        targetPct: 72,
        setAt: '2026-06-01',
        localStorage: ls,
        locks: null
      })
      .then(
        function () {
          throw new Error('expected rejection');
        },
        function (err) {
          assert.ok(err);
          assert.strictEqual(ls.getItem(persist.STORAGE_KEY), null);
        }
      );
  })
);

pending.push(
  test('exams modules avoid innerHTML assignment', function () {
    ['exams-ui.js', 'exams-persist.js', 'post-exam.js'].forEach(function (f) {
      const src = fs.readFileSync(path.join(ROOT, f), 'utf8');
      assert.ok(!/innerHTML\s*=/.test(src), f + ' must not assign innerHTML');
    });
  })
);

pending.push(
  test('keyed-record validation accepts exams storage key', function () {
    const merge = loadMerge();
    merge.resetPendingForTests();
    merge.ingestMessage({
      type: 'keyed-record',
      storageKey: persist.STORAGE_KEY,
      patch: {
        quizId: 'az900',
        record: { date: EXAM_FUTURE_A, targetPct: 70, setAt: '2026-01-01' }
      }
    });
    assert.strictEqual(merge.peekKeyedRecords(persist.STORAGE_KEY).length, 1);
  })
);

function runBroadcastAfterWriteTests() {
  const merge = loadMerge();
  merge.closeForTests();
  merge.resetPendingForTests();
  const emitted = [];
  merge.setTestBroadcast(function (msg) {
    emitted.push(msg);
  });
  const p = loadPersist();
  const locks = {
    request: function (_n, fn) {
      return Promise.resolve(fn());
    }
  };
  const lsOk = new LocalStorageMock();
  return p
    .setExamTarget({
      quizId: 'az900',
      dateYmd: EXAM_FUTURE_C,
      targetPct: 72,
      setAt: '2026-06-01',
      localStorage: lsOk,
      locks
    })
    .then(function () {
      assert.strictEqual(emitted.length, 1);
      assert.strictEqual(emitted[0].type, 'keyed-record');
      assert.strictEqual(emitted[0].storageKey, p.STORAGE_KEY);
      emitted.length = 0;
      const lsFail = throwOnExamsKeyLs();
      return p
        .setExamTarget({
          quizId: 'az900',
          dateYmd: EXAM_FUTURE_E,
          targetPct: 80,
          setAt: '2026-06-02',
          localStorage: lsFail,
          locks
        })
        .then(
          function () {
            throw new Error('expected rejection');
          },
          function () {
            assert.strictEqual(emitted.length, 0);
            assert.strictEqual(merge.peekKeyedRecords(p.STORAGE_KEY).length, 0);
          }
        );
    });
}

Promise.all(pending.filter(Boolean))
  .then(function () {
    return test('broadcast keyed-record only after successful persist', runBroadcastAfterWriteTests);
  })
  .then(function () {
    if (failed) {
      console.error('\n' + passed + '/' + (passed + failed) + ' failed');
      process.exit(1);
    }
    console.log('\n' + passed + '/' + passed + ' exams v1 tests passed');
    process.exit(0);
  });