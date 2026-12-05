'use strict';

const { wrongOptionIndices, correctOptionTexts, normalizeText } = require('./aws-genai-bank-pollution');

const LONGEST_CORRECT_MAX_PCT = 40;
const GAP66_LONGEST_TARGET_PCT = 25;
const GAP66_LONGEST_MAX_PCT = 40;
const GAP66_SHORTEST_MIN_PCT = 25;
const GAP66_SHORTEST_MAX_PCT = 35;
const ABSOLUTIST_RE = /\b(without|only|every|always|never|all)\b/i;

function visibleOptionLength(o) {
  return String(o || '')
    .replace(/[\u200b-\u200d\ufeff]/g, '')
    .trim()
    .length;
}

function isSingleAnswer(q) {
  return (q.type || 'single') === 'single' && q.options && q.options.length > 1;
}

/** % of singles where the correct option is the sole longest (by visible length). */
function longestCorrectPercent(questions, filter) {
  const list = filter ? questions.filter(filter) : questions;
  let total = 0;
  let leak = 0;
  list.forEach(function (q) {
    if (!isSingleAnswer(q)) {
      return;
    }
    total++;
    const lens = q.options.map(visibleOptionLength);
    const max = Math.max.apply(null, lens);
    const longestIdx = lens
      .map(function (l, i) {
        return l === max ? i : -1;
      })
      .filter(function (i) {
        return i >= 0;
      });
    const ci = typeof q.correct === 'number' ? q.correct : 0;
    if (longestIdx.length === 1 && longestIdx[0] === ci) {
      leak++;
    }
  });
  return total ? (leak / total) * 100 : 0;
}

/** % of singles where the correct option is the sole shortest (by visible length). */
function shortestCorrectPercent(questions, filter) {
  const list = filter ? questions.filter(filter) : questions;
  let total = 0;
  let leak = 0;
  list.forEach(function (q) {
    if (!isSingleAnswer(q)) {
      return;
    }
    total++;
    const lens = q.options.map(visibleOptionLength);
    const min = Math.min.apply(null, lens);
    const shortestIdx = lens
      .map(function (l, i) {
        return l === min ? i : -1;
      })
      .filter(function (i) {
        return i >= 0;
      });
    const ci = typeof q.correct === 'number' ? q.correct : 0;
    if (shortestIdx.length === 1 && shortestIdx[0] === ci) {
      leak++;
    }
  });
  return total ? (leak / total) * 100 : 0;
}

function countAbsolutistHits(questions, filter) {
  const list = filter ? questions.filter(filter) : questions;
  let wrong = 0;
  let correct = 0;
  list.forEach(function (q) {
    if (!q.options || !q.options.length) {
      return;
    }
    wrongOptionIndices(q).forEach(function (wi) {
      if (ABSOLUTIST_RE.test(String(q.options[wi] || ''))) {
        wrong++;
      }
    });
    correctOptionTexts(q).forEach(function (t) {
      if (ABSOLUTIST_RE.test(String(t || ''))) {
        correct++;
      }
    });
  });
  return { wrong: wrong, correct: correct };
}

function gap66AbsolutistBalanceErrors(questions) {
  const filter = function (q) {
    return q.id && String(q.id).indexOf('genai-gap66') === 0;
  };
  const hits = countAbsolutistHits(questions, filter);
  const errors = [];
  if (hits.wrong > 28) {
    errors.push(
      'genai-gap66: absolutist words on ' +
        hits.wrong +
        ' distractor options (max 28); balance by removing or adding to keys'
    );
  }
  if (hits.correct < 5) {
    errors.push(
      'genai-gap66: absolutist words on ' +
        hits.correct +
        ' correct options (need at least 5 where accurate)'
    );
  }
  if (hits.correct > 0 && hits.wrong / hits.correct > 12) {
    errors.push(
      'genai-gap66: absolutist ratio distractors/keys ' +
        (hits.wrong / hits.correct).toFixed(1) +
        ' exceeds 12:1'
    );
  }
  return errors;
}

function leadingWord(text) {
  const w = normalizeText(text).toLowerCase().split(/\s+/).filter(Boolean)[0];
  return w || null;
}

function leadingPhrase(text, n) {
  const words = normalizeText(text).toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length < n) {
    return null;
  }
  return words.slice(0, n).join(' ');
}

function trailingPhrase(text, n) {
  const words = normalizeText(text).toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length < n) {
    return null;
  }
  return words.slice(-n).join(' ');
}

