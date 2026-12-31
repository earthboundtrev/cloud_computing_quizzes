#!/usr/bin/env node
'use strict';

const { AWS_GENAI_SKILLS } = require('./lib/aws-genai-skills');

if (!Array.isArray(AWS_GENAI_SKILLS) || AWS_GENAI_SKILLS.length !== 98) {
  console.error('Expected 98 official AIP-C01 skills, got', AWS_GENAI_SKILLS && AWS_GENAI_SKILLS.length);
  process.exit(1);
}

const seen = new Set();
AWS_GENAI_SKILLS.forEach(function (id) {
  if (!/^\d+\.\d+\.\d+$/.test(id)) {
    console.error('Invalid skill id', id);
    process.exit(1);
  }
  if (seen.has(id)) {
    console.error('Duplicate skill', id);
    process.exit(1);
  }
  seen.add(id);
});

console.log('✓ AWS GenAI skills fixture (' + AWS_GENAI_SKILLS.length + ' skills)');