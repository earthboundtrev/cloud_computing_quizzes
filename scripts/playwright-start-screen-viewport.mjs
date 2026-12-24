#!/usr/bin/env node
/**
 * Issue #198 — start screen at 360×640 / 360×740: no horizontal overflow, Start in viewport.
 * Regular quiz + aws_genai_quiz.html; also snapshots layout at tablet/desktop widths for regression.
 */

import fs from 'fs';
import path from 'path';
import http from 'http';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const ARTIFACTS = '/opt/cursor/artifacts';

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

async function waitForStartSettled(page) {
  await page.waitForFunction(() => {
    const start = document.getElementById('start-btn');
    if (!start || start.classList.contains('hidden')) return false;
    const rect = start.getBoundingClientRect();
    return rect.height >= 44 && rect.width > 0;
  }, { timeout: 15000 });
  await page.waitForTimeout(250);
}

async function assertStartViewport(page, label) {
  const metrics = await page.evaluate(() => {
    const vw = window.innerWidth;
    const sw = document.documentElement.scrollWidth;
    const start = document.getElementById('start-btn');
    const rect = start ? start.getBoundingClientRect() : null;
  let worst = null;
    for (const el of document.querySelectorAll('*')) {
      if (el.scrollWidth > vw + 1) {
        const ex = el.scrollWidth - vw;
        if (!worst || ex > worst.ex) {
          worst = {
            id: el.id,
            tag: el.tagName,
            cls: String(el.className).slice(0, 60),
            scrollWidth: el.scrollWidth,
            ex
          };
        }
      }
    }
    return {
      vw,
      sw,
      start: rect
        ? { top: rect.top, bottom: rect.bottom, vh: window.innerHeight }
        : null,
      worstOffender: worst
    };
  });
  assert(
    metrics.sw <= metrics.vw,
    `${label}: horizontal overflow scrollWidth=${metrics.sw} > innerWidth=${metrics.vw}` +
      (metrics.worstOffender
        ? ` (worst: #${metrics.worstOffender.id || ''}.${metrics.worstOffender.cls} +${metrics.worstOffender.ex}px)`
        : '')
  );
  assert(metrics.start, `${label}: missing #start-btn`);
  assert(
    metrics.start.top >= 0 && metrics.start.bottom <= metrics.start.vh,
    `${label}: Start not fully in viewport top=${metrics.start.top} bottom=${metrics.start.bottom} vh=${metrics.start.vh}`
  );
  return metrics;
}

function gamificationSeed() {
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

const { server, port } = await listen(staticHandler);
const base = 'http://127.0.0.1:' + port;
const browser = await chromium.launch();

try {
  fs.mkdirSync(ARTIFACTS, { recursive: true });

  const phoneViewports = [
    { width: 360, height: 640, name: '360x640' },
    { width: 360, height: 740, name: '360x740' }
  ];
  const snapshotViewports = [
    ...phoneViewports,
    { width: 820, height: 1180, name: '820x1180' },
    { width: 1280, height: 800, name: '1280x800' }
  ];

  const quizPaths = [
    { path: '/aws_aif_quiz.html', label: 'AWS AIF (regular)' },
    { path: '/aws_genai_quiz.html', label: 'AWS GenAI' }
  ];

  for (const q of quizPaths) {
    for (const vp of phoneViewports) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height }
      });
      await context.addInitScript((seed) => {
        for (const [k, v] of Object.entries(seed)) {
          localStorage.setItem(k, v);
        }
      }, gamificationSeed());
      const page = await context.newPage();
      await page.goto(base + q.path, { waitUntil: 'networkidle' });
      await waitForStartSettled(page);
      await assertStartViewport(page, `${q.label} @ ${vp.name}`);
      await context.close();
    }
  }

  for (const q of quizPaths) {
    for (const vp of snapshotViewports) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height }
      });
      await context.addInitScript((seed) => {
        for (const [k, v] of Object.entries(seed)) {
          localStorage.setItem(k, v);
        }
      }, gamificationSeed());
      const page = await context.newPage();
      await page.goto(base + q.path, { waitUntil: 'networkidle' });
      await waitForStartSettled(page);
      const slug = q.path.replace(/^\//, '').replace('.html', '');
      const shot = path.join(ARTIFACTS, `issue-198-${slug}-${vp.name}.png`);
      await page.screenshot({ path: shot, fullPage: false });
      await context.close();
    }
  }

  console.log('playwright-start-screen-viewport: OK (phone overflow + Start in viewport; snapshots saved)');
} finally {
  await browser.close();
  server.close();
}