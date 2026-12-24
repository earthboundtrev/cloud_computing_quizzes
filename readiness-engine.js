/**
 * Readiness engine v2 (#99): pure function — no UI, no storage.
 * readiness(srsRecords, examRuns, objectives, now) -> { R, D, capped, thin, estimate }
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.CloudCramReadiness = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var MS_PER_DAY = 86400000;
  var THIN_BANK_MIN = 20;
  var THIN_BANK_CAP = 60;
  var WEAK_DOMAIN_PADDING = 25;
  var EXAM_BLEND_WINDOW_DAYS = 21;
  var EXAM_BLEND_SRS = 0.7;
  var EXAM_BLEND_EXAM = 0.3;
  var DECAY_HALF_LIFE_DAYS = 14;
  var PASSING_RUNS_REQUIRED = 2;

  /** Maps real #75 `srs.js` ladder `step` after due-correct reviews (step 1 = miss only). */
  var STEP_MASTERY = Object.create(null);
  STEP_MASTERY[2] = 0.3;
  STEP_MASTERY[3] = 0.5;
  STEP_MASTERY[4] = 0.7;
  STEP_MASTERY[5] = 0.85;
  Object.freeze(STEP_MASTERY);

  function parseYmdLocal(s) {
    var p = String(s || '').split('-');
    if (p.length !== 3) return null;
    var y = parseInt(p[0], 10);
    var m = parseInt(p[1], 10);
    var d = parseInt(p[2], 10);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
  }

  function ymdFromMs(ms) {
    var dt = new Date(ms);
    return (
      dt.getFullYear() +
      '-' +
      String(dt.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(dt.getDate()).padStart(2, '0')
    );
  }

  function addDaysYmd(ymd, n) {
    var d = parseYmdLocal(ymd);
    if (!d) return ymd;
    d.setDate(d.getDate() + n);
    return ymdFromMs(d.getTime());
  }

  /** First ms at local midnight on the day after `due` (when decay overdue clock starts). */
  function overdueEpochMs(dueYmd) {
    var dayAfter = addDaysYmd(dueYmd, 1);
    var d = parseYmdLocal(dayAfter);
    return d ? d.getTime() : null;
  }

  function daysOverdueFractional(dueYmd, nowMs) {
    if (!dueYmd) return 0;
    var start = overdueEpochMs(dueYmd);
    if (start == null || nowMs < start) return 0;
    return (nowMs - start) / MS_PER_DAY;
  }

  function decayMultiplier(daysOverdue) {
    if (daysOverdue <= 0) return 1;
    return Math.pow(0.5, daysOverdue / DECAY_HALF_LIFE_DAYS);
  }

  function isLastWrong(rec) {
    if (!rec) return false;
    if (rec.lastOutcome === 'wrong') return true;
    if (rec.lastOutcome === 'correct') return false;
    if (rec.phase === 'mastered_check') return false;
    // #75 SRS miss: reset to step 1 and clear lastForwardDate (no lastOutcome field).
    return Number(rec.step) === 1 && !rec.lastForwardDate;
  }

  function masteryForSrsStep(step) {
    if (typeof step !== 'number' || !Number.isFinite(step)) return 0;
    if (Object.prototype.hasOwnProperty.call(STEP_MASTERY, step)) {
      return STEP_MASTERY[step];
    }
    if (step > 5) return 1;
    return 0;
  }

  function baseMasteryFromRecord(rec, isMasteredOnly) {
    if (isMasteredOnly) return 1;
    if (!rec) return 0;
    if (isLastWrong(rec)) return 0.1;
    var phase = rec.phase;
    if (phase === 'mastered_check') return 1;
    return masteryForSrsStep(rec.step);
  }

  function itemMastery(rec, nowMs, masteredOnly) {
    var base = baseMasteryFromRecord(rec, masteredOnly);
    if (base <= 0) return 0;
    var due = rec && rec.due;
    if (!due || masteredOnly) return base;
    var daysOd = daysOverdueFractional(due, nowMs);
    return base * decayMultiplier(daysOd);
  }

  function normalizeSrsRecords(input) {
    var items = Object.create(null);
    var mastered = Object.create(null);
    if (!input || typeof input !== 'object') {
      return { items: items, mastered: mastered };
    }
    if (input.items && typeof input.items === 'object') {
      Object.keys(input.items).forEach(function (k) {
        var raw = input.items[k];
        if (!raw || typeof raw !== 'object') return;
        items[k] = {
          step: raw.step,
          phase: raw.phase,
          due: raw.due,
          lastReviewed: raw.lastReviewed,
          lastForwardDate: raw.lastForwardDate,
          lastOutcome: raw.lastOutcome
        };
      });
    }
    if (input.mastered && typeof input.mastered === 'object') {
      Object.keys(input.mastered).forEach(function (k) {
        if (input.mastered[k]) mastered[k] = true;
      });
    }
    return { items: items, mastered: mastered };
  }

  function normalizeObjectives(objectives) {
    var out = {
      bank: [],
      domainWeights: Object.create(null),
      passMark: { percent: 70 }
    };
    if (!objectives || typeof objectives !== 'object') return out;

    if (Array.isArray(objectives.bank)) {
      objectives.bank.forEach(function (row) {
        if (!row || row.id == null) return;
        if (row.domainId == null || row.domainId === '') return;
        out.bank.push({ id: String(row.id), domainId: row.domainId });
      });
    }

    if (Array.isArray(objectives.domains)) {
      objectives.domains.forEach(function (d) {
        if (!d || d.id == null || d.weight == null) return;
        var key = domainKey(d.id);
        out.domainWeights[key] = Number(d.weight);
      });
    } else if (objectives.domainWeights && typeof objectives.domainWeights === 'object') {
      Object.keys(objectives.domainWeights).forEach(function (k) {
        out.domainWeights[domainKey(k)] = Number(objectives.domainWeights[k]);
      });
    }

    if (objectives.passMark && typeof objectives.passMark === 'object') {
      out.passMark = objectives.passMark;
    } else if (objectives.passingPercent != null) {
      out.passMark = { percent: Number(objectives.passingPercent) };
    }

    return out;
  }

  function domainKey(id) {
    return String(id);
  }

  function clampExamCounts(cell) {
    if (!cell || typeof cell !== 'object') return null;
    var t = Number(cell.t);
    if (!Number.isFinite(t) || t <= 0) return null;
    var c = Number(cell.c);
    if (!Number.isFinite(c)) c = 0;
    if (c < 0) c = 0;
    if (c > t) c = t;
    return { c: c, t: t };
  }

  function examRunPercent(run) {
    if (!run || typeof run !== 'object') return null;
    if (run.percent != null && !isNaN(Number(run.percent))) return clampPercent(Number(run.percent));
    if (run.scorePercent != null && !isNaN(Number(run.scorePercent))) {
      return clampPercent(Number(run.scorePercent));
    }
    if (run.scaledScore != null && run.scale != null) {
      var scale = Number(run.scale);
      if (scale > 0) return clampPercent((Number(run.scaledScore) / scale) * 100);
    }
    var per = run.perDomain;
    if (!per || typeof per !== 'object') return null;
    var c = 0;
    var t = 0;
    Object.keys(per).forEach(function (d) {
      var pair = clampExamCounts(per[d]);
      if (!pair) return;
      c += pair.c;
      t += pair.t;
    });
    if (t <= 0) return null;
    return clampPercent((c / t) * 100);
  }

  function examDomainAccuracy(run, domainId) {
    if (!run || !run.perDomain) return null;
    var cell = run.perDomain[domainKey(domainId)] || run.perDomain[domainId];
    var pair = clampExamCounts(cell);
    if (!pair) return null;
    return clampPercent((pair.c / pair.t) * 100);
  }

  function isExamRun(run) {
    return !!(run && String(run.mode) === 'exam');
  }

  function runInBlendWindow(run, nowMs) {
    var at = run.at;
    if (at == null) return false;
    var atMs = typeof at === 'number' ? at : Date.parse(String(at));
    if (!atMs || isNaN(atMs)) return false;
    var days = (nowMs - atMs) / MS_PER_DAY;
    return days >= 0 && days <= EXAM_BLEND_WINDOW_DAYS;
  }

  function blendedDomainExamAccuracy(examRuns, domainId, nowMs) {
    if (!Array.isArray(examRuns)) return null;
    var sum = 0;
    var n = 0;
    examRuns.forEach(function (run) {
      if (!isExamRun(run) || !runInBlendWindow(run, nowMs)) return;
      var acc = examDomainAccuracy(run, domainId);
      if (acc == null) return;
      sum += acc;
      n += 1;
    });
    if (n === 0) return null;
    return sum / n;
  }

  function isPassingRun(run, passMark) {
    passMark = passMark || {};
    if (passMark.scaled != null && run && run.scaledScore != null) {
      return Number(run.scaledScore) >= Number(passMark.scaled);
    }
    var pct = examRunPercent(run);
    if (pct == null) return false;
    var need = passMark.percent != null ? Number(passMark.percent) : 70;
    return pct >= need;
  }

  function examRunAtMs(run) {
    if (!run || run.at == null) return null;
    var atMs = typeof run.at === 'number' ? run.at : Date.parse(String(run.at));
    if (!atMs || isNaN(atMs)) return null;
    return atMs;
  }

  function isRunEligibleForEstimate(run, nowMs) {
    if (!isExamRun(run)) return false;
    if (run.at != null && run.at !== '') {
      var atMs = examRunAtMs(run);
      if (atMs == null) return false;
      return atMs <= nowMs;
    }
    return true;
  }

  function countPassingRuns(examRuns, passMark, nowMs) {
    if (!Array.isArray(examRuns)) return 0;
    var n = 0;
    examRuns.forEach(function (run) {
      if (!isRunEligibleForEstimate(run, nowMs)) return;
      if (isPassingRun(run, passMark)) n += 1;
    });
    return n;
  }

  function readiness(srsRecords, examRuns, objectives, now) {
    var nowMs = typeof now === 'number' ? now : Date.now();
    var norm = normalizeSrsRecords(srsRecords);
    var obj = normalizeObjectives(objectives);

    var byDomain = Object.create(null);
    var thin = Object.create(null);
    var counts = Object.create(null);

    obj.bank.forEach(function (row) {
      if (row.domainId == null || row.domainId === '') return;
      var d = domainKey(row.domainId);
      counts[d] = (counts[d] || 0) + 1;
      if (!byDomain[d]) byDomain[d] = 0;
      var qid = row.id;
      var rec = norm.items[qid];
      var m;
      if (norm.mastered[qid] && !rec) {
        m = itemMastery(null, nowMs, true);
      } else if (rec) {
        m = itemMastery(rec, nowMs, false);
      } else {
        m = 0;
      }
      byDomain[d] += m;
    });

    var D = Object.create(null);
    var Dprime = Object.create(null);
    var minD = 100;
    var hasDomain = false;

    Object.keys(counts).forEach(function (d) {
      hasDomain = true;
      var nd = counts[d] || 0;
      var raw = nd > 0 ? (byDomain[d] / nd) * 100 : 0;
      raw = clampPercent(raw);
      if (nd < THIN_BANK_MIN) {
        thin[d] = true;
        if (raw > THIN_BANK_CAP) raw = THIN_BANK_CAP;
      }
      D[d] = round2(raw);
      var examAcc = blendedDomainExamAccuracy(examRuns, d, nowMs);
      var blended = examAcc != null ? EXAM_BLEND_SRS * D[d] + EXAM_BLEND_EXAM * examAcc : D[d];
      Dprime[d] = round2(clampPercent(blended));
      if (Dprime[d] < minD) minD = Dprime[d];
    });

    if (!hasDomain) {
      return { R: 0, D: D, capped: false, thin: thin, estimate: true };
    }

    var weights = obj.domainWeights;
    var domainCount = Object.keys(Dprime).length;
    var defaultW = domainCount > 0 ? 1 / domainCount : 0;
    var wSum = 0;
    var weighted = 0;
    Object.keys(Dprime).forEach(function (d) {
      var w = weights[d];
      if (typeof w !== 'number' || !Number.isFinite(w) || w < 0) {
        w = defaultW;
      }
      wSum += w;
      weighted += w * Dprime[d];
    });
    var Rraw = wSum > 0 ? weighted / wSum : 0;
    var capCeiling = round2(minD + WEAK_DOMAIN_PADDING);
    var Rrounded = round2(Rraw);
    var capped = Rrounded > capCeiling;
    var R = clampPercent(capped ? capCeiling : Rrounded);

    var passing = countPassingRuns(examRuns, obj.passMark, nowMs);
    var estimate = passing < PASSING_RUNS_REQUIRED;

    return {
      R: round2(R),
      D: Dprime,
      capped: capped,
      thin: thin,
      estimate: estimate
    };
  }

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function clampPercent(n) {
    if (!Number.isFinite(n)) return 0;
    if (n < 0) return 0;
    if (n > 100) return 100;
    return n;
  }

  return {
    readiness: readiness,
    itemMastery: itemMastery,
    baseMasteryFromRecord: baseMasteryFromRecord,
    masteryForSrsStep: masteryForSrsStep,
    daysOverdueFractional: daysOverdueFractional,
    decayMultiplier: decayMultiplier,
    examRunPercent: examRunPercent,
    normalizeSrsRecords: normalizeSrsRecords,
    THIN_BANK_MIN: THIN_BANK_MIN,
    THIN_BANK_CAP: THIN_BANK_CAP,
    WEAK_DOMAIN_PADDING: WEAK_DOMAIN_PADDING,
    EXAM_BLEND_WINDOW_DAYS: EXAM_BLEND_WINDOW_DAYS,
    STEP_MASTERY: STEP_MASTERY
  };
});