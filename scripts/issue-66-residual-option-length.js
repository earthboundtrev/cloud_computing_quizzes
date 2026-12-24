#!/usr/bin/env node
'use strict';

/** Issue #66 residual: substantive option-length balance from origin/main option text per id. */
const { execSync } = require('child_process');
const vm = require('vm');
const { issue66LoadAll, issue66SaveAll, FILES } = require('./lib/aws-genai-bank-io');
const {
  balanceQuestionOptions,
  countSpreadFailures
} = require('./lib/aws-genai-option-length-balance');

function loadMainOptionMap() {
  const map = Object.create(null);
  FILES.forEach(function (e) {
    let src;
    try {
      src = execSync('git show origin/main:' + e.file, {
        encoding: 'utf8',
        maxBuffer: 64 * 1024 * 1024
      });
    } catch (err) {
      return;
    }
    const sandbox = { window: {} };
    vm.createContext(sandbox);
    vm.runInContext(src, sandbox);
    (sandbox.window[e.key] || []).forEach(function (q) {
      if (q && q.id && q.options) {
        map[q.id] = q.options.slice();
      }
    });
  });
  return map;
}

const mainOpts = loadMainOptionMap();
const all = issue66LoadAll();
const before = countSpreadFailures(all);

all.forEach(function (q) {
  if (q.id && String(q.id).indexOf('genai-gap66') === 0) {
    return;
  }
  if (q.id && mainOpts[q.id] && (q.type || 'single') !== 'multi') {
    q.options = mainOpts[q.id].slice();
  }
  balanceQuestionOptions(q, {
    mainOptions: q.id && mainOpts[q.id] ? mainOpts[q.id] : []
  });
});

let after = countSpreadFailures(all);
for (let round = 0; round < 3 && after > 0; round++) {
  all.forEach(function (q) {
    balanceQuestionOptions(q, {
      mainOptions: q.id && mainOpts[q.id] ? mainOpts[q.id] : []
    });
  });
  after = countSpreadFailures(all);
}

issue66SaveAll(all);
console.log('Option-length spread failures:', before, '->', after, 'of', all.length);