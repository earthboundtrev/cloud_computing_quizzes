# AWS Certified Generative AI Developer – Professional (AIP-C01) curriculum plan

- **Track:** `aws_genai` in `earthboundtrev/cloud_computing_quizzes`. Baseline is main `b243969` (315 pool items across `data/aws-genai-questions.js`, `data/aws-genai-ramp-questions.js` and `data/aws-genai-scenario-questions.js`).
- **Purpose:** Source for issue #13, the AIP-C01 GenAI bank ramp, which the Lead Dev will launch from this plan.
- **Written:** 2026-12-30 (ET), read-only. GitHub was not modified.
- **Sources:** Only the official AWS exam guide, the AWS certification page and AWS documentation, all fetched 2026-12-30. No brain-dump or leaked exam content was used.

## 1. Exam facts

| Fact | What AWS says | Source (fetched 2026-12-30) |
|---|---|---|
| Code | AIP-C01 | Exam guide PDF, HTTP 200 |
| Title | **AWS Certified Generative AI Developer - Professional** | Exam guide PDF; certification page, HTTP 200 |
| Level | Professional | Certification page |
| Format | "75 questions, either multiple choice or multiple response". Multiple choice: "one correct response and three incorrect responses". Multiple response: "two or more correct responses out of five or more response options", all of which must be selected. "There is no penalty for guessing." | Certification page; exam guide |
| Question count | 75 = **65 scored + 10 unscored**. The unscored questions "are not identified on the exam". | Exam guide |
| Duration | **180 minutes** | Certification page |
| Passing score | **750** on a scaled score of 100–1,000. Compensatory: "you do not need to achieve a passing score in each section". | Exam guide |
| Domain weights | 31% / 26% / 20% / 12% / 11% | Exam guide |
| Cost, delivery, languages | 300 USD. Pearson VUE test center or online proctored. English, Japanese, Korean, Simplified Chinese. | Certification page |
| Target candidate | "2 or more years of experience building production-grade applications on AWS or with open-source technologies, general AI/ML or data engineering experience, and 1 year of hands-on experience implementing GenAI solutions." | Exam guide |
| Out of scope | "Model development and training", "Advanced ML techniques", "Data engineering and feature engineering" | Exam guide |
| Version / retirement | The guide is "Exam Guide (AIP-C01)", copyright 2026. Neither official page announces a new version or a retirement. | Exam guide; certification page |

Sources:
- Exam guide PDF: https://docs.aws.amazon.com/pdfs/aws-certification/latest/ai-professional-01/ai-professional-01.pdf (HTTP 200, no `Location`)
- HTML guide: https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html (HTTP 200, no `Location`). This page holds the introduction, exam content and domain list. Each domain's tasks and skills are on `ai-professional-01-domain1.html` … `-domain5.html`, and all five return HTTP 200 with no `Location`.
- Certification page: https://aws.amazon.com/certification/certified-generative-ai-developer-professional/ (HTTP 200, no `Location`)
- The older path `https://docs.aws.amazon.com/aws-certification/latest/examguides/ai-professional-01.html` returns **302**. Do not cite it.

**What AWS doesn't publish:**
- The share of multiple-response questions.
- Task-level or skill-level weights. Only domain weights are published.
- Which services or model versions the exam is pinned to. The guide says its lists are "non-exhaustive and subject to change".
- A release or retirement date, on the pages checked.

**App mismatch:** `aws_genai_quiz.html` says "Passing: 75%". AWS reports a scaled score with a 750 minimum, which is not the same as 75% correct. Label the app value as an internal practice threshold.

## 2. Official domains, tasks and skills (verbatim)

Source for every line below: the HTML domain pages
`https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain{1..5}.html`, fetched 2026-12-30, each HTTP 200 on the first hop with no `Location`. The text matches the PDF. Domain weights come from the guide's "Content outline".

**Weighting:** AWS publishes domain weights only. The repo splits each domain weight evenly across its tasks (`0.31 / 6`, and so on). That even split is an **app convention**, not an AWS figure.

**Content Domain 1: Foundation Model Integration, Data Management, and Compliance (31% of scored content)**

- **Task 1.1: Analyze requirements and design GenAI solutions.**
  - 1.1.1: Create comprehensive architectural designs that align with specific business needs and technical constraints (for example, by using appropriate FMs, integration patterns, deployment strategies).
  - 1.1.2: Develop technical proof-of-concept implementations to validate feasibility, performance characteristics, and business value before proceeding to full-scale deployment (for example, by using Amazon Bedrock).
  - 1.1.3: Create standardized technical components to ensure consistent implementation across multiple deployment scenarios (for example, by using the AWS Well-Architected Framework, AWS WA Tool Generative AI Lens).

- **Task 1.2: Select and configure FMs.**
  - 1.2.1: Assess and choose FMs to ensure optimal alignment with specific business use cases and technical requirements (for example, by using performance benchmarks, capability analysis, limitation evaluation).
  - 1.2.2: Create flexible architecture patterns to enable dynamic model selection and provider switching without requiring code modifications (for example, by using AWS Lambda, Amazon API Gateway, AWS AppConfig).
  - 1.2.3: Design resilient AI systems to ensure continuous operation during service disruptions (for example, by using AWS Step Functions circuit breaker patterns, Amazon Bedrock Cross-Region Inference for models that have limited regional availability, cross-Region model deployment, graceful degradation strategies).
  - 1.2.4: Implement FM customization deployment and lifecycle management (for example, by using Amazon SageMaker AI to deploy domain-specific fine-tuned models, parameter-efficient adaptation techniques such as low-rank adaptation [LoRA] and adapters for model deployment, SageMaker Model Registry for versioning and to deploy customized models, automated deployment pipelines to update models, rollback strategies for failed deployments, lifecycle management to retire and replace models).

- **Task 1.3: Implement data validation and processing pipelines for FM consumption.**
  - 1.3.1: Create comprehensive data validation workflows to ensure data meets quality standards for FM consumption (for example, by using AWS Glue Data Quality, SageMaker Data Wrangler, custom Lambda functions, Amazon CloudWatch metrics).
  - 1.3.2: Create data processing workflows to handle complex data types including text, image, audio, and tabular data with specialized processing requirements for FM consumption (for example, by using Amazon Bedrock multimodal models, SageMaker Processing, AWS Transcribe, advanced multimodal pipeline architectures).
  - 1.3.3: Format input data for FM inference according to model-specific requirements (for example, by using JSON formatting for Amazon Bedrock API requests, structured data preparation for SageMaker AI endpoints, conversation formatting for dialog-based applications).
  - 1.3.4: Enhance input data quality to improve FM response quality and consistency (for example, by using Amazon Bedrock to reformat text, Amazon Comprehend to extract entities, Lambda functions to normalize data).

- **Task 1.4: Design and implement vector store solutions.**
  - 1.4.1: Create advanced vector database architectures specifically for FM augmentation to enable efficient semantic retrieval beyond traditional search capabilities (for example, by using Amazon Bedrock Knowledge Bases for hierarchical organization, Amazon OpenSearch Service with the Neural plugin for Amazon Bedrock integration for topic-based segmentation, Amazon RDS with Amazon S3 document repositories, Amazon DynamoDB with vector databases for metadata and embeddings).
  - 1.4.2: Develop comprehensive metadata frameworks to improve search precision and context awareness for FM interactions (for example, by using S3 object metadata for document timestamps, custom attributes for authorship information, tagging systems for domain classification).
  - 1.4.3: Implement high-performance vector database architectures to optimize semantic search performance at scale for FM retrieval (for example, by using OpenSearch sharding strategies, multi-index approaches for specialized domains, hierarchical indexing techniques).
  - 1.4.4: Use AWS services to create integration components to connect with resources (for example, document management systems, knowledge bases, internal wikis for comprehensive data integration in GenAI applications).
  - 1.4.5: Design and deploy data maintenance systems to ensure that vector stores contain current and accurate information for FM augmentation (for example, by using incremental update mechanisms, real-time change detection systems, automated synchronization workflows, scheduled refresh pipelines).

