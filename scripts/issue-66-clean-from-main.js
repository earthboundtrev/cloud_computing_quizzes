#!/usr/bin/env node
'use strict';

/**
 * Restore q/options/correct/explain exactly from origin/main for non-gap66 ids.
 * Stem-only cleanup: record NNNN and templated constraint-prefix chains (no option text).
 * Keeps live audit metadata (obj, topic, level, ref, mode).
 */
const { execSync } = require('child_process');
const vm = require('vm');
const { cleanStem } = require('./lib/aws-genai-issue-66');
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

function cleanStemOnly(q) {
  return cleanStem(q);
}

const legacy = legacyById('origin/main');
let restored = 0;
const all = issue66LoadAll();

all.forEach(function (q) {
  if (!q.id || GAP66_BY_ID[q.id]) {
    return;
  }
  const meta = {
    obj: q.obj,
    topic: q.topic,
    level: q.level,
    ref: q.ref,
    mode: q.mode
  };
  const leg = legacy[q.id];
  if (leg) {
    q.q = cleanStemOnly(Object.assign({}, leg, { q: leg.q }));
    q.options = (leg.options || []).map(String);
    q.correct = leg.correct;
    if (leg.type) {
      q.type = leg.type;
    } else {
      delete q.type;
    }
    if (leg.explain != null) {
      q.explain = String(leg.explain);
    }
    restored++;
  }
  Object.keys(meta).forEach(function (k) {
    if (meta[k] != null && meta[k] !== '') {
      q[k] = meta[k];
    }
  });
});

issue66SaveAll(all);
console.log('Restored', restored, 'non-gap66 items from origin/main (exact options/explain)');