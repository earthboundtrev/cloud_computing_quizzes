#!/usr/bin/env node
'use strict';

const { cleanStem } = require('./lib/aws-genai-issue-66');
const { issue66LoadAll, issue66SaveAll } = require('./lib/aws-genai-bank-io');

let all = issue66LoadAll();
all.forEach(function (q) {
  if (q.id && q.id.indexOf('genai-gap66') === 0) {
    return;
  }
  q.q = cleanStem(q);
});
issue66SaveAll(all);
console.log('Ensured constraints via cleanStem on', all.length);