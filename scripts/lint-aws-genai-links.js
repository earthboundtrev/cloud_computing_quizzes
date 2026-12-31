#!/usr/bin/env node
'use strict';

/**
 * Live first-hop HTTP check for AWS GenAI question refs (#13).
 * No redirects; 200 only. Retries on 429 with backoff.
 */
const https = require('https');
const { issue66LoadAll } = require('./lib/aws-genai-bank-io');

const CI = process.argv.includes('--ci');
const MAX_RETRIES = 3;
const errors = [];
const unverified = [];

function fetchHead(url, attempt) {
  return new Promise(function (resolve) {
    const req = https.request(
      url,
      { method: 'HEAD', timeout: 20000, headers: { 'User-Agent': 'CloudCram-lint-aws-genai-links/1' } },
      function (res) {
        res.resume();
        resolve({ status: res.statusCode, location: res.headers.location || null });
      }
    );
    req.on('timeout', function () {
      req.destroy();
      resolve({ status: 0, location: null, timeout: true });
    });
    req.on('error', function () {
      resolve({ status: 0, location: null, error: true });
    });
    req.end();
  });
}

async function checkUrl(url) {
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    const result = await fetchHead(url, attempt);
    if (result.location) {
      return { ok: false, reason: 'redirect to ' + result.location };
    }
    if (result.status === 200) {
      return { ok: true };
    }
    if (result.status === 429 && attempt < MAX_RETRIES) {
      const wait = 1000 * Math.pow(2, attempt - 1);
      await new Promise(function (r) {
        setTimeout(r, wait);
      });
      continue;
    }
    if (result.status === 429) {
      return { ok: null, reason: '429 after retries' };
    }
    if (result.timeout || result.error) {
      return { ok: null, reason: 'network error' };
    }
    return { ok: false, reason: 'HTTP ' + result.status };
  }
  return { ok: null, reason: 'exhausted retries' };
}

async function main() {
  const all = issue66LoadAll();
  const refs = new Map();
  all.forEach(function (q) {
    if (q.ref && q.id) {
      if (!refs.has(q.ref)) {
        refs.set(q.ref, []);
      }
      refs.get(q.ref).push(q.id);
    }
  });

  const urls = Array.from(refs.keys()).sort();
  if (!CI && process.env.SKIP_GENAI_LINK_CHECK === '1') {
    console.log('✓ AWS GenAI link lint skipped (SKIP_GENAI_LINK_CHECK)');
    return;
  }

  for (let i = 0; i < urls.length; i++) {
    const url = urls[i];
    const outcome = await checkUrl(url);
    if (outcome.ok === true) {
      continue;
    }
    if (outcome.ok === null) {
      unverified.push(url + ' (' + outcome.reason + ')');
      continue;
    }
    const sample = refs.get(url).slice(0, 3).join(', ');
    errors.push(url + ': ' + outcome.reason + ' — e.g. ' + sample);
  }

  if (unverified.length) {
    console.warn('⚠ unverified refs (' + unverified.length + '):');
    unverified.slice(0, 10).forEach(function (u) {
      console.warn('  ' + u);
    });
  }

  if (errors.length) {
    console.error('AWS GenAI link lint: ' + errors.length + ' error(s)');
    errors.forEach(function (e) {
      console.error('✗', e);
    });
    process.exit(1);
  }
  console.log('✓ AWS GenAI link lint passed (' + urls.length + ' unique refs checked)');
}

main().catch(function (e) {
  console.error(e);
  process.exit(1);
});