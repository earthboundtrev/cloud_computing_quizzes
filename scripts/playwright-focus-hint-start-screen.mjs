#!/usr/bin/env node
/**
 * Issue #42 — #focus-hint visible on start screen before Start when profile seeded.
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

async function pollEvaluate(page, fn, ok, attempts = 80, delayMs = 25) {
  for (let i = 0; i < attempts; i++) {
    const val = await page.evaluate(fn);
    if (ok(val)) return val;
    await page.waitForTimeout(delayMs);
  }
  return page.evaluate(fn);
}

const { port, server } = await listen(staticHandler);
const base = 'http://127.0.0.1:' + port;
const browser = await chromium.launch();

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

async function stubSw(context) {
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
}

/** Capture-phase DCL before paintFocusHint; microtask after all DCL handlers (incl. paintFocusHint). */
async function installStartYCapture(context) {
  await context.addInitScript(() => {
    function startDocumentY() {
      const start = document.getElementById('start-btn');
      if (!start) return null;
      return start.getBoundingClientRect().top + window.scrollY;
    }
    window.__focusHintLayout = { before: null, afterPaint: null };
    document.addEventListener(
      'DOMContentLoaded',
      () => {
        window.__focusHintLayout.before = startDocumentY();
      },
      true
    );
    document.addEventListener('DOMContentLoaded', () => {
      queueMicrotask(() => {
        window.__focusHintLayout.afterPaint = startDocumentY();
      });
    });
  });
}

function startDocumentY(page) {
  return page.evaluate(() => {
    const start = document.getElementById('start-btn');
    if (!start) return null;
    const r = start.getBoundingClientRect();
    return r.top + window.scrollY;
  });
}

/** Issue #198 — mode buttons sit inside collapsed .start-screen-more on phone widths. */
async function ensureModeSelectorVisible(page) {
  const details = page.locator('.start-screen-more');
  if ((await details.count()) === 0) return;
  const isOpen = await details.evaluate((el) => el.open);
  if (!isOpen) {
    await details.locator('summary').click();
  }
}

async function assertStartUnchangedAfterHintPaint(page, label) {
  const layout = await pollEvaluate(
    page,
    () => window.__focusHintLayout,
    (l) => l && l.before != null && l.afterPaint != null
  );
  const before = layout && layout.before;
  const afterPaint = layout && layout.afterPaint;
  assert(before != null && afterPaint != null, label + ': missing start Y samples');
  assert(
    Math.abs(before - afterPaint) < 0.5,
    label + ': #start-btn document Y moved (before=' + before + ', afterPaint=' + afterPaint + ')'
  );
  await pollEvaluate(
    page,
    () => {
      const el = document.getElementById('focus-hint');
      return el && !el.classList.contains('profile-hint--off') && (el.textContent || '').trim().length > 0;
    },
    (v) => !!v
  );
}

const weakTopic = 'Cloud Concepts';
const az900Seed = {
  ...gamificationSeed(),
  study_sessions_profile_az900: JSON.stringify({
    quizId: 'az900',
    topicStats: { [weakTopic]: { correct: 1, total: 10 } },
    topicMissesFromImports: {}
  })
};

// Seeded profile — layout at 360 and 375 (document Y stable when hint paints)
for (const width of [360, 375]) {
  const context = await browser.newContext({ viewport: { width, height: 640 } });
  await stubSw(context);
  await installStartYCapture(context);
  await context.addInitScript((seed) => {
    Object.keys(seed).forEach((k) => localStorage.setItem(k, seed[k]));
  }, az900Seed);
  const page = await context.newPage();
  await page.goto(base + '/az900_azure_fundamentals_quiz.html', { waitUntil: 'load' });

  const hint = page.locator('#focus-hint');
  const text = await hint.textContent();
  assert(text && text.includes(weakTopic), 'hint names seeded topic at ' + width + 'px');
  await assertStartUnchangedAfterHintPaint(page, 'seeded layout ' + width + 'x640');

  const domOrder = await page.evaluate(() => {
    const h = document.getElementById('focus-hint');
    const start = document.getElementById('start-btn');
    return !!(h && start && (h.compareDocumentPosition(start) & Node.DOCUMENT_POSITION_FOLLOWING));
  });
  assert(domOrder, '#focus-hint precedes #start-btn');

  await page.locator('#start-btn').click();
  await page.locator('#quiz-area').waitFor({ state: 'visible' });
  const exitBtn = page.locator('#exit-quiz-btn');
  await exitBtn.waitFor({ state: 'visible', timeout: 5000 });
  await exitBtn.click();
  await page.locator('#start-screen').waitFor({ state: 'visible' });
  assert((await hint.textContent()).includes(weakTopic), 'hint correct after Exit at ' + width);

  await context.close();
}

