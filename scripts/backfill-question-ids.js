#!/usr/bin/env node
/**
 * One-time: assign permanent <trackId>-NNNN ids to questions missing id (#76).
 * Idempotent — leaves every existing id untouched; re-run makes no changes.
 * Usage (repo root): node scripts/backfill-question-ids.js [--dry-run] [--verify]
 */
'use strict';

const fs = require('fs');
const path = require('path');

const { BANK_FILES, loadQuestionBank } = require('./lint-banks.js');

/** Tracks that already have stable ids on every question — skip writes. */
const TRACKS_WITH_EXISTING_IDS = new Set(['aws_genai', 'terraform', 'cissp', 'rhcsa10']);

const DRY_RUN = process.argv.includes('--dry-run');
const VERIFY_ONLY = process.argv.includes('--verify');

function pad4(n) {
  return String(n).padStart(4, '0');
}

function loadRetiredIds() {
  const file = path.join(__dirname, '..', 'data', 'retired-ids.json');
  if (!fs.existsSync(file)) return new Set();
  const arr = JSON.parse(fs.readFileSync(file, 'utf8'));
  return new Set(Array.isArray(arr) ? arr : []);
}

function stripId(q) {
  const copy = Object.assign({}, q);
  delete copy.id;
  return copy;
}

function contentUnchanged(before, after) {
  return JSON.stringify(stripId(before)) === JSON.stringify(stripId(after));
}

