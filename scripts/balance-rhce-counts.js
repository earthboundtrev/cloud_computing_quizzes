#!/usr/bin/env node
'use strict';

const fs = require('fs');
const vm = require('vm');

const MIN = 17;
const MAX = 22;
const TARGET_TOTAL = 228;

function loadAll() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync('data/rhce-questions.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync('data/rhce-ramp-questions.js', 'utf8'), ctx);
  return {
    main: ctx.window.QUESTION_BANK_RHCE,
    ramp: ctx.window.QUESTION_BANK_RHCE_RAMP,
    mainLen: ctx.window.QUESTION_BANK_RHCE.length,
  };
}

function counts(all) {
  const c = {};
  all.forEach((q) => {
    const o = String(q.obj);
    c[o] = (c[o] || 0) + 1;
  });
  return c;
}

function serialize(name, arr) {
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

function suggestObj(q) {
  const b = ((q.q || '') + ' ' + (q.topic || '')).toLowerCase();
  if (/git |clone |commit /i.test(b)) return '7';
  if (/vs code|dev container|navigator\.yml/i.test(b)) return '8';
  if (/ansible-navigator|ansible-playbook|execution environment/i.test(b)) return '6';
  if (/shell script|\[\[ |\$\?/i.test(b)) return '2';
  if (/ssh|become|remote_user|managed node/i.test(b)) return '5';
  if (/inventory|ansible\.cfg|\[.*\]/i.test(b)) return '4';
  if (/vault|template|jinja/i.test(b)) return '12';
  if (/role|collection|galaxy|system_roles/i.test(b)) return '10';
  if (/dnf|firewalld|cron|mount|archive|user module|selinux/i.test(b)) return '11';
  if (/playbook|handler|block|rescue|when:|register:/i.test(b)) return '9';
  if (/variable|fact|loop/i.test(b)) return '3';
  return '1';
}

function main() {
  const banks = loadAll();
  let all = banks.main.concat(banks.ramp);

  // Drop newest repetitive gap stems if over TARGET_TOTAL
  all = all.filter(function (q) {
    return !/EX294 lab context \(/.test(q.q || '');
  });

  for (let pass = 0; pass < 8; pass++) {
    const c = counts(all);
    let changed = false;
    const overweight = Object.keys(c).filter((k) => c[k] > MAX);
    const underweight = Object.keys(c).filter((k) => (c[k] || 0) < MIN);
    overweight.sort((a, b) => c[b] - c[a]);
    underweight.sort((a, b) => (c[a] || 0) - (c[b] || 0));
    all.forEach((q) => {
      const o = String(q.obj);
      if (!overweight.includes(o)) return;
      const want = suggestObj(q);
      if (underweight.includes(want) && want !== o) {
        q.obj = want;
        changed = true;
      }
    });
    if (!changed) break;
  }

  // Trim if still too many
  while (all.length > TARGET_TOTAL) {
    const idx = all.findIndex((q) => /best interpretation\?$/i.test(q.q || ''));
    if (idx < 0) break;
    all.splice(idx, 1);
  }

  console.log('Total', all.length, 'counts', counts(all));
  fs.writeFileSync('data/rhce-questions.js', serialize('QUESTION_BANK_RHCE', all.slice(0, banks.mainLen)), 'utf8');
  fs.writeFileSync('data/rhce-ramp-questions.js', serialize('QUESTION_BANK_RHCE_RAMP', all.slice(banks.mainLen)), 'utf8');
}

main();