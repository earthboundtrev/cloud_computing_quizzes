#!/usr/bin/env node
'use strict';

/**
 * Repro #101 R3: push hub locks quota 15; sprint exam move + cert answers keep frozen total.
 */

const path = require('path');
const assert = require('assert');

const ROOT = path.join(__dirname, '..');
const engine = require(path.join(ROOT, 'daily-plan-engine.js'));

class LocalStorageMock {
  constructor() {
    this.store = Object.create(null);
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

function makeLocks() {
  let chain = Promise.resolve();
  return {
    request: function (_n, fn) {
      const run = chain.then(function () {
        return Promise.resolve(fn());
      });
      chain = run.catch(function () {});
      return run;
    }
  };
}

function addDaysYmd(ymd, days) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd);
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + days, 12, 0, 0, 0);
  const y = d.getFullYear();
  const mo = String(d.getMonth() + 1).padStart(2, '0');
  const da = String(d.getDate()).padStart(2, '0');
  return y + '-' + mo + '-' + da;
}

function boot(nowMs) {
  const ls = new LocalStorageMock();
  const locks = makeLocks();
  global.window = global;
  Object.defineProperty(global, 'navigator', { value: { locks: locks }, configurable: true });
  Object.defineProperty(global, 'localStorage', { value: ls, configurable: true });
  function el() {
    return {
      textContent: '',
      style: {},
      className: '',
      appendChild: function () {},
      setAttribute: function () {},
      addEventListener: function () {},
      remove: function () {},
      insertBefore: function () {}
    };
  }
  global.document = {
    getElementById: function () {
      return null;
    },
    createElement: function () {
      return el();
    },
    body: el(),
    head: { appendChild: function () {} },
    addEventListener: function () {},
    visibilityState: 'visible'
  };
  global.QUIZ_CONFIG = [{ id: 'az900', href: '/az900_quiz.html', title: 'AZ-900' }];

  require(path.join(ROOT, 'xp-levels.js'));
  global.CloudCramExamsPersist = require(path.join(ROOT, 'exams-persist.js'));
  require(path.join(ROOT, 'daily-plan-engine.js'));
  global.CloudCramReadinessPersist = require(path.join(ROOT, 'readiness-persist.js'));
  const hubPath = path.join(ROOT, 'daily-plan-hub.js');
  delete require.cache[require.resolve(hubPath)];
  require(hubPath);
  const trackPath = path.join(ROOT, 'daily-plan-track.js');
  delete require.cache[require.resolve(trackPath)];
  require(trackPath);
  const uiPath = path.join(ROOT, 'daily-plan-ui.js');
  delete require.cache[require.resolve(uiPath)];
  require(uiPath);

  const gamePath = path.join(ROOT, 'gamification.js');
  delete require.cache[require.resolve(gamePath)];
  const game = require(gamePath);
  game.setDeps({
    localStorage: ls,
    locks: locks,
    storageEventTarget: null,
    now: function () {
      return nowMs;
    }
  });

  const today = engine.localTodayYmd(nowMs);
  const pushExam = addDaysYmd(today, 20);
  const sprintExam = addDaysYmd(today, 10);

  ls.setItem(
    'cloudcram_game_v1',
    JSON.stringify({
      v: 1,
      firstRunDone: true,
      dailyGoal: 30,
      streak: 0,
      xpEvents: {},
      totalXp: 0,
      answerDedup: {},
      dayRecords: {}
    })
  );
  ls.setItem(
    CloudCramExamsPersist.STORAGE_KEY,
    JSON.stringify({
      az900: { date: pushExam, targetPct: 70, setAt: today, taken: false }
    })
  );

  return { ls, locks, game, nowMs, today, sprintExam };
}

async function main() {
  const nowMs = Date.now();
  const env = boot(nowMs);
  const { ls, game, today, sprintExam } = env;
  const persist = global.CloudCramReadinessPersist;
  const hub = global.CloudCramDailyPlanHub;
  const track = global.CloudCramDailyPlanTrack;
  const ui = global.CloudCramDailyPlanUi;
  const eng = global.CloudCramDailyPlanEngine;

  let plan = hub.computePlan({ nowMs: nowMs, localStorage: ls });
  assert.strictEqual(plan.planTotal, 15);
  assert.strictEqual(eng.phaseForDaysLeft(plan.daysUntil), eng.PHASE_PUSH);

  await track.lockQuotaForPlan(plan);

  ls.setItem(
    CloudCramExamsPersist.STORAGE_KEY,
    JSON.stringify({
      az900: { date: sprintExam, targetPct: 70, setAt: today, taken: false }
    })
  );

  plan = hub.computePlan({ nowMs: nowMs, localStorage: ls });
  assert.strictEqual(plan.computedTotal, 25);
  assert.strictEqual(plan.planTotal, 15);

  for (let i = 0; i < 26; i++) {
    await game.recordAnswer('cert-session', 'az900:q' + i);
  }
  if (game.flushPendingGameWrites) await game.flushPendingGameWrites();
  await track.onProgress();

  plan = hub.computePlan({ nowMs: nowMs, localStorage: ls });
  const st = persist.stateFromRaw(ls.getItem(persist.STORAGE_KEY));
  assert.ok(st.quotaLog && st.quotaLog.az900, 'quotaLog row exists');
  assert.strictEqual(st.quotaLog.az900[today].total, 15);
  assert.strictEqual(st.quotaLog.az900[today].met, true);

  plan = hub.computePlan({ nowMs: nowMs, localStorage: ls });
  assert.strictEqual(plan.planTotal, 15);
  assert.strictEqual(plan.quotaMet, true);
  assert.ok(plan.answersOnCert >= 15);

  console.log('✓ quota frozen at 15 through sprint move and cert quiz answers');
  process.exit(0);
}

main().catch(function (e) {
  console.error(e);
  process.exit(1);
});