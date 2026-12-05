#!/usr/bin/env node
'use strict';

/**
 * CI (#66): fail on mechanical bank pollution and truncated correct options vs origin/main.
 */
const { execSync } = require('child_process');
const vm = require('vm');
const { issue66LoadAll, FILES, loadBank } = require('./lib/aws-genai-bank-io');
const {
  questionHasPollution,
  questionHasAsymmetricOptionTails,
  questionHasTrailingPeriodAnswerCue,
  normalizeText,
  correctOptionTexts,
  stripMechanicalPollution,
  POLLUTION_SUBSTRINGS,
  EXPLICIT_WRONG_ONLY_PHRASES,
  textHasPollution
} = require('./lib/aws-genai-bank-pollution');
const {
  wrongOnlyPatternErrors,
  longestCorrectThresholdErrors,
  longestCorrectByTaskErrors,
  gap66LongestGuidanceErrors
} = require('./lib/aws-genai-answer-cue-lint');
const { GAP66_BY_ID } = require('./lib/aws-genai-gap66-scenarios');

const isCi = process.argv.indexOf('--ci') >= 0;
let errors = [];

function fail(msg) {
  errors.push(msg);
  if (!isCi) {
    console.error(msg);
  }
}

function loadLegacyMap() {
  const map = Object.create(null);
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
      if (q && q.id) {
        map[q.id] = q;
      }
    });
  });
  return map;
}

function mainLegacyCorrectTexts(leg) {
  return correctOptionTexts(leg);
}

const legacy = loadLegacyMap();
const all = issue66LoadAll();

all.forEach(function (q) {
  if (!q.id) {
    return;
  }
  const mechTagRe = /[\[(]genai-[a-z0-9-]+-\d+/i;
  (q.options || []).forEach(function (opt, oi) {
    if (mechTagRe.test(String(opt || ''))) {
      fail(q.id + ': option ' + oi + ' contains mechanical length tag');
    }
  });
  if (questionHasPollution(q)) {
    POLLUTION_SUBSTRINGS.forEach(function (phrase) {
      const blob = [q.q, q.explain]
        .concat(q.options || [])
        .map(function (t) {
          return normalizeText(t).toLowerCase();
        })
        .join(' | ');
      if (blob.indexOf(phrase) >= 0) {
        fail('genai pollution "' + phrase + '" in ' + q.id);
      }
    });
  }
  if (GAP66_BY_ID[q.id]) {
    if (questionHasTrailingPeriodAnswerCue(q)) {
      fail(q.id + ': correct option trailing-period punctuation differs systematically from distractors');
    }
    return;
  }
  if (questionHasAsymmetricOptionTails(q)) {
    fail(
      q.id +
        ': wrong options carry compliance/residency/logging tail suffixes the correct option lacks'
    );
  }
  if (questionHasTrailingPeriodAnswerCue(q)) {
    fail(q.id + ': correct option trailing-period punctuation differs systematically from distractors');
  }
  const leg = legacy[q.id];
  if (!leg) {
    return;
  }
  const liveCorrect = correctOptionTexts(q);
  const mainCorrect = mainLegacyCorrectTexts(leg);
  if (liveCorrect.length !== mainCorrect.length) {
    fail(
      q.id +
        ': correct shape changed vs main (multi indices ' +
        liveCorrect.length +
        ' vs ' +
        mainCorrect.length +
        ')'
    );
    return;
  }
  liveCorrect.forEach(function (live, idx) {
    const main = normalizeText(stripMechanicalPollution(mainCorrect[idx]));
    if (!main) {
      return;
    }
    if (live === main) {
      return;
    }
    if (main.indexOf(live) === 0 && live.length < main.length) {
      fail(
        q.id +
          ': correct option ' +
          idx +
          ' is truncated prefix of main ("' +
          live.slice(0, 60) +
          '…" vs "' +
          main.slice(0, 60) +
          '…")'
      );
    }
  });
});

EXPLICIT_WRONG_ONLY_PHRASES.forEach(function (ph) {
  all.forEach(function (q) {
  const blob = [q.q, q.explain]
    .concat(q.options || [])
    .map(function (t) {
      return normalizeText(t).toLowerCase();
    })
    .join(' | ');
  if (blob.indexOf(ph) >= 0) {
    fail('genai pollution "' + ph + '" in ' + q.id);
  }
  });
});

wrongOnlyPatternErrors(all, 'aws_genai').forEach(function (e) {
  fail(e);
});

FILES.forEach(function (e) {
  const bank = loadBank(e.file, e.key);
  longestCorrectThresholdErrors(bank, { label: e.file, maxPct: 40 }).forEach(fail);
});

longestCorrectByTaskErrors(all, 40).forEach(function (e) {
  fail(e);
});

gap66LongestGuidanceErrors(all).forEach(function (e) {
  fail(e);
});

if (errors.length) {
  console.error('AWS GenAI bank pollution lint: ' + errors.length + ' error(s)');
  errors.forEach(function (e) {
    console.error('✗', e);
  });
  process.exit(1);
}
console.log('✓ AWS GenAI bank pollution lint passed');