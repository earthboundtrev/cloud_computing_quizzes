#!/usr/bin/env node
'use strict';

/**
 * Apply ISSUE13_SUB_MAP to live aws_genai banks for items missing `sub`.
 * Does not overwrite an existing valid sub unless --force is passed.
 */
const { ISSUE13_SUB_MAP } = require('./lib/aws-genai-issue13-sub-map');
const { issue66LoadAll, issue66SaveAll } = require('./lib/aws-genai-bank-io');
const { TASK_TOPICS } = require('./lib/aws-genai-issue-66');

const FORCE = process.argv.indexOf('--force') >= 0;
const OBJ_RETAG = {
  'genai-main-0051': '4.2',
  'genai-ramp-019': '4.2',
  'genai-ramp-030': '4.2',
  'genai-ramp-049': '4.2',
  'genai-ramp-069': '5.2',
  'genai-ramp-078': '4.2',
  'genai-ramp-013': '4.2'
};
const all = issue66LoadAll();
let applied = 0;
let skipped = 0;
const missing = [];

all.forEach(function (q) {
  const mapped = ISSUE13_SUB_MAP[q.id];
  if (OBJ_RETAG[q.id]) {
    q.obj = OBJ_RETAG[q.id];
    if (TASK_TOPICS[q.obj]) {
      q.topic = TASK_TOPICS[q.obj];
    }
  }
  if (!mapped) {
    if (!q.sub) {
      missing.push(q.id);
    }
    return;
  }
  if (q.sub && !FORCE) {
    skipped++;
    return;
  }
  q.sub = mapped;
  applied++;
});

if (missing.length) {
  console.error('No sub map for: ' + missing.join(', '));
  process.exit(1);
}

issue66SaveAll(all);
console.log('Applied sub tags: ' + applied + '; kept existing: ' + skipped);
