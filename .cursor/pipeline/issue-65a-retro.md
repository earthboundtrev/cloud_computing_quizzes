# Issue #65a retro — AWS AIF-C01 track shell + D1/D2 seed

- **Issue:** https://github.com/earthboundtrev/cloud_computing_quizzes/issues/65 (increment **65a** only; issue stays **OPEN**)
- **Branch:** `cursor/aws-aif-65a-5082`
- **PR:** https://github.com/earthboundtrev/cloud_computing_quizzes/pull/199
- **Final code head:** `787e1ca` (question bank + lints; unchanged after doc-only commits)
- **Branch tip:** `6e4ac99` (docs-only; sub-map regen + retro CI)
- **Sub map:** `.cursor/pipeline/issue-65a-sub-map.md`

## Pointer log

| Stage | When | Notes |
|-------|------|--------|
| IMPLEMENT | 2026-12-05 | 1.1.b, curriculum near-misses, Tester retags, MCP/provisioned refs |
| BUGBOT | 2026-12-05 | **Clean** on `787e1ca` (MCP ref → AgentCore runtime-mcp) |
| TESTS | 2026-12-05 | Local `lint-aws-aif --ci --phase 65a` on tip |
| ARCHITECT | 2026-12-05 | **Merge-ready Y** on `f31bafb` |
| DEPLOY | pending | PR #199; **no merge** |

## Bugbot runs

| Run | Model | SHA | Result |
|-----|--------|-----|--------|
| Final bank quality | `cursor-grok-4.6-high-fast` | `431f9c2` | Clean |
| Curriculum round | `cursor-grok-4.6-high-fast` | `e225e4d` | Clean |
| Retag round | `cursor-grok-4.6-high-fast` | `f31bafb` | Not clean — 0078 MCP userguide slug 302 |
| **Final** | `cursor-grok-4.6-high-fast` | **`787e1ca`** | **Clean** |

## Architect runs

| Run | Model | SHA | Verdict |
|-----|--------|-----|---------|
| **Latest** | `cursor-grok-4.6-high-fast` | `787e1ca` / `f31bafb` | **Merge-ready Y** |

## CI (branch tip `6e4ac99`; bank unchanged @ `787e1ca`)

- **lint @ `abe0428`:** https://github.com/earthboundtrev/cloud_computing_quizzes/actions/runs/47559850732 — **success**
- **gitleaks @ `abe0428`:** https://github.com/earthboundtrev/cloud_computing_quizzes/actions/runs/47559850825 — **success**
- **lint @ `6e4ac99`:** https://github.com/earthboundtrev/cloud_computing_quizzes/actions/runs/47561327572 — **success**
- **gitleaks @ `6e4ac99`:** https://github.com/earthboundtrev/cloud_computing_quizzes/actions/runs/47561327526 — **success**

## Lint stats (phase 65a)

- longest-key single: **≤18.6%** (max 35%)
- shortest-key single: **34.3%** (max 35%)
- longest-key multi: **10.0%** (max 40%)

## Tester retags (@ `f31bafb`)

| ID | sub | Rationale |
|----|-----|-----------|
| 0001 | 1.1.a | AI vs rules = basic term |
| 0003 | 1.1.b | AI/ML/dl/GenAI/agentic scope |
| 0036 | 1.3.e | Versioned training artifacts = MLOps |
| 0044 | 2.1.a | Multimodal = foundational GenAI |
| 0056 | 2.2.b | Unmanaged GenAI limits |
| 0060 | 2.3.b | Managed Bedrock layer advantage (keeps 2.3.b ≥1 after 0079 move) |
| 0079 | 2.3.a | Bedrock service classification |
| 0057 ref | `prov-throughput.html` | Provisioned throughput |
| 0078 ref | AgentCore `runtime-mcp.html` | MCP (canonical; userguide slug 302s) |