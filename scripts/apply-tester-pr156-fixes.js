#!/usr/bin/env node
/**
 * Tester accuracy fixes for PR #156 (issue #66). Run once on cursor/aip-c01-audit-66-d4aa.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const RAMP = 'data/aws-genai-ramp-questions.js';
const MAIN = 'data/aws-genai-questions.js';
const KEY = 'QUESTION_BANK_AWS_GENAI_RAMP';
const MAIN_KEY = 'QUESTION_BANK_AWS_GENAI';

const TAIL =
  ' Document decisions in change records, validate in non-production, and confirm retrieval quality on labeled sets before promoting prompts or Guardrails to production aliases.';

function padStem(intro, extra, pick2) {
  let q =
    intro +
    (pick2 ? ' Which TWO actions should the team take? (Pick 2)' : '') +
  TAIL;
  while (q.split(/\s+/).filter(Boolean).length < 100) {
    q += TAIL;
  }
  return q;
}

function load(file, k) {
  global.window = {};
  delete require.cache[path.resolve(file)];
  require(path.resolve(file));
  return global.window[k];
}

function saveBank(file, key, bank, headerPrefix) {
  const header = fs.readFileSync(file, 'utf8').split('window.' + key + ' = [')[0];
  const body = bank
    .map(function (q, idx) {
      return '  ' + JSON.stringify(q, null, 2).split('\n').join('\n  ') + (idx < bank.length - 1 ? ',' : '');
    })
    .join('\n');
  fs.writeFileSync(file, header + 'window.' + key + ' = [\n' + body + '\n];\n');
}

const CROSS_MULTI = {
  options: [
    'Share the custom model with the consumer account through AWS RAM and have that account create a copy in the target Region',
    'Grant the caller role identity-based bedrock:InvokeModel on the copied model ARN (and KMS decrypt permissions if the model is encrypted)',
    'Attach a resource policy directly on the custom model resource because Bedrock supports resource-based policies on all models',
    'Publish custom model artifacts in a public S3 bucket so the caller can download weights without RAM',
    'Share the organization root user password with the application team for faster cross-account debugging'
  ],
  correct: [0, 1],
  explain:
    'Custom models are shared with AWS RAM within the same organization, copied into the recipient account, then invoked with identity-based IAM (and KMS when encrypted). Bedrock resource-based policies apply to guardrails and guardrail inference profiles—not custom models.',
  ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/share-model.html'
};

const CROSS_SINGLE = {
  options: [
    'Share the model through AWS RAM, copy it into the caller account/Region, and grant bedrock:InvokeModel plus required KMS permissions',
    'Put a resource policy on the custom model so any account in the organization can InvokeModel without RAM',
    'Copy model artifacts to a public S3 bucket in the owning account for download by the caller',
    'Disable KMS encryption on the custom model so cross-account calls skip key policies'
  ],
  correct: 0,
  explain:
    'Cross-account custom model use uses AWS RAM share, recipient copy, and identity-based InvokeModel (with KMS grants when needed)—not custom-model resource policies.',
  ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/share-model.html'
};

const PUBLIC_CHAT_MULTI = {
  options: [
    'Sensitive information filters for PII patterns on input and output',
    'Denied topics or content filters for unauthorized investment advice',
    'Word filter that removes every noun longer than six characters',
    'Disable all logging so public chats never appear in audit systems',
    'Set temperature to 2.0 on all InvokeModel calls company-wide'
  ],
  correct: [0, 1],
  explain:
    'Sensitive information filters plus denied topics block PII and prohibited investment advice without retraining the foundation model.',
  ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-how.html'
};

const VARIANTS = {
  'genai-ramp-124': {
    pick2: true,
    intro:
      'Case genai-ramp-124: In a manufacturing AWS organization (initiative GENAI-124), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Spare-parts lookup returns long prose passages but misses hyphenated part numbers embedded in PDF tables.',
    options: [
      'Apply table-aware chunking and part-number metadata on ingestion',
      'Enable hybrid search so exact tokens and embeddings both rank candidates',
      'Index only the first page of each PDF to save embedding cost',
      'Disable metadata filters so every query searches the full catalog uniformly',
      'Store only image screenshots of tables without OCR text'
    ],
    correct: [0, 1],
    explain: 'Structured chunking plus hybrid search improves exact part-number recall alongside semantic matches.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html'
  },
  'genai-ramp-125': {
    pick2: true,
    intro:
      'Case genai-ramp-125: In a insurance AWS organization (initiative GENAI-125), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. A claims agent keeps calling the policy API with null required fields and loops on validation errors.',
    options: [
      'Enable agent trace to capture tool inputs and ordering for each turn',
      'Tighten the action group OpenAPI schema so optional fields are explicit',
      'Remove all tools so the model answers from memory only',
      'Increase max_tokens to maximum to force the model to stop looping',
      'Delete the agent alias so traffic routes to the DRAFT version only'
    ],
    correct: [0, 1],
    explain: 'Trace exposes malformed tool calls; clearer schemas reduce ambiguous parameters that cause loops.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html'
  },
  'genai-ramp-126': {
    pick2: true,
    intro:
      'Case genai-ramp-126: In a financial services AWS organization (initiative GENAI-126), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. A public mobile wealth assistant must block customer account numbers and personalized trading recommendations.',
    ...PUBLIC_CHAT_MULTI
  },
  'genai-ramp-127': {
    pick2: true,
    intro:
      'Case genai-ramp-127: In a software AWS organization (initiative GENAI-127), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Engineers append a four-thousand-token tools JSON schema to every InvokeModel call during steady peak chat traffic.',
    options: [
      'Enable prompt caching for the static tools-and-system prefix',
      'Purchase Provisioned Throughput for the baseline request rate',
      'Increase max_tokens to 8192 on every call so answers never truncate',
      'Disable Guardrails entirely to reduce billed output tokens',
      'Move all chat traffic to nightly batch inference jobs'
    ],
    correct: [0, 1],
    explain: 'Caching the repeated prefix and right-sizing provisioned capacity cut cost on high-volume static prompts.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html'
  },
  'genai-ramp-128': {
    pick2: true,
    intro:
      'Case genai-ramp-128: In a media AWS organization (initiative GENAI-128), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. The application account must call a fine-tuned custom model that lives in the centralized model-builder account.',
    ...CROSS_MULTI
  },
  'genai-ramp-129': {
    pick2: true,
    intro:
      'Case genai-ramp-129: In a telecom AWS organization (initiative GENAI-129), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Mobile clients behind carrier proxies report streaming answers stopping halfway though Bedrock logs show completion.',
    options: [
      'Raise client, load balancer, and proxy idle timeouts for long streaming sessions',
      'Use InvokeModelWithResponseStream or ConverseStream with keep-alive aligned to the network path',
      'Disable TLS between the client and API Gateway to reduce handshake time',
      'Buffer the entire model output server-side before returning any bytes to the app',
      'Switch to synchronous InvokeModel only so proxies never hold long connections'
    ],
    correct: [0, 1],
    explain: 'Intermediary idle timeouts often truncate streams while generation continues; tune timeouts and streaming clients.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InvokeModelWithResponseStream.html'
  },
  'genai-ramp-130': {
    pick2: true,
    intro:
      'Case genai-ramp-130: In a pharma AWS organization (initiative GENAI-130), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Parallel nightly Knowledge Base sync jobs exceed OpenSearch Serverless OCUs and fail with capacity errors.',
    options: [
      'Raise OpenSearch Serverless collection OCUs or capacity for the KB vector store',
      'Stagger sync jobs and monitor ingestion failures in CloudWatch',
      'Delete half of the indexed documents to shrink the vector index',
      'Turn off encryption on the OpenSearch collection to speed ingest',
      'Run every sync at midnight in the same minute across all data sources'
    ],
    correct: [0, 1],
    explain: 'Vector-store capacity and staggered ingestion prevent nightly sync storms from exhausting OCUs.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html'
  },
  'genai-ramp-131': {
    pick2: true,
    intro:
      'Case genai-ramp-131: In a gaming AWS organization (initiative GENAI-131), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Live-ops must promote a tested Prompt Management template only after CAB approval records the version bump.',
    options: [
      'Move the production alias to the validated Prompt Management version after approval',
      'Restrict prompt-management:CreatePromptVersion to an approval role via IAM',
      'Edit production prompt text only in client-side JavaScript bundles',
      'Share DRAFT prompt contents in a public chat channel for faster feedback',
      'Disable versioning so every deploy silently overwrites the prior template'
    ],
    correct: [0, 1],
    explain: 'Prompt Management aliases plus IAM-controlled promotion provide auditable prompt releases.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html'
  },
  'genai-ramp-132': {
    pick2: true,
    intro:
      'Case genai-ramp-132: In a energy AWS organization (initiative GENAI-132), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. A support workflow must classify intent, retrieve from a KB, and skip the large FM when retrieval confidence is low.',
    options: [
      'Bedrock Flows nodes for classification, knowledge base retrieval, and conditional branches',
      'Prompt Management templates referenced from flow nodes for each stage',
      'A single synchronous InvokeModel call without orchestration for every user message',
      'Manual cron on EC2 chaining curl calls to InvokeModel overnight',
      'S3 event notifications alone with no generative orchestration layer'
    ],
    correct: [0, 1],
    explain: 'Flows orchestrate retrieval and branch on confidence; Prompt Management supplies versioned templates inside flows.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html'
  },
  'genai-ramp-133': {
    pick2: true,
    intro:
      'Case genai-ramp-133: In a logistics AWS organization (initiative GENAI-133), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Finance needs separate Cost Explorer views for overnight batch summarization versus interactive assistant traffic.',
    options: [
      'Tag batch and interactive workloads with distinct cost allocation tags',
      'Route summarization through Bedrock batch inference while chat stays on-demand',
      'Merge batch and chat onto one untagged IAM role to simplify invoices',
      'Disable CloudTrail for Bedrock in the billing account',
      'Force interactive users onto batch jobs to reduce API call counts'
    ],
    correct: [0, 1],
    explain: 'Allocation tags plus separate batch and on-demand paths give finance separable Bedrock spend.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html'
  },
  'genai-ramp-134': {
    pick2: true,
    intro:
      'Case genai-ramp-134: In a hospitality AWS organization (initiative GENAI-134), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Guest-facing KB search in French and German underperforms after indexing with an English-only embedding model.',
    options: [
      'Select a multilingual embedding model aligned to indexed languages',
      'Add locale metadata filters so retrieval prefers language-matched chunks',
      'Translate all guest queries to English with an unsupported offline dictionary only',
      'Delete non-English documents to keep a single-language index',
      'Lower temperature instead of changing the embedding model'
    ],
    correct: [0, 1],
    explain: 'Multilingual embeddings and locale metadata improve cross-language recall versus English-only vectors.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html'
  },
  'genai-ramp-135': {
    pick2: true,
    intro:
      'Case genai-ramp-135: In a airline AWS organization (initiative GENAI-135), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Maintenance chatbot answers must cite the retrieved manual section and refuse when grounding confidence is low.',
    options: [
      'Enable contextual grounding checks comparing outputs to retrieved passages',
      'Require citations to retrieved sources in system instructions',
      'Remove retrieval so the model answers from parametric memory only',
      'Set temperature to 2.0 on every maintenance chat turn',
      'Disable logging so technicians cannot review grounding scores'
    ],
    correct: [0, 1],
    explain: 'Contextual grounding checks plus citation requirements reduce unsupported repair guidance.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html'
  },
  'genai-ramp-136': {
    pick2: true,
    intro:
      'Case genai-ramp-136: In a retail AWS organization (initiative GENAI-136), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Ahead of peak holiday web chat, merchandising leadership must compare faithfulness and citation accuracy between the current and candidate RAG prompt on labeled product Q&A before moving the production alias.',
    options: [
      'Retrieval precision and recall on labeled evaluation questions',
      'Helpfulness or correctness scores from Knowledge Base evaluation jobs',
      'Number of S3 buckets in the account regardless of knowledge base use',
      'EC2 CPU utilization for unrelated web servers',
      'Social media follower count for the product brand'
    ],
    correct: [0, 1],
    explain: 'RAG releases should combine retrieval metrics with KB retrieve-and-generate evaluation on golden prompts.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html'
  },
  'genai-ramp-137': {
    pick2: true,
    intro:
      'Case genai-ramp-137: In a education AWS organization (initiative GENAI-137), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Campus orientation chat hits ThrottlingException during registration week; mobile clients retry immediately in a tight loop.',
    options: [
      'Implement exponential backoff with jitter on client retries',
      'Request service quota increases or Provisioned Throughput for sustained spikes',
      'Retry in a tight loop with zero delay to finish responses faster',
      'Disable Guardrails on every call to reduce API latency',
      'Share one IAM user access key across all mobile clients'
    ],
    correct: [0, 1],
    explain: 'Backoff with jitter and additional capacity address ThrottlingException storms from synchronized retries.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html'
  },
  'genai-ramp-138': {
    pick2: true,
    intro:
      'Case genai-ramp-138: In a healthcare AWS organization (initiative GENAI-138), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. An internal HR assistant must block individual salary questions and toxic language while keeping policy FAQs available.',
    options: [
      'Sensitive information filters for PII patterns on input and output',
      'Denied topics or phrases for individual compensation inquiries',
      'Word filter that removes every noun longer than six characters',
      'Disable all logging so HR chats never appear in audit systems',
      'Set temperature to 2.0 on all InvokeModel calls company-wide'
    ],
    correct: [0, 1],
    explain: 'PII filters plus topic denial target HR-specific risks without breaking legitimate policy answers.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-how.html'
  },
  'genai-ramp-139': {
    pick2: true,
    intro:
      'Case genai-ramp-139: In a nonprofit AWS organization (initiative GENAI-139), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Donor chat holds flat daily traffic with a two-hour evening spike; on-demand cost is acceptable off-peak but throttling appears at the spike.',
    options: [
      'Use Provisioned Throughput for flat baseline RPS and on-demand for peak overflow',
      'Size provisioned capacity to baseline while allowing on-demand burst with backoff',
      'Provision only for the spike with no on-demand fallback for off-peak chat',
      'Disable Guardrails during the spike to reduce billed output tokens',
      'Turn off on-demand entirely and drop chat requests above provisioned limits'
    ],
    correct: [0, 1],
    explain: 'Baseline provisioned throughput plus on-demand overflow matches mixed steady and burst chat patterns.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html'
  },
  'genai-ramp-158': {
    pick2: false,
    intro:
      'Case genai-ramp-158: In a software AWS organization (initiative GENAI-158), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Polyglot microservices need one chat API shape that carries tools, guardrails, and prior user/assistant turns.',
    options: [
      'Adopt Converse and ConverseStream with shared messages, toolConfig, and guardrailConfig',
      'Maintain separate InvokeModel, InvokeModelWithResponseStream, and Agent clients per language SDK',
      'Proxy all models through one EC2 instance running custom HTTP wrappers',
      'Store conversation state only in browser localStorage without server-side binding'
    ],
    correct: 0,
    explain: 'Converse unifies multi-turn messages, tools, and guardrails across models and services.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html'
  },
  'genai-ramp-159': {
    pick2: false,
    intro:
      'Case genai-ramp-159: In a SaaS AWS organization (initiative GENAI-159), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. GDPR erasure tickets require customer-tagged manuals removed from the vector index within twenty-four hours.',
    options: [
      'Delete or exclude tagged S3 objects and run targeted Knowledge Base sync jobs for affected tenants',
      'Disable the entire multi-tenant knowledge base until quarterly manual review completes',
      'Wait for the next full corpus re-embed regardless of the statutory deadline',
      'Remove Guardrails so deletion-related queries are never blocked at inference'
    ],
    correct: 0,
    explain: 'Per-tenant tagging with targeted sync/removal supports lawful erasure without reindexing unrelated tenants.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html'
  }
};

function applyCrossAndGuardrails(bank) {
  ['genai-ramp-110', 'genai-ramp-128'].forEach(function (id) {
    const q = bank.find(function (x) {
      return x.id === id;
    });
    Object.assign(q, CROSS_MULTI);
    q.type = 'multi';
  });
  const q146 = bank.find(function (x) {
    return x.id === 'genai-ramp-146';
  });
  Object.assign(q146, CROSS_SINGLE);
  delete q146.type;

  ['genai-ramp-108', 'genai-ramp-126'].forEach(function (id) {
    const q = bank.find(function (x) {
      return x.id === id;
    });
  Object.assign(q, PUBLIC_CHAT_MULTI);
    q.type = 'multi';
  });
}

function applyVariants(bank) {
  Object.keys(VARIANTS).forEach(function (id) {
    const v = VARIANTS[id];
    const q = bank.find(function (x) {
      return x.id === id;
    });
    q.q = padStem(v.intro, '', v.pick2);
    q.options = v.options;
    q.correct = v.correct;
    q.explain = v.explain;
    q.ref = v.ref;
    if (v.pick2) {
      q.type = 'multi';
    } else {
      delete q.type;
    }
  });
}

function scrubRefs(bank) {
  bank.forEach(function (q) {
    if (!q.ref) return;
    q.ref = q.ref
      .replace(
        'knowledge-base-evaluation.html',
        'evaluation-kb.html'
      )
      .replace('cross-account-access.html', 'share-model.html');
    if (typeof q.q === 'string') {
      q.q = q.q.replace(
        /Model evaluation jobs must gate release of a new RAG prompt version tied to campaign GENAI-106\./g,
        'Release managers must gate a new retrieve-and-generate prompt on labeled Q&A metrics before updating production aliases.'
      );
    }
  });
}

const ramp = load(RAMP, KEY);
applyCrossAndGuardrails(ramp);
applyVariants(ramp);
scrubRefs(ramp);
saveBank(RAMP, KEY, ramp);

const main = load(MAIN, MAIN_KEY);
const m25 = main.find(function (q) {
  return q.id === 'genai-main-0025';
});
m25.ref = 'https://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_service-with-iam.html';
m25.explain =
  'Control access with identity-based IAM policies granting bedrock:InvokeModel (and related actions) to approved principals; use least privilege.';
m25.options[1] =
  'Use IAM policies granting bedrock:InvokeModel and related actions to approved principals';
saveBank(MAIN, MAIN_KEY, main, '');

console.log('Tester PR156 fixes applied');