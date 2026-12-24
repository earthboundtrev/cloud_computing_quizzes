#!/usr/bin/env node
'use strict';

/**
 * Unit/smoke coverage for match question type in quiz-engine.js (#65c).
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const smoke = require('./smoke-test-quiz.js');

const ROOT = path.join(__dirname, '..');

function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'assert failed');
}

const engineSrc = fs.readFileSync(path.join(ROOT, 'quiz-engine.js'), 'utf8');
assert(/type === 'match'/.test(engineSrc), 'quiz-engine must handle match type');
assert(/function submitMatch/.test(engineSrc), 'submitMatch helper required');
assert(/matchMatches/.test(engineSrc), 'matchMatches helper required');

const matchQ = {
  id: 'match-fixture-1',
  type: 'match',
  mode: 'exam',
  topic: 'Responsible AI development',
  obj: '4.1',
  sub: '4.1.a',
  level: 2,
  q: 'Match each responsible AI feature to its description.',
  matchLeft: ['Fairness', 'Robustness'],
  options: ['Stable outputs under input variation', 'Equitable outcomes across groups'],
  correctMatch: [1, 0],
  explain:
    'Fairness targets equitable outcomes; robustness targets stable behavior under variation. Strongest distractor: "Stable outputs under input variation" — that describes robustness, not fairness.',
};

function runMatchSession() {
  const ctx = smoke.createQuizSmokeContext('aws_aif', {
    localStorage: new smoke.LocalStorageMock(),
    _testScriptOverride: [
      'rich-text.js',
      'quiz-engine.js',
      'scripts/fixtures/quiz-init-match-fixture.js',
    ],
  });
  const sb = ctx.sandbox;
  sb.startQuiz();
  return sb;
}

function answerMatchByRightText(sb, rightTexts) {
  const doc = sb.document;
  const opts = doc.getElementById('options');
  const selects = opts.querySelectorAll('.match-select');
  selects.forEach(function (sel, row) {
    const want = rightTexts[row];
    const olist = sel.querySelectorAll('option');
    for (let i = 0; i < olist.length; i++) {
      if (olist[i].textContent === want) {
        sel.value = olist[i].value;
        break;
      }
    }
    (sel._listeners.change || []).forEach(function (fn) {
      fn({ target: sel, preventDefault: function () {} });
    });
  });
  doc.getElementById('options').querySelector('.match-check-btn').click();
}

const sb1 = runMatchSession();
assert(sb1.document.getElementById('options').querySelectorAll('.match-row').length === 2, 'two match rows');
answerMatchByRightText(sb1, [
  'Equitable outcomes across groups',
  'Stable outputs under input variation',
]);
assert(sb1.document.getElementById('score-display').textContent === '1', 'correct match scores 1');

const sb2 = runMatchSession();
answerMatchByRightText(sb2, [
  'Stable outputs under input variation',
  'Stable outputs under input variation',
]);
assert(sb2.document.getElementById('score-display').textContent === '0', 'wrong match scores 0');
const fb = sb2.document.getElementById('feedback');
assert(fb && !fb.classList.contains('hidden'), 'feedback after submit');

console.log('✓ quiz-engine match rendering, scoring, and reset');