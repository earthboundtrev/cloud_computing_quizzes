'use strict';

/** Merge overlays for genai-gap66-* ramp items (issue #66). */
module.exports.GAP66_BY_ID = {
  'genai-gap66-11-001': {
    level: 5,
    ref: 'https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html',
    q: 'A global bank must document how a Bedrock loan-assistant will meet SOX controls before engineers provision any environment. Auditors want traceable NFRs for logging, human review, and data handling. What should the AI professional do FIRST?',
    options: [
      'Facilitate discovery, capture NFRs, and compare candidate architectures in one evaluation harness',
      'Enable the largest foundation model in production and backfill controls after launch',
      'Start a limited InvokeModel pilot in the dev account and treat default CloudWatch logs as the formal SOX requirements baseline',
      'Standardize on one foundation model ID and defer data residency, retention, and human-review NFRs to a later architecture sprint'
    ],
    correct: 0,
    explain:
      'Solution design starts with documented requirements and comparable architectures measured against agreed criteria before build commitments. Strongest distractor: "Enable the largest foundation model in production and backfill controls after launch" — SOX and audit evidence require traceable NFRs and architecture choices before production inference, not retrofitted controls.'
  },
  'genai-gap66-11-002': {
    level: 5,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html',
    q: 'Store associates need a Bedrock RAG assistant with P95 chat latency under two seconds during peak hours. Leadership asked for a design review that proves the path meets SLOs before funding. What is the BEST preparatory step?',
    options: [
      'Purchase maximum provisioned throughput before measuring representative store traffic on each candidate Knowledge Base embedding and retrieval configuration',
      'Run discovery, model sizing, and side-by-side latency tests on candidate RAG designs under representative store peak load',
      'Omit the Knowledge Base retrieve step and stuff policy text directly into each user prompt to cut latency',
      'Route store traffic through cross-Region inference profiles to avoid capacity planning in the store Region'
    ],
    correct: 1,
    explain:
      'Latency NFRs are validated by comparing architectures under realistic load in a shared evaluation harness, not by skipping retrieval or unmeasured shortcuts. Strongest distractor: "Purchase maximum provisioned throughput before measuring representative store traffic on each candidate Knowledge Base embedding and retrieval configuration" — provisioned throughput commits spend before representative RAG latency data proves the architecture meets the two-second P95 target.'
  },
  'genai-gap66-11-003': {
    level: 5,
    ref: 'https://aws.amazon.com/bedrock/pricing/',
    q: 'Finance capped monthly Bedrock spend for a customer-support GenAI program. Product still wants high answer quality on long policy documents. Architects must pick among RAG depth, model tier, and caching strategies. What should they produce FIRST?',
    options: [
      'A cost projection using on-demand InvokeModel rates while ignoring retrieval, prompt reuse, and Knowledge Base storage patterns',
      'Immediate production cutover to the smallest model with no regression testing or quality benchmarks',
      'A requirements-backed cost model comparing options with token, storage, and inference estimates',
      'Move policy checks from Guardrails into the user message body to reduce ApplyGuardrail billed tokens'
    ],
    correct: 2,
    explain:
      'Cost-aware design compares architectures with usage forecasts (tokens, KB storage, inference mode) tied to documented quality requirements. Strongest distractor: "A cost projection using on-demand InvokeModel rates while ignoring retrieval, prompt reuse, and Knowledge Base storage patterns" — long-policy RAG programs need KB storage, embedding ingest, and prompt-cache economics in the model, not InvokeModel on-demand rates alone.'
  },
  'genai-gap66-11-004': {
    level: 5,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html',
    q: 'Marketing plans a product-launch chatbot that may spike from 50 to 5,000 concurrent Bedrock sessions within minutes. Security requires the same guardrail policy in every Region you use. How should architects frame the scale decision?',
    options: [
      'Assume on-demand quotas will absorb any spike with no backoff, queueing, or Service Quotas review',
      'Host the UI on CloudFront and keep a single synchronous InvokeModel in one Availability Zone',
      'Recommend one Region and the largest model to avoid horizontal scaling complexity across accounts',
      'Document scale NFRs and compare autoscaling, queueing, and provisioned throughput patterns while keeping guardrail policies consistent in every Region you use'
    ],
    correct: 3,
    explain:
      'Scale planning compares orchestration and capacity patterns against peak concurrency and guardrail consistency, not ad hoc single-Region assumptions. Strongest distractor: "Assume on-demand quotas will absorb any spike with no backoff, queueing, or Service Quotas review" — Bedrock on-demand TPS caps and throttle behavior require planned queueing and quota cases for hundred-fold concurrency spikes.'
  },
  'genai-gap66-11-005': {
    level: 4,
    type: 'multi',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html',
    q: 'A pilot Bedrock assistant will roll out to 800 stores next month. InvokeModel quota still shows low TPS in the target Region, and operations wants evidence before the cutover window. Which THREE actions belong in the readiness plan? (Select THREE.)',
    options: [
      'Emit structured Bedrock latency and throttle metrics to Amazon CloudWatch dashboards',
      'Implement client-side exponential backoff and jitter on ThrottlingException responses',
      'Rely on default InvokeModel TPS in the Region with no Service Quotas cases or throttle dashboards before cutover',
      'Purchase maximum provisioned throughput for each model before pilot traffic metrics exist for the 800-store pattern',
      'Submit documented quota increase requests through the Service Quotas console'
    ],
    correct: [0, 1, 4],
    explain:
      'Quota readiness combines measured observability, resilient retry behavior, and formal quota increases—not assumed default TPS or unmeasured provisioned buys. Strongest distractor: "Rely on default InvokeModel TPS in the Region with no Service Quotas cases or throttle dashboards before cutover" — an 800-store rollout needs measured throttles, backoff, and proactive quota increases, not assumed default limits.'
  },
  'genai-gap66-11-006': {
    level: 5,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html',
    q: 'A logistics firm needs batch summarization of shipment notes plus real-time exception chat on the same Bedrock account. Throughput planners worry that bursty batch jobs will starve interactive users. What design artifact should precede implementation?',
    options: [
      'Run batch and interactive InvokeModel on one on-demand model ID with no queues or reservation split while batch and chat share default Service Quotas limits',
      'An architecture comparison separating batch queues, interactive pools, and throughput limits before implementation commitments',
      'Purchase provisioned throughput sized for nightly batch volume while chat shares the same model ARN',
      'Use Bedrock Batch inference for chat during business hours so both workloads share one asynchronous queue'
    ],
    correct: 1,
    explain:
      'Mixed workloads need documented throughput partitioning (queues, provisioned vs on-demand, prioritization) evaluated against NFRs before build. Strongest distractor: "Purchase provisioned throughput sized for nightly batch volume while chat shares the same model ARN" — reserved capacity for batch alone still lets bursty batch starve interactive on-demand calls on the shared model without a documented partition plan.'
  },
  'genai-gap66-11-007': {
    level: 5,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html',
    q: 'Regulators require data residency: EU customer prompts, embeddings, and logs for a Bedrock knowledge assistant must remain in eu-central-1. The program spans dev, test, and prod accounts. What should solution design emphasize?',
    options: [
      'Mirroring prompts to us-east-1 nightly for centralized analytics, model tuning, cross-Region log aggregation, and consolidated SOX evidence collection',
      'Enabling cross-Region inference profiles so requests fail over to the nearest Region automatically',
      'Regional resource placement only in eu-central-1 with account boundaries and IAM constraints documented in the architecture',
      'Storing retrieval indexes in a global Aurora cluster with automatic cross-Region replication enabled'
    ],
    correct: 2,
    explain:
      'Residency is enforced through Regional Bedrock/KB resources, logging scope, and IAM—not replication or automatic cross-Region routing. Strongest distractor: "Enabling cross-Region inference profiles so requests fail over to the nearest Region automatically" — inference profiles route compute across Regions and break a strict eu-central-1-only residency requirement for prompts and logs.'
  },
  'genai-gap66-13-008': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html',
    q: 'Compliance added a rule that every PDF ingested into a Bedrock Knowledge Base must pass virus scan and PII redaction before embedding. Ingestion currently starts within seconds of S3 upload. How should you reshape the validation pipeline while keeping latency acceptable?',
    options: [
      'Let operators manually approve each object in the S3 console before scheduled data-source sync jobs run',
      'Chain scan and redaction Lambdas, then mark objects ready for the data-source sync trigger',
      'Pause scheduled data-source sync and run a full manual re-ingest on weekends with no event-driven validation',
      'Skip validation for files under 1 MB so the hourly sync finishes before business hours'
    ],
    correct: 1,
    explain:
      'Automated preprocessing stages with clear ready signals let KB ingestion stay event-driven without bypassing validation. Strongest distractor: "Let operators manually approve each object in the S3 console before scheduled data-source sync jobs run" — manual console approval does not scale to seconds-after-upload ingestion or provide automated virus-scan and PII-redaction gates.'
  },
  'genai-gap66-14-009': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html',
    q: 'A healthcare team selected OpenSearch Serverless for a Bedrock Knowledge Base but contracts forbid storing vector metadata outside ap-northeast-1. Which vector-store decision aligns with residency?',
    options: [
      'Create the OpenSearch Serverless collection in us-east-1 because Bedrock embedding hubs are concentrated there and latency to ap-northeast-1 queries stays acceptable',
      'Use Amazon Kendra GenAI Enterprise Edition in us-east-1 and federate retrieve results into ap-northeast-1 chat',
      'Host the collection only in ap-northeast-1 and point the knowledge base at that Regional vector-store endpoint for embeddings and retrieval',
      'Deploy one OpenSearch Service domain in us-east-1 with cross-cluster search into ap-northeast-1 for queries'
    ],
    correct: 2,
    explain:
      'Bedrock knowledge bases use a Regional vector store; the collection must reside in the approved Region. Strongest distractor: "Deploy one OpenSearch Service domain in us-east-1 with cross-cluster search into ap-northeast-1 for queries" — vector metadata would still be stored outside ap-northeast-1, violating the contract residency constraint.'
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
      'Let each microservice open JDBC connections to the Aurora writer using shared database credentials in Parameter Store',
      'Open the Aurora security group to the entire VPC CIDR on port 5432 with no scoping to the knowledge-base ingestion path'
    ],
    correct: [0, 1, 2],
    explain:
      'Aurora-backed knowledge bases should use the RDS Data API with Secrets Manager and tight IAM on the data source, plus KMS and CloudTrail—not wide security groups or ad hoc JDBC sharing. Strongest distractor: "Let each microservice open JDBC connections to the Aurora writer using shared database credentials in Parameter Store" — that bypasses the Bedrock knowledge-base data-source execution role and Secrets Manager rotation auditors expect.'
  },
  'genai-gap66-14-011': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html',
    q: 'Support engineers report slow retrieve-and-generate responses after the knowledge base grew to twelve million chunks on OpenSearch Serverless. P95 retrieval latency doubled though generation time is flat. What should you tune FIRST on the vector tier?',
    options: [
      'Raise the generation model temperature so answers feel faster to end users during support chats',
      'Re-create the Bedrock Knowledge Base in another Region with no change to index settings or OCU plans',
      'Increase OpenSearch Serverless OCUs and align collection compute capacity with query-heavy retrieval load',
      'Omit sparse retrieval in OpenSearch Serverless so hybrid search is disabled on high-volume support queries'
    ],
    correct: 2,
    explain:
      'Retrieval latency on OpenSearch Serverless is driven by collection OCU capacity and index design; generation temperature does not shorten vector queries. Strongest distractor: "Re-create the Bedrock Knowledge Base in another Region with no change to index settings or OCU plans" — Region changes do not fix doubled P95 retrieval when generation latency is already flat and the index grew on OpenSearch Serverless.'
  },
  'genai-gap66-14-012': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html',
    q: 'Finance asked why the Bedrock Knowledge Base monthly bill jumped after enabling high-dimensional embeddings on a five-terabyte document set. Storage dominates cost. What vector-store change best balances recall and spend?',
    options: [
      'Duplicate each chunk in two OpenSearch indices for A/B tests with no lifecycle rules or tiering policies',
      'Move to the highest-dimensional embedding model available regardless of query patterns or storage unit cost',
      'Migrate the knowledge base to a larger instance class while keeping the same embedding model dimensions',
      'Evaluate smaller embedding models and dimension-reduced indexes against labeled retrieval tests'
    ],
    correct: 3,
    explain:
      'Embedding dimension and index size drive storage cost; validate retrieval quality before downsizing vectors. Strongest distractor: "Migrate the knowledge base to a larger instance class while keeping the same embedding model dimensions" — storage cost is dominated by high-dimensional vectors and chunk volume, not simply upsizing the backing compute tier.'
  },
  'genai-gap66-14-013': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html',
    q: 'At peak scale, a product catalog Knowledge Base on Aurora PostgreSQL with pgvector must serve Black Friday traffic ten times normal query volume. DBAs worry about connection exhaustion during embedding refresh jobs. What should you plan BEFORE the event?',
    options: [
      'Schedule staggered sync jobs, right-size Aurora capacity, and load-test retrieve paths at planned peak before Black Friday',
      'Freeze data-source sync jobs until January so vectors do not refresh during the holiday shopping season and connection pools stay idle before Black Friday',
      'Raise Aurora max ACU after Black Friday with no load-testing of Retrieve paths at ten times normal volume',
      'Serve catalog answers with InvokeModel while pausing RetrieveAndGenerate until traffic returns to normal'
    ],
    correct: 0,
    explain:
      'Scale events need staged ingestion, database capacity aligned to query load, and retrieval load tests—not freezing updates or skipping retrieval under load. Strongest distractor: "Raise Aurora max ACU after Black Friday with no load-testing of Retrieve paths at ten times normal volume" — reactive scaling after the event does not validate connection exhaustion or retrieval latency at planned peak.'
  },
  'genai-gap66-14-014': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html',
    q: 'At peak catalog scale, operators see knowledge base ingestion jobs end in FAILED status during nightly sync to Pinecone-backed vectors because Bedrock ingestion TPS hits service limits when millions of new SKU records arrive. What is the MOST appropriate mitigation?',
    options: [
      'Lower Pinecone index dimension in the vendor console with no re-embedding through the Bedrock knowledge base',
      'Stagger sync jobs, batch documents with backoff on throttling, and reduce per-run ingest volume',
      'Strip custom metadata fields from ingestion batches so Pinecone upserts finish faster during nightly sync',
      'Point the Pinecone connector at a public internet endpoint while keeping the knowledge base in a private VPC'
    ],
    correct: 1,
    explain:
      'Knowledge base ingestion limits are not adjustable through Service Quotas; operators should stagger jobs, backoff on throttling, and split large catalogs into smaller sync waves. Strongest distractor: "Strip custom metadata fields from ingestion batches so Pinecone upserts finish faster during nightly sync" — metadata trimming does not raise Bedrock ingestion TPS limits that caused FAILED jobs on millions of SKU records.'
  },
  'genai-gap66-16-015': {
    level: 4,
    type: 'multi',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-deploy.html',
    q: 'A multinational team shares Bedrock prompt templates for regulated summaries. Legal requires prompts in the EU Region only, with version history and IAM approval before production prompt version deployment. Which THREE capabilities should the design use? (Select THREE.)',
    options: [
      'Amazon Bedrock Prompt Management versions stored in the approved Region with controlled deployment to production',
      'IAM policies limiting who can create, test, and publish prompt versions across accounts',
      'Store production prompt text in Systems Manager Parameter Store with no Bedrock Prompt Management deployment records',
      'Bake regulated prompt strings into mobile app binaries and update them on app-store release cycles',
      'Change records linking each deployed prompt version to evaluation results and approver identity'
    ],
    correct: [0, 1, 4],
    explain:
      'Prompt Management provides versions and deployment to production; it does not use aliases (unlike Agents). Governed rollout pairs Regional versions, IAM, and auditable deployment records. Strongest distractor: "Store production prompt text in Systems Manager Parameter Store with no Bedrock Prompt Management deployment records" — Parameter Store lacks Prompt Management version history, Regional deployment workflow, and IAM-gated production publish auditors requested.'
  },
  'genai-gap66-16-016': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-deploy.html',
    q: 'Compliance auditors found developers editing production system prompts directly in Lambda environment variables without review. Leadership wants centralized governance while keeping CI/CD for application code. What should you implement?',
    options: [
      'Grant bedrock:InvokeModel and bedrock:GetPrompt to each developer so Lambda environment variables hold live prompt edits',
      'Store prompts in Prompt Management, reference version IDs from Lambda, and gate production version deployment',
      'Publish prompt changes through a shared chat channel and paste the latest text into Lambda env vars on each deploy',
      'Overwrite the production prompt Parameter Store key on each deploy with no retained prior prompt versions'
    ],
    correct: 1,
    explain:
      'Prompt Management centralizes versions and deployment; applications reference prompt version IDs while IAM gates publishing the production version. Strongest distractor: "Grant bedrock:InvokeModel and bedrock:GetPrompt to each developer so Lambda environment variables hold live prompt edits" — editing production prompts in Lambda env vars bypasses review, versioning, and deployment gates compliance asked for.'
  },
  'genai-gap66-23-017': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html',
    q: 'A SaaS platform in a VPC must call Bedrock from private subnets without traversing the public internet. Latency-sensitive agents already run behind an internal ALB. What integration pattern meets enterprise network policy?',
    options: [
      'Send InvokeModel traffic from private subnets through a NAT gateway with permissive egress instead of interface endpoints while relying on security group egress rules alone',
      'Assume a shared IAM role in a network account and forward SigV4 InvokeModel calls from private subnets through NAT egress',
      'Create interface VPC endpoints for Bedrock Runtime and route agent traffic through them from private subnets only',
      'Peer the VPC to a transit gateway hub that egresses Bedrock traffic through a centralized NAT pool in another account'
    ],
    correct: 2,
    explain:
      'Interface VPC endpoints keep InvokeModel traffic on the AWS network inside your VPC. Strongest distractor: "Send InvokeModel traffic from private subnets through a NAT gateway with permissive egress instead of interface endpoints while relying on security group egress rules alone" — NAT still leaves the VPC over the public internet and fails the no-public-egress enterprise policy.'
  },
  'genai-gap66-23-018': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-resource-based-policies.html',
    q: 'The central AI platform account hosts Bedrock Guardrails and foundation models. Three business-unit accounts must invoke them without duplicating guardrail definitions. Cost allocation must stay per unit. What should architects deploy?',
    options: [
      'Copy guardrail policy JSON into each business-unit account and skip bedrock:ApplyGuardrail on shared guardrails for speed',
      'Publish identical guardrails in each account and aggregate usage through payer-account Cost Explorer tags',
      'Require each business unit to recreate the same guardrail definitions locally instead of centralizing policies',
      'Central guardrails with resource-based policies and cross-account IAM roles for ApplyGuardrail and InvokeModel'
    ],
    correct: 3,
    explain:
      'Guardrails are shared with resource-based policies plus consumer IAM permissions; AWS RAM shares custom Bedrock models across accounts, not guardrail definitions. Strongest distractor: "Copy guardrail policy JSON into each business-unit account and skip bedrock:ApplyGuardrail on shared guardrails for speed" — that duplicates definitions, breaks centralized policy updates, and skips ApplyGuardrail on shared guardrails.'
  },
  'genai-gap66-23-019': {
    level: 2,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html',
    q: 'Enterprise security mandates that on-prem HR tools reach Amazon Bedrock only through AWS PrivateLink. Your data center already has a Direct Connect attachment. What is the correct connectivity building block inside AWS?',
    options: [
      'Interface VPC endpoints for Bedrock with endpoint policies restricting caller principals',
      'A gateway VPC endpoint for Amazon S3 in the workload VPC while Bedrock Runtime calls still egress over the public internet',
      'AWS PrivateLink connectivity from on-prem with no interface VPC endpoints for Bedrock Runtime in the linked VPC',
      'Transit Gateway route tables that send Bedrock traffic to a centralized NAT gateway instead of interface endpoints in the spoke VPC'
    ],
    correct: 0,
    explain:
      'PrivateLink interface endpoints in the VPC extend private connectivity from on-prem over Direct Connect or VPN. Strongest distractor: "AWS PrivateLink connectivity from on-prem with no interface VPC endpoints for Bedrock Runtime in the linked VPC" — Direct Connect alone does not attach on-prem callers to the Bedrock service endpoint inside the VPC; interface endpoints are the PrivateLink building block.'
  },
  'genai-gap66-23-020': {
    level: 4,
    type: 'multi',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html',
    q: 'A shared-services account will front Bedrock for twelve application teams via PrivateLink. Projected InvokeModel traffic exceeds current TPS quota before the enterprise go-live date. Which THREE steps should platform engineering take? (Select THREE.)',
    options: [
      'Dashboard Bedrock throttle and error metrics per calling account in CloudWatch',
      'Add exponential backoff guidance and SDK retries in the shared client library',
      'Sample InvokeModel in CloudWatch Application Signals at 10% instead of enabling full API audit trails',
      'Store refreshable IAM user session tokens in AWS AppConfig documents for each team to paste into local SDK profiles',
      'File quota increase cases with projected traffic graphs per Region and model ID'
    ],
    correct: [0, 1, 4],
    explain:
      'Shared PrivateLink front ends need observability, client retry discipline, and proactive quota increases—not reduced audit or shared secrets. Strongest distractor: "Sample InvokeModel in CloudWatch Application Signals at 10% instead of enabling full API audit trails" — sampled telemetry does not replace throttle dashboards and CloudTrail evidence platform engineering needs before go-live.'
  },
  'genai-gap66-23-021': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/share-model.html',
    q: 'A data-science account fine-tuned a custom model in Bedrock. Application teams in other accounts need invoke-only access without seeing training data buckets. Security requires least-privilege cross-account invoke. What is the recommended sharing pattern?',
    options: [
      'Use CreateModelImportJob to copy the custom model artifact into each consumer Region, then invoke from local Bedrock accounts in the same organization',
      'Grant consumer accounts Provisioned Throughput on the owner custom model ARN while training data buckets stay in the data-science account',
      'Share the custom model through RAM and grant bedrock:InvokeModel in consumer accounts while training data stays private in the owner account',
      'Publish the custom model ARN in a cross-account SSM Parameter with a resource policy allowing bedrock:InvokeModel from any principal'
    ],
    correct: 2,
    explain:
      'In the same organization, Bedrock custom models are shared with RAM and consumer IAM invoke permissions; copy-to-Region imports and Provisioned Throughput purchases are separate concerns from that sharing pattern. Strongest distractor: "Use CreateModelImportJob to copy the custom model artifact into each consumer Region, then invoke from local Bedrock accounts in the same organization" — redundant per-Region imports duplicate artifacts and bypass RAM plus IAM invoke-only sharing within the org.'
  },
  'genai-gap66-23-022': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html',
    q: 'German Works Council agreements require data residency: Bedrock prompts and agent transcripts must stay in eu-central-1. Some apps still call models in us-east-1 for experiments. What enterprise control closes the gap?',
    options: [
      'IAM permission boundaries allowing InvokeModel only on approved Regional model ARNs',
      'Ship CloudWatch Logs exports to S3 with SSE-S3 instead of customer-managed KMS so residency reviews can read payloads directly',
      'Mandate cross-Region inference profiles for production traffic to improve developer velocity',
      'Allow any Region as long as CloudFront caches responses at the edge worldwide'
    ],
    correct: 0,
    explain:
      'Regional IAM conditions block inference outside approved Regions while logging remains encrypted and scoped. Strongest distractor: "Mandate cross-Region inference profiles for production traffic to improve developer velocity" — inference profiles route requests across Regions and defeat eu-central-1-only residency for prompts and transcripts.'
  },
  'genai-gap66-23-023': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html',
    q: 'An acquisition added a subsidiary AWS account that must call the parent Bedrock Knowledge Base APIs without exposing the KB to the public internet. Security requires private connectivity only. What should you configure?',
    options: [
      'Create a subsidiary knowledge base that nightly imports parent S3 exports with no cross-account Retrieve IAM roles',
      'Cross-account IAM roles, PrivateLink or VPC paths, and Retrieve or Agent APIs invoked in the owning account',
      'Register the parent knowledge base as a RAM resource share so subsidiary accounts call RetrieveAndGenerate locally',
      'Front the parent Retrieve API with an internet-facing Application Load Balancer secured by security group IP allow lists'
    ],
    correct: 1,
    explain:
      'Knowledge bases are not RAM-shareable; subsidiary access uses cross-account IAM and private networking to APIs in the parent account. Strongest distractor: "Register the parent knowledge base as a RAM resource share so subsidiary accounts call RetrieveAndGenerate locally" — Bedrock knowledge bases are not shared through RAM; access stays in the owning account with cross-account IAM and private network paths.'
  },
  'genai-gap66-23-024': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html',
    q: 'Latency tracing shows 200 ms of round-trip time when HR bots leave the VPC to reach Bedrock over the internet gateway. Security will not relax the no-public-egress rule. What change removes the delay?',
    options: [
      'Increase NAT gateway instance size with no interface endpoints for Bedrock Runtime in the VPC',
      'Deploy interface VPC endpoints for Bedrock Runtime in the same Availability Zones as the bots with private DNS enabled',
      'Cache model weights on local EBS volumes attached to each chat container for offline inference',
      'Add redundant NAT gateways per Availability Zone while continuing to call the public Bedrock endpoint hostname and skip interface VPC endpoints for Bedrock Runtime'
    ],
    correct: 1,
    explain:
      'Private interface endpoints shorten path length and keep traffic off the public internet compared with NAT egress. Strongest distractor: "Increase NAT gateway instance size with no interface endpoints for Bedrock Runtime in the VPC" — larger NAT does not remove internet round trips that violate no-public-egress policy or match interface endpoint latency gains.'
  },
  'genai-gap66-23-025': {
    level: 4,
    type: 'multi',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html',
    q: 'Cost center owners worry that uncontrolled cross-account Bedrock calls will blow the quarterly budget when PrivateLink centralization completes. Platform team must prepare guardrails before enabling new links. Which THREE measures fit? (Select THREE.)',
    options: [
      'Per-account CloudWatch billing and usage alarms on Bedrock inference metrics',
      'Service control policies capping allowed Regions and models for linked accounts',
      'Rely on payer-account Cost Explorer monthly totals for Bedrock without per-linked-account SCPs or inference alarms',
      'Centralize PrivateLink consumers on one shared IAM role but skip documented spend forecasts before Service Quotas increases',
      'Document quota and spend forecasts with finance before raising Service Quotas limits'
    ],
    correct: [0, 1, 4],
    explain:
      'Financial governance pairs observability, organization SCPs, and forecasted quota changes—not payer-only Cost Explorer views without caps or alarms. Strongest distractor: "Rely on payer-account Cost Explorer monthly totals for Bedrock without per-linked-account SCPs or inference alarms" — centralized PrivateLink does not remove the need for SCP model or Region caps and per-account throttle or spend alarms before new links go live.'
  },
  'genai-gap66-23-026': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html',
    q: 'A manufacturing tenant wants Bedrock Agents in its account to call a ticket API that lives in the corporate shared-services VPC. Agents already use IAM roles; the API is reachable only through PrivateLink for security compliance. How should integration be wired?',
    options: [
      'Lambda in the shared VPC linked to the agent action group that calls the private ticket API behind the VPC link',
      'Configure an action group OpenAPI target on API Gateway REST with VPC link integration to the private ticket API',
      'Declare the ticket REST paths as inline agent tools so the foundation model calls the API with no Lambda action group',
      'Register the ticket API in AWS Cloud Map public DNS namespaces resolvable from the agent execution role'
    ],
    correct: 0,
    explain:
      'Agents invoke Lambda action groups; Lambda in the shared VPC reaches private APIs behind PrivateLink or internal load balancers. Strongest distractor: "Configure an action group OpenAPI target on API Gateway REST with VPC link integration to the private ticket API" — Bedrock Agents route tool calls through Lambda action groups; API Gateway is not invoked directly by the agent runtime without that Lambda bridge.'
  },
  'genai-gap66-23-027': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-resource-based-policies.html',
    q: 'After publishing a centralized Bedrock guardrail through a resource-based policy to partner accounts, application teams report AccessDenied when invoking models with that guardrail. Service quota is sufficient. What is the MOST likely missing piece?',
    options: [
      'Attach an S3 bucket policy on guardrail artifact prefixes granting bedrock:InvokeModel to partner account principals',
      'Republish the guardrail under new names in each consumer account instead of using the shared resource-based policy',
      'Consumer-account IAM roles lack bedrock:ApplyGuardrail and invoke permissions on the shared guardrail ARN',
      'Share the guardrail through AWS RAM so partner accounts inherit ApplyGuardrail permissions from the resource share'
    ],
    correct: 2,
    explain:
      'Resource-based policies grant cross-account access to the guardrail ARN; each caller role still needs ApplyGuardrail and invoke IAM actions—RAM is not used for guardrails. Strongest distractor: "Share the guardrail through AWS RAM so partner accounts inherit ApplyGuardrail permissions from the resource share" — guardrails are authorized with resource-based policies and IAM on the guardrail ARN, not AWS RAM resource shares.'
  },
  'genai-gap66-24-028': {
    level: 2,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html',
    q: 'A mobile app must stream assistant tokens to users during multi-turn chat with repeated tool instructions. Product asked engineers to standardize on one Bedrock API for multi-turn chat and tool calls. Which API choice fits?',
    options: [
      'InvokeModelWithResponseStream with bespoke JSON bodies assembled per turn with no Converse tool schemas',
      'ConverseStream API with structured messages, tool definitions, and token streaming to mobile clients',
      'Persist chat state in DynamoDB and poll synchronous Converse calls on a fixed interval for partial text',
      'Trigger Bedrock Batch inference per user message and deliver completed answers through SNS when jobs finish'
    ],
    correct: 1,
    explain:
      'ConverseStream delivers incremental tokens with tools in a multi-turn payload; Converse alone is stateless request/response and does not stream to the app. Strongest distractor: "InvokeModelWithResponseStream with bespoke JSON bodies assembled per turn with no Converse tool schemas" — raw InvokeModel streaming lacks Converse unified message and tool contracts product asked engineers to standardize on.'
  },
  'genai-gap66-24-029': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InvokeModelWithResponseStream.html',
    q: 'Operations must support fifty thousand concurrent users at scale, receiving long Bedrock answers without proxy latency timeouts killing streams mid-response. The API tier already uses InvokeModel synchronously today. What API change should architects prioritize?',
    options: [
      'InvokeModelWithResponseStream with adjusted idle timeouts on load balancers and clients aligned to token streaming',
      'Switch traffic to blocking InvokeModel with max_tokens set to the model maximum on each call',
      'Buffer entire model outputs in ElastiCache and release them to clients after InvokeModel completes synchronously',
      'Front synchronous InvokeModel with Amazon API Gateway HTTP APIs using the default integration timeout instead of response streaming'
    ],
    correct: 0,
    explain:
      'Response streaming improves time-to-first-token and requires aligned timeout settings on intermediaries. Strongest distractor: "Front synchronous InvokeModel with Amazon API Gateway HTTP APIs using the default integration timeout instead of response streaming" — API Gateway synchronous integrations time out on long generations and do not deliver incremental tokens under fifty thousand concurrent streams.'
  },
  'genai-gap66-33-030': {
    level: 4,
    type: 'multi',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html',
    q: 'Internal audit requires provable governance before a Bedrock HR assistant enters production: model invocations logged, guardrail denials traceable, and sudden traffic spikes visible to on-call. Which THREE controls satisfy the audit workbook? (Select THREE.)',
    options: [
      'Enable AWS CloudTrail management events and Bedrock model invocation logging in the workload account',
      'Publish Guardrail intervention counts and invocation errors to CloudWatch alarms',
      'Route InvokeModel logs through default CloudWatch log groups with Bedrock model-invocation logging left disabled',
      'Rely on payer-account Cost Explorer Bedrock charges as the sole evidence of invocation volume and guardrail denials',
      'Document an approval workflow linking model/version changes to signed risk assessments'
    ],
    correct: [0, 1, 4],
    explain:
      'Governance evidence combines CloudTrail API history, Bedrock invocation logging, operational alarms on guardrails, and formal change approval records—not billing views alone. Strongest distractor: "Route InvokeModel logs through default CloudWatch log groups with Bedrock model-invocation logging left disabled" — default groups miss Bedrock model-invocation logging and guardrail intervention detail auditors require for every invocation.'
  },
  'genai-gap66-33-031': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html',
    q: 'A regulated insurer must prove Bedrock prompts and completions are not retained beyond seven days outside ap-southeast-2. Security wants encryption and auditability. What should the compliance design include?',
    options: [
      'Aggregate prompts into a US-East OpenSearch domain for centralized analytics while inference stays in ap-southeast-2',
      'Store inference logs in S3 with SSE-S3 so compliance can download objects with no customer-managed KMS overhead',
      'KMS-encrypted CloudWatch Logs in ap-southeast-2 with retention lifecycle and access auditing that keeps payloads only in that Region',
      'Mirror inference payloads to a second Region for disaster recovery with no encryption controls and aggregate residency evidence in a payer-account Cost Explorer view'
    ],
    correct: 2,
    explain:
      'Regional encrypted logging with defined retention and audit trails meets residency and evidence requirements. Strongest distractor: "Aggregate prompts into a US-East OpenSearch domain for centralized analytics while inference stays in ap-southeast-2" — exporting prompt content to another Region violates the seven-day residency rule outside ap-southeast-2.'
  },
  'genai-gap66-34-032': {
    level: 4,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Before launching a Bedrock resume-screening assistant, HR wants evidence that recommendations do not disadvantage qualified candidates from underrepresented backgrounds. Legal will not accept engineer-only spot checks. What should the team run?',
    options: [
      'Limit Bedrock model evaluation to synthetic resumes because labeled HR exports cannot be ready before launch',
      'Promote the screening prompt through production traffic splitting with no offline evaluation metrics legal will accept',
      'Schedule evaluation jobs that omit ApplyGuardrail so hiring scores reflect unconstrained foundation-model outputs',
      'Bedrock model evaluation jobs on diverse labeled datasets with human review and documented accuracy metrics'
    ],
    correct: 3,
    explain:
      'Responsible release uses Bedrock model evaluation on representative datasets with human review; the service reports accuracy, toxicity, and custom metrics—not a built-in fairness metrics bundle. Strongest distractor: "Limit Bedrock model evaluation to synthetic resumes because labeled HR exports cannot be ready before launch" — synthetic-only datasets miss underrepresented groups legal asked to protect; labeled diverse data plus human review is required.'
  },
  'genai-gap66-34-033': {
    level: 4,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Throughput targets require promoting a new Bedrock summarization prompt this week, but the prior version showed toxicity spikes on informal employee feedback text. Leadership still demands quantitative proof before deploying the new prompt version to production. What process is appropriate?',
    options: [
      'Run parallel human and automated evaluations comparing toxicity scores on stratified samples',
      'Increase temperature on the new prompt so wording varies and reviewers perceive less repetition',
      'Skip evaluation because Guardrails already block denied topics configured last quarter',
      'Ask two engineers whether the new prompt looks fine in the Bedrock playground console'
    ],
    correct: 0,
    explain:
      'Responsible AI promotion requires measured toxicity and quality comparisons on representative text, not subjective playground checks. Strongest distractor: "Skip evaluation because Guardrails already block denied topics configured last quarter" — Guardrails do not replace quantitative toxicity comparisons between prompt versions on informal employee feedback.'
  },
  'genai-gap66-34-034': {
    level: 4,
    obj: '5.1',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'A public-sector chatbot must stay in ca-central-1, yet policymakers want transparency reports showing how often answers hallucinate on citizen FAQ data. Which evaluation approach respects residency while producing publishable metrics?',
    options: [
      'Export citizen transcripts to a second AWS Region nightly and run Bedrock evaluation jobs there to shorten evaluation job queue time and publish metrics faster',
      'Run in-Region Bedrock evaluations on held-out FAQ pairs with grounding and accuracy metrics for policymaker transparency reports',
      'Publish weekly hallucination estimates derived from engineer playground sessions with no labeled FAQ evaluation jobs',
      'Answer citizen questions with InvokeModel while pausing Knowledge Base retrieval until metrics are requested'
    ],
    correct: 1,
    explain:
      'Model evaluation jobs can run in the residency Region on curated datasets to produce hallucination and grounding metrics. Strongest distractor: "Export citizen transcripts to a second AWS Region nightly and run Bedrock evaluation jobs there to shorten evaluation job queue time and publish metrics faster" — moving citizen transcripts out of ca-central-1 breaks residency while policymakers required in-Region transparency reports.'
  },
  'genai-gap66-34-035': {
    level: 4,
    type: 'multi',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'HIPAA compliance requires ethics board approval for a Bedrock clinical triage assistant with documented bias testing, traceable dataset lineage, and sign-off before the production prompt version is deployed. Which THREE activities should the program plan include? (Select THREE.)',
    options: [
      'Automated plus human evaluation on demographically stratified labeled scenarios',
      'Version-controlled datasets with provenance stored in encrypted S3 and referenced in reports',
      'Run one automatic built-in accuracy evaluation on a generic public dataset with no stratified clinical triage labels',
      'Use human-in-the-loop evaluation only on English chart summaries while skipping automated bias metrics on triage scenarios',
      'Change-control tickets linking evaluation IDs to the promoted prompt or model version'
    ],
    correct: [0, 1, 4],
    explain:
      'Responsible AI governance needs reproducible evaluations, retained encrypted datasets, and traceable change records. Strongest distractor: "Run one automatic built-in accuracy evaluation on a generic public dataset with no stratified clinical triage labels" — HIPAA ethics boards expect stratified labeled clinical scenarios and combined automated plus human bias testing, not a generic built-in metric job.'
  },
  'genai-gap66-34-036': {
    level: 4,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Product marketing wants faster Bedrock copy generation, but the compliance team flagged latency-sensitive A/B tests that skipped safety evaluation on non-English prompts. What should release management require before enabling the new template globally?',
    options: [
      'Localized Bedrock evaluation suites measuring safety and quality on each target language marketing corpus before global release',
      'Re-use English Bedrock automatic toxicity evaluation job results as evidence for Spanish and Japanese marketing prompts',
      'Rely on Guardrail content filters configured for English only and skip model evaluation jobs on non-English corpora',
      'Run a one-off synchronous InvokeModel playground session per locale instead of localized evaluation suites'
    ],
    correct: 0,
    explain:
      'Responsible rollout evaluates safety and quality per locale; identical English guardrails do not substitute for measured results. Strongest distractor: "Re-use English Bedrock automatic toxicity evaluation job results as evidence for Spanish and Japanese marketing prompts" — English evaluation metrics do not measure safety or quality on non-English copy the compliance team flagged.'
  },
  'genai-gap66-34-037': {
    level: 4,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Finance capped spend on Bedrock evaluation jobs but executives still want responsible-AI evidence before renewing a vendor model contract. The team must prioritize highest-risk use cases. What evaluation strategy fits?',
    options: [
      'Targeted automated jobs on critical decision workflows plus sampled human review of edge cases',
      'Evaluate the cheapest tiny model in dev while production keeps an unaudited large model',
      'Run automatic evaluation using the built-in toxicity metric only on a public dataset unrelated to contract decision workflows',
      'Reuse last quarter human evaluation sign-offs on the old prompt version without new jobs on the production model under renewal'
    ],
    correct: 0,
    explain:
      'Cost-conscious responsible AI focuses evaluation depth on high-impact workflows with human review where automation is insufficient. Strongest distractor: "Run automatic evaluation using the built-in toxicity metric only on a public dataset unrelated to contract decision workflows" — executives need workflow-specific evidence on the vendor model handling high-risk decisions, not unrelated public-dataset toxicity scores.'
  },
  'genai-gap66-34-038': {
    level: 4,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'At production scale, a retailer expands a Bedrock sizing assistant to ten million monthly users. Early pilots showed body-type descriptors sometimes skewed recommendations. Leadership wants continuous fairness monitoring after launch. What should the operations playbook add?',
    options: [
      'Ignore user feedback because Guardrails block denied topics configured at initial production launch regardless of drift',
      'Periodic re-evaluation on fresh samples with drift dashboards and escalation thresholds for fairness KPIs',
      'Delete historical chat logs weekly so storage costs do not grow with ten million monthly active users',
      'Sample ten random chats per month in a spreadsheet with no Bedrock evaluation jobs or drift dashboards'
    ],
    correct: 1,
    explain:
      'At scale, responsible AI needs ongoing evaluation samples and drift monitoring—not one-time guardrails or tiny manual samples. Strongest distractor: "Ignore user feedback because Guardrails block denied topics configured at initial production launch regardless of drift" — static Guardrails do not detect fairness drift in sizing recommendations across ten million users.'
  },
  'genai-gap66-34-039': {
    level: 4,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Compliance requires certification, but tight evaluation capacity limits mean only a few concurrent Bedrock model evaluation jobs can run. The team must still certify a major prompt change affecting credit-eligibility explanations. How should they prioritize evaluation scope?',
    options: [
      'Run one automatic built-in helpfulness evaluation on a general knowledge dataset instead of stratified credit-eligibility samples',
      'Spot-check evaluation in the Bedrock playground console using prompts engineers prefer personally',
      'Schedule credit-eligibility evaluation jobs that omit ApplyGuardrail so toxicity metrics omit policy-filtered responses',
      'Focus Bedrock evaluation jobs on regulated explanation scenarios with stratified samples and stored metrics before certification'
    ],
    correct: 3,
    explain:
      'Limited quota calls for risk-based evaluation design centered on regulated outcomes with archived metrics. Strongest distractor: "Run one automatic built-in helpfulness evaluation on a general knowledge dataset instead of stratified credit-eligibility samples" — certification needs stratified credit-eligibility scenarios, not generic helpfulness metrics on unrelated datasets when evaluation slots are scarce.'
  },
  'genai-gap66-34-040': {
    level: 4,
    type: 'multi',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Responsible-AI policy mandates measurable checks before any Bedrock agent affecting employee performance reviews ships to all regions. Time is short but audit will sample evidence next month. Which THREE deliverables should the program produce? (Select THREE.)',
    options: [
      'Evaluation reports with toxicity and accuracy metrics on representative HR transcripts',
      'Human reviewer sign-offs on disagreements flagged by automated evaluation jobs',
      'Apply Bedrock Guardrails content-filter metrics alone on sample prompts without human reviewer sign-offs on HR disagreement cases',
      'Run a one-time automatic evaluation using default public dataset metrics without human review on performance-review transcripts',
      'Traceability from evaluation job IDs to the agent alias version approved for rollout'
    ],
    correct: [0, 1, 4],
    explain:
      'Audit-ready responsible AI keeps quantitative reports, human adjudication records, and links between evaluations and released versions. Strongest distractor: "Apply Bedrock Guardrails content-filter metrics alone on sample prompts without human reviewer sign-offs on HR disagreement cases" — Guardrails filter metrics alone do not replace human adjudication on disagreements flagged during HR performance-review evaluation jobs.'
  },
  'genai-gap66-34-041': {
    level: 4,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Data residency rules keep employee Bedrock transcripts in the EU, yet works councils request transparency about automated scoring bias. Which evaluation workflow respects both constraints?',
    options: [
      'Copy pseudonymized EU transcripts into a US analytics workspace to run Bedrock evaluation jobs outside the residency boundary while keeping production inference in the EU',
      'Run in-Region Bedrock evaluation jobs on pseudonymized EU samples with bias metrics shared in executive summaries',
      'Publish default Amazon CloudWatch InvokeModel metrics only without Bedrock model invocation logging or in-Region evaluation on scoring outputs',
      'Export scoring tables to a US analytics workspace because it ships prebuilt bias charts for executives'
    ],
    correct: 1,
    explain:
      'In-Region evaluation on pseudonymized data yields bias transparency without exporting personal data outside residency boundaries. Strongest distractor: "Publish default Amazon CloudWatch InvokeModel metrics only without Bedrock model invocation logging or in-Region evaluation on scoring outputs" — generic CloudWatch counters do not produce bias transparency on automated scoring that works councils request alongside EU residency rules.'
  },
  'genai-gap66-34-042': {
    level: 4,
    obj: '5.1',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Compliance challenged a Bedrock contract analyzer because prior testing used only sanitized lawyer-written examples. Real customer PDFs vary widely in formatting. What adjustment makes the next evaluation audit-defensible?',
    options: [
      'Continue using handcrafted prompts since they are easier for engineers to maintain each sprint',
      'Remove customer documents from tests to avoid handling sensitive contractual language during audit',
      'Omit Guardrails during evaluation jobs so contract scores measure raw foundation-model outputs on PDF uploads',
      'Add redacted real agreements to evaluation datasets and measure accuracy per document class'
    ],
    correct: 3,
    explain:
      'Representative evaluation uses redacted production-like documents with metrics per document class, not sanitized prompts alone. Strongest distractor: "Continue using handcrafted prompts since they are easier for engineers to maintain each sprint" — lawyer-written examples do not reflect formatting variance auditors flagged in real customer PDFs.'
  },
  'genai-gap66-34-043': {
    level: 4,
    obj: '5.1',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Latency SLOs cap Bedrock evaluation runtime during business hours. Safety leadership still wants hallucination metrics on a new RAG prompt before tonight\'s deploy window. What is the BEST constrained approach?',
    options: [
      'Cancel deployment indefinitely because evaluations cannot run during the day',
      'Run a focused retrieve-and-generate evaluation subset on golden FAQ pairs with tight scope',
      'Run generation-only evaluation jobs that skip the retrieve step so batch runtime stays within business-hour latency SLOs',
      'Ask the largest model to self-grade its answers with no labeled references or human spot checks'
    ],
    correct: 1,
    explain:
      'Time-boxed golden-set RAG evaluations balance latency limits with hallucination measurement relevant to the pending release. Strongest distractor: "Run generation-only evaluation jobs that skip the retrieve step so batch runtime stays within business-hour latency SLOs" — skipping retrieval measures plain generation, not retrieve-and-generate hallucination on the new RAG prompt.'
  },
  'genai-gap66-42-044': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html',
    q: 'Agents send an identical 4,000-token policy preamble on every Bedrock request. CloudWatch shows high input token charges and latency (multi-second time-to-first-token). Application code already batches user messages efficiently. What optimization should you enable?',
    options: [
      'Use synchronous InvokeModel with streaming disabled so each response arrives as one payload instead of chunked tokens',
      'Enable prompt caching for the static preamble on supported models in the same Region',
      'Raise temperature on the preamble so the model regenerates it differently each call',
      'Duplicate the preamble in both system and user roles to improve model attention'
    ],
    correct: 1,
    explain:
      'Prompt caching reduces billed input tokens and latency for repeated static prefixes on supported foundation models. Strongest distractor: "Use synchronous InvokeModel with streaming disabled so each response arrives as one payload instead of chunked tokens" — removing streaming does not reduce repeated preamble input tokens or improve time-to-first-token on the 4,000-token policy block.'
  },
  'genai-gap66-42-045': {
    level: 4,
    type: 'multi',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html',
    q: 'Site reliability expects sub-800 ms P95 latency on a Bedrock customer assistant during a televised promotion. Traffic may exceed current on-demand TPS unless the team prepares early. Which THREE actions improve performance readiness? (Select THREE.)',
    options: [
      'Provisioned Throughput sized to expected baseline plus CloudWatch throttle alarms',
      'Prompt caching and right-sized max_tokens limits on hot conversation templates',
      'Remove retries so clients fail fast with no backoff jitter overhead',
      'Omit ApplyGuardrail on hot paths to shave milliseconds regardless of policy requirements',
      'Load tests with streaming InvokeModel clients and tuned load-balancer idle timeouts'
    ],
    correct: [0, 1, 4],
    explain:
      'Performance readiness combines reserved capacity, caching/token tuning, and realistic streaming load tests—not removing safety or retries blindly. Strongest distractor: "Remove retries so clients fail fast with no backoff jitter overhead" — dropping retries under on-demand throttling during a televised spike increases failed chats rather than meeting P95 latency targets.'
  },
  'genai-gap66-42-046': {
    level: 2,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html',
    q: 'Users in Sydney complain about slow first tokens while your Bedrock application is pinned to a single US Region for compliance reasons. Leadership will not move data residency. What latency tactic remains available?',
    options: [
      'Front the Bedrock hostname with Amazon CloudFront and provisioned Regional edge caches while inference remains in the approved US Region',
      'Switch Sydney users to blocking InvokeModel with very large max_tokens so answers feel more substantial',
      'Cache static UI assets at the Sydney edge while InvokeModel compute stays in the approved US Region',
      'Optimize application tiers in the approved Region and stream token responses to Sydney clients over the residency-compliant path'
    ],
    correct: 3,
    explain:
      'When inference must stay in a fixed Region, stream responses and optimize the Regional path; CDN does not relocate model compute. Strongest distractor: "Front the Bedrock hostname with Amazon CloudFront and provisioned Regional edge caches while inference remains in the approved US Region" — CloudFront caches static assets, not Bedrock InvokeModel compute, so Sydney users still wait on US inference for first token.'
  },
  'genai-gap66-42-900': {
    level: 4,
    type: 'multi',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html',
    q: 'Black Friday load tests show Bedrock throttling when marketing pushes flash-sale chat simultaneously with batch catalog tagging. Operations wants a performance plan before enabling both jobs in production. Which THREE steps belong in that plan? (Select THREE.)',
    options: [
      'Separate interactive and batch traffic with distinct inference profiles or queues',
      'Purchase Provisioned Throughput for the interactive baseline model invocation rate',
      'Serve flash-sale chat and batch tagging from one synchronous thread pool with no prioritization between interactive and batch callers',
      'Size Provisioned Throughput for batch catalog tagging while interactive chat shares the same on-demand inference profile and throttle alarms stay disabled',
      'Simulate peak concurrency with streaming clients while alarms watch throttle metrics'
    ],
    correct: [0, 1, 4],
    explain:
      'Mixed peak workloads need traffic separation, reserved interactive capacity, and monitored load simulations. Strongest distractor: "Size Provisioned Throughput for batch catalog tagging while interactive chat shares the same on-demand inference profile and throttle alarms stay disabled" — combined workloads on one profile without monitoring recreate the throttling load tests already flagged for Black Friday.'
  },
  'genai-gap66-42-901': {
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html',
    q: 'FinOps noted that nightly Bedrock batch reports resend the same 8,000-token schema description on every line item call. Quality must stay identical while cutting cost. What change addresses the waste?',
    options: [
      'Switch to the largest model so fewer calls are needed regardless of repeated schema token volume and keep the 8,000-token schema in each InvokeModel request body',
      'Enable prompt caching or refactor prompts so the shared schema is a cached static prefix',
      'Shorten prompts by dropping the schema section and parse unstructured batch prose with regular expressions afterward',
      'Stop publishing custom CloudWatch metrics on batch jobs and infer success from S3 output object counts'
    ],
    correct: 1,
    explain:
      'Repeated static prefixes are prime candidates for prompt caching or structural prompt refactors without changing output requirements. Strongest distractor: "Switch to the largest model so fewer calls are needed regardless of repeated schema token volume and keep the 8,000-token schema in each InvokeModel request body" — larger models increase per-token cost and do not remove the 8,000-token schema resent on each line-item InvokeModel call.'
  }
};