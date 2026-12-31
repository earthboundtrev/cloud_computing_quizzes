window.QUESTION_BANK_AWS_GENAI = [
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "To keep agent behavior consistent and controllable, you should:",
    "options": [
      "Rely on the default foundation-model temperature and skip agent instructions",
      "Configure instructions (system prompt) and guardrails",
      "Attach one action group and omit Guardrails on the agent alias",
      "Enable response streaming and leave the agent system prompt empty"
    ],
    "correct": 1,
    "explain": "Instructions and guardrails shape agent behavior; use them for consistency and safety. Strongest distractor: \"Rely on the default foundation-model temperature and skip agent instructions\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0012",
    "sub": "2.1.3"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "For a production GenAI app that must scale with traffic, a common pattern is:",
    "options": [
      "A single EC2 instance with a hard-coded InvokeModel loop and no autoscaling",
      "API Gateway + Lambda (or container) invoking Bedrock",
      "A SageMaker notebook endpoint that operators start by hand each morning",
      "Nightly Bedrock batch jobs polled by the browser for interactive chat"
    ],
    "correct": 1,
    "explain": "API Gateway + Lambda/container calling Bedrock = serverless, scalable; add caching and throttling as needed. Strongest distractor: \"A single EC2 instance with a hard-coded InvokeModel loop and no autoscaling\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0017",
    "sub": "2.2.1"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "Amazon SageMaker JumpStart can be used for GenAI to:",
    "options": [
      "Host Bedrock Guardrails inside the SageMaker JumpStart model catalog",
      "Deploy and fine-tune open-source FMs (e.g., Llama) on SageMaker",
      "Replace Knowledge Base ingestion with JumpStart canvas dashboards",
      "Run Bedrock Agents exclusively through JumpStart solution templates"
    ],
    "correct": 1,
    "explain": "JumpStart = deploy pre-built models (including LLMs) and fine-tune; alternative to Bedrock for bring-your-own. Strongest distractor: \"Host Bedrock Guardrails inside the SageMaker JumpStart model catalog\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0018",
    "sub": "2.2.1"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "When a Bedrock Agent uses a Knowledge Base, it:",
    "options": [
      "Call action groups and ignore Knowledge Base retrieve results on each turn",
      "Can retrieve from the Knowledge Base and optionally call action groups",
      "Stream tokens and skip both retrieval and tool invocation for the session",
      "Bind the agent to a single embedding model with no tool schema attached"
    ],
    "correct": 1,
    "explain": "Agent can use both Knowledge Base (retrieval) and action groups (tools); configured in the agent. Strongest distractor: \"Call action groups and ignore Knowledge Base retrieve results on each turn\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0023",
    "sub": "2.1.6"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "For low-latency inference at high scale, a suitable option is:",
    "options": [
      "On-demand InvokeModel with Lambda concurrency capped at one worker",
      "Provisioned Throughput (dedicated capacity) or SageMaker real-time endpoint",
      "On-demand calls with no cache and no reserved Bedrock model capacity",
      "Bedrock batch inference jobs polled hourly for interactive chat completions"
    ],
    "correct": 1,
    "explain": "Provisioned Throughput = dedicated capacity, predictable latency; SageMaker = custom models with dedicated instances. Strongest distractor: \"On-demand InvokeModel with Lambda concurrency capped at one worker\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0026",
    "sub": "2.2.1"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "To trace and debug Bedrock invocations in production, you can use:",
    "options": [
      "CloudWatch Logs alone with no distributed traces across the API path",
      "AWS X-Ray (and CloudWatch) for tracing and metrics",
      "Guardrails intervention counts as the only production debug signal",
      "Knowledge Base sync job history without invocation traces"
    ],
    "correct": 1,
    "explain": "X-Ray = trace requests across services; CloudWatch = logs and metrics; use both for observability. Strongest distractor: \"CloudWatch Logs alone with no distributed traces across the API path\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0027",
    "sub": "4.3.1"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "Hybrid search in a RAG context typically combines:",
    "options": [
      "Two embedding models queried in parallel with no lexical index",
      "Keyword (e.g., BM25) and semantic (vector) search",
      "Dense vector search with keyword indexes disabled",
      "Keyword search with embeddings omitted from the Knowledge Base"
    ],
    "correct": 1,
    "explain": "Hybrid = keyword + vector; improves retrieval when exact terms or semantics matter. Strongest distractor: \"Two embedding models queried in parallel with no lexical index\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0029",
    "sub": "1.5.4"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Agent memory (session state) in Bedrock Agents is used to:",
    "options": [
      "Store embeddings for the current utterance and drop prior turns",
      "Persist conversation context across turns in the agent session",
      "Cache the last model completion and ignore session identifiers",
      "Log action-group traces without retaining dialogue state"
    ],
    "correct": 1,
    "explain": "Session state = store conversation history and context so the agent has memory across turns. Strongest distractor: \"Store embeddings for the current utterance and drop prior turns\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0030",
    "sub": "2.1.1"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "AWS Lambda is a good fit for Bedrock invocation when:",
    "options": [
      "Long-running Bedrock batch jobs that exceed the Lambda timeout window",
      "Event-driven, variable load, and invocation fits within Lambda timeout",
      "Always-on 24/7 chat hosts that need sticky in-memory session state on the host",
      "Provisioned Throughput workers that must hold GPU memory for hours"
    ],
    "correct": 1,
    "explain": "Lambda = event-driven, scales automatically; ensure inference fits within 15 min timeout and memory limits. Strongest distractor: \"Long-running Bedrock batch jobs that exceed the Lambda timeout window\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0034",
    "sub": "2.2.1"
  },
  {
    "mode": "exam",
    "topic": "Vector store solutions",
    "q": "Metadata filtering in a Knowledge Base query allows you to:",
    "options": [
      "Filter retrieve results by document byte size after ranking completes on the index",
      "Restrict retrieval to documents matching metadata (e.g., department, locale)",
      "Filter chunks by the generation model ID stored on each vector record in OpenSearch",
      "Filter by S3 storage class instead of document metadata field values"
    ],
    "correct": 1,
    "explain": "Metadata filters = narrow retrieval to chunks that match key-value filters; improves relevance. Strongest distractor: \"Filter retrieve results by document byte size after ranking completes on the index\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "1.4",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0036",
    "sub": "1.4.2"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Prepared prompts (prompt templates) in Bedrock Agents help with:",
    "options": [
      "Invocation logging with no reusable prompt variables",
      "Consistent, reusable prompt structure and variables",
      "Response streaming with a different prompt body on every call",
      "Action groups that embed a new instruction string per request"
    ],
    "correct": 1,
    "explain": "Prepared prompts = templates with placeholders; standardize and reuse prompt structure. Strongest distractor: \"Invocation logging with no reusable prompt variables\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0037",
    "sub": "2.1.2"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "CloudWatch metrics for Bedrock can include:",
    "options": [
      "S3 bucket size and Glacier restore counts for prompt archives",
      "Invocation count, latency, errors (by model, account)",
      "OpenSearch shard counts with no Bedrock invocation metrics",
      "Guardrail version numbers without latency or error series"
    ],
    "correct": 1,
    "explain": "Bedrock emits metrics (Invocations, InvocationLatency, etc.); use for monitoring and alarms. Strongest distractor: \"S3 bucket size and Glacier restore counts for prompt archives\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0039",
    "sub": "4.3.2"
  },
  {
    "mode": "exam",
    "topic": "Vector store solutions",
    "q": "When ingestion runs for a Bedrock Knowledge Base, it:",
    "options": [
      "Deletes source objects from S3 after a successful embedding write completes",
      "Syncs data source (e.g., S3), chunks, generates embeddings, writes to vector store",
      "Invokes the generation model and skips Knowledge Base chunking and embedding steps",
      "Updates Guardrail policies and leaves the Knowledge Base vector index unchanged"
    ],
    "correct": 1,
    "explain": "Ingestion = read from data source, chunk, embed, store in vector store; run on schedule or on-demand. Strongest distractor: \"Deletes source objects from S3 after a successful embedding write completes\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0041",
    "sub": "1.4.4"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Agent validation in Bedrock helps:",
    "options": [
      "Estimate monthly Bedrock spend before any functional test cases",
      "Test the agent (e.g., test cases) before deployment",
      "Confirm streaming works and skip tool and Knowledge Base tests",
      "Attach action groups in production without a validation run"
    ],
    "correct": 1,
    "explain": "Validation = run test cases against the agent; ensure it behaves as expected before release. Strongest distractor: \"Estimate monthly Bedrock spend before any functional test cases\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0042",
    "sub": "2.1.3"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "Blue/green or canary deployment for a GenAI API is useful to:",
    "options": [
      "Cut token cost by sending every request to the smallest model",
      "Roll out model or prompt changes with reduced risk",
      "Increase P95 latency so operators can inspect each completion",
      "Force interactive chat onto Bedrock batch inference queues"
    ],
    "correct": 1,
    "explain": "Blue/green or canary = release new version to a subset; validate before full rollout. Strongest distractor: \"Cut token cost by sending every request to the smallest model\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0044",
    "sub": "2.2.1"
  },
  {
    "mode": "exam",
    "topic": "FM API integrations",
    "q": "Converse API in Bedrock provides:",
    "options": [
      "Single-turn InvokeModel bodies with a vendor-specific JSON schema per model",
      "Unified chat interface (messages, tool use, streaming) for supported models",
      "Embedding-only requests with no chat message history",
      "Asynchronous batch jobs as the required path for multi-turn chat"
    ],
    "correct": 1,
    "explain": "Converse API = multi-turn chat; send message history, optional tool config; simpler than raw InvokeModel for chat. Strongest distractor: \"Single-turn InvokeModel bodies with a vendor-specific JSON schema per model\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0046",
    "sub": "2.4.1"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "Re-ranking retrieved chunks before adding to the prompt can:",
    "options": [
      "Raise token spend by sending every retrieved chunk to the model",
      "Improve relevance by scoring and selecting the best chunks",
      "Cut retrieve latency by dropping scores and keeping random chunks",
      "Shrink prompts by discarding citation metadata after retrieve"
    ],
    "correct": 1,
    "explain": "Re-ranking = score retrieved chunks (e.g., with a cross-encoder) and keep top-k; better context for the FM. Strongest distractor: \"Raise token spend by sending every retrieved chunk to the model\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0047",
    "sub": "1.5.4"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Orchestration in a Bedrock Agent refers to:",
    "options": [
      "Streaming tokens from a single InvokeModel call with no tools",
      "Coordinating model calls, retrieval, and tool use in a loop",
      "Executing one action group and ending the session immediately",
      "Writing CloudWatch logs after the model returns a final answer"
    ],
    "correct": 1,
    "explain": "Orchestration = agent loop: reason, retrieve (if KB), call tools, reason again until final response. Strongest distractor: \"Streaming tokens from a single InvokeModel call with no tools\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0048",
    "sub": "2.1.2"
  },
  {
    "mode": "exam",
    "topic": "Evaluation systems",
    "q": "Evaluating a GenAI application in production should include:",
    "options": [
      "P95 latency with no quality, safety, or user-feedback signals",
      "Relevance, safety, and user feedback (and latency/cost)",
      "Monthly Bedrock invoice totals as the sole production score",
      "Output token counts without relevance or safety review"
    ],
    "correct": 1,
    "explain": "Evaluate quality (relevance, correctness), safety (guardrails), and operational metrics (latency, cost). Strongest distractor: \"P95 latency with no quality, safety, or user-feedback signals\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0050",
    "sub": "5.1.2"
  },
  {
    "mode": "exam",
    "topic": "Application performance",
    "q": "Batch inference in Bedrock is suited for:",
    "options": [
      "Interactive chat sessions that need sub-second first-token latency",
      "Large volumes of non-urgent requests (e.g., overnight processing)",
      "Token streaming to mobile clients during live conversation turns",
      "A single synchronous InvokeModel call from a user-facing chat API"
    ],
    "correct": 1,
    "explain": "Batch = process many inputs asynchronously; lower priority, cost-effective for bulk workloads. Strongest distractor: \"Interactive chat sessions that need sub-second first-token latency\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "4.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "id": "genai-main-0051",
    "sub": "4.2.3"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "Source attribution in RAG responses helps with:",
    "options": [
      "Lowering embedding storage cost by dropping source document identifiers",
      "Showing which documents supported the answer (trust, compliance)",
      "Reducing retrieve latency by omitting citation payloads from the API",
      "Selecting an embedding model based on citation font size in the UI"
    ],
    "correct": 1,
    "explain": "Source attribution = cite retrieved chunks; improves trust and allows users to verify. Strongest distractor: \"Lowering embedding storage cost by dropping source document identifiers\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0052",
    "sub": "1.5.3"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "Containerizing a GenAI app that calls Bedrock allows:",
    "options": [
      "Forcing every Bedrock caller onto Lambda with no container image",
      "Consistent runtime and deployment (e.g., ECS, EKS, SageMaker)",
      "Pinning the app to one EC2 instance with a local model copy",
      "Requiring serverless functions even for long-lived GPU workers"
    ],
    "correct": 1,
    "explain": "Containers = portable; run on ECS, EKS, SageMaker, or Lambda (container support) for consistent deployment. Strongest distractor: \"Forcing every Bedrock caller onto Lambda with no container image\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0054",
    "sub": "2.2.2"
  },
  {
    "mode": "exam",
    "topic": "FM API integrations",
    "q": "What is the main benefit of using the Converse API instead of raw InvokeModel for chat?",
    "options": [
      "Lower per-token prices because Converse bypasses Bedrock usage billing entirely This shortcut is insufficient for regulated production workloads described above.",
      "Simpler message format and built-in support for multi-turn, tools, and streaming",
      "Faster embeddings because Converse skips the InvokeModel control plane APIs",
      "Mandatory batch inference for every multi-turn chat session in production"
    ],
    "correct": 1,
    "explain": "Converse API uses a unified message format and handles history, tools, and streaming more easily. Strongest distractor: \"Lower per-token prices because Converse bypasses Bedrock usage billing entirely This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0058",
    "sub": "2.4.2"
  },
  {
    "mode": "comparison",
    "topic": "Foundation model selection",
    "q": "Bedrock On-Demand Inference differs from Provisioned Throughput in that:",
    "options": [
      "On-Demand requires a signed capacity contract before the first token",
      "On-Demand has no capacity to reserve; you pay per token",
      "On-Demand is limited to Bedrock batch inference jobs",
      "On-Demand and Provisioned Throughput bill and scale the same way"
    ],
    "correct": 1,
    "explain": "On-Demand = pay per use, no commitment; Provisioned = reserve capacity for predictable throughput. Strongest distractor: \"On-Demand requires a signed capacity contract before the first token\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "id": "genai-main-0059",
    "sub": "1.2.1"
  },
  {
    "mode": "exam",
    "topic": "FM API integrations",
    "q": "When invoking a model with streaming, the client should:",
    "options": [
      "Wait until the full completion arrives before rendering any tokens",
      "Process response chunks as they arrive for lower perceived latency",
      "Buffer stream events and replay them only for batch jobs",
      "Disable Guardrails so stream chunks skip policy evaluation"
    ],
    "correct": 1,
    "explain": "Streaming = process chunks as they arrive; improves perceived latency and UX for long answers. Strongest distractor: \"Wait until the full completion arrives before rendering any tokens\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.4",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0060",
    "sub": "2.4.2"
  },
  {
    "mode": "exam",
    "topic": "Foundation model selection",
    "q": "Which Bedrock capability lets you pin a foundation model version and shift traffic without changing client application code?",
    "options": [
      "Changing only the Region in each InvokeModel request with no inference profile. This shortcut is insufficient for regulated production workloads described above.",
      "An application inference profile that routes to a chosen foundation model or version.",
      "A hard-coded model ID string embedded only in custom model containers on ECS.",
      "Embedding selection limited to third-party models hosted outside Bedrock."
    ],
    "correct": 1,
    "explain": "Application inference profiles point callers at a model or version; Bedrock does not offer a separate “model alias” resource like some other services. Strongest distractor: \"Changing only the Region in each InvokeModel request with no inference profile. This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0061",
    "sub": "1.2.2"
  },
  {
    "mode": "exam",
    "topic": "Foundation model selection",
    "q": "For long-running embedding or video generation jobs that should not block the caller, which Bedrock invocation style fits best?",
    "options": [
      "Synchronous InvokeModel for every short interactive chat turn in the UI. This shortcut is insufficient for regulated production workloads described above.",
      "Asynchronous InvokeModel for supported modalities such as embeddings and video generation.",
      "InvokeModelWithResponseStream for overnight PDF summarization batch workloads in S3.",
      "ConverseStream for offline bulk embedding of millions of archive records."
    ],
    "correct": 1,
    "explain": "Asynchronous inference suits supported long-running embedding and video workloads; standard text summarization typically uses synchronous InvokeModel or Converse. Strongest distractor: \"Synchronous InvokeModel for every short interactive chat turn in the UI. This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0063",
    "sub": "1.2.1"
  },
  {
    "mode": "exam",
    "topic": "Cost optimization",
    "q": "To reduce latency for repeated prompts, you can use:",
    "options": [
      "Switch every repeated prompt to a larger foundation model",
      "Prompt caching (cache common prefix) where supported",
      "Move repeated chat traffic onto Bedrock batch inference",
      "Use asynchronous InvokeModel and discard cached prefixes"
    ],
    "correct": 1,
    "explain": "Prompt caching stores a repeated prefix; subsequent requests reuse it for lower latency and cost. Strongest distractor: \"Switch every repeated prompt to a larger foundation model\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "4.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0065",
    "sub": "4.1.4"
  },
  {
    "mode": "exam",
    "topic": "Vector store solutions",
    "q": "A Knowledge Base data source can be:",
    "options": [
      "A DynamoDB table as the required Knowledge Base data source",
      "S3, or other supported connectors (e.g., web crawler)",
      "An RDS instance that Bedrock queries with live SQL on each chat",
      "A Lambda function that returns embeddings without a data source"
    ],
    "correct": 1,
    "explain": "Knowledge Bases support S3 and other data sources; sync and chunk during ingestion. Strongest distractor: \"A DynamoDB table as the required Knowledge Base data source\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0066",
    "sub": "1.4.5"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "Number of documents retrieved (top-k) in RAG affects:",
    "options": [
      "Monthly Bedrock cost with no effect on retrieved context window size",
      "Relevance and context size (too few = missing context; too many = noise)",
      "Network latency of the embedding model endpoint in the Knowledge Base Region",
      "Which embedding model ID the Knowledge Base is allowed to call at query time"
    ],
    "correct": 1,
    "explain": "Top-k = how many chunks to pass to the model; tune for relevance vs. context window and noise. Strongest distractor: \"Monthly Bedrock cost with no effect on retrieved context window size\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0067",
    "sub": "1.5.3"
  },
  {
    "mode": "comparison",
    "topic": "Retrieval mechanisms",
    "q": "Semantic chunking vs. fixed-size chunking:",
    "options": [
      "Fixed-size chunking is the sole strategy Bedrock Knowledge Bases support",
      "Semantic respects boundaries (e.g., paragraphs); fixed-size is simpler",
      "Semantic chunking is available after a successful incremental sync",
      "Semantic and fixed-size chunking produce identical chunk boundaries"
    ],
    "correct": 1,
    "explain": "Semantic = split by meaning/paragraphs; fixed-size = by character/token count; both have tradeoffs. Strongest distractor: \"Fixed-size chunking is the sole strategy Bedrock Knowledge Bases support\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "id": "genai-main-0068",
    "sub": "1.5.1"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "To improve RAG answer quality when retrieval returns irrelevant chunks, you should:",
    "options": [
      "Switch to a larger generation model and leave retrieval unchanged",
      "Improve chunking, embeddings, or add re-ranking/metadata filters",
      "Raise top-k so more weakly related chunks enter the prompt",
      "Force numberOfResults to one even when the top chunk is off-topic"
    ],
    "correct": 1,
    "explain": "Better chunking, better embeddings, re-ranking, and metadata filters improve retrieval quality. Strongest distractor: \"Switch to a larger generation model and leave retrieval unchanged\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "1.5",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0069",
    "sub": "1.5.4"
  },
  {
    "mode": "exam",
    "topic": "Vector store solutions",
    "q": "Knowledge Base sync (ingestion) can be triggered:",
    "options": [
      "Once at Knowledge Base creation with no later ingestion runs",
      "On a schedule or on-demand (e.g., when S3 data changes)",
      "At application deploy time when Lambda environment variables change",
      "By a CloudWatch alarm that restarts the generation model"
    ],
    "correct": 1,
    "explain": "Ingestion can run on schedule or on-demand; some connectors support event-driven sync. Strongest distractor: \"Once at Knowledge Base creation with no later ingestion runs\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0070",
    "sub": "1.4.5"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "Vector similarity search returns chunks that:",
    "options": [
      "Match query keywords and ignore embedding distance scores",
      "Are closest in embedding space to the query embedding",
      "Are sampled at random from the Knowledge Base vector index",
      "Are the largest source documents ranked by byte length"
    ],
    "correct": 1,
    "explain": "Similarity search = compare query embedding to stored vectors; return nearest neighbors. Strongest distractor: \"Match query keywords and ignore embedding distance scores\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0071",
    "sub": "1.5.3"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "Using the same embedding model at ingest and query time is important because:",
    "options": [
      "It lowers embedding cost by mixing incompatible vector spaces",
      "Embeddings must be in the same space for meaningful similarity",
      "It speeds ingest by skipping query-time embedding model calls",
      "It lets Guardrails reuse document vectors as denied-topic text"
    ],
    "correct": 1,
    "explain": "Query and document embeddings must come from the same (or compatible) model for correct similarity. Strongest distractor: \"It lowers embedding cost by mixing incompatible vector spaces\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0072",
    "sub": "1.5.2"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "RAG hallucination can be reduced by:",
    "options": [
      "Raising temperature so the model invents more fluent citations",
      "Retrieving relevant context and asking the model to cite sources",
      "Increasing top-p and omitting retrieved passages from the prompt",
      "Sending a single unrelated document as the entire context window"
    ],
    "correct": 1,
    "explain": "Strong retrieval + source attribution and “answer only from context” prompts reduce hallucination. Strongest distractor: \"Raising temperature so the model invents more fluent citations\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0073",
    "sub": "1.5.3"
  },
  {
    "mode": "comparison",
    "topic": "Vector store solutions",
    "q": "OpenSearch Serverless as a vector store for Knowledge Bases provides:",
    "options": [
      "Keyword search with vector indexes disabled on the collection",
      "Vector search and optionally hybrid (keyword + vector)",
      "Invocation logging for Bedrock with no nearest-neighbor search",
      "Prompt caching for repeated retrieve queries"
    ],
    "correct": 1,
    "explain": "OpenSearch Serverless supports vector and hybrid search for RAG. Strongest distractor: \"Keyword search with vector indexes disabled on the collection\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0074",
    "sub": "1.4.1"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "A RAG pipeline typically sends to the FM:",
    "options": [
      "The user question with retrieved chunks stripped from the prompt body",
      "User question plus retrieved context (e.g., in system or user message)",
      "Embedding vectors with no natural-language question text included in the call",
      "Chunk metadata fields and no retrieved passage bodies in the prompt"
    ],
    "correct": 1,
    "explain": "Prompt = user question + retrieved text as context so the model can ground its answer. Strongest distractor: \"The user question with retrieved chunks stripped from the prompt body\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0075",
    "sub": "1.5.6"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "An agent's action group is linked to:",
    "options": [
      "The Knowledge Base vector index and no callable API schema",
      "An OpenAPI schema and a Lambda or API endpoint",
      "A streaming InvokeModel session with no tool definition",
      "A single foundation model ID shared by every action group"
    ],
    "correct": 1,
    "explain": "Action group = OpenAPI schema (parameters, paths) + Lambda or API backend for the agent to call. Strongest distractor: \"The Knowledge Base vector index and no callable API schema\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0076",
    "sub": "2.1.6"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "When the agent decides to call a tool, it:",
    "options": [
      "Ignores the tool payload and continues with the original user text",
      "Sends the tool result back to the model for the next reasoning step",
      "Writes the tool result to CloudWatch Logs and ends the agent turn",
      "Streams the tool JSON to the client without another model reasoning call"
    ],
    "correct": 1,
    "explain": "Tool output is fed back into the model so it can reason and optionally call more tools or respond. Strongest distractor: \"Ignores the tool payload and continues with the original user text\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0077",
    "sub": "2.1.6"
  },
  {
    "mode": "comparison",
    "topic": "Agentic AI integrations",
    "q": "Bedrock Agent vs. single InvokeModel call:",
    "options": [
      "No functional difference beyond the API operation name",
      "Agent can do multi-step reasoning, retrieval, and tool use",
      "Agents stream tokens while InvokeModel cannot return text",
      "InvokeModel is the supported path for tool use and agents are chat-only"
    ],
    "correct": 1,
    "explain": "Agents orchestrate multiple steps (reason, retrieve, call tools); single invoke is one call. Strongest distractor: \"No functional difference beyond the API operation name\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0078",
    "sub": "2.1.2"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Agent versioning and aliases help with:",
    "options": [
      "Cutting token cost by pinning production traffic to the DRAFT agent version",
      "Promoting a tested agent version (e.g., DRAFT to LIVE) without code change",
      "Enabling invocation logs after each production alias pointer change in the account",
      "Turning on response streaming automatically when an alias is created"
    ],
    "correct": 1,
    "explain": "Version and alias let you test in DRAFT then point LIVE to the new version for safe rollout. Strongest distractor: \"Cutting token cost by pinning production traffic to the DRAFT agent version\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0079",
    "sub": "2.1.3"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "If an action group Lambda throws an error, the agent typically:",
    "options": [
      "Ignores the Lambda error and fabricates a successful tool result",
      "Receives the error and can reason or retry or inform the user",
      "Stops the AWS account from calling Bedrock until the role is deleted",
      "Writes the stack trace to S3 and skips further model reasoning"
    ],
    "correct": 1,
    "explain": "Tool errors are returned to the model; it can adapt the response or try another action. Strongest distractor: \"Ignores the Lambda error and fabricates a successful tool result\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0080",
    "sub": "2.1.6"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Agent instructions (system prompt) should include:",
    "options": [
      "The foundation model display name and the AWS Region code",
      "Role, constraints, and how to use tools and knowledge",
      "Action group ARNs with no behavioral constraints",
      "The CloudWatch log group name used for invocation logs"
    ],
    "correct": 1,
    "explain": "Instructions define the agent's role, rules, and how to use tools/KB for consistent behavior. Strongest distractor: \"The foundation model display name and the AWS Region code\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0081",
    "sub": "2.1.3"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Prepared data sources for an agent refer to:",
    "options": [
      "Lambda layers that store prompt templates for the agent runtime",
      "Knowledge Bases (or other data sources) the agent can query",
      "S3 access logs collected after each completed agent session",
      "API Gateway usage plans that throttle Bedrock InvokeModel calls"
    ],
    "correct": 1,
    "explain": "Prepared data sources = Knowledge Bases (or similar) attached to the agent for retrieval. Strongest distractor: \"Lambda layers that store prompt templates for the agent runtime\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0082",
    "sub": "2.1.1"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "To limit what an agent can do, you should:",
    "options": [
      "Bind the agent to one foundation model and grant AdministratorAccess",
      "Restrict action groups and use Guardrails + instructions",
      "Enable streaming and leave tool permissions unrestricted",
      "Attach every Knowledge Base in the account to the agent"
    ],
    "correct": 1,
    "explain": "Limit tools (action groups), scope instructions, and apply Guardrails to keep agent in bounds. Strongest distractor: \"Bind the agent to one foundation model and grant AdministratorAccess\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0083",
    "sub": "2.1.3"
  },
  {
    "mode": "comparison",
    "topic": "Agentic AI integrations",
    "q": "Agentic workflow means:",
    "options": [
      "A single InvokeModel call that returns one completion to the client",
      "The agent autonomously plans and uses tools/KB over multiple steps",
      "A Bedrock batch job that summarizes overnight archive documents",
      "Token streaming from ConverseStream with no tool or retrieval loop"
    ],
    "correct": 1,
    "explain": "Agentic = agent decides when to retrieve, call tools, and respond over multiple turns. Strongest distractor: \"A single InvokeModel call that returns one completion to the client\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0084",
    "sub": "2.1.2"
  },
  {
    "mode": "exam",
    "topic": "Input output safety",
    "q": "Guardrail content filter thresholds (e.g., for violence) let you:",
    "options": [
      "Block harmful content at a fixed threshold you cannot change",
      "Set none/low/medium/high to tune sensitivity",
      "Allow harmful content through unless IAM denies InvokeModel",
      "Apply topic policies and ignore content-filter strength"
    ],
    "correct": 1,
    "explain": "Thresholds control how sensitive the filter is; higher = more strict. Strongest distractor: \"Block harmful content at a fixed threshold you cannot change\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0086",
    "sub": "3.1.2"
  },
  {
    "mode": "comparison",
    "topic": "Input output safety",
    "q": "Denied topics in a guardrail:",
    "options": [
      "Write denied-topic matches to CloudWatch and still return the answer",
      "Cause the guardrail to block or filter content about those topics",
      "Evaluate denied topics on input and skip output evaluation",
      "Redact PII and leave denied-topic text unchanged"
    ],
    "correct": 1,
    "explain": "Denied topics = content matching those topics can be blocked or filtered. Strongest distractor: \"Write denied-topic matches to CloudWatch and still return the answer\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0087",
    "sub": "3.1.1"
  },
  {
    "mode": "exam",
    "topic": "Input output safety",
    "q": "To redact PII in model output before showing the user, you use:",
    "options": [
      "S3 default encryption on the prompt archive bucket",
      "Guardrails PII filter with redact action",
      "IAM policies that deny s3:GetObject on training data",
      "A VPC endpoint with no content inspection on model output"
    ],
    "correct": 1,
    "explain": "Guardrails PII filter can detect and redact (e.g., mask) PII in input/output. Strongest distractor: \"S3 default encryption on the prompt archive bucket\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "3.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0088",
    "sub": "3.1.2"
  },
  {
    "mode": "exam",
    "topic": "Input output safety",
    "q": "Guardrails can be attached to:",
    "options": [
      "A single foundation model ID selected in the Bedrock console",
      "Bedrock model invocations and/or agents (configurable per use case)",
      "Agent aliases, with Guardrails unsupported on InvokeModel requests",
      "Knowledge Base sync jobs, and not on generation or Converse requests"
    ],
    "correct": 1,
    "explain": "Guardrails are applied when invoking models or when using agents; attach per flow. Strongest distractor: \"A single foundation model ID selected in the Bedrock console\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0089",
    "sub": "3.1.4"
  },
  {
    "mode": "exam",
    "topic": "Input output safety",
    "q": "Blocked word lists in Guardrails:",
    "options": [
      "Write matching phrases to logs and return the original text",
      "Block input or output containing those phrases",
      "Apply word lists as denied topics and skip exact phrase matches",
      "Scan S3 objects at ingest and skip runtime input/output checks"
    ],
    "correct": 1,
    "explain": "Word filters = block (or replace) specific words/phrases in content. Strongest distractor: \"Write matching phrases to logs and return the original text\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0090",
    "sub": "3.1.2"
  },
  {
    "mode": "exam",
    "topic": "Input output safety",
    "q": "Allowed topics in a guardrail:",
    "options": [
      "Log off-topic turns and still return unrestricted model output text",
      "Restrict conversation to only those topics; other content can be blocked",
      "Treat allowed topics as PII detectors with no conversational topic scope",
      "Evaluate allowed topics on model output and skip user input checks"
    ],
    "correct": 1,
    "explain": "Allowed topics = allowlist; content outside can be blocked to keep the model on-topic. Strongest distractor: \"Log off-topic turns and still return unrestricted model output text\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0091",
    "sub": "3.1.1"
  },
  {
    "mode": "comparison",
    "topic": "Input output safety",
    "q": "Using multiple guardrails (e.g., one for PII, one for content):",
    "options": [
      "Use one guardrail per invocation; combine PII, content, word, and topic policies in that resource",
      "Chain separate guardrail IDs on each InvokeModel call for every policy type in the account stack This shortcut is insufficient for regulated production workloads described above.",
      "Keep one guardrail per AWS account and share it across apps without versioning",
      "Attach Guardrails to agents and skip them on Converse and InvokeModel chat calls"
    ],
    "correct": 0,
    "explain": "Each InvokeModel, Converse, or Agent call applies at most one guardrail identifier/version. Combine policies in that guardrail instead of chaining multiple guardrail resources. Strongest distractor: \"Chain separate guardrail IDs on each InvokeModel call for every policy type in the account stack This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use.html",
    "id": "genai-main-0092",
    "sub": "3.1.4"
  },
  {
    "mode": "exam",
    "topic": "Input output safety",
    "q": "Guardrail versioning allows:",
    "options": [
      "Keep a single immutable guardrail with no draft or numbered versions",
      "Test changes (e.g., new version) before promoting to production",
      "Version word filters and leave topic policies on an unversioned draft",
      "Version denied topics and skip content-filter updates until launch"
    ],
    "correct": 1,
    "explain": "Create new versions of a guardrail, test, then point invocations to the new version. Strongest distractor: \"Keep a single immutable guardrail with no draft or numbered versions\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0093",
    "sub": "3.1.2"
  },
  {
    "mode": "exam",
    "topic": "Data security privacy",
    "q": "Customer-managed keys (CMK) for Bedrock encryption:",
    "options": [
      "Customer-managed keys are unsupported for Bedrock encryption",
      "Allow you to control key lifecycle and access in KMS",
      "Apply to S3 prompt archives and not to Bedrock service encryption",
      "Apply to agent aliases and not to model invocation payloads"
    ],
    "correct": 1,
    "explain": "You can use a CMK in KMS for Bedrock encryption at rest; you manage key policy. Strongest distractor: \"Customer-managed keys are unsupported for Bedrock encryption\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0095",
    "sub": "3.2.1"
  },
  {
    "mode": "exam",
    "topic": "Data security privacy",
    "q": "Least privilege for Bedrock usually means:",
    "options": [
      "Grant bedrock:* on * to every developer role in the production account for speed This shortcut is insufficient for regulated production workloads described above.",
      "IAM policies that allow only needed actions (e.g., InvokeModel for specific models)",
      "Rely on VPC security groups and omit Bedrock IAM invoke actions entirely",
      "Use Guardrails as a substitute for IAM InvokeModel permissions on models"
    ],
    "correct": 1,
    "explain": "Limit IAM to specific models and actions (e.g., invoke only required model IDs). Strongest distractor: \"Grant bedrock:* on * to every developer role in the production account for speed This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0096",
    "sub": "3.2.1"
  },
  {
    "mode": "comparison",
    "topic": "Data security privacy",
    "q": "PrivateLink for Bedrock enables:",
    "options": [
      "Public Bedrock hostnames with API keys embedded in mobile apps",
      "Private connectivity from your VPC to Bedrock without internet",
      "Cross-account RAM shares as a replacement for VPC endpoints",
      "CloudWatch dashboards that keep InvokeModel traffic on the internet"
    ],
    "correct": 1,
    "explain": "PrivateLink = private endpoint in your VPC; traffic stays within AWS network. Strongest distractor: \"Public Bedrock hostnames with API keys embedded in mobile apps\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0097",
    "sub": "3.2.1"
  },
  {
    "mode": "exam",
    "topic": "Data security privacy",
    "q": "To audit who invoked which Bedrock model, use:",
    "options": [
      "Guardrails intervention metrics as the audit trail of API callers",
      "CloudTrail (Bedrock API calls are logged)",
      "X-Ray traces with CloudTrail disabled in the account",
      "CloudWatch CPU metrics on the client Lambda function"
    ],
    "correct": 1,
    "explain": "CloudTrail logs API calls (who, what, when) for audit and compliance. Strongest distractor: \"Guardrails intervention metrics as the audit trail of API callers\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "3.2",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0098",
    "sub": "3.2.1"
  },
  {
    "mode": "exam",
    "topic": "Data security privacy",
    "q": "Data residency for Bedrock inference:",
    "options": [
      "Prompt data is copied to every commercial Region on each invoke",
      "Data stays in the region where you invoke (by design)",
      "Inference always runs in us-east-1 regardless of the client Region",
      "Residency is enforced by attaching a customer managed KMS key"
    ],
    "correct": 1,
    "explain": "Invoke in the region where you need residency; data is processed in that region. Strongest distractor: \"Prompt data is copied to every commercial Region on each invoke\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0099",
    "sub": "3.2.1"
  },
  {
    "mode": "exam",
    "topic": "Data security privacy",
    "q": "Service control policies (SCPs) can restrict Bedrock:",
    "options": [
      "A single IAM user policy inside one member account in the OU",
      "Across an OU (e.g., deny Bedrock in certain accounts)",
      "IAM permission boundaries, and not AWS Organizations SCPs",
      "VPC endpoint policies, and not AWS Organizations SCP denies"
    ],
    "correct": 1,
    "explain": "SCPs in Organizations can allow/deny Bedrock (or regions) for member accounts. Strongest distractor: \"A single IAM user policy inside one member account in the OU\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0100",
    "sub": "3.2.1"
  },
  {
    "mode": "comparison",
    "topic": "Data security privacy",
    "q": "Bedrock and PCI-DSS:",
    "options": [
      "Bedrock is out of scope for PCI workloads in every commercial Region worldwide",
      "Use encryption, VPC, IAM, Guardrails; validate with AWS compliance docs",
      "Enable encryption at rest and skip IAM, VPC endpoints, and Guardrails",
      "Attach Guardrails and treat PCI evidence and IAM reviews as optional"
    ],
    "correct": 1,
    "explain": "Use security controls and refer to AWS compliance documentation for PCI scope. Strongest distractor: \"Bedrock is out of scope for PCI workloads in every commercial Region worldwide\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0102",
    "sub": "3.2.1"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "API Gateway in front of Lambda that calls Bedrock helps with:",
    "options": [
      "Lower token cost by caching completions in the browser",
      "Throttling, auth, and a stable API for clients",
      "Token streaming from Bedrock with no client authentication",
      "Bedrock batch inference as the public chat front door"
    ],
    "correct": 1,
    "explain": "API Gateway = rate limiting, API keys/auth, and a single endpoint for your GenAI API. Strongest distractor: \"Lower token cost by caching completions in the browser\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0103",
    "sub": "2.2.1"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "For inference that exceeds Lambda timeout, use:",
    "options": [
      "Keep the call inside one Lambda invocation past the configured timeout",
      "Step Functions + Lambda (or ECS/Fargate) to orchestrate long runs",
      "Put API Gateway in front and leave the Lambda timeout value unchanged",
      "Switch the long-running job to on-demand interactive chat completions"
    ],
    "correct": 1,
    "explain": "Step Functions can orchestrate multi-step or long-running inference beyond Lambda limits. Strongest distractor: \"Keep the call inside one Lambda invocation past the configured timeout\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0104",
    "sub": "2.2.1"
  },
  {
    "mode": "comparison",
    "topic": "Model deployment",
    "q": "SageMaker vs. Bedrock for GenAI:",
    "options": [
      "Bedrock and SageMaker expose the same training, hosting, and tuning controls",
      "Bedrock = managed FMs; SageMaker = bring your own model, fine-tune, full control",
      "SageMaker is the streaming chat API and Bedrock cannot stream output tokens to clients",
      "Bedrock hosts embeddings and SageMaker cannot run any embedding model jobs"
    ],
    "correct": 1,
    "explain": "Bedrock = managed multi-tenant FMs; SageMaker = your infrastructure, your model, more control. Strongest distractor: \"Bedrock and SageMaker expose the same training, hosting, and tuning controls\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0105",
    "sub": "2.2.1"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "To A/B test two models in production, you can:",
    "options": [
      "Deploy one model and compare playground screenshots by hand after launch",
      "Route a percentage of traffic to each model (e.g., Lambda or API Gateway)",
      "Send both model variants through Bedrock batch inference overnight jobs",
      "Buy Provisioned Throughput for one model and skip production traffic splitting"
    ],
    "correct": 1,
    "explain": "Route by % traffic (e.g., 90% model A, 10% model B) to compare quality or latency. Strongest distractor: \"Deploy one model and compare playground screenshots by hand after launch\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0106",
    "sub": "2.2.1"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "Infrastructure as Code for a Bedrock-based app might include:",
    "options": [
      "Click-ops in the Bedrock console with no CloudFormation or Terraform stack",
      "Terraform or CloudFormation for Lambda, API Gateway, IAM, Bedrock access",
      "IAM users created by hand after each console model-access request is approved",
      "CloudWatch dashboards exported as the infrastructure definition of record"
    ],
    "correct": 1,
    "explain": "Define API Gateway, Lambda, IAM roles, and Bedrock permissions in IaC for reproducibility. Strongest distractor: \"Click-ops in the Bedrock console with no CloudFormation or Terraform stack\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.2",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0107",
    "sub": "2.2.1"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "Cold start for Lambda calling Bedrock is reduced by:",
    "options": [
      "Raising Lambda memory and leaving the function cold between chat requests",
      "Provisioned concurrency or keeping Lambda warm (e.g., periodic pings)",
      "Enabling response streaming on a cold Lambda start path with no warmers",
      "Moving interactive chat traffic onto Bedrock batch inference overnight"
    ],
    "correct": 1,
    "explain": "Provisioned concurrency or warm-up keeps runtimes ready; reduces cold start latency. Strongest distractor: \"Raising Lambda memory and leaving the function cold between chat requests\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0108",
    "sub": "2.2.1"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "To run your own fine-tuned model (e.g., from SageMaker) in production, you would typically:",
    "options": [
      "Import the SageMaker weights into Bedrock with no hosting endpoint",
      "Deploy on SageMaker real-time endpoint or in a container (ECS/EKS)",
      "Invoke the custom weights from Lambda with no model server",
      "Load the fine-tuned model as a Knowledge Base data source"
    ],
    "correct": 1,
    "explain": "Custom/fine-tuned models run on SageMaker endpoints or in your own containers. Strongest distractor: \"Import the SageMaker weights into Bedrock with no hosting endpoint\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0109",
    "sub": "2.2.1"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "Canary deployment for a GenAI API means:",
    "options": [
      "Ship one version to 100% of traffic as soon as unit tests pass in CI",
      "Route a small % of traffic to new version, then increase if healthy",
      "Send canary traffic through Bedrock batch jobs overnight with no live split",
      "Use asynchronous InvokeModel for the canary release and skip health checks"
    ],
    "correct": 1,
    "explain": "Canary = send a fraction of traffic to new version; monitor; then roll out fully. Strongest distractor: \"Ship one version to 100% of traffic as soon as unit tests pass in CI\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0110",
    "sub": "2.2.1"
  },
  {
    "mode": "comparison",
    "topic": "Model deployment",
    "q": "When to use ECS/Fargate vs. Lambda for Bedrock invocation:",
    "options": [
      "Use Lambda for every Bedrock caller, including multi-hour stateful workers",
      "Lambda for event-driven, short runs; ECS for long-running or stateful workers",
      "Use ECS for every chat request, including sub-second tool-calling turns in production",
      "Use Bedrock batch inference as the compute tier for live interactive chat"
    ],
    "correct": 1,
    "explain": "Lambda = event-driven, < 15 min; ECS = long-running, more control, stateful. Strongest distractor: \"Use Lambda for every Bedrock caller, including multi-hour stateful workers\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0111",
    "sub": "2.2.2"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "Key metrics to monitor for a Bedrock-based API include:",
    "options": [
      "Monthly invoice totals with no latency or throttle series",
      "Latency, error rate, token usage, and throttling",
      "Output token counts and no error or throttle metrics",
      "Guardrail version IDs with no invocation performance data"
    ],
    "correct": 1,
    "explain": "Monitor InvocationLatency, errors, token counts, and throttles for health and cost. Strongest distractor: \"Monthly invoice totals with no latency or throttle series\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0121",
    "sub": "4.3.2"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "To detect when a model response is off-topic or low quality, you can:",
    "options": [
      "Raise max_tokens so longer answers hide quality and grounding issues",
      "Log inputs/outputs (redacted) and use evaluation or Guardrails metrics",
      "Pin production to one model and skip quality sampling on live traffic",
      "Move evaluation traffic onto Bedrock batch jobs and ignore chat quality"
    ],
    "correct": 1,
    "explain": "Evaluate outputs (relevance, safety) and use Guardrails; log for analysis (with PII redaction). Strongest distractor: \"Raise max_tokens so longer answers hide quality and grounding issues\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0122",
    "sub": "4.3.6"
  },
  {
    "mode": "comparison",
    "topic": "Monitoring systems",
    "q": "X-Ray tracing for a GenAI request can show:",
    "options": [
      "Bedrock console screenshots of the selected model ID",
      "API Gateway → Lambda → Bedrock and latency per segment",
      "Lambda duration with no upstream or Bedrock subsegments",
      "Error counts with no per-hop latency on the request path"
    ],
    "correct": 1,
    "explain": "X-Ray traces the full request path and segment latency across services. Strongest distractor: \"Bedrock console screenshots of the selected model ID\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0123",
    "sub": "4.3.1"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "CloudWatch Logs for Bedrock invocations:",
    "options": [
      "Bedrock writes full prompts to CloudWatch Logs by default on each invoke",
      "Can be enabled; ensure PII/sensitive data is not logged or is redacted",
      "Invocation logging is available for batch jobs and not for interactive chat",
      "Invocation logging is available for agents and not for Converse requests"
    ],
    "correct": 1,
    "explain": "Logging can include request/response; redact or restrict for compliance. Strongest distractor: \"Bedrock writes full prompts to CloudWatch Logs by default on each invoke\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "4.3",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0124",
    "sub": "4.3.3"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "Which CloudWatch metric should anchor an alarm when client-side Bedrock API calls are failing?",
    "options": [
      "X-Ray trace count only, with no Amazon Bedrock namespace metrics.",
      "InvocationClientErrors in the Amazon Bedrock CloudWatch namespace.",
      "Guardrail intervention count alone, ignoring transport and throttle failures.",
      "CloudTrail event volume without a linked Bedrock CloudWatch metric filter."
    ],
    "correct": 1,
    "explain": "Monitor InvocationClientErrors (and related Bedrock invocation metrics) for client/API failure rates. Strongest distractor: \"X-Ray trace count only, with no Amazon Bedrock namespace metrics.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "id": "genai-main-0125",
    "sub": "4.3.6"
  },
  {
    "mode": "exam",
    "topic": "Evaluation systems",
    "q": "Evaluating RAG quality might include:",
    "options": [
      "P95 generate latency as the sole RAG quality score for the assistant",
      "Relevance of retrieved chunks and faithfulness of the answer to context",
      "Output token counts compared with the model context window size limit",
      "Monthly embedding storage cost for the Knowledge Base vector collection"
    ],
    "correct": 1,
    "explain": "Measure retrieval relevance and whether the answer is grounded in the retrieved context. Strongest distractor: \"P95 generate latency as the sole RAG quality score for the assistant\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0126",
    "sub": "5.1.6"
  },
  {
    "mode": "exam",
    "topic": "Evaluation systems",
    "q": "A/B test results for two models should compare:",
    "options": [
      "Token price per model with no quality or latency comparison",
      "Quality (e.g., relevance), latency, and cost",
      "P95 latency and skip relevance or cost on the golden set",
      "Output token counts as the A/B winner criterion"
    ],
    "correct": 1,
    "explain": "Compare quality metrics, latency, and cost to choose the best model or prompt. Strongest distractor: \"Token price per model with no quality or latency comparison\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0127",
    "sub": "5.1.1"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "Dashboard for a production GenAI app should include:",
    "options": [
      "A single offline evaluation score with no live traffic or cost metrics",
      "Request count, latency (p50/p99), error rate, token usage, cost",
      "Guardrail version history with no invocation, latency, or cost series",
      "The production model ID as the dashboard headline metric for operators"
    ],
    "correct": 1,
    "explain": "Operational dashboard = traffic, latency, errors, tokens, and cost for capacity and health. Strongest distractor: \"A single offline evaluation score with no live traffic or cost metrics\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0128",
    "sub": "4.3.3"
  },
  {
    "mode": "comparison",
    "topic": "Monitoring systems",
    "q": "Bedrock throttling (rate limits) means:",
    "options": [
      "Throttling is a billing alert and does not limit Bedrock request rate in the Region This shortcut is insufficient for regulated production workloads described above.",
      "Requests may be limited per second; use exponential backoff or Provisioned Throughput",
      "Throttling applies to Bedrock batch jobs and not to on-demand chat APIs",
      "Throttling applies to streaming APIs and not to synchronous InvokeModel"
    ],
    "correct": 1,
    "explain": "Bedrock has TPS limits; handle throttling with backoff or reserve capacity with Provisioned Throughput. Strongest distractor: \"Throttling is a billing alert and does not limit Bedrock request rate in the Region This shortcut is insufficient for regulated production workloads described above.\" — It does not satisfy the compliance, logging, and latency constraints described in the stem.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0129",
    "sub": "4.3.6"
  }
];
