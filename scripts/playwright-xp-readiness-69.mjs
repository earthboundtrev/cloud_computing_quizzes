#!/usr/bin/env node
/**
 * Playwright: XP/readiness results order (#69).
 */
import { chromium } from 'playwright';
import { createServer } from 'http';
import { readFileSync, statSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

function staticHandler(req, res) {
  let url = req.url.split('?')[0];
  if (url === '/') url = '/index.html';
  const file = path.join(ROOT, url);
  try {
    const body = readFileSync(file);
    const ext = path.extname(file);
    const types = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json' };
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
      const port = server.address().port;
      resolve({ port, server });
    });
  });
}

const { port, server } = await listen(staticHandler);
const base = 'http://127.0.0.1:' + port;
const browser = await chromium.launch();

try {
  const context = await browser.newContext({ viewport: { width: 360, height: 700 } });
  await context.addInitScript(() => {
    if (navigator.serviceWorker && navigator.serviceWorker.register) {
      navigator.serviceWorker.register = () =>
        Promise.resolve({ unregister: async () => true, update: async () => {} });
    }
  });
  const page = await context.newPage();
  await page.goto(base + '/aws_aif_quiz.html', { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => {
    localStorage.setItem(
      'cloudcram_game_v1',
      JSON.stringify({
        v: 1,
        firstRunDone: true,
        dailyGoal: 3,
        streak: 0,
        xpEvents: {},
        totalXp: 0,
      })
    );
  });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.click('#start-btn');
  await page.waitForSelector('#quiz-area:not(.hidden)');
  for (let guard = 0; guard < 80; guard++) {
    if (await page.locator('#results-screen:not(.hidden)').isVisible()) break;
    const option = page.locator('#options .option:not(.disabled)').first();
    if (await option.count()) {
      await option.click();
    }
    const orderBtn = page.locator('.order-check-wrap button');
    if (await orderBtn.count()) await orderBtn.first().click();
    const matchBtn = page.locator('.match-check-btn:not([disabled])');
    if (await matchBtn.count()) await matchBtn.first().click();
    const multiBtn = page.locator('.multi-check-wrap button');
    if (await multiBtn.count()) await multiBtn.first().click();
    const next = page.locator('#next-btn');
    if (await next.isVisible()) await next.click();
  }
  await page.waitForSelector('#results-screen:not(.hidden)', { timeout: 60000 });
  const order = await page.evaluate(() => {
    const host = document.getElementById('game-results-progress');
    if (!host) return null;
    const kids = host.querySelectorAll('*');
    const classes = [];
    host.querySelectorAll('.game-results-readiness, .game-results-goal, .game-results-xp, .game-results-level').forEach(function (el) {
      classes.push(el.className);
    });
    return classes;
  });
  if (!order || order[0] !== 'game-results-readiness') {
    throw new Error('results order wrong: ' + JSON.stringify(order));
  }
  const readSize = await page.evaluate(() => {
    const el = document.querySelector('.game-results-readiness');
    const xp = document.querySelector('.game-results-xp');
    if (!el || !xp) return null;
    const re = parseFloat(getComputedStyle(el).fontSize);
    const xe = parseFloat(getComputedStyle(xp).fontSize);
    return { re, xe };
  });
  if (!readSize || readSize.re <= readSize.xe) {
    throw new Error('readiness font must exceed XP text');
  }
  console.log('Playwright XP/readiness #69 checks passed.');
} finally {
  await browser.close();
  server.close();
}