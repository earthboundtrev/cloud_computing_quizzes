# Issue #73 retro — learning badges

| Field | Value |
|-------|--------|
| Issue | [#73](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/73) — **OPEN** (`Refs` only) |
| Branch | `cursor/learning-badges-73-dbaa` |
| PR | [#224](https://github.com/earthboundtrev/cloud_computing_quizzes/pull/224) |
| Base | `main` (`cloudcram-v91`) |
| Cache | **cloudcram-v92** (unchanged Pass 2 — user/AC) |
| Head (Pass 1) | `372af8e` |
| Head (Pass 2) | `16b6240` |

## Pointer log

| Stage | Status | Notes |
|-------|--------|--------|
| IMPLEMENT | Done | Pass 2 QA + security fixes |
| BUGBOT | **Clean** @ Pass 2 round 2 | Round 1: cert normalize + import prune + revision order |
| TESTS | **Pass** | 18 badge unit, Playwright badges + XP, full `test-*.js`, SW checks |
| ARCHITECT | **Merge-ready** @ Pass 2 | Grok 4.6 — v92 intentional, import bounds, storage |
| DEPLOY | PR open | `Refs #73`; human merge |

## Bugbot runs

| When (UTC) | Model | Head | Clean | Summary |
|------------|-------|------|-------|---------|
| 2026-12-25 | grok-4.6 | `9203486` | **Yes** | Pass 1 round 2 — quiz toast dismiss; retry CTA |
| 2026-12-25 | grok-4.6 | Pass 2 WT | **No** | v93 SW (declined — keep v92); cert pre-award; import review cap |
| 2026-12-25 | grok-4.6 | Pass 2 fix | **Yes** | normalize cert earn path; prune-not-reject reviewEvents; revision on success only |

## Architect

| When (UTC) | Model | Head | Verdict |
|------------|-------|------|---------|
| 2026-12-25 | grok-4.6 | `9203486` | **MERGE_READY** — Pass 1 |
| 2026-12-25 | grok-4.6 | Pass 2 WT | **MERGE_READY** — v92 correct for precache-only JS bumps |

## Pass 2 fixes (QA + security)

- **B1:** `quiz-engine.js` — no `.then` on sync `syncWrite`; `flushToasts('results')` via `Promise.resolve().then`; Playwright finish → 0 `pageerror`
- **P3:** Toast `(+N-1 more)` after shift; unit + Playwright label checks
- **P4:** Cert date `min-height: 44px`
- **F1:** `reviewEvents` prune 500; earned allowlist; key length; `validateImportedBadgeMaps`
- **F2:** `certPassedRevision` merge; clear drops `cert_passed` earned
- **P4 nits:** `typeof === 'string'`; years 2000–2099

## Tests (local Pass 2)

```text
node scripts/test-learning-badges.js          → 18/18
node scripts/test-data-import-export.js       → 43/43 (badge import cases)
node scripts/playwright-badges-73.mjs         → pass (results pageerror + toasts)
node scripts/playwright-xp-readiness-69.mjs   → pass
scripts/test-*.js (full set)                  → pass
node scripts/check-sw-precache.js --ci        → pass (v92)
node scripts/check-sw-cache-name-bump.js --ci → v91→v92
```