# Issue #76 retro — permanent question ids

- **Issue:** https://github.com/earthboundtrev/cloud_computing_quizzes/issues/76
- **Diff base:** `main` @ 72d93b1 (CACHE_NAME `cloudcram-v70`)
- **Stale issue Facts:** counted at 01ef9f1 / v36; on 72d93b1 **12 tracks / 2,585 questions** lacked ids (not ~2,600); **rhcsa10 already had `rhcsa10-NNNN`** (not bare numbers on current main).

## Pointer log

| Stage | Status |
|-------|--------|
| IMPLEMENT | backfill script, lint, fixtures, CACHE_NAME v71 |
| BUGBOT | 2026-11-29 — Grok 4.6 High — **clean** (minors: build-meta v70 label, --bank-file needs --ci for missing id) |
| TESTS | 2026-11-29 — lint-banks --ci, ramps, sw checks, smoke 16/16, test-question-id-lint |
| ARCHITECT | 2026-11-29 — Grok 4.6 High — **merge-ready** |
| DEPLOY | PR [#158](https://github.com/earthboundtrev/cloud_computing_quizzes/pull/158) `Refs #76`; head `e3d32a1` |

## Recount (72d93b1)

Tracks **with** ids: `aws_genai`, `terraform`, `cissp`, `rhcsa10`.

Tracks **without** ids (per track, ids added):

| Track | Missing → added |
|-------|-----------------|
| ai901 | 291 |
| az900 | 245 |
| az104 | 209 |
| az305 | 257 |
| aws_dea | 217 |
| aws_mlea | 210 |
| gcp | 158 |
| gcp_ace | 205 |
| gcp_pca | 187 |
| oci | 200 |
| rhce | 168 |
| secai | 238 |
| **Total** | **2585** |