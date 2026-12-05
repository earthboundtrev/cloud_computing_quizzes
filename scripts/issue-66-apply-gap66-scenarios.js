#!/usr/bin/env node
'use strict';

const { TASK_TOPICS, hashId } = require('./lib/aws-genai-issue-66');
const { GAP66_BY_ID } = require('./lib/aws-genai-gap66-scenarios');
const { finalizeGap66Explain } = require('./lib/aws-genai-gap66-explain');
const { issue66LoadAll, issue66SaveAll } = require('./lib/aws-genai-bank-io');

let all = issue66LoadAll();
let applied = 0;
all.forEach(function (q) {
  if (!q.id || q.id.indexOf('genai-gap66') !== 0) {
    return;
  }
  const patch = GAP66_BY_ID[q.id];
  if (!patch) {
    throw new Error('Missing GAP66 scenario for ' + q.id);
  }
  const obj = patch.obj != null && patch.obj !== '' ? patch.obj : q.obj;
  Object.assign(q, patch, {
    id: q.id,
    mode: q.mode || 'exam',
    obj: obj,
    topic: TASK_TOPICS[obj]
  });
  if ((q.type || 'single') === 'multi' && Array.isArray(q.correct) && q.options && q.options.length > 1) {
    const opts = q.options.slice();
    const n = opts.length;
    const shift = (hashId(q.id) % (n - 1)) + 1;
    const permIndices = [];
    for (let i = 0; i < n; i++) {
      permIndices.push((i + shift) % n);
    }
    q.options = permIndices.map(function (idx) {
      return opts[idx];
    });
    q.correct = q.correct
      .map(function (ci) {
        return permIndices.indexOf(ci);
      })
      .sort(function (a, b) {
        return a - b;
      });
  }
  finalizeGap66Explain(q);
  applied++;
});
if (applied !== 48) {
  throw new Error('Expected 48 gap66 updates, got ' + applied);
}
issue66SaveAll(all);
console.log('Applied', applied, 'gap66 scenarios');