function parseBankFile(file) {
  const content = fs.readFileSync(file, 'utf8');
  const m = content.match(/window\.([A-Z0-9_]+)\s*=\s*\[/);
  if (!m) {
    throw new Error(file + ': could not find window.* = [');
  }
  return { varName: m[1], content };
}

function objectHasId(slice) {
  return /^\s*\{\s*("id"|id)\s*:/.test(slice);
}

function quoteStyleForObject(slice) {
  return /"\w+"\s*:/.test(slice) ? 'quoted' : 'bare';
}

function insertIdIntoObject(slice, id) {
  if (objectHasId(slice)) {
    return slice;
  }
  const open = slice.indexOf('{');
  if (open < 0) return slice;
  const afterBrace = slice.slice(open + 1);
  const quoted = quoteStyleForObject(slice) === 'quoted';
  const idField = quoted ? '"id": "' + id + '",' : 'id: "' + id + '", ';
  if (/^\s*\n/.test(afterBrace)) {
    const indentMatch = afterBrace.match(/^\s*\n(\s+)/);
    const indent = indentMatch ? indentMatch[1] : '    ';
    return slice.slice(0, open + 1) + '\n' + indent + (quoted ? '"id": "' + id + '",' : 'id: "' + id + '",') + slice.slice(open + 1);
  }
  return slice.slice(0, open + 1) + ' ' + idField + slice.slice(open + 1);
}

/**
 * String-aware scan of window.VAR = [ ... ] top-level { ... } elements (skips case-study objects).
 */
function findTopLevelQuestionObjects(src, varName) {
  const marker = 'window.' + varName + ' = [';
  const arrayOpen = src.indexOf(marker);
  if (arrayOpen < 0) {
    throw new Error('marker ' + marker + ' not found');
  }
  let i = arrayOpen + marker.length;
  let depth = 1;
  let inString = false;
  let stringQuote = '';
  let escape = false;
  const spans = [];
  let objStart = -1;

  for (; i < src.length; i++) {
    const c = src[i];
    if (inString) {
      if (escape) {
        escape = false;
      } else if (c === '\\') {
        escape = true;
      } else if (c === stringQuote) {
        inString = false;
      }
      continue;
    }
    if (c === '"' || c === "'") {
      inString = true;
      stringQuote = c;
      continue;
    }
    if (c === '/' && src[i + 1] === '/') {
      while (i < src.length && src[i] !== '\n') {
        i++;
      }
      continue;
    }
    if (c === '[') {
      depth++;
    } else if (c === ']') {
      depth--;
      if (depth === 0) {
        break;
      }
    } else if (c === '{') {
      if (depth === 1) {
        objStart = i;
      }
      depth++;
    } else if (c === '}') {
      depth--;
      if (depth === 1 && objStart >= 0) {
        spans.push({ start: objStart, end: i + 1 });
        objStart = -1;
      }
    }
  }
  return spans;
}

function nextFreeId(trackId, used, retired, counterRef) {
  for (;;) {
    const candidate = trackId + '-' + pad4(counterRef.n);
    counterRef.n += 1;
    if (retired.has(candidate)) continue;
    if (used.has(candidate)) continue;
    used.add(candidate);
    return candidate;
  }
}

function applyIdsToFile(file, varName, assignments, dryRun) {
  const { content } = parseBankFile(file);
  const spans = findTopLevelQuestionObjects(content, varName);
  if (spans.length !== assignments.length) {
    throw new Error(
      file +
        ': parser found ' +
        spans.length +
        ' objects but bank has ' +
        assignments.length +
        ' questions'
    );
  }
  let out = '';
  let last = 0;
  for (let i = 0; i < spans.length; i++) {
    const span = spans[i];
    const slice = content.slice(span.start, span.end);
    const id = assignments[i].id;
    const updated = id ? insertIdIntoObject(slice, id) : slice;
    out += content.slice(last, span.start) + updated;
    last = span.end;
  }
  out += content.slice(last);
  if (!dryRun) {
    fs.writeFileSync(file, out);
  }
  return out;
}

function main() {
  const retired = loadRetiredIds();
  const addedByTrack = {};
  let totalAdded = 0;

  Object.keys(BANK_FILES).forEach(function (trackId) {
    if (TRACKS_WITH_EXISTING_IDS.has(trackId)) {
      addedByTrack[trackId] = 0;
      return;
    }

    const files = BANK_FILES[trackId];
    const used = new Set();
    const counterRef = { n: 1 };

    files.forEach(function (file) {
      if (!fs.existsSync(file)) return;
      const baseName = path.basename(file, '.js');
      const varName = 'QUESTION_BANK_' + baseName.toUpperCase().replace(/-/g, '_');
      const qs = loadQuestionBank(file, varName);
      qs.forEach(function (q) {
        if (q.id != null && q.id !== '') {
          used.add(String(q.id));
        }
      });
    });

    let trackAdded = 0;
    files.forEach(function (file) {
      if (!fs.existsSync(file)) return;
      const baseName = path.basename(file, '.js');
      const loadVar = 'QUESTION_BANK_' + baseName.toUpperCase().replace(/-/g, '_');
      const before = loadQuestionBank(file, loadVar);
      if (before.length === 0) {
        return;
      }
      const { varName } = parseBankFile(file);

      const assignments = before.map(function (q) {
        if (q.id != null && q.id !== '') {
          return { id: null, before: q };
        }
        const id = nextFreeId(trackId, used, retired, counterRef);
        const after = Object.assign({ id: id }, q);
        if (!contentUnchanged(q, after)) {
          throw new Error(file + ': backfill would change content besides id');
        }
        trackAdded += 1;
        return { id: id, before: q };
      });

      const write = !DRY_RUN && !VERIFY_ONLY;
      applyIdsToFile(file, varName, assignments, !write);

      if (write) {
        const afterLoad = loadQuestionBank(file, loadVar);
        afterLoad.forEach(function (q, idx) {
          const expected = assignments[idx];
          if (expected.id) {
            if (q.id !== expected.id) {
              throw new Error(file + '[' + idx + ']: id not persisted');
            }
          }
          if (!contentUnchanged(before[idx], q)) {
            throw new Error(file + '[' + idx + ']: content changed besides id');
          }
        });
      }
    });

    addedByTrack[trackId] = trackAdded;
    totalAdded += trackAdded;
  });

  if (VERIFY_ONLY) {
    if (totalAdded !== 0) {
      console.error('verify failed: still need to add ' + totalAdded + ' ids');
      process.exit(1);
    }
    console.log('verify ok: all assignable ids present');
    return;
  }

  console.log(JSON.stringify({ totalAdded, addedByTrack }, null, 2));

  if (DRY_RUN) {
    return;
  }

  let wouldAdd = 0;
  Object.keys(BANK_FILES).forEach(function (trackId) {
    if (TRACKS_WITH_EXISTING_IDS.has(trackId)) return;
    BANK_FILES[trackId].forEach(function (file) {
      if (!fs.existsSync(file)) return;
      const baseName = path.basename(file, '.js');
      const varName = 'QUESTION_BANK_' + baseName.toUpperCase().replace(/-/g, '_');
      loadQuestionBank(file, varName).forEach(function (q) {
        if (q.id == null || q.id === '') wouldAdd += 1;
      });
    });
  });
  if (wouldAdd !== 0) {
    console.error('idempotency check failed: ' + wouldAdd + ' still missing id');
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = {
  findTopLevelQuestionObjects,
  insertIdIntoObject,
  parseBankFile,
};