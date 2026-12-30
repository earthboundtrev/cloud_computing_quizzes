/**
 * Post-exam flow hook (#102). Exam-target (#97) calls when user marks a past date as taken.
 */
(function (root, factory) {
  var api = factory();
  root.CloudCramPostExam = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function onExamTaken(quizId, dateYmd) {
    if (typeof window !== 'undefined' && typeof window.setQuizCompleted === 'function') {
      window.setQuizCompleted(quizId, true);
    }
    if (typeof window !== 'undefined' && window.CloudCramExamsUi && window.CloudCramExamsUi.paintAllCards) {
      window.CloudCramExamsUi.paintAllCards();
    }
    return { quizId: quizId, date: dateYmd };
  }

  return {
    onExamTaken: onExamTaken
  };
});