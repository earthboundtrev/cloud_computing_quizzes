#!/usr/bin/env node
/**
 * RHCE EX294 ramp gates (GitHub issue #18 redo).
 * Usage: node scripts/lint-rhce-ramp.js [--ci]
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { isRhceRampItem, rhceItemNumber } = require('./lib/rhce-topic-obj.js');

const CI = process.argv.includes('--ci');
const BANK_FILES = ['data/rhce-questions.js', 'data/rhce-ramp-questions.js'];
const LAB_FILE = 'data/rhce-lab-tasks.js';
const MAIN_SHA = 'ea8b400ee8953c75bba36d7cf4df7a5980c26d60';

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
  delete require.cache[path.resolve('data/rhce-objectives.js')];
  require(path.resolve('data/rhce-objectives.js'));
  return global.window.OBJECTIVES || [];
}

function loadLab() {
  if (!fs.existsSync(LAB_FILE)) {
    fail('Missing lab file: ' + LAB_FILE);
    return [];
  }
  global.window = {};
  delete require.cache[path.resolve(LAB_FILE)];
  require(path.resolve(LAB_FILE));
  return global.window.RHCE_LAB_TASKS || [];
}

function cueStats(questions, filterFn) {
  const singles = questions.filter(function (q) {
    return filterFn(q) && q.type !== 'multi' && q.options && typeof q.correct === 'number';
  });
  let soleLong = 0;
  let soleShort = 0;
  const idxHist = [0, 0, 0, 0];
  singles.forEach(function (q) {
    let mx = -1;
    let mn = 1e9;
    let li = 0;
    let si = 0;
    q.options.forEach(function (o, i) {
      const len = String(o).length;
      if (len > mx) {
        mx = len;
        li = i;
      }
      if (len < mn) {
        mn = len;
        si = i;
      }
    });
    const longCount = q.options.filter(function (o) {
      return String(o).length === mx;
    }).length;
    const shortCount = q.options.filter(function (o) {
      return String(o).length === mn;
    }).length;
    if (longCount === 1 && li === q.correct) soleLong++;
    if (shortCount === 1 && si === q.correct) soleShort++;
    if (q.correct >= 0 && q.correct <= 3) idxHist[q.correct]++;
  });
  return {
    singles: singles.length,
    soleLongPct: singles.length ? (soleLong / singles.length) * 100 : 0,
    soleShortPct: singles.length ? (soleShort / singles.length) * 100 : 0,
    idxHist: idxHist,
  };
}

function isTruncatedOption(opt) {
  const s = String(opt).trim();
  if (/[(:{]$/.test(s)) return true;
  if (/\b(in|at)$/.test(s) && s.length < 80) return true;
  if (/\(multiple handlers$/.test(s)) return true;
  return false;
}

function validateQuestion(q, idx) {
  const label = (q.id || 'idx-' + idx) + ' @ ' + (q._file || '');
  const ramp = isRhceRampItem(q);
  if (!q.obj) fail(label + ": missing 'obj'");
  if (q.level == null) fail(label + ": missing 'level'");
  else if (q.level < 1 || q.level > 5) fail(label + ': invalid level');
  if (!q.ref || !String(q.ref).startsWith('https://')) fail(label + ': missing https ref');
  if (/\/ansible\/latest\/?$/.test(String(q.ref))) {
    fail(label + ': ref uses redirecting ansible/latest root');
  }
  if (ramp && (!q.explain || String(q.explain).length < 40)) {
    fail(label + ': explanation too short for ramp item');
  }
  if (/Ramp item \d+|Playbook snippet \(rhce-|Which answer fits this scenario\?|Lab task \d+$/i.test(q.q || '')) {
    fail(label + ': placeholder stem');
  }
  if (ramp && !/["“][^"”]+["”]/.test(q.explain || '')) {
    warn(label + ': ramp explanation should quote strongest distractor');
  }
  (q.options || []).forEach(function (opt, oi) {
    const o = String(opt);
    if (ramp && isTruncatedOption(o)) fail(label + ' option[' + oi + '] looks truncated');
    if (/ — /.test(o)) fail(label + ' option[' + oi + '] em-dash rebuttal suffix');
    if (ramp) {
      if (/^only [a-z]/i.test(o.trim()) || /^no difference$/i.test(o.trim())) {
        fail(label + ' option[' + oi + '] throwaway distractor');
      }
    }
  });
}

function main() {
  const objectives = loadObjectives();
  const objectivesSource = global.window.OBJECTIVES_SOURCE;
  const validObj = new Set(objectives.map(function (o) {
    return String(o.id);
  }));
  const questions = loadBanks();
  const lab = loadLab();
  const rampOnly = questions.filter(isRhceRampItem);

  questions.forEach(validateQuestion);

  questions.forEach(function (q, idx) {
    if (q.obj && !validObj.has(String(q.obj))) {
      fail((q.id || idx) + ": unknown obj '" + q.obj + "'");
    }
  });

  const total = questions.length;
  if (total < 225 || total > 242) {
    fail('Question pool ' + total + ' outside 225–242 (legacy 168 + ~63 ramp); got ' + total);
  }

  const byObj = {};
  objectives.forEach(function (o) {
    byObj[o.id] = 0;
  });
  questions.forEach(function (q) {
    byObj[String(q.obj)] = (byObj[String(q.obj)] || 0) + 1;
  });
  Object.keys(byObj).forEach(function (id) {
    if (byObj[id] < 10) fail('Objective ' + id + ' has ' + byObj[id] + ' items (need ≥10)');
  });
  const obj10Share = (byObj['10'] / total) * 100;
  const equalShare = 100 / 11;
  if (obj10Share > equalShare + 9.9) {
    warn(
      'Objective 10 share ' +
        obj10Share.toFixed(1) +
        '% exceeds equal weight by >9.9 pts (#169 catalog warning accepted)'
    );
  }

  const optKey = {};
  questions.forEach(function (q) {
    const k = JSON.stringify(q.options || []);
    if (!optKey[k]) optKey[k] = [];
    optKey[k].push(q.id);
  });
  Object.keys(optKey).forEach(function (k) {
    if (optKey[k].length > 1) fail('Identical option arrays on: ' + optKey[k].join(', '));
  });

  const explainBoiler = {};
  questions.forEach(function (q) {
    const e = String(q.explain || '').trim();
    if (e.length > 60) {
      explainBoiler[e] = (explainBoiler[e] || 0) + 1;
    }
  });
  Object.keys(explainBoiler).forEach(function (e) {
    if (explainBoiler[e] > 2) {
      fail('Repeated explanation boilerplate (' + explainBoiler[e] + '×): ' + e.slice(0, 80) + '…');
    }
  });

  let multi = 0;
  let multiRamp = 0;
  let l3 = 0;
  let snippet = 0;
  questions.forEach(function (q) {
    if (q.type === 'multi') {
      multi++;
      if (isRhceRampItem(q)) multiRamp++;
    }
    if (q.level >= 3) l3++;
    if (/<pre>|Given:/i.test(q.q || '')) snippet++;
  });
  if (multiRamp / rampOnly.length < 0.15) {
    fail('Ramp pack multi-select ' + ((multiRamp / rampOnly.length) * 100).toFixed(1) + '% < 15%');
  }
  if (multi / total < 0.15) {
    warn('Bank-wide multi-select ' + ((multi / total) * 100).toFixed(1) + '% < 15% (legacy bank is mostly single-select)');
  }
  if (l3 / total < 0.5) fail('Level≥3 ' + ((l3 / total) * 100).toFixed(1) + '% < 50%');
  if (snippet / total < 0.4) {
    warn('Snippet/Given stems ' + ((snippet / total) * 100).toFixed(1) + '% < 40% target');
  }

  const rampCue = cueStats(questions, isRhceRampItem);
  if (rampCue.soleLongPct > 35) {
    fail('Ramp sole-longest correct ' + rampCue.soleLongPct.toFixed(1) + '% > 35%');
  }
  if (rampCue.soleShortPct > 40) {
    fail('Ramp sole-shortest correct ' + rampCue.soleShortPct.toFixed(1) + '% > 40%');
  }

  const themes = [
    { re: /ansible-doc|ansible-navigator doc|provided documentation/i, label: 'ansible-doc', min: 8 },
    { re: /ansible-playbook|ansible-navigator/i, label: 'navigator/playbook', min: 8 },
    { re: /archive|lineinfile|file content|unarchive/i, label: 'archiving/file-content', min: 8 },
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

  if (objectivesSource && !objectivesSource.includes('red-hat-enterprise-linux')) {
    fail('OBJECTIVES_SOURCE must use current EX294 URL (red-hat-enterprise-linux)');
  }

  if (lab.length !== 28) fail('Lab track has ' + lab.length + ' tasks (need exactly 28)');
  lab.forEach(function (t, i) {
    const labLabel = t.id || 'lab-' + i;
    if (/Lab task \d+$|Playbook objective \d+:/i.test((t.title || '') + (t.scenario || ''))) {
      fail(labLabel + ': placeholder lab scenario');
    }
    if (!t.commands || !String(t.commands).trim()) fail(labLabel + ': missing commands');
    if (!t.verification || !String(t.verification).trim()) fail(labLabel + ': missing verification');
    if (!t.safety || !String(t.safety).trim()) fail(labLabel + ': missing safety notes');
    if (t.ref && /\/ansible\/latest\/?$/.test(String(t.ref))) fail(labLabel + ': redirecting ref');
  });
  if (
    !lab.some(function (t) {
      return /vs code|dev container|git/i.test((t.title || '') + (t.scenario || ''));
    })
  ) {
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
  console.log(
    'Ramp cue caps: sole-longest ' +
      rampCue.soleLongPct.toFixed(1) +
      '%, sole-shortest ' +
      rampCue.soleShortPct.toFixed(1) +
      '%'
  );
  if (CI && warnings.length) console.log('(CI: warnings logged)');
}

main();