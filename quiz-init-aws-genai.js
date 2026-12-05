(function () {
  if (window.CloudCramStorageMerge && window.CloudCramStorageMerge.parseProfile && window.CloudCramAwsGenaiProfile) {
    var _parse = window.CloudCramStorageMerge.parseProfile;
    window.CloudCramStorageMerge.parseProfile = function (raw, quizId) {
      var profile = _parse(raw, quizId);
      if (quizId === 'aws_genai' && window.CloudCramAwsGenaiProfile.normalize) {
        profile = window.CloudCramAwsGenaiProfile.normalize(profile);
      }
      return profile;
    };
  }

  var bank = (window.QUESTION_BANK_AWS_GENAI || [])
    .concat(window.QUESTION_BANK_AWS_GENAI_SCENARIOS || [])
    .concat(window.QUESTION_BANK_AWS_GENAI_RAMP || []);
  QuizEngine.run({
    quizId: 'aws_genai',
    questionBank: bank,
    caseStudies: window.CASE_STUDIES_AWS_GENAI || {},
    caseStudyExamQuestions: 6,
    questionsPerQuiz: 40,
    examModeQuestions: 85,
    passingPercent: 75,
    resultsTitle: 'AWS Certified Generative AI Developer - Professional Quiz Results',
    downloadFilenamePrefix: 'aws_genai_quiz_results'
  });
})();
