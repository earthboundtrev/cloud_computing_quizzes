'use strict';

const { wrongOptionIndices } = require('./aws-genai-bank-pollution');

function gap66StrongestDistractorErrors(questions) {
  const errors = [];
  questions.forEach(function (q) {
    if (!q.id || String(q.id).indexOf('genai-gap66') !== 0) {
      return;
    }
    const ex = String(q.explain || '');
    if (ex.indexOf('Strongest distractor:') < 0) {
      errors.push(q.id + ': explain must end with Strongest distractor quoting a wrong option');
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

module.exports = { gap66StrongestDistractorErrors };