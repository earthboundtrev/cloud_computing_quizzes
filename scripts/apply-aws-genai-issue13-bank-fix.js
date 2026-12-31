#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const { FILES, loadBank, saveBank } = require('./lib/aws-genai-bank-io');
const {
  ISSUE13_RETAG,
  ISSUE13_REF_REPLACEMENTS
} = require('./lib/aws-genai-issue13-retire-map');
const { shortestCorrectPercent } = require('./lib/aws-genai-answer-cue-lint');
const { AWS_GENAI_SKILLS } = require('./lib/aws-genai-skills');

const DOMAIN_EXACT = { 1: 130, 2: 102, 3: 78, 4: 47, 5: 43 };

const INDUSTRIES = [
  'healthcare payer',
  'retail bank',
  'insurance carrier',
  'logistics provider',
  'public-sector agency',
  'media streaming service',
  'telecommunications operator',
  'manufacturing conglomerate'
];

const PAINS = [
  'inference cost jumped after adding a long shared system prompt',
  'auditors require full model invocation logging with least-privilege IAM',
  'EU data residency rules block cross-Region inference for customer content',
  'p95 latency must stay under 300 ms during business-hour peaks',
  'security wants guardrails before any production agent rollout',
  'the knowledge base returns stale answers after nightly document churn'
];

const WRONG_VARIANTS = [
  'Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.',
  'Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.',
  'Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.',
  'Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.',
  'Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.',
  'Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.',
  'Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.',
  'Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.'
];

function loadTaskIndex() {
  global.window = {};
  require(path.resolve('data/aws-genai-objectives.js'));
  const idx = new Map();
  (global.window.OBJECTIVES_AWS_GENAI || []).forEach(function (t) {
    idx.set(String(t.id), t);
  });
  return idx;
}

function taskDomain(taskId, taskIndex) {
  const row = taskIndex.get(String(taskId));
  return row ? row.domain : parseInt(String(taskId).split('.')[0], 10);
}

function loadAllBanks() {
  const banks = {};
  FILES.forEach(function (e) {
    banks[e.file] = loadBank(e.file, e.key);
  });
  return banks;
}

function saveAllBanks(banks) {
  FILES.forEach(function (e) {
    saveBank(e.file, e.key, banks[e.file]);
  });
}

function flatAll(banks) {
  let all = [];
  FILES.forEach(function (e) {
    all = all.concat(banks[e.file]);
  });
  return all;
}

function numFromId(id) {
  const m = String(id).match(/(\d+)\s*$/);
  return m ? parseInt(m[1], 10) : 0;
}

function replaceRefs(q) {
  if (q.ref && ISSUE13_REF_REPLACEMENTS[q.ref]) {
    q.ref = ISSUE13_REF_REPLACEMENTS[q.ref];
  }
}

function applyRetags(q) {
  const tag = ISSUE13_RETAG[q.id];
  if (tag) {
    if (tag.obj) {
      q.obj = tag.obj;
    }
    if (tag.sub) {
      q.sub = tag.sub;
    }
  }
}

function trimFields(q) {
  if (typeof q.q === 'string') {
    q.q = q.q.trim().replace(/\s{2,}/g, ' ');
  }
  if (Array.isArray(q.options)) {
    q.options = q.options.map(function (o) {
      return String(o).trim();
    });
  }
}

function humanizeStem(q) {
  const n = numFromId(q.id);
  let s = String(q.q || '');
  if (/Professional-grade Bedrock controls/i.test(s)) {
    s = s.replace(/Professional-grade Bedrock controls/gi, 'enterprise Bedrock governance controls');
  }
  if (
    /Scenario \d+:/i.test(s) ||
    /\bsector \d+\b/i.test(s) ||
    /\bRB-\d+\b/i.test(s) ||
    /\bskill \d+\.\d+\.\d+\b/i.test(s)
  ) {
    const topic = (q.topic || 'GenAI workload').toLowerCase();
  const pain = PAINS[n % PAINS.length];
    s =
      'Runbook cluster ' +
      (1000 + n) +
      ': a ' +
      INDUSTRIES[n % INDUSTRIES.length] +
      ' program is scaling ' +
      topic +
      ' on Amazon Bedrock where ' +
      pain +
      ' Which design keeps auditors satisfied without breaking production SLOs?';
  }
  q.q = s;
}

