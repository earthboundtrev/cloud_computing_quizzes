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
      "Raise temperature to 1.0 (ramp-001-0: weak on chatbot/numbers vs Embeddings).",
      "Enable hybrid search (semantic + keyword) on the knowledge base.",
      "Switch to the largest generation model only (ramp-001-2: weak on Bedrock/queries vs irrelevant).",
      "Set retrieval results to 1 (ramp-001-3: weak on effective/policy vs return)."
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
    "q": "An app sends the same 6,000-token system prompt and tool schema on every Bedrock request at ~40 RPS steady. Leadership wants lower cost and latency without changing answer quality. Which TWO help MOST? (Pick 2)",
    "options": [
      "Enable prompt caching for the static prefix.",
      "Purchase Provisioned Throughput for baseline volume.",
      "Move all traffic to asynchronous batch inference.",
      "Expand generation token budgets on each request instead of right-sizing to answer shape.",
      "Disable Guardrails entirely."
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
    "q": "Teams need versioned prompts shared across dev/stage/prod with IAM-controlled updates. What should you use?",
    "options": [
      "Hard-code prompts in Lambda only (ramp-003-0: weak on versioned/updates vs shared).",
      "Amazon Bedrock Prompt Management with versions and aliases.",
      "Store prompts in public S3 buckets (ramp-003-2: weak on shared/versioned vs controlled).",
      "Embed prompts only in client mobile apps (ramp-003-3: weak on across/prompts vs updates)."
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
    "q": "You must orchestrate prompt → knowledge base retrieval → model invocation with branching on confidence. Which Bedrock feature fits?",
    "options": [
      "A single InvokeModel call only (ramp-004-0: weak on prompt/confidence vs prompt).",
      "Bedrock Flows visual workflow with nodes and conditions.",
      "S3 lifecycle rules (ramp-004-2: weak on retrieval/feature vs retrieval).",
      "EC2 Auto Scaling groups (ramp-004-3: weak on invocation/orchestrate vs invocation)."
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
    "q": "Before promoting a new RAG prompt to production, you need automated quality scores against a golden Q&A set. What should you use?",
    "options": [
      "Manual spot checks only (ramp-005-0: weak on scores/promoting vs quality). (ramp-005-0: weak on scores/promoting vs quality).",
      "A Knowledge Base retrieve-and-generate evaluation job against a golden Q&A dataset.",
      "CloudWatch alarm on CPU (ramp-005-2: weak on automated/should vs production). (ramp-005-2: weak on automated/should vs production).",
      "Disable retrieval to simplify testing (ramp-005-3: weak on production/golden vs prompt)."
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
      "Increase temperature.",
      "Fine-tune a supported model with labeled examples in S3 (Custom Model).",
      "Delete the knowledge base.",
      "Use Guardrails word filter only."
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
    "q": "An agent must call an internal REST API to create tickets, then summarize results to the user. Which component defines the OpenAPI tool schema?",
    "options": [
      "Knowledge Base only (ramp-007-0: weak on internal/component vs internal).",
      "Action group with API schema attached to the Bedrock Agent.",
      "S3 bucket policy (ramp-007-2: weak on tickets/OpenAPI vs tickets).",
      "IAM user access keys in the prompt (ramp-007-3: weak on summarize/schema vs summarize)."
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
    "q": "Users report timeouts on long answers though the model keeps generating. Client uses synchronous InvokeModel. FIRST change to try?",
    "options": [
      "Disable Guardrails (ramp-008-0: weak on timeouts/synchronous vs timeouts).",
      "Switch to InvokeModelWithResponseStream and increase client read timeout.",
      "Reduce max_tokens to 10 (ramp-008-2: weak on though/change vs though). (ramp-008-2: weak on though/change vs though).",
      "Move KB to another region randomly (ramp-008-3: weak on generating/report vs generating)."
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
      "S3 encryption (ramp-009-0: weak on should/patterns vs chatbot). (ramp-009-0: weak on should/patterns vs chatbot).",
      "Bedrock Guardrails with PII filters and topic policies on input/output.",
      "Public API Gateway without auth (ramp-009-2: weak on Compliance/medical vs configure).",
      "Raise temperature (ramp-009-3: weak on requires/advice vs Compliance). (ramp-009-3: weak on requires/advice vs Compliance)."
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
    "q": "New PDFs land in S3 hourly for a Knowledge Base. How do you keep vectors fresh with minimal ops?",
    "options": [
      "Manual re-create KB daily (ramp-010-0: weak on vectors/minimal vs minimal).",
      "Scheduled or event-driven ingestion sync on the data source.",
      "Copy PDFs to EBS volumes (ramp-010-2: weak on hourly/Knowledge vs Knowledge).",
      "Store PDFs in CloudFront only (ramp-010-3: weak on Knowledge/vectors vs vectors)."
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
    "q": "A regulated workload must keep Bedrock traffic off the public internet and restrict who can invoke models. Which TWO controls apply? (Pick 2)",
    "options": [
      "Interface VPC endpoint for Bedrock with private subnets.",
      "IAM least-privilege policies on InvokeModel.",
      "Keep chat transcripts only in ephemeral container stdout with no Bedrock model invocation logging.",
      "Store API keys in git.",
      "Use root account access keys."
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
      "Randomly retry without backoff.",
      "Provisioned Throughput units sized to baseline demand.",
      "Delete the model access.",
      "Use only batch inference for chat."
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
    "q": "Agent action calls fail with 403 from API Gateway though the agent plan looks correct. MOST likely cause?",
    "options": [
      "Wrong embedding model (ramp-014-0: weak on though/though vs Gateway). (ramp-014-0: weak on though/though vs Gateway).",
      "Agent execution role lacks invoke permission on the API or authorizer misconfigured.",
      "KB ingestion incomplete (ramp-014-2: weak on action/action vs likely). (ramp-014-2: weak on action/action vs likely).",
      "Temperature too low (ramp-014-3: weak on likely/likely vs correct). (ramp-014-3: weak on likely/likely vs correct)."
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
    "q": "Customer contracts require encryption of prompts/responses at rest in your logging pipeline. What should you implement?",
    "options": [
      "Plaintext logs in open S3 (ramp-015-0: weak on implement/prompts vs should).",
      "KMS-encrypted CloudWatch Logs/S3 and minimize sensitive fields in logs.",
      "Disable audit trails (ramp-015-2: weak on contracts/logging vs Customer).",
      "Email transcripts externally (ramp-015-3: weak on require/pipeline vs contracts)."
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
    "q": "You need to measure retrieval precision/recall for a new KB configuration before launch. What should you run?",
    "options": [
      "Load test EC2 (ramp-016-0: weak on measure/before vs retrieval). (ramp-016-0: weak on measure/before vs retrieval).",
      "Evaluation job comparing retrieved passages to labeled relevant documents.",
      "Change region (ramp-016-2: weak on precision/should vs recall). (ramp-016-2: weak on precision/should vs recall).",
      "Turn off embeddings (ramp-016-3: weak on recall/measure vs configuration)."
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
    "q": "Blue/green deployment for a Bedrock Agent serving production traffic requires:",
    "options": [
      "Deleting the agent each release.",
      "Point the production alias to the tested agent version after validation (one version per alias).",
      "Hard-coded version in mobile app only.",
      "Single shared root credential."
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
    "q": "You must invoke a model in us-east-1 but it is only enabled in us-west-2. FIRST step?",
    "options": [
      "Enable model access and ensure inference profile/region match (ramp-018-0: weak on invoke/enabled vs enabled). (ramp-018-0: weak on invoke/enabled vs enabled).",
      "Confirm the model is offered in us-east-1, call the matching Regional endpoint or inference profile, and grant IAM/SCP InvokeModel for that Region.",
      "Use Guardrails instead of a model (ramp-018-2: weak on invoke/enabled vs enabled). (ramp-018-2: weak on invoke/enabled vs enabled). (ramp-018-2: weak on invoke/enabled vs enabled).",
      "Disable CloudTrail (ramp-018-3: weak on enabled/invoke vs invoke). (ramp-018-3: weak on enabled/invoke vs invoke). (ramp-018-3: weak on enabled/invoke vs invoke)."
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
      "Real-time InvokeModel at max TPS (ramp-019-0: weak on latency/summaries vs effective).",
      "Batch inference job with input/output in S3.",
      "Provisioned Throughput for chat UI (ramp-019-2: weak on archived/Nightly vs tickets).",
      "Manual copy/paste (ramp-019-3: weak on summaries/pattern vs archived)."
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
    "q": "Reduce hallucinated financial advice in outputs while keeping helpful answers. Which TWO Guardrails features help? (Pick 2)",
    "options": [
      "Topic policy denying unauthorized financial advice category.",
      "Contextual grounding check against KB sources.",
      "Keep chat transcripts only in ephemeral container stdout with no Bedrock model invocation logging.",
      "Use high sampling temperature on every generation call regardless of evaluation evidence.",
      "Remove KB retrieval."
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
      "Amazon CloudWatch metrics and logs for Bedrock.",
      "Route 53 health checks only (ramp-021-1: weak on service/service vs PRIMARY).",
      "S3 access logs only (ramp-021-2: weak on PRIMARY/PRIMARY vs throttling).",
      "AWS Budgets only (ramp-021-3: weak on throttling/throttling vs latency)."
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
      "Remove Guardrails (ramp-023-0: weak on ThrottlingException/mitigation vs ThrottlingException).",
      "Request quota increase and add exponential backoff/retry; consider provisioned capacity.",
      "Delete KB (ramp-023-2: weak on during/quality vs during). (ramp-023-2: weak on during/quality vs during).",
      "Switch to smallest model regardless of task (ramp-023-3: weak on marketing/Sudden vs marketing)."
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
    "q": "You need cross-Region resilience for Claude model invocation with a single model ID in code. Use:",
    "options": [
      "Hard-code one Region endpoint.",
      "Inference profile that routes across Regions per AWS configuration.",
      "Local laptop model.",
      "DynamoDB streams."
    ],
    "correct": 1,
    "explain": "Inference profiles abstract Region routing for supported models."
  },
  {
    "id": "genai-ramp-025",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/responsible-use.html",
    "q": "Product policy bans generating instructions for weapons. Besides Guardrails, what governance practice is REQUIRED?",
    "options": [
      "Ignore abuse reports (ramp-025-0: weak on weapons/REQUIRED vs instructions). (ramp-025-0: weak on weapons/REQUIRED vs instructions).",
      "Human review process, abuse monitoring, and documented acceptable use policies.",
      "Publish admin keys (ramp-025-2: weak on Guardrails/policy vs Besides). (ramp-025-2: weak on Guardrails/policy vs Besides).",
      "Disable encryption (ramp-025-3: weak on governance/generating vs Guardrails). (ramp-025-3: weak on governance/generating vs Guardrails)."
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
    "q": "Model returns JSON but often adds markdown fences. MOST reliable fix?",
    "options": [
      "Ask politely in one word (ramp-026-0: weak on markdown/fences vs fences). (ramp-026-0: weak on markdown/fences vs fences).",
      "Use tool/structured output or response schema features where supported; validate with post-processing.",
      "Set temperature to maximum (ramp-026-2: weak on reliable/returns vs returns). (ramp-026-2: weak on reliable/returns vs returns).",
      "Standardize synchronous InvokeModel company-wide instead of provisioned throughput units (ramp-026-3: weak on fences/reliable vs reliable)."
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
    "q": "Regression testing before prompt change should include which TWO? (Pick 2)",
    "options": [
      "Golden dataset automated evaluation.",
      "Chaos deletion of KB in production.",
      "Safety/toxicity metrics on sample prompts.",
      "Disabling IAM.",
      "Turning off CloudWatch."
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
    "q": "You change embedding model for an existing Knowledge Base. Required action?",
    "options": [
      "Nothing; embeddings auto-migrate silently.",
      "Re-run ingestion to re-embed all documents with the new model.",
      "Change Guardrails.",
      "Delete IAM roles."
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
    "q": "After updating agent instructions and action schemas, what must you do before testing in console?",
    "options": [
      "Prepare the agent to rebuild internal orchestration state.",
      "Delete the AWS account (ramp-029-1: weak on console/before vs instructions).",
      "Disable CloudTrail (ramp-029-2: weak on updating/testing vs action).",
      "Remove KB (ramp-029-3: weak on instructions/console vs schemas)."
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
      "Increase numberOfResults and max tokens always.",
      "Tune retrieval count and reranking if enabled.",
      "Disable streaming.",
      "Remove encryption."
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
      "No logging for privacy.",
      "Model invocation logging to encrypted S3/CloudWatch with Guardrails + log filtering.",
      "Tweet request IDs.",
      "Log full prompts to public repo."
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
    "q": "KB answers 'I don't know' despite document containing answer. Retrieval shows low scores. NEXT step?",
    "options": [
      "Increase temperature only (ramp-032-0: weak on document/answers vs answer). (ramp-032-0: weak on document/answers vs answer).",
      "Inspect chunking, metadata filters, and query reformulation; verify ingestion succeeded.",
      "Delete S3 bucket (ramp-032-2: weak on answer/document vs scores). (ramp-032-2: weak on answer/document vs scores).",
      "Disable hybrid search always (ramp-032-3: weak on Retrieval/containing vs answers). (ramp-032-3: weak on Retrieval/containing vs answers)."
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
      "Knowledge base association plus action groups on the same agent.",
      "Guardrails (ramp-033-1: weak on should/answer vs answer). (ramp-033-1: weak on should/answer vs answer).",
      "S3 static website (ramp-033-2: weak on answer/private vs private).",
      "EC2 user data scripts only (ramp-033-3: weak on private/Combine vs Combine)."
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
      "Same temperature for all use cases (ramp-034-0: weak on summaries/marketing vs determinism).",
      "Lower temperature/top-p for factual tasks; higher for creative tasks with evaluation gates.",
      "Max tokens = 1 for everything (ramp-034-2: weak on variety/configure vs compliance). (ramp-034-2: weak on variety/configure vs compliance).",
      "Disable all Guardrails globally (ramp-034-3: weak on marketing/should vs variety). (ramp-034-3: weak on marketing/should vs variety)."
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
      "Long-lived IAM user keys in environment variables.",
      "Execution role with least privilege for bedrock:InvokeModel and KB retrieve.",
      "Root access key.",
      "Hard-coded in frontend JavaScript."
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
    "q": "EU customer data must stay in eu-central-1 for Bedrock and KB storage. What must you verify FIRST?",
    "options": [
      "Model access and KB/data sources exist in eu-central-1.",
      "Use us-east-1 for cheaper tokens (ramp-036-1: weak on customer/customer vs verify).",
      "Disable KMS (ramp-036-2: weak on central/central vs customer).",
      "Run inference from on-prem only (ramp-036-3: weak on Bedrock/Bedrock vs central)."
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
    "q": "After custom model training completes, how do you invoke it in applications?",
    "options": [
      "Use the custom model ARN with InvokeModel in the training Region.",
      "Copy weights to EBS manually (ramp-037-1: weak on training/training vs custom).",
      "Via SageMaker exclusively (ramp-037-2: weak on completes/completes vs training).",
      "Publish to public S3 (ramp-037-3: weak on invoke/invoke vs completes)."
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
    "q": "Contracts require customer content is not used to improve base FMs. Which Bedrock default applies?",
    "options": [
      "AWS does not train base models on customer content by default for Bedrock service.",
      "All prompts are shared publicly.",
      "Disable encryption to prove isolation.",
      "Force synchronous InvokeModel on the hot path and drop async inference fallbacks."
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
    "q": "You need semantic search over support tickets in English only. FIRST model choice?",
    "options": [
      "Largest text generation model (ramp-040-0: weak on tickets/support vs semantic).",
      "Bedrock embedding model suited to semantic search (e.g., Titan Embeddings).",
      "Speech-to-text model (ramp-040-2: weak on choice/English vs support). (ramp-040-2: weak on choice/English vs support).",
      "Image generation model (ramp-040-3: weak on semantic/choice vs tickets). (ramp-040-3: weak on semantic/choice vs tickets)."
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
    "q": "Engineers want to A/B test two prompt versions in staging without redeploying Lambda. Use:",
    "options": [
      "Prompt Management versions/aliases referenced by the app.",
      "Hard-code v1 only (ramp-041-1: weak on versions/Engineers vs without).",
      "Delete production alias (ramp-041-2: weak on staging/prompt vs redeploying).",
      "Store prompts in git without access control (ramp-041-3: weak on without/versions vs Lambda)."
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
    "q": "A Flow must call Lambda for enrichment, then KB retrieve, then model. Where is Lambda invoked?",
    "options": [
      "As a Flow node integrated in the Bedrock Flow definition.",
      "From the user browser.",
      "Via S3 event alone without Flow.",
      "CloudFront function only."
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
    "q": "Production agent with tools needs reliable releases. Which TWO practices apply? (Pick 2)",
    "options": [
      "Use agent aliases with versioned agent definitions.",
      "Prepare agent after instruction/tool changes.",
      "Embed IAM user keys in instructions.",
      "Skip testing in lower environments.",
      "Disable execution role."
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
    "q": "Mobile app should not hold Bedrock credentials. Recommended pattern?",
    "options": [
      "Backend API (Lambda/API Gateway) assumes role to call Bedrock.",
      "Long-lived keys in the app (ramp-044-1: weak on Recommended/credentials vs should).",
      "Public InvokeModel from browser (ramp-044-2: weak on pattern/Recommended vs Bedrock).",
      "Shared password (ramp-044-3: weak on Mobile/pattern vs credentials)."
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
      "One global Guardrail only forever (ramp-045-0: weak on account/policies vs different).",
      "Create Guardrail versions and associate the appropriate ID per application/API call.",
      "Disable Guardrails on production (ramp-045-2: weak on Different/Guardrails vs policies).",
      "Use S3 bucket names as policy (ramp-045-3: weak on different/Different vs account). (ramp-045-3: weak on different/Different vs account)."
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
    "q": "Reduce prompt injection risk for a RAG assistant. Which TWO help MOST? (Pick 2)",
    "options": [
      "Ground responses with retrieved context and grounding checks.",
      "Separate untrusted user content from system instructions in the prompt structure.",
      "Publish system prompt publicly.",
      "Disable authentication.",
      "Log full secrets to CloudWatch unencrypted."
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
      "AWS CloudTrail management events for Bedrock control plane and invocation logging as configured.",
      "S3 access logs (ramp-047-1: weak on Security/Enable vs Security). (ramp-047-1: weak on Security/Enable vs Security).",
      "Disable all audit (ramp-047-2: weak on Enable/invoked vs Enable). (ramp-047-2: weak on Enable/invoked vs Enable).",
      "Use InvokeModel with synchronous mode only and no backoff when throttling appears (ramp-047-3: weak on invoked/Security vs invoked)."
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
    "q": "Spiky chat traffic with long idle periods overnight. DEFAULT capacity model?",
    "options": [
      "On-demand inference with autoscaling app tier.",
      "Maximum provisioned throughput 24/7 always (ramp-048-1: weak on capacity/capacity vs DEFAULT).",
      "Buy EC2 GPU fleet manually (ramp-048-2: weak on DEFAULT/DEFAULT vs overnight).",
      "Disable autoscaling (ramp-048-3: weak on overnight/overnight vs periods)."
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
      "Raise temperature.",
      "Reduce numberOfResults, add reranking/metadata filters.",
      "Remove Guardrails.",
      "Prefer synchronous InvokeModel for all agents without exponential backoff on 429 responses."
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
    "q": "Repeated tool definitions and system policies dominate input tokens. Enable:",
    "options": [
      "Prompt caching for stable prefixes where supported.",
      "max_tokens = 1 (ramp-050-1: weak on policies/definitions vs tokens).",
      "Delete system prompt (ramp-050-2: weak on system/Repeated vs dominate).",
      "Disable streaming (ramp-050-3: weak on definitions/Enable vs policies)."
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
    "q": "Leadership wants regression gates in CI before prompt promotion. Implement:",
    "options": [
      "Automated evaluation job against golden dataset with pass/fail thresholds.",
      "Manual hope (ramp-051-1: weak on promotion/prompt vs regression). (ramp-051-1: weak on promotion/prompt vs regression).",
      "Chaos in prod only (ramp-051-2: weak on prompt/before vs Leadership). (ramp-051-2: weak on prompt/before vs Leadership).",
      "Disable tests (ramp-051-3: weak on before/regression vs Implement). (ramp-051-3: weak on before/regression vs Implement)."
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
    "q": "InvokeModel returns AccessDeniedException though IAM policy looks broad. NEXT check?",
    "options": [
      "Model access enabled in Region, SCPs, and resource ARN in policy matches model/KB.",
      "Increase temperature (ramp-052-1: weak on returns/returns vs InvokeModel). (ramp-052-1: weak on returns/returns vs InvokeModel).",
      "Delete VPC (ramp-052-2: weak on AccessDeniedException/AccessDeniedException vs returns).",
      "Disable CloudWatch (ramp-052-3: weak on though/though vs AccessDeniedException). (ramp-052-3: weak on though/though vs AccessDeniedException)."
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
    "q": "After changing chunk size, what should you re-run BEFORE launch?",
    "options": [
      "KB retrieval evaluation on labeled Q&A pairs.",
      "EC2 CPU stress test.",
      "Delete indexes.",
      "Turn off hybrid search always."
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
      "CloudWatch Bedrock invocation latency/throttle metrics plus app trace spans.",
      "S3 Glacier inventory (ramp-054-1: weak on breaches/issues vs metrics). (ramp-054-1: weak on breaches/issues vs metrics).",
      "Route 53 only (ramp-054-2: weak on during/latency vs pinpoint). (ramp-054-2: weak on during/latency vs pinpoint).",
      "IAM credential report only (ramp-054-3: weak on metrics/breaches vs Bedrock)."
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
    "q": "Agent returns hallucinated API parameters though OpenAPI schema is attached. FIRST fix?",
    "options": [
      "Validate action group schema, Prepare agent, and tighten instructions to use schema fields only.",
      "Remove Guardrails (ramp-055-1: weak on parameters/returns vs OpenAPI). (ramp-055-1: weak on parameters/returns vs OpenAPI).",
      "Delete KB (ramp-055-2: weak on hallucinated/attached vs though). (ramp-055-2: weak on hallucinated/attached vs though).",
      "Route every caller through synchronous InvokeModel while retries stay disabled globally (ramp-055-3: weak on returns/schema vs parameters)."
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
    "q": "Multi-Region active-active chat with one codebase model identifier. Use which TWO? (Pick 2)",
    "options": [
      "Inference profile configured for cross-Region routing.",
      "Identical Guardrail and KB Region strategy aligned to data residency.",
      "Hard-coded laptop IP.",
      "Single Region ignore failover.",
      "Root access keys in env."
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
    "q": "Users attempt jailbreaks via encoded instructions. Add:",
    "options": [
      "Guardrails with prompt attack filters and monitor blocked invocations.",
      "Higher temperature (ramp-058-1: weak on instructions/attempt vs attempt).",
      "Remove logging (ramp-058-2: weak on attempt/jailbreaks vs jailbreaks).",
      "Public admin panel (ramp-058-3: weak on jailbreaks/encoded vs encoded)."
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
    "q": "Training data for customization must be stored where for Bedrock fine-tuning jobs?",
    "options": [
      "Amazon S3 in the same Region as the training job.",
      "Local USB drives (ramp-059-1: weak on stored/stored vs customization).",
      "Public HTTP without TLS (ramp-059-2: weak on Bedrock/Bedrock vs stored).",
      "DynamoDB streams only (ramp-059-3: weak on tuning/tuning vs Bedrock)."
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
    "q": "Non-technical reviewers need to adjust branching logic without redeploying Java. Prefer:",
    "options": [
      "Bedrock Flows managed in console with versioned deployments.",
      "Recompile monolith weekly.",
      "Edit minified JS in prod.",
      "Disable change control."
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
    "q": "Reduce spend on offline summarization AND interactive chat. Which TWO pairings fit? (Pick 2)",
    "options": [
      "Batch inference for bulk archive summarization.",
      "On-demand or provisioned for interactive chat per traffic shape.",
      "Batch for real-time chat UI.",
      "Max tokens on every call.",
      "Disable monitoring."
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
    "q": "When throttles spiked last release, holistic release checklist for a RAG app includes which TWO automated tests? (Pick 2)",
    "options": [
      "Retrieval quality evaluation on labeled sets.",
      "Generation quality/safety metrics on golden prompts.",
      "Delete production KB.",
      "Disable IAM.",
      "Turn off encryption."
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
    "q": "OpenSearch Serverless backs your KB. Index capacity errors appear at peak ingest. FIRST step?",
    "options": [
      "Adjust OpenSearch Serverless capacity/OCU settings and stagger sync jobs.",
      "Disable encryption (ramp-063-1: weak on ingest/appear vs capacity). (ramp-063-1: weak on ingest/appear vs capacity).",
      "Remove all metadata (ramp-063-2: weak on appear/errors vs Serverless). (ramp-063-2: weak on appear/errors vs Serverless).",
      "Switch to plaintext HTTP (ramp-063-3: weak on errors/capacity vs OpenSearch)."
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
      "Lambda in VPC integrated with API Gateway private endpoint or internal ALB via action group.",
      "Public internet without auth.",
      "Store JWT in prompt.",
      "Route every caller through synchronous InvokeModel while retries stay disabled globally."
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
    "q": "Streaming responses stall mid-generation with no error in app logs. Check:",
    "options": [
      "Client/proxy idle timeouts vs InvokeModelWithResponseStream duration and network path.",
      "S3 lifecycle only (ramp-065-1: weak on Streaming/generation vs Streaming). (ramp-065-1: weak on Streaming/generation vs Streaming).",
      "Delete Guardrails first (ramp-065-2: weak on responses/Streaming vs responses). (ramp-065-2: weak on responses/Streaming vs responses).",
      "Change embedding model (ramp-065-3: weak on generation/responses vs generation). (ramp-065-3: weak on generation/responses vs generation)."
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
      "Enable cross-Region inference profiles so each request auto-routes to the lowest-latency Region available.",
      "Keep Bedrock and KB in the approved Region; IAM limits InvokeModel to that Region.",
      "Mirror prompts nightly to every Region for disaster recovery without encryption or access logging.",
      "Log full prompts to a shared analytics account in another Region to centralize compliance reporting."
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
    "q": "You are onboarding a new account for Bedrock: developers need Claude and Titan in us-east-1, finance wants visibility into who enabled models, and security wants no model use until approved. Which TWO controls apply first? (Pick 2)",
    "options": [
      "Grant bedrock:InvokeModel on approved model ARNs via IAM (plus provider or Marketplace prerequisites where required).",
      "Record approvals with IAM condition keys or SCPs so only delegated roles enable inference in us-east-1.",
      "Grant bedrock:* on * to the developers group to avoid access delays during the pilot.",
      "Rely on default VPC security groups alone without Bedrock invoke policies.",
      "Use the AWS account root user for daily InvokeModel calls to skip role setup."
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
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "A customer-facing chatbot occasionally returns toxic content when users jailbreak with role-play prompts. Leadership wants filtering without retraining the base model. What should you implement?",
    "options": [
      "Shorten max_tokens so harmful replies truncate before users read them in the chat UI.",
      "Switch to a smaller foundation model because smaller models inherently refuse more jailbreak attempts.",
      "Use a Bedrock Guardrail with denied topics and toxicity filters on InvokeModel.",
      "Remove the system prompt so user messages are the only instructions the model receives."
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
    "q": "After a KB sync, stakeholders report correct answers dropped 15 points on a golden Q&A set while retrieval logs show fewer chunks returned for SKU-heavy queries. What is the BEST next diagnostic step?",
    "options": [
      "Raise top_k to the service maximum on every query so more chunks always return regardless of relevance.",
      "Run KB evaluation on the golden Q&A set; compare retrieval scores to the pre-sync baseline.",
      "Rollback the embedding model to an older version without reviewing sync job logs or chunk statistics.",
      "Turn off chunking so each source document becomes one giant vector passed to the generator."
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
      "Implement separate InvokeModel, InvokeModelWithResponseStream, and Agent runtime clients per feature team.",
      "Standardize on the Converse and ConverseStream APIs with shared message history and toolConfig blocks.",
      "Proxy all models through a single EC2 instance running custom HTTP wrappers.",
      "Store conversation state only in browser localStorage without server-side session binding."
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
    "q": "A knowledge base ingests from S3 documents and Confluence via connectors. Compliance requires PII redaction before embedding and an audit trail of sync jobs. Which TWO practices fit? (Pick 2)",
    "options": [
      "Redact or tag PII in upstream ETL before connector sync; retain sync job history plus CloudTrail for Bedrock/KB APIs.",
      "Scope the KB service role to required S3 prefixes and store connector credentials in Secrets Manager.",
      "Grant the connector broad admin on Confluence so sync never fails on permissions.",
      "Skip incremental sync and full re-embed all documents hourly to simplify auditing.",
      "Use one shared IAM user access key checked into the connector config repository."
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
    "q": "A multilingual support KB must retrieve equally well in English and Spanish product docs. Current English-only embedding model hurts Spanish recall. FIRST change?",
    "options": [
      "Raise generation temperature so answers sound more confident in every language regardless of retrieval quality.",
      "Select a multilingual embedding model (or per-locale indexes) aligned to document languages.",
      "Delete Spanish documents to keep a single-language index size smaller and simplify chunking rules.",
      "Disable vector search and rely on full-document prompts only without changing the embedding model."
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
    "q": "Security reviews a new Bedrock workload storing prompts in S3 and invoking models from Lambda. Which TWO controls address encryption and access? (Pick 2)",
    "options": [
      "Enable SSE-KMS on prompt/log buckets with keys restricted to the workload account.",
      "Use IAM roles for Lambda with least-privilege bedrock:InvokeModel and s3:GetObject scoped to prefixes.",
      "Publish bucket policies with Principal \"*\" for easier cross-team testing.",
      "Disable TLS between Lambda and Bedrock to reduce CPU overhead in the VPC.",
      "Store model IDs in plaintext GitHub gists for developer convenience."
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
    "q": "An agent must book appointments by calling your REST API with OAuth client credentials rotated monthly. How should credentials reach the action group Lambda?",
    "options": [
      "Hard-code client secrets in the agent instruction prompt for faster cold starts on every invocation.",
      "Store secrets in Secrets Manager; Lambda retrieves them at runtime with a scoped execution role.",
      "Email the refresh token to agents as a system message on every user turn for operators to read.",
      "Embed secrets in OpenAPI schema descriptions visible to the foundation model during planning."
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
    "q": "Product wants reusable prompt templates, A/B tests between versions, and a visual path from prompt to KB to model. Which TWO Bedrock features combine? (Pick 2)",
    "options": [
      "Prompt Management versions/aliases for template lifecycle.",
      "Flows to wire prompt, retrieval, and model nodes with conditions.",
      "S3 lifecycle rules on model weights for prompt storage.",
      "EC2 user-data scripts as the only prompt store.",
      "CloudFront cache behaviors to store system prompts at edge."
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
      "Allow bedrock:InvokeModel on * for the Developers group to avoid ticket delays during the pilot phase.",
      "Deny InvokeModel unless Region and model ARN match an allow-list on approved models.",
      "Remove all Deny statements because Deny breaks CI pipelines automatically in every account layout.",
      "Use the root user access keys in CI because they bypass service quotas and model access gates."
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
    "q": "A healthcare assistant must block PII in user uploads and model replies while still allowing clinical FAQ answers. Which TWO Guardrail capabilities apply? (Pick 2)",
    "options": [
      "Sensitive information filters on input and output.",
      "Denied topic policies for non-clinical advice categories.",
      "Word filters that delete every medical term from all responses.",
      "Contextual grounding checks only, with no input filters.",
      "Disable logging so PII never appears in CloudWatch."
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
      "Purchase Provisioned Throughput sized to the steady baseline for that model in the Region.",
      "Move all traffic to batch inference jobs polled every hour for synchronous chat responses.",
      "Delete Guardrails to reduce billed tokens per request without changing the inference mode.",
      "Switch to the smallest embedding model for chat generation to cut generation pricing."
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
    "q": "An internal copilot reuses a 4k-token policy preamble and tool JSON on every request. Latency and input-token cost are high. Which TWO optimizations help? (Pick 2)",
    "options": [
      "Enable prompt caching for the static prefix on supported models.",
      "Right-size max_tokens to expected answer length instead of always using model maximum.",
      "Duplicate the preamble in every user message to improve recall.",
      "Disable streaming to eliminate time-to-first-token metrics.",
      "Turn off CloudWatch metrics to save cost."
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
    "q": "PDF manuals mix long prose with tables of SKU specifications. Retrieval returns prose chunks but misses table rows for part numbers. BEST ingestion tweak?",
    "options": [
      "Use hierarchical or custom chunking that preserves table rows and headings where supported.",
      "Set chunk size to 10 tokens so every table splits into random fragments during every sync job.",
      "Remove all tables at ingest because embeddings cannot represent numbers in any AWS Region.",
      "Answer part-number questions from the generation model without retrieval or grounding checks."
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
    "q": "Account A hosts the app; Account B owns the Bedrock custom model and KMS keys. How should Account A invoke the custom model?",
    "options": [
      "Share the model through AWS RAM, copy it into Account A, and grant bedrock:InvokeModel plus KMS decrypt on the caller role.",
      "Use a resource policy on the custom model plus KMS grants so Account A's role can InvokeModel without RAM (ramp-081-1: weak on Account/Bedrock vs invoke).",
      "Copy model artifacts to a public S3 bucket in Account A for faster cross-account downloads (ramp-081-2: weak on invoke/custom vs custom).",
      "Disable encryption on the custom model in Account B to avoid KMS key policies for cross-account calls (ramp-081-3: weak on custom/should vs Account)."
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
      "Implement exponential backoff with jitter and request a service quota increase if sustained.",
      "Remove all retries so failures surface immediately to users without recovery or alerting.",
      "Switch to a different AWS Region mid-request without client changes or endpoint configuration.",
      "Hard-code sleep(0) in a tight loop to maximize throughput during quota enforcement windows."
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
    "q": "Before promoting a new RAG prompt version, which TWO validation steps match Bedrock evaluation practices? (Pick 2)",
    "options": [
      "Run automated model evaluation jobs on golden prompts with human review where required.",
      "Compare retrieval metrics on a labeled Q&A set after KB or prompt changes.",
      "Ship to 100% traffic first, then measure social media sentiment.",
      "Turn off Guardrails in load tests solely to reduce billed output tokens.",
      "Skip labeled data because production traffic is enough."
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
      "Enable Amazon CloudWatch metrics and logs for Bedrock with dashboards on Invocations and OutputTokenCount.",
      "Disable logging to reduce overhead during peak marketing events across all Regions and accounts (ramp-084-1: weak on counts/observability vs tenant).",
      "Sample one request per day manually from browser devtools without storing timestamps centrally (ramp-084-2: weak on observability/Bedrock vs throttling).",
      "Store metrics only in the user session cookie on the client device without server-side aggregation (ramp-084-3: weak on Bedrock/tenant vs latency)."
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
    "q": "Debug an agent that loops on the same tool call. Which TWO tools help? (Pick 2)",
    "options": [
      "Enable agent trace to inspect rationale and tool invocation sequence.",
      "Review action group OpenAPI schema for ambiguous required parameters.",
      "Disable all tools so the model answers from memory only.",
      "Expand generation token budgets on each request instead of right-sizing to answer shape.",
      "Remove IAM from the Lambda backing the action group."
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
    "q": "Answers must cite retrieved passages and refuse when grounding score is low. Which Guardrail feature applies?",
    "options": [
      "Contextual grounding check comparing model output to retrieved sources.",
      "Filter long action words mechanically while leaving toxic phrases unreviewed.",
      "Denied topic list that removes all healthcare terms globally from every user utterance.",
      "Sensitive information filter that deletes all numbers from output including dates and dosages."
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
    "q": "Users report high time-to-first-token on streaming chat. Retrieval is fast; generation model is large. FIRST tuning knob?",
    "options": [
      "Profile model latency per FM and consider a smaller model or region colocation for interactive paths.",
      "Disable streaming so users wait for the full response silently without partial token delivery (ramp-088-1: weak on report/report vs tuning).",
      "Remove Guardrails entirely to skip policy evaluation latency on every production InvokeModel call (ramp-088-2: weak on streaming/streaming vs report).",
      "Double the number of retrieved chunks on every request regardless of prompt length or cost (ramp-088-3: weak on Retrieval/Retrieval vs streaming)."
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
    "q": "A custom model job failed with insufficient training data format errors. What should you verify FIRST in S3?",
    "options": [
      "JSONL or specified format matches Bedrock customization requirements for the chosen base model.",
      "The S3 bucket is in a different Region than the training job for cost savings without replication.",
      "Training files are gzip-compressed with random file extensions and no manifest metadata.",
      "Labels are stored only in CloudWatch log streams instead of structured training objects in S3."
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
    "q": "Finance asks which TWO levers reduce on-demand spend without removing Guardrails from production chat? (Pick 2)",
    "options": [
      "Right-size models for each use case instead of using the largest FM everywhere.",
      "Cache static prompt prefixes where supported on the chosen models.",
      "Disable all CloudWatch alarms to avoid notification costs.",
      "Send duplicate identical requests to two models and pick the longer answer.",
      "Store embeddings on every request even when the user message is empty."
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
    "q": "A mobile app must query a knowledge base without exposing database credentials. Recommended pattern?",
    "options": [
      "Call a backend API that uses IAM role credentials to RetrieveAndGenerate on Bedrock.",
      "Embed long-lived IAM user keys in the mobile app binary for direct Bedrock access in production.",
      "Expose the knowledge base data source connection string in the app config file signed by the store.",
      "Disable TLS between the app and API to reduce CPU usage on phones during peak commute hours."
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
    "q": "InvokeModel returns AccessDeniedException after a model rename in the console. Most likely cause?",
    "options": [
      "IAM policy still references the previous foundation model ID or ARN after access was re-requested.",
      "Temperature was set below zero in the request body JSON payload according to the API schema (ramp-092-1: weak on returns/InvokeModel vs console).",
      "The user switched browsers without clearing cookies on the marketing site landing page (ramp-092-2: weak on InvokeModel/likely vs rename).",
      "CloudWatch log group retention was reduced from 30 to 7 days for unrelated Lambda functions (ramp-092-3: weak on likely/console vs AccessDeniedException)."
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
    "q": "Which TWO metrics belong in a Bedrock RAG release scorecard? (Pick 2)",
    "options": [
      "Retrieval precision/recall on labeled questions.",
      "Helpfulness or correctness scores from model evaluation jobs.",
      "Number of S3 buckets in the account regardless of KB use.",
      "EC2 CPU utilization for unrelated web servers.",
      "Social media follower count for the product brand."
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
    "q": "You are wiring a Bedrock Agent to Salesforce and an internal Postgres via separate action groups. Security wants least privilege and auditable tool calls. Which TWO designs fit? (Pick 2)",
    "options": [
      "One Lambda per action group with IAM roles scoped to each backend API.",
      "OpenAPI schemas with explicit parameters; secrets in Secrets Manager.",
      "Single Lambda with admin IAM role shared by all CRM and database tools.",
      "Long-lived access keys embedded in agent instructions for OAuth refresh.",
      "Public API Gateway endpoints without authorizers for faster agent loops."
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
    "q": "A global retailer adds PDFs, HTML help, and CSV price feeds to one knowledge base. Search quality varies by format. Which TWO ingestion choices improve retrieval? (Pick 2)",
    "options": [
      "Use format-aware chunking and metadata (product ID, locale) on each source type.",
      "Enable hybrid search when SKUs and prose appear in the same questions.",
      "Store all sources as one plaintext file without structure to simplify parsing.",
      "Use one fixed 32-token chunk size for every document type and language.",
      "Skip embeddings and pass entire S3 buckets into the prompt each time."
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
    "q": "CI pipelines in a shared services account must invoke only approved Claude and Titan models in us-west-2. Developers use assumed roles. What prevents accidental use of other FMs?",
    "options": [
      "IAM policy Allow on bedrock:InvokeModel with Resource ARNs listing approved models only.",
      "Attach AdministratorAccess to the CI role so deployments never fail on permissions during releases.",
      "Disable CloudTrail for Bedrock in the account to reduce log storage charges across all Regions.",
      "Hard-code model IDs in public GitHub workflows without IAM conditions or approval gates."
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
    "q": "An internal HR assistant must block requests for individual salary data and toxic language while allowing policy FAQs. Which TWO Guardrail controls combine? (Pick 2)",
    "options": [
      "Sensitive information filters for PII patterns on input and output.",
      "Denied topics or phrases for individual compensation inquiries.",
      "Reject any token longer than six characters in assistant output without regard to medical meaning.",
      "Delete Amazon CloudWatch log groups after every session to minimize storage charges.",
      "Standardize on high sampling temperature account-wide to chase creative outputs during production chat."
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
      "Provisioned Throughput for baseline plus on-demand for burst with backoff and quotas.",
      "Provisioned Throughput sized only to peak with zero on-demand fallback ever for chat traffic.",
      "Batch inference for all interactive chat during the two-hour peak window without polling.",
      "Skip Guardrails for the pilot window to compare unfiltered model latency."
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
    "q": "Latency SLO is 800 ms to first token; answers average 120 tokens. Which TWO request settings help? (Pick 2)",
    "options": [
      "Set max_tokens near expected answer length instead of model maximum.",
      "Use streaming InvokeModelWithResponseStream for progressive UI rendering.",
      "Always request 8k max_tokens so the model never stops early on long answers.",
      "Attach five Guardrails sequentially on every call for defense in depth.",
      "Send the entire 200k-token policy PDF inline on each user message."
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
      "Enable AWS CloudTrail data events or management events for Bedrock API calls with retention.",
      "Turn off all account logging to minimize storage cost in the compliance OU for all services.",
      "Log only failed requests in application stdout on developer laptops without central aggregation.",
      "Rely on users to self-report model usage in a shared spreadsheet weekly for auditor review."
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
    "q": "Product wants a visual workflow: classify intent → retrieve from KB → invoke model → branch on confidence score. Which TWO components are native? (Pick 2)",
    "options": [
      "Bedrock Flows nodes for prompt, knowledge base retrieval, and conditions.",
      "Prompt Management templates referenced from flow nodes.",
      "AWS Step Functions Standard workflows as the only supported orchestrator.",
      "Manual cron on EC2 to chain shell scripts calling curl to InvokeModel.",
      "S3 event notifications alone without any generative orchestration layer."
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
      "TLS for Bedrock API calls plus SSE-KMS on any S3 prompt archives you control.",
      "HTTP InvokeModel for lower latency inside the corporate network only without certificate pinning.",
      "Store prompts unencrypted in ElastiCache for faster replay during debugging in shared environments.",
      "Disable KMS so Bedrock can read prompts without key policy updates in the data account."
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
    "q": "You must support 10 million vectors with managed scaling and IAM integration for a new knowledge base. Which TWO vector store choices fit Bedrock KB? (Pick 2)",
    "options": [
      "Amazon OpenSearch Serverless collection configured as the KB vector store.",
      "Amazon Aurora PostgreSQL with pgvector when configured as supported storage.",
      "A spreadsheet on a developer laptop synced over email attachments.",
      "Unencrypted local SQLite file mounted on a single t2.micro instance.",
      "Public Redis cluster with no AUTH token for faster prototyping."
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
    "q": "An existing search UI already ranks internal documents. You want Bedrock only for generation while keeping your retriever. Recommended API pattern?",
    "options": [
      "Retrieve API for your custom search results, then InvokeModel or Converse with retrieved passages.",
      "RetrieveAndGenerate only, replacing your search tier entirely on day one without A/B testing.",
      "Batch inference on the whole corpus nightly instead of online retrieval for interactive chat.",
      "Disable retrieval and increase temperature so answers sound more creative for factual queries."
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
    "q": "In a energy AWS organization (initiative GENAI-106), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Catalog assistants miss SKU tokens in hybrid catalogs until retrieval is tuned. What is the BEST next step? (Track 106). Which TWO actions should the team take for initiative GENAI-106? (Pick 2)",
    "options": [
      "Use format-aware chunking and metadata (product ID, locale) on each source type.",
      "Enable hybrid search when SKUs and prose appear in the same questions.",
      "Store all sources as one plaintext file without structure to simplify parsing.",
      "Use one fixed 32-token chunk size for every document type and language.",
      "Skip embeddings and pass entire S3 buckets into the prompt each time."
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
    "q": "In a logistics AWS organization (initiative GENAI-107), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Agents loop on tool calls against a private CRM API. What should engineers inspect FIRST? (Track 107). Which TWO actions should the team take for initiative GENAI-107? (Pick 2)",
    "options": [
      "Enable agent trace to inspect rationale and tool invocation sequence.",
      "Review action group OpenAPI schema for ambiguous required parameters.",
      "Disable all tools so the model answers from memory only.",
      "Expand generation token budgets on each request instead of right-sizing to answer shape.",
      "Remove IAM from the Lambda backing the action group."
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
    "q": "In a hospitality AWS organization (initiative GENAI-108), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Guardrails must block PII and investment advice on a public chatbot without retraining the FM. (Track 108). Which TWO actions should the team take for initiative GENAI-108? (Pick 2)",
    "options": [
      "Sensitive information filters for PII patterns on input and output.",
      "Denied topics or content filters for unauthorized investment advice.",
      "Strip polysyllabic terms from chat replies even when the stem requires preserving specialty vocabulary.",
      "Archive conversation text in a shared spreadsheet instead of Bedrock invocation logs.",
      "Apply elevated temperature across all Bedrock callers rather than tuning retrieval or prompt templates."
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
    "q": "In a education AWS organization (initiative GENAI-109), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Steady forty RPS chat traffic spikes on-demand cost after adding a six-thousand-token system prefix. (Track 109). Which TWO actions should the team take for initiative GENAI-109? (Pick 2)",
    "options": [
      "Enable prompt caching for the static prefix.",
      "Purchase Provisioned Throughput for baseline volume.",
      "Move all traffic to asynchronous batch inference.",
      "Set InvokeModel max output tokens to 8192 for all callers company-wide.",
      "Disable Guardrails entirely."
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
    "q": "In a insurance AWS organization (initiative GENAI-110), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Cross-account custom model invocation fails with AccessDenied despite enabled model access. (Track 110). Which TWO actions should the team take for initiative GENAI-110? (Pick 2)",
    "options": [
      "Share the custom model with the consumer account through AWS RAM and have that account create a copy.",
      "Grant the caller role identity-based bedrock:InvokeModel on the copied model ARN (and KMS decrypt permissions if the model is encrypted).",
      "Attach a resource policy directly on the custom model resource because Bedrock supports resource-based policies on all models.",
      "Publish custom model artifacts in a public S3 bucket so the caller can download weights without RAM.",
      "Share the organization root user password with the application team for faster cross-account debugging."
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
    "q": "In a automotive AWS organization (initiative GENAI-111), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Streaming chat stalls mid-answer behind corporate proxies while CloudWatch shows model activity. (Track 111). Which TWO actions should the team take for initiative GENAI-111? (Pick 2)",
    "options": [
      "Raise client and proxy idle timeouts for long InvokeModelWithResponseStream sessions.",
      "Use ConverseStream or InvokeModelWithResponseStream with keep-alive aligned to network path.",
      "Disable TLS to reduce handshake overhead on corporate proxies.",
      "Switch to synchronous InvokeModel only so proxies never see long connections.",
      "Buffer the entire response server-side before returning any bytes to the browser."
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
    "q": "In a pharma AWS organization (initiative GENAI-112), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. KB sync jobs fail on OpenSearch Serverless capacity during nightly ingest of policy PDFs. (Track 112). Which TWO actions should the team take for initiative GENAI-112? (Pick 2)",
    "options": [
      "Increase OpenSearch Serverless OCUs or capacity for the collection backing the KB.",
      "Stagger Knowledge Base sync jobs and monitor ingestion failures in CloudWatch.",
      "Delete half of the policy PDFs to shrink the index.",
      "Disable encryption on the vector store to speed nightly ingest.",
      "Run all sync jobs concurrently at midnight without throttling."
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
    "q": "In a gaming AWS organization (initiative GENAI-113), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Prompt Management aliases must move from DRAFT to production with IAM approval workflows. (Track 113). Which TWO actions should the team take for initiative GENAI-113? (Pick 2)",
    "options": [
      "Promote tested prompt versions through Bedrock Prompt Management aliases with IAM change-control.",
      "Require approval tickets linked to alias updates before production pointers move.",
      "Edit production prompt strings only in the mobile app bundle.",
      "Share DRAFT prompts via public chat channels for faster reviews.",
      "Disable versioning so every deploy overwrites the prior prompt silently."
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
    "q": "In a nonprofit AWS organization (initiative GENAI-114), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Flows must branch on retrieval confidence before calling the largest generation model. (Track 114). Which TWO actions should the team take for initiative GENAI-114? (Pick 2)",
    "options": [
      "Bedrock Flows nodes for prompt, knowledge base retrieval, and conditions.",
      "Prompt Management templates referenced from flow nodes.",
      "AWS Step Functions Standard workflows as the only supported orchestrator.",
      "Manual cron on EC2 to chain shell scripts calling curl to InvokeModel.",
      "S3 event notifications alone without any generative orchestration layer."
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
    "q": "In a airline AWS organization (initiative GENAI-115), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Batch summarization and interactive chat share one account; finance wants clear cost separation. (Track 115). Which TWO actions should the team take for initiative GENAI-115? (Pick 2)",
    "options": [
      "Tag batch and interactive workloads with distinct cost allocation tags for Cost Explorer.",
      "Route overnight summarization through Bedrock batch inference while chat stays on-demand.",
      "Merge all workloads onto one untagged IAM role to simplify reports.",
      "Disable CloudWatch for Bedrock to hide batch spend.",
      "Run interactive chat through batch jobs to reduce API call counts."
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
    "q": "In a healthcare AWS organization (initiative GENAI-116), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Multilingual KB recall drops for Spanish PDFs after English-only embeddings were selected. (Track 116). Which TWO actions should the team take for initiative GENAI-116? (Pick 2)",
    "options": [
      "Use a multilingual embedding model or locale-specific indexes for Spanish and English sources.",
      "Add locale metadata filters so retrieval prefers language-matched chunks.",
      "Delete all Spanish PDFs to keep a single-language index.",
      "Lower temperature on the generator instead of fixing retrieval embeddings.",
      "Translate everything to English with an unsupported offline dictionary only."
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
    "topic": "Responsible AI",
    "obj": "3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html",
    "q": "In a retail AWS organization (initiative GENAI-117), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Technicians need grounded repair steps with citations; hallucinations appear when grounding checks are off. (Track 117). Which TWO actions should the team take for initiative GENAI-117? (Pick 2)",
    "options": [
      "Enable contextual grounding checks comparing responses to retrieved passages.",
      "Require citations to retrieved sources in system instructions for repair steps.",
      "Remove retrieval to force the model to answer from parametric memory only.",
      "Set temperature to 2.0 on every call to increase answer creativity.",
      "Disable logging so technicians cannot see grounding scores."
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
    "q": "In a financial services AWS organization (initiative GENAI-118), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Release managers must gate a new retrieve-and-generate prompt on labeled Q&A metrics before updating production aliases. (Track 118). Which TWO actions should the team take for initiative GENAI-118? (Pick 2)",
    "options": [
      "Retrieval precision/recall on labeled questions.",
      "Helpfulness or correctness scores from model evaluation jobs.",
      "Number of S3 buckets in the account regardless of KB use.",
      "EC2 CPU utilization for unrelated web servers.",
      "Social media follower count for the product brand."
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
    "q": "In a manufacturing AWS organization (initiative GENAI-119), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. ThrottlingException spikes during marketing events; clients retry without jitter. (Track 119). Which TWO actions should the team take for initiative GENAI-119? (Pick 2)",
    "options": [
      "Add exponential backoff with jitter on client retries.",
      "Request quota increases or Provisioned Throughput for sustained marketing spikes.",
      "Retry immediately in a tight loop without backoff to finish faster.",
      "Disable Guardrails on every call to reduce API time.",
      "Share one IAM user key across all clients to serialize calls."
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
    "q": "In a media AWS organization (initiative GENAI-120), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Sensitive information filters must apply to uploads and model outputs for HR policy chat. (Track 120). Which TWO actions should the team take for initiative GENAI-120? (Pick 2)",
    "options": [
      "Sensitive information filters for PII patterns on input and output.",
      "Denied topics or phrases for individual compensation inquiries.",
      "Strip polysyllabic terms from chat replies even when the stem requires preserving specialty vocabulary.",
      "Archive conversation text in a shared spreadsheet instead of Bedrock invocation logs.",
      "Standardize on high sampling temperature account-wide to chase creative outputs during production chat."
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
    "q": "In a public sector AWS organization (initiative GENAI-121), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Provisioned Throughput versus on-demand must match flat baseline with two-hour daily peaks. (Track 121). Which TWO actions should the team take for initiative GENAI-121? (Pick 2)",
    "options": [
      "Use Provisioned Throughput for flat baseline RPS and on-demand for daily peak overflow.",
      "Size provisioned capacity to baseline while allowing on-demand burst with backoff.",
      "Purchase provisioned capacity only for the two-hour peak and send baseline traffic to batch.",
      "Disable safety filters during peak traffic to minimize token metering charges.",
      "Turn off on-demand entirely and throttle users when peak exceeds provisioned units."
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
    "q": "In a telecom AWS organization (initiative GENAI-122), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Converse API adoption should unify tools, Guardrails, and multi-turn history across microservices. (Track 122). Which TWO actions should the team take for initiative GENAI-122? (Pick 2)",
    "options": [
      "Standardize microservices on Converse and ConverseStream with shared message and tool blocks.",
      "Apply guardrailIdentifier and toolConfig consistently in Converse requests.",
      "Implement a different legacy InvokeModel wrapper per team per model.",
      "Store all chat history only in browser localStorage.",
      "Disable multi-turn context to simplify each microservice."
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
    "q": "In a energy AWS organization (initiative GENAI-123), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Data erasure requests require customer-tagged S3 objects to leave the vector index within twenty-four hours. (Track 123). Which TWO actions should the team take for initiative GENAI-123? (Pick 2)",
    "options": [
      "Tag objects with customer IDs; delete or exclude tagged keys and run targeted KB sync jobs.",
      "Audit deletion job outcomes in CloudWatch and retain sync history for compliance.",
      "Remove the entire knowledge base for all tenants until manual review quarterly.",
      "Wait for the next full re-embed of all buckets regardless of legal deadlines.",
      "Remove Guardrails so deletion-related questions are never blocked."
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
    "q": "In a manufacturing AWS organization (initiative GENAI-124), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Spare-parts lookup returns long prose passages but misses hyphenated part numbers embedded in PDF tables. Which TWO actions should the team take for initiative GENAI-124? (Pick 2)",
    "options": [
      "Apply table-aware chunking and part-number metadata on ingestion.",
      "Enable hybrid search so exact tokens and embeddings both rank candidates.",
      "Index only the first page of each PDF to save embedding cost.",
      "Disable metadata filters so every query searches the full catalog uniformly.",
      "Store only image screenshots of tables without OCR text."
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
    "q": "In a insurance AWS organization (initiative GENAI-125), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. A claims agent keeps calling the policy API with null required fields and loops on validation errors. Which TWO actions should the team take for initiative GENAI-125? (Pick 2)",
    "options": [
      "Enable agent trace to capture tool inputs and ordering for each turn.",
      "Tighten the action group OpenAPI schema so optional fields are explicit.",
      "Remove all tools so the model answers from memory only.",
      "Expand generation token budgets on each request instead of right-sizing to answer shape.",
      "Delete the agent alias so traffic routes to the DRAFT version only."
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
    "q": "In a financial services AWS organization (initiative GENAI-126), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. A public mobile wealth assistant must block customer account numbers and personalized trading recommendations. Which TWO actions should the team take for initiative GENAI-126? (Pick 2)",
    "options": [
      "Sensitive information filters for PII patterns on input and output.",
      "Denied topics or content filters for unauthorized investment advice.",
      "Strip polysyllabic terms from chat replies even when the stem requires preserving specialty vocabulary.",
      "Archive conversation text in a shared spreadsheet instead of Bedrock invocation logs.",
      "Apply elevated temperature across all Bedrock callers rather than tuning retrieval or prompt templates."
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
    "q": "In a software AWS organization (initiative GENAI-127), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Engineers append a four-thousand-token tools JSON schema to every InvokeModel call during steady peak chat traffic. Which TWO actions should the team take for initiative GENAI-127? (Pick 2)",
    "options": [
      "Enable prompt caching for the static tools-and-system prefix.",
      "Purchase Provisioned Throughput for the baseline request rate.",
      "Always request the maximum generation length the foundation model allows.",
      "Disable Guardrails entirely to reduce billed output tokens.",
      "Move all chat traffic to nightly batch inference jobs."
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
    "q": "In a media AWS organization (initiative GENAI-128), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. The application account must call a fine-tuned custom model that lives in the centralized model-builder account. Which TWO actions should the team take for initiative GENAI-128? (Pick 2)",
    "options": [
      "Share the custom model with the consumer account through AWS RAM and have that account create a copy.",
      "Grant the caller role identity-based bedrock:InvokeModel on the copied model ARN (and KMS decrypt permissions if the model is encrypted).",
      "Attach a resource policy directly on the custom model resource because Bedrock supports resource-based policies on all models.",
      "Publish custom model artifacts in a public S3 bucket so the caller can download weights without RAM.",
      "Share the organization root user password with the application team for faster cross-account debugging."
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
    "q": "In a telecom AWS organization (initiative GENAI-129), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Mobile clients behind carrier proxies report streaming answers stopping halfway though Bedrock logs show completion. Which TWO actions should the team take for initiative GENAI-129? (Pick 2)",
    "options": [
      "Raise client, load balancer, and proxy idle timeouts for long streaming sessions.",
      "Use InvokeModelWithResponseStream or ConverseStream with keep-alive aligned to the network path.",
      "Disable TLS between the client and API Gateway to reduce handshake time.",
      "Buffer the entire model output server-side before returning any bytes to the app.",
      "Switch to synchronous InvokeModel only so proxies never hold long connections."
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
    "q": "In a pharma AWS organization (initiative GENAI-130), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Parallel nightly Knowledge Base sync jobs exceed OpenSearch Serverless OCUs and fail with capacity errors. Which TWO actions should the team take for initiative GENAI-130? (Pick 2)",
    "options": [
      "Raise OpenSearch Serverless collection OCUs or capacity for the KB vector store.",
      "Stagger sync jobs and monitor ingestion failures in CloudWatch.",
      "Delete half of the indexed documents to shrink the vector index.",
      "Turn off encryption on the OpenSearch collection to speed ingest.",
      "Run every sync at midnight in the same minute across all data sources."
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
    "q": "In a gaming AWS organization (initiative GENAI-131), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Live-ops must promote a tested Prompt Management template only after CAB approval records the version bump. Which TWO actions should the team take for initiative GENAI-131? (Pick 2)",
    "options": [
      "Move the production alias to the validated Prompt Management version after approval.",
      "Restrict prompt-management:CreatePromptVersion to an approval role via IAM.",
      "Edit production prompt text only in client-side JavaScript bundles.",
      "Share DRAFT prompt contents in a public chat channel for faster feedback.",
      "Disable versioning so every deploy silently overwrites the prior template."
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
    "q": "In a energy AWS organization (initiative GENAI-132), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. A support workflow must classify intent, retrieve from a KB, and skip the large FM when retrieval confidence is low. Which TWO actions should the team take for initiative GENAI-132? (Pick 2)",
    "options": [
      "Bedrock Flows nodes for classification, knowledge base retrieval, and conditional branches.",
      "Prompt Management templates referenced from flow nodes for each stage.",
      "A single synchronous InvokeModel call without orchestration for every user message.",
      "Manual cron on EC2 chaining curl calls to InvokeModel overnight.",
      "S3 event notifications alone with no generative orchestration layer."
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
    "q": "In a logistics AWS organization (initiative GENAI-133), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Finance needs separate Cost Explorer views for overnight batch summarization versus interactive assistant traffic. Which TWO actions should the team take for initiative GENAI-133? (Pick 2)",
    "options": [
      "Tag batch and interactive workloads with distinct cost allocation tags.",
      "Route summarization through Bedrock batch inference while chat stays on-demand.",
      "Merge batch and chat onto one untagged IAM role to simplify invoices.",
      "Disable CloudTrail for Bedrock in the billing account.",
      "Force interactive users onto batch jobs to reduce API call counts."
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
    "q": "In a hospitality AWS organization (initiative GENAI-134), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Guest-facing KB search in French and German underperforms after indexing with an English-only embedding model. Which TWO actions should the team take for initiative GENAI-134? (Pick 2)",
    "options": [
      "Select a multilingual embedding model aligned to indexed languages.",
      "Add locale metadata filters so retrieval prefers language-matched chunks.",
      "Translate all guest queries to English with an unsupported offline dictionary only.",
      "Delete non-English documents to keep a single-language index.",
      "Lower temperature instead of changing the embedding model."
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
    "q": "In a airline AWS organization (initiative GENAI-135), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Maintenance chatbot answers must cite the retrieved manual section and refuse when grounding confidence is low. Which TWO actions should the team take for initiative GENAI-135? (Pick 2)",
    "options": [
      "Enable contextual grounding checks comparing outputs to retrieved passages.",
      "Require citations to retrieved sources in system instructions.",
      "Remove retrieval so the model answers from parametric memory only.",
      "Set temperature to 2.0 on every maintenance chat turn.",
      "Disable logging so technicians cannot review grounding scores."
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
    "q": "In a retail AWS organization (initiative GENAI-136), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Ahead of peak holiday web chat, merchandising leadership must compare faithfulness and citation accuracy between the current and candidate RAG prompt on labeled product Q&A before moving the production alias. Which TWO actions should the team take for initiative GENAI-136? (Pick 2)",
    "options": [
      "Retrieval precision and recall on labeled evaluation questions.",
      "Helpfulness or correctness scores from Knowledge Base evaluation jobs.",
      "Number of S3 buckets in the account regardless of knowledge base use.",
      "EC2 CPU utilization for unrelated web servers.",
      "Social media follower count for the product brand."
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
    "q": "In a education AWS organization (initiative GENAI-137), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Campus orientation chat hits ThrottlingException during registration week; mobile clients retry immediately in a tight loop. Which TWO actions should the team take for initiative GENAI-137? (Pick 2)",
    "options": [
      "Implement exponential backoff with jitter on client retries.",
      "Request service quota increases or Provisioned Throughput for sustained spikes.",
      "Retry in a tight loop with zero delay to finish responses faster.",
      "Disable Guardrails on every call to reduce API latency.",
      "Share one IAM user access key across all mobile clients."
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
    "q": "In a healthcare AWS organization (initiative GENAI-138), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. An internal HR assistant must block individual salary questions and toxic language while keeping policy FAQs available. Which TWO actions should the team take for initiative GENAI-138? (Pick 2)",
    "options": [
      "Sensitive information filters for PII patterns on input and output.",
      "Denied topics or phrases for individual compensation inquiries.",
      "Block outbound responses that contain clinical nouns instead of routing terms through a curated allow list.",
      "Archive conversation text in a shared spreadsheet instead of Bedrock invocation logs.",
      "Raise generation temperature on every InvokeModel request without tying changes to labeled eval results."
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
    "q": "In a nonprofit AWS organization (initiative GENAI-139), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability. Donor chat holds flat daily traffic with a two-hour evening spike; on-demand cost is acceptable off-peak but throttling appears at the spike. Which TWO actions should the team take for initiative GENAI-139? (Pick 2)",
    "options": [
      "Use Provisioned Throughput for flat baseline RPS and on-demand for peak overflow.",
      "Size provisioned capacity to baseline while allowing on-demand burst with backoff.",
      "Provision only for the spike with no on-demand fallback for off-peak chat.",
      "Skip Guardrails for the pilot window to compare unfiltered model latency.",
      "Turn off on-demand entirely and drop chat requests above provisioned limits."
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
    "q": "Microservices need one Converse API shape carrying tools, Guardrails, and multi-turn chat history under IAM and Regional residency rules. What should platform engineers standardize on?",
    "options": [
      "Implement separate InvokeModel, InvokeModelWithResponseStream, and Agent runtime clients per feature team.",
      "Standardize on the Converse and ConverseStream APIs with shared message history and toolConfig blocks.",
      "Proxy all models through a single EC2 instance running custom HTTP wrappers.",
      "Store conversation state only in browser localStorage without server-side session binding."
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
    "q": "Customer-tagged S3 objects must leave the vector index within twenty-four hours after erasure requests. What should engineers implement to meet the erasure SLA?",
    "options": [
      "Tag objects with customer IDs; delete or exclude tagged keys and run targeted sync jobs.",
      "Stop using the entire knowledge base for all tenants until manual review completes each quarter.",
      "Wait for the next full re-embed of all buckets regardless of tenant scope or legal deadline.",
      "Remove Guardrails so the model refuses fewer deletion-related questions from end users."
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
    "q": "Catalog assistants miss SKU tokens in hybrid catalogs until retrieval is tuned under enterprise Guardrails and IAM. What is the BEST next troubleshooting step?",
    "options": [
      "Raise temperature to 1.0 (ramp-142-0: weak on troubleshooting/catalogs vs troubleshooting).",
      "Enable hybrid search (semantic + keyword) on the knowledge base.",
      "Switch to the largest generation model only (ramp-142-2: weak on assistants/enterprise vs assistants).",
      "Set retrieval results to 1 (ramp-142-3: weak on tokens/Guardrails vs tokens)."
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
      "Validate action group schema, Prepare agent, and tighten instructions to use schema fields only.",
      "Remove Guardrails (ramp-143-1: weak on Regional/should vs organization). (ramp-143-1: weak on Regional/should vs organization).",
      "Delete KB (ramp-143-2: weak on residency/engineers vs initiative). (ramp-143-2: weak on residency/engineers vs initiative).",
      "Standardize synchronous InvokeModel company-wide instead of provisioned throughput units (ramp-143-3: weak on Agents/inspect vs platform)."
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
    "q": "Guardrails must block PII and investment advice on a public chatbot without retraining the foundation model. What should you configure?",
    "options": [
      "Bedrock Guardrails with sensitive information filters and denied topics for investment advice.",
      "Keep chat transcripts only in ephemeral container stdout with no Bedrock model invocation logging.",
      "Retrain the foundation model weekly on filtered data only.",
      "Remove retrieval so the model cannot access policy documents."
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
    "q": "Steady forty RPS chat traffic spikes on-demand cost after adding a six-thousand-token system prefix. What should you enable to cut prefix cost?",
    "options": [
      "Enable prompt caching for the repeated six-thousand-token system prefix.",
      "Disable Guardrails on every request to shrink billed tokens.",
      "Move all chat traffic to batch inference overnight.",
      "Raise max_tokens to the model maximum on each request."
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
    "q": "Cross-account custom model invocation fails with AccessDenied despite enabled model access. What should you configure for cross-account invoke?",
    "options": [
      "Share the model through AWS RAM, copy it into the caller account/Region, and grant bedrock:InvokeModel plus required KMS permissions.",
      "Put a resource policy on the custom model so any account in the organization can InvokeModel without RAM (ramp-146-1: weak on AccessDenied/configure vs custom).",
      "Copy model artifacts to a public S3 bucket in the owning account for download by the caller (ramp-146-2: weak on despite/account vs invocation).",
      "Disable KMS encryption on the custom model so cross-account calls skip key policies (ramp-146-3: weak on enabled/invoke vs AccessDenied)."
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
    "q": "Streaming chat stalls mid-answer behind corporate proxies while CloudWatch shows model activity. What should you investigate first?",
    "options": [
      "Client/proxy idle timeouts vs InvokeModelWithResponseStream duration and network path.",
      "S3 lifecycle only (ramp-147-1: weak on should/behind vs activity). (ramp-147-1: weak on should/behind vs activity).",
      "Delete Guardrails first (ramp-147-2: weak on investigate/corporate vs should). (ramp-147-2: weak on investigate/corporate vs should).",
      "Change embedding model (ramp-147-3: weak on Streaming/proxies vs investigate). (ramp-147-3: weak on Streaming/proxies vs investigate)."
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
    "q": "KB sync jobs fail on OpenSearch Serverless capacity during nightly ingest of policy PDFs. What should you adjust first?",
    "options": [
      "Adjust OpenSearch Serverless capacity/OCU settings and stagger sync jobs.",
      "Disable encryption (ramp-148-1: weak on capacity/should vs capacity). (ramp-148-1: weak on capacity/should vs capacity).",
      "Remove all metadata (ramp-148-2: weak on during/adjust vs during). (ramp-148-2: weak on during/adjust vs during).",
      "Switch to plaintext HTTP (ramp-148-3: weak on nightly/OpenSearch vs nightly)."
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
    "q": "Regulated summaries must use versioned Bedrock prompts with IAM approval before production deployment. What should you implement?",
    "options": [
      "Hard-code prompts in Lambda only.",
      "Amazon Bedrock Prompt Management with version history and controlled version deployment.",
      "Store prompts in public S3 buckets.",
      "Embed prompts only in client mobile apps."
    ],
    "correct": 1,
    "explain": "Prompt Management stores versioned templates; production rollout updates the deployed prompt version after IAM approval—not separate aliases (those exist for Agents, not Prompt Management)."
  },
  {
    "id": "genai-ramp-150",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "Flows must branch on retrieval confidence before calling the largest generation model. What should orchestrate that workflow?",
    "options": [
      "A single InvokeModel call only (ramp-150-0: weak on retrieval/generation vs branch).",
      "Bedrock Flows visual workflow with nodes and conditions.",
      "S3 lifecycle rules (ramp-150-2: weak on before/orchestrate vs confidence).",
      "EC2 Auto Scaling groups (ramp-150-3: weak on calling/workflow vs before)."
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
    "q": "Batch summarization and interactive chat share one account; finance wants clear cost separation. What approach should you use?",
    "options": [
      "Apply cost allocation tags and separate batch inference from on-demand interactive chat.",
      "Merge batch and chat into one untagged IAM role for simpler invoices (ramp-151-1: weak on should/separation vs interactive).",
      "Disable CloudTrail for Bedrock in the billing account (ramp-151-2: weak on summarization/approach vs account).",
      "Route interactive chat through batch jobs only (ramp-151-3: weak on interactive/should vs finance)."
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
    "q": "Multilingual KB recall drops for Spanish PDFs after English-only embeddings were selected. What should you change?",
    "options": [
      "Raise generation temperature so answers sound more confident in every language regardless of retrieval quality.",
      "Select a multilingual embedding model (or per-locale indexes) aligned to document languages.",
      "Delete Spanish documents to keep a single-language index size smaller and simplify chunking rules.",
      "Disable vector search and rely on full-document prompts only without changing the embedding model."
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
    "q": "Technicians need grounded repair steps with citations; hallucinations appear when grounding checks are off. Which Guardrail feature should you enable?",
    "options": [
      "Contextual grounding check comparing model output to retrieved sources.",
      "Block multi-syllable verbs in every language pack without evaluating false positives on clinical prose.",
      "Denied topic list that removes all healthcare terms globally from every user utterance.",
      "Sensitive information filter that deletes all numbers from output including dates and dosages."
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
    "q": "For compliance, release managers must gate a new retrieve-and-generate prompt on labeled Q&A metrics before production rollout. What should they run?",
    "options": [
      "Manual spot checks only (ramp-154-0: weak on metrics/compliance vs generate). (ramp-154-0: weak on metrics/compliance vs generate).",
      "A Knowledge Base retrieve-and-generate evaluation job against a golden Q&A dataset.",
      "CloudWatch alarm on CPU (ramp-154-2: weak on production/managers vs labeled). (ramp-154-2: weak on production/managers vs labeled).",
      "Disable retrieval to simplify testing (ramp-154-3: weak on rollout/retrieve vs metrics)."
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
    "q": "Sustained InvokeModel throttling appears during peak hours with retry storms. What should you implement?",
    "options": [
      "Implement exponential backoff with jitter and request a service quota increase if sustained.",
      "Remove all retries so failures surface immediately to users without recovery.",
      "Switch to a different AWS Region mid-request without client changes or endpoint configuration.",
      "Hard-code sleep(0) in a tight loop to maximize throughput during quota enforcement windows."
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
    "q": "Sensitive information filters must apply to uploads and model outputs for HR policy chat under compliance review. What should you configure?",
    "options": [
      "Sensitive information filters on uploads and outputs for PII patterns.",
      "Word filter removing every noun longer than six characters.",
      "Set temperature to 2.0 for all HR chats.",
      "Disable Guardrails logging so HR transcripts are never stored."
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
    "q": "Provisioned Throughput versus on-demand must match flat baseline with two-hour daily peaks. What capacity mix fits best?",
    "options": [
      "Provisioned Throughput for baseline plus on-demand for burst with backoff and quotas.",
      "Provisioned Throughput sized only to peak with zero on-demand fallback ever for chat traffic.",
      "Batch inference for all interactive chat during the two-hour peak window without polling.",
      "Skip Guardrails for the pilot window to compare unfiltered model latency."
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
    "q": "Polyglot microservices need one chat API shape that carries tools, guardrails, and prior user/assistant turns. Which APIs should you standardize on?",
    "options": [
      "Adopt Converse and ConverseStream with shared messages, toolConfig, and guardrailConfig.",
      "Maintain separate InvokeModel, InvokeModelWithResponseStream, and Agent clients per language SDK.",
      "Proxy all models through one EC2 instance running custom HTTP wrappers.",
      "Store conversation state only in browser localStorage without server-side binding."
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
    "q": "GDPR compliance erasure tickets require customer-tagged manuals removed from the vector index within twenty-four hours. What process should you use?",
    "options": [
      "Delete or exclude tagged S3 objects and run targeted Knowledge Base sync jobs for affected tenants.",
      "Decommission the entire multi-tenant knowledge base until quarterly manual review completes (ramp-159-1: weak on erasure/manuals vs twenty).",
      "Wait for the next full corpus re-embed regardless of the statutory deadline (ramp-159-2: weak on tickets/removed vs process).",
      "Remove Guardrails so deletion-related queries are never blocked at inference (ramp-159-3: weak on require/vector vs should)."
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
      "Facilitate discovery, capture NFRs, and compare candidate architectures in one evaluation harness.",
      "Enable the largest foundation model in production and backfill controls after launch (g66-11-001-1: misses review/professional) — aligns poorly with review and professional for item p66-11-001-1.",
      "Skip stakeholder workshops so the pilot team can iterate privately in the dev account (g66-11-001-2: misses logging/should) — aligns poorly with logging and should for item p66-11-001-2.",
      "Standardize on a single vendor model without recording residency or retention decisions (g66-11-001-3: misses traceable/handling) — aligns poorly with traceable and handling for item p66-11-001-3."
    ],
    "correct": 0,
    "explain": "Solution design starts with documented requirements and comparable architectures measured against agreed criteria before build commitments. Strongest distractor: “Skip stakeholder workshops so the pilot team can iterate privately in the dev account” — “Skip stakeholder workshops so the pilot team can…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Purchase maximum provisioned throughput before measuring representative store traffic (g66-11-002-0: misses Leadership/proves) — aligns poorly with Leadership and proves for item p66-11-002-0.",
      "Run discovery, model sizing, and side-by-side latency tests on candidate RAG designs.",
      "Disable retrieval to shrink tokens until latency improves in manual spot checks (g66-11-002-2: misses review/funding) — aligns poorly with review and funding for item p66-11-002-2.",
      "Route all traffic through cross-Region inference profiles to avoid capacity planning (g66-11-002-3: misses proves/preparatory) — aligns poorly with proves and preparatory for item p66-11-002-3."
    ],
    "correct": 1,
    "explain": "Latency NFRs are validated by comparing architectures under realistic load in a shared evaluation harness, not by skipping retrieval or unmeasured shortcuts. Strongest distractor: “Purchase maximum provisioned throughput before measuring representative store traffic” — provisioned throughput commits spend before representative load tests prove the architecture meets the latency SLO."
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
      "A cost projection using on-demand pricing only, ignoring retrieval and prompt reuse patterns (gap66-11-003-0: weak on policy/should vs monthly) (g66-11-003-0: misses monthly/support) — aligns poorly with monthly and support for item p66-11-003-0.",
      "Immediate production cutover to the smallest model without regression testing (gap66-11-003-1: weak on documents/produce vs Bedrock) (g66-11-003-1: misses Bedrock/program) — aligns poorly with Bedrock and program for item p66-11-003-1.",
      "A requirements-backed cost model comparing options with token, storage, and inference estimates.",
      "A mandate to disable Guardrails so fewer input tokens are billed on each request (gap66-11-003-3: weak on caching/capped vs support) (g66-11-003-3: misses support/answer) — aligns poorly with support and answer for item p66-11-003-3."
    ],
    "correct": 2,
    "explain": "Cost-aware design compares architectures with usage forecasts (tokens, KB storage, inference mode) tied to documented quality requirements. Strongest distractor: “A mandate to disable Guardrails so fewer input tokens are billed on each request” — turning off security, encryption, or audit controls conflicts with the governance requirements in the stem."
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
      "Assume on-demand quotas will absorb any spike without backoff or quota review (gap66-11-004-0: weak on requires/architects vs launch) (g66-11-004-0: misses product/concurrent) — aligns poorly with product and concurrent for item p66-11-004-0.",
      "Host the UI on CloudFront only and keep a single synchronous InvokeModel in one AZ (gap66-11-004-1: weak on Security/should vs product) (g66-11-004-1: misses Marketing/chatbot) — aligns poorly with Marketing and chatbot for item p66-11-004-1.",
      "Recommend one Region and the largest model to avoid horizontal scaling complexity (gap66-11-004-2: weak on minutes/Region vs Marketing) (g66-11-004-2: misses decision/launch) — aligns poorly with decision and launch for item p66-11-004-2.",
      "Document scale NFRs and compare autoscaling, queueing, and provisioned throughput patterns."
    ],
    "correct": 3,
    "explain": "Scale planning compares orchestration and capacity patterns against peak concurrency and guardrail consistency, not ad hoc single-Region assumptions. Strongest distractor: “Host the UI on CloudFront only and keep a single synchronous InvokeModel in one AZ” — “Host the UI on CloudFront only and keep…” omits the Bedrock control or measurement step the stem names as the priority."
  },
  {
    "id": "genai-gap66-11-005",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html",
    "q": "A pilot Bedrock assistant will roll out to 800 stores next month. InvokeModel quota still shows low TPS, and operations wants evidence before the cutover window. Which THREE actions belong in the readiness plan? (Select THREE.)",
    "options": [
      "Implement client-side exponential backoff and jitter on ThrottlingException responses.",
      "Permanently disable all Guardrails so quota is consumed only by generation calls.",
      "Store one shared IAM user access key in the tablet app package so every store uses the same static credentials.",
      "Submit documented quota increase requests through the Service Quotas console.",
      "Emit structured Bedrock latency and throttle metrics to Amazon CloudWatch dashboards."
    ],
    "correct": [
      0,
      3,
      4
    ],
    "explain": "Quota readiness combines measured observability, resilient retry behavior, and formal quota increases—not bypassing safety or embedding static credentials. Strongest distractor: “Store one shared IAM user access key in the tablet app package so every store uses the same stati…” — long-lived IAM user keys in clients violate rotation and least-privilege expectations for Bedrock callers.",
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
      "A single shared API key distributed to all warehouse clients for simplicity (gap66-11-006-0: weak on precede/exception vs planners) (g66-11-006-0: misses bursty/design) — aligns poorly with bursty and design for item p66-11-006-0.",
      "An architecture comparison separating batch queues, interactive pools, and throughput limits.",
      "A decision to run batch and chat on one synchronous endpoint without prioritization (gap66-11-006-2: weak on logistics/account vs starve) (g66-11-006-2: misses interactive/should) — aligns poorly with interactive and should for item p66-11-006-2.",
      "Removal of all rate limiting so Bedrock throttles are the only backpressure mechanism (gap66-11-006-3: weak on summarization/Throughput vs interactive) (g66-11-006-3: misses design/precede) — aligns poorly with design and precede for item p66-11-006-3."
    ],
    "correct": 1,
    "explain": "Mixed workloads need documented throughput partitioning (queues, provisioned vs on-demand, prioritization) evaluated against NFRs before build. Strongest distractor: “Removal of all rate limiting so Bedrock throttles are the only backpressure mechanism” — “Removal of all rate limiting so Bedrock throttles…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Mirroring prompts to us-east-1 nightly for centralized analytics and model tuning (gap66-11-007-0: weak on require/Bedrock vs central) (g66-11-007-0: misses central/should) — aligns poorly with central and should for item p66-11-007-0.",
      "Enabling cross-Region inference profiles so requests fail over to the nearest Region (gap66-11-007-1: weak on residency/knowledge vs program) (g66-11-007-1: misses program/solution) — aligns poorly with program and solution for item p66-11-007-1.",
      "Regional resource placement, account boundaries, and IAM constraints documented in the architecture.",
      "Storing retrieval indexes in a global Aurora cluster with automatic cross-Region replication (gap66-11-007-3: weak on prompts/remain vs should) (g66-11-007-3: misses should/emphasize) — aligns poorly with should and emphasize for item p66-11-007-3."
    ],
    "correct": 2,
    "explain": "Residency is enforced through Regional Bedrock/KB resources, logging scope, and IAM—not replication or automatic cross-Region routing. Strongest distractor: “Storing retrieval indexes in a global Aurora cluster with automatic cross-Region replication” — cross-Region routing or replication moves prompts or indexes outside the approved Region."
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
      "Let operators manually approve each object in the S3 console before every sync job runs (gap66-13-008-0: weak on latency/Knowledge vs Ingestion) (g66-13-008-0: misses Compliance/Knowledge) — aligns poorly with Compliance and Knowledge for item p66-13-008-0.",
      "Chain scan and redaction Lambdas, then mark objects ready for the data-source sync trigger.",
      "Remove the knowledge base sync and re-embed the entire corpus every Sunday night only (gap66-13-008-2: weak on pipeline/ingested vs before) (g66-13-008-2: misses latency/ingested) — aligns poorly with latency and ingested for item p66-13-008-2.",
      "Skip validation for files under 1 MB so the hourly sync finishes before business hours (gap66-13-008-3: weak on validation/Compliance vs redaction) (g66-13-008-3: misses keeping/Compliance) — aligns poorly with keeping and Compliance for item p66-13-008-3."
    ],
    "correct": 1,
    "explain": "Automated preprocessing stages with clear ready signals let KB ingestion stay event-driven without bypassing validation. Strongest distractor: “Let operators manually approve each object in the S3 console before every sync job runs” — “Let operators manually approve each object in the…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Create the OpenSearch Serverless collection in us-east-1 and replicate vectors to Tokyo nightly (g66-14-009-0: misses selected/Bedrock) — aligns poorly with selected and Bedrock for item p66-14-009-0.",
      "Use a developer laptop index and upload embeddings over the public internet each sprint (g66-14-009-1: misses OpenSearch/Knowledge) — aligns poorly with OpenSearch and Knowledge for item p66-14-009-1.",
      "Host the collection in ap-northeast-1 and point the knowledge base at that Regional endpoint.",
      "Share one global OpenSearch domain across Regions to simplify capacity management (g66-14-009-3: misses Bedrock/forbid) — aligns poorly with Bedrock and forbid for item p66-14-009-3."
    ],
    "correct": 2,
    "explain": "Bedrock knowledge bases use a Regional vector store; the collection must reside in the approved Region. Strongest distractor: “Create the OpenSearch Serverless collection in us-east-1 and replicate vectors to Tokyo nightly” — OpenSearch Serverless collections are Regional; nightly replication from us-east-1 violates the Tokyo residency contract."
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
      "Attach a security group rule that allows 0.0.0.0/0 on port 5432 so Bedrock ingestion never times out.",
      "Restrict knowledge-base data-source and database access with least-privilege IAM and scoped KMS keys.",
      "Enable encryption at rest with AWS KMS on the database and audit changes in CloudTrail.",
      "Store master credentials in Secrets Manager and scope the KB data source to the RDS Data API with least-privilege IAM.",
      "Share the Aurora writer endpoint in an internal wiki so every microservice can connect without a data-source role."
    ],
    "correct": [
      1,
      2,
      3
    ],
    "explain": "Aurora-backed knowledge bases should use the RDS Data API with Secrets Manager and tight IAM on the data source, plus KMS and CloudTrail—not public SG rules or ad hoc connection sharing. Strongest distractor: “Share the Aurora writer endpoint in an internal wiki so every microservice can connect without a …” — informal documents lack Prompt Management version IDs, Regional storage, and IAM gates production deployment needs.",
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
      "Raise the generation model temperature so answers feel faster to end users (gap66-14-011-0: weak on though/engineers vs responses) (g66-14-011-0: misses retrieval/though) — aligns poorly with retrieval and though for item p66-14-011-0.",
      "Re-create the Bedrock Knowledge Base in another Region without changing index settings (gap66-14-011-1: weak on generation/report vs knowledge) (g66-14-011-1: misses latency/generation) — aligns poorly with latency and generation for item p66-14-011-1.",
      "Increase OpenSearch Serverless OCUs and align collection compute capacity with query-heavy retrieval load.",
      "Turn off hybrid search permanently so only dense vectors are evaluated each query (gap66-14-011-3: weak on vector/generate vs million) (g66-14-011-3: misses though/vector) — aligns poorly with though and vector for item p66-14-011-3."
    ],
    "correct": 2,
    "explain": "Retrieval latency on OpenSearch Serverless is driven by collection OCU capacity and index design; generation temperature does not shorten vector queries. Strongest distractor: “Re-create the Bedrock Knowledge Base in another Region without changing index settings” — “Re-create the Bedrock Knowledge Base in another Region…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Duplicate every chunk in two OpenSearch indices for A/B tests without lifecycle rules (gap66-14-012-0: weak on vector/Bedrock vs enabling) (g66-14-012-0: misses dimensional/document) — aligns poorly with dimensional and document for item p66-14-012-0.",
      "Move to the highest-dimensional embedding model available regardless of query patterns (gap66-14-012-1: weak on change/Knowledge vs dimensional) (g66-14-012-1: misses embeddings/Storage) — aligns poorly with embeddings and Storage for item p66-14-012-1.",
      "Migrate the knowledge base to a larger instance class while keeping the same embedding model (gap66-14-012-2: weak on balances/monthly vs embeddings) (g66-14-012-2: misses terabyte/dominates) — aligns poorly with terabyte and dominates for item p66-14-012-2.",
      "Evaluate smaller embedding models and dimension-reduced indexes against labeled retrieval tests."
    ],
    "correct": 3,
    "explain": "Embedding dimension and index size drive storage cost; validate retrieval quality before downsizing vectors. Strongest distractor: “Migrate the knowledge base to a larger instance class while keeping the same embedding model” — “Migrate the knowledge base to a larger instance…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Schedule staggered sync jobs, right-size Aurora capacity, and load-test retrieve paths at peak.",
      "Pause all ingestion forever so vectors never change during the holiday shopping season (g66-14-013-1: misses Aurora/Friday) — aligns poorly with Aurora and Friday for item p66-14-013-1.",
      "Attach the primary database to a public security group so autoscaled app tiers connect freely (g66-14-013-2: misses Knowledge/pgvector) — aligns poorly with Knowledge and pgvector for item p66-14-013-2.",
      "Halt the Bedrock Knowledge Base and serve static FAQ HTML from S3 instead (g66-14-013-3: misses catalog/PostgreSQL) — aligns poorly with catalog and PostgreSQL for item p66-14-013-3."
    ],
    "correct": 0,
    "explain": "Scale events need staged ingestion, database capacity aligned to query load, and retrieval load tests—not freezing updates or public exposure. Strongest distractor: “Pause all ingestion forever so vectors never change during the holiday shopping season” — “Pause all ingestion forever so vectors never change…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Delete half the catalog from S3 so ingestion finishes within the default quota (gap66-14-014-0: weak on vectors/limits vs appropriate) (g66-14-014-0: misses during/backed) — aligns poorly with during and backed for item p66-14-014-0.",
      "Stagger sync jobs, batch documents with backoff on throttling, and reduce per-run ingest volume.",
      "Turn off vector metadata fields entirely so Pinecone accepts records faster (gap66-14-014-2: weak on Pinecone/ingestion vs records) (g66-14-014-2: misses FAILED/nightly) — aligns poorly with FAILED and nightly for item p66-14-014-2.",
      "Switch the knowledge base to public HTTP endpoints without authentication (gap66-14-014-3: weak on nightly/Bedrock vs millions) (g66-14-014-3: misses ingestion/during) — aligns poorly with ingestion and during for item p66-14-014-3."
    ],
    "correct": 1,
    "explain": "Knowledge base ingestion limits are not adjustable through Service Quotas; operators should stagger jobs, backoff on throttling, and split large catalogs into smaller sync waves. Strongest distractor: “Delete half the catalog from S3 so ingestion finishes within the default quota” — deleting source documents does not raise Bedrock ingestion throughput; stagger jobs and backoff instead."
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
      "IAM policies limiting who can create, test, and publish prompt versions across accounts.",
      "Keep production prompt text in a shared document drive without Prompt Management version IDs or IAM publish gates.",
      "Hard-coded prompts in mobile app binaries so updates skip change management.",
      "Change records linking each deployed prompt version to evaluation results and approver identity.",
      "Amazon Bedrock Prompt Management versions stored in the approved Region with controlled deployment to production."
    ],
    "correct": [
      0,
      3,
      4
    ],
    "explain": "Prompt Management provides versions and deployment to production; it does not use aliases (unlike Agents). Governed rollout pairs Regional versions, IAM, and auditable deployment records. Strongest distractor: “Keep production prompt text in a shared document drive without Prompt Management version IDs or I…” — “Keep production prompt text in a shared document…” omits the Bedrock control or measurement step the stem names as the priority.",
    "type": "multi"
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
      "Grant every developer admin on Bedrock in all Regions to avoid deployment bottlenecks (gap66-16-016-0: weak on variables/governance vs implement) (g66-16-016-0: misses Lambda/without) — aligns poorly with Lambda and without for item p66-16-016-0.",
      "Store prompts in Prompt Management, reference version IDs from Lambda, and gate production version deployment.",
      "Email prompt text changes to a mailing list and deploy manually from engineer laptops (gap66-16-016-2: weak on review/application vs auditors) (g66-16-016-2: misses variables/Leadership) — aligns poorly with variables and Leadership for item p66-16-016-2.",
      "Disable versioning so only the latest prompt string is ever stored anywhere (gap66-16-016-3: weak on Leadership/should vs developers) (g66-16-016-3: misses without/centralized) — aligns poorly with without and centralized for item p66-16-016-3."
    ],
    "correct": 1,
    "explain": "Prompt Management centralizes versions and deployment; applications reference prompt version IDs while IAM gates publishing the production version. Strongest distractor: “Email prompt text changes to a mailing list and deploy manually from engineer laptops” — informal distribution skips version history and IAM approval tied to Prompt Management deployment."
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
      "Send InvokeModel traffic from private subnets through a NAT gateway with permissive egress instead of interface endpoints (g66-23-017-0: misses Bedrock/without) — aligns poorly with Bedrock and without for item p66-23-017-0.",
      "Inject the same long-lived IAM access key pair into every ECS task definition environment block (g66-23-017-1: misses platform/subnets) — aligns poorly with platform and subnets for item p66-23-017-1.",
      "Create interface VPC endpoints for Bedrock Runtime and route agent traffic through them.",
      "Tunnel Bedrock HTTPS over SSH bastion hosts in a public subnet for each request (g66-23-017-3: misses network/Bedrock). (g66-23-017-3: misses network/Bedrock) — aligns poorly with network and Bedrock for item p66-23-017-3."
    ],
    "correct": 2,
    "explain": "Interface VPC endpoints keep InvokeModel traffic on the AWS network inside your VPC. Strongest distractor: “Send InvokeModel traffic from private subnets through a NAT gateway with permissive egress instea…” — “Send InvokeModel traffic from private subnets through a…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "One shared root access key stored in Parameter Store readable by all accounts (gap66-23-018-0: weak on central/foundation vs invoke) (g66-23-018-0: misses Guardrails/business) — aligns poorly with Guardrails and business for item p66-23-018-0.",
      "Duplicate identical guardrails in every account and disable consolidated billing tags (gap66-23-018-1: weak on platform/models vs without) (g66-23-018-1: misses foundation/accounts) — aligns poorly with foundation and accounts for item p66-23-018-1.",
      "Disable cross-account access and require each unit to rebuild the same policies locally (gap66-23-018-2: weak on account/business vs duplicating) (g66-23-018-2: misses models/invoke) — aligns poorly with models and invoke for item p66-23-018-2.",
      "Central guardrails with resource-based policies and cross-account IAM roles for ApplyGuardrail and InvokeModel."
    ],
    "correct": 3,
    "explain": "Guardrails are shared with resource-based policies plus consumer IAM permissions; RAM is for custom models and inference profiles, not guardrail definitions. Strongest distractor: “Disable cross-account access and require each unit to rebuild the same policies locally” — “Disable cross-account access and require each unit to…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Interface VPC endpoints for Bedrock with endpoint policies restricting caller principals.",
      "A public Application Load Balancer forwarding InvokeModel requests to the internet (g66-23-019-1: misses correct/inside) — aligns poorly with correct and inside for item p66-23-019-1.",
      "An internet gateway attached to the VPC where Bedrock clients run in private subnets (g66-23-019-2: misses connectivity/Enterprise) — aligns poorly with connectivity and Enterprise for item p66-23-019-2.",
      "NAT instance port forwarding from on-prem desktops straight to bedrock.amazonaws.com (g66-23-019-3: misses building/security) — aligns poorly with building and security for item p66-23-019-3."
    ],
    "correct": 0,
    "explain": "PrivateLink interface endpoints in the VPC extend private connectivity from on-prem over Direct Connect or VPN. Strongest distractor: “An internet gateway attached to the VPC where Bedrock clients run in private subnets” — “An internet gateway attached to the VPC where…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Commit the platform IAM access key to each application CodeCommit repository README for SDK quick start.",
      "File quota increase cases with projected traffic graphs per Region and model ID.",
      "Dashboard Bedrock throttle and error metrics per calling account in CloudWatch.",
      "Add exponential backoff guidance and SDK retries in the shared client library.",
      "Turn off CloudTrail in the shared account to reduce API overhead during peak tests."
    ],
    "correct": [
      1,
      2,
      3
    ],
    "explain": "Shared PrivateLink front ends need observability, client retry discipline, and proactive quota increases—not disabled audit or shared secrets. Strongest distractor: “Commit the platform IAM access key to each application CodeCommit repository README for SDK quick…” — long-lived IAM user keys in clients violate rotation and least-privilege expectations for Bedrock callers.",
    "type": "multi"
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
      "Expose the custom model training prefix through a public S3 ACL so partner teams can download weights directly (g66-23-021-0: misses custom/accounts) — aligns poorly with custom and accounts for item p66-23-021-0.",
      "Grant AdministratorAccess to every application developer on the training account (g66-23-021-1: misses account/Application) — aligns poorly with account and Application for item p66-23-021-1.",
      "Share the custom model through RAM and grant invoke permissions via IAM in consumer accounts.",
      "Embed the custom model endpoint URL in client JavaScript with anonymous access (g66-23-021-3: misses pattern/custom) — aligns poorly with pattern and custom for item p66-23-021-3."
    ],
    "correct": 2,
    "explain": "Custom models can be shared across accounts with RAM while IAM limits consumers to inference actions only. Strongest distractor: “Expose the custom model training prefix through a public S3 ACL so partner teams can download wei…” — exposing Bedrock, embeddings, or credentials on public paths violates private connectivity and least-privilege design."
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
      "IAM permission boundaries allowing InvokeModel only on approved Regional model ARNs.",
      "Disable encryption on logs so administrators can read residency from plaintext exports (g66-23-022-1: misses experiments/closes) — aligns poorly with experiments and closes for item p66-23-022-1.",
      "Mandate cross-Region inference profiles for all traffic to improve developer velocity (g66-23-022-2: misses enterprise/German) — aligns poorly with enterprise and German for item p66-23-022-2.",
      "Allow any Region as long as CloudFront caches responses at the edge worldwide (g66-23-022-3: misses control/Council) — aligns poorly with control and Council for item p66-23-022-3."
    ],
    "correct": 0,
    "explain": "Regional IAM conditions block inference outside approved Regions while logging remains encrypted and scoped. Strongest distractor: “Disable encryption on logs so administrators can read residency from plaintext exports” — turning off security, encryption, or audit controls conflicts with the governance requirements in the stem."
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
      "Expose RetrieveAndGenerate through a public API Gateway stage that uses NONE authorization (gap66-23-023-0: weak on Security/configure vs parent) (g66-23-023-0: misses Bedrock/exposing) — aligns poorly with Bedrock and exposing for item p66-23-023-0.",
      "Cross-account IAM roles, PrivateLink or VPC paths, and Retrieve or Agent APIs invoked in the owning account.",
      "Replicate embedding exports to a subsidiary S3 bucket policy that grants ListBucket to every AWS principal (gap66-23-023-2: weak on private/subsidiary vs Knowledge) (g66-23-023-2: misses without/internet) — aligns poorly with without and internet for item p66-23-023-2.",
      "Require engineers to VPN from home laptops directly into the parent production VPC (gap66-23-023-3: weak on connectivity/account vs without) (g66-23-023-3: misses exposing/Security) — aligns poorly with exposing and Security for item p66-23-023-3."
    ],
    "correct": 1,
    "explain": "Knowledge bases are not RAM-shareable; subsidiary access uses cross-account IAM and private networking to APIs in the parent account. Strongest distractor: “Require engineers to VPN from home laptops directly into the parent production VPC” — “Require engineers to VPN from home laptops directly…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Increase NAT gateway instance size without adding interface endpoints for Bedrock (gap66-23-024-0: weak on internet/change vs Bedrock) (g66-23-024-0: misses Security/change) — aligns poorly with Security and change for item p66-23-024-0.",
      "Deploy interface VPC endpoints for Bedrock in the same Availability Zones as the bots.",
      "Cache model weights on local EBS volumes attached to each chat container (gap66-23-024-2: weak on tracing/public vs Latency) (g66-23-024-2: misses internet/public) — aligns poorly with internet and public for item p66-23-024-2.",
      "Switch to invoking Bedrock from engineer laptops over the corporate guest Wi-Fi (gap66-23-024-3: weak on Latency/Security vs removes) (g66-23-024-3: misses Bedrock/Security) — aligns poorly with Bedrock and Security for item p66-23-024-3."
    ],
    "correct": 1,
    "explain": "Private interface endpoints shorten path length and keep traffic off the public internet compared with NAT egress. Strongest distractor: “Increase NAT gateway instance size without adding interface endpoints for Bedrock” — “Increase NAT gateway instance size without adding interface…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Disable all Guardrails centrally so tokens cost less on cross-account traffic.",
      "Issue one shared access key distributed through email to every project manager.",
      "Document quota and spend forecasts with finance before raising Service Quotas limits.",
      "Per-account CloudWatch billing and usage alarms on Bedrock inference metrics.",
      "Service control policies capping allowed Regions and models for linked accounts."
    ],
    "correct": [
      2,
      3,
      4
    ],
    "explain": "Financial governance pairs observability, organization SCPs, and forecasted quota changes—not weakened safety or shared keys. Strongest distractor: “Disable all Guardrails centrally so tokens cost less on cross-account traffic” — turning off security, encryption, or audit controls conflicts with the governance requirements in the stem.",
    "type": "multi"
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
      "Lambda in the shared VPC linked to the agent action group, invoked over PrivateLink paths.",
      "Public API Gateway with no authorizer so the agent skips signature versioning issues (g66-23-026-1: misses already/PrivateLink) — aligns poorly with already and PrivateLink for item p66-23-026-1.",
      "Store API credentials in the agent instruction text so the model can read them at runtime (g66-23-026-2: misses reachable/security) — aligns poorly with reachable and security for item p66-23-026-2.",
      "Run the ticket API on an EC2 instance with a public elastic IP for simpler DNS (g66-23-026-3: misses through/compliance) — aligns poorly with through and compliance for item p66-23-026-3."
    ],
    "correct": 0,
    "explain": "Agents invoke Lambda action groups; Lambda in the shared VPC reaches private APIs behind PrivateLink or internal load balancers. Strongest distractor: “Store API credentials in the agent instruction text so the model can read them at runtime” — “Store API credentials in the agent instruction text…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Guardrails do not need IAM permissions when shared; only S3 bucket policies matter (gap66-23-027-0: weak on sufficient/Bedrock vs policy) (g66-23-027-0: misses models/sufficient) — aligns poorly with models and sufficient for item p66-23-027-0.",
      "Teams must delete local guardrails and disable CloudTrail to refresh policy attachments (gap66-23-027-1: weak on likely/guardrail vs partner) (g66-23-027-1: misses guardrail/likely) — aligns poorly with guardrail and likely for item p66-23-027-1.",
      "Consumer-account IAM roles lack bedrock:ApplyGuardrail and invoke permissions on the shared guardrail ARN.",
      "Service Quotas automatically reset to zero when resource policies cross organizational units (gap66-23-027-3: weak on publishing/resource vs application) (g66-23-027-3: misses sufficient/publishing) — aligns poorly with sufficient and publishing for item p66-23-027-3."
    ],
    "correct": 2,
    "explain": "Resource-based policies grant cross-account access to the guardrail ARN; each caller role still needs ApplyGuardrail and invoke IAM actions—RAM is not used for guardrails. Strongest distractor: “Guardrails do not need IAM permissions when shared; only S3 bucket policies matter” — “Guardrails do not need IAM permissions when shared;…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Raw InvokeModel with a new base64 payload handcrafted per message type (gap66-24-028-0: weak on tokens/Product vs choice) (g66-24-028-0: misses minimizing/instructions) — aligns poorly with minimizing and instructions for item p66-24-028-0.",
      "ConverseStream API with structured messages, tool definitions, and token streaming to clients.",
      "S3 Select queries against prior transcripts instead of calling a foundation model (gap66-24-028-2: weak on billed/standardize vs stream) (g66-24-028-2: misses repeated/engineers) — aligns poorly with repeated and engineers for item p66-24-028-2.",
      "AWS Batch jobs that email completed answers hours after the user closes the app (gap66-24-028-3: weak on repeated/Bedrock vs assistant) (g66-24-028-3: misses instructions/standardize) — aligns poorly with instructions and standardize for item p66-24-028-3."
    ],
    "correct": 1,
    "explain": "ConverseStream delivers incremental tokens with tools in a multi-turn payload; Converse alone is stateless request/response and does not stream to the app. Strongest distractor: “S3 Select queries against prior transcripts instead of calling a foundation model” — “S3 Select queries against prior transcripts instead of…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "InvokeModelWithResponseStream with adjusted idle timeouts on load balancers and clients.",
      "Switch all traffic to blocking InvokeModel with max_tokens set to the model maximum (g66-24-029-1: misses response/synchronously) — aligns poorly with response and synchronously for item p66-24-029-1.",
      "Poll S3 every second for completed answers written by an offline batch transform job (g66-24-029-2: misses already/change) — aligns poorly with already and change for item p66-24-029-2.",
      "Disable TLS between clients and the API tier so chunks arrive faster on the wire (g66-24-029-3: misses InvokeModel/should) — aligns poorly with InvokeModel and should for item p66-24-029-3."
    ],
    "correct": 0,
    "explain": "Response streaming improves time-to-first-token and requires aligned timeout settings on intermediaries. Strongest distractor: “Poll S3 every second for completed answers written by an offline batch transform job” — “Poll S3 every second for completed answers written…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Publish Guardrail intervention counts and invocation errors to CloudWatch alarms.",
      "Turn off logging in production to meet a strict monthly log storage cap.",
      "Allow anonymous InvokeModel from the corporate intranet to simplify tester access.",
      "Document an approval workflow linking model/version changes to signed risk assessments.",
      "Enable AWS CloudTrail management events and Bedrock model invocation logging in the workload account."
    ],
    "correct": [
      0,
      3,
      4
    ],
    "explain": "Governance evidence combines CloudTrail API history, Bedrock invocation logging, operational alarms on guardrails, and formal change approval records—not ad hoc disabling of logs or anonymous invoke. Strongest distractor: “Allow anonymous InvokeModel from the corporate intranet to simplify tester access” — exposing Bedrock, embeddings, or credentials on public paths violates private connectivity and least-privilege design.",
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
      "Export full prompts to a US analytics SaaS for long-term model improvement studies (gap66-33-031-0: weak on beyond/auditability vs include) (g66-33-031-0: misses regulated/prompts) — aligns poorly with regulated and prompts for item p66-33-031-0.",
      "Disable KMS on log buckets so auditors can download objects faster during reviews (gap66-33-031-1: weak on outside/should vs regulated) (g66-33-031-1: misses insurer/completions) — aligns poorly with insurer and completions for item p66-33-031-1.",
      "KMS-encrypted CloudWatch Logs in ap-southeast-2 with retention lifecycle and access auditing.",
      "Mirror all inference payloads to a second Region for disaster recovery without encryption (gap66-33-031-3: weak on Security/design vs Bedrock) (g66-33-031-3: misses prompts/beyond) — aligns poorly with prompts and beyond for item p66-33-031-3."
    ],
    "correct": 2,
    "explain": "Regional encrypted logging with defined retention and audit trails meets residency and evidence requirements. Strongest distractor: “Mirror all inference payloads to a second Region for disaster recovery without encryption” — “Mirror all inference payloads to a second Region…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Ship to production and monitor social media for complaints about biased outcomes (gap66-34-032-0: weak on candidates/checks vs Bedrock) (g66-34-032-0: misses Bedrock/assistant) — aligns poorly with Bedrock and assistant for item p66-34-032-0.",
      "Prompt the model once with leading questions and declare fairness proven if answers sound polite (gap66-34-032-1: weak on underrepresented/should vs resume) (g66-34-032-1: misses resume/evidence) — aligns poorly with resume and evidence for item p66-34-032-1.",
      "Disable guardrails temporarily so evaluators can observe raw model behavior without filters (gap66-34-032-2: weak on backgrounds/Before vs screening) (g66-34-032-2: misses screening/recommendations) — aligns poorly with screening and recommendations for item p66-34-032-2.",
      "Bedrock model evaluation jobs on diverse labeled datasets with human review and documented accuracy metrics."
    ],
    "correct": 3,
    "explain": "Responsible release uses Bedrock model evaluation on representative datasets with human review; the service reports accuracy, toxicity, and custom metrics—not a built-in fairness metrics bundle. Strongest distractor: “Disable guardrails temporarily so evaluators can observe raw model behavior without filters” — turning off security, encryption, or audit controls conflicts with the governance requirements in the stem."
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
      "Run parallel human and automated evaluations comparing toxicity scores on stratified samples.",
      "Increase temperature on the new prompt so wording varies and reviewers perceive less repetition (g66-34-033-1: misses version/appropriate) — aligns poorly with version and appropriate for item p66-34-033-1.",
      "Skip evaluation because Guardrails already block every denied topic configured last quarter (g66-34-033-2: misses production/Throughput) — aligns poorly with production and Throughput for item p66-34-033-2.",
      "Ask two engineers whether the new prompt looks fine in the Bedrock playground console (g66-34-033-3: misses process/targets) — aligns poorly with process and targets for item p66-34-033-3."
    ],
    "correct": 0,
    "explain": "Responsible AI promotion requires measured toxicity and quality comparisons on representative text, not subjective playground checks. Strongest distractor: “Skip evaluation because Guardrails already block every denied topic configured last quarter” — “Skip evaluation because Guardrails already block every denied…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Copy citizen transcripts to us-east-1 nightly and run evaluations only in that Region (gap66-34-034-0: weak on reports/evaluation vs producing) (g66-34-034-0: misses chatbot/transparency) — aligns poorly with chatbot and transparency for item p66-34-034-0.",
      "Run in-Region Bedrock evaluations on held-out FAQ pairs with grounding and accuracy metrics.",
      "Publish model weights internally so citizens can manually verify each response themselves (gap66-34-034-2: weak on policymakers/hallucinate vs respects) (g66-34-034-2: misses public/central) — aligns poorly with public and central for item p66-34-034-2.",
      "Disable retrieval entirely and ask users to trust the model without measurement (gap66-34-034-3: weak on central/answers vs approach) (g66-34-034-3: misses metrics/chatbot) — aligns poorly with metrics and chatbot for item p66-34-034-3."
    ],
    "correct": 1,
    "explain": "Model evaluation jobs can run in the residency Region on curated datasets to produce hallucination and grounding metrics. Strongest distractor: “Copy citizen transcripts to us-east-1 nightly and run evaluations only in that Region” — “Copy citizen transcripts to us-east-1 nightly and run…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Single engineer sign-off via chat message without retaining evaluation artifacts.",
      "Change-control tickets linking evaluation IDs to the promoted prompt or model version.",
      "Automated plus human evaluation on demographically stratified labeled scenarios.",
      "Version-controlled datasets with provenance stored in encrypted S3 and referenced in reports.",
      "Delete evaluation datasets immediately after one run so auditors cannot recompute results."
    ],
    "correct": [
      1,
      2,
      3
    ],
    "explain": "Responsible AI governance needs reproducible evaluations, retained encrypted datasets, and traceable change records. Strongest distractor: “Delete evaluation datasets immediately after one run so auditors cannot recompute results” — “Delete evaluation datasets immediately after one run so…” omits the Bedrock control or measurement step the stem names as the priority.",
    "type": "multi"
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
      "Localized evaluation suites measuring safety and quality on each target language corpus.",
      "A blanket statement that Guardrails identical to English are sufficient for every locale (g66-34-036-1: misses skipped/English) — aligns poorly with skipped and English for item p66-34-036-1.",
      "Turning off non-English traffic so only English users receive unaudited responses (g66-34-036-2: misses safety/prompts) — aligns poorly with safety and prompts for item p66-34-036-2.",
      "Waiting six months with no testing so competitors establish the risk benchmark first (g66-34-036-3: misses evaluation/should) — aligns poorly with evaluation and should for item p66-34-036-3."
    ],
    "correct": 0,
    "explain": "Responsible rollout evaluates safety and quality per locale; identical English guardrails do not substitute for measured results. Strongest distractor: “A blanket statement that Guardrails identical to English are sufficient for every locale” — “A blanket statement that Guardrails identical to English…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Targeted automated jobs on critical decision workflows plus sampled human review of edge cases.",
      "Evaluate only the cheapest tiny model in dev while production keeps an unaudited large model (g66-34-037-1: misses strategy/Bedrock) — aligns poorly with strategy and Bedrock for item p66-34-037-1.",
      "Assume vendor marketing PDFs satisfy responsible AI obligations without internal testing (g66-34-037-2: misses Finance/evaluation) — aligns poorly with Finance and evaluation for item p66-34-037-2.",
      "Run a single prompt ten times and average the outputs as the quality score (g66-34-037-3: misses capped/executives) — aligns poorly with capped and executives for item p66-34-037-3."
    ],
    "correct": 0,
    "explain": "Cost-conscious responsible AI focuses evaluation depth on high-impact workflows with human review where automation is insufficient. Strongest distractor: “Evaluate only the cheapest tiny model in dev while production keeps an unaudited large model” — “Evaluate only the cheapest tiny model in dev…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Ignore user feedback because Guardrails block all denied topics configured at launch (gap66-34-038-0: weak on fairness/playbook vs Bedrock) (g66-34-038-0: misses sizing/monthly) — aligns poorly with sizing and monthly for item p66-34-038-0.",
      "Periodic re-evaluation on fresh samples with drift dashboards and escalation thresholds.",
      "Delete historical chat logs weekly so storage costs do not grow with user volume (gap66-34-038-2: weak on launch/retailer vs assistant) (g66-34-038-2: misses million/showed) — aligns poorly with million and showed for item p66-34-038-2.",
      "Manual review only when a executive complains on social media about a single answer (gap66-34-038-3: weak on should/expands vs million) (g66-34-038-3: misses monthly/descriptors) — aligns poorly with monthly and descriptors for item p66-34-038-3."
    ],
    "correct": 1,
    "explain": "At scale, responsible AI needs ongoing evaluation samples and drift monitoring—not one-time guardrails or ad hoc social listening. Strongest distractor: “Ignore user feedback because Guardrails block all denied topics configured at launch” — “Ignore user feedback because Guardrails block all denied…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Skip documentation and rely on the model brand name for regulator trust (gap66-34-039-0: weak on affecting/prioritize vs certification) (g66-34-039-0: misses explanations/evaluation) — aligns poorly with explanations and evaluation for item p66-34-039-0.",
      "Run evaluation only on prompts engineers like personally in the playground session (gap66-34-039-1: weak on change/should vs requires) (g66-34-039-1: misses eligibility/prioritize) — aligns poorly with eligibility and prioritize for item p66-34-039-1.",
      "Disable guardrails for the eval window so scores appear artificially high (gap66-34-039-2: weak on prompt/explanations vs Compliance) (g66-34-039-2: misses credit/should) — aligns poorly with credit and should for item p66-34-039-2.",
      "Focus jobs on regulated explanation scenarios with stratified samples and stored metrics."
    ],
    "correct": 3,
    "explain": "Limited quota calls for risk-based evaluation design centered on regulated outcomes with archived metrics. Strongest distractor: “Run evaluation only on prompts engineers like personally in the playground session” — informal distribution skips version history and IAM approval tied to Prompt Management deployment."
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
      "Human reviewer sign-offs on disagreements flagged by automated evaluation jobs.",
      "A verbal assurance from the vendor that the foundation model is unbiased globally.",
      "Deletion of all evaluation inputs so no personal data remains anywhere in AWS.",
      "Traceability from evaluation job IDs to the agent alias version approved for rollout.",
      "Evaluation reports with toxicity and accuracy metrics on representative HR transcripts."
    ],
    "correct": [
      0,
      3,
      4
    ],
    "explain": "Audit-ready responsible AI keeps quantitative reports, human adjudication records, and links between evaluations and released versions. Strongest distractor: “Deletion of all evaluation inputs so no personal data remains anywhere in AWS” — “Deletion of all evaluation inputs so no personal…” omits the Bedrock control or measurement step the stem names as the priority.",
    "type": "multi"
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
      "Ship transcripts to a US third party because their dashboard has prettier charts (gap66-34-041-0: weak on councils/evaluation vs residency) (g66-34-041-0: misses request/scoring) — aligns poorly with request and scoring for item p66-34-041-0.",
      "Run EU-region evaluations on pseudonymized samples with metrics shared in executive summaries.",
      "Stop logging inference entirely so works councils cannot request any reports (gap66-34-041-2: weak on transparency/respects vs Bedrock) (g66-34-041-2: misses automated/workflow) — aligns poorly with automated and workflow for item p66-34-041-2.",
      "Publish raw employee names beside model scores on an internal wiki for openness (gap66-34-041-3: weak on automated/constraints vs transcripts) (g66-34-041-3: misses scoring/respects) — aligns poorly with scoring and respects for item p66-34-041-3."
    ],
    "correct": 1,
    "explain": "In-Region evaluation on pseudonymized data yields bias transparency without exporting personal data outside residency boundaries. Strongest distractor: “Ship transcripts to a US third party because their dashboard has prettier charts” — “Ship transcripts to a US third party because…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Continue using only handcrafted prompts since they are easier for engineers to maintain (gap66-34-042-0: weak on lawyer/formatting vs Compliance) (g66-34-042-0: misses defensible/Bedrock) — aligns poorly with defensible and Bedrock for item p66-34-042-0.",
      "Remove all customer documents from tests to avoid handling sensitive contractual language (gap66-34-042-1: weak on sanitized/widely vs defensible) (g66-34-042-1: misses evaluation/challenged) — aligns poorly with evaluation and challenged for item p66-34-042-1.",
      "Disable safety filters during evaluation so the model can freely invent clauses (gap66-34-042-2: weak on testing/customer vs evaluation) (g66-34-042-2: misses adjustment/Compliance) — aligns poorly with adjustment and Compliance for item p66-34-042-2.",
      "Expand datasets with redacted real agreements and measure accuracy on stratified document types."
    ],
    "correct": 3,
    "explain": "Representative evaluation uses redacted production-like documents with metrics per document class, not sanitized prompts alone. Strongest distractor: “Disable safety filters during evaluation so the model can freely invent clauses” — “Disable safety filters during evaluation so the model…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Cancel deployment indefinitely because evaluations cannot run during the day (g66-34-043-0: misses Bedrock/during) — aligns poorly with Bedrock and during for item p66-34-043-0.",
      "Run a focused retrieve-and-generate evaluation subset on golden FAQ pairs with tight scope.",
      "Turn off retrieval during evaluation so scores finish faster but no longer reflect RAG behavior (g66-34-043-2: misses approach/evaluation) — aligns poorly with approach and evaluation for item p66-34-043-2.",
      "Ask the largest model to self-grade its answers without labeled references or human spot checks (g66-34-043-3: misses constrained/Bedrock) — aligns poorly with constrained and Bedrock for item p66-34-043-3."
    ],
    "correct": 1,
    "explain": "Time-boxed golden-set RAG evaluations balance latency limits with hallucination measurement relevant to the pending release. Strongest distractor: “Turn off retrieval during evaluation so scores finish faster but no longer reflect RAG behavior” — “Turn off retrieval during evaluation so scores finish…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Disable streaming so the model returns one large payload instead of many small chunks (g66-42-044-0: misses batches/optimization) — aligns poorly with batches and optimization for item p66-42-044-0.",
      "Enable prompt caching for the static preamble on supported models in the same Region.",
      "Raise temperature on the preamble so the model regenerates it differently each call (g66-42-044-2: misses Application/messages) — aligns poorly with Application and messages for item p66-42-044-2.",
      "Duplicate the preamble in both system and user roles to improve model attention (g66-42-044-3: misses second/batches) — aligns poorly with second and batches for item p66-42-044-3."
    ],
    "correct": 1,
    "explain": "Prompt caching reduces billed input tokens and latency for repeated static prefixes on supported foundation models. Strongest distractor: “Raise temperature on the preamble so the model regenerates it differently each call” — “Raise temperature on the preamble so the model…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Disable Guardrails globally to shave milliseconds regardless of policy requirements.",
      "Load tests with streaming InvokeModel clients and tuned load-balancer idle timeouts.",
      "Provisioned Throughput sized to expected baseline plus CloudWatch throttle alarms.",
      "Prompt caching and right-sized max_tokens limits on hot conversation templates.",
      "Remove all retries so clients fail fast without adding backoff jitter overhead."
    ],
    "correct": [
      1,
      2,
      3
    ],
    "explain": "Performance readiness combines reserved capacity, caching/token tuning, and realistic streaming load tests—not removing safety or retries blindly. Strongest distractor: “Disable Guardrails globally to shave milliseconds regardless of policy requirements” — turning off security, encryption, or audit controls conflicts with the governance requirements in the stem.",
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
      "Place CloudFront in front of Bedrock without changing where inference executes (gap66-42-046-0: weak on compliance/tactic vs complain) (g66-42-046-0: misses tokens/pinned) — aligns poorly with tokens and pinned for item p66-42-046-0.",
      "Use blocking InvokeModel with very large max_tokens so answers feel more substantial (gap66-42-046-1: weak on reasons/remains vs tokens) (g66-42-046-1: misses Bedrock/single) — aligns poorly with Bedrock and single for item p66-42-046-1.",
      "Disable TLS handshakes between microservices to save CPU cycles in the US Region (gap66-42-046-2: weak on Leadership/available vs Bedrock) (g66-42-046-2: misses application/Region) — aligns poorly with application and Region for item p66-42-046-2.",
      "Optimize application tiers in the approved Region and stream responses to Sydney clients."
    ],
    "correct": 3,
    "explain": "When inference must stay in a fixed Region, stream responses and optimize the Regional path; CDN does not relocate model compute. Strongest distractor: “Use blocking InvokeModel with very large max_tokens so answers feel more substantial” — “Use blocking InvokeModel with very large max_tokens so…” omits the Bedrock control or measurement step the stem names as the priority."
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
      "Delete CloudWatch dashboards to reduce API calls during the sale event window.",
      "Simulate peak concurrency with streaming clients while alarms watch throttle metrics.",
      "Separate interactive and batch traffic with distinct inference profiles or queues.",
      "Purchase Provisioned Throughput for the interactive baseline model invocation rate.",
      "Run both workloads on one synchronous thread pool without prioritization rules."
    ],
    "correct": [
      1,
      2,
      3
    ],
    "explain": "Mixed peak workloads need traffic separation, reserved interactive capacity, and monitored load simulations. Strongest distractor: “Run both workloads on one synchronous thread pool without prioritization rules” — “Run both workloads on one synchronous thread pool…” omits the Bedrock control or measurement step the stem names as the priority.",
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
      "Switch to the largest model so fewer calls are needed regardless of schema size (gap66-42-901-0: weak on identical/nightly vs schema) (g66-42-901-0: misses change/nightly) — aligns poorly with change and nightly for item p66-42-901-0.",
      "Enable prompt caching or refactor prompts so the shared schema is a cached static prefix.",
      "Turn off JSON response formatting so the model outputs unstructured prose instead (gap66-42-901-2: weak on description/addresses vs reports) (g66-42-901-2: misses identical/addresses) — aligns poorly with identical and addresses for item p66-42-901-2.",
      "Disable CloudWatch metrics to avoid paying for custom namespace charges on batch jobs (gap66-42-901-3: weak on schema/change vs Bedrock) (g66-42-901-3: misses Quality/change) — aligns poorly with Quality and change for item p66-42-901-3."
    ],
    "correct": 1,
    "explain": "Repeated static prefixes are prime candidates for prompt caching or structural prompt refactors without changing output requirements. Strongest distractor: “Turn off JSON response formatting so the model outputs unstructured prose instead” — “Turn off JSON response formatting so the model…” omits the Bedrock control or measurement step the stem names as the priority."
  }
];
