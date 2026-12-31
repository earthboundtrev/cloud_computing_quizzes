#!/usr/bin/env node
'use strict';

/**
 * Unit tests for gamification.js (#68).
 */

const path = require('path');
const fs = require('fs');

const ROOT = path.join(__dirname, '..');
const gamePath = path.join(ROOT, 'gamification.js');
const srsPath = path.join(ROOT, 'srs.js');
const xpPath = path.join(ROOT, 'xp-levels.js');

require(xpPath);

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

class QuotaFailLocalStorage extends LocalStorageMock {
  setItem(k, v) {
    if (k === 'cloudcram_srs_v1') {
      const err = new Error('quota');
      err.name = 'QuotaExceededError';
      throw err;
    }
    super.setItem(k, v);
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'Assertion failed');
}

function loadGame() {
  delete require.cache[require.resolve(gamePath)];
  return require(gamePath);
}

function loadSrs() {
  delete require.cache[require.resolve(srsPath)];
  return require(srsPath);
}

function srsTestKnownQuizIds() {
  const o = Object.create(null);
  ['t1', 't', 'tz', 'la', 'tr', 'q', 'cissp', 't1'].forEach((id) => {
    o[id] = true;
  });
  return o;
}

function srsEnv(atMs, tz) {
  if (tz) process.env.TZ = tz;
  const ls = new LocalStorageMock();
  let nowMs = atMs;
  const game = loadGame();
  game.setDeps({ localStorage: ls, locks: null, storageEventTarget: null, now: () => nowMs });
  const srs = loadSrs();
  srs.setDeps({
    localStorage: ls,
    locks: null,
    storageEventTarget: null,
    now: () => nowMs,
    fetchRetired: false,
    knownQuizIds: srsTestKnownQuizIds()
  });
  return { srs, ls, setNow: (ms) => { nowMs = ms; }, game };
}

const tests = [];

function test(name, fn) {
  tests.push({ name: name, fn: fn });
}

function makeEnv(atMs) {
  const ls = new LocalStorageMock();
  let nowMs = atMs;
  const game = loadGame();
  game.setDeps({
    localStorage: ls,
    now: function () {
      return nowMs;
    },
    locks: null,
    storageEventTarget: null
  });
  return { game, ls, setNow: function (ms) { nowMs = ms; }, now: function () { return nowMs; } };
}

test('corrupt JSON → defaults and corrupt copy once', function () {
  const ls = new LocalStorageMock({ cloudcram_game_v1: '{not json' });
  const game = loadGame();
  game.setDeps({ localStorage: ls, locks: null, storageEventTarget: null });
  const s = game.loadState();
  assert(s.streak === 0, 'default streak');
  assert(ls.getItem('cloudcram_game_v1_corrupt') === '{not json', 'corrupt kept');
  game.loadState();
  assert(ls.getItem('cloudcram_game_v1_corrupt') === '{not json', 'corrupt once');
});

test('migration imports streak only once', function () {
  const ls = new LocalStorageMock({
    cloudcram_study_streak: '12',
    cloudcram_study_last_date: '2026-11-02'
  });
  const game = loadGame();
  game.setDeps({
    localStorage: ls,
    locks: null,
    storageEventTarget: null,
    now: function () { return Date.parse('2026-11-02T12:00:00'); }
  });
  const a = game.loadState();
  game.persistState(a);
  const b = game.loadState();
  assert(b.streak === 12 && b.best === 12, 'streak 12');
  assert(b.migratedFrom === 'study_streak_v0', 'migrated flag');
  assert(ls.getItem('cloudcram_study_streak') === '12', 'old key untouched');
  game.persistState(b);
  const c = game.loadState();
  assert(c.streak === 12, 'stable on reload');
});

test('goal met twice same day → streak +1 only', async function () {
  const env = makeEnv(Date.parse('2026-11-02T10:00:00'));
  await env.game.recordAnswer('s1', 'q1');
  await env.game.recordAnswer('s1', 'q2');
  await env.game.recordAnswer('s1', 'q3');
  let snap = env.game.getSnapshot();
  assert(snap.streak === 1, 'streak 1 after goal');
  await env.game.recordAnswer('s2', 'q4');
  snap = env.game.getSnapshot();
  assert(snap.streak === 1, 'still streak 1');
});

test('freezes: 7 days → 1, 14 → 2, 21 → still 2', function () {
  const env = makeEnv(Date.parse('2026-01-01T12:00:00'));
  for (let d = 0; d < 7; d++) {
    env.setNow(Date.parse('2026-01-' + String(1 + d).padStart(2, '0') + 'T12:00:00'));
    env.game.syncWrite(function (st) {
      env.game.processCalendar(st, env.now());
      env.game.onGoalMet(st, env.game.todayStr(new Date(env.now())));
      return st;
    });
  }
  let s = env.game.loadState();
  assert(s.freezes === 1, '7 days → 1 freeze');
  for (let d = 7; d < 14; d++) {
    env.setNow(Date.parse('2026-01-' + String(1 + d).padStart(2, '0') + 'T12:00:00'));
    env.game.syncWrite(function (st) {
      env.game.processCalendar(st, env.now());
      env.game.onGoalMet(st, env.game.todayStr(new Date(env.now())));
      return st;
    });
  }
  s = env.game.loadState();
  assert(s.freezes === 2, '14 days → 2 freezes');
  for (let d = 14; d < 21; d++) {
    env.setNow(Date.parse('2026-01-' + String(1 + d).padStart(2, '0') + 'T12:00:00'));
    env.game.syncWrite(function (st) {
      env.game.processCalendar(st, env.now());
      env.game.onGoalMet(st, env.game.todayStr(new Date(env.now())));
      return st;
    });
  }
  s = env.game.loadState();
  assert(s.freezes === 2, '21 days still 2');
});

test('repair offered within 48h not after', function () {
  const opened = Date.parse('2026-06-01T12:00:00');
  const env = makeEnv(opened);
  env.game.syncWrite(function (st) {
    st.repair = { openedAt: opened, streakAtBreak: 5, metDays: [], maxNow: opened };
    return st;
  });
  assert(env.game.repairOfferActive(env.game.loadState(), opened + 47 * 3600000 + 59 * 60000), '47:59 active');
  assert(!env.game.repairOfferActive(env.game.loadState(), opened + 48 * 3600000 + 60000), '48:01 inactive');
});

test('best never decreases', function () {
  const env = makeEnv(Date.parse('2026-03-01T12:00:00'));
  env.game.syncWrite(function (st) {
    st.best = 10;
    st.streak = 0;
    return st;
  });
  const s = env.game.loadState();
  assert(s.best === 10, 'best preserved');
});

test('vacation rejects 15 days and third use in 365 days', async function () {
  const env = makeEnv(Date.parse('2026-01-01T12:00:00'));
  let r = await env.game.startVacation(15);
  assert(!r.ok, '15 rejected');
  env.game.syncWrite(function (st) {
    st.vacationUses = [
      { at: Date.parse('2025-06-01'), days: 3 },
      { at: Date.parse('2025-09-01'), days: 3 }
    ];
    return st;
  });
  r = await env.game.startVacation(3);
  assert(!r.ok && r.error === 'limit', 'third use rejected');
});

test('clock back: no extra streak award', function () {
  const env = makeEnv(Date.parse('2026-04-09T12:00:00'));
  env.game.syncWrite(function (st) {
    st.lastSeenDate = '2026-04-12';
    st.streak = 3;
    st.best = 3;
    st.lastProcessedDate = '2026-04-12';
    st.firstRunDone = true;
    return st;
  });
  const snap = env.game.getSnapshot();
  assert(snap.streak === 3, 'streak unchanged');
});

test('mergeStates union dedup prevents double count', function () {
  const game = loadGame();
  const a = game.defaultState();
  const b = game.defaultState();
  a.answerDedup['s:q1'] = true;
  b.answerDedup['s:q2'] = true;
  a.dayRecords['2026-05-01'] = { answers: 1, met: false, celebrated: false, streakAwarded: false, kind: 'normal' };
  b.dayRecords['2026-05-01'] = { answers: 2, met: false, celebrated: false, streakAwarded: false, kind: 'normal' };
  const m = game.mergeStates(a, b);
  assert(m.dayRecords['2026-05-01'].answers === 2, 'max answers');
  assert(m.answerDedup['s:q1'] && m.answerDedup['s:q2'], 'union dedup');
});

test('changing goal when today met schedules pending', async function () {
  const env = makeEnv(Date.parse('2026-07-01T12:00:00'));
  env.game.syncWrite(function (st) {
    st.firstRunDone = true;
    st.lastProcessedDate = '2026-07-01';
    st.lastSeenDate = '2026-07-01';
    st.dayRecords['2026-07-01'] = { answers: 3, met: true, celebrated: true, streakAwarded: true, kind: 'normal' };
    return st;
  });
  const res = await env.game.setDailyGoal(10);
  assert(res.ok && res.message === 'Your new goal starts tomorrow', 'tomorrow message');
  const s = env.game.loadState();
  assert(s.pendingGoal && s.pendingGoal.goal === 10, 'pending goal');
});

test('two-tab merge: concurrent answers sum without duplicate dedup keys', async function () {
  const ls = new LocalStorageMock();
  const gameA = loadGame();
  const gameB = loadGame();
  const now = Date.parse('2026-08-01T12:00:00');
  const deps = {
    localStorage: ls,
    now: function () { return now; },
    locks: null,
    storageEventTarget: null
  };
  gameA.setDeps(deps);
  gameB.setDeps(deps);
  gameA.syncWrite(function (st) {
    st.firstRunDone = true;
    st.lastProcessedDate = '2026-08-01';
    st.lastSeenDate = '2026-08-01';
    return st;
  });
  await Promise.all([
    gameA.recordAnswer('tab-a', 'q1'),
    gameB.recordAnswer('tab-b', 'q1')
  ]);
  const snap = gameA.getSnapshot();
  assert(snap.answers === 2, 'both tabs counted');
});

function makeSharedLocksMock() {
  let chain = Promise.resolve();
  return {
    request: function (_name, fn) {
      chain = chain.then(function () {
        return Promise.resolve(fn());
      });
      return chain;
    }
  };
}

