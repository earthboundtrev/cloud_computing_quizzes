# Issue #100 retro — readiness v2 card, storage, examRuns

| Field | Value |
|-------|--------|
| Issue | [#100](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/100) — **OPEN** (`Refs #100` only) |
| PR | [#226](https://github.com/earthboundtrev/cloud_computing_quizzes/pull/226) |
| Branch | `cursor/readiness-v2-ui-storage-100-330c` |
| **Final head SHA** | `c89ebeb` (use `git rev-parse HEAD` after pull) |
| Cache | **cloudcram-v94** (single bump v93→v94; layout fixes use `?v=` only) |

## Pointer log

| Stage | Status | Notes |
|-------|--------|--------|
| IMPLEMENT | Done | Readiness UI/persist, examRuns, snapshots, SW precache |
| BUGBOT | **Clean** @ `c89ebeb` | Round 2 after keep-node + wide-order fixes |
| TESTS | **Pass** @ `c89ebeb` | readiness v2, stress, Playwright #214, CI-equivalent lints |
| ARCHITECT | **Merge-ready** @ `c89ebeb` | Post–round-2 layout fix |
| DEPLOY | PR open | Human merge; `Refs #100` |

## Bugbot runs

| When (UTC) | Model | Head | Clean | Summary |
|------------|-------|------|-------|---------|
| 2026-12-27 | grok-4.6 high | `3ab9693` | No | Host swallowed by narrow `details` wrap |
| 2026-12-27 | grok-4.6 high | `c89ebeb` | **Yes** | Keep node + re-ensure after wrap |

## Architect runs

| When (UTC) | Model | Head | Verdict |
|------------|-------|------|---------|
| 2026-12-27 | grok-4.6 high | `3ab9693` | Merge-ready **N** — host not in keep set |
| 2026-12-27 | grok-4.6 high | `c89ebeb` | **MERGE_READY** — #214 wide order + narrow card visible |

## Layout fix (#214 / #100)

- `ensureStartCardHost` before `rememberNarrowStartOriginalOrder`; direct child before mode/`details`
- `noteReadinessHostInNarrowLayout` patches stored order if host inserted late
- `getNarrowStartKeepNodes` keeps `#readiness-card-host` outside collapsed accordion

## Pins (layout commits)

- `quiz-engine.js?v=41` — 17 quiz pages
- `readiness-ui.js?v=3`
- No additional `CACHE_NAME` bump after v94

## CI notes

At **`b643353`**, the **push** lint job [160963692296](https://github.com/earthboundtrev/cloud_computing_quizzes/actions/runs/52057823724/job/160963692296) failed on a **flake**: Playwright learning badges (#73) `locator.waitFor` timeout (8s) waiting for `#badge-quiet-toast` at `scripts/playwright-badges-73.mjs:71`. The **pull_request** lint job [160963645718](https://github.com/earthboundtrev/cloud_computing_quizzes/actions/runs/52057827891/job/160963645718) on the same SHA **succeeded**. Local and Tester reruns of the badge script passed (5/5); not treated as a product bug. This retro-only follow-up commit reruns **pull_request** lint only (docs-only push skips push lint per workflow).