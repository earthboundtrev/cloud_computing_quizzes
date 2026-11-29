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

| IMPLEMENT (round 4) | 2026-11-29 | composer | Bugbot majors + minors at `87e90f8` |
| TESTS (round 4) | 2026-11-29 | — | gamification 72×4 TZ; import-export 39; concurrent; Playwright; lint-banks; smoke |
| BUGBOT (round 4) | 2026-11-29 | cursor-grok-4.6-high-fast | **FINDINGS** — 2 new **majors** on `87e90f8` (see below); prior 4 majors fixed |
| ARCHITECT (round 4) | 2026-11-29 | cursor-grok-4.6-high-fast | **MERGE_READY** on `87e90f8` |

### Tip `87e90f81c02fbd0fae5578f54856c84d584d4718` — Bugbot round 4

**Verdict: FINDINGS** (new majors — stop for coordination; round-4 fixes landed)

**Fixed from `5249eb0`:** quota memory∪disk merge; `srsSessionCleared` reset; `consumeReviewOnlyUrlMode`; effective-due sort; `eventId` tags; SRS import root validate; mastered merge vs ladder; `pruneBankIds` tombstones.

**New / remaining:**

| # | Severity | Summary |
|---|----------|---------|
| 1 | major | `formatResultsLine` / `earliestNextDue*` skips due-today; after capped session, “Next review: Tue” while items still due today |
| 2 | major | Quota banner still needs writable `cloudcram_srs_quota_show`; quiz pages lack notice host; export omits in-memory SRS |
| 3 | minor | `consumeReviewOnlyUrlMode` before session label — `• Review` header never shows |
| 4 | minor | `mergeItems` mastered strip timing can leave stale `mastered` when import has higher-rev ladder only |
| 5 | minor | `applyRetiredMap` deletes without tombstone (resurrection via import) |

### Tip `87e90f8` — Architect round 4

**Verdict: MERGE_READY** for #75 AC; round-4 majors addressed; non-blocking notes unchanged (#69, CSS v mismatch on quiz pages, tombstone TTL P3).

| IMPLEMENT (Tester A&B) | 2026-11-29 | composer | Cross-tab write verify + BC peer merge; RA mastered-check exam clamp (past ignored → normal 60–90d; today → cap today; future → min(due, examDate−1) ≥ today); stress 60×0 ms |
| TESTS (Tester A&B) | 2026-11-29 | — | `test-srs-concurrent-stress.js`; clamp TZ matrix in gamification; CI step added |
| BUGBOT (Tester A&B) | 2026-11-29 | cursor-grok-4.6-high-fast | FINDINGS on `7b0e218` (stale loadState, stress fidel.); addressed baseline verify + async stress on follow-up HEAD |
| ARCHITECT (Tester A&B) | — | — | Pending |

| IMPLEMENT (round 5) | 2026-11-29 | composer | Due-today results line; export `serializeForExport`; Review header order; retired tombstones |
| TESTS (round 5) | 2026-11-29 | — | Full CI set local green (+74 gamification ×4 TZ, 40 import-export) |
| BUGBOT (round 5) | 2026-11-29 | cursor-grok-4.6-high-fast | **CLEAN** on `3d97440` (prior majors fixed; replace-map tombstone residual minor) |
| ARCHITECT (round 5) | 2026-11-29 | cursor-grok-4.6-high-fast | **MERGE_READY** on `3d97440` |

### Tip `3d97440f9153f5ca7c995f594baaf5ac0d58f1f8` — Round 5 gate

**Bugbot majors closed:** (1) `earliestNextDue*` + `formatNextReviewLabel` → “Next review: today” when remainder due today; (2) `serializeForExport` in `collectExportableLocalStorage` for quota memory.

**Also shipped:** `consumeReviewOnlyUrlMode` after `• Review` header; `applyRetiredMap` tombstones on retired delete.

**Follow-ups (retro, not fixed):** minor 4 mastered merge timing; `map.replace` without tombstone; quiz-page quota host; #69 ends-on-correct; tombstone TTL P3; README SRS bullet.

