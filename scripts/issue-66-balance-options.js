#!/usr/bin/env node
'use strict';

/** Strip mechanical pollution only — no slice/pad balancing (#66). */
const { scrubQuestionText } = require('./lib/aws-genai-bank-pollution');
const { issue66LoadAll, issue66SaveAll } = require('./lib/aws-genai-bank-io');

let all = issue66LoadAll();
all.forEach(function (q) {
  scrubQuestionText(q);
});
issue66SaveAll(all);
console.log('Scrubbed mechanical pollution on', all.length, 'questions (no length balancing)');