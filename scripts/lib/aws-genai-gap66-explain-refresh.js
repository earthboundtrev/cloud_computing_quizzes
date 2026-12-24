'use strict';

const { wrongOptionIndices } = require('./aws-genai-bank-pollution');

/** Rebind Strongest distractor quote to the longest wrong option after option edits. */
function refreshStrongestDistractorExplain(q) {
  const wrongIdx = wrongOptionIndices(q);
  if (!wrongIdx.length) {
    return;
  }
  const wrongTexts = wrongIdx.map(function (i) {
    return String(q.options[i] || '');
  });
  let strongest = wrongTexts[0];
  wrongTexts.forEach(function (t) {
    if (t.length > strongest.length) {
      strongest = t;
    }
  });
  const ex = String(q.explain || '');
  const dash = ex.indexOf('Strongest distractor:');
  const head = dash >= 0 ? ex.slice(0, dash).trim() : ex.trim();
  const reasonMatch = ex.match(/Strongest distractor:\s*"[^"]+"\s*—\s*(.+)$/);
  const reason = reasonMatch
    ? reasonMatch[1].trim()
    : 'This path does not meet the stated enterprise requirement for Bedrock.';
  q.explain =
    head +
    (head ? ' ' : '') +
    'Strongest distractor: "' +
    strongest +
    '" — ' +
    reason;
}

module.exports = { refreshStrongestDistractorExplain };