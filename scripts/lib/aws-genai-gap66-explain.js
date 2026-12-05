'use strict';

const { hashId } = require('./aws-genai-issue-66');

function wrongIndices(q) {
  const out = [];
  const ci = q.correct;
  for (let i = 0; i < (q.options || []).length; i++) {
    if (Array.isArray(ci)) {
      if (ci.indexOf(i) < 0) {
        out.push(i);
      }
    } else if (i !== ci) {
      out.push(i);
    }
  }
  return out;
}

function strongestWrongIndex(q) {
  const wrong = wrongIndices(q);
  if (!wrong.length) {
    return 0;
  }
  const scored = wrong.map(function (i) {
    const text = String(q.options[i] || '');
    let score = text.length;
    const lower = text.toLowerCase();
    if (
      lower.indexOf('iam') >= 0 ||
      lower.indexOf('vpc') >= 0 ||
      lower.indexOf('private') >= 0 ||
      lower.indexOf('encrypt') >= 0 ||
      lower.indexOf('guardrail') >= 0 ||
      lower.indexOf('cross-account') >= 0 ||
      lower.indexOf('ram') >= 0 ||
      lower.indexOf('converse') >= 0 ||
      lower.indexOf('evaluation') >= 0 ||
      lower.indexOf('provisioned') >= 0 ||
      lower.indexOf('rds data api') >= 0 ||
      lower.indexOf('prompt management') >= 0
    ) {
      score += 40;
    }
    if (
      lower.indexOf('disable') >= 0 ||
      lower.indexOf('public') >= 0 ||
      lower.indexOf('anonymous') >= 0 ||
      lower.indexOf('skip') >= 0 ||
      lower.indexOf('wiki') >= 0 ||
      lower.indexOf('google') >= 0
    ) {
      score -= 10;
    }
    return { i: i, score: score };
  });
  scored.sort(function (a, b) {
    return b.score - a.score || b.i - a.i;
  });
  return scored[0].i;
}

