#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const engineSrc = fs.readFileSync(path.join(ROOT, 'quiz-engine.js'), 'utf8');
const srsPath = path.join(ROOT, 'srs.js');

function assert(cond, msg) {
  if (!cond) {
    console.error('✗', msg);
    process.exit(1);
  }
}

function findDeepById(root, id) {
  if (!root) return null;
  if (root.id === id) return root;
  var kids = root.children || [];
  for (var i = 0; i < kids.length; i++) {
    var hit = findDeepById(kids[i], id);
    if (hit) return hit;
  }
  return null;
}

assert(/Loading questions/.test(engineSrc), 'boot loading label');
assert(/ENGINE_BOOT_FAIL_MS = 15000/.test(engineSrc), '15s boot failure cap');
assert(/showStartBootFailurePanel/.test(engineSrc), 'boot failure panel');
assert(/Couldn't load the quiz\. Check your connection/.test(engineSrc), '15s boot failure message');
assert(/quiz-boot-fail-panel/.test(engineSrc), '15s boot failure panel id');
assert(/pendingStartWhileBooting/.test(engineSrc), 'remember start tap during boot');
assert(/showReviewLoadErrorPanel/.test(engineSrc), 'review load error panel');
assert(/shouldTreatReviewSessionAsLoadFailure/.test(engineSrc), 'review empty vs load failure');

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

function loadSrs(deps) {
  delete require.cache[require.resolve(srsPath)];
  const srs = require(srsPath);
  srs.shutdownForTests();
  srs.setDeps(deps);
  return srs;
}

(async function () {
  global.fetch = function () {
    return Promise.reject(new Error('network'));
  };
  const srsFail = loadSrs({
    localStorage: new LocalStorageMock(),
    fetchRetired: true,
    retiredFetchTimeoutMs: 30,
    now: function () {
      return Date.parse('2026-12-05T12:00:00Z');
    }
  });
  const ready = await srsFail.fetchRetiredIdsIfNeeded();
  assert(!ready, 'failed fetch resolves false');
  assert(srsFail.hadRetiredFetchFailure(), 'hadRetiredFetchFailure after failed fetch');
  srsFail.shutdownForTests();

  const shared = new LocalStorageMock();
  shared.setItem(
    'cloudcram_srs_v1',
    JSON.stringify({
      items: {
        'aws_genai:genai-ramp-012': { rev: 1, step: 1, due: '2026-12-01', phase: 'ladder' }
      },
      mastered: {},
      tombstones: {}
    })
  );
  const srsBlocked = loadSrs({
    localStorage: shared,
    fetchRetired: true,
    retiredMap: null,
    now: function () {
      return Date.parse('2026-12-05T12:00:00Z');
    }
  });
  assert(
    srsBlocked.reviewQueueBlockedByRetiredMap('aws_genai', ['genai-main-0001']),
    'due retired id not in bank blocks review when map missing'
  );

  const smoke = require('./smoke-test-quiz.js');
  const bank = [
    { id: 'genai-main-0001', q: 'Sample?', options: ['A', 'B'], correct: 0, explain: 'e' }
  ];
  const srsStub = {
    applyRetiredBeforePrune: function () {
      return Promise.resolve(null);
    },
    isRetiredMapReady: function () {
      return false;
    },
    hadRetiredFetchFailure: function () {
      return true;
    },
    reviewQueueBlockedByRetiredMap: function () {
      return false;
    },
    buildReviewOnlySession: function () {
      return { questions: [] };
    },
    resetSessionClearedCounter: function () {},
    pruneBankIds: function () {},
    retryRetiredFetch: function () {
      return Promise.resolve(false);
    }
  };
  const vm = require('vm');
  const doc = smoke.createMinimalDocument();
  const sandbox = {
    window: {},
    document: doc,
    console: { log: function () {}, warn: console.warn.bind(console), error: console.error.bind(console) },
    localStorage: new smoke.LocalStorageMock(),
    Math: Math,
    Date: Date,
    setTimeout: setTimeout,
    clearTimeout: clearTimeout,
    Array: Array,
    Object: Object,
    JSON: JSON,
    parseInt: parseInt,
    String: String,
    navigator: { onLine: true },
    location: { search: '?review=1' },
    URLSearchParams: URLSearchParams,
    SessionStreak: { setTimeLimit: function () {} },
    BrainDump: { init: function () {} },
    alert: function () {}
  };
  sandbox.window = sandbox;
  sandbox.CloudCramSrs = srsStub;
  vm.createContext(sandbox);
  vm.runInContext(
    fs.readFileSync(path.join(ROOT, 'quiz-engine.js'), 'utf8'),
    sandbox,
    { filename: 'quiz-engine.js' }
  );
  sandbox.QuizEngine.run({
    quizId: 'aws_genai',
    questionBank: bank,
    questionsPerQuiz: 40
  });
  await new Promise(function (r) {
    setTimeout(r, 30);
  });
  sandbox.startQuiz();
  const errPanel = findDeepById(sandbox.document.getElementById('start-screen'), 'srs-review-load-error-panel');
  assert(errPanel && !errPanel.classList.contains('hidden'), 'failed review fetch shows error panel');
  const caught = findDeepById(sandbox.document.getElementById('start-screen'), 'srs-review-caught-up-panel');
  assert(!caught || caught.classList.contains('hidden'), 'no All caught up on load failure');
  function collectText(node) {
    if (!node) return '';
    var out = node.textContent || node._textContent || '';
    (node.children || []).forEach(function (ch) {
      out += collectText(ch);
    });
    return out;
  }
  const errText = collectText(errPanel);
  assert(/Try again/.test(errText), 'Try again on review error');
  assert(/Practice anyway/.test(errText), 'Practice anyway on review error');

  srsStub.hadRetiredFetchFailure = function () {
    return false;
  };
  srsStub.reviewQueueBlockedByRetiredMap = function () {
    return false;
  };
  sandbox.startQuiz();
  const caught2 = findDeepById(sandbox.document.getElementById('start-screen'), 'srs-review-caught-up-panel');
  assert(caught2 && !caught2.classList.contains('hidden'), 'successful empty review still caught up');

  console.log('✓ AWS GenAI boot/review UX unit tests (#190, #191)');
  process.exit(0);
})().catch(function (err) {
  console.error(err);
  process.exit(1);
});