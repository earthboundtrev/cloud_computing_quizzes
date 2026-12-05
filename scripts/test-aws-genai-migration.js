#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const migration = fs.readFileSync(path.join(__dirname, '..', 'aws-genai-topic-migration.js'), 'utf8');
const topics = fs.readFileSync(path.join(__dirname, '..', 'data/aws-genai-task-topics.js'), 'utf8');

function runMigration(profile) {
  const store = { data: {}, length: 0 };
  const api = {
    getItem(k) {
      return store.data[k] || null;
    },
    setItem(k, v) {
      store.data[k] = v;
    },
    key(i) {
      return Object.keys(store.data)[i] || null;
    }
  };
  let i = 0;
  Object.defineProperty(api, 'length', {
    get() {
      return Object.keys(store.data).length;
    }
  });
  api.key = function (idx) {
    return Object.keys(store.data)[idx] || null;
  };

  const sandbox = {
    window: { localStorage: api },
    localStorage: api,
    console: console
  };
  const ctx = vm.createContext(sandbox);
  vm.runInContext(topics, ctx);
  sandbox.localStorage.setItem('study_sessions_profile_aws_genai', JSON.stringify(profile));
  vm.runInContext(migration, ctx);
  return JSON.parse(sandbox.localStorage.getItem('study_sessions_profile_aws_genai'));
}

const out = runMigration({
  quizId: 'aws_genai',
  topicStats: {
    Bedrock: { correct: 2, total: 5 },
    RAG: { correct: 1, total: 3 },
    'Retrieval mechanisms': { correct: 4, total: 4 }
  }
});

if (!out.topicStats['Foundation model selection'] || out.topicStats['Foundation model selection'].total !== 5) {
  console.error('Bedrock → Foundation model selection merge failed', out.topicStats);
  process.exit(1);
}
if (!out.topicStats['Retrieval mechanisms'] || out.topicStats['Retrieval mechanisms'].total !== 7) {
  console.error('RAG merge into Retrieval mechanisms failed', out.topicStats);
  process.exit(1);
}

const missOut = runMigration({
  quizId: 'aws_genai',
  topicMissesFromImports: { Bedrock: 3, RAG: 2 }
});
if (missOut.topicMissesFromImports['Foundation model selection'] !== 3) {
  console.error('Numeric miss remap failed', missOut.topicMissesFromImports);
  process.exit(1);
}
if (missOut.topicMissesFromImports['Retrieval mechanisms'] !== 2) {
  console.error('RAG miss remap failed', missOut.topicMissesFromImports);
  process.exit(1);
}

const sandboxProfile = vm.createContext({ window: {}, console: console });
sandboxProfile.window = sandboxProfile;
vm.runInContext(topics, sandboxProfile);
vm.runInContext(migration, sandboxProfile);
const attemptsOut2 = vm.runInContext(
  'CloudCramAwsGenaiProfile.normalize(' +
    JSON.stringify({
      quizId: 'aws_genai',
      sessionAttempts: {
        session_a: { Bedrock: { correct: 1, total: 2 } },
        session_b: { RAG: { correct: 0, total: 1 } }
      },
      importBatches: {
        batch_1: { Bedrock: 2, RAG: 1 }
      }
    }) +
    ')',
  sandboxProfile
);

if (
  !attemptsOut2.sessionAttempts.session_a ||
  attemptsOut2.sessionAttempts.session_a['Foundation model selection'].total !== 2
) {
  console.error('Object sessionAttempts remap failed', attemptsOut2.sessionAttempts);
  process.exit(1);
}
if (attemptsOut2.importBatches.batch_1['Foundation model selection'] !== 2) {
  console.error('Object importBatches remap failed', attemptsOut2.importBatches);
  process.exit(1);
}

const migMod = require(path.join(__dirname, '..', 'aws-genai-topic-migration.js'));
const protoPoison = migMod.remapTopicMap({
  Bedrock: { correct: 1, total: 2 },
  __proto__: { correct: 99, total: 99 },
  toString: 5
});
if (protoPoison.__proto__ || Object.prototype.hasOwnProperty.call(protoPoison, 'toString')) {
  console.error('Reserved topic keys must be ignored', protoPoison);
  process.exit(1);
}
if (!protoPoison.Bedrock || protoPoison.Bedrock.total !== 2) {
  console.error('Valid key remap failed after reserved filter', protoPoison);
  process.exit(1);
}
const merged = { correct: 1, total: 2 };
migMod.mergeStat(merged, { correct: '3', total: '4' });
if (merged.correct !== 4 || merged.total !== 6) {
  console.error('mergeStat must coerce finite numbers', merged);
  process.exit(1);
}
migMod.mergeStat(merged, { correct: Infinity, total: 'not-a-number' });
if (merged.correct !== 4 || merged.total !== 6) {
  console.error('mergeStat must ignore non-finite increments', merged);
  process.exit(1);
}

console.log('✓ AWS GenAI topic migration test passed');