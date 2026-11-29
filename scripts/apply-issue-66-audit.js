#!/usr/bin/env node
/**
 * Apply issue #66 audit fixes (metadata, factual keys, close13 ramp answers, balanced obj swaps).
 * DEPRECATED: use scripts/fix-genai-close13-scenarios.js after a partial apply. Do not re-run on a fixed branch.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const SOURCE_URL =
  'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html';

function loadBank(file, key) {
  global.window = {};
  delete require.cache[path.resolve(file)];
  require(path.resolve(file));
  return global.window[key];
}

function saveBank(file, key, bank, headerComment) {
  const existing = fs.readFileSync(file, 'utf8');
  const header = existing.split('window.' + key + ' = [')[0];
  const body = bank
    .map(function (q, idx) {
      return '  ' + JSON.stringify(q, null, 2).split('\n').join('\n  ') + (idx < bank.length - 1 ? ',' : '');
    })
    .join('\n');
  fs.writeFileSync(file, header + 'window.' + key + ' = [\n' + body + '\n];\n');
}

function findById(bank, id) {
  const q = bank.find(function (x) {
    return x.id === id;
  });
  if (!q) {
    throw new Error('Missing id ' + id);
  }
  return q;
}

function patchById(bank, id, patch) {
  const q = findById(bank, id);
  Object.keys(patch).forEach(function (k) {
    if (k === 'options' && Array.isArray(patch.options)) {
      patch.options.forEach(function (val, i) {
        if (val != null) {
          q.options[i] = val;
        }
      });
    } else if (patch[k] != null) {
      q[k] = patch[k];
    }
  });
}

// --- Objectives ---
const objFile = 'data/aws-genai-objectives.js';
const objContent = `/**
 * AWS Certified Generative AI Developer – Professional (AIP-C01)
 * Exam guide domains (vendor: ai-professional-01).
 * ${SOURCE_URL}
 */
