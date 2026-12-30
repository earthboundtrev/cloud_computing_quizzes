(function () {
  var bank = (window.QUESTION_BANK_RHCE || []).concat(
    window.QUESTION_BANK_RHCE_RAMP || []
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