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
    bootStartLoadingUi: true,
    questionBank: bank,
    caseStudies: window.CASE_STUDIES_AWS_GENAI || {},
    caseStudyExamQuestions: 6,
    questionsPerQuiz: 40,
    // AIP-C01 exam guide: 65 scored + 10 unscored = 75 questions (180 minutes).
    // https://docs.aws.amazon.com/pdfs/aws-certification/latest/ai-professional-01/ai-professional-01.pdf
    examModeQuestions: 75,
    passingPercent: 75,
    resultsTitle: 'AWS Certified Generative AI Developer - Professional Quiz Results',
    downloadFilenamePrefix: 'aws_genai_quiz_results'
  });
})();
