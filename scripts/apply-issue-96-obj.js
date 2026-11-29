#!/usr/bin/env node
/**
 * Apply obj tags from topic-to-objective proposer (#96).
 * Idempotent: preserves existing obj; only inserts when missing.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { BANK_FILES, loadQuestionBank } = require('./lint-banks.js');
const { proposeObjective, refreshOverrides } = require('./topic-to-objective.js');
const { parseBankFile, findTopLevelQuestionObjects } = require('./backfill-question-ids.js');

const DRY_RUN = process.argv.includes('--dry-run');

function objectHasObj(slice) {
  return /("obj"|obj)\s*:/.test(slice);
}

function quoteStyleForObject(slice) {
  return /"\w+"\s*:/.test(slice) ? 'quoted' : 'bare';
}

function insertObjIntoObject(slice, obj) {
  if (objectHasObj(slice)) {
    return slice;
  }
  const quoted = quoteStyleForObject(slice) === 'quoted';
  const field = quoted ? '"obj": "' + obj + '",' : 'obj: "' + obj + '", ';

  const idMatch = slice.match(/(\n\s*)("id"|id)\s*:\s*("[^"]+"|'[^']+'|[^,\n]+),?/);
  if (idMatch) {
    const insertAt = idMatch.index + idMatch[0].length;
    const nl = idMatch[1] || '\n      ';
    const line = quoted ? '\n' + nl.trimEnd() + '    "obj": "' + obj + '",' : ' ' + field;
    return slice.slice(0, insertAt) + (quoted ? '\n' + nl.trimEnd() + '    "obj": "' + obj + '",' : ' ' + field) + slice.slice(insertAt);
  }

  const open = slice.indexOf('{');
  if (open < 0) {
    return slice;
  }
  const afterBrace = slice.slice(open + 1);
  if (/^\s*\n/.test(afterBrace)) {
    const indentMatch = afterBrace.match(/^\s*\n(\s+)/);
    const indent = indentMatch ? indentMatch[1] : '    ';
    return slice.slice(0, open + 1) + '\n' + indent + (quoted ? '"obj": "' + obj + '",' : 'obj: "' + obj + '",') + slice.slice(open + 1);
  }
  return slice.slice(0, open + 1) + ' ' + field + slice.slice(open + 1);
}

function applyObjToFile(file, varName, objs, dryRun) {
  const { content } = parseBankFile(file);
  const spans = findTopLevelQuestionObjects(content, varName);
  if (spans.length !== objs.length) {
    throw new Error(file + ': expected ' + objs.length + ' objects, parsed ' + spans.length);
  }
  let out = '';
  let last = 0;
  for (let i = 0; i < spans.length; i++) {
    const span = spans[i];
    const slice = content.slice(span.start, span.end);
    const obj = objs[i];
    const updated = obj ? insertObjIntoObject(slice, obj) : slice;
    out += content.slice(last, span.start) + updated;
    last = span.end;
  }
  out += content.slice(last);
  if (!dryRun) {
    fs.writeFileSync(file, out);
  }
}

function main() {
  refreshOverrides();
  const stats = {};
  const proposals = [];

  Object.keys(BANK_FILES).forEach(function (trackId) {
    let tagged = 0;
    let inserted = 0;
    BANK_FILES[trackId].forEach(function (file) {
      if (!fs.existsSync(file)) {
        return;
      }
      const baseName = path.basename(file, '.js');
      const loadVar = 'QUESTION_BANK_' + baseName.toUpperCase().replace(/-/g, '_');
      const questions = loadQuestionBank(file, loadVar);
      if (!questions.length) {
        return;
      }
      const { varName } = parseBankFile(file);
      let fileInserted = 0;
      const assign = questions.map(function (q) {
        tagged += 1;
        if (q.obj) {
          return null;
        }
        const p = proposeObjective(trackId, q);
        proposals.push({
          trackId: trackId,
          id: q.id,
          topic: q.topic,
          obj: p.obj,
          reason: p.reason,
          lowConfidence: p.lowConfidence,
        });
        fileInserted += 1;
        return p.obj;
      });
      if (!DRY_RUN && fileInserted > 0) {
        applyObjToFile(file, varName, assign, false);
        inserted += fileInserted;
      }
    });
    stats[trackId] = { inserted, tagged };
  });

  console.log(JSON.stringify({ dryRun: DRY_RUN, stats, proposalCount: proposals.length }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = {
  insertObjIntoObject,
  applyObjToFile,
};