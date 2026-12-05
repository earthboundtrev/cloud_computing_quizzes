(function () {
  var bank = window.QUESTION_BANK_AWS_AIF || [];

  QuizEngine.run({
    quizId: 'aws_aif',
    questionBank: bank,
    questionsPerQuiz: 40,
  // AIF-C01 exam guide: 50 scored + 15 unscored practice pool; exam mode uses 65 Q per issue #65.
    examModeQuestions: 65,
    passingPercent: 70,
    resultsTitle: 'AWS Certified AI Practitioner (AIF-C01) Quiz Results',
    downloadFilenamePrefix: 'aws_aif_quiz_results'
  });
})();