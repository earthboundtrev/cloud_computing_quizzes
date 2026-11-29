#!/usr/bin/env node
/**
 * SRS UX (#75): hub card placement (a), ?review=1 auto-start (c), empty inline panel (d).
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
  const types = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json' };
  res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
  res.end(fs.readFileSync(abs));
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'assertion failed');
}

const { port, server } = await listen(staticHandler);
const browser = await chromium.launch();
const base = 'http://127.0.0.1:' + port;

// (a) Hub card above the fold at 360px when due; caught-up one-liner when empty
{
  const context = await browser.newContext({ viewport: { width: 360, height: 640 }, timezoneId: 'America/New_York' });
  await context.addInitScript(() => {
    localStorage.setItem(
      'cloudcram_srs_v1',
      JSON.stringify({
        v: 1,
        migratedAt: '2026-11-29',
        items: {
          'cissp:cissp-legacy-0001': {
            step: 1,
            due: '2026-11-28',
            rev: 1,
            lastReviewed: '2026-11-27',
            phase: 'ladder'
          }
        },
        mastered: {}
      })
    );
  });
  const page = await context.newPage();
  await page.goto(base + '/index.html', { waitUntil: 'networkidle' });
  const host = page.locator('#srs-review-card-host');
  await host.waitFor({ state: 'visible', timeout: 8000 });
  const hostBox = await host.boundingBox();
  const settings = page.locator('#settings-panel');
  const settingsBox = await settings.boundingBox();
  assert(hostBox && hostBox.y < 500, 'review card should be above the fold at 360px');
  assert(settingsBox && hostBox.y < settingsBox.y, 'review card above settings panel');
  const card = page.locator('.srs-review-card');
  await card.waitFor({ state: 'visible' });
  const text = await card.innerText();
  assert(/Review due \(1\)/.test(text), 'due count on card');
  await context.close();
}

{
  const context = await browser.newContext({ viewport: { width: 360, height: 640 } });
  await context.addInitScript(() => {
    localStorage.setItem(
      'cloudcram_srs_v1',
      JSON.stringify({ v: 1, migratedAt: '2026-11-29', items: {}, mastered: {} })
    );
  });
  const page = await context.newPage();
  await page.goto(base + '/index.html', { waitUntil: 'networkidle' });
  const caught = page.locator('.srs-review-card-caught-up');
  await caught.waitFor({ state: 'visible', timeout: 8000 });
  assert((await caught.innerText()).trim() === 'All caught up', 'collapsed caught-up line');
  const h = await caught.boundingBox();
  assert(h && h.height >= 44, 'tap target min height');
  await context.close();
}

// (c) ?review=1 starts without Start tap; param stripped from URL
{
  const context = await browser.newContext({ timezoneId: 'America/New_York' });
  await context.addInitScript(() => {
    localStorage.setItem(
      'cloudcram_srs_v1',
      JSON.stringify({
        v: 1,
        migratedAt: '2026-11-29',
        items: {
          'cissp:cissp-legacy-0001': {
            step: 1,
            due: '2026-11-28',
            rev: 1,
            lastReviewed: '2026-11-27',
            phase: 'ladder'
          }
        },
        mastered: {}
      })
    );
  });
  const page = await context.newPage();
  await page.goto(base + '/cissp_quiz.html?review=1', { waitUntil: 'networkidle' });
  await page.locator('#quiz-area:not(.hidden)').waitFor({ state: 'visible', timeout: 12000 });
  const url = page.url();
  assert(!url.includes('review=1'), 'review param removed after start');
  await context.close();
}

// (d) nothing due: inline panel, no alert dialog
{
  const context = await browser.newContext();
  let dialogSeen = false;
  const page = await context.newPage();
  page.on('dialog', async (d) => {
    dialogSeen = true;
    await d.dismiss();
  });
  await context.addInitScript(() => {
    localStorage.setItem(
      'cloudcram_srs_v1',
      JSON.stringify({ v: 1, migratedAt: '2026-11-29', items: {}, mastered: {} })
    );
  });
  await page.goto(base + '/cissp_quiz.html?review=1', { waitUntil: 'networkidle' });
  const panel = page.locator('#srs-review-caught-up-panel');
  await panel.waitFor({ state: 'visible', timeout: 12000 });
  const panelText = await panel.innerText();
  assert(/All caught up/.test(panelText), 'inline caught-up copy');
  assert(/Practice anyway/.test(panelText), 'practice anyway control');
  assert(!dialogSeen, 'no alert dialog in review-empty flow');
  await context.close();
}

console.log('✓ SRS UX playwright (a, c, d)');
await browser.close();
server.close();