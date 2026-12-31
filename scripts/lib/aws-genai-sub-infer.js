'use strict';

const { TASK_TOPICS } = require('./aws-genai-issue-66');
const { taskForSkill } = require('./aws-genai-aip-c01-skills');

/** Keyword → skill within a task (first match wins). */
const SKILL_RULES = [
  ['1.1.1', /\b(architect|design|RAG vs|fine-tun|build vs buy|trade.?off)\b/i],
  ['1.1.2', /\b(proof of concept|POC|feasibility|pilot|side-by-side)\b/i],
  ['1.1.3', /\b(Well-Architected|Generative AI Lens|WA Tool)\b/i],
  ['1.2.1', /\b(select|choose|benchmark|capability|modality).{0,40}model\b/i],
  ['1.2.2', /\b(AppConfig|provider switch|dynamic model|API Gateway routing)\b/i],
  ['1.2.3', /\b(cross-Region inference|circuit breaker|graceful degradation|failover)\b/i],
  ['1.2.4', /\b(custom model|LoRA|adapter|SageMaker Model Registry|fine-tun)\b/i],
  ['1.3.1', /\b(Glue Data Quality|Data Wrangler|validation workflow)\b/i],
  ['1.3.2', /\b(multimodal|Transcribe|multimodal pipeline|audio|image)\b/i],
  ['1.3.3', /\b(Converse messages|JSON format|message structure|inference request format)\b/i],
  ['1.3.4', /\b(normalize|entity extraction|Comprehend|reformat input)\b/i],
  ['1.4.1', /\b(vector database architecture|hierarchical|Neural plugin)\b/i],
  ['1.4.2', /\b(metadata filter|object metadata|authorship|tagging|classification)\b/i],
  ['1.4.3', /\b(sharding|multi-index|hierarchical index)\b/i],
  ['1.4.4', /\b(document management|wiki|knowledge base integration|data source connect)\b/i],
  ['1.4.5', /\b(sync|ingest|incremental update|refresh pipeline|data source sync)\b/i],
  ['1.5.1', /\b(chunk|chunking|segmentation|fixed-size)\b/i],
  ['1.5.2', /\b(embedding|Titan Text Embeddings|vector representation|dimensions)\b/i],
  ['1.5.3', /\b(vector search|pgvector|OpenSearch vector|managed vector store)\b/i],
  ['1.5.4', /\b(hybrid search|rerank|semantic search|keyword)\b/i],
  ['1.5.5', /\b(query expansion|query decomposition|query transform)\b/i],
  ['1.5.6', /\b(function call|MCP|Model Context Protocol|tool.*retriev)\b/i],
  ['1.6.1', /\b(system prompt|role definition|instruction framework)\b/i],
  ['1.6.2', /\b(conversation history|clarification|intent|DynamoDB.*history)\b/i],
  ['1.6.3', /\b(Prompt Management|template repository|approval workflow|parameterized template)\b/i],
  ['1.6.4', /\b(prompt regression|prompt QA|edge case test)\b/i],
  ['1.6.5', /\b(chain-of-thought|structured input|output format|few-shot)\b/i],
  ['1.6.6', /\b(Prompt Flows|sequential prompt|branching)\b/i],
  ['2.1.1', /\b(AgentCore|Strands|Agent Squad|memory|multi-agent)\b/i],
  ['2.1.2', /\b(ReAct|chain-of-thought reasoning|reasoning step)\b/i],
  ['2.1.3', /\b(stopping condition|timeout|circuit breaker|IAM bound)\b/i],
  ['2.1.4', /\b(model ensemble|model coordination|specialized FM)\b/i],
  ['2.1.5', /\b(human review|approval|feedback collection)\b/i],
  ['2.1.6', /\b(action group|tool integration|function definition|Agents Classic)\b/i],
  ['2.1.7', /\b(MCP server|stateless MCP)\b/i],
  ['2.1.6', /\b(Bedrock Agent|Agents Classic|PrepareAgent)\b/i],
  ['2.2.1', /\b(provisioned throughput|Lambda invoke|SageMaker endpoint)\b/i],
  ['2.2.2', /\b(container|GPU|memory requirement|model loading)\b/i],
  ['2.2.3', /\b(model cascad|smaller model|routine quer)\b/i],
  ['2.3.1', /\b(legacy system|event-driven|data sync|loose coupling)\b/i],
  ['2.3.2', /\b(microservice|webhook|EventBridge integrat)\b/i],
  ['2.3.3', /\b(identity federation|cross-account IAM|least privilege)\b/i],
  ['2.3.4', /\b(Outposts|Wavelength|on-premises data)\b/i],
  ['2.3.5', /\b(CodePipeline|CodeBuild|GenAI gateway|CI\/CD)\b/i],
  ['2.4.1', /\b(InvokeModel|Converse API|asynchronous|SQS)\b/i],
  ['2.4.2', /\b(ConverseStream|streaming|WebSocket|server-sent)\b/i],
  ['2.4.3', /\b(exponential backoff|rate limit|fallback|X-Ray)\b/i],
  ['2.4.4', /\b(model routing|content-based routing|specialized FM)\b/i],
  ['2.5.1', /\b(token limit|retry|streaming response|API Gateway)\b/i],
  ['2.5.2', /\b(Amplify|OpenAPI|no-code|Prompt Flows builder)\b/i],
  ['2.5.3', /\b(CRM|Bedrock Data Automation|BDA|document processing)\b/i],
  ['2.5.4', /\b(Amazon Q Developer|code suggestion)\b/i],
  ['2.5.5', /\b(Strands|orchestrat|agent design pattern)\b/i],
  ['2.5.6', /\b(Logs Insights|troubleshoot prompt|error pattern)\b/i],
  ['3.1.1', /\b(input filter|denied topic|harmful input|moderation)\b/i],
  ['3.1.2', /\b(output filter|harmful output|toxicity)\b/i],
  ['3.1.3', /\b(hallucin|grounding|fact-check|JSON Schema|structured output)\b/i],
  ['3.1.4', /\b(defense in depth|pre-filter|post-processing validation)\b/i],
  ['3.1.5', /\b(prompt injection|jailbreak|adversarial)\b/i],
  ['3.2.1', /\b(VPC endpoint|Lake Formation|encrypt|KMS)\b/i],
  ['3.2.2', /\b(PII|Macie|data privacy|retention)\b/i],
  ['3.2.3', /\b(masking|anonymiz)\b/i],
  ['3.3.1', /\b(model card|data lineage|Glue lineage)\b/i],
  ['3.3.2', /\b(data source track|Glue Data Catalog|source attribution)\b/i],
  ['3.3.3', /\b(governance framework|organizational policy)\b/i],
  ['3.3.4', /\b(drift monitoring|misuse|bias drift|token-level redact)\b/i],
  ['3.4.1', /\b(transparency|citation|reasoning trace|agent tracing)\b/i],
  ['3.4.2', /\b(fairness|A\/B test|LLM-as-a-judge)\b/i],
  ['3.4.3', /\b(responsible AI|policy-compliant|compliance check)\b/i],
  ['4.1.1', /\b(token efficiency|context pruning|prompt compression)\b/i],
  ['4.1.2', /\b(tiered model|cost-capability|query complexity)\b/i],
  ['4.1.3', /\b(batching|provisioned throughput optim|auto-scaling)\b/i],
  ['4.1.4', /\b(prompt caching|semantic caching|fingerprint)\b/i],
  ['4.2.1', /\b(P95 latency|latency-cost|pre-comput|streaming UX)\b/i],
  ['4.2.2', /\b(index optim|query preprocessing|hybrid scoring)\b/i],
  ['4.2.3', /\b(throughput|token processing|concurrent invocation)\b/i],
  ['4.2.4', /\b(temperature|top-p|top-k|inference parameter)\b/i],
  ['4.2.5', /\b(capacity planning|utilization monitoring|GenAI traffic)\b/i],
  ['4.2.6', /\b(API call profiling|vector database query optim)\b/i],
  ['4.3.1', /\b(holistic observability|business impact metric)\b/i],
  ['4.3.2', /\b(invocation log|hallucination rate|token usage metric)\b/i],
  ['4.3.3', /\b(dashboard|forensic|audit logging|compliance monitoring)\b/i],
  ['4.3.4', /\b(tool-call observability|multi-agent coordination)\b/i],
  ['4.3.5', /\b(vector store monitor|index optimization routine)\b/i],
  ['4.3.6', /\b(golden dataset|output diff|reasoning path|GenAI failure mode)\b/i],
  ['5.1.1', /\b(relevance metric|factual accuracy|fluency metric)\b/i],
  ['5.1.2', /\b(Model Evaluation|A\/B test|canary|LLM-as-a-judge)\b/i],
  ['5.1.3', /\b(user feedback|rating system|annotation workflow)\b/i],
  ['5.1.4', /\b(regression test|quality gate|continuous evaluation)\b/i],
  ['5.1.5', /\b(RAG evaluation|human feedback collection)\b/i],
  ['5.1.6', /\b(retrieval quality|relevance scoring|retrieval latency measure)\b/i],
  ['5.1.7', /\b(agent evaluation|task completion rate|tool usage effectiveness)\b/i],
  ['5.1.8', /\b(reporting|visualization|stakeholder metric)\b/i],
  ['5.1.9', /\b(deployment validation|synthetic workflow|semantic drift)\b/i],
  ['5.2.1', /\b(context window|truncation|overflow)\b/i],
  ['5.2.2', /\b(API integration issue|InvokeModel error|request validation)\b/i],
  ['5.2.3', /\b(prompt test|version comparison|prompt trouble)\b/i],
  ['5.2.4', /\b(embedding drift|vectorization|retrieval trouble|chunking remed)\b/i],
  ['5.2.5', /\b(prompt maintenance|template test|prompt observability)\b/i]
];

