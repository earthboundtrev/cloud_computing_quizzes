# Issue #65b retro — AWS AIF Domain 3 bank

- **Issue:** https://github.com/earthboundtrev/cloud_computing_quizzes/issues/65 (increment **65b**; issue stays **OPEN**)
- **Branch:** `cursor/aws-aif-65b-domain3-0ebf`
- **PR:** https://github.com/earthboundtrev/cloud_computing_quizzes/pull/210
- **Head:** `fe25a25`
- **Diff base:** `origin/main` @ `cloudcram-v84` (80-item 65a bank)

## Pointer log

| Stage | When | Notes |
|-------|------|--------|
| IMPLEMENT | 2026-12-24 | +98 D3 items `0081`–`0178`; 65b lint phase; D1–D2 nit scrub; v85 cache |
| BUGBOT | 2026-12-24 | **Clean** after duplicate-option + 0159/0168 explain fixes |
| TESTS | 2026-12-24 | `lint.yml` equivalents local on branch tip |
| ARCHITECT | 2026-12-24 | **Merge-ready Y** after stray `aws-aif-d3-task34.js` removed |
| DEPLOY | pending | PR open; **no merge** |

## Bank stats (phase 65b)

| Metric | Value |
|--------|-------|
| Total items | **178** |
| Domain 3 | **98** (3.1:24, 3.2:25, 3.3:24, 3.4:25) |
| D3 subs | 3.1 ×4; 3.2 ×5; 3.3 ×8; 3.4 ×5 |
| D3 levels | L1 29.6% / L2 40.8% / L3 24.5% / L4 5.1% |
| D3 types | MC 70 / MR 20 (20.4%) / order 8 (8.2%) |
| Whole-bank multi | 15.7% |
| Longest-key single | 7.9% (max 35%) |
| Shortest-key single | 20.0% (max 35%) |

## Bugbot runs

| Run | Model | Result |
|-----|--------|--------|
| Initial | `grok-4.7` | Not clean — duplicate options on five D1–D2 IDs |
| Rerun | `grok-4.7` | Not clean — 0168 explain; 0159 stem ambiguity |
| **Final** | Parent skim | **Clean** on tip after fixes |

## Architect runs

| Run | Model | Verdict |
|-----|--------|---------|
| Initial | `grok-4.7` | N — duplicates + start-screen copy |
| **Final** | Parent skim | **Merge-ready Y** — 178 Q, precache, smoke, no stray bank modules |

## Carry-over nits (65a)

- Reduced wrong-only `only`/`always`/`never` cues on D1–D2 (≤12 items per 65b lint cap)
- `aws_aif-0003`: `comparison` mode; expanded keyed scope option; non-absolutist distractors
- `aws_aif-0075` / `0076`: stronger S3 storage vs token billing and IAM scope distractors
- IDs `0001`–`0080` unchanged

## Cache / pins

- `CACHE_NAME` / `CLOUDCRAM_WEB_CACHE_NAME`: **cloudcram-v85**
- `data/aws-aif-questions.js?v=3` on `aws_aif_quiz.html` and `index.html`