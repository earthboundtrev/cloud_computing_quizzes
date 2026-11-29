#!/usr/bin/env node
/**
 * Map genai-ramp-106..159 keys to scenario-matched templates (issue #66).
 */
'use strict';

const fs = require('fs');
const path = require('path');

const RAMP = 'data/aws-genai-ramp-questions.js';
const KEY = 'QUESTION_BANK_AWS_GENAI_RAMP';
const { execSync } = require('child_process');
const vm = require('vm');

global.window = {};
delete require.cache[path.resolve(RAMP)];
require(path.resolve(RAMP));
const bank = global.window[KEY];
const byId = new Map(bank.map((q) => [q.id, q]));

function tpl(id) {
  const q = byId.get(id);
  if (!q) throw new Error('missing ' + id);
  return q;
}

function pickMeta(from) {
  return {
    topic: from.topic,
    ref: from.ref,
    options: JSON.parse(JSON.stringify(from.options)),
    correct: JSON.parse(JSON.stringify(from.correct)),
    explain: from.explain
  };
}

const CUSTOM_MULTI = {
  MULTI_CROSS_ACCOUNT: {
    topic: 'Integration',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/cross-account-access.html',
    options: [
      'Add a resource policy on the custom model in the owning account plus KMS grants for the caller role',
      'Grant the caller account IAM role bedrock:InvokeModel only on the approved custom model ARN',
      'Share the root access keys for both accounts in a shared spreadsheet',
      'Publish model weights to a public S3 bucket to avoid cross-account API calls',
      'Disable KMS on the custom model so Account A can invoke without key policy updates'
    ],
    correct: [0, 1],
    explain:
      'Cross-account custom model use requires resource policies and KMS permissions on the model account plus least-privilege InvokeModel in the caller—not shared root keys or public artifacts.'
  },
  MULTI_STREAMING: {
    topic: 'Latency',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InvokeModelWithResponseStream.html',
    options: [
      'Raise client and proxy idle timeouts for long InvokeModelWithResponseStream sessions',
      'Use ConverseStream or InvokeModelWithResponseStream with keep-alive aligned to network path',
      'Disable TLS to reduce handshake overhead on corporate proxies',
      'Switch to synchronous InvokeModel only so proxies never see long connections',
      'Buffer the entire response server-side before returning any bytes to the browser'
    ],
    correct: [0, 1],
    explain:
      'Streaming stalls behind proxies usually come from idle timeouts while the model is still generating; tune timeouts and streaming APIs rather than disabling TLS or batching the whole answer.'
  },
  MULTI_OPENSEARCH: {
    topic: 'Vectors',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html',
    options: [
      'Increase OpenSearch Serverless OCUs or capacity for the collection backing the KB',
      'Stagger Knowledge Base sync jobs and monitor ingestion failures in CloudWatch',
      'Delete half of the policy PDFs to shrink the index',
      'Disable encryption on the vector store to speed nightly ingest',
      'Run all sync jobs concurrently at midnight without throttling'
    ],
    correct: [0, 1],
    explain: 'Ingest failures from capacity limits need vector-store scaling plus job scheduling; deleting content or disabling encryption does not fix OCU exhaustion.'
  },
  MULTI_PROMPT_MGMT: {
    topic: 'Prompt Management',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html',
    options: [
      'Promote tested prompt versions through Bedrock Prompt Management aliases with IAM change-control',
      'Require approval tickets linked to alias updates before production pointers move',
      'Edit production prompt strings only in the mobile app bundle',
      'Share DRAFT prompts via public chat channels for faster reviews',
      'Disable versioning so every deploy overwrites the prior prompt silently'
    ],
    correct: [0, 1],
    explain: 'Prompt Management aliases and IAM-controlled promotion provide versioned, auditable prompt releases without hard-coded client bundles.'
  },
  MULTI_COST_SEP: {
    topic: 'Cost',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/on-demand.html',
    options: [
      'Tag batch and interactive workloads with distinct cost allocation tags for Cost Explorer',
      'Route overnight summarization through Bedrock batch inference while chat stays on-demand',
      'Merge all workloads onto one untagged IAM role to simplify reports',
      'Disable CloudWatch for Bedrock to hide batch spend',
      'Run interactive chat through batch jobs to reduce API call counts'
    ],
    correct: [0, 1],
    explain: 'Finance needs dimensioned usage: allocation tags plus separating batch versus on-demand inference paths—not hiding telemetry or forcing chat through batch.'
  },
  MULTI_MULTILINGUAL: {
    topic: 'Embeddings',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html',
    options: [
      'Use a multilingual embedding model or locale-specific indexes for Spanish and English sources',
      'Add locale metadata filters so retrieval prefers language-matched chunks',
      'Delete all Spanish PDFs to keep a single-language index',
      'Lower temperature on the generator instead of fixing retrieval embeddings',
      'Translate everything to English with an unsupported offline dictionary only'
    ],
    correct: [0, 1],
    explain: 'Spanish recall drops when embeddings are English-only; multilingual embeddings and metadata improve cross-language retrieval.'
  },
  MULTI_THROTTLE: {
    topic: 'Troubleshooting',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/service-quotas.html',
    options: [
      'Add exponential backoff with jitter on client retries',
      'Request quota increases or Provisioned Throughput for sustained marketing spikes',
      'Retry immediately in a tight loop without backoff to finish faster',
      'Disable Guardrails on every call to reduce API time',
      'Share one IAM user key across all clients to serialize calls'
    ],
    correct: [0, 1],
    explain: 'ThrottlingException during spikes needs backoff/jitter and capacity or quota relief—not blind retries or removing safety controls.'
  },
  CUSTOM_GROUNDING: {
    topic: 'Safety',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding.html',
    options: [
      'Enable contextual grounding checks comparing responses to retrieved passages',
      'Require citations to retrieved sources in system instructions for repair steps',
      'Remove retrieval to force the model to answer from parametric memory only',
      'Set temperature to 2.0 on every call to increase answer creativity',
      'Disable logging so technicians cannot see grounding scores'
    ],
    correct: [0, 1],
    explain: 'Grounding checks plus citation requirements reduce hallucinated repair steps when retrieval is on.'
  },
  CUSTOM_PT: {
    topic: 'Throughput',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/provisioned-throughput.html',
    options: [
      'Use Provisioned Throughput for flat baseline RPS and on-demand for daily peak overflow',
      'Size provisioned capacity to baseline while allowing on-demand burst with backoff',
      'Purchase provisioned capacity only for the two-hour peak and send baseline traffic to batch',
      'Disable Guardrails during peaks to save tokens',
      'Turn off on-demand entirely and throttle users when peak exceeds provisioned units'
    ],
    correct: [0, 1],
    explain: 'Mixed steady and peak traffic fits baseline provisioned throughput plus on-demand burst handling.'
  },
  CUSTOM_ERASURE: {
    topic: 'Data sources',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-ds-create.html',
    options: [
      'Tag objects with customer IDs; delete or exclude tagged keys and run targeted KB sync jobs',
      'Audit deletion job outcomes in CloudWatch and retain sync history for compliance',
      'Disable the entire knowledge base for all tenants until manual review quarterly',
      'Wait for the next full re-embed of all buckets regardless of legal deadlines',
      'Remove Guardrails so deletion-related questions are never blocked'
    ],
    correct: [0, 1],
    explain: 'Erasure within 24 hours needs targeted removal plus auditable sync jobs—not full KB rebuilds.'
  },
  MULTI_CONVERSE: {
    topic: 'Converse API',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html',
    options: [
      'Standardize microservices on Converse and ConverseStream with shared message and tool blocks',
      'Apply guardrailIdentifier and toolConfig consistently in Converse requests',
      'Implement a different legacy InvokeModel wrapper per team per model',
      'Store all chat history only in browser localStorage',
      'Disable multi-turn context to simplify each microservice'
    ],
    correct: [0, 1],
    explain: 'Converse unifies multi-turn history, tools, and guardrails across models—reducing SDK sprawl versus per-model bespoke clients.'
  }
};

