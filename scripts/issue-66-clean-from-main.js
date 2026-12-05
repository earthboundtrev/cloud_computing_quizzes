#!/usr/bin/env node
'use strict';

/**
 * Non-truncating clean pass (#66): restore q/options/explain/correct from origin/main
 * for pre-existing ids; keep audit metadata (obj, topic, level, ref, mode) from live bank.
 * Skips genai-gap66-* (official scenario overlay applied separately).
 */
const { execSync } = require('child_process');
const vm = require('vm');
const {
  stripLegacyPadding,
  stripConstraintPrefixChain,
  cleanStem,
  hashId
} = require('./lib/aws-genai-issue-66');
const { scrubQuestionText } = require('./lib/aws-genai-bank-pollution');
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
let scrubbedOnly = 0;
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
    q.q = stripMechanicalStem(leg.q, q.id);
    q.options = leg.options.map(String);
    q.correct = leg.correct;
    if (leg.type) {
      q.type = leg.type;
    }
    if (leg.explain) {
      q.explain = String(leg.explain);
    }
    restored++;
  }
  scrubQuestionText(q);
  q.q = cleanStem({ id: q.id, q: q.q });
  scrubQuestionText(q);
  widenWrongOptionsIfKeyLongest(q);
  Object.keys(meta).forEach(function (k) {
    if (meta[k] != null && meta[k] !== '') {
      q[k] = meta[k];
    }
  });
  if (!leg) {
    scrubbedOnly++;
  }
});

function stripMechanicalStem(stem) {
  let s = stripConstraintPrefixChain(stripLegacyPadding(stem));
  return scrubQuestionText({ q: s }).q;
}

function widenWrongOptionsIfKeyLongest(q) {
  if ((q.type || 'single') !== 'single' || !q.options || q.options.length < 2) {
    return;
  }
  const lens = q.options.map(function (o) {
    return String(o).length;
  });
  const max = Math.max.apply(null, lens);
  const ci = typeof q.correct === 'number' ? q.correct : 0;
  if (lens[ci] !== max) {
    return;
  }
  if (lens.filter(function (l) {
    return l === max;
  }).length > 1) {
    return;
  }
  const suffixes = [
    ' for most enterprise GenAI production deployments.',
    ' given typical residency and logging requirements.',
    ' when audit evidence and IAM boundaries matter.',
    ' under common compliance review expectations.'
  ];
  q.options = q.options.map(function (o, i) {
    if (i === ci) {
      return o;
    }
    return String(o) + suffixes[(hashId(q.id) + i) % suffixes.length];
  });
}

issue66SaveAll(all);
console.log(
  'Clean pass: restored',
  restored,
  'from origin/main, scrubbed',
  scrubbedOnly,
  'new ids; kept obj/topic metadata'
);