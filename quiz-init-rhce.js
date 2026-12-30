(function () {
  var bank = (window.QUESTION_BANK_RHCE || []).concat(
    window.QUESTION_BANK_RHCE_RAMP || [],
    window.QUESTION_BANK_RHCE_GAP || []
  );
  QuizEngine.run({
    quizId: 'rhce',
    questionBank: bank,
    questionsPerQuiz: 40,
    examModeQuestions: 40,
    passingPercent: 70,
    resultsTitle: 'RHCE (EX294) Quiz Results',
    downloadFilenamePrefix: 'rhce_quiz_results'
  });
})();