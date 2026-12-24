(function () {
  var bank = [
    {
      id: 'match-fixture-1',
      type: 'match',
      mode: 'exam',
      topic: 'Responsible AI development',
      obj: '4.1',
      sub: '4.1.a',
      level: 2,
      q: 'Match each responsible AI feature to its description.',
      matchLeft: ['Fairness', 'Robustness'],
      options: ['Stable outputs under input variation', 'Equitable outcomes across groups'],
      correctMatch: [1, 0],
      explain:
        'Fairness targets equitable outcomes; robustness targets stable behavior under variation. Strongest distractor: "Stable outputs under input variation" — that describes robustness, not fairness.',
    },
  ];
  QuizEngine.run({
    quizId: 'aws_aif_match_test',
    questionBank: bank,
    questionsPerQuiz: 1,
    examModeQuestions: 1,
    passingPercent: 70,
    resultsTitle: 'Match test',
    downloadFilenamePrefix: 'match-test',
  });
})();