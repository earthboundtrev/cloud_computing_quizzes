#!/usr/bin/env node
'use strict';

/**
 * Remove mechanical pollution and rewrite known cue distractors (#66).
 * Never shorten or pad correct options vs origin/main.
 */
const { longestCorrectPercent } = require('./lib/aws-genai-answer-cue-lint');
const { stripVisibleBalanceGarbage, rewriteLeadingOnly } = require('./lib/aws-genai-option-naturalize');
const { issue66LoadAll, issue66SaveAll } = require('./lib/aws-genai-bank-io');

let onlyRewritten = 0;

const all = issue66LoadAll();
all.forEach(function (q) {
  if (!q.options) {
    return;
  }
  const ci = typeof q.correct === 'number' ? q.correct : 0;
  q.options = q.options.map(function (o, i) {
    const before = String(o);
    const after =
      i === ci ? stripVisibleBalanceGarbage(before) : rewriteLeadingOnly(before, q.id, i);
    if (/^only\s/i.test(before.trim()) && !/^only\s/i.test(after.trim())) {
      onlyRewritten++;
    }
    return after;
  });
});

issue66SaveAll(all);
const full = longestCorrectPercent(all);
const g66 = longestCorrectPercent(all, function (q) {
  return q.id && q.id.indexOf('genai-gap66') === 0;
});
console.log(
  'Naturalized options: Only rewrites~',
  onlyRewritten,
  'longest-correct full',
  full.toFixed(1) + '%',
  'gap66',
  g66.toFixed(1) + '%'
);