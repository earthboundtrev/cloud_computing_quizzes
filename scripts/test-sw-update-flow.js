#!/usr/bin/env node

/**
 * Structural checks for service worker update flow (GitHub #71).
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SW_PATH = path.join(ROOT, 'sw.js');
const REG_PATH = path.join(ROOT, 'sw-register.js');
const ENGINE_PATH = path.join(ROOT, 'quiz-engine.js');
const RESET_PATH = path.join(ROOT, 'app-reset.js');

function runTest(name, fn) {
  try {
    fn();
    console.log('✓ ' + name);
    return true;
  } catch (e) {
    console.error('✗ ' + name);
    console.error('  ' + e.message);
    return false;
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'Assertion failed');
}

function read(file) {
  return fs.readFileSync(file, 'utf8');
}

let passed = 0;
let failed = 0;

function test(name, fn) {
  if (runTest(name, fn)) passed++;
  else failed++;
}

const sw = read(SW_PATH);
const reg = read(REG_PATH);
const engine = read(ENGINE_PATH);
const reset = read(RESET_PATH);

function readCacheNameFromSw(source) {
  const m = source.match(/const CACHE_NAME = '([^']+)'/);
  if (!m) throw new Error('CACHE_NAME not found in sw.js');
  return m[1];
}

function readActivateStaleCachePredicate(swSource) {
  const m = swSource.match(
    /names\.filter\(function \(name\) \{\s*return ([^;]+);\s*\}\)\.map/
  );
  if (!m) throw new Error('activate names.filter predicate not found in sw.js');
  return new Function('name', 'CACHE_NAME', 'return ' + m[1]);
}

const swCacheName = readCacheNameFromSw(sw);
const shouldDeleteStaleCloudcramCache = readActivateStaleCachePredicate(sw);

test('sw.js defines CACHE_NAME read from file (not hard-coded in tests)', function () {
  assert(/^cloudcram-v\d+$/.test(swCacheName), 'Expected cloudcram-vN CACHE_NAME, got ' + swCacheName);
});

test('sw.js install handler does not call skipWaiting', function () {
  const installBlock = sw.match(/addEventListener\('install'[\s\S]*?\n\}\);/);
  assert(installBlock, 'install handler not found');
  assert(!/skipWaiting/.test(installBlock[0]), 'install handler must not call skipWaiting');
});

test('sw.js message handler listens for SKIP_WAITING', function () {
  assert(/addEventListener\('message'/.test(sw), 'message listener missing');
  assert(/SKIP_WAITING/.test(sw), 'SKIP_WAITING not handled in sw.js');
  assert(/event\.waitUntil\(self\.skipWaiting\(\)\)/.test(sw), 'skipWaiting must use event.waitUntil');
  assert(/event\.origin/.test(sw), 'message handler should check origin');
});

test('sw.js activate still claims clients', function () {
  assert(/clients\.claim\(\)/.test(sw), 'clients.claim missing in activate');
});

test('sw.js activate deletes only stale cloudcram- caches', function () {
  const activateBlock = sw.match(/addEventListener\('activate'[\s\S]*?\n\}\);/);
  assert(activateBlock, 'activate handler not found');
  const filterBody = activateBlock[0].match(
    /names\.filter\(function \(name\) \{([\s\S]*?)\}\)\.map/
  );
  assert(filterBody, 'activate names.filter not found');
  const body = filterBody[1];
  assert(/name\s*!==\s*CACHE_NAME/.test(body), 'activate must still skip current CACHE_NAME');
  assert(
    /indexOf\('cloudcram-'\)\s*===\s*0/.test(body) ||
      /startsWith\('cloudcram-'\)/.test(body),
    'cloudcram- prefix filter missing in activate cleanup'
  );
  assert(/&&/.test(body), 'CACHE_NAME and cloudcram- checks must be ANDed in activate filter');
});

test('activate cleanup (mocked caches) keeps foreign and current cloudcram- caches', function () {
  const current = swCacheName;
  const store = {
    'cloudcram-v51': true,
    'cloudcram-v60': true,
    [current]: true,
    'workbox-precache-v2': true,
    'third-party-shell-v3': true
  };
  const deleted = [];
  const caches = {
    keys: function () {
      return Object.keys(store);
    },
    delete: function (name) {
      deleted.push(name);
      delete store[name];
      return true;
    }
  };
  const names = caches.keys();
  names
    .filter(function (name) {
      return shouldDeleteStaleCloudcramCache(name, current);
    })
    .forEach(function (name) {
      caches.delete(name);
    });
  assert(
    !shouldDeleteStaleCloudcramCache('other-cloudcram-v1', current),
    'substring cloudcram- name must not be deleted (prefix at index 0 only)'
  );
  assert(deleted.indexOf('cloudcram-v51') !== -1, 'cloudcram-v51 should be deleted');
  assert(deleted.indexOf('cloudcram-v60') !== -1, 'cloudcram-v60 should be deleted');
  assert(deleted.indexOf(current) === -1, 'current CACHE_NAME must be kept');
  assert(deleted.indexOf('workbox-precache-v2') === -1, 'foreign cache workbox must survive');
  assert(deleted.indexOf('third-party-shell-v3') === -1, 'foreign cache third-party must survive');
  assert(store[current] === true, 'current cache entry still present');
  assert(store['workbox-precache-v2'] === true, 'foreign cache still present');
});

test('sw-register.js short-circuits on Capacitor native', function () {
  assert(/isNativePlatform/.test(reg), 'native platform guard missing');
  assert(/CloudCramUpdate/.test(reg), 'native CloudCramUpdate stub missing');
});

test('sw-register.js exposes CloudCramUpdate API', function () {
  assert(/window\.CloudCramUpdate\s*=/.test(reg), 'CloudCramUpdate not exposed');
  assert(/checkForUpdate/.test(reg), 'checkForUpdate missing');
  assert(/applyUpdate/.test(reg), 'applyUpdate missing');
});

test('sw-register.js posts SKIP_WAITING to waiting worker', function () {
  assert(/postMessage\(\{\s*type:\s*'SKIP_WAITING'\s*\}\)/.test(reg), 'SKIP_WAITING postMessage missing');
});

test('sw-register.js waits for installing worker before apply', function () {
  assert(/waitForWaitingWorker/.test(reg), 'waitForWaitingWorker missing');
  assert(/waitAndApplyUpdate/.test(reg), 'waitAndApplyUpdate missing');
  assert(/state === 'installed'/.test(reg), 'installed state wait missing');
  assert(/UPDATE_WAIT_TIMEOUT_MS/.test(reg), 'update wait timeout missing');
  assert(/userInitiated/.test(reg), 'user-initiated update path missing');
  assert(/force:\s*userInitiated/.test(reg), 'Update app must force apply during quiz');
});

test('sw-register.js uses controllerchange reload guard', function () {
  assert(/controllerchange/.test(reg), 'controllerchange listener missing');
  assert(/reloadGuard/.test(reg), 'reloadGuard missing');
  assert(/location\.reload\(\)/.test(reg), 'reload missing');
});

test('sw-register.js defers banner while quiz active', function () {
  assert(/QuizEngine\.isQuizActive/.test(reg), 'QuizEngine.isQuizActive check missing');
  assert(/onQuizActivityChange/.test(reg), 'onQuizActivityChange hook missing');
  assert(/updatePending/.test(reg), 'updatePending flag missing');
  assert(/registration\.update\(\)/.test(reg), 'registration.update missing');
  assert(/app-update-banner-visible/.test(reg) || /syncBodyBannerOffset/.test(reg), 'body offset for banner missing');
});

test('sw-register.js update banner has role=status', function () {
  assert(/role',\s*'status'/.test(reg) || /setAttribute\('role',\s*'status'\)/.test(reg), 'role=status missing');
  assert(/app-update-banner/.test(reg), 'app-update-banner class missing');
});

test('sw-register.js defers banner while first-run picker open (#145)', function () {
  assert(/game-first-run-overlay/.test(reg), 'first-run overlay selector missing');
  assert(/cloudcram:first-run-closed/.test(reg), 'first-run-closed event name missing');
  assert(/deferShowBannerUntilFirstRunClosed/.test(reg), 'first-run defer helper missing');
  assert(/isFirstRunPickerOpen/.test(reg), 'isFirstRunPickerOpen missing');
  const showBlock = reg.match(/function showBanner\(\)[\s\S]*?^  \}/m);
  assert(showBlock, 'showBanner not found');
  const body = showBlock[0];
  const overlayIdx = body.indexOf('isFirstRunPickerOpen');
  const appendIdx = body.indexOf('document.body.appendChild(banner)');
  assert(overlayIdx !== -1 && appendIdx !== -1 && overlayIdx < appendIdx, 'first-run check must run before banner mount');
  assert(/watchFirstRunOverlayInsertion/.test(reg), 'first-run overlay MutationObserver missing');
  assert(/onFirstRunOverlayMaybeAppeared/.test(reg), 'hide banner when overlay appears missing');
});

test('gamification.js dispatches first-run-closed after goal saved (#145)', function () {
  const game = fs.readFileSync(path.join(ROOT, 'gamification.js'), 'utf8');
  assert(/cloudcram:first-run-closed/.test(game), 'first-run-closed event missing');
  const removeBlock = game.match(/function removeFirstRunOverlay\(\)[\s\S]*?^    \}/m);
  assert(removeBlock, 'removeFirstRunOverlay not found');
  const rb = removeBlock[0];
  assert(/focusAfterFirstRunDismiss/.test(rb), 'focus before event dispatch');
  const focusIdx = rb.indexOf('focusAfterFirstRunDismiss');
  const eventIdx = rb.indexOf('cloudcram:first-run-closed');
  assert(focusIdx !== -1 && eventIdx !== -1 && focusIdx < eventIdx, 'event after focus restore');
});

test('quiz-engine.js exposes isQuizActive and session flag', function () {
  assert(/quizSessionActive/.test(engine), 'quizSessionActive flag missing');
  assert(/isQuizActive:\s*isQuizActive/.test(engine), 'QuizEngine.isQuizActive export missing');
  assert(/setQuizSessionActive/.test(engine), 'setQuizSessionActive helper missing');
  assert(/CloudCramUpdate\.onQuizActivityChange/.test(engine), 'quiz activity notifies SW update module');
});

test('app-reset.js defers storage clear until quiz update confirm', function () {
  assert(/runUpdateAppFlow/.test(reset), 'runUpdateAppFlow missing');
  assert(/confirmUpdateDuringActiveQuiz/.test(reset), 'quiz update confirm missing');
  var updateAppBlock = reset.match(/function updateApp\([^)]*\)[\s\S]*?^  \}/m);
  assert(updateAppBlock, 'updateApp not found');
  assert(!/sessionStorage\.clear/.test(updateAppBlock[0]), 'updateApp must not clear before confirm');
  assert(/closeDialog\(false\)/.test(reset), 'cancel must not call onProceed');
  assert(/closeDialog\(true\)/.test(reset), 'confirm must call onProceed');
  assert(/sessionStorage\.clear/.test(reset), 'sessionStorage cleared only in runUpdateAppFlow');
  assert(/trapFocusInDialog/.test(reset), 'quiz update confirm focus trap');
  assert(/triggerEl\.focus/.test(reset), 'quiz update confirm restores Update app button focus');
});

console.log('\n' + passed + ' passed, ' + failed + ' failed');
process.exit(failed > 0 ? 1 : 0);