- **Task 1.5: Design retrieval mechanisms for FM augmentation.**
  - 1.5.1: Develop effective document segmentation approaches to optimize retrieval performance for FM context augmentation (for example, by using Amazon Bedrock chunking capabilities, Lambda functions to implement fixed-size chunking, custom processing for hierarchical chunking based on content structure).
  - 1.5.2: Select and configure optimal embedding solutions to create efficient vector representations for semantic search (for example, by using Amazon Titan embeddings based on dimensionality and domain fit, by evaluating performance characteristics of Amazon Bedrock embedding models, by using Lambda functions to batch generate embeddings).
  - 1.5.3: Deploy and configure vector search solutions to enable semantic search capabilities for FM augmentation (for example, by using OpenSearch Service with vector search capabilities, Amazon Aurora with the pgvector extension, Amazon Bedrock Knowledge Bases with managed vector store functionality).
  - 1.5.4: Create advanced search architectures to improve the relevance and accuracy of retrieved information for FM context (for example, by using OpenSearch for semantic search, hybrid search that combines keywords and vectors, Amazon Bedrock reranker models).
  - 1.5.5: Develop sophisticated query handling systems to improve the retrieval effectiveness and result quality for FM augmentation (for example, by using Amazon Bedrock for query expansion, Lambda functions for query decomposition, Step Functions for query transformation).
  - 1.5.6: Create consistent access mechanisms to enable seamless integration with FMs (for example, by using function calling interfaces for vector search, Model Context Protocol [MCP] clients for vector queries, standardized API patterns for retrieval augmentation).

- **Task 1.6: Implement prompt engineering strategies and governance for FM interactions.**
  - 1.6.1: Create effective model instruction frameworks to control FM behavior and outputs (for example, by using Amazon Bedrock Prompt Management to enforce role definitions, Amazon Bedrock Guardrails to enforce responsible AI guidelines, template configurations to format responses).
  - 1.6.2: Build interactive AI systems to maintain context and improve user interactions with FMs (for example, by using Step Functions for clarification workflows, Amazon Comprehend for intent recognition, DynamoDB for conversation history storage).
  - 1.6.3: Implement comprehensive prompt management and governance systems to ensure consistency and oversight of FM operations (for example, by using Amazon Bedrock Prompt Management to create parameterized templates and approval workflows, Amazon S3 to store template repositories, AWS CloudTrail to track usage, Amazon CloudWatch Logs to log access).
  - 1.6.4: Develop quality assurance systems to ensure prompt effectiveness and reliability for FMs (for example, by using Lambda functions to verify expected output, Step Functions to test edge cases, CloudWatch to test prompt regression).
  - 1.6.5: Enhance FM performance to refine prompts iteratively and improve response quality beyond basic prompting techniques (for example, by using structured input components, output format specifications, chain-of-thought instruction patterns, feedback loops).
  - 1.6.6: Design complex prompt systems to handle sophisticated tasks with FMs (for example, by using Amazon Bedrock Prompt Flows for sequential prompt chains, conditional branching based on model responses, reusable prompt components, integrated pre-processing and post-processing steps).

**Content Domain 2: Implementation and Integration (26% of scored content)**

- **Task 2.1: Implement agentic AI solutions and tool integrations.**
  - 2.1.1: Develop intelligent autonomous systems with appropriate memory and state management capabilities (for example, by using Strands Agents and AWS Agent Squad for multi-agent systems, MCP for agent-tool interactions).
  - 2.1.2: Create advanced problem-solving systems to give FMs the ability to break down and solve complex problems by following structured reasoning steps (for example, by using Step Functions to implement ReAct patterns and chain-of-thought reasoning approaches).
  - 2.1.3: Develop safeguarded AI workflows to ensure controlled FM behavior (for example, by using Step Functions to implement stopping conditions, Lambda functions to implement timeout mechanisms, IAM policies to enforce resource boundaries, circuit breakers to mitigate failures).
  - 2.1.4: Create sophisticated model coordination systems to optimize performance across multiple capabilities (for example, by using specialized FMs to perform complex tasks, custom aggregation logic for model ensembles, model selection frameworks).
  - 2.1.5: Develop collaborative AI systems to enhance FM capabilities with human expertise (for example, by using Step Functions to orchestrate review and approval processes, API Gateway to implement feedback collection mechanisms, human augmentation patterns).
  - 2.1.6: Implement intelligent tool integrations to extend FM capabilities and to ensure reliable tool operations (for example, by using the Strands API to implement custom behaviors, standardized function definitions, Lambda functions to implement error handling and parameter validation).
  - 2.1.7: Develop model extension frameworks to enhance FM capabilities (for example, by using Lambda functions to implement stateless MCP servers that provide lightweight tool access, Amazon ECS to implement MCP servers that provide complex tools, MCP client libraries to ensure consistent access patterns).

- **Task 2.2: Implement model deployment strategies.**
  - 2.2.1: Deploy FMs based on specific application needs and performance requirements (for example, by using Lambda functions for on-demand invocation, Amazon Bedrock provisioned throughput configurations, SageMaker AI endpoints to implement hybrid solutions).
  - 2.2.2: Deploy FM solutions by addressing unique challenges of large language models (LLMs) that differ from traditional ML deployments (for example, by implementing container-based deployment patterns that are optimized for memory requirements, GPU utilization, and token processing capacity, by following specialized model loading strategies).
  - 2.2.3: Develop optimized FM deployment approaches to balance performance and resource requirements for GenAI workloads (for example, by selecting appropriate models, by using smaller pre-trained models for specific tasks, by using API-based model cascading to perform routine queries).

- **Task 2.3: Design and implement enterprise integration architectures.**
  - 2.3.1: Create enterprise connectivity solutions to seamlessly incorporate FM capabilities into existing enterprise environments (for example, by using API-based integrations with legacy systems, event-driven architectures to implement loose coupling, data synchronization patterns).
  - 2.3.2: Develop integrated AI capabilities to enhance existing applications with GenAI functionality (for example, by using API Gateway to implement microservice integrations, Lambda functions for webhook handlers, Amazon EventBridge to implement event-driven integrations).
  - 2.3.3: Create secure access frameworks to ensure appropriate security controls (for example, by using identity federation between FM services and enterprise systems, role-based access control for model and data access, least privilege API access to FMs).
  - 2.3.4: Develop cross-environment AI solutions to ensure data compliance across jurisdictions while enabling FM access (for example, by using AWS Outposts for on-premises data integration, AWS Wavelength to perform edge deployments, secure routing between cloud and on-premises resources).
  - 2.3.5: Implement CI/CD pipelines and GenAI gateway architectures to implement secure and compliant consumption patterns in enterprise environments (for example, by using AWS CodePipeline, AWS CodeBuild, automated testing frameworks for continuous deployment and testing of GenAI components with security scans and rollback support, centralized abstraction layers, observability and control mechanisms).

- **Task 2.4: Implement FM API integrations.**
  - 2.4.1: Create flexible model interaction systems (for example, by using Amazon Bedrock APIs to manage synchronous requests from various compute environments, language-specific AWS SDKs and Amazon SQS for asynchronous processing, API Gateway to provide custom API clients with request validation).
  - 2.4.2: Develop real-time AI interaction systems to provide immediate feedback from FM (for example, by using Amazon Bedrock streaming APIs for incremental response delivery, WebSockets or server-sent events to generate text in real time, API Gateway to implement chunked transfer encoding).
  - 2.4.3: Create resilient FM systems to ensure reliable operations (for example, by using the AWS SDK for exponential backoff, API Gateway to manage rate limiting, fallback mechanisms for graceful degradation, AWS X-Ray to provide observability across service boundaries).
  - 2.4.4: Develop intelligent model routing systems to optimize model selection (for example, by using application code to implement static routing configurations, Step Functions for dynamic content-based routing to specialized FMs, intelligent model routing based on metrics, API Gateway with request transformations for routing logic).

- **Task 2.5: Implement application integration patterns and development tools.**
  - 2.5.1: Create FM API interfaces to address the specific requirements of GenAI workloads (for example, by using API Gateway to handle streaming responses, token limit management, retry strategies to handle model timeouts).
  - 2.5.2: Develop accessible AI interfaces to accelerate adoption and integration of FMs (for example, by using AWS Amplify to develop declarative UI components, OpenAPI specifications for API-first development approaches, Amazon Bedrock Prompt Flows for no-code workflow builders).
  - 2.5.3: Create business system enhancements (for example, by using Lambda functions to implement customer relationship management [CRM] enhancements, Step Functions to orchestrate document processing systems, Amazon Bedrock Data Automation to manage automated data processing workflows).
  - 2.5.4: Enhance developer productivity to accelerate development workflows for GenAI applications (for example, by using Amazon Q Developer to generate and refactor code, code suggestions for API assistance, AI component testing, performance optimization).
  - 2.5.5: Develop advanced GenAI applications to implement sophisticated AI capabilities (for example, by using Strands Agents and AWS Agent Squad for AWS native orchestration, Step Functions to orchestrate agent design patterns, Amazon Bedrock to manage prompt chaining patterns).
  - 2.5.6: Improve troubleshooting efficiency for FM applications (for example, by using CloudWatch Logs Insights to analyze prompts and responses, X-Ray to trace FM API calls, Amazon Q Developer to implement GenAI-specific error pattern recognition).

**Content Domain 3: AI Safety, Security, and Governance (20% of scored content)**