// Empty profile — hint off (AZ-900 and Terraform)
{
  for (const quizPath of ['/az900_azure_fundamentals_quiz.html', '/terraform_associate_quiz.html']) {
    const context = await browser.newContext({ viewport: { width: 360, height: 640 } });
    await stubSw(context);
    await context.addInitScript((seed) => {
      Object.keys(seed).forEach((k) => localStorage.setItem(k, seed[k]));
    }, gamificationSeed());
    const page = await context.newPage();
    await page.goto(base + quizPath, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(500);
    const hidden = await page.locator('#focus-hint').evaluate((el) => el.classList.contains('profile-hint--off'));
    assert(hidden, 'hint off with no profile on ' + quizPath);
    await context.close();
  }
}

// Exam → practice: Start document Y unchanged (360x640)
{
  const context = await browser.newContext({ viewport: { width: 360, height: 640 } });
  await stubSw(context);
  const examWeak = 'Network security';
  await context.addInitScript((seed) => {
    Object.keys(seed).forEach((k) => localStorage.setItem(k, seed[k]));
  }, {
    ...gamificationSeed(),
    study_sessions_profile_az900: JSON.stringify({
      quizId: 'az900',
      topicStats: { [examWeak]: { correct: 1, total: 8 } },
      topicMissesFromImports: {}
    })
  });
  const page = await context.newPage();
  await page.goto(base + '/az900_azure_fundamentals_quiz.html', { waitUntil: 'load' });
  await pollEvaluate(
    page,
    () => {
      const el = document.getElementById('focus-hint');
      return el && !el.classList.contains('profile-hint--off');
    },
    (v) => !!v
  );

  const yPractice = await startDocumentY(page);
  await ensureModeSelectorVisible(page);
  await page.locator('[data-mode="exam"]').click();
  assert(await page.locator('#focus-hint').evaluate((el) => el.classList.contains('profile-hint--off')), 'exam hides hint');
  const yExam = await startDocumentY(page);
  assert(Math.abs(yPractice - yExam) < 0.5, 'Start moved when switching to exam');

  await ensureModeSelectorVisible(page);
  await page.locator('[data-mode="mixed"]').click();
  await pollEvaluate(
    page,
    () => {
      const el = document.getElementById('focus-hint');
      return el && !el.classList.contains('profile-hint--off');
    },
    (v) => !!v
  );
  const yBackPractice = await startDocumentY(page);
  assert(Math.abs(yPractice - yBackPractice) < 0.5, 'Start moved when switching exam → practice');

  await context.close();
}

// RHCSA — migrated rhcsa9 weak topic visible before Start
{
  const migratedTopic = 'Storage Management';
  const context = await browser.newContext();
  await stubSw(context);
  await context.addInitScript((seed) => {
    Object.keys(seed).forEach((k) => localStorage.setItem(k, seed[k]));
  }, {
    ...gamificationSeed(),
    study_sessions_profile_rhcsa9: JSON.stringify({
      quizId: 'rhcsa9',
      topicStats: { [migratedTopic]: { correct: 2, total: 12 } },
      topicMissesFromImports: {}
    })
  });
  const page = await context.newPage();
  await page.goto(base + '/rhcsa10_quiz.html', { waitUntil: 'networkidle' });
  const hint = page.locator('#focus-hint');
  await hint.waitFor({ state: 'attached', timeout: 15000 });
  assert((await hint.textContent()).includes(migratedTopic), 'RHCSA shows migrated weak topic');
  await page.locator('[data-mode="exam"]').click();
  assert(!(await hint.evaluate((el) => el.classList.contains('profile-hint--off'))), 'RHCSA exam-only keeps hint');
  await context.close();
}

await browser.close();
server.close();
console.log('✓ playwright focus-hint start-screen checks passed');