const DEFAULT_SKILL = {
  '1.1': '1.1.1',
  '1.2': '1.2.1',
  '1.3': '1.3.1',
  '1.4': '1.4.1',
  '1.5': '1.5.1',
  '1.6': '1.6.1',
  '2.1': '2.1.6',
  '2.2': '2.2.1',
  '2.3': '2.3.1',
  '2.4': '2.4.1',
  '2.5': '2.5.1',
  '3.1': '3.1.1',
  '3.2': '3.2.1',
  '3.3': '3.3.1',
  '3.4': '3.4.1',
  '4.1': '4.1.1',
  '4.2': '4.2.1',
  '4.3': '4.3.1',
  '5.1': '5.1.1',
  '5.2': '5.2.1'
};

function inferSub(q) {
  if (q.sub && /^\d+\.\d+\.\d+$/.test(String(q.sub))) {
    return q.sub;
  }
  const task = String(q.obj || '');
  const blob = [q.q, q.explain, (q.options || []).join(' '), q.topic].join(' ');
  for (let i = 0; i < SKILL_RULES.length; i++) {
    const sk = SKILL_RULES[i][0];
    if (taskForSkill(sk) !== task) {
      continue;
    }
    if (SKILL_RULES[i][1].test(blob)) {
      return sk;
    }
  }
  return DEFAULT_SKILL[task] || task + '.1';
}

function applySubTags(questions) {
  questions.forEach(function (q) {
    q.sub = inferSub(q);
    const task = String(q.obj || '');
    if (taskForSkill(q.sub) !== task) {
      q.sub = DEFAULT_SKILL[task] || q.sub;
    }
    if (!TASK_TOPICS[task] && q.topic) {
      /* keep topic */
    }
  });
}

module.exports = { inferSub, applySubTags, SKILL_RULES };