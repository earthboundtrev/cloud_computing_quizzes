#!/usr/bin/env node
'use strict';

const { cleanStem } = require('./lib/aws-genai-issue-66');
const { issue66LoadAll, issue66SaveAll } = require('./lib/aws-genai-bank-io');

let all = issue66LoadAll();
all.forEach(function (q) {
  q.q = cleanStem(q);
});
issue66SaveAll(all);
console.log('Ensured constraints via cleanStem on', all.length);