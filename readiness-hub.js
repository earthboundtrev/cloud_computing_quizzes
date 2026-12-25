/**
 * Readiness + correct-day mastery bridge (#69) using readiness-engine.js (#99).
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.CloudCramReadinessHub = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function reApi() {
    return typeof CloudCramReadiness !== 'undefined' ? CloudCramReadiness : null;
  }

  function srsApi() {
    return typeof CloudCramSrs !== 'undefined' ? CloudCramSrs : null;
  }

  function catalogForQuiz(quizId) {
    if (typeof window !== 'undefined' && window.CLOUDCRAM_READINESS_CATALOG) {
      return window.CLOUDCRAM_READINESS_CATALOG[quizId] || null;
    }
    return null;
  }

  function profileKey(quizId) {
    return 'study_sessions_profile_' + quizId;
  }

  function readProfile(quizId) {
    try {
      var ls = typeof localStorage !== 'undefined' ? localStorage : null;
      if (!ls) return null;
      var raw = ls.getItem(profileKey(quizId));
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function topicToDomainMap(catalog) {
    var map = Object.create(null);
    if (!catalog || !catalog.bank) return map;
    catalog.bank.forEach(function (row) {
      if (row.topic && row.domainId != null) {
        map[row.topic] = String(row.domainId);
      }
    });
    return map;
  }

  function buildExamRuns(profile, quizId, catalog) {
    var runs = [];
    if (!profile) return runs;
    var topicMap = topicToDomainMap(catalog || catalogForQuiz(quizId));
    var attempts = profile.sessionAttempts;
    if (!attempts || typeof attempts !== 'object') return runs;
    var meta = profile.examRunMeta || Object.create(null);
    Object.keys(attempts).forEach(function (aid) {
      var ts = meta[aid];
      var stats = attempts[aid];
      if (!stats || typeof stats !== 'object') return;
      if (!ts || !ts.mode) return;
      var perDomain = Object.create(null);
      var totalC = 0;
      var totalT = 0;
      Object.keys(stats).forEach(function (topic) {
        var cell = stats[topic];
        if (!cell || typeof cell !== 'object') return;
        var t = Number(cell.total) || 0;
        var c = Number(cell.correct) || 0;
        if (t <= 0) return;
        if (c > t) c = t;
        var domKey = topicMap[topic] || topic;
        if (!perDomain[domKey]) perDomain[domKey] = { c: 0, t: 0 };
        perDomain[domKey].c += c;
        perDomain[domKey].t += t;
        totalC += c;
        totalT += t;
      });
      if (totalT <= 0) return;
      if (!ts || !ts.mode) return;
      runs.push({
        mode: ts.mode,
        at: ts.at,
        perDomain: perDomain,
        percent: (totalC / totalT) * 100,
      });
    });
    return runs;
  }

  function srsForQuiz(quizId, catalog) {
    var srs = srsApi();
    var state = { items: Object.create(null), mastered: Object.create(null) };
    if (srs && srs.loadState) {
      state = srs.loadState();
    }
    var items = Object.create(null);
    var mastered = Object.create(null);
    var prefix = quizId + ':';
    Object.keys(state.items || {}).forEach(function (k) {
      if (k.indexOf(prefix) === 0) items[k] = state.items[k];
    });
    Object.keys(state.mastered || {}).forEach(function (k) {
      if (k.indexOf(prefix) === 0) mastered[k] = true;
    });
    var profile = readProfile(quizId);
    var marks = profile && profile.correctDayMarks;
    if (marks && catalog && catalog.bank) {
      catalog.bank.forEach(function (row) {
        var key = row.qKey || quizId + ':' + row.id;
        var days = marks[key];
        if (days && Object.keys(days).length >= 2) {
          mastered[key] = true;
        }
      });
    }
    return { items: items, mastered: mastered };
  }

  function computeQuizReadiness(quizId, nowMs) {
    var re = reApi();
    var cat = catalogForQuiz(quizId);
    if (!re || !cat || !cat.bank) {
      return { R: 0, estimate: true, missing: true };
    }
    var objectives = {
      bank: cat.bank.map(function (row) {
        return { id: row.qKey || row.id, domainId: row.domainId };
      }),
      domains: cat.domains || [{ id: '1', weight: 1 }],
      passMark: cat.passMark || { percent: 70 },
    };
    var profile = readProfile(quizId);
    var examRuns = buildExamRuns(profile, quizId);
    var srs = srsForQuiz(quizId, cat);
    return re.readiness(srs, examRuns, objectives, nowMs || Date.now());
  }

  function recordCorrectDay(quizId, qKey, dateStr) {
    if (!quizId || !qKey || !dateStr) return;
    try {
      if (window.cloudCramStorageWritesBlocked && window.cloudCramStorageWritesBlocked()) return;
      var key = profileKey(quizId);
      var merge = typeof CloudCramStorageMerge !== 'undefined' ? CloudCramStorageMerge : null;
      if (merge && merge.recordCorrectDayMark) {
        merge.recordCorrectDayMark({
          storageKey: key,
          quizId: quizId,
          qKey: qKey,
          dateStr: dateStr,
          localStorage: localStorage,
          locks: typeof navigator !== 'undefined' ? navigator.locks : null,
        });
        return;
      }
      var raw = localStorage.getItem(key);
      var profile = merge ? merge.parseProfile(raw, quizId) : raw ? JSON.parse(raw) : { quizId: quizId };
      profile.correctDayMarks = profile.correctDayMarks || Object.create(null);
      var entry = profile.correctDayMarks[qKey] || Object.create(null);
      entry[dateStr] = true;
      profile.correctDayMarks[qKey] = entry;
      localStorage.setItem(key, JSON.stringify(profile));
    } catch (e) {}
  }

  function formatReadinessPct(r) {
    var n = r && r.R != null ? Number(r.R) : 0;
    if (!isFinite(n)) n = 0;
    return Math.round(n);
  }

  return {
    catalogForQuiz: catalogForQuiz,
    computeQuizReadiness: computeQuizReadiness,
    formatReadinessPct: formatReadinessPct,
    recordCorrectDay: recordCorrectDay,
    buildExamRuns: buildExamRuns,
    srsForQuiz: srsForQuiz,
    profileKey: profileKey,
  };
});