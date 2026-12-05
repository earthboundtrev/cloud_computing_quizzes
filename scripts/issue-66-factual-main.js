#!/usr/bin/env node
'use strict';

/** Factual fixes on main bank items (N-E, also on main). */
const { issue66LoadAll, issue66SaveAll } = require('./lib/aws-genai-bank-io');

const PATCH = {
  'genai-main-0061': {
    q: 'Which Bedrock capability lets you pin a foundation model version and shift traffic without changing client application code?',
    options: [
      'Changing only the Region in each InvokeModel request.',
      'An application inference profile that routes to a chosen foundation model or version.',
      'A hard-coded model ID string embedded only in custom model containers.',
      'Embedding selection limited to third-party models hosted outside Bedrock.'
    ],
    correct: 1,
    explain:
      'Application inference profiles point callers at a model or version; Bedrock does not offer a separate “model alias” resource like some other services.'
  },
  'genai-main-0063': {
    q: 'For long-running embedding or video generation jobs that should not block the caller, which Bedrock invocation style fits best?',
    options: [
      'Synchronous InvokeModel for every short chat turn.',
      'Asynchronous InvokeModel for supported modalities such as embeddings and video generation.',
      'InvokeModelWithResponseStream for all batch PDF summarization.',
      'ConverseStream for offline bulk embedding of millions of records.'
    ],
    correct: 1,
    explain:
      'Asynchronous inference suits supported long-running embedding and video workloads; standard text summarization typically uses synchronous InvokeModel or Converse.'
  },
  'genai-main-0125': {
    q: 'Which CloudWatch metric should anchor an alarm when client-side Bedrock API calls are failing?',
    options: [
      'X-Ray trace count only, with no Bedrock namespace metrics.',
      'InvocationClientErrors in the Amazon Bedrock CloudWatch namespace.',
      'Guardrail intervention count alone, ignoring transport failures.',
      'CloudTrail event volume without a linked Bedrock metric filter.'
    ],
    correct: 1,
    explain: 'Monitor InvocationClientErrors (and related Bedrock invocation metrics) for client/API failure rates.',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html'
  }
};

let n = 0;
const all = issue66LoadAll();
all.forEach(function (q) {
  const p = PATCH[q.id];
  if (!p) {
    return;
  }
  Object.assign(q, p);
  n++;
});
issue66SaveAll(all);
console.log('Factual main patches:', n);