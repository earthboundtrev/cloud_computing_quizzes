'use strict';

const FILLER_BANNED =
  'document the decision in the change record validate in non-production and confirm retrieval quality on labeled examples before promoting to production aliases';

/** Shared multi-select stem closers (normalized); not treated as cross-bank duplication. */
const GLOBAL_SENTENCE_ALLOWLIST = new Set([
  'which two actions should the team take',
  'which two actions should the team take pick 2',
  'which three actions belong in the readiness plan select three',
  'which three capabilities should the design use select three',
  'which three controls should the team implement select three',
  'which three deliverables should the program produce select three',
  'which three measures fit select three',
  'which three steps belong in that plan select three',
  'which three steps should platform engineering take select three'
]);

function normalizeSentence(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function sentenceChunks(stem) {
  return String(stem || '')
    .split(/(?<=[.!?])\s+/)
    .map(normalizeSentence)
    .filter(function (s) {
      return s.split(/\s+/).filter(Boolean).length >= 6;
    });
}

/**
 * @returns {string[]} error messages
 */
function repeatedSentenceErrors(questions, label) {
  const errors = [];
  const globalCounts = new Map();

  questions.forEach(function (q, idx) {
    const seen = new Set();
    sentenceChunks(q.q).forEach(function (sent) {
      if (seen.has(sent)) {
        errors.push(label + '[' + idx + '] id=' + (q.id || idx) + ': repeated sentence within stem');
      }
      seen.add(sent);
      globalCounts.set(sent, (globalCounts.get(sent) || 0) + 1);
    });
    if (normalizeSentence(q.q).indexOf(FILLER_BANNED) >= 0) {
      errors.push(label + '[' + idx + ']: banned filler sentence present');
    }
  });

  globalCounts.forEach(function (count, sent) {
    if (count > 3 && !GLOBAL_SENTENCE_ALLOWLIST.has(sent)) {
      errors.push(label + ': sentence appears in ' + count + ' stems (>3): ' + sent.slice(0, 80));
    }
  });
  return errors;
}

module.exports = {
  repeatedSentenceErrors,
  sentenceChunks,
  normalizeSentence,
  FILLER_BANNED
};