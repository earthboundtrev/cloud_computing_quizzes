#!/usr/bin/env node
/**
 * #96 topic→domain map: fixture unknown obj + real banks via lint-banks.
 * Domain-map coverage excludes DOMAIN_MAP_DEFERRED_TRACKS (ai901, gcp_ace, oci) — follow-up issue.
 */
'use strict';

const path = require('path');
const { spawnSync } = require('child_process');
const { DOMAIN_MAP_DEFERRED_TRACKS } = require('./lint-banks.js');

const root = path.join(__dirname, '..');
const lint = path.join(__dirname, 'lint-banks.js');

function run(args) {
  return spawnSync(process.execPath, [lint, ...args], { cwd: root, encoding: 'utf8' });
}

const bad = run([
  '--ci',
  '--bank-file',
  path.join(__dirname, 'fixtures', 'bank-unknown-obj.js'),
  'fixture',
  '--objectives-file',
  path.join(__dirname, 'fixtures', 'objectives-weight-valid.js'),
]);

if (bad.status === 0) {
  console.error('Expected unknown obj fixture to fail lint');
  process.exit(1);
}

const goodFixture = run([
  '--ci',
  '--bank-file',
  path.join(__dirname, 'fixtures', 'bank-domain-fixture.js'),
  'az104',
  '--objectives-file',
  path.join(root, 'data', 'az104-objectives.js'),
]);

if (goodFixture.status !== 0) {
  console.error('Expected valid domain fixture to pass');
  console.error(goodFixture.stdout);
  console.error(goodFixture.stderr);
  process.exit(1);
}

const real = run(['--ci']);
if (real.status !== 0) {
  console.error('Expected real banks to pass domain lint');
  console.error(real.stdout);
  console.error(real.stderr);
  process.exit(1);
}

console.log(
  '✓ topic-to-domain map tests passed (fixture + real banks; deferred: ' +
    [...DOMAIN_MAP_DEFERRED_TRACKS].join(', ') +
    ')'
);