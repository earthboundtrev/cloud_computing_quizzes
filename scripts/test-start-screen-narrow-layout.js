#!/usr/bin/env node
/**
 * Issue #198 — narrow start-screen layout helpers (CSS + quiz-engine guardrails).
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const css = fs.readFileSync(path.join(ROOT, 'css', 'quiz-common.css'), 'utf8');
const engine = fs.readFileSync(path.join(ROOT, 'quiz-engine.js'), 'utf8');

function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'assertion failed');
}

assert(/clip-path:\s*inset\(50%\)/.test(css), 'visually-hidden uses clip-path inset to avoid scrollWidth bleed (#198)');
assert(/@media \(max-width: 639px\)/.test(css), 'phone-only breakpoint for start screen');
assert(/\.container:has\(#start-screen\)/.test(css), 'quiz-only container flex (not index hub)');
assert(/overflow-wrap:\s*anywhere/.test(css), 'subtitle long tokens wrap on phone');
assert(/start-screen-more/.test(css), 'start-screen-more styles');
assert(/--start-btn-fg/.test(css), '#215 start-btn token styles');
assert(/start-btn-focus-ring/.test(css), '#215 focus ring uses page-contrast token');
assert(/\.back-home[\s\S]*min-height:\s*44px/.test(css), '#215 back-home 44px target');
assert(/#import-submit-btn[\s\S]*min-height:\s*44px/.test(css), '#215 import buttons min-height');
assert(/installNarrowStartScreenLayout/.test(engine), 'quiz-engine installs narrow layout');
assert(/start-screen-more/.test(engine), 'details.start-screen-more marker in engine');
assert(/max-width: 639px/.test(engine), '#214 matchMedia narrow breakpoint in engine');
assert(/ensureNarrowStartScreenLayoutListener/.test(engine), '#214 idempotent matchMedia listener');
assert(/syncNarrowStartScreenLayout/.test(engine), '#214 resize sync helper');
assert(/removeNarrowStartScreenWrap/.test(engine), '#214 wide unwrap path');
assert(/restoreNarrowStartOriginalOrder/.test(engine), '#214 restores original DOM order');
assert(/narrowStartLayoutShouldSkip/.test(engine), '#214 active-quiz guard');

console.log('test-start-screen-narrow-layout: OK');