- **Task 3.1: Implement input and output safety controls.**
  - 3.1.1: Develop comprehensive content safety systems to protect against harmful user inputs to FMs (for example, by using Amazon Bedrock guardrails to filter content, Step Functions and Lambda functions to implement custom moderation workflows, real-time validation mechanisms).
  - 3.1.2: Create content safety frameworks to prevent harmful outputs (for example, by using Amazon Bedrock guardrails to filter responses, specialized FM evaluations for content moderation and toxicity detection, text-to-SQL transformations to ensure deterministic results).
  - 3.1.3: Develop accuracy verification systems to reduce hallucinations in FM responses (for example, by using Amazon Bedrock Knowledge Base to ground responses and perform fact-checking, confidence scoring and semantic similarity search for verification, JSON Schema to enforce structured outputs).
  - 3.1.4: Create defense-in-depth safety systems to provide comprehensive protection against FM misuse (for example, by using Amazon Comprehend to develop pre-processing filters, Amazon Bedrock to implement model-based guardrails, Lambda functions to perform post-processing validation, API Gateway to implement API response filtering).
  - 3.1.5: Implement advanced threat detection to protect against adversarial inputs and security vulnerabilities (for example, by using prompt injection and jailbreak detection mechanisms, input sanitization and content filters, safety classifiers, automated adversarial testing workflows).

- **Task 3.2: Implement data security and privacy controls.**
  - 3.2.1: Develop protected AI environments to ensure comprehensive security for FM deployments (for example, by using VPC endpoints to isolate networks, IAM policies to enforce secure data access patterns, AWS Lake Formation to provide granular data access, CloudWatch to monitor data access).
  - 3.2.2: Develop privacy-preserving systems to protect sensitive information during FM interactions (for example, by using Amazon Comprehend and Amazon Macie to detect personally identifiable information [PII], Amazon Bedrock native data privacy features, Amazon Bedrock guardrails to filter outputs, Amazon S3 Lifecycle configurations to implement data retention policies).
  - 3.2.3: Create privacy-focused AI systems to protect user privacy while maintaining FM utility and effectiveness (for example, by using data masking techniques, Amazon Comprehend PII detection, anonymization strategies for sensitive information, Amazon Bedrock guardrails).

- **Task 3.3: Implement AI governance and compliance mechanisms.**
  - 3.3.1: Develop compliance frameworks to ensure regulatory compliance for FM deployments (for example, by using SageMaker AI to develop programmatic model cards, AWS Glue to automatically track data lineage, metadata tagging for systematic data source attribution, CloudWatch Logs to collect comprehensive decision logs).
  - 3.3.2: Implement data source tracking to maintain traceability in GenAI applications (for example, by using AWS Glue Data Catalog to register data sources, metadata tagging for source attribution in FM-generated content, CloudTrail for audit logging).
  - 3.3.3: Create organizational governance systems to ensure consistent oversight of FM implementations (for example, by using comprehensive frameworks that align with organizational policies, regulatory requirements, and responsible AI principles).
  - 3.3.4: Implement continuous monitoring and advanced governance controls to support safety audits and regulatory readiness (for example, by using automated detection for misuse, drift, and policy violations, bias drift monitoring, automated alerting and remediation workflows, token-level redaction, response logging, AI output policy filters).

- **Task 3.4: Implement responsible AI principles.**
  - 3.4.1: Develop transparent AI systems in FM outputs (for example, by using reasoning displays to provide user-facing explanations, CloudWatch to collect confidence metrics and quantify uncertainty, evidence presentation for source attribution, Amazon Bedrock agent tracing to provide reasoning traces).
  - 3.4.2: Apply fairness evaluations to ensure unbiased FM outputs (for example, by using pre-defined fairness metrics in CloudWatch, Amazon Bedrock Prompt Management and Amazon Bedrock Prompt Flows to perform systematic A/B testing, Amazon Bedrock with LLM-as-a-judge solutions to perform automated model evaluations).
  - 3.4.3: Develop policy-compliant AI systems to ensure adherence to responsible AI practices (for example, by using Amazon Bedrock guardrails based on policy requirements, model cards to document FM limitations, Lambda functions to perform automated compliance checks).

**Content Domain 4: Operational Efficiency and Optimization for GenAI Applications (12% of scored content)**

- **Task 4.1: Implement cost optimization and resource efficiency strategies.**
  - 4.1.1: Develop token efficiency systems to reduce FM costs while maintaining effectiveness (for example, by using token estimation and tracking, context window optimization, response size controls, prompt compression, context pruning, response limiting).
  - 4.1.2: Create cost-effective model selection frameworks (for example, by using cost-capability tradeoff evaluation, tiered FM usage based on query complexity, inference cost balancing against response quality, price-to-performance ratio measurement, efficient inference patterns).
  - 4.1.3: Develop high-performance FM systems to maximize resource utilization and throughput for GenAI workloads (for example, by using batching strategies, capacity planning, utilization monitoring, auto-scaling configurations, provisioned throughput optimization).
  - 4.1.4: Create intelligent caching systems to reduce costs and improve response times by avoiding unnecessary FM invocations (for example, by using semantic caching, result fingerprinting, edge caching, deterministic request hashing, prompt caching).

- **Task 4.2: Optimize application performance.**
  - 4.2.1: Create responsive AI systems to address latency-cost tradeoffs and improve the user experience with FMs (for example, by using pre-computation to perform predictable queries, latency-optimized Amazon Bedrock models for time-sensitive applications, parallel requests for complex workflows, response streaming, performance benchmarking).
  - 4.2.2: Enhance retrieval performance to improve the relevance and speed of retrieved information for FM context augmentation (for example, by using index optimization, query preprocessing, hybrid search implementation with custom scoring).
  - 4.2.3: Implement FM throughput optimization to address the specific throughput challenges of GenAI workloads (for example, by using token processing optimization, batch inference strategies, concurrent model invocation management).
  - 4.2.4: Enhance FM performance to achieve optimal results for specific GenAI use cases (for example, by using model-specific parameter configurations, A/B testing to evaluate improvements, appropriate temperature and top-k/top-p selection based on requirements).
  - 4.2.5: Create efficient resource allocation systems specifically for FM workloads (for example, by using capacity planning for token processing requirements, utilization monitoring for prompt and completion patterns, auto-scaling configurations that are optimized for GenAI traffic patterns).
  - 4.2.6: Optimize FM system performance for GenAI workflows (for example, by using API call profiling for prompt-completion patterns, vector database query optimization for retrieval augmentation, latency reduction techniques specific to LLM inference, efficient service communication patterns).

- **Task 4.3: Implement monitoring systems for GenAI applications.**
  - 4.3.1: Create holistic observability systems to provide complete visibility into FM application performance (for example, by using operational metrics, performance tracing, FM interaction tracing, business impact metrics with custom dashboards).
  - 4.3.2: Implement comprehensive GenAI monitoring systems to proactively identify issues and evaluate key performance indicators specific to FM implementations (for example, by using CloudWatch to track token usage; prompt effectiveness; hallucination rates; and response quality, anomaly detection for token burst patterns and response drift, Amazon Bedrock Model Invocation Logs to perform detailed request and response analysis, performance benchmarks, cost anomaly detection).
  - 4.3.3: Develop integrated observability solutions to provide actionable insights for FM applications (for example, by using operational metric dashboards, business impact visualizations, compliance monitoring, forensic traceability and audit logging, user interaction tracking, model behavior pattern tracking).
  - 4.3.4: Create tool performance frameworks to ensure optimal tool operation and utilization for FMs (for example, by using call pattern tracking, performance metric collection, tool calling observability and multi-agent coordination tracking, usage baselines for anomaly detection).
  - 4.3.5: Create vector store operational management systems to ensure optimal vector store operation and reliability for FM augmentation (for example, by using performance monitoring for vector databases, automated index optimization routines, data quality validation processes).
  - 4.3.6: Develop FM-specific troubleshooting frameworks to identify unique GenAI failure modes that are not present in traditional ML systems (for example, by using golden datasets to detect hallucinations, output diffing techniques to conduct response consistency analysis, reasoning path tracing to identify logical errors, specialized observability pipelines).

**Content Domain 5: Testing, Validation, and Troubleshooting (11% of scored content)**

