/**
 * Shared quiz engine for Cloud Cram. Call QuizEngine.run(config) with
 * { quizId, questionBank, questionsPerQuiz, resultsTitle?, downloadFilenamePrefix?,
 *   examModeQuestions?, passingPercent?, topicBootstrapWeights? }.
 * topicBootstrapWeights: optional map of topic string -> additive sampling weight (e.g. 0.7)
 * used before local profile stats exist and blended with miss-rate weighting afterward.
 * Exposes startQuiz, nextQuestion, prevQuestion, selectMode, importResults, onImportFile, downloadResults, copyResultsToClipboard on window for onclick handlers.
 *
 * Question shapes:
 * - Default (single choice): { q, options[], correct: number, explain, mode, topic? }
 * - True/false: { type: 'tf', correct: true|false, q, explain, ... } — options are always True / False
 * - Select all: { type: 'multi', options[], correct: number[] (original indices), explain, ... }
 * - Ordering: { type: 'order', options[], correctOrder: number[], ... }
 * - Matching: { type: 'match', matchLeft[], options[] (right column), correctMatch: number[] (right index per left row), ... }
 * - Case study (PCA-style): { mode: 'scenario', caseStudyId: string, q, options, correct, explain, topic? }
 *   Requires config.caseStudies[id] = { title, shortName, sections: [{ heading, body }] }.
 *   Use startCaseStudyQuiz(id) or Case study buttons; shows a split panel like the real exam.
 */
