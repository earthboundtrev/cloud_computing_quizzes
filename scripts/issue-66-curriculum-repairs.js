#!/usr/bin/env node
'use strict';

/**
 * Surgical stems/metadata only on pre-existing ids (no option generation).
 */
const { TASK_TOPICS } = require('./lib/aws-genai-issue-66');
const { GAP66_BY_ID } = require('./lib/aws-genai-gap66-scenarios');
const { issue66LoadAll, issue66SaveAll } = require('./lib/aws-genai-bank-io');

const STEM_BY_ID = {
  'genai-ramp-062':
    'Which TWO automated checks should a holistic release checklist include before promoting a Bedrock RAG app? (Pick 2)',
  'genai-ramp-090':
    'Finance asks which TWO levers reduce on-demand spend without removing Guardrails from production chat? (Pick 2)',
  'genai-ramp-140':
    'Platform engineers must unify Bedrock tools, Guardrails, and multi-turn message history across microservices. Which API approach should they standardize on?',
  'genai-ramp-141':
    'Customer-tagged S3 objects must leave the vector index within twenty-four hours after erasure requests. What should engineers implement to meet the erasure SLA?',
  'genai-ramp-142':
    'Catalog assistants miss SKU tokens in hybrid catalogs until retrieval is tuned. What is the BEST next step to improve hybrid catalog retrieval?',
  'genai-ramp-144':
    'Guardrails must block PII and investment advice on a public chatbot without retraining the foundation model. What should you configure?',
  'genai-ramp-145':
    'Steady forty RPS chat traffic spikes on-demand cost after adding a six-thousand-token system prefix. What should you enable to cut prefix cost?',
  'genai-ramp-146':
    'Cross-account custom model invocation fails with AccessDenied despite enabled model access. What should you configure for cross-account invoke?',
  'genai-ramp-147':
    'Streaming chat stalls mid-answer behind corporate proxies while CloudWatch shows model activity. What should you investigate first?',
  'genai-ramp-155':
    'Sustained InvokeModel throttling appears during peak hours with retry storms. What should you implement?',
  'genai-ramp-148':
    'KB sync jobs fail on OpenSearch Serverless capacity during nightly ingest of policy PDFs. What should you adjust first?',
  'genai-ramp-149':
    'Regulated summaries must use versioned Bedrock prompts with IAM approval before production deployment. What should you implement?',
  'genai-ramp-150':
    'Flows must branch on retrieval confidence before calling the largest generation model. What should orchestrate that workflow?',
  'genai-ramp-151':
    'Batch summarization and interactive chat share one account; finance wants clear cost separation. What approach should you use?',
  'genai-ramp-152':
    'Multilingual KB recall drops for Spanish PDFs after English-only embeddings were selected. What should you change?',
  'genai-ramp-153':
    'Technicians need grounded repair steps with citations; hallucinations appear when grounding checks are off. Which Guardrail feature should you enable?',
  'genai-ramp-154':
    'For compliance, release managers must gate a new retrieve-and-generate prompt on labeled Q&A metrics before production rollout. What should they run?',
  'genai-ramp-156':
    'Sensitive information filters must apply to uploads and model outputs for HR policy chat under compliance review. What should you configure?',
  'genai-ramp-157':
    'Provisioned Throughput versus on-demand must match flat baseline with two-hour daily peaks. What capacity mix fits best?',
  'genai-ramp-158':
    'Polyglot microservices need one chat API shape that carries tools, guardrails, and prior user/assistant turns. Which APIs should you standardize on?',
  'genai-ramp-159':
    'GDPR compliance erasure tickets require customer-tagged manuals removed from the vector index within twenty-four hours. What process should you use?',
  'genai-ramp-143':
    'Bedrock Agents loop on tool calls against a private CRM API and operators see repeated action failures. What should engineers inspect FIRST?'
};

const HAND_OPTIONS = {
  'genai-ramp-149': {
    options: [
      'Hard-code prompts in Lambda only',
      'Amazon Bedrock Prompt Management with version history and controlled version deployment',
      'Store prompts in public S3 buckets',
      'Embed prompts only in client mobile apps'
    ],
    explain:
      'Prompt Management stores versioned templates; production rollout updates the deployed prompt version after IAM approval—not separate aliases (those exist for Agents, not Prompt Management).'
  },
  'genai-ramp-155': {
    options: [
      'Implement exponential backoff with jitter and request a service quota increase if sustained',
      'Remove all retries so failures surface immediately to users without recovery',
      'Switch to a different AWS Region mid-request without client changes or endpoint configuration',
      'Hard-code sleep(0) in a tight loop to maximize throughput during quota enforcement windows'
    ]
  },
  'genai-ramp-062': {
    options: [
      'Retrieval quality evaluation on labeled sets',
      'Generation quality and safety metrics on golden prompts',
      'Rely on production traffic alone without labeled retrieval or generation benchmarks',
      'Skip load testing and depend on default Bedrock quotas at launch',
      'Compare only playground latency without RAG integration tests'
    ]
  }
};

const REF_BY_ID = {
  'genai-ramp-062': 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'
};

const OBJ_PATCH = {
  'genai-main-0074': { obj: '1.4' },
  'genai-ramp-025': { obj: '3.4' },
  'genai-ramp-068': { obj: '3.4' },
  'genai-ramp-117': { obj: '3.4' }
};

let patched = 0;
const all = issue66LoadAll();

all.forEach(function (q) {
  if (!q.id || GAP66_BY_ID[q.id]) {
    return;
  }
  if (STEM_BY_ID[q.id]) {
    q.q = STEM_BY_ID[q.id];
    patched++;
  }
  const hand = HAND_OPTIONS[q.id];
  if (hand) {
    q.options = hand.options.slice();
    if (hand.explain) {
      q.explain = hand.explain;
    }
    patched++;
  }
  if (OBJ_PATCH[q.id]) {
    q.obj = OBJ_PATCH[q.id].obj;
    q.topic = TASK_TOPICS[q.obj];
  }
  if (REF_BY_ID[q.id]) {
    q.ref = REF_BY_ID[q.id];
    patched++;
  }
});

issue66SaveAll(all);
console.log('Curriculum surgical patches:', patched, 'stems/options; objs', Object.keys(OBJ_PATCH).length);