# Issue #65a retro — AWS AIF-C01 track shell + D1/D2 seed

- **Issue:** https://github.com/earthboundtrev/cloud_computing_quizzes/issues/65 (increment **65a** only; issue stays **OPEN**)
- **Branch:** `cursor/aws-aif-65a-5082`
- **PR:** https://github.com/earthboundtrev/cloud_computing_quizzes/pull/199
- **Final code head:** `431f9c2` (`data/aws-aif-questions.js` + `scripts/lint-aws-aif.js` 35/40 caps)
- **Sub map:** `.cursor/pipeline/issue-65a-sub-map.md`

## Pointer log

| Stage | When | Notes |
|-------|------|--------|
| IMPLEMENT | 2026-12-05 | 35/40 length caps, near-miss distractors, explain pass, inverted-key fixes |
| BUGBOT | 2026-12-05 | **Clean** on `431f9c2` (`cursor-grok-4.6-high-fast`) |
| TESTS | 2026-12-05 | Local full `lint.yml` Node set on `431f9c2` |
| ARCHITECT | 2026-12-05 | **Merge-ready Y** on `431f9c2` (`cursor-grok-4.6-high-fast`) |
| DEPLOY | pending | PR #199; **no merge** per human |

## Bugbot runs

| Run | Model | SHA | Result |
|-----|--------|-----|--------|
| Pre-alignment | `cursor-grok-4.6-high-fast` | `e7794d8` | Clean |
| Post padding strip | `cursor-grok-4.6-high-fast` | `c36a25a` | Not clean |
| Inverted keys / canned tails | `cursor-grok-4.6-high-fast` | `3691fb4` | Not clean |
| Near-miss pass | `cursor-grok-4.6-high-fast` | `194bca4` | Not clean |
| **Final** | `cursor-grok-4.6-high-fast` | **`431f9c2`** | **Clean** |

## Architect runs

| Run | Model | SHA | Verdict |
|-----|--------|-----|---------|
| Pre-alignment | `cursor-grok-4.6-high-fast` | `e7794d8` | Merge-ready |
| Post near-miss | `cursor-grok-4.6-high-fast` | `fe589c7` / `3691fb4` | Y with notes |
| **Final** | `cursor-grok-4.6-high-fast` | **`431f9c2`** | **Merge-ready Y** |

## CI (final tip `431f9c2`)

- **lint:** https://github.com/earthboundtrev/cloud_computing_quizzes/actions/runs/47558494584 — **queued/pending** at last check (update when green)
- **gitleaks:** success on push

## Lint stats (phase 65a @ `431f9c2`)

- longest-key single: **15.7%** (max 35%)
- shortest-key single: **32.9%** (max 35%)
- longest-key multi: **10.0%** (max 40%)
- single-choice key positions (0–3): **28.6% / 22.9% / 25.7% / 22.9%**

## Tooling note

`data/aws-aif-questions.js` is the sole maintainer source. Removed: `scripts/patch-aws-aif-65a-overhaul.js`, `scripts/finalize-aws-aif-65a-tester.js`, `scripts/aws-aif-sub-tags-65a.json`. `CANNED_EXPLAIN_RE` expanded for generic MLOps/infra tails.