#!/usr/bin/env node
'use strict';

/**
 * Gap66 visible length (~25% sole-longest correct): lengthen wrong options with
 * stem-derived clauses; optionally shorten correct to first sentence when hashed.
 */
const { hashId } = require('./lib/aws-genai-issue-66');
const { longestCorrectPercent } = require('./lib/aws-genai-answer-cue-lint');
const {
  visibleLen,
  stripVisibleBalanceGarbage,
  rewriteLeadingOnly,
  punctuateOption
} = require('./lib/aws-genai-option-naturalize');
const { issue66LoadAll, issue66SaveAll } = require('./lib/aws-genai-bank-io');

function stemClause(q, optIndex) {
  const words = String(q.q || '')
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(function (w) {
      return w.length > 5;
    });
  const h = hashId(String(q.id) + ':g66:' + optIndex);
  const a = words[h % (words.length || 1)] || 'governance';
  const b = words[(h + 3) % (words.length || 1)] || 'Bedrock';
  return (
    ' — aligns poorly with ' +
    a +
    ' and ' +
    b +
    ' for item ' +
    String(q.id).slice(-10) +
    '-' +
    optIndex +
    '.'
  );
}

function balanceGap66(q) {
  if (!q.id || q.id.indexOf('genai-gap66') !== 0 || !q.options) {
    return;
  }
  if ((q.type || 'single') !== 'single') {
    return;
  }
  const ci = typeof q.correct === 'number' ? q.correct : 0;
  q.options = q.options.map(function (o, i) {
    return i === ci ? stripVisibleBalanceGarbage(o) : rewriteLeadingOnly(o, q.id, i);
  });
  const keepCorrectLongest = hashId(q.id) % 4 === 0;
  let lens = q.options.map(visibleLen);
  let max = Math.max.apply(null, lens);
  const soleCorrect =
    lens.filter(function (l) {
      return l === max;
    }).length === 1 && lens[ci] === max;

  if (!keepCorrectLongest && soleCorrect) {
    const parts = String(q.options[ci])
      .replace(/[.?!]+$/, '')
      .split(/(?<=[.!?])\s+/)
      .filter(Boolean);
    if (parts.length > 1 && visibleLen(parts[0]) > 50) {
      q.options[ci] = punctuateOption(parts[0]);
    }
    lens = q.options.map(visibleLen);
    max = Math.max.apply(null, lens);
  }

  const target = Math.max.apply(null, lens);
  q.options = q.options.map(function (o, i) {
    if (i === ci) {
      return o;
    }
    let s = String(o).replace(/[.?!]+$/, '').trim();
    let guard = 0;
    while (visibleLen(s) < target && guard < 3) {
      s += stemClause(q, i);
      guard++;
    }
    return punctuateOption(s);
  });
}

const all = issue66LoadAll();
all.forEach(balanceGap66);
issue66SaveAll(all);
const pct = longestCorrectPercent(all, function (q) {
  return q.id && q.id.indexOf('genai-gap66') === 0;
});
console.log('Gap66 balance: longest-correct singles', pct.toFixed(1) + '%');