| IMPLEMENT (round 6) | 2026-11-29 | composer | F2 mergeItems mastered order; F1 writeSeq + BC ack + fresh verify; Playwright 100× stress |
| TESTS (round 6) | 2026-11-29 | — | gamification 76×4 TZ; import 40; Node stress; Playwright cross-tab |
| BUGBOT (round 6) | 2026-11-29 | cursor-grok-4.6-high-fast | **CLEAN** |
| ARCHITECT (round 6) | 2026-11-29 | cursor-grok-4.6-high-fast | **MERGE_READY** |

### Tip round 6 — Tester F1/F2 (`87e81a1` failures)

- **F2:** Mastered map merge after items/tombstones; tombstone vs mastered uses post-merge item rev.
- **F1:** `writeSeq` in blob; wait for peer seq; BC `ackToken` + 50 ms hold inside lock; verify via `readFreshStateForWrite`.
- **CI:** `playwright-srs-cross-tab-stress.mjs` (2 pages, 100 trials).
- **Lead amend:** `verifyPersistedState` checks `mastered`; step-5 (30d) correct sets mastered + disk verify; failed verify rejects (no silent `pending`); Node stress 100 trials. BUGBOT **CLEAN** on amend tip.

| IMPLEMENT (round 7) | 2026-11-29 | composer | BC `srs_ack` validation; pendingWriteAcks cap 64 + clear; ack unit tests |
| BUGBOT (round 7) | 2026-11-29 | cursor-grok-4.6-high-fast | **CLEAN** after ack-only envelope cap |
| ARCHITECT (round 7) | 2026-11-29 | cursor-grok-4.6-high-fast | **MERGE_READY** |
| IMPLEMENT (round 8) | 2026-11-29 | composer | Coalesce `recordResult`; paint results before capped flush; `previewDueCorrectReview`; `bcPeerRisk` when BC opens; perf.now deadlines; integer `writeSeq` |
| TESTS (round 8) | 2026-11-29 | — | gamification **84**×4 TZ; import-export **40/0**; Playwright cross-tab **100/0**; Node concurrent **100/0**; `smoke-test-quiz.js --all` **16/16**; full `lint.yml` node set; `scripts/smoke.sh` **N/A** (not in repo — lead box **465/0** not re-run here) |
| BUGBOT (round 8) | 2026-11-29 | cursor-grok-4.6-high-fast | **CLEAN** after `bcPeerRisk`, flush microtask, results-line repaint on reject |
| ARCHITECT (round 8) | 2026-11-29 | cursor-grok-4.6-high-fast | **MERGE_READY** |

### Tip `0f09988b5607753599c36d0745795ef5a302ca6e` — Round 8 (Tester PR160 perf)

**Addressed:** (1) last **Next** no longer blocked on full queue flush — immediate `paintResults()`, SRS line refresh after `flushPendingWrites` (150ms cap) + microtask ordering; coalesced locked write; uncontended skip only when `!bcPeerRisk && !peerWriteSeen`. (2) “N reviews cleared” via sync `previewDueCorrectReview` + `updateSrsResultsLine`. (3) `recordResult` `.catch` → quota notice; counter rollback + results repaint. (4) `performance.now` ack/catch-up deadlines. P4: `Number.isInteger` on BC `writeSeq`.

**F1/F2 preserved:** Playwright cross-tab **100/0**; Node concurrent **100/0**; mastered merge tests green.

| IMPLEMENT (round 9) | 2026-11-29 | composer | Coalesced flush swallow after per-caller reject; dynamic `#srs-quota-notice-host` on quiz `.container` |
| TESTS (round 9) | 2026-11-29 | — | gamification **86**; unhandledRejection test; quiz-page quota host test; stress **100/0** (lead smoke **465/0** reported pass) |
| BUGBOT (round 9) | 2026-11-29 | cursor-grok-4.6-high-fast | **CLEAN** |
| ARCHITECT (round 9) | 2026-11-29 | cursor-grok-4.6-high-fast | **MERGE_READY** |