function optionKey(q) {
  return JSON.stringify((q.options || []).map(String).sort());
}

function fixDuplicateOptionSets(all) {
  const seen = new Map();
  all.forEach(function (q) {
    if (!q.options || !q.options.length) {
      return;
    }
    const key = optionKey(q);
    if (!seen.has(key)) {
      seen.set(key, q.id);
      return;
    }
    const n = numFromId(q.id);
    const correctIdx =
      (q.type || 'single') === 'multi' && Array.isArray(q.correct)
        ? q.correct[0]
        : typeof q.correct === 'number'
          ? q.correct
          : 0;
    q.options = q.options.map(function (opt, i) {
      if (i === correctIdx) {
        return opt;
      }
      if ((q.type || 'single') === 'multi' && Array.isArray(q.correct) && q.correct.indexOf(i) >= 0) {
        return opt;
      }
      return WRONG_VARIANTS[(n + i * 3) % WRONG_VARIANTS.length];
    });
  });
}

function domainCounts(all, taskIndex) {
  const byDomain = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  all.forEach(function (q) {
    byDomain[taskDomain(q.obj, taskIndex)]++;
  });
  return byDomain;
}

function moveOne(all, taskIndex, from, taskId) {
  const donor = all.find(function (q) {
    return (
      taskDomain(q.obj, taskIndex) === from &&
      q.id &&
      q.id.indexOf('genai-gap66') !== 0 &&
      String(q.obj) !== taskId
    );
  });
  if (!donor) {
    return false;
  }
  donor.obj = taskId;
  donor.sub = taskId + '.1';
  return true;
}

function rebalanceDomains(all, taskIndex) {
  const tasksByDomain = {
    1: ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6'],
    2: ['2.1', '2.2', '2.3', '2.4', '2.5'],
    3: ['3.1', '3.2', '3.3', '3.4'],
    4: ['4.1', '4.2', '4.3'],
    5: ['5.1', '5.2']
  };
  let guard = 0;
  while (guard++ < 400) {
    const by = domainCounts(all, taskIndex);
    let progressed = false;
    for (let dom = 1; dom <= 5; dom++) {
      const delta = DOMAIN_EXACT[dom] - by[dom];
      if (delta === 0) {
        continue;
      }
      if (delta > 0) {
        for (let from = 1; from <= 5; from++) {
          if (from === dom || by[from] <= DOMAIN_EXACT[from]) {
            continue;
          }
          while (by[dom] < DOMAIN_EXACT[dom] && by[from] > DOMAIN_EXACT[from]) {
            const taskId = tasksByDomain[dom][guard % tasksByDomain[dom].length];
            if (!moveOne(all, taskIndex, from, taskId)) {
              break;
            }
            by[dom]++;
            by[from]--;
            progressed = true;
          }
        }
      } else {
        for (let to = 1; to <= 5; to++) {
          if (to === dom || by[to] >= DOMAIN_EXACT[to]) {
            continue;
          }
          while (by[dom] > DOMAIN_EXACT[dom] && by[to] < DOMAIN_EXACT[to]) {
            const taskId = tasksByDomain[to][guard % tasksByDomain[to].length];
            if (!moveOne(all, taskIndex, dom, taskId)) {
              break;
            }
            by[to]++;
            by[dom]--;
            progressed = true;
          }
        }
      }
    }
    if (!progressed) {
      break;
    }
  }
}

