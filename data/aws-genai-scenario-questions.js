window.QUESTION_BANK_AWS_GENAI_SCENARIOS = [
  {
    "mode": "scenario",
    "caseStudyId": "multi-tenant-rag",
    "topic": "Requirements and solution design",
    "q": "As hybrid search rolls out, record 5007: Which architecture BEST meets strict tenant isolation for thousands of customers?",
    "options": [
      "One shared OpenSearch index with no ACLs without updating IAM roles or model access under common compliance review expectations.",
      "Separate Bedrock Knowledge Bases (or collections) per tenant with IAM-scoped access and KMS encryption",
      "Public S3 bucket for all manuals given typical residency and logging requirements.",
      "Run models only on laptops and relying on a single synchronous InvokeModel call for all traffic when audit evidence and IAM boundaries matter."
    ],
    "correct": 1,
    "explain": "Per-tenant KB/index boundaries + IAM/KMS enforce isolation at scale.",
    "obj": "1.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-scenario-0001"
  },
  {
    "mode": "scenario",
    "caseStudyId": "multi-tenant-rag",
    "topic": "Data validation pipelines",
    "q": "With Guardrails mandated for all traffic, record 5006: When customers upload revised PDFs, embeddings should update:",
    "options": [
      "Rebuild entire platform nightly only when audit evidence and IAM boundaries matter.",
      "Incremental sync jobs into the Knowledge Base / vector store for changed objects",
      "Delete all tenants for most enterprise GenAI production deployments.",
      "Disable versioning given typical residency and logging requirements."
    ],
    "correct": 1,
    "explain": "Incremental ingestion keeps embeddings current without full rebuilds.",
    "obj": "1.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-scenario-0002"
  },
  {
    "mode": "scenario",
    "caseStudyId": "multi-tenant-rag",
    "topic": "Input output safety",
    "q": "With Guardrails mandated for all traffic, record 5005: Unsafe or off-topic model outputs should be reduced with:",
    "options": [
      "No controls without updating IAM roles or model access given typical residency and logging requirements.",
      "Amazon Bedrock Guardrails (content filters, denied topics, PII filters)",
      "Hard-coded API keys in JS under common compliance review expectations.",
      "Public endpoints without auth for most enterprise GenAI production deployments."
    ],
    "correct": 1,
    "explain": "Guardrails filter harmful or non-compliant generations at inference.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-scenario-0003"
  },
  {
    "mode": "scenario",
    "caseStudyId": "multi-tenant-rag",
    "topic": "Data security privacy",
    "q": "With Guardrails mandated for all traffic, record 5004: Internal and external users need centralized auth to the app:",
    "options": [
      "Shared admin password without updating IAM roles or model access",
      "Amazon Cognito (or federated IdP) with tenant claims mapped to IAM/KB access",
      "API keys in mobile app binary",
      "Disable TLS and relying on a single synchronous InvokeModel call for all traffic"
    ],
    "correct": 1,
    "explain": "Cognito/federation provides tenant-aware identity for the assistant.",
    "obj": "3.2",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools.html",
    "id": "genai-scenario-0004"
  },
  {
    "mode": "scenario",
    "caseStudyId": "multi-tenant-rag",
    "topic": "Foundation model selection",
    "q": "Latency and token cost spikes should be tracked via:",
    "options": [
      "CloudWatch metrics on Bedrock invocations + application tracing",
      "Paper logs only without updating IAM roles or model access for most enterprise GenAI production deployments.",
      "S3 Glacier given typical residency and logging requirements.",
      "WAF only when audit evidence and IAM boundaries matter."
    ],
    "correct": 0,
    "explain": "Observability on model calls supports SLOs and cost control.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-scenario-0005"
  },
  {
    "mode": "scenario",
    "caseStudyId": "multi-tenant-rag",
    "topic": "Requirements and solution design",
    "q": "For a bilingual launch in two weeks, record 5002: Choosing models per tenant tier (fast vs capable) is done with:",
    "options": [
      "Single largest model for everyone always when audit evidence and IAM boundaries matter.",
      "Bedrock model IDs / inference profiles selected by tenant SLA and routing logic",
      "Host weights on EC2 manually for most enterprise GenAI production deployments.",
      "Email PDFs to users given typical residency and logging requirements."
    ],
    "correct": 1,
    "explain": "Route requests to appropriate FMs/inference profiles per tier.",
    "obj": "1.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-scenario-0006"
  },
  {
    "mode": "scenario",
    "caseStudyId": "apex-financial-rag",
    "topic": "FM API integrations",
    "q": "Under change-freeze weekend rules, record 5001: Summaries miss nuance despite relevant chunks. What improves quality FIRST?",
    "options": [
      "Lower temperature only without updating IAM roles or model access given typical residency and logging requirements.",
      "Tune chunking, metadata filters, and hybrid retrieval; refine system prompts with domain instructions",
      "Remove guardrails under common compliance review expectations.",
      "Use smaller context window and relying on a single synchronous InvokeModel call for all traffic for most enterprise GenAI production deployments."
    ],
    "correct": 1,
    "explain": "Retrieval quality and prompt design drive financial nuance more than temperature alone.",
    "obj": "2.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-scenario-0007"
  },
  {
    "mode": "scenario",
    "caseStudyId": "apex-financial-rag",
    "topic": "Data security privacy",
    "q": "PII must be blocked in prompts and responses. Which combination applies?",
    "options": [
      "Macie/Comprehend PII detection on ingest + Bedrock Guardrails at inference",
      "Store all filings public without updating IAM roles or model access given typical residency and logging requirements.",
      "Disable logging for privacy when audit evidence and IAM boundaries matter.",
      "Share root credentials under common compliance review expectations."
    ],
    "correct": 0,
    "explain": "Detect PII in data pipeline; guardrails block sensitive content at generation.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-scenario-0008"
  },
  {
    "mode": "scenario",
    "caseStudyId": "apex-financial-rag",
    "topic": "Data validation pipelines",
    "q": "During a HIPAA readiness audit, record 4999: Complex PDF diagrams fail ingestion. Resilient processing uses:",
    "options": [
      "Ignore failures without updating IAM roles or model access under common compliance review expectations.",
      "Bedrock Knowledge Bases with OCR/layout parsing, DLQ/retry on failed documents",
      "Delete S3 bucket given typical residency and logging requirements.",
      "Only plain text uploads when audit evidence and IAM boundaries matter."
    ],
    "correct": 1,
    "explain": "Managed KB ingestion with retries handles difficult PDFs; monitor failures.",
    "obj": "1.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-scenario-0009"
  },
  {
    "mode": "scenario",
    "caseStudyId": "apex-financial-rag",
    "topic": "AI governance compliance",
    "q": "Facing a quota increase review, record 4977: All queries must be auditable. What should you enable?",
    "options": [
      "No logs without updating IAM roles or model access given typical residency and logging requirements.",
      "CloudTrail for API calls + application logs of prompts/responses stored securely with retention policy",
      "Public CloudWatch dashboard under common compliance review expectations.",
      "Disable KMS and relying on a single synchronous InvokeModel call for all traffic for most enterprise GenAI production deployments."
    ],
    "correct": 1,
    "explain": "API audit trails plus app-level query logs satisfy financial audit needs.",
    "obj": "3.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html",
    "id": "genai-scenario-0010"
  },
  {
    "mode": "scenario",
    "caseStudyId": "apex-financial-rag",
    "topic": "Data security privacy",
    "q": "With PCI scope on prompts, record 4976: Bedrock and S3 access from the app should use:",
    "options": [
      "Long-lived IAM user keys in code for most enterprise GenAI production deployments.",
      "IAM roles with least privilege; no keys in repositories",
      "Bucket public read when audit evidence and IAM boundaries matter.",
      "Root account for Lambda under common compliance review expectations."
    ],
    "correct": 1,
    "explain": "Roles and short-lived credentials reduce secret sprawl.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/security-iam.html",
    "id": "genai-scenario-0011"
  },
  {
    "mode": "scenario",
    "caseStudyId": "apex-financial-rag",
    "topic": "Evaluation systems",
    "q": "At 500 RPS next quarter, record 4975: Before promoting prompt changes, measure quality with:",
    "options": [
      "Guesswork without updating IAM roles or model access",
      "Human review sets + RAG evaluation metrics (faithfulness/relevance) on sample filings",
      "Disable testing",
      "Only latency tests and relying on a single synchronous InvokeModel call for all traffic"
    ],
    "correct": 1,
    "explain": "Structured eval on representative 10-K samples validates prompt/retrieval changes.",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-scenario-0012"
  }
];
