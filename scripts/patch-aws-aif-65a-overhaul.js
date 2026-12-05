#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const BANK_PATH = path.join(__dirname, '../data/aws-aif-questions.js');

function visibleOptionLength(o) {
  return String(o || '')
    .replace(/[\u200b-\u200d\ufeff]/g, '')
    .trim()
    .length;
}

function cleanOptionText(s) {
  return String(s || '')
    .replace(/\s*\(best fit\)\s*/gi, '')
    .replace(/, as described$/i, '')
    .replace(/, in this case$/i, '')
    .replace(/ for the team$/i, '')
    .replace(/ on AWS$/i, '')
    .trim();
}

function sanitizeOptions(q) {
  if (!q.options) {
    return;
  }
  q.options = q.options.map(cleanOptionText);
}

function isCorrect(q, idx) {
  if (q.type === 'multi') {
    return Array.isArray(q.correct) && q.correct.indexOf(idx) >= 0;
  }
  return q.correct === idx;
}

function wrongOptions(q) {
  return (q.options || []).map(function (o, i) {
    return { o: o, i: i };
  }).filter(function (x) {
    return !isCorrect(q, x.i);
  });
}

function extendOption(text, minLen) {
  let s = String(text).trim();
  const tails = [', as described', ', in this case', ' for the team', ' on AWS'];
  let ti = 0;
  while (visibleOptionLength(s) < minLen && ti < tails.length) {
    s += tails[ti++];
  }
  return s;
}

function balanceSingleLengths(q) {
  if ((q.type || 'single') !== 'single' || !q.options || q.options.length < 2) {
    return;
  }
  for (let round = 0; round < 16; round++) {
    const lens = q.options.map(visibleOptionLength);
    const sl = Math.min.apply(null, lens);
    const ll = Math.max.apply(null, lens);
    const shortestIdx = lens
      .map(function (len, i) {
        return len === sl ? i : -1;
      })
      .filter(function (i) {
        return i >= 0;
      });
    const longestIdx = lens
      .map(function (len, i) {
        return len === ll ? i : -1;
      })
      .filter(function (i) {
        return i >= 0;
      });

    if (shortestIdx.length === 1 && shortestIdx[0] === q.correct) {
      const wrongLens = wrongOptions(q)
        .map(function (x) {
          return lens[x.i];
        })
        .sort(function (a, b) {
          return a - b;
        });
      const target = wrongLens[0] != null ? wrongLens[0] : sl + 6;
      q.options[q.correct] = extendOption(q.options[q.correct], target);
      continue;
    }
    if (longestIdx.length === 1 && longestIdx[0] === q.correct) {
      const wrong = wrongOptions(q).sort(function (a, b) {
        return lens[b.i] - lens[a.i];
      })[0];
      if (wrong && lens[wrong.i] < ll) {
        q.options[wrong.i] = extendOption(q.options[wrong.i], ll);
      }
      continue;
    }
    break;
  }
}

function pickStrongestDistractor(q) {
  const wrong = wrongOptions(q);
  wrong.sort(function (a, b) {
    return visibleOptionLength(b.o) - visibleOptionLength(a.o);
  });
  return wrong[0] ? wrong[0].o : '';
}

function fixExplainQuote(q) {
  if (!q.explain || q.type === 'order') {
    return;
  }
  const first = String(q.explain).split(/Strongest distractor:/)[0].trim();
  const tailMatch = String(q.explain).match(/Strongest distractor:[\s\S]*?—\s*(.+)$/);
  const reason = tailMatch ? tailMatch[1].trim() : 'it does not fit the scenario as well.';
  const distractor = pickStrongestDistractor(q);
  if (!distractor) {
    return;
  }
  q.explain = first + ' Strongest distractor: "' + distractor + '" — ' + reason;
}

const REF_FIX = {
  'aws_aif-0001': 'https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html',
  'aws_aif-0020': 'https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html',
  'aws_aif-0025': 'https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html',
  'aws_aif-0026': 'https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html',
  'aws_aif-0028': 'https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html',
  'aws_aif-0038': 'https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models.html'
};

