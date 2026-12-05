#!/usr/bin/env node
'use strict';

const { execSync } = require('child_process');
const vm = require('vm');
const path = require('path');
const {
  CONSTRAINT_PREFIXES,
  stripLegacyPadding,
  hashId,
  CONSTRAINT_RE
} = require('./lib/aws-genai-issue-66');
// stripLegacyPadding is exported
const { issue66LoadAll, issue66SaveAll, FILES } = require('./lib/aws-genai-bank-io');
const { GAP66_BY_ID } = require('./lib/aws-genai-gap66-scenarios');

function loadBankFromRef(ref, file, key) {
  let src;
  try {
    src = execSync('git show ' + ref + ':' + file, {
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024
    });
  } catch (e) {
    return [];
  }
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

function stripPollutedStem(stem) {
  let s = stripLegacyPadding(stem);
  let guard = 0;
  while (guard++ < 24) {
    let before = s;
    CONSTRAINT_PREFIXES.forEach(function (p) {
      const plain = p.replace(/,$/, '').trim();
      if (s.indexOf(plain) === 0) {
        s = s.slice(plain.length).replace(/^,\s*/, '').trim();
      }
      if (s.indexOf(p) === 0) {
        s = s.slice(p.length).trim();
      }
    });
    s = s.replace(/^record\s+\d+:\s*/i, '').trim();
    s = s.replace(/^,\s*/, '').trim();
    if (s === before) {
      break;
    }
  }
  return s.replace(/\s+/g, ' ').trim();
}

function optionBroken(text) {
  return /\.{4,}/.test(String(text || '')) || /\swith\s+\.$/.test(String(text || ''));
}

function optionLengthSpread(q) {
  if (!q.options || !q.options.length) {
    return true;
  }
  const lengths = q.options.map(function (o) {
    return String(o).length;
  });
  const mean = lengths.reduce(function (a, b) {
    return a + b;
  }, 0) / lengths.length;
  return lengths.every(function (len) {
    return len >= mean * 0.75 && len <= mean * 1.25;
  });
}

function repairOptions(q, legacy) {
  if (!q.options || !legacy || !legacy.options) {
    return;
  }
  if ((q.type || 'single') === 'single' && !optionLengthSpread(q)) {
    const keyText = String(q.options[typeof q.correct === 'number' ? q.correct : 0]);
    q.options = legacy.options.map(String);
    const idx = q.options.indexOf(keyText);
    if (idx >= 0) {
      q.correct = idx;
    } else if (typeof legacy.correct === 'number') {
      q.correct = legacy.correct;
    }
    return;
  }
  q.options = q.options.map(function (opt, i) {
    if (optionBroken(opt) && legacy.options[i]) {
      return legacy.options[i];
    }
    return String(opt || '')
      .replace(/\.{4,}\s*$/g, '')
      .replace(/\s+with\s+\.$/g, '.')
      .trim();
  });
}

const legacy = legacyById('origin/main');
let all = issue66LoadAll();
let stems = 0;
let opts = 0;

all.forEach(function (q) {
  if (!q.id || GAP66_BY_ID[q.id]) {
    return;
  }
  const leg = legacy[q.id];
  const cleaned = stripPollutedStem(q.q);
  if (cleaned && cleaned !== q.q) {
    q.q = cleaned;
    stems++;
  } else if (leg && leg.q && q.q !== leg.q && /Given an 800 ms|hybrid search rolls out/i.test(q.q)) {
    q.q = stripPollutedStem(leg.q);
    stems++;
  }
  if (leg) {
    const before = (q.options || []).join('|');
    repairOptions(q, leg);
    if ((q.options || []).join('|') !== before) {
      opts++;
    }
  }
});

issue66SaveAll(all);
console.log('Repaired stems:', stems, 'options:', opts);