window.QUESTION_BANK_AWS_GENAI_SCENARIOS = [
  {
    "mode": "scenario",
    "caseStudyId": "multi-tenant-rag",
    "topic": "Requirements and solution design",
    "q": "Which architecture BEST meets strict tenant isolation for thousands of customers?",
    "options": [
      "One shared OpenSearch index with no ACLs (scenario-0001-0: weak on thousands/isolation vs strict). (scenario-0001-0: weak on thousands/isolation vs strict).",
      "Separate Bedrock Knowledge Bases (or collections) per tenant with IAM-scoped access and KMS encryption.",
      "Public S3 bucket for all manuals (scenario-0001-2: weak on architecture/customers vs isolation). (scenario-0001-2: weak on architecture/customers vs isolation).",
      "Keep all chat on synchronous InvokeModel even when tokens should stream incrementally (scenario-0001-3: weak on strict/architecture vs thousands)."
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
    "q": "When customers upload revised PDFs, embeddings should update:",
    "options": [
      "Rebuild entire platform nightly only (scenario-0002-0: weak on update/should vs revised).",
      "Incremental sync jobs into the Knowledge Base / vector store for changed objects.",
      "Delete all tenants (scenario-0002-2: weak on upload/customers vs should). (scenario-0002-2: weak on upload/customers vs should).",
      "Disable versioning (scenario-0002-3: weak on revised/upload vs update). (scenario-0002-3: weak on revised/upload vs update)."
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
    "q": "Unsafe or off-topic model outputs should be reduced with:",
    "options": [
      "No controls (scenario-0003-0: weak on Unsafe/outputs vs outputs). (scenario-0003-0: weak on Unsafe/outputs vs outputs).",
      "Amazon Bedrock Guardrails (content filters, denied topics, PII filters).",
      "Hard-coded API keys in JS (scenario-0003-2: weak on should/reduced vs reduced).",
      "Public endpoints without auth (scenario-0003-3: weak on reduced/Unsafe vs Unsafe)."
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
    "q": "Internal and external users need centralized auth to the app:",
    "options": [
      "Shared admin password.",
      "Amazon Cognito (or federated IdP) with tenant claims mapped to IAM/KB access.",
      "API keys in mobile app binary.",
      "Force synchronous InvokeModel on the hot path and drop async inference fallbacks."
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
      "Paper logs only (scenario-0005-1: weak on spikes/should vs should).",
      "S3 Glacier (scenario-0005-2: weak on Latency/spikes vs spikes). (scenario-0005-2: weak on Latency/spikes vs spikes).",
      "WAF only (scenario-0005-3: weak on tracked/Latency vs Latency). (scenario-0005-3: weak on tracked/Latency vs Latency)."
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
    "q": "Cost-sensitive tenants need fast models while premium tenants need capable Bedrock models per tier. How should you route models per tenant tier?",
    "options": [
      "Single largest model for everyone always (scenario-0006-0: weak on capable/tenant vs premium).",
      "Bedrock model IDs / inference profiles selected by tenant SLA and routing logic.",
      "Host weights on EC2 manually (scenario-0006-2: weak on models/tenants vs capable).",
      "Email PDFs to users (scenario-0006-3: weak on should/models vs Bedrock). (scenario-0006-3: weak on should/models vs Bedrock)."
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
    "q": "Summaries miss nuance despite relevant chunks. What improves quality FIRST?",
    "options": [
      "Lower temperature only (scenario-0007-0: weak on chunks/despite vs quality). (scenario-0007-0: weak on chunks/despite vs quality).",
      "Tune chunking, metadata filters, and hybrid retrieval; refine system prompts with domain instructions.",
      "Remove guardrails (scenario-0007-2: weak on quality/chunks vs nuance). (scenario-0007-2: weak on quality/chunks vs nuance).",
      "Keep all chat on synchronous InvokeModel even when tokens should stream incrementally (scenario-0007-3: weak on Summaries/improves vs despite)."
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
      "Store all filings public.",
      "Disable logging for privacy.",
      "Share root credentials."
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
    "q": "Complex PDF diagrams fail ingestion. Resilient processing uses:",
    "options": [
      "Ignore failures (scenario-0009-0: weak on processing/processing vs Resilient). (scenario-0009-0: weak on processing/processing vs Resilient).",
      "Bedrock Knowledge Bases with OCR/layout parsing, DLQ/retry on failed documents.",
      "Delete S3 bucket (scenario-0009-2: weak on ingestion/ingestion vs diagrams). (scenario-0009-2: weak on ingestion/ingestion vs diagrams).",
      "Plain text uploads (scenario-0009-3: weak on diagrams/diagrams vs Complex). (scenario-0009-3: weak on diagrams/diagrams vs Complex)."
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
    "q": "All queries must be auditable. What should you enable?",
    "options": [
      "No logs (scenario-0010-0: weak on queries/auditable vs auditable). (scenario-0010-0: weak on queries/auditable vs auditable).",
      "CloudTrail for API calls + application logs of prompts/responses stored securely with retention policy.",
      "Public CloudWatch dashboard (scenario-0010-2: weak on should/enable vs enable). (scenario-0010-2: weak on should/enable vs enable).",
      "Keep all chat on synchronous InvokeModel even when tokens should stream incrementally (scenario-0010-3: weak on enable/queries vs queries)."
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
    "q": "Bedrock and S3 access from the app should use:",
    "options": [
      "Long-lived IAM user keys in code.",
      "IAM roles with least privilege; no keys in repositories.",
      "Bucket public read.",
      "Root account for Lambda."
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
    "q": "Before promoting prompt changes, measure quality with:",
    "options": [
      "Guesswork (scenario-0012-0: weak on measure/changes vs promoting). (scenario-0012-0: weak on measure/changes vs promoting).",
      "Human review sets + RAG evaluation metrics (faithfulness/relevance) on sample filings.",
      "Disable testing (scenario-0012-2: weak on prompt/promoting vs quality). (scenario-0012-2: weak on prompt/promoting vs quality).",
      "Use InvokeModel with synchronous mode only and no backoff when throttling appears (scenario-0012-3: weak on promoting/Before vs measure)."
    ],
    "correct": 1,
    "explain": "Structured eval on representative 10-K samples validates prompt/retrieval changes.",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-scenario-0012"
  }
];