- **Task 5.1: Implement evaluation systems for GenAI.**
  - 5.1.1: Develop comprehensive assessment frameworks to evaluate the quality and effectiveness of FM outputs beyond traditional ML evaluation approaches (for example, by using metrics for relevance, factual accuracy, consistency, and fluency).
  - 5.1.2: Create systematic model evaluation systems to identify optimal configurations (for example, by using Amazon Bedrock Model Evaluations, A/B testing and canary testing of FMs, multi-model evaluation, cost-performance analysis to measure token efficiency, latency-to-quality ratios, and business outcomes).
  - 5.1.3: Develop user-centered evaluation mechanisms to continuously improve FM performance based on user experience (for example, by using feedback interfaces, rating systems for model outputs, annotation workflows to assess response quality).
  - 5.1.4: Create systematic quality assurance processes to maintain consistent performance standards for FMs (for example, by using continuous evaluation workflows, regression testing for model outputs, automated quality gates for deployments).
  - 5.1.5: Develop comprehensive assessment systems to ensure thorough evaluation from multiple perspectives for FM outputs (for example, by using RAG evaluation, automated quality assessment with LLM-as-a-Judge techniques, human feedback collection interfaces).
  - 5.1.6: Implement retrieval quality testing to evaluate and optimize information retrieval components for FM augmentation (for example, by using relevance scoring, context matching verification, retrieval latency measurements).
  - 5.1.7: Develop agent performance frameworks to ensure that agents perform tasks correctly and efficiently (for example, by using task completion rate measurements, tool usage effectiveness evaluations, Amazon Bedrock Agent evaluations, reasoning quality assessment in multi-step workflows).
  - 5.1.8: Create comprehensive reporting systems to communicate performance metrics and insights effectively to stakeholders for FM implementations (for example, by using visualization tools, automated reporting mechanisms, model comparison visualizations).
  - 5.1.9: Create deployment validation systems to maintain reliability during FM updates (for example, by using synthetic user workflows, AI-specific output validation for hallucination rates and semantic drift, automated quality checks to ensure response consistency).

- **Task 5.2: Troubleshoot GenAI applications.**
  - 5.2.1: Resolve content handling issues to ensure that necessary information is processed completely in FM interactions (for example, by using context window overflow diagnostics, dynamic chunking strategies, prompt design optimization, truncation-related error analysis).
  - 5.2.2: Diagnose and resolve FM integration issues to identify and fix API integration problems specific to GenAI services (for example, by using error logging, request validation, response analysis).
  - 5.2.3: Troubleshoot prompt engineering problems to improve FM response quality and consistency beyond basic prompt adjustments (for example, by using prompt testing frameworks, version comparison, systematic refinement).
  - 5.2.4: Troubleshoot retrieval system issues to identify and resolve problems that affect information retrieval effectiveness for FM augmentation (for example, by using model response relevance analysis, embedding quality diagnostics, drift monitoring, vectorization issue resolution, chunking and preprocessing remediation, vector search performance optimization).
  - 5.2.5: Troubleshoot prompt maintenance issues to continuously improve the performance of FM interactions (for example, by using template testing and CloudWatch Logs to diagnose prompt confusion, X-Ray to implement prompt observability pipelines, schema validation to detect format inconsistencies, systematic prompt refinement workflows).

## 3. Current coverage at `b243969`

**Pool:** 315 items = main 81 + ramp 222 + scenario 12. `data/retired-ids.json` maps 54 retired IDs, and none of those IDs is still in the banks. This matches the PR #208 state, so the bank has not changed since then. The readiness catalog has 315 `aws_genai` rows, and every row's `domainId` matches its item's `obj` domain.

The bank tags items only to tasks (`obj` = `N.M`). There is **no skill/`sub` tag**, so the skill coverage below comes from reading stems and keys.

### 3.1 Domains and #169

The live GenAI exam pool has **400** unique items (main 80 + ramp 308 + scenario 12). #169 warns when |share − weight| > max(5 points, 30% of the weight). Every domain needs at least 10 items, and a weighted domain with 0 items fails.

| Domain | Items | Share | Weight | Diff | Tolerance | #169 |
|---|---:|---:|---:|---:|---:|---|
| D1 Foundation Model Integration, Data Management, and Compliance | 130 | 32.5% | 31% | +1.5 | 9.3 | ok |
| D2 Implementation and Integration | 102 | 25.5% | 26% | −0.5 | 7.8 | ok |
| D3 AI Safety, Security, and Governance | 78 | 19.5% | 20% | −0.5 | 6.0 | ok |
| D4 Operational Efficiency and Optimization for GenAI Applications | 47 | 11.8% | 12% | −0.2 | 5.0 | ok |
| D5 Testing, Validation, and Troubleshooting | 43 | 10.8% | 11% | −0.2 | 5.0 | ok |

These counts match the earlier review. Every domain has more than 10 items.

### 3.2 Tasks

| Task | Tagged | Multi | After retiring 43 duplicates and retagging by content (section 5) |
|---|---:|---:|---:|
| 1.1 Analyze requirements and design GenAI solutions | 12 | 2 | 9 |
| 1.2 Select and configure FMs | 19 | 3 | 9 |
| 1.3 Implement data validation and processing pipelines for FM consumption | 12 | 4 | **3** |
| 1.4 Design and implement vector store solutions | 12 | 5 | 19 |
| 1.5 Design retrieval mechanisms for FM augmentation | 40 | 2 | 35 |
| 1.6 Implement prompt engineering strategies and governance for FM interactions | 12 | 7 | 9 |
| 2.1 Implement agentic AI solutions and tool integrations | 20 | 4 | 21 |
| 2.2 Implement model deployment strategies | 17 | 1 | 16 |
| 2.3 Design and implement enterprise integration architectures | 12 | 3 | 12 |
| 2.4 Implement FM API integrations | 12 | 1 | 8 |
| 2.5 Implement application integration patterns and development tools | 15 | 7 | 10 |
| 3.1 Implement input and output safety controls | 17 | 3 | 18 |
| 3.2 Implement data security and privacy controls | 21 | 5 | 20 |
| 3.3 Implement AI governance and compliance mechanisms | 12 | 1 | 9 |
| 3.4 Implement responsible AI principles | 12 | 3 | 10 |
| 4.1 Implement cost optimization and resource efficiency strategies | 12 | 7 | 15 |
| 4.2 Optimize application performance | 12 | 5 | 9 |
| 4.3 Implement monitoring systems for GenAI applications | 14 | 0 | 13 |
| 5.1 Implement evaluation systems for GenAI | 16 | 6 | 16 |
| 5.2 Troubleshoot GenAI applications | 16 | 2 | 11 |

Tags are uneven by content:
- **Task 1.5 is inflated.** Several items tagged 1.5 test other tasks: `ramp-007` (agent action-group OpenAPI), `ramp-078`, `ramp-145` and `ramp-151` (cost), and `ramp-004` (Flows). Metadata-filter and ingestion items (`main-0036`, `main-0041`, `main-0066`, `main-0070`, `gap66-15-008`, `gap66-15-016`) belong to 1.4.
- **Task 1.2 is inflated** by Converse, streaming, batch and caching items.
- **Task 1.3 is mostly embeddings, chunking and sync**, which belong to 1.5 and 1.4. Real 1.3 content (validation, multimodal processing, input formatting) is nearly absent.

### 3.3 Skill coverage (content review; no `sub` tag exists)

Skills with **0–1 items**:
- 1.1.3 Well-Architected / Generative AI Lens: 0. No item mentions them.
- 1.3.3 input formatting for inference, and 1.3.4 input-quality enhancement: 0 each.
- **1.5.2 embeddings:** about 1 direct item in 1.5 (`main-0072`). The multilingual-embedding items are tagged 1.3. Still thin, as reported earlier.
- **1.5.6 retrieval access through function calling or MCP:** 0. No item in the bank mentions MCP or function calling. Still thin, as reported earlier.
- 1.6.2 interactive context and clarification, and 1.6.4 prompt QA: 0 each. 1.6.1 and 1.6.5: about 1 each.
- 2.1.1 memory/state with Strands, Agent Squad or MCP; 2.1.5 human review; 2.1.7 MCP servers: 0–1. **No item mentions AgentCore, Strands or MCP.** Task 2.1 is almost entirely Bedrock Agents, now "Agents Classic".
- 2.2.3 model cascading and smaller models: 0.
- 2.3.1 legacy/event-driven integration, 2.3.2 microservices/webhooks, 2.3.5 CI/CD and GenAI gateways: 0–1.
- 2.4.3 resilient API calls and 2.4.4 model routing: 0 in 2.4. The retry items are tagged 5.2.
- 2.5.3 business-system enhancement (CRM, BDA), 2.5.4 Amazon Q Developer, 2.5.6 troubleshooting tooling: 0–1.
- 3.1.4 defense in depth and 3.1.5 prompt-injection detection: about 1 each.
- 3.2.3 masking and anonymization: 0.
- 3.3.1 model cards and lineage, and 3.3.4 drift and misuse monitoring: 0.
- 3.4.1 transparency and source attribution: about 1.
- 4.2.2 retrieval performance and 4.2.4 inference parameters: 0–1 in 4.2.
- 4.3.4 tool and multi-agent monitoring, and 4.3.5 vector store operations: 0.
- 5.1.7 agent evaluation: 0.
- 5.2.3 prompt troubleshooting and 5.2.5 prompt maintenance: 0–1.