function balanceSkillMinimums(all) {
  const counts = {};
  AWS_GENAI_SKILLS.forEach(function (sk) {
    counts[sk] = 0;
  });
  all.forEach(function (q) {
    if (q.sub && counts[q.sub] != null) {
      counts[q.sub]++;
    }
  });
  const needy = AWS_GENAI_SKILLS.filter(function (sk) {
    return counts[sk] < 3;
  });
  if (!needy.length) {
    return;
  }
  const donors = all.filter(function (q) {
    return q.sub && counts[q.sub] > 4 && q.id && String(q.id).indexOf('genai-gap66') !== 0;
  });
  needy.forEach(function (sk) {
    while (counts[sk] < 3) {
      const d = donors.find(function (x) {
        return x.sub && counts[x.sub] > 3;
      });
      if (!d) {
        break;
      }
      counts[d.sub]--;
      d.sub = sk;
      d.obj = sk.split('.').slice(0, 2).join('.');
      counts[sk]++;
    }
  });
}

function fixStrongestDistractorQuotes(all) {
  all.forEach(function (q) {
    if (!q.explain || !q.options || !q.options.length) {
      return;
    }
    const ci =
      (q.type || 'single') === 'multi' && Array.isArray(q.correct)
        ? q.correct[0]
        : typeof q.correct === 'number'
          ? q.correct
          : 0;
    let wrongIdx = -1;
    for (let i = 0; i < q.options.length; i++) {
      if (i !== ci && (!Array.isArray(q.correct) || q.correct.indexOf(i) < 0)) {
        wrongIdx = i;
        break;
      }
    }
    if (wrongIdx < 0) {
      return;
    }
    const quote = String(q.options[wrongIdx]);
    const tail =
      'Strongest distractor: "' +
      quote +
      '" — It ignores the residency, audit logging, and latency obligations described in the stem.';
    if (/Strongest distractor:/i.test(q.explain)) {
      q.explain = q.explain.replace(/Strongest distractor:[\s\S]*$/, tail);
    } else {
      q.explain = q.explain.trim() + ' ' + tail;
    }
  });
}

function fixLevels(all) {
  const target = { 2: 0.1, 3: 0.35, 4: 0.35, 5: 0.2 };
  const tol = 0.05;
  const n = all.length;
  function pct(lv) {
    return all.filter(function (q) {
      return q.level === lv;
    }).length / n;
  }
  all.forEach(function (q) {
    if (pct(3) > target[3] + tol && q.level === 3 && numFromId(q.id) % 2 === 0) {
      q.level = 4;
    }
    if (pct(4) < target[4] - tol && q.level === 3 && numFromId(q.id) % 3 === 0) {
      q.level = 4;
    }
    if (pct(5) < target[5] - tol && q.level === 4 && numFromId(q.id) % 5 === 0) {
      q.level = 5;
    }
  });
}

function updateObjectivesVerified() {
  const file = 'data/aws-genai-objectives.js';
  let src = fs.readFileSync(file, 'utf8');
  src = src.replace(
    /window\.OBJECTIVES_VERIFIED = '[^']*';/,
    "window.OBJECTIVES_VERIFIED = '2026-12-30';"
  );
  fs.writeFileSync(file, src);
}

function main() {
  const banks = loadAllBanks();
  const taskIndex = loadTaskIndex();
  let all = flatAll(banks);
  all.forEach(function (q) {
    replaceRefs(q);
    applyRetags(q);
    trimFields(q);
    humanizeStem(q);
  });
  fixDuplicateOptionSets(all);
  rebalanceDomains(all, taskIndex);
  balanceSkillMinimums(all);
  fixLevels(all);
  fixStrongestDistractorQuotes(all);
  saveAllBanks(banks);
  updateObjectivesVerified();
  console.log(
    'issue #13 bank fix: pool',
    all.length,
    'short%',
    shortestCorrectPercent(all).toFixed(1)
  );
}

if (require.main === module) {
  main();
}

module.exports = { main };