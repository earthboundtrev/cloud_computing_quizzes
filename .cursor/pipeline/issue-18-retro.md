# Pipeline retro — GitHub [#18](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/18) (RHCE EX294 ramp)

| Field | Value |
|-------|--------|
| Issue | [#18](https://github.com/earthboundtrev/cloud_computing_quizzes/issues/18) |
| Branch | `cursor/ex294-ramp-issue-18-2580` |
| PR | _(filled after open)_ |

## Pointer log

| Stage | Status | Notes |
|-------|--------|--------|
| IMPLEMENT | Done | 231 MCQs (`rhce-questions` + `ramp` + `gap`), 32 lab tasks, objectives 1–12, `cloudcram-v96` |
| BUGBOT | Pending | Separate agent on branch diff |
| TESTS | Pending | Full `lint.yml` set + `lint-rhce-ramp.js` |
| ARCHITECT | Pending | Grok 4.6 High per `cloud-cram-architect.mdc` |
| DEPLOY | Open | PR body `Refs #18` only — partial AC (readiness meter design still open on #6) |

## Diff scope

- `data/rhce-objectives.js`, `data/rhce-questions.js`, `data/rhce-ramp-questions.js`, `data/rhce-gap-questions.js`, `data/rhce-lab-tasks.js`
- `scripts/lint-rhce-ramp.js`, `scripts/lib/rhce-topic-obj.js`, helper scripts
- `quiz-init-rhce.js`, `rhce-lab-ui.js`, `rhce_quiz.html`, `sw.js`, `build-meta.js`, `readiness-catalog.js`
- `.github/workflows/lint.yml`

## TESTS commands

```bash
node scripts/lint-banks.js --ci
node scripts/lint-rhce-ramp.js --ci
node scripts/check-sw-precache.js
node scripts/check-page-banks.js
node scripts/validate-cissp-questions.js
node scripts/smoke-test-cissp.js
node scripts/lint-cissp-questions.js
node scripts/build-readiness-catalog.js
```

## Bugbot runs

| When (UTC) | Model | Clean | Summary |
|------------|-------|-------|---------|
| _TBD_ | cursor-grok-4.6-high-fast | _TBD_ | |

## Architect

| When (UTC) | Model | Verdict |
|------------|-------|---------|
| _TBD_ | cursor-grok-4.6-high-fast | _TBD_ |