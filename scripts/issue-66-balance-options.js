#!/usr/bin/env node
'use strict';

const { balanceOptions, hashId } = require('./lib/aws-genai-issue-66');
const { issue66LoadAll, issue66SaveAll } = require('./lib/aws-genai-bank-io');

const JUNK =
  /\s+(while leaving retrieval and chunking unchanged|by disabling Guardrails instead of tuning retrieval parameters?\.?|using only client-side JavaScript to hold long-lived credentials)( without updating IAM roles or models\.?)?/gi;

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

let all = issue66LoadAll();
all.forEach(function (q) {
  if (q.id && q.id.indexOf('genai-gap66') === 0) {
    return;
  }
  if ((q.type || 'single') !== 'single') {
    return;
  }
  q.options = q.options.map(function (o) {
    return String(o).replace(JUNK, '').replace(/\s+for pilot Regions(\s+for pilot Regions)+/gi, '').trim();
  });
  const keyText = String(q.options[typeof q.correct === 'number' ? q.correct : 0]);
  const rot = hashId(q.id) % 4;
  const rotated = q.options.slice();
  for (let r = 0; r < rot; r++) {
    rotated.push(rotated.shift());
  }
  q.correct = rotated.indexOf(keyText);
  if (q.correct < 0) {
    q.correct = 0;
  }
  q.options = rotated;
  for (let i = 0; i < 6; i++) {
    balanceOptions(q);
    if (optionLengthSpread(q)) {
      break;
    }
  }
  if (!optionLengthSpread(q)) {
    const lengths = q.options.map(function (o) {
      return String(o).length;
    });
    const target = Math.min(Math.max.apply(null, lengths), 96);
    q.options = q.options.map(function (o) {
      let out = String(o).trim();
      if (out.length >= target * 0.75) {
        return out;
      }
      const pad = ' in the approved Region and audit scope.';
      if (out.length + pad.length <= target + 8) {
        return (out + pad).slice(0, Math.max(out.length, target));
      }
      return out;
    });
  }
});
issue66SaveAll(all);
console.log('Balanced single-option lengths on', all.length);