'use strict';

const PLACEHOLDER_STEM_RES = [
  /initiative GENAI-/i,
  /Professional-grade Bedrock controls/i,
  /\(Track \d+\)/,
  /Ramp item \d+/i,
  /Scenario \d+:/i,
  /\bsector \d+\b/i,
  /\bRB-\d+\b/i,
  /\bskill \d+\.\d+\.\d+\b/i
];

const WRONG_ONLY_CUE_RES = [
  /\band skip\b/i,
  /\bskipping\b/i,
  /\binstead of\b/i,
  /\bwithout\b/i,
  /\bonly\b/i,
  /\b(always|never|every|none|entirely|completely|exclusively|guarantee|impossible)\b/i
];

function stemPlaceholderErrors(q) {
  const errors = [];
  const stem = String(q.q || '');
  PLACEHOLDER_STEM_RES.forEach(function (re) {
    if (re.test(stem)) {
      errors.push(q.id + ': templated or placeholder stem (' + re + ')');
    }
  });
  if (/\s$/.test(stem) || stem !== stem.trim()) {
    errors.push(q.id + ': stem has trailing whitespace');
  }
  return errors;
}

function truncatedTextErrors(q) {
  const errors = [];
  function checkField(label, text) {
    const s = String(text || '');
    if (!s) {
      return;
    }
    const open = (s.match(/\(/g) || []).length;
    const close = (s.match(/\)/g) || []).length;
    if (open > close) {
      errors.push(q.id + ': ' + label + ' has unmatched "("');
    }
    if (/[:\-,]\s*$/.test(s.trim())) {
      errors.push(q.id + ': ' + label + ' ends with dangling punctuation');
    }
    if (/\s$/.test(s)) {
      errors.push(q.id + ': ' + label + ' has trailing whitespace');
    }
  }
  checkField('stem', q.q);
  (q.options || []).forEach(function (opt, i) {
    checkField('option ' + i, opt);
  });
  return errors;
}

/** Wrong-only cues on options (not on any correct option text). */
function wrongOnlyCueErrors(q) {
  const errors = [];
  const opts = q.options || [];
  if (!opts.length) {
    return errors;
  }
  const correctIdx = [];
  if ((q.type || 'single') === 'multi' && Array.isArray(q.correct)) {
    q.correct.forEach(function (i) {
      correctIdx.push(i);
    });
  } else {
    correctIdx.push(typeof q.correct === 'number' ? q.correct : 0);
  }
  const correctBlob = correctIdx
    .map(function (i) {
      return String(opts[i] || '');
    })
    .join(' ')
    .toLowerCase();

  WRONG_ONLY_CUE_RES.forEach(function (re) {
    let wrongHit = false;
    let correctHit = false;
    opts.forEach(function (opt, i) {
      const t = String(opt || '');
      if (re.test(t)) {
        if (correctIdx.indexOf(i) >= 0) {
          correctHit = true;
        } else {
          wrongHit = true;
        }
      }
    });
    if (re.test(correctBlob)) {
      correctHit = true;
    }
    if (wrongHit && !correctHit) {
      errors.push(q.id + ': wrong-only cue phrase on distractors (' + re + ')');
    }
  });
  return errors;
}

function identicalOptionSetKey(q) {
  return JSON.stringify((q.options || []).map(String).sort());
}

function duplicateOptionSetErrors(questions) {
  const errors = [];
  const seen = new Map();
  questions.forEach(function (q) {
    if (!q.id || !q.options || !q.options.length) {
      return;
    }
    const key = identicalOptionSetKey(q);
    if (seen.has(key)) {
      errors.push(q.id + ' shares identical options with ' + seen.get(key));
    } else {
      seen.set(key, q.id);
    }
  });
  return errors;
}

function tokenizeStem(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(function (w) {
      return w.length > 2;
    });
}

function jaccard(a, b) {
  const sa = new Set(a);
  const sb = new Set(b);
  let inter = 0;
  sa.forEach(function (t) {
    if (sb.has(t)) {
      inter++;
    }
  });
  const union = sa.size + sb.size - inter;
  return union ? inter / union : 0;
}

function nearDuplicateStemErrors(questions, threshold) {
  const errors = [];
  const th = threshold == null ? 0.6 : threshold;
  for (let i = 0; i < questions.length; i++) {
    const a = questions[i];
    if (!a.q || !a.id) {
      continue;
    }
    const ta = tokenizeStem(a.q);
    for (let j = i + 1; j < questions.length; j++) {
      const b = questions[j];
      if (!b.q || !b.id || b.id === a.id) {
        continue;
      }
      if (jaccard(ta, tokenizeStem(b.q)) >= th) {
        errors.push('Near-duplicate stems: ' + a.id + ' / ' + b.id);
        break;
      }
    }
  }
  return errors;
}

module.exports = {
  stemPlaceholderErrors,
  truncatedTextErrors,
  wrongOnlyCueErrors,
  duplicateOptionSetErrors,
  nearDuplicateStemErrors
};