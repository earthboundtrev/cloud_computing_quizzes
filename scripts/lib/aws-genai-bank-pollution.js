'use strict';

/** Mechanical padding from gap-fill scripts — must not appear in live bank text. */
const POLLUTION_SUBSTRINGS = [
  'with validation',
  'for pilot regions',
  'for accounts that already enabled model access in the console',
  'if the knowledge base completed an incremental sync recently',
  'for batch jobs that do not require streaming responses',
  'using only client-side javascript to hold long-lived credentials',
  'by disabling guardrails instead of tuning retrieval parameters',
  'while leaving retrieval and chunking unchanged',
  'without updating iam roles or model access in the target region',
  'without updating iam roles or model access',
  'for typical interactive chat traffic',
  'when vpc and iam boundaries apply',
  'if operators need documented change control',
  'under steady production inference load',
  'under common compliance review expectations',
  'given typical residency and logging requirements',
  'when audit evidence and iam boundaries matter',
  'for most enterprise genai production deployments',
  'coordinate with the platform team',
  'validate in a non-production environment',
  'document the decision for auditors',
  'revisit after the next metrics review'
];

/** Wrong-option tail suffixes that must not appear (asymmetric vs correct option). */
const ASYMMETRIC_WRONG_OPTION_TAIL_RES = [
  /\s+under common compliance review expectations\.?$/i,
  /\s+given typical residency and logging requirements\.?$/i,
  /\s+when audit evidence and IAM boundaries matter\.?$/i,
  /\s+for most enterprise GenAI production deployments\.?$/i,
  /\s+for typical interactive chat traffic\.?$/i,
  /\s+when VPC and IAM boundaries apply\.?$/i,
  /\s+if operators need documented change control\.?$/i,
  /\s+under steady production inference load\.?$/i
];

/** Explicit wrong-only tails blocked in CI (curriculum #66). */
const EXPLICIT_WRONG_ONLY_PHRASES = [
  'for typical interactive chat traffic',
  'when vpc and iam boundaries apply',
  'if operators need documented change control',
  'under steady production inference load',
  'without updating iam roles or model access in the target region',
  'without updating iam roles or model access'
];

const RECORD_STEM_RE = /,?\s*record\s+\d+:\s*/i;

const POLLUTION_REGEXES = [
  /\s+for pilot Regions(\s+for pilot Regions)+/gi,
  /\s+with validation(\s+with validation)+/gi,
  /\s+with validati\.?/gi,
  /\s+with va\.?$/gi
];

function normalizeText(s) {
  return String(s || '')
    .trim()
    .replace(/\s+/g, ' ');
}

function stripMechanicalPollution(text) {
  let s = String(text || '');
  s = s.replace(/\s*[\[(]genai-[a-z0-9-]+-\d+[^)\]]*[\])]\.?/gi, '');
  s = s.replace(/\s*—\s*genai-[a-z0-9-]+-\d+[^.]*\.?/gi, '');
  s = s.replace(/\s*·ref\d+(\s*·ref\d+)*\s*/g, ' ');
  POLLUTION_REGEXES.forEach(function (re) {
    s = s.replace(re, '');
  });
  s = s.replace(
    /\s+(while leaving retrieval and chunking unchanged|by disabling Guardrails instead of tuning retrieval parameters?\.?|using only client-side JavaScript to hold long-lived credentials)( without updating IAM roles or models\.?)?/gi,
    ''
  );
  s = s.replace(/\s+for pilot Regions\.?/gi, '');
  s = s.replace(/\s+with validation\.?/gi, '');
  s = s.replace(/\s+in the target Region\.?/gi, '');
  s = s.replace(/\s+for accounts that already enabled model access in the console\.?/gi, '');
  s = s.replace(/\s+if the knowledge base completed an incremental sync recently\.?/gi, '');
  s = s.replace(/\s+for batch jobs that do not require streaming responses\.?/gi, '');
  s = s.replace(
    /\s+when IAM roles already include broad[^.]*\.?/gi,
    ''
  );
  s = s.replace(/\s+without updating IAM roles or model access in the target Region\.?/gi, '');
  s = s.replace(/\s+without updating IAM roles or model access\.?/gi, '');
  s = s.replace(
    /\s+using synchronous InvokeModel only without exponential backoff on throttling\.?/gi,
    ''
  );
  s = s.replace(/\s+without labeled evaluation on golden prompts\.?/gi, '');
  s = s.replace(/\s+if incremental sync completed\.?$/gi, '');
  ASYMMETRIC_WRONG_OPTION_TAIL_RES.forEach(function (re) {
    s = s.replace(re, '');
  });
  s = s.replace(/\s+for workloads that skip Guardrails on production traffic[^.]*\.?/gi, '');
  s = s.replace(RECORD_STEM_RE, ' ');
  return s.replace(/\s+/g, ' ').trim();
}

