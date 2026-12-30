#!/usr/bin/env node
'use strict';

const fs = require('fs');
const vm = require('vm');

function load() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync('data/rhce-questions.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync('data/rhce-ramp-questions.js', 'utf8'), ctx);
  return { main: ctx.window.QUESTION_BANK_RHCE, ramp: ctx.window.QUESTION_BANK_RHCE_RAMP };
}

function counts(all) {
  const c = {};
  all.forEach((q) => {
    c[String(q.obj)] = (c[String(q.obj)] || 0) + 1;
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

const goals = {
  '1': 17,
  '2': 17,
  '3': 19,
  '4': 19,
  '5': 18,
  '6': 18,
  '7': 17,
  '8': 17,
  '9': 19,
  '10': 19,
  '11': 19,
  '12': 19,
};

const rules = [
  { from: '9', to: '6', pred: (q) => /navigator|ansible-playbook|execution environment/i.test((q.q || '') + q.topic) },
  { from: '9', to: '4', pred: (q) => /inventory|ansible\.cfg|host_vars|group_vars/i.test((q.q || '') + q.topic) },
  { from: '9', to: '5', pred: (q) => /become|ssh|remote_user|privilege/i.test((q.q || '') + q.topic) },
  { from: '9', to: '2', pred: (q) => /shell script|bash|\[\[|\$\?/i.test((q.q || '') + q.topic) },
  { from: '9', to: '7', pred: (q) => /git /i.test((q.q || '') + q.topic) },
  { from: '9', to: '8', pred: (q) => /vs code|dev container|vscode/i.test((q.q || '') + q.topic) },
  { from: '11', to: '3', pred: (q) => q.topic === 'Variables' || /fact|hostvars|set_fact/i.test(q.q || '') },
  { from: '11', to: '1', pred: (q) => /mount|lvm|nfs|rhcsa|flatpak|tuned/i.test((q.q || '') + q.topic) },
  { from: '11', to: '10', pred: (q) => /role|collection|galaxy|system_roles/i.test((q.q || '') + q.topic) },
  { from: '11', to: '5', pred: (q) => /ssh|become|deploy.*file|copy module/i.test((q.q || '') + q.topic) },
  { from: '4', to: '5', pred: (q) => /become|ssh|remote_user|key_file/i.test((q.q || '') + q.topic) },
  { from: '12', to: '3', pred: (q) => /ansible-doc/i.test(q.q || '') },
  { from: '4', to: '7', pred: (q) => /git /i.test((q.q || '') + q.topic) },
  { from: '4', to: '8', pred: (q) => /vs code|dev container/i.test((q.q || '') + q.topic) },
  { from: '11', to: '2', pred: (q) => /shell script|bash|\/bin\/|shebang/i.test((q.q || '') + q.topic) },
  { from: '11', to: '6', pred: (q) => /navigator|ansible-playbook/i.test((q.q || '') + q.topic) },
];

function main() {
  const banks = load();
  const all = banks.main.concat(banks.ramp);

  for (let round = 0; round < 20; round++) {
    let moved = 0;
    const c = counts(all);
    rules.forEach((rule) => {
      all.forEach((q) => {
        if (String(q.obj) !== rule.from) return;
        const need = goals[rule.to] - (counts(all)[rule.to] || 0);
        const excess = (counts(all)[rule.from] || 0) - goals[rule.from];
        if (need <= 0 || excess <= 0) return;
        if (rule.pred && !rule.pred(q)) return;
        q.obj = rule.to;
        moved += 1;
      });
    });
    if (!moved) break;
  }

  console.log('Counts after retag:', counts(all));
  fs.writeFileSync('data/rhce-questions.js', serialize('QUESTION_BANK_RHCE', banks.main), 'utf8');
  fs.writeFileSync('data/rhce-ramp-questions.js', serialize('QUESTION_BANK_RHCE_RAMP', banks.ramp), 'utf8');
}

main();