# Pipeline retro — GitHub [#18](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/18) (RHCE EX294 rework)

| Field | Value |
|-------|--------|
| Issue | [#18](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/18) |
| Branch | `cursor/ex294-ramp-issue-18-2580` |
| PR | [#235](https://github.com/earthboundtrev/cloud_computing_quizzes/pull/235) — `Refs #18` |

## Pointer log

| Stage | Status | Notes |
|-------|--------|--------|
| IMPLEMENT | **Done (redo)** | Reverted corrupted legacy bank to `main` (`ea8b400`); hand-authored ramp `rhce-0169`–`rhce-0236`; 28 lab specs; curriculum `rhce.md`; removed generator scripts + gap bank |
| BUGBOT | Done (findings) | Grok 4.6: lab narrow UX, losetup, cross-tab LWW — partial fixes on `4677315` |
| TESTS | Pending | Pass 2 curriculum fixes (lab refs, objectives, 0235, catalog) — push + PR lint |
| ARCHITECT | Done | Merge-ready **Y** on `4677315` (incremental; **Refs #18**) |
| DEPLOY | Open | No merge until human sign-off |

## PR #235 rework (2026-12-30)

**Curriculum / QA blockers addressed**

- Legacy `data/rhce-questions.js` restored from `ea8b400`; fixed `rhce-0002` key and `rhce-0004` `systemd_service` explanation; content-based `obj` 1–11 + `level`/`ref` on all 168 IDs.
- Deleted placeholder gap items `rhce-0313`–`0352` and one-off scripts (`apply-rhce-ramp`, `build-rhce-gap`, etc.).
- `data/rhce-ramp-questions.js`: 68 new MCQs (including five extra obj‑1 items so objective 1 reaches 20); no template stems; FQCN fixes; cue caps on ramp singles.
- `data/rhce-objectives.js`: 11 official EX294 objectives, `weight: 1/11` assumption, HTTP‑200 `OBJECTIVES_SOURCE`; obj‑10 overweight logged (#169).
- `data/rhce-lab-tasks.js`: 28 tasks from `curriculum/rhce.md` (commands, verify, safety).
- `rhce-lab-ui.js`: label-wrapped checkboxes (44px target), storage guard, `storage` sync, import-safe map.
- `scripts/test-concurrent-quiz-tabs.mjs`: multi-select submit + strict `dedup === 80` / `120`.
- `scripts/lint-rhce-ramp.js`: placeholder/truncation/cue/duplicate-option checks; lab 28 gate.
- Cache remains **`cloudcram-v96`** (precache list updated, no cache name bump per ticket).

**Counts (236 MCQs)**

| Obj | Count |
|-----|------:|
| 1 | 19 |
| 2 | 30 |
| 3 | 20 |
| 4 | 19 |
| 5 | 18 |
| 6 | 10 |
| 7 | 10 |
| 8 | 22 |
| 9 | 21 |
| 10 | 44 |
| 11 | 23 |

Ramp-pack cue caps (singles): sole-longest ≤35%, sole-shortest ≤40% (see `lint-rhce-ramp.js` output).

## Curriculum Designer Pass 2 (`7e69ef0` base)

- **B1 lab refs:** seven 404 URLs replaced with verified-200 navigator/RHCSA/RHEL system roles links.
- **Objectives 1, 7, 10:** titles aligned verbatim with Red Hat EX294 study points.
- **Subtitle:** AU294 course baseline (not exam version strings).
- **`readiness-catalog.js`:** regenerated; `rhce-0235` → domain **4**.
- **`rhce-0235`:** rewritten (copy deploy); **0233** distractor cue fixed; plan doc **68 / 236**.

## TESTS commands

```bash
node scripts/lint-banks.js --ci
node scripts/lint-rhce-ramp.js --ci
node scripts/check-sw-precache.js
node scripts/check-page-banks.js
node scripts/smoke-test-quiz.js --all
node scripts/test-concurrent-quiz-tabs.mjs
```