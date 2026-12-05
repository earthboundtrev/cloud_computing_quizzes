#!/usr/bin/env node
/**
 * AWS Certified AI Practitioner (AIF-C01) ramp metadata and quality gates (#65).
 *
 * Usage:
 *   node scripts/lint-aws-aif.js [--ci] [--phase 65a|full]
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { repeatedSentenceErrors } = require('./lib/repeated-sentence-lint');
const { validateAwsDocRef } = require('./lib/aws-doc-ref-lint');

const CI = process.argv.includes('--ci');
const phaseFlag = process.argv.indexOf('--phase');
const PHASE = phaseFlag >= 0 && process.argv[phaseFlag + 1] ? process.argv[phaseFlag + 1] : '65a';

const BANK_FILE = 'data/aws-aif-questions.js';
const ID_RE = /^aws_aif-\d{4}$/;

const DOMAIN_PCT_FULL = { 1: 0.2, 2: 0.24, 3: 0.28, 4: 0.14, 5: 0.14 };
const DOMAIN_PCT_TOL = 0.03;
const LEVEL_TARGET = { 1: 0.3, 2: 0.4, 3: 0.25, 4: 0.05 };
const LEVEL_TOL = 0.05;

const PHASE_CONFIG = {
  '65a': {
    activeTasks: ['1.1', '1.2', '1.3', '2.1', '2.2', '2.3'],
    taskMin: 5,
    poolMin: 65,
    poolMax: 80,
    multiMinPct: 10,
    multiMaxPct: 25,
    orderMin: 2,
    longestSingleMax: 35,
    shortestSingleMax: 35,
    shortestMultiMax: 40,
    longestMultiMax: 40,
    keyPositionMaxPct: 35,
    requireExplainDistractor: true
  },
  full: {
    activeTasks: null,
    taskMin: 20,
    subMin: 8,
    poolMin: 280,
    poolMax: 380,
    multiMinPct: 15,
    multiMaxPct: 25,
    orderMinPct: 4,
    matchMinPct: 4,
    longestSingleMax: 35,
    shortestSingleMax: 35,
    shortestMultiMax: 40,
    longestMultiMax: 40,
    requireExplainDistractor: true
  }
};

const cfg = PHASE_CONFIG[PHASE] || PHASE_CONFIG['65a'];

const OFFICIAL_DOMAIN_TITLES = [
  'Fundamentals of AI and ML',
  'Fundamentals of GenAI',
  'Applications of Foundation Models',
  'Guidelines for Responsible AI',
  'Security, Compliance, and Governance for AI Solutions'
];

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}

function warn(msg) {
  warnings.push(msg);
}

function loadBank() {
  global.window = {};
  delete require.cache[path.resolve(BANK_FILE)];
  require(path.resolve(BANK_FILE));
  const bank = global.window.QUESTION_BANK_AWS_AIF;
  if (!Array.isArray(bank)) {
    fail(BANK_FILE + ': missing QUESTION_BANK_AWS_AIF array');
    return [];
  }
  return bank;
}

function loadObjectives() {
  global.window = {};
  require(path.resolve('data/aws-aif-objectives.js'));
  if (!global.window.OBJECTIVES_AWS_AIF) {
    fail('aws-aif-objectives.js must export OBJECTIVES_AWS_AIF');
    return { tasks: [], domains: [], subs: new Set() };
  }
  const subs = new Set();
  global.window.OBJECTIVES_AWS_AIF.forEach(function (t) {
    (t.subs || []).forEach(function (s) {
      subs.add(String(s));
    });
  });
  return {
    tasks: global.window.OBJECTIVES_AWS_AIF,
    domains: global.window.OBJECTIVES_AWS_AIF_DOMAINS || [],
    subs: subs
  };
}

function visibleOptionLength(o) {
  return String(o || '')
    .replace(/[\u200b-\u200d\ufeff]/g, '')
    .trim()
    .length;
}

function longestLeak(questions, typeFilter) {
  let total = 0;
  let leak = 0;
  questions.forEach(function (q) {
    const t = q.type || 'single';
    if (typeFilter === 'single' && t !== 'single') {
      return;
    }
    if (typeFilter === 'multi' && t !== 'multi') {
      return;
    }
    if (!q.options) {
      return;
    }
    total++;
    const lens = q.options.map(visibleOptionLength);
    const ll = Math.max.apply(null, lens);
    const longestIdx = [];
    lens.forEach(function (len, i) {
      if (len === ll) {
        longestIdx.push(i);
      }
    });
    let ci;
    if (t === 'multi') {
      ci = Array.isArray(q.correct) ? q.correct : [];
    } else {
      ci = typeof q.correct === 'number' ? [q.correct] : [];
    }
    if (longestIdx.length === 1 && ci.indexOf(longestIdx[0]) >= 0) {
      leak++;
    }
  });
  return total ? (leak / total) * 100 : 0;
}

function shortestLeak(questions, typeFilter) {
  let total = 0;
  let leak = 0;
  questions.forEach(function (q) {
    const t = q.type || 'single';
    if (typeFilter === 'single' && t !== 'single') {
      return;
    }
    if (typeFilter === 'multi' && t !== 'multi') {
      return;
    }
    if (!q.options) {
      return;
    }
    total++;
    const lens = q.options.map(visibleOptionLength);
    const sl = Math.min.apply(null, lens);
    const shortestIdx = [];
    lens.forEach(function (len, i) {
      if (len === sl) {
        shortestIdx.push(i);
      }
    });
    let ci;
    if (t === 'multi') {
      ci = Array.isArray(q.correct) ? q.correct : [];
    } else {
      ci = typeof q.correct === 'number' ? [q.correct] : [];
    }
    if (shortestIdx.length === 1 && ci.indexOf(shortestIdx[0]) >= 0) {
      leak++;
    }
  });
  return total ? (leak / total) * 100 : 0;
}

const FILLER_RE =
  /\(alternative method\)|\(not applicable\)|\(none of the above\)|\(see AWS docs for scope\)|\(not best\)|, as described|, in this case|in typical AWS deployments|when considered for enterprise AI workloads|always the best|never the right/i;
const CANNED_EXPLAIN_RE =
  /weaker fit for this scenario than the keyed answer|does not fit the scenario as well|answers a different objective than the stem targets|it does not address the scenario|that option does not address the scenario the stem describes|that path is training or MLOps setup, not the inference or product capability named in the stem|that choice describes infrastructure or security operations, not the ML or GenAI capability in the stem|does not match the concept named in the question stem|that option does not match the concept named in the question stem|different layer of the stack than the stem asks about|\(needs specific reason\)/i;
const STRONGEST_DISTRACTOR = /Strongest distractor:/;

function validateQ(q, idx, validObj, validSub, allowedTasks) {
  const label = BANK_FILE + '[' + idx + '] id=' + (q.id || idx);
  if (!q.id || !ID_RE.test(q.id)) {
    fail(label + ': id must match ^aws_aif-\\d{4}$');
  }
  if (!q.obj || !validObj.has(String(q.obj))) {
    fail(label + ': invalid or missing obj');
  } else if (allowedTasks && allowedTasks.indexOf(String(q.obj)) < 0) {
    fail(label + ': obj ' + q.obj + ' outside active phase tasks');
  }
  if (!q.sub || !validSub.has(String(q.sub))) {
    fail(label + ': invalid or missing sub');
  } else if (String(q.sub).indexOf(String(q.obj) + '.') !== 0) {
    fail(label + ': sub ' + q.sub + ' does not belong to obj ' + q.obj);
  }
  if (q.level == null || q.level < 1 || q.level > 4) {
    fail(label + ': level must be 1–4 for AIF ramp');
  }
  const refErrs = [];
  validateAwsDocRef(q.ref, q.id, refErrs, { banExamGuide: true });
  refErrs.forEach(function (msg) {
    fail(label + ': ' + msg.replace(/^[^:]+:\s*/, ''));
  });
  if (!q.mode || (q.mode !== 'comparison' && q.mode !== 'exam')) {
    fail(label + ': mode must be comparison or exam (engine filters exclude other values)');
  }
  if (!q.explain) {
    fail(label + ': missing explain');
  } else if (cfg.requireExplainDistractor && !STRONGEST_DISTRACTOR.test(q.explain)) {
    fail(label + ': explain must end with Strongest distractor line');
  } else if (cfg.requireExplainDistractor) {
    const ex = String(q.explain);
    const m = ex.match(/Strongest distractor:\s*"((?:\\.|[^"\\])*)"\s*—/);
    if (!m) {
      fail(label + ': explain must use Strongest distractor: "<exact option>" — reason');
    } else if ((q.options || []).indexOf(m[1]) < 0) {
      fail(label + ': strongest distractor quote must match an option string exactly');
    } else if (CANNED_EXPLAIN_RE.test(ex)) {
      fail(label + ': explain must give a specific factual reason, not the canned weaker-fit phrase');
    }
  }
  const t = q.type || 'single';
  if (t === 'multi') {
    if (!q.options || q.options.length < 5) {
      fail(label + ': multi item needs 5+ options');
    }
    if (!Array.isArray(q.correct) || q.correct.length < 2) {
      fail(label + ': multi item needs 2+ correct indices');
    }
  }
  if (t === 'order' && !Array.isArray(q.correctOrder) && !Array.isArray(q.correct)) {
    fail(label + ': order item needs correctOrder array');
  }
  (q.options || []).forEach(function (opt, oi) {
    if (FILLER_RE.test(opt)) {
      fail(label + ': filler distractor in option ' + oi);
    }
  });
}

