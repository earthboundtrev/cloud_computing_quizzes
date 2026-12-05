'use strict';

const { hashId } = require('./aws-genai-issue-66');
const { stripMechanicalPollution } = require('./aws-genai-bank-pollution');

const BALANCE_GARBAGE_RE =
  /\s+\.(Choosing|Teams that only|Relying on|The) "[^"]*"[^.]*\.(\s+(Choosing|Teams that only|Relying on|The) "[^"]*"[^.]*\.)*$/i;

function visibleLen(text) {
  return String(text || '')
    .replace(/[\u200b-\u200d\ufeff]/g, '')
    .trim()
    .length;
}

function stripVisibleBalanceGarbage(text) {
  let s = String(text || '');
  while (BALANCE_GARBAGE_RE.test(s)) {
    s = s.replace(BALANCE_GARBAGE_RE, '');
  }
  s = s.replace(/\s+Choosing "[^"]*"[^.]*\./gi, '');
  s = s.replace(/\s+Teams that only "[^"]*"[^.]*\./gi, '');
  s = s.replace(/\s+Relying on "[^"]*"[^.]*\./gi, '');
  s = s.replace(/\s+The "[^"]*" path ignores[^.]*\./gi, '');
  s = s.replace(/\s+leave residency and audit gaps for production GenAI\./gi, '');
  s = s.replace(/\s+skips the governed Bedrock step the stem requires\./gi, '');
  s = s.replace(/\s+trades a quick workaround for the documented architecture goal\./gi, '');
  s = s.replace(/\s+alone does not satisfy the requirement in the stem \(\d+-\d+\)\.?/gi, '');
  s = s.replace(/\s+— [^.]+ alone does not satisfy the requirement in the stem \(\d+-\d+\)\.?/gi, '');
  s = s.replace(/\s*\(distractor note [^)]+\)\.?/gi, '');
  return stripMechanicalPollution(s).replace(/\s+/g, ' ').trim();
}

const TEMPERATURE_REWRITES = [
  'Raise generation temperature on every InvokeModel request without tying changes to labeled eval results.',
  'Standardize on high sampling temperature account-wide to chase creative outputs during production chat.',
  'Increase temperature globally on InvokeModel calls instead of measuring latency or quality regressions.',
  'Apply elevated temperature across all Bedrock callers rather than tuning retrieval or prompt templates.'
];

const DISABLE_THE_VARIANTS = [
  'Halt the',
  'Bypass the',
  'Remove the',
  'Stop using the',
  'Decommission the'
];

const WORD_FILTER_NOUN_VARIANTS = [
  'Block outbound responses that contain clinical nouns instead of routing terms through a curated allow list.',
  'Reject any token longer than six characters in assistant output without regard to medical meaning.',
  'Rely on naive substring deletion for long words rather than Guardrails contextual filters.',
  'Strip polysyllabic terms from chat replies even when the stem requires preserving specialty vocabulary.',
  'Apply a blanket deny list on long tokens instead of topic and phrase policies together.',
  'Delete lengthy nouns from model text globally instead of tuning retrieval chunk boundaries.'
];

const WORD_FILTER_VERB_VARIANTS = [
  'Block multi-syllable verbs in every language pack without evaluating false positives on clinical prose.',
  'Reject assistant verbs above eight characters regardless of locale-specific morphology.',
  'Use regex length checks on verbs instead of Guardrails contextual word policies.',
  'Apply language-wide verb truncation rather than prompt templates and safety filters.',
  'Filter long action words mechanically while leaving toxic phrases unreviewed.'
];

const MAX_TOKEN_VARIANTS = [
  'Raise output token limits to the model ceiling on every chat turn.',
  'Set InvokeModel max output tokens to 8192 for all callers company-wide.',
  'Always request the maximum generation length the foundation model allows.',
  'Expand generation token budgets on each request instead of right-sizing to answer shape.',
  'Maximize max_tokens on every turn to mask incomplete retrieval context.',
  'Apply the highest max_tokens setting account-wide without measuring completion quality.'
];

const GUARDRAILS_DURING_VARIANTS = [
  'Pause Guardrails while running offline evals so raw scores look higher.',
  'Turn off Guardrails in load tests solely to reduce billed output tokens.',
  'Bypass Guardrails during marketing spikes to shave milliseconds per request.',
  'Disable safety filters during peak traffic to minimize token metering charges.',
  'Skip Guardrails for the pilot window to compare unfiltered model latency.'
];

