/**
 * RHCE EX294 ramp pack: official objectives 1, 3-7 (issue #18 redo).
 * IDs rhce-0169 … rhce-0231. Legacy bank remains in rhce-questions.js.
 */
window.QUESTION_BANK_RHCE_RAMP = [
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0169",
    "obj": "1",
    "level": 3,
    "topic": "Shell scripts",
    "ref": "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam",
    "q": "<pre>#!/bin/bash\necho \"node=$1\"</pre>Invoked as <code>./label.sh web1</code>. What does <code>$1</code> expand to?",
    "options": [
      "The directory that contains label.sh",
      "The process ID of this label.sh run",
      "The first positional argument web1",
      "The exit status of the echo line"
    ],
    "correct": 2,
    "explain": "$1 is the first positional parameter, so ./label.sh web1 sets it to web1. The option \"The process ID of this label.sh run\" names $$ (or $BASHPID), not $1."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0170",
    "obj": "1",
    "level": 4,
    "topic": "Shell scripts",
    "ref": "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam",
    "q": "<pre>#!/bin/bash\nif [[ -z \"$1\" ]]; then\n  echo \"usage: $0 NAME\"\n  exit 1\nfi</pre>What does this block do when the script is started with no arguments?",
    "options": [
      "Print usage and exit 1 because the first parameter is empty",
      "Continue, because -z is true when $1 holds a hostname",
      "Skip the if, because [[ ]] cannot test string length",
      "Source /etc/profile before it reads $1 from the environment"
    ],
    "correct": 0,
    "explain": "[[ -z \"$1\" ]] is true when the first positional parameter is empty, so a no-arg invocation prints usage and exits 1. The option \"Continue, because -z is true when $1 holds a hostname\" reverses the test: a hostname would be non-empty, so -z would be false and the if body would not run."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0171",
    "obj": "1",
    "level": 3,
    "topic": "Shell scripts",
    "ref": "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam",
    "q": "<pre>useradd dev1\necho $?</pre>If <code>useradd</code> fails because the account already exists, what does the <code>echo</code> print?",
    "options": [
      "The username that useradd would have created",
      "Zero, because echo itself completed successfully",
      "The full stderr text produced by useradd",
      "The non-zero exit status returned by useradd"
    ],
    "correct": 3,
    "explain": "$? holds the exit status of the previous command, so after a failed useradd it is non-zero. The option \"Zero, because echo itself completed successfully\" confuses the status echo prints with the status echo will have after it runs; echo $? still prints useradd's code."
  },
  {
    "mode": "exam",
    "type": "multi",
    "id": "rhce-0172",
    "obj": "1",
    "level": 3,
    "topic": "Shell scripts",
    "ref": "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam",
    "q": "<pre>#!/bin/bash\ncase \"$1\" in\n  start) systemctl start httpd ;;\n  stop)  systemctl stop httpd ;;\n  *)     echo \"usage\"; exit 2 ;;\nesac</pre>You run <code>./svc.sh reload</code>. Pick TWO results.",
    "options": [
      "The start) arm runs systemctl start httpd",
      "The *) arm prints usage to stdout",
      "The script exits with status 2",
      "systemctl reload httpd runs because reload is implied",
      "The stop) arm runs because reload contains the letters stop"
    ],
    "correct": [1, 2],
    "explain": "reload matches no explicit arm, so *) prints usage and exit 2 runs. The option \"systemctl reload httpd runs because reload is implied\" is the strongest miss: case does not map unknown words onto nearby systemctl subcommands."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0173",
    "obj": "1",
    "level": 4,
    "topic": "Shell scripts",
    "ref": "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam",
    "q": "<pre>#!/bin/bash\nfor u in \"$@\"; do\n  id \"$u\" || exit 1\ndone</pre>Called as <code>./ids.sh alice bob</code>. alice exists; bob does not. What happens?",
    "options": [
      "The loop skips bob and the script exits 0",
      "id alice succeeds, id bob fails, and the script exits 1",
      "\"$@\" is one string \"alice bob\", so id fails immediately",
      "The for loop reads names from /etc/passwd instead of argv"
    ],
    "correct": 1,
    "explain": "\"$@\" yields separate arguments, so id alice runs, then id bob fails and || exit 1 stops the script. The option \"The loop skips bob and the script exits 0\" would be true if the script ignored id failures; the || exit 1 clause prevents that."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0174",
    "obj": "1",
    "level": 2,
    "topic": "Permissions",
    "ref": "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam",
    "q": "Directory <code>/opt/app</code> must be rwx for the owner, r-x for the group, and no access for others. Which mode matches?",
    "options": [
      "0777 so every local account can write",
      "0644 so files inside inherit read bits",
      "0750 for owner rwx and group r-x",
      "0700 for owner rwx and group r-x"
    ],
    "correct": 2,
    "explain": "0750 is rwxr-x---. The option \"0700 for owner rwx and group r-x\" describes the owner bits correctly but 0700 is rwx------, so the group has no r-x."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0175",
    "obj": "1",
    "level": 3,
    "topic": "systemd and journal",
    "ref": "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam",
    "q": "Which command shows <code>httpd</code> unit logs since the current boot on this host?",
    "options": [
      "tail -f /var/log/messages piped to grep httpd",
      "journalctl -u httpd -b on the local system",
      "systemctl cat httpd to dump the unit file",
      "chmod 644 /var/log/httpd before opening it"
    ],
    "correct": 1,
    "explain": "journalctl -u httpd -b filters the unit and limits output to this boot. The option \"systemctl cat httpd to dump the unit file\" shows the unit definition, not the journal of that service."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0176",
    "obj": "1",
    "level": 4,
    "topic": "LVM and filesystems",
    "ref": "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam",
    "q": "VG <code>vg_data</code> and LV <code>lv_app</code> are XFS-formatted. <code>/data</code> must remount after reboot. What belongs in <code>/etc/fstab</code>?",
    "options": [
      "UUID of the XFS filesystem, mount point /data, type xfs",
      "The installer line /dev/sda1 /data ext4 from another host",
      "tmpfs /data xfs size=1G as a memory-backed mount",
      "bind /dev/vg_data/lv_app /data none for a bind mount"
    ],
    "correct": 0,
    "explain": "Persistent mounts should key the XFS UUID (or the LV path) with fstype xfs and /data. The option \"The installer line /dev/sda1 /data ext4 from another host\" points at the wrong device and the wrong filesystem type."
  },
  {
    "mode": "exam",
    "type": "multi",
    "id": "rhce-0177",
    "obj": "1",
    "level": 3,
    "topic": "Users and groups",
    "ref": "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam",
    "q": "Create login user <code>dev1</code> as a member of group <code>devops</code>. Pick TWO required actions.",
    "options": [
      "Create group devops if that group is not already present",
      "useradd -G devops -s /bin/bash dev1 (or equivalent usermod)",
      "chmod 777 /home/dev1 in place of creating the account",
      "usermod -L root to attach the user to devops",
      "systemctl enable devops.service for the new account"
    ],
    "correct": [0, 1],
    "explain": "The group must exist before -G can reference it, and useradd (or usermod -aG) attaches the login user. The option \"usermod -L root to attach the user to devops\" locks root; -L is not a group-membership flag."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0178",
    "obj": "1",
    "level": 4,
    "topic": "SELinux",
    "ref": "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam",
    "q": "Custom httpd content in <code>/srv/www</code> has the wrong SELinux type after restorecon. Which pair makes the type persist?",
    "options": [
      "chcon -t httpd_sys_content_t /srv/www and skip restorecon",
      "chmod 777 /srv/www so SELinux stops labeling the tree",
      "setenforce 0 from rc.local for this directory tree",
      "semanage fcontext for /srv/www(/.*)?, then restorecon -Rv"
    ],
    "correct": 3,
    "explain": "semanage fcontext writes the durable mapping; restorecon applies it. The option \"chcon -t httpd_sys_content_t /srv/www and skip restorecon\" sets a temporary context that restorecon (or a relabel) will wipe because the fcontext database was not updated."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0179",
    "obj": "1",
    "level": 3,
    "topic": "systemd and journal",
    "ref": "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam",
    "q": "<code>httpd</code> must start now and after every reboot. Which command does both?",
    "options": [
      "systemctl start httpd issued a second time",
      "chkconfig httpd on and service httpd start",
      "systemctl enable --now httpd on this host",
      "journalctl --rotate httpd to enable the unit"
    ],
    "correct": 2,
    "explain": "systemctl enable --now enables the unit and starts it immediately. The option \"chkconfig httpd on and service httpd start\" is the SysV pattern; current RHEL units are managed with systemctl."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0180",
    "obj": "1",
    "level": 2,
    "topic": "cron and timers",
    "ref": "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam",
    "q": "Schedule <code>/usr/local/bin/backup.sh</code> daily at 02:15 as root using cron. Which entry fits?",
    "options": [
      "systemctl start backup.sh at 02:15 once",
      "15 2 * * * /usr/local/bin/backup.sh in root's crontab",
      "at 02:15 with a job that survives reboot as a timer",
      "chmod +x on the script and wait for systemd to notice"
    ],
    "correct": 1,
    "explain": "crontab fields are minute hour day-of-month month day-of-week, so 15 2 * * * is 02:15 every day. The option \"at 02:15 with a job that survives reboot as a timer\" describes at (one-shot) plus timers, not a crontab line."
  },
  {
    "mode": "exam",
    "type": "multi",
    "id": "rhce-0181",
    "obj": "1",
    "level": 4,
    "topic": "Shell scripts",
    "ref": "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam",
    "q": "<pre>#!/bin/bash\nif [[ ! -f /etc/motd ]]; then\n  echo missing\n  exit 1\nfi\ngrep -q NOTICE /etc/motd\nexit $?</pre>/etc/motd exists and has no NOTICE line. Pick TWO.",
    "options": [
      "The if branch does not run, because -f /etc/motd is true",
      "The script exits 0 because grep found a matching line",
      "grep -q returns non-zero, so exit $? ends non-zero",
      "[[ ! -f ]] is true, so the script prints missing",
      "exit $? is ignored because grep -q does not set $?"
    ],
    "correct": [0, 2],
    "explain": "The file exists, so the if is skipped; grep -q misses NOTICE and returns 1, which exit $? forwards. The option \"The script exits 0 because grep found a matching line\" is the strongest miss: -q with no match is failure, not success."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0182",
    "obj": "1",
    "level": 3,
    "topic": "LVM and filesystems",
    "ref": "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam",
    "q": "After reboot you must confirm <code>/data</code> is mounted from the lab LV. Which check is appropriate?",
    "options": [
      "findmnt /data and a matching /etc/fstab line",
      "lvdisplay of vg_data with no mount table",
      "df /boot as a proxy for the /data mount",
      "restorecon /data to remount the filesystem"
    ],
    "correct": 0,
    "explain": "findmnt shows the live mount; fstab (or a systemd mount unit) is what made it persist. The option \"lvdisplay of vg_data with no mount table\" proves the LV exists, not that it is mounted on /data."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0183",
    "obj": "1",
    "level": 4,
    "topic": "Shell scripts",
    "ref": "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam",
    "q": "<pre>if [[ -f /etc/hosts ]]; then echo yes; else echo no; fi</pre>On a typical RHEL system, what is printed?",
    "options": [
      "no, because [[ -f ]] tests directories rather than files",
      "no, because /etc/hosts is always a symbolic link",
      "yes when the file has the executable bit set",
      "yes, because /etc/hosts is a regular file"
    ],
    "correct": 3,
    "explain": "[[ -f ]] is true for a regular file; /etc/hosts is one, so the script prints yes. The option \"no, because [[ -f ]] tests directories rather than files\" describes -d, not -f."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0184",
    "obj": "3",
    "level": 3,
    "topic": "ansible.cfg",
    "ref": "https://docs.ansible.com/projects/ansible/latest/reference_appendices/config.html",
    "q": "Which <code>ansible.cfg</code> snippet sets the inventory file used when <code>-i</code> is omitted?",
    "options": [
      "[privilege_escalation] inventory = ./hosts",
      "[defaults] inventory = ./inventory",
      "[galaxy] inventory = ./inventory",
      "[ssh_connection] inventory = ./inventory"
    ],
    "correct": 1,
    "explain": "The inventory path is a [defaults] key (ANSIBLE_INVENTORY); ansible-doc and the provided documentation describe connection and inventory settings. The option \"[privilege_escalation] inventory = ./hosts\" puts the key in the become section, where it is not read as the inventory file."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0185",
    "obj": "3",
    "level": 4,
    "topic": "ansible.cfg",
    "ref": "https://docs.ansible.com/projects/ansible/latest/reference_appendices/config.html",
    "q": "Lab nodes get new SSH host keys on every rebuild. Which <code>[defaults]</code> setting skips the strict host-key prompt?",
    "options": [
      "remote_user = ansible in the defaults section",
      "roles_path = ./roles in the defaults section",
      "host_key_checking = False in the defaults section",
      "gathering = explicit in the defaults section"
    ],
    "correct": 2,
    "explain": "host_key_checking = False skips SSH host-key confirmation in disposable labs; ansible-doc documents the underlying SSH and config keys. The option \"remote_user = ansible in the defaults section\" sets the SSH login name and does not change host-key policy."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0186",
    "obj": "3",
    "level": 3,
    "topic": "ansible-navigator.yml",
    "ref": "https://docs.ansible.com/projects/navigator/settings/",
    "q": "Which <code>ansible-navigator.yml</code> pins the execution-environment image and stdout mode?",
    "options": [
      "execution-environment.image plus mode stdout",
      "ansible-navigator.app: builder with inventory: ./hosts",
      "ansible-navigator.logging.level: debug in place of an image",
      "ansible-navigator.editor.command: vi as the EE image name"
    ],
    "correct": 0,
    "explain": "Settings use execution-environment.image and mode stdout; ansible-doc or ansible-navigator doc remains how you look up module parameters inside the EE. The option \"ansible-navigator.app: builder with inventory: ./hosts\" selects the builder subcommand; it does not pin the run-time EE image or stdout mode."
  },
  {
    "mode": "exam",
    "type": "multi",
    "id": "rhce-0187",
    "obj": "3",
    "level": 3,
    "topic": "Static inventory",
    "ref": "https://docs.ansible.com/projects/ansible/latest/inventory_guide/intro_inventory.html",
    "q": "<pre>[web]\nn1 ansible_host=10.0.0.11\n[db]\nn2 ansible_host=10.0.0.12\n[prod:children]\nweb\ndb</pre>Pick TWO true statements.",
    "options": [
      "prod is a parent group of web and db",
      "n1 is contacted at 10.0.0.11 via ansible_host",
      "[prod:children] lists IP addresses rather than groups",
      "web becomes a child of host n2 in this file",
      "ansible_host is ignored in INI-format inventories"
    ],
    "correct": [0, 1],
    "explain": "[prod:children] nests group names, and ansible_host is the connection address for n1. The option \"[prod:children] lists IP addresses rather than groups\" is the strongest miss: the children subsection takes group names (web, db), not IPs."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0188",
    "obj": "3",
    "level": 4,
    "topic": "ansible.cfg",
    "ref": "https://docs.ansible.com/projects/ansible/latest/reference_appendices/config.html",
    "q": "<code>remote_user</code> is set in <code>ansible.cfg</code>. Host n1 also sets <code>ansible_user=devops</code> in inventory. Who is the SSH user on n1?",
    "options": [
      "remote_user from ansible.cfg always wins on n1",
      "become: true discards both user settings on n1",
      "ansible.cfg remote_user replaces ansible_host on n1",
      "ansible_user on n1 overrides remote_user for that host"
    ],
    "correct": 3,
    "explain": "Host inventory variables such as ansible_user override the cfg remote_user for that host. The option \"remote_user from ansible.cfg always wins on n1\" states the reverse of Ansible's precedence for per-host connection vars."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0189",
    "obj": "3",
    "level": 3,
    "topic": "ansible.cfg",
    "ref": "https://docs.ansible.com/projects/ansible/latest/reference_appendices/config.html",
    "q": "Besides the playbook directory, where does Ansible look for roles?",
    "options": [
      "collections_paths under the [galaxy] section",
      "become_exe under the [privilege_escalation] section",
      "fact_caching under the [connection] section",
      "roles_path under [defaults] as a colon-separated list"
    ],
    "correct": 3,
    "explain": "roles_path in [defaults] is the extra role search path (colon-separated); ansible-doc lists role-related settings beside module FQCNs. The option \"collections_paths under the [galaxy] section\" is a neighboring search-path setting, but it locates Content Collections, not roles."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0190",
    "obj": "4",
    "level": 3,
    "topic": "SSH keys",
    "ref": "https://docs.ansible.com/projects/ansible/latest/collections/ansible/posix/authorized_key_module.html",
    "q": "Which FQCN installs an SSH public key into a managed user's <code>authorized_keys</code> file?",
    "options": [
      "ansible.builtin.authorized_key on the managed user",
      "ansible.posix.user with a key= parameter",
      "ansible.posix.authorized_key for that managed user",
      "community.general.authorized_key on the managed user"
    ],
    "correct": 2,
    "explain": "The module lives in ansible.posix as ansible.posix.authorized_key. The option \"ansible.builtin.authorized_key on the managed user\" is the common FQCN trap; authorized_key is not in ansible.builtin."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0191",
    "obj": "4",
    "level": 4,
    "topic": "Privilege escalation",
    "ref": "https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_privilege_escalation.html",
    "q": "The play connects as <code>ansible</code> and package tasks must run as root. Which play keywords are appropriate?",
    "options": [
      "become: true, with become_user defaulting to root",
      "remote_user: root together with become: false",
      "become_method: su while leaving become unset",
      "ansible_user: root placed in the playbook YAML header"
    ],
    "correct": 0,
    "explain": "become: true escalates from the connection user; become_user defaults to root. The option \"remote_user: root together with become: false\" logs in as root instead of using privilege escalation from ansible."
  },
  {
    "mode": "exam",
    "type": "multi",
    "id": "rhce-0192",
    "obj": "4",
    "level": 3,
    "topic": "SSH keys",
    "ref": "https://docs.ansible.com/projects/ansible/latest/collections/ansible/posix/authorized_key_module.html",
    "q": "You must SSH as <code>ansible@node1</code> with a dedicated key. Pick TWO steps.",
    "options": [
      "Generate a key pair on the control node",
      "Install the public key in ansible's authorized_keys on node1",
      "Commit the private key into the playbook repository",
      "Disable sshd on the control node after keygen",
      "Set ansible_connection=local for node1 in inventory"
    ],
    "correct": [0, 1],
    "explain": "Key-based login needs a local key pair and the public half in the remote account's authorized_keys (ansible.posix.authorized_key can place it). The option \"Commit the private key into the playbook repository\" puts a secret in Git; the private key stays on the control node, mode 0600."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0193",
    "obj": "4",
    "level": 3,
    "topic": "Deploy files",
    "ref": "https://docs.ansible.com/projects/ansible/latest/collections/ansible/builtin/fetch_module.html",
    "q": "You need a copy of <code>/etc/hosts</code> from node1 onto the control node. Which module pulls that file?",
    "options": [
      "ansible.builtin.copy with dest pointing at node1",
      "ansible.posix.authorized_key with src=/etc/hosts",
      "ansible.builtin.template pulling from node1 to control",
      "ansible.builtin.fetch src=/etc/hosts dest on control"
    ],
    "correct": 3,
    "explain": "fetch copies remote → control. The option \"ansible.builtin.copy with dest pointing at node1\" is the opposite direction: copy pushes control → remote."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0194",
    "obj": "4",
    "level": 4,
    "topic": "Privilege escalation",
    "ref": "https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_privilege_escalation.html",
    "q": "Managed nodes provide passwordless <code>sudo</code> and do not configure <code>su</code>. Which become_method matches?",
    "options": [
      "become_method: su for every privileged task",
      "become_method: sudo, which is Ansible's default",
      "become_user: ansible with become left at false",
      "ansible_shell_type: sudo as a connection plugin"
    ],
    "correct": 1,
    "explain": "sudo is the default become_method and matches nodes that grant sudo. The option \"become_method: su for every privileged task\" would require a working su path those nodes do not provide."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0195",
    "obj": "4",
    "level": 3,
    "topic": "Deploy files",
    "ref": "https://docs.ansible.com/projects/ansible/latest/collections/ansible/builtin/copy_module.html",
    "q": "Deploy a static <code>/etc/motd</code> from <code>files/motd</code> on the control node. Which task is appropriate?",
    "options": [
      "ansible.builtin.fetch src=files/motd dest=/etc/motd",
      "ansible.posix.mount path=/etc/motd src=files/motd",
      "ansible.builtin.copy src=files/motd dest=/etc/motd",
      "community.general.archive dest=/etc/motd src=files/motd"
    ],
    "correct": 2,
    "explain": "copy pushes a static file from the control node to dest on the managed node. The option \"ansible.builtin.fetch src=files/motd dest=/etc/motd\" pulls remote → control and would look for files/motd on node1."
  },
  {
    "mode": "exam",
    "type": "multi",
    "id": "rhce-0196",
    "obj": "4",
    "level": 4,
    "topic": "Privilege escalation",
    "ref": "https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_privilege_escalation.html",
    "q": "<pre>become: true\nbecome_user: root\nbecome_method: sudo</pre>Pick TWO statements that match this play.",
    "options": [
      "After sudo, tasks run as root on the managed node",
      "The SSH connection user remains ansible_user until become",
      "become_method: sudo requires SSH keys to be disabled",
      "become_user: root means ansible_user is skipped at connect",
      "The play opens an SSH session as root by default"
    ],
    "correct": [0, 1],
    "explain": "Ansible still connects as ansible_user (or remote_user), then sudo to become_user (root). The option \"The play opens an SSH session as root by default\" confuses become with the connection user."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0197",
    "obj": "4",
    "level": 2,
    "topic": "SSH keys",
    "ref": "https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_privilege_escalation.html",
    "q": "Inventory line: <code>n1 ansible_user=ansible ansible_ssh_private_key_file=~/.ssh/lab</code>. What is <code>ansible_user</code>?",
    "options": [
      "The SSH login account Ansible uses on n1",
      "The become account after privilege escalation",
      "The Vault password file used on n1",
      "The remote path where motd will be written"
    ],
    "correct": 0,
    "explain": "ansible_user is the SSH user for that host. The option \"The become account after privilege escalation\" is become_user (default root), not ansible_user."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0198",
    "obj": "5",
    "level": 3,
    "topic": "ansible-navigator",
    "ref": "https://docs.ansible.com/projects/navigator/subcommands/",
    "q": "Run <code>site.yml</code> inside the execution environment with streamable logs and no TUI. Which command fits?",
    "options": [
      "ansible-navigator welcome site.yml on the control node",
      "ansible-navigator collections site.yml on the control node",
      "ansible-navigator run site.yml -m stdout on the control node",
      "ansible-navigator images site.yml on the control node"
    ],
    "correct": 2,
    "explain": "run executes a playbook; -m stdout (mode: stdout) prints logs instead of the interactive TUI. The option \"ansible-navigator collections site.yml on the control node\" explores collections; it does not run site.yml."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0199",
    "obj": "5",
    "level": 4,
    "topic": "ansible-playbook",
    "ref": "https://docs.ansible.com/projects/ansible/latest/cli/ansible-playbook.html",
    "q": "Catch YAML and playbook syntax problems before any task touches a node. Which command?",
    "options": [
      "ansible-playbook site.yml --syntax-check on the control node",
      "ansible-playbook site.yml --check, which also runs handlers",
      "ansible-navigator replay --syntax-check on the artifact",
      "ansible-navigator exec -- ansible-test site.yml as a parse"
    ],
    "correct": 0,
    "explain": "--syntax-check parses the playbook and exits before connecting. The option \"ansible-playbook site.yml --check, which also runs handlers\" is a dry-run of modules (check mode), not a parse-only syntax pass."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0200",
    "obj": "5",
    "level": 3,
    "topic": "ansible-navigator",
    "ref": "https://docs.ansible.com/projects/navigator/subcommands/",
    "q": "Which ansible-navigator subcommand shows modules shipped in installed Content Collections?",
    "options": [
      "ansible-navigator collections list in the current EE",
      "ansible-galaxy collection list from ansible-playbook",
      "ansible-navigator images --modules in the current EE",
      "ansible-navigator collections in the current EE"
    ],
    "correct": 3,
    "explain": "The subcommand is ansible-navigator collections (colon command :collections). The option \"ansible-navigator collections list in the current EE\" invents a list subcommand; navigator does not take collections list."
  },
  {
    "mode": "exam",
    "type": "multi",
    "id": "rhce-0201",
    "obj": "5",
    "level": 3,
    "topic": "Run playbooks",
    "ref": "https://docs.ansible.com/projects/ansible/latest/cli/ansible-playbook.html",
    "q": "Pick TWO commands that execute <code>site.yml</code> against the current inventory on the control node.",
    "options": [
      "ansible-navigator run site.yml",
      "ansible-playbook site.yml",
      "ansible-navigator collections site.yml",
      "ansible-navigator builder site.yml",
      "ansible-doc site.yml as a playbook runner"
    ],
    "correct": [0, 1],
    "explain": "EX294 expects both ansible-navigator run and ansible-playbook. The option \"ansible-navigator collections site.yml\" opens collection exploration; it does not apply site.yml to hosts."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0202",
    "obj": "5",
    "level": 4,
    "topic": "ansible-playbook",
    "ref": "https://docs.ansible.com/projects/ansible/latest/cli/ansible-playbook.html",
    "q": "You want a dry-run that reports what would change, for modules that support check mode. Which flag?",
    "options": [
      "ansible-playbook site.yml --syntax-check for module diffs",
      "ansible-playbook site.yml --check on the control node",
      "ansible-navigator collections --check on the control node",
      "ansible-playbook site.yml --list-hosts for change reports"
    ],
    "correct": 1,
    "explain": "--check is check mode (report changes, skip most writes). The option \"ansible-playbook site.yml --syntax-check for module diffs\" stops at parse time and never asks modules what they would change."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0203",
    "obj": "5",
    "level": 3,
    "topic": "ansible-navigator",
    "ref": "https://docs.ansible.com/projects/navigator/subcommands/",
    "q": "From navigator, how do you read parameter help for <code>ansible.posix.mount</code>?",
    "options": [
      "ansible-navigator collections ansible.posix.mount",
      "ansible-navigator run ansible.posix.mount as a playbook",
      "ansible-navigator doc ansible.posix.mount on the control node",
      "ansible-navigator inventory ansible.posix.mount as a group"
    ],
    "correct": 2,
    "explain": "doc maps to ansible-doc inside the EE. The option \"ansible-navigator collections ansible.posix.mount\" browses collection content; it is not the doc viewer for that FQCN."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0204",
    "obj": "5",
    "level": 3,
    "topic": "ansible-navigator",
    "ref": "https://docs.ansible.com/projects/navigator/subcommands/",
    "q": "Inspect groups and hosts from file <code>inventory</code> using navigator in stdout mode. Which command?",
    "options": [
      "ansible-navigator inventory -i inventory -m stdout --list",
      "ansible-navigator collections -i inventory --list",
      "ansible-playbook inventory --graph on the control node",
      "ansible-navigator doc inventory --list in stdout mode"
    ],
    "correct": 0,
    "explain": "inventory is the subcommand; --list (and -m stdout) print the inventory. The option \"ansible-navigator collections -i inventory --list\" mixes the collections subcommand with an inventory flag."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0205",
    "obj": "5",
    "level": 4,
    "topic": "ansible-playbook",
    "ref": "https://docs.ansible.com/projects/ansible/latest/cli/ansible-playbook.html",
    "q": "Restrict this run to host <code>node2</code> in group web. Which command?",
    "options": [
      "ansible-playbook site.yml --tags node2 on the control node",
      "ansible-playbook site.yml --start-at-task node2",
      "ansible-navigator collections --limit node2 on the control node",
      "ansible-playbook site.yml --limit node2 on the control node"
    ],
    "correct": 3,
    "explain": "--limit node2 shrinks the host pattern for this run. The option \"ansible-playbook site.yml --tags node2 on the control node\" filters tasks by tag name, not inventory hostname."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0206",
    "obj": "5",
    "level": 3,
    "topic": "ansible-navigator",
    "ref": "https://docs.ansible.com/projects/navigator/settings/",
    "q": "<code>ansible-navigator run site.yml</code> with no <code>-m</code> and no mode in the settings file. What UI do you get?",
    "options": [
      "stdout logs identical to ansible-playbook by default",
      "The interactive text UI (TUI) as navigator's default mode",
      "JSON on file descriptor 3 for a CI collector",
      "The builder wizard used to create a new EE image"
    ],
    "correct": 1,
    "explain": "Navigator's default mode is interactive (TUI); -m stdout or mode: stdout selects streamable logs. The option \"stdout logs identical to ansible-playbook by default\" describes -m stdout, not the default."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0207",
    "obj": "5",
    "level": 4,
    "topic": "ansible-navigator",
    "ref": "https://docs.ansible.com/projects/navigator/subcommands/",
    "q": "Show the effective Ansible configuration navigator will use, in stdout mode. Which command?",
    "options": [
      "ansible-navigator settings --sample on the control node",
      "ansible-navigator collections --dump on the control node",
      "ansible-navigator config dump -m stdout on the control node",
      "ansible-playbook --syntax-check --dump on the control node"
    ],
    "correct": 2,
    "explain": "config maps to ansible-config; dump prints the resolved settings. The option \"ansible-navigator settings --sample on the control node\" prints navigator's own settings sample, not ansible.cfg values."
  },
  {
    "mode": "exam",
    "type": "multi",
    "id": "rhce-0208",
    "obj": "5",
    "level": 4,
    "topic": "ansible-navigator",
    "ref": "https://docs.ansible.com/projects/navigator/subcommands/",
    "q": "Find a module in an installed collection, then read its docs with navigator. Pick TWO subcommands.",
    "options": [
      "ansible-navigator collections",
      "ansible-navigator doc with the module FQCN",
      "ansible-navigator collections list",
      "ansible-navigator builder --doc",
      "ansible-playbook --module-path list"
    ],
    "correct": [0, 1],
    "explain": "collections explores installed collections; doc shows a plugin's documentation. The option \"ansible-navigator collections list\" is the bogus list subcommand; the collections command takes no list word."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0209",
    "obj": "5",
    "level": 3,
    "topic": "ansible-navigator",
    "ref": "https://docs.ansible.com/projects/navigator/settings/",
    "q": "Pin the execution-environment image for one navigator run from the CLI. Which flag?",
    "options": [
      "ansible-navigator run site.yml --eei registry.example/ee:1.0",
      "ansible-playbook site.yml --eei registry.example/ee:1.0",
      "ansible-navigator collections --eei on the control node",
      "ansible-builder run site.yml --eei registry.example/ee:1.0"
    ],
    "correct": 0,
    "explain": "--eei / --execution-environment-image sets ansible-navigator.execution-environment.image for that invocation. The option \"ansible-playbook site.yml --eei registry.example/ee:1.0\" invents an ansible-playbook flag; playbook does not take --eei."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0210",
    "obj": "5",
    "level": 4,
    "topic": "Execution environments",
    "ref": "https://docs.ansible.com/projects/navigator/subcommands/",
    "q": "You need a new execution-environment image that includes extra collections. Which tool builds that image?",
    "options": [
      "ansible-navigator collections with a --build flag",
      "ansible-builder using an execution-environment definition",
      "ansible-navigator run site.yml --build on the control node",
      "ansible-galaxy collection init --ee on the control node"
    ],
    "correct": 1,
    "explain": "Execution environments are built with ansible-builder from a definition file. The option \"ansible-navigator run site.yml --build on the control node\" runs a playbook; run does not build container images."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0211",
    "obj": "5",
    "level": 2,
    "topic": "ansible-navigator",
    "ref": "https://docs.ansible.com/projects/navigator/subcommands/",
    "q": "After a navigator run you saved a playbook artifact. Which subcommand opens that artifact later?",
    "options": [
      "ansible-navigator welcome --artifact on the control node",
      "ansible-playbook --replay artifact.json on the control node",
      "ansible-navigator collections --replay on the control node",
      "ansible-navigator replay pointing at the artifact JSON"
    ],
    "correct": 3,
    "explain": "replay loads a previous run from a playbook artifact. The option \"ansible-playbook --replay artifact.json on the control node\" invents an ansible-playbook flag; replay is a navigator subcommand."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0212",
    "obj": "6",
    "level": 2,
    "topic": "Git",
    "ref": "https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux",
    "q": "You have a Git URL for the lab playbooks. Which command creates a local working tree?",
    "options": [
      "git add origin with the repository URL",
      "git clone with the repository URL",
      "git commit -m clone with the repository URL",
      "git status with the repository URL as a path"
    ],
    "correct": 1,
    "explain": "git clone copies the remote repository into a new directory. The option \"git add origin with the repository URL\" confuses clone with adding a remote or staging files; git add stages working-tree paths, not URLs."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0213",
    "obj": "6",
    "level": 3,
    "topic": "Git",
    "ref": "https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux",
    "q": "After <code>git clone</code> you created untracked file <code>inventory</code>. Which command stages just that file?",
    "options": [
      "git clone inventory in the current directory",
      "git commit inventory in the current directory",
      "git add inventory in the current directory",
      "git status --clone inventory in the current directory"
    ],
    "correct": 2,
    "explain": "git add inventory copies the file into the index (staging area). The option \"git commit inventory in the current directory\" records staged snapshots; it does not stage an untracked path by itself in the usual workflow."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0214",
    "obj": "6",
    "level": 3,
    "topic": "Git",
    "ref": "https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux",
    "q": "<code>inventory</code> is staged. Which command records that snapshot in branch history?",
    "options": [
      "git commit -m \"Add static inventory\" in the repository",
      "git clone -m \"Add static inventory\" in the repository",
      "git add -m \"Add static inventory\" in the repository",
      "git status -m \"Add static inventory\" in the repository"
    ],
    "correct": 0,
    "explain": "git commit writes a new revision from the index. The option \"git add -m \"Add static inventory\" in the repository\" treats add as if it accepted a commit message; add stages, commit records."
  },
  {
    "mode": "exam",
    "type": "multi",
    "id": "rhce-0215",
    "obj": "6",
    "level": 3,
    "topic": "Git",
    "ref": "https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux",
    "q": "On the control node you need a copy of the remote lab repo, then you will stage a newly written <code>ansible.cfg</code>. Pick TWO commands.",
    "options": [
      "git clone with the lab repository URL",
      "git add ansible.cfg in the cloned working tree",
      "git clone ansible.cfg as if it were a remote",
      "git status --orphan ansible.cfg in the working tree",
      "ansible-galaxy init ansible.cfg to register Git"
    ],
    "correct": [0, 1],
    "explain": "clone creates the working tree; add stages the new ansible.cfg. The option \"git clone ansible.cfg as if it were a remote\" misuses clone; clone expects a repository URL, not a config file path."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0216",
    "obj": "6",
    "level": 4,
    "topic": "Git",
    "ref": "https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux",
    "q": "You edited tracked file <code>site.yml</code> and have not run <code>git add</code>. What does <code>git status</code> show for that file?",
    "options": [
      "Untracked files listing site.yml as a new path",
      "Changes to be committed listing site.yml as new file",
      "nothing to commit, working tree clean for site.yml",
      "modified: site.yml under changes not staged for commit"
    ],
    "correct": 3,
    "explain": "A tracked file with unstaged edits appears as modified in \"Changes not staged for commit\". The option \"Untracked files listing site.yml as a new path\" applies to paths Git has never added, not to an already tracked playbook."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0217",
    "obj": "6",
    "level": 4,
    "topic": "Git",
    "ref": "https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux",
    "q": "The index is empty, <code>site.yml</code> is modified, and you run <code>git commit -m \"wip\"</code>. What is the typical result?",
    "options": [
      "Git commits every modified file because the tree is dirty",
      "Git reports nothing to commit because the index is empty",
      "Git clones the repository again to manufacture a commit",
      "Git add runs implicitly for ansible.cfg and site.yml"
    ],
    "correct": 1,
    "explain": "commit records the index; with nothing staged, Git refuses (nothing to commit). The option \"Git commits every modified file because the tree is dirty\" describes git commit -a, which was not used here."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0218",
    "obj": "6",
    "level": 3,
    "topic": "Git",
    "ref": "https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux",
    "q": "Stage <code>inventory</code> and <code>site.yml</code> but leave <code>notes.txt</code> untracked. Which command matches?",
    "options": [
      "git add -A at the repository root (every path)",
      "git clone inventory site.yml from origin",
      "git add inventory site.yml in the working tree",
      "git commit notes.txt with an empty message"
    ],
    "correct": 2,
    "explain": "git add with explicit paths stages those files and leaves notes.txt untracked. The option \"git add -A at the repository root (every path)\" stages notes.txt too, which violates the requirement."
  },
  {
    "mode": "exam",
    "type": "multi",
    "id": "rhce-0219",
    "obj": "6",
    "level": 2,
    "topic": "Git",
    "ref": "https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux",
    "q": "A teammate already pushed playbooks. You need those files locally, then you will stage <code>hosts.ini</code>. Pick TWO Git commands.",
    "options": [
      "git clone with the shared repository URL",
      "git add hosts.ini after you create that file",
      "git commit --clone hosts.ini as a single step",
      "git status --set-url origin for hosts.ini",
      "ansible-navigator run git clone hosts.ini"
    ],
    "correct": [0, 1],
    "explain": "clone fetches the teammate's history; add stages your new hosts.ini. The option \"git commit --clone hosts.ini as a single step\" invents a commit flag; clone and commit are separate commands."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0220",
    "obj": "6",
    "level": 3,
    "topic": "Git",
    "ref": "https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux",
    "q": "<code>git clone git@lab:rhce.git</code> created directory <code>rhce</code>. How do you start editing playbooks there?",
    "options": [
      "cd rhce, then edit files and git add as needed",
      "git commit immediately with an empty index",
      "git add ../rhce.git as the working tree path",
      "ansible-playbook clone.yml in the parent directory"
    ],
    "correct": 0,
    "explain": "clone creates a subdirectory named after the repo; you cd into it before add/commit. The option \"git add ../rhce.git as the working tree path\" points at the remote-style URL path, not the cloned working tree."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0221",
    "obj": "6",
    "level": 4,
    "topic": "Git",
    "ref": "https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux",
    "q": "You want the entire new file <code>inventory.ini</code> in the index, not hunk-by-hunk. Which command?",
    "options": [
      "git add -p inventory.ini and skip every hunk",
      "git clone inventory.ini from the working tree",
      "git add inventory.ini in the working tree",
      "git commit --amend inventory.ini before git add"
    ],
    "correct": 2,
    "explain": "git add inventory.ini stages the whole file. The option \"git add -p inventory.ini and skip every hunk\" is interactive patch mode and, if you skip hunks, would leave the file unstaged."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0222",
    "obj": "7",
    "level": 3,
    "topic": "VS Code",
    "ref": "https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux",
    "q": "In VS Code, which extension provides Ansible YAML diagnostics while you write playbooks?",
    "options": [
      "The Docker extension, replacing ansible-navigator",
      "The hex editor extension bound to ansible.cfg",
      "Live Share as a stand-in for Git on the control node",
      "The Ansible extension from the VS Code marketplace"
    ],
    "correct": 3,
    "explain": "EX294 expects VS Code with the Ansible extension for playbook authoring. The option \"The Docker extension, replacing ansible-navigator\" may help containers, but it does not provide Ansible language support or replace navigator."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0223",
    "obj": "7",
    "level": 4,
    "topic": "VS Code",
    "ref": "https://docs.ansible.com/projects/navigator/settings/",
    "q": "In VS Code you open the project's <code>ansible-navigator.yml</code>. Which setting selects stdout mode for runs launched from the editor?",
    "options": [
      "ansible-navigator.mode set to stdout",
      "ansible-navigator.app set to welcome",
      "ansible-navigator.color.enable set to true",
      "ansible-navigator.editor.console set to true"
    ],
    "correct": 0,
    "explain": "mode: stdout (CLI -m stdout) is the navigator setting for non-TUI output, including runs from a VS Code terminal. The option \"ansible-navigator.app set to welcome\" chooses the welcome subcommand, not stdout logging."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0224",
    "obj": "7",
    "level": 3,
    "topic": "VS Code",
    "ref": "https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux",
    "q": "You must run <code>site.yml</code> from VS Code using the Ansible development container. Which workflow matches?",
    "options": [
      "Install ansible-core on each managed node from the VS Code debug view",
      "Push first, then run playbooks on GitHub instead of the container",
      "Disable the Ansible extension so the development container can start",
      "Reopen the folder in the Ansible dev container and run navigator there"
    ],
    "correct": 3,
    "explain": "The objective is to run playbooks using an Ansible development container from VS Code: attach the folder to that container, then invoke ansible-navigator inside it. The option \"Install ansible-core on each managed node from the VS Code debug view\" targets managed nodes; the toolchain belongs in the control-side container."
  },
  {
    "mode": "exam",
    "type": "multi",
    "id": "rhce-0225",
    "obj": "7",
    "level": 4,
    "topic": "VS Code",
    "ref": "https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux",
    "q": "In VS Code you finished <code>site.yml</code>. Pick TWO actions that publish it to the lab Git remote.",
    "options": [
      "Commit the playbook from VS Code Source Control",
      "Push the branch to the configured Git remote",
      "Delete the .git directory so VS Code can export a zip",
      "Copy site.yml into /etc/ansible on the control node",
      "Run ansible-navigator builder as the Git push mechanism"
    ],
    "correct": [0, 1],
    "explain": "EX294 pairs VS Code playbook authoring with pushing to Git: commit, then push. The option \"Run ansible-navigator builder as the Git push mechanism\" builds execution environments; it does not update a Git remote."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0226",
    "obj": "7",
    "level": 2,
    "topic": "VS Code",
    "ref": "https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux",
    "q": "VS Code Source Control shows <code>site.yml</code> as U (untracked). What should you do before a commit?",
    "options": [
      "Push immediately so Git will add the untracked file",
      "Run ansible-playbook from the editor to stage site.yml",
      "Close VS Code so it writes an automatic commit",
      "Stage site.yml (git add) in Source Control, then commit"
    ],
    "correct": 3,
    "explain": "Untracked files must be staged (git add / the + in Source Control) before commit. The option \"Push immediately so Git will add the untracked file\" sends existing commits; push does not stage working-tree files."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0227",
    "obj": "7",
    "level": 4,
    "topic": "VS Code",
    "ref": "https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux",
    "q": "What is the Ansible development container for in the VS Code workflow?",
    "options": [
      "Replacing managed nodes with the VS Code window",
      "Providing ansible-navigator and collections inside the container",
      "Building production VM images from ansible.cfg in the editor",
      "Storing Vault passwords in settings.json as plain text"
    ],
    "correct": 1,
    "explain": "The Ansible dev container is the control-node toolchain (navigator, collections, Python) used from VS Code. The option \"Replacing managed nodes with the VS Code window\" mixes the editor with the hosts in inventory; nodes stay separate."
  },
  {
    "mode": "exam",
    "type": "multi",
    "id": "rhce-0228",
    "obj": "7",
    "level": 3,
    "topic": "VS Code",
    "ref": "https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux",
    "q": "From VS Code with the Ansible extension, pick TWO tasks the EX294 VS Code objective lists.",
    "options": [
      "Create playbooks and push them to a Git repository",
      "Configure ansible-navigator",
      "Compile a custom Linux kernel for each managed node",
      "Disable Git so the editor can save YAML files",
      "Convert playbooks into systemd units automatically"
    ],
    "correct": [0, 1],
    "explain": "The official VS Code bullets are: create playbooks and push them to Git, configure ansible-navigator, and run playbooks in an Ansible development container. The option \"Disable Git so the editor can save YAML files\" contradicts the push-to-Git requirement."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0229",
    "obj": "7",
    "level": 3,
    "topic": "VS Code",
    "ref": "https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux",
    "q": "VS Code is open on an empty folder. How do you get the lab Git repository into this workspace?",
    "options": [
      "ansible-navigator run git clone from the palette",
      "Set git.autoCommit in VS Code Settings to the Git URL",
      "Clone the repo from VS Code or run git clone in its terminal",
      "Paste the Git URL into ansible-navigator.yml as app: clone"
    ],
    "correct": 2,
    "explain": "VS Code's Git UI and a terminal git clone both create the working tree in the workspace. The option \"Paste the Git URL into ansible-navigator.yml as app: clone\" invents a navigator app value; clone is a Git operation, not a navigator subcommand."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0230",
    "obj": "7",
    "level": 4,
    "topic": "VS Code",
    "ref": "https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux",
    "q": "You committed <code>site.yml</code> in VS Code Source Control, but the Git remote still lacks that playbook. What is the next step?",
    "options": [
      "Push the commit to the Git remote from VS Code",
      "git clone the same URL over the existing working tree",
      "ansible-navigator replay of the local commit object",
      "Copy .git/objects onto each managed node with fetch"
    ],
    "correct": 0,
    "explain": "Commit is local; push updates the remote, which is the VS Code \"push them to a Git repository\" step. The option \"git clone the same URL over the existing working tree\" would fight the existing repo instead of publishing the commit."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0231",
    "obj": "7",
    "level": 3,
    "topic": "VS Code",
    "ref": "https://docs.ansible.com/projects/navigator/settings/",
    "q": "Inside the VS Code Ansible development container, a playbook run should honor the workspace navigator config. Which pair does that?",
    "options": [
      "Export ANSIBLE_CONFIG on each managed node from the editor",
      "Workspace ansible-navigator.yml, then ansible-navigator run in the container",
      "Store navigator settings in authorized_keys on the control node",
      "Use ansible-playbook --syntax-check as the container runtime"
    ],
    "correct": 1,
    "explain": "Navigator loads ./ansible-navigator.yml from the project directory; running ansible-navigator run inside the VS Code dev container uses that file plus the container's EE. The option \"Use ansible-playbook --syntax-check as the container runtime\" is a parse check, not the containerized run path."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0232",
    "obj": "1",
    "level": 3,
    "topic": "Shell scripts",
    "ref": "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam",
    "q": "Given: <pre>for f in /etc/nginx/conf.d/*.conf; do echo \"$f\"; done</pre>With two matching files, how many lines does echo print?",
    "options": [
      "One line listing both paths",
      "Two lines, one path per iteration",
      "Zero lines until glob becomes a play variable",
      "One line per character in each filename"
    ],
    "correct": 1,
    "explain": "The for loop runs once per glob match, so two files yield two echo lines. The option \"One line listing both paths\" would need a single echo of the unquoted glob or \"$@\"-style aggregation, which this loop does not do."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0233",
    "obj": "1",
    "level": 3,
    "topic": "RHCSA automation",
    "ref": "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam",
    "q": "Given: you must persistently mount an XFS filesystem by UUID on RHEL. Which RHCSA-style step comes first on a blank disk?",
    "options": [
      "Add an ansible.posix.mount task before any partition exists",
      "Create a partition and filesystem, then record UUID from blkid",
      "Set ansible.cfg remote_tmp before any storage exists on the host",
      "Run ansible-navigator collections before formatting"
    ],
    "correct": 1,
    "explain": "UUID mounts require a formatted filesystem; partition and mkfs precede fstab or Ansible mount. The option \"Add an ansible.posix.mount task before any partition exists\" skips storage preparation the RHCSA storage objectives expect first."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0234",
    "obj": "1",
    "level": 4,
    "topic": "Shell scripts",
    "ref": "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam",
    "q": "Given: <pre>#!/bin/bash\n[[ -f /etc/hosts ]] && echo ok || echo missing</pre>When /etc/hosts is absent, what prints?",
    "options": [
      "ok",
      "missing",
      "Both ok and missing",
      "Nothing; [[ ]] cannot test file existence"
    ],
    "correct": 1,
    "explain": "[[ -f /etc/hosts ]] fails when the file is missing, so the || branch prints missing. The option \"ok\" is the success path only when -f succeeds."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0235",
    "obj": "4",
    "level": 3,
    "topic": "Managed nodes",
    "ref": "https://docs.ansible.com/projects/ansible/latest/collections/ansible/builtin/copy_module.html",
    "q": "Given: files/app.conf on the control node must exist on all managed hosts as owner root, group root, and mode 0644. Which module deploys the file and sets owner, group, and mode in one task?",
    "options": [
      "ansible.builtin.fetch to pull remote content to the control node",
      "ansible.builtin.copy with owner, group, and mode parameters",
      "ansible.builtin.get_url downloading from an external URL",
      "ansible.builtin.lineinfile to edit each line manually"
    ],
    "correct": 1,
    "explain": "ansible.builtin.copy pushes a local file to managed hosts and accepts owner, group, and mode for the destination. The option \"ansible.builtin.fetch to pull remote content to the control node\" reverses direction and does not publish a control-node file to targets."
  },
  {
    "mode": "exam",
    "type": "single",
    "id": "rhce-0236",
    "obj": "1",
    "level": 3,
    "topic": "Shell scripts",
    "ref": "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam",
    "q": "Given: <pre>set -e\nfalse\necho after</pre>Does after print?",
    "options": [
      "Yes, because echo is unrelated to false",
      "No; errexit stops the script at false",
      "If false is guarded by an if statement",
      "Yes, when run from an Ansible playbook always"
    ],
    "correct": 1,
    "explain": "set -e exits on a failing simple command, so false prevents echo after from running. The option \"Yes, because echo is unrelated to false\" ignores errexit semantics tested in the analyze-shell-scripts objective."
  }
];
