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
      "Raise temperature to 1.0 while leaving retrieval and chunking unchanged",
      "Enable hybrid search (semantic + keyword) on the knowledge base",
      "Switch to the largest generation model only by disabling Guardrails instead of tuning retrieval parameters",
      "Set retrieval results to 1 using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Exact IDs are lexical; hybrid search adds keyword recall. Temperature and generation model do not fix retrieval; fewer results hurts recall. Strongest distractor: \"Raise temperature to 1.0 while leaving retrieval and chunking unchanged\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.2.2"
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
      "Increase max_tokens to 8192",
      "Disable Guardrails entirely"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Caching reduces billed input tokens and latency on repeated prefixes. Steady RPS suits provisioned capacity. Batch is async; max_tokens and removing Guardrails change behavior or safety. Strongest distractor: \"Move all traffic to asynchronous batch inference\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.1.1"
  },
  {
    "id": "genai-ramp-003",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "Teams need versioned prompts shared across dev/stage/prod with IAM-controlled updates. What should you use?",
    "options": [
      "Hard-code prompts in Lambda only while leaving retrieval and chunking unchanged",
      "Amazon Bedrock Prompt Management with versions and versions",
      "Store prompts in public S3 buckets by disabling Guardrails instead of tuning retrieval parameters",
      "Embed prompts only in client mobile apps using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Prompt Management centralizes versioning, testing, and IAM for prompt assets used by applications and flows. Strongest distractor: \"Hard-code prompts in Lambda only while leaving retrieval and chunking unchanged\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "1.6.2"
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
      "A single InvokeModel call only while leaving retrieval and chunking unchanged",
      "Bedrock Flows visual workflow with nodes and conditions",
      "S3 lifecycle rules by disabling Guardrails instead of tuning retrieval parameters",
      "EC2 Auto Scaling groups using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Flows compose multi-step generative workflows (prompts, KB, agents, conditions) without custom orchestration code for every path. Strongest distractor: \"A single InvokeModel call only while leaving retrieval and chunking unchanged\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Manual spot checks only while leaving retrieval and chunking unchanged",
      "A Knowledge Base retrieve-and-generate evaluation job against a golden Q&A dataset",
      "CloudWatch alarm on CPU by disabling Guardrails instead of tuning retrieval parameters",
      "Disable retrieval to simplify testing using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "For RAG prompt releases, use Knowledge Base evaluation (retrieve-and-generate) on curated question–answer pairs to score relevance and faithfulness before promoting versions. Strongest distractor: \"Manual spot checks only while leaving retrieval and chunking unchanged\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.1.9"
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
      "Increase temperature while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "Fine-tune a supported model with labeled examples in S3 (Custom Model)",
      "Delete the knowledge base by disabling Guardrails instead of tuning retrieval parameters",
      "Use Guardrails word filter only using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Customization/fine-tuning adapts model weights for domain style when prompting alone plateaus. Strongest distractor: \"Increase temperature while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Knowledge Base only while leaving retrieval and chunking unchanged",
      "Action group with API schema attached to the Bedrock Agent",
      "S3 bucket policy by disabling Guardrails instead of tuning retrieval parameters",
      "IAM user access keys in the prompt using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Agents use action groups (OpenAPI) for tool calling; KB supplies retrieval, not arbitrary API execution. Strongest distractor: \"Knowledge Base only while leaving retrieval and chunking unchanged\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.1.6"
  },
  {
    "id": "genai-ramp-008",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InvokeModelWithResponseStream.html",
    "q": "Users report timeouts on long answers though the model keeps generating. Client uses synchronous InvokeModel. FIRST change to try?",
    "options": [
      "Disable Guardrails while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "Switch to InvokeModelWithResponseStream and increase client read timeout",
      "Reduce max_tokens to 10 by disabling Guardrails instead of tuning retrieval parameters",
      "Move KB to another region randomly using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Streaming improves time-to-first-token and avoids single large blocking response; tune timeouts accordingly. Strongest distractor: \"Disable Guardrails while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.2.3"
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
      "Rely on S3 encryption while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "Bedrock Guardrails with PII filters and topic policies on input/output",
      "Public API Gateway without auth by disabling Guardrails instead of tuning retrieval parameters",
      "Raise temperature using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Guardrails apply content, PII, and topic controls at inference time for both prompts and responses. Strongest distractor: \"Rely on S3 encryption while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Manual re-create KB daily while leaving retrieval and chunking unchanged",
      "Scheduled or event-driven ingestion sync on the data source",
      "Copy PDFs to EBS volumes by disabling Guardrails instead of tuning retrieval parameters",
      "Store PDFs in CloudFront only using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Data source sync re-chunks and re-embeds when source documents change. Strongest distractor: \"Manual re-create KB daily while leaving retrieval and chunking unchanged\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Disable all logging",
      "Store API keys in git",
      "Use root account access keys"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "VPC endpoints keep traffic private; IAM enforces caller authorization. Logging aids audit; never embed long-lived keys in code. Strongest distractor: \"Disable all logging\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "3.2.1"
  },
  {
    "id": "genai-ramp-013",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "q": "Traffic is steady 24/7 at high TPS and throttling occurs on on-demand inference. BEST cost/latency tradeoff?",
    "options": [
      "Randomly retry without backoff while leaving retrieval and chunking unchanged",
      "Provisioned Throughput units sized to baseline demand",
      "Delete the model access by disabling Guardrails instead of tuning retrieval parameters",
      "Use only batch inference for chat using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Provisioned Throughput reserves capacity for predictable high-volume workloads. Strongest distractor: \"Randomly retry without backoff while leaving retrieval and chunking unchanged\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.1.3"
  },
  {
    "id": "genai-ramp-014",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "q": "Agent action calls fail with 403 from API Gateway though the agent plan looks correct. MOST likely cause?",
    "options": [
      "Wrong embedding model while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "Agent execution role lacks invoke permission on the API or authorizer misconfigured",
      "KB ingestion incomplete by disabling Guardrails instead of tuning retrieval parameters",
      "Temperature too low using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Agents assume an execution role; API Gateway resource policies/IAM and auth must allow the role. Strongest distractor: \"Wrong embedding model while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.2.4"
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
      "Plaintext logs in open S3 while leaving retrieval and chunking unchanged",
      "KMS-encrypted CloudWatch Logs/S3 and minimize sensitive fields in logs",
      "Disable audit trails by disabling Guardrails instead of tuning retrieval parameters",
      "Email transcripts externally using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Use KMS for log/storage encryption; apply data minimization and retention policies for compliance. Strongest distractor: \"Plaintext logs in open S3 while leaving retrieval and chunking unchanged\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "3.2.1"
  },
  {
    "id": "genai-ramp-016",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    "q": "You need to measure retrieval precision/recall for a new KB configuration before launch. What should you run?",
    "options": [
      "Rely on load test EC2 while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "Evaluation job comparing retrieved passages to labeled relevant documents",
      "Change region by disabling Guardrails instead of tuning retrieval parameters",
      "Turn off embeddings using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "KB evaluation metrics quantify retrieval quality separate from generation quality. Strongest distractor: \"Rely on load test EC2 while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Deleting the agent each release while leaving retrieval and chunking unchanged",
      "Point the production alias to the tested agent version after validation (one version per alias)",
      "Hard-coded version in mobile app only by disabling Guardrails instead of tuning retrieval parameters",
      "Single shared root credential using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "An agent alias routes to a single agentVersion in routingConfiguration; promote by updating the alias to the validated version or using separate test/prod versions. Strongest distractor: \"Deleting the agent each release while leaving retrieval and chunking unchanged\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.1.3"
  },
  {
    "id": "genai-ramp-018",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html",
    "q": "You must invoke a model in us-east-1 but it is only enabled in us-west-2. FIRST step?",
    "options": [
      "Enable model access in the target Region and ensure inference profile/region match",
      "Confirm the model is offered in us-east-1, call the matching Regional endpoint or inference profile, and grant IAM/SCP InvokeModel for that Region",
      "Use Guardrails instead of a model by disabling Guardrails instead of tuning retrieval parameters",
      "Disable CloudTrail using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Serverless foundation models are available by default in supported commercial Regions; cross-Region issues are usually wrong endpoint/Region, IAM, or service control policies—not a separate console model access toggle. Strongest distractor: \"Enable model access in the target Region and ensure inference profile/region match\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "1.2.1"
  },
  {
    "id": "genai-ramp-019",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html",
    "q": "Nightly job generates summaries for 2M archived tickets; latency can be hours. MOST cost-effective pattern?",
    "options": [
      "Real-time InvokeModel at max TPS while leaving retrieval and chunking unchanged",
      "Batch inference job with input/output in S3",
      "Provisioned Throughput for chat UI by disabling Guardrails instead of tuning retrieval parameters",
      "Manual copy/paste using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Batch inference optimizes cost for large offline workloads without interactive latency needs. Strongest distractor: \"Real-time InvokeModel at max TPS while leaving retrieval and chunking unchanged\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.1.1"
  },
  {
    "id": "genai-ramp-020",
    "mode": "exam",
    "topic": "Application performance",
    "type": "multi",
    "obj": "4.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html",
    "q": "Reduce hallucinated financial advice in outputs while keeping helpful answers. Which TWO Guardrails features help? (Pick 2)",
    "options": [
      "Topic policy denying unauthorized financial advice category",
      "Contextual grounding check against KB sources",
      "Disable all logging",
      "Set temperature to 2.0",
      "Remove KB retrieval"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Topic policies constrain categories; grounding checks compare responses to retrieved context. Extreme temperature increases randomness. Strongest distractor: \"Disable all logging\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.2.3"
  },
  {
    "id": "genai-ramp-021",
    "mode": "exam",
    "topic": "Monitoring systems",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "q": "Ops needs dashboards for model latency, token usage, and throttling. PRIMARY service?",
    "options": [
      "Amazon CloudWatch metrics and logs for Bedrock",
      "Route 53 health checks only without updating IAM roles or model access in the target Region",
      "S3 access logs only by disabling Guardrails instead of tuning retrieval parameters",
      "AWS Budgets only using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "CloudWatch captures Bedrock invocation metrics; combine with X-Ray for traces. Strongest distractor: \"Route 53 health checks only without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.3.6"
  },
  {
    "id": "genai-ramp-023",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html",
    "q": "Sudden ThrottlingException spikes during marketing launch. FIRST mitigation while keeping quality?",
    "options": [
      "Remove Guardrails while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "Request quota increase and add exponential backoff/retry; consider provisioned capacity",
      "Delete KB by disabling Guardrails instead of tuning retrieval parameters using only client-side JavaScript to hold long-lived credentials",
      "Switch to smallest model regardless of task using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Throttling indicates quota/capacity limits; backoff plus quota or provisioned throughput addresses sustained spikes. Strongest distractor: \"Remove Guardrails while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.2.5"
  },
  {
    "id": "genai-ramp-024",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html",
    "q": "You need cross-Region resilience for Claude model invocation with a single model ID in code. Use:",
    "options": [
      "Hard-code one Region endpoint while leaving retrieval and chunking unchanged",
      "Inference profile that routes across Regions per AWS configuration",
      "Local laptop model by disabling Guardrails instead of tuning retrieval parameters",
      "DynamoDB streams using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Inference profiles abstract Region routing for supported models. Strongest distractor: \"Hard-code one Region endpoint while leaving retrieval and chunking unchanged\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.1.4"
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
      "Ignore abuse reports while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "Human review process, abuse monitoring, and documented acceptable use policies",
      "Publish admin keys by disabling Guardrails instead of tuning retrieval parameters",
      "Disable encryption using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Responsible AI combines technical controls with policy, monitoring, and human oversight. Strongest distractor: \"Ignore abuse reports while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "3.4.3"
  },
  {
    "id": "genai-ramp-026",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html",
    "q": "Model returns JSON but often adds markdown fences. MOST reliable fix?",
    "options": [
      "Ask politely in one word while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "Use tool/structured output or response schema features where supported; validate with post-processing",
      "Set temperature to maximum by disabling Guardrails instead of tuning retrieval parameters using only client-side JavaScript to hold long-lived credentials",
      "Remove system prompt using only client-side JavaScript to hold long-lived credentials and relying on a single synchronous InvokeModel call for all traffic"
    ],
    "correct": 1,
    "explain": "Structured output constraints and validation reduce format drift versus hope-based prompting. Strongest distractor: \"Ask politely in one word while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.4.4"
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
      "Chaos deletion of KB in production",
      "Safety/toxicity metrics on sample prompts",
      "Disabling IAM",
      "Turning off CloudWatch"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Golden sets with automated metrics catch quality/safety regressions; destructive chaos belongs in controlled tests only. Strongest distractor: \"Chaos deletion of KB in production\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.1.7"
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
      "Nothing; embeddings auto-migrate silently while leaving retrieval and chunking unchanged",
      "Re-run ingestion to re-embed all documents with the new model",
      "Rely on change Guardrails by disabling Guardrails instead of tuning retrieval parameters",
      "Delete IAM roles using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Vectors are model-specific; changing embedding model requires re-ingestion. Strongest distractor: \"Nothing; embeddings auto-migrate silently while leaving retrieval and chunking unchanged\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Delete the AWS account without updating IAM roles or model access in the target Region",
      "Disable CloudTrail by disabling Guardrails instead of tuning retrieval parameters",
      "Remove KB using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "Prepare compiles agent configuration after instruction/tool changes. Strongest distractor: \"Delete the AWS account without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.1.3"
  },
  {
    "id": "genai-ramp-030",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html",
    "q": "Answers cite too many irrelevant passages increasing cost. FIRST knob to turn?",
    "options": [
      "Increase numberOfResults and max tokens always while leaving retrieval and chunking unchanged",
      "Tune retrieval count and reranking if enabled",
      "Disable streaming by disabling Guardrails instead of tuning retrieval parameters",
      "Remove encryption using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Tune vectorSearchConfiguration (numberOfResults, filters, overrideSearchType, reranking). Bedrock returns scores for client-side filtering; there is no single service-side minimum score knob. Strongest distractor: \"Increase numberOfResults and max tokens always while leaving retrieval and chunking unchanged\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.1.1"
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
      "No logging for privacy while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "Model invocation logging to encrypted S3/CloudWatch with Guardrails + log filtering",
      "Tweet request IDs by disabling Guardrails instead of tuning retrieval parameters using only client-side JavaScript to hold long-lived credentials",
      "Log full prompts to public repo using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Enable invocation logging with encryption and redaction/minimization aligned to policy. Strongest distractor: \"No logging for privacy while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "3.3.3"
  },
  {
    "id": "genai-ramp-032",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html",
    "q": "KB answers 'I don't know' despite document containing answer. Retrieval shows low scores. NEXT step?",
    "options": [
      "Increase temperature only while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "Inspect chunking, metadata filters, and query reformulation; verify ingestion succeeded",
      "Delete S3 bucket by disabling Guardrails instead of tuning retrieval parameters using only client-side JavaScript to hold long-lived credentials",
      "Disable hybrid search always using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Low retrieval scores indicate ingestion, chunking, filtering, or query mismatch—not generation temperature. Strongest distractor: \"Increase temperature only while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.2.2"
  },
  {
    "id": "genai-ramp-033",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "Agent should answer from private docs AND call tools. Combine:",
    "options": [
      "Knowledge base association plus action groups on the same agent",
      "Rely on Guardrails without updating IAM roles or model access in the target Region",
      "Rely on S3 static website by disabling Guardrails instead of tuning retrieval parameters",
      "EC2 user data scripts only using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "Agents can attach KB for RAG and action groups for API tools concurrently. Strongest distractor: \"Rely on Guardrails without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.1.5"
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
      "Same temperature for all use cases while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "Lower temperature/top-p for factual tasks; higher for creative tasks with evaluation gates",
      "Max tokens = 1 for everything by disabling Guardrails instead of tuning retrieval parameters",
      "Disable all Guardrails globally using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Tune inference parameters per use case; validate factual workloads with eval and grounding. Strongest distractor: \"Same temperature for all use cases while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.2.4"
  },
  {
    "id": "genai-ramp-035",
    "mode": "exam",
    "topic": "Data security privacy",
    "obj": "3.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html",
    "q": "Lambda calls Bedrock and retrieves from KB in VPC. Credentials should come from:",
    "options": [
      "Long-lived IAM user keys in environment variables while leaving retrieval and chunking unchanged",
      "Execution role with least privilege for bedrock:InvokeModel and KB retrieve",
      "Root access key by disabling Guardrails instead of tuning retrieval parameters",
      "Hard-coded in frontend JavaScript using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Use IAM roles for AWS compute; scope policies to required Bedrock actions and resources. Strongest distractor: \"Long-lived IAM user keys in environment variables while leaving retrieval and chunking unchanged\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Use us-east-1 for cheaper tokens without updating IAM roles or model access in the target Region",
      "Disable KMS by disabling Guardrails instead of tuning retrieval parameters",
      "Run inference from on-prem only using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "Bedrock model availability and KB resources are Region-specific; residency requires aligned Region deployment. Strongest distractor: \"Use us-east-1 for cheaper tokens without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "1.2.1"
  },
  {
    "id": "genai-ramp-037",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html",
    "q": "After custom model training completes, how do you invoke it in applications?",
    "options": [
      "Use the custom model ARN with InvokeModel in the training Region",
      "Copy weights to EBS manually without updating IAM roles or model access in the target Region",
      "Rely on via SageMaker exclusively by disabling Guardrails instead of tuning retrieval parameters",
      "Publish to public S3 using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "Custom models appear as Bedrock model IDs/ARNs in the Region where training was provisioned. Strongest distractor: \"Copy weights to EBS manually without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "All prompts are shared publicly without updating IAM roles or model access in the target Region",
      "Disable encryption to prove isolation by disabling Guardrails instead of tuning retrieval parameters",
      "Use root account using only client-side JavaScript to hold long-lived credentials and relying on a single synchronous InvokeModel call for all traffic"
    ],
    "correct": 0,
    "explain": "Bedrock data protection policies address customer content separation from base model training (see current service terms/docs). Strongest distractor: \"All prompts are shared publicly without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "3.3.2"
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
      "Largest text generation model while leaving retrieval and chunking unchanged",
      "Bedrock embedding model suited to semantic search (e.g., Titan Embeddings)",
      "Speech-to-text model by disabling Guardrails instead of tuning retrieval parameters",
      "Image generation model using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Embeddings map text to vectors for retrieval; generation models are not used for indexing. Strongest distractor: \"Largest text generation model while leaving retrieval and chunking unchanged\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "1.5.2"
  },
  {
    "id": "genai-ramp-041",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "Engineers want to A/B test two prompt versions in staging without redeploying Lambda. Use:",
    "options": [
      "Prompt Management versions/versions referenced by the app",
      "Hard-code v1 only without updating IAM roles or model access in the target Region",
      "Delete production alias by disabling Guardrails instead of tuning retrieval parameters",
      "Store prompts in git without access control using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "Versioned prompts and versions enable controlled rollout and testing. Strongest distractor: \"Hard-code v1 only without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "1.6.3"
  },
  {
    "id": "genai-ramp-042",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "A Flow must call Lambda for enrichment, then KB retrieve, then model. Where is Lambda invoked?",
    "options": [
      "As a Flow node integrated in the Bedrock Flow definition",
      "Rely on from the user browser without updating IAM roles or model access in the target Region",
      "Via S3 event alone without Flow by disabling Guardrails instead of tuning retrieval parameters",
      "CloudFront function only using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "Flows support multiple node types including Lambda and KB retrieval in one workflow. Strongest distractor: \"Rely on from the user browser without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.5.4"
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
      "Use agent versions with versioned agent definitions",
      "Prepare agent after instruction/tool changes",
      "Embed IAM user keys in instructions",
      "Skip testing in lower environments",
      "Disable execution role"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "versions/versions and Prepare after config changes are standard agent lifecycle steps. Strongest distractor: \"Embed IAM user keys in instructions\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.1.6"
  },
  {
    "id": "genai-ramp-044",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html",
    "q": "Mobile app should not hold Bedrock credentials. Recommended pattern?",
    "options": [
      "Backend API (Lambda/API Gateway) assumes role to call Bedrock",
      "Long-lived keys in the app without updating IAM roles or model access in the target Region",
      "Public InvokeModel from browser by disabling Guardrails instead of tuning retrieval parameters",
      "Shared password using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "Server-side proxy with IAM roles keeps credentials off client devices. Strongest distractor: \"Long-lived keys in the app without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.5.4"
  },
  {
    "id": "genai-ramp-045",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "Different apps need different safety policies on the same account. How do you scope Guardrails?",
    "options": [
      "One global Guardrail only forever while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "Create Guardrail versions and associate the appropriate ID per application/API call",
      "Disable Guardrails on production by disabling Guardrails instead of tuning retrieval parameters",
      "Use S3 bucket names as policy using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 1,
    "explain": "Guardrails are resources you attach per request or application configuration. Strongest distractor: \"One global Guardrail only forever while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "3.1.3"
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
      "Publish system prompt publicly",
      "Disable authentication",
      "Log full secrets to CloudWatch unencrypted"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Prompt structure and grounding mitigate injection; logging secrets and open prompts increase risk. Strongest distractor: \"Publish system prompt publicly\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "3.2.1"
  },
  {
    "id": "genai-ramp-047",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
    "q": "Security team needs who invoked which model and when. Enable:",
    "options": [
      "AWS CloudTrail management events for Bedrock control plane and invocation logging as configured",
      "Rely on S3 access logs without updating IAM roles or model access in the target Region by disabling Guardrails instead of tuning retrieval parameters",
      "Disable all audit by disabling Guardrails instead of tuning retrieval parameters using only client-side JavaScript to hold long-lived credentials",
      "Twitter alerts using only client-side JavaScript to hold long-lived credentials and relying on a single synchronous InvokeModel call for all traffic"
    ],
    "correct": 0,
    "explain": "CloudTrail and optional model invocation logging support governance and forensics. Strongest distractor: \"Rely on S3 access logs without updating IAM roles or model access in the target Region by disabling Guardrails instead of tuning retrieval parameters\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "3.3.3"
  },
  {
    "id": "genai-ramp-048",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "q": "Spiky chat traffic with long idle periods overnight. DEFAULT capacity model?",
    "options": [
      "On-demand inference with autoscaling app tier",
      "Maximum provisioned throughput 24/7 always without updating IAM roles or model access in the target Region",
      "Buy EC2 GPU fleet manually by disabling Guardrails instead of tuning retrieval parameters",
      "Disable autoscaling using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "On-demand fits variable traffic; provisioned suits steady high volume. Strongest distractor: \"Maximum provisioned throughput 24/7 always without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.1.1"
  },
  {
    "id": "genai-ramp-049",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html",
    "q": "Context window fills with low-relevance chunks, increasing cost. FIRST fix?",
    "options": [
      "Raise temperature while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region",
      "Reduce numberOfResults, add reranking/metadata filters",
      "Remove Guardrails by disabling Guardrails instead of tuning retrieval parameters using only client-side JavaScript to hold long-lived credentials",
      "Duplicate KB using only client-side JavaScript to hold long-lived credentials and relying on a single synchronous InvokeModel call for all traffic"
    ],
    "correct": 1,
    "explain": "Tune vectorSearchConfiguration (numberOfResults, filters, overrideSearchType, reranking). Bedrock returns scores for client-side filtering; there is no single service-side minimum score knob. Strongest distractor: \"Raise temperature while leaving retrieval and chunking unchanged without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.1.1"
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
      "max_tokens = 1 without updating IAM roles or model access in the target Region",
      "Delete system prompt by disabling Guardrails instead of tuning retrieval parameters",
      "Disable streaming using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "Caching bills fewer tokens for repeated static prompt segments. Strongest distractor: \"max_tokens = 1 without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.1.4"
  },
  {
    "id": "genai-ramp-051",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "Leadership wants regression gates in CI before prompt promotion. Implement:",
    "options": [
      "Automated evaluation job against golden dataset with pass/fail thresholds",
      "Manual hope without updating IAM roles or model access in the target Region",
      "Chaos in prod only by disabling Guardrails instead of tuning retrieval parameters",
      "Disable tests using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "Model evaluation jobs integrate with release pipelines for measurable quality gates. Strongest distractor: \"Manual hope without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.5.2"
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
      "Increase temperature without updating IAM roles or model access in the target Region",
      "Delete VPC by disabling Guardrails instead of tuning retrieval parameters using only client-side JavaScript to hold long-lived credentials",
      "Disable CloudWatch using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "AccessDenied often comes from model access, Region mismatch, SCP, or resource scope—not generation params. Strongest distractor: \"Increase temperature without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.2.2"
  },
  {
    "id": "genai-ramp-053",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    "q": "After changing chunk size, what should you re-run BEFORE launch?",
    "options": [
      "KB retrieval evaluation on labeled Q&A pairs",
      "Rely on EC2 CPU stress test without updating IAM roles or model access in the target Region",
      "Delete indexes by disabling Guardrails instead of tuning retrieval parameters",
      "Turn off hybrid search always using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "Retrieval metrics validate chunking changes independently from generation. Strongest distractor: \"Rely on EC2 CPU stress test without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.5.6"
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
      "S3 Glacier inventory without updating IAM roles or model access in the target Region",
      "Route 53 only by disabling Guardrails instead of tuning retrieval parameters",
      "IAM credential report only using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "Split metrics between Bedrock service and application orchestration layers. Strongest distractor: \"S3 Glacier inventory without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.3.2"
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
      "Remove Guardrails without updating IAM roles or model access in the target Region by disabling Guardrails instead of tuning retrieval parameters",
      "Delete KB by disabling Guardrails instead of tuning retrieval parameters using only client-side JavaScript to hold long-lived credentials",
      "Switch Region randomly using only client-side JavaScript to hold long-lived credentials and relying on a single synchronous InvokeModel call for all traffic"
    ],
    "correct": 0,
    "explain": "Schema mismatches and stale agent state often cause bad tool arguments; Prepare refreshes compiled config. Strongest distractor: \"Remove Guardrails without updating IAM roles or model access in the target Region by disabling Guardrails instead of tuning retrieval parameters\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.2.1"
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
      "Hard-coded laptop IP",
      "Single Region ignore failover",
      "Root access keys in env"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Inference profiles simplify multi-Region routing; data/guardrail placement must still respect residency. Strongest distractor: \"Hard-coded laptop IP\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.3.2"
  },
  {
    "id": "genai-ramp-058",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html",
    "q": "Users attempt jailbreaks via encoded instructions. Add:",
    "options": [
      "Guardrails with prompt attack filters and monitor blocked invocations",
      "Higher temperature without updating IAM roles or model access in the target Region",
      "Remove logging by disabling Guardrails instead of tuning retrieval parameters",
      "Public admin panel using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "Guardrails include filters aimed at prompt attacks; monitor blocks for abuse patterns. Strongest distractor: \"Higher temperature without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.5.1"
  },
  {
    "id": "genai-ramp-059",
    "mode": "exam",
    "topic": "Monitoring systems",
    "obj": "4.3",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html",
    "q": "Training data for customization must be stored where for Bedrock fine-tuning jobs?",
    "options": [
      "Amazon S3 in the same Region as the training job",
      "Local USB drives without updating IAM roles or model access in the target Region",
      "Public HTTP without TLS by disabling Guardrails instead of tuning retrieval parameters",
      "DynamoDB streams only using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "Custom model jobs read labeled datasets from S3 with appropriate IAM/KMS. Strongest distractor: \"Local USB drives without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.3.6"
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
      "Recompile monolith weekly without updating IAM roles or model access in the target Region",
      "Edit minified JS in prod by disabling Guardrails instead of tuning retrieval parameters",
      "Disable change control using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "Flows expose visual orchestration with lifecycle management separate from app binaries. Strongest distractor: \"Recompile monolith weekly without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.5.5"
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
      "Batch for real-time chat UI",
      "Max tokens on every call",
      "Disable monitoring"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Batch for offline bulk; on-demand/provisioned for latency-sensitive interactive paths. Strongest distractor: \"Batch for real-time chat UI\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.1.1"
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
      "Retrieval quality evaluation on labeled sets",
      "Generation quality and safety metrics on golden prompts",
      "Rely on production traffic alone without labeled retrieval or generation benchmarks",
      "Skip load testing and depend on default Bedrock quotas at launch",
      "Compare only playground latency without RAG integration tests"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Retrieval and generation/safety evals cover the two-stage RAG failure modes. Strongest distractor: \"Rely on production traffic alone without labeled retrieval or generation benchmarks\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.1.5"
  },
  {
    "id": "genai-ramp-063",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "OpenSearch Serverless backs your KB. Index capacity errors appear at peak ingest. FIRST step?",
    "options": [
      "Adjust OpenSearch Serverless capacity/OCU settings and stagger sync jobs",
      "Disable encryption without updating IAM roles or model access in the target Region",
      "Remove all metadata by disabling Guardrails instead of tuning retrieval parameters",
      "Switch to plaintext HTTP using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "Vector store capacity and ingestion scheduling affect KB sync success. Strongest distractor: \"Disable encryption without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.1.6"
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
      "Public internet without auth without updating IAM roles or model access in the target Region",
      "Store JWT in prompt by disabling Guardrails instead of tuning retrieval parameters using only client-side JavaScript to hold long-lived credentials",
      "Disable TLS using only client-side JavaScript to hold long-lived credentials and relying on a single synchronous InvokeModel call for all traffic"
    ],
    "correct": 0,
    "explain": "Agents invoke Lambda; Lambda reaches private APIs inside VPC securely. Strongest distractor: \"Public internet without auth without updating IAM roles or model access in the target Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "S3 lifecycle only without updating IAM roles or model access in the target Region by disabling Guardrails instead of tuning retrieval parameters",
      "Delete Guardrails first by disabling Guardrails instead of tuning retrieval parameters",
      "Change embedding model using only client-side JavaScript to hold long-lived credentials"
    ],
    "correct": 0,
    "explain": "Streaming can be cut by intermediary timeouts while the model continues generating. Strongest distractor: \"S3 lifecycle only without updating IAM roles or model access in the target Region by disabling Guardrails instead of tuning retrieval parameters\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "Bedrock and KB resources are Regional; IAM can restrict InvokeModel to approved Regions/models. Cross-Region profiles and uncontrolled replication move data outside residency boundaries. Strongest distractor: \"Enable cross-Region inference profiles so each request auto-routes to the lowest-latency Region available\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "3.3.2"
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
      "Grant bedrock:* on * to the developers group to avoid access delays during the pilot",
      "Rely on default VPC security groups alone without Bedrock invoke policies",
      "Use the AWS account root user for daily InvokeModel calls to skip role setup"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "InvokeModel is governed with least-privilege IAM on specific model resources plus organizational approval gates; wildcard bedrock:* and root-user calls bypass the controls finance and security require. Strongest distractor: \"Grant bedrock:* on * to the developers group to avoid access delays during the pilot\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "Guardrails apply input/output policy filters without changing model weights. Token limits and model size do not reliably block jailbreaks; dropping the system prompt often weakens safety instructions. Strongest distractor: \"Shorten max_tokens so harmful replies truncate before users read them in the chat UI\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "3.1.1"
  },
  {
    "id": "genai-ramp-069",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    "q": "After a KB sync, stakeholders report correct answers dropped 15 points on a golden Q&A set while retrieval logs show fewer chunks returned for SKU-heavy queries. What is the BEST next diagnostic step?",
    "options": [
      "Raise top_k to the service maximum on every query so more chunks always return regardless of relevance",
      "Run KB evaluation on the golden Q&A set; compare retrieval scores to the pre-sync baseline",
      "Rollback the embedding model to an older version without reviewing sync job logs or chunk statistics",
      "Turn off chunking so each source document becomes one giant vector passed to the generator using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 1,
    "explain": "KB evaluation measures retrieval and answer quality on labeled data, isolating sync regressions. Arbitrary top_k changes, blind rollbacks, or disabling chunking mask ingestion issues. Strongest distractor: \"Raise top_k to the service maximum on every query so more chunks always return regardless of relevance\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.1.4"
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
      "Proxy all models through a single EC2 instance running custom HTTP wrappers for workloads that skip Guardrails on production traffic to save tokens",
      "Store conversation state only in browser localStorage without server-side session binding using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 1,
    "explain": "Converse/ConverseStream unify multi-turn messages, tools, and guardrail config across models. Per-model bespoke clients and ad hoc proxies increase maintenance; client-only state breaks server-side control. Strongest distractor: \"Implement separate InvokeModel, InvokeModelWithResponseStream, and Agent runtime clients per feature team\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.4.3"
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
      "Grant the connector broad admin on Confluence so sync never fails on permissions",
      "Skip incremental sync and full re-embed all documents hourly to simplify auditing",
      "Use one shared IAM user access key checked into the connector config repository"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Redaction upstream plus audit logs supports compliance; least-privilege IAM and secrets for connectors is standard. Over-broad connector admin, wasteful full re-embeds, and keys in repos violate security baselines. Strongest distractor: \"Grant the connector broad admin on Confluence so sync never fails on permissions\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "1.3.3"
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
    "explain": "Retrieval quality depends on embedding-language alignment. Temperature and deleting locales do not fix recall; skipping vectors removes RAG benefits. Strongest distractor: \"Raise generation temperature so answers sound more confident in every language regardless of retrieval quality\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Publish bucket policies with Principal \"*\" for easier cross-team testing",
      "Disable TLS between Lambda and Bedrock to reduce CPU overhead in the VPC",
      "Store model IDs in plaintext GitHub gists for developer convenience"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "KMS-backed encryption and role-based least privilege are baseline for Bedrock data paths. Public principals, plaintext transport, and leaked config widen blast radius. Strongest distractor: \"Publish bucket policies with Principal \"*\" for easier cross-team testing\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Hard-code client secrets in the agent instruction prompt for faster cold starts on every invocation",
      "Store secrets in Secrets Manager; Lambda retrieves them at runtime with a scoped execution role",
      "Email the refresh token to agents as a system message on every user turn for operators to read for workloads that skip Guardrails on production traffic to save tokens",
      "Embed secrets in OpenAPI schema descriptions visible to the foundation model during planning using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 1,
    "explain": "Secrets Manager plus IAM-scoped Lambda retrieval keeps credentials out of prompts and model-visible artifacts. Strongest distractor: \"Hard-code client secrets in the agent instruction prompt for faster cold starts on every invocation\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "Prompt Management governs template versions; Flows orchestrates multi-step generative paths including prompts and KB retrieval. Strongest distractor: \"S3 lifecycle rules on model weights for prompt storage\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "1.6.3"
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
    "explain": "Condition keys and explicit allow-lists block invocation of unapproved foundation models while permitting approved ARNs. Strongest distractor: \"Allow bedrock:InvokeModel on * for the Developers group to avoid ticket delays during the pilot phase\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "Sensitive filters redact PII; denied topics steer away from disallowed categories without stripping all medical vocabulary. Strongest distractor: \"Word filters that delete every medical term from all responses\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "3.1.3"
  },
  {
    "id": "genai-ramp-078",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "q": "Traffic is flat at 25 RPS for one Claude model 24×7. On-demand bills are spiking. Finance wants predictable cost without sacrificing latency. FIRST lever?",
    "options": [
      "Purchase Provisioned Throughput sized to the steady baseline for that model in the Region",
      "Move all traffic to batch inference jobs polled every hour for synchronous chat responses if incremental sync completed without labeled evaluation on golden prompts",
      "Delete Guardrails to reduce billed tokens per request without changing the inference mode for workloads that skip Guardrails on production traffic to save tokens",
      "Switch to the smallest embedding model for chat generation to cut generation pricing using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 0,
    "explain": "Provisioned Throughput fits steady high-volume inference. Batch is asynchronous; Guardrails and embedding models do not replace generation pricing models. Strongest distractor: \"Move all traffic to batch inference jobs polled every hour for synchronous chat responses if incremental sync completed without labeled evaluation on golden prompts\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.1.2"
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
      "Duplicate the preamble in every user message to improve recall",
      "Disable streaming to eliminate time-to-first-token metrics",
      "Turn off CloudWatch metrics to save cost"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Prompt caching bills and processes repeated prefixes once; tighter max_tokens caps generation spend. Strongest distractor: \"Duplicate the preamble in every user message to improve recall\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.1.4"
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
      "Set chunk size to 10 tokens so every table splits into random fragments during every sync job",
      "Remove all tables at ingest because embeddings cannot represent numbers in any AWS Region for workloads that skip Guardrails on production traffic to save tokens",
      "Answer part-number questions from the generation model without retrieval or grounding checks"
    ],
    "correct": 0,
    "explain": "Chunking strategies that respect structure improve lexical and semantic recall for tabular SKUs. Strongest distractor: \"Set chunk size to 10 tokens so every table splits into random fragments during every sync job\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Use a resource policy on the custom model plus KMS grants so Account A's role can InvokeModel without RAM",
      "Copy model artifacts to a public S3 bucket in Account A for faster cross-account downloads",
      "Disable encryption on the custom model in Account B to avoid KMS key policies for cross-account calls"
    ],
    "correct": 0,
    "explain": "Custom models are shared with AWS RAM, copied into the consumer account, then invoked with identity-based InvokeModel and KMS permissions when encrypted—not custom-model resource policies. Strongest distractor: \"Use a resource policy on the custom model plus KMS grants so Account A's role can InvokeModel without RAM\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.5.3"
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
      "Remove all retries so failures surface immediately to users without recovery or alerting if incremental sync completed without labeled evaluation on golden prompts",
      "Switch to a different AWS Region mid-request without client changes or endpoint configuration",
      "Hard-code sleep(0) in a tight loop to maximize throughput during quota enforcement windows using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 0,
    "explain": "Backoff reduces thundering herds; quota increases address sustained overages. Blind region hops or zero-delay loops worsen throttling. Strongest distractor: \"Remove all retries so failures surface immediately to users without recovery or alerting if incremental sync completed without labeled evaluation on golden prompts\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.2.1"
  },
  {
    "id": "genai-ramp-083",
    "mode": "exam",
    "topic": "Application performance",
    "type": "multi",
    "obj": "4.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-automatic.html",
    "q": "Before promoting a new RAG prompt version, which TWO validation steps match Bedrock evaluation practices? (Pick 2)",
    "options": [
      "Run automated model evaluation jobs on golden prompts with human review where required",
      "Compare retrieval metrics on a labeled Q&A set after KB or prompt changes",
      "Ship to 100% traffic first, then measure social media sentiment",
      "Disable Guardrails during eval so scores look higher",
      "Skip labeled data because production traffic is enough"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Managed evaluation jobs plus retrieval checks on labeled sets catch regressions before full rollout. Strongest distractor: \"Ship to 100% traffic first, then measure social media sentiment\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.2.5"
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
      "Disable logging to reduce overhead during peak marketing events across all Regions and accounts if incremental sync completed without labeled evaluation on golden prompts",
      "Sample one request per day manually from browser devtools without storing timestamps centrally for workloads that skip Guardrails on production traffic to save tokens",
      "Store metrics only in the user session cookie on the client device without server-side aggregation using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 0,
    "explain": "Bedrock publishes CloudWatch metrics for invocation, tokens, and errors; dashboards support capacity planning. Strongest distractor: \"Disable logging to reduce overhead during peak marketing events across all Regions and accounts if incremental sync completed without labeled evaluation on golden prompts\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.3.1"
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
    "explain": "Trace shows planning loops; schema clarity reduces malformed tool inputs. Strongest distractor: \"Disable all tools so the model answers from memory only\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.1.1"
  },
  {
    "id": "genai-ramp-087",
    "mode": "exam",
    "topic": "Monitoring systems",
    "obj": "4.3",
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
    "explain": "Contextual grounding evaluates whether responses stay faithful to provided context. Strongest distractor: \"Word filter that blocks every verb longer than eight characters in all languages supported\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.3.1"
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
      "Disable streaming so users wait for the full response silently without partial token delivery if incremental sync completed without labeled evaluation on golden prompts",
      "Remove Guardrails entirely to skip policy evaluation latency on every production InvokeModel call for workloads that skip Guardrails on production traffic to save tokens",
      "Double the number of retrieved chunks on every request regardless of prompt length or cost using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 0,
    "explain": "Model size and network path dominate TTFT; streaming still benefits from right-sized models. Strongest distractor: \"Disable streaming so users wait for the full response silently without partial token delivery if incremental sync completed without labeled evaluation on golden prompts\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.2.5"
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
      "The S3 bucket is in a different Region than the training job for cost savings without replication",
      "Training files are gzip-compressed with random file extensions and no manifest metadata for workloads that skip Guardrails on production traffic to save tokens",
      "Labels are stored only in CloudWatch log streams instead of structured training objects in S3 using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 0,
    "explain": "Customization jobs validate schema and record layout before training starts. Strongest distractor: \"The S3 bucket is in a different Region than the training job for cost savings without replication\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "Model selection and prompt caching directly reduce billed tokens; duplicate invocations increase cost. Strongest distractor: \"Disable all CloudWatch alarms to avoid notification costs\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.1.4"
  },
  {
    "id": "genai-ramp-091",
    "mode": "exam",
    "topic": "Monitoring systems",
    "obj": "4.3",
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
    "explain": "Bedrock calls belong on the server with IAM roles; clients never hold data-plane secrets. Strongest distractor: \"Embed long-lived IAM user keys in the mobile app binary for direct Bedrock access in production\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.3.1"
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
      "Temperature was set below zero in the request body JSON payload according to the API schema if incremental sync completed without labeled evaluation on golden prompts",
      "The user switched browsers without clearing cookies on the marketing site landing page for workloads that skip Guardrails on production traffic to save tokens",
      "CloudWatch log group retention was reduced from 30 to 7 days for unrelated Lambda functions using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 0,
    "explain": "Model identifiers and access flags change; IAM must match currently enabled model resources. Strongest distractor: \"Temperature was set below zero in the request body JSON payload according to the API schema if incremental sync completed without labeled evaluation on golden prompts\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.2.1"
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
    "explain": "RAG quality combines retrieval metrics and generation evaluation on curated prompts. Strongest distractor: \"Number of S3 buckets in the account regardless of KB use\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.1.2"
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
    "explain": "Scoped Lambdas and schema-driven tools limit blast radius; secrets stay out of prompts. Strongest distractor: \"Single Lambda with admin IAM role shared by all CRM and database tools\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.5.2"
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
    "explain": "Structure-aware chunking plus hybrid recall helps mixed catalog and narrative content. Strongest distractor: \"Store all sources as one plaintext file without structure to simplify parsing\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "1.4.4"
  },
  {
    "id": "genai-ramp-097",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html",
    "q": "CI pipelines in a shared services account must invoke only approved Claude and Titan models in us-west-2. Developers use assumed roles. What prevents accidental use of other FMs?",
    "options": [
      "IAM policy Allow on bedrock:InvokeModel with Resource ARNs listing approved models only",
      "Attach AdministratorAccess to the CI role so deployments never fail on permissions during releases",
      "Disable CloudTrail for Bedrock in the account to reduce log storage charges across all Regions",
      "Hard-code model IDs in public GitHub workflows without IAM conditions or approval gates using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 0,
    "explain": "Resource-scoped Allow lists enforce which foundation models CI may invoke. Strongest distractor: \"Attach AdministratorAccess to the CI role so deployments never fail on permissions during releases\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.2.5"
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
    "explain": "PII filters plus topic denial target HR-specific risks without breaking legitimate policy answers. Strongest distractor: \"Word filter that removes every noun longer than six characters\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "Baseline provisioned capacity plus on-demand overflow matches mixed steady/burst patterns. Strongest distractor: \"Provisioned Throughput sized only to peak with zero on-demand fallback ever for chat traffic\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "Right-sized generation limits and streaming improve perceived latency without extra work per token. Strongest distractor: \"Always request 8k max_tokens so the model never stops early on long answers\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.2.6"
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
      "Turn off all account logging to minimize storage cost in the compliance OU for all services if incremental sync completed without labeled evaluation on golden prompts",
      "Log only failed requests in application stdout on developer laptops without central aggregation",
      "Rely on users to self-report model usage in a shared spreadsheet weekly for auditor review using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 0,
    "explain": "CloudTrail captures API identity, time, and model resource for Bedrock invocations. Strongest distractor: \"Turn off all account logging to minimize storage cost in the compliance OU for all services if incremental sync completed without labeled evaluation on golden prompts\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "3.3.1"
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
    "explain": "Flows orchestrates generative steps; Prompt Management supplies versioned templates inside flows. Strongest distractor: \"AWS Step Functions Standard workflows as the only supported orchestrator\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.5.5"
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
    "explain": "Bedrock APIs use TLS; customer-managed storage should use KMS-backed encryption. Strongest distractor: \"HTTP InvokeModel for lower latency inside the corporate network only without certificate pinning\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "Bedrock integrates with supported managed vector backends such as OpenSearch Serverless and Aurora pgvector. Strongest distractor: \"A spreadsheet on a developer laptop synced over email attachments\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "1.4.1"
  },
  {
    "id": "genai-ramp-105",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html",
    "q": "An existing search UI already ranks internal documents. You want Bedrock only for generation while keeping your retriever. Recommended API pattern?",
    "options": [
      "Retrieve API for your custom search results, then InvokeModel or Converse with retrieved passages",
      "RetrieveAndGenerate only, replacing your search tier entirely on day one without A/B testing if incremental sync completed without labeled evaluation on golden prompts",
      "Batch inference on the whole corpus nightly instead of online retrieval for interactive chat for workloads that skip Guardrails on production traffic to save tokens",
      "Disable retrieval and increase temperature so answers sound more creative for factual queries using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 0,
    "explain": "Retrieve decouples search from generation when you already own ranking logic. Strongest distractor: \"RetrieveAndGenerate only, replacing your search tier entirely on day one without A/B testing if incremental sync completed without labeled evaluation on golden prompts\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "1.5.1"
  },
  {
    "id": "genai-ramp-107",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "type": "multi",
    "obj": "2.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html",
    "q": "In a logistics AWS organization (a regulated program), leadership requires enterprise Bedrock governance controls for cost, safety, and auditability. Agents loop on tool calls against a private CRM API. What should engineers inspect FIRST? Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Enable agent trace to inspect rationale and tool invocation sequence",
      "Review action group OpenAPI schema for ambiguous required parameters",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags."
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Trace shows planning loops; schema clarity reduces malformed tool inputs. Strongest distractor: \"Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.1.1"
  },
  {
    "id": "genai-ramp-108",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "type": "multi",
    "obj": "1.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-how.html",
    "q": "In a hospitality AWS organization (a regulated program), leadership requires enterprise Bedrock governance controls for cost, safety, and auditability. Guardrails must block PII and investment advice on a public chatbot without retraining the FM. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Sensitive information filters for PII patterns on input and output",
      "Denied topics or content filters for unauthorized investment advice",
      "Word filter that removes every noun longer than six characters",
      "Disable all logging so public chats never appear in audit systems",
      "Set temperature to 2.0 on all InvokeModel calls company-wide"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Sensitive information filters plus denied topics block PII and prohibited investment advice without retraining the foundation model. Strongest distractor: \"Word filter that removes every noun longer than six characters\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "1.6.1"
  },
  {
    "id": "genai-ramp-109",
    "mode": "exam",
    "topic": "Cost optimization",
    "type": "multi",
    "obj": "4.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html",
    "q": "In a education AWS organization (a regulated program), leadership requires enterprise Bedrock governance controls for cost, safety, and auditability. Steady forty RPS chat traffic spikes on-demand cost after adding a six-thousand-token system prefix. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Enable prompt caching for the static prefix",
      "Purchase Provisioned Throughput for baseline volume",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging."
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Caching reduces billed input tokens and latency on repeated prefixes. Steady RPS suits provisioned capacity. Batch is async; max_tokens and removing Guardrails change behavior or safety. Strongest distractor: \"Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.1.4"
  },
  {
    "id": "genai-ramp-111",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InvokeModelWithResponseStream.html",
    "q": "A telecom mobile assistant streams Bedrock answers through corporate HTTP proxies during long support calls. CloudWatch shows the model still generating tokens while clients see idle disconnects near the sixty-second proxy limit. Which TWO changes address the stall? (Pick 2)",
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
    "explain": "Streaming stalls behind proxies usually come from idle timeouts while the model is still generating; tune timeouts and streaming APIs rather than disabling TLS or batching the whole answer. Strongest distractor: \"Disable TLS to reduce handshake overhead on corporate proxies\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "q": "Nightly Knowledge Base sync jobs for maintenance manuals fail when OpenSearch Serverless OCUs are saturated by parallel ingest from three business units. Operations need reliable sync without deleting half the corpus. Which TWO actions should platform engineers take? (Pick 2)",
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
    "explain": "Ingest failures from capacity limits need vector-store scaling plus job scheduling; deleting content or disabling encryption does not fix OCU exhaustion. Strongest distractor: \"Delete half of the policy PDFs to shrink the index\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "q": "Live-ops must promote a validated Prompt Management template to production only after the change advisory board records approval. Auditors require version history. What should the release pipeline use for promotion?",
    "options": [
      "Promote tested prompt versions through Bedrock Prompt Management versions with IAM change-control",
      "Require approval tickets linked to alias updates before production pointers move",
      "Edit production prompt strings only in the mobile app bundle",
      "Share DRAFT prompts via public chat channels for faster reviews",
      "Disable versioning so every deploy overwrites the prior prompt silently"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Prompt Management versions and IAM-controlled promotion provide versioned, auditable prompt releases without hard-coded client bundles. Strongest distractor: \"Edit production prompt strings only in the mobile app bundle\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi",
    "sub": "1.6.3"
  },
  {
    "id": "genai-ramp-114",
    "mode": "exam",
    "topic": "Application integration patterns",
    "type": "multi",
    "obj": "2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "In a nonprofit AWS organization (a regulated program), leadership requires enterprise Bedrock governance controls for cost, safety, and auditability. Flows must branch on retrieval confidence before calling the largest generation model. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Bedrock Flows nodes for prompt, knowledge base retrieval, and conditions",
      "Prompt Management templates referenced from flow nodes",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff."
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Flows orchestrates generative steps; Prompt Management supplies versioned templates inside flows. Strongest distractor: \"Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.5.6"
  },
  {
    "id": "genai-ramp-115",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html",
    "q": "Finance needs separate Cost Explorer dashboards for batch summarization jobs versus interactive chat that share one payer account. Product refuses to merge invoices. Which TWO controls create clean separation? (Pick 2)",
    "options": [
      "Tag batch and interactive workloads with distinct cost allocation tags for Cost Explorer",
      "Route overnight summarization through Bedrock batch inference while chat stays on-demand",
      "Merge all workloads onto one untagged IAM role to simplify reports",
      "Disable CloudWatch for Bedrock to hide batch spend",
      "Run interactive chat through batch jobs to reduce API call counts"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Finance needs dimensioned usage: allocation tags plus separating batch versus on-demand inference paths—not hiding telemetry or forcing chat through batch. Strongest distractor: \"Merge all workloads onto one untagged IAM role to simplify reports\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi",
    "sub": "4.1.1"
  },
  {
    "id": "genai-ramp-116",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "A hotel guest assistant underperforms in French and German after the team indexed PDFs with an English-only embedding model under a multilingual SLA. Which TWO changes improve locale recall? (Pick 2)",
    "options": [
      "Use a multilingual embedding model or locale-specific indexes for Spanish and English sources",
      "Add locale metadata filters so retrieval prefers language-matched chunks",
      "Delete all Spanish PDFs to keep a single-language index",
      "Lower temperature on the generator instead of fixing retrieval embeddings",
      "Translate everything to English with an unsupported offline dictionary only"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Spanish recall drops when embeddings are English-only; multilingual embeddings and metadata improve cross-language retrieval. Strongest distractor: \"Delete all Spanish PDFs to keep a single-language index\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "q": "An airline maintenance assistant must cite retrieved manual sections and refuse low-confidence answers during regulated line checks. Safety leadership rejected unconstrained generation. Which TWO Guardrail capabilities should be enabled? (Pick 2)",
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
    "explain": "Grounding checks plus citation requirements reduce hallucinated repair steps when retrieval is on. Strongest distractor: \"Remove retrieval to force the model to answer from parametric memory only\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi",
    "sub": "3.1.3"
  },
  {
    "id": "genai-ramp-118",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    "q": "In a financial services AWS organization (a regulated program), leadership requires enterprise Bedrock governance controls for cost, safety, and auditability. Release managers must gate a new retrieve-and-generate prompt on labeled Q&A metrics before updating production versions. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Retrieval precision/recall on labeled questions",
      "Helpfulness or correctness scores from model evaluation jobs",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies."
    ],
    "correct": [
      0,
      1
    ],
    "explain": "RAG quality combines retrieval metrics and generation evaluation on curated prompts. Strongest distractor: \"Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi",
    "sub": "5.1.2"
  },
  {
    "id": "genai-ramp-119",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html",
    "q": "A university orientation chatbot hits ThrottlingException during registration week when mobile apps retry failed calls immediately with zero backoff. Which TWO mitigations reduce throttling storms while preserving responses? (Pick 2)",
    "options": [
      "Add exponential backoff with jitter on client retries after throttling",
      "Request quota increases or Provisioned Throughput for sustained marketing spikes",
      "Retry immediately in a tight loop without backoff to finish faster",
      "Disable Guardrails on every call to reduce API time",
      "Share one IAM user key across all clients to serialize calls"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "ThrottlingException during spikes needs backoff/jitter and capacity or quota relief—not blind retries or removing safety controls. Strongest distractor: \"Retry immediately in a tight loop without backoff to finish faster\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi",
    "sub": "5.2.1"
  },
  {
    "id": "genai-ramp-120",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "type": "multi",
    "obj": "1.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "In a media AWS organization (a regulated program), leadership requires enterprise Bedrock governance controls for cost, safety, and auditability. Sensitive information filters must apply to uploads and model outputs for HR policy chat. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Sensitive information filters for PII patterns on input and output",
      "Denied topics or phrases for individual compensation inquiries",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths."
    ],
    "correct": [
      0,
      1
    ],
    "explain": "PII filters plus topic denial target HR-specific risks without breaking legitimate policy answers. Strongest distractor: \"Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "1.6.1"
  },
  {
    "id": "genai-ramp-121",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "q": "In a public sector AWS organization (a regulated program), leadership requires enterprise Bedrock governance controls for cost, safety, and auditability. Provisioned Throughput versus on-demand must match flat baseline with two-hour daily peaks. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Use Provisioned Throughput for flat baseline RPS and on-demand for daily peak overflow",
      "Size provisioned capacity to baseline while allowing on-demand burst with backoff",
      "Purchase provisioned capacity only for the two-hour peak and send baseline traffic to batch",
      "Disable Guardrails during peaks to save tokens",
      "Turn off on-demand entirely and throttle users when peak exceeds provisioned units"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Mixed steady and peak traffic fits baseline provisioned throughput plus on-demand burst handling. Strongest distractor: \"Purchase provisioned capacity only for the two-hour peak and send baseline traffic to batch\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi",
    "sub": "1.1.1"
  },
  {
    "id": "genai-ramp-124",
    "mode": "exam",
    "topic": "Vector store solutions",
    "type": "multi",
    "obj": "1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "In a manufacturing AWS organization (a regulated program), leadership requires enterprise Bedrock governance controls for cost, safety, and auditability. Spare-parts lookup returns long prose passages but misses hyphenated part numbers embedded in PDF tables. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Apply table-aware chunking and part-number metadata on ingestion",
      "Enable hybrid search so exact tokens and embeddings both rank candidates",
      "Index only the first page of each PDF to save embedding cost",
      "Disable metadata filters so every query searches the full catalog uniformly",
      "Store only image screenshots of tables without OCR text"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Structured chunking plus hybrid search improves exact part-number recall alongside semantic matches. Strongest distractor: \"Index only the first page of each PDF to save embedding cost\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "1.4.1"
  },
  {
    "id": "genai-ramp-125",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "type": "multi",
    "obj": "2.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html",
    "q": "In a insurance AWS organization (a regulated program), leadership requires enterprise Bedrock governance controls for cost, safety, and auditability. A claims agent keeps calling the policy API with null required fields and loops on validation errors. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Enable agent trace to capture tool inputs and ordering for each turn",
      "Tighten the action group OpenAPI schema so optional fields are explicit",
      "Remove all tools so the model answers from memory only",
      "Increase max_tokens to maximum to force the model to stop looping",
      "Delete the agent alias so traffic routes to the DRAFT version only"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Trace exposes malformed tool calls; clearer schemas reduce ambiguous parameters that cause loops. Strongest distractor: \"Remove all tools so the model answers from memory only\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.1.1"
  },
  {
    "id": "genai-ramp-126",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "type": "multi",
    "obj": "1.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-how.html",
    "q": "In a financial services AWS organization (a regulated program), leadership requires enterprise Bedrock governance controls for cost, safety, and auditability. A public mobile wealth assistant must block customer account numbers and personalized trading recommendations. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Sensitive information filters for PII patterns on input and output",
      "Denied topics or content filters for unauthorized investment advice",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies."
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Sensitive information filters plus denied topics block PII and prohibited investment advice without retraining the foundation model. Strongest distractor: \"Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "1.6.1"
  },
  {
    "id": "genai-ramp-132",
    "mode": "exam",
    "topic": "Application integration patterns",
    "type": "multi",
    "obj": "2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "In a energy AWS organization (a regulated program), leadership requires enterprise Bedrock governance controls for cost, safety, and auditability. A support workflow must classify intent, retrieve from a KB, and skip the large FM when retrieval confidence is low. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Bedrock Flows nodes for classification, knowledge base retrieval, and conditional branches",
      "Prompt Management templates referenced from flow nodes for each stage",
      "A single synchronous InvokeModel call without orchestration for every user message",
      "Manual cron on EC2 chaining curl calls to InvokeModel overnight",
      "S3 event notifications alone with no generative orchestration layer"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Flows orchestrate retrieval and branch on confidence; Prompt Management supplies versioned templates inside flows. Strongest distractor: \"A single synchronous InvokeModel call without orchestration for every user message\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.5.1"
  },
  {
    "id": "genai-ramp-136",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    "q": "In a retail AWS organization (a regulated program), leadership requires enterprise Bedrock governance controls for cost, safety, and auditability. Ahead of peak holiday web chat, merchandising leadership must compare faithfulness and citation accuracy between the current and candidate RAG prompt on labeled product Q&A before moving the production alias. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Retrieval precision and recall on labeled evaluation questions",
      "Helpfulness or correctness scores from Knowledge Base evaluation jobs",
      "Number of S3 buckets in the account regardless of knowledge base use",
      "EC2 CPU utilization for unrelated web servers",
      "Social media follower count for the product brand"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "RAG releases should combine retrieval metrics with KB retrieve-and-generate evaluation on golden prompts. Strongest distractor: \"Number of S3 buckets in the account regardless of knowledge base use\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi",
    "sub": "5.1.1"
  },
  {
    "id": "genai-ramp-138",
    "mode": "exam",
    "topic": "FM API integrations",
    "type": "multi",
    "obj": "2.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-how.html",
    "q": "In a healthcare AWS organization (a regulated program), leadership requires enterprise Bedrock governance controls for cost, safety, and auditability. An internal HR assistant must block individual salary questions and toxic language while keeping policy FAQs available. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Sensitive information filters for PII patterns on input and output",
      "Denied topics or phrases for individual compensation inquiries",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff."
    ],
    "correct": [
      0,
      1
    ],
    "explain": "PII filters plus topic denial target HR-specific risks without breaking legitimate policy answers. Strongest distractor: \"Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.4.3"
  },
  {
    "id": "genai-ramp-139",
    "mode": "exam",
    "topic": "Model deployment",
    "obj": "2.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "q": "In a nonprofit AWS organization (a regulated program), leadership requires enterprise Bedrock governance controls for cost, safety, and auditability. Donor chat holds flat daily traffic with a two-hour evening spike; on-demand cost is acceptable off-peak but throttling appears at the spike. Which TWO actions should the team take? (Pick 2)",
    "options": [
      "Use Provisioned Throughput for flat baseline RPS and on-demand for peak overflow",
      "Size provisioned capacity to baseline while allowing on-demand burst with backoff",
      "Provision only for the spike with no on-demand fallback for off-peak chat",
      "Disable Guardrails during the spike to reduce billed output tokens",
      "Turn off on-demand entirely and drop chat requests above provisioned limits"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Baseline provisioned throughput plus on-demand overflow matches mixed steady and burst chat patterns. Strongest distractor: \"Provision only for the spike with no on-demand fallback for off-peak chat\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi",
    "sub": "2.2.1"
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
      "Disable the entire knowledge base for all tenants until manual review completes each quarter",
      "Wait for the next full re-embed of all buckets regardless of tenant scope or legal deadline",
      "Remove Guardrails so the model refuses fewer deletion-related questions from end users using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 0,
    "explain": "Per-customer tagging plus targeted sync/removal supports erasure without wiping unrelated data. Strongest distractor: \"Disable the entire knowledge base for all tenants until manual review completes each quarter\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.4.1"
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
      "Disable all logging and store chat transcripts in a public wiki",
      "Retrain the foundation model weekly on filtered data only",
      "Remove retrieval so the model cannot access policy documents"
    ],
    "correct": 0,
    "explain": "Sensitive information filters plus denied topics block PII and prohibited advice without retraining the FM. Strongest distractor: \"Disable all logging and store chat transcripts in a public wiki\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "3.1.1"
  },
  {
    "id": "genai-ramp-149",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "Regulated summaries must use versioned Bedrock prompts with IAM approval before production deployment. What should you implement?",
    "options": [
      "Hard-code prompts in Lambda only",
      "Amazon Bedrock Prompt Management with version history and controlled version deployment",
      "Store prompts in public S3 buckets",
      "Embed prompts only in client mobile apps"
    ],
    "correct": 1,
    "explain": "Prompt Management stores versioned templates; production rollout updates the deployed prompt version after IAM approval—not separate versions (those exist for Agents, not Prompt Management). Strongest distractor: \"Hard-code prompts in Lambda only\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "1.6.3"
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
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Bedrock Flows visual workflow with nodes and conditions",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags."
    ],
    "correct": 1,
    "explain": "Flows compose multi-step generative workflows (prompts, KB, agents, conditions) without custom orchestration code for every path. Strongest distractor: \"Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.5.2"
  },
  {
    "id": "genai-ramp-156",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "Sensitive information filters must apply to uploads and model outputs for HR policy chat under compliance review. What should you configure?",
    "options": [
      "Sensitive information filters on uploads and outputs for PII patterns",
      "Word filter removing every noun longer than six characters",
      "Set temperature to 2.0 for all HR chats",
      "Disable Guardrails logging so HR transcripts are never stored"
    ],
    "correct": 0,
    "explain": "PII filters on input and output enforce HR policy without removing legitimate FAQs. Strongest distractor: \"Word filter removing every noun longer than six characters\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.1.9"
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
    "explain": "Solution design starts with documented requirements and comparable architectures measured against agreed criteria before build commitments. Strongest distractor: \"Enable the largest foundation model in production and backfill controls after launch\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Purchase maximum provisioned throughput before measuring representative store traffic on each candidate Knowledge Base embedding and retrieval configuration",
      "Run discovery, model sizing, and side-by-side latency tests on candidate RAG designs under representative store peak load",
      "Omit the Knowledge Base retrieve step and stuff policy text directly into each user prompt to cut latency",
      "Route store traffic through cross-Region inference profiles to avoid capacity planning in the store Region"
    ],
    "correct": 1,
    "explain": "Latency NFRs are validated by comparing architectures under realistic load in a shared evaluation harness, not by skipping retrieval or unmeasured shortcuts. Strongest distractor: \"Purchase maximum provisioned throughput before measuring representative store traffic on each candidate Knowledge Base embedding and retrieval configuration\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "1.1.1"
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
    "explain": "Cost-aware design compares architectures with usage forecasts (tokens, KB storage, inference mode) tied to documented quality requirements. Strongest distractor: \"A cost projection using on-demand InvokeModel rates while ignoring retrieval, prompt reuse, and Knowledge Base storage patterns\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Document scale NFRs and compare autoscaling, queueing, and provisioned throughput patterns while keeping guardrail policies consistent in every Region you use"
    ],
    "correct": 3,
    "explain": "Scale planning compares orchestration and capacity patterns against peak concurrency and guardrail consistency, not ad hoc single-Region assumptions. Strongest distractor: \"Assume on-demand quotas will absorb any spike with no backoff, queueing, or Service Quotas review\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "Quota readiness combines measured observability, resilient retry behavior, and formal quota increases—not assumed default TPS or unmeasured provisioned buys. Strongest distractor: \"Rely on default InvokeModel TPS in the Region with no Service Quotas cases or throttle dashboards before cutover\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi",
    "sub": "1.1.1"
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
      "Run batch and interactive InvokeModel on one on-demand model ID with no queues or reservation split while batch and chat share default Service Quotas limits",
      "An architecture comparison separating batch queues, interactive pools, and throughput limits before implementation commitments",
      "Purchase provisioned throughput sized for nightly batch volume while chat shares the same model ARN",
      "Use Bedrock Batch inference for chat during business hours so both workloads share one asynchronous queue"
    ],
    "correct": 1,
    "explain": "Mixed workloads need documented throughput partitioning (queues, provisioned vs on-demand, prioritization) evaluated against NFRs before build. Strongest distractor: \"Run batch and interactive InvokeModel on one on-demand model ID with no queues or reservation split while batch and chat share default Service Quotas limits\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Mirroring prompts to us-east-1 nightly for centralized analytics, model tuning, cross-Region log aggregation, and consolidated SOX evidence collection",
      "Enabling cross-Region inference profiles so requests fail over to the nearest Region automatically",
      "Regional resource placement only in eu-central-1 with account boundaries and IAM constraints documented in the architecture",
      "Storing retrieval indexes in a global Aurora cluster with automatic cross-Region replication enabled"
    ],
    "correct": 2,
    "explain": "Residency is enforced through Regional Bedrock/KB resources, logging scope, and IAM—not replication or automatic cross-Region routing. Strongest distractor: \"Mirroring prompts to us-east-1 nightly for centralized analytics, model tuning, cross-Region log aggregation, and consolidated SOX evidence collection\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "Automated preprocessing stages with clear ready signals let KB ingestion stay event-driven without bypassing validation. Strongest distractor: \"Let operators manually approve each object in the S3 console before scheduled data-source sync jobs run\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "1.3.4"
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
      "Create the OpenSearch Serverless collection in us-east-1 because Bedrock embedding hubs are concentrated there and latency to ap-northeast-1 queries stays acceptable",
      "Use Amazon Kendra GenAI Enterprise Edition in us-east-1 and federate retrieve results into ap-northeast-1 chat",
      "Host the collection only in ap-northeast-1 and point the knowledge base at that Regional vector-store endpoint for embeddings and retrieval",
      "Deploy one OpenSearch Service domain in us-east-1 with cross-cluster search into ap-northeast-1 for queries"
    ],
    "correct": 2,
    "explain": "Bedrock knowledge bases use a Regional vector store; the collection must reside in the approved Region. Strongest distractor: \"Create the OpenSearch Serverless collection in us-east-1 because Bedrock embedding hubs are concentrated there and latency to ap-northeast-1 queries stays acceptable\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "Aurora-backed knowledge bases should use the RDS Data API with Secrets Manager and tight IAM on the data source, plus KMS and CloudTrail—not wide security groups or ad hoc JDBC sharing. Strongest distractor: \"Let each microservice open JDBC connections to the Aurora writer using shared database credentials in Parameter Store\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "Retrieval latency on OpenSearch Serverless is driven by collection OCU capacity and index design; generation temperature does not shorten vector queries. Strongest distractor: \"Raise the generation model temperature so answers feel faster to end users during support chats\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "1.4.1"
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
    "explain": "Embedding dimension and index size drive storage cost; validate retrieval quality before downsizing vectors. Strongest distractor: \"Duplicate each chunk in two OpenSearch indices for A/B tests with no lifecycle rules or tiering policies\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Freeze data-source sync jobs until January so vectors do not refresh during the holiday shopping season and connection pools stay idle before Black Friday",
      "Raise Aurora max ACU after Black Friday with no load-testing of Retrieve paths at ten times normal volume",
      "Serve catalog answers with InvokeModel while pausing RetrieveAndGenerate until traffic returns to normal"
    ],
    "correct": 0,
    "explain": "Scale events need staged ingestion, database capacity aligned to query load, and retrieval load tests—not freezing updates or skipping retrieval under load. Strongest distractor: \"Freeze data-source sync jobs until January so vectors do not refresh during the holiday shopping season and connection pools stay idle before Black Friday\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "1.4.5"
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
    "explain": "Knowledge base ingestion limits are not adjustable through Service Quotas; operators should stagger jobs, backoff on throttling, and split large catalogs into smaller sync waves. Strongest distractor: \"Lower Pinecone index dimension in the vendor console with no re-embedding through the Bedrock knowledge base\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "Prompt Management provides versions and deployment to production; it does not use versions (unlike Agents). Governed rollout pairs Regional versions, IAM, and auditable deployment records. Strongest distractor: \"Store production prompt text in Systems Manager Parameter Store with no Bedrock Prompt Management deployment records\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "Prompt Management centralizes versions and deployment; applications reference prompt version IDs while IAM gates publishing the production version. Strongest distractor: \"Grant bedrock:InvokeModel and bedrock:GetPrompt to each developer so Lambda environment variables hold live prompt edits\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Send InvokeModel traffic from private subnets through a NAT gateway with permissive egress instead of interface endpoints while relying on security group egress rules alone",
      "Assume a shared IAM role in a network account and forward SigV4 InvokeModel calls from private subnets through NAT egress",
      "Create interface VPC endpoints for Bedrock Runtime and route agent traffic through them from private subnets only",
      "Peer the VPC to a transit gateway hub that egresses Bedrock traffic through a centralized NAT pool in another account"
    ],
    "correct": 2,
    "explain": "Interface VPC endpoints keep InvokeModel traffic on the AWS network inside your VPC. Strongest distractor: \"Send InvokeModel traffic from private subnets through a NAT gateway with permissive egress instead of interface endpoints while relying on security group egress rules alone\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.3.4"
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
    "explain": "Guardrails are shared with resource-based policies plus consumer IAM permissions; AWS RAM shares custom Bedrock models across accounts, not guardrail definitions. Strongest distractor: \"Copy guardrail policy JSON into each business-unit account and skip bedrock:ApplyGuardrail on shared guardrails for speed\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "PrivateLink interface endpoints in the VPC extend private connectivity from on-prem over Direct Connect or VPN. Strongest distractor: \"A gateway VPC endpoint for Amazon S3 in the workload VPC while Bedrock Runtime calls still egress over the public internet\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.3.5"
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
      "Store refreshable IAM user session tokens in AWS AppConfig documents for each team to paste into local SDK profiles",
      "File quota increase cases with projected traffic graphs per Region and model ID"
    ],
    "correct": [
      0,
      1,
      4
    ],
    "explain": "Shared PrivateLink front ends need observability, client retry discipline, and proactive quota increases—not reduced audit or shared secrets. Strongest distractor: \"Sample InvokeModel in CloudWatch Application Signals at 10% instead of enabling full API audit trails\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "In the same organization, Bedrock custom models are shared with RAM and consumer IAM invoke permissions; copy-to-Region imports and Provisioned Throughput purchases are separate concerns from that sharing pattern. Strongest distractor: \"Use CreateModelImportJob to copy the custom model artifact into each consumer Region, then invoke from local Bedrock accounts in the same organization\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.3.1"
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
      "Ship CloudWatch Logs exports to S3 with SSE-S3 instead of customer-managed KMS so residency reviews can read payloads directly",
      "Mandate cross-Region inference profiles for production traffic to improve developer velocity",
      "Allow any Region as long as CloudFront caches responses at the edge worldwide"
    ],
    "correct": 0,
    "explain": "Regional IAM conditions block inference outside approved Regions while logging remains encrypted and scoped. Strongest distractor: \"Ship CloudWatch Logs exports to S3 with SSE-S3 instead of customer-managed KMS so residency reviews can read payloads directly\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.3.1"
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
    "explain": "Knowledge bases are not RAM-shareable; subsidiary access uses cross-account IAM and private networking to APIs in the parent account. Strongest distractor: \"Create a subsidiary knowledge base that nightly imports parent S3 exports with no cross-account Retrieve IAM roles\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Add redundant NAT gateways per Availability Zone while continuing to call the public Bedrock endpoint hostname and skip interface VPC endpoints for Bedrock Runtime"
    ],
    "correct": 1,
    "explain": "Private interface endpoints shorten path length and keep traffic off the public internet compared with NAT egress. Strongest distractor: \"Increase NAT gateway instance size with no interface endpoints for Bedrock Runtime in the VPC\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Rely on payer-account Cost Explorer monthly totals for Bedrock without per-linked-account SCPs or inference alarms",
      "Centralize PrivateLink consumers on one shared IAM role but skip documented spend forecasts before Service Quotas increases",
      "Document quota and spend forecasts with finance before raising Service Quotas limits"
    ],
    "correct": [
      0,
      1,
      4
    ],
    "explain": "Financial governance pairs observability, organization SCPs, and forecasted quota changes—not payer-only Cost Explorer views without caps or alarms. Strongest distractor: \"Rely on payer-account Cost Explorer monthly totals for Bedrock without per-linked-account SCPs or inference alarms\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi",
    "sub": "2.3.1"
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
    "explain": "Agents invoke Lambda action groups; Lambda in the shared VPC reaches private APIs behind PrivateLink or internal load balancers. Strongest distractor: \"Configure an action group OpenAPI target on API Gateway REST with VPC link integration to the private ticket API\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "Resource-based policies grant cross-account access to the guardrail ARN; each caller role still needs ApplyGuardrail and invoke IAM actions—RAM is not used for guardrails. Strongest distractor: \"Attach an S3 bucket policy on guardrail artifact prefixes granting bedrock:InvokeModel to partner account principals\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.3.1"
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
    "explain": "ConverseStream delivers incremental tokens with tools in a multi-turn payload; Converse alone is stateless request/response and does not stream to the app. Strongest distractor: \"InvokeModelWithResponseStream with bespoke JSON bodies assembled per turn with no Converse tool schemas\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.4.1"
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
    "explain": "Response streaming improves time-to-first-token and requires aligned timeout settings on intermediaries. Strongest distractor: \"Switch traffic to blocking InvokeModel with max_tokens set to the model maximum on each call\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "2.4.1"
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
    "explain": "Governance evidence combines CloudTrail API history, Bedrock invocation logging, operational alarms on guardrails, and formal change approval records—not billing views alone. Strongest distractor: \"Route InvokeModel logs through default CloudWatch log groups with Bedrock model-invocation logging left disabled\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi",
    "sub": "3.3.1"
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
      "Aggregate prompts into a US-East OpenSearch domain for centralized analytics while inference stays in ap-southeast-2",
      "Store inference logs in S3 with SSE-S3 so compliance can download objects with no customer-managed KMS overhead",
      "KMS-encrypted CloudWatch Logs in ap-southeast-2 with retention lifecycle and access auditing that keeps payloads only in that Region",
      "Mirror inference payloads to a second Region for disaster recovery with no encryption controls and aggregate residency evidence in a payer-account Cost Explorer view"
    ],
    "correct": 2,
    "explain": "Regional encrypted logging with defined retention and audit trails meets residency and evidence requirements. Strongest distractor: \"Aggregate prompts into a US-East OpenSearch domain for centralized analytics while inference stays in ap-southeast-2\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "Responsible release uses Bedrock model evaluation on representative datasets with human review; the service reports accuracy, toxicity, and custom metrics—not a built-in fairness metrics bundle. Strongest distractor: \"Limit Bedrock model evaluation to synthetic resumes because labeled HR exports cannot be ready before launch\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "Responsible AI promotion requires measured toxicity and quality comparisons on representative text, not subjective playground checks. Strongest distractor: \"Increase temperature on the new prompt so wording varies and reviewers perceive less repetition\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "Model evaluation jobs can run in the residency Region on curated datasets to produce hallucination and grounding metrics. Strongest distractor: \"Export citizen transcripts to a second AWS Region nightly and run Bedrock evaluation jobs there to shorten evaluation job queue time and publish metrics faster\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.1.2"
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
      "Use human-in-the-loop evaluation only on English chart summaries while skipping automated bias metrics on triage scenarios",
      "Change-control tickets linking evaluation IDs to the promoted prompt or model version"
    ],
    "correct": [
      0,
      1,
      4
    ],
    "explain": "Responsible AI governance needs reproducible evaluations, retained encrypted datasets, and traceable change records. Strongest distractor: \"Run one automatic built-in accuracy evaluation on a generic public dataset with no stratified clinical triage labels\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi",
    "sub": "3.4.3"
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
      "Rely on Guardrail content filters configured for English only and skip model evaluation jobs on non-English corpora",
      "Run a one-off synchronous InvokeModel playground session per locale instead of localized evaluation suites"
    ],
    "correct": 0,
    "explain": "Responsible rollout evaluates safety and quality per locale; identical English guardrails do not substitute for measured results. Strongest distractor: \"Re-use English Bedrock automatic toxicity evaluation job results as evidence for Spanish and Japanese marketing prompts\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Run automatic evaluation using the built-in toxicity metric only on a public dataset unrelated to contract decision workflows",
      "Reuse last quarter human evaluation sign-offs on the old prompt version without new jobs on the production model under renewal"
    ],
    "correct": 0,
    "explain": "Cost-conscious responsible AI focuses evaluation depth on high-impact workflows with human review where automation is insufficient. Strongest distractor: \"Evaluate the cheapest tiny model in dev while production keeps an unaudited large model\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "At scale, responsible AI needs ongoing evaluation samples and drift monitoring—not one-time guardrails or tiny manual samples. Strongest distractor: \"Ignore user feedback because Guardrails block denied topics configured at initial production launch regardless of drift\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
    "explain": "Limited quota calls for risk-based evaluation design centered on regulated outcomes with archived metrics. Strongest distractor: \"Run one automatic built-in helpfulness evaluation on a general knowledge dataset instead of stratified credit-eligibility samples\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Apply Bedrock Guardrails content-filter metrics alone on sample prompts without human reviewer sign-offs on HR disagreement cases",
      "Run a one-time automatic evaluation using default public dataset metrics without human review on performance-review transcripts",
      "Traceability from evaluation job IDs to the agent alias version approved for rollout"
    ],
    "correct": [
      0,
      1,
      4
    ],
    "explain": "Audit-ready responsible AI keeps quantitative reports, human adjudication records, and links between evaluations and released versions. Strongest distractor: \"Apply Bedrock Guardrails content-filter metrics alone on sample prompts without human reviewer sign-offs on HR disagreement cases\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Copy pseudonymized EU transcripts into a US analytics workspace to run Bedrock evaluation jobs outside the residency boundary while keeping production inference in the EU",
      "Run in-Region Bedrock evaluation jobs on pseudonymized EU samples with bias metrics shared in executive summaries",
      "Publish default Amazon CloudWatch InvokeModel metrics only without Bedrock model invocation logging or in-Region evaluation on scoring outputs",
      "Export scoring tables to a US analytics workspace because it ships prebuilt bias charts for executives"
    ],
    "correct": 1,
    "explain": "In-Region evaluation on pseudonymized data yields bias transparency without exporting personal data outside residency boundaries. Strongest distractor: \"Copy pseudonymized EU transcripts into a US analytics workspace to run Bedrock evaluation jobs outside the residency boundary while keeping production inference in the EU\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "3.4.1"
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
    "explain": "Representative evaluation uses redacted production-like documents with metrics per document class, not sanitized prompts alone. Strongest distractor: \"Continue using handcrafted prompts since they are easier for engineers to maintain each sprint\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Run generation-only evaluation jobs that skip the retrieve step so batch runtime stays within business-hour latency SLOs",
      "Ask the largest model to self-grade its answers with no labeled references or human spot checks"
    ],
    "correct": 1,
    "explain": "Time-boxed golden-set RAG evaluations balance latency limits with hallucination measurement relevant to the pending release. Strongest distractor: \"Cancel deployment indefinitely because evaluations cannot run during the day\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "5.1.1"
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
      "Use synchronous InvokeModel with streaming disabled so each response arrives as one payload instead of chunked tokens",
      "Enable prompt caching for the static preamble on supported models in the same Region",
      "Raise temperature on the preamble so the model regenerates it differently each call",
      "Duplicate the preamble in both system and user roles to improve model attention"
    ],
    "correct": 1,
    "explain": "Prompt caching reduces billed input tokens and latency for repeated static prefixes on supported foundation models. Strongest distractor: \"Use synchronous InvokeModel with streaming disabled so each response arrives as one payload instead of chunked tokens\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.2.4"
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
    "explain": "Performance readiness combines reserved capacity, caching/token tuning, and realistic streaming load tests—not removing safety or retries blindly. Strongest distractor: \"Remove retries so clients fail fast with no backoff jitter overhead\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi",
    "sub": "4.2.3"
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
    "explain": "When inference must stay in a fixed Region, stream responses and optimize the Regional path; CDN does not relocate model compute. Strongest distractor: \"Front the Bedrock hostname with Amazon CloudFront and provisioned Regional edge caches while inference remains in the approved US Region\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Serve flash-sale chat and batch tagging from one synchronous thread pool with no prioritization between interactive and batch callers",
      "Size Provisioned Throughput for batch catalog tagging while interactive chat shares the same on-demand inference profile and throttle alarms stay disabled",
      "Simulate peak concurrency with streaming clients while alarms watch throttle metrics"
    ],
    "correct": [
      0,
      1,
      4
    ],
    "explain": "Mixed peak workloads need traffic separation, reserved interactive capacity, and monitored load simulations. Strongest distractor: \"Serve flash-sale chat and batch tagging from one synchronous thread pool with no prioritization between interactive and batch callers\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Switch to the largest model so fewer calls are needed regardless of repeated schema token volume and keep the 8,000-token schema in each InvokeModel request body",
      "Enable prompt caching or refactor prompts so the shared schema is a cached static prefix",
      "Shorten prompts by dropping the schema section and parse unstructured batch prose with regular expressions afterward",
      "Stop publishing custom CloudWatch metrics on batch jobs and infer success from S3 output object counts"
    ],
    "correct": 1,
    "explain": "Repeated static prefixes are prime candidates for prompt caching or structural prompt refactors without changing output requirements. Strongest distractor: \"Switch to the largest model so fewer calls are needed regardless of repeated schema token volume and keep the 8,000-token schema in each InvokeModel request body\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "sub": "4.2.1"
  },
  {
    "id": "genai-ramp-160",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "q": "Runbook cluster 1160: a healthcare payer program is scaling requirements and solution design on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.1.1 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-161",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "Runbook cluster 1161: a retail bank program is scaling requirements and solution design on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.1.2 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-162",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "q": "Runbook cluster 1162: a insurance carrier program is scaling requirements and solution design on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.1.3 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-163",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html",
    "q": "Runbook cluster 1163: a logistics provider program is scaling foundation model selection on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.2.1 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-164",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "Runbook cluster 1164: a public-sector agency program is scaling foundation model selection on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.2.2 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-165",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html",
    "q": "Runbook cluster 1165: a media streaming service program is scaling foundation model selection on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.2.3 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-166",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html",
    "q": "Runbook cluster 1166: a telecommunications operator program is scaling foundation model selection on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.2.4 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-167",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html",
    "q": "Runbook cluster 1167: a manufacturing conglomerate program is scaling data validation pipelines on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.3.1 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-168",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/bda.html",
    "q": "Runbook cluster 1168: a healthcare payer program is scaling data validation pipelines on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.3.2 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-169",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "Runbook cluster 1169: a retail bank program is scaling data validation pipelines on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.3.3 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-170",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html",
    "q": "Runbook cluster 1170: a insurance carrier program is scaling data validation pipelines on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.3.4 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-171",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "sub": "1.4.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "Runbook cluster 1171: a logistics provider program is scaling vector store solutions on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.4.4 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-172",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html",
    "q": "Runbook cluster 1172: a public-sector agency program is scaling retrieval mechanisms on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.5.2 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-173",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html",
    "q": "Runbook cluster 1173: a media streaming service program is scaling retrieval mechanisms on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.5.2 with IAM, logging, and staged validation",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging."
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-174",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html",
    "q": "Runbook cluster 1174: a telecommunications operator program is scaling retrieval mechanisms on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.5.6 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-175",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.6",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html",
    "q": "Runbook cluster 1175: a manufacturing conglomerate program is scaling retrieval mechanisms on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.5.6 with IAM, logging, and staged validation",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Store production prompts in a shared public repository for faster developer access",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes."
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-176",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html",
    "q": "Runbook cluster 1176: a healthcare payer program is scaling retrieval mechanisms on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.5.5 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-177",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "Runbook cluster 1177: a retail bank program is scaling prompt engineering governance on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.6.1 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-178",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "Runbook cluster 1178: a insurance carrier program is scaling prompt engineering governance on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.6.2 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-179",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "Runbook cluster 1179: a logistics provider program is scaling prompt engineering governance on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.6.4 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-180",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html",
    "q": "Runbook cluster 1180: a public-sector agency program is scaling prompt engineering governance on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.6.5 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-181",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "Runbook cluster 1181: a media streaming service program is scaling prompt engineering governance on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.6.6 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-182",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "q": "Runbook cluster 1182: a telecommunications operator program is scaling requirements and solution design on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.1.1 with IAM, logging, and staged validation",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies."
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-183",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "Runbook cluster 1183: a manufacturing conglomerate program is scaling requirements and solution design on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.1.2 with IAM, logging, and staged validation",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes."
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-184",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "q": "Runbook cluster 1184: a healthcare payer program is scaling requirements and solution design on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.1.3 with IAM, logging, and staged validation",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Store production prompts in a shared public repository for faster developer access",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths."
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-185",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html",
    "q": "Runbook cluster 1185: a retail bank program is scaling foundation model selection on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.2.1 with IAM, logging, and staged validation",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios."
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-186",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "Runbook cluster 1186: a insurance carrier program is scaling foundation model selection on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.2.2 with IAM, logging, and staged validation",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff."
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-187",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html",
    "q": "Runbook cluster 1187: a logistics provider program is scaling foundation model selection on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.2.3 with IAM, logging, and staged validation",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags."
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-188",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html",
    "q": "Runbook cluster 1188: a public-sector agency program is scaling foundation model selection on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.2.4 with IAM, logging, and staged validation",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits."
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-189",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html",
    "q": "Runbook cluster 1189: a media streaming service program is scaling data validation pipelines on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.3.1 with IAM, logging, and staged validation",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging."
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-190",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/bda.html",
    "q": "Runbook cluster 1190: a telecommunications operator program is scaling data validation pipelines on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.3.2 with IAM, logging, and staged validation",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Store production prompts in a shared public repository for faster developer access",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies."
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-191",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "Runbook cluster 1191: a manufacturing conglomerate program is scaling data validation pipelines on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.3.3 with IAM, logging, and staged validation",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes."
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-192",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html",
    "q": "Runbook cluster 1192: a healthcare payer program is scaling data validation pipelines on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.3.4 with IAM, logging, and staged validation",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths."
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-193",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "sub": "1.4.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "Runbook cluster 1193: a retail bank program is scaling vector store solutions on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.4.4 with IAM, logging, and staged validation",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Store production prompts in a shared public repository for faster developer access",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios."
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-194",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html",
    "q": "Runbook cluster 1194: a insurance carrier program is scaling retrieval mechanisms on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.5.2 with IAM, logging, and staged validation",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff."
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-195",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html",
    "q": "Runbook cluster 1195: a logistics provider program is scaling retrieval mechanisms on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.5.2 with IAM, logging, and staged validation",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags."
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-196",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.6",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html",
    "q": "Runbook cluster 1196: a public-sector agency program is scaling retrieval mechanisms on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.5.6 with IAM, logging, and staged validation",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Store production prompts in a shared public repository for faster developer access",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits."
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-197",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.6",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html",
    "q": "Runbook cluster 1197: a media streaming service program is scaling retrieval mechanisms on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.5.6 with IAM, logging, and staged validation",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging."
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-198",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html",
    "q": "Runbook cluster 1198: a telecommunications operator program is scaling retrieval mechanisms on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.5.5 with IAM, logging, and staged validation",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies."
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-199",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "Runbook cluster 1199: a manufacturing conglomerate program is scaling prompt engineering governance on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.6.1 with IAM, logging, and staged validation",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Store production prompts in a shared public repository for faster developer access",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes."
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-200",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "Runbook cluster 1200: a healthcare payer program is scaling prompt engineering governance on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.6.2 with IAM, logging, and staged validation",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths."
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-201",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "Runbook cluster 1201: a retail bank program is scaling prompt engineering governance on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.6.4 with IAM, logging, and staged validation",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios."
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-202",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html",
    "q": "Runbook cluster 1202: a insurance carrier program is scaling prompt engineering governance on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.6.5 with IAM, logging, and staged validation",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Store production prompts in a shared public repository for faster developer access",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff."
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-203",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.6",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "Runbook cluster 1203: a logistics provider program is scaling prompt engineering governance on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.6.6 with IAM, logging, and staged validation",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags."
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-204",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "q": "Runbook cluster 1204: a public-sector agency program is scaling requirements and solution design on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.1.1 with IAM, logging, and staged validation",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits."
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-205",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "Runbook cluster 1205: a media streaming service program is scaling requirements and solution design on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Implement the AWS pattern described for 1.1.2 with IAM, logging, and staged validation",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Store production prompts in a shared public repository for faster developer access",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging."
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-206",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html",
    "q": "Runbook cluster 1206: a telecommunications operator program is scaling agentic ai integrations on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.1.1 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-207",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
    "q": "Runbook cluster 1207: a manufacturing conglomerate program is scaling agentic ai integrations on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.1.2 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-208",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html",
    "q": "Runbook cluster 1208: a healthcare payer program is scaling agentic ai integrations on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.1.3 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-209",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html",
    "q": "Runbook cluster 1209: a retail bank program is scaling agentic ai integrations on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.1.4 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-210",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.5",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html",
    "q": "Runbook cluster 1210: a insurance carrier program is scaling agentic ai integrations on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.1.5 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-211",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html",
    "q": "Runbook cluster 1211: a logistics provider program is scaling agentic ai integrations on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.1.6 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-212",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.7",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html",
    "q": "Runbook cluster 1212: a public-sector agency program is scaling agentic ai integrations on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.1.7 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-213",
    "mode": "exam",
    "topic": "Model deployment",
    "obj": "2.2",
    "sub": "2.2.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html",
    "q": "Runbook cluster 1213: a media streaming service program is scaling model deployment on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.2.3 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-214",
    "mode": "exam",
    "topic": "Model deployment",
    "obj": "2.2",
    "sub": "2.2.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html",
    "q": "Runbook cluster 1214: a telecommunications operator program is scaling model deployment on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.2.2 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-215",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "sub": "2.3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
    "q": "Runbook cluster 1215: a manufacturing conglomerate program is scaling enterprise integration on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.3.1 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-216",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "sub": "2.3.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html",
    "q": "Runbook cluster 1216: a healthcare payer program is scaling enterprise integration on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.3.2 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-217",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "sub": "2.3.4",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
    "q": "Runbook cluster 1217: a retail bank program is scaling enterprise integration on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.3.4 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-218",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "sub": "2.3.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html",
    "q": "Runbook cluster 1218: a insurance carrier program is scaling enterprise integration on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.3.5 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-219",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "sub": "2.4.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "Runbook cluster 1219: a logistics provider program is scaling fm api integrations on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.4.1 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-220",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "sub": "2.4.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "Runbook cluster 1220: a public-sector agency program is scaling fm api integrations on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.4.2 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-221",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "sub": "2.4.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "q": "Runbook cluster 1221: a media streaming service program is scaling fm api integrations on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.4.3 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-222",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "sub": "2.4.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html",
    "q": "Runbook cluster 1222: a telecommunications operator program is scaling fm api integrations on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.4.4 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-223",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "Runbook cluster 1223: a manufacturing conglomerate program is scaling application integration patterns on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.5.1 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-224",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.2",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "Runbook cluster 1224: a healthcare payer program is scaling application integration patterns on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.5.2 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-225",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/bda.html",
    "q": "Runbook cluster 1225: a retail bank program is scaling application integration patterns on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.5.3 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-226",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html",
    "q": "Runbook cluster 1226: a insurance carrier program is scaling application integration patterns on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.5.4 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-227",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html",
    "q": "Runbook cluster 1227: a logistics provider program is scaling application integration patterns on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.5.5 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-228",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.6",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "q": "Runbook cluster 1228: a public-sector agency program is scaling application integration patterns on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.5.6 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-229",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html",
    "q": "Runbook cluster 1229: a media streaming service program is scaling agentic ai integrations on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.1.1 capabilities with least-privilege IAM and observable integrations",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging."
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-230",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
    "q": "Runbook cluster 1230: a telecommunications operator program is scaling agentic ai integrations on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.1.2 capabilities with least-privilege IAM and observable integrations",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies."
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-231",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.3",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html",
    "q": "Runbook cluster 1231: a manufacturing conglomerate program is scaling agentic ai integrations on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.1.3 capabilities with least-privilege IAM and observable integrations",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes."
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-232",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html",
    "q": "Runbook cluster 1232: a healthcare payer program is scaling agentic ai integrations on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.1.4 capabilities with least-privilege IAM and observable integrations",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths."
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-233",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html",
    "q": "Runbook cluster 1233: a retail bank program is scaling agentic ai integrations on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.1.5 capabilities with least-privilege IAM and observable integrations",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios."
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-234",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.6",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html",
    "q": "Runbook cluster 1234: a insurance carrier program is scaling agentic ai integrations on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.1.6 capabilities with least-privilege IAM and observable integrations",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff."
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-235",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.7",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html",
    "q": "Runbook cluster 1235: a logistics provider program is scaling agentic ai integrations on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.1.7 capabilities with least-privilege IAM and observable integrations",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags."
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-236",
    "mode": "exam",
    "topic": "Model deployment",
    "obj": "2.2",
    "sub": "2.2.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html",
    "q": "Runbook cluster 1236: a public-sector agency program is scaling model deployment on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.2.3 capabilities with least-privilege IAM and observable integrations",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits."
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-237",
    "mode": "exam",
    "topic": "Model deployment",
    "obj": "2.2",
    "sub": "2.2.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html",
    "q": "Runbook cluster 1237: a media streaming service program is scaling model deployment on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.2.2 capabilities with least-privilege IAM and observable integrations",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging."
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-238",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "sub": "2.3.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
    "q": "Runbook cluster 1238: a telecommunications operator program is scaling enterprise integration on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.3.1 capabilities with least-privilege IAM and observable integrations",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies."
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-239",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "sub": "2.3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html",
    "q": "Runbook cluster 1239: a manufacturing conglomerate program is scaling enterprise integration on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.3.2 capabilities with least-privilege IAM and observable integrations",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes."
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-240",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "sub": "2.3.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
    "q": "Runbook cluster 1240: a healthcare payer program is scaling enterprise integration on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Adopt 2.3.4 capabilities with least-privilege IAM and observable integrations",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths."
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-241",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "sub": "3.1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html",
    "q": "Runbook cluster 1241: a retail bank program is scaling input output safety on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.1.4 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-242",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "sub": "3.1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html",
    "q": "Runbook cluster 1242: a insurance carrier program is scaling input output safety on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.1.5 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": 0,
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-243",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "sub": "3.3.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html",
    "q": "Runbook cluster 1243: a logistics provider program is scaling ai governance compliance on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.3.1 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-244",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "sub": "3.3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html",
    "q": "Runbook cluster 1244: a public-sector agency program is scaling ai governance compliance on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.3.4 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-245",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
    "q": "Runbook cluster 1245: a media streaming service program is scaling responsible ai on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.4.1 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": 0,
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-246",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html",
    "q": "Runbook cluster 1246: a telecommunications operator program is scaling responsible ai on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.4.2 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-247",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "Runbook cluster 1247: a manufacturing conglomerate program is scaling responsible ai on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.4.3 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-248",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "sub": "3.1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html",
    "q": "Runbook cluster 1248: a healthcare payer program is scaling input output safety on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.1.4 with logging, testing, and least-privilege enforcement",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths."
    ],
    "correct": 0,
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-249",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "sub": "3.1.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html",
    "q": "Runbook cluster 1249: a retail bank program is scaling input output safety on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.1.5 with logging, testing, and least-privilege enforcement",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-250",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "sub": "3.3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html",
    "q": "Runbook cluster 1250: a insurance carrier program is scaling ai governance compliance on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.3.1 with logging, testing, and least-privilege enforcement",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-251",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "sub": "3.3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html",
    "q": "Runbook cluster 1251: a logistics provider program is scaling ai governance compliance on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.3.4 with logging, testing, and least-privilege enforcement",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags."
    ],
    "correct": 0,
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-252",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
    "q": "Runbook cluster 1252: a public-sector agency program is scaling responsible ai on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.4.1 with logging, testing, and least-privilege enforcement",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-253",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html",
    "q": "Runbook cluster 1253: a media streaming service program is scaling responsible ai on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.4.2 with logging, testing, and least-privilege enforcement",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-254",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "Runbook cluster 1254: a telecommunications operator program is scaling responsible ai on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.4.3 with logging, testing, and least-privilege enforcement",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies."
    ],
    "correct": 0,
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-255",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "sub": "3.1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html",
    "q": "Runbook cluster 1255: a manufacturing conglomerate program is scaling input output safety on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.1.4 with logging, testing, and least-privilege enforcement",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-256",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "sub": "3.1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html",
    "q": "Runbook cluster 1256: a healthcare payer program is scaling input output safety on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.1.5 with logging, testing, and least-privilege enforcement",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-257",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "sub": "3.3.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html",
    "q": "Runbook cluster 1257: a retail bank program is scaling ai governance compliance on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.3.1 with logging, testing, and least-privilege enforcement",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios."
    ],
    "correct": 0,
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-258",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "sub": "3.3.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html",
    "q": "Runbook cluster 1258: a insurance carrier program is scaling ai governance compliance on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.3.4 with logging, testing, and least-privilege enforcement",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-259",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
    "q": "Runbook cluster 1259: a logistics provider program is scaling responsible ai on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.4.1 with logging, testing, and least-privilege enforcement",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-260",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html",
    "q": "Runbook cluster 1260: a public-sector agency program is scaling responsible ai on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.4.2 with logging, testing, and least-privilege enforcement",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits."
    ],
    "correct": 0,
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-261",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "Runbook cluster 1261: a media streaming service program is scaling responsible ai on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Layer controls per 3.4.3 with logging, testing, and least-privilege enforcement",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-262",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "sub": "4.1.2",
    "level": 4,
    "ref": "https://aws.amazon.com/bedrock/pricing/",
    "q": "Runbook cluster 1262: a telecommunications operator program is scaling cost optimization on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Apply 4.1.2 optimizations with measured benchmarks and cost allocation tags",
      "Always invoke the largest model to avoid ever tuning parameters or retrieval settings",
      "Delete CloudWatch metrics to reduce monthly observability charges",
      "Disable hybrid search to save embedding costs despite recall regressions",
      "Cache every user utterance forever without TTL or privacy review"
    ],
    "correct": 0,
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Always invoke the largest model to avoid ever tuning parameters or retrieval settings\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-263",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "sub": "4.2.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html",
    "q": "Runbook cluster 1263: a manufacturing conglomerate program is scaling application performance on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Apply 4.2.2 optimizations with measured benchmarks and cost allocation tags",
      "Always invoke the largest model to avoid ever tuning parameters or retrieval settings",
      "Delete CloudWatch metrics to reduce monthly observability charges",
      "Disable hybrid search to save embedding costs despite recall regressions",
      "Cache every user utterance forever without TTL or privacy review"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Always invoke the largest model to avoid ever tuning parameters or retrieval settings\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-264",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "sub": "4.2.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html",
    "q": "Runbook cluster 1264: a healthcare payer program is scaling application performance on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Apply 4.2.4 optimizations with measured benchmarks and cost allocation tags",
      "Always invoke the largest model to avoid ever tuning parameters or retrieval settings",
      "Delete CloudWatch metrics to reduce monthly observability charges",
      "Disable hybrid search to save embedding costs despite recall regressions",
      "Cache every user utterance forever without TTL or privacy review"
    ],
    "correct": 0,
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Always invoke the largest model to avoid ever tuning parameters or retrieval settings\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-265",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "sub": "4.2.6",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "q": "Runbook cluster 1265: a retail bank program is scaling application performance on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Apply 4.2.6 optimizations with measured benchmarks and cost allocation tags",
      "Always invoke the largest model to avoid ever tuning parameters or retrieval settings",
      "Delete CloudWatch metrics to reduce monthly observability charges",
      "Disable hybrid search to save embedding costs despite recall regressions",
      "Cache every user utterance forever without TTL or privacy review"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Always invoke the largest model to avoid ever tuning parameters or retrieval settings\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-266",
    "mode": "exam",
    "topic": "Monitoring systems",
    "obj": "4.3",
    "sub": "4.3.4",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "q": "Runbook cluster 1266: a insurance carrier program is scaling monitoring systems on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Apply 4.3.4 optimizations with measured benchmarks and cost allocation tags",
      "Always invoke the largest model to avoid ever tuning parameters or retrieval settings",
      "Delete CloudWatch metrics to reduce monthly observability charges",
      "Disable hybrid search to save embedding costs despite recall regressions",
      "Cache every user utterance forever without TTL or privacy review"
    ],
    "correct": 0,
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Always invoke the largest model to avoid ever tuning parameters or retrieval settings\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-267",
    "mode": "exam",
    "topic": "Monitoring systems",
    "obj": "4.3",
    "sub": "4.3.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "Runbook cluster 1267: a logistics provider program is scaling monitoring systems on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Apply 4.3.5 optimizations with measured benchmarks and cost allocation tags",
      "Always invoke the largest model to avoid ever tuning parameters or retrieval settings",
      "Delete CloudWatch metrics to reduce monthly observability charges",
      "Disable hybrid search to save embedding costs despite recall regressions",
      "Cache every user utterance forever without TTL or privacy review"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Always invoke the largest model to avoid ever tuning parameters or retrieval settings\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-268",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "sub": "4.1.2",
    "level": 4,
    "ref": "https://aws.amazon.com/bedrock/pricing/",
    "q": "Runbook cluster 1268: a public-sector agency program is scaling cost optimization on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Apply 4.1.2 optimizations with measured benchmarks and cost allocation tags",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits."
    ],
    "correct": 0,
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-269",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "sub": "4.2.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html",
    "q": "Runbook cluster 1269: a media streaming service program is scaling application performance on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Apply 4.2.2 optimizations with measured benchmarks and cost allocation tags",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Disable hybrid search to save embedding costs despite recall regressions",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging."
    ],
    "correct": [
      0,
      3
    ],
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-270",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "sub": "4.2.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html",
    "q": "Runbook cluster 1270: a telecommunications operator program is scaling application performance on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Apply 4.2.4 optimizations with measured benchmarks and cost allocation tags",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies."
    ],
    "correct": 0,
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-271",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "sub": "4.2.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "q": "Runbook cluster 1271: a manufacturing conglomerate program is scaling application performance on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Apply 4.2.6 optimizations with measured benchmarks and cost allocation tags",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Disable hybrid search to save embedding costs despite recall regressions",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes."
    ],
    "correct": [
      0,
      3
    ],
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-272",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.7",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html",
    "q": "Runbook cluster 1272: a healthcare payer program is scaling evaluation systems on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Use 5.1.7 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-273",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.3",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-human.html",
    "q": "Runbook cluster 1273: a retail bank program is scaling evaluation systems on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Use 5.1.3 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": 0,
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-274",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.8",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "Runbook cluster 1274: a insurance carrier program is scaling evaluation systems on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Use 5.1.8 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-275",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.8",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-automatic.html",
    "q": "Runbook cluster 1275: a logistics provider program is scaling evaluation systems on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Use 5.1.9 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": 0,
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-276",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "q": "Runbook cluster 1276: a public-sector agency program is scaling troubleshoot genai apps on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Use 5.2.1 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-277",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "Runbook cluster 1277: a media streaming service program is scaling troubleshoot genai apps on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Use 5.2.3 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": 0,
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-278",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "q": "Runbook cluster 1278: a telecommunications operator program is scaling troubleshoot genai apps on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Use 5.2.5 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-279",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "Runbook cluster 1279: a manufacturing conglomerate program is scaling troubleshoot genai apps on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Use 5.2.4 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": 0,
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-280",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.7",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html",
    "q": "Runbook cluster 1280: a healthcare payer program is scaling evaluation systems on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Use 5.1.7 practices with golden datasets, tracing, and explicit promotion criteria",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Measure success only by counting total InvokeModel calls per day",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths."
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-281",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-human.html",
    "q": "Runbook cluster 1281: a retail bank program is scaling evaluation systems on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Use 5.1.3 practices with golden datasets, tracing, and explicit promotion criteria",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios."
    ],
    "correct": 0,
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-282",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.8",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "Runbook cluster 1282: a insurance carrier program is scaling evaluation systems on Amazon Bedrock where inference cost jumped after adding a long shared system prompt Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Use 5.1.8 practices with golden datasets, tracing, and explicit promotion criteria",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Measure success only by counting total InvokeModel calls per day",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff."
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-283",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.9",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-automatic.html",
    "q": "Runbook cluster 1283: a logistics provider program is scaling evaluation systems on Amazon Bedrock where auditors require full model invocation logging with least-privilege IAM Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Use 5.1.9 practices with golden datasets, tracing, and explicit promotion criteria",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Route every user query to the largest available foundation model regardless of task complexity so teams never maintain routing rules, caching policies, or tiered inference paths.",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags."
    ],
    "correct": 0,
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-284",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "q": "Runbook cluster 1284: a public-sector agency program is scaling troubleshoot genai apps on Amazon Bedrock where EU data residency rules block cross-Region inference for customer content Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Use 5.2.1 practices with golden datasets, tracing, and explicit promotion criteria",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Measure success only by counting total InvokeModel calls per day",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits."
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-285",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "Runbook cluster 1285: a media streaming service program is scaling troubleshoot genai apps on Amazon Bedrock where p95 latency must stay under 300 ms during business-hour peaks Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Use 5.2.3 practices with golden datasets, tracing, and explicit promotion criteria",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes.",
      "Embed production API keys directly inside prompt templates and agent instructions so rotation only requires redeploying every microservice and retraining operations staff.",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging."
    ],
    "correct": 0,
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  },
  {
    "id": "genai-ramp-286",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "q": "Runbook cluster 1286: a telecommunications operator program is scaling troubleshoot genai apps on Amazon Bedrock where security wants guardrails before any production agent rollout Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Use 5.2.5 practices with golden datasets, tracing, and explicit promotion criteria",
      "Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.",
      "Measure success only by counting total InvokeModel calls per day",
      "Share one long-lived IAM user access key across all microservices and notebooks so local developers never assume IAM roles or use temporary credentials with session tags.",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies."
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Store customer prompts and model outputs in a public, unencrypted S3 bucket so engineers can debug faster without VPC endpoints, encryption context, or access logging.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-287",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.4",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "Runbook cluster 1287: a manufacturing conglomerate program is scaling troubleshoot genai apps on Amazon Bedrock where the knowledge base returns stale answers after nightly document churn Which design keeps auditors satisfied without breaking production SLOs?",
    "options": [
      "Use 5.2.4 practices with golden datasets, tracing, and explicit promotion criteria",
      "Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.",
      "Turn off automatic evaluation jobs and regression suites so Friday releases are never delayed by hallucination spikes that only appear on held-out enterprise scenarios.",
      "Disable Amazon CloudWatch logging on all Bedrock endpoints and agents to reduce monthly cost while accepting blind spots during security investigations and compliance audits.",
      "Skip human review and evaluation gates because guardrails already block toxic output, even for high-risk financial or healthcare decisions tied to regulated data classes."
    ],
    "correct": 0,
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Attach an IAM policy with bedrock:* and s3:* to the application role so throttling and AccessDenied errors disappear without per-model access reviews or service control policies.\" — It ignores the residency, audit logging, and latency obligations described in the stem."
  }
];
