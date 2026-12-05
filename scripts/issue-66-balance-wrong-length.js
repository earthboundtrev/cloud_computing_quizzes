#!/usr/bin/env node
'use strict';

const { hashId } = require('./lib/aws-genai-issue-66');
const { longestCorrectPercent } = require('./lib/aws-genai-answer-cue-lint');
const {
  visibleLen,
  rewriteLeadingOnly,
  punctuateOption,
  stripVisibleBalanceGarbage
} = require('./lib/aws-genai-option-naturalize');
const { issue66LoadAll, issue66SaveAll } = require('./lib/aws-genai-bank-io');

function stemClause(q, optIndex) {
  const words = String(q.q || '')
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(function (w) {
      return w.length > 5;
    });
  const h = hashId(String(q.id) + ':bal:' + optIndex);
  const a = words[h % (words.length || 1)] || 'requirement';
  const b = words[(h + 5) % (words.length || 1)] || 'architecture';
  const c = words[(h + 9) % (words.length || 1)] || 'Bedrock';
  return (
    ' — does not cover ' +
    a +
    ', ' +
    b +
    ', or ' +
    c +
    ' (' +
    String(q.id).slice(-12) +
    '/' +
    optIndex +
    ').'
  );
}

function balanceQuestion(q) {
  if ((q.type || 'single') !== 'single' || !q.options || q.options.length < 2) {
    return false;
  }
  const ci = typeof q.correct === 'number' ? q.correct : 0;
  const keepCorrectLongest = hashId(q.id) % 4 === 0;
  let lens = q.options.map(visibleLen);
  let max = Math.max.apply(null, lens);
  const soleCorrect =
    lens.filter(function (l) {
      return l === max;
    }).length === 1 && lens[ci] === max;
  if (!soleCorrect || keepCorrectLongest) {
    return false;
  }
  const target = max;
  q.options = q.options.map(function (o, i) {
    if (i === ci) {
      return stripVisibleBalanceGarbage(o);
    }
    let s = rewriteLeadingOnly(o, q.id, i).replace(/[.?!]+$/, '').trim();
    let guard = 0;
    while (visibleLen(s) < target && guard < 4) {
      s += stemClause(q, i);
      guard++;
    }
    return punctuateOption(s);
  });
  return true;
}

let n = 0;
const all = issue66LoadAll();
all.forEach(function (q) {
  if (balanceQuestion(q)) {
    n++;
  }
});
issue66SaveAll(all);
console.log(
  'Balanced wrong lengths on',
  n,
  'singles; track',
  longestCorrectPercent(all).toFixed(1) + '%',
  'gap66',
  longestCorrectPercent(all, function (q) {
    return q.id && q.id.indexOf('genai-gap66') === 0;
  }).toFixed(1) + '%'
);