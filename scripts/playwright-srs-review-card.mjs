#!/usr/bin/env node
/**
 * SRS review card visible when items due (#75).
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

const { port, server } = await listen(staticHandler);
const browser = await chromium.launch();

const context = await browser.newContext({ timezoneId: 'America/New_York' });
await context.addInitScript(() => {
  localStorage.setItem(
    'cloudcram_srs_v1',
    JSON.stringify({
      v: 1,
      migratedAt: '2026-11-29',
      items: {
        'aws_genai:genai-main-0001': {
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
await page.goto('http://127.0.0.1:' + port + '/index.html', { waitUntil: 'networkidle' });

const card = page.locator('.srs-review-card');
await card.waitFor({ state: 'visible', timeout: 8000 });
const text = await card.innerText();
if (!/Review due \(1\)/.test(text)) {
  throw new Error('Review card text missing count: ' + text);
}

console.log('✓ SRS review card visible when due');
await browser.close();
server.close();