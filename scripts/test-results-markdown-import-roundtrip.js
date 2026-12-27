#!/usr/bin/env node
'use strict';

/**
 * Issue #223 — results markdown export/import round-trip and XP regression (#69).
 */

const fs = require('fs');
const path = require('path');
const smoke = require('./smoke-test-quiz.js');

const ROOT = path.join(__dirname, '..');
const SAMPLE_EXPORT = path.join(ROOT, 'oci_quiz_results_2026-02-11.md');
const GAME_KEY = 'cloudcram_game_v1';
const PROFILE_KEY = 'study_sessions_profile_oci';

let passed = 0;
let failed = 0;

function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'assertion failed');
}

function test(name, fn) {
  try {
    fn();
    console.log('✓ ' + name);
    passed++;
  } catch (e) {
    console.error('✗ ' + name);
    console.error('  ' + e.message);
    failed++;
  }
}

function attachImportUi(doc) {
  const ta = doc.createElement('textarea');
  ta.id = 'import-results';
  doc.body.appendChild(ta);
  doc.registerId('import-results', ta);
  const toast = doc.createElement('div');
  toast.id = 'import-toast';
  toast.className = 'hidden';
  doc.body.appendChild(toast);
  doc.registerId('import-toast', toast);
}

function parseViaImport(sandbox, mdText) {
  const doc = sandbox.document;
  const ta = doc.getElementById('import-results');
  assert(ta, 'import-results textarea');
  ta.value = mdText;
  const profileBefore = sandbox.localStorage.getItem(PROFILE_KEY);
  const gameBefore = sandbox.localStorage.getItem(GAME_KEY);
  sandbox.importResults();
  const profileAfter = JSON.parse(sandbox.localStorage.getItem(PROFILE_KEY) || '{}');
  const gameAfterRaw = sandbox.localStorage.getItem(GAME_KEY);
  const gameBeforeObj = gameBefore ? JSON.parse(gameBefore) : null;
  const gameAfterObj = gameAfterRaw ? JSON.parse(gameAfterRaw) : null;
  return {
    profile: profileAfter,
    profileBefore: profileBefore,
    gameBeforeXp: gameBeforeObj && gameBeforeObj.totalXp != null ? gameBeforeObj.totalXp : 0,
    gameAfterXp: gameAfterObj && gameAfterObj.totalXp != null ? gameAfterObj.totalXp : 0,
    toastText: (doc.getElementById('import-toast').textContent || '').trim()
  };
}

function buildOciHarness(initialStorage) {
  const ls = new smoke.LocalStorageMock(initialStorage || {});
  const ctx = smoke.createQuizSmokeContext('oci', { localStorage: ls });
  const sb = ctx.sandbox;
  /* Omit CloudCramStorageMerge so importResults uses sync saveProfile (deterministic in Node). */
  sb.CloudCramStorageMerge = null;
  sb.window.CloudCramStorageMerge = null;
  attachImportUi(sb.document);
  return sb;
}

function expectedFromSample(md) {
  const expected = {};
  const lines = md.split('\n');
  let inSection = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.indexOf('## Misses by Topic') !== -1) {
      inSection = true;
      continue;
    }
    if (inSection && line.indexOf('## ') === 0) break;
    let match = line.match(/^\s*-\s*\*\*(.+?):\*\*\s*(\d+)\s+missed/);
    if (!match) match = line.match(/^\s*-\s*\*\*(.+?)\*\*:\s*(\d+)\s+missed/);
    if (inSection && match) {
      const topic = match[1].trim();
      expected[topic] = (expected[topic] || 0) + parseInt(match[2], 10);
    }
  }
  return expected;
}

test('real exported OCI markdown round-trips topic misses', function () {
  assert(fs.existsSync(SAMPLE_EXPORT), 'sample export file missing');
  const md = fs.readFileSync(SAMPLE_EXPORT, 'utf8');
  const expected = expectedFromSample(md);
  assert(Object.keys(expected).length > 0, 'fixture must include topic misses');
  const sb = buildOciHarness({
    [PROFILE_KEY]: JSON.stringify({ quizId: 'oci', topicStats: {}, topicMissesFromImports: {} }),
    [GAME_KEY]: JSON.stringify({ version: 1, totalXp: 42, dailyGoal: 10 })
  });
  const out = parseViaImport(sb, md);
  assert(out.gameAfterXp === out.gameBeforeXp, 'import awards 0 XP (#69), got ' + out.gameAfterXp);
  assert(out.gameAfterXp === 42, 'totalXp unchanged at 42');
  Object.keys(expected).forEach(function (topic) {
    assert(
      out.profile.topicMissesFromImports[topic] === expected[topic],
      'topic ' + topic + ' expected ' + expected[topic] + ' got ' + out.profile.topicMissesFromImports[topic]
    );
  });
  assert(out.toastText.indexOf('Imported') === 0, 'success toast');
});

test('legacy colon-outside-bold format still imports', function () {
  const md =
    '# OCI Foundations Quiz Results\n\n' +
    '**Date:** 2026-01-01\n' +
    '## Misses by Topic\n\n' +
    '- **Networking**: 2 missed\n' +
    '- **Security: IAM**: 1 missed\n\n' +
    '## Missed Questions (for AI refactoring)\n';
  const sb = buildOciHarness({
    [PROFILE_KEY]: JSON.stringify({ quizId: 'oci', topicStats: {}, topicMissesFromImports: {} })
  });
  const out = parseViaImport(sb, md);
  assert(out.profile.topicMissesFromImports.Networking === 2);
  assert(out.profile.topicMissesFromImports['Security: IAM'] === 1);
});

test('missing valid entries returns No "Misses by Topic" section found.', function () {
  const md =
    '# OCI Foundations Quiz Results\n\n' +
    '## Misses by Topic\n\n' +
    '- not a valid line\n\n' +
    '## Missed Questions\n';
  const sb = buildOciHarness();
  const doc = sb.document;
  doc.getElementById('import-results').value = md;
  sb.importResults();
  const toast = (doc.getElementById('import-toast').textContent || '').trim();
  assert(toast.indexOf('No "Misses by Topic" section found.') !== -1, 'toast: ' + toast);
});

test('export markdown lines match colon-inside-bold parser', function () {
  const engineSrc = fs.readFileSync(path.join(ROOT, 'quiz-engine.js'), 'utf8');
  assert(/\+ t \+ ':\*\* '/.test(engineSrc), 'export must keep colon inside bold for round-trip');
});

if (failed) {
  console.error('\n' + failed + ' failed, ' + passed + ' passed');
  process.exit(1);
}
console.log('\nAll results markdown import round-trip tests passed (' + passed + ').');