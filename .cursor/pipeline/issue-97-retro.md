# Issue #97 retro — exam date and target score per cert

| Field | Value |
|-------|--------|
| Issue | [#97](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/97) — **OPEN** (`Refs #97` only) |
| PR | [#233](https://github.com/earthboundtrev/cloud_computing_quizzes/pull/233) |
| Branch | `cursor/exam-date-target-97-93d3` |
| **Head SHA** | `9a90c573062550e34e4242bcffb79aec591f208c` |
| Cache | **cloudcram-v95** (`sw.js` + `build-meta.js`) |

## Pointer log

| Stage | Status | Notes |
|-------|--------|--------|
| IMPLEMENT | Done | `exams-persist.js`, `exams-ui.js`, hub cards, registry, tests |
| BUGBOT | **Clean** (pass 2) | Tie-break + stress exit fixes in `832f631` / `9a90c57` |
| TESTS | **Pass** (local) | `test-exams-v1`, stress (exits 0), precache, broadcast #90, lifecycle |
| ARCHITECT | **Merge-ready** (pass 2) | `9a90c57` |
| DEPLOY | PR [#233](https://github.com/earthboundtrev/cloud_computing_quizzes/pull/233) open | `Refs #97`; human merge only |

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

## CI notes

See GitHub Actions on head `9a90c573062550e34e4242bcffb79aec591f208c` (PR #233).