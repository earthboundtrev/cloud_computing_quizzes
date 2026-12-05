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
  'without updating iam roles or model access in the target region'
];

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
  return s.replace(/\s+/g, ' ').trim();
}

function textHasPollution(text) {
  const lower = normalizeText(text).toLowerCase();
  if (POLLUTION_SUBSTRINGS.some(function (phrase) {
    return lower.indexOf(phrase) >= 0;
  })) {
    return true;
  }
  if (/\bin the target region\.?\s*$/i.test(String(text || '').trim())) {
    return true;
  }
  return false;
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
  normalizeText,
  stripMechanicalPollution,
  textHasPollution,
  questionHasPollution,
  scrubQuestionText,
  correctOptionTexts
};