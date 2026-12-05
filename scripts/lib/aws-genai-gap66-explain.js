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
      lower.indexOf('provisioned') >= 0
    ) {
      score += 40;
    }
    if (
      lower.indexOf('disable') >= 0 ||
      lower.indexOf('public') >= 0 ||
      lower.indexOf('anonymous') >= 0 ||
      lower.indexOf('skip') >= 0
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
  const id = String(q.id || '');
  if (text.indexOf('ram') >= 0 && (id.indexOf('23-018') >= 0 || id.indexOf('23-023') >= 0 || id.indexOf('23-027') >= 0)) {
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
  if (text.indexOf('disable') >= 0 && (text.indexOf('guardrail') >= 0 || text.indexOf('tls') >= 0 || text.indexOf('log') >= 0)) {
    return 'turning off security, encryption, or audit controls conflicts with the governance requirements in the stem.';
  }
  if (text.indexOf('public') >= 0 || text.indexOf('anonymous') >= 0 || text.indexOf('0.0.0.0') >= 0) {
    return 'exposing the service or credentials publicly violates private connectivity and least-privilege expectations.';
  }
  if (text.indexOf('duplicate') >= 0 && text.indexOf('guardrail') >= 0) {
    return 'copying guardrails into every account forfeits centralized policy management the scenario requires.';
  }
  if (text.indexOf('playground') >= 0 || text.indexOf('engineer') >= 0) {
    return 'informal spot checks do not produce the documented, reproducible evidence auditors and policy owners asked for.';
  }
  return 'it does not satisfy the residency, security, latency, or responsible-AI constraints described in the scenario.';
}

function shortenOption(text) {
  const s = String(text || '').trim();
  if (s.length <= 100) {
    return s;
  }
  return s.slice(0, 97) + '…';
}

/**
 * Append strongest-distractor rationale (curriculum #5) after scenario overlay is applied and options rotated.
 */
function finalizeGap66Explain(q) {
  const base = String(q.explain || '').trim();
  if (!base || !q.options || !q.options.length) {
    return;
  }
  if (/strongest distractor/i.test(base)) {
    return;
  }
  const wi = strongestWrongIndex(q);
  const label = shortenOption(q.options[wi]);
  const why = whyStrongestIsWrong(q, wi);
  q.explain =
    base +
    ' Strongest distractor: “' +
    label +
    '” — ' +
    why;
}

module.exports = {
  finalizeGap66Explain,
  strongestWrongIndex,
  whyStrongestIsWrong
};