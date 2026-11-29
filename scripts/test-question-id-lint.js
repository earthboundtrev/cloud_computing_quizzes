#!/usr/bin/env node
/**
 * Regression: question id required + unique within quiz (#76).
 */
'use strict';

const path = require('path');
const { spawnSync } = require('child_process');

const root = path.join(__dirname, '..');
const lint = path.join(__dirname, 'lint-banks.js');

function runFixture(rel, trackId, expectFail) {
  const fixture = path.join(__dirname, 'fixtures', rel);
  const result = spawnSync(
    process.execPath,
    [lint, '--ci', '--bank-file', fixture, trackId],
    { cwd: root, encoding: 'utf8' }
  );
  if (expectFail && result.status === 0) {
    console.error('Expected failure for ' + rel);
    if (result.stdout) console.error(result.stdout);
    process.exit(1);
  }
  if (!expectFail && result.status !== 0) {
    console.error('Expected pass for ' + rel);
    if (result.stdout) console.error(result.stdout);
    if (result.stderr) console.error(result.stderr);
    process.exit(1);
  }
}

runFixture('bank-id-missing.js', 'fixture', true);
runFixture('bank-id-duplicate.js', 'fixture', true);
runFixture('bank-id-valid.js', 'fixture', false);

function scheduleKey(quizId, questionId) {
  return quizId + ':' + String(questionId);
}

const rhcsa = scheduleKey('rhcsa10', '1');
const az = scheduleKey('az900', '1');
if (rhcsa === az) {
  console.error('quizId:id keys collided for rhcsa10 1 vs az900 1');
  process.exit(1);
}

console.log('✓ question id lint fixtures passed');