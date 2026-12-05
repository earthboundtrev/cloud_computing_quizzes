/**
 * AWS Certified AI Practitioner (AIF-C01)
 * https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html
 */
window.OBJECTIVES_SOURCE =
  'https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html';
window.OBJECTIVES_VERIFIED = '2026-11-02';

window.OBJECTIVES_AWS_AIF_DOMAINS = [
  { id: '1', domain: 1, title: 'Fundamentals of AI and ML', weight: 0.2 },
  { id: '2', domain: 2, title: 'Fundamentals of GenAI', weight: 0.24 },
  { id: '3', domain: 3, title: 'Applications of Foundation Models', weight: 0.28 },
  { id: '4', domain: 4, title: 'Guidelines for Responsible AI', weight: 0.14 },
  { id: '5', domain: 5, title: 'Security, Compliance, and Governance for AI Solutions', weight: 0.14 }
];

/** Fourteen exam tasks; task weights sum to 1.00 (domain weight ÷ tasks in domain). */
window.OBJECTIVES_AWS_AIF = [
  {
    id: '1.1',
    domain: 1,
    title: 'Explain basic AI concepts and terminologies.',
    weight: 0.2 / 3,
    subs: ['1.1.a', '1.1.b', '1.1.c', '1.1.d', '1.1.e']
  },
  {
    id: '1.2',
    domain: 1,
    title: 'Identify practical use cases for AI.',
    weight: 0.2 / 3,
    subs: ['1.2.a', '1.2.b', '1.2.c', '1.2.d', '1.2.e', '1.2.f']
  },
  {
    id: '1.3',
    domain: 1,
    title: 'Describe the AI/ML development lifecycle.',
    weight: 0.2 / 3,
    subs: ['1.3.a', '1.3.b', '1.3.c', '1.3.d', '1.3.e', '1.3.f']
  },
  {
    id: '2.1',
    domain: 2,
    title: 'Explain the basic concepts of generative AI (GenAI).',
    weight: 0.24 / 3,
    subs: ['2.1.a', '2.1.b', '2.1.c', '2.1.d', '2.1.e', '2.1.f']
  },
  {
    id: '2.2',
    domain: 2,
    title: 'Understand the capabilities and limitations of GenAI for solving business problems.',
    weight: 0.24 / 3,
    subs: ['2.2.a', '2.2.b', '2.2.c', '2.2.d']
  },
  {
    id: '2.3',
    domain: 2,
    title: 'Describe AWS infrastructure and technologies for building GenAI applications.',
    weight: 0.24 / 3,
    subs: ['2.3.a', '2.3.b', '2.3.c', '2.3.d']
  },
  {
    id: '3.1',
    domain: 3,
    title: 'Describe design considerations for applications that use foundation models (FMs).',
    weight: 0.28 / 4,
    subs: ['3.1.a', '3.1.b', '3.1.c', '3.1.d', '3.1.e', '3.1.f']
  },
  {
    id: '3.2',
    domain: 3,
    title: 'Choose effective prompt engineering techniques.',
    weight: 0.28 / 4,
    subs: ['3.2.a', '3.2.b', '3.2.c', '3.2.d', '3.2.e']
  },
  {
    id: '3.3',
    domain: 3,
    title: 'Describe the training and fine-tuning process for FMs.',
    weight: 0.28 / 4,
    subs: ['3.3.a', '3.3.b', '3.3.c']
  },
  {
    id: '3.4',
    domain: 3,
    title: 'Describe methods to evaluate FM performance.',
    weight: 0.28 / 4,
    subs: ['3.4.a', '3.4.b', '3.4.c', '3.4.d', '3.4.e']
  },
  {
    id: '4.1',
    domain: 4,
    title: 'Explain the development of AI systems that are responsible.',
    weight: 0.14 / 2,
    subs: ['4.1.a', '4.1.b', '4.1.c', '4.1.d', '4.1.e', '4.1.f', '4.1.g']
  },
  {
    id: '4.2',
    domain: 4,
    title: 'Recognize the importance of transparent and explainable models.',
    weight: 0.14 / 2,
    subs: ['4.2.a', '4.2.b', '4.2.c', '4.2.d']
  },
  {
    id: '5.1',
    domain: 5,
    title: 'Explain methods to secure AI systems.',
    weight: 0.14 / 2,
    subs: ['5.1.a', '5.1.b', '5.1.c', '5.1.d', '5.1.e']
  },
  {
    id: '5.2',
    domain: 5,
    title: 'Recognize governance and compliance regulations for AI systems.',
    weight: 0.14 / 2,
    subs: ['5.2.a', '5.2.b', '5.2.c']
  }
];