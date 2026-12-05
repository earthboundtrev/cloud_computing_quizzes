#!/usr/bin/env node
'use strict';

/**
 * Post–gap66-apply curriculum repairs (#181): stems, objs, punctuation, prompt-deploy wording.
 */
const { TASK_TOPICS, hashId } = require('./lib/aws-genai-issue-66');
const { scrubQuestionText } = require('./lib/aws-genai-bank-pollution');
const { issue66LoadAll, issue66SaveAll } = require('./lib/aws-genai-bank-io');

const STEM_BY_ID = {
  'genai-ramp-062':
    'When throttles spiked last release, holistic release checklist for a RAG app includes which TWO automated tests? (Pick 2)',
  'genai-ramp-090':
    'Finance asks which TWO levers reduce on-demand spend without removing Guardrails from production chat? (Pick 2)',
  'genai-ramp-141':
    'In a public sector AWS organization (initiative GENAI-141), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Data erasure requests require customer-tagged S3 objects to leave the vector index within twenty-four hours. (Track 141). What should engineers implement to meet the erasure SLA?',
  'genai-ramp-144':
    'In a logistics AWS organization (initiative GENAI-144), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Guardrails must block PII and investment advice on a public chatbot without retraining the FM. (Track 144). What should you configure?',
  'genai-ramp-145':
    'In a hospitality AWS organization (initiative GENAI-145), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Steady forty RPS chat traffic spikes on-demand cost after adding a six-thousand-token system prefix. (Track 145). What should you enable to cut prefix cost?',
  'genai-ramp-146':
    'In a education AWS organization (initiative GENAI-146), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Cross-account custom model invocation fails with AccessDenied despite enabled model access. (Track 146). What should you configure for cross-account invoke?',
  'genai-ramp-148':
    'In a automotive AWS organization (initiative GENAI-148), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. KB sync jobs fail on OpenSearch Serverless capacity during nightly ingest of policy PDFs. (Track 148). What should you adjust first?',
  'genai-ramp-149':
    'In a pharma AWS organization (initiative GENAI-149), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Regulated summaries must use versioned Bedrock prompts with IAM approval before production deployment. (Track 149). What should you implement?',
  'genai-ramp-150':
    'In a gaming AWS organization (initiative GENAI-150), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Flows must branch on retrieval confidence before calling the largest generation model. (Track 150). What should orchestrate that workflow?',
  'genai-ramp-151':
    'In a nonprofit AWS organization (initiative GENAI-151), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Batch summarization and interactive chat share one account; finance wants clear cost separation. (Track 151). What approach should you use?',
  'genai-ramp-152':
    'In a airline AWS organization (initiative GENAI-152), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Multilingual KB recall drops for Spanish PDFs after English-only embeddings were selected. (Track 152). What should you change?',
  'genai-ramp-153':
    'In a healthcare AWS organization (initiative GENAI-153), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Technicians need grounded repair steps with citations; hallucinations appear when grounding checks are off. (Track 153). Which Guardrail feature should you enable?',
  'genai-ramp-154':
    'In a retail AWS organization (initiative GENAI-154), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Release managers must gate a new retrieve-and-generate prompt on labeled Q&A metrics before production rollout. (Track 154). What should they run?',
  'genai-ramp-156':
    'In a manufacturing AWS organization (initiative GENAI-156), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Sensitive information filters must apply to uploads and model outputs for HR policy chat. (Track 156). What should you configure?',
  'genai-ramp-157':
    'In a media AWS organization (initiative GENAI-157), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Provisioned Throughput versus on-demand must match flat baseline with two-hour daily peaks. (Track 157). What capacity mix fits best?',
  'genai-ramp-158':
    'In a software AWS organization (initiative GENAI-158), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Polyglot microservices need one chat API shape that carries tools, guardrails, and prior user/assistant turns. Which APIs should you standardize on?',
  'genai-ramp-159':
    'In a SaaS AWS organization (initiative GENAI-159), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. GDPR erasure tickets require customer-tagged manuals removed from the vector index within twenty-four hours. What process should you use?'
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

function normalizeOptionPunctuation(q) {
  if (!q.options || !q.options.length) {
    return;
  }
  q.options = q.options.map(function (o) {
    let s = String(o).trim();
    while (s.endsWith('.')) {
      s = s.slice(0, -1).trim();
    }
    if (s.length && !/[.?!]$/.test(s)) {
      s += '.';
    }
    return s;
  });
}

function equalizeWrongOptionLengths(q) {
  if ((q.type || 'single') !== 'single' || !q.options || q.options.length < 2) {
    return;
  }
  if (String(q.id || '').indexOf('genai-gap66') === 0) {
    return;
  }
  const opts = q.options.map(String);
  const lens = opts.map(function (o) {
    return o.length;
  });
  const max = Math.max.apply(null, lens);
  const ci = typeof q.correct === 'number' ? q.correct : 0;
  if (lens.filter(function (l) {
    return l === max;
  }).length !== 1 || lens[ci] !== max) {
    return;
  }
  if (max - Math.min.apply(null, lens) < 14) {
    return;
  }
  const pads = [
    ' Coordinate with the platform team.',
    ' Validate in a non-production environment.',
    ' Document the decision for auditors.',
    ' Revisit after the next metrics review.'
  ];
  q.options = opts.map(function (o, i) {
    if (i === ci || o.length >= max) {
      return o;
    }
    let s = o;
    let pi = (hashId(q.id) + i) % pads.length;
    while (s.length < max) {
      const frag = pads[pi];
      if (s.length + frag.length <= max) {
        s += frag;
      } else {
        s += frag.slice(0, Math.max(0, max - s.length));
        break;
      }
      pi = (pi + 1) % pads.length;
    }
    return s;
  });
  normalizeOptionPunctuation(q);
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
  scrubQuestionText(q);
  normalizeOptionPunctuation(q);
  equalizeWrongOptionLengths(q);
});

issue66SaveAll(all);
console.log('Curriculum repairs: patched', patched, 'stems; objs', Object.keys(OBJ_PATCH).length);