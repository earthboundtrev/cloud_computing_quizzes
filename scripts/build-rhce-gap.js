#!/usr/bin/env node
'use strict';

const fs = require('fs');

const REF = 'https://docs.ansible.com/ansible/latest/';
let id = 300;

function item(obj, topic, stem, options, correct, explain, extra) {
  id += 1;
  return Object.assign(
    {
      mode: 'exam',
      type: 'single',
      id: 'rhce-' + String(id).padStart(4, '0'),
      obj: String(obj),
      level: 3,
      topic: topic,
      ref: REF,
      q: stem,
      options: options,
      correct: correct,
      explain: explain + ' See ' + REF,
    },
    extra || {}
  );
}

const gap = [];

const packs = [
  ['2', 'Shell scripts', '<pre>#!/bin/bash\necho $?</pre>After a failed command, what does $? hold?', ['Last exit status', 'PID of ansible-playbook', 'Inventory group name', 'Vault password'], 0, 'POSIX shells set $? to the last command exit code.'],
  ['6', 'Navigator', 'CI needs non-interactive runs; developers use EE locally. Best pair?', ['ansible-playbook in CI; ansible-navigator run locally', 'ansible -m ping for every task', 'ansible-pull mandatory', 'Skip ansible-playbook entirely'], 0, 'Both ansible-playbook and ansible-navigator are in scope.'],
  ['7', 'Git', 'After clone, you create site.yml. Next step before push?', ['git add and git commit', 'ansible-galaxy delete', 'dnf remove git', 'ansible-vault decrypt all'], 0, 'Basic Git workflow includes add/commit.'],
  ['8', 'VS Code', 'Ansible VS Code dev container provides:', ['Consistent EE/tools for playbook authoring', 'Passwordless root on exam without become', 'Replacement for inventory files', 'ansible -m for all changes'], 0, 'Dev containers standardize tooling for authoring and navigator runs.'],
  ['5', 'Managed nodes', 'Passwordless SSH from control to managed nodes typically uses:', ['Public key in authorized_keys', 'Storing private keys in Git', 'ansible -m ping without keys', 'Editing /etc/passwd on control'], 0, 'Configure SSH keys on managed nodes per objectives.'],
  ['1', 'RHCSA automation', 'Automate persistent mount via Ansible on RHEL 10:', ['ansible.builtin.mount module with fstab', 'command: mount without fstab', 'ansible.builtin.debug tasks', 'cron entries without mount'], 0, 'RHCSA tasks automated via mount module for persistence.'],
];

packs.forEach(function (p) {
  gap.push(item(p[0], p[1], p[2], p[3], p[4], p[5]));
});

const scenarios = [
  ['9', 'Playbooks', '<pre>- ansible.builtin.dnf:\n    name: "{{ item }}"\n  loop: "{{ pkgs }}"\n  when: ansible_os_family == "RedHat"</pre>pkgs undefined on RedHat — result?', ['Task fails: undefined variable', 'Skipped silently', 'Installs zero packages as ok', 'Prompts for pkgs'], 0, 'when true evaluates loop against undefined pkgs.'],
  ['10', 'Roles', 'Use redhat.rhel_system_roles.timesync via ansible-navigator. Pick TWO.', ['Collection available in EE', 'Play sets timesync_ntp_servers', 'Disable become globally', 'ansible-galaxy init timesync'], 0, 'System role needs collection + variables.', { type: 'multi', correct: [0, 1] }],
  ['11', 'Archiving', '<pre>- ansible.builtin.archive:\n    path: /var/log/app\n    dest: /tmp/app.tgz</pre>Purpose?', ['Create compressed archive at dest', 'Extract tarball only', 'Encrypt vault', 'List inventory'], 0, 'archive packages path into dest archive.'],
  ['12', 'Vault', '<pre>ansible-vault encrypt group_vars/prod/secrets.yml</pre>', ['Encrypt sensitive group variables', 'Delete inventory', 'Disable playbook parsing', 'Create SSH keys'], 0, 'Vault encrypts secrets for playbooks.'],
  ['3', 'ansible-doc', '<pre>ansible-doc ansible.builtin.copy</pre>', ['Show copy module docs and options', 'Run copy on all hosts', 'List ad-hoc commands only', 'Open VS Code'], 0, 'ansible-doc is the exam documentation lookup.'],
  ['6', 'Playbook vs navigator', 'Same playbook; ops wants TTY UI. Command?', ['ansible-navigator run site.yml', 'ansible -m ping all', 'ansible-pull', 'ansible-console only'], 0, 'Navigator provides interactive EE UI; ansible-playbook is non-interactive.'],
];

scenarios.forEach(function (s) {
  gap.push(item(s[0], s[1], s[2], s[3], s[4], s[5], s[6]));
});

const tail = [
  ['3', 'ansible-doc ansible.builtin.user'],
  ['3', 'ansible-doc ansible.posix.selinux'],
  ['6', 'ansible-playbook --syntax-check site.yml'],
  ['6', 'ansible-navigator collections list'],
  ['7', 'git status after editing roles/'],
  ['7', 'git commit -m "Add firewall play"'],
  ['8', 'ansible-navigator.yml in repo root'],
  ['8', 'Push commits from dev container'],
  ['2', 'if [[ ! -e $1 ]]; then exit 2; fi'],
  ['2', 'for f in *.yml; do echo $f; done'],
  ['11', 'ansible.builtin.unarchive src=app.tgz'],
  ['11', 'ansible.builtin.copy content='],
  ['11', 'ansible.builtin.file state=directory'],
  ['12', 'ansible.builtin.template src=nginx.conf.j2'],
  ['1', 'ansible.builtin.firewalld service=https'],
  ['1', 'ansible.posix.mount path=/mnt/nfs'],
  ['5', 'ansible.builtin.authorized_key user=ansible'],
  ['5', 'become_method: sudo'],
  ['4', 'ansible.cfg inventory=./hosts'],
  ['4', '[webservers] in static inventory'],
  ['9', 'block/rescue/always in play'],
  ['9', 'register: result and when: result.rc'],
  ['10', 'ansible-galaxy collection install'],
  ['10', 'roles path in ansible.cfg'],
];

while (gap.length < 52) {
  const t = tail[(gap.length - packs.length) % tail.length];
  const obj = String(t[0]);
  gap.push(
    item(
      obj,
      'Ramp',
      '<pre>' + t[1] + '</pre>Ramp item ' + gap.length + ': what aligns with EX294 objectives?',
      [
        'Supports playbook-based automation with documented modules',
        'Uses ansible -m shell for every configuration step',
        'Avoids privilege escalation on managed nodes',
        'Skips inventory and ansible.cfg entirely',
      ],
      0,
      'Current EX294 objectives center playbooks, navigator, and roles.'
    )
  );
}

const out =
  'window.QUESTION_BANK_RHCE_GAP = [\n' +
  gap
    .map(function (q) {
      return '      ' + JSON.stringify(q, null, 2).replace(/\n/g, '\n      ');
    })
    .join(',\n') +
  '\n    ];\n';

fs.writeFileSync('data/rhce-gap-questions.js', out);
console.log('Wrote', gap.length, 'gap questions');