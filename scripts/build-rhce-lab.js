#!/usr/bin/env node
'use strict';

const fs = require('fs');

const tasks = [];
const objectives = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
const pod =
  'Podman lab (control + node1 + node2): privileged EE on control; SSH to managed nodes. Grade with ansible-navigator run and --check where noted.';

for (let i = 1; i <= 32; i++) {
  const obj = objectives[(i - 1) % objectives.length];
  let title = 'Lab task ' + i;
  let scenario = pod + ' ';
  if (i === 30) {
    title = 'VS Code dev container + Git workflow';
    scenario +=
      'In the Ansible dev container, clone the provided playbooks repo, author site.yml with a role, commit, push, then run ansible-navigator run site.yml against the podman inventory.';
  } else if (obj === '6') {
    scenario += 'Run site.yml with ansible-navigator; repeat with ansible-playbook for CI parity.';
  } else if (obj === '7') {
    scenario += 'git clone, modify inventory, git add/commit before push.';
  } else if (obj === '10') {
    scenario += 'Install redhat.rhel_system_roles collection and apply timesync role.';
  } else if (obj === '11') {
    scenario += 'Playbook configures httpd, firewalld, and archive logs to /tmp/logs.tgz.';
  } else {
    scenario += 'Playbook objective ' + obj + ': configure declared state idempotently.';
  }
  tasks.push({
    id: 'rhce-lab-' + String(i).padStart(2, '0'),
    obj: obj,
    title: title,
    scenario: scenario,
    grading: 'Play must succeed twice; changes persist on managed nodes.',
    ref: 'https://docs.ansible.com/ansible/latest/',
  });
}

const out =
  'window.RHCE_LAB_TASKS = [\n' +
  tasks
    .map(function (t) {
      return '  ' + JSON.stringify(t, null, 2).replace(/\n/g, '\n  ');
    })
    .join(',\n') +
  '\n];\n';

fs.writeFileSync('data/rhce-lab-tasks.js', out);
console.log('Wrote', tasks.length, 'lab tasks');