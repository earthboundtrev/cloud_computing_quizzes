#!/usr/bin/env node
'use strict';

const path = require('path');
const { repeatedSentenceErrors } = require('./lib/repeated-sentence-lint');

const bad = repeatedSentenceErrors(
  [{ id: 'x', q: 'One two three four five six. One two three four five six.' }],
  'fixture'
);
if (!bad.length) {
  console.error('Expected repeated sentence lint to fail fixture');
  process.exit(1);
}

const shared = 'Alpha beta gamma delta epsilon zeta eta theta icicles melt slowly today.';
const bank = [];
for (let i = 0; i < 5; i++) {
  bank.push({ id: 'n' + i, q: shared + ' Variant ' + i + '?' });
}
const globalFail = repeatedSentenceErrors(bank, 'fixture');
if (!globalFail.some(function (m) {
  return m.indexOf('>3') >= 0;
})) {
  console.error('Expected global sentence cap failure');
  process.exit(1);
}

console.log('✓ repeated-sentence lint fixture tests passed');