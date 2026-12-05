'use strict';

function stemHasQuestionOrInstruction(stem) {
  const s = String(stem || '').trim();
  if (!s.length) {
    return false;
  }
  if (/\?\s*$/.test(s) && /\b(what|which|how|when|where|why|who)\b/i.test(s)) {
    return true;
  }
  if (/\?\s*$/.test(s) && /\b(most|best|first|primary)\b/i.test(s)) {
    return true;
  }
  if (/\(pick\s+\d+\)\s*$/i.test(s)) {
    return true;
  }
  if (/\(select\s+(one|two|three|\d+)\)/i.test(s)) {
    return true;
  }
  if (/\bwhich\b/i.test(s) && (/\?\s*$/.test(s) || /\(pick/i.test(s) || /\(select/i.test(s))) {
    return true;
  }
  if (/^\s*(which|what|how|when|where|why)\b/i.test(s) && /\?\s*$/.test(s)) {
    return true;
  }
  if (/\b(choose|select)\s+(the|one|two|three)\b/i.test(s)) {
    return true;
  }
  if (/\bwhat should\b/i.test(s) || /\bhow should\b/i.test(s) || /\bwhich (two|three)\b/i.test(s)) {
    return true;
  }
  if (/\bwhat should you\b/i.test(s) || /\bwhat (service|feature|approach|step)\b/i.test(s)) {
    return true;
  }
  if (/\b(pick|select)\s+\d+\b/i.test(s)) {
    return true;
  }
  if (/:\s*$/.test(s)) {
    return true;
  }
  if (/\b(required action|best practice|correct order|first step|next step)\?\s*$/i.test(s)) {
    return true;
  }
  if (/\bNEXT (step|check)\?\s*$/i.test(s)) {
    return true;
  }
  if (/\b(recommended|default)\b/i.test(s) && /\?\s*$/.test(s)) {
    return true;
  }
  if (/\bwhat improves\b/i.test(s) && /\?\s*$/.test(s)) {
    return true;
  }
  if (/\?\s*$/.test(s) && /\b(You|Your team|An app|A team)\b/.test(s)) {
    return true;
  }
  return false;
}

module.exports = { stemHasQuestionOrInstruction };