# Issue #96 retro — exam domain tagging

- **Issue:** https://github.com/earthboundtrev/cloud_computing_quizzes/issues/96 (**OPEN**)
- **Base:** `main` @ `8013fea` (`cloudcram-v73`)
- **Branch:** `cursor/exam-domains-tag-96-c0a6`
- **PR:** [#167](https://github.com/earthboundtrev/cloud_computing_quizzes/pull/167)
- **Mapping report:** `.cursor/pipeline/issue-96-mapping.md`

## Pointer log

| Stage | Status |
|-------|--------|
| IMPLEMENT | 13-track tag + lint; deferred ai901/gcp_ace/oci reverted |
| BUGBOT | Round 2 — Grok 4.6 High — **clean** (deferred-track delta) |
| TESTS | Round 2 local pass |
| ARCHITECT | Round 2 — Grok 4.6 High — **merge-ready** (13-track scope) |
| DEPLOY | PR `Refs #96`; human merge |

## Curriculum Designer (2026-11-29)

- **Approved (13 tracks):** all in-scope banks except the three below; includes `rhcsa10-0014` → `9.2`.
- **Deferred (follow-up issue):** `ai901` (AI-901 blueprint), `gcp_ace` (4-section guide), `oci` (domain 1 / fallback skew).
- PR #167 reverts `obj` on those three bank files to `8013fea` and excludes them from domain-map CI via `DOMAIN_MAP_DEFERRED_TRACKS`.

## Scope (this PR)

- **In scope:** 13 tracks with `obj` + domain lint, overrides, mapping report with fallback-bucket counts, `cloudcram-v74`.
- **Out of scope:** `ai901`, `gcp_ace`, `oci` bank tags (deferred).

## Bugbot runs

| When (UTC) | Model | Clean | Summary |
|------------|-------|-------|---------|
| 2026-11-29 | cursor-grok-4.6-high-fast | Yes (post-fix) | Overrides, fixtures, AI-901 heuristic |
| 2026-11-29 round 2 | cursor-grok-4.6-high-fast | **Yes** | Deferred tracks reverted + CI exclude |

## Architect

| When (UTC) | Model | Verdict |
|------------|-------|---------|
| 2026-11-29 | cursor-grok-4.6-high-fast | Merge-ready (13-track scope) |
| 2026-11-29 round 2 | cursor-grok-4.6-high-fast | _(pending)_ |

## TESTS (round 2 local)

| Check | Result |
|-------|--------|
| `lint-banks.js --ci` | Pass |
| `test-topic-to-domain-map.js` | Pass (deferred tracks excluded) |
| `test-domain-weight-sum.js` | Pass |
| `smoke-test-quiz.js --all` | 16/16 |

## Follow-up

- New issue: retag `ai901`, `gcp_ace`, `oci` with correct exam blueprints
- #95 UI (separate)