function validateDomainTitles(domains) {
  if (domains.length !== 5) {
    fail('OBJECTIVES_AWS_AIF_DOMAINS must list 5 domains');
    return;
  }
  domains.forEach(function (d, i) {
    if (d.title !== OFFICIAL_DOMAIN_TITLES[i]) {
      fail('Domain title mismatch for domain ' + d.domain + ': ' + d.title);
    }
  });
  const sum = domains.reduce(function (a, d) {
    return a + (typeof d.weight === 'number' ? d.weight : 0);
  }, 0);
  if (Math.abs(sum - 1.0) > 0.01) {
    fail('OBJECTIVES_AWS_AIF_DOMAINS weights sum to ' + sum.toFixed(4));
  }
}

function taskDomain(taskId) {
  return parseInt(String(taskId).split('.')[0], 10);
}

function validateCoverage(bank, allowedTasks, allSubs, taskDefs) {
  const total = bank.length;
  if (total < cfg.poolMin || total > cfg.poolMax) {
    fail('pool size ' + total + ' (phase ' + PHASE + ' expected ' + cfg.poolMin + '–' + cfg.poolMax + ')');
  }

  const byTask = {};
  const bySub = {};
  const levelCounts = { 1: 0, 2: 0, 3: 0, 4: 0 };
  const byDomain = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let multi = 0;
  let order = 0;

  bank.forEach(function (q) {
    byTask[q.obj] = (byTask[q.obj] || 0) + 1;
    bySub[q.sub] = (bySub[q.sub] || 0) + 1;
    if (levelCounts[q.level] != null) {
      levelCounts[q.level]++;
    }
    const d = taskDomain(q.obj);
    byDomain[d] = (byDomain[d] || 0) + 1;
    const t = q.type || 'single';
    if (t === 'multi') {
      multi++;
    }
    if (t === 'order') {
      order++;
    }
  });

  const tasksToCheck = allowedTasks || Object.keys(byTask);
  tasksToCheck.forEach(function (taskId) {
    const n = byTask[taskId] || 0;
    if (n < cfg.taskMin) {
      fail('task ' + taskId + ' has ' + n + ' items (need ≥' + cfg.taskMin + ')');
    }
  });

  if (PHASE === '65a') {
    Object.keys(byDomain).forEach(function (k) {
      const domain = parseInt(k, 10);
      if (domain > 2 && byDomain[domain] > 0) {
        fail('phase 65a: unexpected items in domain ' + domain);
      }
    });
    const rampSubs = [];
    (taskDefs || []).forEach(function (t) {
      if (allowedTasks && allowedTasks.indexOf(String(t.id)) < 0) {
        return;
      }
      (t.subs || []).forEach(function (s) {
        rampSubs.push(String(s));
      });
    });
    rampSubs.forEach(function (sid) {
      if (!(bySub[sid] >= 1)) {
        fail('phase 65a: sub ' + sid + ' needs at least one tagged question');
      }
    });
  }

  if (PHASE === 'full') {
    Object.keys(DOMAIN_PCT_FULL).forEach(function (k) {
      const domain = parseInt(k, 10);
      const pct = byDomain[domain] / total;
      if (pct < DOMAIN_PCT_FULL[k] - DOMAIN_PCT_TOL || pct > DOMAIN_PCT_FULL[k] + DOMAIN_PCT_TOL) {
        fail(
          'domain ' +
            k +
            ' share ' +
            (pct * 100).toFixed(1) +
            '% (target ' +
            (DOMAIN_PCT_FULL[k] * 100).toFixed(0) +
            '% ±3 pts)'
        );
      }
    });
    if (cfg.subMin && allSubs) {
      allSubs.forEach(function (subId) {
        const n = bySub[subId] || 0;
        if (n < cfg.subMin) {
          fail('sub ' + subId + ' has ' + n + ' items (need ≥' + cfg.subMin + ')');
        }
      });
    }
  }

  Object.keys(LEVEL_TARGET).forEach(function (lv) {
    const pct = (levelCounts[lv] || 0) / total;
    if (pct < LEVEL_TARGET[lv] - LEVEL_TOL || pct > LEVEL_TARGET[lv] + LEVEL_TOL) {
      fail(
        'level L' + lv + ' share ' + (pct * 100).toFixed(1) + '% (target ' + LEVEL_TARGET[lv] * 100 + '% ±5 pts)'
      );
    }
  });

  const multiPct = (multi / total) * 100;
  if (multiPct < cfg.multiMinPct || multiPct > cfg.multiMaxPct) {
    fail('multi-response ' + multiPct.toFixed(1) + '% (phase target ' + cfg.multiMinPct + '–' + cfg.multiMaxPct + '%)');
  }

  if (cfg.orderMin != null && order < cfg.orderMin) {
    fail('order items: ' + order + ' (need ≥' + cfg.orderMin + ' in phase ' + PHASE + ')');
  }

  const loSingle = longestLeak(bank, 'single');
  const shSingle = shortestLeak(bank, 'single');
  if (loSingle > cfg.longestSingleMax) {
    fail('longest single-choice key ' + loSingle.toFixed(1) + '% (max ' + cfg.longestSingleMax + '%)');
  }
  if (cfg.shortestSingleMax != null && shSingle > cfg.shortestSingleMax) {
    fail('shortest single-choice key ' + shSingle.toFixed(1) + '% (max ' + cfg.shortestSingleMax + '%)');
  }
  const loMulti = longestLeak(bank, 'multi');
  const shMulti = shortestLeak(bank, 'multi');
  if (multi > 0 && loMulti > cfg.longestMultiMax) {
    fail('longest multi key ' + loMulti.toFixed(1) + '% (max ' + cfg.longestMultiMax + '%)');
  }
  if (multi > 0 && cfg.shortestMultiMax != null && shMulti > cfg.shortestMultiMax) {
    fail('shortest multi key ' + shMulti.toFixed(1) + '% (max ' + cfg.shortestMultiMax + '%)');
  }

  if (cfg.keyPositionMaxPct != null) {
    const pos = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 };
    let singles = 0;
    bank.forEach(function (q) {
      if ((q.type || 'single') !== 'single' || typeof q.correct !== 'number') {
        return;
      }
      singles++;
      pos[q.correct] = (pos[q.correct] || 0) + 1;
    });
    Object.keys(pos).forEach(function (k) {
      if (!singles) {
        return;
      }
      const pct = (pos[k] / singles) * 100;
      if (pct > cfg.keyPositionMaxPct) {
        fail(
          'single-choice key position ' +
            k +
            ' ' +
            pct.toFixed(1) +
            '% (max ' +
            cfg.keyPositionMaxPct +
            '% per position)'
        );
      }
    });
  }

  repeatedSentenceErrors(bank, 'aws_aif').forEach(function (e) {
    fail(e);
  });

  console.log(
    'Phase ' +
      PHASE +
      ': ' +
      total +
      ' Q; tasks ' +
      JSON.stringify(byTask) +
      '; longest-key single ' +
      loSingle.toFixed(1) +
      '%; shortest-key single ' +
      shSingle.toFixed(1) +
      '%; multi ' +
      multiPct.toFixed(1) +
      '%; order ' +
      order
  );
}

function main() {
  const loaded = loadObjectives();
  validateDomainTitles(loaded.domains);
  const validObj = new Set(loaded.tasks.map(function (t) {
    return String(t.id);
  }));
  const allowedTasks = cfg.activeTasks;

  const bank = loadBank();
  const ids = new Set();
  bank.forEach(function (q, idx) {
    validateQ(q, idx, validObj, loaded.subs, allowedTasks);
    if (q.id) {
      if (ids.has(q.id)) {
        fail('duplicate id ' + q.id);
      }
      ids.add(q.id);
    }
  });

  if (CI) {
    validateCoverage(bank, allowedTasks, loaded.subs, loaded.tasks);
  }

  if (warnings.length) {
    warnings.forEach(function (w) {
      console.warn('⚠ ' + w);
    });
  }

  if (errors.length) {
    errors.forEach(function (e) {
      console.error('✗ ' + e);
    });
    process.exit(1);
  }
  console.log('✅ AWS AIF lint passed' + (CI ? ' (phase ' + PHASE + ')' : ''));
}

main();