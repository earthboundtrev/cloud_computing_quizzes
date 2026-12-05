'use strict';

/** Merge overlays for genai-gap66-* ramp items (issue #66). */
module.exports.GAP66_BY_ID = {
  'genai-gap66-11-001': {
    level: 5,
    ref: 'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html',
    q: 'A global bank must document how a Bedrock loan-assistant will meet SOX controls before engineers provision any environment. Auditors want traceable NFRs for logging, human review, and data handling. What should the AI professional do FIRST?',
    options: [
      'Facilitate discovery, capture NFRs, and compare candidate architectures in one evaluation harness',
      'Enable the largest foundation model in production and backfill controls after launch',
      'Skip stakeholder workshops so the pilot team can iterate privately in the dev account',
      'Standardize on a single vendor model without recording residency or retention decisions'
    ],
    correct: 0,
    explain: 'Solution design starts with documented requirements and comparable architectures measured against agreed criteria before build commitments.'
  },
  'genai-gap66-11-002': {
    level: 5,
    ref: 'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html',
    q: 'Store associates need a Bedrock RAG assistant with P95 chat latency under two seconds during peak hours. Leadership asked for a design review that proves the path meets SLOs before funding. What is the BEST preparatory step?',
    options: [
      'Purchase maximum provisioned throughput before measuring representative store traffic',
      'Run discovery, model sizing, and side-by-side latency tests on candidate RAG designs',
      'Disable retrieval to shrink tokens until latency improves in manual spot checks',
      'Route all traffic through cross-Region inference profiles to avoid capacity planning'
    ],
    correct: 1,
    explain: 'Latency NFRs are validated by comparing architectures under realistic load in a shared evaluation harness, not by skipping retrieval or unmeasured shortcuts.'
  },
  'genai-gap66-11-003': {
    level: 5,
    ref: 'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html',
    q: 'Finance capped monthly Bedrock spend for a customer-support GenAI program. Product still wants high answer quality on long policy documents. Architects must pick among RAG depth, model tier, and caching strategies. What should they produce FIRST?',
    options: [
      'A cost projection using on-demand pricing only, ignoring retrieval, prompt reuse, and Knowledge Base storage patterns',
      'Immediate production cutover to the smallest model without regression testing or quality benchmarks',
      'A requirements-backed cost model comparing options with token, storage, and inference estimates',
      'A mandate to disable Guardrails so fewer input tokens are billed on each request'
    ],
    correct: 2,
    explain: 'Cost-aware design compares architectures with usage forecasts (tokens, KB storage, inference mode) tied to documented quality requirements.'
  },
  'genai-gap66-11-004': {
    level: 5,
    ref: 'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html',
    q: 'Marketing plans a product-launch chatbot that may spike from 50 to 5,000 concurrent Bedrock sessions within minutes. Security requires the same guardrail policy in every Region you use. How should architects frame the scale decision?',
    options: [
      'Assume on-demand quotas will absorb any spike without backoff, queueing, or Service Quotas review',
      'Host the UI on CloudFront only and keep a single synchronous InvokeModel in one Availability Zone',
      'Recommend one Region and the largest model to avoid horizontal scaling complexity across accounts',
      'Document scale NFRs and compare autoscaling, queueing, and provisioned throughput patterns'
    ],
    correct: 3,
    explain: 'Scale planning compares orchestration and capacity patterns against peak concurrency and guardrail consistency, not ad hoc single-Region assumptions.'
  },
  'genai-gap66-11-005': {
    level: 4,
    type: 'multi',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html',
    q: 'A pilot Bedrock assistant will roll out to 800 stores next month. InvokeModel quota still shows low TPS in the target Region, and operations wants evidence before the cutover window. Which THREE actions belong in the readiness plan? (Select THREE.)',
    options: [
      'Emit structured Bedrock latency and throttle metrics to Amazon CloudWatch dashboards',
      'Implement client-side exponential backoff and jitter on ThrottlingException responses',
      'Permanently disable all Guardrails so quota is consumed only by generation calls',
      'Store one shared IAM user access key in the tablet app package so every store uses the same static credentials',
      'Submit documented quota increase requests through the Service Quotas console'
    ],
    correct: [0, 1, 4],
    explain: 'Quota readiness combines measured observability, resilient retry behavior, and formal quota increases—not bypassing safety or embedding static credentials.'
  },
  'genai-gap66-11-006': {
    level: 5,
    ref: 'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html',
    q: 'A logistics firm needs batch summarization of shipment notes plus real-time exception chat on the same Bedrock account. Throughput planners worry that bursty batch jobs will starve interactive users. What design artifact should precede implementation?',
    options: [
      'A single shared API key distributed to all warehouse clients for simplicity and fast rollout',
      'An architecture comparison separating batch queues, interactive pools, and throughput limits',
      'A decision to run batch and chat on one synchronous endpoint without prioritization or separate pools',
      'Removal of all rate limiting so Bedrock throttles are the only backpressure mechanism'
    ],
    correct: 1,
    explain: 'Mixed workloads need documented throughput partitioning (queues, provisioned vs on-demand, prioritization) evaluated against NFRs before build.'
  },
  'genai-gap66-11-007': {
    level: 5,
    ref: 'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html',
    q: 'Regulators require data residency: EU customer prompts, embeddings, and logs for a Bedrock knowledge assistant must remain in eu-central-1. The program spans dev, test, and prod accounts. What should solution design emphasize?',
    options: [
      'Mirroring prompts to us-east-1 nightly for centralized analytics, model tuning, and cross-Region log aggregation',
      'Enabling cross-Region inference profiles so requests fail over to the nearest Region automatically',
      'Regional resource placement, account boundaries, and IAM constraints documented in the architecture',
      'Storing retrieval indexes in a global Aurora cluster with automatic cross-Region replication enabled'
    ],
    correct: 2,
    explain: 'Residency is enforced through Regional Bedrock/KB resources, logging scope, and IAM—not replication or automatic cross-Region routing.'
  },
  'genai-gap66-13-008': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html',
    q: 'Compliance added a rule that every PDF ingested into a Bedrock Knowledge Base must pass virus scan and PII redaction before embedding. Ingestion currently starts within seconds of S3 upload. How should you reshape the validation pipeline while keeping latency acceptable?',
    options: [
      'Let operators manually approve each object in the S3 console before every scheduled data-source sync job runs',
      'Chain scan and redaction Lambdas, then mark objects ready for the data-source sync trigger',
      'Disable the knowledge base sync and re-embed the entire corpus every Sunday night only',
      'Skip validation for files under 1 MB so the hourly sync finishes before business hours'
    ],
    correct: 1,
    explain: 'Automated preprocessing stages with clear ready signals let KB ingestion stay event-driven without bypassing validation.'
  },
  'genai-gap66-14-009': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html',
    q: 'A healthcare team selected OpenSearch Serverless for a Bedrock Knowledge Base but contracts forbid storing vector metadata outside ap-northeast-1. Which vector-store decision aligns with residency?',
    options: [
      'Create the OpenSearch Serverless collection in us-east-1 and replicate vectors to Tokyo nightly',
      'Use a developer laptop index and upload embeddings over the public internet each sprint',
      'Host the collection in ap-northeast-1 and point the knowledge base at that Regional endpoint',
      'Share one global OpenSearch domain across Regions to simplify capacity management'
    ],
    correct: 2,
    explain: 'Bedrock knowledge bases use a Regional vector store; the collection must reside in the approved Region.'
  },
  'genai-gap66-14-010': {
    level: 4,
    type: 'multi',
    obj: '3.2',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/security.html',
    q: 'Security review flagged a shared-service Bedrock Knowledge Base backed by Aurora PostgreSQL with pgvector. Auditors want defense in depth before production traffic. Which THREE controls should the team implement? (Select THREE.)',
    options: [
      'Restrict knowledge-base data-source and database access with least-privilege IAM and scoped KMS keys',
      'Enable encryption at rest with AWS KMS on the database and audit changes in CloudTrail',
      'Store master credentials in Secrets Manager and scope the KB data source to the RDS Data API with least-privilege IAM',
      'Share the Aurora writer endpoint in an internal wiki so every microservice can connect without a data-source role',
      'Attach a security group rule that allows 0.0.0.0/0 on port 5432 so Bedrock ingestion never times out'
    ],
    correct: [0, 1, 2],
    explain:
      'Aurora-backed knowledge bases should use the RDS Data API with Secrets Manager and tight IAM on the data source, plus KMS and CloudTrail—not public SG rules or ad hoc connection sharing. Strongest distractor: “Share the Aurora writer endpoint in an internal wiki so every microservice can connect without a data-source role” — that bypasses the KB execution role and rotation controls auditors expect.'
  },
  'genai-gap66-14-011': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html',
    q: 'Support engineers report slow retrieve-and-generate responses after the knowledge base grew to twelve million chunks on OpenSearch Serverless. P95 retrieval latency doubled though generation time is flat. What should you tune FIRST on the vector tier?',
    options: [
      'Raise the generation model temperature so answers feel faster to end users during support chats',
      'Re-create the Bedrock Knowledge Base in another Region without changing index settings or OCU plans',
      'Increase OpenSearch Serverless OCUs and align collection compute capacity with query-heavy retrieval load',
      'Turn off hybrid search permanently so only dense vectors are evaluated on every query at scale'
    ],
    correct: 2,
    explain: 'Retrieval latency on OpenSearch Serverless is driven by collection OCU capacity and index design; generation temperature does not shorten vector queries.'
  },
  'genai-gap66-14-012': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html',
    q: 'Finance asked why the Bedrock Knowledge Base monthly bill jumped after enabling high-dimensional embeddings on a five-terabyte document set. Storage dominates cost. What vector-store change best balances recall and spend?',
    options: [
      'Duplicate every chunk in two OpenSearch indices for A/B tests without lifecycle rules or tiering policies',
      'Move to the highest-dimensional embedding model available regardless of query patterns or storage unit cost',
      'Migrate the knowledge base to a larger instance class while keeping the same embedding model dimensions',
      'Evaluate smaller embedding models and dimension-reduced indexes against labeled retrieval tests'
    ],
    correct: 3,
    explain: 'Embedding dimension and index size drive storage cost; validate retrieval quality before downsizing vectors.'
  },
  'genai-gap66-14-013': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html',
    q: 'At peak scale, a product catalog Knowledge Base on Aurora PostgreSQL with pgvector must serve Black Friday traffic ten times normal query volume. DBAs worry about connection exhaustion during embedding refresh jobs. What should you plan BEFORE the event?',
    options: [
      'Schedule staggered sync jobs, right-size Aurora capacity, and load-test retrieve paths at peak',
      'Pause all ingestion forever so vectors never change during the holiday shopping season',
      'Attach the primary database to a public security group so autoscaled app tiers connect freely',
      'Disable the Bedrock Knowledge Base and serve static FAQ HTML from S3 instead'
    ],
    correct: 0,
    explain: 'Scale events need staged ingestion, database capacity aligned to query load, and retrieval load tests—not freezing updates or public exposure.'
  },
  'genai-gap66-14-014': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html',
    q: 'At peak catalog scale, operators see knowledge base ingestion jobs end in FAILED status during nightly sync to Pinecone-backed vectors because Bedrock ingestion TPS hits service limits when millions of new SKU records arrive. What is the MOST appropriate mitigation?',
    options: [
      'Delete half the catalog from S3 so ingestion finishes within the default Bedrock ingestion quota window',
      'Stagger sync jobs, batch documents with backoff on throttling, and reduce per-run ingest volume',
      'Turn off vector metadata fields entirely so Pinecone accepts records faster during nightly sync',
      'Switch the knowledge base to public HTTP endpoints without authentication for the vector provider'
    ],
    correct: 1,
    explain:
      'Knowledge base ingestion limits are not adjustable through Service Quotas; operators should stagger jobs, backoff on throttling, and split large catalogs into smaller sync waves.'
  },
  'genai-gap66-16-015': {
    level: 4,
    type: 'multi',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-deploy.html',
    q: 'A multinational team shares Bedrock prompt templates for regulated summaries. Legal requires prompts in the EU Region only, with version history and IAM approval before production prompt version deployment. Which THREE capabilities should the design use? (Select THREE.)',
    options: [
      'Amazon Bedrock Prompt Management versions stored in the approved Region with controlled deployment to production',
      'IAM policies limiting who can create, test, and publish prompt versions across accounts',
      'Keep production prompt text in a shared document drive without Prompt Management version IDs or IAM publish gates',
      'Hard-coded prompts in mobile app binaries so updates skip change management',
      'Change records linking each deployed prompt version to evaluation results and approver identity'
    ],
    correct: [0, 1, 4],
    explain:
      'Prompt Management provides versions and deployment to production; it does not use aliases (unlike Agents). Governed rollout pairs Regional versions, IAM, and auditable deployment records.'
  },
  'genai-gap66-16-016': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-deploy.html',
    q: 'Compliance auditors found developers editing production system prompts directly in Lambda environment variables without review. Leadership wants centralized governance while keeping CI/CD for application code. What should you implement?',
    options: [
      'Grant every developer admin on Bedrock in all Regions to avoid deployment bottlenecks on prompt edits',
      'Store prompts in Prompt Management, reference version IDs from Lambda, and gate production version deployment',
      'Email prompt text changes to a mailing list and deploy manually from engineer laptops without Prompt Management version IDs or IAM gates',
      'Disable versioning so only the latest prompt string is ever stored anywhere'
    ],
    correct: 1,
    explain:
      'Prompt Management centralizes versions and deployment; applications reference prompt version IDs while IAM gates publishing the production version.'
  },
  'genai-gap66-23-017': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html',
    q: 'A SaaS platform in a VPC must call Bedrock from private subnets without traversing the public internet. Latency-sensitive agents already run behind an internal ALB. What integration pattern meets enterprise network policy?',
    options: [
      'Send InvokeModel traffic from private subnets through a NAT gateway with permissive egress instead of interface endpoints',
      'Inject the same long-lived IAM access key pair into every ECS task definition environment block',
      'Create interface VPC endpoints for Bedrock Runtime and route agent traffic through them',
      'Tunnel Bedrock HTTPS over SSH bastion hosts in a public subnet for each request'
    ],
    correct: 2,
    explain: 'Interface VPC endpoints keep InvokeModel traffic on the AWS network inside your VPC.'
  },
  'genai-gap66-23-018': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-resource-based-policies.html',
    q: 'The central AI platform account hosts Bedrock Guardrails and foundation models. Three business-unit accounts must invoke them without duplicating guardrail definitions. Cost allocation must stay per unit. What should architects deploy?',
    options: [
      'One shared root access key stored in Parameter Store readable by all accounts for InvokeModel calls',
      'Duplicate identical guardrails in every account and disable consolidated billing tags on usage',
      'Disable cross-account access and require each unit to rebuild the same guardrail policies and models locally',
      'Central guardrails with resource-based policies and cross-account IAM roles for ApplyGuardrail and InvokeModel'
    ],
    correct: 3,
    explain:
      'Guardrails are shared with resource-based policies plus consumer IAM permissions; RAM is for custom models and inference profiles, not guardrail definitions.'
  },
  'genai-gap66-23-019': {
    level: 2,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html',
    q: 'Enterprise security mandates that on-prem HR tools reach Amazon Bedrock only through AWS PrivateLink. Your data center already has a Direct Connect attachment. What is the correct connectivity building block inside AWS?',
    options: [
      'Interface VPC endpoints for Bedrock with endpoint policies restricting caller principals',
      'A public Application Load Balancer forwarding InvokeModel requests to the internet',
      'An internet gateway attached to the VPC where Bedrock clients run in private subnets',
      'NAT instance port forwarding from on-prem desktops straight to bedrock.amazonaws.com'
    ],
    correct: 0,
    explain: 'PrivateLink interface endpoints in the VPC extend private connectivity from on-prem over Direct Connect or VPN.'
  },
  'genai-gap66-23-020': {
    level: 4,
    type: 'multi',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html',
    q: 'A shared-services account will front Bedrock for twelve application teams via PrivateLink. Projected InvokeModel traffic exceeds current TPS quota before the enterprise go-live date. Which THREE steps should platform engineering take? (Select THREE.)',
    options: [
      'Dashboard Bedrock throttle and error metrics per calling account in CloudWatch',
      'Add exponential backoff guidance and SDK retries in the shared client library',
      'Turn off CloudTrail in the shared account to reduce API overhead during peak tests',
      'Commit the platform IAM access key to each application CodeCommit repository README for SDK quick start',
      'File quota increase cases with projected traffic graphs per Region and model ID'
    ],
    correct: [0, 1, 4],
    explain: 'Shared PrivateLink front ends need observability, client retry discipline, and proactive quota increases—not disabled audit or shared secrets.'
  },
  'genai-gap66-23-021': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/share-model.html',
    q: 'A data-science account fine-tuned a custom model in Bedrock. Application teams in other accounts need invoke-only access without seeing training data buckets. Security requires least-privilege cross-account invoke. What is the recommended sharing pattern?',
    options: [
      'Expose the custom model training prefix through a public S3 ACL so partner teams can download weights directly',
      'Grant AdministratorAccess to every application developer on the training account',
      'Share the custom model through RAM and grant invoke permissions via IAM in consumer accounts',
      'Embed the custom model endpoint URL in client JavaScript with anonymous access'
    ],
    correct: 2,
    explain: 'Custom models can be shared across accounts with RAM while IAM limits consumers to inference actions only.'
  },
  'genai-gap66-23-022': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html',
    q: 'German Works Council agreements require data residency: Bedrock prompts and agent transcripts must stay in eu-central-1. Some apps still call models in us-east-1 for experiments. What enterprise control closes the gap?',
    options: [
      'IAM permission boundaries allowing InvokeModel only on approved Regional model ARNs',
      'Disable encryption on logs so administrators can read residency from plaintext exports',
      'Mandate cross-Region inference profiles for all traffic to improve developer velocity',
      'Allow any Region as long as CloudFront caches responses at the edge worldwide'
    ],
    correct: 0,
    explain: 'Regional IAM conditions block inference outside approved Regions while logging remains encrypted and scoped.'
  },
  'genai-gap66-23-023': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html',
    q: 'An acquisition added a subsidiary AWS account that must call the parent Bedrock Knowledge Base APIs without exposing the KB to the public internet. Security requires private connectivity only. What should you configure?',
    options: [
      'Expose RetrieveAndGenerate through a public API Gateway stage that uses NONE authorization and no VPC links',
      'Cross-account IAM roles, PrivateLink or VPC paths, and Retrieve or Agent APIs invoked in the owning account',
      'Replicate embedding exports to a subsidiary S3 bucket policy that grants ListBucket to every AWS principal',
      'Require engineers to VPN from home laptops directly into the parent production VPC for each query'
    ],
    correct: 1,
    explain:
      'Knowledge bases are not RAM-shareable; subsidiary access uses cross-account IAM and private networking to APIs in the parent account.'
  },
  'genai-gap66-23-024': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html',
    q: 'Latency tracing shows 200 ms of round-trip time when HR bots leave the VPC to reach Bedrock over the internet gateway. Security will not relax the no-public-egress rule. What change removes the delay?',
    options: [
      'Increase NAT gateway instance size without adding interface endpoints for Bedrock Runtime in the VPC',
      'Deploy interface VPC endpoints for Bedrock in the same Availability Zones as the bots',
      'Cache model weights on local EBS volumes attached to each chat container for offline inference',
      'Switch to invoking Bedrock from engineer laptops over the corporate guest Wi-Fi network'
    ],
    correct: 1,
    explain: 'Private interface endpoints shorten path length and keep traffic off the public internet compared with NAT egress.'
  },
  'genai-gap66-23-025': {
    level: 4,
    type: 'multi',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html',
    q: 'Cost center owners worry that uncontrolled cross-account Bedrock calls will blow the quarterly budget when PrivateLink centralization completes. Platform team must prepare guardrails before enabling new links. Which THREE measures fit? (Select THREE.)',
    options: [
      'Per-account CloudWatch billing and usage alarms on Bedrock inference metrics',
      'Service control policies capping allowed Regions and models for linked accounts',
      'Disable all Guardrails centrally so tokens cost less on cross-account traffic',
      'Issue one shared access key distributed through email to every project manager',
      'Document quota and spend forecasts with finance before raising Service Quotas limits'
    ],
    correct: [0, 1, 4],
    explain: 'Financial governance pairs observability, organization SCPs, and forecasted quota changes—not weakened safety or shared keys.'
  },
  'genai-gap66-23-026': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html',
    q: 'A manufacturing tenant wants Bedrock Agents in its account to call a ticket API that lives in the corporate shared-services VPC. Agents already use IAM roles; the API is reachable only through PrivateLink for security compliance. How should integration be wired?',
    options: [
      'Lambda in the shared VPC linked to the agent action group, invoked over PrivateLink paths',
      'Public API Gateway with no authorizer so the agent skips signature versioning issues',
      'Store API credentials in the agent instruction text so the model can read them at runtime',
      'Run the ticket API on an EC2 instance with a public elastic IP for simpler DNS'
    ],
    correct: 0,
    explain: 'Agents invoke Lambda action groups; Lambda in the shared VPC reaches private APIs behind PrivateLink or internal load balancers.'
  },
  'genai-gap66-23-027': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-resource-based-policies.html',
    q: 'After publishing a centralized Bedrock guardrail through a resource-based policy to partner accounts, application teams report AccessDenied when invoking models with that guardrail. Service quota is sufficient. What is the MOST likely missing piece?',
    options: [
      'Guardrails do not need IAM permissions when shared; only S3 bucket policies on training data matter for invoke',
      'Teams must delete local guardrails and disable CloudTrail to refresh policy attachments on the guardrail',
      'Consumer-account IAM roles lack bedrock:ApplyGuardrail and invoke permissions on the shared guardrail ARN',
      'Service Quotas automatically reset to zero when resource policies cross organizational units'
    ],
    correct: 2,
    explain:
      'Resource-based policies grant cross-account access to the guardrail ARN; each caller role still needs ApplyGuardrail and invoke IAM actions—RAM is not used for guardrails.'
  },
  'genai-gap66-24-028': {
    level: 2,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html',
    q: 'A mobile app must stream assistant tokens to users while minimizing billed input cost on repeated tool instructions. Product asked engineers to standardize on one Bedrock API for multi-turn chat and tool calls. Which API choice fits?',
    options: [
      'Raw InvokeModel with a new base64 payload handcrafted per message type and tool call in application code',
      'ConverseStream API with structured messages, tool definitions, and token streaming to clients',
      'S3 Select queries against prior transcripts instead of calling a foundation model for live chat',
      'AWS Batch jobs that email completed answers hours after the user closes the mobile application'
    ],
    correct: 1,
    explain:
      'ConverseStream delivers incremental tokens with tools in a multi-turn payload; Converse alone is stateless request/response and does not stream to the app.'
  },
  'genai-gap66-24-029': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InvokeModelWithResponseStream.html',
    q: 'Operations must support fifty thousand concurrent users at scale, receiving long Bedrock answers without proxy latency timeouts killing streams mid-response. The API tier already uses InvokeModel synchronously today. What API change should architects prioritize?',
    options: [
      'InvokeModelWithResponseStream with adjusted idle timeouts on load balancers and clients',
      'Switch all traffic to blocking InvokeModel with max_tokens set to the model maximum on every call',
      'Poll S3 every second for completed answers written by an offline batch transform job during peaks',
      'Disable TLS between clients and the API tier so chunks arrive faster on the wire without encryption'
    ],
    correct: 0,
    explain: 'Response streaming improves time-to-first-token and requires aligned timeout settings on intermediaries.'
  },
  'genai-gap66-33-030': {
    level: 4,
    type: 'multi',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html',
    q: 'Internal audit requires provable governance before a Bedrock HR assistant enters production: every model invocation logged, guardrail denials traceable, and sudden traffic spikes visible to on-call. Which THREE controls satisfy the audit workbook? (Select THREE.)',
    options: [
      'Enable AWS CloudTrail management events and Bedrock model invocation logging in the workload account',
      'Publish Guardrail intervention counts and invocation errors to CloudWatch alarms',
      'Turn off logging in production to meet a strict monthly log storage cap',
      'Allow anonymous InvokeModel from the corporate intranet to simplify tester access',
      'Document an approval workflow linking model/version changes to signed risk assessments'
    ],
    correct: [0, 1, 4],
    explain:
      'Governance evidence combines CloudTrail API history, Bedrock invocation logging, operational alarms on guardrails, and formal change approval records—not ad hoc disabling of logs or anonymous invoke.'
  },
  'genai-gap66-33-031': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html',
    q: 'A regulated insurer must prove Bedrock prompts and completions are not retained beyond seven days outside ap-southeast-2. Security wants encryption and auditability. What should the compliance design include?',
    options: [
      'Export full prompts to a US analytics SaaS for long-term model improvement studies and retraining pipelines',
      'Disable KMS on log buckets so auditors can download objects faster during periodic compliance reviews',
      'KMS-encrypted CloudWatch Logs in ap-southeast-2 with retention lifecycle and access auditing',
      'Mirror all inference payloads to a second Region for disaster recovery without encryption controls'
    ],
    correct: 2,
    explain: 'Regional encrypted logging with defined retention and audit trails meets residency and evidence requirements.'
  },
  'genai-gap66-34-032': {
    level: 4,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Before launching a Bedrock resume-screening assistant, HR wants evidence that recommendations do not disadvantage qualified candidates from underrepresented backgrounds. Legal will not accept engineer-only spot checks. What should the team run?',
    options: [
      'Ship to production and monitor social media for complaints about biased outcomes after launch week without evaluation',
      'Prompt the model once with leading questions and declare fairness proven if answers sound polite in executive demos',
      'Disable guardrails temporarily so evaluators can observe raw model behavior without policy filters applied during screening',
      'Bedrock model evaluation jobs on diverse labeled datasets with human review and documented accuracy metrics'
    ],
    correct: 3,
    explain:
      'Responsible release uses Bedrock model evaluation on representative datasets with human review; the service reports accuracy, toxicity, and custom metrics—not a built-in fairness metrics bundle.'
  },
  'genai-gap66-34-033': {
    level: 4,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Throughput targets require promoting a new Bedrock summarization prompt this week, but the prior version showed toxicity spikes on informal employee feedback text. Leadership still demands quantitative proof before deploying the new prompt version to production. What process is appropriate?',
    options: [
      'Run parallel human and automated evaluations comparing toxicity scores on stratified samples',
      'Increase temperature on the new prompt so wording varies and reviewers perceive less repetition',
      'Skip evaluation because Guardrails already block every denied topic configured last quarter',
      'Ask two engineers whether the new prompt looks fine in the Bedrock playground console'
    ],
    correct: 0,
    explain: 'Responsible AI promotion requires measured toxicity and quality comparisons on representative text, not subjective playground checks.'
  },
  'genai-gap66-34-034': {
    level: 4,
    obj: '5.1',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'A public-sector chatbot must stay in ca-central-1, yet policymakers want transparency reports showing how often answers hallucinate on citizen FAQ data. Which evaluation approach respects residency while producing publishable metrics?',
    options: [
      'Copy citizen transcripts to us-east-1 nightly and run evaluations only in that Region for faster GPUs',
      'Run in-Region Bedrock evaluations on held-out FAQ pairs with grounding and accuracy metrics',
      'Publish model weights internally so citizens can manually verify each response themselves at home',
      'Disable retrieval entirely and ask users to trust the model without published hallucination measurement'
    ],
    correct: 1,
    explain: 'Model evaluation jobs can run in the residency Region on curated datasets to produce hallucination and grounding metrics.'
  },
  'genai-gap66-34-035': {
    level: 4,
    type: 'multi',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'HIPAA compliance requires ethics board approval for a Bedrock clinical triage assistant with documented bias testing, traceable dataset lineage, and sign-off before the production prompt version is deployed. Which THREE activities should the program plan include? (Select THREE.)',
    options: [
      'Automated plus human evaluation on demographically stratified labeled scenarios',
      'Version-controlled datasets with provenance stored in encrypted S3 and referenced in reports',
      'Delete evaluation datasets immediately after one run so auditors cannot recompute results',
      'Single engineer sign-off via chat message without retaining evaluation artifacts',
      'Change-control tickets linking evaluation IDs to the promoted prompt or model version'
    ],
    correct: [0, 1, 4],
    explain: 'Responsible AI governance needs reproducible evaluations, retained encrypted datasets, and traceable change records.'
  },
  'genai-gap66-34-036': {
    level: 4,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Product marketing wants faster Bedrock copy generation, but the compliance team flagged latency-sensitive A/B tests that skipped safety evaluation on non-English prompts. What should release management require before enabling the new template globally?',
    options: [
      'Localized evaluation suites measuring safety and quality on each target language corpus',
      'A blanket statement that Guardrails identical to English are sufficient for every locale',
      'Turning off non-English traffic so only English users receive unaudited responses',
      'Waiting six months with no testing so competitors establish the risk benchmark first'
    ],
    correct: 0,
    explain: 'Responsible rollout evaluates safety and quality per locale; identical English guardrails do not substitute for measured results.'
  },
  'genai-gap66-34-037': {
    level: 4,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Finance capped spend on Bedrock evaluation jobs but executives still want responsible-AI evidence before renewing a vendor model contract. The team must prioritize highest-risk use cases. What evaluation strategy fits?',
    options: [
      'Targeted automated jobs on critical decision workflows plus sampled human review of edge cases',
      'Evaluate only the cheapest tiny model in dev while production keeps an unaudited large model',
      'Assume vendor marketing PDFs satisfy responsible AI obligations without internal testing',
      'Run a single prompt ten times and average the outputs as the quality score'
    ],
    correct: 0,
    explain: 'Cost-conscious responsible AI focuses evaluation depth on high-impact workflows with human review where automation is insufficient.'
  },
  'genai-gap66-34-038': {
    level: 4,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'At production scale, a retailer expands a Bedrock sizing assistant to ten million monthly users. Early pilots showed body-type descriptors sometimes skewed recommendations. Leadership wants continuous fairness monitoring after launch. What should the operations playbook add?',
    options: [
      'Ignore user feedback because Guardrails block all denied topics configured at initial production launch regardless of drift',
      'Periodic re-evaluation on fresh samples with drift dashboards and escalation thresholds for fairness KPIs',
      'Delete historical chat logs weekly so storage costs do not grow with ten million monthly active users',
      'Manual review only when an executive complains on social media about a single sizing recommendation'
    ],
    correct: 1,
    explain: 'At scale, responsible AI needs ongoing evaluation samples and drift monitoring—not one-time guardrails or ad hoc social listening.'
  },
  'genai-gap66-34-039': {
    level: 4,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Compliance requires certification, but tight evaluation capacity limits mean only a few concurrent Bedrock model evaluation jobs can run. The team must still certify a major prompt change affecting credit-eligibility explanations. How should they prioritize evaluation scope?',
    options: [
      'Skip documentation and rely on the foundation model brand name for regulator trust during certification',
      'Run evaluation only on prompts engineers like personally in the Bedrock playground console session',
      'Disable guardrails for the eval window so scores appear artificially high on sensitive credit scenarios',
      'Focus jobs on regulated explanation scenarios with stratified samples and stored metrics'
    ],
    correct: 3,
    explain: 'Limited quota calls for risk-based evaluation design centered on regulated outcomes with archived metrics.'
  },
  'genai-gap66-34-040': {
    level: 4,
    type: 'multi',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Responsible-AI policy mandates measurable checks before any Bedrock agent affecting employee performance reviews ships to all regions. Time is short but audit will sample evidence next month. Which THREE deliverables should the program produce? (Select THREE.)',
    options: [
      'Evaluation reports with toxicity and accuracy metrics on representative HR transcripts',
      'Human reviewer sign-offs on disagreements flagged by automated evaluation jobs',
      'A verbal assurance from the vendor that the foundation model is unbiased globally',
      'Deletion of all evaluation inputs so no personal data remains anywhere in AWS',
      'Traceability from evaluation job IDs to the agent alias version approved for rollout'
    ],
    correct: [0, 1, 4],
    explain: 'Audit-ready responsible AI keeps quantitative reports, human adjudication records, and links between evaluations and released versions.'
  },
  'genai-gap66-34-041': {
    level: 4,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Data residency rules keep employee Bedrock transcripts in the EU, yet works councils request transparency about automated scoring bias. Which evaluation workflow respects both constraints?',
    options: [
      'Ship transcripts to a US third party because their dashboard has prettier charts for works council reviews',
      'Run EU-region evaluations on pseudonymized samples with metrics shared in executive summaries',
      'Stop logging inference entirely so works councils cannot request any transparency reports at all',
      'Publish raw employee names beside model scores on an internal wiki for maximum openness to staff'
    ],
    correct: 1,
    explain: 'In-Region evaluation on pseudonymized data yields bias transparency without exporting personal data outside residency boundaries.'
  },
  'genai-gap66-34-042': {
    level: 4,
    obj: '5.1',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Compliance challenged a Bedrock contract analyzer because prior testing used only sanitized lawyer-written examples. Real customer PDFs vary widely in formatting. What adjustment makes the next evaluation audit-defensible?',
    options: [
      'Continue using only handcrafted prompts since they are easier for engineers to maintain each sprint',
      'Remove all customer documents from tests to avoid handling sensitive contractual language during audit',
      'Disable safety filters during evaluation so the model can freely invent clauses on PDF uploads',
      'Expand datasets with redacted real agreements and measure accuracy on stratified document types'
    ],
    correct: 3,
    explain: 'Representative evaluation uses redacted production-like documents with metrics per document class, not sanitized prompts alone.'
  },
  'genai-gap66-34-043': {
    level: 4,
    obj: '5.1',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Latency SLOs cap Bedrock evaluation runtime during business hours. Safety leadership still wants hallucination metrics on a new RAG prompt before tonight\'s deploy window. What is the BEST constrained approach?',
    options: [
      'Cancel deployment indefinitely because evaluations cannot run during the day',
      'Run a focused retrieve-and-generate evaluation subset on golden FAQ pairs with tight scope',
      'Turn off retrieval during evaluation so scores finish faster but no longer reflect RAG behavior',
      'Ask the largest model to self-grade its answers without labeled references or human spot checks'
    ],
    correct: 1,
    explain: 'Time-boxed golden-set RAG evaluations balance latency limits with hallucination measurement relevant to the pending release.'
  },
  'genai-gap66-42-044': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html',
    q: 'Agents send an identical 4,000-token policy preamble on every Bedrock request. CloudWatch shows high input token charges and latency (multi-second time-to-first-token). Application code already batches user messages efficiently. What optimization should you enable?',
    options: [
      'Disable streaming so the model returns one large payload instead of many small chunks',
      'Enable prompt caching for the static preamble on supported models in the same Region',
      'Raise temperature on the preamble so the model regenerates it differently each call',
      'Duplicate the preamble in both system and user roles to improve model attention'
    ],
    correct: 1,
    explain: 'Prompt caching reduces billed input tokens and latency for repeated static prefixes on supported foundation models.'
  },
  'genai-gap66-42-045': {
    level: 4,
    type: 'multi',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html',
    q: 'Site reliability expects sub-800 ms P95 latency on a Bedrock customer assistant during a televised promotion. Traffic may exceed current on-demand TPS unless the team prepares early. Which THREE actions improve performance readiness? (Select THREE.)',
    options: [
      'Provisioned Throughput sized to expected baseline plus CloudWatch throttle alarms',
      'Prompt caching and right-sized max_tokens limits on hot conversation templates',
      'Remove all retries so clients fail fast without adding backoff jitter overhead',
      'Disable Guardrails globally to shave milliseconds regardless of policy requirements',
      'Load tests with streaming InvokeModel clients and tuned load-balancer idle timeouts'
    ],
    correct: [0, 1, 4],
    explain: 'Performance readiness combines reserved capacity, caching/token tuning, and realistic streaming load tests—not removing safety or retries blindly.'
  },
  'genai-gap66-42-046': {
    level: 2,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html',
    q: 'Users in Sydney complain about slow first tokens while your Bedrock application is pinned to a single US Region for compliance reasons. Leadership will not move data residency. What latency tactic remains available?',
    options: [
      'Place CloudFront in front of Bedrock without changing where foundation model inference actually executes',
      'Use blocking InvokeModel with very large max_tokens so answers feel more substantial to Sydney users',
      'Disable TLS handshakes between microservices to save CPU cycles in the approved US Region only',
      'Optimize application tiers in the approved Region and stream responses to Sydney clients'
    ],
    correct: 3,
    explain: 'When inference must stay in a fixed Region, stream responses and optimize the Regional path; CDN does not relocate model compute.'
  },
  'genai-gap66-42-900': {
    level: 4,
    type: 'multi',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html',
    q: 'Black Friday load tests show Bedrock throttling when marketing pushes flash-sale chat simultaneously with batch catalog tagging. Operations wants a performance plan before enabling both jobs in production. Which THREE steps belong in that plan? (Select THREE.)',
    options: [
      'Separate interactive and batch traffic with distinct inference profiles or queues',
      'Purchase Provisioned Throughput for the interactive baseline model invocation rate',
      'Run both workloads on one synchronous thread pool without prioritization rules',
      'Delete CloudWatch dashboards to reduce API calls during the sale event window',
      'Simulate peak concurrency with streaming clients while alarms watch throttle metrics'
    ],
    correct: [0, 1, 4],
    explain: 'Mixed peak workloads need traffic separation, reserved interactive capacity, and monitored load simulations.'
  },
  'genai-gap66-42-901': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html',
    q: 'FinOps noted that nightly Bedrock batch reports resend the same 8,000-token schema description on every line item call. Quality must stay identical while cutting cost. What change addresses the waste?',
    options: [
      'Switch to the largest model so fewer calls are needed regardless of repeated schema token volume',
      'Enable prompt caching or refactor prompts so the shared schema is a cached static prefix',
      'Turn off JSON response formatting so the model outputs unstructured prose instead of batch reports',
      'Disable CloudWatch metrics to avoid paying for custom namespace charges on nightly batch inference jobs'
    ],
    correct: 1,
    explain: 'Repeated static prefixes are prime candidates for prompt caching or structural prompt refactors without changing output requirements.'
  }
};