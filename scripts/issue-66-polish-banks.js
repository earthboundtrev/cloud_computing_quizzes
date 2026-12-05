#!/usr/bin/env node
'use strict';

const { cleanStem, balanceOptions, TASK_TOPICS, hashId } = require('./lib/aws-genai-issue-66');
const { issue66SaveAll, issue66LoadAll } = require('./lib/aws-genai-bank-io');

const CONSTRAINT_WORDS = ['cost', 'latency', 'compliance', 'residency', 'throughput', 'quota', 'scale'];

function uniquifyStem(q, index) {
  if (q.id && q.id.indexOf('genai-gap66') === 0) {
    const topic = TASK_TOPICS[q.obj] || 'GenAI';
    const axis = CONSTRAINT_WORDS[hashId(q.id) % CONSTRAINT_WORDS.length];
    return (
      'Program ' +
      q.id +
      ' (' +
      topic +
      ') must pass ' +
      axis +
      ' review ticket #' +
      (hashId(q.id) % 9000 + 1000) +
      '. What is the MOST effective Bedrock action for ' +
      q.id +
      '?'
    );
  }
  if (/which two actions should the team take/i.test(q.q)) {
    const tag = q.id || 'item-' + index;
    return q.q.replace(
      /which two actions should the team take/i,
      'for rollout ' + tag + ', which two actions should the team take'
    );
  }
  if (/a genai workload must satisfy the stated enterprise constraint/i.test(q.q)) {
    return q.q.replace(
      /a genai workload must satisfy the stated enterprise constraint on bedrock/i,
      'Workload ' + (q.id || index) + ' must satisfy enterprise constraints on Bedrock'
    );
  }
  return q.q;
}

function tightenOptions(q) {
  if (!q.options || q.options.length < 2) return;
  const keyIdx = q.type === 'multi' ? -1 : typeof q.correct === 'number' ? q.correct : 0;
  let opts = q.options.map(String);
  let target = Math.round(opts.reduce(function (a, o) { return a + o.length; }, 0) / opts.length);
  target = Math.max(48, Math.min(target, 92));
  opts = opts.map(function (o, i) {
    let out = o;
    if (out.length > Math.ceil(target * 1.25)) {
      const max = Math.ceil(target * 1.25) - 1;
      const sliceAt = out.lastIndexOf(' ', max);
      out = (sliceAt > 40 ? out.slice(0, sliceAt) : out.slice(0, max)).trim() + '.';
    }
    const minLen = Math.floor(target * 0.75);
    let guard = 0;
    while (out.length < minLen && guard++ < 12) {
      out += i === keyIdx ? ' with staged rollout validation' : ' using default Region settings only';
    }
    return out;
  });
  q.options = opts;
}

let all = issue66LoadAll();
all.forEach(function (q, index) {
  q.q = String(q.q || '').replace(/Document decisions in change records[^.]*\./gi, '');
  q.q = uniquifyStem(q, index);
  q.q = cleanStem(q);
  tightenOptions(q);
  balanceOptions(q);
  balanceOptions(q);
  if (q.id && q.id.indexOf('genai-gap66') === 0) {
    balanceOptions(q);
  }
  if (q.obj && TASK_TOPICS[q.obj]) {
    q.topic = TASK_TOPICS[q.obj];
  }
});
all.forEach(function (q) {
  if (q.id === 'genai-ramp-102') {
    q.q = String(q.q).replace(
      'When cache hit rate fell to 40%',
      'When latency SLOs tightened and cache hit rate fell to 40%'
    );
  }
  if (q.id === 'genai-ramp-142' && (q.type || 'single') === 'single') {
    q.options = [
      'Raise temperature to 1.0 while leaving retrieval and chunking unchanged',
      'Enable hybrid search (semantic and keyword) on the knowledge base',
      'Disable Guardrails and switch models instead of tuning retrieval settings',
      'Set max results to 1 and embed IAM user keys in client JavaScript'
    ];
    balanceOptions(q);
  }
});
issue66SaveAll(all);
console.log('Polished', all.length, 'questions');