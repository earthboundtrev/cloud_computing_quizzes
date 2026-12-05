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
  /\s+for most enterprise GenAI production deployments\.?$/i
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
  s = s.replace(/\s+for workloads that skip Guardrails on production traffic[^.]*\.?/gi, '');
  ASYMMETRIC_WRONG_OPTION_TAIL_RES.forEach(function (re) {
    s = s.replace(re, '');
  });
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
  if ((q.type || 'single') === 'multi' && Array.isArray(q.correct)) {
    return q.correct.map(function (i) {
      return normalizeText(opts[i]);
    });
  }
  const ci = typeof q.correct === 'number' ? q.correct : 0;
  return [normalizeText(opts[ci])];
}

module.exports = {
  POLLUTION_SUBSTRINGS,
  ASYMMETRIC_WRONG_OPTION_TAIL_RES,
  RECORD_STEM_RE,
  normalizeText,
  stripMechanicalPollution,
  textHasPollution,
  questionHasPollution,
  questionHasAsymmetricOptionTails,
  questionHasTrailingPeriodAnswerCue,
  scrubQuestionText,
  correctOptionTexts
};