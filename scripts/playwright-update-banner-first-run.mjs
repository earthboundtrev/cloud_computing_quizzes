#!/usr/bin/env node
/**
 * Playwright: update banner waits for first-run picker (#145).
 * Skips if playwright is not installed (same pattern as other Playwright scripts in CI).
 */

import fs from 'fs';
import path from 'path';
import http from 'http';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');

const NETLIFY_CSP =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'";

let playwrightMod;
try {
  playwrightMod = await import('playwright');
} catch (e) {
  console.log('Skip: playwright is not installed.');
  process.exit(0);
}

const { chromium } = playwrightMod;

function makeHandler(getSwText) {
  return function (req, res) {
    const url = new URL(req.url, 'http://127.0.0.1');
    let filePath = url.pathname === '/' ? '/index.html' : url.pathname;
    if (filePath === '/sw.js') {
      res.writeHead(200, {
        'Content-Type': 'application/javascript',
        'Cache-Control': 'no-store',
      });
      res.end(getSwText());
      return;
    }
    const rel = filePath.replace(/^\//, '');
    const abs = path.normalize(path.join(ROOT, rel));
    if (!abs.startsWith(ROOT) || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(abs);
    const types = {
      '.html': 'text/html',
      '.js': 'application/javascript',
      '.css': 'text/css',
      '.json': 'application/json',
      '.png': 'image/png',
      '.ico': 'image/x-icon',
    };
    const headers = { 'Content-Type': types[ext] || 'application/octet-stream' };
    if (ext === '.html' || filePath.endsWith('.html')) {
      headers['Content-Security-Policy'] = NETLIFY_CSP;
    }
    res.writeHead(200, headers);
    res.end(fs.readFileSync(abs));
  };
}

function listen(handler) {
  const server = http.createServer(handler);
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, baseUrl: 'http://127.0.0.1:' + server.address().port });
    });
  });
}

const baseSw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const swA = baseSw.replace(/const CACHE_NAME = '[^']+'/, "const CACHE_NAME = 'cloudcram-playwright-145-a'");
const swB = baseSw.replace(/const CACHE_NAME = '[^']+'/, "const CACHE_NAME = 'cloudcram-playwright-145-b'");

let swVersion = 'A';
const { server, baseUrl } = await listen(
  makeHandler(function () {
    return swVersion === 'A' ? swA : swB;
  })
);

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext();
const page = await context.newPage();

async function waitForWaitingWorker(page, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const waiting = await page.evaluate(async () => {
      const reg = await navigator.serviceWorker.getRegistration('/');
      return !!(reg && reg.waiting);
    });
    if (waiting) return;
    await page.waitForTimeout(100);
  }
  throw new Error('Timed out waiting for service worker in waiting state');
}

async function tabUntilFocused(selector, maxTabs) {
  for (let i = 0; i < maxTabs; i++) {
    const hit = await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      return !!(el && document.activeElement === el);
    }, selector);
    if (hit) return true;
    await page.keyboard.press('Tab');
  }
  return false;
}

try {
  await page.goto(baseUrl + '/index.html', { waitUntil: 'domcontentloaded' });
  {
    const deadline = Date.now() + 25000;
    while (Date.now() < deadline) {
      const hasController = await page.evaluate(() => !!navigator.serviceWorker.controller);
      if (hasController) break;
      await page.waitForTimeout(100);
    }
  }

  swVersion = 'B';
  await page.evaluate(async () => {
    const reg = await navigator.serviceWorker.getRegistration('/');
    if (reg) await reg.update();
  });
  await waitForWaitingWorker(page, 25000);

  await page.waitForSelector('.game-first-run-overlay', { timeout: 15000 });

  // Race: waiting worker may mount banner before first-run overlay; banner must hide once picker is open.
  await page.waitForTimeout(300);
  const bannerWhilePicker = await page.locator('#app-update-banner').count();
  if (bannerWhilePicker !== 0) {
    throw new Error('Update banner must be hidden while first-run picker is open');
  }

  await page.locator('.game-first-run-actions button:last-child').click();
  await page.waitForSelector('.game-first-run-overlay', { state: 'detached', timeout: 10000 });

  const startFocused = await page.evaluate(() => {
    const start = document.querySelector('#game-launcher .game-start-btn');
    return !!(start && document.activeElement === start);
  });
  if (!startFocused) {
    throw new Error('Focus should return to Start after picker closes');
  }

  await page.waitForSelector('#app-update-banner', { timeout: 15000 });
  const bannerRole = await page.locator('#app-update-banner').getAttribute('role');
  if (bannerRole !== 'status') {
    throw new Error('Banner should use polite role=status, got: ' + bannerRole);
  }
  const bannerFocused = await page.evaluate(() => {
    const banner = document.getElementById('app-update-banner');
    return banner && banner.contains(document.activeElement);
  });
  if (bannerFocused) {
    throw new Error('Banner must not take focus when it appears');
  }

  const reloadReachable = await tabUntilFocused('.app-update-banner-reload', 120);
  if (!reloadReachable) {
    throw new Error('Reload button not reachable via Tab after first-run dismiss');
  }

  const gameBefore = await page.evaluate(() => localStorage.getItem('cloudcram_game_v1'));
  if (!gameBefore) {
    throw new Error('Goal state should be saved before reload');
  }
  const parsed = JSON.parse(gameBefore);
  if (!parsed.firstRunDone) {
    throw new Error('firstRunDone should be true after Skip');
  }

  const reloadPromise = page.waitForNavigation({ waitUntil: 'networkidle' });
  await page.click('.app-update-banner-reload');
  await reloadPromise;

  {
    const deadline = Date.now() + 25000;
    while (Date.now() < deadline) {
      const hasController = await page.evaluate(() => !!navigator.serviceWorker.controller);
      if (hasController) break;
      await page.waitForTimeout(100);
    }
  }
  const gameAfter = await page.evaluate(() => localStorage.getItem('cloudcram_game_v1'));
  if (!gameAfter) {
    throw new Error('Goal state missing after reload');
  }
  const afterParsed = JSON.parse(gameAfter);
  if (!afterParsed.firstRunDone || afterParsed.dailyGoal !== parsed.dailyGoal) {
    throw new Error('Saved goal was lost after reload');
  }

  console.log('Playwright update-banner first-run: all checks passed');
} catch (err) {
  console.error('Playwright update-banner first-run failed:', err.message);
  process.exitCode = 1;
} finally {
  await browser.close();
  server.close();
}