### 3.4 Level and type mix

- **Levels:** L1 0 · L2 19 (6.0%) · L3 133 (42.2%) · L4 113 (35.9%) · L5 50 (15.9%). By pool: main is L2 10 / L3 71; ramp is L2 8 / L3 51 / L4 113 / L5 50; scenario is L2 1 / L3 11.
- **Types:** single-answer 244 (77.5%), multiple-response 71 (22.5%). All 71 multi items have 5 options; 59 ask for 2 answers and 12 ask for 3. There are no ordering or matching items, and the AIP-C01 guide lists only multiple choice and multiple response.
- **Modes:** exam 290, comparison 13, scenario 12. The 12 scenario items belong to case studies.
- **Scenario-style stems:** 121 stems (38.4%) are at least 160 characters. 62 stems are under 60 characters, 56 of them in the main bank (for example "Denied topics in a guardrail:").

### 3.5 Cue metrics

Single-answer items only, for length cues.

| Set | n | Sole-longest key | Sole-shortest key | All options within ±25% | Stored key positions 0/1/2/3 |
|---|---:|---:|---:|---:|---|
| Whole pool | 244 | 22 = **9.0%** | 86 = **35.2%** | 207 = 84.8% | 80 / 148 / 9 / 7 |
| Main | 81 | 7.4% | **44.4%** | 86.4% | 1 / 80 / 0 / 0 |
| Ramp | 151 | 9.9% | 31.8% | 83.4% | 77 / 58 / 9 / 3 |
| Scenario | 12 | 8.3% | 16.7% | 91.7% | 2 / 10 / 0 / 0 |

- Sole-longest is well under the 35% cap.
- **Sole-shortest is 35.2%**, under the 40% cap but over 35%. The main bank alone is 44.4%, over the cap.
- The ±25% band is 84.8%. PR #208 reported 100% using a different band definition (spread against the item mean). Measured as min ≥ 75% of max, 48 items fall outside.
- Stored keys sit at index 1 on 148 of 244 singles, and on 80 of 81 main singles. The engine shuffles options, so this is reported, not a gate.
- Multi-response key positions: 0 → 71, 1 → 70, 2 → 2, 3 → 1, 4 → 10. The correct answers are almost always the first two options.

**Wrong-only cues** (the phrase appears on a wrong option and on no key):

| Cue | Items |
|---|---:|
| "only" | 30 |
| Absolutist words (always, never, all, none, every, entirely, completely, exclusively, guarantee, impossible) | 80 |
| "without" | 33 |
| "skip" / "skipping" | 65 |
| …of which "and skip" | **39** (matches the earlier review) |
| "instead of" | 20 |
| Any of the above | 168 of 315 |

Other option defects:
- About 20 items use joke or strawman distractors, such as "Share the organization root user password…", "Ask users to tweet request IDs…", "A spreadsheet on a developer laptop synced over email attachments" and "Social media follower count…".
- **34 templated stems** (`ramp-106` … `ramp-139`) contain "In a <industry> AWS organization (initiative GENAI-NNN), leadership requires Professional-grade Bedrock controls for cost, safety, and auditability." 18 of them also contain "(Track NNN)." and ask two questions. 10 have a wrong article ("In a airline", "In a energy"). All 34 end with trailing spaces.

### 3.6 Explanations, refs and duplicates

- **Explanation quotes:** 69 explanations use "Strongest distractor:" and quote a wrong option verbatim. **0 stale quotes.** The other 246 explanations quote nothing; 81 of them are main-bank items and 12 are scenario items.
- **Refs:** 72 unique URLs. **24 return HTTP 302** to the Bedrock user-guide root, affecting **54 items**. The worst is `model-evaluation.html`, used by 27 items, many of which are not about evaluation. Generic refs: `what-is-bedrock.html` on 24 items and the Generative AI Lens landing page on 18. `lint-aws-genai-refs` is a static allow-list check with no network, so it passes anyway. No URL returned 429.
- **Duplicates:** 0 duplicate IDs. There are 43 near-duplicate items, listed in section 5. 14 groups share identical option sets.
- **Repo lints** (read-only): `lint-aws-genai-ramp --ci`, `lint-aws-genai-refs --ci`, `lint-aws-genai-bank-pollution --ci` and `lint-banks --ci` all exit 0.

## 4. Targets per task (400 items)

**Sequence:**
1. Retire the 43 duplicate items in section 5: 315 → 272.
2. Retag by content, as listed in section 5.
3. Add **128 new items**, numbered from the next free `genai-ramp-NNN` ID: 272 → **400**.

Rules:
- Never re-tag an item just to hit a count. Every retag below is justified by what the item tests.
- Keep every valid, non-duplicate item.
- Give each official skill at least 3 items, counting the `sub` tag added in section 6.

| Task | After cleanup | New | Target | Main subtopics for the new items |
|---|---:|---:|---:|---|
| 1.1 | 9 | +9 | 18 | 1.1.1 architecture trade-offs (RAG vs fine-tuning vs agents, build vs buy); 1.1.2 proof of concept with Bedrock to validate feasibility, latency and business value; 1.1.3 Well-Architected Framework and Generative AI Lens reviews |
| 1.2 | 9 | +9 | 18 | 1.2.1 model selection by benchmark, capability, modality and limits; 1.2.2 dynamic model or provider switching with Lambda, API Gateway and AppConfig; 1.2.3 cross-Region inference, circuit breaker, graceful degradation; 1.2.4 custom-model deployment, LoRA/adapters, SageMaker Model Registry, rollback and retirement |
| 1.3 | 3 | +13 | 16 | 1.3.1 Glue Data Quality, Data Wrangler, validation Lambdas; 1.3.2 multimodal pipelines (Transcribe, multimodal FMs, SageMaker Processing, Bedrock Data Automation); 1.3.3 request formatting (Converse messages, model-specific JSON); 1.3.4 entity extraction with Comprehend, normalization, reformatting with Bedrock |
| 1.4 | 19 | +1 | 20 | 1.4.4 connecting document stores, wikis and knowledge bases; 1.4.2 metadata design, if still under 3 after retags |
| 1.5 | 35 | +6 | 41 | **1.5.2** embedding choice (Titan Text Embeddings V2 dimensions, domain fit, batch embedding with Lambda), at least 4; **1.5.6** retrieval exposed as a function-calling tool or through an MCP client/server, at least 3; 1.5.5 query decomposition, if under 3 |
| 1.6 | 9 | +8 | 17 | 1.6.1 role and instruction frameworks; 1.6.2 clarification flows with Step Functions, intent with Comprehend, history in DynamoDB; 1.6.4 prompt QA and regression tests; 1.6.5 structured input, output formats, chain-of-thought, feedback loops; 1.6.6 Prompt Flows chains |
| **D1** | 84 | **+46** | **130 (32.5%)** | |
| 2.1 | 21 | +9 | 30 | 2.1.1 AgentCore Runtime/Memory, Strands Agents, Agent Squad, MCP tools; 2.1.2 ReAct and chain-of-thought with Step Functions; 2.1.3 stopping conditions, timeouts, IAM boundaries, circuit breakers; 2.1.4 model coordination and ensembles; 2.1.5 human approval with Step Functions; 2.1.7 MCP servers on Lambda or ECS |
| 2.2 | 16 | +2 | 18 | 2.2.3 model cascading and smaller task-specific models; 2.2.2 container deployment for memory and GPU, if under 3 |
| 2.3 | 12 | +8 | 20 | 2.3.1 legacy API and event-driven integration, data sync; 2.3.2 API Gateway microservices, Lambda webhooks, EventBridge; 2.3.4 Outposts and Wavelength; 2.3.5 CI/CD with CodePipeline/CodeBuild and a central GenAI gateway |
| 2.4 | 8 | +8 | 16 | 2.4.1 sync vs async with SQS and SDKs; 2.4.2 ConverseStream, WebSockets, server-sent events; 2.4.3 SDK backoff, API Gateway throttling, fallback, X-Ray; 2.4.4 static and dynamic model routing |
| 2.5 | 10 | +8 | 18 | 2.5.1 API Gateway for streaming, token limits and timeouts; 2.5.2 Amplify UI and OpenAPI-first design; 2.5.3 CRM and document workflows, Bedrock Data Automation; 2.5.4 Amazon Q Developer; 2.5.5 Strands and Agent Squad orchestration; 2.5.6 CloudWatch Logs Insights and X-Ray |
| **D2** | 67 | **+35** | **102 (25.5%)** | |
| 3.1 | 18 | +4 | 22 | 3.1.4 defense in depth (Comprehend pre-filter, model-based guardrails, Lambda post-validation, API Gateway filtering); 3.1.5 prompt-injection and jailbreak detection, safety classifiers, adversarial testing; 3.1.3 structured output with JSON Schema |
| 3.2 | 20 | +0 | 20 | none required; check 3.2.3 masking and anonymization reaches 3 |
| 3.3 | 9 | +9 | 18 | 3.3.1 SageMaker model cards, Glue lineage, source attribution; 3.3.3 organizational governance frameworks; 3.3.4 drift, misuse and bias-drift monitoring, token-level redaction, response logging |
| 3.4 | 10 | +8 | 18 | 3.4.1 reasoning displays, confidence metrics, citations, agent tracing; 3.4.2 fairness metrics, A/B tests with Prompt Management/Flows, LLM-as-a-judge; 3.4.3 policy guardrails, model cards, automated compliance checks |
| **D3** | 57 | **+21** | **78 (19.5%)** | |
| 4.1 | 15 | +2 | 17 | 4.1.1 token efficiency and context pruning; 4.1.2 tiered model selection by query complexity |
| 4.2 | 9 | +6 | 15 | 4.2.2 retrieval performance (index tuning, query preprocessing, hybrid scoring); 4.2.4 temperature and top-k/top-p choices, A/B tests; 4.2.6 API call profiling and vector query optimization |
| 4.3 | 13 | +2 | 15 | 4.3.4 tool-call and multi-agent monitoring; 4.3.5 vector store monitoring and index optimization; 4.3.2 invocation logs and anomaly detection, if under 3 |
| **D4** | 37 | **+10** | **47 (11.8%)** | |
| 5.1 | 16 | +8 | 24 | 5.1.7 agent evaluation (task completion, tool use, AgentCore Evaluations); 5.1.3 user feedback and annotation; 5.1.2 LLM-as-a-judge and model comparison; 5.1.8 reporting; 5.1.9 deployment validation with synthetic workflows |
| 5.2 | 11 | +8 | 19 | 5.2.1 context-window overflow and truncation; 5.2.3 prompt troubleshooting with version comparison; 5.2.5 prompt maintenance (template tests, Logs Insights, X-Ray, schema validation); 5.2.4 embedding drift and vectorization issues |
| **D5** | 27 | **+16** | **43 (10.8%)** | |
| **Total** | **272** | **+128** | **400** | |