test('two-tab interleaved concurrent answers: no loss or double count', async function () {
  const ls = new LocalStorageMock();
  const locks = makeSharedLocksMock();
  const now = Date.parse('2026-08-15T12:00:00');
  const deps = {
    localStorage: ls,
    now: function () { return now; },
    locks: locks,
    storageEventTarget: null
  };
  const gameA = loadGame();
  const gameB = loadGame();
  gameA.setDeps(deps);
  gameB.setDeps(deps);
  gameA.syncWrite(function (st) {
    st.firstRunDone = true;
    st.lastProcessedDate = '2026-08-15';
    st.lastSeenDate = '2026-08-15';
    return st;
  });
  const expectedKeys = [];
  const ops = [];
  for (let q = 1; q <= 4; q++) {
    expectedKeys.push('2026-08-15:tab-a:q' + q);
    expectedKeys.push('2026-08-15:tab-b:q' + q);
    ops.push(gameA.recordAnswer('tab-a', 'q' + q));
    ops.push(gameB.recordAnswer('tab-b', 'q' + q));
  }
  await Promise.all(ops);
  const raw = JSON.parse(ls.getItem('cloudcram_game_v1'));
  const dedupKeys = Object.keys(raw.answerDedup);
  assert(dedupKeys.length === 8, 'eight dedup keys, got ' + dedupKeys.length);
  expectedKeys.forEach(function (k) {
    assert(raw.answerDedup[k], 'missing key ' + k);
  });
  const snap = gameA.getSnapshot();
  assert(snap.answers === 8, 'snapshot answers 8, got ' + snap.answers);
  await Promise.all([
    gameA.recordAnswer('tab-a', 'q1'),
    gameB.recordAnswer('tab-b', 'q2')
  ]);
  const raw2 = JSON.parse(ls.getItem('cloudcram_game_v1'));
  assert(Object.keys(raw2.answerDedup).length === 8, 'idempotent replay keeps 8 keys');
  assert(gameA.getSnapshot().answers === 8, 'no double count after replay');
});

test('Monday meet then Wednesday open marks Tuesday missed', function () {
  const env = makeEnv(Date.parse('2026-10-05T20:00:00'));
  env.game.syncWrite(function (st) {
    st.firstRunDone = true;
    st.streak = 1;
    st.lastSeenDate = '2026-10-05';
    st.lastProcessedDate = '2026-10-05';
    st.lastProcessWallMs = Date.parse('2026-10-05T20:00:00');
    st.dayRecords['2026-10-05'] = { answers: 3, met: true, celebrated: true, streakAwarded: true, kind: 'normal' };
    return st;
  });
  env.setNow(Date.parse('2026-10-07T08:00:00'));
  env.game.syncWrite(function (st) {
    env.game.processCalendar(st, env.now());
    return st;
  });
  const s = env.game.loadState();
  assert(s.dayRecords['2026-10-06'] && s.dayRecords['2026-10-06'].kind === 'missed', 'Tuesday missed');
});

test('unmet prior day finalized on next calendar day', function () {
  const env = makeEnv(Date.parse('2026-09-03T12:00:00'));
  env.game.syncWrite(function (st) {
    st.firstRunDone = true;
    st.streak = 1;
    st.lastSeenDate = '2026-09-01';
    st.lastProcessedDate = '2026-09-01';
    st.dayRecords['2026-09-01'] = { answers: 3, met: true, celebrated: true, streakAwarded: true, kind: 'normal' };
    return st;
  });
  env.setNow(Date.parse('2026-09-03T12:00:00'));
  env.game.syncWrite(function (st) {
    env.game.processCalendar(st, env.now());
    return st;
  });
  const s = env.game.loadState();
  assert(s.dayRecords['2026-09-02'] && s.dayRecords['2026-09-02'].kind === 'missed', 'Sep 2 missed');
});

test('clock back does not extend repair success window', function () {
  const opened = Date.parse('2026-06-01T12:00:00');
  const env = makeEnv(opened + 50 * 3600000);
  env.game.syncWrite(function (st) {
    st.repair = { openedAt: opened, streakAtBreak: 4, metDays: ['2026-06-02'], missedDay: '2026-06-01', maxNow: opened + 80 * 3600000 };
    st.maxTimestampSeen = opened + 80 * 3600000;
    return st;
  });
  env.setNow(opened + 10 * 3600000);
  env.game.syncWrite(function (st) {
    env.game.onGoalMet(st, '2026-06-03');
    return st;
  });
  const s = env.game.loadState();
  assert(s.repair, 'repair still open after clock back');
  assert(s.streak !== 4 || s.repair, 'repair not completed via max timestamp after clock back');
});

test('unknown version keeps corrupt blob once', function () {
  const ls = new LocalStorageMock({ cloudcram_game_v1: JSON.stringify({ v: 99, streak: 99 }) });
  const game = loadGame();
  game.setDeps({ localStorage: ls, locks: null, storageEventTarget: null });
  const s = game.loadState();
  assert(s.streak === 0, 'defaults');
  assert(ls.getItem('cloudcram_game_v1_corrupt'), 'corrupt stored');
});

