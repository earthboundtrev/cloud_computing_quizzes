window.RHCE_LAB_TASKS = [
  {
    id: 'rhce-lab-01',
    obj: '1',
    title: 'VG vg_lab, LV lv_data, XFS on /data',
    scenario:
      'Start from a blank node1 container in ~/rhce-lab. Add a loop-backed disk with podman unshare, then use a playbook to create volume group vg_lab and logical volume lv_data, format XFS, and mount /data persistently by UUID in fstab.',
    commands:
      'cd ~/rhce-lab && podman unshare truncate -s 2G storage/loop0.img && podman exec node1 bash -c \'losetup -fP /dev/loop0 ~/rhce-lab/storage/loop0.img\'\n' +
      'ansible-navigator run storage.yml -m stdout\n' +
      'ansible-playbook storage.yml',
    verification:
      'podman exec node1 findmnt /data; podman exec node1 blkid /dev/vg_lab/lv_data\n' +
      'ansible-navigator run storage.yml -m stdout  # second run: changed=0',
    safety:
      'Rootless podman only; never --privileged. Mount only ~/rhce-lab into containers. Use podman unshare for loop/storage prep; no other host paths.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/collections/ansible/posix/mount_module.html',
  },
  {
    id: 'rhce-lab-02',
    obj: '1',
    title: 'dev1 in devops with SSH key and group sudo',
    scenario:
      'On node2, create local user dev1 as a member of group devops. Install dev1’s SSH public key for key-only login, and grant passwordless sudo to %devops via a drop-in under /etc/sudoers.d/.',
    commands:
      'cd ~/rhce-lab && ansible-navigator run users-node2.yml -m stdout -l node2\n' +
      'ssh -i keys/dev1 node2 sudo id -u',
    verification:
      'podman exec node2 id dev1; podman exec node2 sudo -l -U dev1 | grep devops\n' +
      'ansible-navigator run users-node2.yml -m stdout  # idempotent: changed=0',
    safety:
      'Rootless podman; no --privileged. Bind-mount ~/rhce-lab only (keys and playbooks). Do not store private keys outside the lab tree.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/collections/ansible/builtin/user_module.html',
  },
  {
    id: 'rhce-lab-03',
    obj: '1',
    title: 'Predict and run check.sh',
    scenario:
      'You are given scripts/check.sh using if/for and $?. For three fixed argument sets, write your predicted stdout and exit codes on paper, then run the script inside node1 and reconcile any mismatch.',
    commands:
      'cd ~/rhce-lab && podman exec node1 bash scripts/check.sh alpha\n' +
      'podman exec node1 bash scripts/check.sh beta\n' +
      'podman exec node1 bash scripts/check.sh gamma',
    verification:
      'Compare your three predictions to actual output and echo $? after each run. Re-run any input; output and exit code must match prediction.',
    safety:
      'Run only the provided script in node1; rootless podman, no --privileged, ~/rhce-lab mounts only.',
    ref: 'https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-ansible-automation-exam',
  },
  {
    id: 'rhce-lab-04',
    obj: '2',
    title: 'ansible-doc for SELinux boolean module',
    scenario:
      'Without opening a browser first, use ansible-doc (via ansible-navigator) to identify the collection module that manages SELinux booleans and the parameter that sets persistent on/off state.',
    commands:
      'cd ~/rhce-lab && ansible-navigator doc ansible.posix.seboolean -m stdout\n' +
      'ansible-doc ansible.posix.seboolean | less',
    verification:
      'Note the FQCN and the boolean/persistent parameters from the doc output. ansible-navigator doc ansible.posix.seboolean -m stdout exits 0.',
    safety:
      'Documentation-only on control EE; rootless podman, no --privileged, workspace under ~/rhce-lab only.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/collections/ansible/posix/seboolean_module.html',
  },
  {
    id: 'rhce-lab-05',
    obj: '2',
    title: 'Inventory graph, package loop, when on facts',
    scenario:
      'Author an INI inventory with web and db groups plus prod:children. Write a play that loops package names per group and uses when with gathered facts (for example ansible_os_family) so only the intended hosts install each package.',
    commands:
      'cd ~/rhce-lab && ansible-navigator inventory -i inventory --graph -m stdout\n' +
      'ansible-navigator run packages.yml -m stdout',
    verification:
      'ansible-navigator inventory -i inventory --graph -m stdout shows prod children; second playbook run reports changed=0 on all hosts.',
    safety:
      'Rootless podman lab network; no --privileged; inventory and playbooks live only under ~/rhce-lab.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/inventory_guide/intro_inventory.html',
  },
  {
    id: 'rhce-lab-06',
    obj: '3',
    title: 'ansible.cfg and ansible-navigator.yml',
    scenario:
      'Create ansible.cfg pointing at your inventory, remote_user ansible, and host_key_checking disabled for the lab. Add ansible-navigator.yml selecting the execution environment image and stdout mode for grading.',
    commands:
      'cd ~/rhce-lab && ansible-navigator config dump -m stdout\n' +
      'ansible-navigator run site.yml -m stdout --check',
    verification:
      'ansible-navigator config dump -m stdout lists inventory path, remote_user, and EE image from your files. --check completes without config errors.',
    safety:
      'Rootless podman EE; never --privileged; mount only ~/rhce-lab into the control container.',
    ref: 'https://docs.ansible.com/projects/ansible-navigator/en/latest/config/',
  },
  {
    id: 'rhce-lab-07',
    obj: '3',
    title: 'Static INI inventory and group_vars/web',
    scenario:
      'Build a static INI inventory with multiple groups, ansible_host aliases for node1–node3, and group_vars/web.yml defining variables consumed by a simple debug or package task targeting web.',
    commands:
      'cd ~/rhce-lab && ansible-navigator inventory -i inventory --list -m stdout\n' +
      'ansible-navigator run web-vars.yml -m stdout -l web',
    verification:
      'List output shows merged host and group vars for web hosts. Re-run web-vars.yml: changed=0 where only debug runs.',
    safety:
      'Rootless podman; no --privileged; keep inventory and group_vars under ~/rhce-lab only.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/inventory_guide/intro_inventory.html',
  },
  {
    id: 'rhce-lab-08',
    obj: '4',
    title: 'SSH key pair to ansible on all nodes',
    scenario:
      'On the control node generate an ed25519 key pair stored in ~/rhce-lab/keys. Use a play to install the public key for user ansible on node1–node3 and confirm key-based SSH works.',
    commands:
      'cd ~/rhce-lab && ssh-keygen -t ed25519 -f keys/ansible -N ""\n' +
      'ansible-navigator run ssh-keys.yml -m stdout\n' +
      'ssh -i keys/ansible ansible@node1 true',
    verification:
      'ssh -i keys/ansible ansible@node1 true (and node2/node3) exit 0. Second playbook run: changed=0.',
    safety:
      'Rootless podman; no --privileged; keys only under ~/rhce-lab with restrictive permissions.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/collections/ansible/posix/authorized_key_module.html',
  },
  {
    id: 'rhce-lab-09',
    obj: '4',
    title: 'Passwordless sudo for ansible',
    scenario:
      'Configure sudo on every managed node so user ansible can become root without a password. Validate with a short play that runs a command as become: true and inspects effective UID.',
    commands:
      'cd ~/rhce-lab && ansible-navigator run sudo-ansible.yml -m stdout\n' +
      'ansible-playbook sudo-ansible.yml',
    verification:
      'Play output includes cmd that prints uid=0 on each host. Re-run: changed=0.',
    safety:
      'Lab-only sudo drop-ins; rootless podman, no --privileged, ~/rhce-lab mount only.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_privilege_escalation.html',
  },
  {
    id: 'rhce-lab-10',
    obj: '4',
    title: 'Deploy /etc/motd and directory tree',
    scenario:
      'From file content on the control node, push /etc/motd and replicate a small directory tree (for example /opt/app/bin and conf) onto node1 using copy or synchronize modules.',
    commands:
      'cd ~/rhce-lab && ansible-navigator run motd-tree.yml -m stdout -l node1\n' +
      'podman exec node1 cat /etc/motd',
    verification:
      'podman exec node1 cat /etc/motd matches files/motd; podman exec node1 ls -R /opt/app shows tree. Second run changed=0.',
    safety:
      'Rootless podman; no --privileged; source files only from ~/rhce-lab/files on the control mount.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/collections/ansible/builtin/copy_module.html',
  },
  {
    id: 'rhce-lab-11',
    obj: '5',
    title: 'ansible-navigator run and ansible-playbook',
    scenario:
      'Run the same site.yml twice using ansible-navigator run, then twice with ansible-playbook, against the full inventory. Confirm both entry points apply the same desired state.',
    commands:
      'cd ~/rhce-lab && ansible-navigator run site.yml -m stdout\n' +
      'ansible-navigator run site.yml -m stdout\n' +
      'ansible-playbook site.yml && ansible-playbook site.yml',
    verification:
      'Second navigator and second ansible-playbook runs each show changed=0 (or only unavoidable handlers). Both tools exit 0.',
    safety:
      'Rootless podman EE; never --privileged; project directory ~/rhce-lab only on mounts.',
    ref: 'https://docs.ansible.com/projects/ansible-navigator/en/latest/execution/',
  },
  {
    id: 'rhce-lab-12',
    obj: '5',
    title: 'Find a collection module with navigator',
    scenario:
      'List installed collections with ansible-navigator, pick a module from an installed collection (not ansible.builtin), open its doc in navigator, then call that module in a small playbook task.',
    commands:
      'cd ~/rhce-lab && ansible-navigator collections -m stdout\n' +
      'ansible-navigator doc <your.collection.module> -m stdout\n' +
      'ansible-navigator run collection-demo.yml -m stdout',
    verification:
      'collections and doc commands succeed; playbook run completes; second run changed=0.',
    safety:
      'Rootless podman; no --privileged; install collections to ~/rhce-lab/collections only.',
    ref: 'https://docs.ansible.com/projects/ansible-navigator/en/latest/collections/',
  },
  {
    id: 'rhce-lab-13',
    obj: '5',
    title: 'Navigator inventory list and config dump',
    scenario:
      'Use ansible-navigator alone to inspect effective inventory (graph and list) and dump merged configuration so you can explain which settings apply to a run against node2.',
    commands:
      'cd ~/rhce-lab && ansible-navigator inventory -i inventory --graph -m stdout\n' +
      'ansible-navigator inventory -i inventory --list -m stdout\n' +
      'ansible-navigator config dump -m stdout',
    verification:
      'Graph shows group ancestry; --list JSON includes node2 vars; config dump matches ansible.cfg and env. Re-run inventory: identical output.',
    safety:
      'Read-only inspection; rootless podman, no --privileged, ~/rhce-lab only.',
    ref: 'https://docs.ansible.com/projects/ansible-navigator/en/latest/inventory/',
  },
  {
    id: 'rhce-lab-14',
    obj: '6',
    title: 'git clone, add inventory and site.yml, commit',
    scenario:
      'Clone the provided lab playbooks remote into ~/rhce-lab, add inventory and site.yml with a minimal play, then commit with a meaningful message.',
    commands:
      'cd ~/rhce-lab && git clone <lab-remote-url> playbooks && cd playbooks\n' +
      'git add inventory site.yml && git commit -m "Add inventory and site playbook"',
    verification:
      'git status clean; git log --oneline -1 shows your commit. ansible-navigator run site.yml -m stdout succeeds from playbooks/.',
    safety:
      'Rootless podman unaffected; keep repo under ~/rhce-lab; no --privileged; no secrets in commits.',
    ref: 'https://git-scm.com/docs/git-clone',
  },
  {
    id: 'rhce-lab-15',
    obj: '6',
    title: 'Selective git add',
    scenario:
      'With several new and modified files in the repo, stage only inventory and roles/webserver with git add <path>, leaving other untracked files unstaged for a focused commit.',
    commands:
      'cd ~/rhce-lab/playbooks && git status --short\n' +
      'git add inventory roles/webserver\n' +
      'git commit -m "Stage web role and inventory only"',
    verification:
      'git status --short after commit shows remaining ?? or M files not included; git diff --cached was empty before commit except chosen paths.',
    safety:
      'Git metadata only under ~/rhce-lab; vault password files chmod 0600 if present; no --privileged containers.',
    ref: 'https://git-scm.com/docs/git-add',
  },
  {
    id: 'rhce-lab-16',
    obj: '7',
    title: 'VS Code Ansible extension: role and Git push',
    scenario:
      'In VS Code with the Ansible extension, create site.yml that applies a role, commit from the dev workspace, and push to the lab remote so the control host can pull the same revision.',
    commands:
      'cd ~/rhce-lab/playbooks && git pull\n' +
      'git log --oneline -3\n' +
      'ansible-navigator run site.yml -m stdout',
    verification:
      'git log on control shows the pushed commit; remote matches origin. Playbook run against inventory succeeds twice (second changed=0).',
    safety:
      'Rootless podman; mount only ~/rhce-lab; extension runs in dev container without --privileged.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_reuse_roles.html',
  },
  {
    id: 'rhce-lab-17',
    obj: '7',
    title: 'ansible-navigator.yml in dev container',
    scenario:
      'Open ~/rhce-lab in the Ansible VS Code dev container, configure ansible-navigator.yml for the bundled EE image and stdout mode, then run site.yml from the integrated terminal.',
    commands:
      'cd ~/rhce-lab && ansible-navigator run site.yml -m stdout\n' +
      'ansible-navigator images -m stdout',
    verification:
      'Run output names the EE image from ansible-navigator.yml. Second run changed=0; images list includes that image.',
    safety:
      'Dev container uses rootless podman; no --privileged; workspace bind is ~/rhce-lab only.',
    ref: 'https://docs.ansible.com/projects/ansible-navigator/en/latest/settings/',
  },
  {
    id: 'rhce-lab-18',
    obj: '8',
    title: 'register command output and when',
    scenario:
      'Write a play that registers output from a command or shell task and applies a follow-up task only when registered stdout matches a pattern (for example a package missing).',
    commands:
      'cd ~/rhce-lab && ansible-navigator run register-when.yml -m stdout\n' +
      'ansible-navigator run register-when.yml -m stdout',
    verification:
      'First run may change state; second run must show changed=0 on all hosts. Register var appears in -v output when condition triggers.',
    safety:
      'Rootless podman; no --privileged; commands limited to lab inventory hosts.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_conditionals.html',
  },
  {
    id: 'rhce-lab-19',
    obj: '8',
    title: 'block, rescue, always fallback repo',
    scenario:
      'Use block/rescue/always so a failing package install from the default repo triggers rescue tasks that configure a local mirror and install the package, with always logging cleanup.',
    commands:
      'cd ~/rhce-lab && ansible-navigator run block-rescue.yml -m stdout -e force_fail=true\n' +
      'ansible-navigator run block-rescue.yml -m stdout',
    verification:
      'Output shows rescue path when forced; package ends installed. Second full run without force: changed=0.',
    safety:
      'Rootless podman nodes; no --privileged; mirror URLs and repo files only under ~/rhce-lab.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_blocks.html',
  },
  {
    id: 'rhce-lab-20',
    obj: '8',
    title: 'httpd enabled with custom index.html',
    scenario:
      'Drive node1 to the desired state: httpd package installed, service enabled and started, and a custom index.html served on port 80.',
    commands:
      'cd ~/rhce-lab && ansible-navigator run httpd.yml -m stdout -l node1\n' +
      'curl -s http://node1/',
    verification:
      'curl http://node1 returns your index.html body; podman exec node1 systemctl is-enabled httpd is enabled. Second playbook run changed=0.',
    safety:
      'Rootless podman; no --privileged; content templates stored under ~/rhce-lab only.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/collections/ansible/builtin/service_module.html',
  },
  {
    id: 'rhce-lab-21',
    obj: '9',
    title: 'webserver role with handlers and templates',
    scenario:
      'Author role webserver with tasks, handlers, templates, and defaults, then apply it from site.yml so node1 serves templated content and httpd restarts only when config changes.',
    commands:
      'cd ~/rhce-lab && ansible-navigator run site.yml -m stdout --tags webserver\n' +
      'curl -s http://node1/',
    verification:
      'Page content matches template; first handler run restarts httpd once; immediate re-run changed=0 and no second restart.',
    safety:
      'Rootless podman; no --privileged; role tree under ~/rhce-lab/roles only.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_reuse_roles.html',
  },
  {
    id: 'rhce-lab-22',
    obj: '9',
    title: 'Install roles and collections from requirements.yml',
    scenario:
      'Declare external roles and collections in requirements.yml with paths under ./collections. Install them with ansible-galaxy and use at least one installed artifact in a playbook.',
    commands:
      'cd ~/rhce-lab && ansible-galaxy collection install -r requirements.yml -p ./collections\n' +
      'ansible-galaxy role install -r requirements.yml -p ./roles\n' +
      'ansible-navigator run galaxy-site.yml -m stdout',
    verification:
      'ansible-galaxy collection list shows expected collections from ./collections. Playbook succeeds; second run changed=0.',
    safety:
      'Rootless podman; no --privileged; galaxy installs only into ~/rhce-lab paths.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/galaxy/user_guide.html',
  },
  {
    id: 'rhce-lab-23',
    obj: '9',
    title: 'redhat.rhel_system_roles.timesync',
    scenario:
      'Install redhat.rhel_system_roles and apply the timesync role with timesync_ntp_servers pointing at the lab NTP source so chrony on node1 synchronizes.',
    commands:
      'cd ~/rhce-lab && ansible-galaxy collection install redhat.rhel_system_roles -p ./collections\n' +
      'ansible-navigator run timesync.yml -m stdout -l node1',
    verification:
      'podman exec node1 chronyc sources shows configured peers. Second playbook run changed=0.',
    safety:
      'Rootless podman; no --privileged; collections path ~/rhce-lab/collections only.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/collections/redhat/rhel_system_roles/timesync_role.html',
  },
  {
    id: 'rhce-lab-24',
    obj: '10',
    title: 'Repo, httpd, firewalld http service',
    scenario:
      'Configure a custom yum/dnf repository on node1, install httpd from it, enable the service persistently, and open the firewalld http service in the default zone.',
    commands:
      'cd ~/rhce-lab && ansible-navigator run stack-node1.yml -m stdout -l node1\n' +
      'podman exec node1 firewall-cmd --list-services',
    verification:
      'podman exec node1 firewall-cmd --list-services includes http; systemctl is-active httpd. Second run changed=0.',
    safety:
      'Rootless podman; no --privileged; repo metadata served from ~/rhce-lab mounts only.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/collections/ansible/posix/firewalld_module.html',
  },
  {
    id: 'rhce-lab-25',
    obj: '10',
    title: 'Partition, mount, lineinfile, archive logs',
    scenario:
      'On node2 partition a lab disk, mount it with ansible.posix.mount, enforce a line in /etc/issue with lineinfile, and archive /var/log snippets to a tarball with community.general.archive.',
    commands:
      'cd ~/rhce-lab && ansible-navigator run ops-node2.yml -m stdout -l node2\n' +
      'podman exec node2 findmnt /mnt/logs',
    verification:
      'findmnt shows mount; grep pattern in /etc/issue; tar tzf lists archived files. Second playbook run changed=0.',
    safety:
      'Use podman unshare for disk files under ~/rhce-lab/storage; never --privileged; no extra host mounts.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/collections/community/general/archive_module.html',
  },
  {
    id: 'rhce-lab-26',
    obj: '10',
    title: 'Cron, systemd timer, SELinux, users and sudo',
    scenario:
      'On node3 configure a cron job and a systemd timer unit, set SELinux booleans and file context with modules, and ensure groups/users exist with sudo for a designated group.',
    commands:
      'cd ~/rhce-lab && ansible-navigator run ops-node3.yml -m stdout -l node3\n' +
      'podman exec node3 crontab -l',
    verification:
      'crontab -l and systemctl list-timers show units; semanage fcontext -l | grep your path; id and sudo -l for test user. Second run changed=0.',
    safety:
      'Rootless podman; no --privileged; sudoers fragments validated with visudo -cf inside node only.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/collections/ansible/builtin/cron_module.html',
  },
  {
    id: 'rhce-lab-27',
    obj: '11',
    title: 'Jinja2 /etc/hosts or vhost from inventory',
    scenario:
      'Template /etc/hosts (or an httpd vhost) using a loop over groups[\'web\'] and hostvars so each web member appears with the correct address and name.',
    commands:
      'cd ~/rhce-lab && ansible-navigator run templates.yml -m stdout -l web\n' +
      'podman exec node1 cat /etc/hosts',
    verification:
      'Rendered file on each web host lists every web inventory host. Second run changed=0 unless facts change.',
    safety:
      'Rootless podman; no --privileged; templates under ~/rhce-lab/roles or templates only.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/collections/ansible/builtin/template_module.html',
  },
  {
    id: 'rhce-lab-28',
    obj: '11',
    title: 'Vault secrets.yml with password file and rekey',
    scenario:
      'Create group_vars or vars secrets.yml encrypted with ansible-vault. Run a playbook that consumes vaulted variables via --vault-password-file pointing at a mode-0600 file in ~/rhce-lab, then rekey the vault with ansible-vault rekey.',
    commands:
      'cd ~/rhce-lab && chmod 0600 vault-pass && ansible-vault encrypt group_vars/secrets.yml\n' +
      'ansible-navigator run vault-site.yml -m stdout --vault-password-file vault-pass\n' +
      'ansible-vault rekey group_vars/secrets.yml --vault-password-file vault-pass',
    verification:
      'ansible-vault view group_vars/secrets.yml --vault-password-file vault-pass works after rekey with new pass file. Playbook run twice: second changed=0.',
    safety:
      'Rootless podman; no --privileged; vault-pass and secrets only in ~/rhce-lab, vault-pass mode 0600, never commit vault-pass.',
    ref: 'https://docs.ansible.com/projects/ansible/latest/vault_guide/index.html',
  },
];