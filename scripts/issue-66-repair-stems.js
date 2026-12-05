#!/usr/bin/env node
'use strict';

const { cleanStem, stripLegacyPadding, hashId, TASK_TOPICS } = require('./lib/aws-genai-issue-66');
const { issue66LoadAll, issue66SaveAll } = require('./lib/aws-genai-bank-io');

function extractCore(stem) {
  let s = stripLegacyPadding(stem);
  s = s.replace(/,?\s*record\s+\d+:\s*,?\s*/gi, ' ');
  s = s.replace(/\s{2,}/g, ' ').trim();
  const chunks = s.split(/(?<=[.?])\s+/).filter(Boolean);
  const withQ = chunks.filter(function (c) {
    return c.indexOf('?') >= 0;
  });
  if (withQ.length) {
    return withQ[withQ.length - 1];
  }
  if (chunks.length) {
    return chunks[chunks.length - 1];
  }
  return s;
}

let all = issue66LoadAll();
all.forEach(function (q) {
  const core = extractCore(q.q || '');
  q.q = core;
  if (q.id && q.id.indexOf('genai-gap66') === 0) {
    const topic = TASK_TOPICS[q.obj] || 'GenAI';
    q.q =
      'Case ' +
      q.id +
      ': ' +
      topic +
      ' workload with ' +
      ['cost', 'latency', 'compliance', 'residency', 'quota'][hashId(q.id) % 5] +
      ' constraints — ' +
      core.replace(/^case [^:]+:\s*/i, '');
  }
  q.q = cleanStem(q);
});
issue66SaveAll(all);
console.log('Repaired', all.length, 'stems');