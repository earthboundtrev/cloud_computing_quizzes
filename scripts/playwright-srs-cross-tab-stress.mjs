#!/usr/bin/env node
/**
 * Two-tab SRS write stress (#75): 100 simultaneous dual-writer trials, zero losses.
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
const TRIALS = 100;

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
const base = 'http://127.0.0.1:' + port;
const browser = await chromium.launch();
const context = await browser.newContext({ timezoneId: 'America/New_York' });
await context.addInitScript(() => {
  localStorage.removeItem('cloudcram_srs_v1');
  localStorage.removeItem('cloudcram_srs_quota_show');
});
const pageA = await context.newPage();
const pageB = await context.newPage();
const stressUrl = base + '/scripts/srs-cross-tab-stress.html';
await Promise.all([pageA.goto(stressUrl, { waitUntil: 'networkidle' }), pageB.goto(stressUrl, { waitUntil: 'networkidle' })]);
await pageA.waitForFunction(() => window.__srsStressReady === true, { timeout: 15000 });
await pageB.waitForFunction(() => window.__srsStressReady === true, { timeout: 15000 });

const runTrial = async (trial) => {
  const idA = 'a' + trial;
  const idB = 'b' + trial;
  await Promise.all([
    pageA.evaluate(
      async ([id]) => {
        await window.CloudCramSrs.recordResult('cissp', id, false, {});
      },
      [idA]
    ),
    pageB.evaluate(
      async ([id]) => {
        await window.CloudCramSrs.recordResult('cissp', id, false, {});
      },
      [idB]
    )
  ]);
};

for (let t = 0; t < TRIALS; t++) {
  await runTrial(t);
}

const final = await pageA.evaluate(() => {
  const st = window.CloudCramSrs.loadState();
  return { items: st.items, keys: Object.keys(st.items) };
});

let losses = 0;
for (let t = 0; t < TRIALS; t++) {
  const ka = 'cissp:a' + t;
  const kb = 'cissp:b' + t;
  if (!final.items[ka] || !final.items[kb]) losses++;
}

assert(losses === 0, losses + ' losses in ' + TRIALS + ' Playwright dual-tab trials');

await browser.close();
server.close();
console.log('✓ SRS Playwright cross-tab stress ' + TRIALS + ' trials, 0 losses');