# Issue #97 retro — exam date and target score per cert

| Field | Value |
|-------|--------|
| Issue | [#97](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/97) — **OPEN** (`Refs #97` only) |
| PR | [#233](https://github.com/earthboundtrev/cloud_computing_quizzes/pull/233) |
| Branch | `cursor/exam-date-target-97-93d3` |
| **Head SHA** | `441fdf6942decb5c0becdd9eae89c717c48648a5` |
| Cache | **cloudcram-v95** (`sw.js` + `build-meta.js`) |

## Pointer log

| Stage | Status | Notes |
|-------|--------|--------|
| IMPLEMENT | Done | `exams-persist.js`, `exams-ui.js`, hub cards, registry, tests |
| BUGBOT | **Clean** (pass 4) | F5 write-failure + target range |
| TESTS | **Pass** (local) | setItem throw unit + Playwright Save/Exam taken errors |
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
| F5 | `parseTargetPct` + confirmed persist write; `persist()` rejects on blocked/throw; UI error keeps sheet open; range 0–100 in UI, clamp on import |

## CI notes

Await lint on `fdfad09`. Prior **lint green** on `a0fa4d7` — [run #731](https://github.com/earthboundtrev/cloud_computing_quizzes/actions/runs/52803750332/job/163447607808).