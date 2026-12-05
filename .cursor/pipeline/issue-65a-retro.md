# Issue #65a retro — AWS AIF-C01 track shell + D1/D2 seed

- **Issue:** https://github.com/earthboundtrev/cloud_computing_quizzes/issues/65 (increment **65a** only; issue stays **OPEN**)
- **Branch:** `cursor/aws-aif-65a-5082`
- **PR:** https://github.com/earthboundtrev/cloud_computing_quizzes/pull/199
- **Final code head:** `c36a25ada6ac1a48667cde1b4d515e70010c5a23`
- **Sub map:** `.cursor/pipeline/issue-65a-sub-map.md` (generated from bank)

## Pointer log

| Stage | When | Notes |
|-------|------|--------|
| IMPLEMENT | 2026-12-05 | Guide v1.2 alignment, real subs for 1.1.d / 1.3.b–d, script removal |
| BUGBOT | 2026-12-05 | Re-run on `c36a25a` after padding strip + explain pass |
| TESTS | 2026-12-05 | Local full `lint.yml` set on `c36a25a`; CI on tip (below) |
| ARCHITECT | 2026-12-05 | Pending on `c36a25a` |
| DEPLOY | pending | PR #199; human merge |

## Bugbot runs

| Run | Model | SHA | Result |
|-----|--------|-----|--------|
| Pre-alignment | `cursor-grok-4.6-high-fast` | `e7794d8` | Clean |
| Padding artifact pass | `cursor-grok-4.6-high-fast` | `05edb0e` / `c3b42aa` | Not clean — truncated / padded options |
| Explain alignment | `cursor-grok-4.6-high-fast` | `c36a25a` | Pending |

## Architect runs

| Run | Model | SHA | Verdict |
|-----|--------|-----|---------|
| Pre-alignment | `cursor-grok-4.6-high-fast` | `e7794d8` | Merge-ready |
| Post-alignment | `cursor-grok-4.6-high-fast` | `c36a25a` | Pending |

## CI (final tip `c36a25a`)

_Update when Actions completes on this SHA (not `e7794d8`)._

- **lint:** https://github.com/earthboundtrev/cloud_computing_quizzes/actions (branch `cursor/aws-aif-65a-5082`) — pending at push
- **gitleaks:** pending on `c36a25a`

## Tooling note

`data/aws-aif-questions.js` is the sole maintainer source. Removed: `scripts/patch-aws-aif-65a-overhaul.js`, `scripts/finalize-aws-aif-65a-tester.js`, `scripts/aws-aif-sub-tags-65a.json`.