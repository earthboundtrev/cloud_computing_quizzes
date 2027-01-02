'use strict';

const { REF_REDIRECT_DENYLIST } = require('./aws-genai-ref-redirect-denylist');

const ALLOWED_HOSTS = Object.create(null);
ALLOWED_HOSTS['docs.aws.amazon.com'] = true;
ALLOWED_HOSTS['aws.amazon.com'] = true;
ALLOWED_HOSTS['docs.amplify.aws'] = true;

const EXAM_GUIDE_PATH_PREFIX = '/aws-certification/latest/ai-practitioner-01/';

const denyExact = Object.create(null);
REF_REDIRECT_DENYLIST.forEach(function (slug) {
  denyExact[slug] = true;
});

function pathKeyFromUrl(url) {
  const parsed = new URL(String(url));
  return parsed.hostname + parsed.pathname;
}

function checkRedirectDenylist(url, qid, errors) {
  let key;
  try {
    key = pathKeyFromUrl(url);
  } catch (err) {
    return;
  }
  if (denyExact[key]) {
    errors.push(qid + ': ref uses known-redirect URL (exact match): ' + url);
  }
}

/**
 * @param {string} url
 * @param {string} qid
 * @param {string[]} errors mutated list
 * @param {{banExamGuide?: boolean}} opts
 */
function validateAwsDocRef(url, qid, errors, opts) {
  opts = opts || {};
  qid = qid || '';
  const ref = String(url || '').trim();
  if (!ref) {
    errors.push(qid + ': missing or empty ref');
    return;
  }
  checkRedirectDenylist(ref, qid, errors);
  let parsed;
  try {
    parsed = new URL(ref);
  } catch (err) {
    errors.push(qid + ': invalid ref URL');
    return;
  }
  if (parsed.protocol !== 'https:') {
    errors.push(qid + ': ref must use https: ' + ref);
    return;
  }
  if (!ALLOWED_HOSTS[parsed.hostname]) {
    errors.push(qid + ': ref hostname not allow-listed: ' + parsed.hostname + ' (' + qid + ')');
  }
  if (opts.banExamGuide && parsed.hostname === 'docs.aws.amazon.com' && parsed.pathname.indexOf(EXAM_GUIDE_PATH_PREFIX) === 0) {
    errors.push(qid + ': ref must not point at the AIF exam guide: ' + ref);
  }
}

module.exports = {
  ALLOWED_HOSTS,
  validateAwsDocRef,
  checkRedirectDenylist,
  pathKeyFromUrl
};