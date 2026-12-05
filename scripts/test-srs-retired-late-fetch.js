#!/usr/bin/env node
'use strict';

const path = require('path');

const srsPath = path.join(__dirname, '..', 'srs.js');

class LocalStorageMock {
  constructor() {
    this.store = Object.create(null);
  }
  getItem(k) {
    return Object.prototype.hasOwnProperty.call(this.store, k) ? this.store[k] : null;
  }
  setItem(k, v) {
    this.store[k] = String(v);
  }
}

let fetchResolve;
const fetchPromise = new Promise(function (resolve) {
  fetchResolve = resolve;
});

global.fetch = function () {
  return fetchPromise.then(function (body) {
    return {
      ok: true,
      json: function () {
        return Promise.resolve(body);
      }
    };
  });
};

function loadSrs(deps) {
  delete require.cache[require.resolve(srsPath)];
  const srs = require(srsPath);
  srs.shutdownForTests();
  srs.setDeps(
    Object.assign(
      {
        fetchRetired: true,
        retiredFetchTimeoutMs: 20,
        localStorage: new LocalStorageMock(),
        now: function () {
          return Date.parse('2026-12-05T12:00:00Z');
        }
      },
      deps || {}
    )
  );
  return srs;
}

const shared = new LocalStorageMock();
const srs = loadSrs({ localStorage: shared });
const stateKey = 'cloudcram_srs_v1';
shared.setItem(
  stateKey,
  JSON.stringify({
    items: {
      'aws_genai:genai-main-0001': { rev: 1, step: 1, due: '2026-12-01', phase: 'ladder' }
    },
    mastered: Object.create(null),
    tombstones: Object.create(null)
  })
);

(async function () {
  const ready = await srs.fetchRetiredIdsIfNeeded();
  if (ready) {
    console.error('Expected timeout before map loaded');
    process.exit(1);
  }
  fetchResolve({ 'genai-main-0001': 'genai-main-0099' });
  await new Promise(function (r) {
    setTimeout(r, 50);
  });
  const st = JSON.parse(shared.getItem(stateKey));
  if (!st.items['aws_genai:genai-main-0099']) {
    console.error('Late retired map must still apply replacements after timeout');
    process.exit(1);
  }
  if (st.items['aws_genai:genai-main-0001']) {
    console.error('Replaced id should be removed after late apply');
    process.exit(1);
  }
  console.log('✓ SRS late retired-map fetch apply');
  srs.shutdownForTests();
  process.exit(0);
})().catch(function (err) {
  console.error(err);
  process.exit(1);
});