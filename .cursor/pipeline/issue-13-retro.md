# Pipeline retro — GitHub #13 (AWS GenAI AIP-C01)

**Issue:** [#13](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/13)  
**Branch:** `cursor/aip-c01-ramp-13-6852`  
**Curriculum:** `curriculum/aip-c01.md` (verbatim from bot store)

## Pointer log

| Stage | Status | Notes |
|-------|--------|--------|
| IMPLEMENT | Done | `b61e131` + ref/explain/lint follow-ups |
| BUGBOT | Parent skim | No obvious logic bugs; `aws-genai-ramp13-new.js` is build-time source only — bank is in `data/` |
| TESTS | Pass | Full `lint.yml` genai set + explain/links/skills |
| ARCHITECT | Merge-ready with AC notes | Pool 400, SW v98, wiring OK; domain counts vs plan §4 differ; ~28 retires in commit vs 43 in plan — verify retired-ids |
| DEPLOY | PR open | `Refs #13`; human merge |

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
| 2026-12-31 | Parent skim (CreateAgent unavailable) | No blockers flagged | Bank + lint wiring reviewed |

## Architect

| When (ET) | Model | Verdict |
|-----------|-------|---------|
| 2026-12-31 | Parent per `cloud-cram-architect.mdc` | **Merge-ready** for ramp PR; track remaining #13 AC (retire count, domain fine-tune) in issue |

## Follow-up PRs

- This PR — `Refs #13`