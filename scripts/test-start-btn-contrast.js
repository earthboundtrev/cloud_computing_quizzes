#!/usr/bin/env node
/**
 * Issue #215 — every quiz track Start button token set meets WCAG AA on accent + accent-dim.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { contrastRatio } = require('./wcag-contrast.js');

const ROOT = path.join(__dirname, '..');
const AA = 4.5;
const DARK_FG = '#0f1419';
const LIGHT_FG = '#ffffff';

const QUIZ_HTML = fs
  .readdirSync(ROOT)
  .filter((f) => f.endsWith('_quiz.html'));

function parseRootStyle(html) {
  const m = html.match(/<style>:root\s*\{([^}]+)\}/);
  if (!m) return {};
  const vars = {};
  const re = /--([\w-]+):\s*([^;]+)/g;
  let hit;
  while ((hit = re.exec(m[1])) !== null) {
    vars[hit[1]] = hit[2].trim();
  }
  return vars;
}

function pickStartColors(vars) {
  const accent = vars['accent'];
  const accentDim = vars['accent-dim'];
  const bg = vars['start-btn-bg'] || accent;
  const bgHover = vars['start-btn-bg-hover'] || accentDim;
  const fg = vars['start-btn-fg'] || DARK_FG;
  return { fg, bg, bgHover };
}

function assertRatio(label, fg, bg) {
  const ratio = contrastRatio(fg, bg);
  if (ratio < AA) {
    throw new Error(`${label}: ${ratio.toFixed(2)}:1 < ${AA} (${fg} on ${bg})`);
  }
}

for (const file of QUIZ_HTML) {
  const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const vars = parseRootStyle(html);
  const { fg, bg, bgHover } = pickStartColors(vars);
  assertRatio(file + ' default', fg, bg);
  assertRatio(file + ' hover', fg, bgHover);
}

console.log('test-start-btn-contrast: OK (' + QUIZ_HTML.length + ' quizzes)');