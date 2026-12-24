#!/usr/bin/env node
'use strict';

/** Issue #66 residual: add ~21 task 1.5 items; retire six thin 1.2 items with id map. */
const fs = require('fs');
const path = require('path');
const { TASK_TOPICS } = require('./lib/aws-genai-issue-66');
const { issue66LoadAll, issue66SaveAll } = require('./lib/aws-genai-bank-io');
const { balanceQuestionOptions } = require('./lib/aws-genai-option-length-balance');
const { refreshStrongestDistractorExplain } = require('./lib/aws-genai-gap66-explain-refresh');
const { TASK15_NEW } = require('./lib/aws-genai-task15-new');

const RETIRE_IDS = [
  'genai-main-0040',
  'genai-main-0056',
  'genai-main-0057',
  'genai-main-0062',
  'genai-main-0064',
  'genai-main-0120'
];

/** Same-task (1.2) live replacements — do not point 1.2 retirees at 1.5 items. */
const RETIRED_MAP = {
  'genai-main-0040': 'genai-main-0046',
  'genai-main-0056': 'genai-main-0051',
  'genai-main-0057': 'genai-main-0058',
  'genai-main-0062': 'genai-main-0061',
  'genai-main-0064': 'genai-main-0063',
  'genai-main-0120': 'genai-main-0065'
};

const RETIRED_SET = new Set(RETIRE_IDS);

let all = issue66LoadAll();
const before = all.length;
all = all.filter(function (q) {
  if (RETIRE_IDS.indexOf(q.id) >= 0) {
    return false;
  }
  if (q.id && String(q.id).indexOf('genai-gap66-15-') === 0) {
    return false;
  }
  return true;
});

TASK15_NEW.forEach(function (raw) {
  const q = Object.assign(
  {
    mode: 'exam',
    topic: TASK_TOPICS['1.5'],
    obj: '1.5',
    type: raw.type
  },
    raw
  );
  all.push(q);
});

const retiredPath = path.join('data', 'retired-ids.json');
const retired = JSON.parse(fs.readFileSync(retiredPath, 'utf8'));
Object.keys(RETIRED_MAP).forEach(function (k) {
  retired[k] = RETIRED_MAP[k];
});
Object.keys(retired).forEach(function (k) {
  let v = retired[k];
  const seen = Object.create(null);
  while (v && !seen[v]) {
    seen[v] = true;
    if (RETIRED_SET.has(v) && RETIRED_MAP[v]) {
      v = RETIRED_MAP[v];
    } else {
      break;
    }
  }
  retired[k] = v;
});
fs.writeFileSync(retiredPath, JSON.stringify(retired, null, 2) + '\n');

issue66SaveAll(all);
console.log(
  'Task 1.5 residual: pool',
  before,
  '->',
  all.length,
  '; task 1.5 count',
  all.filter(function (q) {
    return q.obj === '1.5';
  }).length
);