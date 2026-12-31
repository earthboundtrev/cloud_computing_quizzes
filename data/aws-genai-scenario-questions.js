window.QUESTION_BANK_AWS_GENAI_SCENARIOS = [
  {
    "mode": "scenario",
    "caseStudyId": "multi-tenant-rag",
    "topic": "Requirements and solution design",
    "q": "Which architecture BEST meets strict tenant isolation for thousands of customers?",
    "options": [
      "One shared OpenSearch index with no tenant ACLs or IAM scoping on retrieve calls",
      "Separate Bedrock Knowledge Bases (or collections) per tenant with IAM-scoped access and KMS encryption",
      "A public S3 bucket of manuals that every tenant reads with long-lived IAM access keys",
      "On-device models on employee laptops that call Bedrock with keys stored in browser JavaScript and no tenant isolation"
    ],
    "correct": 1,
    "explain": "Per-tenant KB/index boundaries + IAM/KMS enforce isolation at scale. Strongest distractor: \"One shared OpenSearch index with no tenant ACLs or IAM scoping on retrieve calls\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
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
      "Rebuild the entire Knowledge Base platform nightly even when few PDFs changed in S3",
      "Incremental sync jobs into the Knowledge Base / vector store for changed objects",
      "Delete tenant indexes after each upload and wait for a manual full re-ingest job",
      "Turn off S3 versioning so overwritten PDFs never trigger a new embedding ingest"
    ],
    "correct": 1,
    "explain": "Incremental ingestion keeps embeddings current without full rebuilds. Strongest distractor: \"Rebuild the entire Knowledge Base platform nightly even when few PDFs changed in S3\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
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
      "Ship the chatbot with no content filters, denied topics, or PII controls",
      "Amazon Bedrock Guardrails (content filters, denied topics, PII filters)",
      "Hard-code Bedrock API keys in browser JavaScript and skip Guardrails",
      "Expose a public InvokeModel endpoint with no authentication or topic policy"
    ],
    "correct": 1,
    "explain": "Guardrails filter harmful or non-compliant generations at inference. Strongest distractor: \"Ship the chatbot with no content filters, denied topics, or PII controls\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-scenario-0003",
    "sub": "3.1.2"
  },
  {
    "mode": "scenario",
    "caseStudyId": "multi-tenant-rag",
    "topic": "Data security privacy",
    "q": "Internal and external users need centralized auth to the app:",
    "options": [
      "A shared admin password distributed to internal and external users of the app",
      "Amazon Cognito (or federated IdP) with tenant claims mapped to IAM/KB access",
      "API keys compiled into the mobile app binary for every tenant of the service",
      "Disable TLS on the chat API and keep Bedrock credentials in client-side code"
    ],
    "correct": 1,
    "explain": "Cognito/federation provides tenant-aware identity for the assistant. Strongest distractor: \"A shared admin password distributed to internal and external users of the app\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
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
      "Paper runbooks filled in after weekly finance reviews of token spend",
      "S3 Glacier inventory reports of archived prompt objects",
      "AWS WAF sampled request logs with no Bedrock invocation metrics"
    ],
    "correct": 0,
    "explain": "Observability on model calls supports SLOs and cost control. Strongest distractor: \"Paper runbooks filled in after weekly finance reviews of token spend\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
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
      "Pin every tenant to the largest foundation model regardless of the tenant SLA target",
      "Bedrock model IDs / inference profiles selected by tenant SLA and routing logic",
      "Copy model weights onto EC2 hosts that each tenant team patches by hand weekly",
      "Email source PDFs to users instead of routing chat requests to a Bedrock model"
    ],
    "correct": 1,
    "explain": "Route requests to appropriate FMs/inference profiles per tier. Strongest distractor: \"Pin every tenant to the largest foundation model regardless of the tenant SLA target\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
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
      "Lower temperature and leave chunking, metadata filters, and retrieval settings unchanged",
      "Tune chunking, metadata filters, and hybrid retrieval; refine system prompts with domain instructions",
      "Remove Guardrails so the model can invent missing summary details from parametric memory on each turn",
      "Shrink the context window so retrieved chunks are dropped before the generation call"
    ],
    "correct": 1,
    "explain": "Retrieval quality and prompt design drive financial nuance more than temperature alone. Strongest distractor: \"Lower temperature and leave chunking, metadata filters, and retrieval settings unchanged\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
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
      "Publish filing PDFs to a public website so reviewers can spot PII by hand each week",
      "Disable invocation logging and skip Guardrails PII filters on model responses",
      "Share the account root credentials with the vendor that hosts the public chatbot"
    ],
    "correct": 0,
    "explain": "Detect PII in data pipeline; guardrails block sensitive content at generation. Strongest distractor: \"Publish filing PDFs to a public website so reviewers can spot PII by hand each week\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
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
      "Ignore failed PDF ingest jobs and leave diagrams out of the Knowledge Base index",
      "Bedrock Knowledge Bases with OCR/layout parsing, DLQ/retry on failed documents",
      "Delete the source S3 bucket when a diagram PDF fails to parse during ingestion",
      "Accept plain-text uploads and reject PDFs that contain diagrams or scanned pages"
    ],
    "correct": 1,
    "explain": "Managed KB ingestion with retries handles difficult PDFs; monitor failures. Strongest distractor: \"Ignore failed PDF ingest jobs and leave diagrams out of the Knowledge Base index\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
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
      "Turn off CloudTrail and application logs so queries leave no durable audit trail This shortcut is insufficient for regulated production workloads described above.",
      "CloudTrail for API calls + application logs of prompts/responses stored securely with retention policy",
      "A public CloudWatch dashboard with prompt text visible to anonymous internet viewers worldwide",
      "Disable KMS on log buckets and store chat transcripts in unencrypted S3 objects"
    ],
    "correct": 1,
    "explain": "API audit trails plus app-level query logs satisfy financial audit needs. Strongest distractor: \"Turn off CloudTrail and application logs so queries leave no durable audit trail This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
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
      "Long-lived IAM user access keys committed in application source code",
      "IAM roles with least privilege; no keys in repositories",
      "Public-read S3 bucket policies so the app can skip IAM roles",
      "The account root user keys on the Lambda execution environment"
    ],
    "correct": 1,
    "explain": "Roles and short-lived credentials reduce secret sprawl. Strongest distractor: \"Long-lived IAM user access keys committed in application source code\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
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
      "Promote prompt edits after an informal hallway review with no evaluation metrics recorded",
      "Human review sets + RAG evaluation metrics (faithfulness/relevance) on sample filings",
      "Skip evaluation jobs and disable Guardrails during the production prompt cutover",
      "Measure P95 latency and skip faithfulness or relevance scores on sample filings"
    ],
    "correct": 1,
    "explain": "Structured eval on representative 10-K samples validates prompt/retrieval changes. Strongest distractor: \"Promote prompt edits after an informal hallway review with no evaluation metrics recorded\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-scenario-0012",
    "sub": "5.1.3"
  }
];
