# Issue #97 retro — exam date and target score per cert

| Field | Value |
|-------|--------|
| Issue | [#97](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/97) — **OPEN** (`Refs #97` only) |
| PR | [#233](https://github.com/earthboundtrev/cloud_computing_quizzes/pull/233) |
| Branch | `cursor/exam-date-target-97-93d3` |
| **Head SHA** | `8c37f73ea7d0cbf58d6b70df6233b241ca276a04` |
| Cache | **cloudcram-v95** (`sw.js` + `build-meta.js`) |

## Pointer log

| Stage | Status | Notes |
|-------|--------|--------|
| IMPLEMENT | Done | `exams-persist.js`, `exams-ui.js`, hub cards, registry, tests |
| BUGBOT | **Clean** (pass 5) | broadcast-after-write + runLocked reject |
| TESTS | **Pass** (local) | Playwright error wait 10/10; peer patch + no-locks unit |
| ARCHITECT | **Merge-ready** (pass 2) | Re-run after write-path fix |
| DEPLOY | PR [#233](https://github.com/earthboundtrev/cloud_computing_quizzes/pull/233) open | `Refs #97`; Tester F5 follow-up |

## Scope

- Key `cloudcram_exams_v1` — per-quiz `{ date, targetPct, setAt }`; clear uses `{ cleared, setAt }` tombstone
- Builds on readiness v2 (`readiness-persist.js` / keyed-record pattern from #100)
- `post-exam.js` stub hooks #102 when user marks a past date as taken
- Hub: quiet “Set exam date” link; sheet at 360px; `textContent` only in new modules

## Bugbot runs

| When (UTC) | Model | Head | Clean | Summary |
|------------|-------|------|-------|---------|
| 2026-12-30 | grok-4.6 high | `7be3d17` | No | Same-day `setAt` tie lost edits / tombstone revival |
| 2026-12-30 | grok-4.6 high | `9a90c57` | **Yes** | After tie-break + stress teardown |

## Architect runs

| When (UTC) | Model | Head | Verdict |
|------------|-------|------|---------|
| 2026-12-30 | grok-4.6 high | `832f631` | Merge-ready **N** — stress script hung CI |
| 2026-12-30 | grok-4.6 high | `9a90c57` | **MERGE_READY** |

## Security review (PR head)

| Finding | Fix |
|---------|-----|
| F1 | All 17 `*_quiz.html` pins `storage-keys.js?v=8`; hub `exams-persist.js` / `exams-ui.js` version pins |
| F5 | Write confirms before `publishPatch`; `runLocked` sync throw → rejected promise; Playwright waits on error text |

## CI notes

Await lint on `fdfad09`. Prior **lint green** on `a0fa4d7` — [run #731](https://github.com/earthboundtrev/cloud_computing_quizzes/actions/runs/52803750332/job/163447607808).