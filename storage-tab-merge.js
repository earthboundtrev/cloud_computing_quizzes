/**
 * Cross-tab localStorage read-modify-write: re-read inside navigator.locks,
 * merge BroadcastChannel deltas when disk view is stale across renderer processes.
 * window.CloudCramStorageMerge
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.CloudCramStorageMerge = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var CHANNEL_NAME = 'cloudcram-storage-merge';
  var pendingGameAnswers = [];
  var pendingProfileAttempts = Object.create(null);
  var pendingImportBatches = Object.create(null);
  var pendingKeyedRecords = Object.create(null);
  var pendingProfileExamRuns = Object.create(null);
  var MAX_EXAM_RUNS = 40;
  var broadcastChannel = null;
  var testBroadcastFn = null;
  var peerRawByKey = Object.create(null);
  var peerHealPending = Object.create(null);
  var storagePeerListenerInstalled = false;
  var MAX_RMW_ATTEMPTS = 24;
  var RMW_YIELD_MS = 8;
  var MAX_BROADCAST_MESSAGE_BYTES = 16384;
  var ALLOWED_BROADCAST_TYPES = {
    'game-answer': true,
    'profile-attempt': true,
    'import-batch': true,
    'keyed-record': true,
    'profile-exam-run': true
  };
  var READINESS_STORAGE_KEY = 'cloudcram_readiness_v1';
  var EXAMS_STORAGE_KEY = 'cloudcram_exams_v1';
  var ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

  function getReservedKeyApi() {
    if (typeof CloudCramReservedKeyNames !== 'undefined') {
      return CloudCramReservedKeyNames;
    }
    try {
      return require('./reserved-key-names.js');
    } catch (e0) {
      return null;
    }
  }

  var reservedKeyApi = null;

  function isReservedKeyName(key) {
    if (!reservedKeyApi) {
      reservedKeyApi = getReservedKeyApi();
    }
    if (reservedKeyApi && typeof reservedKeyApi.isReservedKeyName === 'function') {
      return reservedKeyApi.isReservedKeyName(key);
    }
    return key === '__proto__' || key === 'constructor' || key === 'prototype';
  }

  function copyAllowedTopicStats(src) {
    var out = Object.create(null);
    if (!src || typeof src !== 'object' || Array.isArray(src)) {
      return out;
    }
    Object.keys(src).forEach(function (topic) {
      if (isReservedKeyName(topic)) {
        return;
      }
      var stat = src[topic];
      if (!stat || typeof stat !== 'object' || Array.isArray(stat)) {
        return;
      }
      var c = typeof stat.correct === 'number' ? stat.correct : Number(stat.correct);
      var t = typeof stat.total === 'number' ? stat.total : Number(stat.total);
      if (!Number.isFinite(c)) {
        c = 0;
      }
      if (!Number.isFinite(t)) {
        t = 0;
      }
      c = Math.max(0, Math.min(1e9, Math.floor(c)));
      t = Math.max(0, Math.min(1e9, Math.floor(t)));
      out[topic] = { correct: c, total: t };
    });
    return out;
  }

  function copyAllowedTopicMissMap(src) {
    var out = Object.create(null);
    if (!src || typeof src !== 'object' || Array.isArray(src)) {
      return out;
    }
    Object.keys(src).forEach(function (topic) {
      if (isReservedKeyName(topic)) {
        return;
      }
      var n = src[topic];
      if (typeof n === 'number' && isFinite(n)) {
        out[topic] = n;
      } else if (n != null && !isNaN(Number(n))) {
        out[topic] = Number(n);
      }
    });
    return out;
  }

  function copyAllowedSessionAttempts(src) {
    var out = Object.create(null);
    if (!src || typeof src !== 'object' || Array.isArray(src)) {
      return out;
    }
    Object.keys(src).forEach(function (id) {
      if (isReservedKeyName(id)) {
        return;
      }
      var val = src[id];
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        out[id] = copyAllowedTopicStats(val);
      }
    });
    return out;
  }

  function copyAllowedImportBatches(src) {
    var out = Object.create(null);
    if (!src || typeof src !== 'object' || Array.isArray(src)) {
      return out;
    }
    Object.keys(src).forEach(function (id) {
      if (isReservedKeyName(id)) {
        return;
      }
      var batch = src[id];
      if (batch && typeof batch === 'object' && !Array.isArray(batch)) {
        out[id] = copyAllowedTopicMissMap(batch);
      }
    });
    return out;
  }

  function copyAllowedIdFlags(src) {
    var out = Object.create(null);
    if (!src || typeof src !== 'object' || Array.isArray(src)) {
      return out;
    }
    Object.keys(src).forEach(function (id) {
      if (isReservedKeyName(id)) {
        return;
      }
      out[id] = src[id];
    });
    return out;
  }

  function mergeIdFlagMaps(a, b) {
    var out = copyAllowedIdFlags(a);
    var other = copyAllowedIdFlags(b);
    Object.keys(other).forEach(function (id) {
      out[id] = other[id];
    });
    return out;
  }

  function mergeSessionAttemptsMaps(a, b) {
    var out = copyAllowedSessionAttempts(a);
    var other = copyAllowedSessionAttempts(b);
    Object.keys(other).forEach(function (id) {
      out[id] = other[id];
    });
    return out;
  }

  function mergeImportBatchesMaps(a, b) {
    var out = copyAllowedImportBatches(a);
    var other = copyAllowedImportBatches(b);
    Object.keys(other).forEach(function (id) {
      out[id] = other[id];
    });
    return out;
  }

  function delayMs(ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
  }

  function initChannel() {
    if (broadcastChannel || testBroadcastFn) return;
    if (typeof BroadcastChannel === 'undefined') return;
    try {
      broadcastChannel = new BroadcastChannel(CHANNEL_NAME);
      broadcastChannel.onmessage = function (ev) {
        ingestMessage(ev.data);
      };
    } catch (e) {}
  }

  function isPlainObject(value) {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) {
      return false;
    }
    return Object.getPrototypeOf(value) === Object.prototype;
  }

  function isValidBroadcastId(value) {
    return (
      typeof value === 'string' &&
      value.length > 0 &&
      value.length <= 128 &&
      !isReservedKeyName(value)
    );
  }

  function isNonNegativeInteger(n) {
    return typeof n === 'number' && isFinite(n) && n >= 0 && Math.floor(n) === n;
  }

  function broadcastMessageByteSize(msg) {
    var json;
    try {
      json = JSON.stringify(msg);
    } catch (e0) {
      return Infinity;
    }
    if (typeof TextEncoder !== 'undefined') {
      return new TextEncoder().encode(json).length;
    }
    return json.length;
  }

  function validateTopicStatsShape(stats) {
    if (!isPlainObject(stats)) {
      return false;
    }
    var topics = Object.keys(stats);
    for (var i = 0; i < topics.length; i++) {
      var topic = topics[i];
      if (isReservedKeyName(topic)) {
        return false;
      }
      var stat = stats[topic];
      if (!isPlainObject(stat)) {
        return false;
      }
      if (!isNonNegativeInteger(stat.total) || !isNonNegativeInteger(stat.correct)) {
        return false;
      }
      if (stat.correct > stat.total) {
        return false;
      }
    }
    return true;
  }

  function validateTopicMissShape(misses) {
    if (!isPlainObject(misses)) {
      return false;
    }
    var topics = Object.keys(misses);
    for (var j = 0; j < topics.length; j++) {
      var topicKey = topics[j];
      if (isReservedKeyName(topicKey)) {
        return false;
      }
      if (!isNonNegativeInteger(misses[topicKey])) {
        return false;
      }
    }
    return true;
  }

  function validateProfileStorageKey(storageKey) {
    return typeof storageKey === 'string' && storageKey.indexOf('study_sessions_profile_') === 0;
  }

  function validateMessage(msg) {
    if (broadcastMessageByteSize(msg) > MAX_BROADCAST_MESSAGE_BYTES) {
      return false;
    }
    if (!isPlainObject(msg)) {
      return false;
    }
    if (!msg.type || !ALLOWED_BROADCAST_TYPES[msg.type]) {
      return false;
    }
    if (msg.type === 'game-answer') {
      return (
        isValidBroadcastId(msg.today) &&
        ISO_DATE_RE.test(msg.today) &&
        isValidBroadcastId(msg.sessionId) &&
        isValidBroadcastId(msg.questionId)
      );
    }
    if (msg.type === 'profile-attempt') {
      if (!validateProfileStorageKey(msg.storageKey) || !isPlainObject(msg.attempt)) {
        return false;
      }
      return isValidBroadcastId(msg.attempt.id) && validateTopicStatsShape(msg.attempt.topicStats);
    }
    if (msg.type === 'import-batch') {
      if (!validateProfileStorageKey(msg.storageKey) || !isPlainObject(msg.batch)) {
        return false;
      }
      return isValidBroadcastId(msg.batch.id) && validateTopicMissShape(msg.batch.topicMisses);
    }
    if (msg.type === 'keyed-record') {
      if (msg.storageKey === READINESS_STORAGE_KEY) {
        var rd = getReadinessPersistApi();
        if (!rd || !rd.validateBroadcastPatch) return false;
        return rd.validateBroadcastPatch(msg.patch);
      }
      if (msg.storageKey === EXAMS_STORAGE_KEY) {
        var ex = getExamsPersistApi();
        if (!ex || !ex.validateBroadcastPatch) return false;
        return ex.validateBroadcastPatch(msg.patch);
      }
      return false;
    }
    if (msg.type === 'profile-exam-run') {
      if (!validateProfileStorageKey(msg.storageKey) || !isPlainObject(msg.run)) return false;
      if (!isValidBroadcastId(msg.run.id)) return false;
      var hubV = getReadinessHubApi();
      if (!hubV || !hubV.normalizeExamRunRecord) return false;
      var qid = msg.storageKey.replace(/^study_sessions_profile_/, '');
      return !!hubV.normalizeExamRunRecord(msg.run, qid);
    }
    return false;
  }

  function ingestMessage(msg) {
    if (!validateMessage(msg)) {
      if (typeof console !== 'undefined' && typeof console.debug === 'function') {
        try {
          console.debug('CloudCramStorageMerge: ignored invalid broadcast message');
        } catch (e1) {}
      }
      return;
    }
    if (msg.type === 'game-answer') {
      pendingGameAnswers.push(msg);
      markStorageMergeSideEffect('cloudcram_game_v1');
      return;
    }
    if (msg.type === 'profile-attempt') {
      if (!pendingProfileAttempts[msg.storageKey]) pendingProfileAttempts[msg.storageKey] = [];
      pendingProfileAttempts[msg.storageKey].push(msg.attempt);
      return;
    }
    if (msg.type === 'import-batch') {
      if (!pendingImportBatches[msg.storageKey]) pendingImportBatches[msg.storageKey] = [];
      pendingImportBatches[msg.storageKey].push(msg.batch);
      return;
    }
    if (msg.type === 'keyed-record') {
      if (!pendingKeyedRecords[msg.storageKey]) pendingKeyedRecords[msg.storageKey] = [];
      pendingKeyedRecords[msg.storageKey].push(msg.patch);
      return;
    }
    if (msg.type === 'profile-exam-run') {
      if (!pendingProfileExamRuns[msg.storageKey]) pendingProfileExamRuns[msg.storageKey] = [];
      pendingProfileExamRuns[msg.storageKey].push(msg.run);
    }
  }

  function emitMessage(msg) {
    if (testBroadcastFn) {
      testBroadcastFn(msg);
      return;
    }
    initChannel();
    if (broadcastChannel) broadcastChannel.postMessage(msg);
  }

  function publishGameAnswer(today, sessionId, questionId) {
    if (!sessionId || !questionId) return;
    var canon = questionId;
    if (typeof globalThis !== 'undefined' && globalThis.CloudCramRhcsa10Ids) {
      canon = globalThis.CloudCramRhcsa10Ids.canonicalQuestionId(questionId);
    } else if (typeof window !== 'undefined' && window.CloudCramRhcsa10Ids) {
      canon = window.CloudCramRhcsa10Ids.canonicalQuestionId(questionId);
    }
    emitMessage({
      type: 'game-answer',
      today: String(today),
      sessionId: String(sessionId),
      questionId: String(canon)
    });
  }

  function publishProfileAttempt(storageKey, attempt) {
    if (!storageKey || !attempt || !attempt.id) return;
    emitMessage({
      type: 'profile-attempt',
      storageKey: storageKey,
      attempt: attempt
    });
  }

  function peekGameAnswers() {
    return pendingGameAnswers.slice();
  }

  function drainGameAnswers() {
    var out = pendingGameAnswers.slice();
    pendingGameAnswers.length = 0;
    return out;
  }

  function peekProfileAttempts(storageKey) {
    return (pendingProfileAttempts[storageKey] || []).slice();
  }

  function peekImportBatches(storageKey) {
    return (pendingImportBatches[storageKey] || []).slice();
  }

  function drainProfileAttempts(storageKey) {
    var arr = pendingProfileAttempts[storageKey] || [];
    delete pendingProfileAttempts[storageKey];
    return arr.slice();
  }

  function publishImportBatch(storageKey, batch) {
    if (!storageKey || !batch || !batch.id) return;
    emitMessage({
      type: 'import-batch',
      storageKey: storageKey,
      batch: batch
    });
  }

  function publishKeyedRecord(storageKey, patch) {
    if (!storageKey || !patch) return;
    emitMessage({
      type: 'keyed-record',
      storageKey: storageKey,
      patch: patch
    });
  }

  function peekKeyedRecords(storageKey) {
    return (pendingKeyedRecords[storageKey] || []).slice();
  }

  function drainKeyedRecords(storageKey) {
    var arr = pendingKeyedRecords[storageKey] || [];
    delete pendingKeyedRecords[storageKey];
    return arr.slice();
  }

  function peekProfileExamRuns(storageKey) {
    return (pendingProfileExamRuns[storageKey] || []).slice();
  }

  function drainProfileExamRuns(storageKey) {
    var arr = pendingProfileExamRuns[storageKey] || [];
    delete pendingProfileExamRuns[storageKey];
    return arr.slice();
  }

  function drainImportBatches(storageKey) {
    var arr = pendingImportBatches[storageKey] || [];
    delete pendingImportBatches[storageKey];
    return arr.slice();
  }

  function mergeTopicStats(into, delta) {
    var merged = copyAllowedTopicStats(into);
    if (!delta || typeof delta !== 'object') {
      return merged;
    }
    Object.keys(delta).forEach(function (topic) {
      if (isReservedKeyName(topic)) {
        return;
      }
      var d = delta[topic];
      if (!d || typeof d !== 'object' || Array.isArray(d)) {
        return;
      }
      if (!merged[topic]) merged[topic] = { correct: 0, total: 0 };
      merged[topic].total += d.total || 0;
      merged[topic].correct += d.correct || 0;
    });
    return merged;
  }

  function isYmdDateString(s) {
    return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
  }

  function copyCorrectDayMarks(raw) {
    var out = Object.create(null);
    if (!raw || typeof raw !== 'object') return out;
    Object.keys(raw).forEach(function (qKey) {
      if (isReservedKeyName(qKey)) return;
      var days = raw[qKey];
      if (!days || typeof days !== 'object') return;
      var d = Object.create(null);
      Object.keys(days).forEach(function (dt) {
        if (!isYmdDateString(dt)) return;
        if (days[dt]) d[dt] = true;
      });
      if (Object.keys(d).length) out[qKey] = d;
    });
    return out;
  }

  function mergeCorrectDayMarks(a, b) {
    var out = copyCorrectDayMarks(a);
    var ob = copyCorrectDayMarks(b);
    Object.keys(ob).forEach(function (k) {
      if (!out[k]) out[k] = Object.create(null);
      Object.keys(ob[k]).forEach(function (d) {
        out[k][d] = true;
      });
    });
    return out;
  }

  function copyExamRunMeta(raw) {
    var out = Object.create(null);
    if (!raw || typeof raw !== 'object') return out;
    Object.keys(raw).forEach(function (id) {
      if (isReservedKeyName(id)) return;
      var m = raw[id];
      if (!m || typeof m !== 'object') return;
      var mode = m.mode != null ? String(m.mode) : '';
      if (!mode) return;
      var atNum = typeof m.at === 'number' ? m.at : parseInt(m.at, 10);
      if (!isFinite(atNum) || atNum <= 0) return;
      out[id] = { mode: mode, at: atNum };
    });
    return out;
  }

  function mergeExamRunMeta(a, b) {
    var out = copyExamRunMeta(a);
    var ob = copyExamRunMeta(b);
    Object.keys(ob).forEach(function (k) {
      if (!out[k]) out[k] = ob[k];
    });
    return out;
  }

  function getReadinessPersistApi() {
    if (typeof CloudCramReadinessPersist !== 'undefined') return CloudCramReadinessPersist;
    try {
      return require('./readiness-persist.js');
    } catch (eRd) {
      return null;
    }
  }

  function getExamsPersistApi() {
    if (typeof CloudCramExamsPersist !== 'undefined') return CloudCramExamsPersist;
    try {
      return require('./exams-persist.js');
    } catch (eEx) {
      return null;
    }
  }

  function getReadinessHubApi() {
    if (typeof CloudCramReadinessHub !== 'undefined') return CloudCramReadinessHub;
    try {
      return require('./readiness-hub.js');
    } catch (eHub) {
      return null;
    }
  }

  function copyExamRuns(raw, quizId) {
    var out = [];
    if (!Array.isArray(raw)) return out;
    var hub = getReadinessHubApi();
    raw.forEach(function (row) {
      var norm = hub && hub.normalizeExamRunRecord ? hub.normalizeExamRunRecord(row, quizId) : null;
      if (norm) out.push(norm);
    });
    return out;
  }

  function mergeExamRuns(a, b) {
    var map = Object.create(null);
    function add(run) {
      if (!run || !run.id) return;
      if (!map[run.id]) map[run.id] = run;
    }
    (a || []).forEach(add);
    (b || []).forEach(add);
    var list = Object.keys(map).map(function (k) {
      return map[k];
    });
    list.sort(function (x, y) {
      return (x.at || 0) - (y.at || 0);
    });
    while (list.length > MAX_EXAM_RUNS) list.shift();
    return list;
  }

  function applyExamRun(profile, run, quizId) {
    var hub = getReadinessHubApi();
    var norm = hub && hub.normalizeExamRunRecord ? hub.normalizeExamRunRecord(run, quizId) : null;
    if (!norm || !norm.id || isReservedKeyName(norm.id)) return profile;
    profile = profile || defaultProfile();
    profile.examRuns = mergeExamRuns(profile.examRuns, [norm]);
    return profile;
  }

  function defaultProfile(quizId) {
    return {
      quizId: quizId || 'quiz',
      topicStats: Object.create(null),
      topicMissesFromImports: Object.create(null),
      sessionAttempts: Object.create(null),
      appliedSessionAttempts: Object.create(null),
      importBatches: Object.create(null),
      appliedImportBatches: Object.create(null),
      correctDayMarks: Object.create(null),
      examRunMeta: Object.create(null),
      examRuns: []
    };
  }

  function ensureLegacySnapshot(profile) {
    if (!profile) return profile;
    profile.sessionAttempts = profile.sessionAttempts || Object.create(null);
    profile.appliedSessionAttempts = profile.appliedSessionAttempts || Object.create(null);
    if (Object.keys(profile.sessionAttempts).length > 0) return profile;
    if (!profile.topicStats || !Object.keys(profile.topicStats).length) return profile;
    profile.sessionAttempts.__legacy_snapshot__ = copyAllowedTopicStats(profile.topicStats);
    profile.appliedSessionAttempts.__legacy_snapshot__ = true;
    return profile;
  }

  function ensureLegacyImportSnapshot(profile) {
    if (!profile) return profile;
    profile.importBatches = profile.importBatches || Object.create(null);
    profile.appliedImportBatches = profile.appliedImportBatches || Object.create(null);
    if (Object.keys(profile.importBatches).length > 0) return profile;
    if (!profile.topicMissesFromImports || !Object.keys(profile.topicMissesFromImports).length) return profile;
    profile.importBatches.__legacy_import__ = copyAllowedTopicMissMap(profile.topicMissesFromImports);
    profile.appliedImportBatches.__legacy_import__ = true;
    return profile;
  }

  function rebuildTopicMissesFromImports(profile) {
    profile.topicMissesFromImports = Object.create(null);
    Object.keys(profile.importBatches || {}).forEach(function (id) {
      if (isReservedKeyName(id)) {
        return;
      }
      var batch = profile.importBatches[id];
      Object.keys(batch || {}).forEach(function (topic) {
        if (isReservedKeyName(topic)) {
          return;
        }
        var n = batch[topic];
        profile.topicMissesFromImports[topic] = (profile.topicMissesFromImports[topic] || 0) + n;
      });
    });
  }

  function parseProfile(raw, quizId) {
    if (!raw) return defaultProfile(quizId);
    try {
      var p = JSON.parse(raw);
      var profile = defaultProfile(p.quizId || quizId);
      profile.topicStats = copyAllowedTopicStats(p.topicStats);
      profile.topicMissesFromImports = copyAllowedTopicMissMap(p.topicMissesFromImports);
      profile.sessionAttempts = copyAllowedSessionAttempts(p.sessionAttempts);
      profile.appliedSessionAttempts = copyAllowedIdFlags(p.appliedSessionAttempts);
      profile.appliedImportBatches = copyAllowedIdFlags(p.appliedImportBatches);
      profile.importBatches = copyAllowedImportBatches(p.importBatches);
      if (Array.isArray(p.mergedFrom)) profile.mergedFrom = p.mergedFrom.slice();
      profile.correctDayMarks = copyCorrectDayMarks(p.correctDayMarks);
      profile.examRunMeta = copyExamRunMeta(p.examRunMeta);
      profile.examRuns = copyExamRuns(p.examRuns, profile.quizId || quizId);
      profile = ensureLegacySnapshot(profile);
      profile = ensureLegacyImportSnapshot(profile);
      rebuildTopicMissesFromImports(profile);
      return profile;
    } catch (e) {
      return defaultProfile(quizId);
    }
  }

  function rebuildTopicStatsFromAttempts(profile) {
    var stats = Object.create(null);
    Object.keys(profile.sessionAttempts || {}).forEach(function (id) {
      if (isReservedKeyName(id)) {
        return;
      }
      stats = mergeTopicStats(stats, profile.sessionAttempts[id]);
    });
    profile.topicStats = stats;
  }

  function applyProfileAttempt(profile, attempt) {
    if (!attempt || !attempt.id || isReservedKeyName(attempt.id)) return profile;
    profile = profile || defaultProfile();
    profile.sessionAttempts = profile.sessionAttempts || Object.create(null);
    profile.appliedSessionAttempts = profile.appliedSessionAttempts || Object.create(null);
    if (profile.appliedSessionAttempts[attempt.id]) return profile;
    profile.appliedSessionAttempts[attempt.id] = true;
    profile.sessionAttempts[attempt.id] = copyAllowedTopicStats(attempt.topicStats);
    if (attempt.sessionMeta && attempt.sessionMeta.mode) {
      profile.examRunMeta = profile.examRunMeta || Object.create(null);
      profile.examRunMeta[attempt.id] = {
        mode: String(attempt.sessionMeta.mode),
        at: attempt.sessionMeta.at,
      };
    }
    rebuildTopicStatsFromAttempts(profile);
    return profile;
  }

  function applyImportBatch(profile, batch) {
    if (!batch || !batch.id || isReservedKeyName(batch.id) || !batch.topicMisses) return profile;
    profile = profile || defaultProfile();
    profile.importBatches = profile.importBatches || Object.create(null);
    profile.appliedImportBatches = profile.appliedImportBatches || Object.create(null);
    if (profile.appliedImportBatches[batch.id]) return profile;
    profile.appliedImportBatches[batch.id] = true;
    profile.importBatches[batch.id] = copyAllowedTopicMissMap(batch.topicMisses);
    rebuildTopicMissesFromImports(profile);
    if (profile.quizId === 'aws_genai') {
      profile = normalizeAwsGenaiTopicProfile(profile);
    }
    return profile;
  }

  function normalizeAwsGenaiTopicProfile(profile) {
    if (!profile) return profile;
    if (typeof window !== 'undefined' && window.CloudCramAwsGenaiProfile && window.CloudCramAwsGenaiProfile.normalize) {
      return window.CloudCramAwsGenaiProfile.normalize(profile);
    }
    try {
      var mig = require('./aws-genai-topic-migration.js');
      if (mig && typeof mig.normalizeProfile === 'function') {
        return mig.normalizeProfile(profile);
      }
    } catch (eMig) {}
    return profile;
  }

  function applyPendingImportBatches(profile, storageKey) {
    drainImportBatches(storageKey).forEach(function (batch) {
      profile = applyImportBatch(profile, batch);
    });
    return profile;
  }

  function mergeProfiles(a, b) {
    var out = defaultProfile((a && a.quizId) || (b && b.quizId));
    out.mergedFrom = [];
    if (a && Array.isArray(a.mergedFrom)) out.mergedFrom = out.mergedFrom.concat(a.mergedFrom);
    if (b && Array.isArray(b.mergedFrom)) {
      b.mergedFrom.forEach(function (m) {
        if (out.mergedFrom.indexOf(m) === -1) out.mergedFrom.push(m);
      });
    }
    out.appliedImportBatches = mergeIdFlagMaps(
      (a && a.appliedImportBatches) || null,
      (b && b.appliedImportBatches) || null
    );
    out.importBatches = mergeImportBatchesMaps((a && a.importBatches) || null, (b && b.importBatches) || null);
    out.sessionAttempts = mergeSessionAttemptsMaps((a && a.sessionAttempts) || null, (b && b.sessionAttempts) || null);
    out.appliedSessionAttempts = mergeIdFlagMaps(
      (a && a.appliedSessionAttempts) || null,
      (b && b.appliedSessionAttempts) || null
    );
    out.correctDayMarks = mergeCorrectDayMarks(a && a.correctDayMarks, b && b.correctDayMarks);
    out.examRunMeta = mergeExamRunMeta(a && a.examRunMeta, b && b.examRunMeta);
    out.examRuns = mergeExamRuns(a && a.examRuns, b && b.examRuns);
    rebuildTopicStatsFromAttempts(out);
    rebuildTopicMissesFromImports(out);
    return out;
  }

  function writesBlocked() {
    return typeof window !== 'undefined' && window.cloudCramStorageWritesBlocked && window.cloudCramStorageWritesBlocked();
  }

  function notePeerRaw(storageKey, raw, fromLocalWrite) {
    if (!storageKey || !raw) return;
    if (fromLocalWrite) return;
    if (storageKey.indexOf('study_sessions_profile_') !== 0) return;
    if (peerRawByKey[storageKey]) {
      try {
        var a = parseProfile(peerRawByKey[storageKey], 'quiz');
        var b = parseProfile(raw, 'quiz');
        peerRawByKey[storageKey] = JSON.stringify(mergeProfiles(a, b));
      } catch (e) {
        peerRawByKey[storageKey] = raw;
      }
    } else {
      peerRawByKey[storageKey] = raw;
    }
  }

  function mergeProfileStorageEvent(ev, quizId) {
    if (!ev || !ev.newValue) return null;
    if (!ev.oldValue) return ev.newValue;
    var qid = quizId || 'quiz';
    try {
      var parsed = JSON.parse(ev.newValue);
      if (parsed && parsed.quizId) qid = parsed.quizId;
    } catch (e1) {}
    try {
      return JSON.stringify(
        mergeProfiles(parseProfile(ev.oldValue, qid), parseProfile(ev.newValue, qid))
      );
    } catch (e2) {
      return ev.newValue;
    }
  }

  var peerHealReschedule = Object.create(null);

  function profileHasExamRun(profile, run) {
    if (!run || !run.id) return true;
    if (!profile || !Array.isArray(profile.examRuns)) return false;
    for (var i = 0; i < profile.examRuns.length; i++) {
      if (profile.examRuns[i] && profile.examRuns[i].id === run.id) return true;
    }
    return false;
  }

  function profileCoversPendingDeltas(profile, storageKey, attempt) {
    if (!profileCoversAttempt(profile, attempt)) return false;
    var batches = peekImportBatches(storageKey);
    for (var bi = 0; bi < batches.length; bi++) {
      if (!profile.appliedImportBatches || !profile.appliedImportBatches[batches[bi].id]) return false;
    }
    var attempts = peekProfileAttempts(storageKey);
    for (var ai = 0; ai < attempts.length; ai++) {
      if (!profileCoversAttempt(profile, attempts[ai])) return false;
    }
    var examRuns = peekProfileExamRuns(storageKey);
    for (var ei = 0; ei < examRuns.length; ei++) {
      if (!profileHasExamRun(profile, examRuns[ei])) return false;
    }
    return true;
  }

  var storageMergeNotifyTimer = null;
  var storageMergeCoalesceKeys = Object.create(null);

  function scheduleStorageMergeSideEffects() {
    if (storageMergeNotifyTimer) return;
    storageMergeNotifyTimer = setTimeout(function () {
      storageMergeNotifyTimer = null;
      var keys = storageMergeCoalesceKeys;
      storageMergeCoalesceKeys = Object.create(null);
      if (keys[READINESS_STORAGE_KEY] || keys[EXAMS_STORAGE_KEY] || keys.cloudcram_game_v1) {
        if (typeof window !== 'undefined' && window.CloudCramGame && window.CloudCramGame.notifyUiFromStorage) {
          window.CloudCramGame.notifyUiFromStorage();
        }
      }
    }, 80);
  }

  function markStorageMergeSideEffect(key) {
    storageMergeCoalesceKeys[key] = 1;
    scheduleStorageMergeSideEffects();
  }

  function handleStorageEvent(ev, localStorage, locks) {
    if (!ev || !ev.key) return;
    if (ev.newValue === ev.oldValue) return;
    if (ev.key === READINESS_STORAGE_KEY) {
      var rd = getReadinessPersistApi();
      if (rd && rd.mergeStorageEvent && ev.newValue) {
        var mergedReady = rd.mergeStorageEvent(ev);
        if (mergedReady && localStorage && !writesBlocked()) {
          try {
            var curReady = localStorage.getItem(READINESS_STORAGE_KEY);
            var skipReady = false;
            if (curReady && rd.stateFromRaw) {
              try {
                skipReady =
                  JSON.stringify(rd.stateFromRaw(mergedReady)) ===
                  JSON.stringify(rd.stateFromRaw(curReady));
              } catch (eEqReady) {
                skipReady = mergedReady === curReady;
              }
            } else {
              skipReady = mergedReady === curReady;
            }
            if (!skipReady) {
              localStorage.setItem(READINESS_STORAGE_KEY, mergedReady);
              markStorageMergeSideEffect(READINESS_STORAGE_KEY);
            }
          } catch (eRd) {}
        }
      }
      return;
    }
    if (ev.key === EXAMS_STORAGE_KEY) {
      var ex = getExamsPersistApi();
      if (ex && ex.mergeStorageEvent && ev.newValue) {
        var mergedExams = ex.mergeStorageEvent(ev);
        if (mergedExams && localStorage && !writesBlocked()) {
          try {
            var curEx = localStorage.getItem(EXAMS_STORAGE_KEY);
            if (mergedExams !== curEx) {
              localStorage.setItem(EXAMS_STORAGE_KEY, mergedExams);
              markStorageMergeSideEffect(EXAMS_STORAGE_KEY);
            }
          } catch (eEx) {}
        }
      }
      return;
    }
    if (ev.key.indexOf('study_sessions_profile_') !== 0) return;
    if (!ev.newValue) {
      delete peerRawByKey[ev.key];
      return;
    }
    var quizId = 'quiz';
    try {
      quizId = JSON.parse(ev.newValue).quizId || quizId;
    } catch (e) {}
    var merged = mergeProfileStorageEvent(ev, quizId);
    if (merged) notePeerRaw(ev.key, merged);
    if (localStorage) scheduleProfilePeerHeal(ev.key, localStorage, locks);
  }

  function readPeerRaw(storageKey) {
    return peerRawByKey[storageKey] || null;
  }

  function readRawMerged(localStorage, storageKey, quizId) {
    var local = null;
    try {
      local = localStorage.getItem(storageKey);
    } catch (e) {
      local = null;
    }
    var peer = readPeerRaw(storageKey);
    if (!peer) return local;
    if (!local) return peer;
    var merged = mergeProfiles(parseProfile(local, quizId), parseProfile(peer, quizId));
    return JSON.stringify(merged);
  }

  function profileCoversAttempt(profile, attempt) {
    if (!attempt || !attempt.id) return true;
    return !!(profile.appliedSessionAttempts && profile.appliedSessionAttempts[attempt.id]);
  }

  function runLocked(locks, lockName, fn) {
    if (locks && locks.request) {
      return locks.request(lockName, function () {
        return Promise.resolve(fn());
      });
    }
    return Promise.resolve(fn());
  }

  function persistProfile(localStorage, storageKey, profile) {
    if (writesBlocked()) return false;
    try {
      var serialized = JSON.stringify(profile);
      localStorage.setItem(storageKey, serialized);
      return true;
    } catch (e) {
      return false;
    }
  }

  function writeProfileMergeHeal(opts) {
    opts = opts || {};
    var storageKey = opts.storageKey;
    var quizId = opts.quizId;
    var localStorage = opts.localStorage;
    if (!storageKey || !localStorage) return null;

    function readRaw() {
      try {
        return localStorage.getItem(storageKey);
      } catch (e) {
        return null;
      }
    }

    for (var i = 0; i < MAX_RMW_ATTEMPTS; i++) {
      var mergedRaw = readRawMerged(localStorage, storageKey, quizId);
      var current = parseProfile(mergedRaw || readRaw(), quizId);
      var serialized = JSON.stringify(current);
      persistProfile(localStorage, storageKey, current);
      var afterLocal = readRaw();
      if (afterLocal === serialized) return current;
    }
    return null;
  }

  function scheduleProfilePeerHeal(storageKey, localStorage, locks) {
    if (!storageKey || !localStorage) return;
    if (peerHealPending[storageKey]) {
      peerHealReschedule[storageKey] = true;
      return;
    }
    peerHealPending[storageKey] = true;
    var run = function () {
      var raw = readPeerRaw(storageKey);
      var quizId = 'quiz';
      if (raw) {
        try {
          quizId = JSON.parse(raw).quizId || quizId;
        } catch (e) {}
      }
      return runLocked(locks, storageKey, function () {
        return writeProfileMergeHeal({
          storageKey: storageKey,
          localStorage: localStorage,
          quizId: quizId
        });
      }).finally(function () {
        peerHealPending[storageKey] = false;
        if (peerHealReschedule[storageKey]) {
          peerHealReschedule[storageKey] = false;
          scheduleProfilePeerHeal(storageKey, localStorage, locks);
        }
      });
    };
    if (typeof window !== 'undefined') {
      setTimeout(run, 0);
    } else {
      run();
    }
  }

  function recordCorrectDayMark(opts) {
    opts = opts || {};
    var storageKey = opts.storageKey;
    var quizId = opts.quizId;
    var qKey = opts.qKey;
    var dateStr = opts.dateStr;
    var localStorage = opts.localStorage;
    var locks = opts.locks;
    if (!storageKey || !qKey || !dateStr || !localStorage || !isYmdDateString(dateStr)) {
      return Promise.resolve(null);
    }
    function applyMark(profile) {
      profile.correctDayMarks = profile.correctDayMarks || Object.create(null);
      var entry = profile.correctDayMarks[qKey] || Object.create(null);
      entry[dateStr] = true;
      profile.correctDayMarks[qKey] = entry;
      return profile;
    }
    return runLocked(locks, storageKey, function () {
      var raw = localStorage.getItem(storageKey);
      var parsedA = parseProfile(raw, quizId || 'quiz');
      if (peerRawByKey[storageKey]) {
        try {
          var parsedB = parseProfile(peerRawByKey[storageKey], quizId || 'quiz');
          parsedA = mergeProfiles(parsedA, parsedB);
        } catch (e) {}
      }
      var merged = applyMark(parsedA);
      localStorage.setItem(storageKey, JSON.stringify(merged));
      return merged;
    });
  }

  function installStoragePeerListener(getLocalStorage, getLocks) {
    if (storagePeerListenerInstalled || typeof window === 'undefined') return;
    storagePeerListenerInstalled = true;
    window.addEventListener('storage', function (ev) {
      var ls = getLocalStorage ? getLocalStorage() : localStorage;
      var locks = getLocks ? getLocks() : typeof navigator !== 'undefined' ? navigator.locks : null;
      handleStorageEvent(ev, ls, locks);
    });
  }

  /**
   * Idempotent session stats write (quiz-engine profile).
   */
  function writeProfileAttempt(opts) {
    opts = opts || {};
    var storageKey = opts.storageKey;
    var attempt = opts.attempt;
    var examRun = opts.examRun;
    var quizId = opts.quizId;
    var localStorage = opts.localStorage;
    if (!storageKey || !attempt || !localStorage) return null;

    if (!opts.skipPublish) publishProfileAttempt(storageKey, attempt);
    if (examRun && !opts.skipPublish) publishProfileExamRun(storageKey, examRun);

    function applyLocalDeltas(base) {
      var current = base;
      peekImportBatches(storageKey).forEach(function (b) {
        current = applyImportBatch(current, b);
      });
      peekProfileAttempts(storageKey).forEach(function (a) {
        current = applyProfileAttempt(current, a);
      });
      peekProfileExamRuns(storageKey).forEach(function (r) {
        current = applyExamRun(current, r, quizId);
      });
      current = applyProfileAttempt(current, attempt);
      if (examRun) current = applyExamRun(current, examRun, quizId);
      return current;
    }

    function clearPendingDeltas() {
      drainImportBatches(storageKey);
      drainProfileAttempts(storageKey);
      drainProfileExamRuns(storageKey);
    }

    async function doWriteAsync() {
      var lastProfile = null;
      var syncOnly = !!opts.syncFlush;
      for (var i = 0; i < MAX_RMW_ATTEMPTS; i++) {
        if (i === 0 && !syncOnly) await delayMs(RMW_YIELD_MS);
        var diskBefore = readRawMerged(localStorage, storageKey, quizId);
        var current = applyLocalDeltas(parseProfile(diskBefore, quizId));
        lastProfile = current;
        var serialized = JSON.stringify(current);
        persistProfile(localStorage, storageKey, current);
        var afterRaw = null;
        try {
          afterRaw = localStorage.getItem(storageKey);
        } catch (e) {}
        var afterProfile = parseProfile(afterRaw, quizId);
        if (profileCoversPendingDeltas(afterProfile, storageKey, attempt)) {
          clearPendingDeltas();
          return current;
        }
        if (!syncOnly && i < MAX_RMW_ATTEMPTS - 1) await delayMs(RMW_YIELD_MS);
      }
      if (lastProfile) persistProfile(localStorage, storageKey, lastProfile);
      return lastProfile;
    }

    if (opts.syncFlush) {
      return (function syncLoop() {
        var lastProfile = null;
        for (var i = 0; i < MAX_RMW_ATTEMPTS; i++) {
          var diskBefore = readRawMerged(localStorage, storageKey, quizId);
          var current = applyLocalDeltas(parseProfile(diskBefore, quizId));
          lastProfile = current;
          persistProfile(localStorage, storageKey, current);
          var afterRaw = null;
          try {
            afterRaw = localStorage.getItem(storageKey);
          } catch (e) {}
          var afterProfileSync = parseProfile(afterRaw, quizId);
          if (profileCoversPendingDeltas(afterProfileSync, storageKey, attempt)) {
            clearPendingDeltas();
            return current;
          }
        }
        if (lastProfile) persistProfile(localStorage, storageKey, lastProfile);
        return lastProfile;
      })();
    }

    return doWriteAsync();
  }

  function saveProfileAttempt(opts) {
    opts = opts || {};
    var lockName = opts.lockName || opts.storageKey;
    if (!opts.storageKey || !opts.attempt || !opts.localStorage) return Promise.resolve(null);
    if (opts.skipLock) return Promise.resolve(writeProfileAttempt(opts));
    return runLocked(opts.locks, lockName, function () {
      return writeProfileAttempt(opts);
    });
  }

  function mergeImportMisses(profile, topicMisses, importId) {
    if (!importId) return profile;
    return applyImportBatch(profile, { id: importId, topicMisses: topicMisses });
  }

  function writeImportMisses(opts) {
    opts = opts || {};
    var storageKey = opts.storageKey;
    var topicMisses = opts.topicMisses;
    var importId = opts.importId;
    var quizId = opts.quizId;
    var localStorage = opts.localStorage;
    if (!storageKey || !localStorage || !topicMisses || !importId || isReservedKeyName(importId)) return null;

    var batch = { id: importId, topicMisses: topicMisses };
    if (!opts.skipPublish) publishImportBatch(storageKey, batch);

    async function doWriteAsync() {
      for (var i = 0; i < MAX_RMW_ATTEMPTS; i++) {
        var diskBefore = readRawMerged(localStorage, storageKey, quizId);
        var current = parseProfile(diskBefore, quizId);
        peekImportBatches(storageKey).forEach(function (b) {
          current = applyImportBatch(current, b);
        });
        peekProfileAttempts(storageKey).forEach(function (a) {
          current = applyProfileAttempt(current, a);
        });
        current = applyImportBatch(current, batch);
        persistProfile(localStorage, storageKey, current);
        var afterRaw = null;
        try {
          afterRaw = localStorage.getItem(storageKey);
        } catch (e) {}
        var afterImportProfile = parseProfile(afterRaw, quizId);
        if (
          afterImportProfile.appliedImportBatches[importId] &&
          profileCoversPendingDeltas(afterImportProfile, storageKey, null)
        ) {
          drainImportBatches(storageKey);
          drainProfileAttempts(storageKey);
          return current;
        }
        if (i < MAX_RMW_ATTEMPTS - 1) await delayMs(RMW_YIELD_MS);
      }
      return null;
    }

    return doWriteAsync();
  }

  function saveImportMisses(opts) {
    opts = opts || {};
    var storageKey = opts.storageKey;
    var lockName = opts.lockName || storageKey;
    var topicMisses = opts.topicMisses;
    var importId = opts.importId;
    var quizId = opts.quizId;
    var localStorage = opts.localStorage;
    if (!storageKey || !localStorage || !topicMisses) return Promise.resolve(null);

    if (opts.skipLock) return Promise.resolve(writeImportMisses(opts));
    return runLocked(opts.locks, lockName, function () {
      return writeImportMisses(opts);
    });
  }

  function newAttemptId() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
    return 'at-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }

  function setTestBroadcast(fn) {
    testBroadcastFn = fn;
  }

  function writeProfileExamRun(opts) {
    opts = opts || {};
    var storageKey = opts.storageKey;
    var run = opts.run;
    var quizId = opts.quizId;
    var localStorage = opts.localStorage;
    if (!storageKey || !localStorage || !run || !run.id) return null;
    if (!opts.skipPublish) publishProfileExamRun(storageKey, run);

    function applyLocalDeltas(profile) {
      peekProfileAttempts(storageKey).forEach(function (a) {
        profile = applyProfileAttempt(profile, a);
      });
      peekImportBatches(storageKey).forEach(function (b) {
        profile = applyImportBatch(profile, b);
      });
      peekProfileExamRuns(storageKey).forEach(function (r) {
        profile = applyExamRun(profile, r, quizId);
      });
      profile = applyExamRun(profile, run, quizId);
      return profile;
    }

    var diskBefore = readRawMerged(localStorage, storageKey, quizId);
    var current = applyLocalDeltas(parseProfile(diskBefore, quizId));
    persistProfile(localStorage, storageKey, current);
    return current;
  }

  function publishProfileExamRun(storageKey, run) {
    if (!storageKey || !run || !run.id) return;
    emitMessage({
      type: 'profile-exam-run',
      storageKey: storageKey,
      run: run
    });
  }

  function saveProfileExamRun(opts) {
    opts = opts || {};
    var lockName = opts.lockName || opts.storageKey;
    if (!opts.storageKey || !opts.run || !opts.localStorage) return Promise.resolve(null);
    if (opts.skipLock) return Promise.resolve(writeProfileExamRun(opts));
    return runLocked(opts.locks, lockName, function () {
      return writeProfileExamRun(opts);
    });
  }

  function resetPendingForTests() {
    pendingGameAnswers.length = 0;
    pendingProfileAttempts = Object.create(null);
    pendingImportBatches = Object.create(null);
    pendingKeyedRecords = Object.create(null);
    pendingProfileExamRuns = Object.create(null);
    peerRawByKey = Object.create(null);
    peerHealPending = Object.create(null);
    peerHealReschedule = Object.create(null);
  }

  function closeForTests() {
    testBroadcastFn = null;
    if (broadcastChannel) {
      try {
        broadcastChannel.close();
      } catch (e) {}
      broadcastChannel = null;
    }
    resetPendingForTests();
  }

  if (typeof window !== 'undefined') {
    initChannel();
    installStoragePeerListener(
      function () {
        return localStorage;
      },
      function () {
        return typeof navigator !== 'undefined' ? navigator.locks : null;
      }
    );
  }

  return {
    publishGameAnswer: publishGameAnswer,
    publishProfileAttempt: publishProfileAttempt,
    publishImportBatch: publishImportBatch,
    publishKeyedRecord: publishKeyedRecord,
    publishProfileExamRun: publishProfileExamRun,
    peekGameAnswers: peekGameAnswers,
    drainGameAnswers: drainGameAnswers,
    peekProfileAttempts: peekProfileAttempts,
    peekImportBatches: peekImportBatches,
    drainProfileAttempts: drainProfileAttempts,
    drainImportBatches: drainImportBatches,
    peekKeyedRecords: peekKeyedRecords,
    drainKeyedRecords: drainKeyedRecords,
    peekProfileExamRuns: peekProfileExamRuns,
    drainProfileExamRuns: drainProfileExamRuns,
    mergeTopicStats: mergeTopicStats,
    parseProfile: parseProfile,
    applyProfileAttempt: applyProfileAttempt,
    applyImportBatch: applyImportBatch,
    applyExamRun: applyExamRun,
    mergeExamRuns: mergeExamRuns,
    mergeProfiles: mergeProfiles,
    writeProfileAttempt: writeProfileAttempt,
    saveProfileAttempt: saveProfileAttempt,
    writeProfileExamRun: writeProfileExamRun,
    saveProfileExamRun: saveProfileExamRun,
    writeImportMisses: writeImportMisses,
    saveImportMisses: saveImportMisses,
    recordCorrectDayMark: recordCorrectDayMark,
    mergeImportMisses: mergeImportMisses,
    newAttemptId: newAttemptId,
    runLocked: runLocked,
    setTestBroadcast: setTestBroadcast,
    resetPendingForTests: resetPendingForTests,
    closeForTests: closeForTests,
    ingestMessage: ingestMessage,
    validateMessage: validateMessage,
    notePeerRaw: notePeerRaw,
    readPeerRaw: readPeerRaw,
    readRawMerged: readRawMerged,
    installStoragePeerListener: installStoragePeerListener,
    handleStorageEvent: handleStorageEvent,
    mergeProfileStorageEvent: mergeProfileStorageEvent,
    writeProfileMergeHeal: writeProfileMergeHeal,
    profileCoversAttempt: profileCoversAttempt,
    profileCoversPendingDeltas: profileCoversPendingDeltas,
    MAX_RMW_ATTEMPTS: MAX_RMW_ATTEMPTS
  };
});
