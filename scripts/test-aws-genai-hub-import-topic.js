#!/usr/bin/env node
'use strict';

/** Import path remaps legacy aws_genai topics even when migration flag is already set. */
const path = require('path');

global.window = global;
global.addEventListener = global.addEventListener || function () {};
require(path.join(__dirname, '..', 'data/aws-genai-task-topics.js'));
require(path.join(__dirname, '..', 'aws-genai-topic-migration.js'));

const merge = require(path.join(__dirname, '..', 'storage-tab-merge.js'));

let profile = {
  quizId: 'aws_genai',
  topicStats: { Bedrock: { correct: 3, total: 8 } },
  topicMissesFromImports: {},
  importBatches: Object.create(null),
  appliedImportBatches: Object.create(null),
  sessionAttempts: Object.create(null),
  appliedSessionAttempts: Object.create(null)
};

profile = merge.applyImportBatch(profile, {
  id: 'hub-import-test-1',
  topicMisses: { RAG: 4 }
});

if (profile.topicMissesFromImports['Retrieval mechanisms'] !== 4) {
  console.error('Import batch should remap RAG misses', profile.topicMissesFromImports);
  process.exit(1);
}
if (profile.topicMissesFromImports.RAG) {
  console.error('Legacy RAG key should be absent after import normalize', profile.topicMissesFromImports);
  process.exit(1);
}

const mig = require(path.join(__dirname, '..', 'aws-genai-topic-migration.js'));
const hubProf = mig.normalizeProfile({
  quizId: 'aws_genai',
  topicStats: { Monitoring: { correct: 1, total: 2 } }
});
if (!hubProf.topicStats['Monitoring systems']) {
  console.error('normalizeProfile should map Monitoring topic', hubProf.topicStats);
  process.exit(1);
}

console.log('✓ AWS GenAI import topic remap (hub / import batch)');
process.exit(0);