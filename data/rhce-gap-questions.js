window.QUESTION_BANK_RHCE_GAP = [
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0301",
        "obj": "2",
        "level": 3,
        "topic": "Shell scripts",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>#!/bin/bash\necho $?</pre>After a failed command, what does $? hold?",
        "options": [
          "Last exit status",
          "PID of ansible-playbook",
          "Inventory group name",
          "Vault password"
        ],
        "correct": 0,
        "explain": "POSIX shells set $? to the last command exit code. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0302",
        "obj": "6",
        "level": 3,
        "topic": "Navigator",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "CI needs non-interactive runs; developers use EE locally. Best pair?",
        "options": [
          "ansible-playbook in CI; ansible-navigator run locally",
          "ansible -m ping for every task",
          "ansible-pull mandatory",
          "Skip ansible-playbook entirely"
        ],
        "correct": 0,
        "explain": "Both ansible-playbook and ansible-navigator are in scope. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0303",
        "obj": "7",
        "level": 3,
        "topic": "Git",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "After clone, you create site.yml. Next step before push?",
        "options": [
          "git add and git commit",
          "ansible-galaxy delete",
          "dnf remove git",
          "ansible-vault decrypt all"
        ],
        "correct": 0,
        "explain": "Basic Git workflow includes add/commit. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0304",
        "obj": "8",
        "level": 3,
        "topic": "VS Code",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "Ansible VS Code dev container provides:",
        "options": [
          "Consistent EE/tools for playbook authoring",
          "Passwordless root on exam without become",
          "Replacement for inventory files",
          "ansible -m for all changes"
        ],
        "correct": 0,
        "explain": "Dev containers standardize tooling for authoring and navigator runs. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0305",
        "obj": "5",
        "level": 3,
        "topic": "Managed nodes",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "Passwordless SSH from control to managed nodes typically uses:",
        "options": [
          "Public key in authorized_keys",
          "Storing private keys in Git",
          "ansible -m ping without keys",
          "Editing /etc/passwd on control"
        ],
        "correct": 0,
        "explain": "Configure SSH keys on managed nodes per objectives. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0306",
        "obj": "1",
        "level": 3,
        "topic": "RHCSA automation",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "Automate persistent mount via Ansible on RHEL 10:",
        "options": [
          "ansible.builtin.mount module with fstab",
          "command: mount without fstab",
          "ansible.builtin.debug tasks",
          "cron entries without mount"
        ],
        "correct": 0,
        "explain": "RHCSA tasks automated via mount module for persistence. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0307",
        "obj": "9",
        "level": 3,
        "topic": "Playbooks",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>- ansible.builtin.dnf:\n    name: \"{{ item }}\"\n  loop: \"{{ pkgs }}\"\n  when: ansible_os_family == \"RedHat\"</pre>pkgs undefined on RedHat — result?",
        "options": [
          "Task fails: undefined variable",
          "Skipped silently",
          "Installs zero packages as ok",
          "Prompts for pkgs"
        ],
        "correct": 0,
        "explain": "when true evaluates loop against undefined pkgs. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "multi",
        "id": "rhce-0308",
        "obj": "10",
        "level": 3,
        "topic": "Roles",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "Use redhat.rhel_system_roles.timesync via ansible-navigator. Pick TWO.",
        "options": [
          "Collection available in EE",
          "Play sets timesync_ntp_servers",
          "Disable become globally",
          "ansible-galaxy init timesync"
        ],
        "correct": [
          0,
          1
        ],
        "explain": "System role needs collection + variables. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0309",
        "obj": "11",
        "level": 3,
        "topic": "Archiving",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>- ansible.builtin.archive:\n    path: /var/log/app\n    dest: /tmp/app.tgz</pre>Purpose?",
        "options": [
          "Create compressed archive at dest",
          "Extract tarball only",
          "Encrypt vault",
          "List inventory"
        ],
        "correct": 0,
        "explain": "archive packages path into dest archive. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0310",
        "obj": "12",
        "level": 3,
        "topic": "Vault",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible-vault encrypt group_vars/prod/secrets.yml</pre>",
        "options": [
          "Encrypt sensitive group variables",
          "Delete inventory",
          "Disable playbook parsing",
          "Create SSH keys"
        ],
        "correct": 0,
        "explain": "Vault encrypts secrets for playbooks. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0311",
        "obj": "3",
        "level": 3,
        "topic": "ansible-doc",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible-doc ansible.builtin.copy</pre>",
        "options": [
          "Show copy module docs and options",
          "Run copy on all hosts",
          "List ad-hoc commands only",
          "Open VS Code"
        ],
        "correct": 0,
        "explain": "ansible-doc is the exam documentation lookup. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0312",
        "obj": "6",
        "level": 3,
        "topic": "Playbook vs navigator",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "Same playbook; ops wants TTY UI. Command?",
        "options": [
          "ansible-navigator run site.yml",
          "ansible -m ping all",
          "ansible-pull",
          "ansible-console only"
        ],
        "correct": 0,
        "explain": "Navigator provides interactive EE UI; ansible-playbook is non-interactive. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0313",
        "obj": "8",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible-navigator.yml in repo root</pre>Ramp item 12: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0314",
        "obj": "8",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>Push commits from dev container</pre>Ramp item 13: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0315",
        "obj": "2",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>if [[ ! -e $1 ]]; then exit 2; fi</pre>Ramp item 14: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0316",
        "obj": "2",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>for f in *.yml; do echo $f; done</pre>Ramp item 15: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0317",
        "obj": "11",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible.builtin.unarchive src=app.tgz</pre>Ramp item 16: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0318",
        "obj": "11",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible.builtin.copy content=</pre>Ramp item 17: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0319",
        "obj": "11",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible.builtin.file state=directory</pre>Ramp item 18: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0320",
        "obj": "12",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible.builtin.template src=nginx.conf.j2</pre>Ramp item 19: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0321",
        "obj": "1",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible.builtin.firewalld service=https</pre>Ramp item 20: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0322",
        "obj": "1",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible.posix.mount path=/mnt/nfs</pre>Ramp item 21: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0323",
        "obj": "5",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible.builtin.authorized_key user=ansible</pre>Ramp item 22: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0324",
        "obj": "5",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>become_method: sudo</pre>Ramp item 23: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0325",
        "obj": "4",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible.cfg inventory=./hosts</pre>Ramp item 24: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0326",
        "obj": "4",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>[webservers] in static inventory</pre>Ramp item 25: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0327",
        "obj": "9",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>block/rescue/always in play</pre>Ramp item 26: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0328",
        "obj": "9",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>register: result and when: result.rc</pre>Ramp item 27: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0329",
        "obj": "10",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible-galaxy collection install</pre>Ramp item 28: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0330",
        "obj": "10",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>roles path in ansible.cfg</pre>Ramp item 29: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0331",
        "obj": "3",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible-doc ansible.builtin.user</pre>Ramp item 30: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0332",
        "obj": "3",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible-doc ansible.posix.selinux</pre>Ramp item 31: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0333",
        "obj": "6",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible-playbook --syntax-check site.yml</pre>Ramp item 32: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0334",
        "obj": "6",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible-navigator collections list</pre>Ramp item 33: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0335",
        "obj": "7",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>git status after editing roles/</pre>Ramp item 34: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0336",
        "obj": "7",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>git commit -m \"Add firewall play\"</pre>Ramp item 35: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0337",
        "obj": "8",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible-navigator.yml in repo root</pre>Ramp item 36: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0338",
        "obj": "8",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>Push commits from dev container</pre>Ramp item 37: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0339",
        "obj": "2",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>if [[ ! -e $1 ]]; then exit 2; fi</pre>Ramp item 38: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0340",
        "obj": "2",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>for f in *.yml; do echo $f; done</pre>Ramp item 39: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0341",
        "obj": "11",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible.builtin.unarchive src=app.tgz</pre>Ramp item 40: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0342",
        "obj": "11",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible.builtin.copy content=</pre>Ramp item 41: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0343",
        "obj": "11",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible.builtin.file state=directory</pre>Ramp item 42: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0344",
        "obj": "12",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible.builtin.template src=nginx.conf.j2</pre>Ramp item 43: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0345",
        "obj": "1",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible.builtin.firewalld service=https</pre>Ramp item 44: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0346",
        "obj": "1",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible.posix.mount path=/mnt/nfs</pre>Ramp item 45: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0347",
        "obj": "5",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible.builtin.authorized_key user=ansible</pre>Ramp item 46: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0348",
        "obj": "5",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>become_method: sudo</pre>Ramp item 47: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0349",
        "obj": "4",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>ansible.cfg inventory=./hosts</pre>Ramp item 48: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0350",
        "obj": "4",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>[webservers] in static inventory</pre>Ramp item 49: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0351",
        "obj": "9",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>block/rescue/always in play</pre>Ramp item 50: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      },
      {
        "mode": "exam",
        "type": "single",
        "id": "rhce-0352",
        "obj": "9",
        "level": 3,
        "topic": "Ramp",
        "ref": "https://docs.ansible.com/ansible/latest/",
        "q": "<pre>register: result and when: result.rc</pre>Ramp item 51: what aligns with EX294 objectives?",
        "options": [
          "Supports playbook-based automation with documented modules",
          "Uses ansible -m shell for every configuration step",
          "Avoids privilege escalation on managed nodes",
          "Skips inventory and ansible.cfg entirely"
        ],
        "correct": 0,
        "explain": "Current EX294 objectives center playbooks, navigator, and roles. See https://docs.ansible.com/ansible/latest/"
      }
    ];
