# Issue #101 retro — phase-scaled daily plan split per domain

| Field | Value |
|-------|--------|
| Issue | [#101](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/101) — **OPEN** (`Refs #101` only) |
| PR | [#237](https://github.com/earthboundtrev/cloud_computing_quizzes/pull/237) |
| Branch | `cursor/daily-plan-phase-101-053d` |
| **Head SHA** | `5d3f5a1c2cad29c0768a99dbbc280cad620a086e` |
| Cache | **cloudcram-v97** (`sw.js` + `build-meta.js`) |

## Pointer log

| Stage | Status | Notes |
|-------|--------|--------|
| IMPLEMENT | Done (R4) | Daily-plan track on all quiz pages; quota met on cert answers |
| BUGBOT | Pending R4 | After push on R4 head |
| TESTS | Pass (local R4) | Playwright quiz-only + push→sprint (UTC & NY); prior suites green |
| ARCHITECT | Pending R4 | No CACHE bump; `daily-plan-track.js?v=4` on 17 quizzes + index |
| DEPLOY | PR [#237](https://github.com/earthboundtrev/cloud_computing_quizzes/pull/237) open | `Refs #101`; do not merge until human sign-off |

## Scope

- Phase-scaled daily plan per domain (Build/Push/Sprint/Taper/exam day)
- Streak uses picker floor; plan bar uses phase total (#86 tomorrow rule for total bumps)
- `quotaLog` in `cloudcram_readiness_v1`, 120-day prune
- Hub UI: caption + domain chips; `?mode=plan` launch

## PR #237 review round 1 (addressed)

| Item | Fix |
|------|-----|
| Playwright TZ | Auckland clock uses `2026-08-01T10:00:00+12:00` |
| F1 merge prune | `pruneState` after `mergeStorageEvent`; skip identical `setItem` |
| F5 quota broadcast | Publish only after verified `persist` (#97 pattern) |
| F3 poison keys | Reject `__proto__` / `prototype` / `constructor` on snap.D |
| F4 plan session | Validate shape + 16KB cap; clear after quiz start + delete broadcast |

Deferred: F2 integer bounds, F6 queue caps, F7 upgrade window (follow-up issue).

## PR #237 review round 3 (Tester regressions vs `db61f9a`)

| Regression | Fix |
|------------|-----|
| Quota row only on plan Start | `lockQuotaForPlan` on hub `refresh({ lockQuota })` + async `onProgress` chain; hub `readExamsState(..., nowMs)` |
| Hub tabs stale after cert answers | `loadStateMergedPeer` + broadcast `game-answer` → `notifyUiFromStorage`; plan UI on `onUiRefresh`; defer game **heal** persist to `visibilitychange` (render stays write-free) |
| Min-1 only when `total < domains` | Give 1 to each gap domain first (weak-first when tight), then deficit largest-remainder |

**Split assertions (mastery 0):** AIF Push 15 → `3,3,4,3,2`; Sprint 25 → `5,6,6,4,4`; OCI total 4 → four domains `1,1,1,1` or weakest four when >4 gaps; equal 10-domain sorted → 15: five `2`s + five `1`s; 25: five `3`s + five `2`s.

**Playwright 3-tab (UTC + NY):** idle `maxLsAfterSettle=0`, `maxRenderDelta=0`, `lsWritesAtSettle=4,4,4`; after 3 cert answers in another tab, hubs show `Start 12 questions` within 2s, post-cross `crossMaxLs=0`, `crossMaxRender=1`.

## PR #237 review round 4 (quiz pages missing plan track)

| Root cause | Fix |
|------------|-----|
| Only `index.html` loaded `daily-plan-engine` / `hub` / `track` | All 17 `*_quiz.html` load `exams-persist` + engine + hub + `daily-plan-track.js` before `gamification.js` |
| `lockQuota` / `met` lived in UI-only path | `lockQuotaForPlan` + `maybeMarkQuotaMet` in `daily-plan-track.js`; hub UI delegates; `onProgress` after every answer |
| Hub missed met after quiz-only day | Hub `refresh` runs `maybeMarkQuotaMet` (met flip only); `lockQuota` only on open / visibility |

**Playwright (UTC + America/New_York):** quiz-only 15 cert answers → fresh hub `{total:15, met:true}`; push hub lock → sprint exam → 26 quiz answers → `{total:15, met:true}`.

## Bugbot runs

| When (UTC) | Model | Head | Clean | Summary |
|------------|-------|------|-------|---------|

## Architect runs

| When (UTC) | Model | Head | Verdict |
|------------|-------|------|---------|