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
    "q": "With eu-west-1 residency required, record 5491: A Bedrock Knowledge Base chatbot answers policy FAQs well, but queries with internal part numbers (PN-44817-B) return irrelevant passages. Embeddings use a general model. What is the MOST effective fix?",
    "options": [
      "Raise temperature to 1.0 under common compliance review expectations.",
      "Enable hybrid search (semantic + keyword) on the knowledge base",
      "Switch to the largest generation model only given typical residency and logging requirements.",
      "Set retrieval results to 1 when audit evidence and IAM boundaries matter."
    ],
    "correct": 1,
    "explain": "Exact IDs are lexical; hybrid search adds keyword recall. Temperature and generation model do not fix retrieval; fewer results hurts recall."
  },
  {
    "id": "genai-ramp-002",
    "mode": "exam",
    "topic": "Foundation model selection",
    "type": "multi",
    "obj": "1.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html",
    "q": "An app sends the same 6,000-token system prompt and tool schema on every Bedrock request at ~40 RPS steady. Leadership wants lower cost and latency without changing answer quality. Which two Bedrock steps for workload ramp-002 should the team take (Pick 2)",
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
    "explain": "Caching reduces billed input tokens and latency on repeated prefixes. Steady RPS suits provisioned capacity. Batch is async; max_tokens and removing Guardrails change behavior or safety."
  },
  {
    "id": "genai-ramp-003",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "During a HIPAA readiness audit, record 5493: Teams need versioned prompts shared across dev/stage/prod with IAM-controlled updates. What should you use?",
    "options": [
      "Hard-code prompts in Lambda only given typical residency and logging requirements.",
      "Amazon Bedrock Prompt Management with versions and aliases",
      "Store prompts in public S3 buckets under common compliance review expectations.",
      "Embed prompts only in client mobile apps for most enterprise GenAI production deployments."
    ],
    "correct": 1,
    "explain": "Prompt Management centralizes versioning, testing, and IAM for prompt assets used by applications and flows."
  },
  {
    "id": "genai-ramp-004",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "For a bilingual launch in two weeks, record 5494: You must orchestrate prompt → knowledge base retrieval → model invocation with branching on confidence. Which Bedrock feature fits?",
    "options": [
      "A single InvokeModel call only when audit evidence and IAM boundaries matter.",
      "Bedrock Flows visual workflow with nodes and conditions",
      "S3 lifecycle rules for most enterprise GenAI production deployments.",
      "EC2 Auto Scaling groups given typical residency and logging requirements."
    ],
    "correct": 1,
    "explain": "Flows compose multi-step generative workflows (prompts, KB, agents, conditions) without custom orchestration code for every path."
  },
  {
    "id": "genai-ramp-005",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    "q": "With SOC2 evidence due Friday, record 5495: Before promoting a new RAG prompt to production, you need automated quality scores against a golden Q&A set. What should you use?",
    "options": [
      "Manual spot checks only under common compliance review expectations.",
      "A Knowledge Base retrieve-and-generate evaluation job against a golden Q&A dataset",
      "CloudWatch alarm on CPU given typical residency and logging requirements.",
      "Disable retrieval to simplify testing when audit evidence and IAM boundaries matter."
    ],
    "correct": 1,
    "explain": "For RAG prompt releases, use Knowledge Base evaluation (retrieve-and-generate) on curated question–answer pairs to score relevance and faithfulness before promoting aliases."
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
      "Increase temperature without updating IAM roles or model access for most enterprise GenAI production deployments.",
      "Fine-tune a supported model with labeled examples in S3 (Custom Model)",
      "Delete the knowledge base when audit evidence and IAM boundaries matter.",
      "Use Guardrails word filter only under common compliance review expectations."
    ],
    "correct": 1,
    "explain": "Customization/fine-tuning adapts model weights for domain style when prompting alone plateaus."
  },
  {
    "id": "genai-ramp-007",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html",
    "q": "With eu-west-1 residency required, record 5497: An agent must call an internal REST API to create tickets, then summarize results to the user. Which component defines the OpenAPI tool schema?",
    "options": [
      "Knowledge Base only given typical residency and logging requirements.",
      "Action group with API schema attached to the Bedrock Agent",
      "S3 bucket policy under common compliance review expectations.",
      "IAM user access keys in the prompt for most enterprise GenAI production deployments."
    ],
    "correct": 1,
    "explain": "Agents use action groups (OpenAPI) for tool calling; KB supplies retrieval, not arbitrary API execution."
  },
  {
    "id": "genai-ramp-008",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InvokeModelWithResponseStream.html",
    "q": "With SOC2 evidence due Friday, record 5498: Users report timeouts on long answers though the model keeps generating. Client uses synchronous InvokeModel. FIRST change to try?",
    "options": [
      "Disable Guardrails without updating IAM roles or model access when audit evidence and IAM boundaries matter.",
      "Switch to InvokeModelWithResponseStream and increase client read timeout",
      "Reduce max_tokens to 10 for most enterprise GenAI production deployments.",
      "Move KB to another region randomly given typical residency and logging requirements."
    ],
    "correct": 1,
    "explain": "Streaming improves time-to-first-token and avoids single large blocking response; tune timeouts accordingly."
  },
  {
    "id": "genai-ramp-009",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "Compliance requires blocking SSN patterns and denying off-topic medical advice in a HR chatbot. What should you configure?",
    "options": [
      "Only S3 encryption without updating IAM roles or model access under common compliance review expectations.",
      "Bedrock Guardrails with PII filters and topic policies on input/output",
      "Public API Gateway without auth given typical residency and logging requirements.",
      "Raise temperature when audit evidence and IAM boundaries matter."
    ],
    "correct": 1,
    "explain": "Guardrails apply content, PII, and topic controls at inference time for both prompts and responses."
  },
  {
    "id": "genai-ramp-010",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync.html",
    "q": "Under a $40k monthly cap, record 5521: New PDFs land in S3 hourly for a Knowledge Base. How do you keep vectors fresh with minimal ops?",
    "options": [
      "Manual re-create KB daily given typical residency and logging requirements.",
      "Scheduled or event-driven ingestion sync on the data source",
      "Copy PDFs to EBS volumes under common compliance review expectations.",
      "Store PDFs in CloudFront only for most enterprise GenAI production deployments."
    ],
    "correct": 1,
    "explain": "Data source sync re-chunks and re-embeds when source documents change."
  },
  {
    "id": "genai-ramp-011",
    "mode": "exam",
    "topic": "Data security privacy",
    "type": "multi",
    "obj": "3.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
    "q": "When throttles spiked last release, record 5522: A regulated workload must keep Bedrock traffic off the public internet and restrict who can invoke models. Which two Bedrock steps for workload ramp-011 should the team take (Pick 2)",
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
    "explain": "VPC endpoints keep traffic private; IAM enforces caller authorization. Logging aids audit; never embed long-lived keys in code."
  },
  {
    "id": "genai-ramp-013",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/provisioned-throughput.html",
    "q": "Traffic is steady 24/7 at high TPS and throttling occurs on on-demand inference. BEST cost/latency tradeoff?",
    "options": [
      "Randomly retry without backoff for most enterprise GenAI production deployments.",
      "Provisioned Throughput units sized to baseline demand",
      "Delete the model access when audit evidence and IAM boundaries matter.",
      "Use only batch inference for chat under common compliance review expectations."
    ],
    "correct": 1,
    "explain": "Provisioned Throughput reserves capacity for predictable high-volume workloads."
  },
  {
    "id": "genai-ramp-014",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting.html",
    "q": "Given an 800 ms P95 SLA, record 5525: Agent action calls fail with 403 from API Gateway though the agent plan looks correct. MOST likely cause?",
    "options": [
      "Wrong embedding model without updating IAM roles or model access given typical residency and logging requirements.",
      "Agent execution role lacks invoke permission on the API or authorizer misconfigured",
      "KB ingestion incomplete under common compliance review expectations.",
      "Temperature too low for most enterprise GenAI production deployments."
    ],
    "correct": 1,
    "explain": "Agents assume an execution role; API Gateway resource policies/IAM and auth must allow the role."
  },
  {
    "id": "genai-ramp-015",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html",
    "q": "At 500 RPS next quarter, record 5526: Customer contracts require encryption of prompts/responses at rest in your logging pipeline. What should you implement?",
    "options": [
      "Plaintext logs in open S3 when audit evidence and IAM boundaries matter.",
      "KMS-encrypted CloudWatch Logs/S3 and minimize sensitive fields in logs",
      "Disable audit trails for most enterprise GenAI production deployments.",
      "Email transcripts externally given typical residency and logging requirements."
    ],
    "correct": 1,
    "explain": "Use KMS for log/storage encryption; apply data minimization and retention policies for compliance."
  },
  {
    "id": "genai-ramp-016",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    "q": "After legal demanded audit trails, record 5527: You need to measure retrieval precision/recall for a new KB configuration before launch. What should you run?",
    "options": [
      "Only load test EC2 without updating IAM roles or model access under common compliance review expectations.",
      "Evaluation job comparing retrieved passages to labeled relevant documents",
      "Change region given typical residency and logging requirements.",
      "Turn off embeddings when audit evidence and IAM boundaries matter."
    ],
    "correct": 1,
    "explain": "KB evaluation metrics quantify retrieval quality separate from generation quality."
  },
  {
    "id": "genai-ramp-017",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/deploy-agent.html",
    "q": "As hybrid search rolls out, record 5528: Blue/green deployment for a Bedrock Agent serving production traffic requires:",
    "options": [
      "Deleting the agent each release for most enterprise GenAI production deployments.",
      "Point the production alias to the tested agent version after validation (one version per alias)",
      "Hard-coded version in mobile app only when audit evidence and IAM boundaries matter.",
      "Single shared root credential under common compliance review expectations."
    ],
    "correct": 1,
    "explain": "An agent alias routes to a single agentVersion in routingConfiguration; promote by updating the alias to the validated version or using separate test/prod aliases."
  },
  {
    "id": "genai-ramp-018",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html",
    "q": "With PCI scope on prompts, record 5529: You must invoke a model in us-east-1 but it is only enabled in us-west-2. FIRST step?",
    "options": [
      "Enable model access and ensure inference profile/region match given typical residency and logging requirements.",
      "Confirm the model is offered in us-east-1, call the matching Regional endpoint or inference profile, and grant IAM/SCP InvokeModel for that Region",
      "Use Guardrails instead of a model under common compliance review expectations.",
      "Disable CloudTrail for most enterprise GenAI production deployments."
    ],
    "correct": 1,
    "explain": "Serverless foundation models are available by default in supported commercial Regions; cross-Region issues are usually wrong endpoint/Region, IAM, or service control policies—not a separate console model access toggle."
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
      "Real-time InvokeModel at max TPS when audit evidence and IAM boundaries matter.",
      "Batch inference job with input/output in S3",
      "Provisioned Throughput for chat UI for most enterprise GenAI production deployments.",
      "Manual copy/paste given typical residency and logging requirements."
    ],
    "correct": 1,
    "explain": "Batch inference optimizes cost for large offline workloads without interactive latency needs."
  },
  {
    "id": "genai-ramp-020",
    "mode": "exam",
    "topic": "Input output safety",
    "type": "multi",
    "obj": "3.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html",
    "q": "While agents move to production aliases, record 5552: Reduce hallucinated financial advice in outputs while keeping helpful answers. Which two Bedrock steps for workload ramp-020 should the team take (Pick 2)",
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
    "explain": "Topic policies constrain categories; grounding checks compare responses to retrieved context. Extreme temperature increases randomness."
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
      "Route 53 health checks only without updating IAM roles or model access",
      "S3 access logs only",
      "AWS Budgets only"
    ],
    "correct": 0,
    "explain": "CloudWatch captures Bedrock invocation metrics; combine with X-Ray for traces."
  },
  {
    "id": "genai-ramp-023",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/service-quotas.html",
    "q": "Sudden ThrottlingException spikes during marketing launch. FIRST mitigation while keeping quality?",
    "options": [
      "Remove Guardrails without updating IAM roles or model access under common compliance review expectations.",
      "Request quota increase and add exponential backoff/retry; consider provisioned capacity",
      "Delete KB given typical residency and logging requirements.",
      "Switch to smallest model regardless of task when audit evidence and IAM boundaries matter."
    ],
    "correct": 1,
    "explain": "Throttling indicates quota/capacity limits; backoff plus quota or provisioned throughput addresses sustained spikes."
  },
  {
    "id": "genai-ramp-024",
    "mode": "exam",
    "topic": "Model deployment",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html",
    "q": "When throttles spiked last release, record 5556: You need cross-Region resilience for Claude model invocation with a single model ID in code. Use:",
    "options": [
      "Hard-code one Region endpoint for most enterprise GenAI production deployments.",
      "Inference profile that routes across Regions per AWS configuration",
      "Local laptop model when audit evidence and IAM boundaries matter.",
      "DynamoDB streams under common compliance review expectations."
    ],
    "correct": 1,
    "explain": "Inference profiles abstract Region routing for supported models."
  },
  {
    "id": "genai-ramp-025",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/responsible-use.html",
    "q": "Product policy bans generating instructions for weapons. Besides Guardrails, what governance practice is REQUIRED?",
    "options": [
      "Ignore abuse reports without updating IAM roles or model access given typical residency and logging requirements.",
      "Human review process, abuse monitoring, and documented acceptable use policies",
      "Publish admin keys under common compliance review expectations.",
      "Disable encryption for most enterprise GenAI production deployments."
    ],
    "correct": 1,
    "explain": "Responsible AI combines technical controls with policy, monitoring, and human oversight."
  },
  {
    "id": "genai-ramp-026",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering.html",
    "q": "As latency SLOs tighten this sprint, record 5558: Model returns JSON but often adds markdown fences. MOST reliable fix?",
    "options": [
      "Ask politely in one word without updating IAM roles or model access when audit evidence and IAM boundaries matter.",
      "Use tool/structured output or response schema features where supported; validate with post-processing",
      "Set temperature to maximum for most enterprise GenAI production deployments.",
      "Remove system prompt and relying on a single synchronous InvokeModel call for all traffic given typical residency and logging requirements."
    ],
    "correct": 1,
    "explain": "Structured output constraints and validation reduce format drift versus hope-based prompting."
  },
  {
    "id": "genai-ramp-027",
    "mode": "exam",
    "topic": "Evaluation systems",
    "type": "multi",
    "obj": "5.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "q": "With cross-account RAM in place, record 5559: Regression testing before prompt change should include which TWO? (Pick 2)",
    "options": [
      "Golden dataset automated evaluation",
      "Chaos deletion of KB in production",
      "Safety/toxicity metrics on sample prompts",
      "Disabling IAM",
      "Turning off CloudWatch"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Golden sets with automated metrics catch quality/safety regressions; destructive chaos belongs in controlled tests only."
  },
  {
    "id": "genai-ramp-028",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "Under change-freeze weekend rules, record 5560: You change embedding model for an existing Knowledge Base. Required action?",
    "options": [
      "Nothing; embeddings auto-migrate silently for most enterprise GenAI production deployments.",
      "Re-run ingestion to re-embed all documents with the new model",
      "Only change Guardrails when audit evidence and IAM boundaries matter.",
      "Delete IAM roles under common compliance review expectations."
    ],
    "correct": 1,
    "explain": "Vectors are model-specific; changing embedding model requires re-ingestion."
  },
  {
    "id": "genai-ramp-029",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-prepare.html",
    "q": "After a data residency finding, record 5561: After updating agent instructions and action schemas, what must you do before testing in console?",
    "options": [
      "Prepare the agent to rebuild internal orchestration state",
      "Delete the AWS account without updating IAM roles or model access",
      "Disable CloudTrail",
      "Remove KB"
    ],
    "correct": 0,
    "explain": "Prepare compiles agent configuration after instruction/tool changes."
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
      "Increase numberOfResults and max tokens always",
      "Tune retrieval count and reranking if enabled",
      "Disable streaming",
      "Remove encryption"
    ],
    "correct": 1,
    "explain": "Tune vectorSearchConfiguration (numberOfResults, filters, overrideSearchType, reranking). Bedrock returns scores for client-side filtering; there is no single service-side minimum score knob."
  },
  {
    "id": "genai-ramp-031",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/logging.html",
    "q": "Audit requires retaining model invocation logs with sensitive fields redacted. BEST pattern?",
    "options": [
      "No logging for privacy without updating IAM roles or model access for most enterprise GenAI production deployments.",
      "Model invocation logging to encrypted S3/CloudWatch with Guardrails + log filtering",
      "Tweet request IDs when audit evidence and IAM boundaries matter.",
      "Log full prompts to public repo under common compliance review expectations."
    ],
    "correct": 1,
    "explain": "Enable invocation logging with encryption and redaction/minimization aligned to policy."
  },
  {
    "id": "genai-ramp-032",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-troubleshooting.html",
    "q": "Under a $40k monthly cap, record 5585: KB answers 'I don't know' despite document containing answer. Retrieval shows low scores. NEXT step?",
    "options": [
      "Increase temperature only without updating IAM roles or model access given typical residency and logging requirements.",
      "Inspect chunking, metadata filters, and query reformulation; verify ingestion succeeded",
      "Delete S3 bucket under common compliance review expectations.",
      "Disable hybrid search always for most enterprise GenAI production deployments."
    ],
    "correct": 1,
    "explain": "Low retrieval scores indicate ingestion, chunking, filtering, or query mismatch—not generation temperature."
  },
  {
    "id": "genai-ramp-033",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-kb.html",
    "q": "Agent should answer from private docs AND call tools. Combine:",
    "options": [
      "Knowledge base association plus action groups on the same agent",
      "Only Guardrails without updating IAM roles or model access under common compliance review expectations.",
      "Only S3 static website for most enterprise GenAI production deployments.",
      "EC2 user data scripts only given typical residency and logging requirements."
    ],
    "correct": 0,
    "explain": "Agents can attach KB for RAG and action groups for API tools concurrently."
  },
  {
    "id": "genai-ramp-034",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html",
    "q": "Creative marketing copy needs variety; compliance summaries need determinism. How should you configure?",
    "options": [
      "Same temperature for all use cases without updating IAM roles or model access under common compliance review expectations.",
      "Lower temperature/top-p for factual tasks; higher for creative tasks with evaluation gates",
      "Max tokens = 1 for everything given typical residency and logging requirements.",
      "Disable all Guardrails globally when audit evidence and IAM boundaries matter."
    ],
    "correct": 1,
    "explain": "Tune inference parameters per use case; validate factual workloads with eval and grounding."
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
      "Long-lived IAM user keys in environment variables for most enterprise GenAI production deployments.",
      "Execution role with least privilege for bedrock:InvokeModel and KB retrieve",
      "Root access key when audit evidence and IAM boundaries matter.",
      "Hard-coded in frontend JavaScript under common compliance review expectations."
    ],
    "correct": 1,
    "explain": "Use IAM roles for AWS compute; scope policies to required Bedrock actions and resources."
  },
  {
    "id": "genai-ramp-036",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/bedrock-regions.html",
    "q": "Facing a quota increase review, record 5589: EU customer data must stay in eu-central-1 for Bedrock and KB storage. What must you verify FIRST?",
    "options": [
      "Model access and KB/data sources exist in eu-central-1",
      "Use us-east-1 for cheaper tokens without updating IAM roles or model access",
      "Disable KMS",
      "Run inference from on-prem only"
    ],
    "correct": 0,
    "explain": "Bedrock model availability and KB resources are Region-specific; residency requires aligned Region deployment."
  },
  {
    "id": "genai-ramp-037",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html",
    "q": "At 500 RPS next quarter, record 5590: After custom model training completes, how do you invoke it in applications?",
    "options": [
      "Use the custom model ARN with InvokeModel in the training Region",
      "Copy weights to EBS manually without updating IAM roles or model access",
      "Only via SageMaker exclusively",
      "Publish to public S3"
    ],
    "correct": 0,
    "explain": "Custom models appear as Bedrock model IDs/ARNs in the Region where training was provisioned."
  },
  {
    "id": "genai-ramp-039",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html",
    "q": "During a HIPAA readiness audit, record 5592: Contracts require customer content is not used to improve base FMs. Which Bedrock default applies?",
    "options": [
      "AWS does not train base models on customer content by default for Bedrock service",
      "All prompts are shared publicly without updating IAM roles or model access",
      "Disable encryption to prove isolation",
      "Use root account and relying on a single synchronous InvokeModel call for all traffic"
    ],
    "correct": 0,
    "explain": "Bedrock data protection policies address customer content separation from base model training (see current service terms/docs)."
  },
  {
    "id": "genai-ramp-040",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html",
    "q": "During a HIPAA readiness audit, record 5614: You need semantic search over support tickets in English only. FIRST model choice?",
    "options": [
      "Largest text generation model when audit evidence and IAM boundaries matter.",
      "Bedrock embedding model suited to semantic search (e.g., Titan Embeddings)",
      "Speech-to-text model for most enterprise GenAI production deployments.",
      "Image generation model given typical residency and logging requirements."
    ],
    "correct": 1,
    "explain": "Embeddings map text to vectors for retrieval; generation models are not used for indexing."
  },
  {
    "id": "genai-ramp-041",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "As latency SLOs tighten this sprint, record 5615: Engineers want to A/B test two prompt versions in staging without redeploying Lambda. Use:",
    "options": [
      "Prompt Management versions/aliases referenced by the app",
      "Hard-code v1 only without updating IAM roles or model access",
      "Delete production alias",
      "Store prompts in git without access control"
    ],
    "correct": 0,
    "explain": "Versioned prompts and aliases enable controlled rollout and testing."
  },
  {
    "id": "genai-ramp-042",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "When throttles spiked last release, record 5616: A Flow must call Lambda for enrichment, then KB retrieve, then model. Where is Lambda invoked?",
    "options": [
      "As a Flow node integrated in the Bedrock Flow definition",
      "Only from the user browser without updating IAM roles or model access",
      "Via S3 event alone without Flow",
      "CloudFront function only"
    ],
    "correct": 0,
    "explain": "Flows support multiple node types including Lambda and KB retrieval in one workflow."
  },
  {
    "id": "genai-ramp-043",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "type": "multi",
    "obj": "2.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html",
    "q": "With SOC2 evidence due Friday, record 5617: Production agent with tools needs reliable releases. Which two Bedrock steps for workload ramp-043 should the team take (Pick 2)",
    "options": [
      "Use agent aliases with versioned agent definitions",
      "Prepare agent after instruction/tool changes",
      "Embed IAM user keys in instructions",
      "Skip testing in lower environments",
      "Disable execution role"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Aliases/versions and Prepare after config changes are standard agent lifecycle steps."
  },
  {
    "id": "genai-ramp-044",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-api.html",
    "q": "During a HIPAA readiness audit, record 5618: Mobile app should not hold Bedrock credentials. Recommended pattern?",
    "options": [
      "Backend API (Lambda/API Gateway) assumes role to call Bedrock",
      "Long-lived keys in the app without updating IAM roles or model access",
      "Public InvokeModel from browser",
      "Shared password"
    ],
    "correct": 0,
    "explain": "Server-side proxy with IAM roles keeps credentials off client devices."
  },
  {
    "id": "genai-ramp-045",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-create.html",
    "q": "Different apps need different safety policies on the same account. How do you scope Guardrails?",
    "options": [
      "One global Guardrail only forever without updating IAM roles or model access under common compliance review expectations.",
      "Create Guardrail versions and associate the appropriate ID per application/API call",
      "Disable Guardrails on production given typical residency and logging requirements.",
      "Use S3 bucket names as policy when audit evidence and IAM boundaries matter."
    ],
    "correct": 1,
    "explain": "Guardrails are resources you attach per request or application configuration."
  },
  {
    "id": "genai-ramp-046",
    "mode": "exam",
    "topic": "Data security privacy",
    "type": "multi",
    "obj": "3.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/security.html",
    "q": "With eu-west-1 residency required, record 5620: Reduce prompt injection risk for a RAG assistant. Which two Bedrock steps for workload ramp-046 should the team take (Pick 2)",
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
    "explain": "Prompt structure and grounding mitigate injection; logging secrets and open prompts increase risk."
  },
  {
    "id": "genai-ramp-047",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/logging.html",
    "q": "Security team needs who invoked which model and when. Enable:",
    "options": [
      "AWS CloudTrail management events for Bedrock control plane and invocation logging as configured",
      "Only S3 access logs without updating IAM roles or model access when audit evidence and IAM boundaries matter.",
      "Disable all audit under common compliance review expectations.",
      "Twitter alerts and relying on a single synchronous InvokeModel call for all traffic for most enterprise GenAI production deployments."
    ],
    "correct": 0,
    "explain": "CloudTrail and optional model invocation logging support governance and forensics."
  },
  {
    "id": "genai-ramp-048",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/on-demand-throughput.html",
    "q": "For a bilingual launch in two weeks, record 5622: Spiky chat traffic with long idle periods overnight. DEFAULT capacity model?",
    "options": [
      "On-demand inference with autoscaling app tier",
      "Maximum provisioned throughput 24/7 always without updating IAM roles or model access",
      "Buy EC2 GPU fleet manually",
      "Disable autoscaling"
    ],
    "correct": 0,
    "explain": "On-demand fits variable traffic; provisioned suits steady high volume."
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
      "Raise temperature without updating IAM roles or model access",
      "Reduce numberOfResults, add reranking/metadata filters",
      "Remove Guardrails",
      "Duplicate KB and relying on a single synchronous InvokeModel call for all traffic"
    ],
    "correct": 1,
    "explain": "Tune vectorSearchConfiguration (numberOfResults, filters, overrideSearchType, reranking). Bedrock returns scores for client-side filtering; there is no single service-side minimum score knob."
  },
  {
    "id": "genai-ramp-050",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html",
    "q": "While agents move to production aliases, record 5645: Repeated tool definitions and system policies dominate input tokens. Enable:",
    "options": [
      "Prompt caching for stable prefixes where supported",
      "max_tokens = 1 without updating IAM roles or model access",
      "Delete system prompt",
      "Disable streaming"
    ],
    "correct": 0,
    "explain": "Caching bills fewer tokens for repeated static prompt segments."
  },
  {
    "id": "genai-ramp-051",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "q": "After a data residency finding, record 5646: Leadership wants regression gates in CI before prompt promotion. Implement:",
    "options": [
      "Automated evaluation job against golden dataset with pass/fail thresholds",
      "Manual hope without updating IAM roles or model access under common compliance review expectations.",
      "Chaos in prod only for most enterprise GenAI production deployments.",
      "Disable tests given typical residency and logging requirements."
    ],
    "correct": 0,
    "explain": "Model evaluation jobs integrate with release pipelines for measurable quality gates."
  },
  {
    "id": "genai-ramp-052",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting.html",
    "q": "With SOC2 evidence due Friday, record 5647: InvokeModel returns AccessDeniedException though IAM policy looks broad. NEXT check?",
    "options": [
      "Model access enabled in Region, SCPs, and resource ARN in policy matches model/KB",
      "Increase temperature without updating IAM roles or model access for most enterprise GenAI production deployments.",
      "Delete VPC given typical residency and logging requirements.",
      "Disable CloudWatch when audit evidence and IAM boundaries matter."
    ],
    "correct": 0,
    "explain": "AccessDenied often comes from model access, Region mismatch, SCP, or resource scope—not generation params."
  },
  {
    "id": "genai-ramp-053",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    "q": "As hybrid search rolls out, record 5648: After changing chunk size, what should you re-run BEFORE launch?",
    "options": [
      "KB retrieval evaluation on labeled Q&A pairs",
      "Only EC2 CPU stress test without updating IAM roles or model access",
      "Delete indexes",
      "Turn off hybrid search always"
    ],
    "correct": 0,
    "explain": "Retrieval metrics validate chunking changes independently from generation."
  },
  {
    "id": "genai-ramp-054",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "q": "P95 latency SLO breaches during peak. Which metrics pinpoint Bedrock vs app issues?",
    "options": [
      "CloudWatch Bedrock invocation latency/throttle metrics plus app trace spans",
      "S3 Glacier inventory without updating IAM roles or model access when audit evidence and IAM boundaries matter.",
      "Route 53 only under common compliance review expectations.",
      "IAM credential report only for most enterprise GenAI production deployments."
    ],
    "correct": 0,
    "explain": "Split metrics between Bedrock service and application orchestration layers."
  },
  {
    "id": "genai-ramp-055",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html",
    "q": "At 500 RPS next quarter, record 5650: Agent returns hallucinated API parameters though OpenAPI schema is attached. FIRST fix?",
    "options": [
      "Validate action group schema, Prepare agent, and tighten instructions to use schema fields only",
      "Remove Guardrails without updating IAM roles or model access under common compliance review expectations.",
      "Delete KB for most enterprise GenAI production deployments.",
      "Switch Region randomly and relying on a single synchronous InvokeModel call for all traffic given typical residency and logging requirements."
    ],
    "correct": 0,
    "explain": "Schema mismatches and stale agent state often cause bad tool arguments; Prepare refreshes compiled config."
  },
  {
    "id": "genai-ramp-057",
    "mode": "exam",
    "topic": "Enterprise integration",
    "type": "multi",
    "obj": "2.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html",
    "q": "With PCI scope on prompts, record 5652: Multi-Region active-active chat with one codebase model identifier. Use which TWO? (Pick 2)",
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
    "explain": "Inference profiles simplify multi-Region routing; data/guardrail placement must still respect residency."
  },
  {
    "id": "genai-ramp-058",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html",
    "q": "Under a $40k monthly cap, record 5653: Users attempt jailbreaks via encoded instructions. Add:",
    "options": [
      "Guardrails with prompt attack filters and monitor blocked invocations",
      "Higher temperature without updating IAM roles or model access when audit evidence and IAM boundaries matter.",
      "Remove logging under common compliance review expectations.",
      "Public admin panel for most enterprise GenAI production deployments."
    ],
    "correct": 0,
    "explain": "Guardrails include filters aimed at prompt attacks; monitor blocks for abuse patterns."
  },
  {
    "id": "genai-ramp-059",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models-training.html",
    "q": "Facing a quota increase review, record 5654: Training data for customization must be stored where for Bedrock fine-tuning jobs?",
    "options": [
      "Amazon S3 in the same Region as the training job",
      "Local USB drives without updating IAM roles or model access",
      "Public HTTP without TLS",
      "DynamoDB streams only"
    ],
    "correct": 0,
    "explain": "Custom model jobs read labeled datasets from S3 with appropriate IAM/KMS."
  },
  {
    "id": "genai-ramp-060",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "During a HIPAA readiness audit, record 5676: Non-technical reviewers need to adjust branching logic without redeploying Java. Prefer:",
    "options": [
      "Bedrock Flows managed in console with versioned deployments",
      "Recompile monolith weekly without updating IAM roles or model access",
      "Edit minified JS in prod",
      "Disable change control"
    ],
    "correct": 0,
    "explain": "Flows expose visual orchestration with lifecycle management separate from app binaries."
  },
  {
    "id": "genai-ramp-061",
    "mode": "exam",
    "topic": "Cost optimization",
    "type": "multi",
    "obj": "4.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html",
    "q": "Reduce spend on offline summarization AND interactive chat. Which two Bedrock steps for workload ramp-061 should the team take (Pick 2)",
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
    "explain": "Batch for offline bulk; on-demand/provisioned for latency-sensitive interactive paths."
  },
  {
    "id": "genai-ramp-062",
    "mode": "exam",
    "topic": "Evaluation systems",
    "type": "multi",
    "obj": "5.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "q": "When cache hit rate fell to 40%, record 5678: Holistic release checklist for a RAG app includes Which two Bedrock steps for workload ramp-062 should the team take (Pick 2)",
    "options": [
      "Retrieval quality evaluation on labeled sets",
      "Generation quality/safety metrics on golden prompts",
      "Delete production KB",
      "Disable IAM",
      "Turn off encryption"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Retrieval and generation/safety evals cover the two-stage RAG failure modes."
  },
  {
    "id": "genai-ramp-063",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "For a bilingual launch in two weeks, record 5679: OpenSearch Serverless backs your KB. Index capacity errors appear at peak ingest. FIRST step?",
    "options": [
      "Adjust OpenSearch Serverless capacity/OCU settings and stagger sync jobs",
      "Disable encryption without updating IAM roles or model access for most enterprise GenAI production deployments.",
      "Remove all metadata given typical residency and logging requirements.",
      "Switch to plaintext HTTP when audit evidence and IAM boundaries matter."
    ],
    "correct": 0,
    "explain": "Vector store capacity and ingestion scheduling affect KB sync success."
  },
  {
    "id": "genai-ramp-064",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-action-group.html",
    "q": "Tool calls must hit a private API in your VPC. Recommended network path?",
    "options": [
      "Lambda in VPC integrated with API Gateway private endpoint or internal ALB via action group",
      "Public internet without auth without updating IAM roles or model access given typical residency and logging requirements.",
      "Store JWT in prompt when audit evidence and IAM boundaries matter.",
      "Disable TLS and relying on a single synchronous InvokeModel call for all traffic under common compliance review expectations."
    ],
    "correct": 0,
    "explain": "Agents invoke Lambda; Lambda reaches private APIs inside VPC securely."
  },
  {
    "id": "genai-ramp-065",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/service-quotas.html",
    "q": "When throttles spiked last release, record 5681: Streaming responses stall mid-generation with no error in app logs. Check:",
    "options": [
      "Client/proxy idle timeouts vs InvokeModelWithResponseStream duration and network path",
      "S3 lifecycle only without updating IAM roles or model access when audit evidence and IAM boundaries matter.",
      "Delete Guardrails first under common compliance review expectations.",
      "Change embedding model for most enterprise GenAI production deployments."
    ],
    "correct": 0,
    "explain": "Streaming can be cut by intermediary timeouts while the model continues generating."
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
    "explain": "Bedrock and KB resources are Regional; IAM can restrict InvokeModel to approved Regions/models. Cross-Region profiles and uncontrolled replication move data outside residency boundaries."
  },
  {
    "id": "genai-ramp-067",
    "mode": "exam",
    "topic": "Foundation model selection",
    "type": "multi",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html",
    "q": "You are onboarding a new account for Bedrock: developers need Claude and Titan in us-east-1, finance wants visibility into who enabled models, and security wants no model use until approved. Which two Bedrock steps for workload ramp-067 should the team take (Pick 2)",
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
    "explain": "InvokeModel is governed with least-privilege IAM on specific model resources plus organizational approval gates; wildcard bedrock:* and root-user calls bypass the controls finance and security require."
  },
  {
    "id": "genai-ramp-068",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "As latency SLOs tighten this sprint, record 5684: A customer-facing chatbot occasionally returns toxic content when users jailbreak with role-play prompts. Leadership wants filtering without retraining the base model. What should you implement?",
    "options": [
      "Shorten max_tokens so harmful replies truncate before users read them in the chat UI",
      "Switch to a smaller foundation model because smaller models inherently refuse more jailbreak attempts",
      "Use a Bedrock Guardrail with denied topics and toxicity filters on InvokeModel",
      "Remove the system prompt so user messages are the only instructions the model receives"
    ],
    "correct": 2,
    "explain": "Guardrails apply input/output policy filters without changing model weights. Token limits and model size do not reliably block jailbreaks; dropping the system prompt often weakens safety instructions."
  },
  {
    "id": "genai-ramp-069",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    "q": "As hybrid search rolls out, record 5685: After a KB sync, stakeholders report correct answers dropped 15 points on a golden Q&A set while retrieval logs show fewer chunks returned for SKU-heavy queries. What is the BEST next diagnostic step?",
    "options": [
      "Raise top_k to the service maximum on every query so more chunks always return regardless of relevance",
      "Run KB evaluation on the golden Q&A set; compare retrieval scores to the pre-sync baseline",
      "Rollback the embedding model to an older version without reviewing sync job logs or chunk statistics",
      "Turn off chunking so each source document becomes one giant vector passed to the generator using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 1,
    "explain": "KB evaluation measures retrieval and answer quality on labeled data, isolating sync regressions. Arbitrary top_k changes, blind rollbacks, or disabling chunking mask ingestion issues."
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
      "Proxy all models through a single EC2 instance running custom HTTP wrappers",
      "Store conversation state only in browser localStorage without server-side session binding using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 1,
    "explain": "Converse/ConverseStream unify multi-turn messages, tools, and guardrail config across models. Per-model bespoke clients and ad hoc proxies increase maintenance; client-only state breaks server-side control."
  },
  {
    "id": "genai-ramp-071",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "type": "multi",
    "obj": "1.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync.html",
    "q": "A knowledge base ingests from S3 documents and Confluence via connectors. Compliance requires PII redaction before embedding and an audit trail of sync jobs. Which two Bedrock steps for workload ramp-071 should the team take (Pick 2)",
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
    "explain": "Redaction upstream plus audit logs supports compliance; least-privilege IAM and secrets for connectors is standard. Over-broad connector admin, wasteful full re-embeds, and keys in repos violate security baselines."
  },
  {
    "id": "genai-ramp-072",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "When throttles spiked last release, record 5709: A multilingual support KB must retrieve equally well in English and Spanish product docs. Current English-only embedding model hurts Spanish recall. FIRST change?",
    "options": [
      "Raise generation temperature so answers sound more confident in every language regardless of retrieval quality",
      "Select a multilingual embedding model (or per-locale indexes) aligned to document languages",
      "Delete Spanish documents to keep a single-language index size smaller and simplify chunking rules",
      "Disable vector search and rely on full-document prompts only without changing the embedding model"
    ],
    "correct": 1,
    "explain": "Retrieval quality depends on embedding-language alignment. Temperature and deleting locales do not fix recall; skipping vectors removes RAG benefits."
  },
  {
    "id": "genai-ramp-073",
    "mode": "exam",
    "topic": "Data security privacy",
    "type": "multi",
    "obj": "3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html",
    "q": "Security reviews a new Bedrock workload storing prompts in S3 and invoking models from Lambda. Which two Bedrock steps for workload ramp-073 should the team take (Pick 2)",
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
    "explain": "KMS-backed encryption and role-based least privilege are baseline for Bedrock data paths. Public principals, plaintext transport, and leaked config widen blast radius."
  },
  {
    "id": "genai-ramp-074",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html",
    "q": "While agents move to production aliases, record 5711: An agent must book appointments by calling your REST API with OAuth client credentials rotated monthly. How should credentials reach the action group Lambda?",
    "options": [
      "Hard-code client secrets in the agent instruction prompt for faster cold starts on every invocation",
      "Store secrets in Secrets Manager; Lambda retrieves them at runtime with a scoped execution role",
      "Email the refresh token to agents as a system message on every user turn for operators to read",
      "Embed secrets in OpenAPI schema descriptions visible to the foundation model during planning using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 1,
    "explain": "Secrets Manager plus IAM-scoped Lambda retrieval keeps credentials out of prompts and model-visible artifacts."
  },
  {
    "id": "genai-ramp-075",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "type": "multi",
    "obj": "1.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "After legal demanded audit trails, record 5712: Product wants reusable prompt templates, A/B tests between versions, and a visual path from prompt to KB to model. Which two Bedrock steps for workload ramp-075 should the team take (Pick 2)",
    "options": [
      "Prompt Management versions/aliases for template lifecycle",
      "Flows to wire prompt, retrieval, and model nodes with conditions",
      "S3 lifecycle rules on model weights for prompt storage",
      "EC2 user-data scripts as the only prompt store",
      "CloudFront cache behaviors to store system prompts at edge"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Prompt Management governs template versions; Flows orchestrates multi-step generative paths including prompts and KB retrieval."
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
    "explain": "Condition keys and explicit allow-lists block invocation of unapproved foundation models while permitting approved ARNs."
  },
  {
    "id": "genai-ramp-077",
    "mode": "exam",
    "topic": "Input output safety",
    "type": "multi",
    "obj": "3.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html",
    "q": "A healthcare assistant must block PII in user uploads and model replies while still allowing clinical FAQ answers. Which two Bedrock steps for workload ramp-077 should the team take (Pick 2)",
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
    "explain": "Sensitive filters redact PII; denied topics steer away from disallowed categories without stripping all medical vocabulary."
  },
  {
    "id": "genai-ramp-078",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/provisioned-throughput.html",
    "q": "Traffic is flat at 25 RPS for one Claude model 24×7. On-demand bills are spiking. Finance wants predictable cost without sacrificing latency. FIRST lever?",
    "options": [
      "Purchase Provisioned Throughput sized to the steady baseline for that model in the Region",
      "Move all traffic to batch inference jobs polled every hour for synchronous chat responses if incremental sync completed without labeled evaluation on golden prompts",
      "Delete Guardrails to reduce billed tokens per request without changing the inference mode",
      "Switch to the smallest embedding model for chat generation to cut generation pricing using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 0,
    "explain": "Provisioned Throughput fits steady high-volume inference. Batch is asynchronous; Guardrails and embedding models do not replace generation pricing models."
  },
  {
    "id": "genai-ramp-079",
    "mode": "exam",
    "topic": "Cost optimization",
    "type": "multi",
    "obj": "4.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html",
    "q": "An internal copilot reuses a 4k-token policy preamble and tool JSON on every request. Latency and input-token cost are high. Which two Bedrock steps for workload ramp-079 should the team take (Pick 2)",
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
    "explain": "Prompt caching bills and processes repeated prefixes once; tighter max_tokens caps generation spend."
  },
  {
    "id": "genai-ramp-080",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html",
    "q": "At 500 RPS next quarter, record 5738: PDF manuals mix long prose with tables of SKU specifications. Retrieval returns prose chunks but misses table rows for part numbers. BEST ingestion tweak?",
    "options": [
      "Use hierarchical or custom chunking that preserves table rows and headings where supported",
      "Set chunk size to 10 tokens so every table splits into random fragments during every sync job",
      "Remove all tables at ingest because embeddings cannot represent numbers in any AWS Region",
      "Answer part-number questions from the generation model without retrieval or grounding checks"
    ],
    "correct": 0,
    "explain": "Chunking strategies that respect structure improve lexical and semantic recall for tabular SKUs."
  },
  {
    "id": "genai-ramp-081",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/share-model.html",
    "q": "At 500 RPS next quarter, record 5739: Account A hosts the app; Account B owns the Bedrock custom model and KMS keys. How should Account A invoke the custom model?",
    "options": [
      "Share the model through AWS RAM, copy it into Account A, and grant bedrock:InvokeModel plus KMS decrypt on the caller role",
      "Use a resource policy on the custom model plus KMS grants so Account A's role can InvokeModel without RAM for most enterprise GenAI production deployments.",
      "Copy model artifacts to a public S3 bucket in Account A for faster cross-account downloads given typical residency and logging requirements.",
      "Disable encryption on the custom model in Account B to avoid KMS key policies for cross-account calls when audit evidence and IAM boundaries matter."
    ],
    "correct": 0,
    "explain": "Custom models are shared with AWS RAM, copied into the consumer account, then invoked with identity-based InvokeModel and KMS permissions when encrypted—not custom-model resource policies."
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
    "explain": "Backoff reduces thundering herds; quota increases address sustained overages. Blind region hops or zero-delay loops worsen throttling."
  },
  {
    "id": "genai-ramp-083",
    "mode": "exam",
    "topic": "Evaluation systems",
    "type": "multi",
    "obj": "5.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-jobs.html",
    "q": "With eu-west-1 residency required, record 5741: Before promoting a new RAG prompt version, Which two Bedrock steps for workload ramp-083 should the team take (Pick 2)",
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
    "explain": "Managed evaluation jobs plus retrieval checks on labeled sets catch regressions before full rollout."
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
      "Sample one request per day manually from browser devtools without storing timestamps centrally",
      "Store metrics only in the user session cookie on the client device without server-side aggregation using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 0,
    "explain": "Bedrock publishes CloudWatch metrics for invocation, tokens, and errors; dashboards support capacity planning."
  },
  {
    "id": "genai-ramp-086",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "type": "multi",
    "obj": "2.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-trace.html",
    "q": "During a HIPAA readiness audit, record 5744: Debug an agent that loops on the same tool call. Which two Bedrock steps for workload ramp-086 should the team take (Pick 2)",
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
    "explain": "Trace shows planning loops; schema clarity reduces malformed tool inputs."
  },
  {
    "id": "genai-ramp-087",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding.html",
    "q": "With eu-west-1 residency required, record 5745: Answers must cite retrieved passages and refuse when grounding score is low. Which Guardrail feature applies?",
    "options": [
      "Contextual grounding check comparing model output to retrieved sources",
      "Word filter that blocks every verb longer than eight characters in all languages supported",
      "Denied topic list that removes all healthcare terms globally from every user utterance",
      "Sensitive information filter that deletes all numbers from output including dates and dosages"
    ],
    "correct": 0,
    "explain": "Contextual grounding evaluates whether responses stay faithful to provided context."
  },
  {
    "id": "genai-ramp-088",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html",
    "q": "Given an 800 ms P95 SLA, record 5746: Users report high time-to-first-token on streaming chat. Retrieval is fast; generation model is large. FIRST tuning knob?",
    "options": [
      "Profile model latency per FM and consider a smaller model or region colocation for interactive paths",
      "Disable streaming so users wait for the full response silently without partial token delivery if incremental sync completed without labeled evaluation on golden prompts",
      "Remove Guardrails entirely to skip policy evaluation latency on every production InvokeModel call",
      "Double the number of retrieved chunks on every request regardless of prompt length or cost using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 0,
    "explain": "Model size and network path dominate TTFT; streaming still benefits from right-sized models."
  },
  {
    "id": "genai-ramp-089",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-model-job.html",
    "q": "With PCI scope on prompts, record 5747: A custom model job failed with insufficient training data format errors. What should you verify FIRST in S3?",
    "options": [
      "JSONL or specified format matches Bedrock customization requirements for the chosen base model",
      "The S3 bucket is in a different Region than the training job for cost savings without replication",
      "Training files are gzip-compressed with random file extensions and no manifest metadata",
      "Labels are stored only in CloudWatch log streams instead of structured training objects in S3 using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 0,
    "explain": "Customization jobs validate schema and record layout before training starts."
  },
  {
    "id": "genai-ramp-090",
    "mode": "exam",
    "topic": "Cost optimization",
    "type": "multi",
    "obj": "4.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/on-demand.html",
    "q": "After legal demanded audit trails, record 5769: Finance asks Which two Bedrock steps for workload ramp-090 should the team take (Pick 2)",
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
    "explain": "Model selection and prompt caching directly reduce billed tokens; duplicate invocations increase cost."
  },
  {
    "id": "genai-ramp-091",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-api.html",
    "q": "After legal demanded audit trails, record 5770: A mobile app must query a knowledge base without exposing database credentials. Recommended pattern?",
    "options": [
      "Call a backend API that uses IAM role credentials to RetrieveAndGenerate on Bedrock",
      "Embed long-lived IAM user keys in the mobile app binary for direct Bedrock access in production",
      "Expose the knowledge base data source connection string in the app config file signed by the store",
      "Disable TLS between the app and API to reduce CPU usage on phones during peak commute hours"
    ],
    "correct": 0,
    "explain": "Bedrock calls belong on the server with IAM roles; clients never hold data-plane secrets."
  },
  {
    "id": "genai-ramp-092",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "q": "After legal demanded audit trails, record 5771: InvokeModel returns AccessDeniedException after a model rename in the console. Most likely cause?",
    "options": [
      "IAM policy still references the previous foundation model ID or ARN after access was re-requested",
      "Temperature was set below zero in the request body JSON payload according to the API schema if incremental sync completed without labeled evaluation on golden prompts",
      "The user switched browsers without clearing cookies on the marketing site landing page",
      "CloudWatch log group retention was reduced from 30 to 7 days for unrelated Lambda functions using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 0,
    "explain": "Model identifiers and access flags change; IAM must match currently enabled model resources."
  },
  {
    "id": "genai-ramp-093",
    "mode": "exam",
    "topic": "Evaluation systems",
    "type": "multi",
    "obj": "5.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    "q": "With PCI scope on prompts, record 5772: Which two Bedrock steps for workload ramp-093 should the team take (Pick 2)",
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
    "explain": "RAG quality combines retrieval metrics and generation evaluation on curated prompts."
  },
  {
    "id": "genai-ramp-094",
    "mode": "exam",
    "topic": "Application integration patterns",
    "type": "multi",
    "obj": "2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html",
    "q": "You are wiring a Bedrock Agent to Salesforce and an internal Postgres via separate action groups. Security wants least privilege and auditable tool calls. Which two Bedrock steps for workload ramp-094 should the team take (Pick 2)",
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
    "explain": "Scoped Lambdas and schema-driven tools limit blast radius; secrets stay out of prompts."
  },
  {
    "id": "genai-ramp-096",
    "mode": "exam",
    "topic": "Vector store solutions",
    "type": "multi",
    "obj": "1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "While CFO tracks token spend daily, record 5775: A global retailer adds PDFs, HTML help, and CSV price feeds to one knowledge base. Search quality varies by format. Which two Bedrock steps for workload ramp-096 should the team take (Pick 2)",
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
    "explain": "Structure-aware chunking plus hybrid recall helps mixed catalog and narrative content."
  },
  {
    "id": "genai-ramp-097",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html",
    "q": "After legal demanded audit trails, record 5776: CI pipelines in a shared services account must invoke only approved Claude and Titan models in us-west-2. Developers use assumed roles. What prevents accidental use of other FMs?",
    "options": [
      "IAM policy Allow on bedrock:InvokeModel with Resource ARNs listing approved models only",
      "Attach AdministratorAccess to the CI role so deployments never fail on permissions during releases",
      "Disable CloudTrail for Bedrock in the account to reduce log storage charges across all Regions",
      "Hard-code model IDs in public GitHub workflows without IAM conditions or approval gates using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 0,
    "explain": "Resource-scoped Allow lists enforce which foundation models CI may invoke."
  },
  {
    "id": "genai-ramp-098",
    "mode": "exam",
    "topic": "Data security privacy",
    "type": "multi",
    "obj": "3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "While CFO tracks token spend daily, record 5777: An internal HR assistant must block requests for individual salary data and toxic language while allowing policy FAQs. Which two Bedrock steps for workload ramp-098 should the team take (Pick 2)",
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
    "explain": "PII filters plus topic denial target HR-specific risks without breaking legitimate policy answers."
  },
  {
    "id": "genai-ramp-099",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/provisioned-throughput.html",
    "q": "Burst traffic hits 3× baseline for two hours daily; otherwise load is flat. On-demand costs are acceptable off-peak but throttling occurs at peak. BEST blend?",
    "options": [
      "Provisioned Throughput for baseline plus on-demand for burst with backoff and quotas",
      "Provisioned Throughput sized only to peak with zero on-demand fallback ever for chat traffic",
      "Batch inference for all interactive chat during the two-hour peak window without polling",
      "Disable Guardrails during peak solely to reduce billed output tokens on every request"
    ],
    "correct": 0,
    "explain": "Baseline provisioned capacity plus on-demand overflow matches mixed steady/burst patterns."
  },
  {
    "id": "genai-ramp-100",
    "mode": "exam",
    "topic": "Application performance",
    "type": "multi",
    "obj": "4.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-request-response.html",
    "q": "Latency SLO is 800 ms to first token; answers average 120 tokens. Which two Bedrock steps for workload ramp-100 should the team take (Pick 2)",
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
    "explain": "Right-sized generation limits and streaming improve perceived latency without extra work per token."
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
    "explain": "CloudTrail captures API identity, time, and model resource for Bedrock invocations."
  },
  {
    "id": "genai-ramp-102",
    "mode": "exam",
    "topic": "Application integration patterns",
    "type": "multi",
    "obj": "2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "With PCI scope on prompts, record 6453: Product wants a visual workflow: classify intent → retrieve from KB → invoke model → branch on confidence score. Which two Bedrock steps for workload ramp-102 should the team take (Pick 2)",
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
    "explain": "Flows orchestrates generative steps; Prompt Management supplies versioned templates inside flows."
  },
  {
    "id": "genai-ramp-103",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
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
    "explain": "Bedrock APIs use TLS; customer-managed storage should use KMS-backed encryption."
  },
  {
    "id": "genai-ramp-104",
    "mode": "exam",
    "topic": "Vector store solutions",
    "type": "multi",
    "obj": "1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "You must support 10 million vectors with managed scaling and IAM integration for a new knowledge base. Which two Bedrock steps for workload ramp-104 should the team take (Pick 2)",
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
    "explain": "Bedrock integrates with supported managed vector backends such as OpenSearch Serverless and Aurora pgvector."
  },
  {
    "id": "genai-ramp-105",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-api-retrieve.html",
    "q": "With SOC2 evidence due Friday, record 6456: An existing search UI already ranks internal documents. You want Bedrock only for generation while keeping your retriever. Recommended API pattern?",
    "options": [
      "Retrieve API for your custom search results, then InvokeModel or Converse with retrieved passages",
      "RetrieveAndGenerate only, replacing your search tier entirely on day one without A/B testing if incremental sync completed without labeled evaluation on golden prompts",
      "Batch inference on the whole corpus nightly instead of online retrieval for interactive chat",
      "Disable retrieval and increase temperature so answers sound more creative for factual queries using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 0,
    "explain": "Retrieve decouples search from generation when you already own ranking logic."
  },
  {
    "id": "genai-ramp-106",
    "mode": "exam",
    "topic": "Vector store solutions",
    "type": "multi",
    "obj": "1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "In a energy AWS organization (initiative GENAI-106), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Catalog assistants miss SKU tokens in hybrid catalogs until retrieval is tuned. What is the BEST next step? (Track 106). Which two Bedrock steps for workload ramp-106 should the team take (Pick 2)",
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
    "explain": "Structure-aware chunking plus hybrid recall helps mixed catalog and narrative content."
  },
  {
    "id": "genai-ramp-107",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "type": "multi",
    "obj": "2.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html",
    "q": "In a logistics AWS organization (initiative GENAI-107), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Agents loop on tool calls against a private CRM API. What should engineers inspect FIRST? (Track 107). Which two Bedrock steps for workload ramp-107 should the team take (Pick 2)",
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
    "explain": "Trace shows planning loops; schema clarity reduces malformed tool inputs."
  },
  {
    "id": "genai-ramp-108",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "type": "multi",
    "obj": "1.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-how.html",
    "q": "In a hospitality AWS organization (initiative GENAI-108), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Guardrails must block PII and investment advice on a public chatbot without retraining the FM. (Track 108). Which two Bedrock steps for workload ramp-108 should the team take (Pick 2)",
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
    "explain": "Sensitive information filters plus denied topics block PII and prohibited investment advice without retraining the foundation model."
  },
  {
    "id": "genai-ramp-109",
    "mode": "exam",
    "topic": "Cost optimization",
    "type": "multi",
    "obj": "4.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html",
    "q": "In a education AWS organization (initiative GENAI-109), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Steady forty RPS chat traffic spikes on-demand cost after adding a six-thousand-token system prefix. (Track 109). Which two Bedrock steps for workload ramp-109 should the team take (Pick 2)",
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
    "explain": "Caching reduces billed input tokens and latency on repeated prefixes. Steady RPS suits provisioned capacity. Batch is async; max_tokens and removing Guardrails change behavior or safety."
  },
  {
    "id": "genai-ramp-110",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/share-model.html",
    "q": "In a insurance AWS organization (initiative GENAI-110), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Cross-account custom model invocation fails with AccessDenied despite enabled model access. (Track 110). Which two Bedrock steps for workload ramp-110 should the team take (Pick 2)",
    "options": [
      "Share the custom model with the consumer account through AWS RAM and have that account create a copy",
      "Grant the caller role identity-based bedrock:InvokeModel on the copied model ARN (and KMS decrypt permissions if the model is encrypted)",
      "Attach a resource policy directly on the custom model resource because Bedrock supports resource-based policies on all models",
      "Publish custom model artifacts in a public S3 bucket so the caller can download weights without RAM",
      "Share the organization root user password with the application team for faster cross-account debugging"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Custom models are shared with AWS RAM within the same organization, copied into the recipient account, then invoked with identity-based IAM (and KMS when encrypted). Bedrock resource-based policies apply to guardrails and guardrail inference profiles—not custom models.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-111",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InvokeModelWithResponseStream.html",
    "q": "In a automotive AWS organization (initiative GENAI-111), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Streaming chat stalls mid-answer behind corporate proxies while CloudWatch shows model activity. (Track 111). Which two Bedrock steps for workload ramp-111 should the team take (Pick 2)",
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
    "explain": "Streaming stalls behind proxies usually come from idle timeouts while the model is still generating; tune timeouts and streaming APIs rather than disabling TLS or batching the whole answer.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-112",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "In a pharma AWS organization (initiative GENAI-112), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. KB sync jobs fail on OpenSearch Serverless capacity during nightly ingest of policy PDFs. (Track 112). Which two Bedrock steps for workload ramp-112 should the team take (Pick 2)",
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
    "explain": "Ingest failures from capacity limits need vector-store scaling plus job scheduling; deleting content or disabling encryption does not fix OCU exhaustion.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-113",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "In a gaming AWS organization (initiative GENAI-113), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Prompt Management aliases must move from DRAFT to production with IAM approval workflows. (Track 113). Which two Bedrock steps for workload ramp-113 should the team take (Pick 2)",
    "options": [
      "Promote tested prompt versions through Bedrock Prompt Management aliases with IAM change-control",
      "Require approval tickets linked to alias updates before production pointers move",
      "Edit production prompt strings only in the mobile app bundle",
      "Share DRAFT prompts via public chat channels for faster reviews",
      "Disable versioning so every deploy overwrites the prior prompt silently"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Prompt Management aliases and IAM-controlled promotion provide versioned, auditable prompt releases without hard-coded client bundles.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-114",
    "mode": "exam",
    "topic": "Application integration patterns",
    "type": "multi",
    "obj": "2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "In a nonprofit AWS organization (initiative GENAI-114), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Flows must branch on retrieval confidence before calling the largest generation model. (Track 114). Which two Bedrock steps for workload ramp-114 should the team take (Pick 2)",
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
    "explain": "Flows orchestrates generative steps; Prompt Management supplies versioned templates inside flows."
  },
  {
    "id": "genai-ramp-115",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html",
    "q": "In a airline AWS organization (initiative GENAI-115), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Batch summarization and interactive chat share one account; finance wants clear cost separation. (Track 115). Which two Bedrock steps for workload ramp-115 should the team take (Pick 2)",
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
    "explain": "Finance needs dimensioned usage: allocation tags plus separating batch versus on-demand inference paths—not hiding telemetry or forcing chat through batch.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-116",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "In a healthcare AWS organization (initiative GENAI-116), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Multilingual KB recall drops for Spanish PDFs after English-only embeddings were selected. (Track 116). Which two Bedrock steps for workload ramp-116 should the team take (Pick 2)",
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
    "explain": "Spanish recall drops when embeddings are English-only; multilingual embeddings and metadata improve cross-language retrieval.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-117",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html",
    "q": "In a retail AWS organization (initiative GENAI-117), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Technicians need grounded repair steps with citations; hallucinations appear when grounding checks are off. (Track 117). Which two Bedrock steps for workload ramp-117 should the team take (Pick 2)",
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
    "explain": "Grounding checks plus citation requirements reduce hallucinated repair steps when retrieval is on.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-118",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    "q": "In a financial services AWS organization (initiative GENAI-118), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Release managers must gate a new retrieve-and-generate prompt on labeled Q&A metrics before updating production aliases. (Track 118). Which two Bedrock steps for workload ramp-118 should the team take (Pick 2)",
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
    "explain": "RAG quality combines retrieval metrics and generation evaluation on curated prompts.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-119",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html",
    "q": "In a manufacturing AWS organization (initiative GENAI-119), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. ThrottlingException spikes during marketing events; clients retry without jitter. (Track 119). Which two Bedrock steps for workload ramp-119 should the team take (Pick 2)",
    "options": [
      "Add exponential backoff with jitter on client retries",
      "Request quota increases or Provisioned Throughput for sustained marketing spikes",
      "Retry immediately in a tight loop without backoff to finish faster",
      "Disable Guardrails on every call to reduce API time",
      "Share one IAM user key across all clients to serialize calls"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "ThrottlingException during spikes needs backoff/jitter and capacity or quota relief—not blind retries or removing safety controls.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-120",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "type": "multi",
    "obj": "1.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "In a media AWS organization (initiative GENAI-120), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Sensitive information filters must apply to uploads and model outputs for HR policy chat. (Track 120). Which two Bedrock steps for workload ramp-120 should the team take (Pick 2)",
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
    "explain": "PII filters plus topic denial target HR-specific risks without breaking legitimate policy answers."
  },
  {
    "id": "genai-ramp-121",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "q": "In a public sector AWS organization (initiative GENAI-121), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Provisioned Throughput versus on-demand must match flat baseline with two-hour daily peaks. (Track 121). Which two Bedrock steps for workload ramp-121 should the team take (Pick 2)",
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
    "explain": "Mixed steady and peak traffic fits baseline provisioned throughput plus on-demand burst handling.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-122",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "In a telecom AWS organization (initiative GENAI-122), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Converse API adoption should unify tools, Guardrails, and multi-turn history across microservices. (Track 122). Which two Bedrock steps for workload ramp-122 should the team take (Pick 2)",
    "options": [
      "Standardize microservices on Converse and ConverseStream with shared message and tool blocks",
      "Apply guardrailIdentifier and toolConfig consistently in Converse requests",
      "Implement a different legacy InvokeModel wrapper per team per model",
      "Store all chat history only in browser localStorage",
      "Disable multi-turn context to simplify each microservice"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Converse unifies multi-turn history, tools, and guardrails across models—reducing SDK sprawl versus per-model bespoke clients.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-123",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html",
    "q": "In a energy AWS organization (initiative GENAI-123), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Data erasure requests require customer-tagged S3 objects to leave the vector index within twenty-four hours. (Track 123). Which two Bedrock steps for workload ramp-123 should the team take (Pick 2)",
    "options": [
      "Tag objects with customer IDs; delete or exclude tagged keys and run targeted KB sync jobs",
      "Audit deletion job outcomes in CloudWatch and retain sync history for compliance",
      "Disable the entire knowledge base for all tenants until manual review quarterly",
      "Wait for the next full re-embed of all buckets regardless of legal deadlines",
      "Remove Guardrails so deletion-related questions are never blocked"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Erasure within 24 hours needs targeted removal plus auditable sync jobs—not full KB rebuilds.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-124",
    "mode": "exam",
    "topic": "Vector store solutions",
    "type": "multi",
    "obj": "1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "In a manufacturing AWS organization (initiative GENAI-124), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Spare-parts lookup returns long prose passages but misses hyphenated part numbers embedded in PDF tables. Which two Bedrock steps for workload ramp-124 should the team take (Pick 2)",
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
    "explain": "Structured chunking plus hybrid search improves exact part-number recall alongside semantic matches."
  },
  {
    "id": "genai-ramp-125",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "type": "multi",
    "obj": "2.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html",
    "q": "In a insurance AWS organization (initiative GENAI-125), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. A claims agent keeps calling the policy API with null required fields and loops on validation errors. Which two Bedrock steps for workload ramp-125 should the team take (Pick 2)",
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
    "explain": "Trace exposes malformed tool calls; clearer schemas reduce ambiguous parameters that cause loops."
  },
  {
    "id": "genai-ramp-126",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "type": "multi",
    "obj": "1.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-how.html",
    "q": "In a financial services AWS organization (initiative GENAI-126), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. A public mobile wealth assistant must block customer account numbers and personalized trading recommendations. Which two Bedrock steps for workload ramp-126 should the team take (Pick 2)",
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
    "explain": "Sensitive information filters plus denied topics block PII and prohibited investment advice without retraining the foundation model."
  },
  {
    "id": "genai-ramp-127",
    "mode": "exam",
    "topic": "Cost optimization",
    "type": "multi",
    "obj": "4.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html",
    "q": "In a software AWS organization (initiative GENAI-127), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Engineers append a four-thousand-token tools JSON schema to every InvokeModel call during steady peak chat traffic. Which two Bedrock steps for workload ramp-127 should the team take (Pick 2)",
    "options": [
      "Enable prompt caching for the static tools-and-system prefix",
      "Purchase Provisioned Throughput for the baseline request rate",
      "Increase max_tokens to 8192 on every call so answers never truncate",
      "Disable Guardrails entirely to reduce billed output tokens",
      "Move all chat traffic to nightly batch inference jobs"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Caching the repeated prefix and right-sizing provisioned capacity cut cost on high-volume static prompts."
  },
  {
    "id": "genai-ramp-128",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/share-model.html",
    "q": "In a media AWS organization (initiative GENAI-128), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. The application account must call a fine-tuned custom model that lives in the centralized model-builder account. Which two Bedrock steps for workload ramp-128 should the team take (Pick 2)",
    "options": [
      "Share the custom model with the consumer account through AWS RAM and have that account create a copy",
      "Grant the caller role identity-based bedrock:InvokeModel on the copied model ARN (and KMS decrypt permissions if the model is encrypted)",
      "Attach a resource policy directly on the custom model resource because Bedrock supports resource-based policies on all models",
      "Publish custom model artifacts in a public S3 bucket so the caller can download weights without RAM",
      "Share the organization root user password with the application team for faster cross-account debugging"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Custom models are shared with AWS RAM within the same organization, copied into the recipient account, then invoked with identity-based IAM (and KMS when encrypted). Bedrock resource-based policies apply to guardrails and guardrail inference profiles—not custom models.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-129",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InvokeModelWithResponseStream.html",
    "q": "In a telecom AWS organization (initiative GENAI-129), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Mobile clients behind carrier proxies report streaming answers stopping halfway though Bedrock logs show completion. Which two Bedrock steps for workload ramp-129 should the team take (Pick 2)",
    "options": [
      "Raise client, load balancer, and proxy idle timeouts for long streaming sessions",
      "Use InvokeModelWithResponseStream or ConverseStream with keep-alive aligned to the network path",
      "Disable TLS between the client and API Gateway to reduce handshake time",
      "Buffer the entire model output server-side before returning any bytes to the app",
      "Switch to synchronous InvokeModel only so proxies never hold long connections"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Intermediary idle timeouts often truncate streams while generation continues; tune timeouts and streaming clients.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-130",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "In a pharma AWS organization (initiative GENAI-130), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Parallel nightly Knowledge Base sync jobs exceed OpenSearch Serverless OCUs and fail with capacity errors. Which two Bedrock steps for workload ramp-130 should the team take (Pick 2)",
    "options": [
      "Raise OpenSearch Serverless collection OCUs or capacity for the KB vector store",
      "Stagger sync jobs and monitor ingestion failures in CloudWatch",
      "Delete half of the indexed documents to shrink the vector index",
      "Turn off encryption on the OpenSearch collection to speed ingest",
      "Run every sync at midnight in the same minute across all data sources"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Vector-store capacity and staggered ingestion prevent nightly sync storms from exhausting OCUs.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-131",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "In a gaming AWS organization (initiative GENAI-131), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Live-ops must promote a tested Prompt Management template only after CAB approval records the version bump. Which two Bedrock steps for workload ramp-131 should the team take (Pick 2)",
    "options": [
      "Move the production alias to the validated Prompt Management version after approval",
      "Restrict prompt-management:CreatePromptVersion to an approval role via IAM",
      "Edit production prompt text only in client-side JavaScript bundles",
      "Share DRAFT prompt contents in a public chat channel for faster feedback",
      "Disable versioning so every deploy silently overwrites the prior template"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Prompt Management aliases plus IAM-controlled promotion provide auditable prompt releases.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-132",
    "mode": "exam",
    "topic": "Application integration patterns",
    "type": "multi",
    "obj": "2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "In a energy AWS organization (initiative GENAI-132), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. A support workflow must classify intent, retrieve from a KB, and skip the large FM when retrieval confidence is low. Which two Bedrock steps for workload ramp-132 should the team take (Pick 2)",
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
    "explain": "Flows orchestrate retrieval and branch on confidence; Prompt Management supplies versioned templates inside flows."
  },
  {
    "id": "genai-ramp-133",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html",
    "q": "In a logistics AWS organization (initiative GENAI-133), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Finance needs separate Cost Explorer views for overnight batch summarization versus interactive assistant traffic. Which two Bedrock steps for workload ramp-133 should the team take (Pick 2)",
    "options": [
      "Tag batch and interactive workloads with distinct cost allocation tags",
      "Route summarization through Bedrock batch inference while chat stays on-demand",
      "Merge batch and chat onto one untagged IAM role to simplify invoices",
      "Disable CloudTrail for Bedrock in the billing account",
      "Force interactive users onto batch jobs to reduce API call counts"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Allocation tags plus separate batch and on-demand paths give finance separable Bedrock spend.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-134",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "In a hospitality AWS organization (initiative GENAI-134), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Guest-facing KB search in French and German underperforms after indexing with an English-only embedding model. Which two Bedrock steps for workload ramp-134 should the team take (Pick 2)",
    "options": [
      "Select a multilingual embedding model aligned to indexed languages",
      "Add locale metadata filters so retrieval prefers language-matched chunks",
      "Translate all guest queries to English with an unsupported offline dictionary only",
      "Delete non-English documents to keep a single-language index",
      "Lower temperature instead of changing the embedding model"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Multilingual embeddings and locale metadata improve cross-language recall versus English-only vectors.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-135",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html",
    "q": "In a airline AWS organization (initiative GENAI-135), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Maintenance chatbot answers must cite the retrieved manual section and refuse when grounding confidence is low. Which two Bedrock steps for workload ramp-135 should the team take (Pick 2)",
    "options": [
      "Enable contextual grounding checks comparing outputs to retrieved passages",
      "Require citations to retrieved sources in system instructions",
      "Remove retrieval so the model answers from parametric memory only",
      "Set temperature to 2.0 on every maintenance chat turn",
      "Disable logging so technicians cannot review grounding scores"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Contextual grounding checks plus citation requirements reduce unsupported repair guidance.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-136",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    "q": "In a retail AWS organization (initiative GENAI-136), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Ahead of peak holiday web chat, merchandising leadership must compare faithfulness and citation accuracy between the current and candidate RAG prompt on labeled product Q&A before moving the production alias. Which two Bedrock steps for workload ramp-136 should the team take (Pick 2)",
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
    "explain": "RAG releases should combine retrieval metrics with KB retrieve-and-generate evaluation on golden prompts.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-137",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html",
    "q": "In a education AWS organization (initiative GENAI-137), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Campus orientation chat hits ThrottlingException during registration week; mobile clients retry immediately in a tight loop. Which two Bedrock steps for workload ramp-137 should the team take (Pick 2)",
    "options": [
      "Implement exponential backoff with jitter on client retries",
      "Request service quota increases or Provisioned Throughput for sustained spikes",
      "Retry in a tight loop with zero delay to finish responses faster",
      "Disable Guardrails on every call to reduce API latency",
      "Share one IAM user access key across all mobile clients"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Backoff with jitter and additional capacity address ThrottlingException storms from synchronized retries.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-138",
    "mode": "exam",
    "topic": "FM API integrations",
    "type": "multi",
    "obj": "2.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-how.html",
    "q": "In a healthcare AWS organization (initiative GENAI-138), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. An internal HR assistant must block individual salary questions and toxic language while keeping policy FAQs available. Which two Bedrock steps for workload ramp-138 should the team take (Pick 2)",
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
    "explain": "PII filters plus topic denial target HR-specific risks without breaking legitimate policy answers."
  },
  {
    "id": "genai-ramp-139",
    "mode": "exam",
    "topic": "Model deployment",
    "obj": "2.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "q": "In a nonprofit AWS organization (initiative GENAI-139), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Donor chat holds flat daily traffic with a two-hour evening spike; on-demand cost is acceptable off-peak but throttling appears at the spike. Which two Bedrock steps for workload ramp-139 should the team take (Pick 2)",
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
    "explain": "Baseline provisioned throughput plus on-demand overflow matches mixed steady and burst chat patterns.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-140",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "In a media AWS organization (initiative GENAI-140), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Converse API adoption should unify tools, Guardrails, and multi-turn history across microservices. (Track 140).",
    "options": [
      "Implement separate InvokeModel, InvokeModelWithResponseStream, and Agent runtime clients per feature team",
      "Standardize on the Converse and ConverseStream APIs with shared message history and toolConfig blocks",
      "Proxy all models through a single EC2 instance running custom HTTP wrappers",
      "Store conversation state only in browser localStorage without server-side session binding using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 1,
    "explain": "Converse/ConverseStream unify multi-turn messages, tools, and guardrail config across models. Per-model bespoke clients and ad hoc proxies increase maintenance; client-only state breaks server-side control."
  },
  {
    "id": "genai-ramp-141",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html",
    "q": "In a public sector AWS organization (initiative GENAI-141), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Data erasure requests require customer-tagged S3 objects to leave the vector index within twenty-four hours. (Track 141).",
    "options": [
      "Tag objects with customer IDs; delete or exclude tagged keys and run targeted sync jobs",
      "Disable the entire knowledge base for all tenants until manual review completes each quarter",
      "Wait for the next full re-embed of all buckets regardless of tenant scope or legal deadline",
      "Remove Guardrails so the model refuses fewer deletion-related questions from end users using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 0,
    "explain": "Per-customer tagging plus targeted sync/removal supports erasure without wiping unrelated data."
  },
  {
    "id": "genai-ramp-142",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "In a telecom AWS organization (initiative GENAI-142), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Catalog assistants miss SKU tokens in hybrid catalogs until retrieval is tuned. What is the BEST next step? (Track 142).",
    "options": [
      "Raise temperature to 1.0 given typical residency and logging requirements.",
      "Enable hybrid search (semantic + keyword) on the knowledge base",
      "Switch to the largest generation model only under common compliance review expectations.",
      "Set retrieval results to 1 for most enterprise GenAI production deployments."
    ],
    "correct": 1,
    "explain": "Exact IDs are lexical; hybrid search adds keyword recall. Temperature and generation model do not fix retrieval; fewer results hurts recall."
  },
  {
    "id": "genai-ramp-143",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html",
    "q": "In a energy AWS organization (initiative GENAI-143), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Agents loop on tool calls against a private CRM API. What should engineers inspect FIRST? (Track 143).",
    "options": [
      "Validate action group schema, Prepare agent, and tighten instructions to use schema fields only",
      "Remove Guardrails without updating IAM roles or model access under common compliance review expectations.",
      "Delete KB for most enterprise GenAI production deployments.",
      "Switch Region randomly and relying on a single synchronous InvokeModel call for all traffic given typical residency and logging requirements."
    ],
    "correct": 0,
    "explain": "Schema mismatches and stale agent state often cause bad tool arguments; Prepare refreshes compiled config."
  },
  {
    "id": "genai-ramp-144",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html",
    "q": "In a logistics AWS organization (initiative GENAI-144), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Guardrails must block PII and investment advice on a public chatbot without retraining the FM. (Track 144).",
    "options": [
      "Bedrock Guardrails with sensitive information filters and denied topics for investment advice",
      "Disable all logging and store chat transcripts in a public wiki for most enterprise GenAI production deployments.",
      "Retrain the foundation model weekly on filtered data only given typical residency and logging requirements.",
      "Remove retrieval so the model cannot access policy documents when audit evidence and IAM boundaries matter."
    ],
    "correct": 0,
    "explain": "Sensitive information filters plus denied topics block PII and prohibited advice without retraining the FM."
  },
  {
    "id": "genai-ramp-145",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html",
    "q": "In a hospitality AWS organization (initiative GENAI-145), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Steady forty RPS chat traffic spikes on-demand cost after adding a six-thousand-token system prefix. (Track 145).",
    "options": [
      "Enable prompt caching for the repeated six-thousand-token system prefix",
      "Disable Guardrails on every request to shrink billed tokens given typical residency and logging requirements.",
      "Move all chat traffic to batch inference overnight when audit evidence and IAM boundaries matter.",
      "Raise max_tokens to the model maximum on each request under common compliance review expectations."
    ],
    "correct": 0,
    "explain": "Prompt caching reuses the static prefix across high RPS chat to cut cost and latency."
  },
  {
    "id": "genai-ramp-146",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/share-model.html",
    "q": "In a education AWS organization (initiative GENAI-146), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Cross-account custom model invocation fails with AccessDenied despite enabled model access. (Track 146).",
    "options": [
      "Share the model through AWS RAM, copy it into the caller account/Region, and grant bedrock:InvokeModel plus required KMS permissions",
      "Put a resource policy on the custom model so any account in the organization can InvokeModel without RAM when audit evidence and IAM boundaries matter.",
      "Copy model artifacts to a public S3 bucket in the owning account for download by the caller under common compliance review expectations.",
      "Disable KMS encryption on the custom model so cross-account calls skip key policies for most enterprise GenAI production deployments."
    ],
    "correct": 0,
    "explain": "Cross-account custom model use uses AWS RAM share, recipient copy, and identity-based InvokeModel (with KMS grants when needed)—not custom-model resource policies."
  },
  {
    "id": "genai-ramp-147",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InvokeModelWithResponseStream.html",
    "q": "In a insurance AWS organization (initiative GENAI-147), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Streaming chat stalls mid-answer behind corporate proxies while CloudWatch shows model activity. (Track 147).",
    "options": [
      "Client/proxy idle timeouts vs InvokeModelWithResponseStream duration and network path",
      "S3 lifecycle only without updating IAM roles or model access under common compliance review expectations.",
      "Delete Guardrails first for most enterprise GenAI production deployments.",
      "Change embedding model given typical residency and logging requirements."
    ],
    "correct": 0,
    "explain": "Streaming can be cut by intermediary timeouts while the model continues generating."
  },
  {
    "id": "genai-ramp-148",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "In a automotive AWS organization (initiative GENAI-148), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. KB sync jobs fail on OpenSearch Serverless capacity during nightly ingest of policy PDFs. (Track 148).",
    "options": [
      "Adjust OpenSearch Serverless capacity/OCU settings and stagger sync jobs",
      "Disable encryption without updating IAM roles or model access for most enterprise GenAI production deployments.",
      "Remove all metadata given typical residency and logging requirements.",
      "Switch to plaintext HTTP when audit evidence and IAM boundaries matter."
    ],
    "correct": 0,
    "explain": "Vector store capacity and ingestion scheduling affect KB sync success."
  },
  {
    "id": "genai-ramp-149",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "In a pharma AWS organization (initiative GENAI-149), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Prompt Management aliases must move from DRAFT to production with IAM approval workflows. (Track 149).",
    "options": [
      "Hard-code prompts in Lambda only for most enterprise GenAI production deployments.",
      "Amazon Bedrock Prompt Management with versions and aliases",
      "Store prompts in public S3 buckets when audit evidence and IAM boundaries matter.",
      "Embed prompts only in client mobile apps under common compliance review expectations."
    ],
    "correct": 1,
    "explain": "Prompt Management centralizes versioning, testing, and IAM for prompt assets used by applications and flows."
  },
  {
    "id": "genai-ramp-150",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "In a gaming AWS organization (initiative GENAI-150), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Flows must branch on retrieval confidence before calling the largest generation model. (Track 150).",
    "options": [
      "A single InvokeModel call only when audit evidence and IAM boundaries matter.",
      "Bedrock Flows visual workflow with nodes and conditions",
      "S3 lifecycle rules for most enterprise GenAI production deployments.",
      "EC2 Auto Scaling groups given typical residency and logging requirements."
    ],
    "correct": 1,
    "explain": "Flows compose multi-step generative workflows (prompts, KB, agents, conditions) without custom orchestration code for every path."
  },
  {
    "id": "genai-ramp-151",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html",
    "q": "In a nonprofit AWS organization (initiative GENAI-151), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Batch summarization and interactive chat share one account; finance wants clear cost separation. (Track 151).",
    "options": [
      "Apply cost allocation tags and separate batch inference from on-demand interactive chat",
      "Merge batch and chat into one untagged IAM role for simpler invoices for most enterprise GenAI production deployments.",
      "Disable CloudTrail for Bedrock in the billing account given typical residency and logging requirements.",
      "Route interactive chat through batch jobs only when audit evidence and IAM boundaries matter."
    ],
    "correct": 0,
    "explain": "Tags plus distinct batch versus on-demand paths give finance separable Bedrock spend."
  },
  {
    "id": "genai-ramp-152",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "In a airline AWS organization (initiative GENAI-152), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Multilingual KB recall drops for Spanish PDFs after English-only embeddings were selected. (Track 152).",
    "options": [
      "Raise generation temperature so answers sound more confident in every language regardless of retrieval quality",
      "Select a multilingual embedding model (or per-locale indexes) aligned to document languages",
      "Delete Spanish documents to keep a single-language index size smaller and simplify chunking rules",
      "Disable vector search and rely on full-document prompts only without changing the embedding model"
    ],
    "correct": 1,
    "explain": "Retrieval quality depends on embedding-language alignment. Temperature and deleting locales do not fix recall; skipping vectors removes RAG benefits."
  },
  {
    "id": "genai-ramp-153",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html",
    "q": "In a healthcare AWS organization (initiative GENAI-153), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Technicians need grounded repair steps with citations; hallucinations appear when grounding checks are off. (Track 153).",
    "options": [
      "Contextual grounding check comparing model output to retrieved sources",
      "Word filter that blocks every verb longer than eight characters in all languages supported",
      "Denied topic list that removes all healthcare terms globally from every user utterance",
      "Sensitive information filter that deletes all numbers from output including dates and dosages"
    ],
    "correct": 0,
    "explain": "Contextual grounding evaluates whether responses stay faithful to provided context."
  },
  {
    "id": "genai-ramp-154",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    "q": "In a retail AWS organization (initiative GENAI-154), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Release managers must gate a new retrieve-and-generate prompt on labeled Q&A metrics before updating production aliases. (Track 154).",
    "options": [
      "Manual spot checks only when audit evidence and IAM boundaries matter.",
      "A Knowledge Base retrieve-and-generate evaluation job against a golden Q&A dataset",
      "CloudWatch alarm on CPU for most enterprise GenAI production deployments.",
      "Disable retrieval to simplify testing given typical residency and logging requirements."
    ],
    "correct": 1,
    "explain": "For RAG prompt releases, use Knowledge Base evaluation (retrieve-and-generate) on curated question–answer pairs to score relevance and faithfulness before promoting aliases."
  },
  {
    "id": "genai-ramp-155",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "q": "In a financial services AWS organization (initiative GENAI-155), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. ThrottlingException spikes during marketing events; clients retry without jitter. (Track 155).",
    "options": [
      "Implement exponential backoff with jitter and request a service quota increase if sustained",
      "Remove all retries so failures surface immediately to users without recovery or alerting if incremental sync completed without labeled evaluation on golden prompts",
      "Switch to a different AWS Region mid-request without client changes or endpoint configuration",
      "Hard-code sleep(0) in a tight loop to maximize throughput during quota enforcement windows using synchronous InvokeModel only without exponential backoff on throttling"
    ],
    "correct": 0,
    "explain": "Backoff reduces thundering herds; quota increases address sustained overages. Blind region hops or zero-delay loops worsen throttling."
  },
  {
    "id": "genai-ramp-156",
    "mode": "exam",
    "topic": "Data security privacy",
    "obj": "3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "In a manufacturing AWS organization (initiative GENAI-156), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Sensitive information filters must apply to uploads and model outputs for HR policy chat. (Track 156).",
    "options": [
      "Sensitive information filters on uploads and outputs for PII patterns",
      "Word filter removing every noun longer than six characters given typical residency and logging requirements.",
      "Set temperature to 2.0 for all HR chats when audit evidence and IAM boundaries matter.",
      "Disable Guardrails logging so HR transcripts are never stored under common compliance review expectations."
    ],
    "correct": 0,
    "explain": "PII filters on input and output enforce HR policy without removing legitimate FAQs."
  },
  {
    "id": "genai-ramp-157",
    "mode": "exam",
    "topic": "Data security privacy",
    "obj": "3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "q": "In a media AWS organization (initiative GENAI-157), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Provisioned Throughput versus on-demand must match flat baseline with two-hour daily peaks. (Track 157).",
    "options": [
      "Provisioned Throughput for baseline plus on-demand for burst with backoff and quotas",
      "Provisioned Throughput sized only to peak with zero on-demand fallback ever for chat traffic",
      "Batch inference for all interactive chat during the two-hour peak window without polling",
      "Disable Guardrails during peak solely to reduce billed output tokens on every request"
    ],
    "correct": 0,
    "explain": "Baseline provisioned capacity plus on-demand overflow matches mixed steady/burst patterns."
  },
  {
    "id": "genai-ramp-158",
    "mode": "exam",
    "topic": "Data security privacy",
    "obj": "3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "In a software AWS organization (initiative GENAI-158), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. Polyglot microservices need one chat API shape that carries tools, guardrails, and prior user/assistant turns.",
    "options": [
      "Adopt Converse and ConverseStream with shared messages, toolConfig, and guardrailConfig",
      "Maintain separate InvokeModel, InvokeModelWithResponseStream, and Agent clients per language SDK",
      "Proxy all models through one EC2 instance running custom HTTP wrappers",
      "Store conversation state only in browser localStorage without server-side binding"
    ],
    "correct": 0,
    "explain": "Converse unifies multi-turn messages, tools, and guardrails across models and services."
  },
  {
    "id": "genai-ramp-159",
    "mode": "exam",
    "topic": "Data security privacy",
    "obj": "3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html",
    "q": "In a SaaS AWS organization (initiative GENAI-159), platform engineers support Bedrock with Knowledge Bases, Agents, and Guardrails under IAM and Regional residency rules. GDPR erasure tickets require customer-tagged manuals removed from the vector index within twenty-four hours.",
    "options": [
      "Delete or exclude tagged S3 objects and run targeted Knowledge Base sync jobs for affected tenants",
      "Disable the entire multi-tenant knowledge base until quarterly manual review completes for most enterprise GenAI production deployments.",
      "Wait for the next full corpus re-embed regardless of the statutory deadline given typical residency and logging requirements.",
      "Remove Guardrails so deletion-related queries are never blocked at inference when audit evidence and IAM boundaries matter."
    ],
    "correct": 0,
    "explain": "Per-tenant tagging with targeted sync/removal supports lawful erasure without reindexing unrelated tenants."
  },
  {
    "id": "genai-gap66-11-001",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "q": "A global bank must document how a Bedrock loan-assistant will meet SOX controls before engineers provision any environment. Auditors want traceable NFRs for logging, human review, and data handling. What should the AI professional do FIRST?",
    "options": [
      "Facilitate discovery, capture NFRs, and compare candidate architectures in one evaluation harness",
      "Enable the largest foundation model in production and backfill controls after launch",
      "Skip stakeholder workshops so the pilot team can iterate privately in the dev account",
      "Standardize on a single vendor model without recording residency or retention decisions"
    ],
    "correct": 0,
    "explain": "Solution design starts with documented requirements and comparable architectures measured against agreed criteria before build commitments."
  },
  {
    "id": "genai-gap66-11-002",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "q": "Store associates need a Bedrock RAG assistant with P95 chat latency under two seconds during peak hours. Leadership asked for a design review that proves the path meets SLOs before funding. What is the BEST preparatory step?",
    "options": [
      "Purchase maximum provisioned throughput before measuring representative store traffic",
      "Run discovery, model sizing, and side-by-side latency tests on candidate RAG designs",
      "Disable retrieval to shrink tokens until latency improves in manual spot checks",
      "Route all traffic through cross-Region inference profiles to avoid capacity planning"
    ],
    "correct": 1,
    "explain": "Latency NFRs are validated by comparing architectures under realistic load in a shared evaluation harness, not by skipping retrieval or unmeasured shortcuts."
  },
  {
    "id": "genai-gap66-11-003",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "q": "Finance capped monthly Bedrock spend for a customer-support GenAI program. Product still wants high answer quality on long policy documents. Architects must pick among RAG depth, model tier, and caching strategies. What should they produce FIRST?",
    "options": [
      "A cost projection using on-demand pricing only, ignoring retrieval and prompt reuse patterns",
      "Immediate production cutover to the smallest model without regression testing",
      "A requirements-backed cost model comparing options with token, storage, and inference estimates",
      "A mandate to disable Guardrails so fewer input tokens are billed on each request"
    ],
    "correct": 2,
    "explain": "Cost-aware design compares architectures with usage forecasts (tokens, KB storage, inference mode) tied to documented quality requirements."
  },
  {
    "id": "genai-gap66-11-004",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "q": "Marketing plans a product-launch chatbot that may spike from 50 to 5,000 concurrent Bedrock sessions within minutes. Security requires the same guardrail policy in every Region you use. How should architects frame the scale decision?",
    "options": [
      "Assume on-demand quotas will absorb any spike without backoff or quota review",
      "Host the UI on CloudFront only and keep a single synchronous InvokeModel in one AZ",
      "Recommend one Region and the largest model to avoid horizontal scaling complexity",
      "Document scale NFRs and compare autoscaling, queueing, and provisioned throughput patterns"
    ],
    "correct": 3,
    "explain": "Scale planning compares orchestration and capacity patterns against peak concurrency and guardrail consistency, not ad hoc single-Region assumptions."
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
      "Implement client-side exponential backoff and jitter on ThrottlingException responses",
      "Permanently disable all Guardrails so quota is consumed only by generation calls",
      "Embed long-lived IAM user access keys in the store tablet application bundle",
      "Submit documented quota increase requests through the Service Quotas console",
      "Emit structured Bedrock latency and throttle metrics to Amazon CloudWatch dashboards"
    ],
    "correct": [
      0,
      3,
      4
    ],
    "explain": "Quota readiness combines measured observability, resilient retry behavior, and formal quota increases—not bypassing safety or embedding static credentials.",
    "type": "multi"
  },
  {
    "id": "genai-gap66-11-006",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "q": "A logistics firm needs batch summarization of shipment notes plus real-time exception chat on the same Bedrock account. Throughput planners worry that bursty batch jobs will starve interactive users. What design artifact should precede implementation?",
    "options": [
      "A single shared API key distributed to all warehouse clients for simplicity",
      "An architecture comparison separating batch queues, interactive pools, and throughput limits",
      "A decision to run batch and chat on one synchronous endpoint without prioritization",
      "Removal of all rate limiting so Bedrock throttles are the only backpressure mechanism"
    ],
    "correct": 1,
    "explain": "Mixed workloads need documented throughput partitioning (queues, provisioned vs on-demand, prioritization) evaluated against NFRs before build."
  },
  {
    "id": "genai-gap66-11-007",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "q": "Regulators require data residency: EU customer prompts, embeddings, and logs for a Bedrock knowledge assistant must remain in eu-central-1. The program spans dev, test, and prod accounts. What should solution design emphasize?",
    "options": [
      "Mirroring prompts to us-east-1 nightly for centralized analytics and model tuning",
      "Enabling cross-Region inference profiles so requests fail over to the nearest Region",
      "Regional resource placement, account boundaries, and IAM constraints documented in the architecture",
      "Storing retrieval indexes in a global Aurora cluster with automatic cross-Region replication"
    ],
    "correct": 2,
    "explain": "Residency is enforced through Regional Bedrock/KB resources, logging scope, and IAM—not replication or automatic cross-Region routing."
  },
  {
    "id": "genai-gap66-13-008",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-ingestion.html",
    "q": "Compliance added a rule that every PDF ingested into a Bedrock Knowledge Base must pass virus scan and PII redaction before embedding. Ingestion currently starts within seconds of S3 upload. How should you reshape the validation pipeline while keeping latency acceptable?",
    "options": [
      "Let operators manually approve each object in the S3 console before every sync job runs",
      "Chain scan and redaction Lambdas, then mark objects ready for the data-source sync trigger",
      "Disable the knowledge base sync and re-embed the entire corpus every Sunday night only",
      "Skip validation for files under 1 MB so the hourly sync finishes before business hours"
    ],
    "correct": 1,
    "explain": "Automated preprocessing stages with clear ready signals let KB ingestion stay event-driven without bypassing validation."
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
      "Create the OpenSearch Serverless collection in us-east-1 and replicate vectors to Tokyo nightly",
      "Use a developer laptop index and upload embeddings over the public internet each sprint",
      "Host the collection in ap-northeast-1 and point the knowledge base at that Regional endpoint",
      "Share one global OpenSearch domain across Regions to simplify capacity management"
    ],
    "correct": 2,
    "explain": "Bedrock knowledge bases use a Regional vector store; the collection must reside in the approved Region."
  },
  {
    "id": "genai-gap66-14-010",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/security.html",
    "q": "Security review flagged a shared-service Bedrock Knowledge Base backed by Amazon RDS with pgvector. Auditors want defense in depth before production traffic. Which THREE controls should the team implement? (Select THREE.)",
    "options": [
      "Validate network paths with private subnets and security groups limiting database ingress",
      "Restrict data-source and InvokeModel access with least-privilege IAM and resource policies",
      "Enable encryption at rest with AWS KMS on the database and audit changes in CloudTrail",
      "Publish the database connection string in an internal wiki to speed developer onboarding",
      "Disable TLS on the VPC peering link between the application tier and the database"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "explain": "Vector stores holding embeddings need IAM least privilege, KMS encryption with audit trails, and private network segmentation.",
    "type": "multi"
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
      "Raise the generation model temperature so answers feel faster to end users",
      "Re-create the Bedrock Knowledge Base in another Region without changing index settings",
      "Increase OpenSearch Serverless OCUs and align collection compute capacity with query-heavy retrieval load",
      "Turn off hybrid search permanently so only dense vectors are evaluated each query"
    ],
    "correct": 2,
    "explain": "Retrieval latency on OpenSearch Serverless is driven by collection OCU capacity and index design; generation temperature does not shorten vector queries."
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
      "Duplicate every chunk in two OpenSearch indices for A/B tests without lifecycle rules",
      "Move to the highest-dimensional embedding model available regardless of query patterns",
      "Migrate the knowledge base to a larger instance class while keeping the same embedding model",
      "Evaluate smaller embedding models and dimension-reduced indexes against labeled retrieval tests"
    ],
    "correct": 3,
    "explain": "Embedding dimension and index size drive storage cost; validate retrieval quality before downsizing vectors."
  },
  {
    "id": "genai-gap66-14-013",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync.html",
    "q": "At peak scale, a product catalog Knowledge Base on Aurora PostgreSQL with pgvector must serve Black Friday traffic ten times normal query volume. DBAs worry about connection exhaustion during embedding refresh jobs. What should you plan BEFORE the event?",
    "options": [
      "Schedule staggered sync jobs, right-size Aurora capacity, and load-test retrieve paths at peak",
      "Pause all ingestion forever so vectors never change during the holiday shopping season",
      "Attach the primary database to a public security group so autoscaled app tiers connect freely",
      "Disable the Bedrock Knowledge Base and serve static FAQ HTML from S3 instead"
    ],
    "correct": 0,
    "explain": "Scale events need staged ingestion, database capacity aligned to query load, and retrieval load tests—not freezing updates or public exposure."
  },
  {
    "id": "genai-gap66-14-014",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html",
    "q": "Operators see IndexingFailed during nightly sync to Pinecone-backed vectors because Bedrock ingestion TPS hits account quota limits when millions of new SKU records arrive. What is the MOST appropriate mitigation?",
    "options": [
      "Delete half the catalog from S3 so ingestion finishes within the default quota",
      "Request higher Bedrock ingestion quotas and batch sync jobs with backoff on throttling",
      "Turn off vector metadata fields entirely so Pinecone accepts records faster",
      "Switch the knowledge base to public HTTP endpoints without authentication"
    ],
    "correct": 1,
    "explain": "Large ingest bursts need quota increases and throttled batching rather than dropping data or weakening security."
  },
  {
    "id": "genai-gap66-16-015",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "A multinational team shares Bedrock prompt templates for regulated summaries. Legal requires prompts in the EU Region only, with version history and IAM approval before production alias updates. Which THREE capabilities should the design use? (Select THREE.)",
    "options": [
      "IAM policies limiting who can create, test, and promote prompt versions across accounts",
      "A shared Google Doc where authors paste system prompts without access control reviews",
      "Hard-coded prompts in mobile app binaries so updates skip change management",
      "Change records linking each promoted alias to evaluation results and approver identity",
      "Amazon Bedrock Prompt Management versions stored in the approved Region with aliases"
    ],
    "correct": [
      0,
      3,
      4
    ],
    "explain": "Governed prompt engineering uses Prompt Management in the residency Region, IAM guardrails, and traceable promotion records.",
    "type": "multi"
  },
  {
    "id": "genai-gap66-16-016",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "Compliance auditors found developers editing production system prompts directly in Lambda environment variables without review. Leadership wants centralized governance while keeping CI/CD for application code. What should you implement?",
    "options": [
      "Grant every developer admin on Bedrock in all Regions to avoid deployment bottlenecks",
      "Store prompts in Prompt Management, reference versions by ID from Lambda, and gate alias updates",
      "Email prompt text changes to a mailing list and deploy manually from engineer laptops",
      "Disable versioning so only the latest prompt string is ever stored anywhere"
    ],
    "correct": 1,
    "explain": "Prompt Management separates prompt lifecycle from application deploys and supports controlled version promotion."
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
      "Expose Bedrock with a public NAT gateway and allow 0.0.0.0/0 on the application security group",
      "Distribute IAM user keys to each container task so calls skip VPC routing entirely",
      "Create interface VPC endpoints for Bedrock Runtime and route agent traffic through them",
      "Tunnel Bedrock HTTPS over SSH bastion hosts in a public subnet for each request"
    ],
    "correct": 2,
    "explain": "Interface VPC endpoints keep InvokeModel traffic on the AWS network inside your VPC."
  },
  {
    "id": "genai-gap66-23-018",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/cross-account-access.html",
    "q": "The central AI platform account hosts Bedrock Guardrails and foundation models. Three business-unit accounts must invoke them without duplicating guardrail definitions. Cost allocation must stay per unit. What should architects deploy?",
    "options": [
      "One shared root access key stored in Parameter Store readable by all accounts",
      "Duplicate identical guardrails in every account and disable consolidated billing tags",
      "Disable cross-account access and require each unit to rebuild the same policies locally",
      "Resource shares or centralized guardrail ARNs with IAM roles trusting each caller account"
    ],
    "correct": 3,
    "explain": "Cross-account invocation with shared guardrail resources reduces duplication while IAM and tags preserve chargeback."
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
      "A public Application Load Balancer forwarding InvokeModel requests to the internet",
      "An internet gateway attached to the VPC where Bedrock clients run in private subnets",
      "NAT instance port forwarding from on-prem desktops straight to bedrock.amazonaws.com"
    ],
    "correct": 0,
    "explain": "PrivateLink interface endpoints in the VPC extend private connectivity from on-prem over Direct Connect or VPN."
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
      "Publish the platform IAM user secret in each application repository for faster onboarding",
      "File quota increase cases with projected traffic graphs per Region and model ID",
      "Dashboard Bedrock throttle and error metrics per calling account in CloudWatch",
      "Add exponential backoff guidance and SDK retries in the shared client library",
      "Turn off CloudTrail in the shared account to reduce API overhead during peak tests"
    ],
    "correct": [
      1,
      2,
      3
    ],
    "explain": "Shared PrivateLink front ends need observability, client retry discipline, and proactive quota increases—not disabled audit or shared secrets.",
    "type": "multi"
  },
  {
    "id": "genai-gap66-23-021",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/cross-account-access.html",
    "q": "A data-science account fine-tuned a custom model in Bedrock. Application teams in other accounts need invoke-only access without seeing training data buckets. Security requires least-privilege cross-account invoke. What is the recommended sharing pattern?",
    "options": [
      "Copy training artifacts to a public S3 bucket with a one-day lifecycle rule",
      "Grant AdministratorAccess to every application developer on the training account",
      "Share the custom model through RAM and grant invoke permissions via IAM in consumer accounts",
      "Embed the custom model endpoint URL in client JavaScript with anonymous access"
    ],
    "correct": 2,
    "explain": "Custom models can be shared across accounts with RAM while IAM limits consumers to inference actions only."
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
      "Disable encryption on logs so administrators can read residency from plaintext exports",
      "Mandate cross-Region inference profiles for all traffic to improve developer velocity",
      "Allow any Region as long as CloudFront caches responses at the edge worldwide"
    ],
    "correct": 0,
    "explain": "Regional IAM conditions block inference outside approved Regions while logging remains encrypted and scoped."
  },
  {
    "id": "genai-gap66-23-023",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/security.html",
    "q": "An acquisition added a subsidiary AWS account that must call the parent Bedrock Knowledge Base APIs without exposing the KB to the public internet. Security requires private connectivity only. What should you configure?",
    "options": [
      "Open the knowledge base to anonymous InvokeModel calls behind a public API Gateway stage",
      "Share KB resources through RAM, use PrivateLink or VPC peering, and restrict IAM by principal",
      "Copy all embeddings to the subsidiary account S3 bucket with public-read ACL for speed",
      "Require engineers to VPN from home laptops directly into the parent production VPC"
    ],
    "correct": 1,
    "explain": "Cross-account KB access combines resource sharing, private networking, and least-privilege IAM—not public or duplicated open data."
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
      "Increase NAT gateway instance size without adding interface endpoints for Bedrock",
      "Deploy interface VPC endpoints for Bedrock in the same Availability Zones as the bots",
      "Cache model weights on local EBS volumes attached to each chat container",
      "Switch to invoking Bedrock from engineer laptops over the corporate guest Wi-Fi"
    ],
    "correct": 1,
    "explain": "Private interface endpoints shorten path length and keep traffic off the public internet compared with NAT egress."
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
      "Disable all Guardrails centrally so tokens cost less on cross-account traffic",
      "Issue one shared access key distributed through email to every project manager",
      "Document quota and spend forecasts with finance before raising Service Quotas limits",
      "Per-account CloudWatch billing and usage alarms on Bedrock inference metrics",
      "Service control policies capping allowed Regions and models for linked accounts"
    ],
    "correct": [
      2,
      3,
      4
    ],
    "explain": "Financial governance pairs observability, organization SCPs, and forecasted quota changes—not weakened safety or shared keys.",
    "type": "multi"
  },
  {
    "id": "genai-gap66-23-026",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/cross-account-access.html",
    "q": "A manufacturing tenant wants Bedrock Agents in its account to call a ticket API that lives in the corporate shared-services VPC. Agents already use IAM roles; the API is reachable only through PrivateLink for security compliance. How should integration be wired?",
    "options": [
      "Lambda in the shared VPC linked to the agent action group, invoked over PrivateLink paths",
      "Public API Gateway with no authorizer so the agent skips signature versioning issues",
      "Store API credentials in the agent instruction text so the model can read them at runtime",
      "Run the ticket API on an EC2 instance with a public elastic IP for simpler DNS"
    ],
    "correct": 0,
    "explain": "Agents invoke Lambda action groups; Lambda in the shared VPC reaches private APIs behind PrivateLink or internal load balancers."
  },
  {
    "id": "genai-gap66-23-027",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html",
    "q": "After enabling AWS Resource Access Manager shares for a centralized Bedrock guardrail, application teams report AccessDenied when invoking models through the shared endpoint. Service quota is sufficient. What is the MOST likely missing piece?",
    "options": [
      "Guardrails do not need IAM permissions when shared; only S3 bucket policies matter",
      "Teams must delete local guardrails and disable CloudTrail to refresh RAM associations",
      "Consumer-account IAM roles lack permission to use the shared guardrail ID on InvokeModel calls",
      "Service Quotas automatically reset to zero when RAM shares cross organizational units"
    ],
    "correct": 2,
    "explain": "RAM grants resource visibility; each caller role still needs bedrock:ApplyGuardrail and invoke permissions on the shared ARN."
  },
  {
    "id": "genai-gap66-24-028",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "A mobile app must stream assistant tokens to users while minimizing billed input cost on repeated tool instructions. Product asked engineers to standardize on one Bedrock API for multi-turn chat and tool calls. Which API choice fits?",
    "options": [
      "Raw InvokeModel with a new base64 payload handcrafted per message type",
      "Converse API with structured messages, tool definitions, and response streaming enabled",
      "S3 Select queries against prior transcripts instead of calling a foundation model",
      "AWS Batch jobs that email completed answers hours after the user closes the app"
    ],
    "correct": 1,
    "explain": "Converse supports multi-turn dialogs, tool use, and streaming while reusing conversation state efficiently."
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
      "InvokeModelWithResponseStream with adjusted idle timeouts on load balancers and clients",
      "Switch all traffic to blocking InvokeModel with max_tokens set to the model maximum",
      "Poll S3 every second for completed answers written by an offline batch transform job",
      "Disable TLS between clients and the API tier so chunks arrive faster on the wire"
    ],
    "correct": 0,
    "explain": "Response streaming improves time-to-first-token and requires aligned timeout settings on intermediaries."
  },
  {
    "id": "genai-gap66-33-030",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html",
    "q": "Internal audit requires provable governance before a Bedrock HR assistant enters production: every model invocation logged, guardrail denials traceable, and sudden traffic spikes visible to on-call. Which THREE controls satisfy the audit workbook? (Select THREE.)",
    "options": [
      "Publish Guardrail intervention counts and invocation errors to CloudWatch alarms",
      "Turn off logging in production to meet a strict monthly log storage cap",
      "Allow anonymous InvokeModel from the corporate intranet to simplify tester access",
      "Document an approval workflow linking model/version changes to signed risk assessments",
      "Enable AWS CloudTrail data events for Bedrock model invocation in the workload account"
    ],
    "correct": [
      0,
      3,
      4
    ],
    "explain": "Governance evidence combines CloudTrail invocation history, operational alarms on guardrails, and formal change approval records.",
    "type": "multi"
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
      "Export full prompts to a US analytics SaaS for long-term model improvement studies",
      "Disable KMS on log buckets so auditors can download objects faster during reviews",
      "KMS-encrypted CloudWatch Logs in ap-southeast-2 with retention lifecycle and access auditing",
      "Mirror all inference payloads to a second Region for disaster recovery without encryption"
    ],
    "correct": 2,
    "explain": "Regional encrypted logging with defined retention and audit trails meets residency and evidence requirements."
  },
  {
    "id": "genai-gap66-34-032",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "q": "Before launching a Bedrock resume-screening assistant, HR wants evidence that recommendations do not disadvantage qualified candidates from underrepresented backgrounds. Legal will not accept engineer-only spot checks. What should the team run?",
    "options": [
      "Ship to production and monitor social media for complaints about biased outcomes",
      "Prompt the model once with leading questions and declare fairness proven if answers sound polite",
      "Disable guardrails temporarily so evaluators can observe raw model behavior without filters",
      "Bedrock model evaluation jobs on diverse labeled datasets with fairness metrics and human review"
    ],
    "correct": 3,
    "explain": "Responsible release uses structured automated and human evaluation on representative datasets with bias metrics."
  },
  {
    "id": "genai-gap66-34-033",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "q": "Throughput targets require promoting a new Bedrock summarization prompt this week, but the prior version showed toxicity spikes on informal employee feedback text. Leadership still demands quantitative proof before alias swap. What process is appropriate?",
    "options": [
      "Run parallel human and automated evaluations comparing toxicity scores on stratified samples",
      "Increase temperature on the new prompt so wording varies and reviewers perceive less repetition",
      "Skip evaluation because Guardrails already block every denied topic configured last quarter",
      "Ask two engineers whether the new prompt looks fine in the Bedrock playground console"
    ],
    "correct": 0,
    "explain": "Responsible AI promotion requires measured toxicity and quality comparisons on representative text, not subjective playground checks."
  },
  {
    "id": "genai-gap66-34-034",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "q": "A public-sector chatbot must stay in ca-central-1, yet policymakers want transparency reports showing how often answers hallucinate on citizen FAQ data. Which evaluation approach respects residency while producing publishable metrics?",
    "options": [
      "Copy citizen transcripts to us-east-1 nightly and run evaluations only in that Region",
      "Run in-Region Bedrock evaluations on held-out FAQ pairs with grounding and accuracy metrics",
      "Publish model weights internally so citizens can manually verify each response themselves",
      "Disable retrieval entirely and ask users to trust the model without measurement"
    ],
    "correct": 1,
    "explain": "Model evaluation jobs can run in the residency Region on curated datasets to produce hallucination and grounding metrics."
  },
  {
    "id": "genai-gap66-34-035",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "q": "HIPAA compliance requires ethics board approval for a Bedrock clinical triage assistant with documented bias testing, traceable dataset lineage, and sign-off before production aliases update. Which THREE activities should the program plan include? (Select THREE.)",
    "options": [
      "Single engineer sign-off via chat message without retaining evaluation artifacts",
      "Change-control tickets linking evaluation IDs to the promoted prompt or model version",
      "Automated plus human evaluation on demographically stratified labeled scenarios",
      "Version-controlled datasets with provenance stored in encrypted S3 and referenced in reports",
      "Delete evaluation datasets immediately after one run so auditors cannot recompute results"
    ],
    "correct": [
      1,
      2,
      3
    ],
    "explain": "Responsible AI governance needs reproducible evaluations, retained encrypted datasets, and traceable change records.",
    "type": "multi"
  },
  {
    "id": "genai-gap66-34-036",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "q": "Product marketing wants faster Bedrock copy generation, but the compliance team flagged latency-sensitive A/B tests that skipped safety evaluation on non-English prompts. What should release management require before enabling the new template globally?",
    "options": [
      "Localized evaluation suites measuring safety and quality on each target language corpus",
      "A blanket statement that Guardrails identical to English are sufficient for every locale",
      "Turning off non-English traffic so only English users receive unaudited responses",
      "Waiting six months with no testing so competitors establish the risk benchmark first"
    ],
    "correct": 0,
    "explain": "Responsible rollout evaluates safety and quality per locale; identical English guardrails do not substitute for measured results."
  },
  {
    "id": "genai-gap66-34-037",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "q": "Finance capped spend on Bedrock evaluation jobs but executives still want bias metrics before renewing a vendor model contract. The team must prioritize highest-risk use cases. What evaluation strategy fits?",
    "options": [
      "Targeted automated jobs on critical decision workflows plus sampled human review of edge cases",
      "Evaluate only the cheapest tiny model in dev while production keeps an unaudited large model",
      "Assume vendor marketing PDFs satisfy responsible AI obligations without internal testing",
      "Run a single prompt ten times and average the outputs as the fairness score"
    ],
    "correct": 0,
    "explain": "Cost-conscious responsible AI focuses evaluation depth on high-impact workflows with human review where automation is insufficient."
  },
  {
    "id": "genai-gap66-34-038",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "q": "At production scale, a retailer expands a Bedrock sizing assistant to ten million monthly users. Early pilots showed body-type descriptors sometimes skewed recommendations. Leadership wants continuous fairness monitoring after launch. What should the operations playbook add?",
    "options": [
      "Ignore user feedback because Guardrails block all denied topics configured at launch",
      "Periodic re-evaluation on fresh samples with drift dashboards and escalation thresholds",
      "Delete historical chat logs weekly so storage costs do not grow with user volume",
      "Manual review only when a executive complains on social media about a single answer"
    ],
    "correct": 1,
    "explain": "At scale, responsible AI needs ongoing evaluation samples and drift monitoring—not one-time guardrails or ad hoc social listening."
  },
  {
    "id": "genai-gap66-34-039",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "q": "Quota limits allow only a handful of full Bedrock model evaluation jobs per week. The team must still certify a major prompt change affecting credit-eligibility explanations. How should they prioritize evaluation scope?",
    "options": [
      "Skip documentation and rely on the model brand name for regulator trust",
      "Run evaluation only on prompts engineers like personally in the playground session",
      "Disable guardrails for the eval window so scores appear artificially high",
      "Focus jobs on regulated explanation scenarios with stratified samples and stored metrics"
    ],
    "correct": 3,
    "explain": "Limited quota calls for risk-based evaluation design centered on regulated outcomes with archived metrics."
  },
  {
    "id": "genai-gap66-34-040",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "q": "Responsible-AI policy mandates measurable checks before any Bedrock agent affecting employee performance reviews ships to all regions. Time is short but audit will sample evidence next month. Which THREE deliverables should the program produce? (Select THREE.)",
    "options": [
      "Human reviewer sign-offs on disagreements flagged by automated evaluation jobs",
      "A verbal assurance from the vendor that the foundation model is unbiased globally",
      "Deletion of all evaluation inputs so no personal data remains anywhere in AWS",
      "Traceability from evaluation job IDs to the agent alias version approved for rollout",
      "Evaluation reports with toxicity and fairness metrics on representative HR transcripts"
    ],
    "correct": [
      0,
      3,
      4
    ],
    "explain": "Audit-ready responsible AI keeps quantitative reports, human adjudication records, and links between evaluations and released versions.",
    "type": "multi"
  },
  {
    "id": "genai-gap66-34-041",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "q": "Data residency rules keep employee Bedrock transcripts in the EU, yet works councils request transparency about automated scoring bias. Which evaluation workflow respects both constraints?",
    "options": [
      "Ship transcripts to a US third party because their dashboard has prettier charts",
      "Run EU-region evaluations on pseudonymized samples with metrics shared in executive summaries",
      "Stop logging inference entirely so works councils cannot request any reports",
      "Publish raw employee names beside model scores on an internal wiki for openness"
    ],
    "correct": 1,
    "explain": "In-Region evaluation on pseudonymized data yields bias transparency without exporting personal data outside residency boundaries."
  },
  {
    "id": "genai-gap66-34-042",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "q": "Compliance challenged a Bedrock contract analyzer because prior testing used only sanitized lawyer-written examples. Real customer PDFs vary widely in formatting. What adjustment makes the next evaluation audit-defensible?",
    "options": [
      "Continue using only handcrafted prompts since they are easier for engineers to maintain",
      "Remove all customer documents from tests to avoid handling sensitive contractual language",
      "Disable safety filters during evaluation so the model can freely invent clauses",
      "Expand datasets with redacted real agreements and measure accuracy on stratified document types"
    ],
    "correct": 3,
    "explain": "Representative evaluation uses redacted production-like documents with metrics per document class, not sanitized prompts alone."
  },
  {
    "id": "genai-gap66-34-043",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "q": "Latency SLOs cap Bedrock evaluation runtime during business hours. Safety leadership still wants hallucination metrics on a new RAG prompt before tonight's deploy window. What is the BEST constrained approach?",
    "options": [
      "Cancel deployment indefinitely because evaluations cannot run during the day",
      "Run a focused retrieve-and-generate evaluation subset on golden FAQ pairs with tight scope",
      "Turn off retrieval during evaluation so scores finish faster but no longer reflect RAG behavior",
      "Ask the largest model to self-grade its answers without labeled references or human spot checks"
    ],
    "correct": 1,
    "explain": "Time-boxed golden-set RAG evaluations balance latency limits with hallucination measurement relevant to the pending release."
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
      "Disable streaming so the model returns one large payload instead of many small chunks",
      "Enable prompt caching for the static preamble on supported models in the same Region",
      "Raise temperature on the preamble so the model regenerates it differently each call",
      "Duplicate the preamble in both system and user roles to improve model attention"
    ],
    "correct": 1,
    "explain": "Prompt caching reduces billed input tokens and latency for repeated static prefixes on supported foundation models."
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
      "Disable Guardrails globally to shave milliseconds regardless of policy requirements",
      "Load tests with streaming InvokeModel clients and tuned load-balancer idle timeouts",
      "Provisioned Throughput sized to expected baseline plus CloudWatch throttle alarms",
      "Prompt caching and right-sized max_tokens limits on hot conversation templates",
      "Remove all retries so clients fail fast without adding backoff jitter overhead"
    ],
    "correct": [
      1,
      2,
      3
    ],
    "explain": "Performance readiness combines reserved capacity, caching/token tuning, and realistic streaming load tests—not removing safety or retries blindly.",
    "type": "multi"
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
      "Place CloudFront in front of Bedrock without changing where inference executes",
      "Use blocking InvokeModel with very large max_tokens so answers feel more substantial",
      "Disable TLS handshakes between microservices to save CPU cycles in the US Region",
      "Optimize application tiers in the approved Region and stream responses to Sydney clients"
    ],
    "correct": 3,
    "explain": "When inference must stay in a fixed Region, stream responses and optimize the Regional path; CDN does not relocate model compute."
  },
  {
    "id": "genai-gap66-42-900",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/provisioned-throughput.html",
    "q": "Black Friday load tests show Bedrock throttling when marketing pushes flash-sale chat simultaneously with batch catalog tagging. Operations wants a performance plan before enabling both jobs in production. Which THREE steps belong in that plan? (Select THREE.)",
    "options": [
      "Delete CloudWatch dashboards to reduce API calls during the sale event window",
      "Simulate peak concurrency with streaming clients while alarms watch throttle metrics",
      "Separate interactive and batch traffic with distinct inference profiles or queues",
      "Purchase Provisioned Throughput for the interactive baseline model invocation rate",
      "Run both workloads on one synchronous thread pool without prioritization rules"
    ],
    "correct": [
      1,
      2,
      3
    ],
    "explain": "Mixed peak workloads need traffic separation, reserved interactive capacity, and monitored load simulations.",
    "type": "multi"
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
      "Switch to the largest model so fewer calls are needed regardless of schema size",
      "Enable prompt caching or refactor prompts so the shared schema is a cached static prefix",
      "Turn off JSON response formatting so the model outputs unstructured prose instead",
      "Disable CloudWatch metrics to avoid paying for custom namespace charges on batch jobs"
    ],
    "correct": 1,
    "explain": "Repeated static prefixes are prime candidates for prompt caching or structural prompt refactors without changing output requirements."
  }
];
