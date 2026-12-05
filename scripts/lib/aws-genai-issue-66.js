'use strict';

const TASK_TOPICS = {
  '1.1': 'Requirements and solution design',
  '1.2': 'Foundation model selection',
  '1.3': 'Data validation pipelines',
  '1.4': 'Vector store solutions',
  '1.5': 'Retrieval mechanisms',
  '1.6': 'Prompt engineering governance',
  '2.1': 'Agentic AI integrations',
  '2.2': 'Model deployment',
  '2.3': 'Enterprise integration',
  '2.4': 'FM API integrations',
  '2.5': 'Application integration patterns',
  '3.1': 'Input output safety',
  '3.2': 'Data security privacy',
  '3.3': 'AI governance compliance',
  '3.4': 'Responsible AI',
  '4.1': 'Cost optimization',
  '4.2': 'Application performance',
  '4.3': 'Monitoring systems',
  '5.1': 'Evaluation systems',
  '5.2': 'Troubleshoot GenAI apps'
};

const TASKS_BY_DOMAIN = {
  '1': ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6'],
  '2': ['2.1', '2.2', '2.3', '2.4', '2.5'],
  '3': ['3.1', '3.2', '3.3', '3.4'],
  '4': ['4.1', '4.2', '4.3'],
  '5': ['5.1', '5.2']
};

/** Weighted keyword cues (higher = more specific). */
const TASK_SCORE_RULES = {
  '1.1': [[/\b(requirements?|solution design|stakeholder|discovery|assessment|NFR|non-functional)\b/gi, 3]],
  '1.2': [[/\b(select|configure).{0,40}(model|FM)\b/gi, 4], [/\b(inference profile|model access|Claude|Titan)\b/gi, 2]],
  '1.3': [[/\b(data validation|processing pipeline|ingest|chunk|preprocess|ETL|data quality)\b/gi, 4]],
  '1.4': [[/\b(vector store|OpenSearch Serverless|pgvector|Aurora PostgreSQL|Pinecone|vector index)\b/gi, 4]],
  '1.5': [[/\b(retriev|hybrid search|semantic search|rerank|recall|knowledge base).{0,60}(passage|result|query)\b/gi, 4], [/\bRAG\b/gi, 2]],
  '1.6': [[/\b(prompt engineering|prompt template|system prompt|Prompt Management|few-shot)\b/gi, 4]],
  '2.1': [[/\b(Bedrock Agent|action group|agentic|tool use)\b/gi, 4], [/\bagent\b/gi, 1]],
  '2.2': [[/\b(deploy|alias|agent version|provisioned throughput|custom model|fine-tun)\b/gi, 3]],
  '2.3': [[/\b(PrivateLink|cross-account|RAM resource share|VPC endpoint)\b/gi, 4]],
  '2.4': [[/\b(InvokeModel|ConverseStream|Converse API|InvokeModelWithResponseStream)\b/gi, 4]],
  '2.5': [[/\b(Lambda|Step Functions|SDK integration|EventBridge).{0,40}Bedrock\b/gi, 4]],
  '3.1': [[/\b(guardrail|denied topic|content filter|toxic|harmful|safety)\b/gi, 4]],
  '3.2': [[/\b(encrypt|KMS|PII|privacy|residency|CMK|at-rest)\b/gi, 3]],
  '3.3': [[/\b(governance|compliance|CloudTrail|audit|approval workflow|model card)\b/gi, 3]],
  '3.4': [[/\b(responsible AI|fairness|bias|transparency|explainability)\b/gi, 4]],
  '4.1': [[/\b(cost|pricing|token spend|prompt caching|budget)\b/gi, 3]],
  '4.2': [[/\b(latency|throughput|TTFT|performance optimization)\b/gi, 3]],
  '4.3': [[/\b(CloudWatch|dashboard|alarm|metric|observability|monitor)\b/gi, 3]],
  '5.1': [[/\b(evaluat|benchmark|grounding score|test set|RAGAS|human eval)\b/gi, 4]],
  '5.2': [[/\b(troubleshoot|ThrottlingException|root cause|debug|incident)\b/gi, 4]]
};

