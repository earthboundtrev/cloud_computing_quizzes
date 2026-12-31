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

  function topicStatsToPerDomain(topicStats, topicMap) {
    var perDomain = Object.create(null);
    var totalC = 0;
    var totalT = 0;
    Object.keys(topicStats || {}).forEach(function (topic) {
      var cell = topicStats[topic];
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
    if (totalT <= 0) return null;
    return {
      perDomain: perDomain,
      percent: (totalC / totalT) * 100,
      n: totalT
    };
  }

  function buildExamRunsFromLegacy(profile, quizId, catalog) {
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
      if (!ts || String(ts.mode) !== 'exam') return;
      var built = topicStatsToPerDomain(stats, topicMap);
      if (!built) return;
      runs.push({
        id: aid,
        mode: 'exam',
        quizId: quizId,
        at: ts.at,
        n: built.n,
        perDomain: built.perDomain,
        percent: built.percent
      });
    });
    return runs;
  }

  function normalizeExamRunRecord(raw, quizId) {
    if (!raw || typeof raw !== 'object' || String(raw.mode) !== 'exam') return null;
    var atNum = typeof raw.at === 'number' ? raw.at : parseInt(raw.at, 10);
    if (!isFinite(atNum) || atNum <= 0) return null;
    var n = Number(raw.n);
    if (!isFinite(n) || n <= 0) n = 0;
    var perDomain = Object.create(null);
    Object.keys(raw.perDomain || {}).forEach(function (d) {
      if (d === '__proto__' || d === 'constructor') return;
      var cell = raw.perDomain[d];
      if (!cell || typeof cell !== 'object') return;
      var t = Number(cell.t);
      var c = Number(cell.c);
      if (!isFinite(t) || t <= 0) return;
      if (!isFinite(c)) c = 0;
      if (c < 0) c = 0;
      if (c > t) c = t;
      perDomain[String(d)] = { c: Math.floor(c), t: Math.floor(t) };
    });
    if (!Object.keys(perDomain).length) return null;
    return {
      id: raw.id ? String(raw.id) : '',
      mode: 'exam',
      quizId: raw.quizId ? String(raw.quizId) : quizId,
      at: atNum,
      n: Math.floor(n) || undefined,
      perDomain: perDomain,
      percent: raw.percent != null ? Number(raw.percent) : undefined
    };
  }

  function unionExamRuns(lists) {
    var map = Object.create(null);
    lists.forEach(function (list) {
      (list || []).forEach(function (run) {
        if (!run) return;
        var key = run.id || String(run.at) + ':' + run.n;
        if (!map[key]) map[key] = run;
      });
    });
    return Object.keys(map)
      .map(function (k) {
        return map[k];
      })
      .sort(function (a, b) {
        return (a.at || 0) - (b.at || 0);
      });
  }

  function buildExamRuns(profile, quizId, catalog) {
    if (!profile) return [];
    var cat = catalog || catalogForQuiz(quizId);
    var fromNew = [];
    if (Array.isArray(profile.examRuns)) {
      profile.examRuns.forEach(function (row) {
        var norm = normalizeExamRunRecord(row, quizId);
        if (norm && (!norm.quizId || norm.quizId === quizId)) fromNew.push(norm);
      });
    }
    var fromLegacy = buildExamRunsFromLegacy(profile, quizId, cat);
    return unionExamRuns([fromLegacy, fromNew]);
  }

  function buildExamRunRecord(quizId, topicStats, questionCount, attemptId) {
    var cat = catalogForQuiz(quizId);
    var topicMap = topicToDomainMap(cat);
    var built = topicStatsToPerDomain(topicStats, topicMap);
    if (!built) return null;
    var merge = typeof CloudCramStorageMerge !== 'undefined' ? CloudCramStorageMerge : null;
    var id = attemptId;
    if (!id && merge && merge.newAttemptId) id = merge.newAttemptId();
    if (!id) id = 'er-' + Date.now().toString(36);
    return {
      id: id,
      mode: 'exam',
      quizId: quizId,
      at: Date.now(),
      n: questionCount || built.n,
      perDomain: built.perDomain,
      percent: built.percent
    };
  }

  function domainLabelMap(catalog) {
    var map = Object.create(null);
    if (!catalog || !catalog.bank) return map;
    var counts = Object.create(null);
    catalog.bank.forEach(function (row) {
      if (row.domainId == null || !row.topic) return;
      var d = String(row.domainId);
      if (!counts[d]) counts[d] = Object.create(null);
      counts[d][row.topic] = (counts[d][row.topic] || 0) + 1;
    });
    Object.keys(counts).forEach(function (d) {
      var best = '';
      var bestN = 0;
      Object.keys(counts[d]).forEach(function (topic) {
        if (counts[d][topic] > bestN) {
          bestN = counts[d][topic];
          best = topic;
        }
      });
      map[d] = best || 'Domain ' + d;
    });
    return map;
  }

  function domainRowsForUi(quizId, readiness) {
    var cat = catalogForQuiz(quizId);
    if (!cat || !readiness || !readiness.D) return [];
    var labels = domainLabelMap(cat);
    var rows = [];
    Object.keys(readiness.D).forEach(function (domId) {
      var pct = Math.round(Number(readiness.D[domId]) || 0);
      rows.push({
        id: domId,
        label: labels[domId] || 'Domain ' + domId,
        pct: pct
      });
    });
    rows.sort(function (a, b) {
      return a.pct - b.pct;
    });
    return rows;
  }

  function weakestDomainPresentation(quizId, readiness) {
    var rows = domainRowsForUi(quizId, readiness);
    if (!rows.length) return null;
    return rows[0];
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
      if (!merge || !merge.recordCorrectDayMark) {
        return;
      }
      merge.recordCorrectDayMark({
        storageKey: key,
        quizId: quizId,
        qKey: qKey,
        dateStr: dateStr,
        localStorage: localStorage,
        locks: typeof navigator !== 'undefined' ? navigator.locks : null,
      });
    } catch (e) {}
  }

  function formatReadinessPct(r) {
    var n = r && r.R != null ? Number(r.R) : 0;
    if (!isFinite(n)) n = 0;
    return Math.round(n);
  }

  function todayStr(nowMs) {
    var d = new Date(nowMs || Date.now());
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function maybeRecordDailySnapshot(quizId, nowMs) {
    if (!quizId) return Promise.resolve(null);
    var r = computeQuizReadiness(quizId, nowMs);
    if (r && r.missing) return Promise.resolve(null);
    var persist =
      typeof CloudCramReadinessPersist !== 'undefined' ? CloudCramReadinessPersist : null;
    if (!persist || !persist.recordDailySnapshot) return Promise.resolve(null);
    try {
      var ls = typeof localStorage !== 'undefined' ? localStorage : null;
      var locks = typeof navigator !== 'undefined' ? navigator.locks : null;
      if (!ls) return Promise.resolve(null);
      return persist
        .recordDailySnapshot({
          quizId: quizId,
          dateStr: todayStr(nowMs),
          readiness: r,
          localStorage: ls,
          locks: locks
        })
        .catch(function (errSnap) {
          if (typeof console !== 'undefined' && console.warn) {
            console.warn('[CloudCramReadinessHub] recordDailySnapshot failed', errSnap);
          }
          return null;
        });
    } catch (eSnap) {
      return Promise.resolve(null);
    }
  }

  return {
    catalogForQuiz: catalogForQuiz,
    computeQuizReadiness: computeQuizReadiness,
    formatReadinessPct: formatReadinessPct,
    recordCorrectDay: recordCorrectDay,
    buildExamRuns: buildExamRuns,
    buildExamRunRecord: buildExamRunRecord,
    normalizeExamRunRecord: normalizeExamRunRecord,
    domainLabelMap: domainLabelMap,
    domainRowsForUi: domainRowsForUi,
    weakestDomainPresentation: weakestDomainPresentation,
    maybeRecordDailySnapshot: maybeRecordDailySnapshot,
    srsForQuiz: srsForQuiz,
    profileKey: profileKey,
  };
});