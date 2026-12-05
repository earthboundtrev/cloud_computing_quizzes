window.QUESTION_BANK_AWS_GENAI_SCENARIOS = [
  {
    "mode": "scenario",
    "caseStudyId": "multi-tenant-rag",
    "topic": "Requirements and solution design",
    "q": "As hybrid search rolls out, Which architecture BEST meets strict tenant isolation for thousands of customers?",
    "options": [
      "One shared OpenSearch index with no ACLs without updating IAM roles or model access.​​​​​​​​​​​​​​​​​​​.",
      "Separate Bedrock Knowledge Bases (or collections) per tenant with IAM-scoped access and KMS encryption.",
      "Public S3 bucket for all manuals.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​.",
      "Run models only on laptops and relying on a single synchronous InvokeModel call for all traffic.​​​​​​​."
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
    "q": "With Guardrails mandated for all traffic, When customers upload revised PDFs, embeddings should update:",
    "options": [
      "Rebuild entire platform nightly only.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​.",
      "Incremental sync jobs into the Knowledge Base / vector store for changed objects.",
      "Delete all tenants.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​.",
      "Disable versioning.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​."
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
    "q": "With Guardrails mandated for all traffic, Unsafe or off-topic model outputs should be reduced with:",
    "options": [
      "No controls without updating IAM roles or model access.​​​​​​​​​​​​​​​​​.",
      "Amazon Bedrock Guardrails (content filters, denied topics, PII filters).",
      "Hard-coded API keys in JS.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​.",
      "Public endpoints without auth.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​."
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
    "q": "With Guardrails mandated for all traffic, Internal and external users need centralized auth to the app:",
    "options": [
      "Shared admin password without updating IAM roles or model access.",
      "Amazon Cognito (or federated IdP) with tenant claims mapped to IAM/KB access.",
      "API keys in mobile app binary.",
      "Disable TLS and relying on a single synchronous InvokeModel call for all traffic."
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
      "CloudWatch metrics on Bedrock invocations + application tracing.",
      "Paper logs only without updating IAM roles or model access.​​​​​.",
      "S3 Glacier.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​.",
      "WAF only.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​."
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
    "q": "For a bilingual launch in two weeks, Choosing models per tenant tier (fast vs capable) is done with:",
    "options": [
      "Single largest model for everyone always.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​.",
      "Bedrock model IDs / inference profiles selected by tenant SLA and routing logic.",
      "Host weights on EC2 manually.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​.",
      "Email PDFs to users.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​."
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
    "q": "Under change-freeze weekend rules, Summaries miss nuance despite relevant chunks. What improves quality FIRST?",
    "options": [
      "Lower temperature only without updating IAM roles or model access.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​.",
      "Tune chunking, metadata filters, and hybrid retrieval; refine system prompts with domain instructions.",
      "Remove guardrails.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​.",
      "Use smaller context window and relying on a single synchronous InvokeModel call for all traffic.​​​​​​."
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
      "Macie/Comprehend PII detection on ingest + Bedrock Guardrails at inference.",
      "Store all filings public without updating IAM roles or model access.​​​​​​​.",
      "Disable logging for privacy.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​.",
      "Share root credentials.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​."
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
    "q": "During a HIPAA readiness audit, Complex PDF diagrams fail ingestion. Resilient processing uses:",
    "options": [
      "Ignore failures without updating IAM roles or model access.​​​​​​​​​​​​​​​​​​​​.",
      "Bedrock Knowledge Bases with OCR/layout parsing, DLQ/retry on failed documents.",
      "Delete S3 bucket.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​.",
      "Only plain text uploads.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​."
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
    "q": "Facing a quota increase review, All queries must be auditable. What should you enable?",
    "options": [
      "No logs without updating IAM roles or model access.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​.",
      "CloudTrail for API calls + application logs of prompts/responses stored securely with retention policy.",
      "Public CloudWatch dashboard.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​.",
      "Disable KMS and relying on a single synchronous InvokeModel call for all traffic.​​​​​​​​​​​​​​​​​​​​​​."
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
    "q": "With PCI scope on prompts, Bedrock and S3 access from the app should use:",
    "options": [
      "Long-lived IAM user keys in code.​​​​​​​​​​​​​​​​​​​​​​​.",
      "IAM roles with least privilege; no keys in repositories.",
      "Bucket public read.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​.",
      "Root account for Lambda.​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​."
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
    "q": "At 500 RPS next quarter, Before promoting prompt changes, measure quality with:",
    "options": [
      "Guesswork without updating IAM roles or model access.",
      "Human review sets + RAG evaluation metrics (faithfulness/relevance) on sample filings.",
      "Disable testing.",
      "Only latency tests and relying on a single synchronous InvokeModel call for all traffic."
    ],
    "correct": 1,
    "explain": "Structured eval on representative 10-K samples validates prompt/retrieval changes.",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-scenario-0012"
  }
];
