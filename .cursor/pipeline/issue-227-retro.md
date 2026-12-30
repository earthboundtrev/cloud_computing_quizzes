# Issue #227 retro — playwright-badges-73 CI toast flake

| Field | Value |
|-------|--------|
| Issue | [#227](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/227) — **OPEN** (`Refs #227` only) |
| PR | [#226](https://github.com/earthboundtrev/cloud_computing_quizzes/pull/226) (with #100) |
| Branch | `cursor/readiness-v2-ui-storage-100-330c` |

## Pointer log

| Stage | Status | Notes |
|-------|--------|--------|
| IMPLEMENT | Done | Pre-seed + backfillDone gate + toast attached/visible |
| BUGBOT | **Clean** | `grok-4.6` high — init-script seed + deterministic wait |
| TESTS | **Pass** | 20× `playwright-badges-73.mjs` + core lint scripts |
| ARCHITECT | **Merge-ready** | `grok-4.6` high — test-only, no blockers |
| DEPLOY | PR open | `Refs #100` + `Refs #227`; human merge |

## Root cause

`index.html` first load with empty storage ran `runBackfill` (`backfillDone:true` in memory). The test then seeded `backfillDone:false` and `reload`ed. `pagehide` → `flushPendingGameWrites` → `mergeBadges` OR'd `backfillDone`, so the seeded state was lost and no backfill toast queued. Heavier hub init on #100 made the race more likely on slow CI.

## Fix (scripts only)

- `addInitScript` seeds `cloudcram_game_v1` before app scripts (sessionStorage one-shot).
- Single `goto` (no reload-after-seed).
- Wait for `CloudCramGame.loadState().badges.backfillDone === true`, then `#badge-quiet-toast` **attached** then **visible** within **8000ms** total.
- Diagnostics dump `cloudcram_game_v1.badges` on failure.
- No product / `CACHE_NAME` change.

## Pull_request lint — 3 consecutive greens (#227 AC)

**Criterion met:** three confirmed successful `lint` jobs on the SHAs below (row 1 PR `pull_request`; rows 2–3 `main` push after merges).

| # | Head SHA | Job | Result |
|---|----------|-----|--------|
| 1 | `7f94752d94758415d3faaa814120b6c7761d7ee9` (PR #226) | [163386746744](https://github.com/earthboundtrev/cloud_computing_quizzes/actions/runs/52785994793/job/163386746744) | **success** (same-SHA push lint [163386960152](https://github.com/earthboundtrev/cloud_computing_quizzes/actions/runs/52785994793/job/163386960152) also passed) |
| 2 | `adbb123f7e0138c4b4e50254686ab9917946bb2f` (`main`, merge #226) | [163402914829](https://github.com/earthboundtrev/cloud_computing_quizzes/actions/runs/52790713435/job/163402914829) | **success** |
| 3 | `ea8b400ee8953c75bba36d7cf4df7a5980c26d60` (`main`, merge #233) | [163500493256](https://github.com/earthboundtrev/cloud_computing_quizzes/actions/runs/52819255430/job/163500493256) | **success** |

## Bugbot runs

| When (UTC) | Model | Head | Clean | Summary |
|------------|-------|------|-------|---------|
| 2026-12-30 | grok-4.6 high | (see commit) | TBD | #227 deterministic wait |

## Architect runs

| When (UTC) | Model | Head | Verdict |
|------------|-------|------|---------|
| 2026-12-30 | grok-4.6 high | (see commit) | TBD |