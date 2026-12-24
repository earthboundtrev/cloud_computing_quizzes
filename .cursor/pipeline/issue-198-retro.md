# Pipeline retro — GitHub #198 (phone start screen: Start above fold, no horizontal overflow)

**Purpose:** PR [#209](https://github.com/earthboundtrev/cloud_computing_quizzes/pull/209) merged fix-forward for narrow start screens; implementation landed on `main` at [`0aa4afd`](https://github.com/earthboundtrev/cloud_computing_quizzes/commit/0aa4afdb2a39993497047193aa7b9aa6f66d33d6) (impl head [`ca19e13`](https://github.com/earthboundtrev/cloud_computing_quizzes/commit/ca19e13d6fa24a2b50da6e6ab239eac816be9baa)). This retro records the verified **BUGBOT → TESTS → ARCHITECT → SECURITY** pipeline from Cloud Agent [`bc-2a0805bd-3a87-5c5d-a1f5-45a86341a74b`](https://cursor.com/agents/bc-2a0805bd-3a87-5c5d-a1f5-45a86341a74b) so Requirements Analyst can close [#198](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/198).

| Field | Value |
|-------|--------|
| Issue | [#198](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/198) — *Start screen: at 360×640 Start is below the fold and page overflows horizontally (~26px)* |
| PR | [#209](https://github.com/earthboundtrev/cloud_computing_quizzes/pull/209) — merged |
| Branch | `cursor/start-screen-mobile-198-a74b` |
| Merge commit | `0aa4afdb2a39993497047193aa7b9aa6f66d33d6` |
| **Code head (Bugbot / Architect / CI / security / Tester)** | `ca19e13d6fa24a2b50da6e6ab239eac816be9baa` |
| Diff range | `c6eb8a9..ca19e13` |
| Cloud Agent | `bc-2a0805bd-3a87-5c5d-a1f5-45a86341a74b` |
| Cache | **cloudcram-v84** |

## Root causes fixed

| Area | Fix |
|------|-----|
| `#nav-update-help.visually-hidden` | `nowrap` inflated scroll width (~26px on AZ-900); `clip-path: inset(50%)` visually-hidden pattern avoids horizontal bleed |
| Azure `p.subtitle` | Unbroken `*_pattern_guide.md` tokens (AZ-305) overflow; subtitle wrapping / break rules |
| Start below fold @ 360×640 | Phone-only (`max-width: 639px`) `installNarrowStartScreenLayout()` in `quiz-engine.js` — primary Start near top; secondary controls in `<details class="start-screen-more">`; **no** `overflow-x: hidden` on `html`/`body` |
| Update banner @ 360px | Stacked `.app-update-banner-text` height covered Start; compact banner CSS + Playwright asserts Start tappable with banner visible |

## Diff scope (PR #209)

`css/quiz-common.css`, `quiz-engine.js`, hub + `*_quiz.html` cache pins, `build-meta.js`, `sw.js`, `scripts/test-start-screen-narrow-layout.js`, `scripts/playwright-start-screen-viewport.mjs`, `scripts/playwright-focus-hint-start-screen.mjs`, `.github/workflows/lint.yml`, `.gitignore` (Playwright artifact screenshots)

## Pointer log

| Stage | Status | Notes |
|-------|--------|-------|
| IMPLEMENT (#209) | Done | Merged `0aa4afd` @ `ca19e13` (out-of-order merge before retro doc) |
| BUGBOT | **Clean** (pass 3) | `grok-4.7` high effort — local subagents |
| TESTS | **Pass** | Narrow-layout unit test + Playwright viewports; Lead Dev `smoke.sh` 537/0; Tester pre- & post-merge |
| ARCHITECT | **Merge-ready** (pass 2) | No storage / SW schema / bank schema changes |
| SECURITY | **Clean** | Security Reviewer pass on PR diff |
| DEPLOY (#209) | Merged | `0aa4afd`; Tester post-merge retest **PASS** @ merge commit |
| DEPLOY (retro) | **Open PR** | This file only; `Refs #198` |

## Bugbot runs

| Pass | Head SHA | Clean | Summary |
|------|----------|-------|---------|
| 1 | (pre-fix) | No | Azure subtitle overflow; flex `min-width: 0`; `#results-screen` selector; `DOMContentLoaded` timing — **all fixed** |
| 2 | `9d3477b` | **Yes** | Verified review blockers |
| 3 | `ca19e13` | **Yes** | All AC paths clean after banner fix; **low-severity out-of-scope:** narrow layout does not re-run on live viewport resize |

| Model | `grok-4.7` (high effort), local subagents |

## Architect

| Pass | Head SHA | Merge-ready | Blockers |
|------|----------|-------------|----------|
| 1 | (pre-banner) | No | Update-banner stacked height covered Start @ 360px → **fixed** |
| 2 | `9d3477b` + banner (`ca19e13`) | **Yes** | Resize-without-reload edge case accepted as low-severity out-of-scope |

| Model | `grok-4.7` (high effort), local subagents |

## Security

| Model | Verdict |
|-------|---------|
| Security Reviewer (`grok-4.7` high effort) | **CLEAN** — layout/CSS/engine DOM reorder only; no new network or storage surface |

## Tests (verified)

| Check | Result |
|-------|--------|
| `scripts/test-start-screen-narrow-layout.js` | Pass (in `.github/workflows/lint.yml`) |
| `scripts/playwright-start-screen-viewport.mjs` | **360×640**, **360×740:** 0 horizontal overflow; Start above fold with update banner visible |
| Playwright regression | **820×1180**, **1280×800** — pass |
| Lead Dev `smoke.sh` | **537/0** PASS |
| Tester pre-merge | PASS |
| Tester post-merge retest @ `0aa4afd` | PASS (`reviews/tester-209-retest-0aa4afd.md`) |

## Follow-up PRs

- **This retro PR** — pipeline evidence only (`Refs #198`); does not modify runtime assets.