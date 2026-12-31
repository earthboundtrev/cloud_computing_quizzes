window.QUESTION_BANK_AWS_GENAI_SCENARIOS = [
  {
    "mode": "scenario",
    "caseStudyId": "multi-tenant-rag",
    "topic": "Requirements and solution design",
    "q": "Which architecture BEST meets strict tenant isolation for thousands of customers?",
    "options": [
      "One shared OpenSearch index with no ACLs while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "Separate Bedrock Knowledge Bases (or collections) per tenant with IAM-scoped access and KMS encryption",
      "Public S3 bucket for all manuals by disabling Guardrails instead of tuning retrieval parameters using only client-side JavaScript to hold long-lived credentials",
      "Run models only on laptops using only client-side JavaScript to hold long-lived credentials and relying on a single synchronous InvokeModel call for all traffic"
    ],
    "correct": 1,
    "explain": "Per-tenant KB/index boundaries + IAM/KMS enforce isolation at scale. Strongest distractor: \"One shared OpenSearch index with no ACLs while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-scenario-0001",
    "sub": "1.1.1"
  },
  {
    "mode": "scenario",
    "caseStudyId": "multi-tenant-rag",
    "topic": "Vector store solutions",
    "q": "When customers upload revised PDFs, embeddings should update:",
    "options": [
      "Rebuild entire platform nightly only while leaving retrieval and chunking unchanged",
      "Incremental sync jobs into the Knowledge Base / vector store for changed objects",
      "Delete all tenants by disabling Guardrails instead of tuning retrieval parameters",
      "Disable versioning using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Incremental ingestion keeps embeddings current without full rebuilds. Strongest distractor: \"Rebuild entire platform nightly only while leaving retrieval and chunking unchanged\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-scenario-0002",
    "sub": "1.4.5"
  },
  {
    "mode": "scenario",
    "caseStudyId": "multi-tenant-rag",
    "topic": "Input output safety",
    "q": "Unsafe or off-topic model outputs should be reduced with:",
    "options": [
      "No controls while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "Amazon Bedrock Guardrails (content filters, denied topics, PII filters)",
      "Hard-coded API keys in JS by disabling Guardrails instead of tuning retrieval parameters",
      "Public endpoints without auth using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Guardrails filter harmful or non-compliant generations at inference. Strongest distractor: \"No controls while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-scenario-0003",
    "sub": "3.1.1"
  },
  {
    "mode": "scenario",
    "caseStudyId": "multi-tenant-rag",
    "topic": "Data security privacy",
    "q": "Internal and external users need centralized auth to the app:",
    "options": [
      "Shared admin password while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "Amazon Cognito (or federated IdP) with tenant claims mapped to IAM/KB access",
      "API keys in mobile app binary by disabling Guardrails instead of tuning retrieval parameters",
      "Disable TLS using only client-side JavaScript to hold long-lived credentials and relying on a single synchronous InvokeModel call for all traffic"
    ],
    "correct": 1,
    "explain": "Cognito/federation provides tenant-aware identity for the assistant. Strongest distractor: \"Shared admin password while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.2",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools.html",
    "id": "genai-scenario-0004",
    "sub": "3.2.1"
  },
  {
    "mode": "scenario",
    "caseStudyId": "multi-tenant-rag",
    "topic": "Monitoring systems",
    "q": "Latency and token cost spikes should be tracked via:",
    "options": [
      "CloudWatch metrics on Bedrock invocations + application tracing",
      "Paper logs only without updating IAM roles or model access in the target Region",
      "S3 Glacier by disabling Guardrails instead of tuning retrieval parameters",
      "WAF only using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "Observability on model calls supports SLOs and cost control. Strongest distractor: \"Paper logs only without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-scenario-0005",
    "sub": "4.3.2"
  },
  {
    "mode": "scenario",
    "caseStudyId": "multi-tenant-rag",
    "topic": "Requirements and solution design",
    "q": "Choosing models per tenant tier (fast vs capable) is done with:",
    "options": [
      "Single largest model for everyone always while leaving retrieval and chunking unchanged",
      "Bedrock model IDs / inference profiles selected by tenant SLA and routing logic",
      "Host weights on EC2 manually by disabling Guardrails instead of tuning retrieval parameters",
      "Email PDFs to users using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Route requests to appropriate FMs/inference profiles per tier. Strongest distractor: \"Single largest model for everyone always while leaving retrieval and chunking unchanged\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-scenario-0006",
    "sub": "1.1.1"
  },
  {
    "mode": "scenario",
    "caseStudyId": "apex-financial-rag",
    "topic": "Retrieval mechanisms",
    "q": "Summaries miss nuance despite relevant chunks. What improves quality FIRST?",
    "options": [
      "Lower temperature only while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "Tune chunking, metadata filters, and hybrid retrieval; refine system prompts with domain instructions",
      "Remove guardrails by disabling Guardrails instead of tuning retrieval parameters using only client-side JavaScript to hold long-lived credentials",
      "Use smaller context window using only client-side JavaScript to hold long-lived credentials and relying on a single synchronous InvokeModel call for all traffic"
    ],
    "correct": 1,
    "explain": "Retrieval quality and prompt design drive financial nuance more than temperature alone. Strongest distractor: \"Lower temperature only while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-scenario-0007",
    "sub": "1.5.4"
  },
  {
    "mode": "scenario",
    "caseStudyId": "apex-financial-rag",
    "topic": "Data security privacy",
    "q": "PII must be blocked in prompts and responses. Which combination applies?",
    "options": [
      "Macie/Comprehend PII detection on ingest + Bedrock Guardrails at inference",
      "Store all filings public without updating IAM roles or model access in the target Region",
      "Disable logging for privacy by disabling Guardrails instead of tuning retrieval parameters",
      "Share root credentials using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "Detect PII in data pipeline; guardrails block sensitive content at generation. Strongest distractor: \"Store all filings public without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-scenario-0008",
    "sub": "3.2.2"
  },
  {
    "mode": "scenario",
    "caseStudyId": "apex-financial-rag",
    "topic": "Data validation pipelines",
    "q": "Complex PDF diagrams fail ingestion. Resilient processing uses:",
    "options": [
      "Ignore failures while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "Bedrock Knowledge Bases with OCR/layout parsing, DLQ/retry on failed documents",
      "Delete S3 bucket by disabling Guardrails instead of tuning retrieval parameters",
      "Rely on plain text uploads using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Managed KB ingestion with retries handles difficult PDFs; monitor failures. Strongest distractor: \"Ignore failures while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-scenario-0009",
    "sub": "1.3.2"
  },
  {
    "mode": "scenario",
    "caseStudyId": "apex-financial-rag",
    "topic": "AI governance compliance",
    "q": "All queries must be auditable. What should you enable?",
    "options": [
      "No logs while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "CloudTrail for API calls + application logs of prompts/responses stored securely with retention policy",
      "Public CloudWatch dashboard by disabling Guardrails instead of tuning retrieval parameters using only client-side JavaScript to hold long-lived credentials",
      "Disable KMS using only client-side JavaScript to hold long-lived credentials and relying on a single synchronous InvokeModel call for all traffic"
    ],
    "correct": 1,
    "explain": "API audit trails plus app-level query logs satisfy financial audit needs. Strongest distractor: \"No logs while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html",
    "id": "genai-scenario-0010",
    "sub": "3.3.2"
  },
  {
    "mode": "scenario",
    "caseStudyId": "apex-financial-rag",
    "topic": "Data security privacy",
    "q": "Bedrock and S3 access from the app should use:",
    "options": [
      "Long-lived IAM user keys in code while leaving retrieval and chunking unchanged",
      "IAM roles with least privilege; no keys in repositories",
      "Bucket public read by disabling Guardrails instead of tuning retrieval parameters",
      "Root account for Lambda using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Roles and short-lived credentials reduce secret sprawl. Strongest distractor: \"Long-lived IAM user keys in code while leaving retrieval and chunking unchanged\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/security-iam.html",
    "id": "genai-scenario-0011",
    "sub": "3.2.1"
  },
  {
    "mode": "scenario",
    "caseStudyId": "apex-financial-rag",
    "topic": "Evaluation systems",
    "q": "Before promoting prompt changes, measure quality with:",
    "options": [
      "Guesswork while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "Human review sets + RAG evaluation metrics (faithfulness/relevance) on sample filings",
      "Disable testing by disabling Guardrails instead of tuning retrieval parameters using only client-side JavaScript to hold long-lived credentials",
      "Rely on latency tests using only client-side JavaScript to hold long-lived credentials and relying on a single synchronous InvokeModel call for all traffic"
    ],
    "correct": 1,
    "explain": "Structured eval on representative 10-K samples validates prompt/retrieval changes. Strongest distractor: \"Guesswork while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-scenario-0012",
    "sub": "5.1.5"
  }
];
