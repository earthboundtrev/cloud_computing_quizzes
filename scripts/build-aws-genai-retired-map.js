#!/usr/bin/env node
'use strict';

/**
 * Build retired-ids.json object: oldId -> replacementId (SRS replace map, #66).
 * Task for each retired id comes from origin/main banks (ids removed on this branch).
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const vm = require('vm');
const { issue66LoadAll, FILES } = require('./lib/aws-genai-bank-io');
const { TOPIC_TO_TASK, hashId } = require('./lib/aws-genai-issue-66');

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

function loadBankFromRef(ref, file, key) {
  let src;
  try {
    src = execSync('git show ' + ref + ':' + file, {
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024
    });
  } catch (e) {
    return [];
  }
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(src, sandbox);
  return sandbox.window[key] || [];
}

function loadLegacyBanks(ref) {
  let all = [];
  FILES.forEach(function (e) {
    all = all.concat(loadBankFromRef(ref, e.file, e.key));
  });
  return all;
}

function taskForRetiredId(id, legacyBank) {
  const row = legacyBank.find(function (q) {
    return q.id === id;
  });
  if (!row) {
    if (id.indexOf('genai-ramp') === 0) {
      return '1.5';
    }
    return null;
  }
  if (row.obj && TOPIC_TO_TASK[row.topic]) {
    return TOPIC_TO_TASK[row.topic];
  }
  if (row.topic && TOPIC_TO_TASK[row.topic]) {
    return TOPIC_TO_TASK[row.topic];
  }
  if (/^\d+\.\d+$/.test(String(row.obj || ''))) {
    return String(row.obj);
  }
  const d = parseInt(String(row.obj), 10);
  if (!isNaN(d) && DOMAIN_DEFAULT_TASK[d]) {
    return DOMAIN_DEFAULT_TASK[d];
  }
  return '1.2';
}

function main() {
  const retiredIds = loadRetiredKeys();
  const legacyBank = loadLegacyBanks('origin/main');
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

  const usage = Object.create(null);
  const map = Object.create(null);

  retiredIds
    .slice()
    .sort(function (a, b) {
      return hashId(a) - hashId(b);
    })
    .forEach(function (rid) {
      const task = taskForRetiredId(rid, legacyBank) || '1.5';
      const pool = byTask[task] || { primary: [], gap66: [] };
      const list = pool.primary.length ? pool.primary : pool.gap66;
      if (!list.length) {
        return;
      }
      let pick = null;
      let bestUse = Infinity;
      for (let i = 0; i < list.length; i++) {
        const cid = list[i];
        const u = usage[cid] || 0;
        if (u < bestUse) {
          bestUse = u;
          pick = cid;
        }
      }
      if (!pick) {
        pick = list[hashId(rid) % list.length];
      }
      map[rid] = pick;
      usage[pick] = (usage[pick] || 0) + 1;
    });

  fs.writeFileSync(path.join('data', 'retired-ids.json'), JSON.stringify(map, null, 2) + '\n');
  const dests = new Set(Object.values(map));
  console.log(
    'Wrote',
    Object.keys(map).length,
    'retired→replacement mappings across',
    dests.size,
    'unique destinations'
  );
}

main();