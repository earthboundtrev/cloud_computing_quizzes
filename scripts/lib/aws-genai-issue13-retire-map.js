'use strict';

/** Section 5.1 retire → keeper (genai-ramp-XXX keys). */
module.exports.ISSUE13_RETIRE_MAP = {
  'genai-ramp-142': 'genai-ramp-001',
  'genai-ramp-154': 'genai-ramp-005',
  'genai-ramp-148': 'genai-ramp-063',
  'genai-ramp-140': 'genai-ramp-070',
  'genai-ramp-152': 'genai-ramp-072',
  'genai-ramp-107': 'genai-ramp-086',
  'genai-ramp-125': 'genai-ramp-086',
  'genai-ramp-153': 'genai-ramp-087',
  'genai-ramp-106': 'genai-ramp-096',
  'genai-ramp-157': 'genai-ramp-099',
  'genai-ramp-114': 'genai-ramp-102',
  'genai-ramp-132': 'genai-ramp-102',
  'genai-ramp-110': 'genai-ramp-081',
  'genai-ramp-128': 'genai-ramp-081',
  'genai-ramp-146': 'genai-ramp-081',
  'genai-ramp-108': 'genai-ramp-144',
  'genai-ramp-126': 'genai-ramp-144',
  'genai-ramp-120': 'genai-ramp-098',
  'genai-ramp-138': 'genai-ramp-098',
  'genai-ramp-130': 'genai-ramp-112',
  'genai-ramp-131': 'genai-ramp-113',
  'genai-ramp-133': 'genai-ramp-115',
  'genai-ramp-137': 'genai-ramp-119',
  'genai-ramp-134': 'genai-ramp-116',
  'genai-ramp-127': 'genai-ramp-002',
  'genai-ramp-129': 'genai-ramp-111',
  'genai-ramp-135': 'genai-ramp-117',
  'genai-ramp-118': 'genai-ramp-093',
  'genai-ramp-136': 'genai-ramp-093',
  'genai-ramp-121': 'genai-ramp-099',
  'genai-ramp-139': 'genai-ramp-099',
  'genai-ramp-147': 'genai-ramp-065',
  'genai-ramp-143': 'genai-ramp-055',
  'genai-ramp-155': 'genai-ramp-082',
  'genai-ramp-123': 'genai-ramp-141',
  'genai-ramp-159': 'genai-ramp-141',
  'genai-ramp-122': 'genai-ramp-070',
  'genai-ramp-158': 'genai-ramp-070',
  'genai-ramp-124': 'genai-ramp-096',
  'genai-ramp-145': 'genai-ramp-002',
  'genai-ramp-151': 'genai-ramp-115',
  'genai-ramp-109': 'genai-ramp-002',
  'genai-ramp-150': 'genai-ramp-004',
  'genai-main-0101': 'genai-ramp-241'
};

/** Section 5.3 retag: id → { obj, sub? } */
module.exports.ISSUE13_RETAG = {
  'genai-ramp-007': { obj: '2.1', sub: '2.1.6' },
  'genai-ramp-004': { obj: '1.6', sub: '1.6.6' },
  'genai-ramp-078': { obj: '4.1', sub: '4.1.2' },
  'genai-main-0036': { obj: '1.4', sub: '1.4.2' },
  'genai-gap66-15-008': { obj: '1.4', sub: '1.4.2' },
  'genai-gap66-15-016': { obj: '1.4', sub: '1.4.2' },
  'genai-main-0041': { obj: '1.4', sub: '1.4.4' },
  'genai-main-0066': { obj: '1.4', sub: '1.4.5' },
  'genai-main-0070': { obj: '1.4', sub: '1.4.5' },
  'genai-ramp-028': { obj: '1.4', sub: '1.4.5' },
  'genai-ramp-089': { obj: '1.2', sub: '1.2.4' },
  'genai-main-0046': { obj: '2.4', sub: '2.4.1' },
  'genai-main-0058': { obj: '2.4', sub: '2.4.2' },
  'genai-main-0060': { obj: '2.4', sub: '2.4.2' },
  'genai-main-0051': { obj: '4.1', sub: '4.1.2' },
  'genai-main-0065': { obj: '4.1', sub: '4.1.2' },
  'genai-ramp-002': { obj: '4.1', sub: '4.1.1' },
  'genai-ramp-013': { obj: '4.1', sub: '4.1.3' },
  'genai-ramp-034': { obj: '4.2', sub: '4.2.4' },
  'genai-ramp-054': { obj: '4.3', sub: '4.3.2' },
  'genai-scenario-0005': { obj: '4.3', sub: '4.3.2' },
  'genai-ramp-010': { obj: '1.4', sub: '1.4.5' },
  'genai-scenario-0002': { obj: '1.4', sub: '1.4.5' },
  'genai-ramp-112': { obj: '1.4', sub: '1.4.3' },
  'genai-ramp-040': { obj: '1.5', sub: '1.5.2' },
  'genai-ramp-072': { obj: '1.5', sub: '1.5.2' },
  'genai-ramp-116': { obj: '1.5', sub: '1.5.2' },
  'genai-ramp-080': { obj: '1.5', sub: '1.5.1' },
  'genai-ramp-150': { obj: '2.5', sub: '2.5.2' },
  'genai-ramp-105': { obj: '1.5', sub: '1.5.1' },
  'genai-scenario-0007': { obj: '1.5', sub: '1.5.4' },
  'genai-ramp-009': { obj: '3.1', sub: '3.1.2' },
  'genai-ramp-068': { obj: '3.1', sub: '3.1.1' },
  'genai-ramp-117': { obj: '3.1', sub: '3.1.3' },
  'genai-ramp-015': { obj: '3.2', sub: '3.2.1' },
  'genai-ramp-103': { obj: '3.2', sub: '3.2.1' },
  'genai-ramp-017': { obj: '2.1', sub: '2.1.3' },
  'genai-ramp-029': { obj: '2.1', sub: '2.1.3' },
  'genai-ramp-099': { obj: '4.1', sub: '4.1.3' },
  'genai-main-0050': { obj: '5.1', sub: '5.1.2' },
  'genai-main-0126': { obj: '5.1', sub: '5.1.6' },
  'genai-main-0127': { obj: '5.1', sub: '5.1.1' }
};

/** Replace stale 302 ref URLs (section 5.6). */
module.exports.ISSUE13_REF_REPLACEMENTS = {
  'https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/service-quotas.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/responsible-use.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/agents-prepare.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/logging.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-troubleshooting.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/agents-kb.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/bedrock-regions.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-api.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-create.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/on-demand-throughput.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/on-demand.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models-training.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/agents-action-group.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-jobs.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-automatic.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/agents-trace.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/custom-model-job.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-api.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-api-retrieve.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html',
  'https://docs.aws.amazon.com/bedrock/latest/userguide/inference-request-response.html':
    'https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html'
};