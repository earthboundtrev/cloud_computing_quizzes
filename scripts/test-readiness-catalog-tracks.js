#!/usr/bin/env node
'use strict';

/**
 * Readiness catalog: exam domain keys + weights (#69 deferred tracks).
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const re = require('../readiness-engine.js');
const catalogPath = path.join(ROOT, 'readiness-catalog.js');

const committed = fs.readFileSync(catalogPath, 'utf8');
execFileSync(process.execPath, [path.join(__dirname, 'build-readiness-catalog.js')], {
  cwd: ROOT,
  stdio: 'pipe',
});
const generated = fs.readFileSync(catalogPath, 'utf8');
if (committed !== generated) {
  fs.writeFileSync(catalogPath, committed, 'utf8');
  console.error(
    'readiness-catalog.js is out of date (committed file differs from scripts/build-readiness-catalog.js).',
  );
  console.error('Run: node scripts/build-readiness-catalog.js');
  console.error('Then commit readiness-catalog.js with your bank/tag changes.');
  process.exit(1);
}

const src = committed;
const vm = require('vm');
const ctx = { window: {} };
vm.runInNewContext(src, ctx);
const catalog = ctx.window.CLOUDCRAM_READINESS_CATALOG;

const DEFERRED = ['oci', 'gcp_ace', 'ai901'];
const now = Date.parse('2026-06-15T12:00:00Z');

DEFERRED.forEach(function (trackId) {
  const cat = catalog[trackId];
  assert.ok(cat && cat.bank && cat.bank.length, trackId + ' bank');
  const domainIds = new Set(cat.domains.map((d) => String(d.id)));
  const wSum = cat.domains.reduce((s, d) => s + Number(d.weight), 0);
  assert.ok(wSum > 0.99 && wSum < 1.01, trackId + ' domain weight sum');

  const bad = cat.bank.filter((row) => !domainIds.has(String(row.domainId)));
  assert.strictEqual(
    bad.length,
    0,
    trackId + ' has ' + bad.length + ' rows with domainId not in domains'
  );

  const srs = { items: Object.create(null), mastered: Object.create(null) };
  cat.bank.forEach(function (row) {
    srs.mastered[row.id] = true;
  });
  const obj = {
    bank: cat.bank.map(function (row) {
      return { id: row.id, domainId: row.domainId };
    }),
    domains: cat.domains,
    passMark: cat.passMark,
  };
  const counts = Object.create(null);
  cat.bank.forEach(function (row) {
    counts[row.domainId] = (counts[row.domainId] || 0) + 1;
  });
  const allDomainsThick = cat.domains.every(function (d) {
    return (counts[String(d.id)] || 0) >= re.THIN_BANK_MIN;
  });
  const out = re.readiness(srs, [], obj, now);
  if (allDomainsThick) {
    assert.strictEqual(out.R, 100, trackId + ' full mastery');
  } else {
    assert.ok(
      out.R >= 85,
      trackId + ' capped by thin domain but keys aligned (R=' + out.R + ')'
    );
    assert.ok(out.R > 75, trackId + ' must not fall back to per-topic thin cap');
  }
});

console.log('OK readiness catalog deferred tracks domain weights and mastery R');