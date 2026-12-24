#!/usr/bin/env node
/**
 * Issue #198 / #215 — start screen viewports, Start above fold, WCAG AA Start contrast,
 * 44px tap targets (back-home, import buttons), mobile import button spacing.
 */

import fs from 'fs';
import path from 'path';
import http from 'http';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const { contrastRatio, cssColorToHex } = require('./wcag-contrast.js');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const ARTIFACTS = path.join(ROOT, '.playwright-artifacts', 'issue-198');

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

async function injectSettledUpdateBanner(page) {
  await page.evaluate(() => {
    if (document.getElementById('app-update-banner')) {
      return;
    }
    const banner = document.createElement('div');
    banner.id = 'app-update-banner';
    banner.className = 'app-update-banner';
    banner.setAttribute('role', 'status');
    banner.innerHTML =
      '<span class="app-update-banner-text">A new version is ready.</span>' +
      '<div class="app-update-banner-actions">' +
      '<button type="button" class="app-update-banner-reload">Reload</button>' +
      '<button type="button" class="app-update-banner-dismiss">Dismiss</button>' +
      '</div>';
    document.body.appendChild(banner);
    document.body.classList.add('app-update-banner-visible');
    document.body.style.setProperty('--app-update-banner-height', banner.offsetHeight + 'px');
  });
  await page.waitForTimeout(100);
}

async function settleStartScreen(page) {
  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
  });
  await page.waitForTimeout(500);
  await page.waitForFunction(() => {
    const start = document.getElementById('start-btn');
    if (!start || start.classList.contains('hidden')) return false;
    const rect = start.getBoundingClientRect();
    return rect.height >= 44 && rect.width > 0;
  }, { timeout: 15000 });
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
    const banner = document.querySelector('.app-update-banner');
    let bannerBox = null;
    if (banner) {
      const b = banner.getBoundingClientRect();
      bannerBox = { top: b.top, bottom: b.bottom, height: b.height };
    }
    return {
      vw,
      sw,
      start: rect
        ? { top: rect.top, bottom: rect.bottom, vh: window.innerHeight }
        : null,
      worstOffender: worst,
      bannerBox
    };
  });
  assert(
    metrics.sw <= metrics.vw,
    `${label}: horizontal overflow scrollWidth=${metrics.sw} > innerWidth=${metrics.vw}` +
      (metrics.worstOffender
        ? ` (worst: #${metrics.worstOffender.id || ''} ${metrics.worstOffender.cls} +${metrics.worstOffender.ex}px)`
        : '')
  );
  assert(metrics.start, `${label}: missing #start-btn`);
  if (metrics.bannerBox && metrics.bannerBox.height > 0) {
    const overlaps =
      metrics.start.top < metrics.bannerBox.bottom && metrics.start.bottom > metrics.bannerBox.top;
    assert(!overlaps, `${label}: Start overlaps update banner`);
  }
  assert(
    metrics.start.top >= 0 && metrics.start.bottom <= metrics.start.vh,
    `${label}: Start not fully in viewport top=${metrics.start.top} bottom=${metrics.start.bottom} vh=${metrics.start.vh}`
  );
  return metrics;
}

const WCAG_AA = 4.5;
const PAGE_BG = '#0f1419';

async function readStartBtnColors(page) {
  return page.evaluate(() => {
    const el = document.getElementById('start-btn');
    if (!el) return null;
    const cs = getComputedStyle(el);
    return {
      color: cs.color,
      backgroundColor: cs.backgroundColor,
      fontSize: cs.fontSize
    };
  });
}

function assertContrastPair(label, fgCss, bgCss, ratio) {
  assert(
    ratio >= WCAG_AA,
    `${label}: contrast ${ratio.toFixed(2)}:1 < ${WCAG_AA}:1 (fg ${fgCss}, bg ${bgCss})`
  );
}

