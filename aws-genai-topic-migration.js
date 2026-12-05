/**
 * AWS GenAI topic stats migration (#66e): map legacy topic keys to 20 canonical labels.
 */
(function awsGenaiTopicMigration(global) {
  'use strict';

  var FLAG = 'aws_genai_topic_stats_mapped_v1';
  var PROFILE_KEY = 'study_sessions_profile_aws_genai';

  var RESERVED_TOPIC_KEYS = Object.create(null);
  RESERVED_TOPIC_KEYS.__proto__ = true;
  RESERVED_TOPIC_KEYS.constructor = true;
  RESERVED_TOPIC_KEYS.prototype = true;
  RESERVED_TOPIC_KEYS.toString = true;
  RESERVED_TOPIC_KEYS.valueOf = true;
  RESERVED_TOPIC_KEYS.hasOwnProperty = true;

  function isReservedTopicKey(key) {
    if (!key || typeof key !== 'string') {
      return true;
    }
    return Object.prototype.hasOwnProperty.call(RESERVED_TOPIC_KEYS, key);
  }

  function mapTable() {
    return global.AWS_GENAI_LEGACY_TOPIC_MAP || {};
  }

  function clampCount(n) {
    var x = typeof n === 'number' ? n : Number(n);
    if (!Number.isFinite(x)) {
      return 0;
    }
    x = Math.floor(x);
    if (x < 0) {
      return 0;
    }
    if (x > 1e9) {
      return 1e9;
    }
    return x;
  }

  function mergeStat(target, source) {
    if (!source || typeof source !== 'object') {
      return;
    }
    target.correct = clampCount(target.correct) + clampCount(source.correct);
    target.total = clampCount(target.total) + clampCount(source.total);
  }

  function resolveMappedTopic(topic, map) {
    if (Object.prototype.hasOwnProperty.call(map, topic)) {
      return map[topic];
    }
    return topic;
  }

  /** Remap topic-keyed stats: { correct, total } objects or numeric miss counts. */
  function remapTopicMap(stats) {
    if (!stats || typeof stats !== 'object') {
      return stats || {};
    }
    var map = mapTable();
    var out = Object.create(null);
    Object.keys(stats).forEach(function (topic) {
      if (isReservedTopicKey(topic)) {
        return;
      }
      var stat = stats[topic];
      var dest = resolveMappedTopic(topic, map);
      if (isReservedTopicKey(dest)) {
        return;
      }
      if (typeof stat === 'number' && !isNaN(stat)) {
        var miss = clampCount(stat);
        out[dest] = clampCount(out[dest]) + miss;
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
          if (isReservedTopicKey(id)) {
            return;
          }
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
          if (isReservedTopicKey(id)) {
            return;
          }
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
      normalizeProfile: normalizeProfile,
      mergeStat: mergeStat,
      isReservedTopicKey: isReservedTopicKey,
      clampCount: clampCount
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