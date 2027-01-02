#!/usr/bin/env node
'use strict';

const { issue66LoadAll } = require('./lib/aws-genai-bank-io');
const { strongestDistractorErrors } = require('./lib/aws-genai-explain-lint');

const all = issue66LoadAll();
const errors = strongestDistractorErrors(all);

if (errors.length) {
  console.error('AWS GenAI explain lint: ' + errors.length + ' error(s)');
  errors.forEach(function (e) {
    console.error('✗', e);
  });
  process.exit(1);
}

console.log('✓ AWS GenAI explain lint passed (strongest distractor on #13-tagged items)');