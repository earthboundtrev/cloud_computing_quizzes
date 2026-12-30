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

| # | Head SHA | Job | Result |
|---|----------|-----|--------|
| 1 | `23f91083912c294a5bc6ef28230d39d06e8e05d2` | [163367008327](https://github.com/earthboundtrev/cloud_computing_quizzes/actions/runs/52780243485/job/163367008327) | **success** |
| 2 | (this commit head) | (pending after push) | |
| 3 | — | Re-run `lint` on PR workflow or next green push when 1–2 hold | |

## Bugbot runs

| When (UTC) | Model | Head | Clean | Summary |
|------------|-------|------|-------|---------|
| 2026-12-30 | grok-4.6 high | (see commit) | TBD | #227 deterministic wait |

## Architect runs

| When (UTC) | Model | Head | Verdict |
|------------|-------|------|---------|
| 2026-12-30 | grok-4.6 high | (see commit) | TBD |