async function assertStartBtnContrast(page, quizLabel) {
  const defaultColors = await readStartBtnColors(page);
  assert(defaultColors, `${quizLabel}: missing #start-btn`);
  const defFg = cssColorToHex(defaultColors.color, PAGE_BG);
  const defBg = cssColorToHex(defaultColors.backgroundColor, PAGE_BG);
  assert(defFg && defBg, `${quizLabel}: could not parse Start colors`);
  assertContrastPair(
    `${quizLabel} Start default`,
    defFg,
    defBg,
    contrastRatio(defFg, defBg)
  );

  await page.locator('#start-btn').hover();
  await page.waitForTimeout(50);
  const hoverColors = await readStartBtnColors(page);
  const hFg = cssColorToHex(hoverColors.color, PAGE_BG);
  const hBg = cssColorToHex(hoverColors.backgroundColor, PAGE_BG);
  assertContrastPair(
    `${quizLabel} Start hover`,
    hFg,
    hBg,
    contrastRatio(hFg, hBg)
  );

  const cdp = await page.context().newCDPSession(page);
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument');
  const { nodeId } = await cdp.send('DOM.querySelector', {
    nodeId: root.nodeId,
    selector: '#start-btn'
  });
  assert(nodeId, `${quizLabel}: CDP missing #start-btn`);
  await cdp.send('CSS.forcePseudoState', {
    nodeId,
    forcedPseudoClasses: ['focus', 'focus-visible']
  });
  let focusState;
  try {
    focusState = await page.evaluate(() => {
      const el = document.getElementById('start-btn');
      if (!el) return null;
      const cs = getComputedStyle(el);
      return {
        color: cs.color,
        backgroundColor: cs.backgroundColor,
        outlineColor: cs.outlineColor
      };
    });
  } finally {
    await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [] });
  }
  const fFg = cssColorToHex(focusState.color, PAGE_BG);
  const fBg = cssColorToHex(focusState.backgroundColor, PAGE_BG);
  assertContrastPair(
    `${quizLabel} Start focus-visible text`,
    fFg,
    fBg,
    contrastRatio(fFg, fBg)
  );
  const ring = cssColorToHex(focusState.outlineColor, PAGE_BG);
  assert(ring, `${quizLabel}: missing focus outline color`);
  assertContrastPair(
    `${quizLabel} Start focus ring`,
    ring,
    PAGE_BG,
    contrastRatio(ring, PAGE_BG)
  );
}

async function openStartScreenMoreIfPresent(page) {
  const details = page.locator('.start-screen-more');
  if ((await details.count()) === 0) return;
  await details.evaluate((el) => {
    el.open = true;
  });
  await page.waitForTimeout(100);
}

async function assertBackHomeTapTarget(page, label) {
  const back = await page.evaluate(() => {
    const el = document.querySelector('.back-home');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { w: r.width, h: r.height };
  });
  assert(back, `${label}: missing .back-home`);
  assert(
    back.h >= 44 && back.w >= 44,
    `${label}: .back-home ${back.w.toFixed(1)}×${back.h.toFixed(1)} < 44px`
  );
}

async function assertImportTapTargets(page, label) {
  const metrics = await page.evaluate(() => {
    function box(sel) {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        w: r.width,
        h: r.height,
        top: r.top,
        bottom: r.bottom,
        left: r.left,
        right: r.right
      };
    }
    const imp = box('#import-submit-btn');
    const choose = box('#import-choose-file-btn');
    let importGap = null;
    if (imp && choose) {
      const sameRow = Math.abs(choose.top - imp.top) < 12;
      importGap = sameRow ? choose.left - imp.right : choose.top - imp.bottom;
    }
    return { imp, choose, importGap };
  });
  assert(metrics.imp, `${label}: missing #import-submit-btn`);
  assert(
    metrics.imp.h >= 44 && metrics.imp.w >= 44,
    `${label}: #import-submit-btn ${metrics.imp.w.toFixed(1)}×${metrics.imp.h.toFixed(1)} < 44px`
  );
  assert(metrics.choose, `${label}: missing #import-choose-file-btn`);
  assert(
    metrics.choose.h >= 44 && metrics.choose.w >= 44,
    `${label}: #import-choose-file-btn ${metrics.choose.w.toFixed(1)}×${metrics.choose.h.toFixed(1)} < 44px`
  );
  assert(
    metrics.importGap != null && metrics.importGap >= 8 - 0.5,
    `${label}: import button gap ${metrics.importGap} < 8px`
  );
}

