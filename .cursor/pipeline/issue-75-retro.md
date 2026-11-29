# Issue #75 retro — spaced repetition schedule

**Issue:** https://github.com/earthboundtrev/cloud_computing_quizzes/issues/75  
**Branch:** `cursor/spaced-repetition-schedule-75-7c3a`  
**Scope:** SRS storage, mixing, review card, quiz-engine hook, import, tests.

## Pointer log

| Stage | Date (UTC) | Model | Outcome |
|-------|------------|-------|---------|
| IMPLEMENT | 2026-11-29 | composer (integration agent) | srs.js + integration files on branch |
| BUGBOT | 2026-11-29 | cursor-grok-4.6-high-fast | Findings; fixes in 0b5b155+ (feedback preview, flush results, prune, cap, peer raw) |
| SECURITY | 2026-11-29 | — | SRS sanitize/cap on load+import; peer size gate; QUIZ_CONFIG href; quota key registry |
| TESTS | 2026-11-29 | — | Full CI set local green |
| ARCHITECT | 2026-11-29 | cursor-grok-4.6-high-fast | Merge-ready; gaps: delete tombstone, #69 ends-on-correct |
| DEPLOY | 2026-11-29 | — | PR open `Refs #75` |
| IMPLEMENT (round 3) | 2026-11-29 | composer | Tester PR160 fixes: exam clamp, tombstones, lock re-read, emit dedupe, quiz validation |
| TESTS (round 3) | 2026-11-29 | — | gamification 66×4 TZ, test-srs-concurrent, import-export, lint-banks, smoke, Playwright (a)(c)(d) |
| IMPLEMENT (UX lift) | 2026-11-29 | composer | UX a–e at tip `5249eb0` |
| BUGBOT | 2026-11-29 | cursor-grok-4.6-high-fast | **FINDINGS** on `5249eb0` (see below) — pointer **BUGBOT** |
| ARCHITECT | 2026-11-29 | cursor-grok-4.6-high-fast | **MERGE_READY** on `5249eb0` (non-blocking notes only) |

### Tip `5249eb01e3c096befbd850588c9623c088eec14f` — Bugbot (2026-11-29, Grok 4.6 High)

**Verdict: FINDINGS** (do not merge until retest / fixes coordinated)

| # | Severity | Location | Summary |
|---|----------|----------|---------|
| 1 | major | `srs.js` quota / `readCurrentStateForWrite` | After quota failure, in-memory SRS can be dropped on next locked write when disk is still valid (banner overstates durability). |
| 2 | major | `quiz-engine.js` `srsSessionCleared` | Counter not reset on session start; retry / second session inflates “reviews cleared” on results. |
| 3 | major | `quiz-engine.js` `reviewOnlyFromUrl` | Flag survives after `stripReviewUrlParam`; Exit/Retry can keep review-only session without `?review=1`. |
| 4 | major | `srs.js` `getDueItemsForQuiz` sort | Sorts by raw `due`, not exam-clamped effective due; capped sessions may omit clamped mastered checks. |
| 5 | minor | `srs.js` `eventId` | Same-day forward then miss can collide on eventId; `emitReview` dedupe may drop a real miss hook. |
| 6 | minor | `data-import.js` | No `cloudcram_srs_v1` schema guard at root; bad SRS skipped while rest of import reports ok. |
| 7 | minor | `srs.js` `mergeItems` mastered OR | Ladder reset can be overlaid by peer `mastered:true` until item advances. |
| 8 | minor | `srs.js` `pruneBankIds` | Delete without tombstone (inconsistent with mastered-check delete path). |

### Tip `5249eb0` — Architect (2026-11-29, Grok 4.6 High)

**Verdict: MERGE_READY** for #75 AC on this head (layering, SW v72, tests, UX a–e shipped). Non-blocking: #69 ends-on-correct TODO; README/travel docs; exam SRS test is source-level; `readRawMerged` unused without locks; mastered map consumers deferred.

### Security follow-up (filed, not in PR #160)

- **P3 — tombstone TTL:** Delete tombstones have no cap/TTL; long-lived `tombstones` map could grow without bound in heavy multi-tab / import scenarios. Track as follow-up (not fixed here).

## TODO / unset behaviors

- **ends-on-correct (#69):** `ensureSrsNotLast` swaps last SRS item when possible; full rule not wired — see `quiz-engine.js` TODO.
- **Cross-tab mastered delete:** per-id tombstones + rev on pass; peer merge dropped on write path (round 3).
- **Mastered readiness (#69):** `mastered` map persisted; consumers not enabled in this branch.
- **Quota notice:** home banner on `QuotaExceededError`; in-memory state; one show per occurrence (`#srs-quota-notice-host`).
- **Retired map:** fetched from `/data/retired-ids.json` when online; object map supported in loader + lint.
- **Load/import hardening:** known `QUIZ_CONFIG` quiz ids only; strict `rev` / boolean mastered; corrupt disk → `console.warn` only + recovery write (round 3 amend).
- **Exam date:** mastered check due ≤ examDate−1 and ≥ today; re-clamp on load (`loadState` + init persist) and on exam save (`onExamDateChanged`).
- **emitReview:** once per `eventId`; `CloudCramGame.onReview` OR `reviewListeners`, not both.
- **UX (#75 UX ruling):** hub card top + caught-up line; results day labels; `?review=1` auto-start + strip param; inline empty panel; exam guards; Playwright (a)(c)(d).
- **Bugbot majors (5249eb0):** quota+memory merge, `srsSessionCleared`, sticky `reviewOnlyFromUrl`, due sort vs exam clamp — fix before DEPLOY.

## Files touched

- `srs.js`, `quiz-engine.js`, `index.html`, `index-init.js`, `css/quiz-common.css`, `data-import.js`
- `sw.js` (`cloudcram-v72`), `build-meta.js`, all `*_quiz.html`
- `scripts/test-gamification.js`, `scripts/test-srs-concurrent.js`, `scripts/playwright-srs-review-card.mjs`
- `scripts/lint-banks.js` (retired map), `.github/workflows/lint.yml`