function textHasPollution(text) {
  const lower = normalizeText(text).toLowerCase();
  if (POLLUTION_SUBSTRINGS.some(function (phrase) {
    return lower.indexOf(phrase) >= 0;
  })) {
    return true;
  }
  if (RECORD_STEM_RE.test(String(text || ''))) {
    return true;
  }
  if (/\bin the target region\.?\s*$/i.test(String(text || '').trim())) {
    return true;
  }
  if (ASYMMETRIC_WRONG_OPTION_TAIL_RES.some(function (re) {
    return re.test(String(text || '').trim());
  })) {
    return true;
  }
  return false;
}

/** Fail when wrong options carry compliance-tail suffixes the correct answer lacks. */
/** Single-answer: correct option is uniquely missing/extra trailing period vs distractors. */
function questionHasTrailingPeriodAnswerCue(q) {
  if ((q.type || 'single') === 'multi' || !q.options || q.options.length < 2) {
    return false;
  }
  const ci = typeof q.correct === 'number' ? q.correct : 0;
  const hasPeriod = q.options.map(function (o) {
    return /\.[\s]*$/.test(String(o || '').trim());
  });
  const correctHas = hasPeriod[ci];
  const wrong = [];
  for (let i = 0; i < hasPeriod.length; i++) {
    if (i !== ci) {
      wrong.push(hasPeriod[i]);
    }
  }
  if (!wrong.length) {
    return false;
  }
  const wrongAllSame = wrong.every(function (v) {
    return v === wrong[0];
  });
  if (!wrongAllSame) {
    return false;
  }
  return correctHas !== wrong[0];
}

function questionHasAsymmetricOptionTails(q) {
  const opts = q.options || [];
  if (opts.length < 2) {
    return false;
  }
  const correctTexts = correctOptionTexts(q).map(function (t) {
    return normalizeText(t).toLowerCase();
  });
  const correctBlob = correctTexts.join(' | ');
  const wrongIdx = [];
  if ((q.type || 'single') === 'multi' && Array.isArray(q.correct)) {
    for (let i = 0; i < opts.length; i++) {
      if (q.correct.indexOf(i) < 0) {
        wrongIdx.push(i);
      }
    }
  } else {
    const ci = typeof q.correct === 'number' ? q.correct : 0;
    for (let i = 0; i < opts.length; i++) {
      if (i !== ci) {
        wrongIdx.push(i);
      }
    }
  }
  let wrongWithTail = 0;
  wrongIdx.forEach(function (i) {
    const o = String(opts[i] || '');
    if (ASYMMETRIC_WRONG_OPTION_TAIL_RES.some(function (re) {
      return re.test(o.trim());
    })) {
      wrongWithTail++;
    }
  });
  if (wrongWithTail === 0) {
    return false;
  }
  const correctHasTail = ASYMMETRIC_WRONG_OPTION_TAIL_RES.some(function (re) {
    return correctTexts.some(function (t) {
      return re.test(t);
    });
  }) || ASYMMETRIC_WRONG_OPTION_TAIL_RES.some(function (re) {
    return re.test(correctBlob);
  });
  if (correctHasTail) {
    return false;
  }
  return wrongWithTail >= Math.max(1, Math.floor(wrongIdx.length / 2));
}

function questionHasPollution(q) {
  if (textHasPollution(q.q)) {
    return true;
  }
  if (textHasPollution(q.explain)) {
    return true;
  }
  return (q.options || []).some(function (o) {
    return textHasPollution(o);
  });
}

function scrubQuestionText(q) {
  if (q.q) {
    q.q = stripMechanicalPollution(q.q);
  }
  if (q.explain) {
    q.explain = stripMechanicalPollution(q.explain);
  }
  if (q.options) {
    q.options = q.options.map(function (o) {
      return stripMechanicalPollution(o);
    });
  }
  return q;
}

