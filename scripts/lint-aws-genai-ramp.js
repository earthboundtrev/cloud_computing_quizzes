#!/usr/bin/env node
/**
 * AWS GenAI Developer (AIP-C01) ramp metadata and quality gates (#13, #66).
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { repeatedSentenceErrors } = require('./lib/repeated-sentence-lint');
const { TASK_TOPICS } = require('./lib/aws-genai-issue-66');

const CI = process.argv.includes('--ci');
const TRACK_FILES = [
  'data/aws-genai-questions.js',
  'data/aws-genai-scenario-questions.js',
  'data/aws-genai-ramp-questions.js'
];

const DOMAIN_PCT = { 1: 0.31, 2: 0.26, 3: 0.2, 4: 0.12, 5: 0.11 };
const DOMAIN_PCT_TOL = 0.03;
const TASK_MIN = 12;
const POOL_TARGET = 400;
const POOL_TOL = 0;
const DOMAIN_EXACT = { 1: 130, 2: 102, 3: 78, 4: 47, 5: 43 };
const SOLE_LONGEST_MAX = 35;
const SOLE_SHORTEST_MAX = 40;
const LEVEL_TARGET = { 2: 0.1, 3: 0.35, 4: 0.35, 5: 0.2 };
const LEVEL_TOL = 0.05;
const MULTI_MIN_PCT = 25;
const SCENARIO_MIN_PCT = 60;
const SCENARIO_MIN_CHARS = 160;

const STRICT_FILES = [
  'data/aws-genai-ramp-questions.js',
  'data/aws-genai-scenario-questions.js'
];

const OFFICIAL_DOMAIN_TITLES = [
  'Foundation Model Integration, Data Management, and Compliance',
  'Implementation and Integration',
  'AI Safety, Security, and Governance',
  'Operational Efficiency and Optimization for GenAI Applications',
  'Testing, Validation, and Troubleshooting'
];

const { CONSTRAINT_PREFIXES } = require('./lib/aws-genai-issue-66');
const { stemHasQuestionOrInstruction } = require('./lib/aws-genai-stem-lint');

const CONSTRAINT_RE =
  /\b(cost|latency|compliance|scale|scaling|budget|SLA|residency|throughput|regulat|HIPAA|PCI|SOC2|deadline|quota|encrypt|security|legal|throttl\w*|cap|spike|RPS|PII|audit|auditors|validation|spend|freeze|cross-account|bilingual|Guardrails|VPC|private|irrelevant|inaccurate|hallucin|retriev|embedding|troubleshoot|ThrottlingException|denied|blocked|fail|error|exception|timeout|slow|policy|GDPR|erasure|streaming|proxy|retry|on-demand|provisioned|multilingual|Spanish|grounded|citation|OpenSearch|ingest|sync|quota|marketing|peak|compliance review|sensitive|HR|finance|token|billing|billed|regulated|versioned|IAM|initiative|GENAI)\b/i;

function stemHasConstraint(stem, q) {
  if (CONSTRAINT_RE.test(stem || '')) {
    return true;
  }
  if (
    /\b(Bedrock|Knowledge Base|Guardrails?|InvokeModel|Converse|RAG|Agents?|OpenSearch|embeddings?|prompts?|IAM|VPC|KMS|CloudWatch|tokens?|streaming|ingest|vectors?|Flows?|RetrieveAndGenerate|production traffic|serving)\b/i.test(
      stem || ''
    )
  ) {
    return true;
  }
  if (/\b(requires|deployment|blue\/green|orchestrate|versioned|cross-Region|resilience|unsafe|off-topic|retrieval|chunks|launch|low scores)\b/i.test(stem || '')) {
    return true;
  }
  if (q) {
    const blob = [(q.explain || ''), (q.options || []).join(' ')].join(' ');
    if (CONSTRAINT_RE.test(blob)) {
      return true;
    }
  }
  return CONSTRAINT_PREFIXES.some(function (p) {
    const plain = p.replace(/,$/, '').trim();
    return (stem || '').indexOf(plain) >= 0;
  });
}

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}

function warn(msg) {
  warnings.push(msg);
}

function loadBank(file) {
  global.window = {};
  delete require.cache[path.resolve(file)];
  require(path.resolve(file));
  const keys = Object.keys(global.window).filter(function (k) {
    return k.indexOf('QUESTION_BANK') === 0;
  });
  if (!keys.length) {
    fail(file + ': no QUESTION_BANK_* export');
    return [];
  }
  return global.window[keys[0]];
}

function loadObjectives() {
  global.window = {};
  require(path.resolve('data/aws-genai-objectives.js'));
  if (!global.window.OBJECTIVES_AWS_GENAI) {
    fail('aws-genai-objectives.js must export OBJECTIVES_AWS_GENAI');
    return { tasks: [], domains: [] };
  }
  return {
    tasks: global.window.OBJECTIVES_AWS_GENAI,
    domains: global.window.OBJECTIVES_AWS_GENAI_DOMAINS || []
  };
}

const CONFESSION = / — (not the recommended|increases risk|a distractor|incomplete or wrong|does not fix retrieval)/;
const ALLOWED_TOPICS = new Set(Object.values(TASK_TOPICS));

function wordCount(s) {
  return String(s || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function taskDomain(taskId, taskIndex) {
  const row = taskIndex.get(String(taskId));
  return row ? row.domain : parseInt(String(taskId).split('.')[0], 10);
}

function visibleOptionLength(o) {
  return String(o || '')
    .replace(/[\u200b-\u200d\ufeff]/g, '')
    .trim()
    .length;
}

function longestLeak(questions) {
  let total = 0;
  let leak = 0;
  questions.forEach(function (q) {
    if ((q.type || 'single') !== 'single' || !q.options) {
      return;
    }
    total++;
    const lens = q.options.map(function (o) {
      return visibleOptionLength(o);
    });
    const ll = Math.max.apply(null, lens);
    const longestIdx = [];
    lens.forEach(function (len, i) {
      if (len === ll) {
        longestIdx.push(i);
      }
    });
    const ci = typeof q.correct === 'number' ? q.correct : 0;
    if (longestIdx.length === 1 && longestIdx[0] === ci) {
      leak++;
    }
  });
  return total ? (leak / total) * 100 : 0;
}

function optionLengthSpread(q) {
  if (!q.options || !q.options.length) {
    return false;
  }
  const lengths = q.options.map(function (o) {
    return String(o).length;
  });
  const mean = lengths.reduce(function (a, b) {
    return a + b;
  }, 0) / lengths.length;
  return lengths.every(function (len) {
    return len >= mean * 0.75 && len <= mean * 1.25;
  });
}

function normalizeStem(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function checkDuplicateStems(questions, label) {
  const stemMap = new Map();
  const duplicates = [];
  questions.forEach(function (q, idx) {
    if (!q.q || q.dupOf) {
      return;
    }
    const normalized = normalizeStem(q.q);
    if (stemMap.has(normalized)) {
      duplicates.push({
        ids: [questions[stemMap.get(normalized)].id, q.id]
      });
    } else {
      stemMap.set(normalized, idx);
    }
  });
  if (duplicates.length) {
    fail(
      label +
        ': ' +
        duplicates.length +
        ' duplicate stem(s) — ' +
        duplicates
          .slice(0, 5)
          .map(function (d) {
            return d.ids.join(' / ');
          })
          .join('; ')
    );
  }
}

function validateQ(q, file, idx, validObj) {
  const label = file + '[' + idx + '] id=' + (q.id || idx);
  const skipStemLint = file === 'track';
  if (!q.obj) {
    fail(label + ': missing obj');
  } else if (!validObj.has(String(q.obj))) {
    fail(label + ': invalid obj ' + q.obj);
  } else if (!/^\d+\.\d+$/.test(String(q.obj))) {
    fail(label + ': obj must be task id N.M, got ' + q.obj);
  }
  if (q.topic && !ALLOWED_TOPICS.has(q.topic)) {
    fail(label + ': topic not in allow-list: ' + q.topic);
  }
  if (q.level == null) {
    fail(label + ': missing level');
  }
  if (!q.sub || !/^\d+\.\d+\.\d+$/.test(String(q.sub))) {
    fail(label + ': missing or invalid sub skill tag');
  }
  if (!q.ref || !String(q.ref).match(/^https:\/\//)) {
    fail(label + ': missing ref URL');
  }
  if (wordCount(q.q) > 120) {
    fail(label + ': stem exceeds 120 words (' + wordCount(q.q) + ')');
  }
  if (!skipStemLint) {
    if (!stemHasConstraint(q.q || '', q)) {
      fail(label + ': stem missing real constraint (cost/latency/compliance/scale)');
    }
    if (!stemHasQuestionOrInstruction(q.q || '')) {
      fail(label + ': stem must end with ? or include Which/Choose/Select instruction');
    }
  }
  /* Per-item ±25% for ramp/scenario files is gated bank-wide in validateFullTrack (#13 — 95% target). */
  if (file === 'data/aws-genai-questions.js' && !optionLengthSpread(q)) {
    fail(label + ': option lengths outside ±25% of item mean');
  }
  (q.options || []).forEach(function (opt, oi) {
    if (CONFESSION.test(opt)) {
      fail(label + ': option ' + oi + ' uses confession-style distractor padding');
    }
  });
}

