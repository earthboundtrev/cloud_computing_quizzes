#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const engine = fs.readFileSync(path.join(ROOT, 'quiz-engine.js'), 'utf8');
const srs = fs.readFileSync(path.join(ROOT, 'srs.js'), 'utf8');

function assert(cond, msg) {
  if (!cond) {
    console.error('✗', msg);
    process.exit(1);
  }
}

assert(/engineBootstrapped/.test(engine), 'quiz-engine must guard against double bootstrap');
assert(/RETIRED_BOOT_TIMEOUT_MS/.test(engine), 'quiz-engine must time out retired-id boot');
assert(/isRetiredMapReady/.test(srs), 'srs must expose isRetiredMapReady');
assert(/skip prune|isRetiredMapReady/.test(engine), 'quiz-engine must skip prune when retired map not ready');

console.log('✓ quiz-engine retired boot guards');