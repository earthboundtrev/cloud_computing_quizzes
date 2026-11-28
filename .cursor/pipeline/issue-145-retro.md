# Issue #145 retro — defer update banner until first-run picker closes

## Issue / PR

- Issue: https://github.com/earthboundtrev/cloud_computing_quizzes/issues/145
- PR: (opened this run)

## Diff range

`origin/main..cursor/defer-update-banner-first-run-a0b4`

| Paths | `gamification.js`, `sw-register.js`, `sw.js`, `build-meta.js`, `index.html`, `*_quiz.html` (`sw-register.js` / `gamification.js` `?v=`), `scripts/test-sw-update-flow.js`, `scripts/test-gamification.js`, `scripts/playwright-update-banner-first-run.mjs`, `.github/workflows/lint.yml` |

## Pointer log

| Stage | Status | Notes |
|-------|--------|-------|
| IMPLEMENT | Done | CustomEvent + defer + MutationObserver race fix |
| BUGBOT | **Clean** (2nd pass) | 1 Medium race → MO hides early banner |
| TESTS | **Pass** | CI subset + Playwright #145 |
| ARCHITECT | **Merge-ready** (pre-race fix; MO aligns with AC) | No blockers |
| DEPLOY | PR opened | `Refs #145` — await human merge |

## Bugbot runs

| Date | Model | Clean | Summary |
|------|-------|-------|---------|
| 2026-11-28 | cursor-grok-4.6-high-fast | N | Banner before overlay race |
| 2026-11-28 | cursor-grok-4.6-high-fast | **Y** | MO + hide path |

## Architect

| Model | Merge-ready | Blockers |
|-------|-------------|----------|
| cursor-grok-4.6-high-fast | Yes | — |

## Tests (local)

- `lint-banks.js --ci`, `check-sw-precache.js`, `check-sw-cache-name-bump.js`, `check-page-banks.js` — pass
- CISSP validate / smoke / lint — pass
- `test-sw-update-flow.js` — 17/17
- `test-gamification.js` — 43/43
- `playwright-update-banner-first-run.mjs` — pass (race + post-close banner)
- `smoke-test-quiz.js --all` — pass
- gitleaks — not installed on VM

## Cache

`CACHE_NAME` **cloudcram-v68**; hub `build-meta.js?v=11`, `sw-register.js?v=6`, `gamification.js?v=13`