**#169 at 400:** D1 +1.5, D2 −0.5, D3 −0.5, D4 −0.2, D5 −0.2 points. All ok. Every domain has more than 10 items.

**Why 400:** 98 skills × 3 = 294 is the floor. 400 leaves room for the professional scenario style and for several non-overlapping mocks.

**If duplicates are rewritten in place instead of retired,** the bank starts at 315. Add about 85 new items (400 − 315) and use the rewrites to fill thin skills. Keep the same domain targets.

## 5. Legacy items to fix, retag, retire or merge

IDs are shortened: `ramp-007` means `genai-ramp-007`.

### 5.1 Retire as duplicates (43)

Retire through `data/retired-ids.json`, mapping each retired ID to the kept item. Keep IDs stable otherwise.

| Retire | Keep | Why |
|---|---|---|
| ramp-142 | ramp-001 | Identical options; hybrid search for SKU tokens |
| ramp-154 | ramp-005 | Identical options; RAG evaluation job |
| ramp-148 | ramp-063 | Identical options; OpenSearch Serverless capacity |
| ramp-140 | ramp-070 | Identical options; Converse/ConverseStream |
| ramp-152 | ramp-072 | Identical options; multilingual embeddings |
| ramp-107, ramp-125 | ramp-086 | Same agent-loop keys; templated stems |
| ramp-153 | ramp-087 | Identical options; contextual grounding |
| ramp-106 | ramp-096 | Identical options; format-aware chunking |
| ramp-157 | ramp-099 | Identical options; provisioned plus on-demand |
| ramp-114, ramp-132 | ramp-102 | Identical or near-identical options; Flows branching |
| ramp-110, ramp-128, ramp-146 | ramp-081 | Same RAM custom-model sharing keys |
| ramp-108, ramp-126 | ramp-144 | Same Guardrails PII/denied-topic keys |
| ramp-120, ramp-138 | ramp-098 | Same HR Guardrails keys |
| ramp-130 | ramp-112 | Near-duplicate; OpenSearch Serverless OCU sync failures |
| ramp-131 | ramp-113 | Near-duplicate; prompt version promotion |
| ramp-133 | ramp-115 | Near-duplicate; cost allocation tags |
| ramp-137 | ramp-119 | Near-duplicate; throttling retries |
| ramp-134 | ramp-116 | Near-duplicate; multilingual recall |
| ramp-127 | ramp-109 | Near-duplicate; prompt caching plus provisioned throughput |
| ramp-129 | ramp-111 | Near-duplicate; streaming idle timeouts |
| ramp-135 | ramp-117 | Near-duplicate; grounding and citations |
| ramp-118, ramp-136 | ramp-093 | Identical or near-identical options; RAG scorecard |
| ramp-121, ramp-139 | ramp-099 | Same provisioned/on-demand scenario |
| ramp-147 | ramp-065 | Near-duplicate; streaming stalls |
| ramp-143 | ramp-055 | Near-duplicate; agent action schema |
| ramp-155 | ramp-082 | Near-duplicate; throttling backoff |
| ramp-123, ramp-159 | ramp-141 | Same erasure/sync key |
| ramp-122, ramp-158 | ramp-070 | Same Converse standardization key |
| ramp-124 | ramp-096 | Near-duplicate; chunking plus hybrid search |
| ramp-145 | ramp-002 | Same prompt-caching scenario |
| ramp-151 | ramp-115 | Same cost-separation scenario |

If the Lead Dev prefers to keep the IDs, rewrite each retired item **in place** on a thin skill from section 4 instead. Either way, no two live items may share an option set.

### 5.2 Templated stems

`ramp-106` … `ramp-139` (34 items) carry the "initiative GENAI-NNN" template. 27 of them are in the retire list. Rewrite the stems of the 7 survivors (`ramp-111`, `ramp-112`, `ramp-113`, `ramp-115`, `ramp-116`, `ramp-117`, `ramp-119`) as plain scenarios. Also remove "(Track NNN)." and trailing spaces.

### 5.3 Wrong tags (retag by content)

| Item | Now | Should be | Reason |
|---|---|---|---|
| ramp-007 | 1.5 | 2.1 | Agent action-group OpenAPI schema (known issue, confirmed) |
| ramp-004 | 1.5 | 1.6 | Bedrock Flows orchestration (skill 1.6.6) |
| ramp-078, ramp-145, ramp-151 | 1.5 | 4.1 | Provisioned throughput cost, prompt caching, cost allocation |
| main-0036, gap66-15-008, gap66-15-016 | 1.5 | 1.4 | Metadata filtering (skill 1.4.2) |
| main-0041, main-0066, main-0070 | 1.5 | 1.4 | Ingestion, data sources, sync (skills 1.4.4–1.4.5) |
| ramp-028 | 1.1 | 1.4 | Re-embedding after an embedding-model change is index maintenance |
| ramp-089 | 1.1 | 1.2 | Custom-model training data format (skill 1.2.4) |
| main-0046, main-0058, main-0060 | 1.2 | 2.4 | Converse API and streaming (skills 2.4.1–2.4.2) |
| main-0051, main-0065, ramp-002, ramp-013 | 1.2 | 4.1 | Batch inference, prompt caching, provisioned throughput for cost |
| ramp-034 | 1.2 | 4.2 | Temperature/top-p tuning (skill 4.2.4) |
| ramp-054, scenario-0005 | 1.2 | 4.3 | Latency and throttle metrics |
| ramp-010, scenario-0002, ramp-112 | 1.3 | 1.4 | KB sync and vector-store capacity (skills 1.4.5, 1.4.3) |
| ramp-040, ramp-072, ramp-116 | 1.3 | 1.5 | Embedding model choice (skill 1.5.2) |
| ramp-080 | 1.3 | 1.5 | Chunking (skill 1.5.1) |
| ramp-150 | 2.4 | 2.5 | Bedrock Flows (skill 2.5.2) |
| ramp-105, scenario-0007 | 2.4 | 1.5 | Retrieval pattern; chunking and hybrid retrieval |
| ramp-009, ramp-068, ramp-117 | 3.3, 3.4, 3.4 | 3.1 | Guardrails filters and grounding |
| ramp-015, ramp-103 | 3.3 | 3.2 | Encryption of logs and prompts |
| ramp-017, ramp-029 | 4.2 | 2.1 | Agent alias blue/green; Prepare agent |
| ramp-099 | 4.2 | 4.1 | Capacity mix chosen for cost |
| main-0050, main-0126, main-0127 | 4.3 | 5.1 | Evaluation of quality, RAG and A/B results |

