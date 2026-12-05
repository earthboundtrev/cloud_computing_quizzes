#!/usr/bin/env node
'use strict';

/**
 * CI (#66): pollution, generator artifacts, main baseline, gap66 cue rules.
 */
const { execSync } = require('child_process');
const vm = require('vm');
const { issue66LoadAll, FILES } = require('./lib/aws-genai-bank-io');
const {
  questionHasPollution,
  questionHasAsymmetricOptionTails,
  normalizeText,
  correctOptionTexts,
  stripMechanicalPollution,
  POLLUTION_SUBSTRINGS,
  EXPLICIT_WRONG_ONLY_PHRASES,
  bankWideWrongOnlyPhraseErrors
} = require('./lib/aws-genai-bank-pollution');
const {
  wrongOnlyPatternErrors,
  longestCorrectByTaskErrors,
  gap66LongestGuidanceErrors,
  gap66ShortestBandErrors,
  gap66AbsolutistBalanceErrors
} = require('./lib/aws-genai-answer-cue-lint');
const { preExistingNoWorseErrors, measureBaseline } = require('./lib/aws-genai-main-baseline');
const { GAP66_BY_ID } = require('./lib/aws-genai-gap66-scenarios');
const { gap66StrongestDistractorErrors } = require('./lib/aws-genai-gap66-explain-lint');

const isCi = process.argv.indexOf('--ci') >= 0;
const FACTUAL_CORRECT_OK = new Set([
  'genai-main-0061',
  'genai-main-0063',
  'genai-main-0125',
  'genai-ramp-149',
  'genai-ramp-155'
]);

const OPTION_ARTIFACT_CHECKS = [
  { re: /\(g66/i, label: '(g66' },
  { re: /p66-/i, label: 'p66-' },
  { re: /aligns poorly/i, label: 'aligns poorly' },
  { re: /\bmisses\s/i, label: 'misses ' },
  { re: /\s—\s/, label: 'em-dash clause' },
  { re: /:\s*misses\s/i, label: 'colon misses' },
  { re: /weak on /i, label: 'weak on' },
  { re: /does not cover /i, label: 'does not cover' },
  { re: /omits the Bedrock control or measurement step/i, label: 'template explain tail' }
];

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

const legacy = loadLegacyMap();
const all = issue66LoadAll();
const gap66 = all.filter(function (q) {
  return q.id && String(q.id).indexOf('genai-gap66') === 0;
});

all.forEach(function (q) {
  if (!q.id) {
    return;
  }
  (q.options || []).forEach(function (opt, oi) {
    const s = String(opt || '');
    OPTION_ARTIFACT_CHECKS.forEach(function (chk) {
      if (chk.re.test(s)) {
        fail(q.id + ': option ' + oi + ' contains generator artifact (' + chk.label + ')');
      }
    });
  });
  if (GAP66_BY_ID[q.id]) {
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
    return;
  }
  const leg = legacy[q.id];
  if (!leg || FACTUAL_CORRECT_OK.has(q.id)) {
    return;
  }
  const liveCorrect = correctOptionTexts(q).map(function (t) {
    return normalizeText(stripMechanicalPollution(t));
  });
  const mainCorrect = correctOptionTexts(leg).map(function (t) {
    return normalizeText(stripMechanicalPollution(t));
  });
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
    const main = mainCorrect[idx];
    if (!main || live === main) {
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
  gap66.forEach(function (q) {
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

const baselineResult = preExistingNoWorseErrors(all);
baselineResult.errors.forEach(fail);

gap66StrongestDistractorErrors(gap66).forEach(fail);
wrongOnlyPatternErrors(gap66, 'genai-gap66').forEach(fail);
bankWideWrongOnlyPhraseErrors(gap66).forEach(fail);
longestCorrectByTaskErrors(gap66, 40).forEach(fail);
gap66LongestGuidanceErrors(all).forEach(fail);
gap66ShortestBandErrors(all).forEach(fail);
gap66AbsolutistBalanceErrors(all).forEach(fail);

if (errors.length) {
  console.error('AWS GenAI bank pollution lint: ' + errors.length + ' error(s)');
  errors.forEach(function (e) {
    console.error('✗', e);
  });
  process.exit(1);
}
const b = measureBaseline();
console.log(
  '✓ AWS GenAI bank pollution lint passed (main baseline: only-wrong=' +
    b.onlyWrong +
    ', sole-longest=' +
    b.soleLongestPct.toFixed(1) +
    '%)'
);