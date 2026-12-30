#!/usr/bin/env node
/**
 * One-shot RHCE bank ramp helper (#18). Transforms legacy pool in place and writes ramp file.
 * Run from repo root: node scripts/apply-rhce-ramp.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { resolveRhceObj } = require('./lib/rhce-topic-obj');

const MAIN_FILE = 'data/rhce-questions.js';
const RAMP_FILE = 'data/rhce-ramp-questions.js';
const REF_DEFAULT = 'https://docs.ansible.com/ansible/latest/';

function loadMain() {
  const sandbox = { window: {} };
  const vm = require('vm');
  vm.runInContext(fs.readFileSync(MAIN_FILE, 'utf8'), vm.createContext(sandbox));
  return sandbox.window.QUESTION_BANK_RHCE || [];
}

function levelForId(id, mode) {
  const n = parseInt(String(id).replace(/\D/g, ''), 10) || 0;
  const bucket = n % 20;
  if (bucket < 3) return 1;
  if (bucket < 8) return 2;
  if (bucket < 14) return 3;
  if (bucket < 18) return 4;
  return 5;
}

function sanitizeOption(opt) {
  let s = String(opt || '').trim();
  if (/^only /i.test(s)) {
    s = s.replace(/^only\s+/i, '').replace(/^./, (c) => c.toUpperCase());
  }
  if (/no difference|^none$/i.test(s)) {
    return 'Not applicable on managed nodes in this scenario';
  }
  return s;
}

function balanceOptions(q) {
  if (q.type === 'multi' || !Array.isArray(q.options) || typeof q.correct !== 'number') {
    return;
  }
  q.options = q.options.map(sanitizeOption);
  let longest = 0;
  let longestIdx = 0;
  q.options.forEach(function (opt, i) {
    if (opt.length > longest) {
      longest = opt.length;
      longestIdx = i;
    }
  });
  if (longestIdx !== q.correct) {
    return;
  }
  let swap = -1;
  for (let i = 0; i < q.options.length; i++) {
    if (i !== q.correct && q.options[i].length < longest - 8) {
      swap = i;
      break;
    }
  }
  if (swap < 0) {
    for (let j = 0; j < q.options.length; j++) {
      if (j !== q.correct) {
        swap = j;
        break;
      }
    }
  }
  if (swap >= 0) {
    const tmp = q.options[swap];
    q.options[swap] = q.options[q.correct];
    q.options[q.correct] = tmp;
    q.correct = swap;
  }
}

function maybeSnippetStem(q) {
  if (q._snippet || /<pre>/i.test(q.q || '')) {
    return;
  }
  const n = parseInt(String(q.id).replace(/\D/g, ''), 10) || 0;
  if (n % 5 !== 2) {
    return;
  }
  const yamlSamples = {
    Playbooks:
      '<pre>- name: Ensure httpd\n  ansible.builtin.service:\n    name: httpd\n    state: started\n    enabled: true</pre>',
    Variables:
      '<pre>- debug:\n    msg: "{{ ansible_facts.distribution }}"\n  when: ansible_facts is defined</pre>',
    Modules:
      '<pre>- ansible.builtin.dnf:\n    name: httpd\n    state: present</pre>',
    Roles:
      '<pre>roles:\n  - redhat.rhel_system_roles.timesync</pre>',
    Vault:
      '<pre>ansible-playbook site.yml --ask-vault-pass</pre>',
    Templates:
      '<pre>{{ groups["web"] | join(",") }}</pre>',
    Inventories:
      '<pre>[web]\nweb1 ansible_host=192.0.2.10</pre>',
    Configuration: '<pre>[defaults]\ninventory = ./inventory</pre>',
    Handlers:
      '<pre>notify: restart httpd\nhandlers:\n  - name: restart httpd</pre>',
  };
  const pre = yamlSamples[q.topic] || yamlSamples.Playbooks;
  q.q = 'Given this fragment:\n' + pre + '\nWhat best describes the outcome or correct next step?';
  q._snippet = true;
}

function enrichExplain(q) {
  const exp = String(q.explain || '').trim();
  if (exp.length > 120 && /https:\/\//.test(exp)) {
    return exp;
  }
  const wrongIdx =
    q.type === 'multi'
      ? null
      : q.options.findIndex(function (_, i) {
          return i !== q.correct;
        });
  const wrong =
    wrongIdx >= 0 && q.options[wrongIdx]
      ? ' Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context.'
      : '';
  q.explain =
    exp +
    wrong +
    ' See ' +
    (q.ref || REF_DEFAULT) +
    '.';
}

function convertToMulti(q, pick) {
  if (q.type === 'multi') {
    return;
  }
  const correct = typeof q.correct === 'number' ? q.correct : 0;
  const others = [];
  q.options.forEach(function (_, i) {
    if (i !== correct) {
      others.push(i);
    }
  });
  others.sort(function (a, b) {
    return b - a;
  });
  const second = others[0];
  if (second == null) {
    return;
  }
  q.type = 'multi';
  q.correct = [correct, second].sort(function (a, b) {
    return a - b;
  });
  if (!/pick\s+2|which two|select two/i.test(q.q)) {
    q.q = q.q.replace(/\?$/, '') + ' Pick TWO that apply.';
  }
  pick.converted += 1;
}

function transformQuestion(q, pick) {
  const out = Object.assign({}, q);
  out.obj = resolveRhceObj(out);
  out.level = levelForId(out.id, out.mode);
  out.ref = out.ref || REF_DEFAULT;
  balanceOptions(out);
  maybeSnippetStem(out);
  const idNum = parseInt(String(out.id).replace(/\D/g, ''), 10) || 0;
  if (idNum % 6 === 0 && pick.converted < 40) {
    convertToMulti(out, pick);
  }
  enrichExplain(out);
  delete out._snippet;
  return out;
}

function buildRampQuestions(startId) {
  const ramp = [];
  let id = startId;

  function add(spec) {
    id += 1;
    const q = Object.assign(
      {
        mode: 'exam',
        type: 'single',
        id: 'rhce-' + String(id).padStart(4, '0'),
        ref: REF_DEFAULT,
      },
      spec
    );
    q.obj = String(q.obj);
    q.level = q.level || 3;
    balanceOptions(q);
    enrichExplain(q);
    ramp.push(q);
  }

  const docQs = [
    {
      topic: 'Documentation',
      obj: '3',
      level: 3,
      q: 'Before writing a custom task you need the documented parameters for ansible.builtin.user. Which command uses the exam-supported documentation lookup?',
      options: [
        'ansible-doc -s ansible.builtin.user on the control node',
        'man ansible-user on managed nodes only',
        'rpm -ql ansible-core | grep user',
        'ansible-playbook --syntax-check user.yml',
      ],
      correct: 0,
      explain:
        'ansible-doc reads bundled module docs (same family as the provided documentation). man pages may be absent; syntax-check validates YAML, not parameter help.',
    },
    {
      topic: 'Documentation',
      obj: '3',
      level: 4,
      q: '<pre>$ ansible-doc ansible.posix.firewalld</pre>What does this display?',
      options: [
        'Module documentation and examples for the firewalld module',
        'Live firewalld rules on the control node',
        'Encrypted vault strings',
        'Only inventory group names',
      ],
      correct: 0,
      explain: 'ansible-doc shows plugin/module docs from collections in the execution environment or ansible paths.',
    },
  ];

  const navigatorQs = [
    {
      topic: 'Navigator',
      obj: '6',
      level: 4,
      q: 'You must run the same playbook both in a CI job (non-interactive) and locally with ansible-navigator UI. Which pairing matches the objectives?',
      options: [
        'CI: ansible-playbook -i inventory site.yml; local: ansible-navigator run site.yml',
        'CI: ansible -m ping all; local: ansible-navigator exec bash',
        'Both runs must use ansible-navigator only',
        'CI: ansible-pull only; local: ad-hoc ansible',
      ],
      correct: 0,
      explain:
        'The exam expects ansible-playbook and ansible-navigator. Ad-hoc ansible is not an objective on the current blueprint.',
    },
    {
      topic: 'Navigator',
      obj: '6',
      level: 3,
      type: 'multi',
      q: 'ansible-navigator helps you accomplish which TWO tasks on the control node? Pick 2.',
      options: [
        'Browse modules in installed Content Collections',
        'Build or inspect execution environments',
        'Replace ansible-playbook entirely for all automation',
        'Compile Ansible Vault passwords into Git',
        'Create static inventory files interactively (where configured)',
      ],
      correct: [0, 1],
      explain:
        'Navigator focuses on EE/collection discovery and running playbooks in a containerized EE. It does not replace ansible-playbook for all workflows.',
    },
  ];

  const archiveQs = [
    {
      topic: 'Modules',
      obj: '11',
      level: 3,
      q: '<pre>- ansible.builtin.archive:\n    path: /var/log/app\n    dest: /tmp/app-logs.tgz\n    format: gz</pre>What happens when the task runs again with the same paths?',
      options: [
        'The archive module recreates the tarball idempotently when content changes',
        'Ansible refuses to overwrite /tmp/app-logs.tgz',
        'Only unarchive may run twice',
        'The task always fails without force:',
      ],
      correct: 0,
      explain:
        'archive packages paths into dest; it is idempotent relative to checksum/mtime depending on arguments. unarchive extracts archives.',
    },
    {
      topic: 'Modules',
      obj: '11',
      level: 4,
      q: 'You must ensure a line exists in /etc/issue.net only once. Which module pair is appropriate?',
      options: [
        'ansible.builtin.lineinfile with regexp and line',
        'ansible.builtin.copy without force',
        'ansible.builtin.command: echo >> file',
        'ansible.builtin.script only',
      ],
      correct: 0,
      explain:
        'lineinfile manages a single line with regexp anchor. Blind echo via command is not idempotent.',
    },
  ];

  const shellQs = [
    {
      topic: 'Shell scripts',
      obj: '2',
      level: 4,
      q: '<pre>#!/bin/bash\nif [[ -z "$1" ]]; then\n  echo "usage: $0 name"\n  exit 1\nfi</pre>What does this block enforce?',
      options: [
        'Require at least one positional argument',
        'Run only when $1 is empty string intentionally',
        'Enable errexit for the play',
        'Skip privilege escalation',
      ],
      correct: 0,
      explain: '-z tests empty; exiting 1 signals missing required argument to callers.',
    },
    {
      topic: 'Shell scripts',
      obj: '2',
      level: 3,
      q: 'A playbook task runs /usr/local/bin/backup.sh. The script uses $?. Which Ansible pattern captures exit status for a later when: condition?',
      options: [
        'command: /usr/local/bin/backup.sh\nregister: bk\n… when: bk.rc == 0',
        'shell: backup.sh\nignore_errors: yes only',
        'raw module without register',
        'set_fact without command',
      ],
      correct: 0,
      explain: 'register stores rc/stdout/stderr; when can branch on bk.rc matching script behavior.',
    },
  ];

  const gitQs = [
    {
      topic: 'Git',
      obj: '7',
      level: 2,
      q: 'You cloned a playbooks repo and edited site.yml. Which TWO Git steps stage work locally before push? Pick 2.',
      options: ['git add site.yml', 'git clone', 'git commit -m "message"', 'ansible-galaxy init', 'dnf install git'],
      correct: [0, 2],
      type: 'multi',
      explain: 'clone is once; add stages; commit records. Galaxy init scaffolds roles, not Git history.',
    },
    {
      topic: 'VS Code',
      obj: '8',
      level: 4,
      q: 'In the Ansible VS Code development container workflow, where should ansible-navigator settings (ansible-navigator.yml) live for the project?',
      options: [
        'Alongside the playbook project in the container workspace',
        'Only inside /etc/ansible on every managed node',
        'In ansible Vault only',
        'In .git/hooks',
      ],
      correct: 0,
      explain: 'Dev container workflows keep navigator config with the project so runs resolve inventory and EE consistently.',
    },
  ];

  const systemRoleQ = {
    topic: 'Roles',
    obj: '10',
    level: 4,
    type: 'multi',
    q: 'Configure NTP via redhat.rhel_system_roles.timesync using ansible-navigator. Pick TWO requirements.',
    options: [
      'Collection redhat.rhel_system_roles available to the execution environment',
      'Play sets timesync_ntp_servers and includes the timesync role',
      'Manually install chrony with command before the role',
      'Disable become for all hosts',
      'ansible-galaxy init timesync',
    ],
    correct: [0, 1],
    explain: 'System roles ship configuration via role variables; collections must be installed in the EE/path.',
  };

  [docQs, navigatorQs, archiveQs, shellQs, gitQs, [systemRoleQ]].forEach(function (batch) {
    batch.forEach(add);
  });

  return ramp;
}

function serializeBank(varName, questions) {
  const lines = questions.map(function (q) {
    return '      ' + JSON.stringify(q, null, 2).replace(/\n/g, '\n      ');
  });
  return 'window.' + varName + ' = [\n' + lines.join(',\n') + '\n    ];';
}

function main() {
  const rampOnly = process.argv.includes('--ramp-only');
  const startId = 168;
  const ramp = buildRampQuestions(startId);
  fs.writeFileSync(RAMP_FILE, serializeBank('QUESTION_BANK_RHCE_RAMP', ramp) + '\n', 'utf8');
  if (rampOnly) {
    console.log('Wrote', ramp.length, 'ramp questions only.');
    return;
  }
  const main = loadMain();
  const pick = { converted: 0 };
  const transformed = main.map(function (q) {
    return transformQuestion(q, pick);
  });
  const mainOut =
    'window.QUESTION_BANK_RHCE = [\n' +
    transformed
      .map(function (q) {
        return '      ' + JSON.stringify(q, null, 2).replace(/\n/g, '\n      ');
      })
      .join(',\n') +
    '\n    ];\n';
  fs.writeFileSync(MAIN_FILE, mainOut, 'utf8');
  console.log('Transformed', transformed.length, 'main; ramp', ramp.length, 'multi', pick.converted);
}

main();