Skip any retag whose item is retired in 5.1. Review `ramp-036` (1.2, regional availability and residency): keep it in 1.2 only if the item is about model choice.

### 5.4 Outdated or wrong facts

Checked against AWS docs on 2026-12-30.

| Item | Problem | Fix |
|---|---|---|
| ramp-003, ramp-041, ramp-075 | Key or option says Prompt Management has "aliases". The Prompt Management pages describe drafts and versions only, and never mention aliases. | Say "versions". Keep the ID if only the wording changes. |
| ramp-113, ramp-131 | "Prompt Management aliases". ramp-131 is in the retire list. | Change ramp-113 to "versions"; if ramp-131 is kept, do the same. |
| ramp-005, ramp-051, ramp-154 | Explanations say "promoting aliases" for prompts. | Say "prompt versions". |
| ramp-118, ramp-136 | Stems say "production aliases" for prompts. Both are in the retire list. | — |
| Most of 2.1 (main-0012, 0023, 0030, 0037, 0042, 0048, 0076–0084, ramp-043, 074, 086) | Built on Bedrock Agents. AWS now calls them **Agents Classic**, closed to new customers since July 30, 2026, and points to **AgentCore**. The exam guide still lists agent skills and "Amazon Bedrock AgentCore" as in scope. | Keep the items, but word them as "Amazon Bedrock Agents (Agents Classic)" where the product is named. Add AgentCore, Strands and MCP items under 2.1. |
| ramp-036 | Key says "Model access and KB/data sources exist in eu-central-1". Model access is now enabled by default for many models. | Reword to "the model is supported in eu-central-1". |
| ramp-052 | Key starts "Model access enabled in Region…". | Same rewording. ramp-018 already explains default access correctly. |
| main-0101 | Key: "Resource policy on Bedrock in B allowing A + IAM in A allowing invoke". Foundation-model invocation is not shared by resource policy. Cross-account use assumes a role in the other account; custom models use RAM; resource-based policies apply to guardrails. | Rewrite the key around a cross-account IAM role. Give it a new ID, because the key changes. |
| ramp-101 | "CloudTrail data events or management events". InvokeModel and Converse are logged as **management events**. | Say management events. |
| Verified correct, no change | Custom-model sharing through RAM within the organization, a copy in the target Region, and identity-based invoke (ramp-081 and duplicates; gap66-23-021). Guardrails shared by resource-based policy plus IAM (gap66-23-018, 23-027). Knowledge bases not shared through RAM (gap66-23-023). ConverseStream for streaming. Aurora PostgreSQL as a KB vector store (ramp-104, gap66-14-010, gap66-14-013). | — |

### 5.5 Cues, strawmen and explanations

- Remove wrong-only "and skip" from the 39 items listed by the cue scan, and wrong-only "skip"/"skipping" from 65. Replace each with a plausible on-topic mistake.
- Also fix wrong-only "only" (30), absolutist words (80), "without" (33) and "instead of" (20). 168 items carry at least one of these.
- Replace joke and strawman distractors in about 20 items, including ramp-003, 017, 024, 029, 037, 047, 057, 081, 093, 101, 104, 146, 149, gap66-34-038, scenario-0001 and scenario-0008.
- Bring main-bank sole-shortest down from 44.4% by lengthening short keys with substance, not padding.
- Spread multi-response keys away from positions 0 and 1.
- Rewrite the 62 short definition stems (56 in main) as short scenarios where the task allows.
- Add verbatim strongest-distractor quotes to explanations only when an item is edited. Don't degrade existing explanations.
- Fix the PR #208 explanation nits if those items are touched: gap66-15-003, 15-009, 15-013, and the gap66-15-016 stem premise.

### 5.6 Stale refs (54 items, 24 URLs returning 302)

Replace each with a topic-specific URL from section 8:
- `model-evaluation.html` (27 items): route by topic to `evaluation.html`, `monitoring.html`, `prov-throughput.html`, `agents-how.html` and so on.
- Others: `kb-data-source-sync.html`, `troubleshooting.html`, `service-quotas.html`, `responsible-use.html`, `prompt-engineering.html`, `agents-prepare.html`, `logging.html`, `knowledge-base-troubleshooting.html`, `agents-kb.html`, `bedrock-regions.html`, `knowledge-base-api.html`, `guardrails-create.html`, `on-demand-throughput.html`, `custom-models-training.html`, `agents-action-group.html`, `model-evaluation-jobs.html`, `agents-trace.html`, `guardrails-contextual-grounding.html`, `custom-model-job.html`, `on-demand.html`, `kb-api.html`, `inference-request-response.html`, `kb-api-retrieve.html`.
- Also replace the generic `what-is-bedrock.html` (24 items) and the Generative AI Lens landing page (18) where a topic page exists.

## 6. Authoring and acceptance rules for issue #13

**Content**
1. No placeholders or templated stems. Reject `initiative GENAI-`, `Professional-grade Bedrock controls`, `(Track NNN)`, `Ramp item N`, and any stem or option set repeated across items.
2. Each stem must match its options, and the key must answer the stem. A multi-response key lists only correct options, and the stem says how many to pick.
3. Options are bare:
   - no off-topic or joke strawmen;
   - no embedded rebuttals, including "without…", "instead of…" or "and skip…" clauses;
   - no wrong-only "only", absolutist words, "without", "skip" or "instead of".
4. Every new or rewritten explanation quotes the strongest distractor verbatim and gives a specific reason. No boilerplate sentence may be reused.
5. Each `ref` is topic-specific and returns HTTP 200 on the first hop with no `Location` header. A 200 page whose body says "(moved)" also fails. Check with `curl -s -o /dev/null -D -`, without `-L`.
6. Tag every item with `sub` (skill, for example `1.5.2`) as well as `obj` (task). Skill counts are acceptance criteria.
7. Facts must match current AWS docs. Name Agents as "Agents Classic" where relevant, use prompt "versions" rather than aliases, and describe model access as enabled by default where the docs say so.
8. No brain-dump or leaked text, and no claim to reproduce real exam questions.

**Metrics (bank-wide)**
- On single-answer items, the key is the sole longest option at most 35% of the time, and the sole shortest at most 40%. Apply the same caps to new items alone.
- Options stay within the ±25% band (shortest ≥ 75% of longest) for at least 95% of items.
- Stored key positions are spread across all options, for single and multi-response items. The engine shuffles, so this is reported, not a gate.
- **Multiple response: at least 25%** of the bank. Every such item has 5 or more options and 2 or more correct answers, as the guide requires. Include some "Select THREE" items.
- **Scenario-style stems: at least 60%.** A scenario stem gives a workload plus at least one concrete constraint (cost, latency, compliance, scale or residency).
- **Levels:** about L2 10 / L3 35 / L4 35 / L5 20, with no L1. At least 50% of items should be L4–L5.
- Ordering and matching are not AIP-C01 types. Don't add them.

**Process**
- Fix legacy defects by hand. Keep IDs stable. If an item's tested concept or key changes, give it a new ID.
- Record retirements in `data/retired-ids.json`, mapping each retired ID to a live replacement, with no chains.
- Retag only by content. Update `readiness-catalog.js` after any tag change.
- Set `OBJECTIVES_VERIFIED` to the verification date. Keep `OBJECTIVES_SOURCE` on the HTML guide URL, which returns 200.
- Don't run the one-off scripts in `scripts/` (`balance-genai-*`, `retag-genai-domains`, `rebalance-genai-domain5`, `generate-genai-ramp-close13`, `fine-tune-genai-domain-counts`, `apply-issue-66-audit` and similar). They rewrite data files.
- Update the UI pool count ("Pool of 315 unique items") and `quiz-config.js`, and bump the service-worker cache name.

**Lint additions (CI must fail on each)**
- Placeholder or templated stems, using the patterns in rule 1.
- Stem/option mismatch: the stem names a service or feature that appears in none of the options or the explanation. Report it as a warning for human review, or as an error when the stem asks about a named feature and no option mentions it.
- Truncated options or stems: an unmatched `(`, a trailing `:`, `,` or `-`, a dangling word, or trailing whitespace.
- Missing strongest-distractor quote, or a quote that doesn't match a wrong option verbatim: **error** for new or rewritten items.
- Identical option sets shared by 2 or more items, and near-duplicate stems (token Jaccard ≥ 0.6).
- Live ref link-check: first-hop status must be 200 with no `Location`. On **429**, retry up to 3 times with backoff, honor `Retry-After`, and report "unverified" rather than pass. Keep the static allow-list as a separate check.
- Wrong-only cue phrases, including "and skip", "skipping" and "instead of".
- Sole-shortest above 40%, and main-bank sole-shortest above 40%.
- Missing or invalid `sub` tags, and any skill with fewer than 3 items.