const SUB_FIX = {
  'aws_aif-0004': { obj: '1.1', sub: '1.1.c' },
  'aws_aif-0014': { obj: '1.2', sub: '1.2.d' },
  'aws_aif-0020': { obj: '1.2', sub: '1.2.b' },
  'aws_aif-0040': { obj: '2.1', sub: '2.1.a' },
  'aws_aif-0041': { obj: '2.1', sub: '2.1.a' },
  'aws_aif-0042': { obj: '2.1', sub: '2.1.a' },
  'aws_aif-0046': { obj: '2.2', sub: '2.2.b' },
  'aws_aif-0047': { obj: '2.1', sub: '2.1.c' },
  'aws_aif-0053': { obj: '2.1', sub: '2.1.d' },
  'aws_aif-0058': { obj: '2.1', sub: '2.1.e' }
};

const ID_PATCHES = {
  'aws_aif-0004': {
    options: [
      'Online inference scoring new data with a deployed production model',
      'Hyperparameter tuning jobs searching learning rates on training data',
      'Feature engineering pipelines building columns before model training',
      'Data labeling workflows assigning ground-truth tags to raw examples'
    ],
    correct: 0
  },
  'aws_aif-0013': {
    options: [
      'Amazon Textract for layout-aware OCR on scanned PDF documents',
      'Amazon Comprehend for managed NLP entity detection on ticket text',
      'Amazon Kendra for enterprise semantic search across indexed manuals',
      'Amazon Lex for conversational intent and slot fulfillment dialogs'
    ],
    correct: 1
  },
  'aws_aif-0014': {
    options: [
      'Running Amazon Comprehend sentiment analysis on plain-text support tickets',
      'Indexing PDF manuals for semantic search with Amazon Kendra enterprise search',
      'Flagging unsafe user-uploaded images in a moderation review queue',
      'Transcribing call-center audio to text using Amazon Transcribe batch jobs'
    ],
    correct: 2
  },
  'aws_aif-0019': {
    options: [
      'Amazon Connect for cloud contact-center telephony and routing flows',
      'Amazon Polly for neural text-to-speech audio synthesis from plain text',
      'Amazon Kendra for intelligent enterprise search across document indexes',
      'Amazon Lex for conversational interfaces with intents and slot fulfillment'
    ],
    correct: 3
  },
  'aws_aif-0020': {
    options: [
      'Amazon Transcribe for automatic speech recognition on call audio',
      'Amazon Polly neural text-to-speech for scripted voice announcements',
      'Amazon Comprehend topic modeling on existing chat transcript text',
      'Amazon Translate batch localization of support article knowledge bases'
    ],
    correct: 0
  },
  'aws_aif-0021': {
    options: [
      'Amazon Comprehend for NLP entity and sentiment analysis APIs',
      'Amazon Translate for neural machine translation across many languages',
      'Amazon Polly for converting written articles into spoken audio output',
      'Amazon Transcribe for converting spoken audio into searchable transcripts'
    ],
    correct: 1
  },
  'aws_aif-0042': {
    topic: 'Agentic AI',
    obj: '2.1',
    sub: '2.1.f',
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html',
    q: 'Which description best captures agentic AI on Amazon Bedrock compared with a single-turn text completion?',
    options: [
      'A Bedrock Agent orchestrating multi-step tasks with tool APIs via action groups',
      'A one-shot InvokeModel call returning static text with no tool or memory orchestration',
      'A SageMaker training job fine-tuning embeddings without any runtime planning loop',
      'An S3 lifecycle rule transitioning objects to Glacier without model reasoning'
    ],
    correct: 0,
    explain:
      'Agentic systems plan steps, call tools, and iterate toward goals. Strongest distractor: "A one-shot InvokeModel call returning static text with no tool or memory orchestration" — completion alone lacks goal-directed tool use.'
  },
  'aws_aif-0048': {
    sub: '2.1.b',
    obj: '2.1',
    options: [
      'Natural language text generations such as summaries and replies',
      'Synthetic images generated from prompts or reference visual inputs',
      'Structured tabular feature vectors exported for gradient-boosted trees',
      'BGP route table entries advertised by edge routers during convergence',
      'SHA-256 checksum digests of raw files stored for deduplication only'
    ],
    correct: [0, 1]
  },
  'aws_aif-0053': {
    obj: '2.1',
    sub: '2.1.d',
    options: [
      'Number of Guardrails policies attached without measuring invoked token volume',
      'Provisioned versus on-demand SageMaker instance families for hosting only',
      'Count of enabled Amazon Bedrock foundation models shown in the catalog',
      'Billable input and output token counts recorded for each inference request'
    ],
    correct: 3
  },
  'aws_aif-0069': {
    obj: '2.3',
    sub: '2.3.a',
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html',
    q: 'Before developers in a commercial Region invoke certain Anthropic Claude models in Amazon Bedrock for the first time in an AWS account, which requirement typically applies?',
    options: [
      'Submit first-time use case details for the Anthropic model (or inherit org management-account approval)',
      'Disable all default Bedrock model access in every Region before opening the model catalog',
      'Purchase a dedicated Bedrock hardware cluster for each model ID in the account',
      'Enable every Bedrock model in all Regions before reviewing Anthropic use-case forms'
    ],
    correct: 0,
    explain:
      'Anthropic models before Claude Opus 4.7 need a one-time use case submission per account (or org inheritance); most other models are enabled on first use with Marketplace IAM permissions. Strongest distractor: "Disable all default Bedrock model access in every Region before opening the model catalog" — commercial Regions enable many models on first use; there is no global disable step.'
  },
  'aws_aif-0057': { obj: '2.3', sub: '2.3.c', level: 2 },
  'aws_aif-0070': {
    options: [
      'Storing database passwords as hard-coded Lambda environment variable strings',
      'Disabling AWS CloudTrail logging to reduce perceived operational alert volume',
      'Private VPC connectivity, scoped IAM, Bedrock Guardrails, and audit logging',
      'Exposing anonymous public HTTPS endpoints without encryption or authentication'
    ],
    correct: 2
  },
  'aws_aif-0049': {
    type: 'multi',
    q: 'Which TWO use cases are strong GenAI fits compared with rigid templates alone? (Select TWO)',
    options: [
      'Parsing fixed-width mainframe logs with deterministic regular-expression rules only',
      'Drafting varied customer email responses from policy snippets',
      'Computing exact payroll tax withholdings from statute formulas',
      'Brainstorming marketing taglines with optional human editor refinement',
      'Translating relational schema DDL scripts between engines verbatim'
    ],
    correct: [1, 3]
  }
};

