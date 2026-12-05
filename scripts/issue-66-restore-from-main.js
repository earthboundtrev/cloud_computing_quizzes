#!/usr/bin/env node
'use strict';

const { execSync } = require('child_process');
const vm = require('vm');
const { stripLegacyPadding, stripConstraintPrefixChain, cleanStem } = require('./lib/aws-genai-issue-66');
const { issue66LoadAll, issue66SaveAll, FILES } = require('./lib/aws-genai-bank-io');
const { GAP66_BY_ID } = require('./lib/aws-genai-gap66-scenarios');

function loadBankFromRef(ref, file, key) {
  const src = execSync('git show ' + ref + ':' + file, {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024
  });
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(src, sandbox);
  return sandbox.window[key] || [];
}

function legacyById(ref) {
  const map = Object.create(null);
  FILES.forEach(function (e) {
    loadBankFromRef(ref, e.file, e.key).forEach(function (q) {
      if (q && q.id) {
        map[q.id] = q;
      }
    });
  });
  return map;
}

const legacy = legacyById('origin/main');
let restored = 0;
const all = issue66LoadAll();

all.forEach(function (q) {
  if (!q.id || GAP66_BY_ID[q.id]) {
    return;
  }
  const leg = legacy[q.id];
  if (!leg) {
    return;
  }
  q.q = cleanStem({ id: q.id, q: stripConstraintPrefixChain(stripLegacyPadding(leg.q)) });
  q.options = leg.options.map(String);
  q.correct = leg.correct;
  if (leg.type) {
    q.type = leg.type;
  }
  if (leg.explain) {
    q.explain = leg.explain;
  }
  restored++;
});

issue66SaveAll(all);
console.log('Restored content from origin/main for', restored, 'ids (kept current obj/topic)');