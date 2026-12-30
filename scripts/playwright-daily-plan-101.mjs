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

  console.log('✓ playwright daily plan #101');
} finally {
  await browser.close();
  server.close();
}