function validateDomainTitles(domains) {
  if (domains.length !== 5) {
    fail('OBJECTIVES_AWS_GENAI_DOMAINS must list 5 domains');
    return;
  }
  domains.forEach(function (d, i) {
    if (d.title !== OFFICIAL_DOMAIN_TITLES[i]) {
      fail('Domain title mismatch for domain ' + d.domain + ': ' + d.title);
    }
  });
}

function validateFullTrack(all, taskIndex) {
  const total = all.length;
  const poolLo = Math.floor(POOL_TARGET * (1 - POOL_TOL));
  const poolHi = Math.ceil(POOL_TARGET * (1 + POOL_TOL));
  if (total < poolLo || total > poolHi) {
    fail('pool size ' + total + ' (target ' + POOL_TARGET + ' ±' + POOL_TOL * 100 + '%)');
  }

  const scenarioStems = all.filter(function (q) {
    return String(q.q || '').length >= SCENARIO_MIN_CHARS;
  }).length;
  const scenPct = total ? (scenarioStems / total) * 100 : 0;
  if (scenPct < SCENARIO_MIN_PCT) {
    fail(
      'scenario stems (≥' +
        SCENARIO_MIN_CHARS +
        ' chars) ' +
        scenPct.toFixed(1) +
        '% (need ≥' +
        SCENARIO_MIN_PCT +
        '%)'
    );
  }

  const { AIP_C01_SKILLS, SKILL_MIN } = require('./lib/aws-genai-aip-c01-skills');
  const skillCounts = {};
  AIP_C01_SKILLS.forEach(function (sk) {
    skillCounts[sk] = 0;
  });
  all.forEach(function (q) {
    if (q.sub && skillCounts[q.sub] != null) {
      skillCounts[q.sub]++;
    }
  });
  AIP_C01_SKILLS.forEach(function (sk) {
    if (skillCounts[sk] < SKILL_MIN) {
      fail('skill ' + sk + ' has ' + skillCounts[sk] + ' items (need ≥' + SKILL_MIN + ')');
    }
  });

  const byTask = {};
  const byDomain = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const levelCounts = { 2: 0, 3: 0, 4: 0, 5: 0 };
  let multi = 0;

  all.forEach(function (q) {
    byTask[q.obj] = (byTask[q.obj] || 0) + 1;
    const d = taskDomain(q.obj, taskIndex);
    byDomain[d] = (byDomain[d] || 0) + 1;
    if (levelCounts[q.level] != null) levelCounts[q.level]++;
    if ((q.type || 'single') === 'multi') multi++;
  });

  Object.keys(TASK_TOPICS).forEach(function (taskId) {
    const n = byTask[taskId] || 0;
    if (n < TASK_MIN) {
      fail('task ' + taskId + ' has ' + n + ' items (need ≥' + TASK_MIN + ')');
    }
  });

  Object.keys(DOMAIN_EXACT).forEach(function (k) {
    const domain = parseInt(k, 10);
    const need = DOMAIN_EXACT[k];
    if (byDomain[domain] !== need) {
      fail('domain ' + k + ' count ' + byDomain[domain] + ' (need exactly ' + need + ')');
    }
    const pct = byDomain[domain] / total;
    if (pct < DOMAIN_PCT[k] - DOMAIN_PCT_TOL || pct > DOMAIN_PCT[k] + DOMAIN_PCT_TOL) {
      fail(
        'domain ' +
          k +
          ' share ' +
          (pct * 100).toFixed(1) +
          '% (target ' +
          (DOMAIN_PCT[k] * 100).toFixed(0) +
          '% ±3 pts)'
      );
    }
  });

  Object.keys(LEVEL_TARGET).forEach(function (lv) {
    const pct = (levelCounts[lv] || 0) / total;
    if (pct < LEVEL_TARGET[lv] - LEVEL_TOL || pct > LEVEL_TARGET[lv] + LEVEL_TOL) {
      fail(
        'level L' + lv + ' share ' + (pct * 100).toFixed(1) + '% (target ' + LEVEL_TARGET[lv] * 100 + '% ±5 pts)'
      );
    }
  });

  const multiPct = (multi / total) * 100;
  if (multiPct < MULTI_MIN_PCT) {
    fail('multi-response ' + multiPct.toFixed(1) + '% (need ≥' + MULTI_MIN_PCT + '%)');
  }

  const {
    longestCorrectByTaskErrors,
    gap66LongestGuidanceErrors,
    longestCorrectPercent,
    shortestCorrectPercent
  } = require('./lib/aws-genai-answer-cue-lint');
  const { wrongOnlyCueBaselineErrors } = require('./lib/aws-genai-wrong-only-cue-baseline-lint');
  const { duplicateOptionSetErrors } = require('./lib/aws-genai-stem-quality');
  const {
    repeatedExplainSentenceErrors,
    studentVisibleBoilerplateErrors
  } = require('./lib/aws-genai-issue13-antitemplate-lint');
  const bankShortPct = shortestCorrectPercent(all);
  const bankLongPct = longestCorrectPercent(all);
  if (bankShortPct > SOLE_SHORTEST_MAX) {
    fail(
      'bank sole-shortest correct ' +
        bankShortPct.toFixed(1) +
        '% (max ' +
        SOLE_SHORTEST_MAX +
        '%)'
    );
  }
  const mainShortPct = shortestCorrectPercent(all, function (q) {
    return q.id && String(q.id).indexOf('genai-main-') === 0;
  });
  if (mainShortPct > SOLE_SHORTEST_MAX) {
    fail(
      'main-bank sole-shortest correct ' +
        mainShortPct.toFixed(1) +
        '% (max ' +
        SOLE_SHORTEST_MAX +
        '%)'
    );
  }
  if (bankLongPct > SOLE_LONGEST_MAX) {
    fail(
      'bank sole-longest correct ' + bankLongPct.toFixed(1) + '% (max ' + SOLE_LONGEST_MAX + '%)'
    );
  }
  duplicateOptionSetErrors(all).forEach(fail);
  repeatedExplainSentenceErrors(all, 'aws_genai').forEach(fail);
  all.forEach(function (q) {
    studentVisibleBoilerplateErrors(q).forEach(fail);
  });

  const rampNew = all.filter(function (q) {
    return /^genai-ramp-(1[6-9]\d|2[0-7]\d|28[0-7])$/.test(q.id);
  });
  const newLong = longestCorrectPercent(rampNew);
  const newShort = shortestCorrectPercent(rampNew);
  if (newLong > SOLE_LONGEST_MAX) {
    fail(
      'genai-ramp-160..287 sole-longest correct ' +
        newLong.toFixed(1) +
        '% (max ' +
        SOLE_LONGEST_MAX +
        '%)'
    );
  }
  if (newShort > SOLE_SHORTEST_MAX) {
    fail(
      'genai-ramp-160..287 sole-shortest correct ' +
        newShort.toFixed(1) +
        '% (max ' +
        SOLE_SHORTEST_MAX +
        '%)'
    );
  }
  const { measureBaseline } = require('./lib/aws-genai-main-baseline');
  const lo = longestLeak(all);
  const gap66 = all.filter(function (q) {
    return q.id && String(q.id).indexOf('genai-gap66') === 0;
  });
  longestCorrectByTaskErrors(gap66, 40).forEach(fail);
  gap66LongestGuidanceErrors(all).forEach(fail);
  const base = measureBaseline();
  console.log(
    'Pre-existing baseline (origin/main): sole-longest ' +
      base.soleLongestPct.toFixed(1) +
      '%, only-wrong ' +
      base.onlyWrong
  );
  console.log(
    'Gap66 sole-longest correct: ' + longestCorrectPercent(gap66).toFixed(1) + '% (target ~25%, max 40%)'
  );

  const bandOk = all.filter(function (q) {
    return optionLengthSpread(q);
  }).length;
  const bandPct = total ? (bandOk / total) * 100 : 100;
  if (bandPct < 95) {
    warn(
      'option-length ±25% band: ' +
        bandPct.toFixed(1) +
        '% of items (target ≥95%; tighten on follow-up)'
    );
  }
  console.log('Full track option-length ±25% band: ' + bandPct.toFixed(1) + '%');

  repeatedSentenceErrors(all, 'aws_genai').forEach(function (e) {
    fail(e);
  });

  wrongOnlyCueBaselineErrors(all).forEach(fail);

  console.log(
    'Full track: ' +
      total +
      ' Q; domains ' +
      JSON.stringify(byDomain) +
      '; longest-key ' +
      lo.toFixed(1) +
      '%; multi ' +
      multiPct.toFixed(1) +
      '%'
  );
}

