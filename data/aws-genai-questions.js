window.QUESTION_BANK_AWS_GENAI = [
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "To keep agent behavior consistent and controllable, you should:",
    "options": [
      "Use the default system prompt.",
      "Configure instructions (system prompt) and guardrails.",
      "Use one action group.",
      "Use streaming."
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
      "Single EC2 instance only (main-0017-0: weak on common/pattern vs pattern).",
      "API Gateway + Lambda (or container) invoking Bedrock.",
      "SageMaker real-time (main-0017-2: weak on production/traffic vs traffic).",
      "Batch (main-0017-3: weak on traffic/common vs common)."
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
      "Bedrock (main-0018-0: weak on SageMaker/Amazon vs SageMaker). (main-0018-0: weak on SageMaker/Amazon vs SageMaker).",
      "Deploy and fine-tune open-source FMs (e.g., Llama) on SageMaker.",
      "Knowledge Bases (main-0018-2: weak on JumpStart/SageMaker vs JumpStart).",
      "Agents (main-0018-3: weak on SageMaker/Amazon vs SageMaker). (main-0018-3: weak on SageMaker/Amazon vs SageMaker)."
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
      "Calls action groups.",
      "Can retrieve from the Knowledge Base and optionally call action groups.",
      "Streams.",
      "Uses one model."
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
      "Lambda with no concurrency (main-0026-0: weak on latency/inference vs inference).",
      "Provisioned Throughput (dedicated capacity) or SageMaker real-time endpoint.",
      "On-demand with no cache (main-0026-2: weak on suitable/option vs option). (main-0026-2: weak on suitable/option vs option).",
      "Batch (main-0026-3: weak on inference/suitable vs suitable). (main-0026-3: weak on inference/suitable vs suitable)."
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
      "CloudWatch Logs.",
      "AWS X-Ray (and CloudWatch) for tracing and metrics.",
      "Guardrails.",
      "Knowledge Base logs."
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
      "Two embedding models (main-0029-0: weak on search/search vs Hybrid).",
      "Keyword (e.g., BM25) and semantic (vector) search.",
      "Vector search (main-0029-2: weak on typically/typically vs context).",
      "Keyword search (main-0029-3: weak on combines/combines vs typically)."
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
      "Store embeddings.",
      "Persist conversation context across turns.",
      "Cache model output.",
      "Log actions."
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
      "Long-running batch.",
      "Event-driven, variable load, and invocation fits within Lambda timeout.",
      "Real-time 24/7.",
      "Provisioned Throughput."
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
      "Filter by date (main-0036-0: weak on allows/Metadata vs Metadata). (main-0036-0: weak on allows/Metadata vs Metadata).",
      "Restrict retrieval to documents matching metadata (e.g., department, locale).",
      "Filter by size (main-0036-2: weak on filtering/Knowledge vs Knowledge). (main-0036-2: weak on filtering/Knowledge vs Knowledge).",
      "Filter by model (main-0036-3: weak on Knowledge/allows vs allows). (main-0036-3: weak on Knowledge/allows vs allows)."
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
      "Logging (main-0037-0: weak on Prepared/Agents vs templates).",
      "Consistent, reusable prompt structure and variables.",
      "Streaming (main-0037-2: weak on prompt/prompts vs Agents).",
      "Action groups (main-0037-3: weak on templates/prompt vs Prepared)."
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
      "Cost (main-0039-0: weak on Bedrock/include vs include).",
      "Invocation count, latency, errors (by model, account).",
      "Tokens (main-0039-2: weak on CloudWatch/metrics vs metrics).",
      "Streaming (main-0039-3: weak on include/CloudWatch vs CloudWatch)."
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
      "Amazon models (main-0040-0: weak on Bedrock/supports vs supports). (main-0040-0: weak on Bedrock/supports vs supports).",
      "Amazon (Titan, etc.) and third-party (Anthropic, Cohere, Meta, etc.).",
      "Open-source (main-0040-2: weak on models/generation vs generation). (main-0040-2: weak on models/generation vs generation).",
      "Custom (main-0040-3: weak on generation/Bedrock vs Bedrock). (main-0040-3: weak on generation/Bedrock vs Bedrock)."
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
      "one AZ without cross-AZ failover for the Bedrock endpoint.",
      "Syncs data source (e.g., S3), chunks, generates embeddings, writes to vector store.",
      "Invokes the model.",
      "Updates Guardrails."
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
      "With cost (main-0042-0: weak on validation/Bedrock vs Bedrock).",
      "Test the agent (e.g., test cases) before deployment.",
      "With streaming (main-0042-2: weak on validation/Bedrock vs Bedrock).",
      "With action groups (main-0042-3: weak on Bedrock/validation vs validation)."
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
      "Reduce cost (main-0044-0: weak on deployment/canary vs deployment).",
      "Roll out model or prompt changes with reduced risk.",
      "Increase latency (main-0044-2: weak on canary/useful vs canary).",
      "For batch (main-0044-3: weak on deployment/canary vs deployment)."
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
      "Single-turn invoke (main-0046-0: weak on Converse/provides vs Converse). (main-0046-0: weak on Converse/provides vs Converse).",
      "Unified chat interface (messages, tool use, streaming) for supported models.",
      "Embeddings (main-0046-2: weak on provides/Bedrock vs provides). (main-0046-2: weak on provides/Bedrock vs provides).",
      "Batch (main-0046-3: weak on Converse/provides vs Converse). (main-0046-3: weak on Converse/provides vs Converse)."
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
      "Increase cost (main-0047-0: weak on before/chunks vs ranking).",
      "Improve relevance by scoring and selecting the best chunks.",
      "Decrease latency (main-0047-2: weak on retrieved/ranking vs adding).",
      "Reduce tokens (main-0047-3: weak on ranking/prompt vs before)."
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
      "Streaming (main-0048-0: weak on refers/Bedrock vs refers). (main-0048-0: weak on refers/Bedrock vs refers).",
      "Coordinating model calls, retrieval, and tool use in a loop.",
      "One action (main-0048-2: weak on Orchestration/refers vs Orchestration).",
      "Logging (main-0048-3: weak on refers/Bedrock vs refers). (main-0048-3: weak on refers/Bedrock vs refers)."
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
      "Latency (main-0050-0: weak on should/should vs production).",
      "Relevance, safety, and user feedback (and latency/cost).",
      "Cost (main-0050-2: weak on application/application vs Evaluating).",
      "Token count (main-0050-3: weak on Evaluating/Evaluating vs include)."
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
      "Real-time chat (main-0051-0: weak on Bedrock/inference vs Bedrock).",
      "Large volumes of non-urgent requests (e.g., overnight processing).",
      "Streaming (main-0051-2: weak on suited/Bedrock vs suited). (main-0051-2: weak on suited/Bedrock vs suited).",
      "Single request (main-0051-3: weak on Bedrock/inference vs Bedrock)."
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
      "Cost.",
      "Showing which documents supported the answer (trust, compliance).",
      "Latency.",
      "Embedding."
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
      "Lambda (main-0054-0: weak on allows/Bedrock vs allows). (main-0054-0: weak on allows/Bedrock vs allows).",
      "Consistent runtime and deployment (e.g., ECS, EKS, SageMaker).",
      "EC2 (main-0054-2: weak on Bedrock/Containerizing vs Bedrock). (main-0054-2: weak on Bedrock/Containerizing vs Bedrock).",
      "Serverless (main-0054-3: weak on allows/Bedrock vs allows). (main-0054-3: weak on allows/Bedrock vs allows)."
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
      "InvokeModel with a text FM.",
      "InvokeModel with an embedding model (e.g., Titan Embeddings).",
      "Converse API.",
      "Batch API."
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
      "All models are in all regions (main-0057-0: weak on Bedrock/models vs models).",
      "You must enable and use models in each region where they are offered.",
      "Us-east-1 has models (main-0057-2: weak on Region/availability vs availability).",
      "Region does not matter (main-0057-3: weak on availability/Bedrock vs Bedrock)."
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
      "a lone Availability Zone while the stem expects multi-AZ resilience (main-0058-0: weak on InvokeModel/benefit vs benefit).",
      "Simpler message format and built-in support for multi-turn, tools, and streaming.",
      "Faster only (main-0058-2: weak on Converse/instead vs instead). (main-0058-2: weak on Converse/instead vs instead).",
      "For batch (main-0058-3: weak on instead/InvokeModel vs InvokeModel). (main-0058-3: weak on instead/InvokeModel vs InvokeModel)."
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
      "On-Demand requires a contract (main-0059-0: weak on Bedrock/Throughput vs differs).",
      "On-Demand has no capacity to reserve; you pay per token.",
      "On-Demand is only for batch (main-0059-2: weak on Inference/Demand vs Throughput).",
      "There is no difference (main-0059-3: weak on differs/Inference vs Bedrock)."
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
      "Wait for the full response (main-0060-0: weak on client/should vs should).",
      "Process response chunks as they arrive for lower perceived latency.",
      "Use for batch (main-0060-2: weak on invoking/streaming vs streaming).",
      "Disable Guardrails (main-0060-3: weak on streaming/client vs client)."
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
      "Changing only the Region in each InvokeModel request (main-0061-0: weak on version/application vs version).",
      "An application inference profile that routes to a chosen foundation model or version.",
      "A hard-coded model ID string embedded only in custom model containers (main-0061-2: weak on without/capability vs without).",
      "Embedding selection limited to third-party models hosted outside Bedrock (main-0061-3: weak on changing/foundation vs changing)."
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
      "Model ID (main-0062-0: weak on Bedrock/randomness vs typically).",
      "Temperature (and optionally top_p, top_k) in inference config.",
      "Region (main-0062-2: weak on parameter/generation vs randomness).",
      "Timeout (main-0062-3: weak on typically/parameter vs Bedrock)."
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
      "Text (main-0064-0: weak on Multimodal/Amazon vs Multimodal).",
      "Text and images (multimodal).",
      "Images (main-0064-2: weak on Embeddings/Multimodal vs Embeddings).",
      "Audio (main-0064-3: weak on Multimodal/Amazon vs Multimodal)."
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
      "Larger models (main-0065-0: weak on prompts/reduce vs reduce).",
      "Prompt caching (cache common prefix) where supported.",
      "Batch (main-0065-2: weak on latency/repeated vs repeated).",
      "Async (main-0065-3: weak on repeated/prompts vs prompts)."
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
      "DynamoDB (main-0066-0: weak on Knowledge/source vs source).",
      "S3, or other supported connectors (e.g., web crawler).",
      "RDS (main-0066-2: weak on Knowledge/source vs source).",
      "Lambda (main-0066-3: weak on source/Knowledge vs Knowledge)."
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
      "a lone Availability Zone while the stem expects multi-AZ resilience.",
      "Relevance and context size (too few = missing context; too many = noise).",
      "Latency.",
      "Embedding model."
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
      "Fixed-size is supported (main-0068-0: weak on chunking/Semantic vs chunking).",
      "Semantic respects boundaries (e.g., paragraphs); fixed-size is simpler.",
      "Semantic (main-0068-2: weak on chunking/chunking vs chunking). (main-0068-2: weak on chunking/chunking vs chunking).",
      "They are the same (main-0068-3: weak on chunking/Semantic vs chunking)."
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
      "Use a larger model (main-0069-0: weak on irrelevant/quality vs chunks).",
      "Improve chunking, embeddings, or add re-ranking/metadata filters.",
      "Increase top-k (main-0069-2: weak on retrieval/improve vs returns).",
      "Use one chunk (main-0069-3: weak on quality/should vs retrieval)."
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
      "Manually once.",
      "On a schedule or on-demand (e.g., when S3 data changes).",
      "At deploy time.",
      "By Lambda."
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
      "Match keywords only (main-0071-0: weak on returns/returns vs search).",
      "Are closest in embedding space to the query embedding.",
      "Are random (main-0071-2: weak on similarity/similarity vs Vector).",
      "Are largest (main-0071-3: weak on Vector/Vector vs chunks)."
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
      "It reduces cost only (main-0072-0: weak on ingest/important vs important).",
      "Embeddings must be in the same space for meaningful similarity.",
      "For speed (main-0072-2: weak on because/embedding vs embedding).",
      "For Guardrails (main-0072-3: weak on important/because vs because)."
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
      "Using a larger model (main-0073-0: weak on hallucination/reduced vs reduced).",
      "Retrieving relevant context and asking the model to cite sources.",
      "Increasing temperature (main-0073-2: weak on hallucination/reduced vs reduced).",
      "Using one document (main-0073-3: weak on reduced/hallucination vs hallucination)."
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
      "Keyword search.",
      "Vector search and optionally hybrid (keyword + vector).",
      "Logging.",
      "Caching."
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
      "The user question (main-0075-0: weak on pipeline/typically vs typically).",
      "User question plus retrieved context (e.g., in system or user message).",
      "Embeddings (main-0075-2: weak on pipeline/typically vs typically). (main-0075-2: weak on pipeline/typically vs typically).",
      "Metadata (main-0075-3: weak on typically/pipeline vs pipeline). (main-0075-3: weak on typically/pipeline vs pipeline)."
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
      "The Knowledge Base (main-0076-0: weak on linked/action vs action).",
      "An OpenAPI schema and a Lambda or API endpoint.",
      "Streaming (main-0076-2: weak on linked/action vs action).",
      "One model (main-0076-3: weak on action/linked vs linked)."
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
      "Ignores the result (main-0077-0: weak on decides/decides vs decides).",
      "Sends the tool result back to the model for the next reasoning step.",
      "Logs it (main-0077-2: weak on decides/decides vs decides). (main-0077-2: weak on decides/decides vs decides).",
      "Streams it (main-0077-3: weak on decides/decides vs decides). (main-0077-3: weak on decides/decides vs decides)."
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
      "No difference.",
      "Agent can do multi-step reasoning, retrieval, and tool use.",
      "Agent streams.",
      "InvokeModel supports tools."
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
      "a lone Availability Zone while the stem expects multi-AZ resilience (main-0079-0: weak on versioning/aliases vs aliases).",
      "Promoting a tested agent version (e.g., DRAFT to LIVE) without code change.",
      "Logging (main-0079-2: weak on versioning/aliases vs aliases). (main-0079-2: weak on versioning/aliases vs aliases).",
      "Streaming (main-0079-3: weak on aliases/versioning vs versioning). (main-0079-3: weak on aliases/versioning vs versioning)."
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
      "Ignores it (main-0080-0: weak on action/Lambda vs Lambda). (main-0080-0: weak on action/Lambda vs Lambda).",
      "Receives the error and can reason or retry or inform the user.",
      "Stops (main-0080-2: weak on throws/typically vs typically). (main-0080-2: weak on throws/typically vs typically).",
      "Logs (main-0080-3: weak on Lambda/throws vs throws). (main-0080-3: weak on Lambda/throws vs throws)."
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
      "The model name.",
      "Role, constraints, and how to use tools and knowledge.",
      "Action group names.",
      "Region."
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
      "Lambda (main-0082-0: weak on Prepared/sources vs sources). (main-0082-0: weak on Prepared/sources vs sources).",
      "Knowledge Bases (or other data sources) the agent can query.",
      "S3 (main-0082-2: weak on Prepared/sources vs sources). (main-0082-2: weak on Prepared/sources vs sources).",
      "APIs (main-0082-3: weak on sources/Prepared vs Prepared). (main-0082-3: weak on sources/Prepared vs Prepared)."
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
      "Use one model (main-0083-0: weak on should/should vs should).",
      "Restrict action groups and use Guardrails + instructions.",
      "Use streaming (main-0083-2: weak on should/should vs should).",
      "Use one Knowledge Base (main-0083-3: weak on should/should vs should)."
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
      "One API call (main-0084-0: weak on Agentic/workflow vs workflow). (main-0084-0: weak on Agentic/workflow vs workflow).",
      "The agent autonomously plans and uses tools/KB over multiple steps.",
      "Batch (main-0084-2: weak on Agentic/workflow vs workflow). (main-0084-2: weak on Agentic/workflow vs workflow).",
      "Streaming (main-0084-3: weak on workflow/Agentic vs Agentic). (main-0084-3: weak on workflow/Agentic vs Agentic)."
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
      "Block everything (main-0086-0: weak on content/content vs Guardrail).",
      "Set none/low/medium/high to tune sensitivity.",
      "Allow everything (main-0086-2: weak on thresholds/thresholds vs filter).",
      "For topics (main-0086-3: weak on violence/violence vs thresholds)."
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
      "Log (main-0087-0: weak on Denied/guardrail vs Denied). (main-0087-0: weak on Denied/guardrail vs Denied).",
      "Cause the guardrail to block or filter content about those topics.",
      "At input (main-0087-2: weak on guardrail/topics vs guardrail). (main-0087-2: weak on guardrail/topics vs guardrail).",
      "For PII (main-0087-3: weak on Denied/guardrail vs Denied). (main-0087-3: weak on Denied/guardrail vs Denied)."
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
      "Encryption (main-0088-0: weak on redact/output vs output).",
      "Guardrails PII filter with redact action.",
      "IAM (main-0088-2: weak on before/showing vs showing).",
      "VPC (main-0088-3: weak on showing/redact vs redact)."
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
      "One model.",
      "Bedrock model invocations and/or agents (configurable per use case).",
      "Agents.",
      "Knowledge Base."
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
      "Log (main-0090-0: weak on Guardrails/Blocked vs Blocked).",
      "Block input or output containing those phrases.",
      "For topics (main-0090-2: weak on Guardrails/Blocked vs Blocked).",
      "At ingest (main-0090-3: weak on Blocked/Guardrails vs Guardrails)."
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
      "a lone Availability Zone while the stem expects multi-AZ resilience (main-0091-0: weak on guardrail/topics vs guardrail).",
      "Restrict conversation to only those topics; other content can be blocked.",
      "For PII (main-0091-2: weak on topics/Allowed vs topics). (main-0091-2: weak on topics/Allowed vs topics).",
      "At output (main-0091-3: weak on guardrail/topics vs guardrail). (main-0091-3: weak on guardrail/topics vs guardrail)."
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
      "Use one guardrail per invocation; combine PII, content, word, and topic policies in that resource.",
      "Chain separate guardrail IDs on each InvokeModel call for every policy type.",
      "One guardrail per account.",
      "For agents."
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
      "One version (main-0093-0: weak on Guardrail/allows vs Guardrail).",
      "Test changes (e.g., new version) before promoting to production.",
      "For word filters (main-0093-2: weak on versioning/Guardrail vs versioning).",
      "For topics (main-0093-3: weak on Guardrail/allows vs Guardrail)."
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
      "Not supported (main-0095-0: weak on Customer/managed vs managed).",
      "Allow you to control key lifecycle and access in KMS.",
      "For S3 (main-0095-2: weak on Bedrock/encryption vs encryption).",
      "For agents (main-0095-3: weak on encryption/Customer vs Customer)."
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
      "Grant bedrock:* to all.",
      "IAM policies that allow only needed actions (e.g., InvokeModel for specific models).",
      "VPC.",
      "Guardrails."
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
      "Public access (main-0097-0: weak on PrivateLink/enables vs PrivateLink).",
      "Private connectivity from your VPC to Bedrock without internet.",
      "Cross-account (main-0097-2: weak on Bedrock/PrivateLink vs Bedrock).",
      "Logging (main-0097-3: weak on PrivateLink/enables vs PrivateLink)."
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
      "Guardrails (main-0098-0: weak on Bedrock/invoked vs invoked).",
      "CloudTrail (Bedrock API calls are logged).",
      "X-Ray (main-0098-2: weak on Bedrock/invoked vs invoked).",
      "CloudWatch (main-0098-3: weak on invoked/Bedrock vs Bedrock)."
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
      "Data always leaves the region (main-0099-0: weak on inference/Bedrock vs inference).",
      "Data stays in the region where you invoke (by design).",
      "In us-east-1 (main-0099-2: weak on Bedrock/residency vs Bedrock).",
      "With CMK (main-0099-3: weak on inference/Bedrock vs inference)."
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
      "In one account.",
      "Across an OU (e.g., deny Bedrock in certain accounts).",
      "For IAM.",
      "For VPC."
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
      "IAM in A (main-0101-0: weak on Bedrock/Bedrock vs invoke). (main-0101-0: weak on Bedrock/Bedrock vs invoke).",
      "Resource policy on Bedrock in B allowing A + IAM in A allowing invoke.",
      "VPC peering (main-0101-2: weak on Lambda/Lambda vs account). (main-0101-2: weak on Lambda/Lambda vs account).",
      "Guardrails (main-0101-3: weak on account/account vs Lambda). (main-0101-3: weak on account/account vs Lambda)."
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
      "Bedrock is never used for PCI (main-0102-0: weak on Bedrock/Bedrock vs Bedrock).",
      "Use encryption, VPC, IAM, Guardrails; validate with AWS compliance docs.",
      "Encryption (main-0102-2: weak on Bedrock/Bedrock vs Bedrock). (main-0102-2: weak on Bedrock/Bedrock vs Bedrock).",
      "Guardrails (main-0102-3: weak on Bedrock/Bedrock vs Bedrock). (main-0102-3: weak on Bedrock/Bedrock vs Bedrock)."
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
      "Cost (main-0103-0: weak on Bedrock/Lambda vs Bedrock).",
      "Throttling, auth, and a stable API for clients.",
      "Streaming (main-0103-2: weak on Gateway/Bedrock vs Gateway).",
      "Batch (main-0103-3: weak on Bedrock/Lambda vs Bedrock)."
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
      "Lambda.",
      "Step Functions + Lambda (or ECS/Fargate) to orchestrate long runs.",
      "API Gateway.",
      "On-demand."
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
      "The nearest AZ despite RTO targets in the scenario charter (main-0105-0: weak on SageMaker/Bedrock vs Bedrock).",
      "Bedrock = managed FMs; SageMaker = bring your own model, fine-tune, full control.",
      "SageMaker has streaming (main-0105-2: weak on SageMaker/Bedrock vs Bedrock). (main-0105-2: weak on SageMaker/Bedrock vs Bedrock).",
      "Bedrock has embeddings (main-0105-3: weak on Bedrock/SageMaker vs SageMaker). (main-0105-3: weak on Bedrock/SageMaker vs SageMaker)."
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
      "Deploy one (main-0106-0: weak on production/models vs models). (main-0106-0: weak on production/models vs models).",
      "Route a percentage of traffic to each model (e.g., Lambda or API Gateway).",
      "Use batch (main-0106-2: weak on production/models vs models). (main-0106-2: weak on production/models vs models).",
      "Use Provisioned Throughput (main-0106-3: weak on models/production vs production)."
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
      "Bedrock console (main-0107-0: weak on include/Bedrock vs include). (main-0107-0: weak on include/Bedrock vs include).",
      "Terraform or CloudFormation for Lambda, API Gateway, IAM, Bedrock access.",
      "IAM (main-0107-2: weak on Infrastructure/include vs Infrastructure). (main-0107-2: weak on Infrastructure/include vs Infrastructure).",
      "CloudWatch (main-0107-3: weak on include/Bedrock vs include). (main-0107-3: weak on include/Bedrock vs include)."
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
      "Increasing memory.",
      "Provisioned concurrency or keeping Lambda warm (e.g., periodic pings).",
      "Streaming.",
      "Batch."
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
      "Use Bedrock (main-0109-0: weak on SageMaker/typically vs SageMaker).",
      "Deploy on SageMaker real-time endpoint or in a container (ECS/EKS).",
      "Lambda (main-0109-2: weak on typically/production vs typically). (main-0109-2: weak on typically/production vs typically).",
      "Knowledge Base (main-0109-3: weak on SageMaker/typically vs SageMaker)."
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
      "One version (main-0110-0: weak on Canary/deployment vs deployment). (main-0110-0: weak on Canary/deployment vs deployment).",
      "Route a small % of traffic to new version, then increase if healthy.",
      "Batch (main-0110-2: weak on Canary/deployment vs deployment). (main-0110-2: weak on Canary/deployment vs deployment).",
      "Async (main-0110-3: weak on deployment/Canary vs Canary). (main-0110-3: weak on deployment/Canary vs Canary)."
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
      "The nearest AZ despite RTO targets in the scenario charter.",
      "Lambda for event-driven, short runs; ECS for long-running or stateful workers.",
      "Always ECS.",
      "For batch."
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
      "Provisioned Throughput (main-0120-0: weak on usually/usually vs option).",
      "On-Demand or Serverless (pay per use, no commitment).",
      "Batch (main-0120-2: weak on effective/effective vs traffic).",
      "Custom model (main-0120-3: weak on traffic/traffic vs concept)."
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
      "Cost (main-0121-0: weak on metrics/monitor vs monitor).",
      "Latency, error rate, token usage, and throttling.",
      "Tokens (main-0121-2: weak on Bedrock/include vs include).",
      "Guardrails (main-0121-3: weak on include/metrics vs metrics)."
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
      "Use more tokens.",
      "Log inputs/outputs (redacted) and use evaluation or Guardrails metrics.",
      "Use one model.",
      "Use batch."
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
      "Bedrock (main-0123-0: weak on tracing/request vs request).",
      "API Gateway → Lambda → Bedrock and latency per segment.",
      "Lambda (main-0123-2: weak on tracing/request vs request).",
      "Errors (main-0123-3: weak on request/tracing vs tracing)."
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
      "Always log full prompts by default (main-0124-0: weak on CloudWatch/invocations vs CloudWatch).",
      "Can be enabled; ensure PII/sensitive data is not logged or is redacted.",
      "For batch (main-0124-2: weak on Bedrock/CloudWatch vs Bedrock). (main-0124-2: weak on Bedrock/CloudWatch vs Bedrock).",
      "For agents (main-0124-3: weak on CloudWatch/invocations vs CloudWatch)."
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
      "X-Ray trace count only, with no Bedrock namespace metrics (main-0125-0: weak on Bedrock/anchor vs CloudWatch).",
      "InvocationClientErrors in the Amazon Bedrock CloudWatch namespace.",
      "Guardrail intervention count alone, ignoring transport failures (main-0125-2: weak on CloudWatch/Bedrock vs should).",
      "CloudTrail event volume without a linked Bedrock metric filter (main-0125-3: weak on metric/failing vs anchor)."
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
      "Latency.",
      "Relevance of retrieved chunks and faithfulness of the answer to context.",
      "Token count.",
      "Cost."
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
      "Cost (main-0127-0: weak on should/compare vs compare).",
      "Quality (e.g., relevance), latency, and cost.",
      "Latency (main-0127-2: weak on results/models vs models).",
      "Tokens (main-0127-3: weak on models/should vs should)."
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
      "Score (main-0128-0: weak on production/should vs should). (main-0128-0: weak on production/should vs should).",
      "Request count, latency (p50/p99), error rate, token usage, cost.",
      "Guardrails (main-0128-2: weak on include/Dashboard vs Dashboard).",
      "Model ID (main-0128-3: weak on should/include vs include). (main-0128-3: weak on should/include vs include)."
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
      "The nearest AZ despite RTO targets in the scenario charter (main-0129-0: weak on limits/throttling vs limits).",
      "Requests may be limited per second; use exponential backoff or Provisioned Throughput.",
      "For batch (main-0129-2: weak on Bedrock/limits vs Bedrock). (main-0129-2: weak on Bedrock/limits vs Bedrock).",
      "For streaming (main-0129-3: weak on limits/throttling vs limits). (main-0129-3: weak on limits/throttling vs limits)."
    ],
    "correct": 1,
    "explain": "Bedrock has TPS limits; handle throttling with backoff or reserve capacity with Provisioned Throughput.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0129"
  }
];
