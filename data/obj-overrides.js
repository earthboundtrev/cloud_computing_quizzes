/**
 * Per-question objective overrides (#96).
 * Keys: "<quizId>:<questionId>" — permanent #76 ids only.
 *
 * window.OBJ_OVERRIDES = { key: { obj, reason, lowConfidence? } }
 */
window.OBJ_OVERRIDES = {
  'rhcsa10:rhcsa10-0014': {
    obj: '9.2',
    reason: 'Users/Groups topic but stem is chage/password aging (9.2), not group add (9.1)',
    lowConfidence: true,
  },
};