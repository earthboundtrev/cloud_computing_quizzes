#!/usr/bin/env node
/**
 * Playwright: daily plan caption and ?mode=plan session (#101).
 */
import { chromium } from 'playwright';
import { createServer } from 'http';
import { readFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

function staticHandler(req, res) {
  let url = req.url.split('?')[0];
  if (url === '/') url = '/index.html';
  const file = path.join(ROOT, url.replace(/^\//, ''));
  try {
    const body = readFileSync(file);
    const ext = path.extname(file);
    const types = {
      '.html': 'text/html',
      '.js': 'application/javascript',
      '.css': 'text/css',
      '.json': 'application/json'
    };
    res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
    res.end(body);
  } catch (e) {
    res.writeHead(404);
    res.end('not found');
  }
}

function listen(handler) {
  return new Promise(function (resolve) {
    const server = createServer(handler);
    server.listen(0, '127.0.0.1', function () {
      resolve({ port: server.address().port, server });
    });
  });
}

const { port, server } = await listen(staticHandler);
const base = 'http://127.0.0.1:' + port;
const browser = await chromium.launch();

try {
  const context = await browser.newContext({
    viewport: { width: 360, height: 800 },
    timezoneId: 'America/Chicago'
  });
  await context.clock.install({ time: new Date('2026-06-01T14:00:00-05:00') });
  await context.addInitScript(() => {
    if (navigator.serviceWorker && navigator.serviceWorker.register) {
      navigator.serviceWorker.register = () =>
        Promise.resolve({ unregister: async () => true, update: async () => {} });
    }
    localStorage.setItem(
      'cloudcram_game_v1',
      JSON.stringify({
        v: 1,
        firstRunDone: true,
        dailyGoal: 3,
        streak: 2,
        xpEvents: {},
        totalXp: 0,
        answerDedup: {}
      })
    );
    localStorage.setItem(
      'cloudcram_exams_v1',
      JSON.stringify({
        az900: { date: '2026-06-20', targetPct: 70, setAt: '2026-06-01', taken: false }
      })
    );
  });
  const page = await context.newPage();
  page.on('pageerror', function (err) {
    console.error('pageerror:', err.message);
  });
  await page.goto(base + '/index.html', { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(1500);
  await page.waitForSelector('#game-launcher .game-start-btn', { timeout: 15000 });
  await page.waitForSelector('.daily-plan-caption', { timeout: 15000 });
  const caption = await page.locator('.daily-plan-caption').innerText({ timeout: 5000 });
  if (!/Push phase/.test(caption) || !/\/day/.test(caption)) {
    throw new Error('expected Push phase caption, got: ' + caption);
  }
  const chipCount = await page.locator('.daily-plan-chip').count();
  if (chipCount < 1) throw new Error('expected at least one daily-plan chip without manual refresh');
  await page.evaluate(function () {
    window.CloudCramGame.renderLauncher(
      window.CloudCramGame.loadState ? window.CloudCramGame.loadState() : null
    );
  });
  await page.waitForSelector('.daily-plan-caption', { timeout: 10000 });
  const caption2 = await page.locator('.daily-plan-caption').innerText();
  if (!/Push phase/.test(caption2)) throw new Error('caption lost after launcher re-render');
  if ((await page.locator('.daily-plan-chip').count()) < 1) {
    throw new Error('chips lost after launcher re-render');
  }
  await page.click('#game-launcher .game-start-btn');
  await page.waitForURL(/az900.*mode=plan/);
  await page.waitForSelector('#start-btn', { timeout: 15000 });
  await page.click('#start-btn');
  await page.waitForSelector('#quiz-area:not(.hidden)', { timeout: 20000 });
  const qText = await page.locator('.question-card').innerText();
  if (!qText || qText.length < 10) throw new Error('expected plan session question');

  await context.close();
  const context2 = await browser.newContext({ viewport: { width: 360, height: 700 }, timezoneId: 'Pacific/Auckland' });
  await context2.clock.install({ time: new Date('2026-08-01T10:00:00+12:00') });
  await context2.addInitScript(() => {
    localStorage.setItem(
      'cloudcram_game_v1',
      JSON.stringify({ v: 1, firstRunDone: true, dailyGoal: 10, streak: 1, xpEvents: {}, totalXp: 0 })
    );
    localStorage.setItem(
      'cloudcram_exams_v1',
      JSON.stringify({
        az900: { date: '2026-08-01', targetPct: 70, setAt: '2026-07-01', taken: false }
      })
    );
  });
  const page2 = await context2.newPage();
  await page2.goto(base + '/index.html', { waitUntil: 'load', timeout: 60000 });
  await page2.waitForTimeout(1500);
  await page2.waitForSelector('.daily-plan-exam-day', { timeout: 15000 });
  const luck = await page2.locator('.daily-plan-exam-day').innerText();
  if (luck.indexOf('Good luck') < 0) throw new Error('exam day message missing');
  await context2.close();

  const tabCtx = await browser.newContext({
    viewport: { width: 360, height: 800 },
    timezoneId: 'America/Chicago'
  });
  await tabCtx.clock.install({ time: new Date('2026-06-01T14:00:00-05:00') });
  await tabCtx.addInitScript(() => {
    if (navigator.serviceWorker && navigator.serviceWorker.register) {
      navigator.serviceWorker.register = () =>
        Promise.resolve({ unregister: async () => true, update: async () => {} });
    }
    window.__cloudCramLsWrites = 0;
    window.__cloudCramLsWritesAfterSettle = 0;
    window.__cloudCramTabSettled = false;
    const orig = Storage.prototype.setItem;
    const trackKeys = { cloudcram_readiness_v1: 1, cloudcram_game_v1: 1 };
    Storage.prototype.setItem = function (key, val) {
      if (!trackKeys[key]) return orig.call(this, key, val);
      window.__cloudCramLsWrites += 1;
      if (window.__cloudCramTabSettled) window.__cloudCramLsWritesAfterSettle += 1;
      return orig.call(this, key, val);
    };
    localStorage.setItem(
      'cloudcram_game_v1',
      JSON.stringify({
        v: 1,
        firstRunDone: true,
        dailyGoal: 3,
        streak: 2,
        xpEvents: {},
        totalXp: 0,
        answerDedup: {}
      })
    );
    localStorage.setItem(
      'cloudcram_exams_v1',
      JSON.stringify({
        az900: { date: '2026-06-20', targetPct: 70, setAt: '2026-06-01', taken: false }
      })
    );
    localStorage.setItem(
      'cloudcram_readiness_v1',
      JSON.stringify({
        v: 1,
        byDay: {},
        quotaLog: { az900: { '2026-06-01': { total: 15, met: false } } }
      })
    );
  });
  const pages = [];
  for (let ti = 0; ti < 3; ti++) {
    const p = await tabCtx.newPage();
    pages.push(p);
    await p.goto(base + '/index.html', { waitUntil: 'load', timeout: 60000 });
    await p.waitForSelector('.daily-plan-caption', { timeout: 20000 });
    await p.waitForTimeout(2000);
  }
  await tabCtx.pages()[0].waitForTimeout(8000);
  const settleSnap = [];
  for (const p of pages) {
    settleSnap.push(
      await p.evaluate(function () {
        window.__cloudCramTabSettled = true;
        return {
          renders: window.__cloudCramRenderLauncherCount || 0,
          lsWrites: window.__cloudCramLsWrites || 0
        };
      })
    );
  }
  await tabCtx.pages()[0].waitForTimeout(6000);
  const afterSnap = [];
  for (const p of pages) {
    afterSnap.push(
      await p.evaluate(function () {
        return {
          renders: window.__cloudCramRenderLauncherCount || 0,
          lsAfter: window.__cloudCramLsWritesAfterSettle || 0
        };
      })
    );
  }
  const maxRenderDelta = Math.max(
    ...afterSnap.map(function (a, i) {
      return a.renders - settleSnap[i].renders;
    })
  );
  const maxLsAfter = Math.max(...afterSnap.map((a) => a.lsAfter));
  if (maxLsAfter > 0) {
    throw new Error('expected 0 localStorage writes after settle; max was ' + maxLsAfter);
  }
  if (maxRenderDelta > 2) {
    throw new Error('expected at most 2 launcher renders after settle; delta was ' + maxRenderDelta);
  }

  const quizPage = await tabCtx.newPage();
  await quizPage.goto(base + '/az900_azure_fundamentals_quiz.html', {
    waitUntil: 'load',
    timeout: 60000
  });
  await quizPage.waitForTimeout(1500);
  for (let qi = 0; qi < 3; qi++) {
    await quizPage.evaluate(function (n) {
      return window.CloudCramGame.recordAnswer('playwright-cert', 'az900:pw-' + n);
    }, qi);
  }
  for (const hp of pages) {
    await hp
      .locator('#game-launcher .game-start-btn', { hasText: 'Start 12 questions' })
      .waitFor({ timeout: 2000 });
  }

  for (const p of pages) {
    await p.evaluate(function () {
      window.__cloudCramLsWritesAfterSettle = 0;
    });
  }
  await tabCtx.pages()[0].waitForTimeout(6000);
  const crossAfter = [];
  for (const p of pages) {
    crossAfter.push(
      await p.evaluate(function () {
        return {
          renders: window.__cloudCramRenderLauncherCount || 0,
          lsAfter: window.__cloudCramLsWritesAfterSettle || 0
        };
      })
    );
  }
  const crossMaxLs = Math.max(...crossAfter.map((a) => a.lsAfter));
  const crossMaxRender = Math.max(...crossAfter.map((a, i) => a.renders - settleSnap[i].renders));
  if (crossMaxLs > 0) {
    throw new Error('cross-tab answers: expected 0 ls writes after settle; max ' + crossMaxLs);
  }
  if (crossMaxRender > 4) {
    throw new Error('cross-tab answers: too many renders delta ' + crossMaxRender);
  }

  for (const p of pages) {
    await p.click('#game-launcher .game-start-btn');
    await p.waitForURL(/az900.*mode=plan/, { timeout: 15000 });
  }

  console.log(
    '✓ 3-tab cross-update: crossMaxLs=' +
      crossMaxLs +
      ' crossMaxRender=' +
      crossMaxRender
  );
  console.log(
    '✓ 3-tab idle: maxLsAfterSettle=' +
      maxLsAfter +
      ' maxRenderDelta=' +
      maxRenderDelta +
      ' lsWritesAtSettle=' +
      settleSnap.map((s) => s.lsWrites).join(',')
  );
  await tabCtx.close();

  async function readAz900QuotaRow(page, dayYmd) {
    return page.evaluate(function (day) {
      var raw = localStorage.getItem('cloudcram_readiness_v1');
      if (!raw) return null;
      var st = JSON.parse(raw);
      if (!st.quotaLog || !st.quotaLog.az900 || !st.quotaLog.az900[day]) return null;
      return st.quotaLog.az900[day];
    }, dayYmd);
  }

  async function runQuizQuotaSuites(timezoneId, clockIso, dayYmd, label) {
    const qCtx = await browser.newContext({
      viewport: { width: 360, height: 800 },
      timezoneId: timezoneId
    });
    await qCtx.clock.install({ time: new Date(clockIso) });
    await qCtx.addInitScript(function (day) {
      if (navigator.serviceWorker && navigator.serviceWorker.register) {
        navigator.serviceWorker.register = () =>
          Promise.resolve({ unregister: async () => true, update: async () => {} });
      }
      localStorage.setItem(
        'cloudcram_game_v1',
        JSON.stringify({
          v: 1,
          firstRunDone: true,
          dailyGoal: 3,
          streak: 0,
          xpEvents: {},
          totalXp: 0,
          answerDedup: {},
          dayRecords: {}
        })
      );
      localStorage.setItem(
        'cloudcram_exams_v1',
        JSON.stringify({
          az900: { date: '2026-06-20', targetPct: 70, setAt: day, taken: false }
        })
      );
    }, dayYmd);

    const quizOnly = await qCtx.newPage();
    await quizOnly.goto(base + '/az900_azure_fundamentals_quiz.html', {
      waitUntil: 'load',
      timeout: 60000
    });
    await quizOnly.waitForTimeout(2000);
    for (let ai = 0; ai < 15; ai++) {
      await quizOnly.evaluate(function (n) {
        return window.CloudCramGame.recordAnswer('quiz-only-met', 'az900:only-' + n);
      }, ai);
    }
    if (await quizOnly.evaluate(() => typeof window.CloudCramDailyPlanTrack !== 'undefined')) {
      await quizOnly.evaluate(function () {
        return window.CloudCramDailyPlanTrack.onProgress();
      });
    }
    await quizOnly.waitForTimeout(400);
    const hubAfterQuiz = await qCtx.newPage();
    await hubAfterQuiz.goto(base + '/index.html', { waitUntil: 'load', timeout: 60000 });
    await hubAfterQuiz.waitForTimeout(2500);
    const row1 = await readAz900QuotaRow(hubAfterQuiz, dayYmd);
    if (!row1 || row1.total !== 15 || row1.met !== true) {
      throw new Error(
        label + ' quiz-only met: expected {total:15,met:true}, got ' + JSON.stringify(row1)
      );
    }
    await qCtx.close();

    const sprintCtx = await browser.newContext({
      viewport: { width: 360, height: 800 },
      timezoneId: timezoneId
    });
    await sprintCtx.clock.install({ time: new Date(clockIso) });
    await sprintCtx.addInitScript(function (day) {
      if (navigator.serviceWorker && navigator.serviceWorker.register) {
        navigator.serviceWorker.register = () =>
          Promise.resolve({ unregister: async () => true, update: async () => {} });
      }
      localStorage.setItem(
        'cloudcram_game_v1',
        JSON.stringify({
          v: 1,
          firstRunDone: true,
          dailyGoal: 3,
          streak: 0,
          xpEvents: {},
          totalXp: 0,
          answerDedup: {},
          dayRecords: {}
        })
      );
      localStorage.setItem(
        'cloudcram_exams_v1',
        JSON.stringify({
          az900: { date: '2026-06-20', targetPct: 70, setAt: day, taken: false }
        })
      );
    }, dayYmd);
    const hubLock = await sprintCtx.newPage();
    await hubLock.goto(base + '/index.html', { waitUntil: 'load', timeout: 60000 });
    await hubLock.waitForFunction(
      function () {
        var p = window.CloudCramDailyPlanHub && window.CloudCramDailyPlanHub.computePlan();
        return p && p.active && p.planTotal === 15;
      },
      null,
      { timeout: 30000 }
    );
    await hubLock.evaluate(function () {
      var p = window.CloudCramDailyPlanHub.computePlan();
      return window.CloudCramDailyPlanTrack.lockQuotaForPlan(p);
    });
    await hubLock.waitForTimeout(800);
    await hubLock.evaluate(function (day) {
      localStorage.setItem(
        'cloudcram_exams_v1',
        JSON.stringify({
          az900: { date: '2026-06-12', targetPct: 70, setAt: day, taken: false }
        })
      );
    }, dayYmd);
    const sprintQuiz = await sprintCtx.newPage();
    await sprintQuiz.goto(base + '/az900_azure_fundamentals_quiz.html', {
      waitUntil: 'load',
      timeout: 60000
    });
    await sprintQuiz.waitForTimeout(2000);
    for (let bi = 0; bi < 26; bi++) {
      await sprintQuiz.evaluate(function (n) {
        return window.CloudCramGame.recordAnswer('push-sprint', 'az900:sprint-' + n);
      }, bi);
    }
    await sprintQuiz.evaluate(function () {
      if (window.CloudCramGame.flushPendingGameWrites) {
        return window.CloudCramGame.flushPendingGameWrites();
      }
    });
    await sprintQuiz.evaluate(function () {
      return window.CloudCramDailyPlanTrack.onProgress();
    });
    await sprintQuiz.waitForTimeout(400);
    const hubCheck = await sprintCtx.newPage();
    await hubCheck.goto(base + '/index.html', { waitUntil: 'load', timeout: 60000 });
    await hubCheck.waitForTimeout(2500);
    const row2 = await readAz900QuotaRow(hubCheck, dayYmd);
    if (!row2 || row2.total !== 15 || row2.met !== true) {
      throw new Error(
        label + ' push-sprint met: expected {total:15,met:true}, got ' + JSON.stringify(row2)
      );
    }
    await sprintCtx.close();
    console.log('✓ quiz quota (' + label + '): quiz-only + push→sprint');
  }

  await runQuizQuotaSuites('UTC', '2026-06-01T12:00:00Z', '2026-06-01', 'TZ=UTC');
  await runQuizQuotaSuites('America/New_York', '2026-06-01T08:00:00-04:00', '2026-06-01', 'TZ=NY');

  console.log('✓ playwright daily plan #101');
} finally {
  await browser.close();
  server.close();
}