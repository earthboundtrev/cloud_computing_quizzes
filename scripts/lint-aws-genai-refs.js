#!/usr/bin/env node
'use strict';

/** Static AWS GenAI ref URLs for PR CI — HTTPS allow-list only; no network. */
const { issue66LoadAll } = require('./lib/aws-genai-bank-io');
const { validateAwsDocRef } = require('./lib/aws-doc-ref-lint');

const isCi = process.argv.indexOf('--ci') >= 0;

const errors = [];
const seen = Object.create(null);

issue66LoadAll().forEach(function (q) {
  if (!q.id) {
    return;
  }
  const before = errors.length;
  validateAwsDocRef(q.ref, q.id, errors, { banExamGuide: false });
  if (errors.length === before && q.ref && !seen[q.ref]) {
    seen[q.ref] = true;
  }
});

if (errors.length) {
  console.error('AWS GenAI ref lint: ' + errors.length + ' error(s)');
  errors.forEach(function (e) {
    console.error('✗', e);
  });
  process.exit(1);
}
console.log(
  '✓ AWS GenAI ref lint passed (' +
    Object.keys(seen).length +
    ' unique refs, static' +
    (isCi ? ' CI' : '') +
    ')'
);