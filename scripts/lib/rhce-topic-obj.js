'use strict';

/** Map legacy topic + stem hints to EX294 objective ids 1–12. */
function proposeRhceObj(question) {
  const topic = question.topic || '';
  const blob = ((question.q || '') + ' ' + topic).toLowerCase();

  if (/git |clone |commit |dev container|vs code|vscode|push to git/i.test(blob)) {
    return /vs code|dev container|navigator\.yml/i.test(blob) ? '8' : '7';
  }
  if (/shell script|bash script|\[\[ |\$\{|\$#|test -[ef]/i.test(blob)) {
    return '2';
  }
  if (/ansible-doc|documentation lookup/i.test(blob)) {
    return '3';
  }
  if (/ansible-navigator|execution environment|content collection|ansible-galaxy collection/i.test(blob)) {
    return /inventory|collections list/i.test(blob) ? '6' : '6';
  }
  if (/ansible-playbook|ansible navigator run/i.test(blob) && !/ad-hoc|ansible -m/i.test(blob)) {
    return '6';
  }
  if (/rhel_system_roles|redhat\.rhel_system_roles|system role/i.test(blob)) {
    return '10';
  }
  if (/vault|ansible-vault|encrypt/i.test(blob)) {
    return '12';
  }
  if (/jinja|template module|\.j2/i.test(blob)) {
    return '12';
  }
  if (/archive|unarchive|lineinfile|copy module|file content|slurp/i.test(blob)) {
    return '11';
  }
  if (/firewalld|selinux|dnf:|yum:|lvm|mount|nfs|cron|user module|group module|systemd/i.test(blob)) {
    return '11';
  }
  if (/ansible\.cfg|ansible-navigator\.yml|inventory|host_vars|group_vars|\[.*\]/i.test(blob)) {
    if (/ssh|become|remote_user|known_hosts|privilege/i.test(blob)) {
      return '5';
    }
    return '4';
  }
  if (/role:|include_role|import_role|galaxy role|roles\//i.test(blob)) {
    return '10';
  }
  if (/playbook|handlers|block:|rescue:|always:|notify:|register:|when:|loop /i.test(blob)) {
    return '9';
  }
  if (/variable|fact|hostvars|set_fact|magic var/i.test(blob)) {
    return '3';
  }

  const topicMap = {
    Inventories: '4',
    Configuration: '4',
    Modules: '11',
    Variables: '3',
    Roles: '10',
    Vault: '12',
    Playbooks: '9',
    Templates: '12',
    Handlers: '9',
  };
  if (topicMap[topic]) {
    return topicMap[topic];
  }
  return '3';
}

const LEGACY_OBJ_MAP = {
  '2a': '3',
  '3a': '4',
  '4a': '10',
  '5a': '3',
  '6a': '9',
};

function resolveRhceObj(question) {
  const raw = question.obj ? String(question.obj) : '';
  if (/^[1-9]$|^1[0-2]$/.test(raw)) {
    return raw;
  }
  if (LEGACY_OBJ_MAP[raw]) {
    return proposeRhceObj(question) || LEGACY_OBJ_MAP[raw];
  }
  return proposeRhceObj(question) || '3';
}

module.exports = { proposeRhceObj, resolveRhceObj, LEGACY_OBJ_MAP };