window.OBJECTIVES_SOURCE = '${SOURCE_URL}';
window.OBJECTIVES_VERIFIED = '2026-11-28';
window.OBJECTIVES_AWS_GENAI = [
  { id: '1', domain: 1, title: 'Foundation Model Integration, Data Management, and Compliance', weight: 0.31 },
  { id: '2', domain: 2, title: 'Implementation and Integration', weight: 0.26 },
  { id: '3', domain: 3, title: 'AI Safety, Security, and Governance', weight: 0.20 },
  { id: '4', domain: 4, title: 'Operational Efficiency and Optimization for GenAI Applications', weight: 0.12 },
  { id: '5', domain: 5, title: 'Testing, Validation, and Troubleshooting', weight: 0.11 }
];
`;
fs.writeFileSync(objFile, objContent);

// --- Main bank ---
const MAIN = 'data/aws-genai-questions.js';
const MAIN_KEY = 'QUESTION_BANK_AWS_GENAI';
const main = loadBank(MAIN, MAIN_KEY);

patchById(main, 'genai-main-0003', {
  options: [
    null,
    'On-demand InvokeModel or Converse plus streaming InvokeModelWithResponseStream or ConverseStream',
    null,
    null
  ],
  explain:
    'InvokeModel and Converse return the full response in one synchronous call. InvokeModelWithResponseStream and ConverseStream stream tokens over the same request—they are not asynchronous batch jobs. Use batch inference or model-specific async invoke for deferred large workloads.',
  ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/inference-api.html'
});

patchById(main, 'genai-main-0006', { obj: '1' });
patchById(main, 'genai-main-0025', { obj: '3' });

patchById(main, 'genai-main-0007', {
  options: [
    null,
    'Amazon OpenSearch Serverless, Amazon Aurora PostgreSQL (pgvector), Pinecone, Redis Enterprise Cloud, and other supported KB vector stores',
    null,
    null
  ],
  explain:
    'Bedrock Knowledge Bases integrate with supported vector stores such as OpenSearch Serverless, Aurora PostgreSQL with pgvector, Pinecone, Redis Enterprise Cloud, MongoDB Atlas, and Amazon S3 Vectors.',
  ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-data.html'
});

patchById(main, 'genai-main-0013', { obj: '3' });
patchById(main, 'genai-main-0014', { obj: '3', ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html' });
patchById(main, 'genai-main-0012', { obj: '3' });
patchById(main, 'genai-main-0079', { obj: '5' });
patchById(main, 'genai-main-0106', { obj: '5' });
patchById(main, 'genai-main-0122', { obj: '5' });
patchById(main, 'genai-main-0050', { ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html' });

patchById(main, 'genai-main-0092', {
  options: [
    'Use one guardrail per invocation; combine PII, content, word, and topic policies in that resource',
    'Chain separate guardrail IDs on each InvokeModel call for every policy type',
    null,
    null
  ],
  correct: 0,
  explain:
    'Each InvokeModel, Converse, or Agent call applies at most one guardrail identifier/version. Combine policies in that guardrail instead of chaining multiple guardrail resources.',
  ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use.html'
});


main.forEach(function (q) {
  if (q.ref && q.ref.indexOf('examguides/gen-ai-developer') >= 0) {
    q.ref = SOURCE_URL;
  }
});

saveBank(MAIN, MAIN_KEY, main);

// --- Ramp bank ---
const RAMP = 'data/aws-genai-ramp-questions.js';
const RAMP_KEY = 'QUESTION_BANK_AWS_GENAI_RAMP';
const ramp = loadBank(RAMP, RAMP_KEY);

patchById(ramp, 'genai-ramp-005', {
  options: [
    null,
    'A Knowledge Base retrieve-and-generate evaluation job against a golden Q&A dataset',
    null,
    null
  ],
  explain:
    'For RAG prompt releases, use Knowledge Base evaluation (retrieve-and-generate) on curated question–answer pairs to score relevance and faithfulness before promoting aliases.',
  obj: '5',
  ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation.html'
});

patchById(ramp, 'genai-ramp-017', {
  options: [
    null,
    'Point the production alias to the tested agent version after validation (one version per alias)',
    null,
    null
  ],
  explain:
    'An agent alias routes to a single agentVersion in routingConfiguration; promote by updating the alias to the validated version or using separate test/prod aliases.',
  ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/deploy-agent.html'
});

patchById(ramp, 'genai-ramp-018', {
  options: [
    null,
    'Confirm the model is offered in us-east-1, call the matching Regional endpoint or inference profile, and grant IAM/SCP InvokeModel for that Region',
    null,
    null
  ],
  explain:
    'Serverless foundation models are available by default in supported commercial Regions; cross-Region issues are usually wrong endpoint/Region, IAM, or service control policies—not a separate console model access toggle.',
  ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html'
});

function fixRetrievalThreshold(id) {
  const q = findById(ramp, id);
  const core = q.options[q.correct];
  if (core && /score threshold|relevance threshold/i.test(core)) {
    q.options[q.correct] = core.replace(
      /(minimum )?relevance score threshold[^;.]*/gi,
      'numberOfResults, metadata filters, hybrid search, and optional reranking'
    );
    q.explain =
      'Tune vectorSearchConfiguration (numberOfResults, filters, overrideSearchType, reranking). Bedrock returns scores for client-side filtering; there is no single service-side minimum score knob.';
    q.ref = 'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-api-retrieve.html';
  }
}
['genai-ramp-030', 'genai-ramp-049'].forEach(fixRetrievalThreshold);

patchById(ramp, 'genai-ramp-067', {
  options: [
    'Grant bedrock:InvokeModel on approved model ARNs via IAM (plus provider or Marketplace prerequisites where required)',
    'Record approvals with IAM condition keys or SCPs so only delegated roles enable inference in us-east-1',
    'Grant bedrock:* on * to the developers group to avoid access delays during the pilot',
    'Rely on default VPC security groups alone without Bedrock invoke policies',
    'Use the AWS account root user for daily InvokeModel calls to skip role setup'
  ],
  correct: [0, 1],
  explain:
    'InvokeModel is governed with least-privilege IAM on specific model resources plus organizational approval gates; wildcard bedrock:* and root-user calls bypass the controls finance and security require.',
  ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html'
});

patchById(ramp, 'genai-ramp-093', { obj: '5', ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation.html' });

const CORE_TEMPLATES = [
  'genai-ramp-096',
  'genai-ramp-086',
  'genai-ramp-098',
  'genai-ramp-002',
  'genai-ramp-081',
  'genai-ramp-065',
  'genai-ramp-063',
  'genai-ramp-003',
  'genai-ramp-102',
  'genai-ramp-099',
  'genai-ramp-087',
  'genai-ramp-088',
  'genai-ramp-005',
  'genai-ramp-091',
  'genai-ramp-098',
  'genai-ramp-099',
  'genai-ramp-092',
  'genai-ramp-095'
];

// Ensure templates exist (088 grounding, 091 throttling, 092 converse)
for (let n = 106; n <= 159; n++) {
  const id = 'genai-ramp-' + String(n).padStart(3, '0');
  const q = findById(ramp, id);
  const coreIdx = (n - 106) % CORE_TEMPLATES.length;
  const tplId = CORE_TEMPLATES[coreIdx];
  const tpl = findById(ramp, tplId);
  const isMulti = (n - 106) < 34;
  const OBJ_PLAN = []
    .concat(Array(17).fill('1'), Array(19).fill('2'), Array(14).fill('3'), Array(4).fill('4'));
  q.obj = OBJ_PLAN[n - 106];
  if (isMulti) {
    q.type = 'multi';
    q.topic = tpl.topic;
    q.ref = tpl.ref;
    q.options = JSON.parse(JSON.stringify(tpl.options));
    q.correct = JSON.parse(JSON.stringify(tpl.correct));
    q.explain = tpl.explain;
  } else {
    delete q.type;
    q.topic = tpl.topic;
    q.ref = tpl.ref;
    if ((tpl.type || 'single') === 'multi') {
      const alt = findById(ramp, tplId === 'genai-ramp-063' ? 'genai-ramp-063' : 'genai-ramp-081');
      q.options = JSON.parse(JSON.stringify(alt.options));
      q.correct = alt.correct;
      q.explain = alt.explain;
    } else {
      q.options = JSON.parse(JSON.stringify(tpl.options));
      q.correct = tpl.correct;
      q.explain = tpl.explain;
    }
  }
}

ramp.forEach(function (q) {
  if (q.ref && q.ref.indexOf('examguides/gen-ai-developer') >= 0) {
    q.ref = SOURCE_URL;
  }
});

saveBank(RAMP, RAMP_KEY, ramp);

// --- Scenario bank ---
const SCEN = 'data/aws-genai-scenario-questions.js';
const SCEN_KEY = 'QUESTION_BANK_AWS_GENAI_SCENARIOS';
const scen = loadBank(SCEN, SCEN_KEY);
scen.forEach(function (q) {
  if (q.ref && q.ref.indexOf('examguides/gen-ai-developer') >= 0) {
    q.ref = SOURCE_URL;
  }
});
patchById(scen, 'genai-scenario-0004', {
  ref: 'https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools.html'
});
patchById(scen, 'genai-scenario-0010', {
  ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html'
});
patchById(scen, 'genai-scenario-0011', {
  ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/security-iam.html'
});
saveBank(SCEN, SCEN_KEY, scen);

console.log('Applied issue #66 audit patches');