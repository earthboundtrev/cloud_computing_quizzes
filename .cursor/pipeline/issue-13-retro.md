# Pipeline retro — GitHub #13 (AWS GenAI AIP-C01)

**Issue:** [#13](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/13)  
**Merged PR:** [#240](https://github.com/earthboundtrev/cloud_computing_quizzes/pull/240) (`f5d9c78` → `52710b7`, 2027-01-02)  
**Curriculum:** `curriculum/aip-c01.md` (verbatim from bot store)

## Pointer log

| Stage | Status | Notes |
|-------|--------|--------|
| IMPLEMENT | Done | Ramp bank 400, wiring, CD passes 5–7, cache **cloudcram-v101** |
| BUGBOT | Post-merge review | `8f0c9ed..52710b7`; **not clean** — see runs table (blocker: `genai-main-0125` obj/sub) |
| TESTS | Pass | Full `lint.yml` genai set + explain/links/skills on merge head |
| ARCHITECT | Merge-ready with follow-ups | Pool 400, SW v101, wiring OK; retire map measured (§ below); domain split 130/102/78/47/43 |
| DEPLOY | **Merged** | PR #240 at `f5d9c78`, merge `52710b7`, 2027-01-02. Tester post-merge retest **PASSED** ([`reviews/tester-13-retest-52710b7.md`](../../reviews/tester-13-retest-52710b7.md)). |

## Commands (TESTS)

```bash
node scripts/lint-banks.js --ci
node scripts/lint-aws-genai-ramp.js --ci
node scripts/lint-aws-genai-explain.js
node scripts/lint-aws-genai-links.js --ci
node scripts/lint-aws-genai-bank-pollution.js --ci
node scripts/lint-aws-genai-refs.js --ci
node scripts/test-aws-genai-skills.js
node scripts/test-aws-genai-objectives.js
node scripts/test-aws-genai-retired-srs.js
node scripts/check-sw-precache.js
node scripts/check-page-banks.js
node scripts/check-sw-cache-name-bump.js
```

## Bugbot runs

| When (ET) | Model | Clean | Summary |
|-----------|-------|-------|---------|
| 2026-12-31 | Parent skim (CreateAgent unavailable) | — | **Superseded** by 2027-01-02 post-merge run |
| 2027-01-02 | `grok-4.6` (high, fast) via CreateAgent | **No** | Merged head `52710b7`: lints/retire/SW pass. **Blocker:** `genai-main-0125` — `obj` `1.5` vs `sub` `4.3.6` / monitoring stem / readiness Domain 1 skew. Non-blocking: `ramp-052` topic, `gap66-14-013` topic, `ramp-160` explain quote vs reason |

## Architect

| When (ET) | Model | Verdict |
|-----------|-------|---------|
| 2026-12-31 | Parent per `cloud-cram-architect.mdc` | **Merge-ready** for ramp PR (pre-merge) |
| 2027-01-02 | Measured on `52710b7` | **`retired-ids.json`** grew **54 → 105** entries (**51** added). Every retire id listed in `curriculum/aip-c01.md` §5.1 is retired. **Domain counts** **130 / 102 / 78 / 47 / 43** of **400** (**32.5 / 25.5 / 19.5 / 11.8 / 10.8%** vs official weights **31 / 26 / 20 / 12 / 11**). Bugbot blocker `main-0125` is obj/sub hygiene, not pool size |

## Follow-up PRs / issues

- [#241](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/241) — Refs #13
- [#242](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/242) — Refs #13
- [#243](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/243) — Refs #13
- [#244](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/244) — Refs #13
- [#245](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/245) — Refs #13
- [#246](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/246) — Refs #13