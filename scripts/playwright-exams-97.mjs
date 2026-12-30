#!/usr/bin/env node
/**
 * Playwright: exam date hub UI, local TZ + clock (#97).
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
  const file = path.join(ROOT, url);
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
  await context.clock.install({ time: new Date('2026-12-10T18:00:00') });
  await context.addInitScript(() => {
    if (navigator.serviceWorker && navigator.serviceWorker.register) {
      navigator.serviceWorker.register = () =>
        Promise.resolve({ unregister: async () => true, update: async () => {} });
    }
    localStorage.setItem(
      'cloudcram_game_v1',
      JSON.stringify({ v: 1, firstRunDone: true, dailyGoal: 3, streak: 0, xpEvents: {}, totalXp: 0 })
    );
  });
  const page = await context.newPage();
  await page.goto(base + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.quiz-exam-set-link');

  const setBtn = page.locator('.quiz-card-item[data-id="az900"] .quiz-exam-set-link');
  await setBtn.click();
  await page.waitForSelector('.exam-target-sheet');
  await page.fill('#exam-target-date-input', '2027-01-15');
  await page.fill('#exam-target-pct-input', '72');
  await page.locator('.exam-target-sheet button:has-text("Save")').click();
  await page.waitForSelector('.quiz-card-item[data-id="az900"] .quiz-exam-line-btn');
  const line = await page.locator('.quiz-card-item[data-id="az900"] .quiz-exam-line-btn').innerText();
  if (!/AZ-900/.test(line) || !/Jan/.test(line)) {
    throw new Error('expected exam line on card, got: ' + line);
  }

  await context.close();

  const contextTz = await browser.newContext({
    viewport: { width: 360, height: 800 },
    timezoneId: 'America/Chicago'
  });
  await contextTz.clock.install({ time: new Date('2026-06-01T12:00:00-05:00') });
  await contextTz.addInitScript(() => {
    if (navigator.serviceWorker && navigator.serviceWorker.register) {
      navigator.serviceWorker.register = () =>
        Promise.resolve({ unregister: async () => true, update: async () => {} });
    }
    localStorage.setItem(
      'cloudcram_game_v1',
      JSON.stringify({ v: 1, firstRunDone: true, dailyGoal: 3, streak: 0, xpEvents: {}, totalXp: 0 })
    );
  });
  const pageTz = await contextTz.newPage();
  await pageTz.goto(base + '/index.html', { waitUntil: 'domcontentloaded' });
  const daysLine = await pageTz.evaluate(() => {
    return window.CloudCramExamsPersist.daysUntilLocal('2026-06-05', Date.now());
  });
  if (daysLine !== 4) {
    throw new Error('expected 4 local days until exam, got ' + daysLine);
  }
  await contextTz.close();

  const contextFail = await browser.newContext({
    viewport: { width: 360, height: 800 },
    timezoneId: 'America/Chicago'
  });
  await contextFail.clock.install({ time: new Date('2026-12-10T18:00:00') });
  await contextFail.addInitScript(() => {
    if (navigator.serviceWorker && navigator.serviceWorker.register) {
      navigator.serviceWorker.register = () =>
        Promise.resolve({ unregister: async () => true, update: async () => {} });
    }
    localStorage.setItem(
      'cloudcram_game_v1',
      JSON.stringify({ v: 1, firstRunDone: true, dailyGoal: 3, streak: 0, xpEvents: {}, totalXp: 0 })
    );
    const orig = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === 'cloudcram_exams_v1') {
        throw new DOMException('quota', 'QuotaExceededError');
      }
      return orig.call(this, key, value);
    };
  });
  const pageFail = await contextFail.newPage();
  await pageFail.goto(base + '/index.html', { waitUntil: 'domcontentloaded' });
  await pageFail.waitForSelector('.quiz-exam-set-link');
  await pageFail.locator('.quiz-card-item[data-id="az900"] .quiz-exam-set-link').click();
  await pageFail.waitForSelector('.exam-target-sheet');
  await pageFail.fill('#exam-target-date-input', '2027-03-01');
  await pageFail.fill('#exam-target-pct-input', '72');
  await pageFail.locator('.exam-target-sheet button:has-text("Save")').click();
  await pageFail.waitForSelector('.exam-target-sheet');
  const saveFailErr = await pageFail.locator('.exam-target-error').innerText();
  if (saveFailErr.indexOf('Could not save') === -1) {
    throw new Error('Save must show write error, got: ' + saveFailErr);
  }
  const saveStored = await pageFail.evaluate(() => localStorage.getItem('cloudcram_exams_v1'));
  if (saveStored) {
    throw new Error('Save must not persist when setItem throws');
  }
  await pageFail.locator('.exam-target-sheet button:has-text("Cancel")').click();
  await pageFail.waitForSelector('.exam-target-sheet', { state: 'hidden' });
  await pageFail.locator('.quiz-card-item[data-id="rhcsa10"] .quiz-exam-set-link').click();
  await pageFail.waitForSelector('.exam-target-sheet');
  await pageFail.fill('#exam-target-date-input', '2026-11-01');
  await pageFail.fill('#exam-target-pct-input', '80');
  await pageFail.locator('.exam-target-sheet button:has-text("Exam taken")').click();
  await pageFail.waitForSelector('.exam-target-sheet');
  const takenFailErr = await pageFail.locator('.exam-target-error').innerText();
  if (takenFailErr.indexOf('Could not save') === -1) {
    throw new Error('Exam taken must show write error, got: ' + takenFailErr);
  }
  const takenComplete = await pageFail.evaluate(() => window.getQuizCompletedIds().indexOf('rhcsa10') !== -1);
  if (takenComplete) {
    throw new Error('Exam taken must not mark complete when setItem throws');
  }
  await contextFail.close();

  const contextTaken = await browser.newContext({
    viewport: { width: 360, height: 800 },
    timezoneId: 'America/Chicago'
  });
  await contextTaken.clock.install({ time: new Date('2026-12-10T18:00:00') });
  await contextTaken.addInitScript(() => {
    if (navigator.serviceWorker && navigator.serviceWorker.register) {
      navigator.serviceWorker.register = () =>
        Promise.resolve({ unregister: async () => true, update: async () => {} });
    }
    localStorage.setItem(
      'cloudcram_game_v1',
      JSON.stringify({ v: 1, firstRunDone: true, dailyGoal: 3, streak: 0, xpEvents: {}, totalXp: 0 })
    );
  });
  const pageTaken = await contextTaken.newPage();
  await pageTaken.goto(base + '/index.html', { waitUntil: 'domcontentloaded' });
  await pageTaken.waitForSelector('.quiz-exam-set-link');
  await pageTaken.locator('.quiz-card-item[data-id="cissp"] .quiz-exam-set-link').click();
  await pageTaken.waitForSelector('.exam-target-sheet');
  await pageTaken.fill('#exam-target-date-input', '2026-12-01');
  await pageTaken.fill('#exam-target-pct-input', '');
  await pageTaken.locator('.exam-target-sheet button:has-text("Exam taken")').click();
  const errText = await pageTaken.locator('.exam-target-error').innerText();
  if (errText.indexOf('Enter a target score') === -1) {
    throw new Error('expected target validation error, got: ' + errText);
  }
  const completedBlank = await pageTaken.evaluate(() => window.getQuizCompletedIds().indexOf('cissp') !== -1);
  if (completedBlank) {
    throw new Error('blank target must not mark quiz complete');
  }
  await pageTaken.fill('#exam-target-pct-input', '75');
  await pageTaken.locator('.exam-target-sheet button:has-text("Exam taken")').click();
  await pageTaken.waitForSelector('.exam-target-sheet', { state: 'hidden' });
  const took = await pageTaken.evaluate(() => {
    const raw = localStorage.getItem('cloudcram_exams_v1');
    const state = raw ? JSON.parse(raw) : {};
    const rec = state.cissp;
    const done = window.getQuizCompletedIds().indexOf('cissp') !== -1;
    return { done: done, taken: rec && rec.taken === true, targetPct: rec && rec.targetPct };
  });
  if (!took.done || !took.taken || took.targetPct !== 75) {
    throw new Error('Exam taken success expected storage+complete, got ' + JSON.stringify(took));
  }
  await contextTaken.close();

  console.log('OK playwright exams #97');
} finally {
  await browser.close();
  server.close();
}