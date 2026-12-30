# Issue #97 retro — exam date and target score per cert

| Field | Value |
|-------|--------|
| Issue | [#97](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/97) — **OPEN** (`Refs #97` only) |
| PR | [#233](https://github.com/earthboundtrev/cloud_computing_quizzes/pull/233) |
| Branch | `cursor/exam-date-target-97-93d3` |
| **Head SHA** | `fdfad09b81032936ff26f027de5f4fb9e1548960` |
| Cache | **cloudcram-v95** (`sw.js` + `build-meta.js`) |

## Pointer log

| Stage | Status | Notes |
|-------|--------|--------|
| IMPLEMENT | Done | `exams-persist.js`, `exams-ui.js`, hub cards, registry, tests |
| BUGBOT | **Clean** (pass 3) | Security F1/F5 fix |
| TESTS | **Pass** (local) | + `parseTargetPct` unit; Playwright Exam taken blank/success |
| ARCHITECT | **Merge-ready** (pass 2) | Re-run after F5 if required |
| DEPLOY | PR [#233](https://github.com/earthboundtrev/cloud_computing_quizzes/pull/233) open | `Refs #97`; security F1/F5 addressed |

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
| F1 | All 17 `*_quiz.html` pins `storage-keys.js?v=8` (was v=7); `exams-ui.js?v=3` on hub |
| F5 | `parseTargetPct` shared by Save / Exam taken; `onExamTaken` only after successful `setExamTarget` |

## CI notes

Await lint on `220989e`. Prior **lint green** on `a0fa4d7` — [run #731](https://github.com/earthboundtrev/cloud_computing_quizzes/actions/runs/52803750332/job/163447607808).