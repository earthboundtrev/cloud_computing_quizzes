#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const {
  BANK_FILES,
  OBJECTIVES_FILES,
  loadQuestionBank,
  loadObjectives,
  objectiveItems,
  GENERAL_OBJ,
} = require('./lint-banks.js');
const { proposeObjective, loadOverrides } = require('./topic-to-objective.js');
const { buildObjectiveIndex, resolveDomainId } = require('./lib/exam-domain.js');

const OUT = path.join(__dirname, '..', '.cursor', 'pipeline', 'issue-96-mapping.md');

const overrides = loadOverrides();
const lowConfidence = [];

let md = '# Issue #96 — exam domain mapping report\n\n';
md += 'Generated for Curriculum Designer review. Data-only tagging; UI in #95.\n\n';

Object.keys(BANK_FILES).forEach(function (trackId) {
  const trackQuestions = [];
  BANK_FILES[trackId].forEach(function (file) {
    if (!fs.existsSync(file)) return;
    const base = path.basename(file, '.js');
    const varName = 'QUESTION_BANK_' + base.toUpperCase().replace(/-/g, '_');
    trackQuestions.push.apply(trackQuestions, loadQuestionBank(file, varName));
  });
  if (!trackQuestions.length) return;

  const objFile = OBJECTIVES_FILES[trackId];
  const objectives = objFile ? loadObjectives(objFile) : null;
  const items = objectives ? objectiveItems(objectives) : null;
  const index = items ? buildObjectiveIndex(items) : null;

  const byDomain = {};
  let general = 0;
  trackQuestions.forEach(function (q) {
    const domainId = q.obj === GENERAL_OBJ ? GENERAL_OBJ : index ? resolveDomainId(q.obj, index) : '?';
    byDomain[domainId] = (byDomain[domainId] || 0) + 1;
    if (domainId === GENERAL_OBJ) general++;
    const key = trackId + ':' + q.id;
    if (overrides[key]) {
      // listed below
    }
    const fresh = proposeObjective(trackId, Object.assign({}, q, { obj: undefined }));
    if (fresh.lowConfidence && q.id) {
      lowConfidence.push({
        trackId,
        id: q.id,
        topic: q.topic,
        obj: q.obj,
        reason: fresh.reason,
      });
    }
  });

  const share = trackQuestions.length ? (100 * general) / trackQuestions.length : 0;
  md += '## ' + trackId + '\n\n';
  md += '- Questions: **' + trackQuestions.length + '**\n';
  md += '- General share: **' + share.toFixed(2) + '%**\n\n';
  md += '| Domain | Count |\n|--------|-------|\n';
  Object.keys(byDomain)
    .sort()
    .forEach(function (d) {
      md += '| ' + d + ' | ' + byDomain[d] + ' |\n';
    });
  md += '\n';
});

md += '## Overrides (`quizId:questionId`)\n\n';
md += '| Id | Topic | obj | Reason |\n|----|-------|-----|--------|\n';
Object.keys(overrides).forEach(function (key) {
  const parts = key.split(':');
  const o = overrides[key];
  md += '| ' + key + ' | — | ' + o.obj + ' | ' + (o.reason || '') + ' |\n';
});

md += '\n## Low-confidence proposals (review)\n\n';
if (!lowConfidence.length) {
  md += '_None flagged._\n';
} else {
  md += '| Track | Question id | Topic | obj | Reason |\n|-------|-------------|-------|-----|--------|\n';
  lowConfidence.slice(0, 200).forEach(function (row) {
    md += '| ' + row.trackId + ' | ' + row.id + ' | ' + (row.topic || '') + ' | ' + row.obj + ' | ' + row.reason + ' |\n';
  });
  if (lowConfidence.length > 200) {
    md += '\n_+' + (lowConfidence.length - 200) + ' more low-confidence rows._\n';
  }
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, md);
console.log('Wrote', OUT);