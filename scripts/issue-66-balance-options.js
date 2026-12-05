#!/usr/bin/env node
'use strict';

const { balanceOptions } = require('./lib/aws-genai-issue-66');
const { issue66LoadAll, issue66SaveAll } = require('./lib/aws-genai-bank-io');

const JUNK =
  /\s+(while leaving retrieval and chunking unchanged|by disabling Guardrails instead of tuning retrieval parameters?\.?|using only client-side JavaScript to hold long-lived credentials)( without updating IAM roles or models\.?)?/gi;

let all = issue66LoadAll();
all.forEach(function (q) {
  if (q.id && q.id.indexOf('genai-gap66') === 0) {
    return;
  }
  if ((q.type || 'single') !== 'single') {
    return;
  }
  if (/\(Track \d+\)/.test(q.q || '') || /initiative GENAI-/i.test(q.q || '')) {
    return;
  }
  q.options = q.options.map(function (o) {
    return String(o).replace(JUNK, '').replace(/\s+for pilot Regions(\s+for pilot Regions)+/gi, '').trim();
  });
  balanceOptions(q);
  balanceOptions(q);
});
issue66SaveAll(all);
console.log('Balanced single-option lengths on', all.length);