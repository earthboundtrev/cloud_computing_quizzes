#!/usr/bin/env node
/**
 * #190 boot loading + remembered Start tap; #191 review fetch failure UX.
 */
import fs from 'fs';
import path from 'path';
import http from 'http';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');

let playwrightMod;
try {
  playwrightMod = await import('playwright');
} catch (e) {
  console.log('Skip: playwright is not installed.');
  process.exit(0);
}

const { chromium } = playwrightMod;

function listen(handler) {
  const server = http.createServer(handler);
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port });
    });
  });
}

function staticHandler(req, res) {
  const url = new URL(req.url, 'http://127.0.0.1');
  let filePath = url.pathname === '/' ? '/index.html' : url.pathname;
  const abs = path.normalize(path.join(ROOT, filePath.replace(/^\//, '')));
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
    '.json': 'application/json'
  };
  res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
  res.end(fs.readFileSync(abs));
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'assertion failed');
}

const { port, server } = await listen(staticHandler);
const base = 'http://127.0.0.1:' + port;
const browser = await chromium.launch();

function skipGamificationFirstRunInit() {
  return {
    cloudcram_game_v1: JSON.stringify({
      v: 1,
      firstRunDone: true,
      dailyGoal: 20,
      xp: 0,
      streak: 0,
      lastActiveDate: '2026-12-05'
    })
  };
}

async function addTestInitScripts(context) {
  await context.addInitScript(() => {
    if (navigator.serviceWorker && navigator.serviceWorker.register) {
      navigator.serviceWorker.register = function () {
        return Promise.resolve({
          unregister: async () => true,
          update: async () => {},
          installing: null,
          waiting: null,
          active: null,
          addEventListener() {}
        });
      };
    }
  });
  await context.addInitScript((seed) => {
    Object.keys(seed).forEach((k) => localStorage.setItem(k, seed[k]));
  }, skipGamificationFirstRunInit());
}

// #190: slow retired-id fetch; one Start tap during loading auto-starts when ready
{
  const context = await browser.newContext({ timezoneId: 'America/New_York' });
  await addTestInitScripts(context);
  const page = await context.newPage();
  await page.route('**/data/retired-ids.json', async (route) => {
    await new Promise((r) => setTimeout(r, 2500));
    await route.continue();
  });
  await page.goto(base + '/aws_genai_quiz.html', { waitUntil: 'domcontentloaded' });
  const start = page.locator('#start-btn');
  await start.waitFor({ state: 'visible', timeout: 8000 });
  const busy = await start.getAttribute('aria-busy');
  assert(busy === 'true', 'Start shows aria-busy while booting');
  const disabled = await start.getAttribute('aria-disabled');
  assert(disabled === 'true', 'Start shows aria-disabled while booting');
  const startLabel = (await start.innerText()).trim();
  assert(/Loading questions/.test(startLabel), 'Start shows Loading questions label');
  await start.click({ force: true });
  await page.locator('#quiz-area:not(.hidden)').waitFor({ state: 'visible', timeout: 20000 });
  await context.close();
}

// #191: failed retired fetch + due retired-only id → error, not All caught up
{
  const context = await browser.newContext({ timezoneId: 'America/New_York' });
  await addTestInitScripts(context);
  await context.addInitScript(() => {
    localStorage.setItem(
      'cloudcram_srs_v1',
      JSON.stringify({
        v: 1,
        migratedAt: '2026-12-05',
        items: {
          'aws_genai:genai-ramp-012': {
            step: 1,
            due: '2026-12-01',
            rev: 1,
            phase: 'ladder'
          }
        },
        mastered: {}
      })
    );
  });
  const page = await context.newPage();
  await page.route('**/data/retired-ids.json', (route) => route.abort('failed'));
  await page.goto(base + '/aws_genai_quiz.html?review=1', { waitUntil: 'networkidle' });
  const panel = page.locator('#srs-review-load-error-panel');
  await panel.waitFor({ state: 'visible', timeout: 15000 });
  const text = await panel.innerText();
  assert(/Couldn't load your reviews/.test(text), 'review load error copy');
  assert(/Try again/.test(text), 'Try again primary');
  assert(/Practice anyway/.test(text), 'Practice anyway secondary');
  assert(!/All caught up/.test(text), 'never All caught up on fetch failure');
  await context.close();
}

// #191: focus stays on Try again after a failed retry (aria-disabled, not disabled)
{
  const context = await browser.newContext({ timezoneId: 'America/New_York' });
  await addTestInitScripts(context);
  await context.addInitScript(() => {
    localStorage.setItem(
      'cloudcram_srs_v1',
      JSON.stringify({
        v: 1,
        migratedAt: '2026-12-05',
        items: {
          'aws_genai:genai-ramp-012': { step: 1, due: '2026-12-01', rev: 1, phase: 'ladder' }
        },
        mastered: {}
      })
    );
  });
  const page = await context.newPage();
  await page.route('**/data/retired-ids.json', (route) => route.abort('failed'));
  await page.goto(base + '/aws_genai_quiz.html?review=1', { waitUntil: 'networkidle' });
  const retry = page.locator('.srs-review-retry-btn');
  await retry.waitFor({ state: 'visible', timeout: 15000 });
  await retry.focus();
  await retry.click();
  let sawRetryBusy = false;
  for (let i = 0; i < 80; i++) {
    const ad = await retry.getAttribute('aria-disabled');
    if (ad === 'true') sawRetryBusy = true;
    if (sawRetryBusy && ad !== 'true') break;
    await page.waitForTimeout(25);
  }
  const focused = await page.evaluate(() => {
    const btn = document.querySelector('.srs-review-retry-btn');
    return !!(btn && document.activeElement === btn);
  });
  assert(focused, 'focus remains on Try again after failed retry');
  await context.close();
}

// #191: retry cooldown — rapid re-click keeps focus and aria-disabled until cooldown ends
{
  const context = await browser.newContext({ timezoneId: 'America/New_York' });
  await addTestInitScripts(context);
  await context.addInitScript(() => {
    localStorage.setItem(
      'cloudcram_srs_v1',
      JSON.stringify({
        v: 1,
        migratedAt: '2026-12-05',
        items: {
          'aws_genai:genai-ramp-012': { step: 1, due: '2026-12-01', rev: 1, phase: 'ladder' }
        },
        mastered: {}
      })
    );
  });
  const page = await context.newPage();
  await page.route('**/data/retired-ids.json', (route) => route.abort('failed'));
  await page.goto(base + '/aws_genai_quiz.html?review=1', { waitUntil: 'networkidle' });
  const retry = page.locator('.srs-review-retry-btn');
  await retry.waitFor({ state: 'visible', timeout: 15000 });
  await retry.focus();
  await retry.click();
  let sawRetryBusy = false;
  for (let i = 0; i < 80; i++) {
    const ad = await retry.getAttribute('aria-disabled');
    if (ad === 'true') sawRetryBusy = true;
    if (sawRetryBusy && ad !== 'true') break;
    await page.waitForTimeout(25);
  }
  assert(sawRetryBusy, 'retry sets aria-disabled while in flight');
  await retry.click();
  const focusedDuringCooldown = await page.evaluate(() => {
    const btn = document.querySelector('.srs-review-retry-btn');
    return !!(btn && document.activeElement === btn);
  });
  assert(focusedDuringCooldown, 'focus stays on Try again when click ignored during cooldown');
  const disabledDuringCooldown = await retry.getAttribute('aria-disabled');
  assert(disabledDuringCooldown === 'true', 'aria-disabled during cooldown after failed retry');
  await page.waitForTimeout(2100);
  const disabledAfterCooldown = await retry.getAttribute('aria-disabled');
  assert(disabledAfterCooldown !== 'true', 'aria-disabled clears after cooldown');
  await context.close();
}

// #191: offline copy when navigator.onLine is false
{
  const context = await browser.newContext({ timezoneId: 'America/New_York' });
  await addTestInitScripts(context);
  await context.addInitScript(() => {
    localStorage.setItem(
      'cloudcram_srs_v1',
      JSON.stringify({
        v: 1,
        items: {
          'aws_genai:genai-ramp-012': { step: 1, due: '2026-12-01', rev: 1, phase: 'ladder' }
        },
        mastered: {}
      })
    );
    Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => false });
  });
  const page = await context.newPage();
  await page.route('**/data/retired-ids.json', (route) => route.abort('failed'));
  await page.goto(base + '/aws_genai_quiz.html?review=1', { waitUntil: 'networkidle' });
  const panel = page.locator('#srs-review-load-error-panel');
  await panel.waitFor({ state: 'visible', timeout: 15000 });
  const text = await panel.innerText();
  assert(/You're offline/.test(text), 'offline review error copy');
  await context.close();
}

console.log('✓ AWS GenAI boot/review playwright (#190, #191)');
await browser.close();
server.close();