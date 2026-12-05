#!/usr/bin/env node
'use strict';

/**
 * Build retired-ids.json object: oldId -> replacementId (SRS replace map, #66).
 * Replacements must be live bank ids on the same task N.M, preferring non-gap66 items.
 */
const fs = require('fs');
const path = require('path');
const { issue66LoadAll } = require('./lib/aws-genai-bank-io');
const DOMAIN_DEFAULT_TASK = {
  1: '1.5',
  2: '2.1',
  3: '3.1',
  4: '4.1',
  5: '5.2'
};

function loadRetiredKeys() {
  const legacyPath = path.join('data', 'retired-ids.json');
  const legacy = JSON.parse(fs.readFileSync(legacyPath, 'utf8'));
  if (Array.isArray(legacy)) {
    return legacy.map(function (e) {
      return e && e.id ? e.id : e;
    });
  }
  return Object.keys(legacy);
}

function loadMainBank() {
  global.window = {};
  delete require.cache[path.resolve('data/aws-genai-questions.js')];
  require(path.resolve('data/aws-genai-questions.js'));
  return global.window.QUESTION_BANK_AWS_GENAI || [];
}

function taskForRetiredId(id, mainBank) {
  const row = mainBank.find(function (q) {
    return q.id === id;
  });
  if (!row) {
    if (id.indexOf('genai-ramp') === 0) {
      return '1.5';
    }
    return null;
  }
  if (/^\d+\.\d+$/.test(String(row.obj || ''))) {
    return String(row.obj);
  }
  const d = parseInt(String(row.obj), 10);
  return DOMAIN_DEFAULT_TASK[d] || '1.2';
}

function main() {
  const retiredIds = loadRetiredKeys();
  const mainBank = loadMainBank();
  const bank = issue66LoadAll();
  const retiredSet = new Set(retiredIds);
  const byTask = Object.create(null);

  bank.forEach(function (q) {
    if (!q.id || retiredSet.has(q.id)) {
      return;
    }
    const task = String(q.obj || '');
    if (!/^\d+\.\d+$/.test(task)) {
      return;
    }
    if (!byTask[task]) {
      byTask[task] = { primary: [], gap66: [] };
    }
    if (q.id.indexOf('genai-gap66') === 0) {
      byTask[task].gap66.push(q.id);
    } else {
      byTask[task].primary.push(q.id);
    }
  });

  Object.keys(byTask).forEach(function (task) {
    byTask[task].primary.sort();
    byTask[task].gap66.sort();
  });

  const used = new Set();
  const map = Object.create(null);

  retiredIds.sort().forEach(function (rid, idx) {
    const task = taskForRetiredId(rid, mainBank) || '1.5';
    const pool = byTask[task] || { primary: [], gap66: [] };
    let pick = null;
    let list = pool.primary.length ? pool.primary : pool.gap66;
    for (let i = 0; i < list.length; i++) {
      const cid = list[(idx + i) % list.length];
      if (!used.has(cid)) {
        pick = cid;
        break;
      }
    }
    if (!pick && list.length) {
      pick = list[idx % list.length];
    }
    if (!pick) {
      const fallback = bank.find(function (q) {
        return !retiredSet.has(q.id) && q.id.indexOf('genai-gap66') !== 0;
      });
      pick = fallback ? fallback.id : null;
    }
    if (pick) {
      map[rid] = pick;
    }
  });

  fs.writeFileSync(path.join('data', 'retired-ids.json'), JSON.stringify(map, null, 2) + '\n');
  const gapDest = Object.keys(map).filter(function (k) {
    return map[k].indexOf('genai-gap66') === 0;
  }).length;
  console.log(
    'Wrote',
    Object.keys(map).length,
    'retired→replacement mappings (',
    gapDest,
    'to gap66 fallback)'
  );
}

main();