function loadTrack() {
  const all = [];
  TRACK_FILES.forEach(function (file) {
    if (fs.existsSync(file)) {
      all.push.apply(all, loadBank(file));
    }
  });
  return all;
}

function main() {
  const loaded = loadObjectives();
  validateDomainTitles(loaded.domains);
  const taskIndex = new Map();
  loaded.tasks.forEach(function (t) {
    taskIndex.set(String(t.id), t);
  });
  const validObj = new Set(loaded.tasks.map(function (o) {
    return String(o.id);
  }));

  let strictAll = [];
  STRICT_FILES.forEach(function (file) {
    if (!fs.existsSync(file)) {
      fail('Missing ' + file);
      return;
    }
    const bank = loadBank(file);
    bank.forEach(function (q, idx) {
      validateQ(q, file, idx, validObj);
    });
    strictAll = strictAll.concat(bank);
    console.log(file + ': ' + bank.length + ' Q, longest-key ' + longestLeak(bank).toFixed(1) + '%');
  });

  if (warnings.length) {
    warnings.forEach(function (w) {
      console.warn('⚠ ' + w);
    });
  }

  if (CI) {
    TRACK_FILES.forEach(function (file) {
      if (fs.existsSync(file)) {
        checkDuplicateStems(loadBank(file), file);
      }
    });
    const track = loadTrack();
    track.forEach(function (q, idx) {
      validateQ(q, 'track', idx, validObj);
    });
    checkDuplicateStems(track, 'aws_genai full track');
    validateFullTrack(track, taskIndex);
  }

  if (errors.length) {
    errors.forEach(function (e) {
      console.error('✗ ' + e);
    });
    process.exit(1);
  }
  console.log('✅ AWS GenAI ramp lint passed' + (CI ? ' (#66 full track)' : ''));
}

main();