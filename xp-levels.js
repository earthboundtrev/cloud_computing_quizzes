/**
 * XP awards and level math (#69). Pure logic — storage lives in gamification.js.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.CloudCramXp = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var XP_CORRECT = 10;
  var XP_WRONG = 3;
  var XP_DAILY_GOAL = 20;
  var XP_SESSION_COMPLETE = 50;
  var XP_DAY_EXTRA_MAX = 2;
  /** Reserved for #75 SRS due-review hook — not awarded in #69. */
  var XP_DUE_REVIEW = 12;

  function clampInt(n, min, max) {
    if (typeof n !== 'number' || !isFinite(n)) return min;
    n = Math.floor(n);
    if (n < min) return min;
    if (n > max) return max;
    return n;
  }

  function clampTotalXp(raw) {
    if (typeof raw === 'string' && raw.trim() !== '') {
      var parsed = parseInt(raw, 10);
      if (isFinite(parsed)) return clampInt(parsed, 0, 50000000);
    }
    if (typeof raw === 'number' && isFinite(raw) && raw >= 0) {
      return clampInt(raw, 0, 50000000);
    }
    return 0;
  }

  function xpToNextLevel(level) {
    var n = clampInt(level, 1, 100000);
    return 100 + 50 * (n - 1);
  }

  function cumulativeXpForLevel(level) {
    var lv = clampInt(level, 1, 100000);
    if (lv <= 1) return 0;
    var total = 0;
    for (var i = 1; i < lv; i++) {
      total += xpToNextLevel(i);
    }
    return total;
  }

  function levelFromTotalXp(totalXp) {
    var xp = clampTotalXp(totalXp);
    var level = 1;
    while (xp >= cumulativeXpForLevel(level + 1)) {
      level += 1;
      if (level > 50000) break;
    }
    return level;
  }

  function levelProgress(totalXp) {
    var xp = clampTotalXp(totalXp);
    var level = levelFromTotalXp(xp);
    var floorXp = cumulativeXpForLevel(level);
    var nextNeed = xpToNextLevel(level);
    var inLevel = xp - floorXp;
    return {
      level: level,
      totalXp: xp,
      inLevel: inLevel,
      toNext: nextNeed,
      pct: nextNeed > 0 ? Math.min(1, inLevel / nextNeed) : 1
    };
  }

  function isSessMarkerKey(k) {
    return String(k).indexOf('xp:sess:') === 0;
  }

  function normalizeXpEvents(raw) {
    var out = Object.create(null);
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    Object.keys(raw).forEach(function (k) {
      if (!k || k.indexOf('__') === 0) return;
      var amt = clampInt(parseInt(raw[k], 10) || 0, 0, 500);
      if (amt > 0 || (amt === 0 && isSessMarkerKey(k))) {
        out[String(k)] = amt;
      }
    });
    return out;
  }

  function sumXpEvents(events) {
    var total = 0;
    Object.keys(events || {}).forEach(function (k) {
      if (isSessMarkerKey(k) && events[k] === 0) return;
      total += events[k];
    });
    return total;
  }

  function reconcileTotalXp(state) {
    var events = normalizeXpEvents(state.xpEvents);
    state.xpEvents = events;
    var sum = sumXpEvents(events);
    var stored = clampTotalXp(state.totalXp);
    state.totalXp = sum > stored ? sum : stored;
    if (state.totalXp > sum) {
      /* legacy totalXp without event ledger — keep until new awards extend ledger */
    }
    return state;
  }

  function mergeXpEvents(a, b) {
    var out = normalizeXpEvents(a);
    var other = normalizeXpEvents(b);
    Object.keys(other).forEach(function (k) {
      if (!out[k] || other[k] > out[k]) {
        out[k] = other[k];
      }
    });
    return out;
  }

  function grantXpEvent(state, eventId, amount) {
    amount = clampInt(amount, 0, 500);
    if (!eventId) {
      return { state: state, awarded: 0, eventId: null };
    }
    if (amount <= 0 && !isSessMarkerKey(eventId)) {
      return { state: state, awarded: 0, eventId: String(eventId) };
    }
    var id = String(eventId);
    state.xpEvents = state.xpEvents || Object.create(null);
    if (Object.prototype.hasOwnProperty.call(state.xpEvents, id)) {
      return { state: state, awarded: 0, eventId: id };
    }
    state.xpEvents[id] = amount;
    if (amount > 0) {
      state.totalXp = clampTotalXp(state.totalXp) + amount;
    }
    return { state: state, awarded: amount, eventId: id };
  }

  function bumpXpEvent(state, eventId, newAmount) {
    newAmount = clampInt(newAmount, 0, 500);
    if (!eventId || newAmount <= 0) {
      return { state: state, awarded: 0, eventId: eventId || null };
    }
    var id = String(eventId);
    state.xpEvents = state.xpEvents || Object.create(null);
    var prev = state.xpEvents[id] || 0;
    if (newAmount <= prev) {
      return { state: state, awarded: 0, eventId: id };
    }
    var delta = newAmount - prev;
    state.xpEvents[id] = newAmount;
    state.totalXp = clampTotalXp(state.totalXp) + delta;
    return { state: state, awarded: delta, eventId: id };
  }

  function sessKey(sessionId, questionId) {
    return 'xp:sess:' + String(sessionId) + ':' + String(questionId);
  }

  function dayFullKey(dateStr, questionId) {
    return 'xp:dayfull:' + String(dateStr) + ':' + String(questionId);
  }

  function dayExtraKey(dateStr, questionId) {
    return 'xp:dayextra:' + String(dateStr) + ':' + String(questionId);
  }

  function goalBonusKey(dateStr) {
    return 'xp:goal:' + String(dateStr);
  }

  function sessionCompleteKey(sessionId) {
    return 'xp:complete:' + String(sessionId);
  }

  /** #75 hook — award due-review XP once per reviewEventId when SRS lands. */
  function dueReviewKey(reviewEventId) {
    return 'xp:review:' + String(reviewEventId);
  }

  function awardAnswerXp(state, opts) {
    opts = opts || {};
    var sessionId = opts.sessionId;
    var questionId = opts.questionId;
    var isCorrect = !!opts.isCorrect;
    var today = String(opts.today || '');
    if (!sessionId || !questionId || !today) {
      return { state: state, awarded: 0, breakdown: null };
    }
    reconcileTotalXp(state);
    var sk = sessKey(sessionId, questionId);
    if (state.xpEvents && Object.prototype.hasOwnProperty.call(state.xpEvents, sk)) {
      return { state: state, awarded: 0, breakdown: { kind: 'same_session' } };
    }
    var full = isCorrect ? XP_CORRECT : XP_WRONG;
    var fk = dayFullKey(today, questionId);
    var ek = dayExtraKey(today, questionId);
    var amount = 0;
    var kind = 'full';
    if (!Object.prototype.hasOwnProperty.call(state.xpEvents, fk)) {
      amount = full;
    } else {
      var extraSoFar = state.xpEvents[ek] || 0;
      if (extraSoFar >= XP_DAY_EXTRA_MAX) {
        amount = 0;
        kind = 'day_cap';
      } else {
        amount = XP_DAY_EXTRA_MAX - extraSoFar;
        kind = 'day_extra';
      }
    }
    var awarded = 0;
    if (amount > 0) {
      grantXpEvent(state, sk, 0);
      if (kind === 'full') {
        var rFull = grantXpEvent(state, fk, amount);
        awarded += rFull.awarded;
      } else {
        var rEx = bumpXpEvent(state, ek, extraSoFar + amount);
        awarded += rEx.awarded;
      }
    } else {
      grantXpEvent(state, sk, 0);
    }
    return {
      state: state,
      awarded: awarded,
      breakdown: { kind: kind, amount: amount }
    };
  }

  function awardDailyGoalBonus(state, dateStr) {
    reconcileTotalXp(state);
    return grantXpEvent(state, goalBonusKey(dateStr), XP_DAILY_GOAL);
  }

  function awardSessionCompleteBonus(state, sessionId) {
    reconcileTotalXp(state);
    return grantXpEvent(state, sessionCompleteKey(sessionId), XP_SESSION_COMPLETE);
  }

  /** Stub for #75 — returns 0 until wired from SRS review hook. */
  function awardDueReviewXp(state, reviewEventId) {
    reconcileTotalXp(state);
    if (!reviewEventId) return { state: state, awarded: 0, eventId: null };
    return grantXpEvent(state, dueReviewKey(reviewEventId), XP_DUE_REVIEW);
  }

  function levelUpSpan(beforeXp, afterXp) {
    var before = levelFromTotalXp(beforeXp);
    var after = levelFromTotalXp(afterXp);
    if (after <= before) return null;
    return { from: before, to: after };
  }

  return {
    XP_CORRECT: XP_CORRECT,
    XP_WRONG: XP_WRONG,
    XP_DAILY_GOAL: XP_DAILY_GOAL,
    XP_SESSION_COMPLETE: XP_SESSION_COMPLETE,
    XP_DAY_EXTRA_MAX: XP_DAY_EXTRA_MAX,
    XP_DUE_REVIEW: XP_DUE_REVIEW,
    clampTotalXp: clampTotalXp,
    xpToNextLevel: xpToNextLevel,
    cumulativeXpForLevel: cumulativeXpForLevel,
    levelFromTotalXp: levelFromTotalXp,
    levelProgress: levelProgress,
    normalizeXpEvents: normalizeXpEvents,
    mergeXpEvents: mergeXpEvents,
    reconcileTotalXp: reconcileTotalXp,
    sumXpEvents: sumXpEvents,
    grantXpEvent: grantXpEvent,
    bumpXpEvent: bumpXpEvent,
    awardAnswerXp: awardAnswerXp,
    awardDailyGoalBonus: awardDailyGoalBonus,
    awardSessionCompleteBonus: awardSessionCompleteBonus,
    awardDueReviewXp: awardDueReviewXp,
    levelUpSpan: levelUpSpan,
    goalBonusKey: goalBonusKey,
    sessionCompleteKey: sessionCompleteKey,
    dueReviewKey: dueReviewKey,
    sessKey: sessKey
  };
});