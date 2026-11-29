# Issue #96 retro — exam domain tagging

- **Issue:** https://github.com/earthboundtrev/cloud_computing_quizzes/issues/96 (**OPEN**)
- **Base:** `main` @ `8013fea` (`cloudcram-v73`)
- **Branch:** `cursor/exam-domains-tag-96-c0a6`
- **Mapping report:** `.cursor/pipeline/issue-96-mapping.md`

## Pointer log

| Stage | Status |
|-------|--------|
| IMPLEMENT | topic maps, obj backfill, lint, CI, mapping report, SW v74 |
| BUGBOT | 2026-11-29 — Grok 4.6 High — not clean → fixed overrides, domain-weight fixture, AI-901 heuristic; **re-run pending** |
| TESTS | pending (full suite on push) |
| ARCHITECT | 2026-11-29 — Grok 4.6 High — **merge-ready** (Curriculum Designer review on mapping skew) |
| DEPLOY | PR `Refs #96`; human merge |

## Scope

- `scripts/topic-to-objective.js` — track topic maps + AI-901 heuristics
- `data/obj-overrides.js` — 2 RHCSA overrides keyed `quizId:questionId`
- `scripts/lib/exam-domain.js`, `scripts/apply-issue-96-obj.js`
- `scripts/lint-banks.js` — domainId validation, general share cap, required `obj` in CI
- CI: `test-topic-to-domain-map.js`, `test-domain-weight-sum.js`
- `OBJECTIVES_WEIGHTS_NOT_PUBLISHED` on rhcsa10, rhce, terraform
- Tagged **2585** new `obj` fields across 12 tracks; all tracks **0.00%** general share

## Bugbot runs

| When (UTC) | Model | Clean | Summary |
|------------|-------|-------|---------|
| _(pending)_ | cursor-grok-4.6-high-fast | | |

## Architect

| When (UTC) | Model | Verdict |
|------------|-------|---------|
| _(pending)_ | cursor-grok-4.6-high-fast | |

## TESTS

| Check | Result |
|-------|--------|
| `lint-banks.js --ci` | Pass |
| `test-topic-to-domain-map.js` | Pass |
| `test-domain-weight-sum.js` | Pass |
| `smoke-test-quiz.js --all` | 16/16 |
| Full lint.yml subset (local) | Pass |

## Follow-up PRs

- This branch — data + lint only (#95 UI separate)