async function assertWideLayout(page, label) {
  const layout = await page.evaluate(() => {
    const details = document.querySelector('.start-screen-more');
    const start = document.getElementById('start-btn');
    const mode = document.querySelector('.mode-selector');
    const startRect = start ? start.getBoundingClientRect() : null;
    const modeRect = mode ? mode.getBoundingClientRect() : null;
    return {
      hasNarrowDetails: !!details,
      startTop: startRect ? startRect.top : null,
      modeTop: modeRect ? modeRect.top : null,
      sw: document.documentElement.scrollWidth,
      vw: window.innerWidth
    };
  });
  assert(!layout.hasNarrowDetails, `${label}: narrow <details> must not appear on wide viewports`);
  assert(layout.modeTop != null && layout.startTop != null, `${label}: missing mode or start`);
  assert(layout.modeTop < layout.startTop, `${label}: desktop should keep mode selector above Start`);
  assert(layout.sw <= layout.vw, `${label}: horizontal overflow on wide viewport`);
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
  const wideViewports = [
    { width: 820, height: 1180, name: '820x1180' },
    { width: 1280, height: 800, name: '1280x800' }
  ];

  const quizPaths = [
    { path: '/ai901_azure_ai_fundamentals_quiz.html', label: 'AI-901' },
    { path: '/aws_aif_quiz.html', label: 'AWS AIF' },
    { path: '/aws_data_engineering_quiz.html', label: 'AWS Data Eng' },
    { path: '/aws_genai_quiz.html', label: 'AWS GenAI' },
    { path: '/aws_mlea_quiz.html', label: 'AWS MLEA' },
    { path: '/az104_azure_administrator_quiz.html', label: 'AZ-104' },
    { path: '/az305_azure_solutions_architect_quiz.html', label: 'AZ-305' },
    { path: '/az900_azure_fundamentals_quiz.html', label: 'AZ-900' },
    { path: '/cissp_quiz.html', label: 'CISSP' },
    {
      path: '/gcp_associate_cloud_engineer_quiz.html',
      label: 'GCP ACE'
    },
    { path: '/gcp_cloud_digital_leader_quiz.html', label: 'GCP CDL' },
    {
      path: '/gcp_professional_cloud_architect_quiz.html',
      label: 'GCP PCA'
    },
    { path: '/oci_foundations_quiz.html', label: 'OCI' },
    { path: '/rhce_quiz.html', label: 'RHCE' },
    { path: '/rhcsa10_quiz.html', label: 'RHCSA10' },
    { path: '/secai_quiz.html', label: 'SecAI' },
    { path: '/terraform_associate_quiz.html', label: 'Terraform' }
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
      await settleStartScreen(page);
      if (vp.name === '360x640') {
        await assertStartBtnContrast(page, q.label);
        await assertBackHomeTapTarget(page, `${q.label} @ ${vp.name}`);
        await openStartScreenMoreIfPresent(page);
        await assertImportTapTargets(page, `${q.label} @ ${vp.name} (import open)`);
      }
      await assertStartViewport(page, `${q.label} @ ${vp.name}`);
      await injectSettledUpdateBanner(page);
      await assertStartViewport(page, `${q.label} @ ${vp.name} (update banner settled)`);
      await context.close();
    }
  }

  for (const q of quizPaths.slice(0, 2)) {
    for (const vp of wideViewports) {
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
      await settleStartScreen(page);
      await assertWideLayout(page, `${q.label} @ ${vp.name}`);
      const slug = q.path.replace(/^\//, '').replace('.html', '');
      await page.screenshot({
        path: path.join(ARTIFACTS, `issue-198-${slug}-${vp.name}.png`),
        fullPage: false
      });
      await context.close();
    }
  }

  const hubCtx = await browser.newContext({ viewport: { width: 360, height: 640 } });
  const hubPage = await hubCtx.newPage();
  await hubPage.goto(base + '/index.html', { waitUntil: 'networkidle' });
  const hubTitleTop = await hubPage.evaluate(() => {
    const h1 = document.querySelector('.container > h1');
    return h1 ? h1.getBoundingClientRect().top : null;
  });
  assert(hubTitleTop != null && hubTitleTop < 500, 'index hub title must stay near top at 360px');
  await hubCtx.close();

  console.log('playwright-start-screen-viewport: OK');
} finally {
  await browser.close();
  server.close();
}