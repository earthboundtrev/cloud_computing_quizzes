window.QUESTION_BANK_RHCE = [
        {
          "obj": "1",
          "id": "rhce-0001",
          "mode": "comparison",
          "topic": "Inventories",
          "q": "An Ansible inventory file defines:",
          "options": [
            "Hosts and groups of hosts to manage",
            "Variables — applies on control nodes only, not managed hosts",
            "Playbooks only — confuses ansible-navigator with ad-hoc ansible",
            "Roles only — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "Inventory = list of hosts and groups; where playbooks run. Static or dynamic. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "7",
          "id": "rhce-0002",
          "mode": "exam",
          "topic": "Inventories",
          "q": "Playbook snippet (rhce-0002):\n<pre>[web]\nweb1 ansible_host=192.0.2.10</pre>\nWhich answer fits this scenario?",
          "options": [
            "[groupname] section header",
            "group: hosts syntax",
            "YAML lists",
            "JSON only"
          ],
          "correct": 1,
          "explain": "[webservers] or [webservers:children] for nested. host1 ansible_host=192.168.1.10 Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "1",
          "id": "rhce-0003",
          "mode": "comparison",
          "topic": "Modules",
          "q": "To install a package on managed nodes, which module?",
          "options": [
            "dnf or yum",
            "shell — skips privilege escalation become on remote tasks",
            "command — breaks idempotency if the task is re-run",
            "copy — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "dnf (RHEL 8/9) or yum (RHEL 7). command/shell avoid idempotency. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "2",
          "id": "rhce-0004",
          "mode": "comparison",
          "topic": "Modules",
          "q": "To ensure a service is started and enabled at boot:",
          "options": [
            "command: systemctl start service",
            "service or systemd module",
            "shell only",
            "cron"
          ],
          "correct": 1,
          "explain": "ansible.builtin.service or ansible.posix.systemd - name, state: started, enabled: yes Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "5",
          "id": "rhce-0005",
          "mode": "comparison",
          "topic": "Modules",
          "q": "To configure firewall rules with firewalld:",
          "options": [
            "ansible.posix.firewalld module",
            "command: firewall-cmd — applies on control nodes only, not managed hosts",
            "copy only — confuses ansible-navigator with ad-hoc ansible",
            "lineinfile only — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "ansible.posix.firewalld - service, port, zone. Idempotent. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "6",
          "id": "rhce-0006",
          "mode": "comparison",
          "topic": "Modules",
          "q": "To deploy a file from control node to managed nodes: Pick TWO that apply.",
          "options": [
            "copy or template module",
            "template only",
            "fetch",
            "get_url"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "copy = static file. template = Jinja2 templated file. fetch = pull from remote. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "7",
          "id": "rhce-0007",
          "mode": "comparison",
          "topic": "Modules",
          "q": "Playbook snippet (rhce-0007):\n<pre>- ansible.builtin.dnf:\n    name: httpd\n    state: present</pre>\nWhich answer fits this scenario?",
          "options": [
            "command: useradd",
            "shell only",
            "user and group modules",
            "copy only"
          ],
          "correct": [
            0,
            2
          ],
          "explain": "ansible.builtin.user, ansible.builtin.group - idempotent, state present/absent Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "8",
          "id": "rhce-0008",
          "mode": "comparison",
          "topic": "Modules",
          "q": "To create an archive (tar, zip):",
          "options": [
            "archive module",
            "command: tar",
            "unarchive only",
            "copy only"
          ],
          "correct": 0,
          "explain": "ansible.builtin.archive - create. unarchive - extract. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "1",
          "id": "rhce-0009",
          "mode": "comparison",
          "topic": "Modules",
          "q": "To schedule a cron job:",
          "options": [
            "command: crontab -e",
            "cron module",
            "at module only",
            "lineinfile only"
          ],
          "correct": 1,
          "explain": "ansible.builtin.cron - name, minute, hour, job. Idempotent. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "2",
          "id": "rhce-0010",
          "mode": "comparison",
          "topic": "Modules",
          "q": "To set SELinux context on a file:",
          "options": [
            "sefcontext + file module or sefcontext",
            "command: chcon — confuses ansible-navigator with ad-hoc ansible",
            "selinux module (policy) — skips privilege escalation become on remote tasks",
            "copy only — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "sefcontext for persistent. file module with setype. Or selinux module for policy. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "3",
          "id": "rhce-0011",
          "mode": "comparison",
          "topic": "Variables",
          "q": "Review output context (rhce-0011):\n<pre>- debug: var=ansible_facts</pre>\nAnsible facts are:",
          "options": [
            "Gathered automatically (hostvars, ansible_distribution, etc.)",
            "Custom variables — skips privilege escalation become on remote tasks",
            "Manual only — breaks idempotency if the task is re-run",
            "No facts — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "Facts = gather_facts: yes; ansible_* vars (hostname, IP, distro). setup module. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "3",
          "id": "rhce-0012",
          "mode": "exam",
          "topic": "Variables",
          "q": "Playbook snippet (rhce-0012):\n<pre>- debug:\n    msg: \"{{ ansible_facts.distribution }}\"\n  when: ansible_facts is defined</pre>\nWhich answer fits this scenario?",
          "options": [
            "set_fact with command module and register",
            "Register",
            "vars: only",
            "include_vars only"
          ],
          "correct": [
            1,
            3
          ],
          "explain": "- command: cmd\n  register: result\n- set_fact: myvar: \"{{ result.stdout }}\" See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "3",
          "id": "rhce-0013",
          "mode": "exam",
          "topic": "Variables",
          "q": "Conditional execution uses:",
          "options": [
            "If/else in YAML",
            "when: condition",
            "always",
            "never"
          ],
          "correct": 1,
          "explain": "when: ansible_os_family == 'RedHat' - run task only if true. when: variable is defined Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "10",
          "id": "rhce-0014",
          "mode": "comparison",
          "topic": "Roles",
          "q": "Ansible roles provide: Pick TWO.",
          "options": [
            "Reusable structure (tasks, handlers, vars, templates)",
            "Variables",
            "No structure",
            "Playbooks only"
          ],
          "correct": [
            0,
            1
          ],
          "explain": "Role = tasks/, handlers/, vars/, defaults/, templates/, files/ - reusable. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "8",
          "id": "rhce-0015",
          "mode": "exam",
          "topic": "Roles",
          "q": "To use a role in a playbook:",
          "options": [
            "roles: - role_name or role: role_name",
            "include: role — skips privilege escalation become on remote tasks",
            "import_role only — breaks idempotency if the task is re-run",
            "No roles — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "roles: - myrole. Or role: myrole. Pre_tasks, roles, post_tasks. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "6",
          "id": "rhce-0016",
          "mode": "comparison",
          "topic": "Roles",
          "q": "Ansible Content Collections provide:",
          "options": [
            "Modules, roles, plugins (namespaced, e.g., ansible.posix)",
            "Playbooks — breaks idempotency if the task is re-run",
            "No modules — applies on control nodes only, not managed hosts",
            "Inventory — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "Collections = ansible.posix, ansible.utils; modules, roles. ansible-galaxy collection install Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "6",
          "id": "rhce-0017",
          "mode": "comparison",
          "topic": "Vault",
          "q": "Playbook snippet (rhce-0017):\n<pre>ansible-playbook site.yml --ask-vault-pass</pre>\nWhich answer fits this scenario?",
          "options": [
            "Encrypt sensitive data (vars, files)",
            "Store playbooks only — applies on control nodes only, not managed hosts",
            "No encryption — confuses ansible-navigator with ad-hoc ansible",
            "Inventory — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "ansible-vault encrypt file. --ask-vault-pass or vault password file. Encrypt vars, files. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "5",
          "id": "rhce-0018",
          "mode": "exam",
          "topic": "Vault",
          "q": "To run a playbook with vault-encrypted vars, you need: Pick TWO that apply.",
          "options": [
            "--ask-vault-pass or ANSIBLE_VAULT_PASSWORD_FILE",
            "No password",
            "-e",
            "No vault"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "ansible-playbook -i inv play.yml --ask-vault-pass. Or env/file for automation. See https://docs.ansible.com/ansible/latest/.",
          "level": 5,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "1",
          "id": "rhce-0019",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "A play in Ansible contains:",
          "options": [
            "hosts, tasks, and optionally vars, roles",
            "Hosts — skips privilege escalation become on remote tasks",
            "Tasks — breaks idempotency if the task is re-run",
            "Roles — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "Play = hosts: webservers, tasks: [...], vars: {...}, roles: [...] Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 5,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "2",
          "id": "rhce-0020",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "To handle task failure (e.g., ignore or fail):",
          "options": [
            "ignore_errors: yes or failed_when",
            "No handling — breaks idempotency if the task is re-run",
            "always — applies on control nodes only, not managed hosts",
            "never — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "ignore_errors: yes - continue. failed_when: condition - fail if true. rescue for blocks. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "6",
          "id": "rhce-0021",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "To run a playbook with ansible-navigator: Pick TWO.",
          "options": [
            "ansible-navigator run play.yml",
            "ansible-playbook only",
            "ansible only",
            "No navigator"
          ],
          "correct": [
            0,
            1
          ],
          "explain": "ansible-navigator run play.yml. Uses execution environment (container). Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "1",
          "id": "rhce-0022",
          "mode": "comparison",
          "topic": "Configuration",
          "q": "Playbook snippet (rhce-0022):\n<pre>[defaults]\ninventory = ./inventory</pre>\nWhich answer fits this scenario?",
          "options": [
            "inventory, remote_user, become, etc.",
            "Inventory path — confuses ansible-navigator with ad-hoc ansible",
            "No config — skips privilege escalation become on remote tasks",
            "Roles path — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "[defaults] inventory, remote_user, become, host_key_checking. [privilege_escalation] Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "5",
          "id": "rhce-0023",
          "mode": "exam",
          "topic": "Configuration",
          "q": "To run tasks as root on managed nodes:",
          "options": [
            "become: yes (privilege escalation)",
            "remote_user: root only — skips privilege escalation become on remote tasks",
            "No escalation — breaks idempotency if the task is re-run",
            "su only — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "become: yes, become_user: root. Uses sudo by default. become_method: su if needed. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "7",
          "id": "rhce-0024",
          "mode": "comparison",
          "topic": "Templates",
          "q": "The template module uses: Pick TWO that apply.",
          "options": [
            "Jinja2 templating ({{ var }}, {% for %})",
            "Plain text only",
            "No variables",
            "JSON only"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "template module - src .j2, dest. Jinja2: {{ var }}, {% for %}, {% if %} See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "5",
          "id": "rhce-0025",
          "mode": "exam",
          "topic": "Modules",
          "q": "To modify a specific line in a file:",
          "options": [
            "lineinfile or blockinfile module",
            "copy only — applies on control nodes only, not managed hosts",
            "template only — confuses ansible-navigator with ad-hoc ansible",
            "replace only — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "lineinfile - one line. blockinfile - block. replace - regex. Idempotent. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "6",
          "id": "rhce-0026",
          "mode": "exam",
          "topic": "Modules",
          "q": "To create a directory with specific permissions:",
          "options": [
            "file module with state: directory",
            "command: mkdir — confuses ansible-navigator with ad-hoc ansible",
            "copy only — skips privilege escalation become on remote tasks",
            "template only — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "file: path: /path, state: directory, mode: '0755'. Idempotent. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "7",
          "id": "rhce-0027",
          "mode": "exam",
          "topic": "Modules",
          "q": "Playbook snippet (rhce-0027):\n<pre>- ansible.builtin.dnf:\n    name: httpd\n    state: present</pre>\nWhich answer fits this scenario?",
          "options": [
            "community.general.lvol or lvg modules",
            "command: lvcreate only — skips privilege escalation become on remote tasks",
            "No LVM — breaks idempotency if the task is re-run",
            "copy only — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "community.general.lvol, community.general.lvg. Or command/shell for custom. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "5",
          "id": "rhce-0028",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "Loops in Ansible use:",
          "options": [
            "for loop in YAML only",
            "loop: or with_items",
            "No loops",
            "Include"
          ],
          "correct": 1,
          "explain": "loop: [a, b, c] or with_items. loop: \"{{ list }}\". item in loop. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "7",
          "id": "rhce-0029",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "Handlers are used to:",
          "options": [
            "Run once at end of play when notified",
            "Run before tasks — applies on control nodes only, not managed hosts",
            "Run always — confuses ansible-navigator with ad-hoc ansible",
            "No handlers — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "handlers: - name: restart httpd, notify: restart httpd. Run when notified, once per play. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "7",
          "id": "rhce-0030",
          "mode": "comparison",
          "topic": "Configuration",
          "q": "To configure managed nodes for Ansible, you typically: Pick TWO that apply.",
          "options": [
            "Use SSH keys + optionally privilege escalation",
            "Store passwords in playbook",
            "Telnet only",
            "No SSH"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "SSH key-based auth. ansible_user, ansible_ssh_private_key_file. become for sudo. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "8",
          "id": "rhce-0031",
          "mode": "exam",
          "topic": "Inventories",
          "q": "To define host-specific variables in inventory:",
          "options": [
            "hostvars or inline: host ansible_user=root",
            "In playbook — skips privilege escalation become on remote tasks",
            "No host vars — breaks idempotency if the task is re-run",
            "In roles — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "host ansible_user=admin ansible_host=10.0.0.1. Or host_vars/hostname.yml Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "8",
          "id": "rhce-0032",
          "mode": "exam",
          "topic": "Modules",
          "q": "Playbook snippet (rhce-0032):\n<pre>- ansible.builtin.dnf:\n    name: httpd\n    state: present</pre>\nWhich answer fits this scenario?",
          "options": [
            "community.general.parted + filesystem modules",
            "command: fdisk only — breaks idempotency if the task is re-run",
            "No disk management — applies on control nodes only, not managed hosts",
            "copy only — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "community.general.parted for partitions. filesystem module for mkfs. Or command for custom. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "8",
          "id": "rhce-0033",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "Review output context (rhce-0033):\n<pre>- ansible.builtin.user: name=svc</pre>\nTo run tasks only on RHEL hosts:",
          "options": [
            "when: ansible_os_family == 'RedHat'",
            "No condition — applies on control nodes only, not managed hosts",
            "always — confuses ansible-navigator with ad-hoc ansible",
            "Never — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "when: ansible_os_family == 'RedHat'. Or ansible_distribution_major_version == '9' Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "3",
          "id": "rhce-0034",
          "mode": "comparison",
          "topic": "Roles",
          "q": "Role default variables are in:",
          "options": [
            "tasks/main.yml",
            "defaults/main.yml",
            "vars/main.yml only",
            "handlers only"
          ],
          "correct": 1,
          "explain": "defaults/main.yml - lowest precedence; overridable. vars/main.yml - higher. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "12",
          "id": "rhce-0035",
          "mode": "exam",
          "topic": "Templates",
          "q": "In a Jinja2 template, to iterate over a list:",
          "options": [
            "{% for item in list %}...{% endfor %}",
            "No iteration — skips privilege escalation become on remote tasks",
            "{{ for }} — breaks idempotency if the task is re-run",
            "If — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "{% for item in list %} {{ item }} {% endfor %}. Also {% if %}, {{ var }} Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "10",
          "id": "rhce-0036",
          "mode": "exam",
          "topic": "Modules",
          "q": "The parted module (community.general) can: Pick TWO that apply.",
          "options": [
            "Create partitions, set partition type",
            "Read",
            "No partitioning",
            "Format only"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "community.general.parted - device, number, state, part_type. Creates/manages partitions. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "1",
          "id": "rhce-0037",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "Playbook snippet (rhce-0037):\n<pre>- name: Ensure httpd\n  ansible.builtin.service:\n    name: httpd\n    state: started\n    enabled: true</pre>\nWhich answer fits this scenario?",
          "options": [
            "Use declarative modules (dnf, file, service) instead of command when possible",
            "Use command/shell for all tasks — applies on control nodes only, not managed hosts",
            "No idempotency — confuses ansible-navigator with ad-hoc ansible",
            "Always run twice — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "Declarative modules = state present/absent; idempotent. command/shell often not. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "6",
          "id": "rhce-0038",
          "mode": "comparison",
          "topic": "Configuration",
          "q": "ansible-navigator.yml configures:",
          "options": [
            "Execution environment, ansible config, inventory",
            "Inventory — confuses ansible-navigator with ad-hoc ansible",
            "No config — skips privilege escalation become on remote tasks",
            "Roles — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "ansible-navigator.yml - EE image, ansible.cfg path, inventory. For ansible-navigator. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 5,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "1",
          "id": "rhce-0039",
          "mode": "exam",
          "topic": "Modules",
          "q": "To set file ownership and permissions:",
          "options": [
            "file module: owner, group, mode",
            "command: chown — skips privilege escalation become on remote tasks",
            "copy only — breaks idempotency if the task is re-run",
            "template only — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "file: path, owner, group, mode. Or copy/template with ownership params. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 5,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "2",
          "id": "rhce-0040",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "To include another playbook:",
          "options": [
            "import_playbook or include_role",
            "No include — breaks idempotency if the task is re-run",
            "copy only — applies on control nodes only, not managed hosts",
            "template only — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "import_playbook: other.yml - static. include_role - dynamic. Pre-task vs post-task. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "2",
          "id": "rhce-0041",
          "mode": "exam",
          "topic": "Modules",
          "q": "To ensure a package is absent (removed):",
          "options": [
            "dnf remove only via command — applies on control nodes only, not managed hosts",
            "No removal — confuses ansible-navigator with ad-hoc ansible",
            "dnf: name: pkg, state: absent",
            "yum only — skips privilege escalation become on remote tasks"
          ],
          "correct": 2,
          "explain": "dnf: name: package, state: absent. Idempotent. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "5",
          "id": "rhce-0042",
          "mode": "exam",
          "topic": "Handlers",
          "q": "Playbook snippet (rhce-0042):\n<pre>notify: restart httpd\nhandlers:\n  - name: restart httpd</pre>\nWhich answer fits this scenario?",
          "options": [
            "At end of play, once per handler, only if notified",
            "Immediately when notified",
            "Never",
            "At start"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "Handlers run at end of play; only if notified; once per handler even if notified multiple times. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "5",
          "id": "rhce-0043",
          "mode": "comparison",
          "topic": "Modules",
          "q": "To create a logical volume in LVM:",
          "options": [
            "command: lvcreate only — skips privilege escalation become on remote tasks",
            "No LVM — breaks idempotency if the task is re-run",
            "community.general.lvol module",
            "parted only — applies on control nodes only, not managed hosts"
          ],
          "correct": 2,
          "explain": "community.general.lvol - vg, lv, size. Or command module. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "3",
          "id": "rhce-0044",
          "mode": "exam",
          "topic": "Variables",
          "q": "Review output context (rhce-0044):\n<pre>- import_role: name=apache</pre>\nHost variables can be defined in:",
          "options": [
            "Inventory, host_vars/ directory, or group_vars/",
            "Playbook only — breaks idempotency if the task is re-run",
            "No host vars — applies on control nodes only, not managed hosts",
            "Roles only — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "host_vars/hostname.yml, group_vars/groupname.yml, or inline in inventory. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "10",
          "id": "rhce-0045",
          "mode": "exam",
          "topic": "Roles",
          "q": "To install a role from Ansible Galaxy:",
          "options": [
            "ansible-galaxy role install namespace.role",
            "copy role manually — applies on control nodes only, not managed hosts",
            "No Galaxy — confuses ansible-navigator with ad-hoc ansible",
            "git clone only — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "ansible-galaxy role install namespace.role. -r requirements.yml for list. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "12",
          "id": "rhce-0046",
          "mode": "exam",
          "topic": "Vault",
          "q": "To edit a vault-encrypted file:",
          "options": [
            "Decrypt manually first — confuses ansible-navigator with ad-hoc ansible",
            "No edit — skips privilege escalation become on remote tasks",
            "ansible-vault edit file",
            "vi only — breaks idempotency if the task is re-run"
          ],
          "correct": 2,
          "explain": "ansible-vault edit file - decrypts, opens editor, re-encrypts. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "6",
          "id": "rhce-0047",
          "mode": "exam",
          "topic": "Modules",
          "q": "Playbook snippet (rhce-0047):\n<pre>- ansible.builtin.dnf:\n    name: httpd\n    state: present</pre>\nWhich answer fits this scenario?",
          "options": [
            "lineinfile: line, create: yes",
            "copy only — skips privilege escalation become on remote tasks",
            "template only — breaks idempotency if the task is re-run",
            "blockinfile only — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "lineinfile: path, line, create: yes. State present. Idempotent. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "6",
          "id": "rhce-0048",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "To run a task on a single host in a group: Pick TWO that apply.",
          "options": [
            "Use run_once: yes or limit: host",
            "Cannot do this",
            "Always all hosts",
            "No limit"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "run_once: yes - run on first host. ansible-playbook --limit host - limit inventory. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "7",
          "id": "rhce-0049",
          "mode": "comparison",
          "topic": "Modules",
          "q": "The fetch module is used to:",
          "options": [
            "Copy files from remote to control node",
            "Copy from control to remote — applies on control nodes only, not managed hosts",
            "Template only — confuses ansible-navigator with ad-hoc ansible",
            "No fetch — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "fetch - pull files from managed nodes to control node. copy = push. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "1",
          "id": "rhce-0050",
          "mode": "exam",
          "topic": "Configuration",
          "q": "To disable host key checking (e.g., for lab):",
          "options": [
            "host_key_checking = False in ansible.cfg",
            "No option — confuses ansible-navigator with ad-hoc ansible",
            "SSH config — skips privilege escalation become on remote tasks",
            "No SSH — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "[defaults] host_key_checking = False. Or env ANSIBLE_HOST_KEY_CHECKING=False. Lab only! Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "7",
          "id": "rhce-0051",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "A block with rescue runs rescue tasks when:",
          "options": [
            "When any task in the block fails",
            "Always — skips privilege escalation become on remote tasks",
            "Never — breaks idempotency if the task is re-run",
            "At end only — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "block: - task1, rescue: - task2. If task1 fails, task2 runs. always: runs regardless. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "8",
          "id": "rhce-0052",
          "mode": "exam",
          "topic": "Modules",
          "q": "Playbook snippet (rhce-0052):\n<pre>- ansible.builtin.dnf:\n    name: httpd\n    state: present</pre>\nWhich answer fits this scenario?",
          "options": [
            "file: path: /path state: absent",
            "command: rm — breaks idempotency if the task is re-run",
            "Template — applies on control nodes only, not managed hosts",
            "Copy — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "file: path, state: absent. Idempotent. Removes file or directory. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "2",
          "id": "rhce-0053",
          "mode": "exam",
          "topic": "Variables",
          "q": "group_vars/ directory:",
          "options": [
            "Variables for a group (groupname.yml)",
            "For one host — applies on control nodes only, not managed hosts",
            "For all — confuses ansible-navigator with ad-hoc ansible",
            "In role — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "group_vars/groupname.yml = vars for that group. all/ for all hosts. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "8",
          "id": "rhce-0054",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "To run a task until a condition is true: Pick TWO that apply.",
          "options": [
            "until: condition with register; retries/delay",
            "When",
            "Loop",
            "Block"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "until: result.rc == 0, register: result. retries: 10, delay: 5. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "10",
          "id": "rhce-0055",
          "mode": "exam",
          "topic": "Modules",
          "q": "Review output context (rhce-0055):\n<pre>- debug: var=ansible_facts</pre>\nTo ensure a symlink exists:",
          "options": [
            "file: src: /path dest: /link state: link",
            "Copy — skips privilege escalation become on remote tasks",
            "Template — breaks idempotency if the task is re-run",
            "Command — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "file: src, dest, state: link. Or state: hard for hardlink. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "10",
          "id": "rhce-0056",
          "mode": "exam",
          "topic": "Roles",
          "q": "Role dependencies (meta/main.yml):",
          "options": [
            "dependencies: - role; run before this role",
            "Tasks — breaks idempotency if the task is re-run",
            "Vars — applies on control nodes only, not managed hosts",
            "Handlers — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "meta/main.yml: dependencies: - role: other_role. Executed before this role's tasks. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "12",
          "id": "rhce-0057",
          "mode": "exam",
          "topic": "Vault",
          "q": "Playbook snippet (rhce-0057):\n<pre>ansible-playbook site.yml --ask-vault-pass</pre>\nWhich answer fits this scenario?",
          "options": [
            "ansible-vault rekey file",
            "Encrypt again — applies on control nodes only, not managed hosts",
            "Decrypt — confuses ansible-navigator with ad-hoc ansible",
            "Edit — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "ansible-vault rekey file. Prompts for old and new password. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "1",
          "id": "rhce-0058",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "To run a task on the control node (not managed):",
          "options": [
            "delegate_to: localhost connection: local",
            "Delegate_to — confuses ansible-navigator with ad-hoc ansible",
            "Run_once — skips privilege escalation become on remote tasks",
            "When — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "delegate_to: localhost. connection: local. Runs on control node. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 5,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "1",
          "id": "rhce-0059",
          "mode": "exam",
          "topic": "Modules",
          "q": "To get a URL and save to file (on managed node):",
          "options": [
            "get_url: url=... dest=/path",
            "Copy — skips privilege escalation become on remote tasks",
            "Fetch — breaks idempotency if the task is re-run",
            "Template — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "get_url = download to managed node. fetch = from managed to control. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 5,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "5",
          "id": "rhce-0060",
          "mode": "exam",
          "topic": "Inventories",
          "q": "Dynamic inventory script must output: Pick TWO that apply.",
          "options": [
            "JSON (specific format: _meta, groups, hostvars)",
            "YAML",
            "JSON list",
            "Ini"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "Dynamic inventory = script outputs JSON with _meta, groups; optional hostvars. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "12",
          "id": "rhce-0061",
          "mode": "exam",
          "topic": "Templates",
          "q": "In Jinja2, default value if variable undefined:",
          "options": [
            "{{ var | default('value') }} or {{ var or 'value' }}",
            "{{ var }} — applies on control nodes only, not managed hosts",
            "If — confuses ansible-navigator with ad-hoc ansible",
            "Omit — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "{{ var | default('x') }} or {{ var or 'x' }}. default(omit) to skip parameter. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "2",
          "id": "rhce-0062",
          "mode": "exam",
          "topic": "Modules",
          "q": "Playbook snippet (rhce-0062):\n<pre>- ansible.builtin.dnf:\n    name: httpd\n    state: present</pre>\nWhich answer fits this scenario?",
          "options": [
            "service: name=svc state=stopped enabled=no",
            "command: systemctl stop — confuses ansible-navigator with ad-hoc ansible",
            "Stop — skips privilege escalation become on remote tasks",
            "Enabled=no — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "state=stopped, enabled=no. Idempotent. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "7",
          "id": "rhce-0063",
          "mode": "exam",
          "topic": "Configuration",
          "q": "ANSIBLE_HOST_KEY_CHECKING:",
          "options": [
            "Environment variable; skip host key check",
            "In inventory — skips privilege escalation become on remote tasks",
            "In playbook — breaks idempotency if the task is re-run",
            "In ansible.cfg — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "ANSIBLE_HOST_KEY_CHECKING=False. Or in ansible.cfg [defaults]. Lab only. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "2",
          "id": "rhce-0064",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "To run a role with parameters:",
          "options": [
            "role: name vars: { key: value } or role: name key=value",
            "Role: name — breaks idempotency if the task is re-run",
            "Vars in role — applies on control nodes only, not managed hosts",
            "Defaults — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "role: name vars: { a: 1 }. Or role: name, a: 1 (role params). Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "5",
          "id": "rhce-0065",
          "mode": "exam",
          "topic": "Handlers",
          "q": "To flush handlers mid-play:",
          "options": [
            "meta: flush_handlers",
            "At end — applies on control nodes only, not managed hosts",
            "Notify — confuses ansible-navigator with ad-hoc ansible",
            "Listen — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "meta: flush_handlers = run any notified handlers now (e.g., before next role). Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "5",
          "id": "rhce-0066",
          "mode": "exam",
          "topic": "Modules",
          "q": "Review output context (rhce-0066):\n<pre>- ansible.builtin.user: name=svc</pre>\nTo add a line only if not present (idempotent): Pick TWO that apply.",
          "options": [
            "lineinfile: path line state=present insertafter/insertbefore",
            "Lineinfile",
            "Blockinfile",
            "Replace"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "lineinfile: path, line, state=present. insertafter=BOF or line. Idempotent. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "3",
          "id": "rhce-0067",
          "mode": "exam",
          "topic": "Variables",
          "q": "Playbook snippet (rhce-0067):\n<pre>- debug:\n    msg: \"{{ ansible_facts.distribution }}\"\n  when: ansible_facts is defined</pre>\nWhich answer fits this scenario?",
          "options": [
            "Hosts in scope for current play",
            "All hosts in inventory — skips privilege escalation become on remote tasks",
            "Current host — breaks idempotency if the task is re-run",
            "Limit — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "ansible_play_hosts = hosts in current play (respecting serial, limit). Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "10",
          "id": "rhce-0068",
          "mode": "exam",
          "topic": "Roles",
          "q": "Role tasks/main.yml:",
          "options": [
            "Main list of tasks (or include_tasks)",
            "Optional — breaks idempotency if the task is re-run",
            "Handlers — applies on control nodes only, not managed hosts",
            "Vars — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "tasks/main.yml = main tasks. Can use include_tasks for split. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "12",
          "id": "rhce-0069",
          "mode": "exam",
          "topic": "Vault",
          "q": "To use multiple vault passwords (e.g., dev vs prod):",
          "options": [
            "--vault-id label@prompt or --vault-id label@file",
            "One password — applies on control nodes only, not managed hosts",
            "Prompt — confuses ansible-navigator with ad-hoc ansible",
            "File — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "ansible-playbook --vault-id dev@prompt --vault-id prod@.prod_vault. Match in play with vault_ids. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "6",
          "id": "rhce-0070",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "serial: 2 in a play means:",
          "options": [
            "Run on 2 hosts at a time (rolling)",
            "2 plays — confuses ansible-navigator with ad-hoc ansible",
            "2 hosts total — skips privilege escalation become on remote tasks",
            "Batch — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "serial: 2 = batch size; update 2 hosts at a time. Or percentage. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "6",
          "id": "rhce-0071",
          "mode": "exam",
          "topic": "Modules",
          "q": "To set sysctl parameter:",
          "options": [
            "ansible.posix.sysctl or lineinfile on /etc/sysctl.d/",
            "command: sysctl only — skips privilege escalation become on remote tasks",
            "Copy — breaks idempotency if the task is re-run",
            "Template — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "ansible.posix.sysctl name=param value=1. Or template/file in /etc/sysctl.d/. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "4",
          "id": "rhce-0072",
          "mode": "exam",
          "topic": "Inventories",
          "q": "Playbook snippet (rhce-0072):\n<pre>[web]\nweb1 ansible_host=192.0.2.10</pre>\nWhich answer fits this scenario?",
          "options": [
            "host_vars > group (child > parent) > group_vars/all",
            "Group",
            "Host",
            "All"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "Host vars override group. More specific group overrides parent. all is lowest. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "12",
          "id": "rhce-0073",
          "mode": "exam",
          "topic": "Templates",
          "q": "Jinja2 filter to make list unique:",
          "options": [
            "{{ list | unique }}",
            "Sort — applies on control nodes only, not managed hosts",
            "Join — confuses ansible-navigator with ad-hoc ansible",
            "Default — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "unique = dedupe. sort, join, default common. Also map, select, reject. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "7",
          "id": "rhce-0074",
          "mode": "exam",
          "topic": "Modules",
          "q": "To reload syslog (rsyslog) config:",
          "options": [
            "service: name=rsyslog state=reloaded (if supported)",
            "Restart — confuses ansible-navigator with ad-hoc ansible",
            "Command — skips privilege escalation become on remote tasks",
            "Template — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "state=reloaded where supported. Or notify handler to restart. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "7",
          "id": "rhce-0075",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "To run a task only on first host in batch (serial):",
          "options": [
            "run_once: yes (often with delegate_to: localhost)",
            "Run_once — skips privilege escalation become on remote tasks",
            "When — breaks idempotency if the task is re-run",
            "Limit — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "run_once: yes = run on first host only. Good for delegate_to: localhost. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "4",
          "id": "rhce-0076",
          "mode": "exam",
          "topic": "Configuration",
          "q": "become_method: su:",
          "options": [
            "Use su instead of sudo",
            "Use sudo — breaks idempotency if the task is re-run",
            "Sudo — applies on control nodes only, not managed hosts",
            "Run as root — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "become_method: su. For systems without sudo or different escalation. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "10",
          "id": "rhce-0077",
          "mode": "exam",
          "topic": "Roles",
          "q": "Playbook snippet (rhce-0077):\n<pre>roles:\n  - redhat.rhel_system_roles.timesync</pre>\nWhich answer fits this scenario?",
          "options": [
            "defaults = low precedence; vars = higher (override)",
            "Same — applies on control nodes only, not managed hosts",
            "Vars — confuses ansible-navigator with ad-hoc ansible",
            "Defaults — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "defaults = overridable by play/CLI. vars = higher; use for role internals. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "8",
          "id": "rhce-0078",
          "mode": "exam",
          "topic": "Modules",
          "q": "To create a tarball on managed node: Pick TWO that apply.",
          "options": [
            "archive: path=src dest=archive.tar.gz format=gz",
            "Unarchive",
            "Copy",
            "Fetch"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "archive = create (tar, zip). unarchive = extract. See https://docs.ansible.com/ansible/latest/.",
          "level": 5,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "3",
          "id": "rhce-0079",
          "mode": "exam",
          "topic": "Variables",
          "q": "To define a variable for one play only:",
          "options": [
            "vars: in play or vars_files:",
            "In role — skips privilege escalation become on remote tasks",
            "Host_vars — breaks idempotency if the task is re-run",
            "Group_vars — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "vars: { key: value } in play. vars_files: - file.yml. Scope = that play. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 5,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "8",
          "id": "rhce-0080",
          "mode": "exam",
          "topic": "Handlers",
          "q": "Handler listen:",
          "options": [
            "listen: topic; notify: topic (multiple handlers",
            "Name — breaks idempotency if the task is re-run",
            "Notify — applies on control nodes only, not managed hosts",
            "Once — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "handlers: - listen: restart_foo. notify: restart_foo. Multiple handlers can listen. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "1",
          "id": "rhce-0081",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "To fail with a message:",
          "options": [
            "fail: msg=\"message\"",
            "Assert — applies on control nodes only, not managed hosts",
            "When — confuses ansible-navigator with ad-hoc ansible",
            "Ignore_errors — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "fail: msg=\"...\". Stops play. when: condition to fail only when true. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "10",
          "id": "rhce-0082",
          "mode": "exam",
          "topic": "Modules",
          "q": "Playbook snippet (rhce-0082):\n<pre>- ansible.builtin.dnf:\n    name: httpd\n    state: present</pre>\nWhich answer fits this scenario?",
          "options": [
            "authorized_key: user=name key=\"{{ key }}\" state=present",
            "Copy — confuses ansible-navigator with ad-hoc ansible",
            "Lineinfile — skips privilege escalation become on remote tasks",
            "Template — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "authorized_key = manage key. key=content or key=path. state=present/absent. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "4",
          "id": "rhce-0083",
          "mode": "exam",
          "topic": "Inventories",
          "q": "Inventory alias (host in different name):",
          "options": [
            "host1 ansible_host=192.168.1.1 (connect to IP, name host1)",
            "Not supported — skips privilege escalation become on remote tasks",
            "Ansible_host — breaks idempotency if the task is re-run",
            "IP — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "ansible_host = where to connect. ansible_port, ansible_user. Alias = inventory name. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "12",
          "id": "rhce-0084",
          "mode": "exam",
          "topic": "Templates",
          "q": "To avoid undefined in Jinja2: Pick TWO that apply.",
          "options": [
            "{{ var | default(omit) }} or defined test",
            "Default",
            "If var",
            "Omit"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "default(omit) = skip parameter if undefined. {% if var is defined %}. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "1",
          "id": "rhce-0085",
          "mode": "exam",
          "topic": "Modules",
          "q": "To ensure a package is latest (upgrade):",
          "options": [
            "dnf: name=package state=latest",
            "dnf install only — applies on control nodes only, not managed hosts",
            "State=present — confuses ansible-navigator with ad-hoc ansible",
            "Upgrade — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "state=latest = upgrade if older. state=present = install if missing. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "2",
          "id": "rhce-0086",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "Tags: run only tagged tasks:",
          "options": [
            "ansible-playbook --tags tag1,tag2",
            "In playbook — confuses ansible-navigator with ad-hoc ansible",
            "--skip-tags — skips privilege escalation become on remote tasks",
            "Tag in role — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "ansible-playbook play.yml --tags web. --skip-tags to exclude. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "4",
          "id": "rhce-0087",
          "mode": "exam",
          "topic": "Configuration",
          "q": "Playbook snippet (rhce-0087):\n<pre>[defaults]\ninventory = ./inventory</pre>\nWhich answer fits this scenario?",
          "options": [
            "Override remote_user for that host/group",
            "In play — skips privilege escalation become on remote tasks",
            "Become — breaks idempotency if the task is re-run",
            "In role — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "ansible_user=admin in inventory. ansible_ssh_private_key_file. Override play remote_user. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "10",
          "id": "rhce-0088",
          "mode": "exam",
          "topic": "Roles",
          "q": "Review output context (rhce-0088):\n<pre>- import_role: name=apache</pre>\nTo pass variable to role and use in role:",
          "options": [
            "role: name, var: value then in role vars or params",
            "Defaults — breaks idempotency if the task is re-run",
            "Vars in role — applies on control nodes only, not managed hosts",
            "Include_role — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "role: name, myvar: value. Role sees myvar in vars or as param (role_params). Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "12",
          "id": "rhce-0089",
          "mode": "exam",
          "topic": "Vault",
          "q": "Vault password file permissions:",
          "options": [
            "Should be 600; Ansible may warn if world-readable",
            "Any — applies on control nodes only, not managed hosts",
            "644 — confuses ansible-navigator with ad-hoc ansible",
            "700 — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "Secure vault password file; chmod 600. Don't commit to repo. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "2",
          "id": "rhce-0090",
          "mode": "exam",
          "topic": "Modules",
          "q": "To ensure a directory has specific SELinux type: Pick TWO that apply.",
          "options": [
            "file: path state=directory + secontext type=type_t or use sefcontext",
            "File",
            "Chcon",
            "Restorecon"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "file with setype (depends on module). Or separate sefcontext + file. restorecon after. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "3",
          "id": "rhce-0091",
          "mode": "exam",
          "topic": "Variables",
          "q": "Fact caching (e.g., JSON file):",
          "options": [
            "Set fact_caching in ansible.cfg; gather_facts once, reuse",
            "Not supported — skips privilege escalation become on remote tasks",
            "Memory — breaks idempotency if the task is re-run",
            "Redis — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "fact_caching = jsonfile (or redis). fact_caching_connection. Speeds up runs. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "5",
          "id": "rhce-0092",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "Playbook snippet (rhce-0092):\n<pre>- name: Ensure httpd\n  ansible.builtin.service:\n    name: httpd\n    state: started\n    enabled: true</pre>\nWhich answer fits this scenario?",
          "options": [
            "include_tasks: file.yml vars: { a: 1 } (dynamic)",
            "Import_tasks — breaks idempotency if the task is re-run",
            "Vars — applies on control nodes only, not managed hosts",
            "Static — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "include_tasks = dynamic (can loop). import_tasks = static. include can pass vars. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "5",
          "id": "rhce-0093",
          "mode": "exam",
          "topic": "Modules",
          "q": "To wait for port to be open:",
          "options": [
            "wait_for: port=80 delay=0 (wait for port open)",
            "Command — applies on control nodes only, not managed hosts",
            "Pause — confuses ansible-navigator with ad-hoc ansible",
            "Assert — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "wait_for: port=80. host, state=started (open). timeout, delay. For dependencies. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "4",
          "id": "rhce-0094",
          "mode": "exam",
          "topic": "Inventories",
          "q": "Children groups in inventory:",
          "options": [
            "[parent:children] then parent = group1, group2",
            "[group] — confuses ansible-navigator with ad-hoc ansible",
            "One level — skips privilege escalation become on remote tasks",
            "Static — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "[parent:children]\ngroup1\ngroup2. parent inherits group1, group2 vars. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "12",
          "id": "rhce-0095",
          "mode": "exam",
          "topic": "Templates",
          "q": "Jinja2 for loop with index:",
          "options": [
            "{% for item in list %} {{ loop.index }} {{ item }}",
            "For item in list — skips privilege escalation become on remote tasks",
            "Loop.index0 — breaks idempotency if the task is re-run",
            "Item — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "loop.index = 1-based. loop.index0 = 0-based. loop.first, loop.last. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "6",
          "id": "rhce-0096",
          "mode": "exam",
          "topic": "Modules",
          "q": "To ensure a line is absent from file: Pick TWO that apply.",
          "options": [
            "lineinfile: path line state=absent",
            "Lineinfile",
            "Blockinfile",
            "Replace"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "lineinfile: path, line (regex or exact), state=absent. Removes matching line(s). See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "6",
          "id": "rhce-0097",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "Playbook snippet (rhce-0097):\n<pre>- name: Ensure httpd\n  ansible.builtin.service:\n    name: httpd\n    state: started\n    enabled: true</pre>\nWhich answer fits this scenario?",
          "options": [
            "Free = don't wait for other hosts; faster",
            "Same as linear — applies on control nodes only, not managed hosts",
            "Linear — confuses ansible-navigator with ad-hoc ansible",
            "Serial — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "strategy: free = each host continues without waiting. linear = one batch at a time. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "4",
          "id": "rhce-0098",
          "mode": "exam",
          "topic": "Configuration",
          "q": "retries and delay for task:",
          "options": [
            "retries: 3 delay: 10 (seconds between retries)",
            "Retries — confuses ansible-navigator with ad-hoc ansible",
            "Delay — skips privilege escalation become on remote tasks",
            "Until — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "retries: 3, delay: 5. Retry task on failure. Often with until. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 5,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "7",
          "id": "rhce-0099",
          "mode": "exam",
          "topic": "Roles",
          "q": "Review output context (rhce-0099):\n<pre>- debug: var=ansible_facts</pre>\nRole handlers:",
          "options": [
            "handlers/main.yml in role; notify: handler_name",
            "In play — skips privilege escalation become on remote tasks",
            "In tasks — breaks idempotency if the task is re-run",
            "Global — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "Role can have handlers/main.yml. notify: name. Handler name = role name or simple name. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 5,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "7",
          "id": "rhce-0100",
          "mode": "exam",
          "topic": "Modules",
          "q": "To set timezone:",
          "options": [
            "community.general.timezone or template /etc/localtime",
            "Command — breaks idempotency if the task is re-run",
            "Copy — applies on control nodes only, not managed hosts",
            "File — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "community.general.timezone name=America/New_York. Or link /usr/share/zoneinfo/... Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "4",
          "id": "rhce-0101",
          "mode": "exam",
          "topic": "Variables",
          "q": "Hostvars['other_host']['var']:",
          "options": [
            "Variable from another host (need to gather_facts or set)",
            "Current host — applies on control nodes only, not managed hosts",
            "Same group — confuses ansible-navigator with ad-hoc ansible",
            "Inventory — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "hostvars['hostname']['ansible_distribution']. Requires facts for that host or set_fact. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "8",
          "id": "rhce-0102",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "Playbook snippet (rhce-0102):\n<pre>- name: Ensure httpd\n  ansible.builtin.service:\n    name: httpd\n    state: started\n    enabled: true</pre>\nWhich answer fits this scenario?",
          "options": [
            "when: ansible_facts['key'] | default(false)",
            "Limit",
            "Hosts",
            "Serial"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "when: ansible_os_family == 'RedHat'. Or when: myvar. Run task/play conditionally. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "12",
          "id": "rhce-0103",
          "mode": "exam",
          "topic": "Vault",
          "q": "Vault ID label in play (which password):",
          "options": [
            "vault_ids: [label] in play or var; match --vault-id",
            "Not used — skips privilege escalation become on remote tasks",
            "--vault-id — breaks idempotency if the task is re-run",
            "Prompt — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "vault_ids: [dev] in play. Match --vault-id dev@prompt. For multiple vaults. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "8",
          "id": "rhce-0104",
          "mode": "exam",
          "topic": "Modules",
          "q": "To extract a tarball on managed node:",
          "options": [
            "unarchive: src=file dest=/path (copy=yes) or src=url",
            "Archive — breaks idempotency if the task is re-run",
            "Copy — applies on control nodes only, not managed hosts",
            "Get_url — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "unarchive: src (local or URL), dest. copy=yes (from control) or no (on remote). Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "4",
          "id": "rhce-0105",
          "mode": "exam",
          "topic": "Inventories",
          "q": "Inventory plugin (e.g., aws_ec2):",
          "options": [
            "Plugin in YAML inventory; sources: - plugin: name",
            "Static — applies on control nodes only, not managed hosts",
            "Script — confuses ansible-navigator with ad-hoc ansible",
            "Ini — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "plugin: aws_ec2. Or use -i plugin.yml. Filters, keyed_groups. Replaces script. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "12",
          "id": "rhce-0106",
          "mode": "exam",
          "topic": "Templates",
          "q": "Jinja2 filter to convert to int:",
          "options": [
            "{{ var | int }}",
            "String — confuses ansible-navigator with ad-hoc ansible",
            "Default — skips privilege escalation become on remote tasks",
            "Float — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "| int, | float, | string. | default(0) for undefined. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "10",
          "id": "rhce-0107",
          "mode": "exam",
          "topic": "Modules",
          "q": "Playbook snippet (rhce-0107):\n<pre>- ansible.builtin.dnf:\n    name: httpd\n    state: present</pre>\nWhich answer fits this scenario?",
          "options": [
            "community.general.swapfile or mount + swapon",
            "Command — skips privilege escalation become on remote tasks",
            "File — breaks idempotency if the task is re-run",
            "Copy — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "community.general.swapfile path size state=present. Or shell: mkswap, swapon. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "9",
          "id": "rhce-0108",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "To run a role multiple times with different params: Pick TWO that apply.",
          "options": [
            "include_role: name role: name with loop or with_items",
            "Once",
            "Role",
            "Vars"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "include_role: name loop: [ { a: 1 }, { a: 2 } ]. Dynamic; role runs per item. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "4",
          "id": "rhce-0109",
          "mode": "exam",
          "topic": "Configuration",
          "q": "gathering: explicit:",
          "options": [
            "Gather when Facter/setup explicitly called",
            "Gather all always — applies on control nodes only, not managed hosts",
            "Implicit — confuses ansible-navigator with ad-hoc ansible",
            "Once — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "gathering: explicit = no auto gather_facts; call setup when needed. Speeds up if no facts. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "4",
          "id": "rhce-0110",
          "mode": "exam",
          "topic": "Roles",
          "q": "Review output context (rhce-0110):\n<pre>- ansible.builtin.user: name=svc</pre>\nRole path (ansible.cfg roles_path):",
          "options": [
            "Where to look for roles (colon-separated)",
            "Current dir — confuses ansible-navigator with ad-hoc ansible",
            "/etc/ansible/roles — skips privilege escalation become on remote tasks",
            "Galaxy — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "roles_path = /path1:/path2. ansible-galaxy install -p path. Role lookup order. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "9",
          "id": "rhce-0111",
          "mode": "exam",
          "topic": "Handlers",
          "q": "Handler notified by multiple tasks:",
          "options": [
            "Runs once at end of play (Ansible coalesces)",
            "Runs multiple times — skips privilege escalation become on remote tasks",
            "First notify — breaks idempotency if the task is re-run",
            "Last — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "Multiple notify: restart_foo = handler runs once. Ansible batches notifications. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "1",
          "id": "rhce-0112",
          "mode": "exam",
          "topic": "Modules",
          "q": "Playbook snippet (rhce-0112):\n<pre>- ansible.builtin.dnf:\n    name: httpd\n    state: present</pre>\nWhich answer fits this scenario?",
          "options": [
            "blockinfile: block: \"...\" marker: \"# {mark} ANSIBLE\"",
            "Lineinfile — breaks idempotency if the task is re-run",
            "Template — applies on control nodes only, not managed hosts",
            "Copy — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "blockinfile: block (multiline), marker. state=present/absent. Idempotent block. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "3",
          "id": "rhce-0113",
          "mode": "exam",
          "topic": "Variables",
          "q": "Priority of -e var=value (extra vars):",
          "options": [
            "Highest (override play, host, etc.)",
            "Lowest — applies on control nodes only, not managed hosts",
            "Play — confuses ansible-navigator with ad-hoc ansible",
            "Role — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "Extra vars (-e) = highest precedence. Override everything. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "9",
          "id": "rhce-0114",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "To run a playbook from within another: Pick TWO that apply.",
          "options": [
            "import_playbook: other.yml",
            "Include_role",
            "Include_tasks",
            "Role"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "import_playbook: other.yml. Static; at parse time. Top-level only. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "2",
          "id": "rhce-0115",
          "mode": "exam",
          "topic": "Modules",
          "q": "To reload a systemd user service:",
          "options": [
            "systemd: name=unit state=reloaded scope=user",
            "Service — skips privilege escalation become on remote tasks",
            "Scope=user — breaks idempotency if the task is re-run",
            "Command — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "systemd: name, state=reloaded. scope=user for user units. daemon_reload if needed. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "4",
          "id": "rhce-0116",
          "mode": "exam",
          "topic": "Inventories",
          "q": "Inventory source can be:",
          "options": [
            "File, directory, script, or plugin; -i can list multiple",
            "One file — breaks idempotency if the task is re-run",
            "Directory — applies on control nodes only, not managed hosts",
            "Plugin — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "-i file -i dir (merge). Directory = one file per host/group or dynamic. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "12",
          "id": "rhce-0117",
          "mode": "exam",
          "topic": "Templates",
          "q": "Playbook snippet (rhce-0117):\n<pre>{{ groups[\"web\"] | join(\",\") }}</pre>\nWhich answer fits this scenario?",
          "options": [
            "{% include 'partial.j2' %} in Jinja2",
            "Copy — applies on control nodes only, not managed hosts",
            "Template — confuses ansible-navigator with ad-hoc ansible",
            "Block — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "{% include 'templates/partial.j2' %}. Renders that file in place. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "11",
          "id": "rhce-0118",
          "mode": "exam",
          "topic": "Modules",
          "q": "To ensure a group exists with GID:",
          "options": [
            "group: name=mygroup gid=2000 state=present",
            "User — confuses ansible-navigator with ad-hoc ansible",
            "Groupadd — skips privilege escalation become on remote tasks",
            "Usermod — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "group: name, gid, state=present/absent. Idempotent. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 5,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "9",
          "id": "rhce-0119",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "To force handler run even if no change:",
          "options": [
            "force_handlers: yes in play (run at",
            "Notify — skips privilege escalation become on remote tasks",
            "Flush — breaks idempotency if the task is re-run",
            "Listen — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "force_handlers: yes = run notified handlers even if later task failed. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 5,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "4",
          "id": "rhce-0120",
          "mode": "exam",
          "topic": "Configuration",
          "q": "stdout_callback: Pick TWO that apply.",
          "options": [
            "Change output (e.g., yaml, debug, unixy)",
            "Default",
            "Yaml",
            "Log"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "stdout_callback = default, yaml, debug, etc. In ansible.cfg [defaults]. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "10",
          "id": "rhce-0121",
          "mode": "exam",
          "topic": "Roles",
          "q": "Review output context (rhce-0121):\n<pre>- import_role: name=apache</pre>\nRole condition (when to run role):",
          "options": [
            "when on include_role or role with vars",
            "In play — applies on control nodes only, not managed hosts",
            "In role tasks — confuses ansible-navigator with ad-hoc ansible",
            "In meta — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "include_role: name when: condition. Or role: name when: condition (in some versions). Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "12",
          "id": "rhce-0122",
          "mode": "exam",
          "topic": "Vault",
          "q": "Playbook snippet (rhce-0122):\n<pre>ansible-playbook site.yml --ask-vault-pass</pre>\nWhich answer fits this scenario?",
          "options": [
            "ansible-vault view file",
            "Edit — confuses ansible-navigator with ad-hoc ansible",
            "Decrypt — skips privilege escalation become on remote tasks",
            "Rekey — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "ansible-vault view file. Decrypt and display. Prompts for password. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "11",
          "id": "rhce-0123",
          "mode": "exam",
          "topic": "Modules",
          "q": "To ensure a kernel module is loaded:",
          "options": [
            "community.general.modprobe or command: modprobe name",
            "Command modprobe — skips privilege escalation become on remote tasks",
            "File — breaks idempotency if the task is re-run",
            "Template — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "modprobe module. Or lineinfile /etc/modules-load.d/. State present/absent. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "3",
          "id": "rhce-0124",
          "mode": "exam",
          "topic": "Variables",
          "q": "To create a list in play vars:",
          "options": [
            "vars: mylist: [ a, b, c ] or mylist: - a - b",
            "String — breaks idempotency if the task is re-run",
            "Dict — applies on control nodes only, not managed hosts",
            "Hostvars — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "vars: mylist: [ 1, 2, 3 ]. Or mylist: - a - b - c. Use in loop. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "9",
          "id": "rhce-0125",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "To run task with elevated privilege (become):",
          "options": [
            "become: yes become_user: root (or other)",
            "Remote_user — applies on control nodes only, not managed hosts",
            "Sudo — confuses ansible-navigator with ad-hoc ansible",
            "Su — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "become: yes. become_user: root. become_method: sudo (default) or su. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "11",
          "id": "rhce-0126",
          "mode": "exam",
          "topic": "Modules",
          "q": "To ensure a file has exact content (replace whole file): Pick TWO that apply.",
          "options": [
            "copy: content: \"...\" dest (or template for Jinja2)",
            "Lineinfile",
            "Blockinfile",
            "Replace"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "copy: content=literal dest. template: content with Jinja2. Replaces file. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "4",
          "id": "rhce-0127",
          "mode": "exam",
          "topic": "Inventories",
          "q": "Playbook snippet (rhce-0127):\n<pre>[web]\nweb1 ansible_host=192.0.2.10</pre>\nWhich answer fits this scenario?",
          "options": [
            "host[1:10] = host1..host10 (numeric or letter)",
            "Not supported — skips privilege escalation become on remote tasks",
            "Numeric — breaks idempotency if the task is re-run",
            "One host — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "host[1:10], host[a:z]. Expands to host1, host2, ... Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "12",
          "id": "rhce-0128",
          "mode": "exam",
          "topic": "Templates",
          "q": "Jinja2 to strip whitespace:",
          "options": [
            "{{ var | trim }} or {%- -%} for blocks",
            "Trim — breaks idempotency if the task is re-run",
            "Default — applies on control nodes only, not managed hosts",
            "Replace — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "| trim. In blocks {%- -%} strips newline/space. lstrip, rstrip. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "11",
          "id": "rhce-0129",
          "mode": "exam",
          "topic": "Modules",
          "q": "To ensure a mount is present:",
          "options": [
            "ansible.posix.mount or community.general.mount",
            "Command mount — applies on control nodes only, not managed hosts",
            "File — confuses ansible-navigator with ad-hoc ansible",
            "Fstab — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "mount: path, src, fstype, state=mounted. Manages fstab and mount. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "9",
          "id": "rhce-0130",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "To run only tasks with tag 'config' (skip others):",
          "options": [
            "ansible-playbook --tags config",
            "--tags all — confuses ansible-navigator with ad-hoc ansible",
            "--skip-tags — skips privilege escalation become on remote tasks",
            "Tag in task — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "--tags config = only tasks tagged config. --tags tagged = only tagged tasks. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "4",
          "id": "rhce-0131",
          "mode": "exam",
          "topic": "Configuration",
          "q": "Inventory in ansible.cfg:",
          "options": [
            "inventory = path or list (comma)",
            "/etc/ansible/hosts — skips privilege escalation become on remote tasks",
            "Path — breaks idempotency if the task is re-run",
            "One file — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "inventory = ./inventory or /etc/ansible/hosts. Or list. Default if -i not used. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "7",
          "id": "rhce-0132",
          "mode": "exam",
          "topic": "Roles",
          "q": "Playbook snippet (rhce-0132):\n<pre>roles:\n  - redhat.rhel_system_roles.timesync</pre>\nWhich answer fits this scenario?",
          "options": [
            "ansible-galaxy install git+https://... or -r requirements.yml",
            "Install from Galaxy",
            "Requirements",
            "Git"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "requirements.yml: - src: git+https://... name: role. ansible-galaxy install -r requirements.yml. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "9",
          "id": "rhce-0133",
          "mode": "exam",
          "topic": "Handlers",
          "q": "To restart two services when one handler is notified:",
          "options": [
            "One handler with two service tasks or listen",
            "One handler — applies on control nodes only, not managed hosts",
            "Notify twice — confuses ansible-navigator with ad-hoc ansible",
            "Two handlers — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "Handler with two service tasks. Or two handlers with same listen: topic; notify topic. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "11",
          "id": "rhce-0134",
          "mode": "exam",
          "topic": "Modules",
          "q": "To change file permissions (mode) only if wrong:",
          "options": [
            "file: path mode='0755' (idempotent)",
            "Command chmod — confuses ansible-navigator with ad-hoc ansible",
            "Copy — skips privilege escalation become on remote tasks",
            "Template — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "file: path, mode='0755'. Only changes if different. owner, group too. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "3",
          "id": "rhce-0135",
          "mode": "exam",
          "topic": "Variables",
          "q": "set_fact makes variable:",
          "options": [
            "Available for rest of play (host-scoped)",
            "For current task — skips privilege escalation become on remote tasks",
            "For role — breaks idempotency if the task is re-run",
            "For all hosts — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "set_fact: myvar: value. Persists for that host for rest of play. Cache if fact_caching. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "9",
          "id": "rhce-0136",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "To run a task for each item and get item in template:",
          "options": [
            "loop: list and in template {{ item }} or {{ item.key }}",
            "Loop — breaks idempotency if the task is re-run",
            "With_items — applies on control nodes only, not managed hosts",
            "Include_role — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "loop: [ a, b ]. In template {{ item }}. Or loop: dict and item.key, item.value. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "12",
          "id": "rhce-0137",
          "mode": "exam",
          "topic": "Vault",
          "q": "Playbook snippet (rhce-0137):\n<pre>ansible-playbook site.yml --ask-vault-pass</pre>\nWhich answer fits this scenario?",
          "options": [
            "ansible-vault decrypt file",
            "View — applies on control nodes only, not managed hosts",
            "Rekey — confuses ansible-navigator with ad-hoc ansible",
            "Edit — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "ansible-vault decrypt file. Removes encryption. Use with care. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "11",
          "id": "rhce-0138",
          "mode": "exam",
          "topic": "Modules",
          "q": "To ensure a symlink is absent: Pick TWO that apply.",
          "options": [
            "file: path=/path state=absent (removes symlink)",
            "State=link",
            "Delete",
            "Unlink"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "file: path (symlink path), state=absent. Removes symlink, not target. See https://docs.ansible.com/ansible/latest/.",
          "level": 5,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "5",
          "id": "rhce-0139",
          "mode": "exam",
          "topic": "Inventories",
          "q": "Inventory variable for SSH port:",
          "options": [
            "ansible_port=2222 in inventory",
            "Ansible_port in play — skips privilege escalation become on remote tasks",
            "Ssh_port — breaks idempotency if the task is re-run",
            "Port — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "ansible_port=2222. ansible_host, ansible_user, ansible_ssh_private_key_file. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 5,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "12",
          "id": "rhce-0140",
          "mode": "exam",
          "topic": "Templates",
          "q": "Jinja2 to get list length:",
          "options": [
            "{{ list | length }}",
            "Length() — breaks idempotency if the task is re-run",
            "Count — applies on control nodes only, not managed hosts",
            "Size — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "{{ list | length }}. Or list | count in some contexts. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "9",
          "id": "rhce-0141",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "To ignore task failure but record it:",
          "options": [
            "ignore_errors: yes and register; check result.failed",
            "Ignore_errors — applies on control nodes only, not managed hosts",
            "Failed_when — confuses ansible-navigator with ad-hoc ansible",
            "Rescue — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "ignore_errors: yes. register: result. Later: when: result.failed. Continue but track. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "4",
          "id": "rhce-0142",
          "mode": "exam",
          "topic": "Configuration",
          "q": "Playbook snippet (rhce-0142):\n<pre>[defaults]\ninventory = ./inventory</pre>\nWhich answer fits this scenario?",
          "options": [
            "root (default); change with become_user: other",
            "Current user — confuses ansible-navigator with ad-hoc ansible",
            "Root — skips privilege escalation become on remote tasks",
            "Sudo — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "become_user: root by default. become_user: appuser to run as different user. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "10",
          "id": "rhce-0143",
          "mode": "exam",
          "topic": "Roles",
          "q": "Review output context (rhce-0143):\n<pre>- debug: var=ansible_facts</pre>\nRole task with conditional:",
          "options": [
            "when: condition in role task (same as play task)",
            "In play — skips privilege escalation become on remote tasks",
            "In vars — breaks idempotency if the task is re-run",
            "In meta — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "In tasks/main.yml: - name: ... when: ansible_os_family == 'RedHat'. Role tasks support when. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "11",
          "id": "rhce-0144",
          "mode": "exam",
          "topic": "Modules",
          "q": "To ensure a timer (systemd) is active: Pick TWO that apply.",
          "options": [
            "systemd: name=my.timer state=started enabled=yes",
            "Service",
            "Timer",
            "Cron"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "systemd: name=my.timer state=started enabled=yes. Timer units need daemon_reload often. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "3",
          "id": "rhce-0145",
          "mode": "exam",
          "topic": "Variables",
          "q": "ansible_version:",
          "options": [
            "Magic dict: fullstring, major, minor (Ansible version)",
            "In config — applies on control nodes only, not managed hosts",
            "String — confuses ansible-navigator with ad-hoc ansible",
            "Major — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "ansible_version.fullstring, .major, .minor. When: ansible_version.major >= 2. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "9",
          "id": "rhce-0146",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "To run a role before any other roles (pre-task style):",
          "options": [
            "pre_tasks: then roles: then tasks: then post_tasks:",
            "Roles: — confuses ansible-navigator with ad-hoc ansible",
            "Tasks: — skips privilege escalation become on remote tasks",
            "Post_tasks: — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "pre_tasks run first. Then roles. Then tasks. Then post_tasks. Then handlers. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "9",
          "id": "rhce-0147",
          "mode": "exam",
          "topic": "Handlers",
          "q": "Playbook snippet (rhce-0147):\n<pre>notify: restart httpd\nhandlers:\n  - name: restart httpd</pre>\nWhich answer fits this scenario?",
          "options": [
            "First defined wins (or use listen to coalesce)",
            "Both run — skips privilege escalation become on remote tasks",
            "First role — breaks idempotency if the task is re-run",
            "Second — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "Same handler name = one handler. Order/scope matters. Use listen for shared topic. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "11",
          "id": "rhce-0148",
          "mode": "exam",
          "topic": "Modules",
          "q": "To ensure a line is at end of file:",
          "options": [
            "lineinfile: path line insertafter=EOF",
            "Lineinfile — breaks idempotency if the task is re-run",
            "Blockinfile — applies on control nodes only, not managed hosts",
            "Append — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "insertafter=EOF = append to file. insertbefore=BOF = prepend. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "4",
          "id": "rhce-0149",
          "mode": "exam",
          "topic": "Inventories",
          "q": "Inventory group variable in YAML:",
          "options": [
            "In YAML: all: vars: { key:",
            "[group:vars] — applies on control nodes only, not managed hosts",
            "Host_vars — confuses ansible-navigator with ad-hoc ansible",
            "Ini — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "YAML: all: vars:. Or group: vars:. Or group: children: other; other: vars:. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "12",
          "id": "rhce-0150",
          "mode": "exam",
          "topic": "Templates",
          "q": "Jinja2 to format list as string: Pick TWO that apply.",
          "options": [
            "{{ list | join(', ') }}",
            "Join",
            "String",
            "Map"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "| join(', ') = comma-separated. | map(attribute='name') | join. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "11",
          "id": "rhce-0151",
          "mode": "exam",
          "topic": "Modules",
          "q": "To ensure a systemd drop-in exists:",
          "options": [
            "copy or template to /etc/systemd/system/unit.d/override.conf; daemon_reload",
            "Copy — skips privilege escalation become on remote tasks",
            "Template — breaks idempotency if the task is re-run",
            "Service — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "Copy file to /etc/systemd/system/unit.d/override.conf. systemd daemon-reload. Restart service. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "9",
          "id": "rhce-0152",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "Playbook snippet (rhce-0152):\n<pre>- name: Ensure httpd\n  ansible.builtin.service:\n    name: httpd\n    state: started\n    enabled: true</pre>\nWhich answer fits this scenario?",
          "options": [
            "register: result; when: result is changed",
            "When — breaks idempotency if the task is re-run",
            "Changed_when — applies on control nodes only, not managed hosts",
            "Notify — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "register: r. when: r is changed. Runs only if previous task reported change. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "12",
          "id": "rhce-0153",
          "mode": "exam",
          "topic": "Vault",
          "q": "Vault password in CI/CD:",
          "options": [
            "ANSIBLE_VAULT_PASSWORD_FILE=file or --vault-id @file",
            "Prompt — applies on control nodes only, not managed hosts",
            "Interactive — confuses ansible-navigator with ad-hoc ansible",
            "Rekey — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "Use file or env; don't prompt in CI. Secure the file (secrets manager). Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "9",
          "id": "rhce-0154",
          "mode": "exam",
          "topic": "Roles",
          "q": "Review output context (rhce-0154):\n<pre>- ansible.builtin.user: name=svc</pre>\nRole handlers are run:",
          "options": [
            "At end of play when notified (like play handlers)",
            "Before role tasks — confuses ansible-navigator with ad-hoc ansible",
            "In role — skips privilege escalation become on remote tasks",
            "Once — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "Role handlers run at end of play when notified. Same as play-level handlers. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "11",
          "id": "rhce-0155",
          "mode": "exam",
          "topic": "Modules",
          "q": "To add a line after a specific line (anchor):",
          "options": [
            "lineinfile: path line insertafter='regex or line'",
            "Lineinfile — skips privilege escalation become on remote tasks",
            "Insertbefore — breaks idempotency if the task is re-run",
            "Blockinfile — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "insertafter='# optional' or insertafter='regex'. insertbefore= for before. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "3",
          "id": "rhce-0156",
          "mode": "exam",
          "topic": "Variables",
          "q": "To use a variable from another host in a template: Pick TWO that apply.",
          "options": [
            "{{ hostvars['hostname']['var'] }} in template",
            "Current host",
            "Group_vars",
            "Hostvars in play"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "hostvars['other_host']['ansible_default_ipv4']['address']. Need facts for other_host. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "9",
          "id": "rhce-0157",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "Playbook snippet (rhce-0157):\n<pre>- name: Ensure httpd\n  ansible.builtin.service:\n    name: httpd\n    state: started\n    enabled: true</pre>\nWhich answer fits this scenario?",
          "options": [
            "role: name vars: { list: [ a, b ] } then in role loop: list",
            "Role: name — applies on control nodes only, not managed hosts",
            "Loop in role — confuses ansible-navigator with ad-hoc ansible",
            "Include_role — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "role: name vars: { items: [ 1, 2, 3 ] }. Role uses var in loop or template. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 4,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "4",
          "id": "rhce-0158",
          "mode": "exam",
          "topic": "Configuration",
          "q": "timeout for connection (SSH):",
          "options": [
            "timeout in ansible.cfg or environment",
            "In play — confuses ansible-navigator with ad-hoc ansible",
            "Environment — skips privilege escalation become on remote tasks",
            "SSH config — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "timeout = 10 in [defaults]. Or env ANSIBLE_TIMEOUT. SSH connect timeout. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 5,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "11",
          "id": "rhce-0159",
          "mode": "exam",
          "topic": "Modules",
          "q": "To ensure a package is not installed:",
          "options": [
            "dnf: name=package state=absent",
            "State=present — skips privilege escalation become on remote tasks",
            "Remove — breaks idempotency if the task is re-run",
            "Purge — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "state=absent = remove. Idempotent. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 5,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "4",
          "id": "rhce-0160",
          "mode": "exam",
          "topic": "Inventories",
          "q": "To limit run to one host from CLI:",
          "options": [
            "ansible-playbook -i inv play.yml --limit host1",
            "In play hosts — breaks idempotency if the task is re-run",
            "-i — applies on control nodes only, not managed hosts",
            "Hosts: host1 — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "--limit host1 or --limit group1. Restricts to that host/group for that run. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "12",
          "id": "rhce-0161",
          "mode": "exam",
          "topic": "Templates",
          "q": "Jinja2 to select items from list (filter):",
          "options": [
            "{{ list | selectattr('key') | list }} or select('match')",
            "For — applies on control nodes only, not managed hosts",
            "Map — confuses ansible-navigator with ad-hoc ansible",
            "Reject — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "selectattr('key') = filter by attribute. select('search', 'pattern'). reject for exclude. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "9",
          "id": "rhce-0162",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "Playbook snippet (rhce-0162):\n<pre>- name: Ensure httpd\n  ansible.builtin.service:\n    name: httpd\n    state: started\n    enabled: true</pre>\nWhich answer fits this scenario?",
          "options": [
            "when: inventory_hostname in groups['db']",
            "Limit",
            "Hosts: db",
            "Serial"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "when: inventory_hostname in groups['db']. Or run separate play with hosts: db. See https://docs.ansible.com/ansible/latest/.",
          "level": 1,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        },
        {
          "obj": "9",
          "id": "rhce-0163",
          "mode": "exam",
          "topic": "Handlers",
          "q": "To trigger handler from a task that \"changed\" programmatically:",
          "options": [
            "changed_when: true and notify: handler",
            "Notify — skips privilege escalation become on remote tasks",
            "When — breaks idempotency if the task is re-run",
            "Result — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "changed_when: true = force \"changed\" so handler runs. register + notify. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "11",
          "id": "rhce-0164",
          "mode": "exam",
          "topic": "Modules",
          "q": "To ensure a directory and all parents exist:",
          "options": [
            "file: path=/a/b/c state=directory (creates parents)",
            "File state=directory — breaks idempotency if the task is re-run",
            "Mkdir -p — applies on control nodes only, not managed hosts",
            "Recursive — confuses ansible-navigator with ad-hoc ansible"
          ],
          "correct": 0,
          "explain": "file: path, state=directory. Creates parent dirs. mode, owner, group. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "10",
          "id": "rhce-0165",
          "mode": "exam",
          "topic": "Roles",
          "q": "Review output context (rhce-0165):\n<pre>- import_role: name=apache</pre>\nTo apply a role to a subset of hosts in play:",
          "options": [
            "when on include_role: when: inventory_hostname in",
            "In role — applies on control nodes only, not managed hosts",
            "Hosts — confuses ansible-navigator with ad-hoc ansible",
            "Limit — skips privilege escalation become on remote tasks"
          ],
          "correct": 0,
          "explain": "include_role: name when: condition. Or run play with hosts: web only. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "3",
          "id": "rhce-0166",
          "mode": "exam",
          "topic": "Variables",
          "q": "To override a role default from play:",
          "options": [
            "vars: in play (same name overrides role default)",
            "In role vars — confuses ansible-navigator with ad-hoc ansible",
            "Role params — skips privilege escalation become on remote tasks",
            "Set_fact — breaks idempotency if the task is re-run"
          ],
          "correct": 0,
          "explain": "Play vars: myvar: 2. Overrides role defaults/main.yml. Role vars/main.yml override play if set in role. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "9",
          "id": "rhce-0167",
          "mode": "exam",
          "topic": "Playbooks",
          "q": "Playbook snippet (rhce-0167):\n<pre>- name: Ensure httpd\n  ansible.builtin.service:\n    name: httpd\n    state: started\n    enabled: true</pre>\nWhich answer fits this scenario?",
          "options": [
            "remote_user: appuser for that task or play",
            "Become_user — skips privilege escalation become on remote tasks",
            "Become — breaks idempotency if the task is re-run",
            "Su — applies on control nodes only, not managed hosts"
          ],
          "correct": 0,
          "explain": "remote_user: appuser. Connect as that user. Or use become_user with become. Strongest distractor is wrong because it misstates idempotency or skips required privilege/inventory context. See https://docs.ansible.com/ansible/latest/.",
          "level": 2,
          "ref": "https://docs.ansible.com/ansible/latest/"
        },
        {
          "obj": "11",
          "id": "rhce-0168",
          "mode": "exam",
          "topic": "Modules",
          "q": "To ensure a timer is enabled but not start it now: Pick TWO that apply.",
          "options": [
            "systemd: name=my.timer state=stopped enabled=yes",
            "State=started",
            "Enabled",
            "Daemon_reload"
          ],
          "correct": [
            0,
            3
          ],
          "explain": "state=stopped enabled=yes = will start at boot but not now. state=started = run now. See https://docs.ansible.com/ansible/latest/.",
          "level": 3,
          "ref": "https://docs.ansible.com/ansible/latest/",
          "type": "multi"
        }
      ];