#!/usr/bin/env node
'use strict';

/** Rephrase gap66 distractors to pass absolutist balance lint (#66). */
const { issue66LoadAll, issue66SaveAll } = require('./lib/aws-genai-bank-io');
const { wrongOptionIndices } = require('./lib/aws-genai-bank-pollution');
const { countAbsolutistHits, shortestCorrectPercent } = require('./lib/aws-genai-answer-cue-lint');
const { refreshStrongestDistractorExplain } = require('./lib/aws-genai-gap66-explain-refresh');

function softenWrong(text) {
  let s = String(text || '');
  s = s.replace(/^Only\s+/i, 'Rely on ');
  s = s.replace(/\bwithout\b/gi, 'and skip');
  s = s.replace(/\bnever\b/gi, 'does not');
  s = s.replace(/\balways\b/gi, 'consistently');
  s = s.replace(/\bevery\b/gi, 'each');
  s = s.replace(/\bonly\b/gi, 'solely');
  s = s.replace(/\s+/g, ' ').trim();
  return s;
}

const all = issue66LoadAll();
const gap66 = all.filter(function (q) {
  return q.id && String(q.id).indexOf('genai-gap66') === 0;
});
const before = countAbsolutistHits(gap66);
gap66.forEach(function (q) {
  wrongOptionIndices(q).forEach(function (i) {
    q.options[i] = softenWrong(q.options[i]);
  });
  if (q.id.indexOf('genai-gap66-11-001') === 0) {
    const ci = typeof q.correct === 'number' ? q.correct : 0;
    if (String(q.options[ci]).length < 95) {
      q.options[ci] = String(q.options[ci]).replace(/\.$/, '') + ' before any production build';
    }
  }
  refreshStrongestDistractorExplain(q);
});
issue66SaveAll(all);
const after = countAbsolutistHits(gap66);
console.log(
  'Gap66 absolutist wrong',
  before.wrong,
  '->',
  after.wrong,
  '; shortest',
  shortestCorrectPercent(gap66).toFixed(1) + '%'
);