function collectPatternBuckets(questions) {
  const wrong = Object.create(null);
  const correct = Object.create(null);

  function bump(bucket, key) {
    if (!key) {
      return;
    }
    bucket[key] = (bucket[key] || 0) + 1;
  }

  function markOption(text, isWrong) {
    const bucket = isWrong ? wrong : correct;
    const lw = leadingWord(text);
    if (lw === 'only') {
      bump(bucket, 'w:only');
    }
    for (let n = 3; n <= 6; n++) {
      const lp = leadingPhrase(text, n);
      const tp = trailingPhrase(text, n);
      if (lp) {
        bump(bucket, 'l' + n + ':' + lp);
      }
      if (tp) {
        bump(bucket, 't' + n + ':' + tp);
      }
    }
  }

  questions.forEach(function (q) {
    if (!q.options || !q.options.length) {
      return;
    }
    wrongOptionIndices(q).forEach(function (wi) {
      markOption(q.options[wi], true);
    });
    correctOptionTexts(q).forEach(function (t) {
      markOption(t, false);
    });
  });
  return { wrong: wrong, correct: correct };
}

/** Patterns that appear only on distractors (never on a correct option). */
function wrongOnlyPatternErrors(questions, label) {
  const buckets = collectPatternBuckets(questions);
  const errors = [];
  Object.keys(buckets.wrong).forEach(function (key) {
    if (buckets.correct[key]) {
      return;
    }
    const count = buckets.wrong[key];
    const kind = key.slice(0, 2);
    const pattern = key.slice(key.indexOf(':') + 1);
    let minHits = 5;
    if (key === 'w:only') {
      minHits = 1;
    }
    if (count < minHits) {
      return;
    }
    let desc = 'word "' + pattern + '"';
    if (kind.indexOf('l') === 0) {
      desc = 'leading phrase "' + pattern + '"';
    } else if (kind.indexOf('t') === 0) {
      desc = 'trailing phrase "' + pattern + '"';
    }
    errors.push(
      (label ? label + ': ' : '') +
        'wrong-only cue ' +
        desc +
        ' on ' +
        count +
        ' distractor option(s), never on a correct answer'
    );
  });
  return errors;
}

function longestCorrectThresholdErrors(questions, opts) {
  opts = opts || {};
  const label = opts.label || 'bank';
  const maxPct = opts.maxPct != null ? opts.maxPct : LONGEST_CORRECT_MAX_PCT;
  const filter = opts.filter;
  const pct = longestCorrectPercent(questions, filter);
  if (pct > maxPct) {
    return [
      label +
        ': correct option is sole longest on ' +
        pct.toFixed(1) +
        '% of singles (max ' +
        maxPct +
        '%)'
    ];
  }
  return [];
}

function longestCorrectByTaskErrors(questions, maxPct) {
  maxPct = maxPct != null ? maxPct : LONGEST_CORRECT_MAX_PCT;
  const byTask = Object.create(null);
  questions.forEach(function (q) {
    if (!isSingleAnswer(q) || !q.obj) {
      return;
    }
    const task = String(q.obj);
    if (!byTask[task]) {
      byTask[task] = [];
    }
    byTask[task].push(q);
  });
  const errors = [];
  Object.keys(byTask).forEach(function (task) {
    errors.push.apply(
      errors,
      longestCorrectThresholdErrors(byTask[task], {
        label: 'task ' + task,
        maxPct: maxPct
      })
    );
  });
  return errors;
}

function gap66ShortestBandErrors(questions) {
  const filter = function (q) {
    return q.id && String(q.id).indexOf('genai-gap66') === 0;
  };
  const pct = shortestCorrectPercent(questions, filter);
  const errors = [];
  if (pct < GAP66_SHORTEST_MIN_PCT || pct > GAP66_SHORTEST_MAX_PCT) {
    errors.push(
      'genai-gap66: correct option is sole shortest on ' +
        pct.toFixed(1) +
        '% of singles (target ' +
        GAP66_SHORTEST_MIN_PCT +
        '–' +
        GAP66_SHORTEST_MAX_PCT +
        '%)'
    );
  }
  return errors;
}

function gap66LongestGuidanceErrors(questions) {
  const filter = function (q) {
    return q.id && String(q.id).indexOf('genai-gap66') === 0;
  };
  const pct = longestCorrectPercent(questions, filter);
  const errors = [];
  if (pct > GAP66_LONGEST_MAX_PCT) {
    errors.push(
      'genai-gap66: correct option is sole longest on ' +
        pct.toFixed(1) +
        '% of singles (max ' +
        GAP66_LONGEST_MAX_PCT +
        '%; curriculum target ~' +
        GAP66_LONGEST_TARGET_PCT +
        '%)'
    );
  }
  return errors;
}

module.exports = {
  LONGEST_CORRECT_MAX_PCT,
  GAP66_LONGEST_TARGET_PCT,
  GAP66_LONGEST_MAX_PCT,
  visibleOptionLength,
  longestCorrectPercent,
  collectPatternBuckets,
  wrongOnlyPatternErrors,
  longestCorrectThresholdErrors,
  longestCorrectByTaskErrors,
  gap66LongestGuidanceErrors,
  shortestCorrectPercent,
  gap66ShortestBandErrors,
  countAbsolutistHits,
  gap66AbsolutistBalanceErrors,
  GAP66_SHORTEST_MIN_PCT,
  GAP66_SHORTEST_MAX_PCT
};