| IMPLEMENT (post-#160 UX e) | 2026-11-29 | composer | Exam clears `reviewOnlyFromUrl`; guarded `?review=1` auto-start; SW **v73** |
| TESTS | 2026-11-29 | — | gamification **88**; smoke **16/16**; Playwright SRS review-card + cross-tab **100/0** |
| BUGBOT | 2026-11-29 | cursor-grok-4.6-high-fast | **CLEAN** |
| ARCHITECT | 2026-11-29 | cursor-grok-4.6-high-fast | **MERGE_READY** |

### Post-merge follow-up PR (UX AC e)

Exam mode never shows “ • Review” (including `?review=1`); exam pool never calls SRS mix-in. Fresh PR from `main` @ `72d4cdf`, `Refs #75` only.

### Round 9 (pre-merge polish)

**Fixed:** (1) Forced verify fail no longer causes unhandled `rejection` from discarded coalesced flush promise. (2) Save-failed / quota notice renders on quiz pages via `ensureQuotaNoticeHost()` (aria-live polite, dismiss 44px in css).

**Tester baseline `5249eb0` failures addressed:**

- **(A)** `withLockedWrite`: fresh read before persist, read-after-write verify (≤8), peer ingest on failure; `publishSrsWrite` / `initBroadcastChannel` + `onSrsBroadcast` test hook; Chrome stale-LS simulator — 60 trials, 0 losses.
- **(B)** `clampMasteredCheckDue` (#75 RA): **past** exam date ignored (normal 60–90 day mastered check); **today** caps due to today; **future** caps due at `min(normal due, examDate−1)`, never before today; on schedule, load, exam save; TZ matrix today/past/tomorrow/+2/+20.

### Security follow-up (filed, not in PR #160)

- **P3 — tombstone TTL:** Delete tombstones have no cap/TTL; long-lived `tombstones` map could grow without bound in heavy multi-tab / import scenarios. Track as follow-up (not fixed here).

## TODO / unset behaviors

- **ends-on-correct (#69):** `ensureSrsNotLast` swaps last SRS item when possible; full rule not wired — see `quiz-engine.js` TODO.
- **Cross-tab mastered delete:** per-id tombstones + rev on pass; peer merge dropped on write path (round 3).
- **Mastered readiness (#69):** `mastered` map persisted; consumers not enabled in this branch.
- **Quota notice:** home banner on `QuotaExceededError`; in-memory state; one show per occurrence (`#srs-quota-notice-host`).
- **Retired map:** fetched from `/data/retired-ids.json` when online; object map supported in loader + lint.
- **Load/import hardening:** known `QUIZ_CONFIG` quiz ids only; strict `rev` / boolean mastered; corrupt disk → `console.warn` only + recovery write (round 3 amend).
- **Exam date (RA #75):** past exam ignored (60–90 day check only); today caps due to today; future → `min(normal due, examDate−1)` with floor at today; re-clamp on load and `onExamDateChanged`.
- **emitReview:** once per `eventId`; `CloudCramGame.onReview` OR `reviewListeners`, not both.
- **UX (#75 UX ruling):** hub card top + caught-up line; results day labels; `?review=1` auto-start + strip param; inline empty panel; exam guards; Playwright (a)(c)(d).
- **Bugbot round 4 (87e90f0):** results “next review” vs due-today remainder; quota notice/export vs memory — coordinate before DEPLOY.

## Files touched

- `srs.js`, `quiz-engine.js`, `index.html`, `index-init.js`, `css/quiz-common.css`, `data-import.js`
- `sw.js` (`cloudcram-v72`), `build-meta.js`, all `*_quiz.html`
- `scripts/test-gamification.js`, `scripts/test-srs-concurrent.js`, `scripts/playwright-srs-review-card.mjs`
- `scripts/lint-banks.js` (retired map), `.github/workflows/lint.yml`