'use strict';

const fs = require('fs');
const path = require('path');

const FILES = [
  { file: 'data/aws-genai-questions.js', key: 'QUESTION_BANK_AWS_GENAI' },
  { file: 'data/aws-genai-scenario-questions.js', key: 'QUESTION_BANK_AWS_GENAI_SCENARIOS' },
  { file: 'data/aws-genai-ramp-questions.js', key: 'QUESTION_BANK_AWS_GENAI_RAMP' }
];

function loadBank(file, key) {
  global.window = {};
  delete require.cache[path.resolve(file)];
  require(path.resolve(file));
  return global.window[key];
}

function saveBank(file, key, bank) {
  const existing = fs.readFileSync(file, 'utf8');
  const header = existing.split('window.' + key + ' = [')[0];
  const body = bank
    .map(function (q, idx) {
      return '  ' + JSON.stringify(q, null, 2).split('\n').join('\n  ') + (idx < bank.length - 1 ? ',' : '');
    })
    .join('\n');
  fs.writeFileSync(file, header + 'window.' + key + ' = [\n' + body + '\n];\n');
}

function issue66LoadAll() {
  let all = [];
  FILES.forEach(function (e) {
    all = all.concat(loadBank(e.file, e.key));
  });
  return all;
}

function issue66SaveAll(all) {
  const buckets = {
    'data/aws-genai-questions.js': [],
    'data/aws-genai-scenario-questions.js': [],
    'data/aws-genai-ramp-questions.js': []
  };
  all.forEach(function (q) {
    if (q.id.indexOf('genai-main') === 0) buckets['data/aws-genai-questions.js'].push(q);
    else if (q.id.indexOf('genai-scenario') === 0) buckets['data/aws-genai-scenario-questions.js'].push(q);
    else buckets['data/aws-genai-ramp-questions.js'].push(q);
  });
  FILES.forEach(function (e) {
    saveBank(e.file, e.key, buckets[e.file]);
  });
}

module.exports = { issue66LoadAll, issue66SaveAll, FILES, loadBank, saveBank };