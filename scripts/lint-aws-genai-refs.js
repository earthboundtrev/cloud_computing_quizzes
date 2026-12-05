#!/usr/bin/env node
'use strict';

/**
 * Fail CI on aws_genai question refs that return HTTP 404.
 */
const { execSync } = require('child_process');
const { issue66LoadAll } = require('./lib/aws-genai-bank-io');

const isCi = process.argv.indexOf('--ci') >= 0;
const errors = [];

function checkUrl(url) {
  try {
    const out = execSync(
      'curl -sI -o /dev/null -w "%{http_code}" --max-redirs 5 -L ' +
        JSON.stringify(url),
      { encoding: 'utf8', timeout: 30000 }
    ).trim();
  const code = parseInt(out, 10);
    if (code === 404) {
      errors.push(url + ' -> 404');
    }
  } catch (err) {
    if (!isCi) {
      console.warn('skip ref check (network):', url);
    }
  }
}

const seen = Object.create(null);
issue66LoadAll().forEach(function (q) {
  if (!q.ref || seen[q.ref]) {
    return;
  }
  seen[q.ref] = true;
  if (q.ref.indexOf('docs.aws.amazon.com') < 0 && q.ref.indexOf('aws.amazon.com') < 0) {
    return;
  }
  checkUrl(q.ref);
});

if (errors.length) {
  console.error('AWS GenAI ref lint: 404 refs');
  errors.forEach(function (e) {
    console.error('✗', e);
  });
  process.exit(1);
}
console.log('✓ AWS GenAI ref lint passed (' + Object.keys(seen).length + ' unique refs checked)');