function correctOptionTexts(q) {
  const opts = q.options || [];
  if ((q.type || 'single') === 'match') {
    return (q.correctMatch || []).map(function (i) {
      return normalizeText(opts[i]);
    });
  }
  if ((q.type || 'single') === 'multi' && Array.isArray(q.correct)) {
    return q.correct.map(function (i) {
      return normalizeText(opts[i]);
    });
  }
  const ci = typeof q.correct === 'number' ? q.correct : 0;
  return [normalizeText(opts[ci])];
}

function wrongOptionIndices(q) {
  const opts = q.options || [];
  const out = [];
  if ((q.type || 'single') === 'match') {
    return opts.map(function (_, i) {
      return i;
    });
  }
  if ((q.type || 'single') === 'multi' && Array.isArray(q.correct)) {
    for (let i = 0; i < opts.length; i++) {
      if (q.correct.indexOf(i) < 0) {
        out.push(i);
      }
    }
    return out;
  }
  const ci = typeof q.correct === 'number' ? q.correct : 0;
  for (let i = 0; i < opts.length; i++) {
    if (i !== ci) {
      out.push(i);
    }
  }
  return out;
}

function leadingPhrase(text, wordCount) {
  const words = normalizeText(text)
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length < wordCount) {
    return null;
  }
  return words.slice(0, wordCount).join(' ');
}

function trailingPhrase(text, wordCount) {
  const words = normalizeText(text)
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length < wordCount) {
    return null;
  }
  return words.slice(-wordCount).join(' ');
}

/**
 * Fail when a 3+ word leading/trailing phrase appears on >=5 wrong options and on no correct option.
 */
function bankWideWrongOnlyPhraseErrors(questions) {
  const wrongCounts = Object.create(null);
  const correctHas = Object.create(null);
  const explicit = EXPLICIT_WRONG_ONLY_PHRASES.slice();

  function bump(phrase, bucket) {
    if (!phrase) {
      return;
    }
    bucket[phrase] = (bucket[phrase] || 0) + 1;
  }

  function markCorrectPhrases(text) {
    const lower = normalizeText(text).toLowerCase();
    explicit.forEach(function (ph) {
      if (lower.indexOf(ph) >= 0) {
        correctHas[ph] = true;
      }
    });
    for (let n = 3; n <= 6; n++) {
      const lead = leadingPhrase(lower, n);
      const trail = trailingPhrase(lower, n);
      if (lead) {
        correctHas[lead] = true;
      }
      if (trail) {
        correctHas[trail] = true;
      }
    }
  }

  questions.forEach(function (q) {
    if (!q.options || !q.options.length) {
      return;
    }
    wrongOptionIndices(q).forEach(function (wi) {
      const opt = String(q.options[wi] || '');
      for (let n = 3; n <= 6; n++) {
        bump(leadingPhrase(opt, n), wrongCounts);
        bump(trailingPhrase(opt, n), wrongCounts);
      }
      explicit.forEach(function (ph) {
        if (normalizeText(opt).toLowerCase().indexOf(ph) >= 0) {
          bump(ph, wrongCounts);
        }
      });
    });
    correctOptionTexts(q).forEach(markCorrectPhrases);
  });

  const errors = [];
  Object.keys(wrongCounts).forEach(function (ph) {
    if (wrongCounts[ph] >= 5 && !correctHas[ph]) {
      errors.push(
        'wrong-only phrase cue "' + ph + '" on ' + wrongCounts[ph] + ' distractor option(s), never on a correct answer'
      );
    }
  });
  explicit.forEach(function (ph) {
    if (wrongCounts[ph] > 0 && !correctHas[ph]) {
      errors.push('forbidden wrong-only tail "' + ph + '" on distractors (0 correct)');
    }
  });
  return errors;
}

module.exports = {
  POLLUTION_SUBSTRINGS,
  EXPLICIT_WRONG_ONLY_PHRASES,
  ASYMMETRIC_WRONG_OPTION_TAIL_RES,
  RECORD_STEM_RE,
  normalizeText,
  stripMechanicalPollution,
  textHasPollution,
  questionHasPollution,
  questionHasAsymmetricOptionTails,
  questionHasTrailingPeriodAnswerCue,
  scrubQuestionText,
  correctOptionTexts,
  wrongOptionIndices,
  bankWideWrongOnlyPhraseErrors
};