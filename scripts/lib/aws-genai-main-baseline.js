'use strict';

const { execSync } = require('child_process');
const vm = require('vm');
const { FILES } = require('./aws-genai-bank-io');
const {
  longestCorrectPercent,
  collectPatternBuckets
} = require('./aws-genai-answer-cue-lint');

function loadMainQuestions() {
  const list = [];
  FILES.forEach(function (e) {
    let src;
    try {
      src = execSync('git show origin/main:' + e.file, {
        encoding: 'utf8',
        maxBuffer: 64 * 1024 * 1024
      });
    } catch (err) {
      return;
    }
    const sandbox = { window: {} };
    vm.createContext(sandbox);
    vm.runInContext(src, sandbox);
    (sandbox.window[e.key] || []).forEach(function (q) {
      if (q && q.id && String(q.id).indexOf('genai-gap66') !== 0) {
        list.push(q);
      }
    });
  });
  return list;
}

function isPreExisting(q) {
  return q.id && String(q.id).indexOf('genai-gap66') !== 0;
}

function onlyWrongCount(questions) {
  const buckets = collectPatternBuckets(questions);
  return buckets.wrong['w:only'] || 0;
}

function measureBaseline() {
  const main = loadMainQuestions();
  const singles = main.filter(function (q) {
    return (q.type || 'single') === 'single' && q.options && q.options.length > 1;
  });
  return {
    soleLongestPct: longestCorrectPercent(main),
    onlyWrong: onlyWrongCount(main)
  };
}

function preExistingNoWorseErrors(liveQuestions) {
  const baseline = measureBaseline();
  const livePre = liveQuestions.filter(isPreExisting);
  const liveOnly = onlyWrongCount(livePre);
  const liveLongest = longestCorrectPercent(livePre);
  const errors = [];
  if (liveOnly > baseline.onlyWrong) {
    errors.push(
      'pre-existing: wrong-only leading "only" count ' +
        liveOnly +
        ' exceeds origin/main baseline ' +
        baseline.onlyWrong
    );
  }
  if (liveLongest > baseline.soleLongestPct + 5) {
    errors.push(
      'pre-existing: sole-longest correct ' +
        liveLongest.toFixed(1) +
        '% worse than origin/main baseline ' +
        baseline.soleLongestPct.toFixed(1) +
        '%'
    );
  }
  return { errors: errors, baseline: baseline };
}

module.exports = {
  measureBaseline,
  preExistingNoWorseErrors,
  isPreExisting
};