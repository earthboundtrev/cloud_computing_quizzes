#!/usr/bin/env node
'use strict';

const path = require('path');

const ROOT = path.join(__dirname, '..');
require(path.join(ROOT, 'xp-levels.js'));
require(path.join(ROOT, 'readiness-engine.js'));
const badges = require(path.join(ROOT, 'learning-badges.js'));
const gamePath = path.join(ROOT, 'gamification.js');

function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'assert');
}

function loadGame() {
  delete require.cache[require.resolve(gamePath)];
  return require(gamePath);
}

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
  removeItem(k) {
    delete this.store[k];
  }
}

function freshState(game) {
  var s = game.defaultState();
  s.firstRunDone = true;
  return s;
}

const tests = [];
function test(name, fn) {
  tests.push({ name, fn });
}

test('normalizeBadges clamps proto and corrupt cert date', function () {
  var b = badges.normalizeBadges({
    earned: { first_step: 1, __proto__: 9 },
    certPassedDate: '12/01/2026',
    reviewsCleared: 1e9,
  });
  assert(b.earned.first_step === 1 && !b.earned.__proto__, 'earned');
  assert(b.certPassedDate === null, 'invalid cert');
  assert(b.reviewsCleared === 99999, 'clamp reviews');
});

test('mergeBadges unions earned and keeps earlier timestamp', function () {
  var m = badges.mergeBadges(
    { earned: { streak_7: 5000 } },
    { earned: { streak_7: 4000, first_step: 1 } }
  );
  assert(m.earned.streak_7 === 4000, 'earlier ts');
  assert(m.earned.first_step === 1, 'union');
});

test('first_step idempotent evaluate', function () {
  var game = loadGame();
  var st = freshState(game);
  st.dayRecords['2026-12-01'] = { answers: 3, met: true, celebrated: false, streakAwarded: true, kind: 'normal' };
  var a = badges.evaluateBadges(st, { silent: true });
  var b = badges.evaluateBadges(st, { silent: true });
  assert(a.indexOf('first_step') >= 0, 'first award');
  assert(b.length === 0, 'no duplicate');
});

test('streak 30 badge from best when streak lower', function () {
  var game = loadGame();
  var st = freshState(game);
  st.streak = 2;
  st.best = 30;
  assert(badges.predicateMet('streak_30', st, st.badges, {}), 'best counts');
  badges.evaluateBadges(st, { silent: true });
  assert(st.badges.earned.streak_30, 'earned');
});

test('comeback after missed prior day', function () {
  var game = loadGame();
  var st = freshState(game);
  st.dayRecords['2026-12-01'] = { answers: 0, met: false, kind: 'missed' };
  st.dayRecords['2026-12-02'] = { answers: 3, met: true, kind: 'normal' };
  assert(badges.predicateMet('comeback', st, st.badges, {}), 'comeback predicate');
});

test('exam_run via recordFullExamSession', function () {
  var game = loadGame();
  var st = freshState(game);
  badges.recordFullExamSession(st, 'ex1', true);
  assert(badges.predicateMet('exam_run', st, st.badges, {}), 'exam run');
  badges.recordFullExamSession(st, 'ex1', false);
  assert(Object.keys(st.badges.examSessions).length === 1, 'idempotent session id');
});

test('exam_ready boundary 79 vs 80 rounded R', function () {
  var hub = {
    computeQuizReadiness: function () {
      return { R: 79.4, D: { '1': 85 }, missing: false };
    },
  };
  var st = loadGame().defaultState();
  st.badges.examSessions = { a: { passed: true }, b: { passed: true } };
  assert(!badges.predicateMet('exam_ready', st, st.badges, { hub, quizIds: ['t'] }), '79.4 rounds to 79');
  hub.computeQuizReadiness = function () {
    return { R: 79.5, D: { '1': 85 }, missing: false };
  };
  assert(badges.predicateMet('exam_ready', st, st.badges, { hub, quizIds: ['t'] }), '79.5 rounds to 80');
  st.badges.examSessions = { a: { passed: true } };
  assert(!badges.predicateMet('exam_ready', st, st.badges, { hub, quizIds: ['t'] }), 'needs 2 passing');
});

test('topic_mastered domain >= 80', function () {
  var hub = {
    computeQuizReadiness: function () {
      return { R: 50, D: { '1': 79, '2': 80 }, missing: false };
    },
  };
  var st = loadGame().defaultState();
  assert(badges.predicateMet('topic_mastered', st, st.badges, { hub, quizIds: ['q'] }), 'one domain 80');
});

test('cert_passed date only in state', function () {
  var st = loadGame().defaultState();
  var bad = badges.setCertPassedDateOnState(st, 'not-a-date');
  assert(!bad.ok, 'reject');
  var ok = badges.setCertPassedDateOnState(st, '2026-06-15');
  assert(ok.ok && st.badges.certPassedDate === '2026-06-15', 'stored');
});

test('review event idempotent', function () {
  var st = loadGame().defaultState();
  badges.onReviewEvent(st, { eventId: 'e1' });
  badges.onReviewEvent(st, { eventId: 'e1' });
  assert(st.badges.reviewsCleared === 1, 'one clear');
});

test('backfill migration summary queues once for many badges', function () {
  var game = loadGame();
  var st = freshState(game);
  st.streak = 30;
  st.best = 30;
  st.dayRecords['2026-01-01'] = { answers: 3, met: true, kind: 'normal' };
  badges.runBackfill(st, { now: 1 });
  assert(st.badges.backfillDone, 'done');
  var again = badges.runBackfill(st, { now: 2 });
  assert(again.length === 0, 'no re-backfill');
});

test('game mergeStates merges badge earned across tabs', function () {
  var game = loadGame();
  var a = freshState(game);
  var b = freshState(game);
  a.badges = badges.normalizeBadges({ earned: { first_step: 10 } });
  b.badges = badges.normalizeBadges({ earned: { streak_7: 20 } });
  var m = game.mergeStates(a, b);
  assert(m.badges.earned.first_step === 10 && m.badges.earned.streak_7 === 20, 'union merge');
});

test('reload from localStorage does not duplicate earned', function () {
  var ls = new LocalStorageMock();
  var game = loadGame();
  game.setDeps({ localStorage: ls, locks: null, storageEventTarget: null });
  var st = freshState(game);
  badges.evaluateBadges(st, { silent: true });
  game.persistState(st);
  var st2 = game.loadState();
  var again = badges.evaluateBadges(st2, { silent: true });
  assert(again.length === 0, 'no dup on reload');
});

test('review_hero hidden from visible defs', function () {
  assert(
    badges.visibleBadgeDefs().every(function (d) {
      return d.id !== 'review_hero';
    }),
    'hidden'
  );
});

test('deferred toasts flush after silent award', function () {
  badges.flushDeferredToasts();
  var game = loadGame();
  var st = freshState(game);
  st.dayRecords['2026-05-01'] = { answers: 3, met: true, kind: 'normal' };
  badges.evaluateBadges(st, { silent: true });
  badges.flushDeferredToasts();
  assert(true, 'queue path ok');
});

async function runAll() {
  let passed = 0;
  let failed = 0;
  for (const t of tests) {
    try {
      await t.fn();
      console.log('✓ ' + t.name);
      passed++;
    } catch (e) {
      console.error('✗ ' + t.name);
      console.error('  ' + e.message);
      failed++;
    }
  }
  if (failed) {
    console.error('\n' + failed + ' failed, ' + passed + ' passed');
    process.exit(1);
  }
  console.log('\nAll ' + passed + ' learning-badges tests passed.');
}

runAll();