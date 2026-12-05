window.QUESTION_BANK_AWS_GENAI = [
  {
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "q": "With eu-west-1 residency required, To keep agent behavior consistent and controllable, you should:",
    "options": [
      "Only use the default system prompt. Coordinate with th.",
      "Configure instructions (system prompt) and guardrails.",
      "Only use one action group. Document the decision for a.",
      "Only use streaming. Revisit after the next metrics rev."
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
      "Single EC2 instance only. Revisit after the next metr.",
      "API Gateway + Lambda (or container) invoking Bedrock.",
      "Only SageMaker real-time. Validate in a non-productio.",
      "Only batch. Document the decision for auditors. Revis."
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
    "q": "While agents move to production aliases, Amazon SageMaker JumpStart can be used for GenAI to:",
    "options": [
      "Only Bedrock. Document the decision for auditors. Revisit after.",
      "Deploy and fine-tune open-source FMs (e.g., Llama) on SageMaker.",
      "Only Knowledge Bases. Coordinate with the platform team. Validat.",
      "Only agents. Validate in a non-production environment. Document."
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
    "q": "As latency SLOs tighten this sprint, When a Bedrock Agent uses a Knowledge Base, it:",
    "options": [
      "Only calls action groups. Coordinate with the platform team. Validate i.",
      "Can retrieve from the Knowledge Base and optionally call action groups.",
      "Only streams. Document the decision for auditors. Revisit after the nex.",
      "Only uses one model. Revisit after the next metrics review. Coordinate."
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
      "Only Lambda with no concurrency. Validate in a non-production environment. D.",
      "Provisioned Throughput (dedicated capacity) or SageMaker real-time endpoint.",
      "Only on-demand with no cache. Revisit after the next metrics review. Coordin.",
      "Only batch. Coordinate with the platform team. Validate in a non-production."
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
    "q": "During a HIPAA readiness audit, To trace and debug Bedrock invocations in production, you can use:",
    "options": [
      "Only CloudWatch Logs. Coordinate with the platform.",
      "AWS X-Ray (and CloudWatch) for tracing and metrics.",
      "Only Guardrails. Document the decision for auditors.",
      "Only Knowledge Base logs. Revisit after the next me."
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
    "q": "At 500 RPS next quarter, Hybrid search in a RAG context typically combines:",
    "options": [
      "Only two embedding models. Document the decision f.",
      "Keyword (e.g., BM25) and semantic (vector) search.",
      "Only vector search. Coordinate with the platform t.",
      "Only keyword search. Validate in a non-production."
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
    "q": "At 500 RPS next quarter, Agent memory (session state) in Bedrock Agents is used to:",
    "options": [
      "Only store embeddings. Coordinate with the.",
      "Persist conversation context across turns.",
      "Only cache model output. Document the deci.",
      "Only log actions. Revisit after the next m."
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
    "q": "As hybrid search rolls out, AWS Lambda is a good fit for Bedrock invocation when:",
    "options": [
      "Only long-running batch. Coordinate with the platform team. Validate in.",
      "Event-driven, variable load, and invocation fits within Lambda timeout.",
      "Only real-time 24/7. Document the decision for auditors. Revisit after.",
      "Only Provisioned Throughput. Revisit after the next metrics review. Coo."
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
    "q": "After a data residency finding, Metadata filtering in a Knowledge Base query allows you to:",
    "options": [
      "Only filter by date. Document the decision for auditors. Revisit after the ne.",
      "Restrict retrieval to documents matching metadata (e.g., department, locale).",
      "Only filter by size. Coordinate with the platform team. Validate in a non-pro.",
      "Only filter by model. Validate in a non-production environment. Document the."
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
    "q": "With Guardrails mandated for all traffic, Prepared prompts (prompt templates) in Bedrock Agents help with:",
    "options": [
      "Only logging. Validate in a non-production environme.",
      "Consistent, reusable prompt structure and variables.",
      "Only streaming. Revisit after the next metrics revie.",
      "Only action groups. Coordinate with the platform tea."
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
    "q": "As latency SLOs tighten this sprint, CloudWatch metrics for Bedrock can include:",
    "options": [
      "Only cost. Revisit after the next metrics review. Coor.",
      "Invocation count, latency, errors (by model, account).",
      "Only tokens. Validate in a non-production environment.",
      "Only streaming. Document the decision for auditors. Re."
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
    "q": "With cross-account RAM in place, Bedrock supports which type of models for text generation?",
    "options": [
      "Only Amazon models. Validate in a non-production environment. Documen.",
      "Amazon (Titan, etc.) and third-party (Anthropic, Cohere, Meta, etc.).",
      "Only open-source. Revisit after the next metrics review. Coordinate w.",
      "Only custom. Coordinate with the platform team. Validate in a non-pro."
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
    "q": "As latency SLOs tighten this sprint, When ingestion runs for a Bedrock Knowledge Base, it:",
    "options": [
      "Only deletes data when the workload runs entirely inside a single Availability Zone.",
      "Syncs data source (e.g., S3), chunks, generates embeddings, writes to vector store.",
      "Only invokes the model.",
      "Only updates Guardrails."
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
      "Only with cost. Revisit after the next metrics revie.",
      "Test the agent (e.g., test cases) before deployment.",
      "Only with streaming. Validate in a non-production en.",
      "Only with action groups. Document the decision for a."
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
    "q": "While CFO tracks token spend daily, Blue/green or canary deployment for a GenAI API is useful to:",
    "options": [
      "Only reduce cost. Validate in a non-production envi.",
      "Roll out model or prompt changes with reduced risk.",
      "Only increase latency. Revisit after the next metri.",
      "Only for batch. Coordinate with the platform team."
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
    "q": "Under a $40k monthly cap, Converse API in Bedrock provides:",
    "options": [
      "Only single-turn invoke. Revisit after the next metrics review. Coordinate w.",
      "Unified chat interface (messages, tool use, streaming) for supported models.",
      "Only embeddings. Validate in a non-production environment. Document the deci.",
      "Only batch. Document the decision for auditors. Revisit after the next metri."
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
    "q": "Given an 800 ms P95 SLA, Re-ranking retrieved chunks before adding to the prompt can:",
    "options": [
      "Only increase cost. Document the decision for auditors. Rev.",
      "Improve relevance by scoring and selecting the best chunks.",
      "Only decrease latency. Coordinate with the platform team. V.",
      "Only reduce tokens. Validate in a non-production environmen."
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
    "q": "Under a $40k monthly cap, Orchestration in a Bedrock Agent refers to:",
    "options": [
      "Only streaming. Validate in a non-production environment. Do.",
      "Coordinating model calls, retrieval, and tool use in a loop.",
      "Only one action. Revisit after the next metrics review. Coor.",
      "Only logging. Coordinate with the platform team. Validate in."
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
    "q": "As hybrid search rolls out, Evaluating a GenAI application in production should include:",
    "options": [
      "Only latency. Document the decision for auditors. Revisi.",
      "Relevance, safety, and user feedback (and latency/cost).",
      "Only cost. Coordinate with the platform team. Validate i.",
      "Only token count. Validate in a non-production environme."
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
    "q": "After a data residency finding, Batch inference in Bedrock is suited for:",
    "options": [
      "Only real-time chat. Validate in a non-production environment. Doc.",
      "Large volumes of non-urgent requests (e.g., overnight processing).",
      "Only streaming. Revisit after the next metrics review. Coordinate.",
      "Only single request. Coordinate with the platform team. Validate i."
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
    "q": "While agents move to production aliases, Source attribution in RAG responses helps with:",
    "options": [
      "Only cost. Coordinate with the platform team. Validate in a non-p.",
      "Showing which documents supported the answer (trust, compliance).",
      "Only latency. Document the decision for auditors. Revisit after t.",
      "Only embedding. Revisit after the next metrics review. Coordinate."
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
    "q": "With Guardrails mandated for all traffic, Containerizing a GenAI app that calls Bedrock allows:",
    "options": [
      "Only Lambda. Document the decision for auditors. Revisit after.",
      "Consistent runtime and deployment (e.g., ECS, EKS, SageMaker).",
      "Only EC2. Coordinate with the platform team. Validate in a non.",
      "Only serverless. Validate in a non-production environment. Doc."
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
    "q": "With Guardrails mandated for all traffic, Which Bedrock API is used for embedding text into vectors?",
    "options": [
      "InvokeModel with a text FM. Coordinate with the platform team.",
      "InvokeModel with an embedding model (e.g., Titan Embeddings).",
      "Only Converse API. Document the decision for auditors. Revisi.",
      "Only batch API. Revisit after the next metrics review. Coordi."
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
    "q": "As latency SLOs tighten this sprint, Region availability for Bedrock models means:",
    "options": [
      "All models are in all regions. Revisit after the next metrics review.",
      "You must enable and use models in each region where they are offered.",
      "Only us-east-1 has models. Validate in a non-production environment.",
      "Region does not matter. Document the decision for auditors. Revisit a."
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
    "q": "As hybrid search rolls out, What is the main benefit of using the Converse API instead of raw InvokeModel for chat?",
    "options": [
      "Lower cost when the workload runs entirely inside a single Availability Zone. Doc.",
      "Simpler message format and built-in support for multi-turn, tools, and streaming.",
      "Faster only. Coordinate with the platform team. Validate in a non-production envi.",
      "Only for batch. Validate in a non-production environment. Document the decision f."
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
      "On-Demand requires a contract. Validate in a non-product.",
      "On-Demand has no capacity to reserve; you pay per token.",
      "On-Demand is only for batch. Revisit after the next metr.",
      "There is no difference. Coordinate with the platform tea."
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
    "q": "While CFO tracks token spend daily, When invoking a model with streaming, the client should:",
    "options": [
      "Wait for the full response. Revisit after the next metrics review.",
      "Process response chunks as they arrive for lower perceived latency.",
      "Only use for batch. Validate in a non-production environment. Docum.",
      "Disable Guardrails. Document the decision for auditors. Revisit aft."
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
    "q": "Facing a quota increase review, A model alias in Bedrock allows you to:",
    "options": [
      "Only change region. Document the decision for auditors. Revisit after th.",
      "Point to a specific model version and swap without changing client code.",
      "Only for custom models. Coordinate with the platform team. Validate in a.",
      "Only for embeddings. Validate in a non-production environment. Document."
    ],
    "correct": 1,
    "explain": "Aliases let you pin to a version and update the backing model without changing application code.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "id": "genai-main-0061"
  },
  {
    "mode": "exam",
    "topic": "Foundation model selection",
    "q": "Facing a quota increase review, Which parameter typically controls randomness in Bedrock text generation?",
    "options": [
      "Only model ID. Validate in a non-production environment. Docum.",
      "Temperature (and optionally top_p, top_k) in inference config.",
      "Only region. Revisit after the next metrics review. Coordinate.",
      "Only timeout. Coordinate with the platform team. Validate in a."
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
    "q": "At 500 RPS next quarter, Bedrock asynchronous inference is best for:",
    "options": [
      "Single quick requests. Coordinate with the platform team. Validate in a non-pro.",
      "Large or long-running jobs (e.g., summarization of long docs) without blocking.",
      "Only streaming. Document the decision for auditors. Revisit after the next metr.",
      "Only embeddings. Revisit after the next metrics review. Coordinate with the pla."
    ],
    "correct": 1,
    "explain": "Async = submit job, get result later; good for large inputs or batch-style workloads.",
    "obj": "1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
    "id": "genai-main-0063"
  },
  {
    "mode": "comparison",
    "topic": "Foundation model selection",
    "q": "With eu-west-1 residency required, Amazon Titan Multimodal Embeddings can embed:",
    "options": [
      "Only text. Revisit after the.",
      "Text and images (multimodal).",
      "Only images. Validate in a no.",
      "Only audio. Document the deci."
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
      "Only larger models. Document the decision for auditor.",
      "Prompt caching (cache common prefix) where supported.",
      "Only batch. Coordinate with the platform team. Valida.",
      "Only async. Validate in a non-production environment."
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
    "q": "Under a $40k monthly cap, A Knowledge Base data source can be:",
    "options": [
      "Only DynamoDB. Validate in a non-production environmen.",
      "S3, or other supported connectors (e.g., web crawler).",
      "Only RDS. Revisit after the next metrics review. Coord.",
      "Only Lambda. Coordinate with the platform team. Valida."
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
    "q": "Under a $40k monthly cap, Number of documents retrieved (top-k) in RAG affects:",
    "options": [
      "Only cost when the workload runs entirely inside a single Availability Zone.",
      "Relevance and context size (too few = missing context; too many = noise).",
      "Only latency.",
      "Only embedding model."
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
    "q": "After a data residency finding, Semantic chunking vs. fixed-size chunking:",
    "options": [
      "Only fixed-size is supported. Revisit after the next metrics review. Co.",
      "Semantic respects boundaries (e.g., paragraphs); fixed-size is simpler.",
      "Only semantic. Validate in a non-production environment. Document the d.",
      "They are the same. Document the decision for auditors. Revisit after th."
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
    "q": "At 500 RPS next quarter, To improve RAG answer quality when retrieval returns irrelevant chunks, you should:",
    "options": [
      "Only use a larger model. Document the decision for auditors. Revi.",
      "Improve chunking, embeddings, or add re-ranking/metadata filters.",
      "Only increase top-k. Coordinate with the platform team. Validate.",
      "Only use one chunk. Validate in a non-production environment. Doc."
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
    "q": "While agents move to production aliases, Knowledge Base sync (ingestion) can be triggered:",
    "options": [
      "Only manually once. Coordinate with the platform team. V.",
      "On a schedule or on-demand (e.g., when S3 data changes).",
      "Only at deploy time. Document the decision for auditors.",
      "Only by Lambda. Revisit after the next metrics review. C."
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
    "q": "For a bilingual launch in two weeks, Vector similarity search returns chunks that:",
    "options": [
      "Match keywords only. Revisit after the next metrics re.",
      "Are closest in embedding space to the query embedding.",
      "Are random. Validate in a non-production environment.",
      "Are largest. Document the decision for auditors. Revis."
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
    "q": "When cache hit rate fell to 40%, Using the same embedding model at ingest and query time is important because:",
    "options": [
      "It reduces cost only. Document the decision for auditors. Revis.",
      "Embeddings must be in the same space for meaningful similarity.",
      "Only for speed. Coordinate with the platform team. Validate in.",
      "Only for Guardrails. Validate in a non-production environment."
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
    "q": "Under change-freeze weekend rules, RAG hallucination can be reduced by:",
    "options": [
      "Only using a larger model. Validate in a non-production environme.",
      "Retrieving relevant context and asking the model to cite sources.",
      "Only increasing temperature. Revisit after the next metrics revie.",
      "Only using one document. Coordinate with the platform team. Valid."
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
    "q": "With Guardrails mandated for all traffic, OpenSearch Serverless as a vector store for Knowledge Bases provides:",
    "options": [
      "Only keyword search. Coordinate with the platform team.",
      "Vector search and optionally hybrid (keyword + vector).",
      "Only logging. Document the decision for auditors. Revis.",
      "Only caching. Revisit after the next metrics review. Co."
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
    "q": "Under change-freeze weekend rules, A RAG pipeline typically sends to the FM:",
    "options": [
      "Only the user question. Revisit after the next metrics review. Coordina.",
      "User question plus retrieved context (e.g., in system or user message).",
      "Only embeddings. Validate in a non-production environment. Document the.",
      "Only metadata. Document the decision for auditors. Revisit after the ne."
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
    "q": "As latency SLOs tighten this sprint, An agent's action group is linked to:",
    "options": [
      "Only the Knowledge Base. Document the decision.",
      "An OpenAPI schema and a Lambda or API endpoint.",
      "Only streaming. Coordinate with the platform te.",
      "Only one model. Validate in a non-production en."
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
    "q": "With cross-account RAM in place, When the agent decides to call a tool, it:",
    "options": [
      "Ignores the result. Validate in a non-production environment. Docume.",
      "Sends the tool result back to the model for the next reasoning step.",
      "Only logs it. Revisit after the next metrics review. Coordinate with.",
      "Only streams it. Coordinate with the platform team. Validate in a no."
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
    "q": "Facing a quota increase review, Bedrock Agent vs. single InvokeModel call:",
    "options": [
      "No difference. Coordinate with the platform team. Validate.",
      "Agent can do multi-step reasoning, retrieval, and tool use.",
      "Only Agent streams. Document the decision for auditors. Rev.",
      "Only InvokeModel supports tools. Revisit after the next met."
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
    "q": "With PCI scope on prompts, Agent versioning and aliases help with:",
    "options": [
      "Only cost when the workload runs entirely inside a single Availability Zone.",
      "Promoting a tested agent version (e.g., DRAFT to LIVE) without code change.",
      "Only logging.",
      "Only streaming."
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
    "q": "While CFO tracks token spend daily, If an action group Lambda throws an error, the agent typically:",
    "options": [
      "Ignores it. Validate in a non-production environment. Document.",
      "Receives the error and can reason or retry or inform the user.",
      "Only stops. Revisit after the next metrics review. Coordinate.",
      "Only logs. Coordinate with the platform team. Validate in a no."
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
    "q": "At 500 RPS next quarter, Agent instructions (system prompt) should include:",
    "options": [
      "Only the model name. Coordinate with the platform team.",
      "Role, constraints, and how to use tools and knowledge.",
      "Only action group names. Document the decision for aud.",
      "Only region. Revisit after the next metrics review. Co."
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
    "q": "Given an 800 ms P95 SLA, Prepared data sources for an agent refer to:",
    "options": [
      "Only Lambda. Revisit after the next metrics review. Coordina.",
      "Knowledge Bases (or other data sources) the agent can query.",
      "Only S3. Validate in a non-production environment. Document.",
      "Only APIs. Document the decision for auditors. Revisit after."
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
    "q": "Given an 800 ms P95 SLA, To limit what an agent can do, you should:",
    "options": [
      "Only use one model. Document the decision for auditors. R.",
      "Restrict action groups and use Guardrails + instructions.",
      "Only use streaming. Coordinate with the platform team. Va.",
      "Only use one Knowledge Base. Validate in a non-production."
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
    "q": "After a data residency finding, Agentic workflow means:",
    "options": [
      "Only one API call. Validate in a non-production environment. Docume.",
      "The agent autonomously plans and uses tools/KB over multiple steps.",
      "Only batch. Revisit after the next metrics review. Coordinate with.",
      "Only streaming. Coordinate with the platform team. Validate in a no."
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
    "q": "Under a $40k monthly cap, Guardrail content filter thresholds (e.g., for violence) let you:",
    "options": [
      "Only block everything. Revisit after the next.",
      "Set none/low/medium/high to tune sensitivity.",
      "Only allow everything. Validate in a non-prod.",
      "Only for topics. Document the decision for au."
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
    "q": "While agents move to production aliases, Denied topics in a guardrail:",
    "options": [
      "Only log. Document the decision for auditors. Revisit after the ne.",
      "Cause the guardrail to block or filter content about those topics.",
      "Only at input. Coordinate with the platform team. Validate in a no.",
      "Only for PII. Validate in a non-production environment. Document t."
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
      "Only encryption. Validate in a non-produc.",
      "Guardrails PII filter with redact action.",
      "Only IAM. Revisit after the next metrics.",
      "Only VPC. Coordinate with the platform te."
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
      "Only one model. Coordinate with the platform team. Validate in a non.",
      "Bedrock model invocations and/or agents (configurable per use case).",
      "Only agents. Document the decision for auditors. Revisit after the n.",
      "Only Knowledge Base. Revisit after the next metrics review. Coordina."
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
      "Only log. Document the decision for auditors. R.",
      "Block input or output containing those phrases.",
      "Only for topics. Coordinate with the platform t.",
      "Only at ingest. Validate in a non-production en."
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
    "q": "With cross-account RAM in place, Allowed topics in a guardrail:",
    "options": [
      "Only log when the workload runs entirely inside a single Availability Zone.",
      "Restrict conversation to only those topics; other content can be blocked.",
      "Only for PII.",
      "Only at output."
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
      "Chain separate guardrail IDs on each InvokeModel call for every policy type. Validate in a non-pro.",
      "Only one guardrail per account. Document the decision for auditors. Revisit after the next metrics.",
      "Only for agents. Revisit after the next metrics review. Coordinate with the platform team. Validat."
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
    "q": "Facing a quota increase review, Guardrail versioning allows:",
    "options": [
      "Only one version. Revisit after the next metrics review. Coordin.",
      "Test changes (e.g., new version) before promoting to production.",
      "Only for word filters. Validate in a non-production environment.",
      "Only for topics. Document the decision for auditors. Revisit aft."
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
    "q": "During a HIPAA readiness audit, Customer-managed keys (CMK) for Bedrock encryption:",
    "options": [
      "Not supported. Validate in a non-production environme.",
      "Allow you to control key lifecycle and access in KMS.",
      "Only for S3. Revisit after the next metrics review. C.",
      "Only for agents. Coordinate with the platform team. V."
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
    "q": "Facing a quota increase review, Least privilege for Bedrock usually means:",
    "options": [
      "Grant bedrock:* to all. Coordinate with the platform team. Validate in a non-product.",
      "IAM policies that allow only needed actions (e.g., InvokeModel for specific models).",
      "Only VPC. Document the decision for auditors. Revisit after the next metrics review.",
      "Only Guardrails. Revisit after the next metrics review. Coordinate with the platform."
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
    "q": "Given an 800 ms P95 SLA, PrivateLink for Bedrock enables:",
    "options": [
      "Only public access. Revisit after the next metrics review. Coor.",
      "Private connectivity from your VPC to Bedrock without internet.",
      "Only cross-account. Validate in a non-production environment. D.",
      "Only logging. Document the decision for auditors. Revisit after."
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
      "Only Guardrails. Document the decision for.",
      "CloudTrail (Bedrock API calls are logged).",
      "Only X-Ray. Coordinate with the platform t.",
      "Only CloudWatch. Validate in a non-product."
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
      "Data always leaves the region. Validate in a non-produ.",
      "Data stays in the region where you invoke (by design).",
      "Only in us-east-1. Revisit after the next metrics revi.",
      "Only with CMK. Coordinate with the platform team. Vali."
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
    "q": "Under change-freeze weekend rules, Service control policies (SCPs) can restrict Bedrock:",
    "options": [
      "Only in one account. Coordinate with the platform team.",
      "Across an OU (e.g., deny Bedrock in certain accounts).",
      "Only for IAM. Document the decision for auditors. Revi.",
      "Only for VPC. Revisit after the next metrics review. C."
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
    "q": "After a data residency finding, To allow a Lambda in account A to invoke Bedrock in account B:",
    "options": [
      "Only IAM in A. Revisit after the next metrics review. Coordinate with.",
      "Resource policy on Bedrock in B allowing A + IAM in A allowing invoke.",
      "Only VPC peering. Validate in a non-production environment. Document t.",
      "Only Guardrails. Document the decision for auditors. Revisit after the."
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
      "Bedrock is never used for PCI. Document the decision for auditors. Revis.",
      "Use encryption, VPC, IAM, Guardrails; validate with AWS compliance docs.",
      "Only encryption. Coordinate with the platform team. Validate in a non-pr.",
      "Only Guardrails. Validate in a non-production environment. Document the."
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
    "q": "When throttles spiked last release, API Gateway in front of Lambda that calls Bedrock helps with:",
    "options": [
      "Only cost. Validate in a non-production environ.",
      "Throttling, auth, and a stable API for clients.",
      "Only streaming. Revisit after the next metrics.",
      "Only batch. Coordinate with the platform team."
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
    "q": "During a HIPAA readiness audit, For inference that exceeds Lambda timeout, use:",
    "options": [
      "Only Lambda. Coordinate with the platform team. Validate in a non-.",
      "Step Functions + Lambda (or ECS/Fargate) to orchestrate long runs.",
      "Only API Gateway. Document the decision for auditors. Revisit afte.",
      "Only on-demand. Revisit after the next metrics review. Coordinate."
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
    "q": "After legal demanded audit trails, SageMaker vs. Bedrock for GenAI:",
    "options": [
      "No difference when the workload runs entirely inside a single Availability Zone.",
      "Bedrock = managed FMs; SageMaker = bring your own model, fine-tune, full control.",
      "Only SageMaker has streaming. Validate in a non-production environment. Document.",
      "Only Bedrock has embeddings. Document the decision for auditors. Revisit after th."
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
    "q": "During a HIPAA readiness audit, To A/B test two models in production, you can:",
    "options": [
      "Only deploy one. Document the decision for auditors. Revisit after the nex.",
      "Route a percentage of traffic to each model (e.g., Lambda or API Gateway).",
      "Only use batch. Coordinate with the platform team. Validate in a non-produ.",
      "Only use Provisioned Throughput. Validate in a non-production environment."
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
    "q": "Facing a quota increase review, Infrastructure as Code for a Bedrock-based app might include:",
    "options": [
      "Only Bedrock console. Validate in a non-production environment. Document.",
      "Terraform or CloudFormation for Lambda, API Gateway, IAM, Bedrock access.",
      "Only IAM. Revisit after the next metrics review. Coordinate with the plat.",
      "Only CloudWatch. Coordinate with the platform team. Validate in a non-pro."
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
    "q": "With PCI scope on prompts, Cold start for Lambda calling Bedrock is reduced by:",
    "options": [
      "Only increasing memory. Coordinate with the platform team. Validate in.",
      "Provisioned concurrency or keeping Lambda warm (e.g., periodic pings).",
      "Only streaming. Document the decision for auditors. Revisit after the.",
      "Only batch. Revisit after the next metrics review. Coordinate with the."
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
    "q": "As latency SLOs tighten this sprint, To run your own fine-tuned model (e.g., from SageMaker) in production, you would typically:",
    "options": [
      "Only use Bedrock. Revisit after the next metrics review. Coordinate.",
      "Deploy on SageMaker real-time endpoint or in a container (ECS/EKS).",
      "Only Lambda. Validate in a non-production environment. Document the.",
      "Only Knowledge Base. Document the decision for auditors. Revisit af."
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
    "q": "Under a $40k monthly cap, Canary deployment for a GenAI API means:",
    "options": [
      "Only one version. Validate in a non-production environment. Document.",
      "Route a small % of traffic to new version, then increase if healthy.",
      "Only batch. Revisit after the next metrics review. Coordinate with t.",
      "Only async. Coordinate with the platform team. Validate in a non-pro."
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
    "q": "With eu-west-1 residency required, When to use ECS/Fargate vs. Lambda for Bedrock invocation:",
    "options": [
      "Always Lambda when the workload runs entirely inside a single Availability Zone.",
      "Lambda for event-driven, short runs; ECS for long-running or stateful workers.",
      "Always ECS.",
      "Only for batch."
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
      "Provisioned Throughput. Document the decision for aud.",
      "On-Demand or Serverless (pay per use, no commitment).",
      "Only batch. Coordinate with the platform team. Valida.",
      "Only custom model. Validate in a non-production envir."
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
    "q": "With cross-account RAM in place, Key metrics to monitor for a Bedrock-based API include:",
    "options": [
      "Only cost. Validate in a non-production environme.",
      "Latency, error rate, token usage, and throttling.",
      "Only tokens. Revisit after the next metrics revie.",
      "Only Guardrails. Coordinate with the platform tea."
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
    "q": "For a bilingual launch in two weeks, To detect when a model response is off-topic or low quality, you can:",
    "options": [
      "Only use more tokens. Coordinate with the platform team. Validate in a.",
      "Log inputs/outputs (redacted) and use evaluation or Guardrails metrics.",
      "Only use one model. Document the decision for auditors. Revisit after t.",
      "Only use batch. Revisit after the next metrics review. Coordinate with."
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
    "q": "During a HIPAA readiness audit, X-Ray tracing for a GenAI request can show:",
    "options": [
      "Only Bedrock. Revisit after the next metrics review. Co.",
      "API Gateway → Lambda → Bedrock and latency per segment.",
      "Only Lambda. Validate in a non-production environment.",
      "Only errors. Document the decision for auditors. Revisi."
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
    "q": "Given an 800 ms P95 SLA, CloudWatch Logs for Bedrock invocations:",
    "options": [
      "Always log full prompts by default. Document the decision for auditors.",
      "Can be enabled; ensure PII/sensitive data is not logged or is redacted.",
      "Only for batch. Coordinate with the platform team. Validate in a non-pr.",
      "Only for agents. Validate in a non-production environment. Document the."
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
    "q": "As latency SLOs tighten this sprint, To set an alarm when Bedrock error rate exceeds a threshold, use:",
    "options": [
      "Only X-Ray. Validate in a non-production environment. Document the.",
      "CloudWatch alarm on Bedrock metrics (e.g., InvocationClientError).",
      "Only Guardrails. Revisit after the next metrics review. Coordinate.",
      "Only CloudTrail. Coordinate with the platform team. Validate in a."
    ],
    "correct": 1,
    "explain": "Create a CloudWatch alarm on the appropriate Bedrock metric (e.g., client errors).",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0125"
  },
  {
    "mode": "exam",
    "topic": "Monitoring systems",
    "q": "With eu-west-1 residency required, Evaluating RAG quality might include:",
    "options": [
      "Only latency. Coordinate with the platform team. Validate in a non-produ.",
      "Relevance of retrieved chunks and faithfulness of the answer to context.",
      "Only token count. Document the decision for auditors. Revisit after the.",
      "Only cost. Revisit after the next metrics review. Coordinate with the pl."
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
    "q": "Given an 800 ms P95 SLA, A/B test results for two models should compare:",
    "options": [
      "Only cost. Revisit after the next metrics rev.",
      "Quality (e.g., relevance), latency, and cost.",
      "Only latency. Validate in a non-production en.",
      "Only tokens. Document the decision for audito."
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
    "q": "At 500 RPS next quarter, Dashboard for a production GenAI app should include:",
    "options": [
      "Only score. Document the decision for auditors. Revisit after th.",
      "Request count, latency (p50/p99), error rate, token usage, cost.",
      "Only Guardrails. Coordinate with the platform team. Validate in.",
      "Only model ID. Validate in a non-production environment. Documen."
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
      "Only cost when the workload runs entirely inside a single Availability Zone. Validate.",
      "Requests may be limited per second; use exponential backoff or Provisioned Throughput.",
      "Only for batch. Revisit after the next metrics review. Coordinate with the platform te.",
      "Only for streaming. Coordinate with the platform team. Validate in a non-production en."
    ],
    "correct": 1,
    "explain": "Bedrock has TPS limits; handle throttling with backoff or reserve capacity with Provisioned Throughput.",
    "obj": "4.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    "id": "genai-main-0129"
  }
];
