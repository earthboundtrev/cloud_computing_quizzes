# Issue #97 retro — exam date and target score per cert

| Field | Value |
|-------|--------|
| Issue | [#97](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/97) — **OPEN** (`Refs #97` only) |
| PR | _(fill after open)_ |
| Branch | `cursor/exam-date-target-97-93d3` |
| **Head SHA** | _(fill after push)_ |
| Cache | **cloudcram-v95** (`sw.js` + `build-meta.js`) |

## Pointer log

| Stage | Status | Notes |
|-------|--------|--------|
| IMPLEMENT | Done | `exams-persist.js`, `exams-ui.js`, hub cards, registry, tests |
| BUGBOT | Pending | Separate agent on PR diff |
| TESTS | **Pass** (local) | `test-exams-v1`, stress, precache, broadcast #90, lifecycle |
| ARCHITECT | Pending | After BUGBOT clean |
| DEPLOY | PR open | No merge without human sign-off |

## Scope

- Key `cloudcram_exams_v1` — per-quiz `{ date, targetPct, setAt }`; clear uses `{ cleared, setAt }` tombstone
- Builds on readiness v2 (`readiness-persist.js` / keyed-record pattern from #100)
- `post-exam.js` stub hooks #102 when user marks a past date as taken
- Hub: quiet “Set exam date” link; sheet at 360px; `textContent` only in new modules

## Bugbot runs

| When (UTC) | Model | Head | Clean | Summary |
|------------|-------|------|-------|---------|
| 2026-12-30 | — | — | — | _(pending)_ |

## Architect runs

| When (UTC) | Model | Head | Verdict |
|------------|-------|------|---------|
| 2026-12-30 | — | — | — | _(pending)_ |

## CI notes

_(fill check URL + result on head SHA after push)_