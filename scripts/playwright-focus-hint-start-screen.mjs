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

const weakTopic = 'Cloud Concepts';

// Seeded profile — hint visible before Start
{
  const context = await browser.newContext({ viewport: { width: 375, height: 640 } });
  await stubSw(context);
  await context.addInitScript((seed) => {
    Object.keys(seed).forEach((k) => localStorage.setItem(k, seed[k]));
  }, {
    ...gamificationSeed(),
    study_sessions_profile_az900: JSON.stringify({
      quizId: 'az900',
      topicStats: { [weakTopic]: { correct: 1, total: 10 } },
      topicMissesFromImports: {}
    })
  });
  const page = await context.newPage();
  await page.goto(base + '/az900_azure_fundamentals_quiz.html', { waitUntil: 'domcontentloaded' });

  const hint = page.locator('#focus-hint');
  await hint.waitFor({ state: 'visible', timeout: 10000 });
  const text = await hint.textContent();
  assert(text && text.includes(weakTopic), 'hint names seeded topic before Start');
  assert(!text.includes('weak'), 'no negative wording');

  const domOrder = await page.evaluate(() => {
    const hint = document.getElementById('focus-hint');
    const start = document.getElementById('start-btn');
  return !!(hint && start && (hint.compareDocumentPosition(start) & Node.DOCUMENT_POSITION_FOLLOWING));
  });
  assert(domOrder, '#focus-hint immediately precedes #start-btn in DOM');

  const startBtnYBefore = await page.evaluate(() => {
    const start = document.getElementById('start-btn');
    return start ? start.getBoundingClientRect().top : 0;
  });
  await page.waitForFunction(() => {
    const el = document.getElementById('focus-hint');
    return el && !el.classList.contains('profile-hint--off') && el.textContent.length > 0;
  });
  const startBtnYAfter = await page.evaluate(() => {
    const start = document.getElementById('start-btn');
    return start ? start.getBoundingClientRect().top : 0;
  });
  assert(Math.abs(startBtnYBefore - startBtnYAfter) < 0.5, 'start button top unchanged when hint shows');

  await page.locator('#start-btn').click();
  await page.locator('#quiz-area').waitFor({ state: 'visible' });
  assert(!(await hint.isVisible()), 'hint hidden during session');

  const exitBtn = page.locator('#exit-quiz-btn');
  await exitBtn.waitFor({ state: 'visible', timeout: 5000 });
  await exitBtn.click();
  await page.locator('#start-screen').waitFor({ state: 'visible' });
  await hint.waitFor({ state: 'visible' });
  assert((await hint.textContent()).includes(weakTopic), 'hint correct after Exit');

  await context.close();
}

// Empty profile — hint hidden (AZ-900 and Terraform bootstrap weights)
{
  for (const path of ['/az900_azure_fundamentals_quiz.html', '/terraform_associate_quiz.html']) {
    const context = await browser.newContext({ viewport: { width: 360, height: 640 } });
    await stubSw(context);
    await context.addInitScript((seed) => {
      Object.keys(seed).forEach((k) => localStorage.setItem(k, seed[k]));
    }, gamificationSeed());
    const page = await context.newPage();
    await page.goto(base + path, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(500);
    const hidden = await page.locator('#focus-hint').evaluate((el) => el.classList.contains('profile-hint--off'));
    assert(hidden, 'hint off with no profile on ' + path);
    await context.close();
  }
}

// Exam mode hides hint on multi-mode quizzes, not on RHCSA exam-only
{
  const context = await browser.newContext({ viewport: { width: 360, height: 640 } });
  await stubSw(context);
  const weakTopic = 'Network security';
  await context.addInitScript((seed) => {
    Object.keys(seed).forEach((k) => localStorage.setItem(k, seed[k]));
  }, {
    ...gamificationSeed(),
    study_sessions_profile_az900: JSON.stringify({
      quizId: 'az900',
      topicStats: { [weakTopic]: { correct: 1, total: 8 } },
      topicMissesFromImports: {}
    })
  });
  const page = await context.newPage();
  await page.goto(base + '/az900_azure_fundamentals_quiz.html', { waitUntil: 'domcontentloaded' });
  await page.locator('#focus-hint').waitFor({ state: 'visible' });
  await page.locator('[data-mode="exam"]').click();
  const hiddenExam = await page.locator('#focus-hint').evaluate((el) => el.classList.contains('profile-hint--off'));
  assert(hiddenExam, 'hint hidden when exam mode selected');
  await page.locator('[data-mode="mixed"]').click();
  await page.locator('#focus-hint').waitFor({ state: 'visible' });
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
  await hint.waitFor({ state: 'visible', timeout: 15000 });
  assert((await hint.textContent()).includes(migratedTopic), 'RHCSA start screen shows migrated weak topic');
  await page.locator('[data-mode="exam"]').click();
  assert(!(await hint.evaluate((el) => el.classList.contains('profile-hint--off'))), 'RHCSA exam-only keeps hint after Exam click');
  await context.close();
}

await browser.close();
server.close();
console.log('✓ playwright focus-hint start-screen checks passed');