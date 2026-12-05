#!/usr/bin/env node
'use strict';

const { execSync } = require('child_process');
const vm = require('vm');
const { issue66LoadAll, issue66SaveAll, FILES } = require('./lib/aws-genai-bank-io');

const IDS = [
  'genai-main-0037',
  'genai-main-0040',
  'genai-main-0120',
  'genai-main-0121',
  'genai-scenario-0005',
  'genai-scenario-0007',
  'genai-ramp-001',
  'genai-ramp-004',
  'genai-ramp-021',
  'genai-ramp-040',
  'genai-ramp-055',
  'genai-ramp-058',
  'genai-ramp-143',
  'genai-ramp-150'
];

function legacyById() {
  const map = Object.create(null);
  FILES.forEach(function (e) {
    const src = execSync('git show origin/main:' + e.file, {
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024
    });
    const sandbox = { window: {} };
    vm.createContext(sandbox);
    vm.runInContext(src, sandbox);
    (sandbox.window[e.key] || []).forEach(function (q) {
      if (q && q.id) {
        map[q.id] = q;
      }
    });
  });
  return map;
}

const legacy = legacyById();
let n = 0;
const all = issue66LoadAll();
all.forEach(function (q) {
  if (IDS.indexOf(q.id) < 0) {
    return;
  }
  const leg = legacy[q.id];
  if (!leg) {
    return;
  }
  q.options = leg.options.map(String);
  q.correct = leg.correct;
  if (leg.explain) {
    q.explain = leg.explain;
  }
  n++;
});
issue66SaveAll(all);
console.log('Synced correct/options from main for', n, 'ids');