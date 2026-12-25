#!/usr/bin/env node
/**
 * Playwright: learning badges (#73) — toasts, grid, viewport.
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
    const types = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css' };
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
  await page.goto('http://127.0.0.1:' + port + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => {
    localStorage.setItem(
      'cloudcram_game_v1',
      JSON.stringify({
        v: 1,
        firstRunDone: true,
        dailyGoal: 3,
        streak: 30,
        best: 30,
        dayRecords: { '2026-12-20': { answers: 3, met: true, kind: 'normal' } },
        badges: { backfillDone: false, earned: {} },
      })
    );
  });
  await page.reload({ waitUntil: 'domcontentloaded' });
  const toast = page.locator('#badge-quiet-toast');
  await toast.waitFor({ state: 'visible', timeout: 8000 });
  const role = await toast.getAttribute('role');
  if (role !== 'status') throw new Error('toast role status');
  await page.locator('.game-level-chip-btn').click();
  await page.waitForSelector('.badge-grid-dialog');
  const labels = await page.locator('.badge-grid-item strong').allTextContents();
  if (!labels.length) throw new Error('grid labels');
  await page.locator('.badge-grid-close').click();
  await page.getByRole('button', { name: 'View badges' }).click();
  await page.waitForSelector('.badge-grid-dialog');
  await page.locator('.badge-grid-close').click();
  if (await toast.isVisible()) {
    await page.evaluate(() => {
      const el = document.getElementById('badge-quiet-toast');
      if (el) el.click();
    });
  }
  await page.waitForTimeout(100);
  const box = await page.locator('.game-start-btn').boundingBox();
  await page.evaluate(() => {
    window.CloudCramBadges.queueToasts(['first_step']);
    window.CloudCramBadges.flushToasts('home');
  });
  await page.locator('#badge-quiet-toast').waitFor({ state: 'visible' });
  const toastBox = await page.locator('#badge-quiet-toast').boundingBox();
  if (box && toastBox) {
    const overlap =
      toastBox.y + toastBox.height > box.y + 4 && toastBox.y < box.y + box.height;
    if (overlap) throw new Error('toast overlaps start CTA');
  }
  await page.goto('http://127.0.0.1:' + port + '/aws_aif_quiz.html', { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => {
    localStorage.setItem(
      'cloudcram_game_v1',
      JSON.stringify({ v: 1, firstRunDone: true, dailyGoal: 3, streak: 0, badges: { backfillDone: true } })
    );
  });
  await page.reload();
  await page.evaluate(() => {
    window.CloudCramBadges.queueToasts(['first_step']);
    window.CloudCramBadges.flushToasts('home');
  });
  await page.click('#start-btn');
  await page.waitForSelector('#quiz-area:not(.hidden)');
  const vis = await page.locator('#badge-quiet-toast').isVisible();
  if (vis) throw new Error('toast visible during quiz');
  console.log('playwright-badges-73: ok');
} finally {
  await browser.close();
  server.close();
}