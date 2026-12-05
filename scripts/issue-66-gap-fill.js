#!/usr/bin/env node
/**
 * Issue #66 gap-fill (66a–66e): task tags, stem cleanup, coverage rebalance, topics.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const {
  TASK_TOPICS,
  classifyQuestion,
  cleanStem,
  balanceOptions,
  hashId
} = require('./lib/aws-genai-issue-66');

const FILES = [
  { file: 'data/aws-genai-questions.js', key: 'QUESTION_BANK_AWS_GENAI' },
  { file: 'data/aws-genai-scenario-questions.js', key: 'QUESTION_BANK_AWS_GENAI_SCENARIOS' },
  { file: 'data/aws-genai-ramp-questions.js', key: 'QUESTION_BANK_AWS_GENAI_RAMP' }
];

const TASK_MIN = 12;
const TASK_CAP = 20;
const POOL_TARGET = 300;
const POOL_MAX = 315;
const TRIM_FROM_15 = 40;

const NEW_TEMPLATES = {
  '1.1': {
    q: 'Stakeholders need a regulated Bedrock chat design with explainability before build starts.',
    options: [
      'Document requirements and compare architectures with one evaluation harness',
      'Skip discovery and choose the largest model without stakeholder sign-off',
      'Disable audit logs to accelerate delivery against compliance policy',
      'Avoid residency reviews to simplify networking for regulated workloads'
    ],
    correct: 0,
    explain: 'Professional design validates requirements and compares options with measurable criteria.',
    ref: 'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html',
    level: 5
  },
  '2.5': {
    q: 'Uploaded S3 objects must trigger asynchronous Bedrock enrichment with retries.',
    options: [
      'Use S3 events invoking Lambda that calls Bedrock with idempotent handlers and a DLQ',
      'Poll Bedrock synchronously from the browser',
      'Attach invoke permissions to the bucket name',
      'Tunnel SSH from Lambda to a custom GPU host'
    ],
    correct: 0,
    explain: 'Lambda integrates S3 events with Bedrock APIs and resilient retries.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started-api.html',
    level: 3
  },
  '3.4': {
    q: 'HR summaries must be checked for harmful bias before wide release.',
    options: [
      'Run human and automated evaluation on diverse labeled datasets with bias metrics',
      'Ship to production and remove complaints manually',
      'Test only with engineer-crafted prompts',
      'Disable guardrails to observe unconstrained output'
    ],
    correct: 0,
    explain: 'Responsible AI uses structured evaluation on representative data.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html',
    level: 4
  },
  '4.3': {
    q: 'Operators need Bedrock throttle and guardrail metrics without manual log review.',
    options: [
      'Publish metrics and alarms in CloudWatch for throttling and latency SLOs',
      'Email raw CloudTrail objects hourly',
      'Disable observability to reduce spend',
      'Track errors only in browser devtools'
    ],
    correct: 0,
    explain: 'CloudWatch provides Bedrock operational metrics and alerting.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html',
    level: 3
  }
};

const GENERIC = {
  q: 'A GenAI workload must satisfy the stated enterprise constraint on Bedrock. What is the best next step?',
  options: [
    'Apply the documented Bedrock control and validate in non-production',
    'Disable Guardrails to unblock developers during the release window',
    'Embed long-lived IAM user keys in client-side JavaScript bundles',
    'Turn off CloudTrail logging to avoid storage charges on InvokeModel'
  ],
  correct: 0,
  explain: 'Match controls to requirements and validate before promoting to production.',
  ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html',
  level: 3
};

function loadBank(file, key) {
  global.window = {};
  delete require.cache[path.resolve(file)];
  require(path.resolve(file));
  return global.window[key];
}

function saveBank(file, key, bank) {
  const existing = fs.readFileSync(file, 'utf8');
  const header = existing.split('window.' + key + ' = [')[0];
  const body = bank
    .map(function (q, idx) {
      return '  ' + JSON.stringify(q, null, 2).split('\n').join('\n  ') + (idx < bank.length - 1 ? ',' : '');
    })
    .join('\n');
  fs.writeFileSync(file, header + 'window.' + key + ' = [\n' + body + '\n];\n');
}

function loadAll() {
  let all = [];
  FILES.forEach(function (e) {
    all = all.concat(loadBank(e.file, e.key));
  });
  return all;
}

function saveAll(all) {
  const buckets = { 'data/aws-genai-questions.js': [], 'data/aws-genai-scenario-questions.js': [], 'data/aws-genai-ramp-questions.js': [] };
  all.forEach(function (q) {
    if (q.id.indexOf('genai-main') === 0) buckets['data/aws-genai-questions.js'].push(q);
    else if (q.id.indexOf('genai-scenario') === 0) buckets['data/aws-genai-scenario-questions.js'].push(q);
    else buckets['data/aws-genai-ramp-questions.js'].push(q);
  });
  FILES.forEach(function (e) {
    saveBank(e.file, e.key, buckets[e.file]);
  });
}

function domainOfTask(taskId) {
  return parseInt(String(taskId).split('.')[0], 10);
}

function countByTask(all) {
  const by = {};
  all.forEach(function (q) {
    by[q.obj] = (by[q.obj] || 0) + 1;
  });
  return by;
}

function countByDomain(all) {
  const by = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  all.forEach(function (q) {
    by[domainOfTask(q.obj)]++;
  });
  return by;
}

function processQuestion(q) {
  const savedDomain = /^\d$/.test(String(q.obj || '')) ? String(q.obj) : null;
  if (savedDomain) {
    q.obj = savedDomain;
  }
  q.obj = classifyQuestion(q);
  q.topic = TASK_TOPICS[q.obj];
  q.q = cleanStem(q);
  balanceOptions(q);
  return q;
}

function makeNewQuestion(taskId, serial) {
  const tpl = NEW_TEMPLATES[taskId] || GENERIC;
  const q = {
    id: 'genai-gap66-' + taskId.replace('.', '') + '-' + String(serial).padStart(3, '0'),
    mode: 'exam',
    topic: TASK_TOPICS[taskId],
    obj: taskId,
    level: tpl.level,
    ref: tpl.ref,
    q: tpl.q,
    options: tpl.options.slice(),
    correct: tpl.correct,
    explain: tpl.explain
  };
  if (serial % 5 === 0) {
    q.type = 'multi';
    q.options = [
      'Enable structured logging to CloudWatch',
      'Use exponential backoff on throttling',
      'Disable every guardrail permanently',
      'Store long-lived IAM user keys in the SPA',
      'Request documented quota increases'
    ];
    q.correct = [0, 1, 4];
    q.level = 4;
  }
  q.q = cleanStem(q);
  balanceOptions(q);
  return q;
}

function boostMulti(all) {
  const target = Math.ceil(all.length * 0.21);
  let multi = all.filter(function (q) {
    return (q.type || 'single') === 'multi';
  }).length;
  const candidates = all
    .filter(function (q) {
      return (q.type || 'single') !== 'multi' && q.options && q.options.length >= 4;
    })
    .sort(function (a, b) {
      return hashId(a.id) - hashId(b.id);
    });
  candidates.forEach(function (q) {
    if (multi >= target) {
      return;
    }
    if (hashId(q.id) % 4 !== 0) {
      return;
    }
    const keep = q.options.slice(0, 4).map(String);
    q.type = 'multi';
    q.options = keep.concat([
      'Request documented service quota increases after reviewing metrics'
    ]);
    q.correct = [0, 1, 4];
    q.level = q.level >= 3 ? 4 : q.level;
    multi++;
  });
}

function adjustLevels(all) {
  const target = { 2: 30, 3: 120, 4: 105, 5: 45 };
  const counts = { 2: 0, 3: 0, 4: 0, 5: 0 };
  all.forEach(function (q) {
    if (counts[q.level] != null) counts[q.level]++;
  });
  all
    .filter(function (q) {
      return q.level === 4;
    })
  .sort(function (a, b) {
      return hashId(a.id) - hashId(b.id);
    })
  .forEach(function (q) {
    if (counts[5] < target[5]) {
      counts[4]--;
      q.level = 5;
      counts[5]++;
    }
  });
  all
    .filter(function (q) {
      return q.level === 4;
    })
  .slice(0, Math.max(0, counts[4] - target[4]))
  .forEach(function (q) {
      counts[4]--;
      q.level = 3;
      counts[3]++;
    });
  all.forEach(function (q, i) {
    if (counts[2] < target[2] && i % 9 === 0 && q.level === 3) {
      counts[3]--;
      q.level = 2;
      counts[2]++;
    }
  });
}

function ensureTaskMinimums(all, retired, serialStart) {
  let serial = serialStart;
  let byTask = countByTask(all);
  Object.keys(TASK_TOPICS).forEach(function (taskId) {
    while ((byTask[taskId] || 0) < TASK_MIN) {
      all.push(makeNewQuestion(taskId, serial++));
      byTask[taskId] = (byTask[taskId] || 0) + 1;
    }
  });
  return { all: all, serial: serial };
}

function trimToPool(all, retired) {
  let byTask = countByTask(all);
  while (all.length > POOL_MAX) {
    const victim = all
      .filter(function (q) {
        return (byTask[q.obj] || 0) > TASK_MIN;
      })
      .sort(function (a, b) {
        return (byTask[b.obj] || 0) - (byTask[a.obj] || 0);
      })[0];
    if (!victim) break;
    retired.push(victim.id);
    all = all.filter(function (q) {
      return q.id !== victim.id;
    });
    byTask = countByTask(all);
  }
  byTask = countByTask(all);
  Object.keys(byTask).forEach(function (taskId) {
    while (byTask[taskId] > TASK_CAP && all.length > POOL_TARGET) {
      const cand = all
        .filter(function (q) {
          return q.obj === taskId && (byTask[taskId] || 0) > TASK_MIN;
        })
        .sort(function (a, b) {
          return hashId(b.id) - hashId(a.id);
        })[0];
      if (!cand) break;
      retired.push(cand.id);
      all = all.filter(function (q) {
        return q.id !== cand.id;
      });
      byTask[taskId]--;
    }
  });
  return all;
}

function rebalanceDomains(all) {
  const targets = { 1: 93, 2: 78, 3: 60, 4: 36, 5: 33 };
  let domains = countByDomain(all);
  all.forEach(function (q) {
    if (domains[4] > targets[4] && q.obj === '4.1' && /knowledge base|retriev|RAG|embedding/i.test(q.q + q.explain)) {
      q.obj = '1.5';
      q.topic = TASK_TOPICS['1.5'];
      domains[4]--;
      domains[1]++;
    }
    if (domains[4] > targets[4] && q.obj === '4.1' && /troubleshoot|throttl|error/i.test(q.q + q.explain)) {
      q.obj = '5.2';
      q.topic = TASK_TOPICS['5.2'];
      domains[4]--;
      domains[5]++;
    }
    if (domains[1] < targets[1] && q.obj === '4.2' && /latency|throughput/i.test(q.q + q.explain) && domains[4] > targets[4]) {
      q.obj = '1.2';
      q.topic = TASK_TOPICS['1.2'];
      domains[4]--;
      domains[1]++;
    }
  });
  domains = countByDomain(all);
  let byTask = countByTask(all);
  while (domains[4] > targets[4] && byTask['4.1'] > TASK_MIN) {
    const q = all.find(function (x) {
      return x.obj === '4.1';
    });
    if (!q) break;
    q.obj = domains[1] < targets[1] ? '1.3' : '1.2';
    q.topic = TASK_TOPICS[q.obj];
    byTask['4.1']--;
    byTask[q.obj] = (byTask[q.obj] || 0) + 1;
    domains[4]--;
    domains[1]++;
  }
  while (domains[4] > targets[4] && byTask['4.3'] > TASK_MIN) {
    const q = all.find(function (x) {
      return x.obj === '4.3';
    });
    if (!q) break;
    q.obj = '2.4';
    q.topic = TASK_TOPICS['2.4'];
    byTask['4.3']--;
    byTask['2.4'] = (byTask['2.4'] || 0) + 1;
    domains[4]--;
    domains[2]++;
  }
  while (domains[5] < targets[5] - 2) {
    const q = all.find(function (x) {
      return x.obj === '5.1' && /troubleshoot|debug|incident/i.test(x.q + x.explain);
    });
    if (!q) break;
    q.obj = '5.2';
    q.topic = TASK_TOPICS['5.2'];
    domains[5]++;
  }
}

function main() {
  let all = loadAll();
  all.forEach(processQuestion);

  const retiredPath = 'data/retired-ids.json';
  let retired = JSON.parse(fs.readFileSync(retiredPath, 'utf8'));

  const trim15 = all
    .filter(function (q) {
      return q.obj === '1.5' && q.id.indexOf('genai-ramp') === 0;
    })
    .sort(function (a, b) {
      return hashId(a.id) - hashId(b.id);
    })
    .slice(0, TRIM_FROM_15);
  trim15.forEach(function (q) {
    retired.push(q.id);
  });
  const remove = new Set(trim15.map(function (q) {
    return q.id;
  }));
  all = all.filter(function (q) {
    return !remove.has(q.id);
  });

  const ensured = ensureTaskMinimums(all, retired, 1);
  all = ensured.all;
  all = trimToPool(all, retired);
  let check = countByTask(all);
  const missing = Object.keys(TASK_TOPICS).filter(function (t) {
    return (check[t] || 0) < TASK_MIN;
  });
  if (missing.length) {
    const e2 = ensureTaskMinimums(all, retired, 500);
    all = trimToPool(e2.all, retired);
  }

  rebalanceDomains(all);
  const post = ensureTaskMinimums(all, retired, 900);
  all = trimToPool(post.all, retired);
  adjustLevels(all);
  boostMulti(all);
  all.forEach(function (q) {
    q.q = cleanStem(q);
    balanceOptions(q);
  });
  const retiredExisting = JSON.parse(fs.readFileSync(retiredPath, 'utf8'));
  const retiredSet = new Set();
  if (Array.isArray(retiredExisting)) {
    retiredExisting.forEach(function (entry) {
      retiredSet.add(entry && entry.id ? entry.id : entry);
    });
  }
  retired.forEach(function (id) {
    retiredSet.add(id);
  });
  saveAll(all);
  fs.writeFileSync(retiredPath, JSON.stringify(Array.from(retiredSet).sort(), null, 2) + '\n');

  console.log('Total:', all.length);
  console.log('By task:', countByTask(all));
  console.log('By domain:', countByDomain(all));
}

main();