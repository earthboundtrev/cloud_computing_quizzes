'use strict';

/** Map legacy topic + stem hints to official EX294 objective ids 1–11. */
function proposeRhceObj(question) {
  const topic = question.topic || '';
  const blob = ((question.q || '') + ' ' + topic + ' ' + (question.explain || '')).toLowerCase();

  if (/git clone|git add|git commit|git status|git push/i.test(blob)) {
    return '6';
  }
  if (/vs code|vscode|dev container|ansible extension/i.test(blob)) {
    return '7';
  }
  if (/shell script|bash|\[\[ |\$\?|\$1|shebang/i.test(blob)) {
    return '1';
  }
  if (/ansible-doc|documentation lookup|ansible-doc -/i.test(blob)) {
    return '2';
  }
  if (/ansible-navigator|ansible-playbook|ansible navigator run/i.test(blob)) {
    if (/collection|ansible-galaxy collection/i.test(blob)) {
      return '9';
    }
    return '5';
  }
  if (/ansible\.cfg|ansible-navigator\.yml|static inventory|\[.*:children\]|group_vars|host_vars/i.test(blob)) {
    return '3';
  }
  if (/authorized_key|ssh key|become:|privilege escalation|remote_user|known_hosts/i.test(blob)) {
    return '4';
  }
  if (/rhel_system_roles|redhat\.rhel_system_roles|content collection|ansible-galaxy (role|collection)|include_role|import_role|roles\//i.test(blob)) {
    return '9';
  }
  if (/ansible-vault|vault password|ansible-vault encrypt/i.test(blob)) {
    return '11';
  }
  if (/jinja|template module|\.j2\b|{%/i.test(blob)) {
    return '11';
  }
  if (/register:|when:|block:|rescue:|handlers:|notify:|failed_when|ignore_errors/i.test(blob)) {
    return '8';
  }
  if (/variable|fact|hostvars|set_fact|magic var|ansible_facts/i.test(blob)) {
    return '2';
  }
  if (
    /firewalld|selinux|dnf:|yum:|lvm|mount module|parted|filesystem module|cron module|user module|group module|systemd|lineinfile|archive module|unarchive/i.test(
      blob
    )
  ) {
    return '10';
  }
  if (/playbook|plays:|hosts:|tasks:/i.test(blob)) {
    return '8';
  }

  const topicMap = {
    Inventories: '3',
    Configuration: '3',
    Modules: '10',
    Variables: '2',
    Roles: '9',
    Vault: '11',
    Playbooks: '8',
    Templates: '11',
    Handlers: '8',
    Documentation: '2',
    Navigator: '5',
    Git: '6',
    'VS Code': '7',
    'Shell scripts': '1',
    'Managed nodes': '4',
  };
  if (topicMap[topic]) {
    return topicMap[topic];
  }
  return '2';
}

const LEGACY_OBJ_MAP = {
  '1a': '1',
  '2a': '2',
  '3a': '3',
  '4a': '4',
  '5a': '2',
  '6a': '8',
};

function resolveRhceObj(question) {
  const raw = question.obj ? String(question.obj) : '';
  if (/^(10|11|[1-9])$/.test(raw)) {
    return raw;
  }
  if (LEGACY_OBJ_MAP[raw]) {
    return proposeRhceObj(question) || LEGACY_OBJ_MAP[raw];
  }
  return proposeRhceObj(question) || '2';
}

function rhceItemNumber(id) {
  const m = String(id || '').match(/^rhce-(\d+)$/);
  return m ? parseInt(m[1], 10) : 0;
}

function isRhceRampItem(question) {
  return rhceItemNumber(question.id) >= 169;
}

module.exports = { proposeRhceObj, resolveRhceObj, LEGACY_OBJ_MAP, rhceItemNumber, isRhceRampItem };