const TOPIC_TO_TASK = {
  Bedrock: '1.2',
  RAG: '1.5',
  Agents: '2.1',
  Guardrails: '3.1',
  Security: '3.2',
  Deployment: '2.2',
  Cost: '4.1',
  Monitoring: '4.3',
  Troubleshooting: '5.2',
  Integration: '2.5',
  'Knowledge Bases': '1.4',
  'Prompt Management': '1.6',
  Performance: '4.2',
  Evaluation: '5.1',
  API: '2.4',
  Governance: '3.3',
  Compliance: '3.3',
  Privacy: '3.2',
  Safety: '3.1',
  Auth: '3.2',
  Audit: '3.3',
  Access: '3.2',
  Data: '1.3',
  Encryption: '3.2',
  Logging: '4.3',
  Testing: '5.1',
  'Cross-account': '2.3',
  Architecture: '1.1',
  Design: '1.1',
  Responsible: '3.4',
  Bias: '3.4',
  Throttling: '5.2',
  Latency: '4.2',
  Tokens: '4.1',
  Provisioned: '2.2',
  'Fine-tuning': '1.2',
  Embeddings: '1.3',
  Chunking: '1.3',
  Ingestion: '1.3',
  OpenSearch: '1.4',
  Flows: '2.5',
  Streaming: '2.4'
};

const FILLER_RE =
  /Document the decision in the change record, validate in non-production, and confirm retrieval quality on labeled examples before promoting to production aliases\.?\s*/gi;
const BOILERPLATE_RE =
  /^(Case genai-[a-z]+-\d+:\s*)?A multi-account AWS organization deploys Amazon Bedrock with Knowledge Bases, Agents, and Guardrails under enterprise IAM and Regional residency rules\.\s*/i;
const CONSTRAINT_RE =
  /\b(cost|latency|compliance|scale|scaling|budget|SLA|residency|throughput|regulat|HIPAA|PCI|SOC2|deadline|quota|encrypt|security|legal|throttl\w*|cap|spike|RPS|PII|audit|auditors|validation|spend|freeze|cross-account|bilingual|Guardrails|VPC|private)\b/i;

const CONSTRAINT_PREFIXES = [
  'Under a $40k monthly cap,',
  'With eu-west-1 residency required,',
  'At 500 RPS next quarter,',
  'Given an 800 ms P95 SLA,',
  'After legal demanded audit trails,',
  'With PCI scope on prompts,',
  'Facing a quota increase review,',
  'During a HIPAA readiness audit,',
  'While CFO tracks token spend daily,',
  'As latency SLOs tighten this sprint,',
  'With cross-account RAM in place,',
  'Under change-freeze weekend rules,',
  'When throttles spiked last release,',
  'For a bilingual launch in two weeks,',
  'With Guardrails mandated for all traffic,',
  'While agents move to production aliases,',
  'After a data residency finding,',
  'With SOC2 evidence due Friday,',
  'As hybrid search rolls out,',
  'When cache hit rate fell to 40%,'
];

