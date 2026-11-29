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
| TESTS (round 3) | 2026-11-29 | — | gamification 62×4 TZ, test-srs-concurrent 15-writer, import-export, lint-banks, smoke |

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

## Files touched

- `srs.js`, `quiz-engine.js`, `index.html`, `index-init.js`, `css/quiz-common.css`, `data-import.js`
- `sw.js` (`cloudcram-v72`), `build-meta.js`, all `*_quiz.html`
- `scripts/test-gamification.js`, `scripts/test-srs-concurrent.js`, `scripts/playwright-srs-review-card.mjs`
- `scripts/lint-banks.js` (retired map), `.github/workflows/lint.yml`