const MULTI_BY_CORE = [
  'genai-ramp-096',
  'genai-ramp-086',
  'genai-ramp-098',
  'genai-ramp-002',
  'MULTI_CROSS_ACCOUNT',
  'MULTI_STREAMING',
  'MULTI_OPENSEARCH',
  'MULTI_PROMPT_MGMT',
  'genai-ramp-102',
  'MULTI_COST_SEP',
  'MULTI_MULTILINGUAL',
  'CUSTOM_GROUNDING',
  'genai-ramp-093',
  'MULTI_THROTTLE',
  'genai-ramp-098',
  'CUSTOM_PT',
  'MULTI_CONVERSE',
  'CUSTOM_ERASURE'
];

const CUSTOM_SINGLE = {
  CUSTOM_GUARD_SINGLE: {
    topic: 'Guardrails',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html',
    options: [
      'Bedrock Guardrails with sensitive information filters and denied topics for investment advice',
      'Disable all logging and store chat transcripts in a public wiki',
      'Retrain the foundation model weekly on filtered data only',
      'Remove retrieval so the model cannot access policy documents'
    ],
    correct: 0,
    explain: 'Sensitive information filters plus denied topics block PII and prohibited advice without retraining the FM.'
  },
  CUSTOM_PREFIX_SINGLE: {
    topic: 'Cost',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html',
    options: [
      'Enable prompt caching for the repeated six-thousand-token system prefix',
      'Disable Guardrails on every request to shrink billed tokens',
      'Move all chat traffic to batch inference overnight',
      'Raise max_tokens to the model maximum on each request'
    ],
    correct: 0,
    explain: 'Prompt caching reuses the static prefix across high RPS chat to cut cost and latency.'
  },
  CUSTOM_COST_SINGLE: {
    topic: 'Cost',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/on-demand.html',
    options: [
      'Apply cost allocation tags and separate batch inference from on-demand interactive chat',
      'Merge batch and chat into one untagged IAM role for simpler invoices',
      'Disable CloudTrail for Bedrock in the billing account',
      'Route interactive chat through batch jobs only'
    ],
    correct: 0,
    explain: 'Tags plus distinct batch versus on-demand paths give finance separable Bedrock spend.'
  },
  CUSTOM_HR_SINGLE: {
    topic: 'Responsible AI',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html',
    options: [
      'Sensitive information filters on uploads and outputs for PII patterns',
      'Word filter removing every noun longer than six characters',
      'Set temperature to 2.0 for all HR chats',
      'Disable Guardrails logging so HR transcripts are never stored'
    ],
    correct: 0,
    explain: 'PII filters on input and output enforce HR policy without removing legitimate FAQs.'
  }
};

