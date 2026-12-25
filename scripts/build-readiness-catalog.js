#!/usr/bin/env node
'use strict';

/**
 * Generates readiness-catalog.js — compact bank rows for hub readiness (#69).
 */

const fs = require('fs');
const path = require('path');
const {
  GENERAL_OBJ,
  buildObjectiveIndex,
  objectiveItems,
  resolveDomainId,
} = require('./lib/exam-domain.js');

const ROOT = path.join(__dirname, '..');
const BANK_FILES = {
  oci: ['data/oci-questions.js'],
  gcp: ['data/gcp-questions.js'],
  gcp_pca: ['data/gcp-pca-questions.js', 'data/gcp-pca-case-studies.js', 'data/gcp-pca-scenario-questions.js'],
  gcp_ace: ['data/gcp-ace-questions.js', 'data/gcp-ace-extra-questions.js'],
  az900: ['data/az900-questions.js'],
  az104: ['data/az104-questions.js', 'data/az104-extra-questions.js', 'data/az104-boost-questions.js', 'data/az104-case-studies.js', 'data/az104-scenario-questions.js'],
  az305: ['data/az305-questions.js', 'data/az305-extra-questions.js', 'data/az305-boost-questions.js', 'data/az305-case-studies.js', 'data/az305-scenario-questions.js'],
  ai901: ['data/ai901-questions.js'],
  aws_mlea: ['data/aws-mlea-questions.js', 'data/aws-mlea-extra-questions.js', 'data/aws-mlea-case-studies.js', 'data/aws-mlea-scenario-questions.js'],
  aws_dea: ['data/aws-data-engineering-questions.js', 'data/aws-dea-extra-questions.js', 'data/aws-dea-case-studies.js', 'data/aws-dea-scenario-questions.js'],
  aws_genai: ['data/aws-genai-questions.js', 'data/aws-genai-case-studies.js', 'data/aws-genai-scenario-questions.js', 'data/aws-genai-ramp-questions.js'],
  aws_aif: ['data/aws-aif-questions.js'],
  terraform: ['data/terraform-questions.js', 'data/terraform-extra-questions.js', 'data/terraform-ramp-questions.js'],
  cissp: ['data/cissp-questions.js', 'data/cissp-ramp-questions.js', 'data/cissp-case-studies.js', 'data/cissp-scenario-questions.js'],
  secai: ['data/secai-questions.js', 'data/secai-case-studies.js', 'data/secai-scenario-questions.js'],
  rhcsa10: ['data/rhcsa10-questions.js', 'data/rhcsa10-extra-questions.js', 'data/rhcsa10-gap-questions.js'],
  rhce: ['data/rhce-questions.js'],
};

const OBJECTIVES_FILES = {
  oci: 'data/oci-objectives.js',
  gcp: 'data/gcp-objectives.js',
  gcp_pca: 'data/gcp-pca-objectives.js',
  gcp_ace: 'data/gcp-ace-objectives.js',
  az900: 'data/az900-objectives.js',
  az104: 'data/az104-objectives.js',
  az305: 'data/az305-objectives.js',
  ai901: 'data/ai901-objectives.js',
  aws_mlea: 'data/aws-mlea-objectives.js',
  aws_dea: 'data/aws-dea-objectives.js',
  aws_genai: 'data/aws-genai-objectives.js',
  aws_aif: 'data/aws-aif-objectives.js',
  terraform: 'data/terraform-objectives.js',
  cissp: 'data/cissp-objectives.js',
  secai: 'data/secai-objectives.js',
  rhcsa10: 'data/rhcsa10-objectives.js',
  rhce: 'data/rhce-objectives.js',
};

const DEFERRED = new Set(['ai901', 'gcp_ace', 'oci']);

function guessVarName(file) {
  const base = path.basename(file, '.js');
  return 'QUESTION_BANK_' + base.replace(/-/g, '_').toUpperCase();
}

function loadBank(file) {
  global.window = {};
  const varName = guessVarName(file);
  delete require.cache[require.resolve(path.join(ROOT, file))];
  require(path.join(ROOT, file));
  let bank = global.window[varName];
  if (!Array.isArray(bank)) {
    const keys = Object.keys(global.window).filter(function (k) {
      return (
        k.startsWith('QUESTION_BANK_') &&
        Array.isArray(global.window[k]) &&
        global.window[k][0] &&
        global.window[k][0].q
      );
    });
    if (keys.length) bank = global.window[keys[0]];
  }
  return Array.isArray(bank) ? bank : [];
}