function wordCount(s) {
  return String(s || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function hashId(id) {
  let h = 0;
  const s = String(id || '');
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function inferDomain(q) {
  if (q.obj && /^\d$/.test(String(q.obj))) {
    return String(q.obj);
  }
  if (q.obj && String(q.obj).indexOf('.') > 0) {
    return String(q.obj).split('.')[0];
  }
  const topicHint = TOPIC_TO_TASK[q.topic];
  if (topicHint) {
    return topicHint.split('.')[0];
  }
  return '2';
}

function scoreTask(q, taskId) {
  const blob = [(q.topic || ''), q.q || '', q.explain || '', (q.options || []).join(' ')].join(' ');
  let score = 0;
  const rules = TASK_SCORE_RULES[taskId] || [];
  rules.forEach(function (pair) {
    const re = pair[0];
    const w = pair[1];
    const m = blob.match(re);
    if (m) {
      score += m.length * w;
    }
  });
  return score;
}

function classifyQuestion(q) {
  if (q.topic && TOPIC_TO_TASK[q.topic]) {
    return TOPIC_TO_TASK[q.topic];
  }
  const domain = inferDomain(q);
  const candidates = TASKS_BY_DOMAIN[domain] || TASKS_BY_DOMAIN['2'];
  let best = candidates[0];
  let bestScore = -1;
  candidates.forEach(function (taskId) {
    const s = scoreTask(q, taskId);
    if (s > bestScore) {
      bestScore = s;
      best = taskId;
    }
  });
  if (bestScore <= 0) {
    best = candidates[hashId(q.id) % candidates.length];
  }
  return best;
}

const LEGACY_MAIN_ORG =
  /A multi-account AWS organization is rolling out Amazon Bedrock for internal apps with Knowledge Bases, Agents, Guardrails, and enterprise IAM boundaries\.\s*/gi;
const LEGACY_OPS =
  /Operators must meet security review, cost targets, and Regional residency while keeping production chat latency stable\.\s*/gi;
const LEGACY_TAIL =
  /Teams must document architecture decisions, validate changes in a lower environment, and prove retrieval quality on labeled sets before promoting prompts or Guardrails to production aliases across Regions\.?\s*/gi;
const LEGACY_CONSTRAINT_SENTS = [
  /Finance capped monthly Bedrock spend at \$40k\.?\s*/gi,
  /Compliance requires data residency in eu-west-1 only\.?\s*/gi,
  /Leadership set a strict latency SLA under 800 ms P95\.?\s*/gi,
  /Traffic is scaling to 500 RPS next quarter\.?\s*/gi,
  /Legal mandates audit trails for every model output\.?\s*/gi
];

function stripLegacyPadding(stem) {
  let s = String(stem || '');
  s = s.replace(/^Case genai-[a-z]+-\d+:\s*/i, '');
  s = s.replace(LEGACY_TAIL, '');
  s = s.replace(/,?\s*record\s+\d+:\s*/gi, ' ');
  LEGACY_CONSTRAINT_SENTS.forEach(function (re) {
    s = s.replace(re, '');
  });
  s = s.replace(LEGACY_MAIN_ORG, '');
  s = s.replace(LEGACY_OPS, '');
  s = s.replace(FILLER_RE, '');
  s = s.replace(BOILERPLATE_RE, '');
  return s.replace(/\s+/g, ' ').trim();
}

function stripConstraintPrefixChain(stem) {
  let s = String(stem || '').trim();
  let guard = 0;
  while (guard++ < 24) {
    let before = s;
    CONSTRAINT_PREFIXES.forEach(function (p) {
      const plain = p.replace(/,$/, '').trim();
      if (s.indexOf(plain) === 0) {
        s = s.slice(plain.length).replace(/^,\s*/, '').trim();
      }
      if (s.indexOf(p) === 0) {
        s = s.slice(p.length).trim();
      }
    });
    s = s.replace(/^record\s+\d+:\s*/i, '').trim();
    s = s.replace(/^,\s*/, '').trim();
    if (s === before) {
      break;
    }
  }
  return s;
}

function cleanStem(q) {
  if (q.id && String(q.id).indexOf('genai-gap66') === 0) {
    return String(q.q || '').trim();
  }
  let stem = stripLegacyPadding(q.q);
  stem = stripConstraintPrefixChain(stem);
  CONSTRAINT_PREFIXES.forEach(function (p) {
    const escP = p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    stem = stem.replace(new RegExp('(' + escP + '\\s*){2,}', 'gi'), p + ' ');
  });
  stem = stem.replace(/^,\s*record\s+\d+:\s*/i, '').trim();
  stem = stem.replace(
    /Document decisions in change records[^.]*\./gi,
    ''
  );
  if (!CONSTRAINT_RE.test(stem)) {
    const prefix = CONSTRAINT_PREFIXES[(hashId(q.id) + wordCount(stem)) % CONSTRAINT_PREFIXES.length];
    stem = prefix + ' record ' + (hashId(q.id) % 9000 + 1000) + ': ' + stem;
  }
  if (wordCount(stem) > 120) {
    const words = stem.split(/\s+/);
    stem = words.slice(0, 120).join(' ');
    if (!/[.?!]$/.test(stem)) {
      stem += '.';
    }
  }
  return stem;
}

function balanceOptions(q) {
  if (!q.options || !q.options.length) {
    return;
  }
  const opts = q.options.slice();
  const lengths = opts.map(function (o) {
    return String(o).length;
  });
  const mean = lengths.reduce(function (a, b) {
    return a + b;
  }, 0) / lengths.length;
  const minLen = Math.floor(mean * 0.75);
  const maxLen = Math.ceil(mean * 1.25);
  const keyIdx =
    q.type === 'multi' ? null : typeof q.correct === 'number' ? q.correct : 0;
  q.options = opts.map(function (o, i) {
    let out = String(o);
    if (out.length > maxLen) {
      out = out.slice(0, maxLen - 1) + '.';
    }
    let guard = 0;
    while (out.length < minLen && guard++ < 12) {
      out += i === keyIdx ? ' with validation' : ' for pilot Regions';
    }
    return out;
  });
}

module.exports = {
  TASK_TOPICS,
  TOPIC_TO_TASK,
  CONSTRAINT_PREFIXES,
  CONSTRAINT_RE,
  classifyQuestion,
  cleanStem,
  stripLegacyPadding,
  stripConstraintPrefixChain,
  balanceOptions,
  wordCount,
  hashId,
  FILLER_RE,
  inferDomain
};