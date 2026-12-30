/**
 * Default practice/pass target percent per quiz id (matches quiz-init passingPercent).
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.CloudCramExamsPassDefaults = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var BY_QUIZ_ID = {
    oci: 68,
    gcp: 70,
    gcp_pca: 70,
    gcp_ace: 70,
    az900: 70,
    az104: 70,
    az305: 70,
    ai901: 70,
    aws_mlea: 72,
    aws_dea: 72,
    terraform: 70,
    aws_genai: 75,
    aws_aif: 70,
    cissp: 70,
    secai: 70,
    rhcsa10: 70,
    rhce: 70
  };

  var PRACTICE_TARGET_QUIZ_IDS = {
    cissp: true,
    rhcsa10: true,
    rhce: true
  };

  function defaultTargetPct(quizId) {
    var n = BY_QUIZ_ID[String(quizId || '')];
    if (!Number.isFinite(n)) return 70;
    return n;
  }

  function usesPracticeTargetCopy(quizId) {
    return !!PRACTICE_TARGET_QUIZ_IDS[String(quizId || '')];
  }

  return {
    BY_QUIZ_ID: BY_QUIZ_ID,
    defaultTargetPct: defaultTargetPct,
    usesPracticeTargetCopy: usesPracticeTargetCopy
  };
});