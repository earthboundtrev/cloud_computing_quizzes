#!/usr/bin/env node
/**
 * RHCE EX294 ramp gates (GitHub issue #18).
 * Usage: node scripts/lint-rhce-ramp.js [--ci]
 */
'use strict';

const fs = require('fs');
const path = require('path');

const CI = process.argv.includes('--ci');
const BANK_FILES = [
  'data/rhce-questions.js',
  'data/rhce-ramp-questions.js',
  'data/rhce-gap-questions.js',
];
const LAB_FILE = 'data/rhce-lab-tasks.js';

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}

function warn(msg) {
  warnings.push(msg);
}

function loadBanks() {
  const all = [];
  BANK_FILES.forEach(function (file) {
    if (!fs.existsSync(file)) {
      fail('Missing bank file: ' + file);
      return;
    }
    global.window = {};
    delete require.cache[path.resolve(file)];
    require(path.resolve(file));
    const keys = Object.keys(global.window).filter(function (k) {
      return k.indexOf('QUESTION_BANK_RHCE') === 0;
    });
    if (keys.length !== 1) {
      fail(file + ': expected exactly one QUESTION_BANK_RHCE* export, got ' + keys.join(', '));
      return;
    }
    const bank = global.window[keys[0]];
    if (Array.isArray(bank)) {
      bank.forEach(function (q) {
        q._file = file;
      });
      all.push.apply(all, bank);
    }
  });
  return all;
}

function loadObjectives() {
  global.window = {};
  require(path.resolve('data/rhce-objectives.js'));
  return global.window.OBJECTIVES || [];
}

function loadLab() {
  if (!fs.existsSync(LAB_FILE)) {
    fail('Missing lab file: ' + LAB_FILE);
    return [];
  }
  global.window = {};
  require(path.resolve(LAB_FILE));
  return global.window.RHCE_LAB_TASKS || [];
}

function longestLeak(questions) {
  let total = 0;
  let leak = 0;
  questions.forEach(function (q) {
    if (q.type === 'multi' || !q.options || typeof q.correct !== 'number') return;
    total++;
    let li = 0;
    let mx = 0;
    q.options.forEach(function (o, i) {
      if (o.length > mx) {
        mx = o.length;
        li = i;
      }
    });
    if (li === q.correct) leak++;
  });
  return { total: total, leak: leak, pct: total ? (leak / total) * 100 : 0 };
}

function validateQuestion(q, idx) {
  const label = (q.id || 'idx-' + idx) + ' @ ' + (q._file || '');
  if (!q.obj) fail(label + ": missing 'obj'");
  if (q.level == null) fail(label + ": missing 'level'");
  else if (q.level < 1 || q.level > 5) fail(label + ": invalid level");
  if (!q.ref || !String(q.ref).startsWith('https://')) fail(label + ': missing https ref');
  if (!q.explain || String(q.explain).length < 40) warn(label + ': short explanation');
  if (/ad-?hoc.*(?:is |are )(?:an |the )?exam objective|exam objective.*ad-?hoc/i.test((q.explain || '') + (q.q || ''))) {
    fail(label + ': claims ad-hoc commands are an exam objective');
  }
  (q.options || []).forEach(function (opt, oi) {
    if (/^only [a-z]/i.test(String(opt).trim()) || /^no difference$/i.test(String(opt).trim())) {
      fail(label + ' option[' + oi + '] throwaway distractor');
    }
  });
}

function main() {
  const objectives = loadObjectives();
  const validObj = new Set(objectives.map(function (o) {
    return String(o.id);
  }));
  const questions = loadBanks();
  const lab = loadLab();

  questions.forEach(validateQuestion);

  questions.forEach(function (q, idx) {
    if (q.obj && !validObj.has(String(q.obj))) {
      fail((q.id || idx) + ": unknown obj '" + q.obj + "'");
    }
  });

  const total = questions.length;
  if (total < 209 || total > 242) {
    fail('Question pool ' + total + ' outside 220 ±5% (209–242)');
  }

  const byDomain = {};
  objectives.forEach(function (o) {
    byDomain[String(o.domain)] = 0;
  });
  questions.forEach(function (q) {
    const row = objectives.find(function (o) {
      return String(o.id) === String(q.obj);
    });
    if (row) byDomain[String(row.domain)] = (byDomain[String(row.domain)] || 0) + 1;
  });
  const perDomain = total / 12;
  Object.keys(byDomain).forEach(function (d) {
    const n = byDomain[d] || 0;
    const share = (n / total) * 100;
    const target = 100 / 12;
    if (Math.abs(share - target) > 5.5) {
      fail('Domain ' + d + ' share ' + share.toFixed(1) + '% outside ±5 pts of equal weight');
    }
    if (n < perDomain * 0.85 || n > perDomain * 1.15) {
      warn('Domain ' + d + ' count ' + n + ' vs target ~' + perDomain.toFixed(0));
    }
  });

  let multi = 0;
  let l3 = 0;
  let snippet = 0;
  questions.forEach(function (q) {
    if (q.type === 'multi') multi++;
    if (q.level >= 3) l3++;
    if (/<pre>|Given:/i.test(q.q || '')) snippet++;
  });
  if (multi / total < 0.15) fail('Multi-select ' + ((multi / total) * 100).toFixed(1) + '% < 15%');
  if (l3 / total < 0.5) fail('Level≥3 ' + ((l3 / total) * 100).toFixed(1) + '% < 50%');
  if (snippet / total < 0.4) fail('Snippet stems ' + ((snippet / total) * 100).toFixed(1) + '% < 40%');

  const lo = longestLeak(questions);
  if (lo.pct > 40) fail('Longest-option leak ' + lo.pct.toFixed(1) + '% > 40%');

  const themes = [
    { re: /ansible-doc/i, label: 'ansible-doc', min: 8 },
    { re: /ansible-playbook|ansible-navigator/i, label: 'navigator/playbook', min: 8 },
    { re: /archive|lineinfile|copy content|file content|unarchive/i, label: 'archiving/file-content', min: 8 },
    { re: /shell script|bash|\[\[|\$\?|shebang/i, label: 'shell-script analysis', min: 8 },
    { re: /git |dev container|vs code|vscode/i, label: 'git/vscode', min: 8 },
  ];
  const blob = questions
    .map(function (q) {
      return (q.q || '') + ' ' + (q.explain || '') + ' ' + (q.options || []).join(' ');
    })
    .join('\n');
  themes.forEach(function (t) {
    const n = (blob.match(new RegExp(t.re.source, 'gi')) || []).length;
    if (n < t.min) fail('Theme "' + t.label + '" only ' + n + ' hits (need ≥' + t.min + ')');
  });

  if (lab.length < 30) fail('Lab track has ' + lab.length + ' tasks (need ≥30)');
  if (!lab.some(function (t) {
    return /vs code|dev container|git/i.test((t.title || '') + (t.scenario || ''));
  })) {
    fail('Lab track missing VS Code dev-container + Git workflow task');
  }

  if (warnings.length) {
    console.log('Warnings:');
    warnings.forEach(function (w) {
      console.log('  ⚠ ' + w);
    });
  }
  if (errors.length) {
    console.error('RHCE ramp lint failed:');
    errors.forEach(function (e) {
      console.error('  ✗ ' + e);
    });
    process.exit(1);
  }
  console.log('✅ RHCE ramp lint passed (' + total + ' MCQs, ' + lab.length + ' lab tasks)');
  if (CI && warnings.length) {
    console.log('(CI: warnings logged)');
  }
}

main();