/**
 * AWS GenAI topic stats migration (#66e): map legacy topic keys to 20 canonical labels.
 */
(function awsGenaiTopicMigration(global) {
  'use strict';

  var FLAG = 'aws_genai_topic_stats_mapped_v1';
  var PROFILE_KEY = 'study_sessions_profile_aws_genai';

  function mapTable() {
    return global.AWS_GENAI_LEGACY_TOPIC_MAP || {};
  }

  function mergeStat(target, source) {
    if (!source || typeof source !== 'object') {
      return;
    }
    target.correct = (target.correct || 0) + (source.correct || 0);
    target.total = (target.total || 0) + (source.total || 0);
  }

  /** Remap topic-keyed stats: { correct, total } objects or numeric miss counts. */
  function remapTopicMap(stats) {
    if (!stats || typeof stats !== 'object') {
      return stats || {};
    }
    var map = mapTable();
    var out = Object.create(null);
    Object.keys(stats).forEach(function (topic) {
      var stat = stats[topic];
      var dest = map[topic] || topic;
      if (typeof stat === 'number' && !isNaN(stat)) {
        out[dest] = (out[dest] || 0) + stat;
        return;
      }
      if (stat && typeof stat === 'object') {
        if (!out[dest]) {
          out[dest] = { correct: 0, total: 0 };
        }
        mergeStat(out[dest], stat);
      }
    });
    return out;
  }

  function normalizeProfile(profile) {
    if (!profile || typeof profile !== 'object') {
      return profile;
    }
    if (profile.topicStats) {
      profile.topicStats = remapTopicMap(profile.topicStats);
    }
    if (profile.topicMissesFromImports) {
      profile.topicMissesFromImports = remapTopicMap(profile.topicMissesFromImports);
    }
    if (profile.sessionAttempts) {
      if (Array.isArray(profile.sessionAttempts)) {
        profile.sessionAttempts.forEach(function (attempt) {
          if (attempt && attempt.topicStats) {
            attempt.topicStats = remapTopicMap(attempt.topicStats);
          }
        });
      } else if (typeof profile.sessionAttempts === 'object') {
        Object.keys(profile.sessionAttempts).forEach(function (id) {
          profile.sessionAttempts[id] = remapTopicMap(profile.sessionAttempts[id]);
        });
      }
    }
    if (profile.importBatches) {
      if (Array.isArray(profile.importBatches)) {
        profile.importBatches.forEach(function (batch) {
          if (batch && batch.topicMisses) {
            batch.topicMisses = remapTopicMap(batch.topicMisses);
          }
        });
      } else if (typeof profile.importBatches === 'object') {
        Object.keys(profile.importBatches).forEach(function (id) {
          profile.importBatches[id] = remapTopicMap(profile.importBatches[id]);
        });
      }
    }
    return profile;
  }

  global.CloudCramAwsGenaiProfile = { normalize: normalizeProfile };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      FLAG: FLAG,
      PROFILE_KEY: PROFILE_KEY,
      remapTopicMap: remapTopicMap,
      normalizeProfile: normalizeProfile
    };
  }

  if (
    global.cloudCramStorageWritesBlocked &&
    global.cloudCramStorageWritesBlocked()
  ) {
    return;
  }
  if (!global.localStorage) {
    return;
  }

  try {
    var raw = global.localStorage.getItem(PROFILE_KEY);
    if (raw && global.localStorage.getItem(FLAG) !== 'true') {
      var profile = JSON.parse(raw);
      profile = normalizeProfile(profile);
      profile.quizId = 'aws_genai';
      global.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      global.localStorage.setItem(FLAG, 'true');
    } else if (!raw) {
      global.localStorage.setItem(FLAG, 'true');
    }
  } catch (e) {
    /* ignore */
  }
})(typeof window !== 'undefined' ? window : global);