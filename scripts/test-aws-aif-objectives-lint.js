#!/usr/bin/env node
/**
 * Regression #65: OBJECTIVES_AWS_AIF weight/obj checks must fail fixtures.
 */
'use strict';

const path = require('path');
const { spawnSync } = require('child_process');

const root = path.join(__dirname, '..');
const lint = path.join(__dirname, 'lint-banks.js');

const badWeight = spawnSync(
  process.execPath,
  [lint, '--ci', '--objectives-file', path.join(__dirname, 'fixtures', 'objectives-aws-aif-weight-invalid.js'), 'aws_aif'],
  { cwd: root, encoding: 'utf8' }
);

if (badWeight.status === 0) {
  console.error('Expected lint-banks to fail on invalid OBJECTIVES_AWS_AIF weights');
  process.exit(1);
}

const badObj = spawnSync(
  process.execPath,
  [
    lint,
    '--ci',
    '--bank-file',
    path.join(__dirname, 'fixtures', 'bank-aws-aif-bad-obj.js'),
    'aws_aif',
    '--objectives-file',
    path.join(root, 'data', 'aws-aif-objectives.js')
  ],
  { cwd: root, encoding: 'utf8' }
);

if (badObj.status === 0) {
  console.error('Expected lint-banks to fail on invalid aws_aif obj');
  process.exit(1);
}

const goodObj = spawnSync(
  process.execPath,
  [
    lint,
    '--objectives-file',
    path.join(root, 'data', 'aws-aif-objectives.js'),
    'aws_aif'
  ],
  { cwd: root, encoding: 'utf8' }
);

if (goodObj.status !== 0) {
  console.error('Expected live aws-aif-objectives.js to pass lint-banks objectives load');
  if (goodObj.stdout) console.error(goodObj.stdout);
  process.exit(1);
}

console.log('✓ AWS AIF objectives lint fixtures passed');