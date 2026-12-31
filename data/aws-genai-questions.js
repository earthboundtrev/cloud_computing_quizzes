window.QUESTION_BANK_AWS_GENAI = [
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "To keep agent behavior consistent and controllable, you should: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0000. What is the best answer?",
    "options": [
      "Rely on use the default system prompt for accounts that already enabled model access in the console",
      "Configure instructions (system prompt) and guardrails",
      "Rely on use one action group if the knowledge base completed an incremental sync recently",
      "Rely on use streaming for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Instructions and guardrails shape agent behavior; use them for consistency and safety. Strongest distractor: \"Rely on use the default system prompt for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.4",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0012",
    "sub": "1.4.2"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "For a production GenAI app that must scale with traffic, a common pattern is: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0001. What is the best answer?",
    "options": [
      "Single EC2 instance only for accounts that already enabled model access in the console",
      "API Gateway + Lambda (or container) invoking Bedrock",
      "Rely on SageMaker real-time if the knowledge base completed an incremental sync recently",
      "Rely on batch for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "API Gateway + Lambda/container calling Bedrock = serverless, scalable; add caching and throttling as needed. Strongest distractor: \"Single EC2 instance only for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0017",
    "sub": "1.4.2"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "Amazon SageMaker JumpStart can be used for GenAI to: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0002. What is the best answer?",
    "options": [
      "Rely on Bedrock for accounts that already enabled model access in the console",
      "Deploy and fine-tune open-source FMs (e.g., Llama) on SageMaker",
      "Rely on Knowledge Bases if the knowledge base completed an incremental sync recently",
      "Rely on agents for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "JumpStart = deploy pre-built models (including LLMs) and fine-tune; alternative to Bedrock for bring-your-own. Strongest distractor: \"Rely on Bedrock for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0018",
    "sub": "1.4.3"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "When a Bedrock Agent uses a Knowledge Base, it: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0003. What is the best answer?",
    "options": [
      "Rely on calls action groups for accounts that already enabled model access in the console",
      "Can retrieve from the Knowledge Base and optionally call action groups",
      "Rely on streams if the knowledge base completed an incremental sync recently",
      "Rely on uses one model for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Agent can use both Knowledge Base (retrieval) and action groups (tools); configured in the agent. Strongest distractor: \"Rely on calls action groups for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0023",
    "sub": "1.5.3"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "For low-latency inference at high scale, a suitable option is: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0004. What is the best answer?",
    "options": [
      "Rely on Lambda with no concurrency for accounts that already enabled model access in the console",
      "Provisioned Throughput (dedicated capacity) or SageMaker real-time endpoint",
      "Rely on on-demand with no cache if the knowledge base completed an incremental sync recently",
      "Rely on batch for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Provisioned Throughput = dedicated capacity, predictable latency; SageMaker = custom models with dedicated instances. Strongest distractor: \"Rely on Lambda with no concurrency for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0026",
    "sub": "2.1.4"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "To trace and debug Bedrock invocations in production, you can use: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0005. What is the best answer?",
    "options": [
      "Rely on CloudWatch Logs for accounts that already enabled model access in the console",
      "AWS X-Ray (and CloudWatch) for tracing and metrics",
      "Rely on Guardrails if the knowledge base completed an incremental sync recently",
      "Rely on Knowledge Base logs for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "X-Ray = trace requests across services; CloudWatch = logs and metrics; use both for observability. Strongest distractor: \"Rely on CloudWatch Logs for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0027",
    "sub": "2.1.5"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "Hybrid search in a RAG context typically combines: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0006. What is the best answer?",
    "options": [
      "Rely on two embedding models for accounts that already enabled model access in the console",
      "Keyword (e.g., BM25) and semantic (vector) search",
      "Rely on vector search if the knowledge base completed an incremental sync recently",
      "Rely on keyword search for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Hybrid = keyword + vector; improves retrieval when exact terms or semantics matter. Strongest distractor: \"Rely on two embedding models for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0029",
    "sub": "1.5.3"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Agent memory (session state) in Bedrock Agents is used to: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0007. What is the best answer?",
    "options": [
      "Rely on store embeddings for accounts that already enabled model access in the console",
      "Persist conversation context across turns in the agent session",
      "Rely on cache model output if the knowledge base completed an incremental sync recently",
      "Rely on log actions for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Session state = store conversation history and context so the agent has memory across turns. Strongest distractor: \"Rely on store embeddings for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0030",
    "sub": "2.2.3"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "AWS Lambda is a good fit for Bedrock invocation when: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0008. What is the best answer?",
    "options": [
      "Rely on long-running batch for accounts that already enabled model access in the console",
      "Event-driven, variable load, and invocation fits within Lambda timeout",
      "Rely on real-time 24/7 if the knowledge base completed an incremental sync recently",
      "Rely on Provisioned Throughput for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Lambda = event-driven, scales automatically; ensure inference fits within 15 min timeout and memory limits. Strongest distractor: \"Rely on long-running batch for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "2.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0034",
    "sub": "2.4.4"
  },
  {
    "mode": "exam",
    "topic": "Vector store solutions",
    "q": "Metadata filtering in a Knowledge Base query allows you to: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0009. What is the best answer?",
    "options": [
      "Rely on filter by date for accounts that already enabled model access in the console",
      "Restrict retrieval to documents matching metadata (e.g., department, locale)",
      "Rely on filter by size if the knowledge base completed an incremental sync recently",
      "Rely on filter by model for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Metadata filters = narrow retrieval to chunks that match key-value filters; improves relevance. Strongest distractor: \"Rely on filter by date for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.4",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0036",
    "sub": "1.4.2"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Prepared prompts (prompt templates) in Bedrock Agents help with: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0010. What is the best answer?",
    "options": [
      "Rely on logging for accounts that already enabled model access in the console",
      "Consistent, reusable prompt structure and variables",
      "Rely on streaming if the knowledge base completed an incremental sync recently",
      "Rely on action groups for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Prepared prompts = templates with placeholders; standardize and reuse prompt structure. Strongest distractor: \"Rely on logging for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0037",
    "sub": "2.1.7"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "CloudWatch metrics for Bedrock can include: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0011. What is the best answer?",
    "options": [
      "Rely on cost for accounts that already enabled model access in the console",
      "Invocation count, latency, errors (by model, account)",
      "Rely on tokens if the knowledge base completed an incremental sync recently",
      "Rely on streaming for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Bedrock emits metrics (Invocations, InvocationLatency, etc.); use for monitoring and alarms. Strongest distractor: \"Rely on cost for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "2.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0039",
    "sub": "2.5.3"
  },
  {
    "mode": "exam",
    "topic": "Foundation model selection",
    "q": "Bedrock supports which type of models for text generation under enterprise IAM, audit logging, and a required multi-account deployment review. What is the best answer?",
    "options": [
      "Rely on Amazon models for accounts that already enabled model access in the console",
      "Amazon (Titan, etc.) and third-party (Anthropic, Cohere, Meta, etc.)",
      "Rely on open-source if the knowledge base completed an incremental sync recently",
      "Rely on custom for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Bedrock = multi-provider; Amazon Titan, Anthropic Claude, Cohere, Meta Llama, etc.; enable per model. Strongest distractor: \"Rely on Amazon models for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0040",
    "sub": "1.2.2"
  },
  {
    "mode": "exam",
    "topic": "Vector store solutions",
    "q": "When ingestion runs for a Bedrock Knowledge Base, it: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0013. What is the best answer?",
    "options": [
      "Rely on deletes data for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone",
      "Syncs data source (e.g., S3), chunks, generates embeddings, writes to vector store",
      "Rely on invokes the model if the knowledge base completed an incremental sync recently",
      "Rely on updates Guardrails for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Ingestion = read from data source, chunk, embed, store in vector store; run on schedule or on-demand. Strongest distractor: \"Rely on deletes data for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0041",
    "sub": "1.4.4"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Agent validation in Bedrock helps: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0014. What is the best answer?",
    "options": [
      "Rely on with cost for accounts that already enabled model access in the console",
      "Test the agent (e.g., test cases) before deployment",
      "Rely on with streaming if the knowledge base completed an incremental sync recently",
      "Rely on with action groups for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Validation = run test cases against the agent; ensure it behaves as expected before release. Strongest distractor: \"Rely on with cost for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0042",
    "sub": "3.2.2"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "Blue/green or canary deployment for a GenAI API is useful to: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0015. What is the best answer?",
    "options": [
      "Rely on reduce cost for accounts that already enabled model access in the console",
      "Roll out model or prompt changes with reduced risk",
      "Rely on increase latency if the knowledge base completed an incremental sync recently",
      "Rely on for batch for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Blue/green or canary = release new version to a subset; validate before full rollout. Strongest distractor: \"Rely on reduce cost for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "4.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0044",
    "sub": "4.1.3"
  },
  {
    "mode": "exam",
    "topic": "FM API integrations",
    "q": "Converse API in Bedrock provides: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0016. What is the best answer?",
    "options": [
      "Rely on single-turn invoke for accounts that already enabled model access in the console",
      "Unified chat interface (messages, tool use, streaming) for supported models",
      "Rely on embeddings if the knowledge base completed an incremental sync recently",
      "Rely on batch for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Converse API = multi-turn chat; send message history, optional tool config; simpler than raw InvokeModel for chat. Strongest distractor: \"Rely on single-turn invoke for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "4.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0046",
    "sub": "4.2.2"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "Re-ranking retrieved chunks before adding to the prompt can: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0017. What is the best answer?",
    "options": [
      "Rely on increase cost for accounts that already enabled model access in the console",
      "Improve relevance by scoring and selecting the best chunks",
      "Rely on decrease latency if the knowledge base completed an incremental sync recently",
      "Rely on reduce tokens for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Re-ranking = score retrieved chunks (e.g., with a cross-encoder) and keep top-k; better context for the FM. Strongest distractor: \"Rely on increase cost for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0047",
    "sub": "1.5.4"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Orchestration in a Bedrock Agent refers to: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0018. What is the best answer?",
    "options": [
      "Rely on streaming for accounts that already enabled model access in the console",
      "Coordinating model calls, retrieval, and tool use in a loop",
      "Rely on one action if the knowledge base completed an incremental sync recently",
      "Rely on logging for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Orchestration = agent loop: reason, retrieve (if KB), call tools, reason again until final response. Strongest distractor: \"Rely on streaming for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "4.3",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0048",
    "sub": "4.3.3"
  },
  {
    "mode": "exam",
    "topic": "Evaluation systems",
    "q": "Evaluating a GenAI application in production should include: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0019. What is the best answer?",
    "options": [
      "Rely on latency for accounts that already enabled model access in the console",
      "Relevance, safety, and user feedback (and latency/cost)",
      "Rely on cost if the knowledge base completed an incremental sync recently",
      "Rely on token count for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Evaluate quality (relevance, correctness), safety (guardrails), and operational metrics (latency, cost). Strongest distractor: \"Rely on latency for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0050",
    "sub": "4.3.4"
  },
  {
    "mode": "exam",
    "topic": "Cost optimization",
    "q": "Batch inference in Bedrock is suited for: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0020. What is the best answer?",
    "options": [
      "Rely on real-time chat for accounts that already enabled model access in the console",
      "Large volumes of non-urgent requests (e.g., overnight processing)",
      "Rely on streaming if the knowledge base completed an incremental sync recently",
      "Rely on single request for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Batch = process many inputs asynchronously; lower priority, cost-effective for bulk workloads. Strongest distractor: \"Rely on real-time chat for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "id": "genai-main-0051",
    "sub": "4.3.5"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "Source attribution in RAG responses helps with: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0021. What is the best answer?",
    "options": [
      "Rely on cost for accounts that already enabled model access in the console",
      "Showing which documents supported the answer (trust, compliance)",
      "Rely on latency if the knowledge base completed an incremental sync recently",
      "Rely on embedding for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Source attribution = cite retrieved chunks; improves trust and allows users to verify. Strongest distractor: \"Rely on cost for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0052",
    "sub": "1.5.3"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "Containerizing a GenAI app that calls Bedrock allows: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0022. What is the best answer?",
    "options": [
      "Rely on Lambda for accounts that already enabled model access in the console",
      "Consistent runtime and deployment (e.g., ECS, EKS, SageMaker)",
      "Rely on EC2 if the knowledge base completed an incremental sync recently",
      "Rely on serverless for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Containers = portable; run on ECS, EKS, SageMaker, or Lambda (container support) for consistent deployment. Strongest distractor: \"Rely on Lambda for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0054",
    "sub": "2.2.2"
  },
  {
    "mode": "comparison",
    "topic": "Foundation model selection",
    "q": "Which Bedrock API is used for embedding text into vectors under enterprise IAM, audit logging, and a required multi-account deployment review. What is the best answer?",
    "options": [
      "InvokeModel with a text FM for accounts that already enabled model access in the console",
      "InvokeModel with an embedding model (e.g., Titan Embeddings)",
      "Rely on Converse API if the knowledge base completed an incremental sync recently",
      "Rely on batch API for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Embedding models are invoked via InvokeModel; they take text input and return a vector array. Strongest distractor: \"InvokeModel with a text FM for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0056",
    "sub": "1.2.3"
  },
  {
    "mode": "exam",
    "topic": "Foundation model selection",
    "q": "Region availability for Bedrock models means: under enterprise IAM, audit logging, and a required multi-account deployment review. What is the best answer Ref ticket AWS-GENAI-0024. What is the best answer?",
    "options": [
      "All models are in all regions for accounts that already enabled model access in the console",
      "You must enable and use models in each region where they are offered",
      "Rely on us-east-1 has models if the knowledge base completed an incremental sync recently",
      "Region does not matter for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Model availability varies by region; enable and invoke in the region where the model is available. Strongest distractor: \"All models are in all regions for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0057",
    "sub": "4.3.5"
  },
  {
    "mode": "exam",
    "topic": "FM API integrations",
    "q": "What is the main benefit of using the Converse API instead of raw InvokeModel for chat The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0025. What is the best answer?",
    "options": [
      "Lower cost for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone",
      "Simpler message format and built-in support for multi-turn, tools, and streaming",
      "Faster only if the knowledge base completed an incremental sync recently for batch jobs that do not require streaming responses",
      "Rely on for batch for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Converse API uses a unified message format and handles history, tools, and streaming more easily. Strongest distractor: \"Lower cost for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "2.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0058",
    "sub": "2.4.2"
  },
  {
    "mode": "comparison",
    "topic": "Foundation model selection",
    "q": "Bedrock On-Demand Inference differs from Provisioned Throughput in that: The workload must stay within eu-west-1, keep Guardrails enabled, and produce auditor-ready CloudTrail evidence. Ref ticket AWS-GENAI-0026. What is the best answer?",
    "options": [
      "On-Demand requires a contract for accounts that already enabled model access in the console",
      "On-Demand has no capacity to reserve; you pay per token",
      "On-Demand is only for batch if the knowledge base completed an incremental sync recently",
      "There is no difference for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "On-Demand = pay per use, no commitment; Provisioned = reserve capacity for predictable throughput. Strongest distractor: \"On-Demand requires a contract for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "id": "genai-main-0059",
    "sub": "4.3.6"
  },
  {
    "mode": "exam",
    "topic": "FM API integrations",
    "q": "When invoking a model with streaming, the client should:",
    "options": [
      "Wait for the full response for accounts that already enabled model access in the console",
      "Process response chunks as they arrive for lower perceived latency",
      "Rely on use for batch if the knowledge base completed an incremental sync recently",
      "Disable Guardrails for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Streaming = process chunks as they arrive; improves perceived latency and UX for long answers. Strongest distractor: \"Wait for the full response for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Changing only the Region in each InvokeModel request.",
      "An application inference profile that routes to a chosen foundation model or version.",
      "A hard-coded model ID string embedded only in custom model containers.",
      "Embedding selection limited to third-party models hosted outside Bedrock."
    ],
    "correct": 1,
    "explain": "Application inference profiles point callers at a model or version; Bedrock does not offer a separate “model alias” resource like some other services. Strongest distractor: \"Changing only the Region in each InvokeModel request.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0061",
    "sub": "5.1.3"
  },
  {
    "mode": "exam",
    "topic": "Foundation model selection",
    "q": "Which parameter typically controls randomness in Bedrock text generation under enterprise IAM, audit logging, and a required multi-account deployment review. What is the best answer?",
    "options": [
      "Rely on model ID for accounts that already enabled model access in the console",
      "Temperature (and optionally top_p, top_k) in inference config",
      "Rely on region if the knowledge base completed an incremental sync recently",
      "Rely on timeout for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Temperature (and top_p/top_k) control sampling; higher = more random, lower = more deterministic. Strongest distractor: \"Rely on model ID for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0062",
    "sub": "5.1.4"
  },
  {
    "mode": "exam",
    "topic": "Foundation model selection",
    "q": "For long-running embedding or video generation jobs that should not block the caller, which Bedrock invocation style fits best?",
    "options": [
      "Synchronous InvokeModel for every short chat turn.",
      "Asynchronous InvokeModel for supported modalities such as embeddings and video generation.",
      "InvokeModelWithResponseStream for all batch PDF summarization.",
      "ConverseStream for offline bulk embedding of millions of records."
    ],
    "correct": 1,
    "explain": "Asynchronous inference suits supported long-running embedding and video workloads; standard text summarization typically uses synchronous InvokeModel or Converse. Strongest distractor: \"Synchronous InvokeModel for every short chat turn.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "5.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0063",
    "sub": "5.1.6"
  },
  {
    "mode": "comparison",
    "topic": "Foundation model selection",
    "q": "Amazon Titan Multimodal Embeddings can embed: under enterprise IAM, audit logging, and a required multi-account deployment review. What is the best answer?",
    "options": [
      "Rely on text for accounts that already enabled model access in the console",
      "Text and images (multimodal)",
      "Rely on images if the knowledge base completed an incremental sync recently",
      "Rely on audio for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Titan Multimodal Embeddings = embed both text and images for multimodal RAG or search. Strongest distractor: \"Rely on text for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0064",
    "sub": "1.2.1"
  },
  {
    "mode": "exam",
    "topic": "Cost optimization",
    "q": "To reduce latency for repeated prompts, you can use:",
    "options": [
      "Rely on larger models for accounts that already enabled model access in the console",
      "Prompt caching (cache common prefix) where supported",
      "Rely on batch if the knowledge base completed an incremental sync recently",
      "Rely on async for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Prompt caching stores a repeated prefix; subsequent requests reuse it for lower latency and cost. Strongest distractor: \"Rely on larger models for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0065",
    "sub": "1.2.1"
  },
  {
    "mode": "exam",
    "topic": "Vector store solutions",
    "q": "A Knowledge Base data source can be:",
    "options": [
      "Rely on DynamoDB for accounts that already enabled model access in the console",
      "S3, or other supported connectors (e.g., web crawler)",
      "Rely on RDS if the knowledge base completed an incremental sync recently",
      "Rely on Lambda for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Knowledge Bases support S3 and other data sources; sync and chunk during ingestion. Strongest distractor: \"Rely on DynamoDB for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Rely on cost for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone",
      "Relevance and context size (too few = missing context; too many = noise)",
      "Rely on latency if the knowledge base completed an incremental sync recently",
      "Rely on embedding model for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Top-k = how many chunks to pass to the model; tune for relevance vs. context window and noise. Strongest distractor: \"Rely on cost for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0067",
    "sub": "1.5.4"
  },
  {
    "mode": "comparison",
    "topic": "Retrieval mechanisms",
    "q": "Semantic chunking vs. fixed-size chunking:",
    "options": [
      "Rely on fixed-size is supported for accounts that already enabled model access in the console",
      "Semantic respects boundaries (e.g., paragraphs); fixed-size is simpler",
      "Rely on semantic if the knowledge base completed an incremental sync recently",
      "They are the same for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Semantic = split by meaning/paragraphs; fixed-size = by character/token count; both have tradeoffs. Strongest distractor: \"Rely on fixed-size is supported for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Rely on use a larger model for accounts that already enabled model access in the console",
      "Improve chunking, embeddings, or add re-ranking/metadata filters",
      "Rely on increase top-k if the knowledge base completed an incremental sync recently",
      "Rely on use one chunk for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Better chunking, better embeddings, re-ranking, and metadata filters improve retrieval quality. Strongest distractor: \"Rely on use a larger model for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.5",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0069",
    "sub": "1.5.1"
  },
  {
    "mode": "exam",
    "topic": "Vector store solutions",
    "q": "Knowledge Base sync (ingestion) can be triggered:",
    "options": [
      "Rely on manually once for accounts that already enabled model access in the console",
      "On a schedule or on-demand (e.g., when S3 data changes)",
      "Rely on at deploy time if the knowledge base completed an incremental sync recently",
      "Rely on by Lambda for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Ingestion can run on schedule or on-demand; some connectors support event-driven sync. Strongest distractor: \"Rely on manually once for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Match keywords only for accounts that already enabled model access in the console",
      "Are closest in embedding space to the query embedding",
      "Are random if the knowledge base completed an incremental sync recently",
      "Are largest for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Similarity search = compare query embedding to stored vectors; return nearest neighbors. Strongest distractor: \"Match keywords only for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0071",
    "sub": "1.5.2"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "Using the same embedding model at ingest and query time is important because:",
    "options": [
      "It reduces cost only for accounts that already enabled model access in the console",
      "Embeddings must be in the same space for meaningful similarity",
      "Rely on for speed if the knowledge base completed an incremental sync recently",
      "Rely on for Guardrails for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Query and document embeddings must come from the same (or compatible) model for correct similarity. Strongest distractor: \"It reduces cost only for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0072",
    "sub": "1.5.2"
  },
  {
    "mode": "exam",
    "topic": "Data validation pipelines",
    "q": "RAG hallucination can be reduced by:",
    "options": [
      "Rely on using a larger model for accounts that already enabled model access in the console",
      "Retrieving relevant context and asking the model to cite sources",
      "Rely on increasing temperature if the knowledge base completed an incremental sync recently",
      "Rely on using one document for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Strong retrieval + source attribution and “answer only from context” prompts reduce hallucination. Strongest distractor: \"Rely on using a larger model for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0073",
    "sub": "1.3.1"
  },
  {
    "mode": "comparison",
    "topic": "Data validation pipelines",
    "q": "OpenSearch Serverless as a vector store for Knowledge Bases provides:",
    "options": [
      "Rely on keyword search for accounts that already enabled model access in the console",
      "Vector search and optionally hybrid (keyword + vector)",
      "Rely on logging if the knowledge base completed an incremental sync recently",
      "Rely on caching for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "OpenSearch Serverless supports vector and hybrid search for RAG. Strongest distractor: \"Rely on keyword search for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "id": "genai-main-0074",
    "sub": "1.3.1"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "A RAG pipeline typically sends to the FM:",
    "options": [
      "Rely on the user question for accounts that already enabled model access in the console",
      "User question plus retrieved context (e.g., in system or user message)",
      "Rely on embeddings if the knowledge base completed an incremental sync recently",
      "Rely on metadata for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Prompt = user question + retrieved text as context so the model can ground its answer. Strongest distractor: \"Rely on the user question for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0075",
    "sub": "1.5.1"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "An agent's action group is linked to:",
    "options": [
      "Rely on the Knowledge Base for accounts that already enabled model access in the console",
      "An OpenAPI schema and a Lambda or API endpoint",
      "Rely on streaming if the knowledge base completed an incremental sync recently",
      "Rely on one model for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Action group = OpenAPI schema (parameters, paths) + Lambda or API backend for the agent to call. Strongest distractor: \"Rely on the Knowledge Base for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Ignores the result for accounts that already enabled model access in the console",
      "Sends the tool result back to the model for the next reasoning step",
      "Rely on logs it if the knowledge base completed an incremental sync recently",
      "Rely on streams it for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Tool output is fed back into the model so it can reason and optionally call more tools or respond. Strongest distractor: \"Ignores the result for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0077",
    "sub": "2.1.2"
  },
  {
    "mode": "comparison",
    "topic": "Agentic AI integrations",
    "q": "Bedrock Agent vs. single InvokeModel call:",
    "options": [
      "No difference for accounts that already enabled model access in the console",
      "Agent can do multi-step reasoning, retrieval, and tool use",
      "Rely on Agent streams if the knowledge base completed an incremental sync recently",
      "Rely on InvokeModel supports tools for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Agents orchestrate multiple steps (reason, retrieve, call tools); single invoke is one call. Strongest distractor: \"No difference for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "2.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0078",
    "sub": "2.1.6"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Agent versioning and aliases help with:",
    "options": [
      "Rely on cost for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone",
      "Promoting a tested agent version (e.g., DRAFT to LIVE) without code change",
      "Rely on logging if the knowledge base completed an incremental sync recently for batch jobs that do not require streaming responses",
      "Rely on streaming for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Version and alias let you test in DRAFT then point LIVE to the new version for safe rollout. Strongest distractor: \"Rely on cost for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0079",
    "sub": "2.1.6"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "If an action group Lambda throws an error, the agent typically:",
    "options": [
      "Ignores it for accounts that already enabled model access in the console",
      "Receives the error and can reason or retry or inform the user",
      "Rely on stops if the knowledge base completed an incremental sync recently",
      "Rely on logs for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Tool errors are returned to the model; it can adapt the response or try another action. Strongest distractor: \"Ignores it for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Rely on the model name for accounts that already enabled model access in the console",
      "Role, constraints, and how to use tools and knowledge",
      "Rely on action group names if the knowledge base completed an incremental sync recently",
      "Rely on region for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Instructions define the agent's role, rules, and how to use tools/KB for consistent behavior. Strongest distractor: \"Rely on the model name for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0081",
    "sub": "2.1.6"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Prepared data sources for an agent refer to:",
    "options": [
      "Rely on Lambda for accounts that already enabled model access in the console",
      "Knowledge Bases (or other data sources) the agent can query",
      "Rely on S3 if the knowledge base completed an incremental sync recently",
      "Rely on APIs for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Prepared data sources = Knowledge Bases (or similar) attached to the agent for retrieval. Strongest distractor: \"Rely on Lambda for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0082",
    "sub": "2.1.6"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "To limit what an agent can do, you should:",
    "options": [
      "Rely on use one model for accounts that already enabled model access in the console",
      "Restrict action groups and use Guardrails + instructions",
      "Rely on use streaming if the knowledge base completed an incremental sync recently",
      "Rely on use one Knowledge Base for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Limit tools (action groups), scope instructions, and apply Guardrails to keep agent in bounds. Strongest distractor: \"Rely on use one model for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0083",
    "sub": "2.1.6"
  },
  {
    "mode": "comparison",
    "topic": "Agentic AI integrations",
    "q": "Agentic workflow means:",
    "options": [
      "Rely on one API call for accounts that already enabled model access in the console",
      "The agent autonomously plans and uses tools/KB over multiple steps",
      "Rely on batch if the knowledge base completed an incremental sync recently",
      "Rely on streaming for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Agentic = agent decides when to retrieve, call tools, and respond over multiple turns. Strongest distractor: \"Rely on one API call for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0084",
    "sub": "2.1.6"
  },
  {
    "mode": "exam",
    "topic": "Input output safety",
    "q": "Guardrail content filter thresholds (e.g., for violence) let you:",
    "options": [
      "Rely on block everything for accounts that already enabled model access in the console",
      "Set none/low/medium/high to tune sensitivity",
      "Rely on allow everything if the knowledge base completed an incremental sync recently",
      "Rely on for topics for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Thresholds control how sensitive the filter is; higher = more strict. Strongest distractor: \"Rely on block everything for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Rely on log for accounts that already enabled model access in the console",
      "Cause the guardrail to block or filter content about those topics",
      "Rely on at input if the knowledge base completed an incremental sync recently",
      "Rely on for PII for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Denied topics = content matching those topics can be blocked or filtered. Strongest distractor: \"Rely on log for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0087",
    "sub": "3.1.2"
  },
  {
    "mode": "exam",
    "topic": "Input output safety",
    "q": "To redact PII in model output before showing the user, you use:",
    "options": [
      "Rely on encryption for accounts that already enabled model access in the console",
      "Guardrails PII filter with redact action",
      "Rely on IAM if the knowledge base completed an incremental sync recently",
      "Rely on VPC for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Guardrails PII filter can detect and redact (e.g., mask) PII in input/output. Strongest distractor: \"Rely on encryption for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0088",
    "sub": "3.1.1"
  },
  {
    "mode": "exam",
    "topic": "Input output safety",
    "q": "Guardrails can be attached to:",
    "options": [
      "Rely on one model for accounts that already enabled model access in the console",
      "Bedrock model invocations and/or agents (configurable per use case)",
      "Rely on agents if the knowledge base completed an incremental sync recently",
      "Rely on Knowledge Base for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Guardrails are applied when invoking models or when using agents; attach per flow. Strongest distractor: \"Rely on one model for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0089",
    "sub": "3.1.1"
  },
  {
    "mode": "exam",
    "topic": "Input output safety",
    "q": "Blocked word lists in Guardrails:",
    "options": [
      "Rely on log for accounts that already enabled model access in the console",
      "Block input or output containing those phrases",
      "Rely on for topics if the knowledge base completed an incremental sync recently",
      "Rely on at ingest for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Word filters = block (or replace) specific words/phrases in content. Strongest distractor: \"Rely on log for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0090",
    "sub": "3.1.1"
  },
  {
    "mode": "exam",
    "topic": "Input output safety",
    "q": "Allowed topics in a guardrail:",
    "options": [
      "Rely on log for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone",
      "Restrict conversation to only those topics; other content can be blocked",
      "Rely on for PII if the knowledge base completed an incremental sync recently",
      "Rely on at output for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Allowed topics = allowlist; content outside can be blocked to keep the model on-topic. Strongest distractor: \"Rely on log for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Chain separate guardrail IDs on each InvokeModel call for every policy type",
      "Rely on one guardrail per account if the knowledge base completed an incremental sync recently",
      "Rely on for agents for batch jobs that do not require streaming responses"
    ],
    "correct": 0,
    "explain": "Each InvokeModel, Converse, or Agent call applies at most one guardrail identifier/version. Combine policies in that guardrail instead of chaining multiple guardrail resources. Strongest distractor: \"Chain separate guardrail IDs on each InvokeModel call for every policy type\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use.html",
    "id": "genai-main-0092",
    "sub": "3.1.1"
  },
  {
    "mode": "exam",
    "topic": "Input output safety",
    "q": "Guardrail versioning allows:",
    "options": [
      "Rely on one version for accounts that already enabled model access in the console",
      "Test changes (e.g., new version) before promoting to production",
      "Rely on for word filters if the knowledge base completed an incremental sync recently",
      "Rely on for topics for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Create new versions of a guardrail, test, then point invocations to the new version. Strongest distractor: \"Rely on one version for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0093",
    "sub": "3.1.1"
  },
  {
    "mode": "exam",
    "topic": "Data security privacy",
    "q": "Customer-managed keys (CMK) for Bedrock encryption:",
    "options": [
      "Not supported for accounts that already enabled model access in the console",
      "Allow you to control key lifecycle and access in KMS",
      "Rely on for S3 if the knowledge base completed an incremental sync recently",
      "Rely on for agents for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "You can use a CMK in KMS for Bedrock encryption at rest; you manage key policy. Strongest distractor: \"Not supported for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0095",
    "sub": "3.2.3"
  },
  {
    "mode": "exam",
    "topic": "Data security privacy",
    "q": "Least privilege for Bedrock usually means:",
    "options": [
      "Grant bedrock:* to all for accounts that already enabled model access in the console",
      "IAM policies that allow only needed actions (e.g., InvokeModel for specific models)",
      "Rely on VPC if the knowledge base completed an incremental sync recently for batch jobs that do not require streaming responses",
      "Rely on Guardrails for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Limit IAM to specific models and actions (e.g., invoke only required model IDs). Strongest distractor: \"Grant bedrock:* to all for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0096",
    "sub": "3.2.3"
  },
  {
    "mode": "comparison",
    "topic": "Data security privacy",
    "q": "PrivateLink for Bedrock enables:",
    "options": [
      "Rely on public access for accounts that already enabled model access in the console",
      "Private connectivity from your VPC to Bedrock without internet",
      "Rely on cross-account if the knowledge base completed an incremental sync recently",
      "Rely on logging for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "PrivateLink = private endpoint in your VPC; traffic stays within AWS network. Strongest distractor: \"Rely on public access for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0097",
    "sub": "3.2.3"
  },
  {
    "mode": "exam",
    "topic": "Data security privacy",
    "q": "To audit who invoked which Bedrock model, use:",
    "options": [
      "Rely on Guardrails for accounts that already enabled model access in the console",
      "CloudTrail (Bedrock API calls are logged)",
      "Rely on X-Ray if the knowledge base completed an incremental sync recently",
      "Rely on CloudWatch for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "CloudTrail logs API calls (who, what, when) for audit and compliance. Strongest distractor: \"Rely on Guardrails for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Data always leaves the region for accounts that already enabled model access in the console",
      "Data stays in the region where you invoke (by design)",
      "Rely on in us-east-1 if the knowledge base completed an incremental sync recently",
      "Rely on with CMK for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Invoke in the region where you need residency; data is processed in that region. Strongest distractor: \"Data always leaves the region for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Rely on in one account for accounts that already enabled model access in the console",
      "Across an OU (e.g., deny Bedrock in certain accounts)",
      "Rely on for IAM if the knowledge base completed an incremental sync recently",
      "Rely on for VPC for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "SCPs in Organizations can allow/deny Bedrock (or regions) for member accounts. Strongest distractor: \"Rely on in one account for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0100",
    "sub": "3.2.1"
  },
  {
    "mode": "exam",
    "topic": "Data security privacy",
    "q": "Account A hosts a Bedrock Knowledge Base accessed by application roles in account B through private networking. Security requires least-privilege invoke from B without sharing root credentials. What cross-account pattern is correct?",
    "options": [
      "Attach a resource policy on the foundation model in account A that allows account B principals to InvokeModel without IAM roles",
      "In account B, grant the application role permission to assume a role in account A that is allowed bedrock:Retrieve and bedrock:InvokeModel on the KB and model ARNs",
      "Publish the knowledge base through AWS RAM like an S3 bucket policy and skip IAM in account B",
      "Share the organization root user MFA device with account B operators for faster debugging"
    ],
    "correct": 1,
    "explain": "Cross-account KB access uses IAM roles in the owning account; foundation models are not authorized through a standalone model resource policy alone. Strongest distractor: \"Attach a resource policy on the foundation model in account A that allows account B principals to InvokeModel without IAM roles\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "2.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_service-with-iam.html",
    "id": "genai-main-0101a",
    "sub": "2.3.3"
  },
  {
    "mode": "comparison",
    "topic": "Data security privacy",
    "q": "Bedrock and PCI-DSS:",
    "options": [
      "Bedrock is never used for PCI for accounts that already enabled model access in the console",
      "Use encryption, VPC, IAM, Guardrails; validate with AWS compliance docs",
      "Rely on encryption if the knowledge base completed an incremental sync recently",
      "Rely on Guardrails for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Use security controls and refer to AWS compliance documentation for PCI scope. Strongest distractor: \"Bedrock is never used for PCI for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Rely on cost for accounts that already enabled model access in the console",
      "Throttling, auth, and a stable API for clients",
      "Rely on streaming if the knowledge base completed an incremental sync recently",
      "Rely on batch for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "API Gateway = rate limiting, API keys/auth, and a single endpoint for your GenAI API. Strongest distractor: \"Rely on cost for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Rely on Lambda for accounts that already enabled model access in the console",
      "Step Functions + Lambda (or ECS/Fargate) to orchestrate long runs",
      "Rely on API Gateway if the knowledge base completed an incremental sync recently",
      "Rely on on-demand for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Step Functions can orchestrate multi-step or long-running inference beyond Lambda limits. Strongest distractor: \"Rely on Lambda for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "No difference for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone",
      "Bedrock = managed FMs; SageMaker = bring your own model, fine-tune, full control",
      "Rely on SageMaker has streaming if the knowledge base completed an incremental sync recently",
      "Rely on Bedrock has embeddings for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Bedrock = managed multi-tenant FMs; SageMaker = your infrastructure, your model, more control. Strongest distractor: \"No difference for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Rely on deploy one for accounts that already enabled model access in the console",
      "Route a percentage of traffic to each model (e.g., Lambda or API Gateway)",
      "Rely on use batch if the knowledge base completed an incremental sync recently",
      "Rely on use Provisioned Throughput for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Route by % traffic (e.g., 90% model A, 10% model B) to compare quality or latency. Strongest distractor: \"Rely on deploy one for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Rely on Bedrock console for accounts that already enabled model access in the console",
      "Terraform or CloudFormation for Lambda, API Gateway, IAM, Bedrock access",
      "Rely on IAM if the knowledge base completed an incremental sync recently for batch jobs that do not require streaming responses",
      "Rely on CloudWatch for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Define API Gateway, Lambda, IAM roles, and Bedrock permissions in IaC for reproducibility. Strongest distractor: \"Rely on Bedrock console for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Rely on increasing memory for accounts that already enabled model access in the console",
      "Provisioned concurrency or keeping Lambda warm (e.g., periodic pings)",
      "Rely on streaming if the knowledge base completed an incremental sync recently",
      "Rely on batch for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Provisioned concurrency or warm-up keeps runtimes ready; reduces cold start latency. Strongest distractor: \"Rely on increasing memory for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Rely on use Bedrock for accounts that already enabled model access in the console",
      "Deploy on SageMaker real-time endpoint or in a container (ECS/EKS)",
      "Rely on Lambda if the knowledge base completed an incremental sync recently",
      "Rely on Knowledge Base for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Custom/fine-tuned models run on SageMaker endpoints or in your own containers. Strongest distractor: \"Rely on use Bedrock for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0109",
    "sub": "2.2.2"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "Canary deployment for a GenAI API means:",
    "options": [
      "Rely on one version for accounts that already enabled model access in the console",
      "Route a small % of traffic to new version, then increase if healthy",
      "Rely on batch if the knowledge base completed an incremental sync recently",
      "Rely on async for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Canary = send a fraction of traffic to new version; monitor; then roll out fully. Strongest distractor: \"Rely on one version for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Always Lambda for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone",
      "Lambda for event-driven, short runs; ECS for long-running or stateful workers",
      "Always ECS if the knowledge base completed an incremental sync recently for batch jobs that do not require streaming responses",
      "Rely on for batch for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Lambda = event-driven, < 15 min; ECS = long-running, more control, stateful. Strongest distractor: \"Always Lambda for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0111",
    "sub": "2.2.1"
  },
  {
    "mode": "comparison",
    "topic": "Foundation model selection",
    "q": "For a proof-of-concept with low traffic, the most cost-effective option is usually: under enterprise IAM, audit logging, and a required multi-account deployment review. What is the best answer?",
    "options": [
      "Provisioned Throughput for accounts that already enabled model access in the console",
      "On-Demand or Serverless (pay per use, no commitment)",
      "Rely on batch if the knowledge base completed an incremental sync recently",
      "Rely on custom model for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "POC = low volume; on-demand/serverless avoids upfront commitment. Strongest distractor: \"Provisioned Throughput for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "id": "genai-main-0120",
    "sub": "1.2.4"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "Key metrics to monitor for a Bedrock-based API include:",
    "options": [
      "Rely on cost for accounts that already enabled model access in the console",
      "Latency, error rate, token usage, and throttling",
      "Rely on tokens if the knowledge base completed an incremental sync recently",
      "Rely on Guardrails for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Monitor InvocationLatency, errors, token counts, and throttles for health and cost. Strongest distractor: \"Rely on cost for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0121",
    "sub": "1.2.1"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "To detect when a model response is off-topic or low quality, you can:",
    "options": [
      "Rely on use more tokens for accounts that already enabled model access in the console",
      "Log inputs/outputs (redacted) and use evaluation or Guardrails metrics",
      "Rely on use one model if the knowledge base completed an incremental sync recently",
      "Rely on use batch for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Evaluate outputs (relevance, safety) and use Guardrails; log for analysis (with PII redaction). Strongest distractor: \"Rely on use more tokens for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0122",
    "sub": "3.2.1"
  },
  {
    "mode": "comparison",
    "topic": "Monitoring systems",
    "q": "X-Ray tracing for a GenAI request can show:",
    "options": [
      "Rely on Bedrock for accounts that already enabled model access in the console",
      "API Gateway → Lambda → Bedrock and latency per segment",
      "Rely on Lambda if the knowledge base completed an incremental sync recently",
      "Rely on errors for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "X-Ray traces the full request path and segment latency across services. Strongest distractor: \"Rely on Bedrock for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0123",
    "sub": "3.2.1"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "CloudWatch Logs for Bedrock invocations:",
    "options": [
      "Always log full prompts by default for accounts that already enabled model access in the console",
      "Can be enabled; ensure PII/sensitive data is not logged or is redacted",
      "Rely on for batch if the knowledge base completed an incremental sync recently",
      "Rely on for agents for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Logging can include request/response; redact or restrict for compliance. Strongest distractor: \"Always log full prompts by default for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "4.3",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0124",
    "sub": "4.3.2"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "Which CloudWatch metric should anchor an alarm when client-side Bedrock API calls are failing?",
    "options": [
      "X-Ray trace count only, with no Bedrock namespace metrics.",
      "InvocationClientErrors in the Amazon Bedrock CloudWatch namespace.",
      "Guardrail intervention count alone, ignoring transport failures.",
      "CloudTrail event volume without a linked Bedrock metric filter."
    ],
    "correct": 1,
    "explain": "Monitor InvocationClientErrors (and related Bedrock invocation metrics) for client/API failure rates. Strongest distractor: \"X-Ray trace count only, with no Bedrock namespace metrics.\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "id": "genai-main-0125",
    "sub": "4.3.3"
  },
  {
    "mode": "exam",
    "topic": "Evaluation systems",
    "q": "Evaluating RAG quality might include:",
    "options": [
      "Rely on latency for accounts that already enabled model access in the console",
      "Relevance of retrieved chunks and faithfulness of the answer to context",
      "Rely on token count if the knowledge base completed an incremental sync recently",
      "Rely on cost for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Measure retrieval relevance and whether the answer is grounded in the retrieved context. Strongest distractor: \"Rely on latency for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0126",
    "sub": "3.2.1"
  },
  {
    "mode": "exam",
    "topic": "Evaluation systems",
    "q": "A/B test results for two models should compare:",
    "options": [
      "Rely on cost for accounts that already enabled model access in the console",
      "Quality (e.g., relevance), latency, and cost",
      "Rely on latency if the knowledge base completed an incremental sync recently",
      "Rely on tokens for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Compare quality metrics, latency, and cost to choose the best model or prompt. Strongest distractor: \"Rely on cost for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0127",
    "sub": "3.2.1"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "Dashboard for a production GenAI app should include:",
    "options": [
      "Rely on score for accounts that already enabled model access in the console",
      "Request count, latency (p50/p99), error rate, token usage, cost",
      "Rely on Guardrails if the knowledge base completed an incremental sync recently",
      "Rely on model ID for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Operational dashboard = traffic, latency, errors, tokens, and cost for capacity and health. Strongest distractor: \"Rely on score for accounts that already enabled model access in the console\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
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
      "Rely on cost for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone",
      "Requests may be limited per second; use exponential backoff or Provisioned Throughput",
      "Rely on for batch if the knowledge base completed an incremental sync recently for batch jobs that do not require streaming responses",
      "Rely on for streaming for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Bedrock has TPS limits; handle throttling with backoff or reserve capacity with Provisioned Throughput. Strongest distractor: \"Rely on cost for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone\" — It ignores the residency, audit logging, and latency obligations described in the stem.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "id": "genai-main-0129",
    "sub": "4.3.4"
  }
];