**Repo checks that must pass:** `lint-banks --ci`, `lint-aws-genai-ramp --ci`, `lint-aws-genai-refs --ci`, `lint-aws-genai-bank-pollution --ci`, `test-aws-genai-objectives`, `test-aws-genai-retired-srs`, `test-question-id-lint`, `check-sw-cache-name-bump`, `check-sw-precache`, `check-page-banks`, `lint-storage-keys` and `smoke-test-quiz --all`.

## 7. Duolingo-style unit path

Each unit follows the same pattern:
- A short teach card: the concept, one worked scenario or request snippet, and a doc link from section 8.
- Then 6–8 quiz items drawn from the unit's skills.
- Then a short scenario set where the unit has one.

**Mastery gate:** at least 80% on the unit quiz, with every skill in the unit answered correctly at least once. A failed gate sends the learner back to the teach card plus the missed items.

**Spaced review:** items answered wrong go into SRS and come back after 1, 3, 7 and 14 days. Each session opens with up to 5 due weak items. Skills below 70% get extra review.

| Stage | Unit | Tasks / skills | Level |
|---|---|---|---|
| Foundations | U1 GenAI and Bedrock basics: FMs, model choice, inference parameters, Converse | 1.2.1, 2.4.1 | L2 |
| | U2 Requirements and design: NFRs, proof of concept, Well-Architected Generative AI Lens | 1.1 | L2–L3 |
| | U3 Prompting: instruction frameworks, structured output, prompt techniques | 1.6.1, 1.6.5 | L2–L3 |
| Data and retrieval | U4 Data validation and processing pipelines, input formatting | 1.3 | L3 |
| | U5 Vector stores: options, metadata, indexing, maintenance | 1.4 | L3 |
| | U6 Chunking and embeddings | 1.5.1, 1.5.2 | L3 |
| | U7 Retrieval: vector search, hybrid search, reranking, query handling, access through function calling or MCP | 1.5.3–1.5.6 | L3–L4 |
| | U8 Prompt management and governance, Prompt Flows, conversation context | 1.6.2–1.6.4, 1.6.6 | L3–L4 |
| Build | U9 FM APIs: streaming, resilience, routing | 2.4 | L3–L4 |
| | U10 Deployment strategies: Lambda, containers, SageMaker, provisioned throughput, cascading | 2.2 | L4 |
| | U11 Agents: Agents Classic concepts, AgentCore, Strands, MCP, safeguards, human review | 2.1 | L4 |
| | U12 Application integration patterns and developer tools | 2.5 | L4 |
| | U13 Enterprise integration: private networking, cross-account sharing, CI/CD, gateways | 2.3 | L4–L5 |
| Protect | U14 Input and output safety, grounding, prompt injection | 3.1 | L4 |
| | U15 Data security and privacy | 3.2 | L4 |
| | U16 Governance, compliance and responsible AI | 3.3, 3.4 | L4–L5 |
| Operate | U17 Cost optimization | 4.1 | L4 |
| | U18 Performance optimization | 4.2 | L4 |
| | U19 Monitoring and observability | 4.3 | L4 |
| Validate | U20 Evaluation systems, including agent and RAG evaluation | 5.1 | L4–L5 |
| | U21 Troubleshooting GenAI applications | 5.2 | L5 |
| Exam | U22 Mixed scenario review, then timed practice exams | all | L4–L5 |

**Final timed practice exam:**
- **75 questions in 180 minutes**, matching the real exam.
- Domain mix by official weight: **D1 23 · D2 20 · D3 15 · D4 9 · D5 8**. These sum to 75.
- At least 25% multiple response.
- At least 60% scenario-style stems.
- Include case-study sets that share one scenario.
- Score as percent correct, labeled as a practice score. AWS reports a scaled score with a 750 minimum.
- **Ready** means 3 practice exams in a row at 80% or higher, with every domain at 70% or higher.
- Exam mode currently draws 75 questions, but the engine samples by topic weakness (`topicBootstrapWeights`), not by domain weight. Add domain-weighted sampling for the practice exam.

## 8. Reference URL table per topic

Every URL below returned **HTTP 200 on the first hop with no `Location` header** on 2026-12-30. None returned 429. `B` = `https://docs.aws.amazon.com/bedrock/latest/userguide/`.

| Topic | Tasks | URL |
|---|---|---|
| Exam guide (HTML) | all | https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html |
| Architecture guidance | 1.1 | https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html |
| Model choice, inference profiles | 1.2 | `B`inference-profiles.html; `B`cross-region-inference.html |
| Custom models and sharing | 1.2.4, 2.3 | `B`custom-models.html; `B`share-model.html |
| Model access | 1.2, 5.2 | `B`model-access.html |
| SageMaker JumpStart | 1.2.4, 2.2 | https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models.html |
| Data validation | 1.3.1 | https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html |
| Multimodal processing | 1.3.2, 2.5.3 | `B`bda.html |
| Vector stores | 1.4 | `B`knowledge-base-setup.html; https://docs.aws.amazon.com/opensearch-service/latest/developerguide/knn.html |
| KB sync and maintenance | 1.4.5 | `B`kb-data-source-sync-ingest.html |
| Chunking | 1.5.1 | `B`kb-chunking.html |
| Embeddings | 1.5.2 | `B`titan-embedding-models.html; `B`knowledge-base-supported.html |
| Retrieval, hybrid search, query decomposition | 1.5.3–1.5.5 | `B`kb-test-retrieve.html; `B`kb-test-config.html; `B`kb-how-retrieval.html |
| Reranking | 1.5.4 | `B`rerank.html |
| Retrieve and generate, citations | 1.5, 3.1.3 | `B`kb-test-retrieve-generate.html; `B`knowledge-base.html |
| Prompt management and versions | 1.6.3 | `B`prompt-management.html; `B`prompt-management-deploy.html |
| Prompt techniques | 1.6.5 | `B`prompt-engineering-guidelines.html |
| Prompt Flows | 1.6.6, 2.5.2 | `B`flows.html |
| Converse and ConverseStream | 2.4.1–2.4.2 | `B`conversation-inference.html |
| Agents (Agents Classic) | 2.1 | `B`agents.html; `B`agents-how.html; `B`agents-classic-maintenance-mode.html; `B`trace-events.html |
| AgentCore, MCP | 2.1.1, 2.1.7, 1.5.6 | https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html; https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html; https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html; https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html |
| Agent evaluation | 5.1.7 | https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html |
| Strands Agents | 2.1, 2.5.5 | https://strandsagents.com/latest/ (AWS open-source project site) |
| Deployment capacity | 2.2, 4.1 | `B`prov-throughput.html; `B`batch-inference.html; `B`inference.html |
| Enterprise integration | 2.3 | `B`vpc-interface-endpoints.html; `B`guardrails-resource-based-policies.html; `B`guardrails-enforcements.html |
| Orchestration | 2.1, 2.3 | https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html; https://docs.aws.amazon.com/appconfig/latest/userguide/what-is-appconfig.html |
| Guardrails | 3.1 | `B`guardrails.html; `B`guardrails-components.html; `B`guardrails-contextual-grounding-check.html; `B`guardrails-prompt-attack.html; `B`guardrails-sensitive-filters.html |
| Privacy and PII | 3.2 | https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html; https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html; `B`data-protection.html |
| Governance | 3.3 | `B`logging-using-cloudtrail.html; `B`model-invocation-logging.html; https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html; `B`security-iam.html |
| Cost | 4.1 | `B`prompt-caching.html; https://aws.amazon.com/bedrock/pricing/ |
| Performance | 4.2 | `B`model-parameters.html |
| Monitoring | 4.3 | `B`monitoring.html |
| Evaluation | 5.1 | `B`evaluation.html; `B`evaluation-kb.html; `B`evaluation-judge.html; `B`evaluation-automatic.html; `B`evaluation-human.html |
| Troubleshooting | 5.2 | `B`troubleshooting-api-error-codes.html; `B`quotas.html |

**Checked and rejected** (redirect on the first hop):
- `B`kb-chunking-parsing.html (301)
- `B`model-ids.html (301)
- `B`conversation-inference-call.html (200, but the body says "moved")
- `B`kb-reranking.html, `B`kb-query-reformulation.html, `B`agents-classic-maintenance.html, `B`monitoring-cloudwatch.html, `B`encryption.html, `B`data-automation.html (all 302)
- AgentCore `runtime.html` (302). Use `agents-tools-runtime.html` instead.
- The 24 stale bank refs listed in section 5.6.
