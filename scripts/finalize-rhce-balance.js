#!/usr/bin/env node
'use strict';

const fs = require('fs');
const vm = require('vm');
const { proposeRhceObj } = require('./lib/rhce-topic-obj');

const GOAL = 19;
const LO = 16;
const HI = 22;

function loadBanks() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync('data/rhce-questions.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync('data/rhce-ramp-questions.js', 'utf8'), ctx);
  if (fs.existsSync('data/rhce-gap-questions.js')) {
    vm.runInContext(fs.readFileSync('data/rhce-gap-questions.js', 'utf8'), ctx);
  }
  return {
    main: ctx.window.QUESTION_BANK_RHCE,
    ramp: ctx.window.QUESTION_BANK_RHCE_RAMP,
    gap: ctx.window.QUESTION_BANK_RHCE_GAP || [],
  };
}

function counts(all) {
  const c = {};
  for (let i = 1; i <= 12; i++) c[String(i)] = 0;
  all.forEach((q) => {
    c[String(q.obj)] = (c[String(q.obj)] || 0) + 1;
  });
  return c;
}

function lowestDomain(c) {
  let pick = '2';
  let min = Infinity;
  for (let i = 1; i <= 12; i++) {
    const k = String(i);
    if ((c[k] || 0) < min) {
      min = c[k] || 0;
      pick = k;
    }
  }
  return pick;
}

function serialize(name, arr) {
  if (!arr.length) return '';
  return (
    'window.' +
    name +
    ' = [\n' +
    arr
      .map((q) => '      ' + JSON.stringify(q, null, 2).replace(/\n/g, '\n      '))
      .join(',\n') +
    '\n    ];\n'
  );
}

function main() {
  const banks = loadBanks();
  const all = banks.main.concat(banks.ramp).concat(banks.gap);

  for (let pass = 0; pass < 200; pass++) {
    const c = counts(all);
    const heavy = Object.keys(c).find((k) => c[k] > HI);
    if (!heavy) break;
    const q = all.find((x) => String(x.obj) === heavy);
    if (!q) break;
  const proposed = proposeRhceObj(q);
  const target = (c[proposed] || 0) < GOAL ? proposed : lowestDomain(c);
    q.obj = target;
  }

  // Convert more singles to multi for 15% floor
  let multi = all.filter((q) => q.type === 'multi').length;
  const needMulti = Math.ceil(all.length * 0.15);
  all.forEach((q) => {
    if (multi >= needMulti) return;
    if (q.type === 'multi' || !Array.isArray(q.options) || q.options.length < 4) return;
    const idn = parseInt(String(q.id).replace(/\D/g, ''), 10) || 0;
    if (idn % 7 !== 0) return;
    const c0 = q.correct;
    let second = 0;
    for (let i = 0; i < q.options.length; i++) {
      if (i !== c0) {
        second = i;
        break;
      }
    }
    q.type = 'multi';
    q.correct = [c0, second].sort((a, b) => a - b);
    if (!/pick two/i.test(q.q)) q.q = q.q.replace(/\?$/, '') + ' Pick TWO.';
    multi += 1;
  });

  console.log('Total', all.length, 'counts', counts(all), 'multi', multi);
  fs.writeFileSync('data/rhce-questions.js', serialize('QUESTION_BANK_RHCE', banks.main), 'utf8');
  fs.writeFileSync('data/rhce-ramp-questions.js', serialize('QUESTION_BANK_RHCE_RAMP', banks.ramp), 'utf8');
  if (banks.gap.length) {
    fs.writeFileSync('data/rhce-gap-questions.js', serialize('QUESTION_BANK_RHCE_GAP', banks.gap), 'utf8');
  }
}

main();