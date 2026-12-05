#!/usr/bin/env node
'use strict';

const { hashId } = require('./lib/aws-genai-issue-66');
const { issue66LoadAll, issue66SaveAll } = require('./lib/aws-genai-bank-io');

let all = issue66LoadAll();
let n = 0;
all.forEach(function (q) {
  if ((q.type || 'single') !== 'multi') {
    return;
  }
  const stem = String(q.q || '');
  if (!/which two /i.test(stem)) {
    return;
  }
  const tag = (q.id || 'item').replace(/^genai-/, '');
  q.q = stem.replace(
    /which two [^(]+\(?(Pick 2\)|Select TWO\.)?/i,
    'Which two Bedrock steps for workload ' + tag + ' should the team take (Pick 2)'
  );
  n++;
});
issue66SaveAll(all);
console.log('Varied multi closers on', n, 'questions');