#!/usr/bin/env node
'use strict';

/**
 * Copy hand-authored genai-gap66-* content from gap66-scenarios into the live bank.
 * No option permutation, no explain templating — static fields only.
 */
const { TASK_TOPICS } = require('./lib/aws-genai-issue-66');
const { GAP66_BY_ID } = require('./lib/aws-genai-gap66-scenarios');
const { issue66LoadAll, issue66SaveAll } = require('./lib/aws-genai-bank-io');

let applied = 0;
const all = issue66LoadAll();
all.forEach(function (q) {
  if (!q.id || q.id.indexOf('genai-gap66') !== 0) {
    return;
  }
  if (q.id.indexOf('genai-gap66-15-') === 0) {
    return;
  }
  const patch = GAP66_BY_ID[q.id];
  if (!patch) {
    throw new Error('Missing hand-authored gap66 entry for ' + q.id);
  }
  const obj = patch.obj != null && patch.obj !== '' ? patch.obj : q.obj;
  q.q = patch.q;
  q.options = patch.options.slice();
  q.correct = Array.isArray(patch.correct) ? patch.correct.slice() : patch.correct;
  q.explain = patch.explain;
  q.level = patch.level != null ? patch.level : q.level;
  q.ref = patch.ref || q.ref;
  if (patch.type) {
    q.type = patch.type;
  } else {
    delete q.type;
  }
  q.obj = obj;
  q.topic = TASK_TOPICS[obj] || q.topic;
  q.mode = q.mode || 'exam';
  applied++;
});
if (applied !== 48) {
  throw new Error('Expected 48 gap66 hand items, got ' + applied);
}
issue66SaveAll(all);
console.log('Embedded', applied, 'hand-authored gap66 items into bank data');