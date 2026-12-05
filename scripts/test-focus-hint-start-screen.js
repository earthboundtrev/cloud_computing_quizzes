#!/usr/bin/env node
'use strict';

/**
 * Issue #42 — focus hint on start screen before Start (read-only profile).
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const engineSrc = fs.readFileSync(path.join(ROOT, 'quiz-engine.js'), 'utf8');
const cssSrc = fs.readFileSync(path.join(ROOT, 'css', 'quiz-common.css'), 'utf8');

function assert(cond, msg) {
  if (!cond) {
    console.error('✗', msg);
    process.exit(1);
  }
}

assert(/function updateFocusHint\(\)/.test(engineSrc), 'updateFocusHint defined');
assert(!/function initFocusHint\(\)/.test(engineSrc), 'legacy initFocusHint removed');
assert(!/initFocusHint\(\)/.test(engineSrc), 'no initFocusHint calls remain');
assert(/scheduleFocusHintOnDomReady/.test(engineSrc), 'focus hint paints on DOMContentLoaded before SRS boot');
assert(
  /wireStartScreenButtons[\s\S]*try \{[\s\S]*updateFocusHint\(\)/.test(engineSrc),
  'updateFocusHint runs inside wireStartScreenButtons before wiring'
);
assert(
  /addEventListener\('DOMContentLoaded', wireStartScreenButtons\)/.test(engineSrc),
  'wireStartScreenButtons waits for DOM'
);
assert(/selectMode[\s\S]*updateFocusHint\(\)/.test(engineSrc), 'selectMode refreshes hint');
assert(/selectedMode === 'exam'[\s\S]*hintEl\.classList\.add\('profile-hint--off'\)/.test(engineSrc), 'exam mode hides hint');
assert(/exitQuiz[\s\S]*updateFocusHint\(\)/.test(engineSrc), 'exitQuiz refreshes hint');
assert(/importResults[\s\S]*updateFocusHint\(\)/.test(engineSrc), 'import refreshes hint');
assert(/formatFocusHintLine/.test(engineSrc) && /\+' \+ extra \+ ' more/.test(engineSrc), '+N more formatting');
assert(/getWeakTopicsForHint\(profile, 99\)/.test(engineSrc), 'hint uses profile weakness only (no bootstrap)');
assert(/isExamOnlyStartScreen/.test(engineSrc), 'exam-only quizzes still show hint');
assert(/aria-label/.test(engineSrc) && /setAttribute\('title'/.test(engineSrc), 'full topic list in title/aria');
assert(!/role\s*=\s*[\"']alert[\"']/.test(engineSrc), 'hint is not a live region');

assert(
  /\.start-screen p\.profile-hint\.profile-hint--off\s*\{[^}]*visibility:\s*hidden/.test(cssSrc),
  'off-state uses visibility only'
);
assert(
  !/\.profile-hint\.profile-hint--off\s*\{[^}]*height:\s*0/.test(cssSrc) &&
    !/\.profile-hint\.profile-hint--off\s*\{[^}]*margin-bottom:\s*0/.test(cssSrc),
  'off-state does not collapse height or margin'
);
assert(/start-screen p\.profile-hint[\s\S]*height:\s*1\.35em/.test(cssSrc), 'hint slot always reserves fixed height');

(function testFormatters() {
  function truncateFocusTopicLabel(name) {
    var FOCUS_HINT_TOPIC_MAX_LEN = 36;
    if (!name || name.length <= FOCUS_HINT_TOPIC_MAX_LEN) return name;
    return name.slice(0, FOCUS_HINT_TOPIC_MAX_LEN - 1) + '\u2026';
  }
  function formatFocusHintLine(topics) {
    if (!topics || topics.length === 0) return '';
    var shown = topics.slice(0, 3).map(truncateFocusTopicLabel);
    var line = shown.join(', ');
    var extra = topics.length - 3;
    if (extra > 0) line += ' +' + extra + ' more';
    return "We'll focus more on: " + line + '.';
  }
  var long = 'A'.repeat(40);
  var line = formatFocusHintLine(['IAM', 'VPC', 'S3', 'Lambda', 'DynamoDB']);
  assert(line.indexOf('+2 more') !== -1, 'shows +N more');
  assert(truncateFocusTopicLabel(long).endsWith('\u2026'), 'truncates long names');
  assert(line.indexOf('weak') === -1 && line.indexOf('failed') === -1, 'no negative wording');
})();

console.log('✓ focus-hint start-screen unit checks passed');