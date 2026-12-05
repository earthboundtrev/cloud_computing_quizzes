#!/usr/bin/env node
'use strict';

const path = require('path');
const { spawnSync } = require('child_process');
const vm = require('vm');

const root = path.join(__dirname, '..');
const sandbox = { window: {} };
vm.runInContext(
  require('fs').readFileSync(path.join(root, 'data/aws-genai-objectives.js'), 'utf8'),
  vm.createContext(sandbox)
);

const titles = (sandbox.window.OBJECTIVES_AWS_GENAI_DOMAINS || []).map(function (d) {
  return d.title;
});
const expected = [
  'Foundation Model Integration, Data Management, and Compliance',
  'Implementation and Integration',
  'AI Safety, Security, and Governance',
  'Operational Efficiency and Optimization for GenAI Applications',
  'Testing, Validation, and Troubleshooting'
];
expected.forEach(function (t, i) {
  if (titles[i] !== t) {
    console.error('Domain title mismatch at', i + 1, titles[i]);
    process.exit(1);
  }
});

if ((sandbox.window.OBJECTIVES_AWS_GENAI || []).length !== 20) {
  console.error('Expected 20 task objectives');
  process.exit(1);
}

const lint = spawnSync(process.execPath, [path.join(__dirname, 'lint-aws-genai-ramp.js'), '--ci'], {
  cwd: root,
  encoding: 'utf8'
});
if (lint.status !== 0) {
  console.error(lint.stdout || lint.stderr);
  process.exit(1);
}

console.log('✓ AWS GenAI objectives fixture tests passed');