/**
 * Schema for cloudcram_push_local_v1 — shared with #72, validated on read/import (#90).
 * schemaVersion 2 adds intensity, quiet hours, and lock-screen detail toggle (#203).
 * Never stores push endpoints, auth tokens, or subscription identifiers.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.CloudCramPushLocal = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var STORAGE_KEY = 'cloudcram_push_local_v1';
  var SCHEMA_VERSION = 2;
  var DEFAULT_TIME = '12:00';
  var DEFAULT_TIME_GENTLE = '19:00';
  var DEFAULT_QUIET_START = '22:00';
  var DEFAULT_QUIET_END = '08:00';
  var INTENSITY_PERSISTENT = 'persistent';
  var INTENSITY_GENTLE = 'gentle';
  var INTENSITY_OFF = 'off';
  var VALID_INTENSITY = {
    persistent: true,
    gentle: true,
    off: true
  };
  var MAX_TIMESTAMP_MS = 4102444800000;

  function intensityKeyAllowed(key) {
    return typeof key === 'string' && Object.prototype.hasOwnProperty.call(VALID_INTENSITY, key);
  }

  function clampTimestampMs(v) {
    var n = parseInt(v, 10);
    if (!isFinite(n) || isNaN(n)) return 0;
    if (n < 0) return 0;
    if (n > MAX_TIMESTAMP_MS) return MAX_TIMESTAMP_MS;
    return n;
  }

  function normalizeExplicitTime(raw) {
    if (raw == null || raw === '') return null;
    var parsed = parseHourMinute(String(raw));
    if (parsed == null) return null;
    return minutesToTime(parsed);
  }
  var FORBIDDEN_KEYS = {
    endpoint: true,
    subscription: true,
    auth: true,
    token: true,
    keys: true,
    p256dh: true,
    vapid: true
  };

  function isPlainObject(v) {
    return !!v && typeof v === 'object' && !Array.isArray(v);
  }

  function hasForbiddenKey(obj) {
    if (!isPlainObject(obj)) return false;
    return Object.keys(obj).some(function (k) {
      var lower = k.toLowerCase();
      if (FORBIDDEN_KEYS[lower]) return true;
      if (lower.indexOf('endpoint') >= 0) return true;
      if (lower.indexOf('subscription') >= 0) return true;
      if (lower.indexOf('token') >= 0 && lower !== 'explicittime') return true;
      return false;
    });
  }

  function parseHourMinute(s) {
    if (typeof s !== 'string') return null;
    var m = /^(\d{1,2}):(\d{2})$/.exec(s.trim());
    if (!m) return null;
    var h = parseInt(m[1], 10);
    var min = parseInt(m[2], 10);
    if (!isFinite(h) || !isFinite(min) || h < 0 || h > 23 || min < 0 || min > 59) return null;
    return h * 60 + min;
  }

  function minutesToTime(mins) {
    var h = Math.floor(mins / 60);
    var m = mins % 60;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  }

  /** @deprecated Use quiet-hours helpers in reminder-schedule.js for scheduling (#203). */
  function clampReminderMinutes(mins) {
    var lo = 8 * 60;
    var hi = 21 * 60 + 30;
    return Math.min(hi, Math.max(lo, mins));
  }

  function normalizeIntensity(raw) {
    var s = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
    return intensityKeyAllowed(s) ? s : INTENSITY_PERSISTENT;
  }

  function intensityToEnabled(intensity) {
    return intensity !== INTENSITY_OFF;
  }

  function normalizeQuietTime(raw, fallback) {
    var parsed = parseHourMinute(raw);
    if (parsed == null) parsed = parseHourMinute(fallback);
    if (parsed == null) parsed = 0;
    return minutesToTime(parsed);
  }

  function migrateIntensityFromRaw(raw) {
    var migratedKey =
      raw && typeof raw.intensity === 'string' ? raw.intensity.trim().toLowerCase() : '';
    if (intensityKeyAllowed(migratedKey)) {
      return migratedKey;
    }
    if (!raw || typeof raw !== 'object') {
      return INTENSITY_PERSISTENT;
    }
    if (raw.enabled === true) {
      return INTENSITY_GENTLE;
    }
    if (raw.explicitTime != null && raw.explicitTime !== '') {
      return INTENSITY_OFF;
    }
    return INTENSITY_PERSISTENT;
  }

  function defaultTimeForIntensity(intensity) {
    return intensity === INTENSITY_GENTLE ? DEFAULT_TIME_GENTLE : DEFAULT_TIME;
  }

  function bareDefaults() {
    return {
      intensity: INTENSITY_PERSISTENT,
      schemaVersion: SCHEMA_VERSION,
      enabled: true,
      time: DEFAULT_TIME,
      quietStart: DEFAULT_QUIET_START,
      quietEnd: DEFAULT_QUIET_END,
      showLockScreenDetails: false,
      streakNudgeEnabled: false,
      explicitTime: null,
      optInDismissCount: 0,
      lastOptInAskAt: 0,
      examDate: null,
      firstGoalMetAt: 0,
      permissionBannerAt: 0,
      hubPrePromptDismissCount: 0,
      lastHubPrePromptAt: 0
    };
  }

  function defaultSettings() {
    return normalizeSettings(bareDefaults());
  }

  function normalizeSettings(raw) {
    var d = bareDefaults();
    if (!isPlainObject(raw) || hasForbiddenKey(raw)) return d;

    var intensity = migrateIntensityFromRaw(raw);
    var rawIntensity = raw.intensity != null ? String(raw.intensity).trim().toLowerCase() : '';
    if (intensityKeyAllowed(rawIntensity)) {
      intensity = rawIntensity;
    }
    d.intensity = intensity;
    d.enabled = intensityToEnabled(intensity);
    if (raw.enabled === true && !raw.intensity) {
      d.enabled = true;
    }
    if (raw.enabled === false && raw.intensity) {
      d.enabled = intensityToEnabled(intensity);
    }

    d.schemaVersion = SCHEMA_VERSION;
    var parsedSchema = parseInt(raw.schemaVersion, 10);
    if (parsedSchema === 1 || parsedSchema === 2) {
      d.schemaVersion = parsedSchema;
    }

    d.streakNudgeEnabled = raw.streakNudgeEnabled === true;
    var timeRaw = raw.time;
    var parsed = parseHourMinute(timeRaw);
    if (parsed == null) parsed = parseHourMinute(defaultTimeForIntensity(intensity));
    d.time = minutesToTime(parsed);

    if (
      intensity === INTENSITY_PERSISTENT &&
      !raw.intensity &&
      raw.enabled === false &&
      (raw.explicitTime == null || raw.explicitTime === '')
    ) {
      d.time = DEFAULT_TIME;
    }

    d.quietStart = normalizeQuietTime(raw.quietStart, DEFAULT_QUIET_START);
    d.quietEnd = normalizeQuietTime(raw.quietEnd, DEFAULT_QUIET_END);
    var qs = parseHourMinute(d.quietStart);
    var qe = parseHourMinute(d.quietEnd);
    if (qs != null && qe != null && qs === qe) {
      d.quietStart = DEFAULT_QUIET_START;
      d.quietEnd = DEFAULT_QUIET_END;
    }

    d.showLockScreenDetails = raw.showLockScreenDetails === true;

    d.explicitTime = normalizeExplicitTime(raw.explicitTime);

    d.optInDismissCount = Math.max(0, Math.min(2, parseInt(raw.optInDismissCount, 10) || 0));
    d.lastOptInAskAt = clampTimestampMs(raw.lastOptInAskAt);
    d.firstGoalMetAt = clampTimestampMs(raw.firstGoalMetAt);
    d.permissionBannerAt = clampTimestampMs(raw.permissionBannerAt);
    d.hubPrePromptDismissCount = Math.max(0, Math.min(2, parseInt(raw.hubPrePromptDismissCount, 10) || 0));
    d.lastHubPrePromptAt = clampTimestampMs(raw.lastHubPrePromptAt);

    if (raw.examDate && /^\d{4}-\d{2}-\d{2}$/.test(String(raw.examDate))) {
      d.examDate = String(raw.examDate);
    }

    d.enabled = intensityToEnabled(d.intensity);
    d.schemaVersion = SCHEMA_VERSION;
    return d;
  }

  function readSettings(localStorage) {
    var ls = localStorage;
    if (!ls && typeof localStorage !== 'undefined') ls = localStorage;
    if (!ls) return defaultSettings();
    try {
      var raw = ls.getItem(STORAGE_KEY);
      if (!raw) return defaultSettings();
      return normalizeSettings(JSON.parse(raw));
    } catch (e) {
      return defaultSettings();
    }
  }

  function writeSettings(localStorage, settings) {
    if (!localStorage) return false;
    try {
      var norm = normalizeSettings(settings);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(norm));
      var g = typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : null;
      if (g && g.CloudCramSrs && typeof g.CloudCramSrs.onExamDateChanged === 'function') {
        try {
          g.CloudCramSrs.onExamDateChanged();
        } catch (eHook) {}
      }
      return true;
    } catch (e2) {
      return false;
    }
  }

  function validateBroadcastPayload(obj) {
    if (!isPlainObject(obj) || hasForbiddenKey(obj)) return null;
    return normalizeSettings(obj);
  }

  function migrateV1ToV2Snapshot(raw) {
    if (!isPlainObject(raw)) return defaultSettings();
    return normalizeSettings(raw);
  }

  return {
    STORAGE_KEY: STORAGE_KEY,
    SCHEMA_VERSION: SCHEMA_VERSION,
    DEFAULT_TIME: DEFAULT_TIME,
    DEFAULT_TIME_GENTLE: DEFAULT_TIME_GENTLE,
    DEFAULT_QUIET_START: DEFAULT_QUIET_START,
    DEFAULT_QUIET_END: DEFAULT_QUIET_END,
    INTENSITY_PERSISTENT: INTENSITY_PERSISTENT,
    INTENSITY_GENTLE: INTENSITY_GENTLE,
    INTENSITY_OFF: INTENSITY_OFF,
    defaultSettings: defaultSettings,
    normalizeSettings: normalizeSettings,
    migrateV1ToV2Snapshot: migrateV1ToV2Snapshot,
    readSettings: readSettings,
    writeSettings: writeSettings,
    validateBroadcastPayload: validateBroadcastPayload,
    parseHourMinute: parseHourMinute,
    minutesToTime: minutesToTime,
    clampReminderMinutes: clampReminderMinutes,
    hasForbiddenKey: hasForbiddenKey,
    intensityToEnabled: intensityToEnabled,
    normalizeIntensity: normalizeIntensity,
    intensityKeyAllowed: intensityKeyAllowed,
    clampTimestampMs: clampTimestampMs,
    normalizeExplicitTime: normalizeExplicitTime,
    MAX_TIMESTAMP_MS: MAX_TIMESTAMP_MS
  };
});