(function () {
  'use strict';

  var QUIZ_ID;
  var PROFILE_KEY;
  var questionBank;
  var QUESTIONS_PER_QUIZ;
  var EXAM_MODE_QUESTIONS;
  var PASSING_PERCENT;
  var resultsTitle;
  var downloadFilenamePrefix;
  var TOPIC_BOOTSTRAP_WEIGHTS;
  var caseStudies = {};
  var CASE_STUDY_EXAM_QUESTIONS;
  var CASE_STUDY_QUESTION_PREFIX = 'For this question, refer to the {name} case study.\n\n';
  var CASE_STUDY_PANEL_NOTE = 'Reference while answering (like the exam split view).';
  var activeCaseStudyId = null;
  var lastCaseStudyId = null;
  var caseStudyPanelEl = null;
  var caseStudyLayoutEl = null;

  var currentIndex = 0;
  var score = 0;
  var answered = [];
  var sessionQuestions = [];
  var selectedMode = 'mixed';
  var quizSessionActive = false;
  var narrowStartLayoutMql = null;
  var narrowStartLayoutListenerReady = false;
  var narrowStartLayoutOriginalChildOrder = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
  var quizSessionId = null;
  var profileWriteQueue = Promise.resolve();
  var pendingProfileFlush = null;
  var reviewOnlyFromUrl = false;
  var srsSessionCleared = 0;
  var sessionXpTotal = 0;
  var readinessPctStart = null;
  var totalXpAtSessionStart = null;
  var finishStrongOffered = false;
  var sessionBaseQuestionCount = 0;

  function newQuizSessionId() {
    return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }

  function questionQid(q, pos) {
    if (!q) return QUIZ_ID + ':' + pos;
    return q.id
      ? (window.CloudCramSrs && window.CloudCramSrs.qKey
          ? window.CloudCramSrs.qKey(QUIZ_ID, q.id)
          : QUIZ_ID + ':' + q.id)
      : QUIZ_ID + ':' + pos;
  }

  function notifyGameAnswer(pos, isCorrect) {
    if (!window.CloudCramGame || !window.CloudCramGame.recordQuizAnswer || !quizSessionId) return;
    var q = sessionQuestions[pos];
    if (!q) return;
    var qid = questionQid(q, pos);
    if (
      isCorrect &&
      window.CloudCramReadinessHub &&
      window.CloudCramReadinessHub.recordCorrectDay &&
      window.CloudCramGame.getSnapshot
    ) {
      var snap = window.CloudCramGame.getSnapshot();
      window.CloudCramReadinessHub.recordCorrectDay(QUIZ_ID, qid, snap.today);
    }
    window.CloudCramGame.recordQuizAnswer(quizSessionId, qid, !!isCorrect).then(function (res) {
      if (res && res.sessionDelta) sessionXpTotal += res.sessionDelta;
    });
  }

  function getProfile() {
    try {
      var raw = localStorage.getItem(PROFILE_KEY);
      if (window.CloudCramStorageMerge && window.CloudCramStorageMerge.parseProfile) {
        return window.CloudCramStorageMerge.parseProfile(raw, QUIZ_ID);
      }
      if (!raw) return { quizId: QUIZ_ID, topicStats: {}, topicMissesFromImports: {} };
      var p = JSON.parse(raw);
      var profile = {
        quizId: p.quizId || QUIZ_ID,
        topicStats: p.topicStats || {},
        topicMissesFromImports: p.topicMissesFromImports || {}
      };
      if (Array.isArray(p.mergedFrom)) {
        profile.mergedFrom = p.mergedFrom.slice();
      }
      return profile;
    } catch (e) {
      return { quizId: QUIZ_ID, topicStats: {}, topicMissesFromImports: {} };
    }
  }

  function saveProfile(profile) {
    if (window.cloudCramStorageWritesBlocked && window.cloudCramStorageWritesBlocked()) return;
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch (e) {}
  }

  function buildSessionTopicStats() {
    var topicStats = {};
    sessionQuestions.forEach(function (q, i) {
      var t = q.topic || 'Other';
      var isCorrect = false;
      if (q.type === 'order') {
        isCorrect = answered[i] !== undefined && orderMatches(answered[i], q.correctOrder);
      } else if (q.type === 'match') {
        isCorrect =
          answered[i] !== undefined &&
          matchMatches(answered[i], q._correctDisplayMatch || q.correctMatch);
      } else if (q.type === 'multi') {
        isCorrect = answered[i] !== undefined && sameSortedIndices(answered[i], q._correctDisplayIndices || []);
      } else {
        var correctIdx = q._correctDisplayIndex !== undefined ? q._correctDisplayIndex : q.correct;
        isCorrect = answered[i] !== undefined && answered[i] === correctIdx;
      }
      if (!topicStats[t]) topicStats[t] = { correct: 0, total: 0 };
      topicStats[t].total++;
      if (isCorrect) topicStats[t].correct++;
    });
    return topicStats;
  }

  function newSessionAttemptId() {
    if (window.CloudCramStorageMerge && window.CloudCramStorageMerge.newAttemptId) {
      return window.CloudCramStorageMerge.newAttemptId();
    }
    return newQuizSessionId();
  }

  function queueProfileAttemptWrite(attempt, examRun) {
    pendingProfileFlush = { attempt: attempt, examRun: examRun || null, key: PROFILE_KEY };
    if (!window.CloudCramStorageMerge || !window.CloudCramStorageMerge.saveProfileAttempt) {
      var profile = getProfile();
      if (window.CloudCramStorageMerge && window.CloudCramStorageMerge.applyProfileAttempt) {
        profile = window.CloudCramStorageMerge.applyProfileAttempt(profile, attempt);
      } else {
        function reservedTopicKey(t) {
          if (typeof CloudCramReservedKeyNames !== 'undefined' && CloudCramReservedKeyNames.isReservedKeyName) {
            return CloudCramReservedKeyNames.isReservedKeyName(t);
          }
          return t === '__proto__' || t === 'constructor' || t === 'prototype';
        }
        Object.keys(attempt.topicStats).forEach(function (t) {
          if (reservedTopicKey(t)) return;
          if (!profile.topicStats[t]) profile.topicStats[t] = { correct: 0, total: 0 };
          profile.topicStats[t].total += attempt.topicStats[t].total;
          profile.topicStats[t].correct += attempt.topicStats[t].correct;
        });
      }
      saveProfile(profile);
      pendingProfileFlush = null;
      return Promise.resolve(profile);
    }
    var locks = typeof navigator !== 'undefined' ? navigator.locks : null;
    profileWriteQueue = profileWriteQueue
      .then(function () {
        return window.CloudCramStorageMerge.saveProfileAttempt({
          storageKey: PROFILE_KEY,
          lockName: PROFILE_KEY,
          quizId: QUIZ_ID,
          attempt: attempt,
          examRun: examRun,
          localStorage: localStorage,
          locks: locks
        });
      })
      .then(function (profile) {
        if (
          pendingProfileFlush &&
          pendingProfileFlush.attempt === attempt &&
          profileAttemptPersisted(window.CloudCramStorageMerge, attempt)
        ) {
          pendingProfileFlush = null;
        }
        return profile;
      })
      .catch(function () {
        profileWriteQueue = Promise.resolve();
      });
    return profileWriteQueue;
  }

  function profileAttemptPersisted(merge, attempt) {
    if (!merge || !merge.profileCoversAttempt || !merge.parseProfile) return false;
    var raw = null;
    try {
      raw = localStorage.getItem(PROFILE_KEY);
    } catch (e) {
      return false;
    }
    return merge.profileCoversAttempt(merge.parseProfile(raw, QUIZ_ID), attempt);
  }

  function flushPendingProfileWrite() {
    if (!pendingProfileFlush || !window.CloudCramStorageMerge) return;
    var pending = pendingProfileFlush;
    var merge = window.CloudCramStorageMerge;
    var locks = typeof navigator !== 'undefined' ? navigator.locks : null;
    var baseOpts = {
      storageKey: pending.key,
      quizId: QUIZ_ID,
      attempt: pending.attempt,
      examRun: pending.examRun || null,
      localStorage: localStorage,
      syncFlush: true,
      skipPublish: false,
      lockName: pending.key,
      locks: locks
    };
    var syncProfile = merge.writeProfileAttempt(baseOpts);
    if (syncProfile && profileAttemptPersisted(merge, pending.attempt)) {
      pendingProfileFlush = null;
      return;
    }
    if (!merge.saveProfileAttempt) return;
    var locked = merge.saveProfileAttempt(baseOpts);
    if (locked && typeof locked.then === 'function') {
      locked.then(function () {
        if (
          pendingProfileFlush &&
          pendingProfileFlush.attempt === pending.attempt &&
          profileAttemptPersisted(merge, pending.attempt)
        ) {
          pendingProfileFlush = null;
        }
      });
    } else if (profileAttemptPersisted(merge, pending.attempt)) {
      pendingProfileFlush = null;
    }
  }

  function getTopicWeight(profile, topic) {
    var t = topic || 'Other';
    var missRate = 0;
    if (profile.topicStats[t] && profile.topicStats[t].total > 0) {
      missRate = 1 - (profile.topicStats[t].correct / profile.topicStats[t].total);
    }
    var importMisses = (profile.topicMissesFromImports[t] || 0) * 0.2;
    var boot = (TOPIC_BOOTSTRAP_WEIGHTS && TOPIC_BOOTSTRAP_WEIGHTS[t]) || 0;
    return 1 + Math.min(missRate + importMisses, 2) + boot;
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function weightedSample(arr, n, profile) {
    var hasBootstrap = TOPIC_BOOTSTRAP_WEIGHTS && Object.keys(TOPIC_BOOTSTRAP_WEIGHTS).length > 0;
    var hasProfileData = profile && (Object.keys(profile.topicStats).length > 0 || Object.keys(profile.topicMissesFromImports).length > 0);
    if (!hasProfileData && !hasBootstrap) {
      var shuffled = shuffle(arr);
      return shuffled.slice(0, Math.min(n, shuffled.length));
    }
    var withKeys = arr.map(function (q) {
      var w = getTopicWeight(profile, q.topic);
      return { q: q, key: Math.pow(Math.random(), 1 / w) };
    });
    withKeys.sort(function (a, b) { return b.key - a.key; });
    return withKeys.slice(0, Math.min(n, withKeys.length)).map(function (x) { return x.q; });
  }

  function getWeakTopics(profile, topN) {
    var scores = [];
    var topics = new Set(
      Object.keys(profile.topicStats || {}).concat(Object.keys(profile.topicMissesFromImports || {}))
    );
    topics.forEach(function (t) {
      var weakness = 0;
      if (profile.topicStats[t] && profile.topicStats[t].total > 0) {
        weakness = 1 - (profile.topicStats[t].correct / profile.topicStats[t].total);
      }
      weakness += (profile.topicMissesFromImports[t] || 0) * 0.15;
      scores.push({ topic: t, weakness: weakness });
    });
    scores.sort(function (a, b) { return b.weakness - a.weakness; });
    var fromProfile = scores.slice(0, topN).filter(function (x) { return x.weakness > 0.1; }).map(function (x) { return x.topic; });
    if (fromProfile.length > 0) return fromProfile;

    if (TOPIC_BOOTSTRAP_WEIGHTS && Object.keys(TOPIC_BOOTSTRAP_WEIGHTS).length > 0) {
      var bootScores = Object.keys(TOPIC_BOOTSTRAP_WEIGHTS).map(function (t) {
        return { topic: t, weakness: TOPIC_BOOTSTRAP_WEIGHTS[t] };
      });
      bootScores.sort(function (a, b) { return b.weakness - a.weakness; });
      return bootScores.slice(0, topN).filter(function (x) { return x.weakness > 0.05; }).map(function (x) { return x.topic; });
    }
    return [];
  }

  function getWeakTopicsForHint(profile, topN) {
    var scores = [];
    var topics = new Set(
      Object.keys(profile.topicStats || {}).concat(Object.keys(profile.topicMissesFromImports || {}))
    );
    topics.forEach(function (t) {
      var weakness = 0;
      if (profile.topicStats[t] && profile.topicStats[t].total > 0) {
        weakness = 1 - (profile.topicStats[t].correct / profile.topicStats[t].total);
      }
      weakness += (profile.topicMissesFromImports[t] || 0) * 0.15;
      scores.push({ topic: t, weakness: weakness });
    });
    scores.sort(function (a, b) { return b.weakness - a.weakness; });
    return scores.slice(0, topN).filter(function (x) { return x.weakness > 0.1; }).map(function (x) { return x.topic; });
  }

  function isExamOnlyStartScreen() {
    if (typeof document === 'undefined') return false;
    var modes = [];
    document.querySelectorAll('.mode-selector .mode-btn').forEach(function (btn) {
      var m = btn.getAttribute('data-mode');
      if (m) modes.push(m);
    });
    return modes.length === 1 && modes[0] === 'exam';
  }

  var FOCUS_HINT_TOPIC_MAX_LEN = 36;
  var FOCUS_HINT_OFF_PLACEHOLDER = '\u00a0';

  function truncateFocusTopicLabel(name) {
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

  function formatFocusHintFullList(topics) {
    if (!topics || topics.length === 0) return '';
    return "We'll focus more on: " + topics.join(', ') + '.';
  }

  function updateFocusHint() {
    var hintEl = document.getElementById('focus-hint');
    if (!hintEl) return;
    if (selectedMode === 'exam' && !isExamOnlyStartScreen()) {
      hintEl.textContent = FOCUS_HINT_OFF_PLACEHOLDER;
      hintEl.removeAttribute('title');
      hintEl.removeAttribute('aria-label');
      hintEl.classList.add('profile-hint--off');
      return;
    }
    var profile = getProfile();
    var weak = getWeakTopicsForHint(profile, 99);
    if (weak.length === 0) {
      hintEl.textContent = FOCUS_HINT_OFF_PLACEHOLDER;
      hintEl.removeAttribute('title');
      hintEl.removeAttribute('aria-label');
      hintEl.classList.add('profile-hint--off');
      return;
    }
    var fullList = formatFocusHintFullList(weak);
    hintEl.textContent = formatFocusHintLine(weak);
    hintEl.setAttribute('title', fullList);
    hintEl.setAttribute('aria-label', fullList);
    hintEl.classList.remove('profile-hint--off');
  }

  function selectMode(mode) {
    console.log('[QuizEngine] selectMode called, mode=', mode);
    selectedMode = mode;
    if (mode === 'exam') {
      reviewOnlyFromUrl = false;
    }
    document.querySelectorAll('.mode-btn').forEach(function (b) { b.classList.remove('selected'); });
    var el = document.querySelector('[data-mode="' + mode + '"]');
    if (el) el.classList.add('selected');
    updateFocusHint();
    console.log('[QuizEngine] selectMode done, el=', el);
  }

  function renderRichText(el, raw) {
    if (typeof RichText !== 'undefined' && RichText.renderRichText) {
      RichText.renderRichText(el, raw);
    } else {
      el.textContent = (raw || '').replace(/\\n/g, '\n');
    }
  }

  function setFeedbackContent(fb, isCorrect, explainText) {
    fb.textContent = '';
    fb.appendChild(document.createTextNode(isCorrect ? '✓ Correct. ' : '✗ Incorrect. '));
    var sp = document.createElement('span');
    sp.className = 'explanation';
    renderRichText(sp, explainText);
    fb.appendChild(sp);
  }

  function appendSrsFeedback(fb, pos, isCorrect) {
    if (!fb || selectedMode === 'exam') return;
    var q = sessionQuestions[pos];
    if (!q || !q.id || !window.CloudCramSrs || !window.CloudCramSrs.getFeedbackLine) return;
    var line = window.CloudCramSrs.getFeedbackLine(QUIZ_ID, q.id, isCorrect);
    if (line) fb.appendChild(document.createTextNode(line));
  }

  function recordSrsForAnswer(pos, isCorrect) {
    if (selectedMode === 'exam') return;
    var q = sessionQuestions[pos];
    if (!q || !q.id || !window.CloudCramSrs || !window.CloudCramSrs.recordResult) return;
    var opts = { examMode: false, reviewFlag: !!q._srsReview };
    var previewCleared = false;
    if (
      isCorrect &&
      window.CloudCramSrs.previewDueCorrectReview &&
      window.CloudCramSrs.previewDueCorrectReview(QUIZ_ID, q.id, isCorrect, opts)
    ) {
      srsSessionCleared++;
      previewCleared = true;
    }
    window.CloudCramSrs.recordResult(QUIZ_ID, q.id, isCorrect, opts).catch(function () {
      if (previewCleared && srsSessionCleared > 0) srsSessionCleared--;
      var rs = document.getElementById('results-screen');
      if (rs && !rs.classList.contains('hidden')) updateSrsResultsLine();
      if (window.CloudCramSrs.markQuotaNoticePending) window.CloudCramSrs.markQuotaNoticePending();
      if (window.CloudCramSrs.renderQuotaNotice) window.CloudCramSrs.renderQuotaNotice();
    });
  }

  function updateSrsResultsLine() {
    if (selectedMode === 'exam') return;
    var msgEl = document.getElementById('result-msg');
    if (!msgEl || !window.CloudCramSrs || !window.CloudCramSrs.formatResultsLine) return;
    var line = window.CloudCramSrs.formatResultsLine(srsSessionCleared, QUIZ_ID);
    var el = document.getElementById('srs-results-line');
    if (!line) {
      if (el) el.remove();
      return;
    }
    if (!el) {
      msgEl.appendChild(document.createElement('br'));
      el = document.createElement('span');
      el.id = 'srs-results-line';
      msgEl.appendChild(el);
    }
    el.textContent = line;
  }

  function isExamSession() {
    return selectedMode === 'exam';
  }

  function stripReviewUrlParam() {
    if (typeof window === 'undefined' || !window.history || !window.history.replaceState) return;
    try {
      var url = new URL(window.location.href);
      if (!url.searchParams.has('review')) return;
      url.searchParams.delete('review');
      var qs = url.searchParams.toString();
      window.history.replaceState(null, '', url.pathname + (qs ? '?' + qs : '') + url.hash);
    } catch (eStrip) {}
  }

  function consumeReviewOnlyUrlMode() {
    reviewOnlyFromUrl = false;
    stripReviewUrlParam();
  }

  function showReviewCaughtUpPanel() {
    var startScreen = document.getElementById('start-screen');
    if (!startScreen) return;
    var errPanel = document.getElementById('srs-review-load-error-panel');
    if (errPanel) errPanel.classList.add('hidden');
    var panel = document.getElementById('srs-review-caught-up-panel');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'srs-review-caught-up-panel';
      panel.className = 'srs-review-caught-up-panel';
      panel.setAttribute('role', 'status');
      startScreen.appendChild(panel);
    }
    panel.textContent = '';
    var label =
      window.CloudCramSrs && window.CloudCramSrs.getNextReviewDayLabel
        ? window.CloudCramSrs.getNextReviewDayLabel(QUIZ_ID)
        : '';
    var line = document.createElement('p');
    line.className = 'srs-review-caught-up-text';
    line.appendChild(
      document.createTextNode(
        label ? 'All caught up. Next review: ' + label : 'All caught up.'
      )
    );
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'srs-practice-anyway-btn';
    btn.appendChild(document.createTextNode('Practice anyway'));
    btn.addEventListener('click', function () {
      reviewOnlyFromUrl = false;
      panel.classList.add('hidden');
      var built = document.getElementById('srs-review-caught-up-panel');
      if (built) built.classList.add('hidden');
      startQuiz();
    });
    panel.appendChild(line);
    panel.appendChild(btn);
    panel.classList.remove('hidden');
  }

  function reviewFetchErrorMessage() {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return "You're offline, so reviews can't load right now.";
    }
    return "Couldn't load your reviews. Check your connection and try again.";
  }

  function shouldTreatReviewSessionAsLoadFailure(bankIds) {
    if (!reviewOnlyFromUrl || isExamSession()) return false;
    if (!window.CloudCramSrs) return false;
    if (window.CloudCramSrs.hadRetiredFetchFailure && window.CloudCramSrs.hadRetiredFetchFailure()) {
      return true;
    }
    if (
      window.CloudCramSrs.reviewQueueBlockedByRetiredMap &&
      window.CloudCramSrs.reviewQueueBlockedByRetiredMap(QUIZ_ID, bankIds)
    ) {
      return true;
    }
    return false;
  }

  function showReviewLoadErrorPanel() {
    var startScreen = document.getElementById('start-screen');
    if (!startScreen) return;
    var caught = document.getElementById('srs-review-caught-up-panel');
    if (caught) caught.classList.add('hidden');
    var panel = document.getElementById('srs-review-load-error-panel');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'srs-review-load-error-panel';
      panel.className = 'srs-review-load-error-panel';
      panel.setAttribute('role', 'status');
      startScreen.appendChild(panel);
    }
    panel.textContent = '';
    var line = document.createElement('p');
    line.className = 'srs-review-load-error-text';
    line.appendChild(document.createTextNode(reviewFetchErrorMessage()));
    var actions = document.createElement('div');
    actions.className = 'srs-review-load-error-actions';
    var retryBtn = document.createElement('button');
    retryBtn.type = 'button';
    retryBtn.className = 'srs-review-retry-btn';
    retryBtn.appendChild(document.createTextNode('Try again'));
    var REVIEW_RETRY_COOLDOWN_MS = 2000;
    var REVIEW_RETRY_MAX_ATTEMPTS = 8;
    var reviewRetryInFlight = false;
    var reviewRetryAttempts = 0;
    var reviewRetryCooldownUntil = 0;
    var reviewRetryCooldownTimer = null;
    var reviewRetryMaxMessage =
      "Reviews still aren't loading after several tries. You can wait and reload the page later, or practice without reviews now.";

    function clearReviewRetryCooldownTimer() {
      if (reviewRetryCooldownTimer) {
        clearTimeout(reviewRetryCooldownTimer);
        reviewRetryCooldownTimer = null;
      }
    }

    function setReviewRetryAriaDisabled(disabled) {
      if (disabled) retryBtn.setAttribute('aria-disabled', 'true');
      else retryBtn.removeAttribute('aria-disabled');
    }

    function startReviewRetryCooldown() {
      reviewRetryCooldownUntil = Date.now() + REVIEW_RETRY_COOLDOWN_MS;
      setReviewRetryAriaDisabled(true);
      clearReviewRetryCooldownTimer();
      reviewRetryCooldownTimer = setTimeout(function () {
        reviewRetryCooldownTimer = null;
        if (!reviewRetryInFlight && reviewRetryAttempts < REVIEW_RETRY_MAX_ATTEMPTS) {
          setReviewRetryAriaDisabled(false);
        }
      }, REVIEW_RETRY_COOLDOWN_MS);
    }

    function onReviewRetryFailed() {
      reviewRetryAttempts++;
      line.textContent = reviewFetchErrorMessage();
      retryBtn.focus();
      if (reviewRetryAttempts >= REVIEW_RETRY_MAX_ATTEMPTS) {
        line.textContent = reviewRetryMaxMessage;
        retryBtn.classList.add('hidden');
        clearReviewRetryCooldownTimer();
        setReviewRetryAriaDisabled(false);
        return;
      }
      startReviewRetryCooldown();
    }

    retryBtn.addEventListener('click', function () {
      var now = Date.now();
      if (reviewRetryInFlight || now < reviewRetryCooldownUntil) {
        retryBtn.focus();
        return;
      }
      if (reviewRetryAttempts >= REVIEW_RETRY_MAX_ATTEMPTS || retryBtn.classList.contains('hidden')) {
        return;
      }
      if (!window.CloudCramSrs || !window.CloudCramSrs.retryRetiredFetch) {
        window.location.reload();
        return;
      }
      reviewRetryInFlight = true;
      setReviewRetryAriaDisabled(true);
      window.CloudCramSrs.retryRetiredFetch()
        .then(function (ok) {
          reviewRetryInFlight = false;
          if (!ok) {
            onReviewRetryFailed();
            return;
          }
          clearReviewRetryCooldownTimer();
          setReviewRetryAriaDisabled(false);
          panel.classList.add('hidden');
          var startBtnOk = document.getElementById('start-btn');
          if (startBtnOk) startBtnOk.classList.remove('hidden');
          if (reviewOnlyFromUrl && !isExamSession()) startQuiz();
        })
        .catch(function () {
          reviewRetryInFlight = false;
          onReviewRetryFailed();
        });
    });
    var practiceBtn = document.createElement('button');
    practiceBtn.type = 'button';
    practiceBtn.className = 'srs-practice-anyway-btn srs-review-practice-secondary';
    practiceBtn.appendChild(document.createTextNode('Practice anyway'));
    practiceBtn.addEventListener('click', function () {
      reviewOnlyFromUrl = false;
      panel.classList.add('hidden');
      var startBtnHide = document.getElementById('start-btn');
      if (startBtnHide) startBtnHide.classList.remove('hidden');
      startQuiz();
    });
    actions.appendChild(retryBtn);
    actions.appendChild(practiceBtn);
    panel.appendChild(line);
    panel.appendChild(actions);
    panel.classList.remove('hidden');
    var startBtn = document.getElementById('start-btn');
    if (startBtn) startBtn.classList.add('hidden');
  }

  function bankIdList(bank) {
    var ids = [];
    (bank || []).forEach(function (q) {
      if (q && q.id) ids.push(q.id);
    });
    return ids;
  }

  function injectSrsIntoSession(filtered, n, profile) {
    var base = weightedSample(filtered, n, profile);
    if (isExamSession() || !window.CloudCramSrs || !window.CloudCramSrs.pickMixedReviewIds) {
      return base;
    }
    var reviewIds = window.CloudCramSrs.pickMixedReviewIds(QUIZ_ID, bankIdList(filtered), n);
    if (!reviewIds.length) return base;
    var byId = Object.create(null);
    filtered.forEach(function (q) {
      if (q && q.id) byId[q.id] = q;
    });
    var mixed = [];
    reviewIds.forEach(function (id) {
      if (byId[id]) {
        var copy = Object.assign({}, byId[id]);
        copy._srsReview = true;
        mixed.push(copy);
      }
    });
    if (!mixed.length) return base;
    var cap = Math.floor(n * 0.3);
    if (mixed.length > cap) mixed = mixed.slice(0, cap);
    var restN = Math.max(0, n - mixed.length);
    var restPool = filtered.filter(function (q) {
      return !q.id || reviewIds.indexOf(q.id) === -1;
    });
    var rest = restN > 0 ? weightedSample(restPool, restN, profile) : [];
    var combined = mixed.concat(rest);
    ensureSrsNotLast(combined);
    return combined;
  }

  /** TODO(#75): refine when #69 ends-on-correct rule is wired — keep non-review last when possible. */
  function ensureSrsNotLast(questions) {
    if (questions.length < 2) return;
    var last = questions[questions.length - 1];
    if (!last || !last._srsReview) return;
    for (var i = questions.length - 2; i >= 0; i--) {
      if (!questions[i]._srsReview) {
        var tmp = questions[i];
        questions[i] = last;
        questions[questions.length - 1] = tmp;
        return;
      }
    }
  }

  function getCaseStudy(csId) {
    return csId && caseStudies[csId] ? caseStudies[csId] : null;
  }

  function ensureCaseStudyLayout() {
    var quizArea = document.getElementById('quiz-area');
    if (!quizArea || caseStudyLayoutEl) return;
    var card = quizArea.querySelector('.question-card');
    if (!card) return;
    var wrap = document.createElement('div');
    wrap.id = 'case-study-layout';
    wrap.className = 'case-study-layout case-study-layout--solo';
    var panel = document.createElement('aside');
    panel.id = 'case-study-panel';
    panel.className = 'case-study-panel';
    panel.setAttribute('aria-label', 'Case study reference');
    var panelInner = document.createElement('div');
    panelInner.id = 'case-study-panel-inner';
    panelInner.className = 'case-study-panel-inner';
    panel.appendChild(panelInner);
    var main = document.createElement('div');
    main.className = 'case-study-quiz-main';
    card.parentNode.insertBefore(wrap, card);
    wrap.appendChild(panel);
    wrap.appendChild(main);
    main.appendChild(card);
    var navRow = quizArea.querySelector('.nav-row');
    if (navRow) main.appendChild(navRow);
    caseStudyLayoutEl = wrap;
    caseStudyPanelEl = panelInner;
  }

  function renderCaseStudyPanel(csId) {
    ensureCaseStudyLayout();
    var cs = getCaseStudy(csId);
    var container = document.querySelector('.container');
    /* Only hide the reference panel when there is no case study — never hide the whole
       layout or quiz content (question card lives inside case-study-quiz-main). */
    if (caseStudyLayoutEl) {
      caseStudyLayoutEl.classList.remove('hidden');
      caseStudyLayoutEl.classList.toggle('case-study-layout--solo', !cs);
    }
    var panelWrap = caseStudyLayoutEl && caseStudyLayoutEl.querySelector('.case-study-panel');
    if (panelWrap) panelWrap.classList.toggle('hidden', !cs);
    if (container) container.classList.toggle('case-study-active', !!cs);
    if (!cs || !caseStudyPanelEl) return;
    caseStudyPanelEl.textContent = '';
    var title = document.createElement('h3');
    title.className = 'case-study-title';
    title.textContent = cs.title || cs.shortName || csId;
    caseStudyPanelEl.appendChild(title);
    var note = document.createElement('p');
    note.className = 'case-study-note';
    note.textContent = (cs && cs.panelNote) || CASE_STUDY_PANEL_NOTE;
    caseStudyPanelEl.appendChild(note);
    (cs.sections || []).forEach(function (sec) {
      var h = document.createElement('h4');
      h.className = 'case-study-heading';
      h.textContent = sec.heading || '';
      caseStudyPanelEl.appendChild(h);
      var p = document.createElement('p');
      p.className = 'case-study-body';
      p.textContent = sec.body || '';
      caseStudyPanelEl.appendChild(p);
    });
  }

  function scenarioQuestionLead(q) {
    var cs = getCaseStudy(q.caseStudyId);
    if (cs && cs.questionLead) return cs.questionLead;
    var name = (cs && cs.shortName) || q.caseStudyId || 'case study';
    return CASE_STUDY_QUESTION_PREFIX.replace(/\{name\}/g, name);
  }

  function renderCaseStudyStartScreen() {
    var container = document.getElementById('case-study-exams');
    if (!container || !caseStudies || !Object.keys(caseStudies).length) return;
    if (container.querySelector('[data-case-study]')) return;
    if (!container.querySelector('h3')) {
      var h3 = document.createElement('h3');
      h3.textContent = container.getAttribute('data-heading') || 'Case study mini-exams';
      container.appendChild(h3);
    }
    var intro = container.getAttribute('data-intro');
    if (intro && !container.querySelector('.case-study-exams-intro')) {
      var introP = document.createElement('p');
      introP.className = 'case-study-exams-intro';
      introP.style.fontSize = '0.85rem';
      introP.style.color = 'var(--text-muted)';
      introP.style.marginBottom = '0.75rem';
      introP.textContent = intro;
      container.appendChild(introP);
    }
    Object.keys(caseStudies).forEach(function (id) {
      var cs = caseStudies[id];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'case-study-exam-btn';
      btn.setAttribute('data-case-study', id);
      var label = document.createElement('span');
      label.className = 'label';
      label.textContent = cs.examLabel || (cs.title + ' case exam');
      btn.appendChild(label);
      if (cs.examDesc) {
        var desc = document.createElement('span');
        desc.className = 'desc';
        desc.textContent = cs.examDesc;
        btn.appendChild(desc);
      }
      container.appendChild(btn);
    });
  }

  function filterQuestionBank(topicFilter, caseStudyId) {
    return questionBank.filter(function (q) {
      if (caseStudyId) return q.caseStudyId === caseStudyId;
      if (topicFilter) return (q.topic || '') === topicFilter;
      if (selectedMode === 'comparison') return q.mode === 'comparison';
      if (selectedMode === 'exam') return q.mode === 'exam';
      if (selectedMode === 'scenario') return !!q.caseStudyId;
      return true;
    });
  }

  function startCaseStudyQuiz(caseStudyId) {
    if (!getCaseStudy(caseStudyId)) {
      console.warn('[QuizEngine] unknown caseStudyId', caseStudyId);
      return;
    }
    activeCaseStudyId = caseStudyId;
    lastCaseStudyId = caseStudyId;
    selectedMode = 'scenario';
    document.querySelectorAll('.mode-btn').forEach(function (b) { b.classList.remove('selected'); });
    var scenarioBtn = document.querySelector('[data-mode="scenario"]');
    if (scenarioBtn) scenarioBtn.classList.add('selected');
    startQuizInternal(null, caseStudyId);
  }

  function startQuiz(topicFilter) {
    activeCaseStudyId = null;
    lastCaseStudyId = null;
    startQuizInternal(topicFilter, null);
  }

  function startQuizInternal(topicFilter, caseStudyId) {
    srsSessionCleared = 0;
    console.log('[QuizEngine] startQuizInternal', topicFilter ? 'topic=' + topicFilter : '', caseStudyId ? 'case=' + caseStudyId : '');
    var limitEl = document.getElementById('session-time-limit');
    var customEl = document.getElementById('session-time-custom');
    var minutes = (customEl && customEl.value && parseInt(customEl.value, 10)) || (limitEl ? parseInt(limitEl.value, 10) : 0) || 0;
    if (window.SessionStreak) window.SessionStreak.setTimeLimit(minutes);
    var filtered = filterQuestionBank(topicFilter, caseStudyId);
    var profile = getProfile();
    var n;
    if (caseStudyId) {
      n = Math.min(CASE_STUDY_EXAM_QUESTIONS || filtered.length, filtered.length);
      sessionQuestions = filtered.slice(0, n);
    } else {
      n = (selectedMode === 'exam' && EXAM_MODE_QUESTIONS)
        ? Math.min(EXAM_MODE_QUESTIONS, filtered.length)
        : Math.min(QUESTIONS_PER_QUIZ, filtered.length);
      var planPayload = null;
      if (typeof window !== 'undefined' && window.location && window.CloudCramDailyPlanLaunch) {
        try {
          var planParams = new URLSearchParams(window.location.search);
          if (planParams.get('mode') === 'plan') {
            planPayload = window.CloudCramDailyPlanLaunch.peek(QUIZ_ID);
          }
        } catch (ePlanUrl) {}
      }
      if (
        planPayload &&
        window.CloudCramDailyPlanSession &&
        window.CloudCramDailyPlanSession.build
      ) {
        var planBuilt = window.CloudCramDailyPlanSession.build(filtered, QUIZ_ID, planPayload);
        sessionQuestions = planBuilt.questions || [];
        n = sessionQuestions.length;
        if (window.CloudCramDailyPlanLaunch && window.CloudCramDailyPlanLaunch.clear) {
          window.CloudCramDailyPlanLaunch.clear();
        }
      } else if (isExamSession()) {
        sessionQuestions = shuffle(filtered).slice(0, n);
      } else if (reviewOnlyFromUrl && !isExamSession() && window.CloudCramSrs && window.CloudCramSrs.buildReviewOnlySession) {
        var built = window.CloudCramSrs.buildReviewOnlySession(filtered, QUIZ_ID, {});
        sessionQuestions = built.questions || [];
        if (built.capped && window.alert) {
          /* no modal during quiz — caption on start screen only */
        }
      } else {
        sessionQuestions = injectSrsIntoSession(filtered, n, profile);
      }
    }
    sessionQuestions.forEach(prepareQuestionShuffle);
    sessionBaseQuestionCount = sessionQuestions.length;
    if (sessionQuestions.length === 0) {
      console.warn('[QuizEngine] no questions for this mode/filter');
      if (reviewOnlyFromUrl && !isExamSession()) {
        if (shouldTreatReviewSessionAsLoadFailure(bankIdList(filtered))) {
          showReviewLoadErrorPanel();
          return;
        }
        showReviewCaughtUpPanel();
        return;
      }
      var modeName = selectedMode === 'comparison' ? 'Comparison'
        : selectedMode === 'exam' ? 'Exam'
        : selectedMode === 'scenario' ? 'Case studies'
        : 'this mode';
      window.alert('No questions available for ' + modeName + '. Try Mixed mode or reload the page.');
      return;
    }
    currentIndex = 0;
    score = 0;
    answered = [];
    quizSessionId = newQuizSessionId();
    sessionXpTotal = 0;
    finishStrongOffered = false;
    var fsLabel = document.getElementById('finish-strong-label');
    if (fsLabel) fsLabel.remove();
    if (window.CloudCramReadinessHub && window.CloudCramReadinessHub.computeQuizReadiness) {
      var rs = window.CloudCramReadinessHub.computeQuizReadiness(QUIZ_ID);
      readinessPctStart =
        window.CloudCramReadinessHub.formatReadinessPct(rs);
    } else {
      readinessPctStart = null;
    }
    if (window.CloudCramGame && window.CloudCramGame.getSnapshot) {
      totalXpAtSessionStart = window.CloudCramGame.getSnapshot().totalXp;
    } else {
      totalXpAtSessionStart = 0;
    }
    updateFocusHint();
    var caughtPanel = document.getElementById('srs-review-caught-up-panel');
    if (caughtPanel) caughtPanel.classList.add('hidden');
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('results-screen').classList.add('hidden');
    document.getElementById('quiz-area').classList.remove('hidden');
    if (window.CloudCramBadges && window.CloudCramBadges.dismissAllToasts) {
      window.CloudCramBadges.dismissAllToasts();
    }
    document.getElementById('q-total').textContent = sessionQuestions.length;
    var srsLbl = document.getElementById('srs-session-label');
    if (!isExamSession() && reviewOnlyFromUrl) {
      if (!srsLbl) {
        srsLbl = document.createElement('span');
        srsLbl.id = 'srs-session-label';
        srsLbl.className = 'srs-session-label';
        var statsForLbl = document.querySelector('#quiz-area .stats');
        if (statsForLbl) statsForLbl.appendChild(srsLbl);
      }
      srsLbl.textContent = ' • Review';
    } else if (srsLbl) srsLbl.remove();
    consumeReviewOnlyUrlMode();
    var statsEl = document.querySelector('#quiz-area .stats');
    if (statsEl) {
      var csLabel = caseStudyId && getCaseStudy(caseStudyId);
      var existing = document.getElementById('case-study-session-label');
      if (csLabel) {
        if (!existing) {
          existing = document.createElement('span');
          existing.id = 'case-study-session-label';
          statsEl.appendChild(existing);
        }
        existing.textContent = ' • ' + (csLabel.shortName || csLabel.title);
      } else if (existing) existing.remove();
    }
    renderCaseStudyPanel(caseStudyId || (sessionQuestions[0] && sessionQuestions[0].caseStudyId));
    var navRow = document.querySelector('#quiz-area .nav-row');
    var exitBtn = document.getElementById('exit-quiz-btn');
    if (navRow && !exitBtn) {
      exitBtn = document.createElement('button');
      exitBtn.type = 'button';
      exitBtn.id = 'exit-quiz-btn';
      exitBtn.className = 'secondary';
      exitBtn.textContent = 'Exit Quiz';
      exitBtn.addEventListener('click', exitQuiz);
      navRow.insertBefore(exitBtn, navRow.firstChild);
    }
    setQuizSessionActive(true);
    renderQuestion();
  }

  function orderMatches(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }

  function matchMatches(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) {
      if (parseInt(a[i], 10) !== parseInt(b[i], 10)) return false;
    }
    return true;
  }

  function sameSortedIndices(a, b) {
    if (a === b) return true;
    if (!a || !b || a.length !== b.length) return false;
    var sa = a.slice().sort(function (x, y) { return x - y; });
    var sb = b.slice().sort(function (x, y) { return x - y; });
    for (var i = 0; i < sa.length; i++) if (sa[i] !== sb[i]) return false;
    return true;
  }

  function prepareQuestionShuffle(q) {
    if (q.type === 'order') {
      var indices = q.options.map(function (_, i) { return i; });
      q._initialOrder = shuffle(indices.slice());
      return;
    }
    if (q.type === 'match') {
      delete q._matchDraft;
      var mleft = q.matchLeft || [];
      var rightPairs = (q.options || []).map(function (text, i) { return { text: text, i: i }; });
      var mshuffled = shuffle(rightPairs);
      q._shuffledOptions = mshuffled.map(function (p) { return p.text; });
      q._correctDisplayMatch = (q.correctMatch || []).map(function (origRight) {
        for (var mdi = 0; mdi < mshuffled.length; mdi++) {
          if (mshuffled[mdi].i === origRight) return mdi;
        }
        return -1;
      });
      delete q._correctDisplayIndex;
      delete q._correctDisplayIndices;
      return;
    }
    if (q.type === 'tf') {
      q._shuffledOptions = ['True', 'False'];
      q._correctDisplayIndex = (q.correct === true || q.correct === 'true') ? 0 : 1;
      delete q._correctDisplayIndices;
      return;
    }
    if (q.type === 'multi') {
      var correctOrig = Array.isArray(q.correct) ? q.correct.slice() : [];
      var pairs = q.options.map(function (text, i) { return { text: text, i: i }; });
      var shuffledPairs = shuffle(pairs);
      q._shuffledOptions = shuffledPairs.map(function (p) { return p.text; });
      q._correctDisplayIndices = [];
      for (var di = 0; di < shuffledPairs.length; di++) {
        if (correctOrig.indexOf(shuffledPairs[di].i) !== -1) q._correctDisplayIndices.push(di);
      }
      q._correctDisplayIndices.sort(function (a, b) { return a - b; });
      delete q._correctDisplayIndex;
      return;
    }
    var shuffled = shuffle(q.options.slice());
    q._shuffledOptions = shuffled;
    q._correctDisplayIndex = shuffled.indexOf(q.options[q.correct]);
    delete q._correctDisplayIndices;
  }

  function renderQuestion() {
    var q = sessionQuestions[currentIndex];
    if (!q) {
      console.error('[QuizEngine] missing question at index', currentIndex);
      return;
    }
    document.getElementById('q-num').textContent = currentIndex + 1;
    var qNumEl = document.getElementById('q-num');
    var reviewMark = document.getElementById('srs-review-q-label');
    if (q._srsReview && !isExamSession()) {
      if (!reviewMark && qNumEl && qNumEl.parentNode) {
        reviewMark = document.createElement('span');
        reviewMark.id = 'srs-review-q-label';
        reviewMark.className = 'srs-review-q-label';
        reviewMark.setAttribute('aria-label', 'Review question');
        qNumEl.parentNode.insertBefore(reviewMark, qNumEl.nextSibling);
      }
      if (reviewMark) {
        reviewMark.textContent = ' Review';
        reviewMark.classList.remove('hidden');
      }
    } else if (reviewMark) {
      reviewMark.textContent = '';
      reviewMark.classList.add('hidden');
    }
    document.getElementById('score-display').textContent = score;
    if (q.caseStudyId) renderCaseStudyPanel(q.caseStudyId);
    var qText = q.caseStudyId ? scenarioQuestionLead(q) + q.q : q.q;
    var qEl = document.getElementById('question-text');
    renderRichText(qEl, qText);
    qEl.classList.toggle('case-study-question', !!q.caseStudyId);
    var opts = document.getElementById('options');
    opts.innerHTML = '';
    opts.classList.remove('order-options', 'match-options');
    var fb = document.getElementById('feedback');
    fb.classList.add('hidden');
    fb.className = 'feedback hidden';

    if (q.type === 'match') {
      var mleft = q.matchLeft || [];
      var mrights = q._shuffledOptions || q.options || [];
      var mcorr = q._correctDisplayMatch || q.correctMatch || [];
      if (!mleft.length || mleft.length !== mrights.length) {
        var errEl = document.createElement('p');
        errEl.className = 'match-hint';
        errEl.textContent = 'This matching item is misconfigured (missing prompts or choices).';
        opts.appendChild(errEl);
        return;
      }
      var isMatchCorrect =
        answered[currentIndex] !== undefined && matchMatches(answered[currentIndex], mcorr);
      opts.classList.add('match-options');
      var mh = document.createElement('div');
      mh.className = 'match-hint';
      mh.textContent = 'Match each item on the left to the best choice on the right.';
      opts.appendChild(mh);
      mleft.forEach(function (leftText, rowIdx) {
        var row = document.createElement('div');
        row.className = 'match-row';
        var lbl = document.createElement('span');
        lbl.className = 'match-left';
        lbl.textContent = leftText;
        var sel = document.createElement('select');
        sel.className = 'match-select';
        sel.setAttribute('aria-label', 'Match for ' + leftText);
        var blankClone = document.createElement('option');
        blankClone.value = '';
        blankClone.textContent = 'Select match\u2026';
        sel.appendChild(blankClone);
        mrights.forEach(function (rt, di) {
          var opt = document.createElement('option');
          opt.value = String(di);
          opt.textContent = rt;
          sel.appendChild(opt);
        });
        if (answered[currentIndex] !== undefined) {
          sel.disabled = true;
          var chosen = answered[currentIndex][rowIdx];
          sel.value = chosen != null ? String(chosen) : '';
          var rowOk = parseInt(chosen, 10) === mcorr[rowIdx];
          row.classList.add(rowOk ? 'correct' : 'wrong');
        } else {
          if (q._matchDraft && q._matchDraft[rowIdx] != null && q._matchDraft[rowIdx] !== undefined) {
            sel.value = String(q._matchDraft[rowIdx]);
          }
          sel.addEventListener('change', function () {
            updateMatchDraft(currentIndex, q, opts);
          });
        }
        row.appendChild(lbl);
        row.appendChild(sel);
        opts.appendChild(row);
      });
      if (answered[currentIndex] === undefined) {
        var mcheckWrap = document.createElement('div');
        mcheckWrap.className = 'match-check-wrap';
        var mcheckBtn = document.createElement('button');
        mcheckBtn.type = 'button';
        mcheckBtn.className = 'match-check-btn';
        mcheckBtn.textContent = 'Check matches';
        mcheckBtn.disabled = true;
        mcheckBtn.addEventListener('click', function () { submitMatch(currentIndex, q); });
        mcheckWrap.appendChild(mcheckBtn);
        opts.appendChild(mcheckWrap);
        q._matchCheckBtn = mcheckBtn;
        if (q._matchDraft) {
          updateMatchDraft(currentIndex, q, opts);
        }
      }
      if (answered[currentIndex] !== undefined) {
        fb.classList.remove('hidden');
        fb.className = 'feedback ' + (isMatchCorrect ? 'correct-msg' : 'wrong-msg');
        setFeedbackContent(fb, isMatchCorrect, q.explain);
      }
    } else if (q.type === 'order') {
      var order = answered[currentIndex] !== undefined ? answered[currentIndex] : (q._initialOrder || q.options.map(function (_, i) { return i; }));
      var isOrderCorrect = answered[currentIndex] !== undefined && orderMatches(answered[currentIndex], q.correctOrder);
      opts.classList.add('order-options');
      order.forEach(function (origIdx, pos) {
        var div = document.createElement('div');
        div.className = 'option order-item';
        div.dataset.originalIndex = origIdx;
        var text = document.createTextNode(q.options[origIdx]);
        var upBtn = document.createElement('button');
        upBtn.type = 'button';
        upBtn.className = 'order-btn order-up';
        upBtn.setAttribute('aria-label', 'Move up');
        upBtn.textContent = '\u2191';
        var downBtn = document.createElement('button');
        downBtn.type = 'button';
        downBtn.className = 'order-btn order-down';
        downBtn.setAttribute('aria-label', 'Move down');
        downBtn.textContent = '\u2193';
        if (answered[currentIndex] !== undefined) {
          upBtn.disabled = true;
          downBtn.disabled = true;
          if (isOrderCorrect) div.classList.add('correct');
          else div.classList.add('wrong');
        } else {
          upBtn.addEventListener('click', function () { moveOrderItem(opts, div, -1); });
          downBtn.addEventListener('click', function () { moveOrderItem(opts, div, 1); });
        }
        var label = document.createElement('span');
        label.className = 'order-label';
        label.appendChild(text);
        div.appendChild(upBtn);
        div.appendChild(downBtn);
        div.appendChild(label);
        opts.appendChild(div);
      });
      if (answered[currentIndex] === undefined) {
        var checkWrap = document.createElement('div');
        checkWrap.className = 'order-check-wrap';
        var checkBtn = document.createElement('button');
        checkBtn.type = 'button';
        checkBtn.className = 'order-check-btn';
        checkBtn.textContent = 'Check order';
        checkBtn.addEventListener('click', function () { submitOrder(currentIndex, q); });
        checkWrap.appendChild(checkBtn);
        opts.appendChild(checkWrap);
      }
      if (answered[currentIndex] !== undefined) {
        fb.classList.remove('hidden');
        fb.className = 'feedback ' + (isOrderCorrect ? 'correct-msg' : 'wrong-msg');
        setFeedbackContent(fb, isOrderCorrect, q.explain);
      }
    } else if (q.type === 'multi') {
      var pickN = (Array.isArray(q.correct) ? q.correct.length : 0) || (q._correctDisplayIndices || []).length;
      var hint = document.createElement('div');
      hint.className = 'multi-hint';
      hint.textContent = 'Select all that apply (' + pickN + ' correct).';
      opts.appendChild(hint);
      var mopts = q._shuffledOptions || q.options;
      var corrDisp = q._correctDisplayIndices || [];
      mopts.forEach(function (opt, i) {
        var div = document.createElement('div');
        div.className = 'option multi-opt';
        renderRichText(div, opt);
        div.dataset.index = i;
        if (answered[currentIndex] !== undefined) {
          var chosen = answered[currentIndex];
          var isSel = chosen.indexOf(i) !== -1;
          var isCorr = corrDisp.indexOf(i) !== -1;
          div.classList.add('disabled');
          if (isCorr && isSel) div.classList.add('correct');
          else if (isCorr && !isSel) div.classList.add('missed-correct');
          else if (!isCorr && isSel) div.classList.add('wrong');
        } else {
          div.addEventListener('click', function () {
            if (answered[currentIndex] !== undefined) return;
            div.classList.toggle('selected');
          });
        }
        opts.appendChild(div);
      });
      if (answered[currentIndex] === undefined) {
        var multiCheckWrap = document.createElement('div');
        multiCheckWrap.className = 'multi-check-wrap';
        var multiCheckBtn = document.createElement('button');
        multiCheckBtn.type = 'button';
        multiCheckBtn.className = 'multi-check-btn';
        multiCheckBtn.textContent = 'Check answer';
        multiCheckBtn.addEventListener('click', function () { submitMulti(currentIndex, q); });
        multiCheckWrap.appendChild(multiCheckBtn);
        opts.appendChild(multiCheckWrap);
      }
      if (answered[currentIndex] !== undefined) {
        var multiCorrect = sameSortedIndices(answered[currentIndex], corrDisp);
        fb.classList.remove('hidden');
        fb.className = 'feedback ' + (multiCorrect ? 'correct-msg' : 'wrong-msg');
        setFeedbackContent(fb, multiCorrect, q.explain);
      }
    } else {
      var optsList = q._shuffledOptions || q.options;
      var correctIdx = q._correctDisplayIndex !== undefined ? q._correctDisplayIndex : q.correct;
      optsList.forEach(function (opt, i) {
        var div = document.createElement('div');
        div.className = 'option';
        renderRichText(div, opt);
        div.dataset.index = i;
        if (answered[currentIndex] !== undefined) {
          div.classList.add('disabled');
          if (i === correctIdx) div.classList.add('correct');
          else if (i === answered[currentIndex]) div.classList.add('wrong');
        } else {
          div.onclick = function () { selectOption(currentIndex, i, q); };
        }
        opts.appendChild(div);
      });
      if (answered[currentIndex] !== undefined) {
        fb.classList.remove('hidden');
        fb.className = 'feedback ' + (answered[currentIndex] === correctIdx ? 'correct-msg' : 'wrong-msg');
        setFeedbackContent(fb, answered[currentIndex] === correctIdx, q.explain);
      }
    }

    document.getElementById('prev-btn').disabled = currentIndex === 0;
  }

  function moveOrderItem(container, item, delta) {
    var items = [].slice.call(container.querySelectorAll('.order-item'));
    var idx = items.indexOf(item);
    if (idx === -1) return;
    var next = idx + delta;
    if (next < 0 || next >= items.length) return;
    if (delta < 0) container.insertBefore(item, items[next]);
    else container.insertBefore(item, items[next].nextSibling);
  }

  function submitOrder(pos, q) {
    if (answered[pos] !== undefined) return;
    var opts = document.getElementById('options');
    var items = opts.querySelectorAll('.order-item');
    var order = [];
    for (var i = 0; i < items.length; i++) {
      order.push(parseInt(items[i].dataset.originalIndex, 10));
    }
    answered[pos] = order;
    var isCorrect = orderMatches(order, q.correctOrder);
    if (isCorrect) score++;
    [].forEach.call(items, function (el) {
      el.classList.add('disabled', isCorrect ? 'correct' : 'wrong');
      var up = el.querySelector('.order-up');
      var down = el.querySelector('.order-down');
      if (up) up.disabled = true;
      if (down) down.disabled = true;
    });
    var checkWrap = opts.querySelector('.order-check-wrap');
    if (checkWrap) checkWrap.remove();
    var fb = document.getElementById('feedback');
    fb.classList.remove('hidden');
    fb.className = 'feedback ' + (isCorrect ? 'correct-msg' : 'wrong-msg');
    setFeedbackContent(fb, isCorrect, q.explain);
    appendSrsFeedback(fb, pos, isCorrect);
    document.getElementById('score-display').textContent = score;
    notifyGameAnswer(pos, isCorrect);
    recordSrsForAnswer(pos, isCorrect);
    maybeOfferFinishStrong(pos, isCorrect);
  }

  function updateMatchDraft(pos, q, optsContainer) {
    var rows = optsContainer.querySelectorAll('.match-row');
    var draft = [];
    var complete = true;
    for (var ri = 0; ri < rows.length; ri++) {
      var sel = rows[ri].querySelector('.match-select');
      if (!sel || sel.value === '') {
        complete = false;
        draft[ri] = undefined;
      } else {
        draft[ri] = parseInt(sel.value, 10);
      }
    }
    q._matchDraft = draft;
    var btn = optsContainer.querySelector('.match-check-btn');
    if (btn) btn.disabled = !complete;
  }

  function submitMatch(pos, q) {
    if (answered[pos] !== undefined) return;
    var mleftLen = (q.matchLeft || []).length;
    if (!mleftLen) return;
    var opts = document.getElementById('options');
    var rows = opts.querySelectorAll('.match-row');
    if (rows.length !== mleftLen) return;
    var picks = [];
    for (var ri = 0; ri < rows.length; ri++) {
      var sel = rows[ri].querySelector('.match-select');
      if (!sel || sel.value === '') return;
      picks.push(parseInt(sel.value, 10));
    }
    if (picks.length !== mleftLen) return;
    answered[pos] = picks;
    delete q._matchDraft;
    var mcorr = q._correctDisplayMatch || q.correctMatch || [];
    var isCorrect = matchMatches(picks, mcorr);
    if (isCorrect) score++;
    rows.forEach(function (row, rowIdx) {
      row.classList.add('disabled');
      var selEl = row.querySelector('.match-select');
      if (selEl) selEl.disabled = true;
      var rowOk = picks[rowIdx] === mcorr[rowIdx];
      row.classList.add(rowOk ? 'correct' : 'wrong');
    });
    var checkWrap = opts.querySelector('.match-check-wrap');
    if (checkWrap) checkWrap.remove();
    var fb = document.getElementById('feedback');
    fb.classList.remove('hidden');
    fb.className = 'feedback ' + (isCorrect ? 'correct-msg' : 'wrong-msg');
    setFeedbackContent(fb, isCorrect, q.explain);
    appendSrsFeedback(fb, pos, isCorrect);
    document.getElementById('score-display').textContent = score;
    notifyGameAnswer(pos, isCorrect);
    recordSrsForAnswer(pos, isCorrect);
    maybeOfferFinishStrong(pos, isCorrect);
  }

  function selectOption(pos, optIdx, q) {
    if (answered[pos] !== undefined) return;
    var correctIdx = q._correctDisplayIndex !== undefined ? q._correctDisplayIndex : q.correct;
    answered[pos] = optIdx;
    if (optIdx === correctIdx) score++;

    document.querySelectorAll('#options .option').forEach(function (o) {
      o.classList.add('disabled');
      o.onclick = null;
      if (parseInt(o.dataset.index, 10) === correctIdx) o.classList.add('correct');
      else if (parseInt(o.dataset.index, 10) === optIdx) o.classList.add('wrong');
    });

    var fb = document.getElementById('feedback');
    fb.classList.remove('hidden');
    fb.className = 'feedback ' + (optIdx === correctIdx ? 'correct-msg' : 'wrong-msg');
    setFeedbackContent(fb, optIdx === correctIdx, q.explain);
    appendSrsFeedback(fb, pos, optIdx === correctIdx);
    document.getElementById('score-display').textContent = score;
    var wasCorrect = optIdx === correctIdx;
    notifyGameAnswer(pos, wasCorrect);
    recordSrsForAnswer(pos, wasCorrect);
    maybeOfferFinishStrong(pos, wasCorrect);
  }

  function submitMulti(pos, q) {
    if (answered[pos] !== undefined) return;
    var optsEl = document.getElementById('options');
    var nodes = optsEl.querySelectorAll('.option.multi-opt');
    var selected = [];
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].classList.contains('selected')) selected.push(parseInt(nodes[i].dataset.index, 10));
    }
    selected.sort(function (a, b) { return a - b; });
    answered[pos] = selected;
    var corrDisp = q._correctDisplayIndices || [];
    var isCorrect = sameSortedIndices(selected, corrDisp);
    if (isCorrect) score++;
    var corrSet = {};
    for (var c = 0; c < corrDisp.length; c++) corrSet[corrDisp[c]] = true;
    for (var j = 0; j < nodes.length; j++) {
      var node = nodes[j];
      var di = parseInt(node.dataset.index, 10);
      var isSel = selected.indexOf(di) !== -1;
      var isCorr = !!corrSet[di];
      node.classList.remove('selected');
      node.classList.add('disabled');
      if (isCorr && isSel) node.classList.add('correct');
      else if (isCorr && !isSel) node.classList.add('missed-correct');
      else if (!isCorr && isSel) node.classList.add('wrong');
    }
    var wrap = optsEl.querySelector('.multi-check-wrap');
    if (wrap) wrap.remove();
    var fb = document.getElementById('feedback');
    fb.classList.remove('hidden');
    fb.className = 'feedback ' + (isCorrect ? 'correct-msg' : 'wrong-msg');
    setFeedbackContent(fb, isCorrect, q.explain);
    appendSrsFeedback(fb, pos, isCorrect);
    document.getElementById('score-display').textContent = score;
    notifyGameAnswer(pos, isCorrect);
    recordSrsForAnswer(pos, isCorrect);
    maybeOfferFinishStrong(pos, isCorrect);
  }

  function pickFinishStrongQuestion() {
    if (!window.CloudCramSrs || !window.CloudCramSrs.loadState) return null;
    var st = window.CloudCramSrs.loadState();
    var mastered = st.mastered || {};
    var keys = Object.keys(mastered).filter(function (k) {
      return k.indexOf(QUIZ_ID + ':') === 0 && mastered[k];
    });
    if (!keys.length) return null;
    var pickKey = keys[Math.floor(Math.random() * keys.length)];
    var rawId = pickKey.split(':').slice(1).join(':');
    for (var i = 0; i < questionBank.length; i++) {
      var qb = questionBank[i];
      if (qb && (qb.id === rawId || questionQid(qb, i) === pickKey)) {
        return Object.assign({}, qb);
      }
    }
    return null;
  }

  function maybeOfferFinishStrong(pos, isCorrect) {
    if (isExamSession() || finishStrongOffered || isCorrect) return;
    if (pos !== sessionQuestions.length - 1) return;
    var extra = pickFinishStrongQuestion();
    if (!extra) return;
    finishStrongOffered = true;
    extra._finishStrong = true;
    prepareQuestionShuffle(extra);
    sessionQuestions.push(extra);
    var totalEl = document.getElementById('q-total');
    if (totalEl) totalEl.textContent = String(sessionQuestions.length);
    var label = document.getElementById('finish-strong-label');
    if (!label) {
      label = document.createElement('p');
      label.id = 'finish-strong-label';
      label.className = 'game-neutral-banner';
      label.textContent = 'One more to finish strong';
      var quizArea = document.getElementById('quiz-area');
      if (quizArea) {
        var stats = quizArea.querySelector('.stats');
        if (stats) stats.appendChild(label);
      }
    }
  }

  function nextQuestion() {
    if (currentIndex < sessionQuestions.length - 1) {
      currentIndex++;
      renderQuestion();
    } else {
      showResults();
    }
  }

  function prevQuestion() {
    if (currentIndex > 0) {
      currentIndex--;
      renderQuestion();
    }
  }

  function exitQuiz() {
    setQuizSessionActive(false);
    activeCaseStudyId = null;
    var container = document.querySelector('.container');
    if (container) container.classList.remove('case-study-active');
    if (caseStudyLayoutEl) caseStudyLayoutEl.classList.add('hidden');
    var label = document.getElementById('case-study-session-label');
    if (label) label.remove();
    document.getElementById('quiz-area').classList.add('hidden');
    document.getElementById('start-screen').classList.remove('hidden');
    document.getElementById('results-screen').classList.add('hidden');
    updateFocusHint();
    syncNarrowStartScreenLayout();
  }

  function countAnswered() {
    var n = 0;
    for (var i = 0; i < answered.length; i++) {
      if (answered[i] !== undefined) n++;
    }
    return n;
  }

  function countAnsweredBase() {
    var limit = sessionBaseQuestionCount || sessionQuestions.length;
    var n = 0;
    for (var i = 0; i < limit; i++) {
      if (answered[i] !== undefined) n++;
    }
    return n;
  }

  function saveSessionToProfile() {
    var attemptId = newSessionAttemptId();
    var stats = buildSessionTopicStats();
    var attempt = {
      id: attemptId,
      topicStats: stats,
      sessionMeta: {
        mode: isExamSession() ? 'exam' : 'practice',
        at: Date.now()
      }
    };
    var examRun = null;
    if (
      isExamSession() &&
      window.CloudCramReadinessHub &&
      window.CloudCramReadinessHub.buildExamRunRecord
    ) {
      examRun = window.CloudCramReadinessHub.buildExamRunRecord(
        QUIZ_ID,
        stats,
        sessionQuestions.length,
        attemptId
      );
    }
    return queueProfileAttemptWrite(attempt, examRun);
  }

  function showResults() {
    setQuizSessionActive(false);
    var total = sessionQuestions.length;
    var baseTotal = sessionBaseQuestionCount || total;
    var answeredBase = countAnsweredBase();
    var finalizePromise = Promise.resolve();
    if (window.CloudCramGame && window.CloudCramGame.finalizeQuizSession && quizSessionId) {
      finalizePromise = window.CloudCramGame.finalizeQuizSession({
        sessionId: quizSessionId,
        totalQuestions: baseTotal,
        answeredCount: answeredBase,
        isExam: isExamSession(),
        examModeQuestions: EXAM_MODE_QUESTIONS,
        scorePercent: total > 0 ? Math.round((score / total) * 100) : 0,
        passingPercent: PASSING_PERCENT
      });
    }
    var profilePromise = saveSessionToProfile();
    function paintResults() {
    document.getElementById('quiz-area').classList.add('hidden');
    var r = document.getElementById('results-screen');
    r.classList.remove('hidden');
    var pct = total > 0 ? Math.round((score / total) * 100) : 0;
    var passed = pct >= PASSING_PERCENT;
    var scoreEl = document.getElementById('final-score');
    scoreEl.textContent = '';
    scoreEl.appendChild(document.createTextNode(score + ' / ' + total + ' (' + pct + '%)'));
    var passFailSpan = document.createElement('span');
    passFailSpan.className = 'result-pass-fail';
    passFailSpan.textContent = ' — ' + (passed ? 'Pass' : 'Fail');
    scoreEl.appendChild(passFailSpan);
    scoreEl.className = 'score ' + (passed ? 'pass' : 'fail');
    var msgEl = document.getElementById('result-msg');
    msgEl.textContent = passed
      ? 'Passing is ' + PASSING_PERCENT + '%. You\'re on track!'
      : 'Aim for ' + PASSING_PERCENT + '%+ on this practice run (internal threshold; the scored AIP-C01 exam uses scaled 750/1000). Review the pattern guide and try again.';
    var progressHost = document.getElementById('game-results-progress');
    if (!progressHost) {
      progressHost = document.createElement('div');
      progressHost.id = 'game-results-progress';
      if (scoreEl && scoreEl.parentNode) {
        scoreEl.parentNode.insertBefore(progressHost, scoreEl);
      }
    }
    if (window.CloudCramGame && window.CloudCramGame.renderResultsSummary) {
      var gs = window.CloudCramGame.getSnapshot();
      var readinessAfter = null;
      if (window.CloudCramReadinessHub && window.CloudCramReadinessHub.computeQuizReadiness) {
        readinessAfter = window.CloudCramReadinessHub.formatReadinessPct(
          window.CloudCramReadinessHub.computeQuizReadiness(QUIZ_ID)
        );
      }
      var xp = window.CloudCramXp;
      var levelUp = xp && totalXpAtSessionStart != null
        ? xp.levelUpSpan(totalXpAtSessionStart, gs.totalXp)
        : null;
      var sessionXpDisplay =
        totalXpAtSessionStart != null ? Math.max(0, gs.totalXp - totalXpAtSessionStart) : sessionXpTotal;
      var estAfter =
        window.CloudCramReadinessHub &&
        window.CloudCramReadinessHub.computeQuizReadiness(QUIZ_ID).estimate;
      window.CloudCramGame.renderResultsSummary(progressHost, {
        readinessBefore: readinessPctStart,
        readinessAfter: readinessAfter,
        readinessEstimate: estAfter,
        sessionXp: sessionXpDisplay,
        goalMet: gs.met,
        answers: gs.answers,
        goal: gs.goal,
        level: gs.level,
        levelInLevel: gs.levelInLevel,
        levelToNext: gs.levelToNext,
        levelUp: levelUp,
        shortSessionHint: gs.shortOnlyStreak >= 3
      });
      if (window.CloudCramReadinessUi && window.CloudCramReadinessUi.renderResultsExtras) {
        window.CloudCramReadinessUi.renderResultsExtras(progressHost, {
          quizId: QUIZ_ID,
          readinessBefore: readinessPctStart,
          readinessAfter: readinessAfter
        });
      }
    }
    updateSrsResultsLine();
    if (
      window.CloudCramReminders &&
      typeof window.CloudCramReminders.onQuizResults === 'function'
    ) {
      window.CloudCramReminders.onQuizResults();
    }
    document.getElementById('copy-toast').classList.add('hidden');
    if (window.CloudCramBadges && window.CloudCramBadges.flushToasts) {
      window.CloudCramBadges.flushToasts('results');
    }
    }
    paintResults();
    Promise.all([finalizePromise, profilePromise]).then(function () {
      paintResults();
      if (window.CloudCramReadinessHub && window.CloudCramReadinessHub.maybeRecordDailySnapshot) {
        window.CloudCramReadinessHub.maybeRecordDailySnapshot(QUIZ_ID);
      }
      Promise.resolve().then(function () {
        if (window.CloudCramGame && window.CloudCramGame.syncWrite && window.CloudCramBadges) {
          window.CloudCramGame.syncWrite(function (st) {
            window.CloudCramBadges.evaluateBadges(st, { silent: true });
            return st;
          });
        }
        if (window.CloudCramBadges && window.CloudCramBadges.flushToasts) {
          window.CloudCramBadges.flushToasts('results');
        }
      });
    });
    if (window.CloudCramSrs && window.CloudCramSrs.flushPendingWrites) {
      window.CloudCramSrs.flushPendingWrites().then(updateSrsResultsLine);
    }
  }

  function getResultsMarkdown() {
    var total = sessionQuestions.length;
    var pct = Math.round((score / total) * 100);
    var missed = sessionQuestions.map(function (q, i) { return { q: q, i: i }; }).filter(function (x) {
      if (answered[x.i] === undefined) return false;
      var qq = x.q;
      if (qq.type === 'order') return !orderMatches(answered[x.i], qq.correctOrder);
      if (qq.type === 'match') {
        return !matchMatches(answered[x.i], qq._correctDisplayMatch || qq.correctMatch);
      }
      if (qq.type === 'multi') return !sameSortedIndices(answered[x.i], qq._correctDisplayIndices || []);
      var cidx = qq._correctDisplayIndex !== undefined ? qq._correctDisplayIndex : qq.correct;
      return answered[x.i] !== cidx;
    });
    var topicCounts = {};
    missed.forEach(function (x) {
      var t = x.q.topic || 'Other';
      topicCounts[t] = (topicCounts[t] || 0) + 1;
    });
    var md = '# ' + resultsTitle + '\n\n';
    md += '**Date:** ' + new Date().toISOString().slice(0, 10) + '\n';
    var modeLabel = selectedMode === 'comparison' ? 'Comparison'
      : selectedMode === 'exam' ? 'Exam'
      : selectedMode === 'scenario' ? 'Case study scenarios'
      : 'Mixed';
    if (activeCaseStudyId && getCaseStudy(activeCaseStudyId)) {
      modeLabel += ' (' + (getCaseStudy(activeCaseStudyId).shortName || activeCaseStudyId) + ')';
    }
    md += '**Mode:** ' + modeLabel + '\n';
    md += '**Score:** ' + score + '/' + total + ' (' + pct + '%)\n';
    md += '**Pass:** ' + (pct >= PASSING_PERCENT ? 'Yes' : 'No') + '\n\n';
    md += '---\n\n';
    md += '## Instructions for AI Refactoring\n\n';
    md += 'Paste this entire block into a Cursor chat and say:\n';
    md += '> "Refactor the quiz based on my mistakes. Add more questions on my weak topics and create a focused retake quiz."\n\n';
    if (Object.keys(topicCounts).length > 0) {
      md += '## Misses by Topic\n\n';
      Object.keys(topicCounts).sort(function (a, b) { return topicCounts[b] - topicCounts[a]; }).forEach(function (t) {
        md += '- **' + t + ':** ' + topicCounts[t] + ' missed\n';
      });
      md += '\n';
    }
    if (missed.length > 0) {
      md += '## Missed Questions (for AI refactoring)\n\n';
      missed.forEach(function (x, i) {
        var q = x.q;
        var sh = q._shuffledOptions || q.options;
        var typeTag =
          q.type === 'order'
            ? ', order'
            : q.type === 'match'
            ? ', match'
            : q.type === 'multi'
            ? ', multi'
            : q.type === 'tf'
            ? ', true/false'
            : '';
        var yourAns =
          q.type === 'order'
            ? (answered[x.i] || []).map(function (idx) { return q.options[idx]; }).join(' \u2192 ')
            : q.type === 'match'
            ? (q.matchLeft || [])
                .map(function (left, row) {
                  var di = answered[x.i] ? answered[x.i][row] : undefined;
                  var rt = sh[di];
                  return left + ' \u2192 ' + (rt != null ? rt : '');
                })
                .join('; ')
            : q.type === 'multi'
            ? (answered[x.i] || []).map(function (di) { return sh[di]; }).join('; ')
            : sh[answered[x.i]];
        var correctAns =
          q.type === 'order'
            ? (q.correctOrder || []).map(function (idx) { return q.options[idx]; }).join(' \u2192 ')
            : q.type === 'match'
            ? (q.matchLeft || [])
                .map(function (left, row) {
                  var cm = q.correctMatch || [];
                  var di = (q._correctDisplayMatch || cm)[row];
                  var fallback =
                    cm[row] != null && q.options && q.options[cm[row]] != null ? q.options[cm[row]] : '';
                  return left + ' \u2192 ' + (sh[di] != null ? sh[di] : fallback);
                })
                .join('; ')
            : q.type === 'multi'
            ? (q._correctDisplayIndices || []).map(function (di) { return sh[di]; }).join('; ')
            : sh[q._correctDisplayIndex !== undefined ? q._correctDisplayIndex : q.correct];
        var csTag = q.caseStudyId ? ', ' + q.caseStudyId : '';
        md += '### ' + (i + 1) + '. [' + (q.topic || 'General') + typeTag + csTag + ']\n';
        md += '**Q:** ' + (q.caseStudyId ? scenarioQuestionLead(q) : '') + q.q + '\n';
        md += '**Your answer:** ' + (yourAns != null ? yourAns : '') + '\n';
        md += '**Correct answer:** ' + (correctAns != null ? correctAns : '') + '\n';
        md += '**Explanation:** ' + q.explain + '\n\n';
      });
    }
    return md;
  }

  function downloadResults() {
    try {
      var md = getResultsMarkdown();
      var blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = downloadFilenamePrefix + '_' + new Date().toISOString().slice(0, 10) + '.md';
      a.rel = 'noopener';
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      /* Revoke after a tick: synchronous revoke breaks downloads in some browsers (e.g. Brave). */
      setTimeout(function () {
        try { URL.revokeObjectURL(url); } catch (e2) {}
      }, 2500);
    } catch (e) {
      console.error('[QuizEngine] downloadResults failed', e);
      try {
        window.alert('Could not download results. Use Copy to Clipboard, or check the browser console.');
      } catch (e3) {}
    }
  }

  function copyResultsToClipboard() {
    var md = getResultsMarkdown();
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      try {
        window.alert('Clipboard API is not available in this context. Try Download Results or use HTTPS.');
      } catch (e) {}
      return;
    }
    navigator.clipboard.writeText(md).then(function () {
      var el = document.getElementById('copy-toast');
      if (el) {
        el.classList.remove('hidden');
        setTimeout(function () { el.classList.add('hidden'); }, 2500);
      }
    }).catch(function (err) {
      console.error('[QuizEngine] copyResultsToClipboard failed', err);
      try {
        window.alert('Could not copy to clipboard (permission or browser policy). Try Download Results.');
      } catch (e) {}
    });
  }

  function parseImportedResults(mdText) {
    var lines = mdText.split('\n');
    var firstLine = (lines[0] || '').toLowerCase();
    if (QUIZ_ID !== 'oci' && firstLine.indexOf('oci foundations') !== -1) return { ok: false, error: 'This file is for OCI quiz. Open the OCI quiz to import it.' };
    if (QUIZ_ID !== 'gcp' && firstLine.indexOf('gcp cloud digital leader') !== -1) return { ok: false, error: 'This file is for GCP quiz. Open the GCP quiz to import it.' };
    if (QUIZ_ID !== 'gcp_ace' && firstLine.indexOf('associate cloud engineer') !== -1) return { ok: false, error: 'This file is for GCP Associate Cloud Engineer quiz. Open that quiz to import it.' };
    if (QUIZ_ID !== 'gcp_pca' && firstLine.indexOf('professional cloud architect') !== -1) return { ok: false, error: 'This file is for GCP Professional Cloud Architect quiz. Open that quiz to import it.' };
    if (QUIZ_ID !== 'ai901' && firstLine.indexOf('ai-901') !== -1) return { ok: false, error: 'This file is for AI-901 quiz. Open the AI-901 quiz to import it.' };
    if (QUIZ_ID !== 'ai901' && firstLine.indexOf('ai-900') !== -1) return { ok: false, error: 'This file is for AI-900 quiz. Open the AI-901 quiz to import it.' };
    if (QUIZ_ID !== 'az900' && (firstLine.indexOf('az-900') !== -1 || (firstLine.indexOf('azure') !== -1 && firstLine.indexOf('ai-900') === -1 && firstLine.indexOf('ai-901') === -1))) return { ok: false, error: 'This file is for AZ-900 quiz. Open the AZ-900 quiz to import it.' };
    if (QUIZ_ID !== 'terraform' && firstLine.indexOf('terraform') !== -1) return { ok: false, error: 'This file is for Terraform quiz. Open the Terraform quiz to import it.' };
    if (QUIZ_ID === 'oci' && firstLine.indexOf('oci') === -1) return { ok: false, error: 'Not an OCI results file.' };
    if (QUIZ_ID === 'terraform' && firstLine.indexOf('terraform') === -1) return { ok: false, error: 'Not a Terraform Associate results file.' };
    var inSection = false;
    var topicMisses = {};
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (line.indexOf('## Misses by Topic') !== -1) {
        inSection = true;
        continue;
      }
      if (inSection && line.indexOf('## ') === 0) break;
      /* Export uses colon inside bold (- **Topic:** N); legacy hand-edits use colon outside (**Topic**: N). */
      var match = line.match(/^\s*-\s*\*\*(.+?):\*\*\s*(\d+)\s+missed/);
      if (!match) match = line.match(/^\s*-\s*\*\*(.+?)\*\*:\s*(\d+)\s+missed/);
      if (inSection && match) {
        var topic = match[1].trim();
        var n = parseInt(match[2], 10);
        topicMisses[topic] = (topicMisses[topic] || 0) + n;
      }
    }
    if (Object.keys(topicMisses).length === 0) return { ok: false, error: 'No "Misses by Topic" section found.' };
    return { ok: true, topicMisses: topicMisses };
  }

  function importResults() {
    var ta = document.getElementById('import-results');
    var mdText = (ta && ta.value || '').trim();
    if (!mdText) {
      showImportToast('Paste results markdown first, or choose a file.', true);
      return;
    }
    var result = parseImportedResults(mdText);
    if (!result.ok) {
      showImportToast(result.error || 'Could not parse results.', true);
      return;
    }
    var importId = newSessionAttemptId();
    if (window.CloudCramStorageMerge && window.CloudCramStorageMerge.saveImportMisses) {
      window.CloudCramStorageMerge.saveImportMisses({
        storageKey: PROFILE_KEY,
        lockName: PROFILE_KEY,
        quizId: QUIZ_ID,
        topicMisses: result.topicMisses,
        importId: importId,
        localStorage: localStorage,
        locks: typeof navigator !== 'undefined' ? navigator.locks : null
      });
    } else {
      var profile = getProfile();
      if (!profile.topicMissesFromImports) profile.topicMissesFromImports = {};
      Object.keys(result.topicMisses).forEach(function (topic) {
        var n = result.topicMisses[topic];
        profile.topicMissesFromImports[topic] = (profile.topicMissesFromImports[topic] || 0) + n;
      });
      saveProfile(profile);
    }
    var top = Object.keys(result.topicMisses).sort(function (a, b) { return result.topicMisses[b] - result.topicMisses[a]; }).slice(0, 3);
    showImportToast('Imported. We\'ll focus more on: ' + top.join(', ') + '.', false);
    if (ta) ta.value = '';
    updateFocusHint();
  }

  function narrowStartLayoutShouldSkip() {
    if (quizSessionActive) {
      return true;
    }
    var quizArea = document.getElementById('quiz-area');
    if (quizArea && !quizArea.classList.contains('hidden')) {
      return true;
    }
    return false;
  }

  function getNarrowStartKeepNodes(start, startBtn) {
    var keep = new Set();
    var back = start.querySelector('.back-home');
    var hint = document.getElementById('focus-hint');
    var mlConceptsBtn = document.getElementById('start-ml-concepts-btn');
    var readinessHost = document.getElementById('readiness-card-host');
    if (back) {
      keep.add(back);
    }
    if (hint) {
      keep.add(hint);
    }
    if (mlConceptsBtn) {
      keep.add(mlConceptsBtn);
    }
    if (readinessHost) {
      keep.add(readinessHost);
    }
    keep.add(startBtn);
    return { keep: keep, back: back, hint: hint, startBtn: startBtn };
  }

  function rememberNarrowStartOriginalOrder(start) {
    if (narrowStartLayoutOriginalChildOrder && narrowStartLayoutOriginalChildOrder.has(start)) {
      return;
    }
    if (start.querySelector('details.start-screen-more')) {
      return;
    }
    var order = Array.prototype.slice.call(start.children);
    if (narrowStartLayoutOriginalChildOrder) {
      narrowStartLayoutOriginalChildOrder.set(start, order);
    } else {
      start._narrowLayoutOriginalOrder = order;
    }
  }

  function getNarrowStartOriginalOrder(start) {
    if (narrowStartLayoutOriginalChildOrder && narrowStartLayoutOriginalChildOrder.has(start)) {
      return narrowStartLayoutOriginalChildOrder.get(start);
    }
    return start._narrowLayoutOriginalOrder || null;
  }

  function restoreNarrowStartOriginalOrder(start) {
    var order = getNarrowStartOriginalOrder(start);
    if (!order || !order.length) {
      return;
    }
    order.forEach(function (node) {
      if (!node || !node.parentNode) {
        return;
      }
      if (start === node.parentNode || start.contains(node)) {
        start.appendChild(node);
      }
    });
  }

  /** Issue #214 / #100: readiness host may be added after order was captured. */
  function noteReadinessHostInNarrowLayout(start, host) {
    if (!start || !host) {
      return;
    }
    var order = getNarrowStartOriginalOrder(start);
    if (!order || !order.length) {
      return;
    }
    for (var i = 0; i < order.length; i++) {
      if (order[i] === host) {
        return;
      }
    }
    var mode = start.querySelector('.mode-selector');
    var insertAt = -1;
    if (mode) {
      var block = mode;
      while (block.parentNode && block.parentNode !== start) {
        block = block.parentNode;
      }
      if (block.parentNode === start) {
        insertAt = order.indexOf(block);
      }
      if (insertAt < 0) {
        insertAt = order.indexOf(mode);
      }
    }
    if (insertAt < 0) {
      order.push(host);
    } else {
      order.splice(insertAt, 0, host);
    }
  }

  function activeElementWithin(node) {
    if (!node || typeof document === 'undefined' || !document.activeElement) {
      return false;
    }
    var active = document.activeElement;
    return node === active || (node.contains && node.contains(active));
  }

  /**
   * Issue #198 / #214: narrow viewports tuck mode/import behind <details>; wide restores
   * exact original child order. Listener toggles on resize without cloning nodes.
   */
  function applyNarrowStartScreenWrap(start) {
    if (!start || start.getAttribute('data-narrow-layout') === '1') {
      return;
    }
    var startBtn = document.getElementById('start-btn');
    if (!startBtn) {
      return;
    }
    if (window.CloudCramReadinessUi && typeof window.CloudCramReadinessUi.ensureStartCardHost === 'function') {
      window.CloudCramReadinessUi.ensureStartCardHost();
    }
    rememberNarrowStartOriginalOrder(start);
    var parts = getNarrowStartKeepNodes(start, startBtn);
    var keep = parts.keep;
    var back = parts.back;
    var hint = parts.hint;
    var details = document.createElement('details');
    details.className = 'start-screen-more';
    var summary = document.createElement('summary');
    summary.appendChild(document.createTextNode('Mode, timing & import'));
    details.appendChild(summary);
    var hideFocusedControl = false;
    var kids = Array.prototype.slice.call(start.children);
    kids.forEach(function (ch) {
      if (keep.has(ch)) {
        return;
      }
      if (activeElementWithin(ch)) {
        hideFocusedControl = true;
      }
      details.appendChild(ch);
    });
    if (details.children.length <= 1) {
      return;
    }
    start.appendChild(details);
    if (back) {
      start.insertBefore(back, start.firstChild);
    }
    if (hint) {
      start.insertBefore(hint, startBtn);
    }
    if (window.CloudCramReadinessUi && typeof window.CloudCramReadinessUi.ensureStartCardHost === 'function') {
      window.CloudCramReadinessUi.ensureStartCardHost();
    }
    start.setAttribute('data-narrow-layout', '1');
    if (hideFocusedControl && typeof summary.focus === 'function') {
      summary.focus();
    }
  }

  function removeNarrowStartScreenWrap(start) {
    if (!start) {
      return;
    }
    var details = start.querySelector('details.start-screen-more');
    if (!details) {
      start.removeAttribute('data-narrow-layout');
      return;
    }
    var active = typeof document !== 'undefined' ? document.activeElement : null;
    var refocusEl = null;
    if (active && details.contains(active) && active.tagName !== 'SUMMARY') {
      refocusEl = active;
    }
    Array.prototype.slice.call(details.children).forEach(function (ch) {
      if (ch.tagName === 'SUMMARY') {
        return;
      }
      start.appendChild(ch);
    });
    details.remove();
    restoreNarrowStartOriginalOrder(start);
    start.removeAttribute('data-narrow-layout');
    if (refocusEl && refocusEl.focus && start.contains(refocusEl)) {
      refocusEl.focus();
    }
  }

  function syncNarrowStartScreenLayout() {
    if (narrowStartLayoutShouldSkip()) {
      return;
    }
    var start = document.getElementById('start-screen');
    if (!start || start.classList.contains('hidden')) {
      return;
    }
    if (typeof window.matchMedia !== 'function') {
      return;
    }
    if (!narrowStartLayoutMql) {
      narrowStartLayoutMql = window.matchMedia('(max-width: 639px)');
    }
    if (narrowStartLayoutMql.matches) {
      applyNarrowStartScreenWrap(start);
    } else {
      removeNarrowStartScreenWrap(start);
    }
  }

  function ensureNarrowStartScreenLayoutListener() {
    if (narrowStartLayoutListenerReady || typeof window.matchMedia !== 'function') {
      return;
    }
    narrowStartLayoutMql = window.matchMedia('(max-width: 639px)');
    var onChange = function () {
      syncNarrowStartScreenLayout();
    };
    if (narrowStartLayoutMql.addEventListener) {
      narrowStartLayoutMql.addEventListener('change', onChange);
    } else if (narrowStartLayoutMql.addListener) {
      narrowStartLayoutMql.addListener(onChange);
    }
    narrowStartLayoutListenerReady = true;
  }

  function installNarrowStartScreenLayout() {
    ensureNarrowStartScreenLayoutListener();
    syncNarrowStartScreenLayout();
  }

  function onImportFile(ev) {
    var f = ev.target.files && ev.target.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      var ta = document.getElementById('import-results');
      if (ta) ta.value = r.result || '';
      importResults();
    };
    r.readAsText(f);
    ev.target.value = '';
  }

  function showImportToast(msg, isError) {
    var el = document.getElementById('import-toast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'import-toast ' + (isError ? 'err' : 'success');
    el.classList.remove('hidden');
    setTimeout(function () { el.classList.add('hidden'); }, 4000);
  }

  function isQuizActive() {
    return quizSessionActive;
  }

  function notifyQuizActivityChange() {
    if (window.CloudCramUpdate && typeof window.CloudCramUpdate.onQuizActivityChange === 'function') {
      window.CloudCramUpdate.onQuizActivityChange();
    }
  }

  function setQuizSessionActive(active) {
    quizSessionActive = active;
    notifyQuizActivityChange();
  }

  window.QuizEngine = {
    renderRichText: renderRichText,
    isQuizActive: isQuizActive,
    noteReadinessHostInNarrowLayout: noteReadinessHostInNarrowLayout,
    run: function (config) {
      console.log('[QuizEngine] run called, config.quizId=', config && config.quizId);
      config = config || {};
      QUIZ_ID = config.quizId || 'quiz';
      PROFILE_KEY = 'study_sessions_profile_' + QUIZ_ID;
      (function scheduleFocusHintOnDomReady() {
        function paintFocusHint() {
          var selectedBtn = document.querySelector('.mode-selector .mode-btn.selected');
          if (selectedBtn) {
            var domMode = selectedBtn.getAttribute('data-mode');
            if (domMode) selectedMode = domMode;
          }
          updateFocusHint();
          if (window.CloudCramReadinessUi && window.CloudCramReadinessUi.paintStartScreen) {
            window.CloudCramReadinessUi.paintStartScreen(QUIZ_ID);
          }
          if (window.CloudCramReadinessHub && window.CloudCramReadinessHub.maybeRecordDailySnapshot) {
            window.CloudCramReadinessHub.maybeRecordDailySnapshot(QUIZ_ID);
          }
        }
        if (typeof document === 'undefined') return;
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', paintFocusHint);
        } else {
          paintFocusHint();
        }
      })();
      questionBank = config.questionBank || [];
      var validIds = Object.create(null);
      questionBank.forEach(function (q) {
        if (q && q.id) validIds[q.id] = true;
      });
      var engineBootstrapped = false;
      var bootStartLoadingUi = !!config.bootStartLoadingUi;
      var engineBootComplete = false;
      var pendingStartWhileBooting = false;
      var bootFailTimer = null;
      var bootLoadingAnnouncer = null;
      var ENGINE_BOOT_FAIL_MS = 15000;
      var startBtnDefaultLabel = 'Start Quiz';

      function ensureBootLoadingAnnouncer() {
        if (bootLoadingAnnouncer || typeof document === 'undefined') return;
        bootLoadingAnnouncer = document.createElement('div');
        bootLoadingAnnouncer.className = 'visually-hidden';
        bootLoadingAnnouncer.setAttribute('aria-live', 'polite');
        bootLoadingAnnouncer.setAttribute('aria-atomic', 'true');
        document.body.appendChild(bootLoadingAnnouncer);
      }

      function setStartButtonLoading(loading) {
        if (!bootStartLoadingUi) return;
        var startBtn = document.getElementById('start-btn');
        if (!startBtn) return;
        if (loading) {
          startBtn.textContent = 'Loading questions\u2026';
          startBtn.setAttribute('aria-busy', 'true');
          startBtn.setAttribute('aria-disabled', 'true');
          startBtn.classList.add('quiz-start-loading');
        } else {
          startBtn.textContent = startBtnDefaultLabel;
          startBtn.removeAttribute('aria-busy');
          startBtn.removeAttribute('aria-disabled');
          startBtn.classList.remove('quiz-start-loading');
          ensureBootLoadingAnnouncer();
          if (bootLoadingAnnouncer) {
            bootLoadingAnnouncer.textContent = startBtnDefaultLabel + ', ready';
          }
        }
      }

      function showStartBootFailurePanel() {
        if (!bootStartLoadingUi || engineBootComplete) return;
        var startBtn = document.getElementById('start-btn');
        if (startBtn) startBtn.classList.add('hidden');
        var panel = document.getElementById('quiz-boot-fail-panel');
        if (!panel) {
          panel = document.createElement('div');
          panel.id = 'quiz-boot-fail-panel';
          panel.className = 'quiz-boot-fail-panel';
          panel.setAttribute('role', 'status');
          var host = startBtn && startBtn.parentNode;
          if (host) host.insertBefore(panel, startBtn.nextSibling);
        }
        panel.textContent = '';
        var msg = document.createElement('p');
        msg.className = 'quiz-boot-fail-text';
        msg.appendChild(
          document.createTextNode("Couldn't load the quiz. Check your connection and try again.")
        );
        var retryBtn = document.createElement('button');
        retryBtn.type = 'button';
        retryBtn.className = 'quiz-boot-retry-btn';
        retryBtn.appendChild(document.createTextNode('Try again'));
        retryBtn.addEventListener('click', function () {
          window.location.reload();
        });
        panel.appendChild(msg);
        panel.appendChild(retryBtn);
        panel.classList.remove('hidden');
      }

      function markEngineBootComplete() {
        engineBootComplete = true;
        if (bootFailTimer) {
          clearTimeout(bootFailTimer);
          bootFailTimer = null;
        }
        if (bootStartLoadingUi) {
          var failPanel = document.getElementById('quiz-boot-fail-panel');
          if (failPanel) failPanel.classList.add('hidden');
          var startBtn = document.getElementById('start-btn');
          if (startBtn) startBtn.classList.remove('hidden');
          setStartButtonLoading(false);
          if (pendingStartWhileBooting) {
            pendingStartWhileBooting = false;
            startQuiz();
          }
        }
      }

      function wireBootAwareStartButton() {
        var startBtn = document.getElementById('start-btn');
        if (!startBtn || startBtn._bootStartWired) return;
        startBtn._bootStartWired = true;
        if (startBtn.textContent) startBtnDefaultLabel = startBtn.textContent.trim();
        if (bootStartLoadingUi) {
          setStartButtonLoading(true);
          bootFailTimer = setTimeout(showStartBootFailurePanel, ENGINE_BOOT_FAIL_MS);
        }
        startBtn.addEventListener('click', function () {
          if (bootStartLoadingUi && !engineBootComplete) {
            pendingStartWhileBooting = true;
            return;
          }
          startQuiz();
        });
      }

      function scheduleBootStartUi() {
        if (!bootStartLoadingUi) return;
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', wireBootAwareStartButton);
        } else {
          wireBootAwareStartButton();
        }
      }
      scheduleBootStartUi();

      var startEngine = function () {
      if (engineBootstrapped) {
        markEngineBootComplete();
        return;
      }
      engineBootstrapped = true;
      QUESTIONS_PER_QUIZ = config.questionsPerQuiz || 40;
      EXAM_MODE_QUESTIONS = config.examModeQuestions;
      PASSING_PERCENT = config.passingPercent != null ? config.passingPercent : 70;
      resultsTitle = config.resultsTitle || (QUIZ_ID + ' Quiz Results');
      downloadFilenamePrefix = config.downloadFilenamePrefix || (QUIZ_ID + '_quiz_results');
      TOPIC_BOOTSTRAP_WEIGHTS = config.topicBootstrapWeights || null;
      caseStudies = config.caseStudies || {};
      CASE_STUDY_EXAM_QUESTIONS = config.caseStudyExamQuestions;
      if (config.caseStudyQuestionPrefix) CASE_STUDY_QUESTION_PREFIX = config.caseStudyQuestionPrefix;
      if (config.caseStudyPanelNote) CASE_STUDY_PANEL_NOTE = config.caseStudyPanelNote;

      reviewOnlyFromUrl = false;
      srsSessionCleared = 0;
      if (typeof window !== 'undefined' && window.location && window.location.search) {
        try {
          var urlParams = new URLSearchParams(window.location.search);
          reviewOnlyFromUrl = urlParams.get('review') === '1';
        } catch (eReview) {}
      }
      if (window.CloudCramSrs && window.CloudCramSrs.resetSessionClearedCounter) {
        window.CloudCramSrs.resetSessionClearedCounter();
      }

      currentIndex = 0;
      score = 0;
      answered = [];
      sessionQuestions = [];
      selectedMode = 'mixed';

      window.startQuiz = startQuiz;
      window.startCaseStudyQuiz = startCaseStudyQuiz;
      window.selectMode = selectMode;
      console.log('[QuizEngine] selectMode assigned to window, typeof=', typeof window.selectMode);
      window.nextQuestion = nextQuestion;
      window.prevQuestion = prevQuestion;
      window.exitQuiz = exitQuiz;
      window.importResults = importResults;
      window.onImportFile = onImportFile;
      window.downloadResults = downloadResults;
      window.copyResultsToClipboard = copyResultsToClipboard;

      /* Wire mode buttons and Start Quiz after DOM is ready (scripts run from head before body exists) */
      function wireStartScreenButtons() {
        try {
        var selectedBtn = document.querySelector('.mode-selector .mode-btn.selected');
        if (selectedBtn) {
          var domMode = selectedBtn.getAttribute('data-mode');
          if (domMode) selectedMode = domMode;
        }
        installNarrowStartScreenLayout();
        updateFocusHint();
        document.querySelectorAll('.mode-selector .mode-btn').forEach(function (btn) {
          var mode = btn.getAttribute('data-mode');
          if (mode) {
            btn.removeAttribute('onclick');
            btn.addEventListener('click', function () { selectMode(mode); });
          }
        });
        var startBtn = document.getElementById('start-btn');
        if (startBtn) {
          startBtn.removeAttribute('onclick');
          if (!startBtn._bootStartWired) {
            startBtn.addEventListener('click', function () { startQuiz(); });
          }
        }
        var startMLConceptsBtn = document.getElementById('start-ml-concepts-btn');
        if (startMLConceptsBtn) {
          startMLConceptsBtn.removeAttribute('onclick');
          startMLConceptsBtn.addEventListener('click', function () { startQuiz('ML Concepts'); });
        }
        var prevBtn = document.getElementById('prev-btn');
        var nextBtn = document.getElementById('next-btn');
        if (prevBtn) {
          prevBtn.removeAttribute('onclick');
          prevBtn.addEventListener('click', prevQuestion);
        }
        if (nextBtn) {
          nextBtn.removeAttribute('onclick');
          nextBtn.addEventListener('click', nextQuestion);
        }
        /* Results + import: inline onclick is blocked by CSP (script-src 'self' without unsafe-inline in _headers). */
        function wireOptional(id, handler) {
          var el = document.getElementById(id);
          if (!el) return;
          el.removeAttribute('onclick');
          el.addEventListener('click', handler);
        }
        wireOptional('quiz-retry-btn', function () {
          if (lastCaseStudyId) startCaseStudyQuiz(lastCaseStudyId);
          else startQuiz();
        });
        wireOptional('quiz-download-results-btn', function () { downloadResults(); });
        wireOptional('quiz-copy-results-btn', function () { copyResultsToClipboard(); });
        wireOptional('import-submit-btn', function () { importResults(); });
        wireOptional('import-choose-file-btn', function () {
          var inp = document.getElementById('import-file');
          if (inp) inp.click();
        });
        var importFileInput = document.getElementById('import-file');
        if (importFileInput) {
          importFileInput.removeAttribute('onchange');
          importFileInput.addEventListener('change', onImportFile);
        }
        renderCaseStudyStartScreen();
        document.querySelectorAll('[data-case-study]').forEach(function (btn) {
          var csId = btn.getAttribute('data-case-study');
          if (!csId) return;
          btn.removeAttribute('onclick');
          btn.addEventListener('click', function () { startCaseStudyQuiz(csId); });
        });
        if (reviewOnlyFromUrl) {
          setTimeout(function () {
            if (reviewOnlyFromUrl && !isExamSession()) startQuiz();
          }, 0);
        }
        } finally {
          markEngineBootComplete();
        }
      }
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', wireStartScreenButtons);
      } else {
        wireStartScreenButtons();
      }
      if (window.BrainDump) window.BrainDump.init({ nextCard: nextQuestion, quizId: QUIZ_ID });
      setTimeout(function () {
        var sel = document.querySelector('.mode-selector');
        var rect = sel ? sel.getBoundingClientRect() : null;
        var centerX = rect ? rect.left + rect.width / 2 : 0;
        var centerY = rect ? rect.top + rect.height / 2 : 0;
        var elementsAtPoint = (rect && centerX > 0 && centerY > 0) ? document.elementsFromPoint(centerX, centerY) : [];
        console.log('[QuizEngine] diagnostic: mode-selector rect=', rect, 'elementsAtPoint=', elementsAtPoint.length, elementsAtPoint.map(function (e) { return e.id || e.className || e.tagName; }));
      }, 500);
      };
      var doPrune = function () {
        if (
          window.CloudCramSrs &&
          window.CloudCramSrs.pruneBankIds &&
          (!window.CloudCramSrs.isRetiredMapReady || window.CloudCramSrs.isRetiredMapReady())
        ) {
          window.CloudCramSrs.pruneBankIds(QUIZ_ID, validIds);
        }
        startEngine();
      };
      var retiredBootSettled = false;
      var RETIRED_BOOT_TIMEOUT_MS = 8000;
      function finishRetiredBoot() {
        if (retiredBootSettled) {
          return;
        }
        retiredBootSettled = true;
        doPrune();
      }
      var retiredBootTimer = setTimeout(finishRetiredBoot, RETIRED_BOOT_TIMEOUT_MS);
      if (window.CloudCramSrs && window.CloudCramSrs.applyRetiredBeforePrune) {
        window.CloudCramSrs
          .applyRetiredBeforePrune()
          .then(function () {
            clearTimeout(retiredBootTimer);
            finishRetiredBoot();
          })
          .catch(function () {
            clearTimeout(retiredBootTimer);
            finishRetiredBoot();
          });
      } else {
        clearTimeout(retiredBootTimer);
        finishRetiredBoot();
      }
    }
  };

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('pagehide', function () {
      flushPendingProfileWrite();
    });
  }

  if (typeof document !== 'undefined') {
    function scheduleNarrowStartScreenOnDcl() {
      installNarrowStartScreenLayout();
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', scheduleNarrowStartScreenOnDcl);
    } else if (document.getElementById('start-screen')) {
      scheduleNarrowStartScreenOnDcl();
    }
  }
})();
