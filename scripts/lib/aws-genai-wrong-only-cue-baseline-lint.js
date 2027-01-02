'use strict';

/**
 * Wrong-only distractor cue caps vs full-track baseline at git b243969.
 * Counts distractor option occurrences where the phrase appears on a wrong option
 * and on no correct option for that question.
 */
const { wrongOptionIndices, correctOptionTexts } = require('./aws-genai-bank-pollution');

/** Baseline distractor-only counts at commit b243969 (main GenAI banks unchanged since). */
const BASELINE_B243969 = {
  only: 33,
  solely: 2,
  skip: 70,
  'and skip': 42,
  'leave out': 0,
  omit: 10,
  bypass: 2,
  'rather than': 0,
  'instead of': 20,
  without: 35,
  never: 19,
  always: 3,
  all: 41,
  none: 0,
  ignore: 12,
  disable: 99
};

const CUE_DEFS = [
  ['only', /\bonly\b/i],
  ['solely', /\bsolely\b/i],
  ['skip', /\bskip(?:ping)?\b/i],
  ['and skip', /\band skip\b/i],
  ['leave out', /\bleave out\b/i],
  ['omit', /\bomit\b/i],
  ['bypass', /\bbypass(?:es|ed|ing)?\b/i],
  ['rather than', /\brather than\b/i],
  ['instead of', /\binstead of\b/i],
  ['without', /\bwithout\b/i],
  ['never', /\bnever\b/i],
  ['always', /\balways\b/i],
  ['all', /\ball\b/i],
  ['none', /\bnone\b/i],
  ['ignore', /\bignore(?:s|d|ing)?\b/i],
  ['disable', /\bdisable(?:s|d|ing)?\b/i]
];

function countWrongOnlyCues(questions) {
  const counts = Object.create(null);
  CUE_DEFS.forEach(function (pair) {
    counts[pair[0]] = 0;
  });

  questions.forEach(function (q) {
    if (!q.options || !q.options.length) {
      return;
    }
    const correctTexts = correctOptionTexts(q);
    function phraseOnCorrect(re) {
      return correctTexts.some(function (t) {
        return re.test(String(t || ''));
      });
    }
    wrongOptionIndices(q).forEach(function (wi) {
      const text = String(q.options[wi] || '');
      CUE_DEFS.forEach(function (pair) {
        const key = pair[0];
        const re = pair[1];
        if (re.test(text) && !phraseOnCorrect(re)) {
          counts[key]++;
        }
      });
    });
  });
  return counts;
}

function wrongOnlyCueBaselineErrors(questions) {
  const counts = countWrongOnlyCues(questions);
  const errors = [];
  CUE_DEFS.forEach(function (pair) {
    const key = pair[0];
    const max = BASELINE_B243969[key];
    if (max == null) {
      return;
    }
    const got = counts[key] || 0;
    if (got > max) {
      errors.push(
        'wrong-only cue "' +
          key +
          '" on distractors: ' +
          got +
          ' (main b243969 baseline ' +
          max +
          ')'
      );
    }
  });
  return errors;
}

module.exports = {
  BASELINE_B243969,
  CUE_DEFS,
  countWrongOnlyCues,
  wrongOnlyCueBaselineErrors
};