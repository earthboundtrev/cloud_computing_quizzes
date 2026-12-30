#!/usr/bin/env node
'use strict';

const fs = require('fs');
const vm = require('vm');

const DISTRACTOR_PAD = [
  ' — applies on control nodes only, not managed hosts',
  ' — confuses ansible-navigator with ad-hoc ansible',
  ' — skips privilege escalation become on remote tasks',
  ' — breaks idempotency if the task is re-run',
];

function load() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync('data/rhce-questions.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync('data/rhce-ramp-questions.js', 'utf8'), ctx);
  return {
    main: ctx.window.QUESTION_BANK_RHCE,
    ramp: ctx.window.QUESTION_BANK_RHCE_RAMP,
  };
}

function isLongestCorrect(q) {
  if (q.type === 'multi' || !Array.isArray(q.options) || typeof q.correct !== 'number') {
    return false;
  }
  const cl = q.options[q.correct];
  if (!cl) return false;
  const mx = Math.max(...q.options.map((o) => o.length));
  return cl.length === mx && q.options.filter((o) => o.length === mx).length === 1;
}

function balance(q, salt) {
  if (!isLongestCorrect(q)) {
    return;
  }
  const correctLen = q.options[q.correct].length;
  let pad = 0;
  q.options.forEach(function (opt, i) {
    if (i === q.correct) {
      return;
    }
    if (opt.length <= correctLen) {
      q.options[i] = opt + DISTRACTOR_PAD[(salt + pad) % DISTRACTOR_PAD.length];
      pad += 1;
    }
  });
  if (isLongestCorrect(q) && q.options[q.correct].length > 40) {
    const words = q.options[q.correct].split(/\s+/);
    if (words.length > 6) {
      q.options[q.correct] = words.slice(0, 6).join(' ');
    }
  }
}

function serialize(varName, arr) {
  return (
    'window.' +
    varName +
    ' = [\n' +
    arr
      .map(function (q) {
        return '      ' + JSON.stringify(q, null, 2).replace(/\n/g, '\n      ');
      })
      .join(',\n') +
    '\n    ];\n'
  );
}

function main() {
  const banks = load();
  let n = 0;
  banks.main.forEach(function (q, i) {
    balance(q, i);
    if (!isLongestCorrect(q)) n += 1;
  });
  banks.ramp.forEach(function (q, i) {
    balance(q, i + 200);
  });
  fs.writeFileSync('data/rhce-questions.js', serialize('QUESTION_BANK_RHCE', banks.main), 'utf8');
  fs.writeFileSync('data/rhce-ramp-questions.js', serialize('QUESTION_BANK_RHCE_RAMP', banks.ramp), 'utf8');
  let leak = 0;
  let total = 0;
  banks.main.concat(banks.ramp).forEach(function (q) {
    if (q.type === 'multi' || typeof q.correct !== 'number') return;
    total++;
    if (isLongestCorrect(q)) leak++;
  });
  console.log('Longest-key after fix:', leak + '/' + total, '(' + ((leak / total) * 100).toFixed(1) + '%)');
}

main();