function applyPatch(q) {
  if (REF_FIX[q.id]) {
    q.ref = REF_FIX[q.id];
  }
  if (SUB_FIX[q.id]) {
    q.obj = SUB_FIX[q.id].obj;
    q.sub = SUB_FIX[q.id].sub;
  }
  const p = ID_PATCHES[q.id];
  if (p) {
    Object.keys(p).forEach(function (k) {
      if (p[k] != null) {
        q[k] = p[k];
      }
    });
  }
}

function main() {
  global.window = {};
  delete require.cache[path.resolve(BANK_PATH)];
  require(BANK_PATH);
  const bank = global.window.QUESTION_BANK_AWS_AIF;

  bank.forEach(function (q) {
    sanitizeOptions(q);
    applyPatch(q);
    sanitizeOptions(q);
    if ((q.type || 'single') === 'single') {
      balanceSingleLengths(q);
    }
    fixExplainQuote(q);
  });

  const filtered = bank.filter(function (q) {
    return q.id !== 'aws_aif-0071';
  });
  bank.length = 0;
  filtered.forEach(function (q) {
    bank.push(q);
  });

  bank.forEach(function (q) {
    if ((q.type || 'single') === 'single') {
      balanceSingleLengths(q);
    }
    if (q.type !== 'order') {
      fixExplainQuote(q);
    }
  });

  bank.sort(function (a, b) {
    return a.id.localeCompare(b.id);
  });

  const body = JSON.stringify(bank, null, 2);
  const out =
    '/**\n * AWS Certified AI Practitioner (AIF-C01) — phase 65a (domains 1–2).\n */\n' +
    'window.QUESTION_BANK_AWS_AIF = ' +
    body +
    ';\n';
  fs.writeFileSync(BANK_PATH, out, 'utf8');
  console.log('Patched', bank.length, 'questions');
}

main();