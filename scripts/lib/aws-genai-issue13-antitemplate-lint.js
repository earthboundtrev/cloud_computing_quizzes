'use strict';

const { normalizeSentence } = require('./repeated-sentence-lint');
const { stemPlaceholderErrors } = require('./aws-genai-stem-quality');

/** Student-visible fields only (not explain). */
const STUDENT_BOILERPLATE_RES = [
  /\bramp-\d+\b/i,
  /\bgenai-ramp-\d+\b/i,
  /while the change remains in review/i,
  /The action in this option does not meet/i,
  /Retrieval settings still need the labeled check and constraint named in/i,
  /This shortcut is insufficient for regulated production workloads described above/i,
  /\bat no point\b/i,
  /\blacking\b/i
];

function explainSentenceChunks(explain) {
  return String(explain || '')
    .split(/(?<=[.!?])\s+/)
    .map(normalizeSentence)
    .filter(function (s) {
      return s.split(/\s+/).filter(Boolean).length >= 8;
    });
}

/**
 * Any explain sentence (≥8 words) shared by more than 3 items.
 */
function repeatedExplainSentenceErrors(questions, label) {
  const errors = [];
  const globalCounts = new Map();
  questions.forEach(function (q) {
    explainSentenceChunks(q.explain).forEach(function (sent) {
      globalCounts.set(sent, (globalCounts.get(sent) || 0) + 1);
    });
  });
  globalCounts.forEach(function (count, sent) {
    if (count > 3) {
      errors.push(
        label +
          ': explain sentence appears in ' +
          count +
          ' items (>3): ' +
          sent.slice(0, 100)
      );
    }
  });
  return errors;
}

function studentVisibleBoilerplateErrors(q) {
  const errors = [];
  stemPlaceholderErrors(q).forEach(function (e) {
    errors.push(e);
  });
  const stem = String(q.q || '');
  STUDENT_BOILERPLATE_RES.forEach(function (re) {
    if (re.test(stem)) {
      errors.push(q.id + ': templated or boilerplate text in stem (' + re + ')');
    }
  });
  (q.options || []).forEach(function (opt, i) {
    const t = String(opt || '');
    STUDENT_BOILERPLATE_RES.forEach(function (re) {
      if (re.test(t)) {
        errors.push(q.id + ': option ' + i + ' boilerplate or internal id leak (' + re + ')');
      }
    });
  });
  return errors;
}

module.exports = {
  repeatedExplainSentenceErrors,
  studentVisibleBoilerplateErrors,
  STUDENT_BOILERPLATE_RES
};