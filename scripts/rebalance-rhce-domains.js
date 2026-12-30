#!/usr/bin/env node
'use strict';

const fs = require('fs');
const vm = require('vm');
const { resolveRhceObj } = require('./lib/rhce-topic-obj');

const TARGET = 19;
const MIN = 17;
const MAX = 22;

function load() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync('data/rhce-questions.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync('data/rhce-ramp-questions.js', 'utf8'), ctx);
  return ctx.window.QUESTION_BANK_RHCE.concat(ctx.window.QUESTION_BANK_RHCE_RAMP);
}

function countByObj(questions) {
  const c = {};
  questions.forEach((q) => {
    const o = String(q.obj);
    c[o] = (c[o] || 0) + 1;
  });
  return c;
}

function serializeSplit(mainLen, all) {
  const main = all.slice(0, mainLen);
  const ramp = all.slice(mainLen);
  const ser = (name, arr) =>
    'window.' +
    name +
    ' = [\n' +
    arr
      .map((q) => '      ' + JSON.stringify(q, null, 2).replace(/\n/g, '\n      '))
      .join(',\n') +
    '\n    ];\n';
  fs.writeFileSync('data/rhce-questions.js', ser('QUESTION_BANK_RHCE', main), 'utf8');
  fs.writeFileSync('data/rhce-ramp-questions.js', ser('QUESTION_BANK_RHCE_RAMP', ramp), 'utf8');
}

function gapFillers() {
  const specs = [];
  const packs = {
    '1': { topic: 'RHCSA via Ansible', stems: ['LVM', 'mount', 'nfs', 'systemd timer', 'user', 'group', 'firewalld', 'selinux', 'cron', 'repo'] },
    '2': { topic: 'Shell scripts', stems: ['$?', 'exit code', 'if [[', 'for i in', 'test -f', '$1', 'pipefail', 'function', 'case ', 'while read'] },
    '5': { topic: 'Managed nodes', stems: ['SSH key', 'become', 'sudo', 'known_hosts', 'remote_user', 'ansible_user', 'sshd', 'privilege escalation'] },
    '6': { topic: 'Navigator', stems: ['ansible-navigator run', 'ansible-playbook', 'execution environment', 'collections list', 'inventory builder'] },
    '7': { topic: 'Git', stems: ['git clone', 'git add', 'git status', 'git commit', 'working tree', 'remote origin'] },
    '8': { topic: 'VS Code', stems: ['dev container', 'ansible-navigator.yml', 'push to Git', 'VS Code Ansible extension', 'workspace'] },
  };
  let id = 226;
  Object.keys(packs).forEach(function (obj) {
    packs[obj].stems.forEach(function (stem) {
      id += 1;
      specs.push({
        mode: 'exam',
        type: 'single',
        id: 'rhce-' + String(id).padStart(4, '0'),
        obj: obj,
        level: 3,
        topic: packs[obj].topic,
        ref: 'https://docs.ansible.com/ansible/latest/',
        q: 'EX294 lab context (' + stem + '): which statement matches the current Ansible exam objectives for RHEL 10?',
        options: [
          'Use playbook modules/roles with become and inventory on managed nodes',
          'Rely on ad-hoc ansible -m for all configuration',
          'Edit only /etc/ansible on managed nodes manually',
          'Skip Git and VS Code workflows entirely',
        ],
        correct: 0,
        explain:
          'Performance objectives expect playbook-based automation with navigator/playbook tooling. Ad-hoc is not listed as an exam objective.',
      });
    });
  });
  return specs;
}

function main() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync('data/rhce-questions.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync('data/rhce-ramp-questions.js', 'utf8'), ctx);
  const all = ctx.window.QUESTION_BANK_RHCE.concat(ctx.window.QUESTION_BANK_RHCE_RAMP);
  const origMainLen = ctx.window.QUESTION_BANK_RHCE.length;

  all.forEach((q) => {
    q.obj = resolveRhceObj(q);
  });

  const topicRetag = [
    { from: '11', to: '3', topic: 'Variables' },
    { from: '11', to: '3', topic: 'Inventories' },
    { from: '9', to: '6', re: /ansible-navigator|ansible-playbook/i },
    { from: '9', to: '4', re: /inventory|ansible\.cfg/i },
    { from: '11', to: '10', re: /role|collection|galaxy/i },
    { from: '4', to: '5', re: /become|ssh|remote_user|key/i },
  ];

  topicRetag.forEach((rule) => {
    all.forEach((q) => {
      if (String(q.obj) !== rule.from) return;
      if (rule.topic && q.topic !== rule.topic) return;
      if (rule.re && !rule.re.test((q.q || '') + q.topic)) return;
      q.obj = rule.to;
    });
  });

  let counts = countByObj(all);
  const fillers = gapFillers();
  fillers.forEach((q) => {
    counts = countByObj(all);
    const n = counts[q.obj] || 0;
    if (n < MIN) {
      all.push(q);
    }
  });

  counts = countByObj(all);
  console.log('Domain counts:', counts);
  console.log('Total:', all.length);

  serializeSplit(origMainLen, all);
}

main();