#!/usr/bin/env node
'use strict';

/** Static AWS GenAI ref URLs for PR CI — HTTPS allow-list only; no network. */
const { issue66LoadAll } = require('./lib/aws-genai-bank-io');
const { REF_REDIRECT_DENYLIST } = require('./lib/aws-genai-ref-redirect-denylist');

const isCi = process.argv.indexOf('--ci') >= 0;
const ALLOWED_HOSTS = Object.create(null);
ALLOWED_HOSTS['docs.aws.amazon.com'] = true;
ALLOWED_HOSTS['aws.amazon.com'] = true;

const errors = [];
const seen = Object.create(null);

function validateRef(url, qid) {
  if (!url || seen[url]) {
    return;
  }
  seen[url] = true;
  qid = qid || '';
  let parsed;
  try {
    parsed = new URL(String(url));
  } catch (err) {
    errors.push(url + ' -> invalid URL');
    return;
  }
  if (parsed.protocol !== 'https:') {
    errors.push(url + ' -> must use https:');
    return;
  }
  if (!ALLOWED_HOSTS[parsed.hostname]) {
    errors.push(url + ' -> hostname not allow-listed: ' + parsed.hostname);
  }
  if (qid && String(qid).indexOf('genai-gap66') === 0) {
    const pathKey = parsed.hostname + parsed.pathname;
    REF_REDIRECT_DENYLIST.forEach(function (slug) {
      if (pathKey.indexOf(slug) >= 0 || url.indexOf(slug) >= 0) {
        errors.push(qid + ': ref uses known-redirect slug, use canonical 200 URL: ' + url);
      }
    });
  }
}

issue66LoadAll().forEach(function (q) {
  if (!q.id) {
    return;
  }
  if (!q.ref || !String(q.ref).trim()) {
    errors.push(q.id + ': missing or empty ref');
    return;
  }
  validateRef(q.ref, q.id);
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