# Issue #66 retro — AIP-C01 audit (scoped round)

**Issue:** https://github.com/earthboundtrev/cloud_computing_quizzes/issues/66  
**PR:** https://github.com/earthboundtrev/cloud_computing_quizzes/pull/156  
**Branch:** `cursor/aip-c01-audit-66-d4aa`  
**Scope:** Wrong/off-objective fixes only (not 66a–66e gap-fill).  
**Guide:** [AIP-C01 ai-professional-01](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html)  
**OBJECTIVES_VERIFIED:** 2026-11-28  

## Pointer log

| Stage | Date (UTC) | Model | Outcome |
|-------|------------|-------|---------|
| IMPLEMENT | 2026-11-28 | composer-2.5-fast | Metadata, factual keys, close13 ramp answers |
| BUGBOT | 2026-11-28 | cursor-grok-4.6-high-fast | Findings on close13 keys; fixed in 27a9b93, 132f891 |
| TESTS | 2026-11-28 | — | lint-banks --ci, lint-aws-genai-ramp --ci, objectives weight, check-sw-precache, check-sw-cache-name-bump, check-page-banks, smoke-test-quiz --all |
| ARCHITECT | 2026-11-28 | cursor-grok-4.6-high-fast | Merge-ready after close13 key fixes + build-meta v70 |
| IMPLEMENT (tester) | 2026-11-29 | composer-2.5-fast | PR #156 accuracy fixes per tester-pr156 (e3e2d25 baseline); no cache bump |
| BUGBOT (tester) | 2026-11-29 | cursor-grok-4.6-high-fast | genai-ramp-081 cross-account key; 118/136 stem distinct — clean on fix |
| TESTS (tester) | 2026-11-29 | — | Full CI set + duplicate-stem `--ci` in lint-aws-genai-ramp.js |
| ARCHITECT (tester) | 2026-11-29 | cursor-grok-4.6-high-fast | Merge-ready (tester round) |
| DEPLOY | 2026-11-28 | — | PR #156 merged as 72d93b1; #66 stays open for 66a–66e |

## Change summary (by category)

| Category | Count | Notes |
|----------|------:|-------|
| Objectives metadata | 1 file | Domain titles, source URL (200), verified date |
| Factual key/explain (main) | 3 | genai-main-0003, 0007, 0092 |
| Factual key/explain (ramp) | 6 | genai-ramp-005, 017, 018, 030, 049, 067 |
| Domain retag (balanced) | 2 | genai-main-0006 →1, genai-main-0025 →3 (RAG vs IAM security) |
| close13 wrong keys (ramp 106–159) | 54 | Replaced placeholder IAM/hybrid keys with scenario-matched answers |
| Stale exam ref URL only | ~50 main + 3 scenario | `examguides/gen-ai-developer-professional-01.html` → ai-professional-01 or Bedrock docs |
| Scenario ref fixes | 3 | genai-scenario-0004, 0010, 0011 |
| Cache bump | cloudcram-v70 | sw.js + aws_genai_quiz.html ?v= (unchanged in tester round) |
| Tester PR156 fixes | 22+ items | RAM/cross-account keys 081/110/128/146; guardrails 108/126; rewrites 124–139/158/159; ref hygiene; genai-main-0025 IAM ref; duplicate-stem CI |

## Item log (substantive)

| ID | Was wrong | Fix / justification |
|----|-----------|---------------------|
| (objectives) | D4 title missing “for GenAI Applications”; sentence case; stale redirect URL | Exact guide titles; `OBJECTIVES_SOURCE` ai-professional-01 (HTTP 200); `OBJECTIVES_VERIFIED` 2026-11-28 — Domain 4 task “Optimize GenAI applications…” |
| genai-main-0003 | Key/explain called InvokeModelWithResponseStream “asynchronous” | On-demand sync + streaming vs batch/async — [inference API](https://docs.aws.amazon.com/bedrock/latest/userguide/inference-api.html) |
| genai-main-0006 | RAG KB tagged domain 3 | obj → 1 — Domain 1 vector/RAG tasks |
| genai-main-0007 | Vector store list incomplete/outdated | Include Aurora, OpenSearch, Pinecone, Redis, etc. — [kb-how-data](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-data.html) |
| genai-main-0025 | IAM Bedrock access tagged domain 1 | obj → 3 — Domain 3 security/compliance (paired with 0006) |
| genai-main-0092 | Key claimed multiple guardrails per call | One guardrail per invocation — [guardrails-use](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use.html) |
| genai-ramp-005 | Model evaluation key for RAG golden set | KB retrieve-and-generate evaluation — [knowledge-base-evaluation](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation.html) |
| genai-ramp-017 | Weighted agent alias routing | Single agentVersion per alias — [deploy-agent](https://docs.aws.amazon.com/bedrock/latest/userguide/deploy-agent.html) |
| genai-ramp-018 | Console “enable model access” | IAM/Region/inference profile gates — [model-access](https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html) |
| genai-ramp-030, 049 | Service-side retrieval score threshold | vectorSearchConfiguration fields + client-side score filter — [kb-api-retrieve](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-api-retrieve.html) |
| genai-ramp-067 | Console model enable + IAM pick-2 | IAM + approval/SCP without deprecated console flow — model-access user guide |
| genai-ramp-106–159 | Placeholder keys (IAM + hybrid) for every stem | Keys/options/explanations cloned from validated ramps 001–105 templates per scenario core (ingestion, agents, guardrails, cost, cross-account, streaming, OpenSearch capacity, prompt mgmt, flows, etc.) |
| genai-scenario-0004 | ref pointed at redirect exam guide | Cognito user pools doc |
| genai-scenario-0010 | ref on guardrails for audit | CloudTrail Bedrock logging |
| genai-scenario-0011 | ref on guardrails for IAM | Bedrock security IAM |

Additional main/scenario items: `ref` only updates from redirecting exam guide URL to ai-professional-01 or specific Bedrock pages (no key change).

## Remaining #66 work (out of scope this PR)

- Task-level N.M tags and 20 weighted task entries (66a/66b)
- Padded-stem rewrite + repeated-sentence lint (66c)
- ~100 new questions + key-bias/level targets (66d)
- Topic merge + getProfile migration (66e)
- Bulk domain retag for guardrail/cost items still on domain 5 (needs paired rebalance per ±3% counts)
- Human decision: retire any id that cannot be fixed in place (none retired this round)

## Head SHA (tester fix round)

`02933da689d6ef208c63426090b7b3c8239fdb46` (branch tip after doc-ref hygiene; substantive bank fix in `e25c4fe`)

- **2026-11-29 ref hygiene:** Replaced Bedrock user-guide URLs that 302 to the guide root (trace-events, contextual-grounding-check, quotas, prov-throughput, kb-data-source-sync-ingest, plus PR-touched kb-test-retrieve and inference); curl-checked refs on changed close13 ids.

## Tests

```text
node scripts/lint-banks.js --ci — pass
node scripts/lint-aws-genai-ramp.js --ci — pass (includes per-file duplicate stem fail)
node scripts/test-objectives-weight-lint.js — pass
node scripts/check-sw-precache.js — pass
node scripts/check-sw-cache-name-bump.js — pass
node scripts/check-page-banks.js — pass
node scripts/smoke-test-quiz.js --all — pass (16 tracks)
node scripts/test-lint-banks-window-isolation.js — pass
```