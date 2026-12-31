/**
 * Stash in-memory plan for ?mode=plan quiz launch (#101).
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.CloudCramDailyPlanLaunch = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var SESSION_KEY = 'cloudcram_plan_session_v1';
  var MAX_JSON_BYTES = 16384;
  var QUIZ_ID_RE = /^[a-z0-9_]{1,40}$/;
  var PHASES = {
    build: true,
    push: true,
    sprint: true,
    taper: true,
    exam_day: true
  };

  function writesBlocked() {
    return (
      typeof window !== 'undefined' &&
      window.cloudCramStorageWritesBlocked &&
      window.cloudCramStorageWritesBlocked()
    );
  }

  function isPlainObject(o) {
    return !!o && typeof o === 'object' && !Array.isArray(o);
  }

  function validateSplit(split) {
    if (!isPlainObject(split)) return null;
    var reviews = parseInt(split.reviews, 10);
    if (!Number.isFinite(reviews) || reviews < 0 || reviews > 500) return null;
    var byDomain = Object.create(null);
    if (isPlainObject(split.byDomain)) {
      var keys = Object.keys(split.byDomain);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        if (!Object.prototype.hasOwnProperty.call(split.byDomain, k)) continue;
        if (k === '__proto__' || k === 'constructor' || k === 'prototype') return null;
        var n = parseInt(split.byDomain[k], 10);
        if (!Number.isFinite(n) || n < 0 || n > 500) return null;
        byDomain[String(k)] = n;
      }
    }
    return { reviews: reviews, byDomain: byDomain };
  }

  function validatePlanSession(parsed, quizId) {
    if (!isPlainObject(parsed)) return null;
    if (!QUIZ_ID_RE.test(String(parsed.quizId || ''))) return null;
    if (quizId != null && String(parsed.quizId) !== String(quizId)) return null;
    if (!PHASES[String(parsed.phase || '')]) return null;
    var total = parseInt(parsed.total, 10);
    if (!Number.isFinite(total) || total < 0 || total > 500) return null;
    var split = validateSplit(parsed.split);
    if (!split) return null;
    var taper = parsed.taper === true;
    var at = parseInt(parsed.at, 10);
    if (!Number.isFinite(at) || at < 0) at = 0;
    return {
      quizId: String(parsed.quizId),
      phase: String(parsed.phase),
      total: total,
      split: split,
      taper: taper,
      at: at
    };
  }

  function stash(plan) {
    if (!plan || !plan.quizId || writesBlocked()) return false;
    var payload = validatePlanSession(
      {
        quizId: String(plan.quizId),
        phase: plan.phase,
        total: plan.planTotal,
        split: plan.split,
        taper: plan.phase === 'taper',
        at: Date.now()
      },
      null
    );
    if (!payload) return false;
    var json = JSON.stringify(payload);
    if (json.length > MAX_JSON_BYTES) return false;
    try {
      sessionStorage.setItem(SESSION_KEY, json);
      return true;
    } catch (e) {
      return false;
    }
  }

  function peek(quizId) {
    try {
      var raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw || raw.length > MAX_JSON_BYTES) {
        if (raw) clear();
        return null;
      }
      var parsed = JSON.parse(raw);
      var valid = validatePlanSession(parsed, quizId);
      if (!valid) {
        clear();
        return null;
      }
      return valid;
    } catch (e2) {
      clear();
      return null;
    }
  }

  function clear() {
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch (e3) {}
  }

  return {
    SESSION_KEY: SESSION_KEY,
    MAX_JSON_BYTES: MAX_JSON_BYTES,
    validatePlanSession: validatePlanSession,
    stash: stash,
    peek: peek,
    clear: clear
  };
});