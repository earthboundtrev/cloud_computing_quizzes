'use strict';

const { wrongOptionIndices } = require('./aws-genai-bank-pollution');

/** Issue #13: rewritten/new items must quote strongest distractor verbatim. */
function requiresStrongestDistractorQuote(q) {
  if (!q.id) {
    return false;
  }
  const id = String(q.id);
  if (id.indexOf('genai-gap66') === 0) {
    return true;
  }
  if (q.reviewed13) {
    return true;
  }
  const m = id.match(/^genai-ramp-(\d+)$/);
  if (m && parseInt(m[1], 10) >= 160) {
    return true;
  }
  return false;
}

function strongestDistractorErrors(questions) {
  const errors = [];
  questions.forEach(function (q) {
    if (!requiresStrongestDistractorQuote(q)) {
      return;
    }
    const ex = String(q.explain || '');
    if (ex.indexOf('Strongest distractor:') < 0) {
      errors.push(q.id + ': explain must include Strongest distractor quoting a wrong option');
      return;
    }
    const m = ex.match(/Strongest distractor:\s*"([^"]+)"\s*—\s*\S/);
    if (!m) {
      errors.push(
        q.id +
          ': explain must contain Strongest distractor: "<exact wrong option>" — <technical reason>'
      );
      return;
    }
    const quoted = m[1];
    const wrongTexts = wrongOptionIndices(q).map(function (i) {
      return String(q.options[i] || '');
    });
    if (wrongTexts.indexOf(quoted) < 0) {
      errors.push(q.id + ': Strongest distractor quote must match a wrong option verbatim');
    }
  });
  return errors;
}

module.exports = { requiresStrongestDistractorQuote, strongestDistractorErrors };