function whyStrongestIsWrong(q, wi) {
  const text = String(q.options[wi] || '').toLowerCase();
  const stem = String(q.q || '').toLowerCase();
  const id = String(q.id || '');

  if (text.indexOf('ram') >= 0 && (id.indexOf('23-018') >= 0 || id.indexOf('23-027') >= 0)) {
    return 'RAM sharing applies to custom models and some inference profiles, not Bedrock guardrails or knowledge bases.';
  }
  if (text.indexOf('converse') >= 0 && text.indexOf('stream') < 0 && id.indexOf('24-028') >= 0) {
    return 'the Converse API is stateless request/response and does not stream tokens to the client; ConverseStream is required for streaming.';
  }
  if (text.indexOf('invokemodel') >= 0 && text.indexOf('resource polic') >= 0) {
    return 'Bedrock does not expose InvokeModel resource policies; access is governed with IAM and service-specific controls such as KB data-source permissions.';
  }
  if (text.indexOf('fairness metric') >= 0) {
    return 'Bedrock model evaluation reports accuracy, toxicity, and custom metrics—not a built-in fairness metrics suite.';
  }
  if (text.indexOf('data event') >= 0 && id.indexOf('33-030') >= 0) {
    return 'Bedrock invocation auditing relies on CloudTrail management events and Bedrock model invocation logging, not S3-style data events on each InvokeModel payload.';
  }
  if (text.indexOf('provisioned') >= 0 && stem.indexOf('latency') >= 0 && text.indexOf('before measur') >= 0) {
    return 'provisioned throughput commits spend before representative load tests prove the architecture meets the latency SLO.';
  }
  if (text.indexOf('temperature') >= 0 && stem.indexOf('retriev') >= 0) {
    return 'generation temperature does not shorten vector-store retrieval; collection capacity and index design drive query latency.';
  }
  if (text.indexOf('cross-region') >= 0 && stem.indexOf('residen') >= 0) {
    return 'cross-Region routing or replication moves prompts or indexes outside the approved Region.';
  }
  if (text.indexOf('opensearch') >= 0 && text.indexOf('us-east-1') >= 0 && stem.indexOf('ap-northeast') >= 0) {
    return 'OpenSearch Serverless collections are Regional; nightly replication from us-east-1 violates the Tokyo residency contract.';
  }
  if (text.indexOf('rds data api') < 0 && text.indexOf('security group') >= 0 && stem.indexOf('aurora') >= 0) {
    return 'opening database security groups wide does not replace Secrets Manager, the RDS Data API, and KB data-source IAM that Aurora-backed knowledge bases require.';
  }
  if (text.indexOf('wiki') >= 0 || text.indexOf('google') >= 0 || text.indexOf('confluence') >= 0) {
    return 'informal documents lack Prompt Management version IDs, Regional storage, and IAM gates production deployment needs.';
  }
  if (text.indexOf('iam user') >= 0 || text.indexOf('access key') >= 0 || text.indexOf('root access') >= 0) {
    return 'long-lived IAM user keys in clients violate rotation and least-privilege expectations for Bedrock callers.';
  }
  if (text.indexOf('disable') >= 0 && (text.indexOf('guardrail') >= 0 || text.indexOf('tls') >= 0 || text.indexOf('log') >= 0 || text.indexOf('cloudtrail') >= 0)) {
    return 'turning off security, encryption, or audit controls conflicts with the governance requirements in the stem.';
  }
  if (text.indexOf('public') >= 0 || text.indexOf('anonymous') >= 0 || text.indexOf('0.0.0.0') >= 0) {
    return 'exposing Bedrock, embeddings, or credentials on public paths violates private connectivity and least-privilege design.';
  }
  if (text.indexOf('quota') >= 0 && text.indexOf('delete') >= 0 && stem.indexOf('ingest') >= 0) {
    return 'deleting source documents does not raise Bedrock ingestion throughput; stagger jobs and backoff instead.';
  }
  if (text.indexOf('playground') >= 0 || text.indexOf('email prompt') >= 0 || text.indexOf('mailing list') >= 0) {
    return 'informal distribution skips version history and IAM approval tied to Prompt Management deployment.';
  }
  if (text.indexOf('duplicate') >= 0 && text.indexOf('guardrail') >= 0) {
    return 'copying guardrails into every account forfeits centralized policy management the scenario requires.';
  }
  if (text.indexOf('nat') >= 0 && stem.indexOf('private') >= 0 && text.indexOf('endpoint') < 0) {
    return 'NAT egress still leaves the VPC over the public internet; interface endpoints keep Bedrock on PrivateLink paths.';
  }
  if (text.indexOf('batch') >= 0 && stem.indexOf('real-time') >= 0) {
    return 'batch-only paths cannot meet interactive chat latency in the same synchronous endpoint without prioritization.';
  }
  const snippet = String(q.options[wi] || '')
    .replace(/[.?!]+$/, '')
    .trim()
    .split(/\s+/)
    .slice(0, 8)
    .join(' ');
  return '“' + snippet + '…” omits the Bedrock control or measurement step the stem names as the priority.';
}

function shortenOption(text) {
  const s = String(text || '').trim();
  if (s.length <= 100) {
    return s;
  }
  return s.slice(0, 97) + '…';
}

function stripStrongestBlock(explain) {
  return String(explain || '')
    .replace(/\s*Strongest distractor:.*$/is, '')
    .trim();
}

/**
 * Append strongest-distractor rationale with option-specific reasoning (#66 curriculum).
 */
function finalizeGap66Explain(q) {
  const base = stripStrongestBlock(q.explain);
  if (!base || !q.options || !q.options.length) {
    return;
  }
  const wi = strongestWrongIndex(q);
  const label = shortenOption(q.options[wi]);
  const why = whyStrongestIsWrong(q, wi);
  q.explain = base + ' Strongest distractor: “' + label + '” — ' + why;
}

module.exports = {
  finalizeGap66Explain,
  strongestWrongIndex,
  whyStrongestIsWrong,
  stripStrongestBlock
};