function loadObjectivesWindow(objectivesFile) {
  const full = path.join(ROOT, objectivesFile);
  delete require.cache[require.resolve(full)];
  global.window = {};
  require(full);
  return global.window;
}

function loadObjectiveItemsList(objectivesFile) {
  const w = loadObjectivesWindow(objectivesFile);
  return (
    objectiveItems(w.OBJECTIVES_CISSP) ||
    objectiveItems(w.OBJECTIVES) ||
    objectiveItems(w.OBJECTIVES_AWS_AIF) ||
    objectiveItems(w.OBJECTIVES_AWS_GENAI) ||
    objectiveItems(w.OBJECTIVES_TERRAFORM) ||
    null
  );
}

function loadDomains(objectivesFile) {
  loadObjectivesWindow(objectivesFile);
  const w = global.window;
  const keys = Object.keys(global.window).filter(function (k) {
    return k.indexOf('DOMAINS') >= 0 && Array.isArray(global.window[k]);
  });
  if (keys.length) {
    const domMap = Object.create(null);
    global.window[keys[0]].forEach(function (d) {
      const id = String(d.domain != null ? d.domain : d.id);
      const w = Number(d.weight);
      if (!domMap[id]) domMap[id] = 0;
      domMap[id] += isFinite(w) && w > 0 ? w : 0;
    });
    return Object.keys(domMap).map(function (id) {
      return { id: id, weight: domMap[id] };
    });
  }
  const items =
    global.window.OBJECTIVES ||
    global.window.OBJECTIVES_CISSP ||
    null;
  if (Array.isArray(items) && items.length && items[0].domain != null) {
    const domMap = Object.create(null);
    items.forEach(function (row) {
      const id = String(row.domain);
      const w = Number(row.weight);
      domMap[id] = (domMap[id] || 0) + (isFinite(w) ? w : 0);
    });
    return Object.keys(domMap).map(function (id) {
      return { id: id, weight: domMap[id] };
    });
  }
  return [{ id: '1', weight: 1 }];
}

function stableId(trackId, q, idx) {
  if (q.id) return String(q.id);
  const text = String(q.q || '').slice(0, 120);
  return trackId + '-hash-' + idx + '-' + text.length;
}

function buildTrack(trackId) {
  const files = BANK_FILES[trackId];
  if (!files) return null;
  let questions = [];
  files.forEach(function (f) {
    questions = questions.concat(loadBank(f));
  });
  const objectivesFile = OBJECTIVES_FILES[trackId];
  let index = null;
  if (objectivesFile && fs.existsSync(path.join(ROOT, objectivesFile))) {
    const items = loadObjectiveItemsList(objectivesFile);
    if (items && items.length) {
      index = buildObjectiveIndex(items);
    }
  }
  const bank = [];
  questions.forEach(function (q, idx) {
    let domainId = '1';
    if (!DEFERRED.has(trackId) && q.obj && index && index.byId.size) {
      const d = resolveDomainId(String(q.obj), index);
      if (d != null) domainId = String(d);
    } else if (q.topic) {
      domainId = String(q.topic);
    }
    const row = {
      id: stableId(trackId, q, idx),
      domainId: domainId,
      qKey: trackId + ':' + (q.id || stableId(trackId, q, idx)),
    };
    if (q.topic) row.topic = String(q.topic);
    bank.push(row);
  });
  const domains = objectivesFile ? loadDomains(objectivesFile) : [{ id: '1', weight: 1 }];
  return {
    bank: bank,
    domains: domains.length ? domains : [{ id: '1', weight: 1 }],
    passMark: { percent: 70 },
  };
}

const catalog = Object.create(null);
Object.keys(BANK_FILES).forEach(function (trackId) {
  catalog[trackId] = buildTrack(trackId);
});

const outPath = path.join(ROOT, 'readiness-catalog.js');
const body =
  '/** Autogenerated by scripts/build-readiness-catalog.js — do not edit by hand. */\n' +
  'window.CLOUDCRAM_READINESS_CATALOG = ' +
  JSON.stringify(catalog) +
  ';\n';
fs.writeFileSync(outPath, body, 'utf8');
console.log('Wrote', outPath, 'tracks:', Object.keys(catalog).length);