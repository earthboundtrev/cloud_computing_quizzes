/**
 * AWS GenAI Developer (AIP-C01) ramp — scenarios, multi-response, thin concepts (#13).
 */
window.QUESTION_BANK_AWS_GENAI_RAMP = [
  {
    "id": "genai-ramp-001",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "A Bedrock Knowledge Base chatbot answers policy FAQs well, but queries with internal part numbers (PN-44817-B) return irrelevant passages. Embeddings use a general model. What is the MOST effective fix?",
    "options": [
      "Raise temperature to 1.0 and leave hybrid search disabled on the knowledge base",
      "Enable hybrid search (semantic + keyword) on the knowledge base",
      "Switch to the largest generation model and keep vector-only retrieval",
      "Set numberOfResults to 1 so SKU tokens never reach the generator"
    ],
    "correct": 1,
    "explain": "Exact IDs are lexical; hybrid search adds keyword recall. Temperature and generation model do not fix retrieval; fewer results hurts recall. Strongest distractor: \"Raise temperature to 1.0 and leave hybrid search disabled on the knowledge base\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.2.4"
  },
  {
    "id": "genai-ramp-002",
    "mode": "exam",
    "topic": "Cost optimization",
    "type": "multi",
    "obj": "4.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html",
    "q": "An app sends the same 6,000-token system prompt and tool schema on every Bedrock request at ~40 RPS steady. Leadership wants lower cost and latency without changing answer quality. Which TWO help MOST? (Pick 2)",
    "options": [
      "Enable prompt caching for the static prefix",
      "Purchase Provisioned Throughput for baseline volume",
      "Move all traffic to asynchronous batch inference",
      "Increase max_tokens to 8192 on every interactive chat call",
      "Disable Guardrails entirely to reduce billed policy tokens"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Caching reduces billed input tokens and latency on repeated prefixes. Steady RPS suits provisioned capacity. Batch is async; max_tokens and removing Guardrails change behavior or safety. Strongest distractor: \"Move all traffic to asynchronous batch inference\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.1.1"
  },
  {
    "id": "genai-ramp-003",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "A platform team must share versioned Bedrock prompts across dev, stage, and prod with IAM-controlled updates and an audit trail for compliance reviews. What should you use?",
    "options": [
      "Hard-code prompt strings in Lambda environment variables with no versions",
      "Amazon Bedrock Prompt Management with versions and versions",
      "Store production prompts in a public S3 bucket with no alias history",
      "Embed prompt text in mobile app binaries and ship updates through app stores"
    ],
    "correct": 1,
    "explain": "Prompt Management centralizes versioning, testing, and IAM for prompt assets used by applications and flows. Strongest distractor: \"Hard-code prompt strings in Lambda environment variables with no versions\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.6.3"
  },
  {
    "id": "genai-ramp-004",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "You must orchestrate prompt → knowledge base retrieval → model invocation with branching on confidence. Which Bedrock feature fits?",
    "options": [
      "A single InvokeModel call with retrieval logic copied into each client",
      "Bedrock Flows visual workflow with nodes and conditions",
      "S3 lifecycle rules that expire FAQ objects after each chat session",
      "EC2 Auto Scaling groups that host a custom retrieval microservice"
    ],
    "correct": 1,
    "explain": "Flows compose multi-step generative workflows (prompts, KB, agents, conditions) without custom orchestration code for every path. Strongest distractor: \"A single InvokeModel call with retrieval logic copied into each client\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.6.6"
  },
  {
    "id": "genai-ramp-005",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    "q": "Before promoting a new RAG prompt to production, you need automated quality scores against a golden Q&A set. What should you use?",
    "options": [
      "Manual playground spot checks with no golden Q&A evaluation job before promotion",
      "A Knowledge Base retrieve-and-generate evaluation job against a golden Q&A dataset",
      "A CloudWatch CPU alarm on the API host used as the prompt-quality release gate in CI",
      "Disable Knowledge Base retrieval so tests score generation quality in isolation"
    ],
    "correct": 1,
    "explain": "For RAG prompt releases, use Knowledge Base evaluation (retrieve-and-generate) on curated question–answer pairs to score relevance and faithfulness before promoting aliases. Strongest distractor: \"Manual playground spot checks with no golden Q&A evaluation job before promotion\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.1.5"
  },
  {
    "id": "genai-ramp-006",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html",
    "q": "A legal team needs consistent tone and domain terminology on a supported FM; few-shot prompts are insufficient. BEST approach?",
    "options": [
      "Increase temperature so the base model improvises the missing domain style",
      "Fine-tune a supported model with labeled examples in S3 (Custom Model)",
      "Delete the Knowledge Base and rely on parametric memory for domain terms",
      "Add a Guardrails word filter that rewrites answers into the target style"
    ],
    "correct": 1,
    "explain": "Customization/fine-tuning adapts model weights for domain style when prompting alone plateaus. Strongest distractor: \"Increase temperature so the base model improvises the missing domain style\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.6.5"
  },
  {
    "id": "genai-ramp-007",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html",
    "q": "An agent must call an internal REST API to create tickets, then summarize results to the user. Which component defines the OpenAPI tool schema?",
    "options": [
      "A Knowledge Base association with no action group for the booking API",
      "Action group with API schema attached to the Bedrock Agent",
      "An S3 bucket policy that lets the agent read booking JSON files",
      "IAM user access keys pasted into the agent instruction prompt"
    ],
    "correct": 1,
    "explain": "Agents use action groups (OpenAPI) for tool calling; KB supplies retrieval, not arbitrary API execution. Strongest distractor: \"A Knowledge Base association with no action group for the booking API\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.1.6"
  },
  {
    "id": "genai-ramp-008",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InvokeModelWithResponseStream.html",
    "q": "Users report timeouts on long Bedrock answers even though the model keeps generating tokens. The client still uses synchronous InvokeModel behind a 30-second proxy. What is the FIRST change to try?",
    "options": [
      "Disable Guardrails and keep the synchronous InvokeModel timeout unchanged",
      "Switch to InvokeModelWithResponseStream and increase client read timeout",
      "Reduce max_tokens to 10 so streams finish before the proxy idle timer",
      "Move the Knowledge Base to another Region and keep the same client timeout"
    ],
    "correct": 1,
    "explain": "Streaming improves time-to-first-token and avoids single large blocking response; tune timeouts accordingly. Strongest distractor: \"Disable Guardrails and keep the synchronous InvokeModel timeout unchanged\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.2.1"
  },
  {
    "id": "genai-ramp-009",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "Compliance requires blocking SSN patterns and denying off-topic medical advice in a HR chatbot. What should you configure?",
    "options": [
      "S3 default encryption on transcript buckets with no Guardrails on chat",
      "Bedrock Guardrails with PII filters and topic policies on input/output",
      "A public API Gateway stage with no authorizer in front of InvokeModel",
      "Raise temperature so toxic completions become less repetitive"
    ],
    "correct": 1,
    "explain": "Guardrails apply content, PII, and topic controls at inference time for both prompts and responses. Strongest distractor: \"S3 default encryption on transcript buckets with no Guardrails on chat\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.1.2"
  },
  {
    "id": "genai-ramp-010",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html",
    "q": "New PDFs land in S3 hourly for a Knowledge Base. How do you keep vectors fresh with minimal ops?",
    "options": [
      "Recreate the Knowledge Base by hand each day after new PDFs land in S3",
      "Scheduled or event-driven ingestion sync on the data source",
      "Copy PDFs onto EBS volumes attached to the application servers",
      "Cache PDFs in CloudFront and skip Knowledge Base ingestion"
    ],
    "correct": 1,
    "explain": "Data source sync re-chunks and re-embeds when source documents change. Strongest distractor: \"Recreate the Knowledge Base by hand each day after new PDFs land in S3\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.4.5"
  },
  {
    "id": "genai-ramp-011",
    "mode": "exam",
    "topic": "Data security privacy",
    "type": "multi",
    "obj": "3.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
    "q": "A regulated workload must keep Bedrock traffic off the public internet and restrict who can invoke models. Which TWO controls apply? (Pick 2)",
    "options": [
      "Interface VPC endpoint for Bedrock with private subnets",
      "IAM least-privilege policies on InvokeModel",
      "Disable CloudTrail and invocation logging in the workload account",
      "Store long-lived Bedrock API keys in the git repository",
      "Use the AWS account root access keys on application hosts"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "VPC endpoints keep traffic private; IAM enforces caller authorization. Logging aids audit; never embed long-lived keys in code. Strongest distractor: \"Disable CloudTrail and invocation logging in the workload account\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.2.1"
  },
  {
    "id": "genai-ramp-013",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "q": "Traffic is steady 24/7 at high TPS and throttling occurs on on-demand inference. BEST cost/latency tradeoff?",
    "options": [
      "Retry throttled InvokeModel calls immediately with no backoff",
      "Provisioned Throughput units sized to baseline demand",
      "Revoke model access in the Region until the next billing cycle",
      "Send interactive chat traffic through Bedrock batch inference jobs"
    ],
    "correct": 1,
    "explain": "Provisioned Throughput reserves capacity for predictable high-volume workloads. Strongest distractor: \"Retry throttled InvokeModel calls immediately with no backoff\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.2.5"
  },
  {
    "id": "genai-ramp-014",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "q": "An Agents Classic action call fails with HTTP 403 from API Gateway even though the agent plan and OpenAPI schema look correct. Production traffic is blocked. What is the MOST likely cause?",
    "options": [
      "The Knowledge Base embedding model ID does not match the chat generation model",
      "Agent execution role lacks invoke permission on the API or authorizer misconfigured",
      "Knowledge Base ingestion is incomplete, so the agent cannot call action-group tools",
      "Temperature is too low for the agent to choose the correct action group schema"
    ],
    "correct": 1,
    "explain": "Agents assume an execution role; API Gateway resource policies/IAM and auth must allow the role. Strongest distractor: \"The Knowledge Base embedding model ID does not match the chat generation model\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.2.2"
  },
  {
    "id": "genai-ramp-015",
    "mode": "exam",
    "topic": "Data security privacy",
    "obj": "3.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html",
    "q": "Customer contracts require encryption of prompts/responses at rest in your logging pipeline. What should you implement?",
    "options": [
      "Write plaintext prompts to an unencrypted S3 bucket for operator debugging",
      "KMS-encrypted CloudWatch Logs/S3 and minimize sensitive fields in logs",
      "Disable CloudTrail so encrypted logging pipelines have fewer audit objects",
      "Email full chat transcripts to an external mailbox after each user session"
    ],
    "correct": 1,
    "explain": "Use KMS for log/storage encryption; apply data minimization and retention policies for compliance. Strongest distractor: \"Write plaintext prompts to an unencrypted S3 bucket for operator debugging\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.2.1"
  },
  {
    "id": "genai-ramp-016",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    "q": "Before launch, a team must measure retrieval precision and recall for a new Knowledge Base configuration against labeled questions. Latency budget is unchanged. What should you run?",
    "options": [
      "Load-test EC2 CPU and skip labeled retrieval evaluation on the Knowledge Base",
      "Evaluation job comparing retrieved passages to labeled relevant documents",
      "Change the Knowledge Base Region and leave retrieval metrics unmeasured",
      "Turn off embeddings and rank documents by upload timestamp"
    ],
    "correct": 1,
    "explain": "KB evaluation metrics quantify retrieval quality separate from generation quality. Strongest distractor: \"Load-test EC2 CPU and skip labeled retrieval evaluation on the Knowledge Base\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.1.6"
  },
  {
    "id": "genai-ramp-017",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/deploy-agent.html",
    "q": "Blue/green deployment for a Bedrock Agent serving production traffic requires:",
    "options": [
      "Delete the agent on each release and recreate instructions from scratch in the console",
      "Point the production alias to the tested agent version after validation (one version per alias)",
      "Hard-code the agent version ID in the mobile app binary and skip alias updates after validation",
      "Share one root credential across blue and green agent aliases in production"
    ],
    "correct": 1,
    "explain": "An agent alias routes to a single agentVersion in routingConfiguration; promote by updating the alias to the validated version or using separate test/prod aliases. Strongest distractor: \"Delete the agent on each release and recreate instructions from scratch in the console\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.1.3"
  },
  {
    "id": "genai-ramp-018",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html",
    "q": "You must invoke a Bedrock model in us-east-1, but the application is still calling a us-west-2 endpoint and receives validation errors. Residency allows either Region. What is the FIRST step?",
    "options": [
      "Enable model access in the target Region and ensure the inference profile and Regional endpoint match the model This shortcut is insufficient for regulated production workloads described above.",
      "Confirm the model is offered in us-east-1, call the matching Regional endpoint or inference profile, and grant IAM/SCP InvokeModel for that Region",
      "Attach a Guardrail and invoke a model ID that is not offered in the requested Region or inference profile for chat",
      "Disable CloudTrail so AccessDenied errors from the wrong Regional endpoint stop appearing in application logs"
    ],
    "correct": 1,
    "explain": "Serverless foundation models are available by default in supported commercial Regions; cross-Region issues are usually wrong endpoint/Region, IAM, or service control policies—not a separate console model access toggle. Strongest distractor: \"Enable model access in the target Region and ensure the inference profile and Regional endpoint match the model This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.2.1"
  },
  {
    "id": "genai-ramp-019",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html",
    "q": "A nightly job must summarize two million archived tickets with Bedrock, and completion can take hours. Finance wants the lowest inference cost for this offline workload. Which pattern fits?",
    "options": [
      "Real-time InvokeModel at maximum TPS for overnight archive summarization",
      "Bedrock batch inference job with input and output objects stored in S3",
      "Provisioned Throughput reserved for a chat UI that is idle overnight",
      "Operators copy archive text into the playground and paste summaries back"
    ],
    "correct": 1,
    "explain": "Batch inference optimizes cost for large offline workloads without interactive latency needs. Strongest distractor: \"Real-time InvokeModel at maximum TPS for overnight archive summarization\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.2.3"
  },
  {
    "id": "genai-ramp-020",
    "mode": "exam",
    "topic": "Input output safety",
    "type": "multi",
    "obj": "3.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html",
    "q": "Reduce hallucinated financial advice in outputs while keeping helpful answers. Which TWO Guardrails features help? (Pick 2)",
    "options": [
      "Topic policy denying unauthorized financial advice category",
      "Contextual grounding check against Knowledge Base sources",
      "Disable invocation logging so denied topics leave no CloudWatch trail",
      "Set temperature to 2.0 so off-topic answers become more varied",
      "Remove Knowledge Base retrieval and let the model invent citations"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Topic policies constrain categories; grounding checks compare responses to retrieved context. Extreme temperature increases randomness. Strongest distractor: \"Disable invocation logging so denied topics leave no CloudWatch trail\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.1.3"
  },
  {
    "id": "genai-ramp-021",
    "mode": "exam",
    "topic": "Monitoring systems",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "q": "Operations needs dashboards for Bedrock model latency, token usage, and throttling across a production chat API. The team already uses CloudWatch for the rest of the stack. Which service is PRIMARY?",
    "options": [
      "Amazon CloudWatch metrics and logs for Bedrock",
      "Route 53 health checks on the public website with no Bedrock metrics",
      "S3 server access logs on the static asset bucket",
      "AWS Budgets alerts with no invocation latency or throttle series"
    ],
    "correct": 0,
    "explain": "CloudWatch captures Bedrock invocation metrics; combine with X-Ray for traces. Strongest distractor: \"Route 53 health checks on the public website with no Bedrock metrics\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.3.3"
  },
  {
    "id": "genai-ramp-023",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html",
    "q": "A marketing launch caused sudden ThrottlingException spikes on InvokeModel. Quality must stay the same, and clients currently retry with no backoff. What is the FIRST mitigation?",
    "options": [
      "Remove Guardrails so throttled requests skip policy evaluation during the launch window",
      "Request quota increase and add exponential backoff/retry; consider provisioned capacity",
      "Delete the Knowledge Base to reduce retrieve calls during the marketing launch window",
      "Switch to the smallest model even when the production task needs the current model"
    ],
    "correct": 1,
    "explain": "Throttling indicates quota/capacity limits; backoff plus quota or provisioned throughput addresses sustained spikes. Strongest distractor: \"Remove Guardrails so throttled requests skip policy evaluation during the launch window\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.2.2"
  },
  {
    "id": "genai-ramp-024",
    "mode": "exam",
    "topic": "Model deployment",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html",
    "q": "You need cross-Region resilience for Claude model invocation with a single model ID in code. Use:",
    "options": [
      "Hard-code one Regional Bedrock endpoint in application configuration",
      "Inference profile that routes across Regions per AWS configuration",
      "Run a local laptop model when the primary Region is unavailable",
      "Use DynamoDB Streams to replay failed InvokeModel payloads"
    ],
    "correct": 1,
    "explain": "Inference profiles abstract Region routing for supported models. Strongest distractor: \"Hard-code one Regional Bedrock endpoint in application configuration\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.2.1"
  },
  {
    "id": "genai-ramp-025",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html",
    "q": "Product policy bans generating instructions for weapons. Besides Guardrails, what governance practice is REQUIRED?",
    "options": [
      "Ignore abuse reports and ship the public chatbot with no acceptable-use policy",
      "Human review process, abuse monitoring, and documented acceptable use policies",
      "Publish administrator access keys so reviewers can inspect live production traffic",
      "Disable encryption on transcript buckets to simplify later abuse investigations"
    ],
    "correct": 1,
    "explain": "Responsible AI combines technical controls with policy, monitoring, and human oversight. Strongest distractor: \"Ignore abuse reports and ship the public chatbot with no acceptable-use policy\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.4.3"
  },
  {
    "id": "genai-ramp-026",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html",
    "q": "A Bedrock model returns JSON for an order API but often wraps the payload in markdown fences, which breaks the parser. The team needs a reliable structured response. What is the MOST reliable fix?",
    "options": [
      "Ask the model in one word and parse whatever free text it returns to the client application This shortcut is insufficient for regulated production workloads described above.",
      "Use tool/structured output or response schema features where supported; validate with post-processing",
      "Set temperature to the maximum so JSON-like answers appear more often in playground tests",
      "Remove the system prompt and hope the model emits valid schema fields on each call"
    ],
    "correct": 1,
    "explain": "Structured output constraints and validation reduce format drift versus hope-based prompting. Strongest distractor: \"Ask the model in one word and parse whatever free text it returns to the client application This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.4.1"
  },
  {
    "id": "genai-ramp-027",
    "mode": "exam",
    "topic": "Evaluation systems",
    "type": "multi",
    "obj": "5.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "Regression testing before prompt change should include which TWO? (Pick 2)",
    "options": [
      "Golden dataset automated evaluation jobs",
      "Chaos deletion of the Knowledge Base in production",
      "Safety and toxicity metrics on sample prompts",
      "Disabling IAM policies on the evaluation role",
      "Turning off CloudWatch metrics during evaluation"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Golden sets with automated metrics catch quality/safety regressions; destructive chaos belongs in controlled tests only. Strongest distractor: \"Chaos deletion of the Knowledge Base in production\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.1.4"
  },
  {
    "id": "genai-ramp-028",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "You change embedding model for an existing Knowledge Base. Required action?",
    "options": [
      "Leave existing vectors in place; Bedrock migrates embeddings automatically",
      "Re-run ingestion to re-embed all documents with the new model",
      "Change Guardrails filters and keep the previous embedding model",
      "Delete IAM roles so the old embedding model can no longer be invoked"
    ],
    "correct": 1,
    "explain": "Vectors are model-specific; changing embedding model requires re-ingestion. Strongest distractor: \"Leave existing vectors in place; Bedrock migrates embeddings automatically\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.4.5"
  },
  {
    "id": "genai-ramp-029",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html",
    "q": "After updating agent instructions and action schemas, what must you do before testing in console?",
    "options": [
      "Prepare the agent to rebuild internal orchestration state",
      "Delete the AWS account and recreate the agent from a backup",
      "Disable CloudTrail so PrepareAgent API calls are not recorded",
      "Remove the Knowledge Base association before testing in the console"
    ],
    "correct": 0,
    "explain": "Prepare compiles agent configuration after instruction/tool changes. Strongest distractor: \"Delete the AWS account and recreate the agent from a backup\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.1.3"
  },
  {
    "id": "genai-ramp-030",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html",
    "q": "A RAG assistant cites too many irrelevant passages, which inflates token cost and retrieve latency. Hybrid search is already enabled. Which retrieval knob should you turn FIRST?",
    "options": [
      "Increase numberOfResults and max_tokens on every retrieve-and-generate call",
      "Tune Knowledge Base retrieval count and reranking if the feature is enabled",
      "Disable response streaming so retrieve latency is hidden from end users",
      "Remove KMS encryption from the vector store to speed retrieve queries"
    ],
    "correct": 1,
    "explain": "Tune vectorSearchConfiguration (numberOfResults, filters, overrideSearchType, reranking). Bedrock returns scores for client-side filtering; there is no single service-side minimum score knob. Strongest distractor: \"Increase numberOfResults and max_tokens on every retrieve-and-generate call\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.2.2"
  },
  {
    "id": "genai-ramp-031",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
    "q": "Audit requires retaining model invocation logs with sensitive fields redacted. BEST pattern?",
    "options": [
      "Turn off logging so privacy reviews have no prompt or completion transcripts in the account",
      "Model invocation logging to encrypted S3/CloudWatch with Guardrails + log filtering",
      "Post Bedrock request IDs to a public social feed for operator visibility after incidents",
      "Commit full prompts to a public git repository for debugging failed sessions"
    ],
    "correct": 1,
    "explain": "Enable invocation logging with encryption and redaction/minimization aligned to policy. Strongest distractor: \"Turn off logging so privacy reviews have no prompt or completion transcripts in the account\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.3.4"
  },
  {
    "id": "genai-ramp-032",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html",
    "q": "A Knowledge Base answers that it does not know even though the source document contains the answer, and retrieve scores are low. Ingestion jobs show SUCCESS. What is the NEXT diagnostic step?",
    "options": [
      "Increase temperature and leave chunking, filters, and ingestion jobs unchanged after the miss",
      "Inspect chunking, metadata filters, and query reformulation; verify ingestion succeeded",
      "Delete the source S3 bucket so stale vectors cannot be retrieved by the assistant",
      "Disable hybrid search and keep the same incomplete Knowledge Base ingestion job"
    ],
    "correct": 1,
    "explain": "Low retrieval scores indicate ingestion, chunking, filtering, or query mismatch—not generation temperature. Strongest distractor: \"Increase temperature and leave chunking, filters, and ingestion jobs unchanged after the miss\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.2.4"
  },
  {
    "id": "genai-ramp-033",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "An agent must answer from private documents and also call internal tools under a latency SLO. The team wants one agent runtime rather than two bots. What should you combine?",
    "options": [
      "Knowledge base association plus action groups on the same agent",
      "Guardrails alone with no Knowledge Base or action groups",
      "An S3 static website that the agent iframes instead of calling tools",
      "EC2 user-data scripts that the model is asked to invent at runtime"
    ],
    "correct": 0,
    "explain": "Agents can attach KB for RAG and action groups for API tools concurrently. Strongest distractor: \"Guardrails alone with no Knowledge Base or action groups\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.5.5"
  },
  {
    "id": "genai-ramp-034",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html",
    "q": "Creative marketing copy needs variety; compliance summaries need determinism. How should you configure?",
    "options": [
      "Use the same temperature for factual and creative tasks with no evaluation gates in CI This shortcut is insufficient for regulated production workloads described above.",
      "Lower temperature/top-p for factual tasks; higher for creative tasks with evaluation gates",
      "Set max_tokens to 1 for every use case to keep generated answers artificially short",
      "Disable Guardrails globally so temperature experiments run unconstrained in production"
    ],
    "correct": 1,
    "explain": "Tune inference parameters per use case; validate factual workloads with eval and grounding. Strongest distractor: \"Use the same temperature for factual and creative tasks with no evaluation gates in CI This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.2.4"
  },
  {
    "id": "genai-ramp-035",
    "mode": "exam",
    "topic": "Data security privacy",
    "obj": "3.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html",
    "q": "A Lambda function in a VPC calls Bedrock and retrieves from a Knowledge Base. Security forbids long-lived access keys in environment variables. Where should credentials come from?",
    "options": [
      "Long-lived IAM user keys stored in Lambda environment variables on the function",
      "Execution role with least privilege for bedrock:InvokeModel and KB retrieve",
      "The account root access key attached to the Lambda function configuration",
      "Bedrock credentials hard-coded in frontend JavaScript shipped to browsers"
    ],
    "correct": 1,
    "explain": "Use IAM roles for AWS compute; scope policies to required Bedrock actions and resources. Strongest distractor: \"Long-lived IAM user keys stored in Lambda environment variables on the function\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.2.1"
  },
  {
    "id": "genai-ramp-036",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html",
    "q": "EU customer data must stay in eu-central-1 for Bedrock and KB storage. What must you verify FIRST?",
    "options": [
      "Model access and KB/data sources exist in eu-central-1",
      "Invoke cheaper us-east-1 models while the Knowledge Base stays in eu-central-1",
      "Disable KMS on the Knowledge Base so cross-Region calls skip key policies",
      "Run inference from an on-premises host with no Regional Bedrock endpoint"
    ],
    "correct": 0,
    "explain": "Bedrock model availability and KB resources are Region-specific; residency requires aligned Region deployment. Strongest distractor: \"Invoke cheaper us-east-1 models while the Knowledge Base stays in eu-central-1\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.2.1"
  },
  {
    "id": "genai-ramp-037",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html",
    "q": "After a Bedrock custom model training job completes, application teams need to invoke that model from us-west-2 with IAM controls. What is the correct invocation path?",
    "options": [
      "Use the custom model ARN with InvokeModel in the training Region",
      "Copy weight files to EBS volumes and serve them with a custom HTTP wrapper",
      "Invoke the custom model through SageMaker even though it was trained in Bedrock",
      "Publish the custom model artifacts to a public S3 bucket"
    ],
    "correct": 0,
    "explain": "Custom models appear as Bedrock model IDs/ARNs in the Region where training was provisioned. Strongest distractor: \"Copy weight files to EBS volumes and serve them with a custom HTTP wrapper\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.2.4"
  },
  {
    "id": "genai-ramp-039",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html",
    "q": "Contracts require customer content is not used to improve base FMs. Which Bedrock default applies?",
    "options": [
      "AWS does not train base models on customer content by default for Bedrock service",
      "Bedrock publishes customer prompts to a public model-training corpus after each call",
      "Disable encryption so AWS can prove customer prompts are isolated from training",
      "Use the account root user for InvokeModel to keep prompts inside the AWS account"
    ],
    "correct": 0,
    "explain": "Bedrock data protection policies address customer content separation from base model training (see current service terms/docs). Strongest distractor: \"Bedrock publishes customer prompts to a public model-training corpus after each call\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.3.3"
  },
  {
    "id": "genai-ramp-040",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html",
    "q": "You need semantic search over support tickets in English only. FIRST model choice?",
    "options": [
      "The largest text generation model with no embedding index for ticket search",
      "Bedrock embedding model suited to semantic search (e.g., Titan Embeddings)",
      "A speech-to-text model that transcribes ticket audio with no vector index",
      "An image generation model that renders ticket screenshots for keyword lookup"
    ],
    "correct": 1,
    "explain": "Embeddings map text to vectors for retrieval; generation models are not used for indexing. Strongest distractor: \"The largest text generation model with no embedding index for ticket search\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.2"
  },
  {
    "id": "genai-ramp-041",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "Engineers want to A/B test two Bedrock prompt versions in staging after users reported mixed product names. They cannot redeploy Lambda for each prompt edit. What should they use?",
    "options": [
      "Prompt Management versions/versions referenced by the app",
      "Hard-code prompt version 1 in Lambda and skip alias updates",
      "Delete the production alias after each successful deploy",
      "Store prompt text in git with no access control or version alias"
    ],
    "correct": 0,
    "explain": "Versioned prompts and versions enable controlled rollout and testing. Strongest distractor: \"Hard-code prompt version 1 in Lambda and skip alias updates\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.2.3"
  },
  {
    "id": "genai-ramp-042",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "A Bedrock Flow must call Lambda for enrichment, then retrieve from a Knowledge Base, then invoke a model. Operators need the Lambda step inside the managed workflow. Where is Lambda invoked?",
    "options": [
      "As a Flow node integrated in the Bedrock Flow definition",
      "From the user browser with Bedrock credentials in JavaScript",
      "From an S3 event notification with no Flow definition",
      "From a CloudFront Function that calls Bedrock at the edge"
    ],
    "correct": 0,
    "explain": "Flows support multiple node types including Lambda and KB retrieval in one workflow. Strongest distractor: \"From the user browser with Bedrock credentials in JavaScript\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.5.2"
  },
  {
    "id": "genai-ramp-043",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "type": "multi",
    "obj": "2.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html",
    "q": "Production agent with tools needs reliable releases. Which TWO practices apply? (Pick 2)",
    "options": [
      "Use agent aliases with versioned agent definitions",
      "Prepare agent after instruction/tool changes",
      "Embed IAM user keys in the agent instruction text",
      "Skip testing in lower environments before production aliases move",
      "Disable the agent execution role during alias promotion"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Aliases/versions and Prepare after config changes are standard agent lifecycle steps. Strongest distractor: \"Embed IAM user keys in the agent instruction text\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.1.3"
  },
  {
    "id": "genai-ramp-044",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html",
    "q": "A mobile app must call a Bedrock assistant but must not hold model credentials on the device. The company already runs API Gateway. What is the recommended pattern?",
    "options": [
      "Backend API (Lambda/API Gateway) assumes role to call Bedrock",
      "Long-lived IAM user keys stored in the mobile application binary",
      "Public InvokeModel calls from the browser with no backend service",
      "A shared password that unlocks a Bedrock API key stored in the app"
    ],
    "correct": 0,
    "explain": "Server-side proxy with IAM roles keeps credentials off client devices. Strongest distractor: \"Long-lived IAM user keys stored in the mobile application binary\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.5.1"
  },
  {
    "id": "genai-ramp-045",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "Different applications in one account need different Bedrock safety policies, and a Guardrail change for one app must not affect the others. How do you scope Guardrails?",
    "options": [
      "Keep one unversioned Guardrail forever and edit the live policy in place",
      "Create Guardrail versions and associate the appropriate ID per application/API call",
      "Disable Guardrails on production traffic after the first successful playground test",
      "Use S3 bucket names as Guardrail identifiers in Converse and InvokeModel calls"
    ],
    "correct": 1,
    "explain": "Guardrails are resources you attach per request or application configuration. Strongest distractor: \"Keep one unversioned Guardrail forever and edit the live policy in place\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.1.4"
  },
  {
    "id": "genai-ramp-046",
    "mode": "exam",
    "topic": "Data security privacy",
    "type": "multi",
    "obj": "3.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/security.html",
    "q": "Reduce prompt injection risk for a RAG assistant. Which TWO help MOST? (Pick 2)",
    "options": [
      "Ground responses with retrieved context and grounding checks",
      "Separate untrusted user content from system instructions in the prompt structure",
      "Publish the system prompt on a public wiki for transparency",
      "Disable authentication on the chat API to simplify prompt tests",
      "Log full secrets to CloudWatch without encryption or redaction"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Prompt structure and grounding mitigate injection; logging secrets and open prompts increase risk. Strongest distractor: \"Publish the system prompt on a public wiki for transparency\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.1.5"
  },
  {
    "id": "genai-ramp-047",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
    "q": "A security team needs to know who invoked which Bedrock model and when, for a compliance review next week. Invocation logging is not yet enabled. What should they turn on?",
    "options": [
      "AWS CloudTrail management events for Bedrock control plane and invocation logging as configured",
      "S3 access logs on the prompt bucket, with CloudTrail disabled in the workload account for Bedrock APIs",
      "Turn off account audit logging to reduce CloudTrail and CloudWatch storage charges",
      "Ask users to tweet request IDs when they notice a missing Bedrock audit record"
    ],
    "correct": 0,
    "explain": "CloudTrail and optional model invocation logging support governance and forensics. Strongest distractor: \"S3 access logs on the prompt bucket, with CloudTrail disabled in the workload account for Bedrock APIs\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.3.2"
  },
  {
    "id": "genai-ramp-048",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "q": "Chat traffic is spiky during the day and idle overnight. Finance does not want to pay for unused provisioned capacity. What is the default capacity model for this pattern?",
    "options": [
      "On-demand inference with autoscaling app tier",
      "Maximum Provisioned Throughput reserved 24/7 regardless of idle nights",
      "Buy an EC2 GPU fleet and self-host the foundation model",
      "Disable application autoscaling and pin a single Lambda concurrency"
    ],
    "correct": 0,
    "explain": "On-demand fits variable traffic; provisioned suits steady high volume. Strongest distractor: \"Maximum Provisioned Throughput reserved 24/7 regardless of idle nights\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.1.3"
  },
  {
    "id": "genai-ramp-049",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html",
    "q": "Context window fills with low-relevance chunks, increasing cost. FIRST fix?",
    "options": [
      "Raise temperature and leave numberOfResults and filters unchanged",
      "Reduce numberOfResults, add reranking/metadata filters",
      "Remove Guardrails so extra retrieved chunks skip policy checks",
      "Duplicate the Knowledge Base and query both copies on every request"
    ],
    "correct": 1,
    "explain": "Tune vectorSearchConfiguration (numberOfResults, filters, overrideSearchType, reranking). Bedrock returns scores for client-side filtering; there is no single service-side minimum score knob. Strongest distractor: \"Raise temperature and leave numberOfResults and filters unchanged\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.2.2"
  },
  {
    "id": "genai-ramp-050",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html",
    "q": "Repeated tool definitions and system policies dominate input tokens. Enable:",
    "options": [
      "Prompt caching for stable prefixes where supported",
      "Set max_tokens to 1 so cached prefixes are never billed",
      "Delete the system prompt and resend instructions in every user turn",
      "Disable streaming so prefix tokens are processed twice"
    ],
    "correct": 0,
    "explain": "Caching bills fewer tokens for repeated static prompt segments. Strongest distractor: \"Set max_tokens to 1 so cached prefixes are never billed\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.1.4"
  },
  {
    "id": "genai-ramp-051",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "Leadership wants regression gates in CI before prompt promotion. Implement:",
    "options": [
      "Automated evaluation job against golden dataset with pass/fail thresholds",
      "Manual playground checks with no CI gate or golden dataset for prompt promotion",
      "Chaos experiments in production used as the prompt promotion quality test",
      "Disable automated tests so Prompt Management aliases can move faster"
    ],
    "correct": 0,
    "explain": "Model evaluation jobs integrate with release pipelines for measurable quality gates. Strongest distractor: \"Manual playground checks with no CI gate or golden dataset for prompt promotion\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.1.4"
  },
  {
    "id": "genai-ramp-052",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "q": "InvokeModel returns AccessDeniedException though IAM policy looks broad. NEXT check?",
    "options": [
      "Model access enabled in Region, SCPs, and resource ARN in policy matches model/KB",
      "Increase temperature until AccessDeniedException errors stop appearing in client logs",
      "Delete the VPC so Bedrock calls leave the private network and use public endpoints",
      "Disable CloudWatch so AccessDenied metrics are not recorded for the chat API"
    ],
    "correct": 0,
    "explain": "AccessDenied often comes from model access, Region mismatch, SCP, or resource scope—not generation params. Strongest distractor: \"Increase temperature until AccessDeniedException errors stop appearing in client logs\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.2.2"
  },
  {
    "id": "genai-ramp-053",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    "q": "After changing chunk size, what should you re-run BEFORE launch?",
    "options": [
      "KB retrieval evaluation on labeled Q&A pairs",
      "An EC2 CPU stress test with no labeled retrieval questions",
      "Delete vector indexes and rebuild them after each evaluation",
      "Turn off hybrid search and skip labeled Q&A scoring"
    ],
    "correct": 0,
    "explain": "Retrieval metrics validate chunking changes independently from generation. Strongest distractor: \"An EC2 CPU stress test with no labeled retrieval questions\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.1.6"
  },
  {
    "id": "genai-ramp-054",
    "mode": "exam",
    "topic": "Monitoring systems",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "q": "P95 latency SLO breaches during peak. Which metrics pinpoint Bedrock vs app issues?",
    "options": [
      "CloudWatch Bedrock invocation latency/throttle metrics plus app trace spans",
      "S3 Glacier inventory reports for archived prompt objects with no latency series",
      "Route 53 health checks on the marketing website and no Bedrock invocation metrics",
      "IAM credential reports with no Bedrock latency, throttle, or error series"
    ],
    "correct": 0,
    "explain": "Split metrics between Bedrock service and application orchestration layers. Strongest distractor: \"S3 Glacier inventory reports for archived prompt objects with no latency series\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.3.1"
  },
  {
    "id": "genai-ramp-055",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html",
    "q": "Agent returns hallucinated API parameters though OpenAPI schema is attached. FIRST fix?",
    "options": [
      "Validate action group schema, Prepare agent, and tighten instructions to use schema fields only",
      "Remove Guardrails so malformed tool calls skip policy checks during the agent loop in production",
      "Delete the Knowledge Base so the agent stops retrieving documents during tool loops",
      "Switch the agent to a random Region after each failed action-group Lambda call"
    ],
    "correct": 0,
    "explain": "Schema mismatches and stale agent state often cause bad tool arguments; Prepare refreshes compiled config. Strongest distractor: \"Remove Guardrails so malformed tool calls skip policy checks during the agent loop in production\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.2.5"
  },
  {
    "id": "genai-ramp-057",
    "mode": "exam",
    "topic": "Enterprise integration",
    "type": "multi",
    "obj": "2.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html",
    "q": "Multi-Region active-active chat with one codebase model identifier. Use which TWO? (Pick 2)",
    "options": [
      "Inference profile configured for cross-Region routing",
      "Identical Guardrail and KB Region strategy aligned to data residency",
      "A hard-coded laptop IP allow list on the public Bedrock endpoint",
      "A single Region deployment that ignores failover requirements",
      "Root access keys stored in environment variables on each host"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Inference profiles simplify multi-Region routing; data/guardrail placement must still respect residency. Strongest distractor: \"A hard-coded laptop IP allow list on the public Bedrock endpoint\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.3.4"
  },
  {
    "id": "genai-ramp-058",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html",
    "q": "Users attempt jailbreaks via encoded instructions. Add:",
    "options": [
      "Guardrails with prompt attack filters and monitor blocked invocations",
      "Raise temperature so encoded jailbreak text is paraphrased away by the model",
      "Remove invocation logging so blocked prompt-attack attempts leave no evidence",
      "Publish an admin panel with no authentication in front of the Bedrock model"
    ],
    "correct": 0,
    "explain": "Guardrails include filters aimed at prompt attacks; monitor blocks for abuse patterns. Strongest distractor: \"Raise temperature so encoded jailbreak text is paraphrased away by the model\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.1.5"
  },
  {
    "id": "genai-ramp-059",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html",
    "q": "Training data for customization must be stored where for Bedrock fine-tuning jobs?",
    "options": [
      "Amazon S3 in the same Region as the training job",
      "Local USB drives copied onto the training host by operators",
      "A public HTTP URL with no TLS serving the training JSONL files",
      "DynamoDB Streams that emit unlabeled training records"
    ],
    "correct": 0,
    "explain": "Custom model jobs read labeled datasets from S3 with appropriate IAM/KMS. Strongest distractor: \"Local USB drives copied onto the training host by operators\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.2.4"
  },
  {
    "id": "genai-ramp-060",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "Non-technical reviewers need to adjust branching logic without redeploying Java. Prefer:",
    "options": [
      "Bedrock Flows managed in console with versioned deployments",
      "Recompile a monolith each week and paste flow logic into user-data",
      "Edit minified JavaScript in production with no flow version",
      "Disable change control so flow edits ship without review"
    ],
    "correct": 0,
    "explain": "Flows expose visual orchestration with lifecycle management separate from app binaries. Strongest distractor: \"Recompile a monolith each week and paste flow logic into user-data\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.5.2"
  },
  {
    "id": "genai-ramp-061",
    "mode": "exam",
    "topic": "Cost optimization",
    "type": "multi",
    "obj": "4.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html",
    "q": "Reduce spend on offline summarization AND interactive chat. Which TWO pairings fit? (Pick 2)",
    "options": [
      "Batch inference for bulk archive summarization",
      "On-demand or provisioned for interactive chat per traffic shape",
      "Batch inference as the API for a real-time chat UI",
      "Set max_tokens to the model maximum on every call",
      "Disable CloudWatch monitoring to save on chat spend"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Batch for offline bulk; on-demand/provisioned for latency-sensitive interactive paths. Strongest distractor: \"Batch inference as the API for a real-time chat UI\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.1.2"
  },
  {
    "id": "genai-ramp-062",
    "mode": "exam",
    "topic": "Evaluation systems",
    "type": "multi",
    "obj": "5.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "Which TWO automated checks should a holistic release checklist include before promoting a Bedrock RAG app? (Pick 2)",
    "options": [
      "Retrieval quality evaluation on labeled Q&A sets before release",
      "Generation quality and safety metrics on golden prompts",
      "Rely on production traffic with no labeled retrieval benchmarks",
      "Skip load testing and depend on default Bedrock quotas at launch",
      "Compare playground latency and skip RAG integration tests"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Retrieval and generation/safety evals cover the two-stage RAG failure modes. Strongest distractor: \"Rely on production traffic with no labeled retrieval benchmarks\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.1.4"
  },
  {
    "id": "genai-ramp-063",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "OpenSearch Serverless backs your KB. Index capacity errors appear at peak ingest. FIRST step?",
    "options": [
      "Adjust OpenSearch Serverless capacity/OCU settings and stagger sync jobs",
      "Disable encryption on the collection to free OpenSearch indexing capacity",
      "Remove chunk metadata so OpenSearch Serverless stores fewer indexed fields",
      "Switch Knowledge Base sync jobs to plaintext HTTP collection endpoints"
    ],
    "correct": 0,
    "explain": "Vector store capacity and ingestion scheduling affect KB sync success. Strongest distractor: \"Disable encryption on the collection to free OpenSearch indexing capacity\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.4.3"
  },
  {
    "id": "genai-ramp-064",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html",
    "q": "Tool calls must hit a private API in your VPC. Recommended network path?",
    "options": [
      "Lambda in VPC integrated with API Gateway private endpoint or internal ALB via action group",
      "Call the private API over the public internet with no authentication or VPC path from the agent",
      "Store the API JWT in the agent prompt so the model can call the private service",
      "Disable TLS on the private API and invoke it from the public internet path"
    ],
    "correct": 0,
    "explain": "Agents invoke Lambda; Lambda reaches private APIs inside VPC securely. Strongest distractor: \"Call the private API over the public internet with no authentication or VPC path from the agent\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.5.1"
  },
  {
    "id": "genai-ramp-065",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html",
    "q": "Streaming responses stall mid-generation with no error in app logs. Check:",
    "options": [
      "Client/proxy idle timeouts vs InvokeModelWithResponseStream duration and network path",
      "S3 lifecycle rules on the prompt archive bucket, unrelated to stream idle timeouts on the chat path",
      "Delete Guardrails so stream chunks skip policy evaluation on the chat path",
      "Change the Knowledge Base embedding model to shorten streamed chat answers"
    ],
    "correct": 0,
    "explain": "Streaming can be cut by intermediary timeouts while the model continues generating. Strongest distractor: \"S3 lifecycle rules on the prompt archive bucket, unrelated to stream idle timeouts on the chat path\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.2.1"
  },
  {
    "id": "genai-ramp-066",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html",
    "q": "A healthcare team must keep patient prompts and model outputs in a specific AWS Region and block cross-Region inference for regulated workloads. Which combination addresses data residency for Bedrock use?",
    "options": [
      "Enable cross-Region inference profiles so each request auto-routes to the lowest-latency Region available",
      "Keep Bedrock and KB in the approved Region; IAM limits InvokeModel to that Region",
      "Mirror prompts nightly to every Region for disaster recovery without encryption or access logging",
      "Log full prompts to a shared analytics account in another Region to centralize compliance reporting"
    ],
    "correct": 1,
    "explain": "Bedrock and KB resources are Regional; IAM can restrict InvokeModel to approved Regions/models. Cross-Region profiles and uncontrolled replication move data outside residency boundaries. Strongest distractor: \"Enable cross-Region inference profiles so each request auto-routes to the lowest-latency Region available\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.3.3"
  },
  {
    "id": "genai-ramp-067",
    "mode": "exam",
    "topic": "Foundation model selection",
    "type": "multi",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html",
    "q": "You are onboarding a new account for Bedrock: developers need Claude and Titan in us-east-1, finance wants visibility into who enabled models, and security wants no model use until approved. Which TWO controls apply first? (Pick 2)",
    "options": [
      "Grant bedrock:InvokeModel on approved model ARNs via IAM (plus provider or Marketplace prerequisites where required)",
      "Record approvals with IAM condition keys or SCPs so only delegated roles enable inference in us-east-1",
      "Grant bedrock:* on * to the developers group to avoid access delays during the pilot window",
      "Rely on default VPC security groups alone and omit Bedrock invoke IAM policies in the account",
      "Use the AWS account root user for daily InvokeModel calls to skip IAM role setup"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "InvokeModel is governed with least-privilege IAM on specific model resources plus organizational approval gates; wildcard bedrock:* and root-user calls bypass the controls finance and security require. Strongest distractor: \"Grant bedrock:* on * to the developers group to avoid access delays during the pilot window\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.2.1"
  },
  {
    "id": "genai-ramp-068",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "A customer-facing chatbot occasionally returns toxic content when users jailbreak with role-play prompts. Leadership wants filtering without retraining the base model. What should you implement?",
    "options": [
      "Shorten max_tokens so harmful replies truncate before users read them in the chat UI",
      "Switch to a smaller foundation model because smaller models inherently refuse more jailbreak attempts",
      "Use a Bedrock Guardrail with denied topics and toxicity filters on InvokeModel",
      "Remove the system prompt so user messages are the only instructions the model receives"
    ],
    "correct": 2,
    "explain": "Guardrails apply input/output policy filters without changing model weights. Token limits and model size do not reliably block jailbreaks; dropping the system prompt often weakens safety instructions. Strongest distractor: \"Shorten max_tokens so harmful replies truncate before users read them in the chat UI\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.1.1"
  },
  {
    "id": "genai-ramp-069",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    "q": "After a KB sync, stakeholders report correct answers dropped 15 points on a golden Q&A set while retrieval logs show fewer chunks returned for SKU-heavy queries. What is the BEST next diagnostic step?",
    "options": [
      "Raise top_k to the service maximum on every query so more chunks return regardless of relevance",
      "Run KB evaluation on the golden Q&A set; compare retrieval scores to the pre-sync baseline",
      "Rollback the embedding model to an older version without reviewing sync job logs or chunk statistics",
      "Turn off chunking so each source document becomes one vector passed to the generator"
    ],
    "correct": 1,
    "explain": "KB evaluation measures retrieval and answer quality on labeled data, isolating sync regressions. Arbitrary top_k changes, blind rollbacks, or disabling chunking mask ingestion issues. Strongest distractor: \"Raise top_k to the service maximum on every query so more chunks return regardless of relevance\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.2.4"
  },
  {
    "id": "genai-ramp-070",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "Your microservices call different Bedrock models but need one SDK pattern for multi-turn chat, tool use, and Guardrails on the same thread. What reduces integration sprawl?",
    "options": [
      "Implement separate InvokeModel, InvokeModelWithResponseStream, and Agent runtime clients per feature team",
      "Standardize on the Converse and ConverseStream APIs with shared message history and toolConfig blocks",
      "Proxy models through one EC2 instance running custom HTTP wrappers that skip Guardrails",
      "Store conversation state in browser localStorage with no server-side session binding"
    ],
    "correct": 1,
    "explain": "Converse/ConverseStream unify multi-turn messages, tools, and guardrail config across models. Per-model bespoke clients and ad hoc proxies increase maintenance; client-only state breaks server-side control. Strongest distractor: \"Implement separate InvokeModel, InvokeModelWithResponseStream, and Agent runtime clients per feature team\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.4.1"
  },
  {
    "id": "genai-ramp-071",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "type": "multi",
    "obj": "1.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html",
    "q": "A knowledge base ingests from S3 documents and Confluence via connectors. Compliance requires PII redaction before embedding and an audit trail of sync jobs. Which TWO practices fit? (Pick 2)",
    "options": [
      "Redact or tag PII in upstream ETL before connector sync; retain sync job history plus CloudTrail for Bedrock/KB APIs",
      "Scope the KB service role to required S3 prefixes and store connector credentials in Secrets Manager",
      "Grant the connector broad admin on Confluence so sync never fails on missing page permissions",
      "Skip incremental sync and full re-embed documents hourly to simplify later audit reviews",
      "Use one shared IAM user access key checked into the connector config repository"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Redaction upstream plus audit logs supports compliance; least-privilege IAM and secrets for connectors is standard. Over-broad connector admin, wasteful full re-embeds, and keys in repos violate security baselines. Strongest distractor: \"Grant the connector broad admin on Confluence so sync never fails on missing page permissions\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.3.1"
  },
  {
    "id": "genai-ramp-072",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "A multilingual support KB must retrieve equally well in English and Spanish product docs. Current English-only embedding model hurts Spanish recall. FIRST change?",
    "options": [
      "Raise generation temperature so answers sound more confident in every language regardless of retrieval quality",
      "Select a multilingual embedding model (or per-locale indexes) aligned to document languages",
      "Delete Spanish documents to keep a single-language index size smaller and simplify chunking rules",
      "Disable vector search and rely on full-document prompts only without changing the embedding model"
    ],
    "correct": 1,
    "explain": "Retrieval quality depends on embedding-language alignment. Temperature and deleting locales do not fix recall; skipping vectors removes RAG benefits. Strongest distractor: \"Raise generation temperature so answers sound more confident in every language regardless of retrieval quality\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.2"
  },
  {
    "id": "genai-ramp-073",
    "mode": "exam",
    "topic": "Data security privacy",
    "type": "multi",
    "obj": "3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html",
    "q": "Security reviews a new Bedrock workload storing prompts in S3 and invoking models from Lambda. Which TWO controls address encryption and access? (Pick 2)",
    "options": [
      "Enable SSE-KMS on prompt/log buckets with keys restricted to the workload account",
      "Use IAM roles for Lambda with least-privilege bedrock:InvokeModel and s3:GetObject scoped to prefixes",
      "Publish bucket policies with Principal \"*\" for easier cross-team testing of prompt objects",
      "Disable TLS between Lambda and Bedrock to reduce CPU overhead on the VPC path",
      "Store model IDs in plaintext GitHub gists for developer convenience during pilots"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "KMS-backed encryption and role-based least privilege are baseline for Bedrock data paths. Public principals, plaintext transport, and leaked config widen blast radius. Strongest distractor: \"Publish bucket policies with Principal \"*\" for easier cross-team testing of prompt objects\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.2.1"
  },
  {
    "id": "genai-ramp-074",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html",
    "q": "An agent must book appointments by calling your REST API with OAuth client credentials rotated monthly. How should credentials reach the action group Lambda?",
    "options": [
      "Hard-code client secrets in the agent instruction prompt for faster Lambda cold starts",
      "Store secrets in Secrets Manager; Lambda retrieves them at runtime with a scoped execution role",
      "Email the refresh token to the agent as a system message on every user conversation turn",
      "Embed secrets in OpenAPI schema descriptions visible to the foundation model during planning steps"
    ],
    "correct": 1,
    "explain": "Secrets Manager plus IAM-scoped Lambda retrieval keeps credentials out of prompts and model-visible artifacts. Strongest distractor: \"Hard-code client secrets in the agent instruction prompt for faster Lambda cold starts\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.1.6"
  },
  {
    "id": "genai-ramp-075",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "type": "multi",
    "obj": "1.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "Product wants reusable prompt templates, A/B tests between versions, and a visual path from prompt to KB to model. Which TWO Bedrock features combine? (Pick 2)",
    "options": [
      "Prompt Management versions/versions for template lifecycle",
      "Flows to wire prompt, retrieval, and model nodes with conditions",
      "S3 lifecycle rules on model weights for prompt storage",
      "EC2 user-data scripts as the only prompt store",
      "CloudFront cache behaviors to store system prompts at edge"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Prompt Management governs template versions; Flows orchestrates multi-step generative paths including prompts and KB retrieval. Strongest distractor: \"S3 lifecycle rules on model weights for prompt storage\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.6.6"
  },
  {
    "id": "genai-ramp-076",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_id-based-policy-examples.html",
    "q": "A shared AWS account hosts Bedrock for multiple product lines. Auditors require developers cannot invoke unapproved models even if they guess model IDs. BEST IAM pattern?",
    "options": [
      "Allow bedrock:InvokeModel on * for the Developers group to avoid ticket delays during the pilot phase",
      "Deny InvokeModel unless Region and model ARN match an allow-list on approved models",
      "Remove all Deny statements because Deny breaks CI pipelines automatically in every account layout",
      "Use the root user access keys in CI because they bypass service quotas and model access gates"
    ],
    "correct": 1,
    "explain": "Condition keys and explicit allow-lists block invocation of unapproved foundation models while permitting approved ARNs. Strongest distractor: \"Allow bedrock:InvokeModel on * for the Developers group to avoid ticket delays during the pilot phase\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.3.3"
  },
  {
    "id": "genai-ramp-077",
    "mode": "exam",
    "topic": "Input output safety",
    "type": "multi",
    "obj": "3.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html",
    "q": "A healthcare assistant must block PII in user uploads and model replies while still allowing clinical FAQ answers. Which TWO Guardrail capabilities apply? (Pick 2)",
    "options": [
      "Sensitive information filters on input and output",
      "Denied topic policies for non-clinical advice categories",
      "Word filters that delete every medical term from all responses",
      "Contextual grounding checks only, with no input filters",
      "Disable logging so PII never appears in CloudWatch"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Sensitive filters redact PII; denied topics steer away from disallowed categories without stripping all medical vocabulary. Strongest distractor: \"Word filters that delete every medical term from all responses\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.1.2"
  },
  {
    "id": "genai-ramp-078",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "q": "Traffic is flat at 25 RPS for one Claude model 24×7. On-demand bills are spiking. Finance wants predictable cost without sacrificing latency. FIRST lever?",
    "options": [
      "Purchase Provisioned Throughput sized to the steady baseline for that model in the Region",
      "Move chat traffic to hourly Bedrock batch jobs and poll S3 for synchronous chat answers",
      "Delete Guardrails to cut billed tokens and leave on-demand inference mode unchanged",
      "Switch chat generation to the smallest embedding model to reduce per-token generation price"
    ],
    "correct": 0,
    "explain": "Provisioned Throughput fits steady high-volume inference. Batch is asynchronous; Guardrails and embedding models do not replace generation pricing models. Strongest distractor: \"Move chat traffic to hourly Bedrock batch jobs and poll S3 for synchronous chat answers\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.2.5"
  },
  {
    "id": "genai-ramp-079",
    "mode": "exam",
    "topic": "Cost optimization",
    "type": "multi",
    "obj": "4.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html",
    "q": "An internal copilot reuses a 4k-token policy preamble and tool JSON on every request. Latency and input-token cost are high. Which TWO optimizations help? (Pick 2)",
    "options": [
      "Enable prompt caching for the static prefix on supported models",
      "Right-size max_tokens to expected answer length instead of always using model maximum",
      "Duplicate the preamble in every user message to improve recall of policy text",
      "Disable streaming to eliminate time-to-first-token metrics on the chat API",
      "Turn off CloudWatch metrics for Bedrock to reduce dashboard and alarm cost"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Prompt caching bills and processes repeated prefixes once; tighter max_tokens caps generation spend. Strongest distractor: \"Duplicate the preamble in every user message to improve recall of policy text\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.1.1"
  },
  {
    "id": "genai-ramp-080",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html",
    "q": "PDF manuals mix long prose with tables of SKU specifications. Retrieval returns prose chunks but misses table rows for part numbers. BEST ingestion tweak?",
    "options": [
      "Use hierarchical or custom chunking that preserves table rows and headings where supported",
      "Set chunk size to 10 tokens so table rows split into unrelated fragments during ingest",
      "Remove tables at ingest because embeddings cannot represent numeric cells in manuals",
      "Answer part-number questions from the generation model with Knowledge Base retrieval disabled"
    ],
    "correct": 0,
    "explain": "Chunking strategies that respect structure improve lexical and semantic recall for tabular SKUs. Strongest distractor: \"Set chunk size to 10 tokens so table rows split into unrelated fragments during ingest\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.1"
  },
  {
    "id": "genai-ramp-081",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/share-model.html",
    "q": "Account A hosts the app; Account B owns the Bedrock custom model and KMS keys. How should Account A invoke the custom model?",
    "options": [
      "Share the model through AWS RAM, copy it into Account A in the target Region, and grant bedrock:InvokeModel plus KMS decrypt on the caller role",
      "Use a resource policy on the custom model plus KMS grants so Account A can InvokeModel without an AWS RAM share in the organization This shortcut is insufficient for regulated production workloads described above.",
      "Copy model artifacts to a public S3 bucket in Account A for unauthenticated cross-account downloads by the app",
      "Disable encryption on the custom model in Account B to skip KMS key policies on cross-account invoke calls"
    ],
    "correct": 0,
    "explain": "Custom models are shared with AWS RAM, copied into the consumer account, then invoked with identity-based InvokeModel and KMS permissions when encrypted—not custom-model resource policies. Strongest distractor: \"Use a resource policy on the custom model plus KMS grants so Account A can InvokeModel without an AWS RAM share in the organization This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.3.3"
  },
  {
    "id": "genai-ramp-082",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "q": "Production sees intermittent ThrottlingException on InvokeModel during marketing spikes. Application logs show retries without backoff. BEST mitigation?",
    "options": [
      "Implement exponential backoff with jitter and request a service quota increase if sustained",
      "Remove retries so ThrottlingException failures surface to users with no recovery or alerting",
      "Switch AWS Region in the middle of a request with no client endpoint or SDK configuration change",
      "Spin in a tight loop with sleep(0) to maximize throughput during Bedrock quota enforcement"
    ],
    "correct": 0,
    "explain": "Backoff reduces thundering herds; quota increases address sustained overages. Blind region hops or zero-delay loops worsen throttling. Strongest distractor: \"Remove retries so ThrottlingException failures surface to users with no recovery or alerting\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.2.2"
  },
  {
    "id": "genai-ramp-083",
    "mode": "exam",
    "topic": "Evaluation systems",
    "type": "multi",
    "obj": "5.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-automatic.html",
    "q": "Before promoting a new RAG prompt version, which TWO validation steps match Bedrock evaluation practices? (Pick 2)",
    "options": [
      "Run automated model evaluation jobs on golden prompts with human review where required",
      "Compare retrieval metrics on a labeled Q&A set after KB or prompt changes",
      "Ship to 100% of traffic first, then measure social media sentiment as the quality gate",
      "Disable Guardrails during evaluation so toxicity and safety scores look higher",
      "Skip labeled evaluation data because production traffic is enough for release"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Managed evaluation jobs plus retrieval checks on labeled sets catch regressions before full rollout. Strongest distractor: \"Ship to 100% of traffic first, then measure social media sentiment as the quality gate\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.1.2"
  },
  {
    "id": "genai-ramp-084",
    "mode": "exam",
    "topic": "Monitoring systems",
    "obj": "4.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "q": "SREs need token counts, latency, and throttling per model for a multi-tenant Bedrock API. FIRST observability step?",
    "options": [
      "Enable Amazon CloudWatch metrics and logs for Bedrock with dashboards on Invocations and OutputTokenCount",
      "Disable Bedrock invocation logging during peak marketing events to reduce operational overhead in the account",
      "Sample one request per day from browser devtools with no central timestamps or dashboards",
      "Store token and latency metrics in a client session cookie with no server-side aggregation"
    ],
    "correct": 0,
    "explain": "Bedrock publishes CloudWatch metrics for invocation, tokens, and errors; dashboards support capacity planning. Strongest distractor: \"Disable Bedrock invocation logging during peak marketing events to reduce operational overhead in the account\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.3.3"
  },
  {
    "id": "genai-ramp-086",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "type": "multi",
    "obj": "2.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html",
    "q": "Debug an agent that loops on the same tool call. Which TWO tools help? (Pick 2)",
    "options": [
      "Enable agent trace to inspect rationale and tool invocation sequence",
      "Review action group OpenAPI schema for ambiguous required parameters",
      "Disable all tools so the model answers from memory only",
      "Increase max_tokens to maximum on every turn",
      "Remove IAM from the Lambda backing the action group"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Trace shows planning loops; schema clarity reduces malformed tool inputs. Strongest distractor: \"Disable all tools so the model answers from memory only\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.5.6"
  },
  {
    "id": "genai-ramp-087",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html",
    "q": "Answers must cite retrieved passages and refuse when grounding score is low. Which Guardrail feature applies?",
    "options": [
      "Contextual grounding check comparing model output to retrieved sources",
      "Word filter that blocks every verb longer than eight characters in all languages supported",
      "Denied topic list that removes all healthcare terms globally from every user utterance",
      "Sensitive information filter that deletes all numbers from output including dates and dosages"
    ],
    "correct": 0,
    "explain": "Contextual grounding evaluates whether responses stay faithful to provided context. Strongest distractor: \"Word filter that blocks every verb longer than eight characters in all languages supported\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.1.3"
  },
  {
    "id": "genai-ramp-088",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html",
    "q": "Users report high time-to-first-token on streaming chat. Retrieval is fast; generation model is large. FIRST tuning knob?",
    "options": [
      "Profile model latency per FM and consider a smaller model or region colocation for interactive paths",
      "Disable streaming so users wait for the full completion with no partial tokens on screen during chat",
      "Remove Guardrails to skip policy evaluation latency on production InvokeModel chat calls",
      "Double retrieved chunks on every request regardless of prompt length, cost, or relevance"
    ],
    "correct": 0,
    "explain": "Model size and network path dominate TTFT; streaming still benefits from right-sized models. Strongest distractor: \"Disable streaming so users wait for the full completion with no partial tokens on screen during chat\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.2.6"
  },
  {
    "id": "genai-ramp-089",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html",
    "q": "A custom model job failed with insufficient training data format errors. What should you verify FIRST in S3?",
    "options": [
      "JSONL or specified format matches Bedrock customization requirements for the chosen base model",
      "The S3 bucket is in a different Region than the training job for cost savings with no replication",
      "Training files are gzip-compressed with random extensions and no JSONL manifest in the prefix",
      "Labels live in CloudWatch log streams instead of structured S3 training objects for the job"
    ],
    "correct": 0,
    "explain": "Customization jobs validate schema and record layout before training starts. Strongest distractor: \"The S3 bucket is in a different Region than the training job for cost savings with no replication\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.2.4"
  },
  {
    "id": "genai-ramp-090",
    "mode": "exam",
    "topic": "Cost optimization",
    "type": "multi",
    "obj": "4.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "q": "Finance asks which TWO levers reduce on-demand spend without removing Guardrails from production chat? (Pick 2)",
    "options": [
      "Right-size models for each use case instead of using the largest FM everywhere",
      "Cache static prompt prefixes where supported on the chosen models",
      "Disable all CloudWatch alarms to avoid notification costs",
      "Send duplicate identical requests to two models and pick the longer answer",
      "Store embeddings on every request even when the user message is empty"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Model selection and prompt caching directly reduce billed tokens; duplicate invocations increase cost. Strongest distractor: \"Disable all CloudWatch alarms to avoid notification costs\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.1.2"
  },
  {
    "id": "genai-ramp-091",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html",
    "q": "A mobile app must query a knowledge base without exposing database credentials. Recommended pattern?",
    "options": [
      "Call a backend API that uses IAM role credentials to RetrieveAndGenerate on Bedrock",
      "Embed long-lived IAM user keys in the mobile app binary for direct Bedrock access in production",
      "Expose the knowledge base data source connection string in the app config file signed by the store",
      "Disable TLS between the app and API to reduce CPU usage on phones during peak commute hours"
    ],
    "correct": 0,
    "explain": "Bedrock calls belong on the server with IAM roles; clients never hold data-plane secrets. Strongest distractor: \"Embed long-lived IAM user keys in the mobile app binary for direct Bedrock access in production\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.5.1"
  },
  {
    "id": "genai-ramp-092",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "q": "InvokeModel returns AccessDeniedException after a model rename in the console. Most likely cause?",
    "options": [
      "IAM policy still references the previous foundation model ID or ARN after access was re-requested",
      "Temperature was set below zero in the InvokeModel request body JSON payload for the renamed model",
      "The user switched browsers without clearing cookies on the marketing site landing page",
      "CloudWatch log retention was reduced for unrelated Lambda functions in the same account"
    ],
    "correct": 0,
    "explain": "Model identifiers and access flags change; IAM must match currently enabled model resources. Strongest distractor: \"Temperature was set below zero in the InvokeModel request body JSON payload for the renamed model\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.2.2"
  },
  {
    "id": "genai-ramp-093",
    "mode": "exam",
    "topic": "Evaluation systems",
    "type": "multi",
    "obj": "5.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    "q": "Which TWO metrics belong in a Bedrock RAG release scorecard? (Pick 2)",
    "options": [
      "Retrieval precision/recall on labeled questions",
      "Helpfulness or correctness scores from model evaluation jobs",
      "Number of S3 buckets in the account regardless of KB use",
      "EC2 CPU utilization for unrelated web servers",
      "Social media follower count for the product brand"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "RAG quality combines retrieval metrics and generation evaluation on curated prompts. Strongest distractor: \"Number of S3 buckets in the account regardless of KB use\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.1.8"
  },
  {
    "id": "genai-ramp-094",
    "mode": "exam",
    "topic": "Application integration patterns",
    "type": "multi",
    "obj": "2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html",
    "q": "You are wiring a Bedrock Agent to Salesforce and an internal Postgres via separate action groups. Security wants least privilege and auditable tool calls. Which TWO designs fit? (Pick 2)",
    "options": [
      "One Lambda per action group with IAM roles scoped to each backend API",
      "OpenAPI schemas with explicit parameters; secrets in Secrets Manager",
      "Single Lambda with admin IAM role shared by all CRM and database tools",
      "Long-lived access keys embedded in agent instructions for OAuth refresh",
      "Public API Gateway endpoints without authorizers for faster agent loops"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Scoped Lambdas and schema-driven tools limit blast radius; secrets stay out of prompts. Strongest distractor: \"Single Lambda with admin IAM role shared by all CRM and database tools\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.5.3"
  },
  {
    "id": "genai-ramp-096",
    "mode": "exam",
    "topic": "Vector store solutions",
    "type": "multi",
    "obj": "1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "A global retailer adds PDFs, HTML help, and CSV price feeds to one knowledge base. Search quality varies by format. Which TWO ingestion choices improve retrieval? (Pick 2)",
    "options": [
      "Use format-aware chunking and metadata (product ID, locale) on each source type",
      "Enable hybrid search when SKUs and prose appear in the same questions",
      "Store all sources as one plaintext file without structure to simplify parsing",
      "Use one fixed 32-token chunk size for every document type and language",
      "Skip embeddings and pass entire S3 buckets into the prompt each time"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Structure-aware chunking plus hybrid recall helps mixed catalog and narrative content. Strongest distractor: \"Store all sources as one plaintext file without structure to simplify parsing\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.4.2"
  },
  {
    "id": "genai-ramp-097",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html",
    "q": "CI pipelines in a shared services account must invoke only approved Claude and Titan models in us-west-2. Developers use assumed roles. What prevents accidental use of other FMs?",
    "options": [
      "IAM policy Allow on bedrock:InvokeModel with Resource ARNs listing approved models only",
      "Attach AdministratorAccess to the CI role so deployments never fail on Bedrock permissions",
      "Disable CloudTrail for Bedrock API calls to reduce log storage charges in the account",
      "Hard-code model IDs in public GitHub workflows with no IAM conditions or approval gates"
    ],
    "correct": 0,
    "explain": "Resource-scoped Allow lists enforce which foundation models CI may invoke. Strongest distractor: \"Attach AdministratorAccess to the CI role so deployments never fail on Bedrock permissions\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.4.1"
  },
  {
    "id": "genai-ramp-098",
    "mode": "exam",
    "topic": "Data security privacy",
    "type": "multi",
    "obj": "3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "An internal HR assistant must block requests for individual salary data and toxic language while allowing policy FAQs. Which TWO Guardrail controls combine? (Pick 2)",
    "options": [
      "Sensitive information filters for PII patterns on input and output",
      "Denied topics or phrases for individual compensation inquiries",
      "Word filter that removes every noun longer than six characters",
      "Disable all logging so HR chats never appear in audit systems",
      "Set temperature to 2.0 on all InvokeModel calls company-wide"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "PII filters plus topic denial target HR-specific risks without breaking legitimate policy answers. Strongest distractor: \"Word filter that removes every noun longer than six characters\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.2.2"
  },
  {
    "id": "genai-ramp-099",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "q": "Burst traffic hits 3× baseline for two hours daily; otherwise load is flat. On-demand costs are acceptable off-peak but throttling occurs at peak. BEST blend?",
    "options": [
      "Provisioned Throughput for baseline plus on-demand for burst with backoff and quotas",
      "Provisioned Throughput sized only to peak with zero on-demand fallback ever for chat traffic",
      "Batch inference for all interactive chat during the two-hour peak window without polling",
      "Disable Guardrails during peak solely to reduce billed output tokens on every request"
    ],
    "correct": 0,
    "explain": "Baseline provisioned capacity plus on-demand overflow matches mixed steady/burst patterns. Strongest distractor: \"Provisioned Throughput sized only to peak with zero on-demand fallback ever for chat traffic\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.1.3"
  },
  {
    "id": "genai-ramp-100",
    "mode": "exam",
    "topic": "Application performance",
    "type": "multi",
    "obj": "4.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "Latency SLO is 800 ms to first token; answers average 120 tokens. Which TWO request settings help? (Pick 2)",
    "options": [
      "Set max_tokens near expected answer length instead of model maximum",
      "Use streaming InvokeModelWithResponseStream for progressive UI rendering",
      "Always request 8k max_tokens so the model never stops early on long answers",
      "Attach five Guardrails sequentially on every call for defense in depth",
      "Send the entire 200k-token policy PDF inline on each user message"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Right-sized generation limits and streaming improve perceived latency without extra work per token. Strongest distractor: \"Always request 8k max_tokens so the model never stops early on long answers\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.2.4"
  },
  {
    "id": "genai-ramp-101",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html",
    "q": "Auditors need who invoked which model and when for a regulated workload. Which logging approach satisfies traceability?",
    "options": [
      "Enable AWS CloudTrail data events or management events for Bedrock API calls with retention",
      "Turn off account logging to minimize CloudTrail storage cost in the compliance OU",
      "Log failed Bedrock requests to application stdout on developer laptops with no central store",
      "Ask users to self-report model usage in a shared spreadsheet each week for auditors"
    ],
    "correct": 0,
    "explain": "CloudTrail captures API identity, time, and model resource for Bedrock invocations. Strongest distractor: \"Turn off account logging to minimize CloudTrail storage cost in the compliance OU\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.3.2"
  },
  {
    "id": "genai-ramp-102",
    "mode": "exam",
    "topic": "Application integration patterns",
    "type": "multi",
    "obj": "2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "Product wants a visual workflow: classify intent → retrieve from KB → invoke model → branch on confidence score. Which TWO components are native? (Pick 2)",
    "options": [
      "Bedrock Flows nodes for prompt, knowledge base retrieval, and conditions",
      "Prompt Management templates referenced from flow nodes",
      "AWS Step Functions Standard workflows as the only supported orchestrator",
      "Manual cron on EC2 to chain shell scripts calling curl to InvokeModel",
      "S3 event notifications alone without any generative orchestration layer"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Flows orchestrates generative steps; Prompt Management supplies versioned templates inside flows. Strongest distractor: \"AWS Step Functions Standard workflows as the only supported orchestrator\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.5.2"
  },
  {
    "id": "genai-ramp-103",
    "mode": "exam",
    "topic": "Data security privacy",
    "obj": "3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/security.html",
    "q": "A vendor model processes customer prompts. Legal requires encryption in transit and at rest for prompts stored briefly in your account. Which combination applies?",
    "options": [
      "TLS for Bedrock API calls plus SSE-KMS on any S3 prompt archives you control",
      "HTTP InvokeModel for lower latency inside the corporate network only without certificate pinning",
      "Store prompts unencrypted in ElastiCache for faster replay during debugging in shared environments",
      "Disable KMS so Bedrock can read prompts without key policy updates in the data account"
    ],
    "correct": 0,
    "explain": "Bedrock APIs use TLS; customer-managed storage should use KMS-backed encryption. Strongest distractor: \"HTTP InvokeModel for lower latency inside the corporate network only without certificate pinning\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.2.1"
  },
  {
    "id": "genai-ramp-104",
    "mode": "exam",
    "topic": "Vector store solutions",
    "type": "multi",
    "obj": "1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "You must support 10 million vectors with managed scaling and IAM integration for a new knowledge base. Which TWO vector store choices fit Bedrock KB? (Pick 2)",
    "options": [
      "Amazon OpenSearch Serverless collection configured as the KB vector store",
      "Amazon Aurora PostgreSQL with pgvector when configured as supported storage",
      "A spreadsheet on a developer laptop synced over email attachments",
      "Unencrypted local SQLite file mounted on a single t2.micro instance",
      "Public Redis cluster with no AUTH token for faster prototyping"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Bedrock integrates with supported managed vector backends such as OpenSearch Serverless and Aurora pgvector. Strongest distractor: \"A spreadsheet on a developer laptop synced over email attachments\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.4.1"
  },
  {
    "id": "genai-ramp-105",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html",
    "q": "An existing search UI already ranks internal documents. You want Bedrock only for generation while keeping your retriever. Recommended API pattern?",
    "options": [
      "Retrieve API for your custom search results, then InvokeModel or Converse with retrieved passages",
      "RetrieveAndGenerate on day one and replace the existing search tier with no A/B quality test on golden questions",
      "Bedrock batch inference on the whole corpus nightly instead of online retrieval for chat",
      "Disable retrieval and raise temperature so factual answers sound more creative to users"
    ],
    "correct": 0,
    "explain": "Retrieve decouples search from generation when you already own ranking logic. Strongest distractor: \"RetrieveAndGenerate on day one and replace the existing search tier with no A/B quality test on golden questions\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.1"
  },
  {
    "id": "genai-ramp-109",
    "mode": "exam",
    "topic": "Cost optimization",
    "type": "multi",
    "obj": "4.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html",
    "q": "A state university runs a student-facing Bedrock tutor at roughly forty RPS. After teams added a six-thousand-token system prompt with tools, on-demand input token bills jumped even though answer quality is unchanged. FinOps wants cost relief without weakening Guardrails or audit logging. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Enable prompt caching for the static prefix",
      "Purchase Provisioned Throughput for baseline volume",
      "Move interactive chat onto asynchronous batch inference",
      "Increase max_tokens to 8192 on every request",
      "Disable Guardrails entirely to reduce billed tokens"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Caching reduces billed input tokens and latency on repeated prefixes. Steady RPS suits provisioned capacity. Batch is async; max_tokens and removing Guardrails change behavior or safety. Strongest distractor: \"Move interactive chat onto asynchronous batch inference\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.1.4"
  },
  {
    "id": "genai-ramp-111",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InvokeModelWithResponseStream.html",
    "q": "An automotive warranty chatbot uses InvokeModelWithResponseStream through corporate HTTPS proxies. Users see answers freeze halfway even though CloudWatch shows the model stream still producing tokens. Network teams suspect idle timeouts, not model errors. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Raise client and proxy idle timeouts for long InvokeModelWithResponseStream sessions",
      "Use ConverseStream or InvokeModelWithResponseStream with keep-alive aligned to network path",
      "Disable TLS to reduce handshake overhead on corporate proxies",
      "Switch to synchronous InvokeModel only so proxies never see long connections",
      "Buffer the entire response server-side before returning any bytes to the browser"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Streaming stalls behind proxies usually come from idle timeouts while the model is still generating; tune timeouts and streaming APIs rather than disabling TLS or batching the whole answer. Strongest distractor: \"Disable TLS to reduce handshake overhead on corporate proxies\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi",
    "sub": "4.2.1"
  },
  {
    "id": "genai-ramp-112",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "A pharmaceutical compliance team ingests hundreds of policy PDFs nightly into a Bedrock Knowledge Base backed by OpenSearch Serverless. Recent sync jobs fail with capacity errors while OCUs stay pegged during the ingest window. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Increase OpenSearch Serverless OCUs or capacity for the collection backing the KB",
      "Stagger Knowledge Base sync jobs and monitor ingestion failures in CloudWatch",
      "Delete half of the policy PDFs to shrink the index",
      "Disable encryption on the vector store to speed nightly ingest",
      "Run all sync jobs concurrently at midnight without throttling"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Ingest failures from capacity limits need vector-store scaling plus job scheduling; deleting content or disabling encryption does not fix OCU exhaustion. Strongest distractor: \"Delete half of the policy PDFs to shrink the index\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi",
    "sub": "1.4.3"
  },
  {
    "id": "genai-ramp-113",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "A game studio centralizes NPC dialogue prompts in Amazon Bedrock Prompt Management. Release managers must promote tested prompt versions from DRAFT to production after security signs off, with auditors able to trace who deployed each version. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Promote tested prompt versions through Bedrock Prompt Management versions with IAM change-control",
      "Require approval tickets linked to prompt version deploys before production pointers move",
      "Edit production prompt strings in the mobile app bundle on each store release cycle",
      "Share DRAFT prompt text in public chat channels for faster informal reviews",
      "Disable prompt versioning so each deploy overwrites the prior production prompt"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Prompt Management versions and IAM-controlled promotion provide versioned, auditable prompt releases without hard-coded client bundles. Strongest distractor: \"Edit production prompt strings in the mobile app bundle on each store release cycle\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi",
    "sub": "5.2.5"
  },
  {
    "id": "genai-ramp-115",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html",
    "q": "An airline runs overnight crew-schedule summarization with Bedrock batch inference while passengers use the same account for interactive chat assistants. Finance cannot attribute spend to either workload in Cost Explorer today. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Tag batch and interactive workloads with distinct cost allocation tags for Cost Explorer",
      "Route overnight summarization through Bedrock batch inference while chat stays on-demand",
      "Merge workloads onto one untagged IAM role to simplify monthly reports",
      "Disable CloudWatch metrics for Bedrock to hide overnight batch spend",
      "Run interactive chat through batch jobs to reduce API call counts"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Finance needs dimensioned usage: allocation tags plus separating batch versus on-demand inference paths—not hiding telemetry or forcing chat through batch. Strongest distractor: \"Merge workloads onto one untagged IAM role to simplify monthly reports\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi",
    "sub": "4.1.2"
  },
  {
    "id": "genai-ramp-116",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "A hospital network indexed English and Spanish patient-education PDFs in one Knowledge Base but chose an English-optimized embedding model. Clinicians report Spanish queries now retrieve unrelated English chunks. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Use a multilingual embedding model or locale-specific indexes for Spanish and English sources",
      "Add locale metadata filters so retrieval prefers language-matched chunks",
      "Delete Spanish PDFs so the Knowledge Base stays a single-language index",
      "Lower generator temperature instead of fixing retrieval embeddings",
      "Translate sources with an unsupported offline dictionary and skip locale filters"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Spanish recall drops when embeddings are English-only; multilingual embeddings and metadata improve cross-language retrieval. Strongest distractor: \"Delete Spanish PDFs so the Knowledge Base stays a single-language index\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi",
    "sub": "1.5.2"
  },
  {
    "id": "genai-ramp-117",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html",
    "q": "A retail appliance support program uses RAG manuals for field technicians. Leadership requires cited repair steps, but models sometimes invent parts numbers when contextual grounding checks are disabled on the Converse path. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Enable contextual grounding checks comparing responses to retrieved passages",
      "Require citations to retrieved sources in system instructions for repair steps",
      "Remove retrieval to force the model to answer from parametric memory only",
      "Set temperature to 2.0 on every call to increase answer creativity",
      "Disable logging so technicians cannot see grounding scores"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Grounding checks plus citation requirements reduce hallucinated repair steps when retrieval is on. Strongest distractor: \"Remove retrieval to force the model to answer from parametric memory only\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi",
    "sub": "3.1.3"
  },
  {
    "id": "genai-ramp-119",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html",
    "q": "A manufacturing marketing portal calls Bedrock on product-launch days. CloudWatch shows ThrottlingException bursts while mobile clients hammer retry loops with zero backoff, amplifying failures. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Add exponential backoff with jitter on client retries after ThrottlingException",
      "Request quota increases or Provisioned Throughput for sustained marketing spikes",
      "Retry immediately in a tight loop with no backoff or jitter on throttle errors",
      "Disable Guardrails on every InvokeModel call to reduce measured API time",
      "Share one IAM user key across clients to serialize Bedrock calls by credential"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "ThrottlingException during spikes needs backoff/jitter and capacity or quota relief—not blind retries or removing safety controls. Strongest distractor: \"Retry immediately in a tight loop with no backoff or jitter on throttle errors\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi",
    "sub": "5.2.2"
  },
  {
    "id": "genai-ramp-141",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html",
    "q": "Customer-tagged S3 objects must leave the vector index within twenty-four hours after erasure requests. What should engineers implement to meet the erasure SLA?",
    "options": [
      "Tag objects with customer IDs; delete or exclude tagged keys and run targeted sync jobs",
      "Disable the Knowledge Base for every tenant until a quarterly manual review completes in the account",
      "Wait for the next full re-embed of all buckets regardless of tenant scope or deadline",
      "Remove Guardrails so the model answers deletion questions from parametric memory"
    ],
    "correct": 0,
    "explain": "Per-customer tagging plus targeted sync/removal supports erasure without wiping unrelated data. Strongest distractor: \"Disable the Knowledge Base for every tenant until a quarterly manual review completes in the account\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.4.5"
  },
  {
    "id": "genai-ramp-144",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html",
    "q": "Guardrails must block PII and investment advice on a public chatbot without retraining the foundation model. What should you configure?",
    "options": [
      "Bedrock Guardrails with sensitive information filters and denied topics for investment advice",
      "Disable invocation logging and store chat transcripts in a public wiki for reviewers to inspect",
      "Retrain the foundation model weekly on filtered chat transcripts instead of Guardrails",
      "Remove Knowledge Base retrieval so the model cannot access policy documents at all"
    ],
    "correct": 0,
    "explain": "Sensitive information filters plus denied topics block PII and prohibited advice without retraining the FM. Strongest distractor: \"Disable invocation logging and store chat transcripts in a public wiki for reviewers to inspect\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.1.2"
  },
  {
    "id": "genai-ramp-150",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "Flows must branch on retrieval confidence before calling the largest generation model. What should orchestrate that workflow?",
    "options": [
      "A single InvokeModel call with branching logic copied into each client",
      "Bedrock Flows visual workflow with nodes and conditions",
      "S3 lifecycle rules that expire objects based on retrieval confidence",
      "EC2 Auto Scaling groups that host a custom orchestration service"
    ],
    "correct": 1,
    "explain": "Flows compose multi-step generative workflows (prompts, KB, agents, conditions) without custom orchestration code for every path. Strongest distractor: \"A single InvokeModel call with branching logic copied into each client\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.5.2"
  },
  {
    "id": "genai-ramp-156",
    "mode": "exam",
    "topic": "Data security privacy",
    "obj": "3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "Sensitive information filters must apply to uploads and model outputs for HR policy chat under compliance review. What should you configure?",
    "options": [
      "Sensitive information filters on uploads and outputs for PII patterns",
      "A word filter that removes nouns longer than six characters from HR chats",
      "Set temperature to 2.0 for HR chat sessions and skip Guardrails filters",
      "Disable Guardrails logging so HR transcripts are never stored for review"
    ],
    "correct": 0,
    "explain": "PII filters on input and output enforce HR policy without removing legitimate FAQs. Strongest distractor: \"A word filter that removes nouns longer than six characters from HR chats\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.2.2"
  },
  {
    "id": "genai-gap66-11-001",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "q": "A global bank must document how a Bedrock loan-assistant will meet SOX controls before engineers provision any environment. Auditors want traceable NFRs for logging, human review, and data handling. What should the AI professional do FIRST?",
    "options": [
      "Facilitate discovery, capture NFRs, and compare candidate architectures in one evaluation harness",
      "Enable the largest foundation model in production and backfill controls after launch",
      "Start a limited InvokeModel pilot in the dev account and treat default CloudWatch logs as the formal SOX requirements baseline",
      "Standardize on one foundation model ID and defer data residency, retention, and human-review NFRs to a later architecture sprint"
    ],
    "correct": 0,
    "explain": "Solution design starts with documented requirements and comparable architectures measured against agreed criteria before build commitments. Strongest distractor: \"Enable the largest foundation model in production and backfill controls after launch\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.1.1"
  },
  {
    "id": "genai-gap66-11-002",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "Store associates need a Bedrock RAG assistant with P95 chat latency under two seconds during peak hours. Leadership asked for a design review that proves the path meets SLOs before funding. What is the BEST preparatory step?",
    "options": [
      "Purchase maximum provisioned throughput before measuring store peak load on each candidate Knowledge Base embedding and retrieval path",
      "Run discovery, model sizing, and side-by-side latency tests on candidate RAG designs under representative store peak load",
      "Omit the Knowledge Base retrieve step and stuff policy text directly into each user prompt to cut latency",
      "Route store traffic through cross-Region inference profiles to avoid capacity planning in the store Region"
    ],
    "correct": 1,
    "explain": "Latency NFRs are validated by comparing architectures under realistic load in a shared evaluation harness, not by skipping retrieval or unmeasured shortcuts. Strongest distractor: \"Purchase maximum provisioned throughput before measuring store peak load on each candidate Knowledge Base embedding and retrieval path\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.1.2"
  },
  {
    "id": "genai-gap66-11-003",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "level": 5,
    "ref": "https://aws.amazon.com/bedrock/pricing/",
    "q": "Finance capped monthly Bedrock spend for a customer-support GenAI program. Product still wants high answer quality on long policy documents. Architects must pick among RAG depth, model tier, and caching strategies. What should they produce FIRST?",
    "options": [
      "A cost projection using on-demand InvokeModel rates while ignoring retrieval, prompt reuse, and Knowledge Base storage patterns",
      "Immediate production cutover to the smallest model with no regression testing or quality benchmarks",
      "A requirements-backed cost model comparing options with token, storage, and inference estimates",
      "Move policy checks from Guardrails into the user message body to reduce ApplyGuardrail billed tokens"
    ],
    "correct": 2,
    "explain": "Cost-aware design compares architectures with usage forecasts (tokens, KB storage, inference mode) tied to documented quality requirements. Strongest distractor: \"A cost projection using on-demand InvokeModel rates while ignoring retrieval, prompt reuse, and Knowledge Base storage patterns\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.1.1"
  },
  {
    "id": "genai-gap66-11-004",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html",
    "q": "Marketing plans a product-launch chatbot that may spike from 50 to 5,000 concurrent Bedrock sessions within minutes. Security requires the same guardrail policy in every Region you use. How should architects frame the scale decision?",
    "options": [
      "Assume on-demand quotas will absorb any spike with no backoff, queueing, or Service Quotas review",
      "Host the UI on CloudFront and keep a single synchronous InvokeModel in one Availability Zone",
      "Recommend one Region and the largest model to avoid horizontal scaling complexity across accounts",
      "Document scale NFRs and compare autoscaling, queueing, and provisioned throughput with matched guardrail policies per Region"
    ],
    "correct": 3,
    "explain": "Scale planning compares orchestration and capacity patterns against peak concurrency and guardrail consistency, not ad hoc single-Region assumptions. Strongest distractor: \"Assume on-demand quotas will absorb any spike with no backoff, queueing, or Service Quotas review\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.1.1"
  },
  {
    "id": "genai-gap66-11-005",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html",
    "q": "A pilot Bedrock assistant will roll out to 800 stores next month. InvokeModel quota still shows low TPS in the target Region, and operations wants evidence before the cutover window. Which THREE actions belong in the readiness plan? (Select THREE.)",
    "options": [
      "Emit structured Bedrock latency and throttle metrics to Amazon CloudWatch dashboards",
      "Implement client-side exponential backoff and jitter on ThrottlingException responses",
      "Rely on default InvokeModel TPS in the Region with no Service Quotas cases or throttle dashboards before cutover",
      "Purchase maximum provisioned throughput for each model before pilot traffic metrics exist for the 800-store pattern",
      "Submit documented quota increase requests through the Service Quotas console"
    ],
    "correct": [
      0,
      1,
      4
    ],
    "explain": "Quota readiness combines measured observability, resilient retry behavior, and formal quota increases—not assumed default TPS or unmeasured provisioned buys. Strongest distractor: \"Rely on default InvokeModel TPS in the Region with no Service Quotas cases or throttle dashboards before cutover\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi",
    "sub": "1.1.2"
  },
  {
    "id": "genai-gap66-11-006",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "q": "A logistics firm needs batch summarization of shipment notes plus real-time exception chat on the same Bedrock account. Throughput planners worry that bursty batch jobs will starve interactive users. What design artifact should precede implementation?",
    "options": [
      "Run batch and chat InvokeModel on one on-demand model ID with no queues or throughput split under shared Service Quotas",
      "An architecture comparison separating batch queues, interactive pools, and throughput limits before implementation commitments",
      "Purchase provisioned throughput sized for nightly batch volume while chat shares the same model ARN",
      "Use Bedrock Batch inference for chat during business hours so both workloads share one asynchronous queue"
    ],
    "correct": 1,
    "explain": "Mixed workloads need documented throughput partitioning (queues, provisioned vs on-demand, prioritization) evaluated against NFRs before build. Strongest distractor: \"Run batch and chat InvokeModel on one on-demand model ID with no queues or throughput split under shared Service Quotas\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.1.1"
  },
  {
    "id": "genai-gap66-11-007",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html",
    "q": "Regulators require data residency: EU customer prompts, embeddings, and logs for a Bedrock knowledge assistant must remain in eu-central-1. The program spans dev, test, and prod accounts. What should solution design emphasize?",
    "options": [
      "Mirror prompts nightly to us-east-1 for centralized analytics, tuning, and cross-Region log aggregation outside eu-central-1",
      "Enable cross-Region inference profiles so requests fail over to the nearest Region automatically",
      "Regional resource placement only in eu-central-1 with account boundaries and IAM constraints documented in the architecture",
      "Store retrieval indexes in a global Aurora cluster with automatic cross-Region replication enabled"
    ],
    "correct": 2,
    "explain": "Residency is enforced through Regional Bedrock/KB resources, logging scope, and IAM—not replication or automatic cross-Region routing. Strongest distractor: \"Mirror prompts nightly to us-east-1 for centralized analytics, tuning, and cross-Region log aggregation outside eu-central-1\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.1.1"
  },
  {
    "id": "genai-gap66-13-008",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html",
    "q": "Compliance added a rule that every PDF ingested into a Bedrock Knowledge Base must pass virus scan and PII redaction before embedding. Ingestion currently starts within seconds of S3 upload. How should you reshape the validation pipeline while keeping latency acceptable?",
    "options": [
      "Let operators manually approve each object in the S3 console before scheduled data-source sync jobs run",
      "Chain scan and redaction Lambdas, then mark objects ready for the data-source sync trigger",
      "Pause scheduled data-source sync and run a full manual re-ingest on weekends with no event-driven validation",
      "Skip validation for files under 1 MB so the hourly sync finishes before business hours"
    ],
    "correct": 1,
    "explain": "Automated preprocessing stages with clear ready signals let KB ingestion stay event-driven without bypassing validation. Strongest distractor: \"Let operators manually approve each object in the S3 console before scheduled data-source sync jobs run\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.3.1"
  },
  {
    "id": "genai-gap66-14-009",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "A healthcare team selected OpenSearch Serverless for a Bedrock Knowledge Base but contracts forbid storing vector metadata outside ap-northeast-1. Which vector-store decision aligns with residency?",
    "options": [
      "Create the OpenSearch Serverless collection in us-east-1 because Bedrock hubs concentrate there and ap-northeast-1 query latency seems acceptable",
      "Use Amazon Kendra GenAI Enterprise Edition in us-east-1 and federate retrieve results into ap-northeast-1 chat",
      "Host the collection only in ap-northeast-1 and point the knowledge base at that Regional vector-store endpoint for embeddings and retrieval",
      "Deploy one OpenSearch Service domain in us-east-1 with cross-cluster search into ap-northeast-1 for queries"
    ],
    "correct": 2,
    "explain": "Bedrock knowledge bases use a Regional vector store; the collection must reside in the approved Region. Strongest distractor: \"Create the OpenSearch Serverless collection in us-east-1 because Bedrock hubs concentrate there and ap-northeast-1 query latency seems acceptable\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.4.1"
  },
  {
    "id": "genai-gap66-14-010",
    "mode": "exam",
    "topic": "Data security privacy",
    "obj": "3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/security.html",
    "q": "Security review flagged a shared-service Bedrock Knowledge Base backed by Aurora PostgreSQL with pgvector. Auditors want defense in depth before production traffic. Which THREE controls should the team implement? (Select THREE.)",
    "options": [
      "Restrict knowledge-base data-source and database access with least-privilege IAM and scoped KMS keys",
      "Enable encryption at rest with AWS KMS on the database and audit changes in CloudTrail",
      "Store master credentials in Secrets Manager and scope the KB data source to the RDS Data API with least-privilege IAM",
      "Let each microservice open JDBC connections to the Aurora writer using shared database credentials in Parameter Store",
      "Open the Aurora security group to the entire VPC CIDR on port 5432 with no scoping to the knowledge-base ingestion path"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "explain": "Aurora-backed knowledge bases should use the RDS Data API with Secrets Manager and tight IAM on the data source, plus KMS and CloudTrail—not wide security groups or ad hoc JDBC sharing. Strongest distractor: \"Let each microservice open JDBC connections to the Aurora writer using shared database credentials in Parameter Store\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi",
    "sub": "3.2.1"
  },
  {
    "id": "genai-gap66-14-011",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "Support engineers report slow retrieve-and-generate responses after the knowledge base grew to twelve million chunks on OpenSearch Serverless. P95 retrieval latency doubled though generation time is flat. What should you tune FIRST on the vector tier?",
    "options": [
      "Raise the generation model temperature so answers feel faster to end users during support chats",
      "Re-create the Bedrock Knowledge Base in another Region with no change to index settings or OCU plans",
      "Increase OpenSearch Serverless OCUs and align collection compute capacity with query-heavy retrieval load",
      "Omit sparse retrieval in OpenSearch Serverless so hybrid search is disabled on high-volume support queries"
    ],
    "correct": 2,
    "explain": "Retrieval latency on OpenSearch Serverless is driven by collection OCU capacity and index design; generation temperature does not shorten vector queries. Strongest distractor: \"Raise the generation model temperature so answers feel faster to end users during support chats\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.3.5"
  },
  {
    "id": "genai-gap66-14-012",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "Finance asked why the Bedrock Knowledge Base monthly bill jumped after enabling high-dimensional embeddings on a five-terabyte document set. Storage dominates cost. What vector-store change best balances recall and spend?",
    "options": [
      "Duplicate each chunk in two OpenSearch indices for A/B tests with no lifecycle rules or tiering policies",
      "Move to the highest-dimensional embedding model available regardless of query patterns or storage unit cost",
      "Migrate the knowledge base to a larger instance class while keeping the same embedding model dimensions",
      "Evaluate smaller embedding models and dimension-reduced indexes against labeled retrieval tests"
    ],
    "correct": 3,
    "explain": "Embedding dimension and index size drive storage cost; validate retrieval quality before downsizing vectors. Strongest distractor: \"Duplicate each chunk in two OpenSearch indices for A/B tests with no lifecycle rules or tiering policies\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.4.3"
  },
  {
    "id": "genai-gap66-14-013",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html",
    "q": "At peak scale, a product catalog Knowledge Base on Aurora PostgreSQL with pgvector must serve Black Friday traffic ten times normal query volume. DBAs worry about connection exhaustion during embedding refresh jobs. What should you plan BEFORE the event?",
    "options": [
      "Schedule staggered sync jobs, right-size Aurora capacity, and load-test retrieve paths at planned peak before Black Friday",
      "Freeze data-source sync jobs until January so vectors stay stale through the holiday season and pools idle before Black Friday",
      "Raise Aurora max ACU after Black Friday with no load-testing of Retrieve paths at ten times normal volume",
      "Serve catalog answers with InvokeModel while pausing RetrieveAndGenerate until traffic returns to normal"
    ],
    "correct": 0,
    "explain": "Scale events need staged ingestion, database capacity aligned to query load, and retrieval load tests—not freezing updates or skipping retrieval under load. Strongest distractor: \"Freeze data-source sync jobs until January so vectors stay stale through the holiday season and pools idle before Black Friday\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.3.5"
  },
  {
    "id": "genai-gap66-14-014",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html",
    "q": "At peak catalog scale, operators see knowledge base ingestion jobs end in FAILED status during nightly sync to Pinecone-backed vectors because Bedrock ingestion TPS hits service limits when millions of new SKU records arrive. What is the MOST appropriate mitigation?",
    "options": [
      "Lower Pinecone index dimension in the vendor console with no re-embedding through the Bedrock knowledge base",
      "Stagger sync jobs, batch documents with backoff on throttling, and reduce per-run ingest volume",
      "Strip custom metadata fields from ingestion batches so Pinecone upserts finish faster during nightly sync",
      "Point the Pinecone connector at a public internet endpoint while keeping the knowledge base in a private VPC"
    ],
    "correct": 1,
    "explain": "Knowledge base ingestion limits are not adjustable through Service Quotas; operators should stagger jobs, backoff on throttling, and split large catalogs into smaller sync waves. Strongest distractor: \"Lower Pinecone index dimension in the vendor console with no re-embedding through the Bedrock knowledge base\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.4.5"
  },
  {
    "id": "genai-gap66-16-015",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-deploy.html",
    "q": "A multinational team shares Bedrock prompt templates for regulated summaries. Legal requires prompts in the EU Region only, with version history and IAM approval before production prompt version deployment. Which THREE capabilities should the design use? (Select THREE.)",
    "options": [
      "Amazon Bedrock Prompt Management versions stored in the approved Region with controlled deployment to production",
      "IAM policies limiting who can create, test, and publish prompt versions across accounts",
      "Store production prompt text in Systems Manager Parameter Store with no Bedrock Prompt Management deployment records",
      "Bake regulated prompt strings into mobile app binaries and update them on app-store release cycles",
      "Change records linking each deployed prompt version to evaluation results and approver identity"
    ],
    "correct": [
      0,
      1,
      4
    ],
    "explain": "Prompt Management provides versions and deployment to production; it does not use aliases (unlike Agents). Governed rollout pairs Regional versions, IAM, and auditable deployment records. Strongest distractor: \"Store production prompt text in Systems Manager Parameter Store with no Bedrock Prompt Management deployment records\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi",
    "sub": "1.6.3"
  },
  {
    "id": "genai-gap66-16-016",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-deploy.html",
    "q": "Compliance auditors found developers editing production system prompts directly in Lambda environment variables without review. Leadership wants centralized governance while keeping CI/CD for application code. What should you implement?",
    "options": [
      "Grant bedrock:InvokeModel and bedrock:GetPrompt to each developer so Lambda environment variables hold live prompt edits",
      "Store prompts in Prompt Management, reference version IDs from Lambda, and gate production version deployment",
      "Publish prompt changes through a shared chat channel and paste the latest text into Lambda env vars on each deploy",
      "Overwrite the production prompt Parameter Store key on each deploy with no retained prior prompt versions"
    ],
    "correct": 1,
    "explain": "Prompt Management centralizes versions and deployment; applications reference prompt version IDs while IAM gates publishing the production version. Strongest distractor: \"Grant bedrock:InvokeModel and bedrock:GetPrompt to each developer so Lambda environment variables hold live prompt edits\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.6.3"
  },
  {
    "id": "genai-gap66-23-017",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
    "q": "A SaaS platform in a VPC must call Bedrock from private subnets without traversing the public internet. Latency-sensitive agents already run behind an internal ALB. What integration pattern meets enterprise network policy?",
    "options": [
      "Route private-subnet InvokeModel through a NAT gateway with permissive egress instead of Bedrock interface VPC endpoints",
      "Assume a shared IAM role in a network account and forward SigV4 InvokeModel calls from private subnets through NAT egress",
      "Create interface VPC endpoints for Bedrock Runtime and send agent traffic from private subnets only",
      "Peer the VPC to a transit gateway hub that egresses Bedrock traffic through a centralized NAT pool in another account"
    ],
    "correct": 2,
    "explain": "Interface VPC endpoints keep InvokeModel traffic on the AWS network inside your VPC. Strongest distractor: \"Route private-subnet InvokeModel through a NAT gateway with permissive egress instead of Bedrock interface VPC endpoints\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.3.1"
  },
  {
    "id": "genai-gap66-23-018",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-resource-based-policies.html",
    "q": "The central AI platform account hosts Bedrock Guardrails and foundation models. Three business-unit accounts must invoke them without duplicating guardrail definitions. Cost allocation must stay per unit. What should architects deploy?",
    "options": [
      "Copy guardrail policy JSON into each business-unit account and skip bedrock:ApplyGuardrail on shared guardrails for speed",
      "Publish identical guardrails in each account and aggregate usage through payer-account Cost Explorer tags",
      "Require each business unit to recreate the same guardrail definitions locally instead of centralizing policies",
      "Central guardrails with resource-based policies and cross-account IAM roles for ApplyGuardrail and InvokeModel"
    ],
    "correct": 3,
    "explain": "Guardrails are shared with resource-based policies plus consumer IAM permissions; AWS RAM shares custom Bedrock models across accounts, not guardrail definitions. Strongest distractor: \"Copy guardrail policy JSON into each business-unit account and skip bedrock:ApplyGuardrail on shared guardrails for speed\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.3.3"
  },
  {
    "id": "genai-gap66-23-019",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
    "q": "Enterprise security mandates that on-prem HR tools reach Amazon Bedrock only through AWS PrivateLink. Your data center already has a Direct Connect attachment. What is the correct connectivity building block inside AWS?",
    "options": [
      "Interface VPC endpoints for Bedrock with endpoint policies restricting caller principals",
      "A gateway VPC endpoint for Amazon S3 in the workload VPC while Bedrock Runtime calls still egress over the public internet",
      "AWS PrivateLink connectivity from on-prem with no interface VPC endpoints for Bedrock Runtime in the linked VPC",
      "Transit Gateway route tables that send Bedrock traffic to a centralized NAT gateway instead of interface endpoints in the spoke VPC"
    ],
    "correct": 0,
    "explain": "PrivateLink interface endpoints in the VPC extend private connectivity from on-prem over Direct Connect or VPN. Strongest distractor: \"A gateway VPC endpoint for Amazon S3 in the workload VPC while Bedrock Runtime calls still egress over the public internet\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.3.4"
  },
  {
    "id": "genai-gap66-23-020",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html",
    "q": "A shared-services account will front Bedrock for twelve application teams via PrivateLink. Projected InvokeModel traffic exceeds current TPS quota before the enterprise go-live date. Which THREE steps should platform engineering take? (Select THREE.)",
    "options": [
      "Dashboard Bedrock throttle and error metrics per calling account in CloudWatch",
      "Add exponential backoff guidance and SDK retries in the shared client library",
      "Sample InvokeModel in CloudWatch Application Signals at 10% instead of enabling full API audit trails",
      "Store refreshable IAM user access keys in AppConfig for each team to paste into local Bedrock SDK profiles",
      "File quota increase cases with projected traffic graphs per Region and model ID"
    ],
    "correct": [
      0,
      1,
      4
    ],
    "explain": "Shared PrivateLink front ends need observability, client retry discipline, and proactive quota increases—not reduced audit or shared secrets. Strongest distractor: \"Sample InvokeModel in CloudWatch Application Signals at 10% instead of enabling full API audit trails\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi",
    "sub": "2.3.5"
  },
  {
    "id": "genai-gap66-23-021",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/share-model.html",
    "q": "A data-science account fine-tuned a custom model in Bedrock. Application teams in other accounts need invoke-only access without seeing training data buckets. Security requires least-privilege cross-account invoke. What is the recommended sharing pattern?",
    "options": [
      "Use CreateModelImportJob to copy the custom model artifact into each consumer Region, then invoke from local Bedrock accounts in the same organization",
      "Grant consumer accounts Provisioned Throughput on the owner custom model ARN while training data buckets stay in the data-science account",
      "Share the custom model through RAM and grant bedrock:InvokeModel in consumer accounts while training data stays private in the owner account",
      "Publish the custom model ARN in a cross-account SSM Parameter with a resource policy allowing bedrock:InvokeModel from any principal"
    ],
    "correct": 2,
    "explain": "In the same organization, Bedrock custom models are shared with RAM and consumer IAM invoke permissions; copy-to-Region imports and Provisioned Throughput purchases are separate concerns from that sharing pattern. Strongest distractor: \"Use CreateModelImportJob to copy the custom model artifact into each consumer Region, then invoke from local Bedrock accounts in the same organization\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.3.3"
  },
  {
    "id": "genai-gap66-23-022",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html",
    "q": "German Works Council agreements require data residency: Bedrock prompts and agent transcripts must stay in eu-central-1. Some apps still call models in us-east-1 for experiments. What enterprise control closes the gap?",
    "options": [
      "IAM permission boundaries allowing InvokeModel only on approved Regional model ARNs",
      "Export CloudWatch Logs to S3 with SSE-S3 instead of KMS so residency reviewers download payloads directly",
      "Mandate cross-Region inference profiles for production traffic to improve developer velocity",
      "Allow InvokeModel in any Region when CloudFront edge caches make latency acceptable worldwide"
    ],
    "correct": 0,
    "explain": "Regional IAM conditions block inference outside approved Regions while logging remains encrypted and scoped. Strongest distractor: \"Export CloudWatch Logs to S3 with SSE-S3 instead of KMS so residency reviewers download payloads directly\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.3.4"
  },
  {
    "id": "genai-gap66-23-023",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
    "q": "An acquisition added a subsidiary AWS account that must call the parent Bedrock Knowledge Base APIs without exposing the KB to the public internet. Security requires private connectivity only. What should you configure?",
    "options": [
      "Create a subsidiary knowledge base that nightly imports parent S3 exports with no cross-account Retrieve IAM roles",
      "Cross-account IAM roles, PrivateLink or VPC paths, and Retrieve or Agent APIs invoked in the owning account",
      "Register the parent knowledge base as a RAM resource share so subsidiary accounts call RetrieveAndGenerate locally",
      "Front the parent Retrieve API with an internet-facing Application Load Balancer secured by security group IP allow lists"
    ],
    "correct": 1,
    "explain": "Knowledge bases are not RAM-shareable; subsidiary access uses cross-account IAM and private networking to APIs in the parent account. Strongest distractor: \"Create a subsidiary knowledge base that nightly imports parent S3 exports with no cross-account Retrieve IAM roles\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.3.3"
  },
  {
    "id": "genai-gap66-23-024",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
    "q": "Latency tracing shows 200 ms of round-trip time when HR bots leave the VPC to reach Bedrock over the internet gateway. Security will not relax the no-public-egress rule. What change removes the delay?",
    "options": [
      "Increase NAT gateway instance size with no interface endpoints for Bedrock Runtime in the VPC",
      "Deploy interface VPC endpoints for Bedrock Runtime in the same Availability Zones as the bots with private DNS enabled",
      "Cache model weights on local EBS volumes attached to each chat container for offline inference",
      "Add redundant NAT gateways per AZ while calling the public Bedrock hostname and skipping Bedrock Runtime VPC endpoints"
    ],
    "correct": 1,
    "explain": "Private interface endpoints shorten path length and keep traffic off the public internet compared with NAT egress. Strongest distractor: \"Increase NAT gateway instance size with no interface endpoints for Bedrock Runtime in the VPC\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.3.1"
  },
  {
    "id": "genai-gap66-23-025",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html",
    "q": "Cost center owners worry that uncontrolled cross-account Bedrock calls will blow the quarterly budget when PrivateLink centralization completes. Platform team must prepare guardrails before enabling new links. Which THREE measures fit? (Select THREE.)",
    "options": [
      "Per-account CloudWatch billing and usage alarms on Bedrock inference metrics",
      "Service control policies capping allowed Regions and models for linked accounts",
      "Rely on payer-account Cost Explorer monthly totals for Bedrock and skip linked-account SCPs or inference alarms",
      "Share one IAM role across PrivateLink consumers and skip Bedrock spend forecasts before quota increases",
      "Document quota and spend forecasts with finance before raising Service Quotas limits"
    ],
    "correct": [
      0,
      1,
      4
    ],
    "explain": "Financial governance pairs observability, organization SCPs, and forecasted quota changes—not payer-only Cost Explorer views without caps or alarms. Strongest distractor: \"Rely on payer-account Cost Explorer monthly totals for Bedrock and skip linked-account SCPs or inference alarms\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi",
    "sub": "2.3.5"
  },
  {
    "id": "genai-gap66-23-026",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html",
    "q": "A manufacturing tenant wants Bedrock Agents in its account to call a ticket API that lives in the corporate shared-services VPC. Agents already use IAM roles; the API is reachable only through PrivateLink for security compliance. How should integration be wired?",
    "options": [
      "Lambda in the shared VPC linked to the agent action group that calls the private ticket API behind the VPC link",
      "Configure an action group OpenAPI target on API Gateway REST with VPC link integration to the private ticket API",
      "Declare the ticket REST paths as inline agent tools so the foundation model calls the API with no Lambda action group",
      "Register the ticket API in AWS Cloud Map public DNS namespaces resolvable from the agent execution role"
    ],
    "correct": 0,
    "explain": "Agents invoke Lambda action groups; Lambda in the shared VPC reaches private APIs behind PrivateLink or internal load balancers. Strongest distractor: \"Configure an action group OpenAPI target on API Gateway REST with VPC link integration to the private ticket API\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.3.1"
  },
  {
    "id": "genai-gap66-23-027",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-resource-based-policies.html",
    "q": "After publishing a centralized Bedrock guardrail through a resource-based policy to partner accounts, application teams report AccessDenied when invoking models with that guardrail. Service quota is sufficient. What is the MOST likely missing piece?",
    "options": [
      "Attach an S3 bucket policy on guardrail artifact prefixes granting bedrock:InvokeModel to partner account principals",
      "Republish the guardrail under new names in each consumer account instead of using the shared resource-based policy",
      "Consumer-account IAM roles lack bedrock:ApplyGuardrail and invoke permissions on the shared guardrail ARN",
      "Share the guardrail through AWS RAM so partner accounts inherit ApplyGuardrail permissions from the resource share"
    ],
    "correct": 2,
    "explain": "Resource-based policies grant cross-account access to the guardrail ARN; each caller role still needs ApplyGuardrail and invoke IAM actions—RAM is not used for guardrails. Strongest distractor: \"Attach an S3 bucket policy on guardrail artifact prefixes granting bedrock:InvokeModel to partner account principals\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.3.3"
  },
  {
    "id": "genai-gap66-24-028",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "A mobile app must stream assistant tokens to users during multi-turn chat with repeated tool instructions. Product asked engineers to standardize on one Bedrock API for multi-turn chat and tool calls. Which API choice fits?",
    "options": [
      "InvokeModelWithResponseStream with bespoke JSON bodies assembled per turn with no Converse tool schemas",
      "ConverseStream API with structured messages, tool definitions, and token streaming to mobile clients",
      "Persist chat state in DynamoDB and poll synchronous Converse calls on a fixed interval for partial text",
      "Trigger Bedrock Batch inference per user message and deliver completed answers through SNS when jobs finish"
    ],
    "correct": 1,
    "explain": "ConverseStream delivers incremental tokens with tools in a multi-turn payload; Converse alone is stateless request/response and does not stream to the app. Strongest distractor: \"InvokeModelWithResponseStream with bespoke JSON bodies assembled per turn with no Converse tool schemas\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.4.2"
  },
  {
    "id": "genai-gap66-24-029",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InvokeModelWithResponseStream.html",
    "q": "Operations must support fifty thousand concurrent users at scale, receiving long Bedrock answers without proxy latency timeouts killing streams mid-response. The API tier already uses InvokeModel synchronously today. What API change should architects prioritize?",
    "options": [
      "InvokeModelWithResponseStream with adjusted idle timeouts on load balancers and clients aligned to token streaming",
      "Switch traffic to blocking InvokeModel with max_tokens set to the model maximum on each call",
      "Buffer entire model outputs in ElastiCache and release them to clients after InvokeModel completes synchronously",
      "Front synchronous InvokeModel with Amazon API Gateway HTTP APIs using the default integration timeout instead of response streaming"
    ],
    "correct": 0,
    "explain": "Response streaming improves time-to-first-token and requires aligned timeout settings on intermediaries. Strongest distractor: \"Switch traffic to blocking InvokeModel with max_tokens set to the model maximum on each call\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "2.4.2"
  },
  {
    "id": "genai-gap66-33-030",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html",
    "q": "Internal audit requires provable governance before a Bedrock HR assistant enters production: model invocations logged, guardrail denials traceable, and sudden traffic spikes visible to on-call. Which THREE controls satisfy the audit workbook? (Select THREE.)",
    "options": [
      "Enable AWS CloudTrail management events and Bedrock model invocation logging in the workload account",
      "Publish Guardrail intervention counts and invocation errors to CloudWatch alarms",
      "Route InvokeModel logs through default CloudWatch log groups with Bedrock model-invocation logging left disabled",
      "Rely on payer-account Cost Explorer Bedrock charges as the sole evidence of invocation volume and guardrail denials",
      "Document an approval workflow linking model/version changes to signed risk assessments"
    ],
    "correct": [
      0,
      1,
      4
    ],
    "explain": "Governance evidence combines CloudTrail API history, Bedrock invocation logging, operational alarms on guardrails, and formal change approval records—not billing views alone. Strongest distractor: \"Route InvokeModel logs through default CloudWatch log groups with Bedrock model-invocation logging left disabled\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi",
    "sub": "3.3.4"
  },
  {
    "id": "genai-gap66-33-031",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html",
    "q": "A regulated insurer must prove Bedrock prompts and completions are not retained beyond seven days outside ap-southeast-2. Security wants encryption and auditability. What should the compliance design include?",
    "options": [
      "Aggregate prompts into a US-East OpenSearch domain for centralized analytics while inference stays in ap-southeast-2 and omit regional retention controls",
      "Store inference logs in S3 with SSE-S3 so compliance can download objects with no customer-managed KMS overhead or CloudTrail audit trail on log access",
      "KMS-encrypted CloudWatch Logs in ap-southeast-2 with retention lifecycle and access auditing that keeps payloads only in that Region",
      "Mirror inference payloads to a second Region for disaster recovery with no encryption controls and aggregate residency evidence in a payer-account Cost Explorer view"
    ],
    "correct": 2,
    "explain": "Regional encrypted logging with defined retention and audit trails meets residency and evidence requirements. Strongest distractor: \"Aggregate prompts into a US-East OpenSearch domain for centralized analytics while inference stays in ap-southeast-2 and omit regional retention controls\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.3.1"
  },
  {
    "id": "genai-gap66-34-032",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "Before launching a Bedrock resume-screening assistant, HR wants evidence that recommendations do not disadvantage qualified candidates from underrepresented backgrounds. Legal will not accept engineer-only spot checks. What should the team run?",
    "options": [
      "Limit Bedrock model evaluation to synthetic resumes because labeled HR exports cannot be ready before launch",
      "Promote the screening prompt through production traffic splitting with no offline evaluation metrics legal will accept",
      "Schedule evaluation jobs that omit ApplyGuardrail so hiring scores reflect unconstrained foundation-model outputs",
      "Bedrock model evaluation jobs on diverse labeled datasets with human review and documented accuracy metrics"
    ],
    "correct": 3,
    "explain": "Responsible release uses Bedrock model evaluation on representative datasets with human review; the service reports accuracy, toxicity, and custom metrics—not a built-in fairness metrics bundle. Strongest distractor: \"Limit Bedrock model evaluation to synthetic resumes because labeled HR exports cannot be ready before launch\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.4.2"
  },
  {
    "id": "genai-gap66-34-033",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "Throughput targets require promoting a new Bedrock summarization prompt this week, but the prior version showed toxicity spikes on informal employee feedback text. Leadership still demands quantitative proof before deploying the new prompt version to production. What process is appropriate?",
    "options": [
      "Run parallel human and automated evaluations comparing toxicity scores on stratified samples",
      "Increase temperature on the new prompt so wording varies and reviewers perceive less repetition",
      "Skip evaluation because Guardrails already block denied topics configured last quarter",
      "Ask two engineers whether the new prompt looks fine in the Bedrock playground console"
    ],
    "correct": 0,
    "explain": "Responsible AI promotion requires measured toxicity and quality comparisons on representative text, not subjective playground checks. Strongest distractor: \"Increase temperature on the new prompt so wording varies and reviewers perceive less repetition\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.4.3"
  },
  {
    "id": "genai-gap66-34-034",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "A public-sector chatbot must stay in ca-central-1, yet policymakers want transparency reports showing how often answers hallucinate on citizen FAQ data. Which evaluation approach respects residency while producing publishable metrics?",
    "options": [
      "Export citizen transcripts to a second AWS Region nightly and run Bedrock evaluation jobs there to shorten evaluation job queue time and publish metrics faster",
      "Run in-Region Bedrock evaluations on held-out FAQ pairs with grounding and accuracy metrics for policymaker transparency reports",
      "Publish weekly hallucination estimates derived from engineer playground sessions with no labeled FAQ evaluation jobs",
      "Answer citizen questions with InvokeModel while pausing Knowledge Base retrieval until metrics are requested"
    ],
    "correct": 1,
    "explain": "Model evaluation jobs can run in the residency Region on curated datasets to produce hallucination and grounding metrics. Strongest distractor: \"Export citizen transcripts to a second AWS Region nightly and run Bedrock evaluation jobs there to shorten evaluation job queue time and publish metrics faster\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.1.8"
  },
  {
    "id": "genai-gap66-34-035",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "HIPAA compliance requires ethics board approval for a Bedrock clinical triage assistant with documented bias testing, traceable dataset lineage, and sign-off before the production prompt version is deployed. Which THREE activities should the program plan include? (Select THREE.)",
    "options": [
      "Automated plus human evaluation on demographically stratified labeled scenarios",
      "Version-controlled datasets with provenance stored in encrypted S3 and referenced in reports",
      "Run one automatic built-in accuracy evaluation on a generic public dataset with no stratified clinical triage labels",
      "Use human-in-the-loop evaluation on English chart summaries and skip automated bias metrics on triage scenarios",
      "Change-control tickets linking evaluation IDs to the promoted prompt or model version"
    ],
    "correct": [
      0,
      1,
      4
    ],
    "explain": "Responsible AI governance needs reproducible evaluations, retained encrypted datasets, and traceable change records. Strongest distractor: \"Run one automatic built-in accuracy evaluation on a generic public dataset with no stratified clinical triage labels\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi",
    "sub": "3.4.2"
  },
  {
    "id": "genai-gap66-34-036",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "Product marketing wants faster Bedrock copy generation, but the compliance team flagged latency-sensitive A/B tests that skipped safety evaluation on non-English prompts. What should release management require before enabling the new template globally?",
    "options": [
      "Localized Bedrock evaluation suites measuring safety and quality on each target language marketing corpus before global release",
      "Re-use English Bedrock automatic toxicity evaluation job results as evidence for Spanish and Japanese marketing prompts",
      "Rely on Guardrail content filters configured for English and skip model evaluation jobs on non-English corpora",
      "Run a one-off synchronous InvokeModel playground session per locale instead of localized evaluation suites"
    ],
    "correct": 0,
    "explain": "Responsible rollout evaluates safety and quality per locale; identical English guardrails do not substitute for measured results. Strongest distractor: \"Re-use English Bedrock automatic toxicity evaluation job results as evidence for Spanish and Japanese marketing prompts\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.4.3"
  },
  {
    "id": "genai-gap66-34-037",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "Finance capped spend on Bedrock evaluation jobs but executives still want responsible-AI evidence before renewing a vendor model contract. The team must prioritize highest-risk use cases. What evaluation strategy fits?",
    "options": [
      "Targeted automated jobs on critical decision workflows plus sampled human review of edge cases",
      "Evaluate the cheapest tiny model in dev while production keeps an unaudited large model",
      "Run automatic evaluation using the built-in toxicity metric on a public dataset unrelated to contract decision workflows",
      "Reuse last quarter human evaluation sign-offs on the old prompt version and skip new jobs on the production model under renewal"
    ],
    "correct": 0,
    "explain": "Cost-conscious responsible AI focuses evaluation depth on high-impact workflows with human review where automation is insufficient. Strongest distractor: \"Evaluate the cheapest tiny model in dev while production keeps an unaudited large model\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.4.3"
  },
  {
    "id": "genai-gap66-34-038",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "At production scale, a retailer expands a Bedrock sizing assistant to ten million monthly users. Early pilots showed body-type descriptors sometimes skewed recommendations. Leadership wants continuous fairness monitoring after launch. What should the operations playbook add?",
    "options": [
      "Ignore user feedback because Guardrails block denied topics configured at initial production launch regardless of drift",
      "Periodic re-evaluation on fresh samples with drift dashboards and escalation thresholds for fairness KPIs",
      "Delete historical chat logs weekly so storage costs do not grow with ten million monthly active users",
      "Sample ten random chats per month in a spreadsheet with no Bedrock evaluation jobs or drift dashboards"
    ],
    "correct": 1,
    "explain": "At scale, responsible AI needs ongoing evaluation samples and drift monitoring—not one-time guardrails or tiny manual samples. Strongest distractor: \"Ignore user feedback because Guardrails block denied topics configured at initial production launch regardless of drift\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.4.2"
  },
  {
    "id": "genai-gap66-34-039",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "Compliance requires certification, but tight evaluation capacity limits mean only a few concurrent Bedrock model evaluation jobs can run. The team must still certify a major prompt change affecting credit-eligibility explanations. How should they prioritize evaluation scope?",
    "options": [
      "Run one automatic built-in helpfulness evaluation on a general knowledge dataset instead of stratified credit-eligibility samples",
      "Spot-check evaluation in the Bedrock playground console using prompts engineers prefer personally",
      "Schedule credit-eligibility evaluation jobs that omit ApplyGuardrail so toxicity metrics omit policy-filtered responses",
      "Focus Bedrock evaluation jobs on regulated explanation scenarios with stratified samples and stored metrics before certification"
    ],
    "correct": 3,
    "explain": "Limited quota calls for risk-based evaluation design centered on regulated outcomes with archived metrics. Strongest distractor: \"Run one automatic built-in helpfulness evaluation on a general knowledge dataset instead of stratified credit-eligibility samples\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.4.3"
  },
  {
    "id": "genai-gap66-34-040",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "Responsible-AI policy mandates measurable checks before any Bedrock agent affecting employee performance reviews ships to all regions. Time is short but audit will sample evidence next month. Which THREE deliverables should the program produce? (Select THREE.)",
    "options": [
      "Evaluation reports with toxicity and accuracy metrics on representative HR transcripts",
      "Human reviewer sign-offs on disagreements flagged by automated evaluation jobs",
      "Use Guardrails content-filter metrics on HR sample prompts and skip human sign-offs on evaluator disagreements",
      "Run one automatic evaluation on a public dataset with default metrics and no human HR transcript review",
      "Traceability from evaluation job IDs to the agent alias version approved for rollout"
    ],
    "correct": [
      0,
      1,
      4
    ],
    "explain": "Audit-ready responsible AI keeps quantitative reports, human adjudication records, and links between evaluations and released versions. Strongest distractor: \"Use Guardrails content-filter metrics on HR sample prompts and skip human sign-offs on evaluator disagreements\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi",
    "sub": "3.4.3"
  },
  {
    "id": "genai-gap66-34-041",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "Data residency rules keep employee Bedrock transcripts in the EU, yet works councils request transparency about automated scoring bias. Which evaluation workflow respects both constraints?",
    "options": [
      "Copy pseudonymized EU transcripts to a US workspace to run Bedrock evaluation jobs outside the EU residency boundary",
      "Run in-Region Bedrock evaluation jobs on pseudonymized EU samples with bias metrics shared in executive summaries",
      "Publish default Amazon CloudWatch InvokeModel metrics and skip Bedrock model invocation logging or in-Region evaluation on scoring outputs",
      "Export scoring tables to a US analytics workspace because it ships prebuilt bias charts for executives"
    ],
    "correct": 1,
    "explain": "In-Region evaluation on pseudonymized data yields bias transparency without exporting personal data outside residency boundaries. Strongest distractor: \"Copy pseudonymized EU transcripts to a US workspace to run Bedrock evaluation jobs outside the EU residency boundary\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "3.4.2"
  },
  {
    "id": "genai-gap66-34-042",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "Compliance challenged a Bedrock contract analyzer because prior testing used only sanitized lawyer-written examples. Real customer PDFs vary widely in formatting. What adjustment makes the next evaluation audit-defensible?",
    "options": [
      "Continue using handcrafted prompts since they are easier for engineers to maintain each sprint",
      "Remove customer documents from tests to avoid handling sensitive contractual language during audit",
      "Omit Guardrails during evaluation jobs so contract scores measure raw foundation-model outputs on PDF uploads",
      "Add redacted real agreements to evaluation datasets and measure accuracy per document class"
    ],
    "correct": 3,
    "explain": "Representative evaluation uses redacted production-like documents with metrics per document class, not sanitized prompts alone. Strongest distractor: \"Continue using handcrafted prompts since they are easier for engineers to maintain each sprint\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.1.1"
  },
  {
    "id": "genai-gap66-34-043",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "Latency SLOs cap Bedrock evaluation runtime during business hours. Safety leadership still wants hallucination metrics on a new RAG prompt before tonight's deploy window. What is the BEST constrained approach?",
    "options": [
      "Cancel deployment indefinitely because evaluations cannot run during the day",
      "Run a focused retrieve-and-generate evaluation subset on golden FAQ pairs with tight scope",
      "Run generation-stage evaluation jobs that skip retrieve so batch runtime fits business-hour latency SLO caps",
      "Ask the largest model to self-grade its answers with no labeled references or human spot checks"
    ],
    "correct": 1,
    "explain": "Time-boxed golden-set RAG evaluations balance latency limits with hallucination measurement relevant to the pending release. Strongest distractor: \"Cancel deployment indefinitely because evaluations cannot run during the day\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "5.1.5"
  },
  {
    "id": "genai-gap66-42-044",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html",
    "q": "Agents send an identical 4,000-token policy preamble on every Bedrock request. CloudWatch shows high input token charges and latency (multi-second time-to-first-token). Application code already batches user messages efficiently. What optimization should you enable?",
    "options": [
      "Disable InvokeModel response streaming so each answer returns as one blocking payload instead of token chunks",
      "Enable prompt caching for the static preamble on supported models in the same Region",
      "Raise temperature on the preamble so the model regenerates it differently each call",
      "Duplicate the preamble in both system and user roles to improve model attention"
    ],
    "correct": 1,
    "explain": "Prompt caching reduces billed input tokens and latency for repeated static prefixes on supported foundation models. Strongest distractor: \"Disable InvokeModel response streaming so each answer returns as one blocking payload instead of token chunks\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.2.1"
  },
  {
    "id": "genai-gap66-42-045",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "q": "Site reliability expects sub-800 ms P95 latency on a Bedrock customer assistant during a televised promotion. Traffic may exceed current on-demand TPS unless the team prepares early. Which THREE actions improve performance readiness? (Select THREE.)",
    "options": [
      "Provisioned Throughput sized to expected baseline plus CloudWatch throttle alarms",
      "Prompt caching and right-sized max_tokens limits on hot conversation templates",
      "Remove retries so clients fail fast with no backoff jitter overhead",
      "Omit ApplyGuardrail on hot paths to shave milliseconds regardless of policy requirements",
      "Load tests with streaming InvokeModel clients and tuned load-balancer idle timeouts"
    ],
    "correct": [
      0,
      1,
      4
    ],
    "explain": "Performance readiness combines reserved capacity, caching/token tuning, and realistic streaming load tests—not removing safety or retries blindly. Strongest distractor: \"Remove retries so clients fail fast with no backoff jitter overhead\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi",
    "sub": "4.2.5"
  },
  {
    "id": "genai-gap66-42-046",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html",
    "q": "Users in Sydney complain about slow first tokens while your Bedrock application is pinned to a single US Region for compliance reasons. Leadership will not move data residency. What latency tactic remains available?",
    "options": [
      "Front the Bedrock hostname with Amazon CloudFront and provisioned Regional edge caches while inference remains in the approved US Region",
      "Switch Sydney users to blocking InvokeModel with very large max_tokens so answers feel more substantial",
      "Cache static UI assets at the Sydney edge while InvokeModel compute stays in the approved US Region",
      "Optimize application tiers in the approved Region and stream token responses to Sydney clients over the residency-compliant path"
    ],
    "correct": 3,
    "explain": "When inference must stay in a fixed Region, stream responses and optimize the Regional path; CDN does not relocate model compute. Strongest distractor: \"Front the Bedrock hostname with Amazon CloudFront and provisioned Regional edge caches while inference remains in the approved US Region\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.2.1"
  },
  {
    "id": "genai-gap66-42-900",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html",
    "q": "Black Friday load tests show Bedrock throttling when marketing pushes flash-sale chat simultaneously with batch catalog tagging. Operations wants a performance plan before enabling both jobs in production. Which THREE steps belong in that plan? (Select THREE.)",
    "options": [
      "Separate interactive and batch traffic with distinct inference profiles or queues",
      "Purchase Provisioned Throughput for the interactive baseline model invocation rate",
      "Run flash-sale chat and batch tagging through one thread pool with no priority between interactive and batch traffic",
      "Buy Provisioned Throughput for batch tagging while flash-sale chat stays on the same on-demand profile with alarms off",
      "Simulate peak concurrency with streaming clients while alarms watch throttle metrics"
    ],
    "correct": [
      0,
      1,
      4
    ],
    "explain": "Mixed peak workloads need traffic separation, reserved interactive capacity, and monitored load simulations. Strongest distractor: \"Run flash-sale chat and batch tagging through one thread pool with no priority between interactive and batch traffic\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi",
    "sub": "4.2.3"
  },
  {
    "id": "genai-gap66-42-901",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html",
    "q": "FinOps noted that nightly Bedrock batch reports resend the same 8,000-token schema description on every line item call. Quality must stay identical while cutting cost. What change addresses the waste?",
    "options": [
      "Switch to the largest Bedrock model to cut call count while resending the 8,000-token schema on each InvokeModel body",
      "Enable prompt caching or refactor prompts so the shared schema is a cached static prefix",
      "Shorten prompts by dropping the schema section and parse unstructured batch prose with regular expressions afterward",
      "Stop publishing custom CloudWatch metrics on batch jobs and infer success from S3 output object counts"
    ],
    "correct": 1,
    "explain": "Repeated static prefixes are prime candidates for prompt caching or structural prompt refactors without changing output requirements. Strongest distractor: \"Switch to the largest Bedrock model to cut call count while resending the 8,000-token schema on each InvokeModel body\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "4.2.6"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "id": "genai-gap66-15-001",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "A legal team wants employees to ask natural-language questions against contracts stored in S3 and receive answers grounded in those documents—not model parametric memory. Latency must stay within a standard chat flow. What Bedrock pattern should anchor the design?",
    "options": [
      "Call InvokeModel with the contracts pasted into each user message and skip any retrieval layer",
      "Attach a Knowledge Base with ingested contract chunks and use retrieve-and-generate for grounded answers",
      "Fine-tune a Bedrock custom model on the contract set once and serve answers from that endpoint with retrieval disabled",
      "Store contract text in DynamoDB and let the model recall clauses from training with retrieval disabled"
    ],
    "correct": 1,
    "explain": "RAG with a Bedrock Knowledge Base retrieves relevant chunks at query time and grounds generation, which suits evolving contract corpora without full fine-tunes. Strongest distractor: \"Call InvokeModel with the contracts pasted into each user message and skip any retrieval layer\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.3"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "id": "genai-gap66-15-002",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html",
    "q": "Your app already calls Converse for chat styling but product wants cited policy snippets from a Knowledge Base before the model answers. P95 latency budget allows one extra Bedrock round trip. Which API split best preserves control over the prompt assembly?",
    "options": [
      "Use Retrieve to fetch passages, then pass them into your existing Converse request as context",
      "Replace Converse with InvokeModel and embed retrieval logic inside the client browser",
      "Call RetrieveAndGenerate and discard citations so downstream code can rebuild the prompt manually",
      "Enable Agent memory and rely on the agent to fetch policies with no explicit retrieve step"
    ],
    "correct": 0,
    "explain": "Retrieve returns ranked chunks with metadata so your orchestration can build the Converse prompt and manage citations explicitly. Strongest distractor: \"Replace Converse with InvokeModel and embed retrieval logic inside the client browser\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.6"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "id": "genai-gap66-15-003",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html",
    "q": "A prototype internal FAQ bot needs end-to-end answers with source links in under two engineering sprints. Security approves a single Knowledge Base but not custom orchestration Lambdas yet. What is the FASTEST production-aligned path?",
    "options": [
      "Build a custom vector database, embed manually, and wire InvokeModel with hand-built prompts",
      "Use RetrieveAndGenerate on the Knowledge Base so Bedrock retrieves, generates, and returns citations",
      "Export FAQ HTML to Parameter Store and pass the full export string on each InvokeModel call",
      "Disable chunking during ingestion so each FAQ page stays one vector and retrieval returns the whole site"
    ],
    "correct": 1,
    "explain": "RetrieveAndGenerate combines retrieval, prompt assembly, generation, and citation output in one managed API for straightforward RAG assistants. Strongest distractor: \"Build a custom vector database, embed manually, and wire InvokeModel with hand-built prompts\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.3"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "id": "genai-gap66-15-004",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "Pharmacists search by exact National Drug Code strings while clinicians also ask symptom-style questions against the same formulary Knowledge Base on OpenSearch Serverless. Recall on SKU lookups is weak with vector-only search. What retrieval setting should you enable?",
    "options": [
      "Turn on hybrid search so keyword and semantic scores combine for each retrieve request",
      "Lower numberOfResults to three so the model sees fewer distractors in each answer",
      "Switch the embedding model to the smallest Titan variant and skip re-ingesting formulary chunks",
      "Disable metadata on chunks so OpenSearch stores vectors and raw text bodies"
    ],
    "correct": 0,
    "explain": "Hybrid search merges lexical matching for exact codes with semantic vectors for natural-language queries on the same index. Strongest distractor: \"Lower numberOfResults to three so the model sees fewer distractors in each answer\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.4"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "id": "genai-gap66-15-005",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "After enabling reranking on a Bedrock Knowledge Base, operators notice better passage ordering but P95 retrieve latency rose forty milliseconds. The chat SLO still passes. What does reranking primarily improve in the RAG path?",
    "options": [
      "It replaces the need for chunking during ingestion so fewer vectors are stored overall",
      "It scores and reorders candidate chunks so the top passages sent to the model are more relevant",
      "It compresses embeddings to half size so OpenSearch queries finish faster at the same recall",
      "It streams generation tokens earlier so users perceive faster answers even if retrieve time is flat"
    ],
    "correct": 1,
    "explain": "Reranking applies a secondary model to reorder retrieved chunks before generation, trading modest latency for relevance. Strongest distractor: \"It replaces the need for chunking during ingestion so fewer vectors are stored overall\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.4"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "type": "multi",
    "id": "genai-gap66-15-006",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html",
    "q": "A sixty-gigabyte technical manual set lands in S3 for a Bedrock Knowledge Base. Support answers must cite page-accurate spans, but ingestion cost must stay predictable this quarter. Which THREE chunking practices belong in the ingestion design? (Select THREE.)",
    "options": [
      "Tune chunk size and overlap based on labeled retrieve tests on representative support questions",
      "Preserve document structure metadata such as section titles for filtering at query time",
      "Split each file into single-sentence chunks with zero overlap to minimize embedding spend",
      "Use one fixed ten-kilobyte chunk size for PDFs, Word files, and Markdown and skip content-aware breaks",
      "Evaluate semantic or hierarchical chunking options supported by the ingestion pipeline for long chapters"
    ],
    "correct": [
      0,
      1,
      4
    ],
    "explain": "Effective ingestion combines sized chunks tuned on real queries, structural metadata for later filters, and content-aware splitting for long manuals—not arbitrary one-size defaults. Strongest distractor: \"Split each file into single-sentence chunks with zero overlap to minimize embedding spend\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.1"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "id": "genai-gap66-15-007",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html",
    "q": "Compliance requires every customer-facing RAG answer to list document titles users can open in the portal. Your UI already renders citation objects from the API response. Which Bedrock capability supplies those references?",
    "options": [
      "RetrieveAndGenerate citation fields tied to the chunks used when forming the model response",
      "Guardrails contextual grounding checks that replace citations with generic compliance disclaimers",
      "InvokeModel response headers that echo S3 object keys and skip a retrieve step",
      "Agent action group traces that list tool calls instead of knowledge-base source documents"
    ],
    "correct": 0,
    "explain": "RetrieveAndGenerate returns citations pointing at retrieved knowledge-base sources so UIs can show traceable document references. Strongest distractor: \"Guardrails contextual grounding checks that replace citations with generic compliance disclaimers\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.3"
  },
  {
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "id": "genai-gap66-15-008",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "A global retailer ingested policies per country into one Knowledge Base. Associates in France must not see German pricing addenda even if vectors score highly. Retrieval already works but answers leak cross-border snippets. What should you add to retrieve requests?",
    "options": [
      "Metadata filters on country or locale so only matching policy chunks participate in search",
      "A higher temperature on generation so the model paraphrases away foreign currency mentions in answers",
      "Cross-Region inference profiles so retrieve runs closer to each store and partitions data automatically",
      "Larger numberOfResults so the model sees each locale and chooses the best language itself for the user"
    ],
    "correct": 0,
    "explain": "Metadata filtering restricts the candidate chunk set at retrieval time, enforcing residency of content before generation sees it. Strongest distractor: \"A higher temperature on generation so the model paraphrases away foreign currency mentions in answers\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.4.2"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "id": "genai-gap66-15-009",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html",
    "q": "Users type short keyword queries like \"PTO rollover\" but your policy Knowledge Base was embedded on long paragraphs. Recall is low until engineers rewrite questions manually. What managed feature helps bridge vague user text and stored chunks?",
    "options": [
      "Query reformulation that expands or rewrites the user query before vector and keyword search run",
      "Disable hybrid search so dense vectors run and keyword matches drop out of results",
      "Set numberOfResults to fifty on each retrieve so at least one chunk reaches the model",
      "Turn off citations in retrieve-and-generate so the model invents fuller answers from parametric memory"
    ],
    "correct": 0,
    "explain": "Query reformulation improves retrieval when user phrasing mismatches chunked policy text by refining the search query automatically. Strongest distractor: \"Disable hybrid search so dense vectors run and keyword matches drop out of results\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.5"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "id": "genai-gap66-15-010",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html",
    "q": "An ops dashboard shows flat generation latency but rising retrieve time after marketing added ten thousand short FAQ pages. The model context window is only eight thousand tokens. What vectorSearchConfiguration change best balances relevance and cost?",
    "options": [
      "Reduce numberOfResults and add reranking so fewer but better-ranked chunks reach the prompt",
      "Set numberOfResults to two hundred so FAQ pages stay eligible on each customer question during peak traffic",
      "Remove metadata filters so retrieve scans the full corpus width on each query at higher cost",
      "Switch to InvokeModel with pasted FAQ text inline instead of a Knowledge Base retrieval path"
    ],
    "correct": 0,
    "explain": "Tuning top-k with reranking keeps prompts within token limits while preserving precision as corpora grow. Strongest distractor: \"Set numberOfResults to two hundred so FAQ pages stay eligible on each customer question during peak traffic\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.4"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "id": "genai-gap66-15-011",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "During a retrieve-only integration test, engineers need ranked passages and similarity scores without spending generation tokens. Finance blocked any InvokeModel calls in the test account this week. Which API meets the requirement?",
    "options": [
      "Knowledge Base Retrieve with a text query and chosen numberOfResults against the vector index",
      "RetrieveAndGenerate with max output tokens set to zero while still selecting a foundation model",
      "Bedrock Batch inference on the embedding model to rewrite queries offline before production cutover",
      "Agent InvokeAgent with retrieval disabled so orchestration traces return to the caller"
    ],
    "correct": 0,
    "explain": "The Retrieve API returns passages and scores from the knowledge base without invoking answer generation. Strongest distractor: \"RetrieveAndGenerate with max output tokens set to zero while still selecting a foundation model\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.3"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "id": "genai-gap66-15-012",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "Engineering debates fixed-size chunks versus semantic splits for API reference docs where code blocks must stay intact. Broken samples in retrieved context caused wrong SDK answers last sprint. What ingestion approach best protects code fidelity?",
    "options": [
      "Configure chunking that respects structure—such as markdown or hierarchical boundaries—so code blocks stay whole",
      "Disable overlap and split each document at exactly five hundred characters regardless of syntax while keeping overlap small enough for the retrieve latency budget while keeping overlap small enough for the retrieve latency budget",
      "Store code samples in S3 tags while ingesting narrative text so vectors skip executable lines",
      "Ingest the repository as one chunk per file so retrieve returns the full source file"
    ],
    "correct": 0,
    "explain": "Structure-aware chunking keeps logical units like code fences intact, improving retrieval quality for technical references. Strongest distractor: \"Disable overlap and split each document at exactly five hundred characters regardless of syntax while keeping overlap small enough for the retrieve latency budget while keeping overlap small enough for the retrieve latency budget\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.1"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "id": "genai-gap66-15-013",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html",
    "q": "A mortgage assistant must quote retrieved disclosure paragraphs verbatim in answers when regulations demand exact wording. The team already uses RetrieveAndGenerate. Which response handling practice supports auditability?",
    "options": [
      "Surface citation content and retrieved text alongside generated answers so auditors can match sources",
      "Strip citation payloads in the API response to reduce payload size sent to the mobile client and store the citation payload with the generated answer for auditors and store the citation payload with the generated answer for auditors",
      "Ask the model to summarize citations in freer language so customers see shorter paragraphs",
      "Turn off retrieval when users request regulated disclosures so answers come from model memory"
    ],
    "correct": 0,
    "explain": "Preserving citations and retrieved passages lets compliance teams verify verbatim regulatory text in RAG outputs. Strongest distractor: \"Strip citation payloads in the API response to reduce payload size sent to the mobile client and store the citation payload with the generated answer for auditors and store the citation payload with the generated answer for auditors\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.3"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "type": "multi",
    "id": "genai-gap66-15-014",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "A Bedrock Agent routes benefit questions through a Knowledge Base backed by hybrid search on OpenSearch Serverless. HR wants higher precision on open-enrollment week without breaching a fixed retrieve latency SLO. Which THREE tuning levers should the team apply together? (Select THREE.)",
    "options": [
      "Enable reranking on the knowledge base retrieve configuration for the agent action",
      "Add metadata filters for plan year and employee class on retrieve requests during open enrollment",
      "Raise numberOfResults above fifty so the foundation model sees the benefits corpus",
      "Use query reformulation to expand shorthand enrollment questions before hybrid search executes",
      "Disable semantic search and rely on keyword matching for benefits utterances"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "explain": "Precision under latency pressure comes from reranking, scoped metadata filters, and query reformulation—not enormous top-k or keyword-only search. Strongest distractor: \"Raise numberOfResults above fifty so the foundation model sees the benefits corpus\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.4"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "id": "genai-gap66-15-015",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html",
    "q": "Nightly sync ingests updated runbooks into a Knowledge Base. Operators still see stale troubleshooting steps in RAG answers eight hours after editors publish fixes. Ingestion jobs show SUCCESS. What retrieval-side gap is MOST likely?",
    "options": [
      "The application caches retrieve results or prompts and does not issue fresh queries after sync completes",
      "The embedding model rolls back vectors on document change so stale chunks stay in the index until an operator manually clears the application retrieve cache until an operator manually clears the application retrieve cache",
      "Hybrid search refuses to index documents updated within twenty-four hours of a prior sync job",
      "RetrieveAndGenerate ignores incremental syncs unless operators delete the knowledge base manually"
    ],
    "correct": 0,
    "explain": "Successful ingestion updates vectors, but client-side caching of retrieve output can serve stale passages until caches invalidate. Strongest distractor: \"The embedding model rolls back vectors on document change so stale chunks stay in the index until an operator manually clears the application retrieve cache until an operator manually clears the application retrieve cache\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.3"
  },
  {
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "id": "genai-gap66-15-016",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html",
    "q": "A multi-tenant SaaS product hosts one Knowledge Base per customer in the same account. Tenant IDs must never appear in another customer’s retrieved passages even under adversarial paraphrase queries. IAM already scopes APIs per tenant. What retrieve control closes the data leak?",
    "options": [
      "Apply a mandatory metadata filter on tenantId for every Retrieve and RetrieveAndGenerate call",
      "Rely on distinct foundation model IDs per tenant so embeddings stay isolated in the vector index",
      "Set temperature to zero on generation so the model cannot blend passages across tenants",
      "Use Guardrails deny topics to block company names that do not match the asking user’s email domain"
    ],
    "correct": 0,
    "explain": "Tenant isolation at retrieval requires enforced metadata filters so vector search never returns another customer’s chunks. Strongest distractor: \"Rely on distinct foundation model IDs per tenant so embeddings stay isolated in the vector index\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.4.2"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "id": "genai-gap66-15-017",
    "level": 5,
    "ref": "https://aws.amazon.com/bedrock/knowledge-bases/",
    "q": "Peak traffic will hit three thousand concurrent retrieve-and-generate sessions on a shared Knowledge Base while finance caps additional OpenSearch Serverless OCUs. Architects must keep P95 retrieve under three hundred milliseconds. Which design tradeoff is MOST sound before launch?",
    "options": [
      "Load-test retrieve with production-like filters, tune top-k and reranking, and validate OCU headroom against peak queries",
      "Remove hybrid search at launch so keyword indices shrink and latency stays flat with no retrieve load measurement before finance approves any additional OpenSearch Serverless OCU spend before finance approves any additional OpenSearch Serverless OCU spend",
      "Move chunk text into the user prompt and skip the knowledge base to eliminate vector query time",
      "Schedule retrieve-and-generate during off-peak hours so OpenSearch avoids concurrent load spikes"
    ],
    "correct": 0,
    "explain": "Latency caps under fixed OCU budgets need empirical retrieve load tests with real top-k, rerank, and filter settings—not unmeasured shortcuts. Strongest distractor: \"Remove hybrid search at launch so keyword indices shrink and latency stays flat with no retrieve load measurement before finance approves any additional OpenSearch Serverless OCU spend before finance approves any additional OpenSearch Serverless OCU spend\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.3"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "id": "genai-gap66-15-018",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "Auditors demand evidence that a clinical RAG assistant cannot invent dosing guidance when retrieval misses. Clinicians still need graceful answers if no monograph chunk matches. What combination BEST meets safety and UX?",
    "options": [
      "Use retrieve-and-generate with citations, instruct the model to abstain when scores are weak, and log retrieval gaps for review",
      "Disable retrieval when confidence is low so the model answers from general medical knowledge in the foundation model",
      "Hide citations from clinicians to reduce alarm while the model freely extrapolates beyond retrieved passages",
      "Set numberOfResults to one so the model trusts the returned chunk even when similarity is poor"
    ],
    "correct": 0,
    "explain": "Grounded clinical assistants should cite sources, refuse when retrieval is weak, and record gaps—rather than guessing from parametric knowledge. Strongest distractor: \"Disable retrieval when confidence is low so the model answers from general medical knowledge in the foundation model\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.3"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "id": "genai-gap66-15-019",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html",
    "q": "A bank compares two RAG architectures for policy Q&A: orchestrated Retrieve plus Converse versus single-shot RetrieveAndGenerate. Security wants identical citation behavior, but the Converse path needs custom PII redaction before prompts leave the VPC. Which decision frame is BEST?",
    "options": [
      "Prototype both flows on golden questions, compare latency, citation fidelity, and where redaction hooks can run before generation",
      "Mandate RetrieveAndGenerate because it is one API call and skip redaction review on the orchestrated path",
      "Reject Knowledge Bases and paste policies into Converse until a custom redaction library ships next year",
      "Use RetrieveAndGenerate for production and perform PII redaction on final streamed tokens after generation completes"
    ],
    "correct": 0,
    "explain": "Architecture choice should be evidence-based: golden-set retrieval quality, citation parity, latency, and the earliest safe point to redact context before models see text. Strongest distractor: \"Mandate RetrieveAndGenerate because it is one API call and skip redaction review on the orchestrated path\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.6"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "id": "genai-gap66-15-020",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "After migrating a Pinecone-backed Knowledge Base to OpenSearch Serverless, recall on part-number queries improved but semantic paraphrase questions regressed. Leadership wants both SKU precision and natural-language coverage within the same monthly spend. What is the BEST next step?",
    "options": [
      "Run labeled A/B retrieve tests tuning hybrid weights, chunk boundaries, and reranking while tracking cost per million queries",
      "Revert to Pinecone immediately and skip comparing hybrid settings because OpenSearch cannot support vectors",
      "Delete semantic vectors and index BM25 keyword fields to cap storage spend regardless of paraphrase quality",
      "Double the embedding dimensions on ingested chunks and skip re-evaluating labeled questions to force higher similarity scores"
    ],
    "correct": 0,
    "explain": "Hybrid retrieval migrations need measured tuning of keyword-vector balance, chunking, and rerankers against labeled sets—not reverting or disabling semantics outright. Strongest distractor: \"Revert to Pinecone immediately and skip comparing hybrid settings because OpenSearch cannot support vectors\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.4"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "id": "genai-gap66-15-021",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html",
    "q": "A global support program must serve Retrieve API results from the closest Region while keeping one logical catalog of articles. EU data cannot be replicated to us-east-1, but US agents need identical retrieval semantics. How should architects structure retrieval?",
    "options": [
      "Deploy Regional Knowledge Bases with synchronized content pipelines and apply the same chunking, hybrid, and filter settings in each Region",
      "Centralize article vectors in us-east-1 and let EU agents call cross-Region retrieve with higher latency budgets",
      "Store support articles in S3 and skip Knowledge Bases so agents download entire buckets per question",
      "Use one global Aurora pgvector cluster with cross-Region read replicas holding article embeddings"
    ],
    "correct": 0,
    "explain": "Residency with consistent semantics means Regional knowledge bases fed by controlled ingestion pipelines sharing configuration—not cross-Region vector copies forbidden by policy. Strongest distractor: \"Centralize article vectors in us-east-1 and let EU agents call cross-Region retrieve with higher latency budgets\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "sub": "1.5.3"
  },
  {
    "id": "genai-ramp-160",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "reviewed13": true,
    "q": "A multinational bank wants a portfolio-wide design for Bedrock-based internal copilots that must keep EU customer transcripts in eu-west-1, log every InvokeModel call for auditors, and still let developers reuse shared prompt patterns across three business lines. Architects are presenting the target state to enterprise security. Which approach BEST satisfies the constraints?",
    "options": [
      "Document a Regional reference architecture with Prompt Management versions, CloudTrail, and invocation logs copied to a security account",
      "Run all copilots from a single us-east-1 account so teams share one prompt S3 bucket and disable cross-Region inference to simplify networking",
      "Store production system prompts in a public GitHub repository so application teams can fork them quickly with no change approvals",
      "Use one shared IAM user access key embedded in each microservice so CloudTrail shows a single principal for each model call"
    ],
    "correct": 0,
    "explain": "Multi-Region residency with auditability needs explicit regional boundaries, governed prompt assets, and centralized logging—not ad-hoc sharing that breaks compliance. Strongest distractor: \"Run all copilots from a single us-east-1 account so teams share one prompt S3 bucket and disable cross-Region inference to simplify networking\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-161",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.2",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started.html",
    "reviewed13": true,
    "q": "Before funding a full RAG platform, a healthcare SaaS team must prove that Bedrock Knowledge Bases can meet sub-200 ms retrieval p95 on 50 k policy snippets while redacting PHI from context. Leadership wants measurable evidence, not a big-bang launch. What should the team do FIRST?",
    "options": [
      "Build a proof of concept with representative de-identified documents, measure retrieve latency and grounding quality on labeled clinical-admin questions, and document Guardrails plus logging hooks needed for PHI",
      "Purchase one year of Provisioned Throughput for the largest Claude model and omit retrieval benchmarks until production traffic arrives This shortcut is insufficient for regulated production workloads described above.",
      "Migrate each customer to the PoC Bedrock account immediately so real PHI validates the design under load",
      "Disable Knowledge Bases and paste policies into the user message on each call to avoid vector storage costs during the PoC"
    ],
    "correct": 0,
    "explain": "A professional PoC measures feasibility, latency, and safety controls on realistic samples before full-scale spend. Strongest distractor: \"Purchase one year of Provisioned Throughput for the largest Claude model and omit retrieval benchmarks until production traffic arrives This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-162",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/models.html",
    "reviewed13": true,
    "type": "multi",
    "q": "An ecommerce catalog assistant must read product attributes in English and Japanese, cite source JSON fields in answers, and stay under a fixed monthly inference budget. Model shortlisting is underway. Which TWO evaluation steps should architects require before choosing a foundation model? (Pick 2)",
    "options": [
      "Benchmark multilingual retrieval-grounded answers on a labeled SKU set with cost per 1k tokens recorded for each candidate model",
      "Select the highest parameter count model available in Bedrock because larger models in each case improve bilingual catalog accuracy",
      "Run offline toxicity and hallucination checks on adversarial catalog questions using Bedrock Guardrails policies tied to the PoC",
      "omit citation requirements during testing and add formatting instructions alone after the model is locked in production"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Model selection should combine task-specific bilingual quality, grounding behavior, cost, and safety tests—not assumptions about size alone. Strongest distractor: \"Select the highest parameter count model available in Bedrock because larger models in each case improve bilingual catalog accuracy\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-163",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "reviewed13": true,
    "q": "A payments company is standardizing Bedrock copilots across card, fraud, and merchant teams. Architecture review wants one reusable pattern for tenancy, logging, and Guardrails rather than three divergent stacks. Cost and residency still differ by product. Which design artifact BEST meets that consistency goal? (Pick 2)",
    "options": [
      "Publish a Well-Architected Generative AI Lens review pack with shared Guardrails, logging, and tenancy controls that each product tailors",
      "Let each product team invent a unique Bedrock stack so local latency experiments are unconstrained by shared patterns",
      "Copy the fraud team prototype into production for each product because it already answers sample questions quickly",
      "Freeze all model choices on the largest Claude model and postpone logging until the first external audit finding",
      "Require each product line to attach the shared Guardrail family before the architecture review signs off"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Standard components from the Generative AI Lens keep safety and audit controls consistent while products still tune capacity. Strongest distractor: \"Let each product team invent a unique Bedrock stack so local latency experiments are unconstrained by shared patterns\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-164",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "reviewed13": true,
    "type": "multi",
    "q": "An insurer must reuse one Bedrock claims-summarizer blueprint in three Regions with different residency rules. Platform engineering wants the same operational checklist everywhere, including encryption, prompt versions, and evaluation gates. Which TWO practices support that standardized rollout? (Pick 2)",
    "options": [
      "Encode the blueprint as infrastructure templates plus a Generative AI Lens checklist covering encryption, prompts, and eval gates",
      "Ship a different undocumented console setup in each Region so local admins can improvise Guardrails after go-live",
      "Require each Regional deploy to attach the same Guardrail version family and CloudWatch dashboards before traffic shifts",
      "Disable invocation logging in the smallest Region to save CloudWatch spend during the first quarter",
      "Allow developers to paste production prompts into tickets whenever Prompt Management is unavailable"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Reusable templates plus identical Guardrail and dashboard gates keep Regional copies consistent. Strongest distractor: \"Ship a different undocumented console setup in each Region so local admins can improvise Guardrails after go-live\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-165",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "reviewed13": true,
    "q": "After two Bedrock pilots, a logistics firm found one team logging raw prompts and another omitting Guardrails. Leadership wants the next five workloads to inherit a known-good pattern before more spend. Audit evidence is due this quarter. What should architects require FIRST? (Pick 2)",
    "options": [
      "Run a Generative AI Lens review and publish mandatory modules for Guardrails, KMS logging, and prompt versions",
      "Approve the faster pilot for each workload because latency looked acceptable on a ten-question sample",
      "Turn off CloudTrail in nonprod accounts so pilot teams can iterate lacking generating audit records",
      "Move all prompts into application source so each deploy rewrites safety text lacking a shared review",
      "Publish the Lens checklist as a release gate that blocks workloads missing Guardrails or KMS logging"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "A Lens review plus mandatory modules stops the next wave from repeating missing Guardrails and raw-prompt logs. Strongest distractor: \"Approve the faster pilot for each workload because latency looked acceptable on a ten-question sample\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-166",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/appconfig/latest/userguide/what-is-appconfig.html",
    "reviewed13": true,
    "q": "A travel marketplace must switch the Bedrock model behind hotel-search answers when a provider has a Regional outage. Client apps cannot ship a new binary during the incident. Latency SLO is 1.5 seconds. Which design lets operators change the model without a code release? (Pick 2)",
    "options": [
      "Resolve the model ID from AWS AppConfig in Lambda so operators can fail over without redeploying clients",
      "Hard-code the model ID in the mobile app and wait for store review when the primary model is impaired",
      "Ask users to paste a backup model ID into the chat box whenever the first InvokeModel call times out",
      "Pin each request to one Region and one model so failover at no point occurs even during a provider outage",
      "Grant the Lambda role permission to read the AppConfig profile that stores the active model ID"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "AppConfig lets the invocation layer change models without a client release. Strongest distractor: \"Hard-code the model ID in the mobile app and wait for store review when the primary model is impaired\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-167",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html",
    "reviewed13": true,
    "type": "multi",
    "q": "A media company wants product teams to swap Bedrock providers for captioning when quality or price changes, while API Gateway contracts stay stable. Security still needs IAM on the chosen model ARN. Which TWO building blocks support that switch? (Pick 2)",
    "options": [
      "Keep model IDs in AppConfig or Parameter Store and have Lambda read the active ID on each cold start",
      "Compile the model ID into each Lambda zip so a provider change requires a full CI rebuild",
      "Expose one API Gateway route that forwards to the configured model while IAM still scopes InvokeModel ARNs",
      "Give browsers long-lived IAM user keys so clients can pick any public model lacking a backend",
      "Store provider credentials in the captioning prompt so the model can call alternate APIs itself"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Externalized model IDs plus a stable API route allow provider switches without rewriting clients. Strongest distractor: \"Compile the model ID into each Lambda zip so a provider change requires a full CI rebuild\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-168",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html",
    "reviewed13": true,
    "q": "A clinic chatbot uses a Bedrock model with limited capacity in eu-central-1. During a Regional impairment, answers must continue with the same Guardrail policy. Patient data residency still forbids storing transcripts in the US. Which resilience pattern fits? (Pick 2)",
    "options": [
      "Use a cross-Region inference profile that stays inside approved EU Regions and keep Guardrails attached",
      "Fail open to a US model endpoint and write transcripts to us-east-1 until eu-central-1 recovers",
      "Disable Guardrails during the impairment so any available model can answer lacking policy checks",
      "Queue each clinic question in S3 Glacier and reply the next business day after the Region recovers",
      "Keep Guardrails attached on the cross-Region inference profile used during the Regional impairment"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Cross-Region inference inside approved EU Regions preserves availability without breaking residency. Strongest distractor: \"Fail open to a US model endpoint and write transcripts to us-east-1 until eu-central-1 recovers\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-169",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
    "reviewed13": true,
    "type": "multi",
    "q": "A brokerage assistant calls Bedrock through Step Functions. When InvokeModel returns repeated 5xx errors, the workflow must stop retry storms, serve a cached FAQ answer, and page on-call. Cost of idle provisioned capacity is a concern overnight. Which TWO controls belong in that design? (Pick 2)",
    "options": [
      "Add a Step Functions circuit breaker that opens after consecutive Bedrock failures and routes to the cached FAQ path",
      "Retry InvokeModel in a tight loop with no backoff so the brokerage UI at no point shows a degraded state",
      "Emit a CloudWatch alarm when the breaker opens and keep overnight traffic on on-demand rather than idle provisioned units",
      "Delete the Guardrail during outages so fallback answers omit safety evaluation and finish faster",
      "Share one IAM user key across workers so retries serialize on a single credential during the incident"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "A circuit breaker plus alarm and overnight on-demand capacity contain retry storms without idle provisioned spend. Strongest distractor: \"Retry InvokeModel in a tight loop with no backoff so the brokerage UI at no point shows a degraded state\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-170",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html",
    "reviewed13": true,
    "q": "A public-sector help desk needs Bedrock answers to degrade gracefully when the preferred model is throttled. Users can accept a shorter reply from a smaller model in the same Region. Compliance still requires Guardrails on every path. What should the application do? (Pick 2)",
    "options": [
      "Catch ThrottlingException, invoke the smaller in-Region model with the same Guardrail, and label the reply as degraded",
      "Return HTTP 500 and drop the conversation whenever the preferred model is throttled during business hours",
      "Route throttled calls to an unguarded playground model so users still receive a long completion",
      "Cache the last successful answer for each user and replay it even when the question changed",
      "Keep the same Guardrail ID on the degraded smaller-model path used after ThrottlingException"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Graceful degradation keeps an in-Region smaller model and the same Guardrail when the preferred model throttles. Strongest distractor: \"Return HTTP 500 and drop the conversation whenever the preferred model is throttled during business hours\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-171",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html",
    "reviewed13": true,
    "q": "A Knowledge Base ingest job started embedding CSV exports that now contain blank policy IDs and truncated rows. Retrieval quality dropped and compliance wants failed files quarantined before embedding. Nightly volume is 40 GB. Which validation step should run FIRST? (Pick 2)",
    "options": [
      "Run AWS Glue Data Quality rules for required IDs and row completeness, then quarantine failing objects before the KB sync",
      "Embed each CSV immediately and rely on the generation model to ignore blank policy IDs at answer time",
      "Raise chunk size so truncated rows merge with neighboring files and omit a separate quality gate",
      "Disable the nightly sync until analysts manually open each CSV in a spreadsheet on a laptop",
      "Write Glue Data Quality results to CloudWatch so failed CSV objects stay out of the next KB sync"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Glue Data Quality can reject incomplete rows before embeddings are written. Strongest distractor: \"Embed each CSV immediately and rely on the generation model to ignore blank policy IDs at answer time\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-172",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/bda.html",
    "reviewed13": true,
    "q": "A manufacturer stores repair videos, scanned work orders, and parts tables that a Bedrock assistant must search. Text-only ingest drops torque values printed on forms. The pipeline must stay in us-east-2. Which processing design fits? (Pick 2)",
    "options": [
      "Use Bedrock Data Automation plus Transcribe for video audio, then normalize tables before Knowledge Base ingest",
      "Index filenames and ignore video, scans, and tables so the embedding job stays text-alone and cheaper",
      "Ask technicians to retype each work order into chat so multimodal source files at no point enter the pipeline",
      "Send raw video bytes to a text embedding model and hope torque values appear in the vector metadata",
      "Keep the multimodal pipeline in us-east-2 so extracted work-order text never leaves the Region"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Multimodal pipelines need Data Automation and transcription before retrieval can see form fields. Strongest distractor: \"Index filenames and ignore video, scans, and tables so the embedding job stays text-alone and cheaper\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-173",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/bda.html",
    "reviewed13": true,
    "type": "multi",
    "q": "A newsroom archives interview audio, photo captions, and rundown spreadsheets for a Bedrock research assistant. Editors need quotes from audio and figures from sheets, with failed files landing in a DLQ. Which TWO pipeline choices meet that mix? (Pick 2)",
    "options": [
      "Transcribe interview audio and run Bedrock Data Automation on photos before chunking the extracted text",
      "Embed the spreadsheet binary with a text model and omit parsers so column headers at no point need mapping",
      "Normalize rundown sheets to JSON records and send poison files to an SQS dead-letter queue for replay",
      "Drop audio and photos from the archive so the assistant answers from spreadsheet filenames alone",
      "Store raw media in the vector index lacking extraction so editors can download originals from retrieve hits"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Audio, images, and tables need specialized extraction plus a DLQ for failed objects. Strongest distractor: \"Embed the spreadsheet binary with a text model and omit parsers so column headers at no point need mapping\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-174",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "reviewed13": true,
    "q": "A support API currently sends Bedrock a single concatenated string with system text, chat history, and the new user turn. Multi-turn answers drift and tool calls fail schema checks. The team is moving to Converse. What request shape should they send? (Pick 2)",
    "options": [
      "A Converse messages array with role-tagged turns, a separate system field, and toolConfig for the ticket API",
      "The same concatenated string placed in one user message so history and tools stay inside free text",
      "An unordered JSON blob of prior answers with roles omitted so the model infers speakers from punctuation",
      "A CSV of chat turns uploaded to S3 that InvokeModel reads asynchronously for each interactive click",
      "Validate that each Converse message has a role and content block before the SDK call is sent"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Converse expects structured messages, system content, and toolConfig rather than a concatenated blob. Strongest distractor: \"The same concatenated string placed in one user message so history and tools stay inside free text\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-175",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "reviewed13": true,
    "type": "multi",
    "q": "Two microservices call different Bedrock models: one uses InvokeModel with a vendor-specific JSON body, the other uses Converse. Guardrails and streaming must behave the same, and invalid payloads should fail before the model call. Which TWO formatting rules help? (Pick 2)",
    "options": [
      "Standardize chat traffic on Converse message objects and validate required roles before the SDK call",
      "Keep vendor-specific InvokeModel bodies in each service and hope Guardrails rewrite malformed JSON",
      "Reject requests whose content blocks omit text or image types the target model does not accept",
      "Base64-encode the entire conversation into a single string field to avoid schema validation",
      "Let the mobile client assemble raw model JSON so the backend at no point inspects message roles"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Shared Converse formatting plus payload validation prevents model-specific JSON drift. Strongest distractor: \"Keep vendor-specific InvokeModel bodies in each service and hope Guardrails rewrite malformed JSON\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-176",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "reviewed13": true,
    "q": "A SageMaker endpoint hosting a fine-tuned summarizer expects a JSON object with inputs and parameters, while the Bedrock path uses Converse. The gateway must format each request for the chosen backend. Mis-formatted calls currently return 400s during canaries. What should the gateway do? (Pick 2)",
    "options": [
      "Map the internal chat object to Converse messages for Bedrock and to the SageMaker inputs schema for the endpoint",
      "Send the Converse payload unchanged to SageMaker because both services accept identical JSON bodies",
      "Strip parameters and send an empty body so each backend applies its own undocumented defaults",
      "Ask callers to POST two different payloads and pick whichever backend happens to return HTTP 200",
      "Reject canary requests whose payload does not match the selected Bedrock or SageMaker schema"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Each inference backend has its own request schema, so the gateway must translate. Strongest distractor: \"Send the Converse payload unchanged to SageMaker because both services accept identical JSON bodies\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-177",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html",
    "reviewed13": true,
    "q": "Inbound claim notes mix abbreviations, ALL CAPS shouting, and person names. The Bedrock summarizer hallucinates policy numbers when notes are messy. Legal wants names tagged before the prompt is built. Which preprocessing path improves input quality? (Pick 2)",
    "options": [
      "Normalize casing with a Lambda, extract entities with Amazon Comprehend, and pass cleaned text plus tags to Bedrock",
      "Send the raw note unchanged and raise temperature so the model paraphrases shouting into calmer prose",
      "Drop each note that contains a person name so the summarizer sees claims text with entities removed",
      "Translate notes to another language and back again as the quality step, leaving names untagged",
      "Store Comprehend entity tags with the cleaned claim note so legal can audit name handling"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Normalization plus Comprehend entities gives the model cleaner, tagged input. Strongest distractor: \"Send the raw note unchanged and raise temperature so the model paraphrases shouting into calmer prose\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-178",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html",
    "reviewed13": true,
    "type": "multi",
    "q": "A catalog team feeds Bedrock messy supplier descriptions with HTML leftovers and inconsistent units. Answers mix centimeters and inches. They can call Bedrock once to rewrite text before the main generation call. Which TWO input-quality steps help? (Pick 2)",
    "options": [
      "Use a Bedrock rewrite prompt to strip HTML and convert units to the catalog standard before answering",
      "Leave HTML and mixed units in place and ask the answer model to ignore markup when it feels confident",
      "Run a Lambda normalizer that maps unit synonyms and rejects descriptions that still contain script tags",
      "Increase max_tokens so leftover HTML is less likely to appear in the first sentence of the answer",
      "Store supplier HTML in the system prompt so the model memorizes tags during the session"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Rewrite plus deterministic normalization removes markup and unit drift before generation. Strongest distractor: \"Leave HTML and mixed units in place and ask the answer model to ignore markup when it feels confident\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-179",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html",
    "reviewed13": true,
    "q": "Contact-center transcripts include speaker labels, filler words, and account numbers. The Bedrock coach model scores agents poorly when fillers dominate the prompt. Supervisors still need account numbers replaced with tokens. What preprocessing should run? (Pick 2)",
    "options": [
      "Strip filler tokens, keep speaker labels, and replace account numbers with stable placeholders before InvokeModel",
      "Send raw transcripts and instruct the coach model to overlook fillers whenever the score would drop",
      "Delete speaker labels so the model cannot tell agent speech from customer speech during scoring",
      "Hash the entire transcript into one token so account numbers at no point appear as readable text",
      "Keep speaker labels after filler removal so coaching scores still separate agent and customer turns"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Cleaning fillers and tokenizing account numbers improves scoring while preserving speaker turns. Strongest distractor: \"Send raw transcripts and instruct the coach model to overlook fillers whenever the score would drop\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-180",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "sub": "1.4.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "reviewed13": true,
    "q": "A university wants a Bedrock tutor to search the LMS wiki, SharePoint syllabi, and an S3 archive of lecture PDFs. Faculty update the wiki hourly. Credentials for SharePoint must stay in Secrets Manager. Which integration approach fits? (Pick 2)",
    "options": [
      "Configure Knowledge Base data sources or crawlers for the wiki, SharePoint, and S3, with connector secrets in Secrets Manager",
      "Ask faculty to paste wiki pages into the chat because connectors cannot read internal knowledge stores",
      "Copy SharePoint passwords into the tutor prompt so the model can fetch syllabi during each question",
      "Index filenames from S3 and ignore the wiki until a custom crawler is rewritten next year",
      "Schedule hourly wiki sync so faculty edits reach the tutor Knowledge Base within the stated window"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Knowledge Bases can connect to S3 and supported enterprise sources while secrets stay in Secrets Manager. Strongest distractor: \"Ask faculty to paste wiki pages into the chat because connectors cannot read internal knowledge stores\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-181",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "sub": "1.4.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html",
    "reviewed13": true,
    "type": "multi",
    "q": "A legal ops team keeps playbooks in Confluence and executed contracts in S3. The Bedrock assistant must pick up Confluence edits within an hour and never store connector tokens in Lambda environment variables. Which TWO integration choices apply? (Pick 2)",
    "options": [
      "Add a Confluence data source plus an S3 data source on the Knowledge Base and schedule hourly sync",
      "Scrape Confluence with a laptop script that writes tokens into the Lambda environment for convenience",
      "Store the Confluence API token in Secrets Manager and grant the KB service role permission to read it",
      "Disable sync and rebuild the entire Knowledge Base by hand whenever a playbook title changes",
      "Publish Confluence pages to a public website so Bedrock can crawl them lacking authentication"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Managed data sources and Secrets Manager keep wiki and contract content current without embedding tokens in Lambda. Strongest distractor: \"Scrape Confluence with a laptop script that writes tokens into the Lambda environment for convenience\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-182",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html",
    "reviewed13": true,
    "q": "Analysts ask compound questions such as \"compare Q2 churn in EMEA versus last year and list the pricing memo.\" Single-shot retrieve returns one memo chunk and misses the churn table. Latency budget allows one extra Bedrock call. What query handling helps? (Pick 2)",
    "options": [
      "Decompose the question into churn and memo subqueries, retrieve each, then generate from the combined passages",
      "Raise numberOfResults to 200 so both the table and memo appear somewhere in an oversized prompt",
      "Disable retrieval and ask the model to recall last year of churn from parametric memory",
      "Rewrite each analyst question to a single keyword so compound requests at no point reach the retriever",
      "Pass the decomposed churn and memo passages together into the generation call within the latency budget"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Query decomposition retrieves evidence for each part of a compound question. Strongest distractor: \"Raise numberOfResults to 200 so both the table and memo appear somewhere in an oversized prompt\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-183",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html",
    "reviewed13": true,
    "type": "multi",
    "q": "A research assistant receives vague queries like \"that FDA letter from spring.\" Hybrid search alone returns unrelated warning letters. Product allows a Step Functions branch that can rewrite or split the query before retrieve. Which TWO query-handling steps fit? (Pick 2)",
    "options": [
      "Expand the query with Bedrock so season and agency aliases become explicit search terms",
      "Keep the vague string unchanged and lower the similarity threshold until any letter is returned",
      "Split multi-intent questions in Step Functions and retrieve separately for each decomposed clause",
      "Drop retrieval when queries are shorter than eight words and answer from the model alone",
      "Cache the first warning letter of the day and reuse it for each vague FDA question"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Query expansion and decomposition recover the intended letter without flooding retrieve. Strongest distractor: \"Keep the vague string unchanged and lower the similarity threshold until any letter is returned\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-184",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "reviewed13": true,
    "q": "A pharmacy chain needs every Bedrock counseling reply to stay in a pharmacist role, refuse dosing changes, and return a fixed JSON schema. Store apps currently paste ad-hoc instructions. Compliance reviews prompts monthly. What instruction framework should they adopt? (Pick 2)",
    "options": [
      "A Prompt Management template that sets the pharmacist role, refusal rules, and JSON output schema",
      "A one-line user message that asks the model to be helpful and invent a schema when stores request JSON",
      "Client-side instructions that each store manager edits in the browser before each counseling session",
      "An empty system prompt so the model can choose a role based on the customer greeting",
      "Attach a Guardrail that blocks dosing-change advice on the same counseling invocations"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "A governed template enforces role, refusals, and output shape across stores. Strongest distractor: \"A one-line user message that asks the model to be helpful and invent a schema when stores request JSON\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-185",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "reviewed13": true,
    "type": "multi",
    "q": "A bank wants Bedrock agents to keep a fiduciary tone, block guaranteed-return language, and emit fields a downstream ledger can parse. Prompt authors currently work in personal notebooks. Which TWO controls belong in the instruction framework? (Pick 2)",
    "options": [
      "Central role and refusal instructions in Prompt Management, referenced by version from the agent runtime",
      "A Guardrail denied topic for guaranteed investment returns, attached on every production invocation",
      "Notebook prompts copied into chat by each advisor so tone can vary with personal writing style",
      "A request that the model invent ledger fields when the schema is omitted from the template",
      "Temperature set to the maximum so fiduciary wording sounds more confident to retail clients"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Versioned role instructions plus a denied-topic Guardrail keep tone and prohibited claims consistent. Strongest distractor: \"Notebook prompts copied into chat by each advisor so tone can vary with personal writing style\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-186",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html",
    "reviewed13": true,
    "q": "An HR assistant must answer benefits questions in a neutral voice and refuse requests to rank employees. Teams keep appending conflicting instructions in the user turn. Which change BEST restores a stable instruction framework? (Pick 2)",
    "options": [
      "Put role, refusal, and ranking prohibitions in the system template and keep user turns limited to the question",
      "Allow each employee to override the system prompt so the assistant matches their preferred ranking style",
      "Remove the system prompt and rely on Guardrails alone to invent a neutral voice after generation",
      "Concatenate each historical instruction into the user turn so older rules remain visible to the model",
      "Reject user turns that try to override the system refusal on employee ranking requests"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Stable system instructions keep role and refusal rules out of mutable user turns. Strongest distractor: \"Allow each employee to override the system prompt so the assistant matches their preferred ranking style\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-187",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
    "reviewed13": true,
    "q": "A telecom bot often receives \"change my plan\" with no plan name. Guessing a plan caused billing tickets. Product wants a clarification turn, intent detection, and stored history for the next message. Sessions last up to a day. Which design fits? (Pick 2)",
    "options": [
      "Use Comprehend to detect missing slots, Step Functions to ask a clarifying question, and DynamoDB for session history",
      "Have the model invent the most popular plan whenever the user omits a plan name",
      "Drop conversation history after each turn so clarification answers cannot be tied to the original request",
      "Store session transcripts in the browser localStorage and trust the client to replay them on the next call",
      "Persist the clarification question and the user reply on the DynamoDB session for the next turn"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Intent detection, a clarification workflow, and server-side history prevent guessed plan changes. Strongest distractor: \"Have the model invent the most popular plan whenever the user omits a plan name\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-188",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "reviewed13": true,
    "type": "multi",
    "q": "A hotel concierge bot must remember loyalty tier across turns, ask for dates when they are missing, and survive Lambda timeouts. Peak is 200 concurrent chats. Which TWO context mechanisms belong in the design? (Pick 2)",
    "options": [
      "Persist session attributes such as loyalty tier in DynamoDB keyed by conversation ID",
      "Keep the entire multi-day history in Lambda memory so a timeout cannot lose the loyalty tier",
      "Use a Step Functions clarification state that asks for stay dates before calling availability APIs",
      "Ask the model to remember loyalty tier from the greeting and at no point write session state",
      "Write full transcripts to a public S3 website so guests can debug missing dates themselves"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Durable session state plus an explicit clarification step keeps multi-turn booking coherent. Strongest distractor: \"Keep the entire multi-day history in Lambda memory so a timeout cannot lose the loyalty tier\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-189",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
    "reviewed13": true,
    "q": "An IT service desk bot misroutes \"VPN is down\" versus \"reset my VPN password\" when users type short fragments. The team can add intent classification and a confirm step before opening tickets. Audit wants the chosen intent stored with the session. What should they implement? (Pick 2)",
    "options": [
      "Classify intent with Comprehend, confirm ambiguous intents in Step Functions, and save the confirmed intent on the DynamoDB session",
      "Open a ticket for each fragment and let technicians close duplicates after the user clarifies by email",
      "Ignore short fragments until the user writes a paragraph, even if the outage is already blocking work",
      "Store intents in the model prompt and hope later turns repeat the same wording lacking a session record",
      "Write the confirmed intent onto the service-desk session before a ticket is opened"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Intent classification, confirmation, and session storage reduce misrouted tickets. Strongest distractor: \"Open a ticket for each fragment and let technicians close duplicates after the user clarifies by email\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-190",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-deploy.html",
    "reviewed13": true,
    "q": "A prompt change for invoice extraction started dropping the tax field on 8 percent of PDFs. The team needs a regression gate before the new Prompt Management version is deployed. Nightly CI already runs unit tests. What QA step should they add? (Pick 2)",
    "options": [
      "Run a golden PDF set through the candidate prompt version and fail CI when tax-field recall drops",
      "Deploy the prompt version first and watch production invoices for a week before writing any tests",
      "Ask authors to eyeball three sample PDFs in the console and omit automated field checks",
      "Raise temperature on the extraction prompt so missing tax fields are less noticeable to reviewers",
      "Fail the pipeline when tax-field recall on the golden PDF set drops after a prompt version change"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Golden-set field checks catch prompt regressions before a version is deployed. Strongest distractor: \"Deploy the prompt version first and watch production invoices for a week before writing any tests\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-191",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
    "reviewed13": true,
    "type": "multi",
    "q": "Prompt authors ship weekly Bedrock template edits. Edge cases include empty attachments and mixed-language tickets. CloudWatch already stores invocation logs. Which TWO QA practices keep prompt quality from drifting? (Pick 2)",
    "options": [
      "A Step Functions suite that replays empty-attachment and mixed-language cases against each candidate version",
      "CloudWatch alarms when required JSON fields disappear from extraction outputs after a prompt deploy",
      "A rule that prompt authors self-certify quality in chat and omit replay of known edge cases",
      "Deleting invocation logs after each deploy so regressions cannot be compared with the prior version",
      "Promoting DRAFT prompts directly to production whenever the console preview looks fluent"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Edge-case replay plus field-drop alarms catch prompt regressions that fluent previews miss. Strongest distractor: \"A rule that prompt authors self-certify quality in chat and omit replay of known edge cases\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-192",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "reviewed13": true,
    "q": "A marketing prompt started producing claims the legal team had banned last quarter. There is no automated check that the new version still refuses those claims. Launch is in two days. What prompt QA gate is MOST appropriate? (Pick 2)",
    "options": [
      "Evaluate the candidate prompt on a banned-claim set and block deploy if refusal rate falls below the legal threshold",
      "Launch on schedule and collect social-media complaints as the first signal that banned claims returned",
      "Ask the copywriter to read five outputs aloud and approve the version if the tone feels on brand",
      "Remove refusal instructions so the model writes freely and legal reviews ads after they publish",
      "Store the banned-claim evaluation score with the prompt version that legal will approve"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "A banned-claim evaluation set is the gate that proves refusals still hold. Strongest distractor: \"Launch on schedule and collect social-media complaints as the first signal that banned claims returned\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-193",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html",
    "reviewed13": true,
    "q": "A Bedrock underwriting assistant jumps to a decision without showing intermediate risk factors. Reviewers need chain-of-thought notes plus a strict JSON decision object. Current prompts are a single sentence. What prompt improvement fits? (Pick 2)",
    "options": [
      "Add structured inputs, a chain-of-thought section for risk factors, and a JSON schema for the decision object",
      "Keep the one-sentence prompt and raise temperature so reviewers see more varied decision wording",
      "Ask the model to hide intermediate factors because reviewers found long answers harder to skim",
      "Move all instructions into the user turn so underwriters can delete the JSON schema when busy",
      "Validate the underwriting JSON object against the schema before reviewers see the decision"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Structured inputs, explicit reasoning, and a JSON schema make underwriting outputs reviewable. Strongest distractor: \"Keep the one-sentence prompt and raise temperature so reviewers see more varied decision wording\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-194",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html",
    "reviewed13": true,
    "type": "multi",
    "q": "Support leads rate Bedrock answers weekly and want those ratings to improve the next prompt version. Outputs must stay in a three-bullet format. Which TWO iterative prompt practices help? (Pick 2)",
    "options": [
      "Feed low-rated examples back into the template as counter-examples and keep the three-bullet output spec",
      "Drop the output format so the model can write essays whenever a rating was low the previous week",
      "Track rating trends in CloudWatch and open a prompt revision when the weekly score falls",
      "Ignore ratings and rewrite the prompt from scratch each Monday lacking looking at failed answers",
      "Increase max_tokens after each low rating so longer answers hide missing troubleshooting steps"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Feedback loops plus a stable output spec turn ratings into controlled prompt revisions. Strongest distractor: \"Drop the output format so the model can write essays whenever a rating was low the previous week\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-195",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "reviewed13": true,
    "q": "A warranty flow must classify the claim, retrieve the matching manual, then either draft a repair or escalate to a human. Today those steps are copied into three Lambdas. Product wants a visual chain with a confidence branch. Which Bedrock feature fits?",
    "options": [
      "A Prompt Flow with classifier, Knowledge Base, and condition nodes that branch on confidence",
      "A single InvokeModel call that is asked to classify, retrieve, and escalate lacking orchestration",
      "Three independent chat widgets that agents paste between by hand during each warranty claim",
      "An S3 event that emails the PDF to a supervisor and skips retrieval plus model drafting"
    ],
    "correct": 0,
    "explain": "Prompt Flows express sequential prompts, retrieval, and confidence branches without copied Lambda glue. Strongest distractor: \"A single InvokeModel call that is asked to classify, retrieve, and escalate lacking orchestration\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-196",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "reviewed13": true,
    "q": "A retailer must choose among RAG over policy PDFs, a fine-tuned model, and an agent that calls inventory APIs. Latency SLO is two seconds, and inventory changes hourly. Fine-tuning would freeze yesterday of stock. Which architecture choice BEST matches the constraints?",
    "options": [
      "Use RAG for policy PDFs and an agent tool for live inventory, reserving fine-tuning for stable tone",
      "Fine-tune nightly on inventory CSVs and omit APIs so answers at no point depend on tool latency This shortcut is insufficient for regulated production workloads described above.",
      "Paste the full inventory database into each prompt and disable retrieval to simplify the design",
      "Build three unrelated prototypes and ship whichever demo looks fluent in a stakeholder meeting"
    ],
    "correct": 0,
    "explain": "Hourly inventory needs a live tool, while policies fit RAG; fine-tuning cannot track hourly stock. Strongest distractor: \"Fine-tune nightly on inventory CSVs and omit APIs so answers at no point depend on tool latency This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-197",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html",
    "reviewed13": true,
    "q": "A captioning product compared three Bedrock models on WER, cost per minute, and maximum audio length. One model wins quality but exceeds the cost cap. Leadership wants the choice documented against those benchmarks. What should architects record?",
    "options": [
      "Select the model that meets WER and audio-length needs while staying inside the cost cap, and store the benchmark table",
      "Pick the model with the best public demo video even if audio-length limits fail the product requirement This shortcut is insufficient for regulated production workloads described above.",
      "Choose randomly each morning so no model vendor can claim preferential treatment in marketing",
      "Ignore cost and WER and standardize on the newest model ID announced in the console this week"
    ],
    "correct": 0,
    "explain": "Model selection should follow measured capability, limits, and cost, with the benchmark retained. Strongest distractor: \"Pick the model with the best public demo video even if audio-length limits fail the product requirement This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-198",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html",
    "reviewed13": true,
    "type": "multi",
    "q": "A hospital fine-tuned a Bedrock model on de-identified notes. They need versioned deploy, a rollback if hallucination rates rise, and a path to retire the prior custom model. Which TWO lifecycle controls apply? (Pick 2)",
    "options": [
      "Register each custom model version, route traffic by alias, and keep the previous version ready for rollback",
      "Overwrite the production custom model in place so rollback artifacts at no point accumulate in the account",
      "Define a retirement date for the prior custom model after the new version passes the hallucination gate",
      "Delete evaluation results after deploy so a rollback cannot be justified by older hallucination metrics",
      "Share the training bucket publicly so clinicians can download weights onto clinic laptops"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Versioned custom models, rollback, and planned retirement are the lifecycle controls the hospital needs. Strongest distractor: \"Overwrite the production custom model in place so rollback artifacts at no point accumulate in the account\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-199",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html",
    "reviewed13": true,
    "q": "SageMaker Data Wrangler profiles show 12 percent of training rows for a Bedrock customization job have empty labels. Starting the job would waste a day of GPU time. Data science wants a gate before the S3 training prefix is marked ready. What should they add?",
    "options": [
      "A Data Wrangler or Glue quality check that blocks the training prefix until empty-label rows are repaired",
      "Start the customization job anyway and drop empty-label rows after the model has already trained This shortcut is insufficient for regulated production workloads described above.",
      "Duplicate labeled rows until the empty-label percentage falls below the dashboard threshold",
      "Move unlabeled rows into the validation split so training metrics ignore the quality problem"
    ],
    "correct": 0,
    "explain": "A quality gate before training prevents wasted customization jobs on unlabeled rows. Strongest distractor: \"Start the customization job anyway and drop empty-label rows after the model has already trained This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-200",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.2",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/bda.html",
    "reviewed13": true,
    "q": "Field photos of equipment nameplates must become searchable text for a Bedrock assistant. OCR errors on serial numbers caused wrong parts orders. The team can add a human review queue for low-confidence OCR. Which pipeline is appropriate?",
    "options": [
      "Run Data Automation or Textract on nameplates, send low-confidence serials to review, then ingest approved text",
      "Embed the JPEG bytes directly and ask the chat model to read serial numbers from the image each time This shortcut is insufficient for regulated production workloads described above.",
      "Accept each OCR string, including low-confidence serials, so the review queue at no point delays ingest",
      "Discard photos and require technicians to type serials into chat during each troubleshooting session"
    ],
    "correct": 0,
    "explain": "OCR plus a low-confidence review queue reduces serial-number mistakes before retrieval. Strongest distractor: \"Embed the JPEG bytes directly and ask the chat model to read serial numbers from the image each time This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-201",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html",
    "reviewed13": true,
    "q": "A catalog Knowledge Base can choose Titan Text Embeddings V2 at 256, 512, or 1024 dimensions. Finance wants lower vector storage, but recall on long technical queries must stay within two points of the current 1024-dimension index. What should the team do?",
    "options": [
      "Benchmark 256 and 512 dimensions on the labeled technical query set and keep the smallest index that holds recall",
      "Switch to 256 dimensions in production immediately and measure recall after customers report retrieval gaps This shortcut is insufficient for regulated production workloads described above.",
      "Keep 1024 dimensions and delete half the catalog so storage falls lacking a retrieval evaluation",
      "Mix dimensions in one index so some chunks use 256 and others use 1024 lacking re-embedding queries"
    ],
    "correct": 0,
    "explain": "Embedding dimension is a measured tradeoff; labeled recall tests decide whether a smaller index is safe. Strongest distractor: \"Switch to 256 dimensions in production immediately and measure recall after customers report retrieval gaps This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-202",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html",
    "reviewed13": true,
    "q": "Several Bedrock agents need the same contract-search retriever. Today each agent copies retrieve code. Platform wants one MCP tool that returns passages, with IAM on the caller. Latency budget is 300 ms for retrieve. Which access pattern fits?",
    "options": [
      "Expose Knowledge Base retrieve as an MCP tool behind AgentCore Gateway so agents call one authenticated search tool",
      "Paste retrieve snippets into each agent instruction and let the model invent passage IDs when search fails This shortcut is insufficient for regulated production workloads described above.",
      "Give each agent a database password in the prompt so they can query vectors lacking a shared tool",
      "Have agents download the full contract bucket on each turn and grep locally inside the model context"
    ],
    "correct": 0,
    "explain": "A shared MCP retrieve tool gives agents one authenticated search path. Strongest distractor: \"Paste retrieve snippets into each agent instruction and let the model invent passage IDs when search fails This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-203",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.6",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html",
    "reviewed13": true,
    "type": "multi",
    "q": "An AgentCore runtime must call a private retrieve API and a pricing API as tools. Security wants function schemas, timeouts, and no long-lived keys in the agent prompt. Which TWO integration choices apply? (Pick 2)",
    "options": [
      "Register retrieve and pricing as MCP tools with JSON schemas and IAM roles on the gateway",
      "Embed static API keys in the agent system prompt so tools work even when roles expire",
      "Set tool timeouts and return a structured error the agent can cite when retrieve exceeds 300 ms",
      "Allow the model to invent tool names at runtime so schemas at no point need to be published",
      "Disable tool results and ask the model to recall contract passages from training data"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Schema-backed MCP tools with timeouts and IAM keep retrieval callable without prompt secrets. Strongest distractor: \"Embed static API keys in the agent system prompt so tools work even when roles expire\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-204",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "reviewed13": true,
    "q": "Auditors found production prompts edited in three Lambda environment variables with no history. The bank wants parameterized templates, approval before a version is deployed, and CloudTrail on prompt API calls. What should platform enable?",
    "options": [
      "Bedrock Prompt Management versions with IAM-gated deploy, plus CloudTrail on prompt management APIs",
      "A shared spreadsheet of prompt text that developers paste into Lambda during each release window This shortcut is insufficient for regulated production workloads described above.",
      "Git commits of prompt strings with no approval step and no record of who invoked the prompt APIs",
      "Hard-coded prompts in mobile apps so store releases become the version history auditors requested"
    ],
    "correct": 0,
    "explain": "Prompt Management versions, IAM deploy gates, and CloudTrail give the missing history and approval trail. Strongest distractor: \"A shared spreadsheet of prompt text that developers paste into Lambda during each release window This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-205",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "reviewed13": true,
    "q": "A batch summarizer sends Bedrock a raw email including headers. The model sometimes treats Received headers as the customer question. The team can strip headers and wrap the body in a Converse user message. What formatting change should they make?",
    "options": [
      "Strip transport headers and send the email body as a Converse user message with a summarizer system prompt",
      "Leave headers in place and ask the model to guess which lines are the customer question This shortcut is insufficient for regulated production workloads described above.",
      "Base64 the entire raw email into the system prompt so headers become hidden from the user turn",
      "Send one InvokeModel call per header line and concatenate the partial summaries afterward"
    ],
    "correct": 0,
    "explain": "Removing transport headers and using a Converse user message keeps the model focused on the email body. Strongest distractor: \"Leave headers in place and ask the model to guess which lines are the customer question This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-206",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models.html",
    "reviewed13": true,
    "q": "A domain LoRA adapter trained in SageMaker must be deployed beside a Bedrock base model. The team needs registry versions, a canary, and rollback if toxicity rises. Bedrock custom-model import is not approved yet. Which deployment path fits?",
    "options": [
      "Register the LoRA artifact in SageMaker Model Registry, canary a real-time endpoint, and roll back on the toxicity alarm",
      "Copy adapter weights onto a laptop and serve them from a developer workstation during the canary week This shortcut is insufficient for regulated production workloads described above.",
      "Replace the Bedrock base model in production with the untested adapter and omit the registry version",
      "Publish adapter weights to a public bucket so clients download them and run inference offline"
    ],
    "correct": 0,
    "explain": "SageMaker registry, canary, and rollback cover adapter lifecycle when Bedrock import is not approved. Strongest distractor: \"Copy adapter weights onto a laptop and serve them from a developer workstation during the canary week This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-207",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html",
    "reviewed13": true,
    "q": "A field-service agent on AgentCore must remember the last confirmed asset ID across a 40-minute session, including after the runtime scales to zero. Today memory lives in the Lambda process and disappears. Which state design fits?",
    "options": [
      "Store session memory in AgentCore Memory keyed by session ID and reload it when the runtime resumes",
      "Keep the asset ID in process memory and ask the technician to repeat it after each cold start",
      "Write the asset ID into the model prompt history and hope the next turn still contains that sentence",
      "Persist sessions in the technician browser and trust the mobile app to replay them after sleep"
    ],
    "correct": 0,
    "explain": "AgentCore Memory keeps session state across runtime scale-to-zero. Strongest distractor: \"Keep the asset ID in process memory and ask the technician to repeat it after each cold start\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-208",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html",
    "reviewed13": true,
    "q": "A claims pipeline uses a small Bedrock model to classify intent and a larger model to draft letters. Today every claim hits the large model. Cost is over budget, but letter quality cannot drop. Which coordination pattern fits?",
    "options": [
      "Route classification to the small model and send letter drafting to the large model with a shared claim ID",
      "Send each claim to the large model twice and average the letters to hide classification mistakes This shortcut is insufficient for regulated production workloads described above.",
      "Use the small model for letters and the large model for classification to invert the current cost mix",
      "Disable the classifier and let adjusters paste the intent into the large-model prompt by hand"
    ],
    "correct": 0,
    "explain": "Specialized models should handle the task they are sized for, coordinated by claim ID. Strongest distractor: \"Send each claim to the large model twice and average the letters to hide classification mistakes This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-209",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
    "reviewed13": true,
    "type": "multi",
    "q": "A research agent can call a summarizer model, a citation model, and a calculator tool. Product wants an ensemble vote on numeric answers and a fallback if the citation model times out. Which TWO coordination choices apply? (Pick 2)",
    "options": [
      "Aggregate numeric answers from the summarizer and calculator, and fall back when the citation model times out",
      "Let the slowest model block the ensemble until it returns, even after the citation timeout budget",
      "Record which model produced each field so reviewers can see disagreement before publishing",
      "Drop the calculator and ask the summarizer to invent figures when tools are inconvenient",
      "Run all three models with identical prompts and discard any answer that includes a citation"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Ensembles need explicit aggregation, timeout fallback, and provenance of each field. Strongest distractor: \"Let the slowest model block the ensemble until it returns, even after the citation timeout budget\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-210",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html",
    "reviewed13": true,
    "q": "A multilingual help desk routes Japanese tickets to one Bedrock model and English tickets to another. Mis-routed tickets doubled refund errors. The router currently uses the browser locale, which travelers change. What routing signal should replace locale?",
    "options": [
      "Detect ticket language in the application and route to the model evaluated for that language",
      "Keep browser locale as the router because travelers rarely change language settings This shortcut is insufficient for regulated production workloads described above.",
      "Send each ticket to both models and concatenate answers even when languages differ",
      "Ask the English model to answer Japanese tickets after translating with a public website"
    ],
    "correct": 0,
    "explain": "Language detection on the ticket is a better router than a mutable browser locale. Strongest distractor: \"Keep browser locale as the router because travelers rarely change language settings This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-211",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
    "reviewed13": true,
    "q": "A lending agent can draft adverse-action letters but regulations require a human to approve the letter before it is sent. Today the agent emails customers directly. SLA is four business hours. Which human-review design fits?",
    "options": [
      "Pause the Step Functions workflow on a human approval task and send the letter after an underwriter approves",
      "Let the agent email the letter immediately and ask underwriters to retract mistakes the next day This shortcut is insufficient for regulated production workloads described above.",
      "omit human review when the model confidence score is above 0.5 so the four-hour SLA is easier",
      "Store drafts in a public bucket and wait for customers to comment before underwriters look"
    ],
    "correct": 0,
    "explain": "Regulated letters need a workflow pause for human approval before send. Strongest distractor: \"Let the agent email the letter immediately and ask underwriters to retract mistakes the next day This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-212",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
    "reviewed13": true,
    "type": "multi",
    "q": "A clinical coding agent proposes ICD codes. Coders must accept, edit, or reject each proposal, and rejected codes must not reach the billing system. Peak is 80 charts per hour. Which TWO human-augmentation controls belong? (Pick 2)",
    "options": [
      "Queue proposals for coder review and write to billing after an explicit accept or edit action",
      "Auto-post high-confidence codes and sample 1 percent later because coder time is expensive",
      "Capture coder edits as feedback events tied to the chart ID for later prompt or model review",
      "Hide rejected codes in the UI but still send them to billing to avoid empty claim lines",
      "Let the agent email charts to a shared inbox with no task token or timeout"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Human review before billing plus captured edits keeps the coder in the loop. Strongest distractor: \"Auto-post high-confidence codes and sample 1 percent later because coder time is expensive\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-213",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
    "reviewed13": true,
    "q": "A contract agent redlines clauses, but counsel must approve any change to indemnity language. The current bot writes redlines into the CLM overnight with no reviewer. Audit found three unapproved indemnity edits. What control closes that gap?",
    "options": [
      "Insert a counsel approval task for indemnity diffs and block CLM write-back until that task succeeds",
      "Allow overnight write-back and rely on counsel to notice indemnity edits during weekly sampling This shortcut is insufficient for regulated production workloads described above.",
      "Remove indemnity clauses from the agent so counsel at no point sees those diffs in the review queue",
      "Auto-approve redlines when the model cites a playbook paragraph, even for indemnity language"
    ],
    "correct": 0,
    "explain": "Indemnity changes need an explicit counsel gate before CLM write-back. Strongest distractor: \"Allow overnight write-back and rely on counsel to notice indemnity edits during weekly sampling This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-214",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.7",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html",
    "reviewed13": true,
    "q": "A lightweight unit-conversion tool is called by several AgentCore agents. Traffic is bursty and the tool is stateless. Platform prefers Lambda over a always-on cluster. Which MCP hosting choice fits?",
    "options": [
      "Run a stateless MCP server on Lambda and register it with AgentCore Gateway for the agents",
      "Host the converter on a developer laptop and tunnel it to production agents during business hours",
      "Embed conversion tables in each agent prompt so no MCP server is required at runtime",
      "Start an ECS service with one task and no autoscaling, then pin agents to that single task IP"
    ],
    "correct": 0,
    "explain": "Stateless lightweight tools fit a Lambda MCP server behind the gateway. Strongest distractor: \"Host the converter on a developer laptop and tunnel it to production agents during business hours\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-215",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.7",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html",
    "reviewed13": true,
    "type": "multi",
    "q": "A document-intelligence MCP server needs GPU OCR, keeps warm model weights, and serves many AgentCore agents. Cold starts on Lambda exceeded the 8-second tool timeout. Which TWO hosting and client choices fit? (Pick 2)",
    "options": [
      "Run the MCP server on Amazon ECS so model weights stay warm across tool calls",
      "Keep the GPU OCR server on Lambda and raise the agent timeout to several minutes for each tool",
      "Use an MCP client library in the agent runtime so tool discovery and calls stay consistent",
      "Have each agent SSH to the OCR host and run shell commands with a shared password",
      "Return raw GPU memory dumps as tool results so agents can parse OCR themselves"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Warm ECS hosting plus a standard MCP client fits heavy OCR tools. Strongest distractor: \"Keep the GPU OCR server on Lambda and raise the agent timeout to several minutes for each tool\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-216",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.7",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html",
    "reviewed13": true,
    "q": "Security wants every MCP tool call from AgentCore agents to present a short-lived identity, and unused tools must not be reachable. Today agents share one API key. What gateway control should platform add?",
    "options": [
      "Put AgentCore Gateway in front of MCP servers with IAM auth and an allow-list of registered tools",
      "Rotate the shared API key yearly and continue embedding it in each agent prompt This shortcut is insufficient for regulated production workloads described above.",
      "Expose MCP servers on a public URL so agents can discover tools lacking a gateway",
      "Disable tool authentication in nonprod and copy that setting to production for parity"
    ],
    "correct": 0,
    "explain": "A gateway with IAM and an allow-list replaces shared prompt keys. Strongest distractor: \"Rotate the shared API key yearly and continue embedding it in each agent prompt This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-217",
    "mode": "exam",
    "topic": "Model deployment",
    "obj": "2.2",
    "sub": "2.2.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html",
    "reviewed13": true,
    "q": "A team hosts an open-weight model on ECS because Bedrock does not offer that checkpoint. GPU memory spikes when context exceeds 8k tokens, and tasks restart. They need a deployment pattern sized for LLM memory, not a tiny CPU service. What should they change?",
    "options": [
      "Right-size GPU tasks for the context window, load weights once, and set token limits that match GPU memory",
      "Move the model to the smallest Fargate CPU task and page weights from S3 on each token This shortcut is insufficient for regulated production workloads described above.",
      "Run one request per container start so GPU memory at no point needs to hold the full checkpoint",
      "Disable context and send each token as a separate process to avoid GPU allocation"
    ],
    "correct": 0,
    "explain": "Self-hosted LLMs need GPU memory sized for weights plus context, with token limits that match. Strongest distractor: \"Move the model to the smallest Fargate CPU task and page weights from S3 on each token This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-218",
    "mode": "exam",
    "topic": "Model deployment",
    "obj": "2.2",
    "sub": "2.2.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html",
    "reviewed13": true,
    "q": "A FAQ bot sends simple hours-and-location questions to a large Bedrock model. Cost and latency are high, while a smaller model already answers those FAQs accurately. Complex troubleshooting still needs the large model. Which deployment approach fits?",
    "options": [
      "Cascade: send FAQ intents to the smaller model and escalate unresolved troubleshooting to the large model",
      "Keep each question on the large model so routing logic at no point has to inspect the user intent This shortcut is insufficient for regulated production workloads described above.",
      "Replace the large model everywhere, including troubleshooting, to minimize the monthly invoice",
      "Ask users to choose the model in a dropdown and bill them extra when they pick the large one"
    ],
    "correct": 0,
    "explain": "Model cascading uses a smaller model for routine FAQs and reserves the large model for hard cases. Strongest distractor: \"Keep each question on the large model so routing logic at no point has to inspect the user intent This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-219",
    "mode": "exam",
    "topic": "Model deployment",
    "obj": "2.2",
    "sub": "2.2.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html",
    "reviewed13": true,
    "type": "multi",
    "q": "An internal copilot handles password-reset FAQs and rare architecture reviews. Finance wants lower average cost without hurting review quality. Which TWO cascading tactics help? (Pick 2)",
    "options": [
      "Classify FAQ versus architecture intent and invoke the smaller model for FAQ traffic",
      "Send architecture reviews to the larger model when the FAQ model returns low confidence",
      "Force architecture reviews through the FAQ model so the large model can be retired this month",
      "Randomly pick a model per request so neither model shows a stable latency profile",
      "Cache architecture reviews for 30 days and replay them for unrelated FAQ questions"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Intent routing plus confidence-based escalation is a practical cascade. Strongest distractor: \"Force architecture reviews through the FAQ model so the large model can be retired this month\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-220",
    "mode": "exam",
    "topic": "Model deployment",
    "obj": "2.2",
    "sub": "2.2.3",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html",
    "reviewed13": true,
    "q": "A retailer uses one large Bedrock model for product-title cleanup, a task a smaller model already completes with equal BLEU. Title cleanup is 70 percent of tokens. Which optimization should they apply FIRST?",
    "options": [
      "Move title cleanup to the smaller model and keep the large model for tasks that still need it",
      "Keep title cleanup on the large model and shorten product titles so fewer tokens are billed This shortcut is insufficient for regulated production workloads described above.",
      "Run title cleanup twice on the large model and keep the longer of the two outputs",
      "Disable title cleanup until a custom training job can replace both models"
    ],
    "correct": 0,
    "explain": "A smaller model that matches quality on a high-volume task is the cost-effective deployment choice. Strongest distractor: \"Keep title cleanup on the large model and shorten product titles so fewer tokens are billed This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-221",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "sub": "2.3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
    "reviewed13": true,
    "q": "A CRM must call a Bedrock summarizer when a case closes. The CRM can emit EventBridge events. The summarizer should not poll the CRM database. IAM already allows the consumer Lambda to invoke Bedrock. Which integration fits?",
    "options": [
      "Subscribe a Lambda to the case-closed EventBridge event and invoke Bedrock with the case payload",
      "Have the CRM write cases to a public S3 website and scrape HTML from the summarizer host This shortcut is insufficient for regulated production workloads described above.",
      "Open a database user for the model so Bedrock can SELECT new cases lacking an event bus",
      "Ask agents to copy closed-case text into a chat window whenever they remember to do so"
    ],
    "correct": 0,
    "explain": "EventBridge plus Lambda is a loose-coupled way to invoke Bedrock when a case closes. Strongest distractor: \"Have the CRM write cases to a public S3 website and scrape HTML from the summarizer host This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-222",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "sub": "2.3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "reviewed13": true,
    "type": "multi",
    "q": "A SaaS vendor sends webhook events when tickets update. The GenAI microservice must authenticate the webhook, summarize the ticket with Bedrock, and write the summary back through the vendor API. Which TWO pieces belong? (Pick 2)",
    "options": [
      "An API Gateway or Lambda webhook handler that verifies the vendor signature before any Bedrock call",
      "A public unsigned URL that accepts any POST and forwards the body to InvokeModel",
      "A scoped IAM role on the worker that invokes Bedrock and calls the vendor API with stored secrets",
      "A browser script that receives webhooks and holds the vendor API token in localStorage",
      "A nightly full-table scan of the vendor database as a substitute for webhook delivery"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Authenticated webhooks and a scoped worker role integrate Bedrock with the SaaS API. Strongest distractor: \"A public unsigned URL that accepts any POST and forwards the body to InvokeModel\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-223",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "sub": "2.3.2",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "reviewed13": true,
    "q": "Mobile clients should not call Bedrock directly. The company already runs API Gateway microservices with Cognito authorizers. Chat latency SLO is two seconds. Which integration pattern should the mobile team use?",
    "options": [
      "Call an API Gateway microservice that authorizes the user and invokes Bedrock from a backend role",
      "Embed a Bedrock API key in the mobile binary and invoke the model from the device This shortcut is insufficient for regulated production workloads described above.",
      "Have the phone open a bastion SSH session and run the AWS CLI for each chat turn",
      "Upload chat text to a public queue and poll a spreadsheet for the model reply"
    ],
    "correct": 0,
    "explain": "Mobile apps should call an authorized backend microservice that holds Bedrock permissions. Strongest distractor: \"Embed a Bedrock API key in the mobile binary and invoke the model from the device This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-224",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "sub": "2.3.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-enforcements.html",
    "reviewed13": true,
    "type": "multi",
    "q": "Twelve product teams will consume Bedrock through one platform account. Security wants CI/CD for prompt and Guardrail changes, a central gateway, and rollback if eval scores drop. Which THREE platform controls belong? (Select THREE.)",
    "options": [
      "A CodePipeline that deploys prompt and Guardrail versions after automated evaluation gates",
      "A central GenAI gateway that enforces auth, quotas, and Guardrail IDs for every product team",
      "Automatic rollback to the prior prompt version when the evaluation gate fails in staging",
      "Direct console edits in production by each team so CI does not slow emergency prompt fixes",
      "Shared root access keys in the gateway so product teams can bypass IAM during incidents",
      "A rule that failed eval jobs still promote because rollback would delay marketing launches"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "explain": "CI/CD gates, a central gateway, and rollback are the enterprise consumption controls. Strongest distractor: \"Direct console edits in production by each team so CI does not slow emergency prompt fixes\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-225",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "sub": "2.4.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "reviewed13": true,
    "q": "A checkout assistant sees intermittent Bedrock 429s during flash sales. The SDK retries immediately, which worsens throttling. X-Ray traces stop at API Gateway. What resilience change should engineers make FIRST?",
    "options": [
      "Enable SDK exponential backoff with jitter, add Gateway throttling, and trace Bedrock calls in X-Ray",
      "Retry 429s in a tight loop from the browser so shoppers at no point see a delay message This shortcut is insufficient for regulated production workloads described above.",
      "Disable retries and fail checkout whenever Bedrock returns any 429 during the sale",
      "Move the assistant to a single-threaded worker so concurrent InvokeModel calls cannot occur"
    ],
    "correct": 0,
    "explain": "Backoff, gateway throttles, and traces are the standard resilience controls for Bedrock 429s. Strongest distractor: \"Retry 429s in a tight loop from the browser so shoppers at no point see a delay message This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-226",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "sub": "2.4.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "reviewed13": true,
    "type": "multi",
    "q": "A multi-account Bedrock client must survive Regional blips, keep a fallback model, and show which hop failed. Today errors are swallowed and the UI spins. Which TWO resilience features should the client add? (Pick 2)",
    "options": [
      "Retry transient Bedrock errors with exponential backoff and a capped attempt count",
      "Fall back to the secondary model or a cached answer when the primary model stays unavailable",
      "Swallow SDK errors and return an empty 200 so the UI spinner eventually times out",
      "Retry ValidationException payloads unchanged because those errors are usually transient",
      "Log stack traces to the browser console and omit correlation IDs from server logs"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Capped backoff plus a fallback path keeps the client resilient and diagnosable. Strongest distractor: \"Swallow SDK errors and return an empty 200 so the UI spinner eventually times out\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-227",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "sub": "2.4.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html",
    "reviewed13": true,
    "q": "API Gateway in front of Bedrock returns 429 to mobile clients while Bedrock itself still has quota. Gateway burst limits were copied from a REST CRUD API. Chat sessions open many short requests. What should architects change?",
    "options": [
      "Raise Gateway burst and rate limits for the chat route and keep client backoff for remaining 429s",
      "Remove Gateway throttling entirely so mobile clients can stampede Bedrock during launches This shortcut is insufficient for regulated production workloads described above.",
      "Lower Bedrock quotas to match the CRUD burst limit and accept more client failures",
      "Cache POST chat requests at CloudFront so retries at no point reach Gateway or Bedrock"
    ],
    "correct": 0,
    "explain": "Chat routes need Gateway limits sized for session traffic, plus client backoff. Strongest distractor: \"Remove Gateway throttling entirely so mobile clients can stampede Bedrock during launches This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-228",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "sub": "2.4.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
    "reviewed13": true,
    "q": "A document API receives invoices, contracts, and photos. Each type has a preferred Bedrock model. Today every request uses the invoice model, so contract answers are weak. Routing must stay in application code for now. What static routing design fits?",
    "options": [
      "Inspect document type in the API and invoke the model configured for invoices, contracts, or photos",
      "Keep the invoice model for each type and add a sentence asking it to pretend to be a contract expert",
      "Round-robin the three models so each type eventually hits a capable model by chance",
      "Let end users paste a model ID into the upload form and hope they know the mapping"
    ],
    "correct": 0,
    "explain": "Static routing by document type sends each request to the model chosen for that type. Strongest distractor: \"Keep the invoice model for each type and add a sentence asking it to pretend to be a contract expert\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-229",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "sub": "2.4.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
    "reviewed13": true,
    "type": "multi",
    "q": "A Step Functions router can send short FAQs to a small model and long policy questions to a large model. Metrics show FAQ latency SLO misses when the large model is busy. Which TWO dynamic routing rules help? (Pick 2)",
    "options": [
      "Branch on question length and intent so FAQs stay on the small model during large-model congestion",
      "Send each request to the large model when CloudWatch shows any Bedrock throttle, including FAQs",
      "Use recent p95 latency per model as a signal to shift overflow FAQ traffic to the small model",
      "Route by customer last name so routing stays independent of question type or model load",
      "Disable metrics and keep a single model so the state machine at no point needs a choice state"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Content-based branching plus latency signals keep FAQs off a congested large model. Strongest distractor: \"Send each request to the large model when CloudWatch shows any Bedrock throttle, including FAQs\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-230",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "sub": "2.4.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html",
    "reviewed13": true,
    "q": "API Gateway can transform requests before they reach a Lambda router. Product wants image questions to use a multimodal Bedrock model and text questions to use a text model, without mobile app changes. Which routing approach fits?",
    "options": [
      "Have Gateway or the Lambda router inspect content type and select the multimodal or text model ID",
      "Require the mobile app to ship a new model ID field and reject requests from older app versions This shortcut is insufficient for regulated production workloads described above.",
      "Send image bytes to the text model and hope it describes the picture from the filename",
      "Store both model IDs in the user profile and let each shopper pick a model at login"
    ],
    "correct": 0,
    "explain": "Server-side routing by content type keeps mobile clients unchanged. Strongest distractor: \"Require the mobile app to ship a new model ID field and reject requests from older app versions This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-231",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/bda.html",
    "reviewed13": true,
    "q": "A CRM team wants Bedrock to draft follow-up emails from case notes, and operations wants scanned contracts turned into structured fields. Both must write back to Salesforce with an audit ID. Which integration pattern fits?",
    "options": [
      "Use Lambda to call Bedrock for email drafts and Bedrock Data Automation for contract fields, then write Salesforce with the audit ID",
      "Ask agents to paste model output into Salesforce by hand so no integration identity is required This shortcut is insufficient for regulated production workloads described above.",
      "Give Salesforce a Bedrock API key and let CRM users invoke models from formula fields",
      "Store drafts in personal email and omit Salesforce write-back until a later data project"
    ],
    "correct": 0,
    "explain": "Lambda plus Bedrock and Data Automation can enhance CRM records with an audit trail. Strongest distractor: \"Ask agents to paste model output into Salesforce by hand so no integration identity is required This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-232",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
    "reviewed13": true,
    "type": "multi",
    "q": "Incoming claim packets include PDFs, photos, and a CRM case ID. A Step Functions workflow should extract fields, summarize injuries with Bedrock, and update the case. Failed packets must retry without duplicating CRM writes. Which TWO workflow choices fit? (Pick 2)",
    "options": [
      "Orchestrate extraction, Bedrock summarization, and an idempotent CRM update keyed by case ID",
      "Write the CRM update before extraction so the case shows progress even when Bedrock fails",
      "Send poison packets to a dead-letter queue after capped retries and keep the case ID on the event",
      "Have the model log into Salesforce with a user password stored in the packet PDF",
      "Run extraction on a laptop overnight and email summaries to adjusters as attachments"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Idempotent CRM updates and a DLQ keep document workflows reliable. Strongest distractor: \"Write the CRM update before extraction so the case shows progress even when Bedrock fails\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-233",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.4",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "reviewed13": true,
    "q": "Developers spend hours writing Bedrock Converse wrappers and unit tests. The company licensed Amazon Q Developer. Security still requires generated code to go through the existing pull-request review. How should the team use Q Developer?",
    "options": [
      "Use Amazon Q Developer to draft Converse clients and tests, then review the diff in the normal pull request",
      "Let Q Developer push generated Bedrock code straight to production because the assistant already tested it This shortcut is insufficient for regulated production workloads described above.",
      "Paste production prompts into public Q chats so the assistant can see live customer transcripts",
      "Disable code review for Q Developer output to save the hours the license was meant to recover"
    ],
    "correct": 0,
    "explain": "Q Developer can speed client and test authoring while pull-request review stays in place. Strongest distractor: \"Let Q Developer push generated Bedrock code straight to production because the assistant already tested it This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-234",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "reviewed13": true,
    "type": "multi",
    "q": "A platform team wants Amazon Q Developer to help refactor InvokeModel calls to Converse and to suggest tests for Guardrail configuration. Secrets must not be pasted into the assistant. Which TWO usage rules fit? (Pick 2)",
    "options": [
      "Use Q Developer for Converse refactors and test stubs, then run the repository test suite on the branch",
      "Paste IAM secret keys into Q Developer so generated samples can call Bedrock from the chat",
      "Keep credentials in IAM roles and review Q Developer suggestions for least-privilege API usage",
      "Accept each Q Developer completion lacking reading it because the tool is trained on AWS APIs",
      "Turn off CloudTrail for Q Developer sessions so refactor prompts are not retained"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Q Developer helps with refactors when secrets stay in IAM and humans still review suggestions. Strongest distractor: \"Paste IAM secret keys into Q Developer so generated samples can call Bedrock from the chat\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-235",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html",
    "reviewed13": true,
    "q": "Junior developers keep shipping Bedrock clients that omit retries and Guardrail IDs. A staff engineer wants Amazon Q Developer inline suggestions plus a CI check that fails missing Guardrail IDs. What combination helps?",
    "options": [
      "Enable Q Developer suggestions for the Bedrock client pattern and add a CI lint that requires a Guardrail ID",
      "Rely on Q Developer alone and remove CI because generated code already includes Guardrails This shortcut is insufficient for regulated production workloads described above.",
      "Ban Q Developer and require juniors to copy clients from an old blog post with InvokeModel alone",
      "Have Q Developer disable Guardrails in samples so local demos run with fewer IAM permissions"
    ],
    "correct": 0,
    "explain": "Assistant suggestions plus a CI Guardrail check catch missing production controls. Strongest distractor: \"Rely on Q Developer alone and remove CI because generated code already includes Guardrails This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-236",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html",
    "reviewed13": true,
    "q": "A travel planner needs a supervisor agent that delegates flights, hotels, and policy checks to specialist agents. The team is choosing between a custom loop and AWS-native multi-agent orchestration. Sessions must survive process restarts. Which approach fits?",
    "options": [
      "Use Strands Agents or Agent Squad on AgentCore so the supervisor can delegate and persist session state",
      "Run three unrelated chat windows and ask the traveler to copy answers between them This shortcut is insufficient for regulated production workloads described above.",
      "Put all specialist prompts into one unbounded InvokeModel call and hope the model self-delegates",
      "Store supervisor state in a text file on the container disk and ignore restarts"
    ],
    "correct": 0,
    "explain": "Strands or Agent Squad on AgentCore provides multi-agent delegation with durable sessions. Strongest distractor: \"Run three unrelated chat windows and ask the traveler to copy answers between them This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-237",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
    "reviewed13": true,
    "type": "multi",
    "q": "An insurance workflow uses Step Functions to call a Bedrock prompt chain, then a specialist agent for fraud signals. Product wants reusable prompt components and a clear handoff when fraud score is high. Which TWO orchestration choices fit? (Pick 2)",
    "options": [
      "Keep prompt chaining in Bedrock Prompt Flows or Step Functions tasks with explicit fraud-score branches",
      "Hide the fraud agent behind a single prompt that is told to role-play a fraud investigator",
      "Use Strands or Agent Squad for the specialist agent and pass the claim ID on the handoff",
      "Let each Lambda invent its own prompt text so chaining stays undocumented",
      "omit the fraud branch when the first prompt sounds confident in the claim summary"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Explicit prompt chains and a specialist agent handoff keep the insurance workflow auditable. Strongest distractor: \"Hide the fraud agent behind a single prompt that is told to role-play a fraud investigator\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-238",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
    "reviewed13": true,
    "q": "On-call engineers cannot tell whether bad Bedrock answers come from prompts, retrieval, or the model. Invocation logs exist but nobody queries them. Mean time to diagnose is two days. Which troubleshooting aid should they add FIRST?",
    "options": [
      "CloudWatch Logs Insights queries over prompt, retrieval IDs, and completion text with request IDs",
      "A weekly meeting where engineers guess root cause from user screenshots in chat This shortcut is insufficient for regulated production workloads described above.",
      "Deleting invocation logs after 24 hours so storage cost cannot grow during incidents",
      "Asking users to resubmit the same question until a better answer appears"
    ],
    "correct": 0,
    "explain": "Logs Insights on invocation records shortens diagnosis of prompt versus retrieval failures. Strongest distractor: \"A weekly meeting where engineers guess root cause from user screenshots in chat This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-239",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "reviewed13": true,
    "type": "multi",
    "q": "X-Ray traces show API Gateway and Lambda, but the Bedrock hop is missing. Prompt failures are hard to correlate with traces. Amazon Q Developer is available to spot recurring error patterns. Which TWO troubleshooting upgrades help? (Pick 2)",
    "options": [
      "Propagate trace headers so X-Ray segments include the Bedrock InvokeModel or Converse call",
      "Use Logs Insights to join request IDs across Gateway, Lambda, and invocation logs",
      "Disable X-Ray sampling to zero so traces cannot leak prompt text during incidents",
      "Replace request IDs with random colors in the UI and omit them from server logs",
      "Ask Q Developer to change production prompts automatically when it sees an error pattern"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Trace propagation and Logs Insights joins make Bedrock hops visible. Strongest distractor: \"Disable X-Ray sampling to zero so traces cannot leak prompt text during incidents\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-241",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "sub": "2.3.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/security-iam.html",
    "reviewed13": true,
    "q": "Account A runs the chat application. Account B hosts Bedrock models that A must invoke. A prior design tried to attach a Bedrock resource policy in B for foundation-model invoke. Calls still fail, and security wants least privilege. What cross-account pattern is correct?",
    "options": [
      "Create an IAM role in account B that trusts account A, grant that role InvokeModel on approved models, and have A assume the role",
      "Attach a foundation-model resource policy in B that lists account A, because invoke works like S3 bucket policies This shortcut is insufficient for regulated production workloads described above.",
      "Share account B root access keys with the application in A so invoke permissions at no point need a role",
      "Make the models public in B and rely on network controls in A to limit who can call them"
    ],
    "correct": 0,
    "explain": "Cross-account foundation-model invoke uses an assumable role in the model account, not a resource policy on the base model. Strongest distractor: \"Attach a foundation-model resource policy in B that lists account A, because invoke works like S3 bucket policies This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-240",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "sub": "3.1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html",
    "reviewed13": true,
    "q": "A public Bedrock assistant started following hidden instructions pasted inside PDF uploads. Guardrails content filters are on, but prompt-attack filters are off. Security wants jailbreak attempts blocked before the model sees them. What should they enable?",
    "options": [
      "Turn on Guardrails prompt-attack filters and log blocked injection attempts for review",
      "Raise temperature so injected instructions are paraphrased into harmless wording This shortcut is insufficient for regulated production workloads described above.",
      "Trust PDF uploads because content filters already scan for violence and hate",
      "Ask users to promise they will not paste jailbreak text into uploaded documents"
    ],
    "correct": 0,
    "explain": "Prompt-attack filters target injection hidden in user content, which generic toxicity filters miss. Strongest distractor: \"Raise temperature so injected instructions are paraphrased into harmless wording This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-242",
    "mode": "exam",
    "topic": "Data security privacy",
    "obj": "3.2",
    "sub": "3.2.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html",
    "reviewed13": true,
    "q": "A research chatbot must keep answers useful while hiding customer emails and phone numbers in prompts. Today raw transcripts go to Bedrock. Privacy wants masking that still leaves order IDs intact. Which approach fits?",
    "options": [
      "Detect PII with Comprehend, mask emails and phones, and leave order IDs unchanged before InvokeModel",
      "Delete the entire transcript whenever any PII is found so the model at no point sees order context This shortcut is insufficient for regulated production workloads described above.",
      "Hash the user question and send the hash to Bedrock so no readable text reaches the model",
      "Ask the model to forget PII after generation and omit masking on the inbound prompt"
    ],
    "correct": 0,
    "explain": "Targeted masking removes contact PII while preserving order IDs the assistant needs. Strongest distractor: \"Delete the entire transcript whenever any PII is found so the model at no point sees order context This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-243",
    "mode": "exam",
    "topic": "Data security privacy",
    "obj": "3.2",
    "sub": "3.2.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html",
    "reviewed13": true,
    "type": "multi",
    "q": "Prompt archives in S3 may contain SSNs copied from tickets. Analysts need anonymized samples for prompt tuning. Macie can classify buckets, and Guardrails can redact model output. Which TWO privacy controls apply? (Pick 2)",
    "options": [
      "Run Macie on the prompt archive and quarantine objects that contain SSNs before analysts export samples",
      "Anonymize SSN patterns in the tuning set and keep a mapping table in a restricted account",
      "Give analysts the raw archive because Guardrails will redact SSNs after the model replies",
      "Publish anonymized samples to a public dataset so external researchers can tune prompts",
      "Disable Macie findings to reduce noise and rely on analysts to notice SSNs by eye"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Macie discovery plus anonymized tuning samples keep SSNs out of prompt experiments. Strongest distractor: \"Give analysts the raw archive because Guardrails will redact SSNs after the model replies\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-244",
    "mode": "exam",
    "topic": "Data security privacy",
    "obj": "3.2",
    "sub": "3.2.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html",
    "reviewed13": true,
    "q": "A HR assistant must mask employee IDs in model replies shown to peers, while HR partners still see the IDs in an internal tool. The same Bedrock model serves both audiences. Which masking design fits?",
    "options": [
      "Apply Guardrails PII masks on the peer-facing path and keep an authorized HR path that skips peer masking",
      "Mask IDs for each audience so HR partners cannot complete investigations that need the identifier This shortcut is insufficient for regulated production workloads described above.",
      "Show raw IDs to peers and ask them not to screenshot the chat during investigations",
      "Store unmasked replies in a public dashboard and rely on network ACLs to hide the page"
    ],
    "correct": 0,
    "explain": "Audience-specific masking keeps peer views private while HR retains authorized access. Strongest distractor: \"Mask IDs for each audience so HR partners cannot complete investigations that need the identifier This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-245",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "sub": "3.3.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html",
    "reviewed13": true,
    "q": "A regulated lender must publish a model card for a Bedrock credit-explanation assistant, including intended use, data sources, and known limits. Today those facts live in slide decks. Auditors want a programmatic card tied to the deployed version. What should the team create?",
    "options": [
      "A SageMaker model card that records intended use, data sources, limits, and the deployed model version",
      "A wiki page that marketing can edit lacking linking the card to the production model version This shortcut is insufficient for regulated production workloads described above.",
      "A screenshot of the Bedrock console stored on a laptop as the official model card",
      "A prompt that asks the model to invent its own limitations whenever auditors request them"
    ],
    "correct": 0,
    "explain": "SageMaker model cards capture intended use, lineage, and limits for the deployed version. Strongest distractor: \"A wiki page that marketing can edit lacking linking the card to the production model version This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-246",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "sub": "3.3.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html",
    "reviewed13": true,
    "type": "multi",
    "q": "Compliance wants lineage from training PDFs through the Bedrock customization job to the production alias. Glue Data Catalog already inventories the source buckets. Which TWO governance artifacts close the lineage gap? (Pick 2)",
    "options": [
      "Register source datasets in Glue Data Catalog and tag the customization job with those catalog IDs",
      "Update the model card whenever a new custom-model version is promoted to the production alias",
      "Delete source PDFs after training so lineage cannot be reconstructed by auditors",
      "Keep lineage in a personal notebook and paste screenshots into the audit ticket",
      "Reuse last year of model card text even after the training corpus and alias changed"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Catalog tags plus versioned model cards connect data sources to the promoted model. Strongest distractor: \"Delete source PDFs after training so lineage cannot be reconstructed by auditors\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-247",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "sub": "3.3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
    "reviewed13": true,
    "q": "After launch, a Bedrock assistant started refusing valid medical questions and citing sources that drifted from the Knowledge Base. Safety wants continuous misuse and drift detection, not a one-time eval. Which monitoring control fits?",
    "options": [
      "Track refusal rates, citation drift, and Guardrail interventions in CloudWatch and alarm on sustained shifts",
      "Run one evaluation job at launch and assume refusal behavior stays constant afterward This shortcut is insufficient for regulated production workloads described above.",
      "Disable invocation logging so drift cannot be measured and therefore cannot fail an audit",
      "Ask clinicians to email screenshots when refusals feel wrong, with no metric baseline"
    ],
    "correct": 0,
    "explain": "Continuous refusal and citation-drift metrics catch post-launch safety regressions. Strongest distractor: \"Run one evaluation job at launch and assume refusal behavior stays constant afterward This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-248",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html",
    "reviewed13": true,
    "q": "Loan officers must see why a Bedrock assistant recommended a document checklist. Today the UI shows a paragraph with no sources or confidence. Policy requires citations and a visible uncertainty signal. What should the application add?",
    "options": [
      "Show retrieved citations, a confidence or grounding score, and a short rationale next to the checklist",
      "Hide sources so officers are not distracted and treat each answer as equally certain This shortcut is insufficient for regulated production workloads described above.",
      "Display a random confidence percentage that is not tied to retrieval or grounding scores",
      "Ask officers to trust the model because Professional exams do not require explanations"
    ],
    "correct": 0,
    "explain": "Citations plus a grounding or confidence signal make the recommendation reviewable. Strongest distractor: \"Hide sources so officers are not distracted and treat each answer as equally certain This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-249",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html",
    "reviewed13": true,
    "type": "multi",
    "q": "An Agents Classic assistant recommends firewall changes. Auditors want the reasoning trace, tool calls, and source documents stored with the ticket. Which TWO transparency features supply that evidence? (Pick 2)",
    "options": [
      "Enable agent trace events and attach the trace ID to the change ticket",
      "Return Knowledge Base citations for any policy text the agent used",
      "Store a single thumbs-up from the model as proof that the recommendation is unbiased",
      "Delete traces after the ticket closes so auditors cannot reconstruct the tool path",
      "Show a generic disclaimer and omit sources to keep the UI compact"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Agent traces plus citations give auditors the reasoning path and sources. Strongest distractor: \"Store a single thumbs-up from the model as proof that the recommendation is unbiased\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-250",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "reviewed13": true,
    "q": "A citizen FAQ bot must tell users when retrieval scores are weak rather than sounding certain. CloudWatch can store the top retrieve score. Product wants a simple banner, not a research paper. What transparency behavior should the UI implement?",
    "options": [
      "Show a low-confidence banner when the top retrieve score is below the published threshold",
      "Hide scores and write each answer in a confident tone so citizens are not alarmed This shortcut is insufficient for regulated production workloads described above.",
      "Display the raw embedding vector so citizens can judge similarity themselves",
      "Wait for a complaint before admitting that retrieval scores were weak"
    ],
    "correct": 0,
    "explain": "A threshold banner communicates uncertainty without exposing raw vectors. Strongest distractor: \"Hide scores and write each answer in a confident tone so citizens are not alarmed This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-251",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "sub": "3.1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html",
    "reviewed13": true,
    "q": "A marketplace wants defense in depth: Comprehend screens user text, Guardrails filter the model, Lambda validates JSON, and API Gateway drops blocked replies. Today Guardrails is the control. Which change adds the missing layers?",
    "options": [
      "Add Comprehend pre-filters, keep Guardrails, validate JSON in Lambda, and drop blocked payloads at Gateway",
      "Remove Guardrails after adding Lambda checks because one layer is cheaper to operate This shortcut is insufficient for regulated production workloads described above.",
      "Rely on API Gateway request size limits as the safety control for harmful model text",
      "Ask sellers to self-moderate listings and omit automated filters during peak traffic"
    ],
    "correct": 0,
    "explain": "Defense in depth stacks pre-filters, Guardrails, post-validation, and Gateway enforcement. Strongest distractor: \"Remove Guardrails after adding Lambda checks because one layer is cheaper to operate This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-252",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "sub": "3.3.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html",
    "reviewed13": true,
    "q": "A holding company has six Bedrock accounts with different prompt approval rules. Risk wants one governance standard: approved models, logged invocations, and a named owner per workload. What organizational control should they publish?",
    "options": [
      "A corporate GenAI standard that lists approved models, logging requirements, and a workload owner for each account",
      "A suggestion that each account invent local rules and share them if an auditor asks This shortcut is insufficient for regulated production workloads described above.",
      "A ban on CloudTrail in sandbox accounts so experimentation is not recorded",
      "A single shared IAM user for all six accounts to simplify ownership records"
    ],
    "correct": 0,
    "explain": "An organization standard with owners and logging rules creates consistent oversight. Strongest distractor: \"A suggestion that each account invent local rules and share them if an auditor asks This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-253",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "sub": "3.3.2",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html",
    "reviewed13": true,
    "q": "Generated answers must name the source system of each cited paragraph for a compliance review. Today citations show chunk IDs with no source tag. Glue already catalogs the S3 prefixes. What attribution step should ingestion add?",
    "options": [
      "Tag each ingested object with its cataloged source system and surface that tag in citations",
      "Drop citations and tell users the model knows which system the paragraph came from This shortcut is insufficient for regulated production workloads described above.",
      "Use chunk IDs as source names even when two systems share similar ID formats",
      "Ask authors to remember source systems and add them to answers after publication"
    ],
    "correct": 0,
    "explain": "Source tags from the catalog make citations traceable to a system of record. Strongest distractor: \"Drop citations and tell users the model knows which system the paragraph came from This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-254",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html",
    "reviewed13": true,
    "q": "A hiring assistant must be checked for disparate refusal rates across demographic slices. Legal will not accept a single overall accuracy number. Bedrock evaluation with an LLM judge is available. What fairness test should run?",
    "options": [
      "Evaluate refusal and quality metrics on stratified slices and review judge disagreements with humans",
      "Report overall accuracy and treat any slice gap under 20 points as acceptable lacking review This shortcut is insufficient for regulated production workloads described above.",
      "Ask the hiring model to rate its own fairness and store that score as the audit result",
      "omit slice tests because the training vendor already published a general safety card"
    ],
    "correct": 0,
    "explain": "Fairness needs stratified metrics and human review of judge disagreements. Strongest distractor: \"Report overall accuracy and treat any slice gap under 20 points as acceptable lacking review This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-255",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "reviewed13": true,
    "q": "Policy requires every customer Bedrock app to attach an approved Guardrail and to publish a model card of known limits. Two apps launched with neither artifact. What automated compliance check should CI enforce?",
    "options": [
      "Fail the deploy if the production alias lacks the approved Guardrail ID or a current model card",
      "Warn in chat after launch and allow traffic to continue until the next quarterly review This shortcut is insufficient for regulated production workloads described above.",
      "Trust each team to attach Guardrails when they remember during a busy release week",
      "Scan marketing pages for the word Guardrail and treat that as evidence of enforcement"
    ],
    "correct": 0,
    "explain": "CI should block deploys that omit the required Guardrail and model card. Strongest distractor: \"Warn in chat after launch and allow traffic to continue until the next quarterly review This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-256",
    "mode": "exam",
    "topic": "Data security privacy",
    "obj": "3.2",
    "sub": "3.2.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html",
    "reviewed13": true,
    "q": "A clinic uploads visit notes that sometimes include SSNs. Bedrock must not echo those SSNs in summaries. Macie already flags the source bucket. Which inference-time control should the app add?",
    "options": [
      "Attach a Guardrail sensitive-information filter that masks SSN patterns on input and output",
      "Rely on Macie bucket findings and send unfiltered notes to the summarizer This shortcut is insufficient for regulated production workloads described above.",
      "Lower temperature so SSNs are less likely to be repeated in fluent summaries",
      "Ask clinicians to delete SSNs by hand after the summary is written to the chart"
    ],
    "correct": 0,
    "explain": "Guardrails sensitive-information filters mask SSN patterns at inference time. Strongest distractor: \"Rely on Macie bucket findings and send unfiltered notes to the summarizer This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-257",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "sub": "3.3.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
    "reviewed13": true,
    "q": "Decision logs for a Bedrock underwriting helper must include the prompt version, Guardrail ID, and retrieve citation IDs. Today logs store the completion text. Examiners asked for reconstructable decisions. What should logging add?",
    "options": [
      "Invocation logs that record prompt version, Guardrail ID, citation IDs, and the completion",
      "Completion text with those identifiers stripped so logs stay small for examiners This shortcut is insufficient for regulated production workloads described above.",
      "A weekly export of random completions with no link to the prompt version used",
      "CloudWatch metrics for token counts and no payload fields at all"
    ],
    "correct": 0,
    "explain": "Reconstructable decisions need prompt, Guardrail, and citation identifiers beside the completion. Strongest distractor: \"Completion text with those identifiers stripped so logs stay small for examiners This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-258",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html",
    "reviewed13": true,
    "type": "multi",
    "q": "A benefits chatbot is A/B testing two prompt versions. Fairness reviewers want slice metrics and an LLM-as-a-judge score, plus human review of disagreements. Which TWO evaluation steps belong? (Pick 2)",
    "options": [
      "Score both prompt versions with an LLM judge on the same stratified benefits questions",
      "Send judge-human disagreements to reviewers before either version is promoted",
      "Promote the version with the higher overall score and omit slice metrics to save time",
      "Let each prompt author judge their own outputs and discard the other version unseen",
      "Run the judge on English samples and assume other languages share the same fairness result"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Shared stratified judge scores plus human review of disagreements make the A/B fair. Strongest distractor: \"Promote the version with the higher overall score and omit slice metrics to save time\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-259",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "sub": "3.1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html",
    "reviewed13": true,
    "q": "A tax assistant must emit JSON that matches a schema and refuse when retrieved IRS text does not support the answer. Today free-form replies sometimes invent form numbers. Which accuracy controls should be combined?",
    "options": [
      "Require JSON Schema validation and a contextual grounding check against retrieved IRS passages",
      "Ask the model to double-check itself in a second sentence and omit schema validation This shortcut is insufficient for regulated production workloads described above.",
      "Raise temperature so invented form numbers appear less often in fluent paragraphs",
      "Remove retrieval so the model cannot cite IRS text that might contradict the schema"
    ],
    "correct": 0,
    "explain": "Schema validation plus grounding checks reduce invented form numbers. Strongest distractor: \"Ask the model to double-check itself in a second sentence and omit schema validation This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-260",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "sub": "3.3.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "reviewed13": true,
    "type": "multi",
    "q": "After a prompt change, toxicity on informal tickets rose while formal tickets stayed flat. Safety wants automated detection, token-level redaction of leaked secrets, and response logging. Which THREE controls belong in the monitor? (Select THREE.)",
    "options": [
      "Alarm when toxicity on the informal slice exceeds the pre-change baseline",
      "Redact secret patterns in logged responses before operators search the archive",
      "Retain invocation logs with prompt version so the toxic slice can be replayed",
      "Disable logging on informal tickets because those users complain less often",
      "Treat a flat formal-ticket score as proof that informal toxicity did not change",
      "Wait for social media posts before investigating the prompt change"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "explain": "Slice alarms, redacted logs, and versioned replay catch the informal-ticket regression. Strongest distractor: \"Disable logging on informal tickets because those users complain less often\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-261",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html",
    "reviewed13": true,
    "q": "A model card lists known limits for a Bedrock summarizer, but the production Guardrail does not block the prohibited legal-advice topic named on that card. Policy says cards and Guardrails must agree. What should governance require?",
    "options": [
      "Update the Guardrail denied topics to match the model card and block deploy until they agree",
      "Edit the model card to remove the legal-advice limit so it matches the weaker Guardrail This shortcut is insufficient for regulated production workloads described above.",
      "Leave both artifacts unchanged and add a footer asking users not to request legal advice",
      "Hide the model card from customers so the mismatch cannot be observed"
    ],
    "correct": 0,
    "explain": "Guardrails should enforce the limits documented on the model card. Strongest distractor: \"Edit the model card to remove the legal-advice limit so it matches the weaker Guardrail This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-262",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "sub": "3.1.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html",
    "reviewed13": true,
    "q": "Users paste jailbreak poems into a Bedrock tutor. Content filters catch some toxic lines, but the model still ignores the tutor role. Security wants input checks before Converse and a blocked-request metric. What should they add?",
    "options": [
      "Enable prompt-attack detection on input and alarm on blocked Converse requests",
      "Rely on output toxicity filters and leave jailbreak poems unfiltered on the way in",
      "Increase max_tokens so jailbreak poems are diluted by longer tutor answers",
      "Ask the tutor to ignore role instructions whenever a poem is detected by the user"
    ],
    "correct": 0,
    "explain": "Input prompt-attack detection stops role-override poems before generation. Strongest distractor: \"Rely on output toxicity filters and leave jailbreak poems unfiltered on the way in\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-263",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "sub": "4.1.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html",
    "reviewed13": true,
    "q": "A support bot sends 20 retrieved chunks even when three would answer the question. Input tokens dominate the bill. Quality on a golden set stays acceptable at top-k of 5 with reranking. Which token-efficiency change fits?",
    "options": [
      "Cut retrieved chunks to five, rerank, and cap max_tokens to the expected answer length",
      "Keep 20 chunks and raise max_tokens so longer answers hide the extra context cost This shortcut is insufficient for regulated production workloads described above.",
      "Disable retrieval and paste the whole Knowledge Base into the system prompt",
      "Double chunk overlap so each request carries more tokens for the same documents"
    ],
    "correct": 0,
    "explain": "Smaller top-k with rerank and a tighter max_tokens cuts input and output tokens. Strongest distractor: \"Keep 20 chunks and raise max_tokens so longer answers hide the extra context cost This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-264",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "sub": "4.1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "reviewed13": true,
    "q": "A payroll chatbot is idle overnight and busy from 08:00 to 18:00 at a steady 30 RPS. On-demand throttles at 09:00. Finance will buy Provisioned Throughput for the workday if utilization stays high. Which capacity plan fits?",
    "options": [
      "Buy Provisioned Throughput for the workday baseline and use on-demand with backoff overnight",
      "Buy Provisioned Throughput for 24 hours even though overnight utilization would be near zero",
      "Stay on-demand and retry immediately at 09:00 until throttling stops by itself",
      "Move payroll chat to batch inference so employees wait for overnight answers"
    ],
    "correct": 0,
    "explain": "Provisioned capacity for the busy baseline plus on-demand overnight matches the utilization constraint. Strongest distractor: \"Buy Provisioned Throughput for 24 hours even though overnight utilization would be near zero\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-265",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "sub": "4.2.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html",
    "reviewed13": true,
    "q": "Retrieve p95 jumped after a catalog doubled. Generation latency is flat. Hybrid search is on, but queries still include stop-word heavy phrases and the index has no reranker. SLO is 250 ms retrieve. What should engineers tune FIRST?",
    "options": [
      "Preprocess queries, add a reranker, and recheck hybrid weights against the retrieve SLO",
      "Move generation to a larger model so retrieve latency is hidden behind slower answers This shortcut is insufficient for regulated production workloads described above.",
      "Disable hybrid search and raise numberOfResults until p95 retrieve looks unchanged",
      "Cache each retrieve result for a week even when catalog prices change hourly"
    ],
    "correct": 0,
    "explain": "Query preprocessing, rerank, and hybrid tuning address retrieve latency and relevance. Strongest distractor: \"Move generation to a larger model so retrieve latency is hidden behind slower answers This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-266",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "sub": "4.2.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html",
    "reviewed13": true,
    "q": "A coding assistant uses temperature 1.0 and top-p 0.99 for both unit-test generation and marketing slogans. Test code is flaky, while slogans feel repetitive. Evaluation jobs can compare settings. How should parameters be set?",
    "options": [
      "Lower temperature and top-p for test generation, keep higher values for slogans, and A/B the change",
      "Use temperature 1.0 everywhere and ask reviewers to ignore flaky tests until the model improves This shortcut is insufficient for regulated production workloads described above.",
      "Set temperature to 0 for slogans so marketing copy at no point varies across campaigns",
      "Raise top-p to 1.0 for tests so the model samples more tokens on each completion"
    ],
    "correct": 0,
    "explain": "Factual code generation wants lower temperature and top-p; creative slogans can stay higher, verified by A/B. Strongest distractor: \"Use temperature 1.0 everywhere and ask reviewers to ignore flaky tests until the model improves This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-267",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "sub": "4.2.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "reviewed13": true,
    "q": "Traces show 400 ms in vector search and 200 ms in Bedrock generation for a RAG API. The team has not profiled retrieve payloads. Product wants the retrieve hop under 250 ms. What optimization work should start FIRST?",
    "options": [
      "Profile retrieve payloads, reduce unused metadata, and tune the vector query before changing the generator",
      "Swap the generator for a larger model and leave the 400 ms vector search unmeasured This shortcut is insufficient for regulated production workloads described above.",
      "Add a second retrieve call on each request so caches stay warm regardless of cost",
      "Move the vector store to another Region to add network delay and remeasure generation"
    ],
    "correct": 0,
    "explain": "The slow hop is retrieve, so profiling and vector-query tuning come before generator changes. Strongest distractor: \"Swap the generator for a larger model and leave the 400 ms vector search unmeasured This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-268",
    "mode": "exam",
    "topic": "Monitoring systems",
    "obj": "4.3",
    "sub": "4.3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html",
    "reviewed13": true,
    "q": "A multi-agent travel planner sometimes loops on the hotel tool. Operators see overall latency but not per-tool error rates. They need baselines for tool duration and failure counts. What monitoring should they add?",
    "options": [
      "Emit per-tool duration, error, and retry metrics and alarm when hotel-tool failures exceed baseline",
      "Watch the single end-to-end latency metric and ignore which tool caused the loop This shortcut is insufficient for regulated production workloads described above.",
      "Log tool calls to a laptop spreadsheet after each incident rather than in CloudWatch",
      "Disable hotel-tool traces so the loop is harder for customers to notice in support tickets"
    ],
    "correct": 0,
    "explain": "Tool-level metrics and baselines make multi-agent loops visible. Strongest distractor: \"Watch the single end-to-end latency metric and ignore which tool caused the loop This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-269",
    "mode": "exam",
    "topic": "Monitoring systems",
    "obj": "4.3",
    "sub": "4.3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html",
    "reviewed13": true,
    "type": "multi",
    "q": "AgentCore agents call three MCP tools. One tool started timing out after a deploy. Dashboards show agent errors but not tool names. Which TWO observability fields should be added? (Pick 2)",
    "options": [
      "Tool name, latency, and timeout counts on every MCP call, tagged by agent ID",
      "A baseline of normal tool mix so a sudden drop in pricing-tool calls raises an alarm",
      "A single success counter for the whole agent with tool names omitted",
      "Sampling that records tool payloads in a public dashboard for easier debugging",
      "Disabling MCP logs after deploy so timeout noise does not page on-call"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Per-tool metrics and mix baselines isolate the timing-out MCP tool. Strongest distractor: \"A single success counter for the whole agent with tool names omitted\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-270",
    "mode": "exam",
    "topic": "Monitoring systems",
    "obj": "4.3",
    "sub": "4.3.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html",
    "reviewed13": true,
    "q": "Supervisors noticed two agents calling each other in a loop, burning tokens. Traces exist per agent but are not joined. Finance wants an alarm when coordination hops exceed a threshold. What should platform engineering build?",
    "options": [
      "Join agent traces by conversation ID and alarm when hop count or token burn exceeds the baseline",
      "Increase token quotas so the loop can continue until a human notices the invoice This shortcut is insufficient for regulated production workloads described above.",
      "Restart both agents nightly and treat the loop as a transient memory leak",
      "Hide hop counts from dashboards so supervisors stop asking about coordination cost"
    ],
    "correct": 0,
    "explain": "Joined traces and hop-count alarms catch multi-agent loops before the token bill spikes. Strongest distractor: \"Increase token quotas so the loop can continue until a human notices the invoice This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-271",
    "mode": "exam",
    "topic": "Monitoring systems",
    "obj": "4.3",
    "sub": "4.3.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/opensearch-service/latest/developerguide/knn.html",
    "reviewed13": true,
    "q": "OpenSearch k-NN retrieve latency doubled after a mapping change. CPU is high and rejected searches appear in CloudWatch. The Knowledge Base still reports successful syncs. What vector-store operation should run FIRST?",
    "options": [
      "Inspect k-NN query latency, rejected searches, and index health, then roll back the mapping if needed",
      "Re-embed the corpus with a larger generation model and leave the OpenSearch mapping unchanged This shortcut is insufficient for regulated production workloads described above.",
      "Ignore rejected searches because Knowledge Base sync jobs still report SUCCESS",
      "Raise Bedrock temperature so slower retrieve results still produce fluent answers"
    ],
    "correct": 0,
    "explain": "Vector-store health metrics and a mapping rollback address the retrieve regression. Strongest distractor: \"Re-embed the corpus with a larger generation model and leave the OpenSearch mapping unchanged This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-272",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "reviewed13": true,
    "q": "A summarizer is scored with ROUGE, but editors care about factual support and missing obligations. Leadership wants metrics that match those editorial checks. Which evaluation set should replace ROUGE-only scoring?",
    "options": [
      "Score relevance, factual accuracy, consistency, and fluency on a labeled summary set",
      "Keep ROUGE as the metric because n-gram overlap already measures legal obligations This shortcut is insufficient for regulated production workloads described above.",
      "Count output tokens and treat longer summaries as higher quality",
      "Ask the model to grade itself and store that grade as the official metric"
    ],
    "correct": 0,
    "explain": "Editorial quality needs relevance, factual accuracy, consistency, and fluency, not ROUGE alone. Strongest distractor: \"Keep ROUGE as the metric because n-gram overlap already measures legal obligations This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-273",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "reviewed13": true,
    "q": "Two Bedrock models are candidates for a claims bot. Product wants quality, latency, and cost on the same golden set before a canary. Today each team ran a different informal test. What evaluation design should they use?",
    "options": [
      "Run Bedrock model evaluation jobs on the shared golden set and compare quality, latency, and cost",
      "Let each team keep its informal test and pick the model whose demo felt more fluent This shortcut is insufficient for regulated production workloads described above.",
      "Canary both models in production for a month and omit offline evaluation to save time",
      "Choose the cheaper model and measure quality after customers file complaints"
    ],
    "correct": 0,
    "explain": "A shared evaluation job makes model comparison fair across quality, latency, and cost. Strongest distractor: \"Let each team keep its informal test and pick the model whose demo felt more fluent This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-274",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-human.html",
    "reviewed13": true,
    "q": "Automated scores for a Bedrock tutor look stable, but students keep rating explanations as confusing. Product wants those ratings to feed the next prompt revision. Which user-centered evaluation loop fits?",
    "options": [
      "Collect student ratings and comments, sample low scores for annotation, and revise the prompt from that set",
      "Ignore student ratings because automated scores already look stable week to week This shortcut is insufficient for regulated production workloads described above.",
      "Ask the tutor to rate its own explanations and treat that as student feedback",
      "Hide the rating widget so confusing explanations no longer appear in the metrics"
    ],
    "correct": 0,
    "explain": "Student ratings and annotation of low scores close the user-centered evaluation loop. Strongest distractor: \"Ignore student ratings because automated scores already look stable week to week This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-275",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-human.html",
    "reviewed13": true,
    "type": "multi",
    "q": "A documentation bot needs human reviewers to mark hallucinated steps and confusing wording. Reviewers work in two time zones. Results must join back to prompt versions. Which TWO feedback mechanisms help? (Pick 2)",
    "options": [
      "An annotation queue that stores reviewer labels with the prompt version and request ID",
      "A thumbs-down control in the product that opens the same annotation workflow",
      "A shared inbox of screenshots with no request ID or prompt version attached",
      "A rule that reviewers may edit production prompts directly lacking recording the change",
      "Deleting low ratings after export so dashboards stay green for leadership"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Versioned annotation plus in-product feedback keeps human review tied to the prompt that produced the answer. Strongest distractor: \"A shared inbox of screenshots with no request ID or prompt version attached\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-276",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    "reviewed13": true,
    "q": "A RAG launch review needs retrieval quality, answer faithfulness, and a human spot check. The team currently reports retrieve latency. Audit wants a RAG evaluation job on golden questions. What should they run?",
    "options": [
      "A Knowledge Base evaluation job for retrieve-and-generate quality plus a human spot check of failures",
      "Retrieve latency charts and omit faithfulness because latency already proves answer quality This shortcut is insufficient for regulated production workloads described above.",
      "A generation-alone eval with retrieval disabled so scores are easier to interpret",
      "A count of indexed documents as a substitute for golden-question evaluation"
    ],
    "correct": 0,
    "explain": "RAG evaluation plus human review covers retrieval and faithfulness, which latency cannot. Strongest distractor: \"Retrieve latency charts and omit faithfulness because latency already proves answer quality This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-277",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.7",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html",
    "reviewed13": true,
    "q": "A booking agent completes chats but often calls the wrong tool. Task completion looks high because users rephrase until something works. Product wants agent evaluation on tool choice and task success. What should they measure?",
    "options": [
      "AgentCore Evaluations for task completion, tool-choice accuracy, and multi-step reasoning quality",
      "Chat completion rate and ignore tool choice because users eventually get a booking This shortcut is insufficient for regulated production workloads described above.",
      "Average tokens per session as a proxy for whether the agent used the right tool",
      "A survey that asks users if the agent seemed confident, lacking checking tool traces"
    ],
    "correct": 0,
    "explain": "Agent evaluation must include tool choice and reasoning, not just eventual completion. Strongest distractor: \"Chat completion rate and ignore tool choice because users eventually get a booking This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-278",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.7",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html",
    "reviewed13": true,
    "type": "multi",
    "q": "Two AgentCore agents share tools. Leadership wants a bake-off before one agent is promoted. Traces can show tool sequences. Which TWO agent-evaluation practices belong in the bake-off? (Pick 2)",
    "options": [
      "Score each agent on the same task set for completion, tool accuracy, and unnecessary hops",
      "Compare traces for loops or skipped required tools before promoting the winner",
      "Promote the agent with the friendlier greeting and omit tool-sequence review",
      "Evaluate agents on different task sets so each team can pick easier questions",
      "Count marketing demo successes as the official bake-off result"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "A shared task set plus trace review compares agents fairly. Strongest distractor: \"Promote the agent with the friendlier greeting and omit tool-sequence review\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-279",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.7",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html",
    "reviewed13": true,
    "q": "An agent evaluation job passed, but production traces show the agent skipping the inventory tool when stock is zero. The eval set never included zero-stock cases. What should the next evaluation add?",
    "options": [
      "Add zero-stock tasks that require the inventory tool and fail the agent if it skips that call",
      "Remove tool traces from production so skipped inventory calls no longer appear This shortcut is insufficient for regulated production workloads described above.",
      "Raise the eval pass threshold on the old set and treat production skips as user error",
      "Disable the inventory tool so the agent cannot omit a tool that no longer exists"
    ],
    "correct": 0,
    "explain": "Eval sets must include the zero-stock path that production already failed. Strongest distractor: \"Remove tool traces from production so skipped inventory calls no longer appear This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-280",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.8",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "reviewed13": true,
    "q": "Executives asked for a weekly Bedrock quality report comparing two models on faithfulness, latency, and cost. Today engineers paste screenshots into slides. What reporting approach is more reliable?",
    "options": [
      "Publish an automated report with side-by-side model metrics from the evaluation jobs",
      "Keep screenshot slides and update them when someone remembers after a launch This shortcut is insufficient for regulated production workloads described above.",
      "Send raw evaluation JSON to executives and ask them to compute the comparison",
      "Report token counts and omit faithfulness because charts are harder to explain"
    ],
    "correct": 0,
    "explain": "Automated side-by-side reports keep executive metrics consistent. Strongest distractor: \"Keep screenshot slides and update them when someone remembers after a launch This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-281",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.9",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "reviewed13": true,
    "q": "A prompt version is ready to deploy. Staging can replay synthetic user journeys, including a refund path that hallucinated last month. Production deploy currently skips that replay. What deployment validation should gate the release?",
    "options": [
      "Replay synthetic journeys, including the refund path, and block deploy if hallucination checks fail",
      "Deploy first and replay synthetic journeys after customers report the same refund hallucination This shortcut is insufficient for regulated production workloads described above.",
      "Validate the prompt in the console playground with one happy-path question",
      "omit synthetic journeys because unit tests already cover Lambda syntax"
    ],
    "correct": 0,
    "explain": "Synthetic journeys, including known hallucination paths, should gate deploy. Strongest distractor: \"Deploy first and replay synthetic journeys after customers report the same refund hallucination This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-282",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.9",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "reviewed13": true,
    "type": "multi",
    "q": "Canary traffic for a new Bedrock model is 5 percent. Safety wants semantic-drift checks against the prior model and automatic rollback if drift exceeds a threshold. Which TWO deploy-validation controls apply? (Pick 2)",
    "options": [
      "Compare canary answers with the prior model on a fixed probe set and measure semantic drift",
      "Roll back the alias automatically when drift or hallucination checks exceed the threshold",
      "Increase canary traffic to 100 percent immediately so drift is easier to see in production",
      "Disable probe sets during canary because live users already provide enough signal",
      "Keep the canary running after a failed drift check so marketing screenshots stay current"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Probe-set drift checks and automatic rollback make canaries safe. Strongest distractor: \"Increase canary traffic to 100 percent immediately so drift is easier to see in production\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-283",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.9",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "reviewed13": true,
    "q": "After a Knowledge Base sync, answers on a probe set changed even though the prompt version stayed the same. Deploy validation currently checks prompts, not retrieval. What extra gate should the pipeline add?",
    "options": [
      "Re-run the probe set after sync and block promotion when retrieval or answer drift exceeds limits",
      "Ignore post-sync answer changes because the prompt version did not change This shortcut is insufficient for regulated production workloads described above.",
      "Clear the probe set after each sync so historical answers cannot fail the new index",
      "Promote the sync automatically whenever the job status is SUCCESS"
    ],
    "correct": 0,
    "explain": "Sync can change answers even when prompts stay fixed, so probe sets must re-run. Strongest distractor: \"Ignore post-sync answer changes because the prompt version did not change This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-284",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "reviewed13": true,
    "q": "A legal RAG app started dropping the last pages of long contracts. Logs show the prompt exceeded the model context window and the client truncated from the end. Citations now miss indemnity clauses. What should engineers fix?",
    "options": [
      "Detect context overflow, chunk or summarize long contracts, and stop silent end truncation",
      "Raise temperature so the model invents the missing indemnity clauses from memory This shortcut is insufficient for regulated production workloads described above.",
      "Increase max_tokens on the completion and leave the oversized prompt unchanged",
      "Hide citation gaps in the UI so attorneys do not notice missing last pages"
    ],
    "correct": 0,
    "explain": "Context overflow needs detection and better chunking, not silent truncation. Strongest distractor: \"Raise temperature so the model invents the missing indemnity clauses from memory This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-285",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "reviewed13": true,
    "q": "A prompt version started mixing two product names after a template edit. The prior version did not. Engineers can diff prompt versions and replay a golden set. What troubleshooting step should they take FIRST?",
    "options": [
      "Diff the new prompt version against the prior one and replay the golden set on both versions",
      "Retrain the foundation model because prompt diffs cannot explain mixed product names This shortcut is insufficient for regulated production workloads described above.",
      "Raise temperature so mixed names appear less often in sampled answers",
      "Delete the prior prompt version so engineers cannot compare the regression"
    ],
    "correct": 0,
    "explain": "Version diff plus golden-set replay isolates a prompt regression. Strongest distractor: \"Retrain the foundation model because prompt diffs cannot explain mixed product names This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-286",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html",
    "reviewed13": true,
    "type": "multi",
    "q": "Users report the assistant now answers in the wrong language after a prompt tweak. Logs show the language instruction moved below a long policy block. Which TWO troubleshooting actions help? (Pick 2)",
    "options": [
      "Compare outputs of the prior and current prompt versions on a bilingual golden set",
      "Move the language instruction back to the top of the template and retest",
      "Change the Knowledge Base embedding model before inspecting the prompt diff",
      "Ask users to repeat questions in English so the prompt language bug is avoided",
      "Disable invocation logs so language mistakes are harder to reproduce"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Bilingual replay and restoring the language instruction address the prompt-order bug. Strongest distractor: \"Change the Knowledge Base embedding model before inspecting the prompt diff\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  },
  {
    "id": "genai-ramp-287",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "reviewed13": true,
    "q": "A Prompt Management template started returning markdown tables that fail the JSON schema checker. X-Ray shows the model call succeeded. Template tests were not run on the new version. What maintenance step should engineers take?",
    "options": [
      "Run template tests and schema validation on the new version, then compare Logs Insights output with the prior version",
      "Relax the JSON schema so markdown tables count as valid model output This shortcut is insufficient for regulated production workloads described above.",
      "Ignore schema failures because X-Ray already shows the model call succeeded",
      "Increase max_tokens so markdown tables become long enough to parse as JSON"
    ],
    "correct": 0,
    "explain": "Template tests and schema validation catch prompt-maintenance format breaks. Strongest distractor: \"Relax the JSON schema so markdown tables count as valid model output This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem."
  }
];