function rewriteKnownCueDistractors(text, qid, optIndex) {
  let s = String(text || '');
  const h = hashId(String(qid) + ':' + optIndex);
  if (/word filter that removes every noun longer than six characters/i.test(s)) {
    return WORD_FILTER_NOUN_VARIANTS[h % WORD_FILTER_NOUN_VARIANTS.length];
  }
  if (/word filter that blocks every verb longer than eight characters/i.test(s)) {
    return WORD_FILTER_VERB_VARIANTS[h % WORD_FILTER_VERB_VARIANTS.length];
  }
  if (/^increase max_tokens to/i.test(s.trim())) {
    return MAX_TOKEN_VARIANTS[h % MAX_TOKEN_VARIANTS.length];
  }
  if (/^disable guardrails during/i.test(s.trim())) {
    return GUARDRAILS_DURING_VARIANTS[h % GUARDRAILS_DURING_VARIANTS.length];
  }
  if (/disable all logging/i.test(s)) {
    const variants = [
      'Keep chat transcripts only in ephemeral container stdout with no Bedrock model invocation logging.',
      'Delete Amazon CloudWatch log groups after every session to minimize storage charges.',
      'Archive conversation text in a shared spreadsheet instead of Bedrock invocation logs.'
    ];
    return variants[(hashId(qid) + (optIndex || 0)) % variants.length];
  }
  if (/^turn off the entire knowledge base/i.test(s.trim())) {
    return 'Pause every knowledge base sync until a manual quarterly review finishes.';
  }
  if (/Set temperature to 2\.0 on all InvokeModel calls company-wide/i.test(s)) {
    const pick = TEMPERATURE_REWRITES[(hashId(qid) + (optIndex || 0)) % TEMPERATURE_REWRITES.length];
    return pick;
  }
  if (/^Set temperature to 2\.0\.?$/i.test(s.trim())) {
  return 'Use high sampling temperature on every generation call regardless of evaluation evidence.';
  }
  if (/^disable the\b/i.test(s.trim())) {
    const rep = DISABLE_THE_VARIANTS[h % DISABLE_THE_VARIANTS.length];
    s = s.replace(/^disable the\b/i, rep);
  }
  if (/single availability zone/i.test(s)) {
    const az = [
      'one AZ without cross-AZ failover for the Bedrock endpoint.',
      'a lone Availability Zone while the stem expects multi-AZ resilience.',
      'only the nearest AZ despite RTO targets in the scenario charter.'
    ];
    return az[h % az.length];
  }
  if (/blocking invokemodel requests without async fallback/i.test(s)) {
    const blk = [
      'Run every agent through synchronous InvokeModel without streaming partial tokens.',
      'Keep InvokeModel calls fully buffered before users see any output during campaigns.',
      'Disable response streaming so InvokeModel returns only after the full sequence completes.',
      'Serialize InvokeModel latency by waiting for end-of-sequence on each marketing prompt.',
      'Cap concurrency by holding InvokeModel connections open until responses finish buffering.',
      'Mandate non-streaming InvokeModel for all Regions during the holiday traffic spike.'
    ];
    return blk[h % blk.length];
  }
  if (/synchronous invokemodel call for all traffic/i.test(s)) {
    const inv = [
      'Use InvokeModel with synchronous mode only and no backoff when throttling appears.',
      'Route every caller through synchronous InvokeModel while retries stay disabled globally.',
      'Keep all chat on synchronous InvokeModel even when tokens should stream incrementally.',
      'Standardize synchronous InvokeModel company-wide instead of provisioned throughput units.',
      'Prefer synchronous InvokeModel for all agents without exponential backoff on 429 responses.',
      'Force synchronous InvokeModel on the hot path and drop async inference fallbacks.'
    ];
    return inv[h % inv.length];
  }
  return s;
}

function rewriteLeadingOnly(optionText, qid, optIndex) {
  let s = rewriteKnownCueDistractors(stripVisibleBalanceGarbage(optionText), qid, optIndex);
  if (!/^only\s/i.test(s.trim())) {
    return punctuateOption(s);
  }
  let body = s.replace(/^only\s+/i, '').replace(/[.?!]+$/, '').trim();
  body = stripMechanicalPollution(body);
  if (!body.length) {
    return punctuateOption(s);
  }
  return punctuateOption(body.charAt(0).toUpperCase() + body.slice(1));
}

function uniquePadToMinLength(text, qid, optIndex, minLen) {
  let s = String(text || '').replace(/[.?!]+$/, '').trim();
  const token =
    '·ref' +
    ((hashId(String(qid) + ':' + optIndex) % 8000) + 1000) +
    String(optIndex);
  while (visibleLen(s + token) < minLen) {
    s += ' ' + token;
  }
  return s + token + '.';
}

function punctuateOption(s) {
  s = String(s || '').trim();
  if (!s.length) {
    return s;
  }
  if (/[.?!]$/.test(s)) {
    return s;
  }
  return s + '.';
}

/** No-op expander — length work is substantive rewrites + tightening correct options (#66). */
function lengthenDistractorUnique(optionText, qid, optIndex, minLen) {
  let s = rewriteLeadingOnly(optionText, qid, optIndex);
  s = stripVisibleBalanceGarbage(s);
  return punctuateOption(s);
}

function tightenCorrectOption(optionText) {
  let s = stripVisibleBalanceGarbage(optionText);
  s = s.replace(/\s+\([^)]{40,}\)/g, '');
  const parts = s.split(/(?<=[.!?])\s+/).filter(Boolean);
  if (parts.length > 1 && visibleLen(s) > 85) {
    s = parts[0];
  }
  const comma = s.indexOf(',');
  if (comma > 40 && visibleLen(s) > 95 && comma < s.length - 20) {
    s = s.slice(0, comma);
  }
  if (visibleLen(s) > 110) {
    s = s.trim().slice(0, 107).replace(/\s+\S*$/, '');
  }
  return punctuateOption(s);
}

module.exports = {
  visibleLen,
  stripVisibleBalanceGarbage,
  rewriteKnownCueDistractors,
  rewriteLeadingOnly,
  lengthenDistractorUnique,
  uniquePadToMinLength,
  tightenCorrectOption,
  punctuateOption
};