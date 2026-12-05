window.QUESTION_BANK_AWS_GENAI = [
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "To keep agent behavior consistent and controllable, you should:",
    "options": [
      "Only use the default system prompt for accounts that already enabled model access in the console",
      "Configure instructions (system prompt) and guardrails",
      "Only use one action group if the knowledge base completed an incremental sync recently",
      "Only use streaming for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Instructions and guardrails shape agent behavior; use them for consistency and safety.",
    "obj": "2.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0012"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "For a production GenAI app that must scale with traffic, a common pattern is:",
    "options": [
      "Single EC2 instance only for accounts that already enabled model access in the console",
      "API Gateway + Lambda (or container) invoking Bedrock",
      "Only SageMaker real-time if the knowledge base completed an incremental sync recently",
      "Only batch for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "API Gateway + Lambda/container calling Bedrock = serverless, scalable; add caching and throttling as needed.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0017"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "Amazon SageMaker JumpStart can be used for GenAI to:",
    "options": [
      "Only Bedrock for accounts that already enabled model access in the console",
      "Deploy and fine-tune open-source FMs (e.g., Llama) on SageMaker",
      "Only Knowledge Bases if the knowledge base completed an incremental sync recently",
      "Only agents for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "JumpStart = deploy pre-built models (including LLMs) and fine-tune; alternative to Bedrock for bring-your-own.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0018"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "When a Bedrock Agent uses a Knowledge Base, it:",
    "options": [
      "Only calls action groups for accounts that already enabled model access in the console",
      "Can retrieve from the Knowledge Base and optionally call action groups",
      "Only streams if the knowledge base completed an incremental sync recently",
      "Only uses one model for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Agent can use both Knowledge Base (retrieval) and action groups (tools); configured in the agent.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0023"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "For low-latency inference at high scale, a suitable option is:",
    "options": [
      "Only Lambda with no concurrency for accounts that already enabled model access in the console",
      "Provisioned Throughput (dedicated capacity) or SageMaker real-time endpoint",
      "Only on-demand with no cache if the knowledge base completed an incremental sync recently",
      "Only batch for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Provisioned Throughput = dedicated capacity, predictable latency; SageMaker = custom models with dedicated instances.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0026"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "To trace and debug Bedrock invocations in production, you can use:",
    "options": [
      "Only CloudWatch Logs for accounts that already enabled model access in the console",
      "AWS X-Ray (and CloudWatch) for tracing and metrics",
      "Only Guardrails if the knowledge base completed an incremental sync recently",
      "Only Knowledge Base logs for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "X-Ray = trace requests across services; CloudWatch = logs and metrics; use both for observability.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0027"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "Hybrid search in a RAG context typically combines:",
    "options": [
      "Only two embedding models for accounts that already enabled model access in the console",
      "Keyword (e.g., BM25) and semantic (vector) search",
      "Only vector search if the knowledge base completed an incremental sync recently",
      "Only keyword search for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Hybrid = keyword + vector; improves retrieval when exact terms or semantics matter.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0029"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Agent memory (session state) in Bedrock Agents is used to:",
    "options": [
      "Only store embeddings for accounts that already enabled model access in the console",
      "Persist conversation context across turns",
      "Only cache model output if the knowledge base completed an incremental sync recently",
      "Only log actions for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Session state = store conversation history and context so the agent has memory across turns.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0030"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "AWS Lambda is a good fit for Bedrock invocation when:",
    "options": [
      "Only long-running batch for accounts that already enabled model access in the console",
      "Event-driven, variable load, and invocation fits within Lambda timeout",
      "Only real-time 24/7 if the knowledge base completed an incremental sync recently",
      "Only Provisioned Throughput for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Lambda = event-driven, scales automatically; ensure inference fits within 15 min timeout and memory limits.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0034"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "Metadata filtering in a Knowledge Base query allows you to:",
    "options": [
      "Only filter by date for accounts that already enabled model access in the console",
      "Restrict retrieval to documents matching metadata (e.g., department, locale)",
      "Only filter by size if the knowledge base completed an incremental sync recently",
      "Only filter by model for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Metadata filters = narrow retrieval to chunks that match key-value filters; improves relevance.",
    "obj": "1.5",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0036"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Prepared prompts (prompt templates) in Bedrock Agents help with:",
    "options": [
      "Only logging for accounts that already enabled model access in the console",
      "Consistent, reusable prompt structure and variables",
      "Only streaming if the knowledge base completed an incremental sync recently",
      "Only action groups for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Prepared prompts = templates with placeholders; standardize and reuse prompt structure.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0037"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "CloudWatch metrics for Bedrock can include:",
    "options": [
      "Only cost for accounts that already enabled model access in the console",
      "Invocation count, latency, errors (by model, account)",
      "Only tokens if the knowledge base completed an incremental sync recently",
      "Only streaming for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Bedrock emits metrics (Invocations, InvocationLatency, etc.); use for monitoring and alarms.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0039"
  },
  {
    "mode": "exam",
    "topic": "Foundation model selection",
    "q": "Bedrock supports which type of models for text generation?",
    "options": [
      "Only Amazon models for accounts that already enabled model access in the console",
      "Amazon (Titan, etc.) and third-party (Anthropic, Cohere, Meta, etc.)",
      "Only open-source if the knowledge base completed an incremental sync recently",
      "Only custom for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Bedrock = multi-provider; Amazon Titan, Anthropic Claude, Cohere, Meta Llama, etc.; enable per model.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0040"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "When ingestion runs for a Bedrock Knowledge Base, it:",
    "options": [
      "Only deletes data for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone",
      "Syncs data source (e.g., S3), chunks, generates embeddings, writes to vector store",
      "Only invokes the model if the knowledge base completed an incremental sync recently",
      "Only updates Guardrails for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Ingestion = read from data source, chunk, embed, store in vector store; run on schedule or on-demand.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0041"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Agent validation in Bedrock helps:",
    "options": [
      "Only with cost for accounts that already enabled model access in the console",
      "Test the agent (e.g., test cases) before deployment",
      "Only with streaming if the knowledge base completed an incremental sync recently",
      "Only with action groups for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Validation = run test cases against the agent; ensure it behaves as expected before release.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0042"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "Blue/green or canary deployment for a GenAI API is useful to:",
    "options": [
      "Only reduce cost for accounts that already enabled model access in the console",
      "Roll out model or prompt changes with reduced risk",
      "Only increase latency if the knowledge base completed an incremental sync recently",
      "Only for batch for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Blue/green or canary = release new version to a subset; validate before full rollout.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0044"
  },
  {
    "mode": "exam",
    "topic": "Foundation model selection",
    "q": "Converse API in Bedrock provides:",
    "options": [
      "Only single-turn invoke for accounts that already enabled model access in the console",
      "Unified chat interface (messages, tool use, streaming) for supported models",
      "Only embeddings if the knowledge base completed an incremental sync recently",
      "Only batch for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Converse API = multi-turn chat; send message history, optional tool config; simpler than raw InvokeModel for chat.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0046"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "Re-ranking retrieved chunks before adding to the prompt can:",
    "options": [
      "Only increase cost for accounts that already enabled model access in the console",
      "Improve relevance by scoring and selecting the best chunks",
      "Only decrease latency if the knowledge base completed an incremental sync recently",
      "Only reduce tokens for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Re-ranking = score retrieved chunks (e.g., with a cross-encoder) and keep top-k; better context for the FM.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0047"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Orchestration in a Bedrock Agent refers to:",
    "options": [
      "Only streaming for accounts that already enabled model access in the console",
      "Coordinating model calls, retrieval, and tool use in a loop",
      "Only one action if the knowledge base completed an incremental sync recently",
      "Only logging for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Orchestration = agent loop: reason, retrieve (if KB), call tools, reason again until final response.",
    "obj": "2.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0048"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "Evaluating a GenAI application in production should include:",
    "options": [
      "Only latency for accounts that already enabled model access in the console",
      "Relevance, safety, and user feedback (and latency/cost)",
      "Only cost if the knowledge base completed an incremental sync recently",
      "Only token count for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Evaluate quality (relevance, correctness), safety (guardrails), and operational metrics (latency, cost).",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0050"
  },
  {
    "mode": "exam",
    "topic": "Foundation model selection",
    "q": "Batch inference in Bedrock is suited for:",
    "options": [
      "Only real-time chat for accounts that already enabled model access in the console",
      "Large volumes of non-urgent requests (e.g., overnight processing)",
      "Only streaming if the knowledge base completed an incremental sync recently",
      "Only single request for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Batch = process many inputs asynchronously; lower priority, cost-effective for bulk workloads.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/provisioned-throughput.html",
    "id": "genai-main-0051"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "Source attribution in RAG responses helps with:",
    "options": [
      "Only cost for accounts that already enabled model access in the console",
      "Showing which documents supported the answer (trust, compliance)",
      "Only latency if the knowledge base completed an incremental sync recently",
      "Only embedding for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Source attribution = cite retrieved chunks; improves trust and allows users to verify.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0052"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "Containerizing a GenAI app that calls Bedrock allows:",
    "options": [
      "Only Lambda for accounts that already enabled model access in the console",
      "Consistent runtime and deployment (e.g., ECS, EKS, SageMaker)",
      "Only EC2 if the knowledge base completed an incremental sync recently",
      "Only serverless for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Containers = portable; run on ECS, EKS, SageMaker, or Lambda (container support) for consistent deployment.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0054"
  },
  {
    "mode": "comparison",
    "topic": "Foundation model selection",
    "q": "Which Bedrock API is used for embedding text into vectors?",
    "options": [
      "InvokeModel with a text FM for accounts that already enabled model access in the console",
      "InvokeModel with an embedding model (e.g., Titan Embeddings)",
      "Only Converse API if the knowledge base completed an incremental sync recently",
      "Only batch API for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Embedding models are invoked via InvokeModel; they take text input and return a vector array.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0056"
  },
  {
    "mode": "exam",
    "topic": "Foundation model selection",
    "q": "Region availability for Bedrock models means:",
    "options": [
      "All models are in all regions for accounts that already enabled model access in the console",
      "You must enable and use models in each region where they are offered",
      "Only us-east-1 has models if the knowledge base completed an incremental sync recently",
      "Region does not matter for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Model availability varies by region; enable and invoke in the region where the model is available.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0057"
  },
  {
    "mode": "exam",
    "topic": "Foundation model selection",
    "q": "What is the main benefit of using the Converse API instead of raw InvokeModel for chat?",
    "options": [
      "Lower cost for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone",
      "Simpler message format and built-in support for multi-turn, tools, and streaming",
      "Faster only if the knowledge base completed an incremental sync recently for batch jobs that do not require streaming responses",
      "Only for batch for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Converse API uses a unified message format and handles history, tools, and streaming more easily.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0058"
  },
  {
    "mode": "comparison",
    "topic": "Foundation model selection",
    "q": "Bedrock On-Demand Inference differs from Provisioned Throughput in that:",
    "options": [
      "On-Demand requires a contract for accounts that already enabled model access in the console",
      "On-Demand has no capacity to reserve; you pay per token",
      "On-Demand is only for batch if the knowledge base completed an incremental sync recently",
      "There is no difference for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "On-Demand = pay per use, no commitment; Provisioned = reserve capacity for predictable throughput.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/provisioned-throughput.html",
    "id": "genai-main-0059"
  },
  {
    "mode": "exam",
    "topic": "Foundation model selection",
    "q": "When invoking a model with streaming, the client should:",
    "options": [
      "Wait for the full response for accounts that already enabled model access in the console",
      "Process response chunks as they arrive for lower perceived latency",
      "Only use for batch if the knowledge base completed an incremental sync recently",
      "Disable Guardrails for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Streaming = process chunks as they arrive; improves perceived latency and UX for long answers.",
    "obj": "1.2",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0060"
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
    "explain": "Application inference profiles point callers at a model or version; Bedrock does not offer a separate “model alias” resource like some other services.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0061"
  },
  {
    "mode": "exam",
    "topic": "Foundation model selection",
    "q": "Which parameter typically controls randomness in Bedrock text generation?",
    "options": [
      "Only model ID for accounts that already enabled model access in the console",
      "Temperature (and optionally top_p, top_k) in inference config",
      "Only region if the knowledge base completed an incremental sync recently",
      "Only timeout for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Temperature (and top_p/top_k) control sampling; higher = more random, lower = more deterministic.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0062"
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
    "explain": "Asynchronous inference suits supported long-running embedding and video workloads; standard text summarization typically uses synchronous InvokeModel or Converse.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0063"
  },
  {
    "mode": "comparison",
    "topic": "Foundation model selection",
    "q": "Amazon Titan Multimodal Embeddings can embed:",
    "options": [
      "Only text for accounts that already enabled model access in the console",
      "Text and images (multimodal)",
      "Only images if the knowledge base completed an incremental sync recently",
      "Only audio for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Titan Multimodal Embeddings = embed both text and images for multimodal RAG or search.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0064"
  },
  {
    "mode": "exam",
    "topic": "Foundation model selection",
    "q": "To reduce latency for repeated prompts, you can use:",
    "options": [
      "Only larger models for accounts that already enabled model access in the console",
      "Prompt caching (cache common prefix) where supported",
      "Only batch if the knowledge base completed an incremental sync recently",
      "Only async for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Prompt caching stores a repeated prefix; subsequent requests reuse it for lower latency and cost.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0065"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "A Knowledge Base data source can be:",
    "options": [
      "Only DynamoDB for accounts that already enabled model access in the console",
      "S3, or other supported connectors (e.g., web crawler)",
      "Only RDS if the knowledge base completed an incremental sync recently",
      "Only Lambda for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Knowledge Bases support S3 and other data sources; sync and chunk during ingestion.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0066"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "Number of documents retrieved (top-k) in RAG affects:",
    "options": [
      "Only cost for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone",
      "Relevance and context size (too few = missing context; too many = noise)",
      "Only latency if the knowledge base completed an incremental sync recently",
      "Only embedding model for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Top-k = how many chunks to pass to the model; tune for relevance vs. context window and noise.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0067"
  },
  {
    "mode": "comparison",
    "topic": "Retrieval mechanisms",
    "q": "Semantic chunking vs. fixed-size chunking:",
    "options": [
      "Only fixed-size is supported for accounts that already enabled model access in the console",
      "Semantic respects boundaries (e.g., paragraphs); fixed-size is simpler",
      "Only semantic if the knowledge base completed an incremental sync recently",
      "They are the same for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Semantic = split by meaning/paragraphs; fixed-size = by character/token count; both have tradeoffs.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/provisioned-throughput.html",
    "id": "genai-main-0068"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "To improve RAG answer quality when retrieval returns irrelevant chunks, you should:",
    "options": [
      "Only use a larger model for accounts that already enabled model access in the console",
      "Improve chunking, embeddings, or add re-ranking/metadata filters",
      "Only increase top-k if the knowledge base completed an incremental sync recently",
      "Only use one chunk for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Better chunking, better embeddings, re-ranking, and metadata filters improve retrieval quality.",
    "obj": "1.5",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0069"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "Knowledge Base sync (ingestion) can be triggered:",
    "options": [
      "Only manually once for accounts that already enabled model access in the console",
      "On a schedule or on-demand (e.g., when S3 data changes)",
      "Only at deploy time if the knowledge base completed an incremental sync recently",
      "Only by Lambda for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Ingestion can run on schedule or on-demand; some connectors support event-driven sync.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0070"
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
    "explain": "Similarity search = compare query embedding to stored vectors; return nearest neighbors.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0071"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "Using the same embedding model at ingest and query time is important because:",
    "options": [
      "It reduces cost only for accounts that already enabled model access in the console",
      "Embeddings must be in the same space for meaningful similarity",
      "Only for speed if the knowledge base completed an incremental sync recently",
      "Only for Guardrails for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Query and document embeddings must come from the same (or compatible) model for correct similarity.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0072"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "RAG hallucination can be reduced by:",
    "options": [
      "Only using a larger model for accounts that already enabled model access in the console",
      "Retrieving relevant context and asking the model to cite sources",
      "Only increasing temperature if the knowledge base completed an incremental sync recently",
      "Only using one document for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Strong retrieval + source attribution and “answer only from context” prompts reduce hallucination.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0073"
  },
  {
    "mode": "comparison",
    "topic": "Vector store solutions",
    "q": "OpenSearch Serverless as a vector store for Knowledge Bases provides:",
    "options": [
      "Only keyword search for accounts that already enabled model access in the console",
      "Vector search and optionally hybrid (keyword + vector)",
      "Only logging if the knowledge base completed an incremental sync recently",
      "Only caching for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "OpenSearch Serverless supports vector and hybrid search for RAG.",
    "obj": "1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0074"
  },
  {
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "q": "A RAG pipeline typically sends to the FM:",
    "options": [
      "Only the user question for accounts that already enabled model access in the console",
      "User question plus retrieved context (e.g., in system or user message)",
      "Only embeddings if the knowledge base completed an incremental sync recently",
      "Only metadata for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Prompt = user question + retrieved text as context so the model can ground its answer.",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0075"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "An agent's action group is linked to:",
    "options": [
      "Only the Knowledge Base for accounts that already enabled model access in the console",
      "An OpenAPI schema and a Lambda or API endpoint",
      "Only streaming if the knowledge base completed an incremental sync recently",
      "Only one model for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Action group = OpenAPI schema (parameters, paths) + Lambda or API backend for the agent to call.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0076"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "When the agent decides to call a tool, it:",
    "options": [
      "Ignores the result for accounts that already enabled model access in the console",
      "Sends the tool result back to the model for the next reasoning step",
      "Only logs it if the knowledge base completed an incremental sync recently",
      "Only streams it for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Tool output is fed back into the model so it can reason and optionally call more tools or respond.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0077"
  },
  {
    "mode": "comparison",
    "topic": "Agentic AI integrations",
    "q": "Bedrock Agent vs. single InvokeModel call:",
    "options": [
      "No difference for accounts that already enabled model access in the console",
      "Agent can do multi-step reasoning, retrieval, and tool use",
      "Only Agent streams if the knowledge base completed an incremental sync recently",
      "Only InvokeModel supports tools for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Agents orchestrate multiple steps (reason, retrieve, call tools); single invoke is one call.",
    "obj": "2.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0078"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Agent versioning and aliases help with:",
    "options": [
      "Only cost for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone",
      "Promoting a tested agent version (e.g., DRAFT to LIVE) without code change",
      "Only logging if the knowledge base completed an incremental sync recently for batch jobs that do not require streaming responses",
      "Only streaming for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Version and alias let you test in DRAFT then point LIVE to the new version for safe rollout.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0079"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "If an action group Lambda throws an error, the agent typically:",
    "options": [
      "Ignores it for accounts that already enabled model access in the console",
      "Receives the error and can reason or retry or inform the user",
      "Only stops if the knowledge base completed an incremental sync recently",
      "Only logs for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Tool errors are returned to the model; it can adapt the response or try another action.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0080"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Agent instructions (system prompt) should include:",
    "options": [
      "Only the model name for accounts that already enabled model access in the console",
      "Role, constraints, and how to use tools and knowledge",
      "Only action group names if the knowledge base completed an incremental sync recently",
      "Only region for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Instructions define the agent's role, rules, and how to use tools/KB for consistent behavior.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0081"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "Prepared data sources for an agent refer to:",
    "options": [
      "Only Lambda for accounts that already enabled model access in the console",
      "Knowledge Bases (or other data sources) the agent can query",
      "Only S3 if the knowledge base completed an incremental sync recently",
      "Only APIs for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Prepared data sources = Knowledge Bases (or similar) attached to the agent for retrieval.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0082"
  },
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "To limit what an agent can do, you should:",
    "options": [
      "Only use one model for accounts that already enabled model access in the console",
      "Restrict action groups and use Guardrails + instructions",
      "Only use streaming if the knowledge base completed an incremental sync recently",
      "Only use one Knowledge Base for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Limit tools (action groups), scope instructions, and apply Guardrails to keep agent in bounds.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0083"
  },
  {
    "mode": "comparison",
    "topic": "Agentic AI integrations",
    "q": "Agentic workflow means:",
    "options": [
      "Only one API call for accounts that already enabled model access in the console",
      "The agent autonomously plans and uses tools/KB over multiple steps",
      "Only batch if the knowledge base completed an incremental sync recently",
      "Only streaming for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Agentic = agent decides when to retrieve, call tools, and respond over multiple turns.",
    "obj": "2.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0084"
  },
  {
    "mode": "exam",
    "topic": "Input output safety",
    "q": "Guardrail content filter thresholds (e.g., for violence) let you:",
    "options": [
      "Only block everything for accounts that already enabled model access in the console",
      "Set none/low/medium/high to tune sensitivity",
      "Only allow everything if the knowledge base completed an incremental sync recently",
      "Only for topics for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Thresholds control how sensitive the filter is; higher = more strict.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0086"
  },
  {
    "mode": "comparison",
    "topic": "Input output safety",
    "q": "Denied topics in a guardrail:",
    "options": [
      "Only log for accounts that already enabled model access in the console",
      "Cause the guardrail to block or filter content about those topics",
      "Only at input if the knowledge base completed an incremental sync recently",
      "Only for PII for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Denied topics = content matching those topics can be blocked or filtered.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0087"
  },
  {
    "mode": "exam",
    "topic": "Input output safety",
    "q": "To redact PII in model output before showing the user, you use:",
    "options": [
      "Only encryption for accounts that already enabled model access in the console",
      "Guardrails PII filter with redact action",
      "Only IAM if the knowledge base completed an incremental sync recently",
      "Only VPC for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Guardrails PII filter can detect and redact (e.g., mask) PII in input/output.",
    "obj": "3.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0088"
  },
  {
    "mode": "exam",
    "topic": "Input output safety",
    "q": "Guardrails can be attached to:",
    "options": [
      "Only one model for accounts that already enabled model access in the console",
      "Bedrock model invocations and/or agents (configurable per use case)",
      "Only agents if the knowledge base completed an incremental sync recently",
      "Only Knowledge Base for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Guardrails are applied when invoking models or when using agents; attach per flow.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0089"
  },
  {
    "mode": "exam",
    "topic": "Input output safety",
    "q": "Blocked word lists in Guardrails:",
    "options": [
      "Only log for accounts that already enabled model access in the console",
      "Block input or output containing those phrases",
      "Only for topics if the knowledge base completed an incremental sync recently",
      "Only at ingest for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Word filters = block (or replace) specific words/phrases in content.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0090"
  },
  {
    "mode": "exam",
    "topic": "Input output safety",
    "q": "Allowed topics in a guardrail:",
    "options": [
      "Only log for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone",
      "Restrict conversation to only those topics; other content can be blocked",
      "Only for PII if the knowledge base completed an incremental sync recently",
      "Only at output for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Allowed topics = allowlist; content outside can be blocked to keep the model on-topic.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0091"
  },
  {
    "mode": "comparison",
    "topic": "Input output safety",
    "q": "Using multiple guardrails (e.g., one for PII, one for content):",
    "options": [
      "Use one guardrail per invocation; combine PII, content, word, and topic policies in that resource",
      "Chain separate guardrail IDs on each InvokeModel call for every policy type",
      "Only one guardrail per account if the knowledge base completed an incremental sync recently",
      "Only for agents for batch jobs that do not require streaming responses"
    ],
    "correct": 0,
    "explain": "Each InvokeModel, Converse, or Agent call applies at most one guardrail identifier/version. Combine policies in that guardrail instead of chaining multiple guardrail resources.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use.html",
    "id": "genai-main-0092"
  },
  {
    "mode": "exam",
    "topic": "Input output safety",
    "q": "Guardrail versioning allows:",
    "options": [
      "Only one version for accounts that already enabled model access in the console",
      "Test changes (e.g., new version) before promoting to production",
      "Only for word filters if the knowledge base completed an incremental sync recently",
      "Only for topics for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Create new versions of a guardrail, test, then point invocations to the new version.",
    "obj": "3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0093"
  },
  {
    "mode": "exam",
    "topic": "Data security privacy",
    "q": "Customer-managed keys (CMK) for Bedrock encryption:",
    "options": [
      "Not supported for accounts that already enabled model access in the console",
      "Allow you to control key lifecycle and access in KMS",
      "Only for S3 if the knowledge base completed an incremental sync recently",
      "Only for agents for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "You can use a CMK in KMS for Bedrock encryption at rest; you manage key policy.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0095"
  },
  {
    "mode": "exam",
    "topic": "Data security privacy",
    "q": "Least privilege for Bedrock usually means:",
    "options": [
      "Grant bedrock:* to all for accounts that already enabled model access in the console",
      "IAM policies that allow only needed actions (e.g., InvokeModel for specific models)",
      "Only VPC if the knowledge base completed an incremental sync recently for batch jobs that do not require streaming responses",
      "Only Guardrails for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Limit IAM to specific models and actions (e.g., invoke only required model IDs).",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0096"
  },
  {
    "mode": "comparison",
    "topic": "Data security privacy",
    "q": "PrivateLink for Bedrock enables:",
    "options": [
      "Only public access for accounts that already enabled model access in the console",
      "Private connectivity from your VPC to Bedrock without internet",
      "Only cross-account if the knowledge base completed an incremental sync recently",
      "Only logging for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "PrivateLink = private endpoint in your VPC; traffic stays within AWS network.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0097"
  },
  {
    "mode": "exam",
    "topic": "Data security privacy",
    "q": "To audit who invoked which Bedrock model, use:",
    "options": [
      "Only Guardrails for accounts that already enabled model access in the console",
      "CloudTrail (Bedrock API calls are logged)",
      "Only X-Ray if the knowledge base completed an incremental sync recently",
      "Only CloudWatch for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "CloudTrail logs API calls (who, what, when) for audit and compliance.",
    "obj": "3.2",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0098"
  },
  {
    "mode": "exam",
    "topic": "Data security privacy",
    "q": "Data residency for Bedrock inference:",
    "options": [
      "Data always leaves the region for accounts that already enabled model access in the console",
      "Data stays in the region where you invoke (by design)",
      "Only in us-east-1 if the knowledge base completed an incremental sync recently",
      "Only with CMK for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Invoke in the region where you need residency; data is processed in that region.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0099"
  },
  {
    "mode": "exam",
    "topic": "Data security privacy",
    "q": "Service control policies (SCPs) can restrict Bedrock:",
    "options": [
      "Only in one account for accounts that already enabled model access in the console",
      "Across an OU (e.g., deny Bedrock in certain accounts)",
      "Only for IAM if the knowledge base completed an incremental sync recently",
      "Only for VPC for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "SCPs in Organizations can allow/deny Bedrock (or regions) for member accounts.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0100"
  },
  {
    "mode": "exam",
    "topic": "Data security privacy",
    "q": "To allow a Lambda in account A to invoke Bedrock in account B:",
    "options": [
      "Only IAM in A for accounts that already enabled model access in the console",
      "Resource policy on Bedrock in B allowing A + IAM in A allowing invoke",
      "Only VPC peering if the knowledge base completed an incremental sync recently",
      "Only Guardrails for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Cross-account: resource policy on Bedrock (B) allows A; IAM in A allows Lambda to call Bedrock.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0101"
  },
  {
    "mode": "comparison",
    "topic": "Data security privacy",
    "q": "Bedrock and PCI-DSS:",
    "options": [
      "Bedrock is never used for PCI for accounts that already enabled model access in the console",
      "Use encryption, VPC, IAM, Guardrails; validate with AWS compliance docs",
      "Only encryption if the knowledge base completed an incremental sync recently",
      "Only Guardrails for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Use security controls and refer to AWS compliance documentation for PCI scope.",
    "obj": "3.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0102"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "API Gateway in front of Lambda that calls Bedrock helps with:",
    "options": [
      "Only cost for accounts that already enabled model access in the console",
      "Throttling, auth, and a stable API for clients",
      "Only streaming if the knowledge base completed an incremental sync recently",
      "Only batch for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "API Gateway = rate limiting, API keys/auth, and a single endpoint for your GenAI API.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "id": "genai-main-0103"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "For inference that exceeds Lambda timeout, use:",
    "options": [
      "Only Lambda for accounts that already enabled model access in the console",
      "Step Functions + Lambda (or ECS/Fargate) to orchestrate long runs",
      "Only API Gateway if the knowledge base completed an incremental sync recently",
      "Only on-demand for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Step Functions can orchestrate multi-step or long-running inference beyond Lambda limits.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0104"
  },
  {
    "mode": "comparison",
    "topic": "Model deployment",
    "q": "SageMaker vs. Bedrock for GenAI:",
    "options": [
      "No difference for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone",
      "Bedrock = managed FMs; SageMaker = bring your own model, fine-tune, full control",
      "Only SageMaker has streaming if the knowledge base completed an incremental sync recently",
      "Only Bedrock has embeddings for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Bedrock = managed multi-tenant FMs; SageMaker = your infrastructure, your model, more control.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0105"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "To A/B test two models in production, you can:",
    "options": [
      "Only deploy one for accounts that already enabled model access in the console",
      "Route a percentage of traffic to each model (e.g., Lambda or API Gateway)",
      "Only use batch if the knowledge base completed an incremental sync recently",
      "Only use Provisioned Throughput for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Route by % traffic (e.g., 90% model A, 10% model B) to compare quality or latency.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0106"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "Infrastructure as Code for a Bedrock-based app might include:",
    "options": [
      "Only Bedrock console for accounts that already enabled model access in the console",
      "Terraform or CloudFormation for Lambda, API Gateway, IAM, Bedrock access",
      "Only IAM if the knowledge base completed an incremental sync recently for batch jobs that do not require streaming responses",
      "Only CloudWatch for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Define API Gateway, Lambda, IAM roles, and Bedrock permissions in IaC for reproducibility.",
    "obj": "2.2",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0107"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "Cold start for Lambda calling Bedrock is reduced by:",
    "options": [
      "Only increasing memory for accounts that already enabled model access in the console",
      "Provisioned concurrency or keeping Lambda warm (e.g., periodic pings)",
      "Only streaming if the knowledge base completed an incremental sync recently",
      "Only batch for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Provisioned concurrency or warm-up keeps runtimes ready; reduces cold start latency.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0108"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "To run your own fine-tuned model (e.g., from SageMaker) in production, you would typically:",
    "options": [
      "Only use Bedrock for accounts that already enabled model access in the console",
      "Deploy on SageMaker real-time endpoint or in a container (ECS/EKS)",
      "Only Lambda if the knowledge base completed an incremental sync recently",
      "Only Knowledge Base for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Custom/fine-tuned models run on SageMaker endpoints or in your own containers.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0109"
  },
  {
    "mode": "exam",
    "topic": "Model deployment",
    "q": "Canary deployment for a GenAI API means:",
    "options": [
      "Only one version for accounts that already enabled model access in the console",
      "Route a small % of traffic to new version, then increase if healthy",
      "Only batch if the knowledge base completed an incremental sync recently",
      "Only async for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Canary = send a fraction of traffic to new version; monitor; then roll out fully.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0110"
  },
  {
    "mode": "comparison",
    "topic": "Model deployment",
    "q": "When to use ECS/Fargate vs. Lambda for Bedrock invocation:",
    "options": [
      "Always Lambda for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone",
      "Lambda for event-driven, short runs; ECS for long-running or stateful workers",
      "Always ECS if the knowledge base completed an incremental sync recently for batch jobs that do not require streaming responses",
      "Only for batch for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Lambda = event-driven, < 15 min; ECS = long-running, more control, stateful.",
    "obj": "2.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0111"
  },
  {
    "mode": "comparison",
    "topic": "Foundation model selection",
    "q": "For a proof-of-concept with low traffic, the most cost-effective option is usually:",
    "options": [
      "Provisioned Throughput for accounts that already enabled model access in the console",
      "On-Demand or Serverless (pay per use, no commitment)",
      "Only batch if the knowledge base completed an incremental sync recently",
      "Only custom model for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "POC = low volume; on-demand/serverless avoids upfront commitment.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/provisioned-throughput.html",
    "id": "genai-main-0120"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "Key metrics to monitor for a Bedrock-based API include:",
    "options": [
      "Only cost for accounts that already enabled model access in the console",
      "Latency, error rate, token usage, and throttling",
      "Only tokens if the knowledge base completed an incremental sync recently",
      "Only Guardrails for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Monitor InvocationLatency, errors, token counts, and throttles for health and cost.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0121"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "To detect when a model response is off-topic or low quality, you can:",
    "options": [
      "Only use more tokens for accounts that already enabled model access in the console",
      "Log inputs/outputs (redacted) and use evaluation or Guardrails metrics",
      "Only use one model if the knowledge base completed an incremental sync recently",
      "Only use batch for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Evaluate outputs (relevance, safety) and use Guardrails; log for analysis (with PII redaction).",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0122"
  },
  {
    "mode": "comparison",
    "topic": "Monitoring systems",
    "q": "X-Ray tracing for a GenAI request can show:",
    "options": [
      "Only Bedrock for accounts that already enabled model access in the console",
      "API Gateway → Lambda → Bedrock and latency per segment",
      "Only Lambda if the knowledge base completed an incremental sync recently",
      "Only errors for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "X-Ray traces the full request path and segment latency across services.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0123"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "CloudWatch Logs for Bedrock invocations:",
    "options": [
      "Always log full prompts by default for accounts that already enabled model access in the console",
      "Can be enabled; ensure PII/sensitive data is not logged or is redacted",
      "Only for batch if the knowledge base completed an incremental sync recently",
      "Only for agents for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Logging can include request/response; redact or restrict for compliance.",
    "obj": "4.3",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0124"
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
    "explain": "Monitor InvocationClientErrors (and related Bedrock invocation metrics) for client/API failure rates.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "id": "genai-main-0125"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "Evaluating RAG quality might include:",
    "options": [
      "Only latency for accounts that already enabled model access in the console",
      "Relevance of retrieved chunks and faithfulness of the answer to context",
      "Only token count if the knowledge base completed an incremental sync recently",
      "Only cost for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Measure retrieval relevance and whether the answer is grounded in the retrieved context.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0126"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "A/B test results for two models should compare:",
    "options": [
      "Only cost for accounts that already enabled model access in the console",
      "Quality (e.g., relevance), latency, and cost",
      "Only latency if the knowledge base completed an incremental sync recently",
      "Only tokens for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Compare quality metrics, latency, and cost to choose the best model or prompt.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0127"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "Dashboard for a production GenAI app should include:",
    "options": [
      "Only score for accounts that already enabled model access in the console",
      "Request count, latency (p50/p99), error rate, token usage, cost",
      "Only Guardrails if the knowledge base completed an incremental sync recently",
      "Only model ID for batch jobs that do not require streaming responses"
    ],
    "correct": 1,
    "explain": "Operational dashboard = traffic, latency, errors, tokens, and cost for capacity and health.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0128"
  },
  {
    "mode": "comparison",
    "topic": "Monitoring systems",
    "q": "Bedrock throttling (rate limits) means:",
    "options": [
      "Only cost for accounts that already enabled model access in the console when the workload runs entirely inside a single Availability Zone",
      "Requests may be limited per second; use exponential backoff or Provisioned Throughput",
      "Only for batch if the knowledge base completed an incremental sync recently for batch jobs that do not require streaming responses",
      "Only for streaming for batch jobs that do not require streaming responses when IAM roles already include broad Amazon S3 permissions"
    ],
    "correct": 1,
    "explain": "Bedrock has TPS limits; handle throttling with backoff or reserve capacity with Provisioned Throughput.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0129"
  }
];
