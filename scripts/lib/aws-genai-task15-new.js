'use strict';

/** Issue #66: new task 1.5 (Retrieval mechanisms) items for residual importer. */
module.exports.TASK15_NEW = [
  {
    "id": "genai-gap66-15-001",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "A legal team wants employees to ask natural-language questions against contracts stored in S3 and receive answers grounded in those documents—not model parametric memory. Latency must stay within a standard chat flow. What Bedrock pattern should anchor the design?",
    "options": [
      "Call InvokeModel with the contracts pasted into each user message and skip any retrieval layer",
      "Attach a Knowledge Base with ingested contract chunks and use retrieve-and-generate for grounded answers",
      "Fine-tune a Bedrock custom model on the contract set once and serve answers from that endpoint with retrieval disabled",
      "Store contract text in DynamoDB and let the model recall clauses from training with retrieval disabled"
    ],
    "correct": 1,
    "explain": "RAG with a Bedrock Knowledge Base retrieves relevant chunks at query time and grounds generation, which suits evolving contract corpora without full fine-tunes. Strongest distractor: \"Fine-tune a Bedrock custom model on the contract set once and serve answers from that endpoint with retrieval disabled\" — fine-tunes do not stay current as contracts change and do not cite retrieved passages like a knowledge-base RAG flow."
  },
  {
    "id": "genai-gap66-15-002",
    "obj": "1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html",
    "q": "Your app already calls Converse for chat styling but product wants cited policy snippets from a Knowledge Base before the model answers. P95 latency budget allows one extra Bedrock round trip. Which API split best preserves control over the prompt assembly?",
    "options": [
      "Use Retrieve to fetch passages, then pass them into your existing Converse request as context",
      "Replace Converse with InvokeModel and embed retrieval logic inside the client browser",
      "Call RetrieveAndGenerate and discard citations so downstream code can rebuild the prompt manually",
      "Enable Agent memory and rely on the agent to fetch policies with no explicit retrieve step"
    ],
    "correct": 0,
    "explain": "Retrieve returns ranked chunks with metadata so your orchestration can build the Converse prompt and manage citations explicitly. Strongest distractor: \"Call RetrieveAndGenerate and discard citations so downstream code can rebuild the prompt manually\" — that adds generation you do not want and wastes the latency budget instead of composing Converse yourself from retrieve results."
  },
  {
    "id": "genai-gap66-15-003",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html",
    "q": "A prototype internal FAQ bot needs end-to-end answers with source links in under two engineering sprints. Security approves a single Knowledge Base but not custom orchestration Lambdas yet. What is the FASTEST production-aligned path?",
    "options": [
      "Build a custom vector database, embed manually, and wire InvokeModel with hand-built prompts",
      "Use RetrieveAndGenerate on the Knowledge Base so Bedrock retrieves, generates, and returns citations",
      "Export FAQ HTML to Parameter Store and pass the full export string on each InvokeModel call",
      "Disable chunking during ingestion so each FAQ page stays one vector and retrieval returns the whole site"
    ],
    "correct": 1,
    "explain": "RetrieveAndGenerate combines retrieval, prompt assembly, generation, and citation output in one managed API for straightforward RAG assistants. Strongest distractor: \"Disable chunking during ingestion so each FAQ page stays one vector and retrieval returns the whole site\" — that duplicates Bedrock Knowledge Base ingestion and misses the fastest managed retrieve-and-generate path security already approved."
  },
  {
    "id": "genai-gap66-15-004",
    "obj": "1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "Pharmacists search by exact National Drug Code strings while clinicians also ask symptom-style questions against the same formulary Knowledge Base on OpenSearch Serverless. Recall on SKU lookups is weak with vector-only search. What retrieval setting should you enable?",
    "options": [
      "Turn on hybrid search so keyword and semantic scores combine for each retrieve request",
      "Lower numberOfResults to three so the model sees fewer distractors in each answer",
      "Switch the embedding model to the smallest Titan variant and skip re-ingesting formulary chunks",
      "Disable metadata on chunks so OpenSearch stores vectors and raw text bodies"
    ],
    "correct": 0,
    "explain": "Hybrid search merges lexical matching for exact codes with semantic vectors for natural-language queries on the same index. Strongest distractor: \"Switch the embedding model to the smallest Titan variant and skip re-ingesting formulary chunks\" — a smaller embedding without re-ingestion does not add lexical matching for exact National Drug Codes and leaves stale vectors in the index."
  },
  {
    "id": "genai-gap66-15-005",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "After enabling reranking on a Bedrock Knowledge Base, operators notice better passage ordering but P95 retrieve latency rose forty milliseconds. The chat SLO still passes. What does reranking primarily improve in the RAG path?",
    "options": [
      "It replaces the need for chunking during ingestion so fewer vectors are stored overall",
      "It scores and reorders candidate chunks so the top passages sent to the model are more relevant",
      "It compresses embeddings to half size so OpenSearch queries finish faster at the same recall",
      "It streams generation tokens earlier so users perceive faster answers even if retrieve time is flat"
    ],
    "correct": 1,
    "explain": "Reranking applies a secondary model to reorder retrieved chunks before generation, trading modest latency for relevance. Strongest distractor: \"It streams generation tokens earlier so users perceive faster answers even if retrieve time is flat\" — reranking affects retrieval ordering, not generation streaming or perceived token latency."
  },
  {
    "id": "genai-gap66-15-006",
    "obj": "1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html",
    "q": "A sixty-gigabyte technical manual set lands in S3 for a Bedrock Knowledge Base. Support answers must cite page-accurate spans, but ingestion cost must stay predictable this quarter. Which THREE chunking practices belong in the ingestion design? (Select THREE.)",
    "options": [
      "Tune chunk size and overlap based on labeled retrieve tests on representative support questions",
      "Preserve document structure metadata such as section titles for filtering at query time",
      "Split each file into single-sentence chunks with zero overlap to minimize embedding spend",
      "Use one fixed ten-kilobyte chunk size for PDFs, Word files, and Markdown and skip content-aware breaks",
      "Evaluate semantic or hierarchical chunking options supported by the ingestion pipeline for long chapters"
    ],
    "correct": [
      0,
      1,
      4
    ],
    "explain": "Effective ingestion combines sized chunks tuned on real queries, structural metadata for later filters, and content-aware splitting for long manuals—not arbitrary one-size defaults. Strongest distractor: \"Use one fixed ten-kilobyte chunk size for PDFs, Word files, and Markdown and skip content-aware breaks\" — a single fixed size ignores code fences and section boundaries, breaking SDK samples and page-accurate citations.",
    "type": "multi"
  },
  {
    "id": "genai-gap66-15-007",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html",
    "q": "Compliance requires every customer-facing RAG answer to list document titles users can open in the portal. Your UI already renders citation objects from the API response. Which Bedrock capability supplies those references?",
    "options": [
      "RetrieveAndGenerate citation fields tied to the chunks used when forming the model response",
      "Guardrails contextual grounding checks that replace citations with generic compliance disclaimers",
      "InvokeModel response headers that echo S3 object keys and skip a retrieve step",
      "Agent action group traces that list tool calls instead of knowledge-base source documents"
    ],
    "correct": 0,
    "explain": "RetrieveAndGenerate returns citations pointing at retrieved knowledge-base sources so UIs can show traceable document references. Strongest distractor: \"Guardrails contextual grounding checks that replace citations with generic compliance disclaimers\" — Guardrails validate grounding but do not substitute the citation payload your portal needs from retrieve-and-generate."
  },
  {
    "id": "genai-gap66-15-008",
    "obj": "1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "A global retailer ingested policies per country into one Knowledge Base. Associates in France must not see German pricing addenda even if vectors score highly. Retrieval already works but answers leak cross-border snippets. What should you add to retrieve requests?",
    "options": [
      "Metadata filters on country or locale so only matching policy chunks participate in search",
      "A higher temperature on generation so the model paraphrases away foreign currency mentions in answers",
      "Cross-Region inference profiles so retrieve runs closer to each store and partitions data automatically",
      "Larger numberOfResults so the model sees each locale and chooses the best language itself for the user"
    ],
    "correct": 0,
    "explain": "Metadata filtering restricts the candidate chunk set at retrieval time, enforcing residency of content before generation sees it. Strongest distractor: \"Cross-Region inference profiles so retrieve runs closer to each store and partitions data automatically\" — inference profile Region choice does not scope chunks by country, so foreign pricing addenda can still rank highly at retrieve time."
  },
  {
    "id": "genai-gap66-15-009",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html",
    "q": "Users type short keyword queries like \"PTO rollover\" but your policy Knowledge Base was embedded on long paragraphs. Recall is low until engineers rewrite questions manually. What managed feature helps bridge vague user text and stored chunks?",
    "options": [
      "Query reformulation that expands or rewrites the user query before vector and keyword search run",
      "Disable hybrid search so dense vectors run and keyword matches drop out of results",
      "Set numberOfResults to fifty on each retrieve so at least one chunk reaches the model",
      "Turn off citations in retrieve-and-generate so the model invents fuller answers from parametric memory"
    ],
    "correct": 0,
    "explain": "Query reformulation improves retrieval when user phrasing mismatches chunked policy text by refining the search query automatically. Strongest distractor: \"Turn off citations in retrieve-and-generate so the model invents fuller answers from parametric memory\" — turning off citations encourages ungrounded answers and does not rewrite short keyword queries to match long policy paragraphs."
  },
  {
    "id": "genai-gap66-15-010",
    "obj": "1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html",
    "q": "An ops dashboard shows flat generation latency but rising retrieve time after marketing added ten thousand short FAQ pages. The model context window is only eight thousand tokens. What vectorSearchConfiguration change best balances relevance and cost?",
    "options": [
      "Reduce numberOfResults and add reranking so fewer but better-ranked chunks reach the prompt",
      "Set numberOfResults to two hundred so FAQ pages stay eligible on each customer question during peak traffic",
      "Remove metadata filters so retrieve scans the full corpus width on each query at higher cost",
      "Switch to InvokeModel with pasted FAQ text inline instead of a Knowledge Base retrieval path"
    ],
    "correct": 0,
    "explain": "Tuning top-k with reranking keeps prompts within token limits while preserving precision as corpora grow. Strongest distractor: \"Set numberOfResults to two hundred so FAQ pages stay eligible on each customer question during peak traffic\" — hundreds of chunks exceed the context window and inflate retrieve latency without improving answer quality."
  },
  {
    "id": "genai-gap66-15-011",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "During a retrieve-only integration test, engineers need ranked passages and similarity scores without spending generation tokens. Finance blocked any InvokeModel calls in the test account this week. Which API meets the requirement?",
    "options": [
      "Knowledge Base Retrieve with a text query and chosen numberOfResults against the vector index",
      "RetrieveAndGenerate with max output tokens set to zero while still selecting a foundation model",
      "Bedrock Batch inference on the embedding model to rewrite queries offline before production cutover",
      "Agent InvokeAgent with retrieval disabled so orchestration traces return to the caller"
    ],
    "correct": 0,
    "explain": "The Retrieve API returns passages and scores from the knowledge base without invoking answer generation. Strongest distractor: \"Bedrock Batch inference on the embedding model to rewrite queries offline before production cutover\" — batch embedding jobs are asynchronous and do not return ranked passages and similarity scores for a live retrieve-only integration test."
  },
  {
    "id": "genai-gap66-15-012",
    "obj": "1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "Engineering debates fixed-size chunks versus semantic splits for API reference docs where code blocks must stay intact. Broken samples in retrieved context caused wrong SDK answers last sprint. What ingestion approach best protects code fidelity?",
    "options": [
      "Configure chunking that respects structure—such as markdown or hierarchical boundaries—so code blocks stay whole",
      "Disable overlap and split each document at exactly five hundred characters regardless of syntax",
      "Store code samples in S3 tags while ingesting narrative text so vectors skip executable lines",
      "Ingest the repository as one chunk per file so retrieve returns the full source file"
    ],
    "correct": 0,
    "explain": "Structure-aware chunking keeps logical units like code fences intact, improving retrieval quality for technical references. Strongest distractor: \"Disable overlap and split each document at exactly five hundred characters regardless of syntax\" — blind five-hundred-character splits cut through code blocks and break SDK samples that must stay intact."
  },
  {
    "id": "genai-gap66-15-013",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html",
    "q": "A mortgage assistant must quote retrieved disclosure paragraphs verbatim in answers when regulations demand exact wording. The team already uses RetrieveAndGenerate. Which response handling practice supports auditability?",
    "options": [
      "Surface citation content and retrieved text alongside generated answers so auditors can match sources",
      "Strip citation payloads in the API response to reduce payload size sent to the mobile client",
      "Ask the model to summarize citations in freer language so customers see shorter paragraphs",
      "Turn off retrieval when users request regulated disclosures so answers come from model memory"
    ],
    "correct": 0,
    "explain": "Preserving citations and retrieved passages lets compliance teams verify verbatim regulatory text in RAG outputs. Strongest distractor: \"Turn off retrieval when users request regulated disclosures so answers come from model memory\" — paraphrase breaks verbatim disclosure requirements even when retrieval was correct."
  },
  {
    "id": "genai-gap66-15-014",
    "obj": "1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "A Bedrock Agent routes benefit questions through a Knowledge Base backed by hybrid search on OpenSearch Serverless. HR wants higher precision on open-enrollment week without breaching a fixed retrieve latency SLO. Which THREE tuning levers should the team apply together? (Select THREE.)",
    "options": [
      "Enable reranking on the knowledge base retrieve configuration for the agent action",
      "Add metadata filters for plan year and employee class on retrieve requests during open enrollment",
      "Raise numberOfResults above fifty so the foundation model sees the benefits corpus",
      "Use query reformulation to expand shorthand enrollment questions before hybrid search executes",
      "Disable semantic search and rely on keyword matching for benefits utterances"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "explain": "Precision under latency pressure comes from reranking, scoped metadata filters, and query reformulation—not enormous top-k or keyword-only search. Strongest distractor: \"Raise numberOfResults above fifty so the foundation model sees the benefits corpus\" — huge top-k blows the retrieve SLO and floods the prompt with irrelevant plans.",
    "type": "multi"
  },
  {
    "id": "genai-gap66-15-015",
    "obj": "1.5",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html",
    "q": "Nightly sync ingests updated runbooks into a Knowledge Base. Operators still see stale troubleshooting steps in RAG answers eight hours after editors publish fixes. Ingestion jobs show SUCCESS. What retrieval-side gap is MOST likely?",
    "options": [
      "The application caches retrieve results or prompts and does not issue fresh queries after sync completes",
      "The embedding model rolls back vectors on document change so stale chunks stay in the index",
      "Hybrid search refuses to index documents updated within twenty-four hours of a prior sync job",
      "RetrieveAndGenerate ignores incremental syncs unless operators delete the knowledge base manually"
    ],
    "correct": 0,
    "explain": "Successful ingestion updates vectors, but client-side caching of retrieve output can serve stale passages until caches invalidate. Strongest distractor: \"The embedding model rolls back vectors on document change so stale chunks stay in the index\" — incremental sync updates chunks; the API does not require rebuilding the knowledge base for fresh content."
  },
  {
    "id": "genai-gap66-15-016",
    "obj": "1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html",
    "q": "A multi-tenant SaaS product hosts one Knowledge Base per customer in the same account. Tenant IDs must never appear in another customer’s retrieved passages even under adversarial paraphrase queries. IAM already scopes APIs per tenant. What retrieve control closes the data leak?",
    "options": [
      "Apply a mandatory metadata filter on tenantId for every Retrieve and RetrieveAndGenerate call",
      "Rely on distinct foundation model IDs per tenant so embeddings stay isolated in the vector index",
      "Set temperature to zero on generation so the model cannot blend passages across tenants",
      "Use Guardrails deny topics to block company names that do not match the asking user’s email domain"
    ],
    "correct": 0,
    "explain": "Tenant isolation at retrieval requires enforced metadata filters so vector search never returns another customer’s chunks. Strongest distractor: \"Use Guardrails deny topics to block company names that do not match the asking user’s email domain\" — topic denies run at generation time and do not stop another tenant’s chunks from being retrieved when search lacks a tenantId filter."
  },
  {
    "id": "genai-gap66-15-017",
    "obj": "1.5",
    "level": 5,
    "ref": "https://aws.amazon.com/bedrock/knowledge-bases/",
    "q": "Peak traffic will hit three thousand concurrent retrieve-and-generate sessions on a shared Knowledge Base while finance caps additional OpenSearch Serverless OCUs. Architects must keep P95 retrieve under three hundred milliseconds. Which design tradeoff is MOST sound before launch?",
    "options": [
      "Load-test retrieve with production-like filters, tune top-k and reranking, and validate OCU headroom against peak queries",
      "Remove hybrid search at launch so keyword indices shrink and latency stays flat with no retrieve load measurement",
      "Move chunk text into the user prompt and skip the knowledge base to eliminate vector query time",
      "Schedule retrieve-and-generate during off-peak hours so OpenSearch avoids concurrent load spikes"
    ],
    "correct": 0,
    "explain": "Latency caps under fixed OCU budgets need empirical retrieve load tests with real top-k, rerank, and filter settings—not unmeasured shortcuts. Strongest distractor: \"Remove hybrid search at launch so keyword indices shrink and latency stays flat with no retrieve load measurement\" — dropping hybrid without load data ignores recall regressions and does not prove sub-three-hundred-millisecond P95 at peak concurrency."
  },
  {
    "id": "genai-gap66-15-018",
    "obj": "1.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "Auditors demand evidence that a clinical RAG assistant cannot invent dosing guidance when retrieval misses. Clinicians still need graceful answers if no monograph chunk matches. What combination BEST meets safety and UX?",
    "options": [
      "Use retrieve-and-generate with citations, instruct the model to abstain when scores are weak, and log retrieval gaps for review",
      "Disable retrieval when confidence is low so the model answers from general medical knowledge in the foundation model",
      "Hide citations from clinicians to reduce alarm while the model freely extrapolates beyond retrieved passages",
      "Set numberOfResults to one so the model trusts the returned chunk even when similarity is poor"
    ],
    "correct": 0,
    "explain": "Grounded clinical assistants should cite sources, refuse when retrieval is weak, and record gaps—rather than guessing from parametric knowledge. Strongest distractor: \"Disable retrieval when confidence is low so the model answers from general medical knowledge in the foundation model\" — falling back to ungrounded parametric answers is exactly what auditors prohibit for dosing guidance."
  },
  {
    "id": "genai-gap66-15-019",
    "obj": "1.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html",
    "q": "A bank compares two RAG architectures for policy Q&A: orchestrated Retrieve plus Converse versus single-shot RetrieveAndGenerate. Security wants identical citation behavior, but the Converse path needs custom PII redaction before prompts leave the VPC. Which decision frame is BEST?",
    "options": [
      "Prototype both flows on golden questions, compare latency, citation fidelity, and where redaction hooks can run before generation",
      "Mandate RetrieveAndGenerate because it is one API call and skip redaction review on the orchestrated path",
      "Reject Knowledge Bases and paste policies into Converse until a custom redaction library ships next year",
      "Use RetrieveAndGenerate for production and perform PII redaction on final streamed tokens after generation completes"
    ],
    "correct": 0,
    "explain": "Architecture choice should be evidence-based: golden-set retrieval quality, citation parity, latency, and the earliest safe point to redact context before models see text. Strongest distractor: \"Use RetrieveAndGenerate for production and perform PII redaction on final streamed tokens after generation completes\" — post-generation redaction leaves sensitive policy text inside the model invocation path inside the VPC boundary."
  },
  {
    "id": "genai-gap66-15-020",
    "obj": "1.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "After migrating a Pinecone-backed Knowledge Base to OpenSearch Serverless, recall on part-number queries improved but semantic paraphrase questions regressed. Leadership wants both SKU precision and natural-language coverage within the same monthly spend. What is the BEST next step?",
    "options": [
      "Run labeled A/B retrieve tests tuning hybrid weights, chunk boundaries, and reranking while tracking cost per million queries",
      "Revert to Pinecone immediately and skip comparing hybrid settings because OpenSearch cannot support vectors",
      "Delete semantic vectors and index BM25 keyword fields to cap storage spend regardless of paraphrase quality",
      "Double the embedding dimensions on ingested chunks and skip re-evaluating labeled questions to force higher similarity scores"
    ],
    "correct": 0,
    "explain": "Hybrid retrieval migrations need measured tuning of keyword-vector balance, chunking, and rerankers against labeled sets—not reverting or disabling semantics outright. Strongest distractor: \"Double the embedding dimensions on ingested chunks and skip re-evaluating labeled questions to force higher similarity scores\" — higher dimensions alone do not rebalance hybrid keyword and semantic recall without labeled A/B tests on real questions."
  },
  {
    "id": "genai-gap66-15-021",
    "obj": "1.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html",
    "q": "A global support program must serve Retrieve API results from the closest Region while keeping one logical catalog of articles. EU data cannot be replicated to us-east-1, but US agents need identical retrieval semantics. How should architects structure retrieval?",
    "options": [
      "Deploy Regional Knowledge Bases with synchronized content pipelines and apply the same chunking, hybrid, and filter settings in each Region",
      "Centralize article vectors in us-east-1 and let EU agents call cross-Region retrieve with higher latency budgets",
      "Store support articles in S3 and skip Knowledge Bases so agents download entire buckets per question",
      "Use one global Aurora pgvector cluster with cross-Region read replicas holding article embeddings"
    ],
    "correct": 0,
    "explain": "Residency with consistent semantics means Regional knowledge bases fed by controlled ingestion pipelines sharing configuration—not cross-Region vector copies forbidden by policy. Strongest distractor: \"Centralize article vectors in us-east-1 and let EU agents call cross-Region retrieve with higher latency budgets\" — storing EU article embeddings in us-east-1 violates the residency constraint even if latency is acceptable."
  }
];
