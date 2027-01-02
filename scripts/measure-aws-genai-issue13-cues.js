#!/usr/bin/env node
'use strict';

const { issue66LoadAll } = require('./lib/aws-genai-bank-io');
const { longestCorrectPercent, shortestCorrectPercent } = require('./lib/aws-genai-answer-cue-lint');

function visibleLen(o) {
  return String(o || '')
    .replace(/[\u200b-\u200d\ufeff]/g, '')
    .trim()
    .length;
}

function soleLongestIds(questions) {
  const out = [];
  questions.forEach(function (q) {
    if ((q.type || 'single') !== 'single' || !q.options) {
      return;
    }
    const lens = q.options.map(visibleLen);
    const max = Math.max.apply(null, lens);
    const idxs = lens.map((l, i) => (l === max ? i : -1)).filter((i) => i >= 0);
    const ci = typeof q.correct === 'number' ? q.correct : 0;
    if (idxs.length === 1 && idxs[0] === ci) {
      out.push({
        id: q.id,
        ci: ci,
        lens: lens,
        key: String(q.options[ci]).slice(0, 70)
      });
    }
  });
  return out;
}

const all = issue66LoadAll();
const neu = all.filter(function (q) {
  return /^genai-ramp-(1[6-9]\d|2[0-7]\d|28[0-7])$/.test(q.id);
});

console.log('=== cue rates ===');
console.log(
  'bank',
  'longest',
  longestCorrectPercent(all).toFixed(1) + '%',
  'shortest',
  shortestCorrectPercent(all).toFixed(1) + '%'
);
console.log(
  'ramp 160-287',
  'longest',
  longestCorrectPercent(neu).toFixed(1) + '%',
  'shortest',
  shortestCorrectPercent(neu).toFixed(1) + '%'
);

const leaks = soleLongestIds(neu);
console.log('sole-longest leaks in 160-287:', leaks.length);
leaks.forEach(function (x) {
  console.log(x.id, x.lens.join(','), '|', x.key);
});