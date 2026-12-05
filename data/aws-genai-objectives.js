/**
 * AWS Certified Generative AI Developer – Professional (AIP-C01)
 * Exam guide domains and tasks (vendor: ai-professional-01).
 * https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html
 */
window.OBJECTIVES_SOURCE = 'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html';
window.OBJECTIVES_VERIFIED = '2026-12-05';

/** Official domain titles (lint fixture #66) — weights null; task rows carry exam weights. */
window.OBJECTIVES_AWS_GENAI_DOMAINS = [
  { id: '1', domain: 1, title: 'Foundation Model Integration, Data Management, and Compliance', weight: null },
  { id: '2', domain: 2, title: 'Implementation and Integration', weight: null },
  { id: '3', domain: 3, title: 'AI Safety, Security, and Governance', weight: null },
  { id: '4', domain: 4, title: 'Operational Efficiency and Optimization for GenAI Applications', weight: null },
  { id: '5', domain: 5, title: 'Testing, Validation, and Troubleshooting', weight: null }
];

/** Twenty exam tasks; weights sum to 1.00 (domain weight ÷ tasks in domain). */
window.OBJECTIVES_AWS_GENAI = [
  { id: '1.1', domain: 1, title: 'Analyze requirements and design GenAI solutions', weight: 0.31 / 6 },
  { id: '1.2', domain: 1, title: 'Select and configure FMs', weight: 0.31 / 6 },
  { id: '1.3', domain: 1, title: 'Data validation and processing pipelines', weight: 0.31 / 6 },
  { id: '1.4', domain: 1, title: 'Vector store solutions', weight: 0.31 / 6 },
  { id: '1.5', domain: 1, title: 'Retrieval mechanisms', weight: 0.31 / 6 },
  { id: '1.6', domain: 1, title: 'Prompt engineering strategies and governance', weight: 0.31 / 6 },
  { id: '2.1', domain: 2, title: 'Agentic AI and tool integrations', weight: 0.26 / 5 },
  { id: '2.2', domain: 2, title: 'Model deployment strategies', weight: 0.26 / 5 },
  { id: '2.3', domain: 2, title: 'Enterprise integration architectures', weight: 0.26 / 5 },
  { id: '2.4', domain: 2, title: 'FM API integrations', weight: 0.26 / 5 },
  { id: '2.5', domain: 2, title: 'Application integration patterns and dev tools', weight: 0.26 / 5 },
  { id: '3.1', domain: 3, title: 'Input and output safety controls', weight: 0.20 / 4 },
  { id: '3.2', domain: 3, title: 'Data security and privacy controls', weight: 0.20 / 4 },
  { id: '3.3', domain: 3, title: 'AI governance and compliance', weight: 0.20 / 4 },
  { id: '3.4', domain: 3, title: 'Responsible AI principles', weight: 0.20 / 4 },
  { id: '4.1', domain: 4, title: 'Cost optimization', weight: 0.12 / 3 },
  { id: '4.2', domain: 4, title: 'Application performance', weight: 0.12 / 3 },
  { id: '4.3', domain: 4, title: 'Monitoring systems', weight: 0.12 / 3 },
  { id: '5.1', domain: 5, title: 'Evaluation systems', weight: 0.11 / 2 },
  { id: '5.2', domain: 5, title: 'Troubleshoot GenAI applications', weight: 0.11 / 2 }
];