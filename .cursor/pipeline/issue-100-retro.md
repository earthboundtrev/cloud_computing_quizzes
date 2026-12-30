# Issue #100 retro — readiness v2 card, storage, examRuns

| Field | Value |
|-------|--------|
| Issue | [#100](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/100) — **OPEN** (`Refs #100` only) |
| PR | [#226](https://github.com/earthboundtrev/cloud_computing_quizzes/pull/226) |
| Branch | `cursor/readiness-v2-ui-storage-100-330c` |
| **Final head SHA** | use `git rev-parse HEAD` after pull |
| Cache | **cloudcram-v94** (single bump v93→v94; layout fixes use `?v=` only) |

## Pointer log

| Stage | Status | Notes |
|-------|--------|--------|
| IMPLEMENT | Done | Readiness UI/persist, examRuns, snapshots, SW precache |
| BUGBOT | **Clean** (post badge-test fix) | See Bugbot runs |
| TESTS | **Pass** | readiness v2, stress, Playwright #214 + badges-73 (20× local) |
| ARCHITECT | **Merge-ready** (post badge-test fix) | See Architect runs |
| DEPLOY | PR open | Human merge; `Refs #100` |

## Bugbot runs

| When (UTC) | Model | Head | Clean | Summary |
|------------|-------|------|-------|---------|
| 2026-12-27 | grok-4.6 high | `3ab9693` | No | Host swallowed by narrow `details` wrap |
| 2026-12-27 | grok-4.6 high | `c89ebeb` | **Yes** | Keep node + re-ensure after wrap |
| 2026-12-30 | grok-4.6 high | (badge fix) | **Yes** | `playwright-badges-73` init-script seed |

## Architect runs

| When (UTC) | Model | Head | Verdict |
|------------|-------|------|---------|
| 2026-12-27 | grok-4.6 high | `3ab9693` | Merge-ready **N** — host not in keep set |
| 2026-12-27 | grok-4.6 high | `c89ebeb` | **MERGE_READY** — #214 wide order + narrow card visible |
| 2026-12-30 | grok-4.6 high | (badge fix) | **MERGE_READY** — test-only CI flake fix |

## Layout fix (#214 / #100)

- `ensureStartCardHost` before `rememberNarrowStartOriginalOrder`; direct child before mode/`details`
- `noteReadinessHostInNarrowLayout` patches stored order if host inserted late
- `getNarrowStartKeepNodes` keeps `#readiness-card-host` outside collapsed accordion

## Pins (layout commits)

- `quiz-engine.js?v=41` — 17 quiz pages
- `readiness-ui.js?v=3`
- No additional `CACHE_NAME` bump after v94

## CI notes

At **`b643353`**, **push** lint [160963692296](https://github.com/earthboundtrev/cloud_computing_quizzes/actions/runs/52057823724/job/160963692296) failed on Playwright badges (#73) toast timeout; **pull_request** lint [160963645718](https://github.com/earthboundtrev/cloud_computing_quizzes/actions/runs/52057827891/job/160963645718) on that SHA **passed** (intermittent).

At **`87d4788`**, **pull_request** lint [161473512320](https://github.com/earthboundtrev/cloud_computing_quizzes/actions/runs/52216900919/job/161473512320) failed on the same badge step; push lint skipped (docs-only).

**Root cause (test race):** first `index.html` load with empty storage ran `runBackfill` (`backfillDone:true` in memory); reload-after-seed allowed `mergeBadges` to OR `backfillDone` from pagehide flush, clearing the seeded `backfillDone:false`. Heavier hub init on this branch made the race more likely in CI.

**Fix (scripts only, no CACHE bump):** `scripts/playwright-badges-73.mjs` seeds `cloudcram_game_v1` in `addInitScript` before any app script (sessionStorage one-shot), single `goto` without post-seed reload; prints `cloudcram_game_v1.badges` on toast timeout. Product code unchanged.