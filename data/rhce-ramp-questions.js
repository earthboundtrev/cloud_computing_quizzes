window.QUESTION_BANK_RHCE_RAMP = [
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0169",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "topic": "Documentation",
        "obj": "3",
        "level": 3,
        "q": "Before writing a custom task you need the documented parameters for ansible.builtin.user. Which command uses the exam-supported documentation lookup?",
        "options": [
          "man ansible-user on managed nodes only — applies on control nodes only, not managed hosts",
          "ansible-doc -s ansible.builtin.user on the control node",
          "rpm -ql ansible-core | grep user — confuses ansible-navigator with ad-hoc ansible",
          "ansible-playbook --syntax-check user.yml — skips privilege escalation become on remote tasks"
        ],
        "correct": 1,
        "explain": "ansible-doc reads bundled module docs (same family as the provided documentation). man pages may be absent; syntax-check validates YAML, not parameter help. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/."
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0170",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "topic": "Documentation",
        "obj": "3",
        "level": 4,
        "q": "<pre>$ ansible-doc ansible.posix.firewalld</pre>What does this display?",
        "options": [
          "Live firewalld rules on the control node — confuses ansible-navigator with ad-hoc ansible",
          "Module documentation and examples for the firewalld module",
          "Encrypted vault strings — skips privilege escalation become on remote tasks",
          "Inventory group names — breaks idempotency if the task is re-run"
        ],
        "correct": 1,
        "explain": "ansible-doc shows plugin/module docs from collections in the execution environment or ansible paths. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/."
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0171",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "topic": "Navigator",
        "obj": "6",
        "level": 4,
        "q": "You must run the same playbook both in a CI job (non-interactive) and locally with ansible-navigator UI. Which pairing matches the objectives?",
        "options": [
          "CI: ansible -m ping all; local: ansible-navigator exec bash — skips privilege escalation become on remote tasks",
          "CI: ansible-playbook -i inventory site.yml; local: ansible-navigator run site.yml",
          "Both runs must use ansible-navigator only — breaks idempotency if the task is re-run",
          "CI: ansible-pull only; local: ad-hoc ansible — applies on control nodes only, not managed hosts"
        ],
        "correct": 1,
        "explain": "The exam expects ansible-playbook and ansible-navigator. Ad-hoc ansible is not an objective on the current blueprint. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/."
      },
      {
        "mode": "exam",
        "type": "multi",
        "id": "rhce-0172",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "topic": "Navigator",
        "obj": "6",
        "level": 3,
        "q": "ansible-navigator helps you accomplish which TWO tasks on the control node? Pick 2.",
        "options": [
          "Browse modules in installed Content Collections",
          "Build or inspect execution environments",
          "Replace ansible-playbook entirely for all automation",
          "Compile Ansible Vault passwords into Git",
          "Create static inventory files interactively (where configured)"
        ],
        "correct": [
          0,
          1
        ],
        "explain": "Navigator focuses on EE/collection discovery and running playbooks in a containerized EE. It does not replace ansible-playbook for all workflows. See https://docs.ansible.com/ansible/latest/."
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0173",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "topic": "Modules",
        "obj": "11",
        "level": 3,
        "q": "<pre>- ansible.builtin.archive:\n    path: /var/log/app\n    dest: /tmp/app-logs.tgz\n    format: gz</pre>What happens when the task runs again with the same paths?",
        "options": [
          "Ansible refuses to overwrite /tmp/app-logs.tgz — applies on control nodes only, not managed hosts",
          "The archive module recreates the tarball idempotently when content changes",
          "Unarchive may run twice — confuses ansible-navigator with ad-hoc ansible",
          "The task always fails without force: — skips privilege escalation become on remote tasks"
        ],
        "correct": 1,
        "explain": "archive packages paths into dest; it is idempotent relative to checksum/mtime depending on arguments. unarchive extracts archives. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/."
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0174",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "topic": "Modules",
        "obj": "11",
        "level": 4,
        "q": "You must ensure a line exists in /etc/issue.net only once. Which module pair is appropriate?",
        "options": [
          "ansible.builtin.copy without force — confuses ansible-navigator with ad-hoc ansible",
          "ansible.builtin.lineinfile with regexp and line",
          "ansible.builtin.command: echo >> file — skips privilege escalation become on remote tasks",
          "ansible.builtin.script only — breaks idempotency if the task is re-run"
        ],
        "correct": 1,
        "explain": "lineinfile manages a single line with regexp anchor. Blind echo via command is not idempotent. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/."
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0175",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "topic": "Shell scripts",
        "obj": "2",
        "level": 4,
        "q": "<pre>#!/bin/bash\nif [[ -z \"$1\" ]]; then\n  echo \"usage: $0 name\"\n  exit 1\nfi</pre>What does this block enforce?",
        "options": [
          "Require at least one positional argument",
          "Run only when $1 is empty string intentionally",
          "Enable errexit for the play",
          "Skip privilege escalation"
        ],
        "correct": 0,
        "explain": "-z tests empty; exiting 1 signals missing required argument to callers. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/."
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0176",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "topic": "Shell scripts",
        "obj": "2",
        "level": 3,
        "q": "A playbook task runs /usr/local/bin/backup.sh. The script uses $?. Which Ansible pattern captures exit status for a later when: condition?",
        "options": [
          "shell: backup.sh\nignore_errors: yes only — breaks idempotency if the task is re-run",
          "command: /usr/local/bin/backup.sh\nregister: bk\n… when: bk.rc == 0",
          "raw module without register — applies on control nodes only, not managed hosts",
          "set_fact without command — confuses ansible-navigator with ad-hoc ansible"
        ],
        "correct": 1,
        "explain": "register stores rc/stdout/stderr; when can branch on bk.rc matching script behavior. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/."
      },
      {
        "mode": "exam",
        "type": "multi",
        "id": "rhce-0177",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "topic": "Git",
        "obj": "7",
        "level": 2,
        "q": "You cloned a playbooks repo and edited site.yml. Which TWO Git steps stage work locally before push? Pick 2.",
        "options": [
          "git add site.yml",
          "git clone",
          "git commit -m \"message\"",
          "ansible-galaxy init",
          "dnf install git"
        ],
        "correct": [
          0,
          2
        ],
        "explain": "clone is once; add stages; commit records. Galaxy init scaffolds roles, not Git history. See https://docs.ansible.com/ansible/latest/."
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0178",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "topic": "VS Code",
        "obj": "8",
        "level": 4,
        "q": "In the Ansible VS Code development container workflow, where should ansible-navigator settings (ansible-navigator.yml) live for the project?",
        "options": [
          "Inside /etc/ansible on every managed node — confuses ansible-navigator with ad-hoc ansible",
          "Alongside the playbook project in the container workspace",
          "In ansible Vault only — skips privilege escalation become on remote tasks",
          "In .git/hooks — breaks idempotency if the task is re-run"
        ],
        "correct": 1,
        "explain": "Dev container workflows keep navigator config with the project so runs resolve inventory and EE consistently. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/."
      },
      {
        "mode": "exam",
        "type": "multi",
        "id": "rhce-0179",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "topic": "Roles",
        "obj": "10",
        "level": 4,
        "q": "Configure NTP via redhat.rhel_system_roles.timesync using ansible-navigator. Pick TWO requirements.",
        "options": [
          "Collection redhat.rhel_system_roles available to the execution environment",
          "Play sets timesync_ntp_servers and includes the timesync role",
          "Manually install chrony with command before the role",
          "Disable become for all hosts",
          "ansible-galaxy init timesync"
        ],
        "correct": [
          0,
          1
        ],
        "explain": "System roles ship configuration via role variables; collections must be installed in the EE/path. See https://docs.ansible.com/ansible/latest/."
      }
    ];
