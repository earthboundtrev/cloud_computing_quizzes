#!/usr/bin/env node
'use strict';

/**
 * Post–gap66-apply curriculum repairs (#181): stems, objs, punctuation, prompt-deploy wording.
 */
const { TASK_TOPICS, hashId, cleanStem } = require('./lib/aws-genai-issue-66');
const { scrubQuestionText } = require('./lib/aws-genai-bank-pollution');
const { issue66LoadAll, issue66SaveAll } = require('./lib/aws-genai-bank-io');

const STEM_BY_ID = {
  'genai-ramp-062':
    'When throttles spiked last release, holistic release checklist for a RAG app includes which TWO automated tests? (Pick 2)',
  'genai-ramp-090':
    'Finance asks which TWO levers reduce on-demand spend without removing Guardrails from production chat? (Pick 2)',
  'genai-ramp-141':
    'Customer-tagged S3 objects must leave the vector index within twenty-four hours after erasure requests. What should engineers implement to meet the erasure SLA?',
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
  'genai-ramp-140':
    'Microservices need one Converse API shape carrying tools, Guardrails, and multi-turn chat history under IAM and Regional residency rules. What should platform engineers standardize on?',
  'genai-ramp-142':
    'Catalog assistants miss SKU tokens in hybrid catalogs until retrieval is tuned under enterprise Guardrails and IAM. What is the BEST next troubleshooting step?',
  'genai-scenario-0006':
    'Cost-sensitive tenants need fast models while premium tenants need capable Bedrock models per tier. How should you route models per tenant tier?'
};

const OBJ_PATCH = {
  'genai-main-0074': { obj: '1.4' },
  'genai-ramp-025': { obj: '3.4' },
  'genai-ramp-068': { obj: '3.4' },
  'genai-ramp-117': { obj: '3.4' }
};

const RAMP149_OPTIONS = [
  'Hard-code prompts in Lambda only',
  'Amazon Bedrock Prompt Management with version history and controlled version deployment',
  'Store prompts in public S3 buckets',
  'Embed prompts only in client mobile apps'
];

const RAMP155_OPTIONS = [
  'Implement exponential backoff with jitter and request a service quota increase if sustained',
  'Remove all retries so failures surface immediately to users without recovery',
  'Switch to a different AWS Region mid-request without client changes or endpoint configuration',
  'Hard-code sleep(0) in a tight loop to maximize throughput during quota enforcement windows'
];

function stemHasQuestion(stem) {
  const s = String(stem || '');
  return (
    /\?\s*$/.test(s.trim()) ||
    /\(pick\s+\d+\)\s*$/i.test(s.trim()) ||
    /\(select\s+/i.test(s) ||
    /\bwhich (two|three|one)\b/i.test(s) ||
    /\bwhat should\b/i.test(s) ||
    /\bhow should\b/i.test(s) ||
    /\bfirst step\b/i.test(s)
  );
}

function visibleOptionText(text) {
  return String(text || '')
    .replace(/[\u200b-\u200d\ufeff]/g, '')
    .trim();
}

function normalizeOptionPunctuation(q) {
  if (!q.options || !q.options.length) {
    return;
  }
  q.options = q.options.map(function (o) {
    let s = visibleOptionText(o).replace(/[.?!]+\s*$/, '');
    if (!s.length) {
      return s;
    }
    return s + '.';
  });
}



let patched = 0;
const all = issue66LoadAll();

all.forEach(function (q) {
  if (!q.id) {
    return;
  }
  if (STEM_BY_ID[q.id]) {
    q.q = STEM_BY_ID[q.id];
    patched++;
  }
  const pick2 = String(q.q || '').match(/Which TWO actions should the team take\? \(Pick 2\)/);
  if (pick2) {
    const track = String(q.q).match(/GENAI-(\d+)/);
    const tag = track ? track[1] : String(q.id).replace(/\D/g, '').slice(-3);
    q.q = String(q.q).replace(
      'Which TWO actions should the team take? (Pick 2)',
      'Which TWO actions should the team take for initiative GENAI-' + tag + '? (Pick 2)'
    );
    patched++;
  }
  if (q.id === 'genai-ramp-149') {
    q.options = RAMP149_OPTIONS.slice();
    q.explain =
      'Prompt Management stores versioned templates; production rollout updates the deployed prompt version after IAM approval—not separate aliases (those exist for Agents, not Prompt Management).';
  }
  if (q.id === 'genai-ramp-155') {
    q.options = RAMP155_OPTIONS.slice();
  }
  if (OBJ_PATCH[q.id]) {
    q.obj = OBJ_PATCH[q.id].obj;
    q.topic = TASK_TOPICS[q.obj];
  }
  if (q.id && q.id.indexOf('genai-ramp') === 0 && !STEM_BY_ID[q.id]) {
    q.q = cleanStem({ id: q.id, q: q.q });
  }
  if (q.id && q.id.indexOf('genai-main') === 0) {
    q.q = cleanStem({ id: q.id, q: q.q });
  }
  scrubQuestionText(q);
  normalizeOptionPunctuation(q);
});

issue66SaveAll(all);
console.log('Curriculum repairs: patched', patched, 'stems; objs', Object.keys(OBJ_PATCH).length);