const SINGLE_BY_CORE = [
  'genai-ramp-001',
  'genai-ramp-055',
  'CUSTOM_GUARD_SINGLE',
  'CUSTOM_PREFIX_SINGLE',
  'genai-ramp-081',
  'genai-ramp-065',
  'genai-ramp-063',
  'genai-ramp-003',
  'genai-ramp-004',
  'CUSTOM_COST_SINGLE',
  'genai-ramp-072',
  'genai-ramp-087',
  'genai-ramp-005',
  'genai-ramp-082',
  'CUSTOM_HR_SINGLE',
  'genai-ramp-157',
  'genai-ramp-070',
  'genai-ramp-095'
];

const mainRampTxt = execSync('git show main:data/aws-genai-ramp-questions.js').toString();
const ctxM = { window: {} };
vm.runInNewContext(mainRampTxt, ctxM);
const mainById = new Map(ctxM.window.QUESTION_BANK_AWS_GENAI_RAMP.map((q) => [q.id, q]));

for (let n = 106; n <= 159; n++) {
  const id = 'genai-ramp-' + String(n).padStart(3, '0');
  const q = byId.get(id);
  const coreIdx = (n - 106) % MULTI_BY_CORE.length;
  const isPick2 = n - 106 < 34;
  let meta;
  if (isPick2) {
    const key = MULTI_BY_CORE[coreIdx];
    meta = key.startsWith('MULTI_') || key.startsWith('CUSTOM_') ? CUSTOM_MULTI[key] : pickMeta(tpl(key));
    q.type = 'multi';
    if (!Array.isArray(meta.correct) || meta.correct.length < 2) {
      throw new Error(id + ' multi template lacks 2+ correct');
    }
    q.correct = JSON.parse(JSON.stringify(meta.correct));
  } else {
    const key = SINGLE_BY_CORE[coreIdx];
    meta = key.startsWith('CUSTOM_') ? CUSTOM_SINGLE[key] : pickMeta(tpl(key));
    delete q.type;
    q.correct = Array.isArray(meta.correct) ? meta.correct[0] : meta.correct;
  }
  q.topic = meta.topic;
  q.ref = meta.ref;
  q.options = meta.options;
  q.explain = meta.explain;
  const m = mainById.get(id);
  if (m) q.obj = m.obj;
}

// ramp-018 correct index
const r18 = byId.get('genai-ramp-018');
if (r18) r18.correct = 1;

const header = fs.readFileSync(RAMP, 'utf8').split('window.' + KEY + ' = [')[0];
const body = bank.map((q, i) => '  ' + JSON.stringify(q, null, 2).split('\n').join('\n  ') + (i < bank.length - 1 ? ',' : '')).join('\n');
fs.writeFileSync(RAMP, header + 'window.' + KEY + ' = [\n' + body + '\n];\n');
console.log('close13 scenarios fixed');