test('mergeStates drops stale open repair when other tab restored streak', function () {
  const game = loadGame();
  const completed = game.defaultState();
  completed.streak = 5;
  completed.repair = null;
  completed.hadStreakBreak = false;
  completed.lastRepairCompletedAt = 200;
  const stale = game.defaultState();
  stale.streak = 0;
  stale.repair = { openedAt: 50, streakAtBreak: 5, metDays: [], missedDay: '2026-01-01', maxNow: 50 };
  stale.hadStreakBreak = true;
  stale.dayRecords['2026-01-01'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  completed.dayRecords['2026-01-01'] = { answers: 3, met: true, celebrated: true, streakAwarded: true, kind: 'repaired' };
  const m = game.mergeStates(completed, stale);
  const m2 = game.mergeStates(stale, completed);
  assert(m.repair === null, 'repair cleared');
  assert(m.streak === 5, 'streak restored, was ' + m.streak);
  assert(m2.streak === 5, 'streak restored either order, was ' + m2.streak);
});

test('mergeStates reconciles answer counts from dedup keys', function () {
  const game = loadGame();
  const a = game.defaultState();
  const b = game.defaultState();
  a.dayRecords['2026-05-02'] = { answers: 1, met: false, celebrated: false, streakAwarded: false, kind: 'normal' };
  b.answerDedup['2026-05-02:s1:q1'] = true;
  b.answerDedup['2026-05-02:s2:q2'] = true;
  const m = game.mergeStates(a, b);
  assert(m.dayRecords['2026-05-02'].answers === 2, 'answers from dedup');
});

test('both tabs with historic miss keep higher rebuilt streak', function () {
  const game = loadGame();
  const live = game.defaultState();
  live.streak = 10;
  live.dayRecords['2026-01-01'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  const stale = game.defaultState();
  stale.streak = 0;
  stale.dayRecords['2026-01-01'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  const m = game.mergeStates(live, stale);
  assert(m.streak === 10, 'max streak when both carry same historic miss, got ' + m.streak);
});

test('rebuilt streak not minned by historic missed day', function () {
  const game = loadGame();
  const live = game.defaultState();
  live.streak = 5;
  live.dayRecords['2026-01-01'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  const stale = game.defaultState();
  stale.streak = 4;
  const m = game.mergeStates(live, stale);
  assert(m.streak === 5, 'max streak when both nonzero, got ' + m.streak);
});

test('unmet missed day keeps min streak vs stale high tab', function () {
  const game = loadGame();
  const live = game.defaultState();
  live.streak = 1;
  live.hadStreakBreak = false;
  live.dayRecords['2026-03-01'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  const stale = game.defaultState();
  stale.streak = 12;
  const m = game.mergeStates(live, stale);
  assert(m.streak === 1, 'unmet miss keeps lower live streak, got ' + m.streak);
});

test('new miss beats stale resolved repair merge', function () {
  const game = loadGame();
  const live = game.defaultState();
  live.streak = 0;
  live.hadStreakBreak = true;
  live.lastRepairCompletedAt = 5000;
  live.dayRecords['2026-03-01'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  const stale = game.defaultState();
  stale.streak = 12;
  stale.repair = { openedAt: 6000, streakAtBreak: 12, metDays: [], missedDay: '2026-02-01', maxNow: 6000 };
  stale.lastRepairCompletedAt = 5000;
  const m = game.mergeStates(live, stale);
  assert(m.streak === 0, 'new miss keeps streak 0, got ' + m.streak);
});

test('union repair metDays completes repair', function () {
  const game = loadGame();
  const a = game.defaultState();
  const b = game.defaultState();
  const rep = { openedAt: 100, streakAtBreak: 4, metDays: ['2026-04-01'], missedDay: '2026-03-31', maxNow: 100 };
  a.repair = rep;
  a.streak = 0;
  a.lastRepairCompletedAt = 0;
  b.repair = Object.assign({}, rep, { metDays: ['2026-04-02'] });
  b.streak = 0;
  b.lastRepairCompletedAt = 0;
  const m = game.mergeStates(a, b);
  assert(m.repair === null, 'repair completed');
  assert(m.streak === 4, 'streak restored');
});

test('merge met day clears open repair and keeps higher streak', function () {
  const game = loadGame();
  const missedSide = game.defaultState();
  missedSide.streak = 0;
  missedSide.repair = { openedAt: 1, streakAtBreak: 5, metDays: [], missedDay: '2026-10-05', maxNow: 1 };
  missedSide.dayRecords['2026-10-05'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  const metSide = game.defaultState();
  metSide.streak = 5;
  metSide.dayRecords['2026-10-05'] = { answers: 3, met: true, celebrated: true, streakAwarded: true, kind: 'normal' };
  const m = game.mergeStates(missedSide, metSide);
  assert(m.repair === null, 'repair cleared when day met');
  assert(m.streak === 5, 'streak max when day met, got ' + m.streak);
});

test('repair metDays defaults when missing', function () {
  const game = loadGame();
  const ls = new LocalStorageMock({
    cloudcram_game_v1: JSON.stringify({
      v: 1,
      dailyGoal: 3,
      streak: 0,
      best: 0,
      freezes: 0,
      firstRunDone: true,
      lastProcessedDate: '2026-11-02',
      lastSeenDate: '2026-11-02',
      repair: { openedAt: 1, streakAtBreak: 3, missedDay: '2026-11-01' },
      dayRecords: {},
      answerDedup: {}
    })
  });
  game.setDeps({ localStorage: ls, locks: null, storageEventTarget: null, now: function () { return Date.parse('2026-11-02T12:00:00'); } });
  return game.recordAnswer('s1', 'q1').then(function () {
    return game.recordAnswer('s1', 'q2');
  }).then(function () {
    return game.recordAnswer('s1', 'q3');
  }).then(function () {
    assert(true, 'no throw');
  });
});

test('vacation days are not finalized as missed after vacation ends', function () {
  const env = makeEnv(Date.parse('2026-01-08T12:00:00'));
  env.game.syncWrite(function (st) {
    st.firstRunDone = true;
    st.streak = 5;
    st.lastProcessedDate = '2026-01-01';
    st.lastSeenDate = '2026-01-01';
    st.vacation = { start: '2026-01-01', end: '2026-01-07', days: 7 };
    st.vacationStartedAt = Date.parse('2026-01-01T12:00:00');
    return st;
  });
  env.game.syncWrite(function (st) {
    env.game.processCalendar(st, env.now());
    return st;
  });
  const s = env.game.loadState();
  assert(s.streak === 5, 'streak unchanged after vacation, got ' + s.streak);
  assert(!s.dayRecords['2026-01-03'] || s.dayRecords['2026-01-03'].kind !== 'missed', 'vacation day not missed');
});

test('open repair merge keeps live streak after goal met during repair', function () {
  const game = loadGame();
  const live = game.defaultState();
  live.streak = 1;
  live.repair = {
    openedAt: 100,
    streakAtBreak: 8,
    metDays: ['2026-06-05'],
    missedDay: '2026-06-02',
    missedDays: ['2026-06-02', '2026-06-03'],
    maxNow: 100
  };
  live.dayRecords['2026-06-05'] = { answers: 3, met: true, celebrated: false, streakAwarded: true, kind: 'normal' };
  const stale = game.defaultState();
  stale.streak = 0;
  stale.repair = Object.assign({}, live.repair, { metDays: [] });
  const m = game.mergeStates(live, stale);
  assert(m.streak === 1, 'live streak kept during repair merge, got ' + m.streak);
});

test('newer unmet miss wins streak over stale high tab with old miss', function () {
  const game = loadGame();
  const live = game.defaultState();
  live.streak = 0;
  live.dayRecords['2026-01-01'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  live.dayRecords['2026-02-01'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  const stale = game.defaultState();
  stale.streak = 10;
  stale.dayRecords['2026-01-01'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  const m = game.mergeStates(live, stale);
  assert(m.streak === 0, 'live newer miss keeps streak 0, got ' + m.streak);
});

test('new break after past repair uses min streak not stale max', function () {
  const game = loadGame();
  const live = game.defaultState();
  live.streak = 0;
  live.hadStreakBreak = true;
  live.lastRepairCompletedAt = 1000;
  live.dayRecords['2026-02-01'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  const stale = game.defaultState();
  stale.streak = 12;
  stale.lastRepairCompletedAt = 1000;
  const m = game.mergeStates(live, stale);
  assert(m.streak === 0, 'new break keeps streak 0, got ' + m.streak);
});

test('legacy repair object syncs gap days from dayRecords on merge', function () {
  const game = loadGame();
  const legacy = game.defaultState();
  legacy.streak = 0;
  legacy.repair = {
    openedAt: 100,
    streakAtBreak: 8,
    metDays: [],
    missedDay: '2026-06-02',
    maxNow: 100
  };
  legacy.dayRecords['2026-06-02'] = { answers: 3, met: true, celebrated: true, streakAwarded: true, kind: 'normal' };
  legacy.dayRecords['2026-06-03'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  const stale = game.defaultState();
  stale.streak = 0;
  stale.repair = Object.assign({}, legacy.repair);
  stale.dayRecords['2026-06-02'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  stale.dayRecords['2026-06-03'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  const m = game.mergeStates(legacy, stale);
  assert(m.repair !== null, 'repair open while jun 3 unmet');
});

test('merge clears repair when every gap day already met', function () {
  const game = loadGame();
  const stale = game.defaultState();
  stale.streak = 0;
  stale.repair = {
    openedAt: 100,
    streakAtBreak: 8,
    metDays: [],
    missedDay: '2026-06-02',
    missedDays: ['2026-06-02', '2026-06-03'],
    maxNow: 100
  };
  stale.dayRecords['2026-06-02'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  stale.dayRecords['2026-06-03'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  const live = game.defaultState();
  live.streak = 10;
  live.dayRecords['2026-06-02'] = { answers: 3, met: true, celebrated: true, streakAwarded: true, kind: 'normal' };
  live.dayRecords['2026-06-03'] = { answers: 3, met: true, celebrated: true, streakAwarded: true, kind: 'normal' };
  const m = game.mergeStates(stale, live);
  assert(m.repair === null, 'stale repair cleared');
  assert(m.streak === 10, 'live streak kept, got ' + m.streak);
});

test('merge keeps multi-day repair if only first missed day met', function () {
  const game = loadGame();
  const openRepair = game.defaultState();
  openRepair.streak = 0;
  openRepair.repair = {
    openedAt: 100,
    streakAtBreak: 8,
    metDays: [],
    missedDay: '2026-06-02',
    missedDays: ['2026-06-02', '2026-06-03'],
    maxNow: 100
  };
  openRepair.dayRecords['2026-06-02'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  openRepair.dayRecords['2026-06-03'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  const metFirst = game.defaultState();
  metFirst.streak = 0;
  metFirst.repair = Object.assign({}, openRepair.repair);
  metFirst.dayRecords['2026-06-02'] = { answers: 3, met: true, celebrated: true, streakAwarded: true, kind: 'normal' };
  metFirst.dayRecords['2026-06-03'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  const m = game.mergeStates(openRepair, metFirst);
  assert(m.repair !== null, 'repair stays open');
  assert(m.dayRecords['2026-06-03'].kind === 'missed', 'second gap day still missed');
});

test('settings revision survives clock back on merge', function () {
  const game = loadGame();
  const early = game.defaultState();
  early.dailyGoal = 10;
  early.settingsRevision = { soundOn: 0, goal: 1000 };
  early.maxTimestampSeen = 1000;
  const late = game.defaultState();
  late.dailyGoal = 3;
  late.settingsRevision = { soundOn: 0, goal: 100 };
  late.maxTimestampSeen = 1000;
  assert(game.mergeStates(late, early).dailyGoal === 10, 'higher rev wins after clock back');
});

test('non-consecutive gap misses keep repair until all gap days met', function () {
  const game = loadGame();
  const a = game.defaultState();
  a.streak = 0;
  a.repair = { openedAt: 100, streakAtBreak: 8, metDays: [], missedDay: '2026-06-02', maxNow: 100 };
  a.dayRecords['2026-06-02'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  a.dayRecords['2026-06-03'] = { answers: 3, met: true, celebrated: true, streakAwarded: true, kind: 'normal' };
  a.dayRecords['2026-06-04'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  const b = game.defaultState();
  b.streak = 0;
  b.repair = Object.assign({}, a.repair);
  b.dayRecords['2026-06-02'] = { answers: 3, met: true, celebrated: true, streakAwarded: true, kind: 'normal' };
  b.dayRecords['2026-06-03'] = b.dayRecords['2026-06-02'];
  b.dayRecords['2026-06-04'] = { answers: 0, met: false, celebrated: false, streakAwarded: false, kind: 'missed' };
  const m = game.mergeStates(a, b);
  assert(m.repair !== null, 'repair stays while jun 4 missed');
});

test('mergeStates soundOn uses latest settings revision not AND', function () {
  const game = loadGame();
  const onTab = game.defaultState();
  onTab.soundOn = true;
  onTab.settingsRevision = { soundOn: 200, goal: 0 };
  const offTab = game.defaultState();
  offTab.soundOn = false;
  offTab.settingsRevision = { soundOn: 50, goal: 0 };
  assert(game.mergeStates(onTab, offTab).soundOn === true, 'newer on wins');
  assert(game.mergeStates(offTab, onTab).soundOn === true, 'newer on wins either order');
});

test('mergeStates goal uses latest settings revision over stale answer tab', function () {
  const game = loadGame();
  const answerTab = game.defaultState();
  answerTab.dailyGoal = 3;
  answerTab.settingsRevision = { soundOn: 0, goal: 0 };
  const settingsTab = game.defaultState();
  settingsTab.dailyGoal = 10;
  settingsTab.settingsRevision = { soundOn: 0, goal: 500 };
  assert(game.mergeStates(answerTab, settingsTab).dailyGoal === 10, 'goal from settings tab');
  assert(game.mergeStates(settingsTab, answerTab).dailyGoal === 10, 'goal from settings either order');
});

test('completeFirstRun implicit default does not bump goal revision', function () {
  const env = makeEnv(Date.parse('2026-11-22T12:00:00Z'));
  return env.game
    .completeFirstRun({ goal: 3, soundOn: true, implicitDefaultGoal: true })
  .then(function () {
    const s = env.game.loadState();
    assert(s.dailyGoal === 3, 'goal applied');
    assert(s.settingsRevision.goal === 0, 'implicit picker leaves goal revision at 0');
  });
});

test('mergeStates imported goal wins over implicit first-run default', function () {
  const game = loadGame();
  const local = game.defaultState();
  local.firstRunDone = true;
  local.dailyGoal = 3;
  local.settingsRevision = { soundOn: 0, goal: 0 };
  const imported = game.defaultState();
  imported.dailyGoal = 10;
  imported.settingsRevision = { soundOn: 0, goal: 50 };
  assert(game.mergeStates(local, imported).dailyGoal === 10, 'imported goal');
  assert(game.mergeStates(imported, local).dailyGoal === 10, 'imported goal either order');
});

test('mergeStates explicit first-run goal keeps higher revision', function () {
  const game = loadGame();
  const local = game.defaultState();
  local.dailyGoal = 20;
  local.settingsRevision = { soundOn: 0, goal: 10000 };
  const imported = game.defaultState();
  imported.dailyGoal = 10;
  imported.settingsRevision = { soundOn: 0, goal: 100 };
  assert(game.mergeStates(local, imported).dailyGoal === 20, 'explicit local goal wins');
});

test('multi-day gap repair marks every missed day repaired on success', function () {
  const env = makeEnv(Date.parse('2026-06-01T12:00:00'));
  env.game.syncWrite(function (st) {
    st.firstRunDone = true;
    st.streak = 8;
    st.lastProcessedDate = '2026-06-01';
    st.lastSeenDate = '2026-06-01';
    st.dayRecords['2026-06-01'] = { answers: 3, met: true, celebrated: true, streakAwarded: true, kind: 'normal' };
    return st;
  });
  env.setNow(Date.parse('2026-06-04T12:00:00'));
  env.game.syncWrite(function (st) {
    env.game.processCalendar(st, env.now());
    return st;
  });
  const mid = env.game.loadState();
  assert(mid.repair && mid.repair.missedDays && mid.repair.missedDays.length === 2, 'two missed days tracked');
  env.game.syncWrite(function (st) {
    env.game.onGoalMet(st, '2026-06-04');
    return st;
  });
  env.setNow(Date.parse('2026-06-05T12:00:00'));
  env.game.syncWrite(function (st) {
    env.game.processCalendar(st, env.now());
    env.game.onGoalMet(st, '2026-06-05');
    return st;
  });
  const done = env.game.loadState();
  assert(done.repair === null, 'repair done');
  assert(done.streak === 8, 'streak restored');
  assert(done.dayRecords['2026-06-02'].kind === 'repaired', 'tue repaired');
  assert(done.dayRecords['2026-06-03'].kind === 'repaired', 'wed repaired');
});

test('mergeStates does not double repairUses when merging identical state', function () {
  const game = loadGame();
  const s = game.defaultState();
  s.repairUses = [1000];
  const m = game.mergeStates(s, s);
  assert(m.repairUses.length === 1, 'repairUses length 1');
});

test('lint scans gamification.js', function () {
  const lintSrc = fs.readFileSync(path.join(ROOT, 'scripts/lint-storage-keys.js'), 'utf8');
  assert(lintSrc.indexOf('gamification.js') >= 0, 'lint scans gamification.js');
});

test('SRS nextStepAfterCorrect ladder', function () {
  const srs = loadSrs();
  assert(srs.nextStepAfterCorrect(1) === 2, 'step 1→2');
  assert(srs.nextStepAfterCorrect(5) === null, 'step 5 done');
  assert(srs.STEP_INTERVALS.join(',') === '1,3,7,14,30', 'intervals');
});

test('SRS miss then +1 day due (America/New_York)', function () {
  const { srs, setNow } = srsEnv(Date.parse('2026-03-07T23:59:00-05:00'), 'America/New_York');
  return srs.recordResult('t1', 'q1', false, {}).then(function () {
    setNow(Date.parse('2026-03-08T12:00:00-04:00'));
    assert(srs.countDueTotal() >= 1, 'due after calendar day');
    const item = srs.loadState().items['t1:q1'];
    assert(item && item.step === 1, 'reset step');
  });
});

test('SRS DST spring-forward counts one calendar day', function () {
  const { srs, setNow } = srsEnv(Date.parse('2026-03-07T12:00:00-05:00'), 'America/New_York');
  return srs.recordResult('t1', 'q2', false, {}).then(function () {
    setNow(Date.parse('2026-03-08T12:00:00-04:00'));
    assert(srs.isDue(srs.loadState().items['t1:q2'], srs.todayStr()), 'due on spring-forward Sunday');
  });
});

test('SRS one forward step per id per day', function () {
  const { srs, setNow } = srsEnv(Date.parse('2026-11-02T10:00:00Z'));
  return srs
    .recordResult('t1', 'q3', false, {})
    .then(function () {
      setNow(Date.parse('2026-11-03T10:00:00Z'));
      return srs.recordResult('t1', 'q3', true, {});
    })
    .then(function () {
      return srs.recordResult('t1', 'q3', true, {});
    })
    .then(function () {
      var it = srs.loadState().items['t1:q3'];
      assert(it.step === 2, 'only one ladder advance same day');
    });
});

test('SRS mergeItems keeps higher rev', function () {
  const srs = loadSrs();
  srs.setDeps({ knownQuizIds: srsTestKnownQuizIds() });
  const a = { v: 1, items: { 't:1': { step: 1, due: '2026-11-01', rev: 1, phase: 'ladder' } }, mastered: {} };
  const b = { v: 1, items: { 't:1': { step: 2, due: '2026-11-04', rev: 5, phase: 'ladder' } }, mastered: {} };
  const m = srs.mergeItems(a, b);
  assert(m.items['t:1'].rev === 5, 'higher rev wins');
  assert(m.items['t:1'].step === 2, 'incoming step');
});

test('SRS timezone due (Asia/Tokyo)', function () {
  const { srs, setNow } = srsEnv(Date.parse('2026-11-01T10:00:00+09:00'), 'Asia/Tokyo');
  return srs.recordResult('tz', 'a', false, {}).then(function () {
    setNow(Date.parse('2026-11-02T00:30:00+09:00'));
    assert(srs.countDueTotal() >= 1, 'due Tokyo next day');
  });
});

test('SRS DST fall-back counts one calendar day (America/Los_Angeles)', function () {
  const { srs, setNow } = srsEnv(Date.parse('2026-10-31T23:30:00-07:00'), 'America/Los_Angeles');
  return srs.recordResult('la', 'fb', false, {}).then(function () {
    setNow(Date.parse('2026-11-01T12:00:00-08:00'));
    assert(srs.isDue(srs.loadState().items['la:fb'], srs.todayStr()), 'due after fall-back Sunday');
  });
});

test('SRS miss 23:59 due next local day (America/Los_Angeles)', function () {
  const { srs, setNow } = srsEnv(Date.parse('2026-03-07T23:59:00-08:00'), 'America/Los_Angeles');
  return srs.recordResult('la', 'late', false, {}).then(function () {
    setNow(Date.parse('2026-03-08T08:00:00-07:00'));
    assert(srs.countDueTotal() >= 1, 'due after +1 calendar day LA');
    assert(srs.isDue(srs.loadState().items['la:late'], srs.todayStr()), 'item due');
  });
});

test('SRS travel Tokyo to LA no double advance or skip', function () {
  const { srs, setNow } = srsEnv(Date.parse('2026-11-01T23:30:00+09:00'), 'Asia/Tokyo');
  return srs.recordResult('tr', 'q1', false, {}).then(function () {
    const dueTokyo = srs.loadState().items['tr:q1'].due;
    process.env.TZ = 'America/Los_Angeles';
    setNow(Date.parse('2026-11-01T06:30:00-08:00'));
  assert(!srs.isDue(srs.loadState().items['tr:q1'], srs.todayStr()), 'same instant not due in LA yet');
    assert(srs.loadState().items['tr:q1'].due === dueTokyo, 'due date unchanged by TZ travel');
    setNow(Date.parse('2026-11-02T12:00:00-08:00'));
    return srs.recordResult('tr', 'q1', true, {}).then(function () {
      return srs.recordResult('tr', 'q1', true, {});
    }).then(function () {
      assert(srs.loadState().items['tr:q1'].step === 2, 'single ladder step after travel');
    });
  });
});

test('SRS sanitize drops malformed oversize proto bad keys', function () {
  const srs = loadSrs();
  srs.shutdownForTests();
  srs.setDeps({ knownQuizIds: srsTestKnownQuizIds() });
  const over = srs.parseSrsRawString('{"v":1}'.padStart(srs.MAX_SRS_BLOB_CHARS + 2, 'x'));
  assert(!over.ok, 'oversize blob rejected');
  const bad = srs.parseSrsRawString('{not-json');
  assert(!bad.ok, 'malformed json rejected');
  const st = srs.sanitizeState({
    v: 1,
    items: {
      __proto__: { step: 1, due: '2026-12-01', rev: 1 },
      constructor: { step: 1, due: '2026-12-01', rev: 1 },
      'Bad Id:UPPER': { step: 1, due: '2026-12-01', rev: 1 },
      't:bad-date': { step: 1, due: '12/01/2026', rev: 1 },
      't:step-range': { step: 99, due: '2026-12-01', rev: 1 },
      't:rev-range': { step: 1, due: '2026-12-01', rev: 99999999999 },
      't:ok': { step: 1, due: '2026-12-01', rev: 2, phase: 'ladder' }
    },
    mastered: { 't:ok': true, 'evil': true }
  });
  assert(st.items['t:ok'] && st.items['t:ok'].step === 1, 'valid item kept');
  assert(!st.items.__proto__ && !st.items['t:step-range'], 'invalid dropped');
  assert(st.mastered['t:ok'] === true, 'mastered kept for valid key');
});

test('SRS unparseable stored blob allows recovery write', function () {
  const ls = new LocalStorageMock({ cloudcram_srs_v1: '{not json' });
  const srs = loadSrs();
  srs.shutdownForTests();
  srs.setDeps({
    localStorage: ls,
    locks: null,
    storageEventTarget: null,
    now: () => Date.now(),
    fetchRetired: false,
    knownQuizIds: srsTestKnownQuizIds()
  });
  assert(Object.keys(srs.loadState().items).length === 0, 'in-memory empty view');
  return srs.ensureMigrated().then(function () {
    const raw = ls.getItem('cloudcram_srs_v1');
    assert(raw && raw.indexOf('migratedAt') >= 0, 'valid JSON written over corrupt blob');
    assert(srs.loadState().migratedAt, 'migration persisted');
  });
});

test('SRS bad import leaves storage unchanged', function () {
  const good = JSON.stringify({
    v: 1,
    items: { 't:q1': { step: 1, due: '2026-12-01', rev: 2, phase: 'ladder' } },
    mastered: {}
  });
  const ls = new LocalStorageMock({ cloudcram_srs_v1: good });
  const srs = loadSrs();
  srs.shutdownForTests();
  srs.setDeps({
    localStorage: ls,
    locks: null,
    storageEventTarget: null,
    now: () => Date.now(),
    fetchRetired: false,
    knownQuizIds: srsTestKnownQuizIds()
  });
  return srs.importState('{bad-import').then(function (result) {
    assert(result === null, 'import rejected');
    assert(ls.getItem('cloudcram_srs_v1') === good, 'good blob unchanged');
  });
});

test('SRS ignores oversized storage-event peer value', function () {
  const srs = loadSrs();
  srs.shutdownForTests();
  const max = srs.MAX_SRS_BLOB_CHARS;
  srs.ingestPeerStorageValue('z'.repeat(max + 10));
  srs.ingestPeerStorageValue('{bad');
  assert(srs.loadState().items && typeof srs.loadState().items === 'object', 'load still works');
});

test('SRS pickReviewHref uses QUIZ_CONFIG only', function () {
  const srs = loadSrs();
  const prev = global.window;
  global.window = {
    QUIZ_CONFIG: [{ id: 'cissp', href: 'cissp_quiz.html' }]
  };
  try {
    assert(srs.pickReviewHref({ cissp: 2 }) === 'cissp_quiz.html?review=1', 'known quiz');
    assert(srs.pickReviewHref({ unknown_xyz: 1 }) === '#quiz-list-container', 'unknown quiz');
    assert(srs.pickReviewHref({ a: 1, b: 2 }) === '#quiz-list-container', 'multi track');
  } finally {
    global.window = prev;
  }
});

test('SRS rejects unknown quiz ids and prunes phantoms from due count', function () {
  const srs = loadSrs();
  srs.shutdownForTests();
  srs.setDeps({ knownQuizIds: srsTestKnownQuizIds(), fetchRetired: false, locks: null, now: () => Date.parse('2026-11-02T12:00:00Z') });
  const st = srs.sanitizeState({
    v: 1,
    items: {
      'nosuchquiz:abc': { step: 1, due: '2026-11-01', rev: 1, phase: 'ladder' },
      't:real': { step: 1, due: '2026-11-01', rev: 2, phase: 'ladder' }
    },
    mastered: { 'nosuchquiz:abc': true, 't:real': 'yes', 't:okm': true }
  });
  assert(!st.items['nosuchquiz:abc'], 'unknown quiz item dropped');
  assert(st.items['t:real'], 'known quiz kept');
  assert(!st.mastered['nosuchquiz:abc'], 'unknown mastered dropped');
  assert(!st.mastered['t:real'], 'non-boolean mastered rejected');
  assert(st.mastered['t:okm'] === true, 'boolean mastered kept');
});

test('SRS load reclamps mastered check when exam already set', function () {
  const pushLocal = require(path.join(ROOT, 'push-local-settings.js'));
  const ls = new LocalStorageMock();
  const base = Date.parse('2026-11-02T12:00:00Z');
  const srs = loadSrs();
  srs.shutdownForTests();
  srs.setDeps({
    localStorage: ls,
    locks: null,
    now: () => base,
    fetchRetired: false,
    knownQuizIds: srsTestKnownQuizIds()
  });
  const examIn20 = srs.addDaysStr(srs.todayStr(), 20);
  pushLocal.writeSettings(ls, { examDate: examIn20, reminderEnabled: false });
  const dueFar = srs.addDaysStr(srs.todayStr(), 75);
  ls.setItem(
    'cloudcram_srs_v1',
    JSON.stringify({
      v: 1,
      migratedAt: srs.todayStr(),
      items: {
        't:mc2': {
          step: 5,
          due: dueFar,
          rev: 2,
          phase: 'mastered_check',
          lastReviewed: srs.todayStr()
        }
      },
      mastered: { 't:mc2': true }
    })
  );
  const it = srs.loadState().items['t:mc2'];
  const beforeExam = srs.addDaysStr(examIn20, -1);
  assert(it && it.due === beforeExam, 'load reclamps to day before exam');
});

test('SRS exam date pulls mastered check before exam', function () {
  const pushLocal = require(path.join(ROOT, 'push-local-settings.js'));
  const ls = new LocalStorageMock();
  const base = Date.parse('2026-11-02T12:00:00Z');
  const srs = loadSrs();
  srs.shutdownForTests();
  const lock = { request: function (_n, fn) { return Promise.resolve(fn()); } };
  srs.setDeps({
    localStorage: ls,
    locks: lock,
    now: () => base,
    fetchRetired: false,
    knownQuizIds: srsTestKnownQuizIds()
  });
  const examIn20 = srs.addDaysStr(srs.todayStr(), 20);
  pushLocal.writeSettings(ls, { examDate: examIn20, reminderEnabled: false });
  const dueFar = srs.addDaysStr(srs.todayStr(), 75);
  ls.setItem(
    'cloudcram_srs_v1',
    JSON.stringify({
      v: 1,
      migratedAt: srs.todayStr(),
      items: {
        't:mc1': {
          step: 5,
          due: dueFar,
          rev: 3,
          phase: 'mastered_check',
          lastReviewed: srs.todayStr()
        }
      },
      mastered: { 't:mc1': true }
    })
  );
  return srs.onExamDateChanged().then(function () {
    const it = srs.loadState().items['t:mc1'];
    const beforeExam = srs.addDaysStr(examIn20, -1);
    assert(it && it.due === beforeExam, 'mastered check before exam, not on exam day');
    assert(srs.compareDateStr(it.due, examIn20) < 0, 'due strictly before exam');
  });
});

test('SRS emitReview once per eventId with CloudCramGame wrapper', function () {
  let count = 0;
  const g = loadGame();
  global.CloudCramGame = g;
  const srs2 = loadSrs();
  srs2.shutdownForTests();
  srs2.setDeps({ localStorage: new LocalStorageMock(), locks: null, fetchRetired: false, knownQuizIds: srsTestKnownQuizIds() });
  srs2.registerOnReview(function () {
    count++;
  });
  const payload = { eventId: 't:q:2026-11-02:1', qKey: 't:q', correct: true, step: 2 };
  srs2.emitReview(payload);
  srs2.emitReview(payload);
  assert(count === 1, 'single delivery per eventId');
  delete global.CloudCramGame;
});

test('SRS tombstone blocks peer resurrection of cleared check', function () {
  const ls = new LocalStorageMock();
  const lock = { request: function (_n, fn) { return Promise.resolve(fn()); } };
  const srs = loadSrs();
  srs.shutdownForTests();
  srs.setDeps({
    localStorage: ls,
    locks: lock,
    now: () => Date.parse('2026-11-05T12:00:00Z'),
    fetchRetired: false,
    knownQuizIds: srsTestKnownQuizIds()
  });
  const stalePeer = JSON.stringify({
    v: 1,
    items: {
      't:gone': { step: 5, due: '2027-01-01', rev: 4, phase: 'mastered_check', lastReviewed: '2026-11-05' }
    },
    mastered: { 't:gone': true }
  });
  srs.ingestPeerStorageValue(stalePeer);
  ls.setItem(
    'cloudcram_srs_v1',
    JSON.stringify({
      v: 1,
      items: {},
      mastered: { 't:gone': true },
      tombstones: { 't:gone': 5 }
    })
  );
  return srs.recordResult('t', 'other', false, {}).then(function () {
    assert(!srs.loadState().items['t:gone'], 'tombstoned item not resurrected after locked write');
    assert(srs.loadState().items['t:other'], 'new write persisted');
  });
});

test('SRS QuotaExceededError keeps memory and one-time notice flag', function () {
  const ls = new QuotaFailLocalStorage();
  let nowMs = Date.parse('2026-11-02T10:00:00Z');
  const srs = loadSrs();
  srs.shutdownForTests();
  srs.setDeps({
    localStorage: ls,
    locks: null,
    storageEventTarget: null,
    now: () => nowMs,
    fetchRetired: false,
    knownQuizIds: srsTestKnownQuizIds()
  });
  return srs.ensureMigrated().then(function () {
    return srs.recordResult('q', 'x', false, {});
  }).then(function () {
    assert(srs.loadState().items['q:x'], 'in-memory schedule after quota');
    assert(srs.quotaNoticePending(), 'pending notice after quota');
    srs.markQuotaNoticePending();
    srs.clearQuotaNoticePending();
    assert(!srs.quotaNoticePending(), 'cleared after one show cycle');
    assert(srs.loadState().items['q:x'].due === srs.addDaysStr(srs.todayStr(), 1), 'due still in memory');
  });
});

test('SRS clampMasteredCheckDue exam today past tomorrow across TZ', function () {
  const TZS = ['America/New_York', 'Asia/Tokyo', 'America/Los_Angeles', 'Pacific/Auckland'];
  const baseMs = Date.parse('2026-11-05T12:00:00Z');
  const savedTz = process.env.TZ;
  TZS.forEach(function (tz) {
    process.env.TZ = tz;
    const srs = loadSrs();
    srs.shutdownForTests();
    srs.setDeps({ now: () => baseMs, fetchRetired: false, knownQuizIds: srsTestKnownQuizIds() });
    const today = srs.todayStr();
    const far = srs.addDaysStr(today, 90);
    const examToday = today;
    const examPast = srs.addDaysStr(today, -1);
    const examTomorrow = srs.addDaysStr(today, 1);
    const exam2 = srs.addDaysStr(today, 2);
    const exam20 = srs.addDaysStr(today, 20);
    assert(srs.clampMasteredCheckDue(far, examToday, today) === today, tz + ' exam today → due today');
    assert(srs.clampMasteredCheckDue(far, examPast, today) === far, tz + ' exam past → ignore exam, keep normal due');
    assert(
      srs.clampMasteredCheckDue(far, examTomorrow, today) === today,
      tz + ' exam tomorrow → min(due, exam−1) floored today'
    );
    assert(
      srs.clampMasteredCheckDue(far, exam2, today) === srs.addDaysStr(exam2, -1),
      tz + ' exam +2'
    );
    assert(
      srs.clampMasteredCheckDue(far, exam20, today) === srs.addDaysStr(exam20, -1),
      tz + ' exam +20'
    );
  });
  if (savedTz === undefined) delete process.env.TZ;
  else process.env.TZ = savedTz;
});

test('SRS formatNextReviewLabel tomorrow weekday and month', function () {
  const srs = loadSrs();
  srs.shutdownForTests();
  srs.setDeps({ knownQuizIds: srsTestKnownQuizIds(), now: () => Date.parse('2026-11-02T12:00:00Z'), fetchRetired: false });
  const today = '2026-11-02';
  assert(srs.formatNextReviewLabel(today, today) === 'today', 'due today');
  assert(srs.formatNextReviewLabel('2026-11-03', today) === 'tomorrow', 'tomorrow');
  assert(srs.formatNextReviewLabel('2026-11-06', today) === 'Fri', 'weekday within 6 days');
  assert(srs.formatNextReviewLabel('2026-12-09', today) === 'Dec 9', 'short date beyond 6 days');
});

test('SRS formatResultsLine names next review day', function () {
  const srs = loadSrs();
  srs.shutdownForTests();
  const ls = new LocalStorageMock();
  srs.setDeps({
    localStorage: ls,
    knownQuizIds: srsTestKnownQuizIds(),
    now: () => Date.parse('2026-11-02T12:00:00Z'),
    fetchRetired: false,
    locks: null
  });
  ls.setItem(
    'cloudcram_srs_v1',
    JSON.stringify({
      v: 1,
      items: { 't:q9': { step: 2, due: '2026-11-05', rev: 2, phase: 'ladder', lastReviewed: '2026-11-02' } },
      mastered: {}
    })
  );
  const line = srs.formatResultsLine(0, 't');
  assert(line.indexOf('Next review:') >= 0, 'results line names day');
  assert(line.indexOf('Thu') >= 0, 'weekday label for Nov 5');
});

test('SRS formatResultsLine shows today when items still due today', function () {
  const today = '2026-11-02';
  const srs = loadSrs();
  srs.shutdownForTests();
  const ls = new LocalStorageMock();
  srs.setDeps({
    localStorage: ls,
    knownQuizIds: srsTestKnownQuizIds(),
    now: () => Date.parse('2026-11-02T12:00:00Z'),
    fetchRetired: false,
    locks: null
  });
  ls.setItem(
    'cloudcram_srs_v1',
    JSON.stringify({
      v: 1,
      items: {
        't:left': { step: 1, due: today, rev: 1, phase: 'ladder', lastReviewed: '2026-11-01' },
        't:later': { step: 2, due: '2026-11-06', rev: 2, phase: 'ladder', lastReviewed: today }
      },
      mastered: {}
    })
  );
  const line = srs.formatResultsLine(3, 't');
  assert(line.indexOf('3 reviews cleared') >= 0, 'session cleared count');
  assert(line.indexOf('Next review: today') >= 0, 'remainder due today, not future weekday');
});

test('SRS quota memory merges with disk on next locked write', function () {
  const disk = JSON.stringify({
    v: 1,
    migratedAt: '2026-11-02',
    items: { 't:disk': { step: 1, due: '2026-11-03', rev: 1, phase: 'ladder', lastReviewed: '2026-11-02' } },
    mastered: {}
  });
  const ls = new QuotaFailLocalStorage({ cloudcram_srs_v1: disk });
  const lock = { request: function (_n, fn) { return Promise.resolve(fn()); } };
  const srs = loadSrs();
  srs.shutdownForTests();
  srs.setDeps({
    localStorage: ls,
    locks: lock,
    now: () => Date.parse('2026-11-02T12:00:00Z'),
    fetchRetired: false,
    knownQuizIds: srsTestKnownQuizIds()
  });
  return srs
    .recordResult('t', 'mem', false, {})
    .then(function () {
      assert(srs.loadState().items['t:mem'], 'in-memory item after quota');
      return srs.recordResult('t', 'mem2', false, {});
    })
    .then(function () {
      const st = srs.loadState();
      assert(st.items['t:disk'] && st.items['t:mem'] && st.items['t:mem2'], 'disk + memory items after second write');
    });
});

test('SRS getDueItemsForQuiz sorts by exam-clamped due', function () {
  const pushLocal = require(path.join(ROOT, 'push-local-settings.js'));
  const ls = new LocalStorageMock();
  const srs = loadSrs();
  srs.shutdownForTests();
  const today = '2026-11-02';
  srs.setDeps({
    localStorage: ls,
    locks: null,
    now: () => Date.parse('2026-11-02T12:00:00Z'),
    fetchRetired: false,
    knownQuizIds: srsTestKnownQuizIds()
  });
  const examSoon = srs.addDaysStr(today, 1);
  pushLocal.writeSettings(ls, { examDate: examSoon, reminderEnabled: false });
  const farRaw = srs.addDaysStr(today, 90);
  ls.setItem(
    'cloudcram_srs_v1',
    JSON.stringify({
      v: 1,
      items: {
        't:far': { step: 5, due: farRaw, rev: 1, phase: 'mastered_check', lastReviewed: today },
        't:soon': { step: 1, due: srs.addDaysStr(today, 2), rev: 2, phase: 'ladder', lastReviewed: today }
      },
      mastered: { 't:far': true }
    })
  );
  const due = srs.getDueItemsForQuiz('t', today, 1);
  assert(due.length === 1, 'cap 1');
  assert(due[0].questionId === 'far', 'exam-clamped mastered check ranks before later ladder due');
});

test('SRS step-5 correct sets mastered and verifyPersistedState keeps it', function () {
  const ls = new LocalStorageMock();
  const lock = { request: function (_n, fn) { return Promise.resolve(fn()); } };
  const srs = loadSrs();
  srs.shutdownForTests();
  const today = '2026-11-02';
  srs.setDeps({
    localStorage: ls,
    locks: lock,
    now: () => Date.parse('2026-11-02T12:00:00Z'),
    fetchRetired: false,
    knownQuizIds: srsTestKnownQuizIds()
  });
  ls.setItem(
    'cloudcram_srs_v1',
    JSON.stringify({
      v: 1,
      migratedAt: today,
      items: {
        't:top': {
          step: 5,
          due: today,
          rev: 5,
          phase: 'ladder',
          lastReviewed: '2026-11-01'
        }
      },
      mastered: {}
    })
  );
  return srs.recordResult('t', 'top', true, {}).then(function () {
    const st = srs.loadState();
    assert(st.mastered['t:top'] === true, 'mastered on 30-day correct same write');
    assert(st.items['t:top'] && st.items['t:top'].phase === 'mastered_check', 'mastered_check scheduled');
    const raw = ls.getItem('cloudcram_srs_v1');
    const disk = JSON.parse(raw);
    assert(disk.mastered['t:top'] === true, 'mastered on disk after persist verify');
  });
});

test('SRS pendingWriteAcks empty after ack and after timeout', function () {
  const srs = loadSrs();
  srs.shutdownForTests();
  srs.setDeps({ localStorage: new LocalStorageMock(), locks: null, fetchRetired: false, knownQuizIds: srsTestKnownQuizIds() });
  const tok = 'w-42-1';
  assert(srs.registerPendingAckForTests(tok), 'register');
  const waitAck = srs.waitForWriteAckForTests(tok, 50);
  srs.handleBroadcastMessageForTests({ kind: 'srs_ack', ackToken: tok });
  return waitAck.then(function () {
    assert(srs.pendingWriteAckCountForTests() === 0, 'empty after ack settles wait');
    const tok2 = 'w-43-2';
    srs.registerPendingAckForTests(tok2);
    return srs.waitForWriteAckForTests(tok2, 15).then(function () {
      assert(srs.pendingWriteAckCountForTests() === 0, 'empty after timeout');
    });
  });
});

test('SRS broadcast srs blob larger than ack cap still ingests', function () {
  const srs = loadSrs();
  srs.shutdownForTests();
  const ls = new LocalStorageMock();
  srs.setDeps({ localStorage: ls, locks: null, fetchRetired: false, knownQuizIds: srsTestKnownQuizIds() });
  const tok = 'w-99-0';
  const items = Object.create(null);
  for (let i = 0; i < 40; i++) {
    items['t:q' + i] = {
      step: 1,
      due: '2026-11-03',
      rev: 1,
      phase: 'ladder',
      lastReviewed: '2026-11-02'
    };
  }
  const raw = JSON.stringify({ v: 1, items: items, mastered: {}, tombstones: {}, writeSeq: 12 });
  assert(raw.length > 512, 'realistic blob exceeds ack-only envelope cap');
  const waitAck = srs.waitForWriteAckForTests(tok, 50);
  srs.handleBroadcastMessageForTests({ kind: 'srs', raw: raw, writeSeq: 12, ackToken: tok });
  srs.handleBroadcastMessageForTests({ kind: 'srs_ack', ackToken: tok });
  return waitAck.then(function () {
    assert(srs.getLatestSeenWriteSeqForTests() >= 12, 'writeSeq applied');
    const peer = srs.getPeerBroadcastRawForTests();
    assert(peer && peer.length > 512, 'large srs peer snapshot stored');
    const parsed = JSON.parse(peer);
    assert(parsed.items['t:q0'], 'peer srs ingested');
    assert(srs.pendingWriteAckCountForTests() === 0, 'pending cleared after ack');
  });
});

test('SRS write ack flood ignores bogus tokens and caps map', function () {
  const srs = loadSrs();
  srs.shutdownForTests();
  srs.setDeps({ localStorage: new LocalStorageMock(), locks: null, fetchRetired: false, knownQuizIds: srsTestKnownQuizIds() });
  const before = srs.getLatestSeenWriteSeqForTests();
  for (let i = 0; i < 1000; i++) {
    srs.handleBroadcastMessageForTests({ kind: 'srs_ack', ackToken: 'bogus-' + i });
    srs.handleBroadcastMessageForTests({ kind: 'srs_ack', ackToken: 'not-valid!' });
    srs.handleBroadcastMessageForTests({
      kind: 'srs',
      raw: '{}',
      writeSeq: 1e15
    });
  }
  assert(srs.pendingWriteAckCountForTests() === 0, 'bogus acks do not grow map');
  assert(srs.getLatestSeenWriteSeqForTests() === before, 'oversize writeSeq ignored');
  const legit = 'r-1-0';
  srs.registerPendingAckForTests(legit);
  for (let j = 0; j < 80; j++) {
    srs.registerPendingAckForTests('w-' + j + '-0');
  }
  assert(srs.pendingWriteAckCountForTests() <= 64, 'cap enforced');
});

test('SRS mergeItems keeps mastered after check-pass tombstone', function () {
  const srs = loadSrs();
  srs.setDeps({ knownQuizIds: srsTestKnownQuizIds() });
  const local = {
    v: 1,
    items: { 't:q': { step: 5, due: '2027-01-01', rev: 5, phase: 'mastered_check', lastReviewed: '2026-11-02' } },
    mastered: {},
    tombstones: {}
  };
  const pass = {
    v: 1,
    items: {},
    mastered: { 't:q': true },
    tombstones: { 't:q': 6 }
  };
  const m = srs.mergeItems(local, pass);
  assert(m.mastered['t:q'] === true, 'mastered survives merge with deletion tombstone');
  assert(!m.items['t:q'], 'item removed');
});

test('SRS mastered map survives persist load export import TZ', function () {
  const TZS = ['America/New_York', 'Asia/Tokyo', 'America/Los_Angeles', 'Pacific/Auckland'];
  const savedTz = process.env.TZ;
  const registry = require(path.join(ROOT, 'storage-keys.js'));
  let chain = Promise.resolve();
  TZS.forEach(function (tz) {
    chain = chain.then(function () {
      process.env.TZ = tz;
      delete require.cache[require.resolve(srsPath)];
      const srs = require(srsPath);
      srs.shutdownForTests();
      const ls = new LocalStorageMock();
      const lock = { request: function (_n, fn) { return Promise.resolve(fn()); } };
      const base = Date.parse('2026-11-22T12:00:00Z');
      srs.setDeps({
        localStorage: ls,
        locks: lock,
        now: () => base,
        fetchRetired: false,
        knownQuizIds: srsTestKnownQuizIds()
      });
      global.CloudCramSrs = srs;
      ls.setItem(
        'cloudcram_srs_v1',
        JSON.stringify({
          v: 1,
          migratedAt: srs.todayStr(),
          items: {
            't:mc': {
              step: 5,
              due: srs.todayStr(),
              rev: 4,
              phase: 'mastered_check',
              lastReviewed: srs.todayStr()
            }
          },
          mastered: { 't:mc': true }
        })
      );
      return srs.recordResult('t', 'mc', true, {}).then(function () {
        const after = srs.loadState();
        assert(after.mastered['t:mc'] === true, tz + ' mastered after pass');
        assert(!after.items['t:mc'], tz + ' item cleared');
        const ex = registry.collectExportableLocalStorage(ls);
        const parsed = JSON.parse(ex.cloudcram_srs_v1);
        assert(parsed.mastered['t:mc'] === true, tz + ' export');
        return srs.importState(ex.cloudcram_srs_v1).then(function () {
          const re = srs.loadState();
          assert(re.mastered['t:mc'] === true, tz + ' import');
        });
      });
    });
  });
  return chain.then(function () {
    if (savedTz === undefined) delete process.env.TZ;
    else process.env.TZ = savedTz;
  });
});

test('SRS mergeItems promotes mastered over active ladder item', function () {
  const srs = loadSrs();
  srs.setDeps({
    knownQuizIds: srsTestKnownQuizIds(),
    now: () => Date.parse('2026-11-02T12:00:00Z')
  });
  const a = {
    v: 1,
    items: { 't:q': { step: 1, due: '2026-11-03', rev: 5, phase: 'ladder', lastReviewed: '2026-11-02' } },
    mastered: {}
  };
  const b = {
    v: 1,
    items: { 't:q': { step: 1, due: '2026-11-03', rev: 2, phase: 'ladder', lastReviewed: '2026-11-01' } },
    mastered: { 't:q': true }
  };
  const m = srs.mergeItems(a, b);
  assert(m.mastered['t:q'] === true, 'incoming mastered kept when local item is still ladder');
  assert(m.items['t:q'].phase === 'mastered_check', 'ladder item promoted to mastered_check');
});

test('SRS pruneBankIds writes tombstone', function () {
  const ls = new LocalStorageMock();
  const lock = { request: function (_n, fn) { return Promise.resolve(fn()); } };
  const srs = loadSrs();
  srs.shutdownForTests();
  srs.setDeps({
    localStorage: ls,
    locks: lock,
    now: () => Date.parse('2026-11-02T12:00:00Z'),
    fetchRetired: false,
    knownQuizIds: srsTestKnownQuizIds()
  });
  ls.setItem(
    'cloudcram_srs_v1',
    JSON.stringify({
      v: 1,
      items: { 't:gone': { step: 1, due: '2026-11-01', rev: 3, phase: 'ladder', lastReviewed: '2026-10-01' } },
      mastered: {}
    })
  );
  const valid = Object.create(null);
  valid['keep'] = true;
  return srs.pruneBankIds('t', valid).then(function () {
    const st = srs.loadState();
    assert(!st.items['t:gone'], 'pruned item gone');
    assert(st.tombstones && st.tombstones['t:gone'] >= 4, 'tombstone recorded');
  });
});

test('SRS eventId miss and ok differ same step and day', function () {
  const srs = loadSrs();
  const miss = srs.eventId('t:q', '2026-11-02', 2, 'miss');
  const ok = srs.eventId('t:q', '2026-11-02', 2, 'ok');
  assert(miss !== ok, 'distinct hook ids');
  let count = 0;
  srs.shutdownForTests();
  srs.setDeps({ localStorage: new LocalStorageMock(), locks: null, fetchRetired: false, knownQuizIds: srsTestKnownQuizIds() });
  srs.registerOnReview(function () {
    count++;
  });
  srs.emitReview({ eventId: miss, qKey: 't:q', correct: false, step: 1 });
  srs.emitReview({ eventId: ok, qKey: 't:q', correct: true, step: 2 });
  assert(count === 2, 'both hooks delivered');
});

test('SRS formatResultsLine reviews cleared with sync due-correct count', function () {
  const today = '2026-11-02';
  const srs = loadSrs();
  srs.shutdownForTests();
  const ls = new LocalStorageMock();
  srs.setDeps({
    localStorage: ls,
    knownQuizIds: srsTestKnownQuizIds(),
    now: () => Date.parse('2026-11-02T12:00:00Z'),
    fetchRetired: false,
    locks: null
  });
  ls.setItem(
    'cloudcram_srs_v1',
    JSON.stringify({
      v: 1,
      items: {
        't:a': { step: 1, due: today, rev: 1, phase: 'ladder', lastReviewed: '2026-11-01' },
        't:b': { step: 2, due: '2026-11-06', rev: 2, phase: 'ladder', lastReviewed: today }
      },
      mastered: {}
    })
  );
  assert(srs.previewDueCorrectReview('t', 'a', true, {}), 'due correct preview');
  const cleared = (srs.previewDueCorrectReview('t', 'a', true, {}) ? 1 : 0) +
    (srs.previewDueCorrectReview('t', 'b', true, {}) ? 1 : 0);
  const line = srs.formatResultsLine(cleared, 't');
  assert(line.indexOf('1 review cleared') >= 0, 'shows cleared not only caught up');
});

test('SRS coalesced recordResult single-tab flush under cap', async function () {
  const srs = loadSrs();
  srs.shutdownForTests();
  const ls = new LocalStorageMock();
  srs.setDeps({
    localStorage: ls,
    knownQuizIds: srsTestKnownQuizIds(),
    now: () => Date.parse('2026-11-02T12:00:00Z'),
    fetchRetired: false,
    locks: null
  });
  const today = '2026-11-02';
  ls.setItem(
    'cloudcram_srs_v1',
    JSON.stringify({
      v: 1,
      items: { 't:a': { step: 1, due: today, rev: 1, phase: 'ladder', lastReviewed: '2026-11-01' } },
      mastered: {}
    })
  );
  const t0 = Date.now();
  const pending = [];
  for (let i = 0; i < 8; i++) {
    pending.push(srs.recordResult('t', 'a', i % 2 === 0, {}));
  }
  await Promise.all(pending);
  await srs.flushPendingWrites();
  const elapsed = Date.now() - t0;
  assert(elapsed < 500, 'coalesced writes complete quickly without peer waits (' + elapsed + 'ms)');
});

test('SRS coalesced verify failure has no unhandled rejection', async function () {
  const unhandled = [];
  const onUnhandled = function (reason) {
    unhandled.push(reason);
  };
  process.on('unhandledRejection', onUnhandled);
  const srs = loadSrs();
  srs.shutdownForTests();
  const ls = new LocalStorageMock();
  let poisonReads = false;
  const origSet = ls.setItem.bind(ls);
  const origGet = ls.getItem.bind(ls);
  ls.setItem = function (key, val) {
    origSet(key, val);
  };
  ls.getItem = function (key) {
    const val = origGet(key);
    if (poisonReads && key === 'cloudcram_srs_v1' && val) {
      try {
        const p = JSON.parse(val);
        if (p.items) {
          Object.keys(p.items).forEach(function (k) {
            if (p.items[k]) p.items[k].rev = 0;
          });
        }
        return JSON.stringify(p);
      } catch (ePoison) {
        return val;
      }
    }
    return val;
  };
  const today = '2026-11-02';
  ls.setItem(
    'cloudcram_srs_v1',
    JSON.stringify({
      v: 1,
      items: {
        't:q1': { step: 1, due: today, rev: 2, phase: 'ladder', lastReviewed: '2026-11-01' }
      },
      mastered: {}
    })
  );
  srs.setDeps({
    localStorage: ls,
    knownQuizIds: srsTestKnownQuizIds(),
    now: () => Date.parse('2026-11-02T12:00:00Z'),
    fetchRetired: false,
    locks: null
  });
  poisonReads = true;
  try {
    await srs.recordResult('t', 'q1', true, {}).catch(function () {});
    await srs.flushPendingWrites().catch(function () {});
    await new Promise(function (r) {
      setTimeout(r, 50);
    });
    assert(unhandled.length === 0, 'expected no unhandledRejection, got ' + unhandled.length);
  } finally {
    process.removeListener('unhandledRejection', onUnhandled);
    srs.shutdownForTests();
  }
});

test('SRS quota notice visible on quiz page without index host', function () {
  const srs = loadSrs();
  srs.shutdownForTests();
  const ls = new LocalStorageMock();
  srs.setDeps({
    localStorage: ls,
    knownQuizIds: srsTestKnownQuizIds(),
    now: () => Date.parse('2026-11-02T12:00:00Z'),
    fetchRetired: false,
    locks: null
  });
  const byId = Object.create(null);
  const containerChildren = [];
  const container = {
    className: 'container',
    firstChild: null,
    children: containerChildren,
    insertBefore(node, ref) {
      const idx = ref ? containerChildren.indexOf(ref) : -1;
      if (idx === -1) containerChildren.unshift(node);
      else containerChildren.splice(idx, 0, node);
      container.firstChild = containerChildren[0] || null;
      node.parentNode = container;
    },
    appendChild(node) {
      containerChildren.push(node);
      if (!container.firstChild) container.firstChild = node;
      node.parentNode = container;
    }
  };
  container.firstChild = null;
  function makeEl(tag) {
    const el = {
      tagName: tag.toUpperCase(),
      id: '',
      className: '',
      children: [],
      parentNode: null,
      attributes: {},
      textContent: '',
      classList: {
        _c: new Set(),
        _syncFromClassName() {
          el.classList._c = new Set((el.className || '').split(/\s+/).filter(Boolean));
        },
        add(c) {
          el.classList._syncFromClassName();
          this._c.add(c);
          el.className = Array.from(this._c).join(' ');
        },
        remove(c) {
          el.classList._syncFromClassName();
          this._c.delete(c);
          el.className = Array.from(this._c).join(' ');
        },
        contains(c) {
          el.classList._syncFromClassName();
          return this._c.has(c);
        }
      },
      setAttribute(name, value) {
        el.attributes[name] = value;
        if (name === 'id') {
          el._id = value;
          byId[value] = el;
        }
      },
      getAttribute(name) {
        return el.attributes[name] != null ? el.attributes[name] : null;
      },
      removeAttribute(name) {
        delete el.attributes[name];
      },
      appendChild(child) {
        el.children.push(child);
        child.parentNode = el;
      },
      querySelector(sel) {
        if (sel.indexOf('.') === 0) {
          const cls = sel.slice(1);
          function walk(n) {
            if (!n || !n.children) return null;
            for (let i = 0; i < n.children.length; i++) {
              const c = n.children[i];
              if (c.className && c.className.indexOf(cls) >= 0) return c;
              const hit = walk(c);
              if (hit) return hit;
            }
            return null;
          }
          return walk(el);
        }
        return null;
      },
      addEventListener() {}
    };
    return el;
  }
  const doc = {
    getElementById(id) {
      return byId[id] || null;
    },
    querySelector(sel) {
      if (sel === '.container') return container;
      return container.querySelector(sel);
    },
    createElement(tag) {
      return makeEl(tag);
    },
    body: {
      firstChild: container,
      insertBefore(node, ref) {
        if (ref === container) container.insertBefore(node, container.firstChild);
        else container.appendChild(node);
      },
      appendChild(node) {
        container.appendChild(node);
      }
    }
  };
  const priorDoc = global.document;
  global.document = doc;
  try {
    assert(!doc.getElementById('srs-quota-notice-host'), 'no static host on quiz shell');
    ls.setItem('cloudcram_srs_quota_show', '1');
    srs.renderQuotaNotice();
    const host = doc.getElementById('srs-quota-notice-host');
    assert(host, 'host created dynamically');
    assert(!host.classList.contains('hidden'), 'host visible');
    assert(host.getAttribute('aria-live') === 'polite', 'aria-live polite');
    const dismiss = host.querySelector('.srs-quota-notice-dismiss');
    assert(dismiss, 'dismiss button present');
    assert(dismiss.className.indexOf('srs-quota-notice-dismiss') >= 0, 'dismiss tap target class (44px in css)');
    const text = host.querySelector('.srs-quota-notice-text');
    assert(text && text.textContent.indexOf('Storage is full') >= 0, 'notice copy');
  } finally {
    if (priorDoc === undefined) delete global.document;
    else global.document = priorDoc;
    srs.shutdownForTests();
  }
});

test('quiz-engine recordSrs catches persist verify failure', function () {
  const src = fs.readFileSync(path.join(ROOT, 'quiz-engine.js'), 'utf8');
  assert(/recordResult\([^)]+\)\.catch\(function/.test(src), 'recordResult catch');
  assert(/markQuotaNoticePending/.test(src), 'quota notice on srs save fail');
  assert(/paintResults\(\)/.test(src) && /flushPendingWrites\(\)\.then\(updateSrsResultsLine\)/.test(src), 'paint before flush');
});

test('SRS BC envelope writeSeq must be integer', function () {
  const srs = loadSrs();
  srs.shutdownForTests();
  const ls = new LocalStorageMock();
  srs.setDeps({
    localStorage: ls,
    knownQuizIds: srsTestKnownQuizIds(),
    now: () => Date.parse('2026-11-02T12:00:00Z'),
    fetchRetired: false,
    locks: null
  });
  const base = JSON.stringify({ v: 1, items: {}, mastered: {}, writeSeq: 3 });
  const before = srs.getLatestSeenWriteSeqForTests();
  srs.handleBroadcastMessageForTests({ kind: 'srs', raw: base, writeSeq: 1.5 });
  assert(srs.getLatestSeenWriteSeqForTests() === before, 'fractional writeSeq rejected');
  srs.handleBroadcastMessageForTests({ kind: 'srs_ack', ackToken: 'tok-a', writeSeq: '2' });
});


test('quiz-engine clears reviewOnlyFromUrl after consume', function () {
  const src = fs.readFileSync(path.join(ROOT, 'quiz-engine.js'), 'utf8');
  assert(/function consumeReviewOnlyUrlMode/.test(src), 'consume helper');
  assert(/consumeReviewOnlyUrlMode\(\)/.test(src), 'called after session start');
  const headerIdx = src.indexOf("srsLbl.textContent = ' • Review'");
  const consumeIdx = src.lastIndexOf('consumeReviewOnlyUrlMode()');
  assert(headerIdx >= 0 && consumeIdx > headerIdx, 'Review header before consume so label paints');
  assert(/srsSessionCleared = 0/.test(src) && /startQuizInternal/.test(src), 'session counter reset');
});

test('quiz-engine exam mode excludes SRS review UI', function () {
  const src = fs.readFileSync(path.join(ROOT, 'quiz-engine.js'), 'utf8');
  assert(/q\._srsReview && !isExamSession\(\)/.test(src), 'question Review label skipped in exam');
  assert(/reviewOnlyFromUrl && !isExamSession\(\)/.test(src), 'session Review header skipped in exam');
  assert(/if \(isExamSession\(\) \|\| !window\.CloudCramSrs/.test(src), 'exam skips SRS mix-in');
  assert(/mode === 'exam'[\s\S]*reviewOnlyFromUrl = false/.test(src), 'exam mode clears review URL flag');
});

test('exam mode with ?review=1 shows no Review session header', function () {
  const smoke = require('./smoke-test-quiz.js');
  let pickCalls = 0;
  const srsStub = {
    pickMixedReviewIds: function () {
      pickCalls++;
      return ['forced-review-id'];
    },
    buildReviewOnlySession: function (bank) {
      return {
        questions: bank.slice(0, 2).map(function (q) {
          return Object.assign({}, q, { _srsReview: true });
        })
      };
    },
    resetSessionClearedCounter: function () {},
    pruneBankIds: function () {}
  };
  const ctx = smoke.createQuizSmokeContext('cissp', {
    localStorage: new smoke.LocalStorageMock(),
    locationSearch: '?review=1',
    srsStub: srsStub
  });
  const sb = ctx.sandbox;
  sb.selectMode('exam');
  pickCalls = 0;
  sb.startQuiz();
  assert(!sb.document.getElementById('srs-session-label'), 'no • Review header in exam');
  assert(pickCalls === 0, 'exam build does not call pickMixedReviewIds');
  const reviewMark = sb.document.querySelector('.srs-review-q-label');
  assert(!reviewMark, 'no per-question Review chrome in exam');
});

test('exam pool excludes SRS review items with due reviews present', function () {
  const smoke = require('./smoke-test-quiz.js');
  let pickCalls = 0;
  const srsStub = {
    pickMixedReviewIds: function (quizId, ids) {
      pickCalls++;
      return ids.length ? [ids[0]] : [];
    },
    buildReviewOnlySession: function (bank) {
      return {
        questions: bank.slice(0, 5).map(function (q) {
          return Object.assign({}, q, { _srsReview: true });
        })
      };
    },
    resetSessionClearedCounter: function () {},
    pruneBankIds: function () {}
  };
  const ctx = smoke.createQuizSmokeContext('cissp', {
    localStorage: new smoke.LocalStorageMock(),
    srsStub: srsStub
  });
  const sb = ctx.sandbox;
  sb.selectMode('exam');
  pickCalls = 0;
  sb.startQuiz();
  assert(pickCalls === 0, 'SRS mix-in skipped for exam');
  sb.selectMode('mixed');
  pickCalls = 0;
  sb.startQuiz();
  assert(pickCalls > 0, 'mixed mode may call pickMixedReviewIds when due IDs exist');
});

test('first-run goal picker exposes dialog a11y (#86)', function () {
  const src = fs.readFileSync(gamePath, 'utf8');
  assert(/function trapFocusInDialog/.test(src), 'focus trap helper');
  assert(/game-first-run-overlay[\s\S]*role',\s*'presentation'/.test(src), 'overlay is presentation');
  assert(/game-first-run-dialog[\s\S]*setAttribute\('role',\s*'dialog'\)/.test(src), 'dialog role on panel');
  assert(/aria-modal',\s*'true'/.test(src), 'aria-modal');
  assert(/role',\s*'radiogroup'/.test(src), 'goal radiogroup');
  assert(/role',\s*'radio'/.test(src) && /aria-checked/.test(src), 'radio checked state');
  assert(/ev\.key === 'Escape'/.test(src) && /finishFirstRun\(\{ goal: 3/.test(src), 'Escape matches Skip');
  assert(/setFirstRunBackgroundInert/.test(src) && /setAttribute\('inert'/.test(src), 'background inert');
  assert(/focusAfterFirstRunDismiss/.test(src) && /game-start-btn/.test(src), 'focus returns to Start');
  assert(/goalButtons\[0\]\.focus\(\)/.test(src), 'initial focus on first goal');
  assert(/cloudcram:first-run-closed/.test(src), 'first-run-closed event for update banner deferral (#145)');
});

test('XP #69: goal +20 once and import merge does not double award', async function () {
  const env = makeEnv(Date.parse('2026-12-01T10:00:00'));
  await env.game.recordQuizAnswer('s1', 'q1', true);
  await env.game.recordQuizAnswer('s1', 'q2', true);
  await env.game.recordQuizAnswer('s1', 'q3', true);
  const snap = env.game.getSnapshot();
  assert(snap.totalXp === 50, '10*3 +20 expected 50 got ' + snap.totalXp);
  const raw = JSON.parse(env.ls.getItem('cloudcram_game_v1'));
  const goalEvents = Object.keys(raw.xpEvents || {}).filter(function (k) {
    return k.indexOf('xp:goal:') === 0;
  });
  assert(goalEvents.length === 1, 'one goal bonus event');
  const imported = env.game.normalizeState(
    JSON.parse(JSON.stringify(env.game.loadState()))
  );
  await env.game.importState(JSON.stringify(imported));
  const snap3 = env.game.getSnapshot();
  assert(snap3.totalXp === snap.totalXp, 'import merge idempotent xp');
});

test('XP #69: session complete +50 once', async function () {
  const env = makeEnv(Date.parse('2026-12-02T10:00:00'));
  await env.game.finalizeQuizSession({
    sessionId: 'full1',
    totalQuestions: 40,
    answeredCount: 40,
    isExam: false,
  });
  let snap = env.game.getSnapshot();
  assert(snap.totalXp === 50, 'completion 50');
  await env.game.finalizeQuizSession({
    sessionId: 'full1',
    totalQuestions: 40,
    answeredCount: 40,
    isExam: false,
  });
  snap = env.game.getSnapshot();
  assert(snap.totalXp === 50, 'no repeat completion');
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
  if (failed > 0) {
    console.error('\n' + failed + ' failed, ' + passed + ' passed');
    process.exit(1);
  }
  console.log('\nAll ' + passed + ' gamification tests passed.');
}

runAll();
