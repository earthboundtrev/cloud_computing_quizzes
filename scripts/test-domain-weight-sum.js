#!/usr/bin/env node
/**
 * #96 regression: aggregated domain weights must sum to 1.0 ± 0.01 when published.
 */
'use strict';

const path = require('path');
const { spawnSync } = require('child_process');

const root = path.join(__dirname, '..');
const fixtureBad = path.join(__dirname, 'fixtures', 'objectives-domain-weight-invalid.js');

const bankFixture = path.join(__dirname, 'fixtures', 'bank-domain-fixture.js');

const bad = spawnSync(
  process.execPath,
  [
    path.join(__dirname, 'lint-banks.js'),
    '--ci',
    '--bank-file',
    bankFixture,
    'fixture',
    '--objectives-file',
    fixtureBad,
  ],
  { cwd: root, encoding: 'utf8' }
);

if (bad.status === 0) {
  console.error('Expected domain weight sum fixture to fail');
  process.exit(1);
}

console.log('✓ domain weight sum fixture test passed');