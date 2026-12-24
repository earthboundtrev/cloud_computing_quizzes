'use strict';

const {
  scrubQuestionText,
  stripMechanicalPollution
} = require('./aws-genai-bank-pollution');

function visibleLen(text) {
  return String(text || '')
    .replace(/[\u200b-\u200d\ufeff]/g, '')
    .trim()
    .length;
}

function lengths(options) {
  return (options || []).map(function (o) {
    return visibleLen(o);
  });
}

function spreadOk(lens) {
  if (!lens.length) {
    return true;
  }
  const mean = lens.reduce(function (a, b) {
    return a + b;
  }, 0) / lens.length;
  return lens.every(function (len) {
    return len >= mean * 0.75 && len <= mean * 1.25;
  });
}

function wrongIndices(q) {
  const opts = q.options || [];
  if ((q.type || 'single') === 'multi' && Array.isArray(q.correct)) {
    return opts
      .map(function (_, i) {
        return q.correct.indexOf(i) < 0 ? i : -1;
      })
      .filter(function (i) {
        return i >= 0;
      });
  }
  const ci = typeof q.correct === 'number' ? q.correct : 0;
  return opts
    .map(function (_, i) {
      return i !== ci ? i : -1;
    })
    .filter(function (i) {
      return i >= 0;
    });
}

function correctIndex(q) {
  if ((q.type || 'single') === 'multi' && Array.isArray(q.correct)) {
    return -1;
  }
  return typeof q.correct === 'number' ? q.correct : 0;
}

function depolluteOption(text) {
  let s = stripMechanicalPollution(String(text || ''));
  s = s.replace(/\s*\.{2,}\s*$/g, '').trim();
  return s.replace(/\s+/g, ' ').trim();
}

function trimToMax(text, maxLen) {
  let s = String(text || '').trim();
  if (visibleLen(s) <= maxLen) {
    return s;
  }
  const delims = ['; ', ', while ', ', and ', ', ', ' while ', ' and ', ' using ', ' without '];
  for (let d = 0; d < delims.length; d++) {
    const cut = delims[d];
    const idx = s.lastIndexOf(cut, maxLen);
    if (idx > Math.floor(maxLen * 0.5)) {
      s = s.slice(0, idx).trim().replace(/[,;]$/, '');
      if (visibleLen(s) <= maxLen) {
        return s;
      }
    }
  }
  const space = s.lastIndexOf(' ', maxLen - 1);
  if (space > 35) {
    return s.slice(0, space).trim();
  }
  return s.slice(0, maxLen).trim();
}

function shortenCorrect(text, minLen) {
  let s = depolluteOption(text);
  const cuts = [', which ', ' as documented for Bedrock', ', while ', '; '];
  for (let c = 0; c < cuts.length; c++) {
    const idx = s.indexOf(cuts[c]);
    if (idx > 20) {
      const trial = s.slice(0, idx).trim();
      if (!minLen || visibleLen(trial) >= minLen) {
        s = trial;
      }
    }
  }
  return s;
}

function isCorrectOption(q, i) {
  if ((q.type || 'single') === 'multi' && Array.isArray(q.correct)) {
    return q.correct.indexOf(i) >= 0;
  }
  return i === correctIndex(q);
}

function minLenForIndex(opts, i) {
  const main = opts.mainOptions;
  if (main && main[i]) {
    return Math.max(12, Math.floor(visibleLen(main[i]) * 0.9));
  }
  return 12;
}

function balanceTowardSpread(q, opts) {
  opts = opts || {};
  const main = opts.mainOptions || [];
  const wrong = wrongIndices(q);
  const ci = correctIndex(q);

  for (let pass = 0; pass < 120; pass++) {
    const lens = lengths(q.options);
    if (spreadOk(lens)) {
      return true;
    }
    const mean = lens.reduce(function (a, b) {
      return a + b;
    }, 0) / lens.length;
    const lo = mean * 0.75;
    const hi = mean * 1.25;

    let done = false;

    // Trim longest option that exceeds hi (prefer wrong options).
    let trimPick = -1;
    let trimVal = -1;
    q.options.forEach(function (opt, i) {
      const len = visibleLen(q.options[i]);
      if (len <= hi) {
        return;
      }
      const preferWrong = wrong.indexOf(i) >= 0;
      if (trimPick < 0 || (preferWrong && wrong.indexOf(trimPick) < 0) || len > trimVal) {
        trimPick = i;
        trimVal = len;
      }
    });
    if (trimPick >= 0) {
      const minLen = isCorrectOption(q, trimPick)
        ? minLenForIndex(opts, trimPick)
        : 20;
      if (isCorrectOption(q, trimPick)) {
        const shortened = shortenCorrect(q.options[trimPick], minLen);
        q.options[trimPick] =
          visibleLen(shortened) <= hi
            ? shortened
            : trimToMax(shortened, Math.max(minLen, Math.floor(hi)));
      } else {
        q.options[trimPick] = trimToMax(q.options[trimPick], Math.max(minLen, Math.floor(hi)));
      }
      done = true;
    }

    if (done) {
      continue;
    }

    // If anything below lo, trim the current longest above mean to pull lo down.
    const below = lens
      .map(function (l, i) {
        return l < lo ? i : -1;
      })
      .filter(function (i) {
        return i >= 0;
      });
    if (below.length) {
      let longPick = -1;
      let longVal = mean;
      lens.forEach(function (l, i) {
        if (l > longVal) {
          longPick = i;
          longVal = l;
        }
      });
      if (longPick >= 0 && longVal > mean) {
        const target = Math.max(Math.floor(mean * 1.2), Math.floor(hi * 0.98));
        const minLen = isCorrectOption(q, longPick)
          ? minLenForIndex(opts, longPick)
          : 20;
        if (isCorrectOption(q, longPick)) {
          const shortened = shortenCorrect(q.options[longPick], minLen);
          q.options[longPick] = trimToMax(shortened, Math.max(minLen, target));
        } else {
          q.options[longPick] = trimToMax(q.options[longPick], Math.max(minLen, target));
        }
        done = true;
      }
    }

    if (!done) {
      break;
    }
  }
  return spreadOk(lengths(q.options));
}

function balanceQuestionOptions(q, opts) {
  opts = opts || {};
  if (!q.options || q.options.length < 2) {
    return;
  }
  if (!opts.forceGap66 && q.id && String(q.id).indexOf('genai-gap66') === 0) {
    return;
  }
  scrubQuestionText(q);
  q.options = q.options.map(depolluteOption);
  balanceTowardSpread(q, opts);
}

function countSpreadFailures(questions) {
  let n = 0;
  questions.forEach(function (q) {
    if (!spreadOk(lengths(q.options))) {
      n++;
    }
  });
  return n;
}

module.exports = {
  balanceQuestionOptions,
  spreadOk,
  visibleLen,
  lengths,
  countSpreadFailures
};