/**
 * AWS Certified AI Practitioner (AIF-C01) — exam guide v1.2 (published 2026-10-29).
 * Sub letters map to Objective bullets in task order on the domain pages.
 */
window.OBJECTIVES_SOURCE =
  'https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html';
window.OBJECTIVES_VERIFIED = '2026-12-05';

window.OBJECTIVES_AWS_AIF_DOMAINS = [
  { id: '1', domain: 1, title: 'Fundamentals of AI and ML', weight: 0.2 },
  { id: '2', domain: 2, title: 'Fundamentals of GenAI', weight: 0.24 },
  { id: '3', domain: 3, title: 'Applications of Foundation Models', weight: 0.28 },
  { id: '4', domain: 4, title: 'Guidelines for Responsible AI', weight: 0.14 },
  { id: '5', domain: 5, title: 'Security, Compliance, and Governance for AI Solutions', weight: 0.14 }
];

/** Human-readable sub bullets (guide order) for curriculum mapping. */
window.OBJECTIVES_AWS_AIF_SUB_GUIDE = {
  '1.1.a': 'Define basic AI terms (AI, ML, deep learning, NLP, bias, fairness, LLM, GenAI, agentic AI, …)',
  '1.1.b': 'Similarities and differences among AI, ML, GenAI, deep learning, and agentic AI',
  '1.1.c': 'Types of inferencing (batch, real-time, asynchronous, serverless)',
  '1.1.d': 'Types of data in AI models (labeled/unlabeled, tabular, time-series, image, text, …)',
  '1.1.e': 'AI/ML learning paradigms (supervised, unsupervised, reinforcement)',
  '1.2.a': 'Recognize applications where AI/ML provides value',
  '1.2.b': 'Determine when AI/ML solutions are not appropriate',
  '1.2.c': 'Select appropriate AI/ML techniques for use cases',
  '1.2.d': 'Real-world AI application examples',
  '1.2.e': 'Capabilities of AWS managed AI/ML services',
  '1.2.f': 'When traditional ML vs foundation models are appropriate',
  '1.3.a': 'Describe and differentiate AI/ML pipeline components',
  '1.3.b': 'Sources of foundation models (open source pre-trained, custom training)',
  '1.3.c': 'Methods to use a model in production (managed API vs self-hosted API)',
  '1.3.d': 'Relevant AWS services/features for AI/ML pipeline stages',
  '1.3.e': 'MLOps fundamentals (experimentation, monitoring, retraining, production readiness)',
  '1.3.f': 'Model performance and business metrics for evaluation',
  '2.1.a': 'Foundational GenAI concepts (tokens, embeddings, transformers, FMs, diffusion, …)',
  '2.1.b': 'Potential use cases for GenAI models',
  '2.1.c': 'Foundation model lifecycle (data selection through deployment and feedback)',
  '2.1.d': 'Token-based pricing and its effect on inference cost/performance',
  '2.1.e': 'Role of context engineering in FM applications',
  '2.1.f': 'Agentic AI concepts (multi-agent patterns, MCP, tools, memory, orchestration)',
  '2.2.a': 'Advantages of GenAI',
  '2.2.b': 'Disadvantages/limitations of GenAI (hallucinations, nondeterminism, …)',
  '2.2.c': 'Factors when selecting GenAI models',
  '2.2.d': 'Business value and metrics for GenAI applications',
  '2.3.a': 'AWS services/features to develop GenAI applications',
  '2.3.b': 'Advantages of using AWS GenAI services',
  '2.3.c': 'Benefits of AWS infrastructure for GenAI (security, compliance, safety)',
  '2.3.d': 'Cost tradeoffs of AWS GenAI services (tokens, provisioned throughput, …)',
  '3.1.a': 'FM selection criteria (cost, modality, latency, multilingual, size, complexity, customization, length, prompt caching)',
  '3.1.b': 'Inference parameters (temperature, input/output length) and model responses',
  '3.1.c': 'RAG and business applications (e.g. Amazon Bedrock Knowledge Bases)',
  '3.1.d': 'AWS services for vector storage (OpenSearch, Aurora, Neptune, RDS PostgreSQL)',
  '3.1.e': 'Cost tradeoffs of FM customization (pre-training, fine-tuning, ICL, RAG, distillation)',
  '3.1.f': 'AI agents and business applications',
  '3.2.a': 'Prompt engineering concepts (context, instruction, negative prompts)',
  '3.2.b': 'Prompt techniques (chain-of-thought, zero/single/few-shot, templates)',
  '3.2.c': 'Prompt engineering benefits and best practices',
  '3.2.d': 'Prompt risks and limitations (exposure, poisoning, hijacking, jailbreaking)',
  '3.2.e': 'Prompt versioning and Amazon Bedrock Prompt Management',
  '3.3.a': 'Training FM elements (pre-training, fine-tuning, continuous pre-training, distillation)',
  '3.3.b': 'Fine-tuning methods (instruction tuning, domain adaptation, transfer learning, CPT)',
  '3.3.c': 'Fine-tuning data prep (curation, governance, size, labeling, representativeness, RLHF)',
  '3.4.a': 'FM evaluation approaches (human-in-the-loop, benchmarks, Bedrock Model Evaluation)',
  '3.4.b': 'Metrics (ROUGE, BLEU, BERTScore, LLM-as-a-judge)',
  '3.4.c': 'Whether an FM meets business objectives (productivity, engagement, task engineering)',
  '3.4.d': 'Evaluating FM applications (RAG, agents, workflows)',
  '3.4.e': 'Business alignment metrics (task completion, satisfaction, cost per interaction)',
  '4.1.a': 'Features of responsible AI (bias, fairness, inclusivity, robustness, safety, veracity)',
  '4.1.b': 'Tools to identify responsible AI features (for example, Amazon Bedrock Guardrails)',
  '4.1.c': 'Responsible practices to select a model (environmental considerations, sustainability)',
  '4.1.d': 'Legal risks of working with generative AI (IP infringement, biased outputs, trust, end-user risk, hallucinations)',
  '4.1.e': 'Characteristics of datasets (inclusivity, diversity, curated sources, balanced datasets)',
  '4.1.f': 'Effects of bias and variance (demographic groups, inaccuracy, overfitting, underfitting)',
  '4.1.g': 'Tools to detect and monitor bias, trustworthiness, and truthfulness (label quality, human audits, subgroup analysis)',
  '4.2.a': 'Differences between transparent and explainable models and opaque models',
  '4.2.b': 'Tools to identify transparent and explainable models (SageMaker Model Cards, Bedrock Model Evaluation, open models, licensing)',
  '4.2.c': 'Tradeoffs between model safety and transparency (interpretability versus performance)',
  '4.2.d': 'Human-centered design for explainable AI (user feedback, AI decision transparency)',
  '5.1.a': 'AWS services and features to secure AI systems (IAM, encryption, Macie, PrivateLink, shared responsibility, Bedrock AgentCore Identity, Policy in AgentCore, Guardrails)',
  '5.1.b': 'Source citation and documenting data origins (data lineage, cataloging, SageMaker Model Cards)',
  '5.1.c': 'Best practices for secure data engineering (data quality, privacy-enhancing tech, access control, integrity)',
  '5.1.d': 'Security and privacy considerations (application security, threat detection, prompt injection, encryption, data leakage, output filtering, audit logging, toxicity)',
  '5.1.e': 'Hallucination detection and grounding (RAG grounding, output validation, confidence scoring)',
  '5.2.a': 'AWS services for governance and compliance (AWS Config, Inspector, Artifact, CloudTrail, Trusted Advisor)',
  '5.2.b': 'Data governance strategies (lifecycles, logging, residency, monitoring, retention)',
  '5.2.c': 'Processes for governance protocols (policies, review cadence, frameworks such as Gen AI Security Scoping Matrix, transparency, training)'
};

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