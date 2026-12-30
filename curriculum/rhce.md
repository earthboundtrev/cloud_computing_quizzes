# RHCE / EX294 curriculum plan

- **Track:** `rhce` in `earthboundtrev/cloud_computing_quizzes`. Baseline is main `ea8b400` (168 MCQs in `data/rhce-questions.js`).
- **Purpose:** Anchor the rework of PR #235 (#18). That PR was reviewed as **CHANGES**; see `reviews/curriculum-pr235.md`.
- **Written:** 2026-12-30 (ET), read-only. No curriculum folder existed before this file.
- **Sources:** Only official Red Hat and docs.ansible.com pages, all fetched 2026-12-30. No brain-dump or leaked exam content was used.

## 1. Exam facts

Source for this section: https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux (fetched 2026-12-30, HTTP 200), unless another source is named.

| Fact | What Red Hat says |
|---|---|
| Code | EX294. Status: active. |
| Current title | **Red Hat Certified Advanced System Administrator in Ansible Exam (EX294)**. Passing it "counts towards earning Red Hat Certified Engineer in Ansible and Red Hat Certified Architect in Ansible". |
| Format | "The performance-based … exam (EX294)". "This hands-on, practical exam requires you to use Red Hat Ansible Automation Platform (AAP) playbooks". Candidates get multiple systems and must create playbooks. Grading runs those playbooks "against freshly installed systems". "Configurations must persist after reboot". There is no internet access, and the product documentation is usually available. The Red Hat Certification Program Guide (https://docs.redhat.com/en/documentation/red_hat_learning_subscription/1-latest/html-single/red_hat_certification_program_guide/index, fetched 2026-12-30) says: "There are no multiple-choice questions." |
| Duration | **Not stated on the current page.** The older RHEL 9 page said "a single section lasting four hours", but that URL now returns 301 to the current page. Treat 4 hours as historical and unconfirmed. |
| Passing score | **Not published** on the exam page or in the program guide. The app's 70% is an internal practice threshold, not a Red Hat figure. |
| Domain weights | **Not published.** |
| Versions | **Not named.** The page says: "Objectives listed for this exam are based on the most recent Red Hat product version available." The RHEL 10 / ansible-core 2.16 / AAP 2.6 baseline comes from the **AU294 course** page (https://www.redhat.com/en/services/training/au294-red-hat-linux-automation-with-ansible, fetched 2026-12-30). If the app mentions it, label it "AU294 course baseline", never "exam version". |
| Prerequisites | RHCSA-level skills (RH124 + RH134, RH199, or equivalent experience) and AU294 or equivalent experience. |

## 2. The 11 official objectives (verbatim, in Red Hat's order)

Source: the EX294 page above, "Study points for the exam" (fetched 2026-12-30).

**Weighting:** 1/11 each (about 9.09%). This is an **assumption**: Red Hat publishes no weights. Keep `OBJECTIVES_WEIGHTS_NOT_PUBLISHED = true` and add a comment saying the equal split is an app convention.

1. **Be able to perform all tasks expected of a Red Hat Certified System Administrator**
   - Understand and use essential tools
   - Operate running systems
   - Configure local storage
   - Create and configure file systems
   - Deploy, configure, and maintain systems
   - Manage users and groups
   - Manage security
   - Be able to analyze simple shell scripts
2. **Understand core components of Ansible**
   - Inventories
   - Modules
   - Variables
   - Facts
   - Loops
   - Conditional tasks
   - Plays
   - Handling task failure
   - Playbooks
   - Configuration files
   - Roles
   - Use provided documentation to look up specific information about Ansible modules and commands
3. **Configure Ansible**
   - Create and modify ansible.cfg
   - Modify ansible-navigator.yml
   - Create a static host inventory file
   - Create and use static inventories to define groups of hosts
4. **Configure Ansible managed nodes**
   - Create and distribute SSH keys to managed nodes
   - Configure privilege escalation on managed nodes
   - Deploy files to managed nodes
5. **Run playbooks**
   - Know how to run playbooks with ansible-navigator and ansible-playbook
   - Use ansible-navigator to find new modules in available Ansible Content Collections and use them
   - Use ansible-navigator to create inventories and configure the Ansible environment
6. **Perform basic source control operations using Git**
   - Clone a Git repository
   - Add files to a Git repository
7. **Be familiar with Visual Studio Code (VS Code) and be able to perform the following tasks from within the editor:**
   - Create playbooks and push them to a Git repository
   - Configure ansible-navigator
   - Run playbooks using an Ansible development container
8. **Create Ansible plays and playbooks**
   - Know how to work with commonly used Ansible modules
   - Use variables to retrieve the results of running a command
   - Use conditionals to control play execution
   - Configure error handling
   - Create playbooks to configure systems to a specified state
9. **Use roles and Ansible Content Collections**
   - Create and work with roles
   - Install roles and use them in playbooks
   - Install Content Collections and use them in playbooks
   - Obtain a set of related roles, supplementary modules, and other content from content collections, and use them in a playbook.
10. **Automate standard RHCSA tasks using Ansible modules that work with:**
    - Software packages and repositories
    - Services
    - Firewall rules
    - File systems
    - Storage devices
    - File content
    - Archiving
    - Task scheduling
    - Security
    - Users and groups
11. **Manage content**
    - Create and use templates to create customized configuration files
    - Use Ansible Vault in playbooks to protect sensitive data

## 3. Old catalog mapping (main `ea8b400`)

Main `data/rhce-objectives.js` has `OBJECTIVES_SOURCE` = `https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam`, which returns **HTTP 404**. It also has `OBJECTIVES_VERIFIED = '2026-11-02'` and six domains that follow an older outline.

Each of the 168 items was read and assigned to the official objective its content actually tests:

| Main catalog | Items | Where the content belongs (official #) |
|---|---:|---|
| `1a` Be able to perform all RHCSA tasks (weight null) | **0** | 1: empty |
| `2a` Understand core components of Ansible | 59 | 10: 44 · 11: 10 (Vault) · 4: 3 · 2: 2 |
| `3a` Install and configure an Ansible control node | 13 | 2: 6 · 3: 6 · 5: 1 |
| `4a` Configure Ansible managed nodes | 30 | 9: 16 (all Roles) · 3: 8 · 4: 5 · 8: 1 |
| `5a` Script administration tasks | 15 | 2: 12 · 8: 1 · 11: 1 · 9: 1 |
| `6a` Create Ansible plays and playbooks | 51 | 8: 20 · 11: 12 (Templates) · 2: 10 · 9: 4 · 5: 3 · 4: 2 |

Content-based counts on main: **1: 0 · 2: 30 · 3: 14 · 4: 10 · 5: 4 · 6: 0 · 7: 0 · 8: 22 · 9: 21 · 10: 44 · 11: 23**.

Gaps on main:
- Objective 1 (RHCSA tasks, including shell scripts), Git and VS Code have no items.
- ansible-navigator and collections are nearly absent.

Known legacy defects to fix by hand:
- `rhce-0002`: the key is "group: hosts syntax", but its own explanation describes the `[groupname]` section header.
- `rhce-0004`: the explanation cites `ansible.posix.systemd`. The module is `ansible.builtin.systemd_service`, and `systemd` is its alias.

**What PR #235 got wrong:**
- It split "Be able to analyze simple shell scripts" into its own domain, giving **12 objectives at 1/12**. That bullet belongs inside objective 1, so the official count is 11.
- It claimed "RHEL 10 / ansible-core 2.16" and "AAP 2.6" as the exam blueprint. Those versions come from the AU294 course page, not the exam page.
- It kept the **404** `OBJECTIVES_SOURCE`.
- It reached 17–22 items per domain by round-robin re-tagging. For example, 0 of the 11 legacy items tagged VS Code mention VS Code.
- It used `https://docs.ansible.com/ansible/latest/` as the `ref` on every item. That URL returns **301**.

## 4. Targets per objective (about 231 MCQs)

Rules for the targets:
- Keep every legacy item. Objective 10 stays at 44 because its items are valid.
- Add 63 new items, numbered from `rhce-0169` upward.
- Retag legacy items by content, using the mapping in section 3.

| # | Objective (short) | Main (by content) | New | Target | Share vs 9.09% | #169 |
|---|---|---:|---:|---:|---:|---|
| 1 | RHCSA tasks + analyze shell scripts | 0 | +20 | 20 | 8.7% | ok |
| 2 | Core components (+ ansible-doc) | 30 | +0 | 30 | 13.0% | ok |
| 3 | Configure Ansible | 14 | +6 | 20 | 8.7% | ok |
| 4 | Managed nodes | 10 | +8 | 18 | 7.8% | ok |
| 5 | Run playbooks (navigator / ansible-playbook) | 4 | +14 | 18 | 7.8% | ok |
| 6 | Git | 0 | +10 | 10 | 4.3% | ok |
| 7 | VS Code + dev container | 0 | +10 | 10 | 4.3% | ok |
| 8 | Create plays and playbooks | 22 | +0 | 22 | 9.5% | ok |
| 9 | Roles and Content Collections | 21 | +0 | 21 | 9.1% | ok |
| 10 | Automate RHCSA tasks | 44 | +0 | 44 | 19.0% | **warn** (+9.9 pts) |
| 11 | Manage content (templates, Vault) | 23 | +0 | 23 | 10.0% | ok |
| | **Total** | **168** | **+63** | **231** | | |

- **The objective 10 warning is accepted.** Clearing it would need about 313 items, or deleting valid items. Do not re-tag items to hide it.
- Every objective has at least 10 items, and none has 0.
- Objectives 6 and 7 sit just above the 4.09% floor. If items are ever retired there, top them back up.

**Level mix (L1–L5), bank-wide:** about 10 / 20 / 35 / 25 / 10%.
- At least 50% of items should be L3 or higher.
- At least 40% of items should be snippet or output stems ("read this playbook or output: what happens, or what is wrong?").

**Answer-type mix:** at least 15% multi-answer ("Pick TWO"). Convert an item to multi-answer only when two options are genuinely correct.

**Key sub-topics and correct FQCNs.** Every URL below returned first-hop HTTP 200 with no `Location` on 2026-12-30. The module pages live under `https://docs.ansible.com/projects/ansible/latest/collections/`.

| # | Key sub-topics | Modules / commands and refs |
|---|---|---|
| 1 | Shell and text tools, permissions, systemd and journal, LVM and filesystems, users and groups, SELinux, cron and timers; reading `if`/`for`/`case`, `$?`, `$1`, `[[ ]]` | RHCSA objectives: https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam |
| 2 | INI and YAML inventories, groups and children, variables and facts, loops, `when`, plays, `ignore_errors`/`failed_when`, handlers, `ansible-doc` | `ansible.builtin.setup`; `…/ansible/builtin/setup_module.html`; https://docs.ansible.com/projects/ansible/latest/inventory_guide/intro_inventory.html; https://docs.ansible.com/projects/ansible/latest/cli/ansible-doc.html |
| 3 | `ansible.cfg` (`inventory`, `remote_user`, `host_key_checking`, `roles_path`), `ansible-navigator.yml` (execution environment, mode), static inventory groups | https://docs.ansible.com/projects/ansible/latest/reference_appendices/config.html; https://docs.ansible.com/projects/navigator/settings/ |
| 4 | Key generation and distribution, `ansible_user`, `become`/`become_user`/`become_method`, deploying files | `ansible.posix.authorized_key`, `ansible.builtin.copy`, `ansible.builtin.fetch`; `…/ansible/posix/authorized_key_module.html`; https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_privilege_escalation.html |
| 5 | `ansible-navigator run`, stdout vs interactive mode, `ansible-playbook --syntax-check`/`--check`/`--limit`, `ansible-navigator doc`, `collections`, `inventory` | https://docs.ansible.com/projects/navigator/subcommands/; https://docs.ansible.com/projects/ansible/latest/cli/ansible-playbook.html |
| 6 | `git clone`, `git add`, `git status`, `git commit` | EX294 page (objective 6). Git's own docs are outside the allowed sources, so don't cite them as `ref`. |
| 7 | Ansible extension, `ansible-navigator.yml` in the workspace, dev container, commit and push | EX294 page (objective 7) |
| 8 | `register`, `when`, `block`/`rescue`/`always`, `until`/`retries`, `changed_when`, handlers, tags | https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_error_handling.html; `…/playbooks_blocks.html` |
| 9 | Role structure, `ansible-galaxy role/collection install`, `requirements.yml`, `collections:` keyword, RHEL system roles | `redhat.rhel_system_roles.timesync`, `.selinux`, `.storage`, `.network`, `.firewall`, `.postfix`; https://docs.ansible.com/projects/ansible/latest/collections_guide/collections_installing.html; https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_reuse_roles.html; https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/automating_system_administration_by_using_rhel_system_roles/index |
| 10 | Packages and repos, services, firewall, filesystems, storage, file content, archiving, scheduling, security, users and groups | `ansible.builtin.dnf`, `rpm_key`, `yum_repository`; `ansible.builtin.systemd_service` (alias `systemd`), `service`; **`ansible.posix.firewalld`**; `community.general.parted`, `community.general.filesystem`, `community.general.lvg`, `community.general.lvol`; **`ansible.posix.mount`**; `ansible.builtin.copy`, `lineinfile`, `blockinfile`, `file`; **`community.general.archive`**, `ansible.builtin.unarchive`; `ansible.builtin.cron`, `ansible.posix.at`; `ansible.posix.selinux`, `community.general.sefcontext`, `ansible.posix.seboolean`; `ansible.builtin.user`, `group`. Each has a matching `…/<ns>/<name>_module.html` page. |
| 11 | Jinja2 `{{ }}`, `{% %}`, filters (`default`, `join`, `selectattr`, `map`), `template` options; `ansible-vault create/edit/view/encrypt/decrypt/rekey`, `--ask-vault-pass`, `--vault-password-file`, `--vault-id` | `ansible.builtin.template`; `…/ansible/builtin/template_module.html`; https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_filters.html; https://docs.ansible.com/projects/ansible/latest/vault_guide/vault_encrypting_content.html; `…/vault_using_encrypted_content.html` |

FQCN traps found in PR #235, which must not recur:
- `ansible.builtin.mount`, `ansible.builtin.firewalld` and `ansible.builtin.authorized_key` are wrong. All three are `ansible.posix.*`.
- `ansible.builtin.archive` is wrong. It is `community.general.archive`.
- `ansible.posix.systemd` is wrong.
- `ansible-navigator collections list` is wrong. The subcommand is `ansible-navigator collections`.
- Execution environments are built with `ansible-builder`, not `ansible-navigator`.

## 5. Duolingo-style unit path

Each unit follows the same pattern:
- A short teach card (concept, one annotated snippet, doc link).
- Then 5–8 quiz items.
- Then a lab checkpoint where the unit has one.

**Mastery gate:** at least 80% on the unit quiz, and every lab checkpoint for that unit marked done. A failed gate sends the learner back to the teach card plus the missed items.

**Spaced review:** items answered wrong go into SRS and come back after 1, 3, 7 and 14 days. Each session opens with up to 5 due weak items. Objectives below 70% get extra review.

| Stage | Unit | Objectives | Lab |
|---|---|---|---|
| Foundations | U1 RHCSA refresher | 1 (tools, systems, storage, filesystems) | L1 |
| | U2 Users, security, shell-script reading | 1 | L1 |
| | U3 Ansible core: inventory, modules, plays, `ansible-doc` | 2 | — |
| | U4 Variables, facts, loops, conditionals, failure handling | 2 | — |
| Configure | U5 `ansible.cfg`, `ansible-navigator.yml`, static inventories | 3 | L3 |
| | U6 Managed nodes: SSH keys, become, file deployment | 4 | L4 |
| Run | U7 Running playbooks with navigator and ansible-playbook | 5 | L5 |
| | U8 Git basics; VS Code and the dev container | 6, 7 | L6, L7 |
| Build | U9 Plays and playbooks: register, conditionals, error handling | 8 | L8 |
| | U10 Roles | 9 | L9 |
| | U11 Content Collections and RHEL system roles | 9 | L9 |
| Automate | U12 Packages, repos, services, firewall | 10 | L10 |
| | U13 Storage, filesystems, mounts, file content, archiving | 10 | L10 |
| | U14 Scheduling, security, users and groups | 10 | L10 |
| | U15 Templates and Jinja2 | 11 | L11 |
| | U16 Ansible Vault | 11 | L11 |
| Exam | U17 Mixed review plus the timed practice | all | full lab run |

**Final timed practice:**
- 40 MCQs drawn to the assumed 1/11 mix, with at least 15% multi-answer.
- A 60-minute timer for the MCQ part, which is an app convention.
- Then a 4-hour lab mock of 8–10 lab tasks across objectives. The 4 hours is historical and unconfirmed.
- **Ready** means 3 MCQ runs in a row at 80% or higher with every objective at 70% or higher, plus every lab task completed and idempotent.

### Hands-on lab track (28 tasks, original scenarios)

Every task uses the same lab environment and the same fields.

**Lab environment:** a rootless podman execution environment on the control host, plus 3 managed-node containers (`node1`–`node3`) on a private podman network with SSH. Work in `~/rhce-lab`.

**Fields per task:** setup · target state · commands · idempotency and verification · safety.

**Common commands:**
- `ansible-navigator run site.yml -m stdout`
- `ansible-navigator run site.yml --check -m stdout`
- `ansible-navigator inventory -i inventory -m stdout --list`
- `ansible-playbook site.yml`
- `podman exec node1 <check>`

**Safety rules for every task:**
- Never use `--privileged`.
- Never mount host paths other than `~/rhce-lab`.
- Use `podman unshare` or named volumes for storage work.
- Reset with `podman rm -f node1 node2 node3`, then recreate them.
- Store Vault passwords only in a mode-0600 file inside `~/rhce-lab`.

| ID | Obj | Task (setup → target state) | Key verification |
|---|---|---|---|
| L1.1 | 1 | Blank node1 → create VG `vg_lab` and LV `lv_data` on a loop or volume device, make an XFS filesystem, mount it persistently by UUID | `podman exec node1 findmnt /data`; `blkid` |
| L1.2 | 1 | node2 → user `dev1` in group `devops`, SSH key login, sudo for `%devops` | `id dev1`; `sudo -l -U dev1` |
| L1.3 | 1 | Given `check.sh` with `if`/`for` and `$?` → predict its output and exit code for 3 inputs, then run it | Compare predicted and actual output |
| L2.1 | 2 | Use `ansible-doc` to find the module and parameter that sets an SELinux boolean | `ansible-navigator doc ansible.posix.seboolean -m stdout` |
| L2.2 | 2 | Inventory with `web`, `db` and `prod:children` → play that loops over packages, with `when` on facts | `ansible-navigator inventory -i inventory --graph -m stdout` |
| L3.1 | 3 | Write `ansible.cfg` (inventory, remote_user, host_key_checking) and `ansible-navigator.yml` (EE image, stdout mode) | `ansible-navigator config dump -m stdout` |
| L3.2 | 3 | Static INI inventory with groups, `ansible_host` aliases and a `group_vars/web.yml` | `ansible-navigator inventory --list -m stdout` |
| L4.1 | 4 | Generate a key pair and distribute the public key to the `ansible` user on all nodes | `ssh -i key ansible@node1 true` |
| L4.2 | 4 | Configure passwordless sudo for `ansible` on all nodes | Play with `become: true` runs `id` and returns `uid=0` |
| L4.3 | 4 | Deploy `/etc/motd` and a directory tree from the control node | `podman exec node1 cat /etc/motd` |
| L5.1 | 5 | Run the same playbook with `ansible-navigator run` and with `ansible-playbook` | Both runs succeed; second run shows `changed=0` |
| L5.2 | 5 | Find a module in an installed collection with navigator, then use it | `ansible-navigator collections -m stdout`; `ansible-navigator doc <fqcn> -m stdout` |
| L5.3 | 5 | Use navigator to inspect the inventory and the effective configuration | `ansible-navigator inventory … --list`; `ansible-navigator config dump` |
| L6.1 | 6 | `git clone` the lab repo, add `inventory` and `site.yml`, commit | `git status`; `git log --oneline` |
| L6.2 | 6 | Stage only selected files with `git add <path>`; leave others untracked | `git status --short` |
| L7.1 | 7 | In VS Code with the Ansible extension, create `site.yml` with a role and push it to Git | Commit visible in `git log`; remote updated |
| L7.2 | 7 | Configure `ansible-navigator.yml` in the workspace and run the playbook from the Ansible dev container | Run output shows the EE image in use |
| L8.1 | 8 | Playbook that registers command output and acts on it with `when` | Second run `changed=0` |
| L8.2 | 8 | `block`/`rescue`/`always`: a failing install falls back to a local repo | `rescue` path visible in output |
| L8.3 | 8 | Configure httpd to a specified state: package, service enabled, custom `index.html` | `curl http://node1` |
| L9.1 | 9 | Create role `webserver` with tasks, handlers, templates and defaults; apply it | Page served; handler restarts httpd once |
| L9.2 | 9 | Install a role and a collection from `requirements.yml` into `./collections` | `ansible-galaxy collection list` |
| L9.3 | 9 | Apply `redhat.rhel_system_roles.timesync` with `timesync_ntp_servers` | `podman exec node1 chronyc sources` |
| L10.1 | 10 | Repository plus packages, httpd enabled, firewalld `http` service, all persistent | `podman exec node1 firewall-cmd --list-services` |
| L10.2 | 10 | Partition, filesystem, `ansible.posix.mount` entry, file content via `lineinfile`, archive logs with `community.general.archive` | `findmnt`; archive listing |
| L10.3 | 10 | Cron job, systemd timer, SELinux booleans and fcontext, users and groups with sudo | `crontab -l`; `semanage fcontext -l`; `id` |
| L11.1 | 11 | Jinja2 template for `/etc/hosts` or a vhost, using a loop over `groups['web']` and `hostvars` | Rendered file matches expected content |
| L11.2 | 11 | Vault-encrypted `secrets.yml` used by a playbook through `--vault-password-file`; rekey it | `ansible-vault view secrets.yml`; playbook run succeeds |

Objective 2 has no lab of its own beyond L2.x because it is conceptual. Objectives 1 and 5–7 have 2–3 tasks each, and the rest have 2–3.

## 6. Authoring and acceptance rules for the PR #235 redo

**Content**
1. No placeholder or template stems. Reject `Ramp item N`, `Playbook snippet (rhce-…)`, `Lab task N`, and any stem or option set repeated across items.
2. Each stem must match its options, and the key must answer the stem. Every multi-answer key must list only correct options.
3. Options are bare:
   - no off-topic or joke strawmen;
   - no embedded rebuttals, including em-dash suffixes and "without…" or "instead of…" clauses;
   - no wrong-only "only", absolutist words, or "without".
4. Every new or rewritten explanation quotes the strongest distractor verbatim and gives a specific reason. No boilerplate sentence may be reused. Legacy explanations on main are short and quote nothing; leave them unless the item is edited, and never make them worse.
5. Each `ref` is topic-specific and returns HTTP 200 on the first hop with no `Location` header. Check with `curl -sI`, without `-L`.
6. Verify FQCNs against the module pages in section 4.
7. No brain-dump or leaked text, and no claim to reproduce real exam tasks.

**Metrics (bank-wide, single-answer items)**
- The key is the sole longest option at most 35% of the time, and the sole shortest at most 40%.
- Options stay within the ±25% length band where feasible.
- Stored key indices are spread across positions. The engine shuffles options, so this is reported, not a gate.
- Main baseline: sole longest 95.2%, stored index 1 on 167 of 168 items.

**Process**
- Revert `data/rhce-questions.js` to main (`ea8b400`). Fix defects by hand, keeping IDs stable. If an item's tested concept or key changes, give it a new ID.
- `obj` tags must reflect the actual content, mapped to official objectives 1–11. Update `scripts/topic-to-objective.js` and rebuild the readiness catalog.
- Set `OBJECTIVES_SOURCE` to the current EX294 URL (HTTP 200) and set `OBJECTIVES_VERIFIED` to the verification date. Use 11 objectives with `weight: 1/11`, labeled as an assumption.
- Remove the one-off generator scripts: `apply-rhce-ramp.js`, `balance-rhce-counts.js`, `build-rhce-gap.js`, `build-rhce-lab.js`, `finalize-rhce-balance.js`, `fix-rhce-longest.js`, `rebalance-rhce-domains.js`, `retag-rhce-domains.js`.
- Update the UI counts to the final total, and bump the service-worker cache name.

**New lint checks (CI must fail on each)**
- Placeholder stems: `/Ramp item \d+/`, `/Playbook snippet \(rhce-/`, `/Lab task \d+$/`, `/Which answer fits this scenario\?/`.
- Truncated options: an option ending in an unmatched `(`, `:`, `{`, `in`, `at`, or a dangling word; or an option that is a strict prefix of the same option on main.
- Stem/option mismatch, as a warning for human review: the stem names a module or topic that appears in none of the options or the explanation.
- Identical option arrays shared by 2 or more items.
- Repeated boilerplate explanation sentences.
- Em-dash rebuttal suffixes on options.
- Lab tasks with duplicate scenarios, or missing commands or verification.

**Repo checks that must pass:** `lint-banks --ci`, the RHCE lint, the objectives and weight lints, `check-sw-cache-name-bump`, `check-sw-precache`, `check-page-banks`, `lint-storage-keys`, and `smoke-test-quiz --all`.
