#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const BANK_PATH = path.join(__dirname, '../data/aws-aif-questions.js');
const SUB_TAGS = path.join(__dirname, 'aws-aif-sub-tags-65a.json');

global.window = {};
require(path.join(__dirname, '../data/aws-aif-task-topics.js'));

const TASK_TOPICS = global.window.AWS_AIF_TASK_TOPICS;

function visibleOptionLength(o) {
  return String(o || '')
    .replace(/[\u200b-\u200d\ufeff]/g, '')
    .trim()
    .length;
}

function cleanOptionText(s) {
  return String(s || '')
    .replace(/\s*\(best fit\)\s*/gi, '')
    .replace(/(, as described)+$/i, ', as described')
    .replace(/, as described, as described/gi, ', as described')
    .replace(/, in this case$/i, '')
    .replace(/ for the team$/i, '')
    .replace(/ on AWS$/i, '')
    .trim();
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
  const reason = 'it is a weaker fit for this scenario than the keyed answer.';
  const distractor = pickStrongestDistractor(q);
  if (!distractor) {
    return;
  }
  q.explain = first + ' Strongest distractor: "' + distractor + '" — ' + reason;
}

const NEW_COMPARISON = [
  {
    id: 'aws_aif-0071',
    mode: 'comparison',
    obj: '1.3',
    sub: '1.3.f',
    level: 2,
    ref: 'https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality-metrics.html',
    q: 'When false negatives are especially costly, which classification metric should the team prioritize improving?',
    options: [
      'Recall (sensitivity), measuring how many actual positives the model catches',
      'Accuracy alone on a balanced dataset without segment breakdowns',
      'Mean absolute error treating class labels as continuous dollar amounts',
      'Total training epoch count logged in experiment tracking metadata'
    ],
    correct: 0,
    explain:
      'Recall measures coverage of true positives; optimize it when misses are expensive. Strongest distractor: "Accuracy alone on a balanced dataset without segment breakdowns" — accuracy can hide poor recall on rare fraud.'
  },
  {
    id: 'aws_aif-0072',
    mode: 'comparison',
    obj: '1.1',
    sub: '1.1.c',
    level: 2,
    ref: 'https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html',
    q: 'Which inference pattern scores one user request at a time with low latency?',
    options: [
      'Real-time (online) inference on a persistent HTTPS endpoint',
      'Batch transform jobs that score large S3 files asynchronously overnight',
      'Offline hyperparameter tuning experiments over many training trials',
      'Monthly manual exports of predictions emailed as spreadsheet attachments'
    ],
    correct: 0,
    explain:
      'Real-time endpoints serve interactive traffic. Strongest distractor: "Batch transform jobs that score large S3 files asynchronously overnight" — batch suits large backlogs, not single-click UX.'
  },
  {
    id: 'aws_aif-0073',
    mode: 'comparison',
    obj: '1.2',
    sub: '1.2.b',
    level: 2,
    ref: 'https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html',
    q: 'Which problem is usually a better fit for deterministic rules than training a new ML model?',
    options: [
      'Validating payment card numbers with published checksum algorithms',
      'Ranking millions of product recommendations from sparse click history',
      'Detecting novel image defects on a factory line with uneven lighting',
      'Forecasting hourly energy demand from weather and calendar features'
    ],
    correct: 0,
    explain:
      'Checksum rules are exact and auditable; ML adds little value. Strongest distractor: "Ranking millions of product recommendations from sparse click history" — personalization benefits from learned models.'
  },
  {
    id: 'aws_aif-0074',
    mode: 'comparison',
    obj: '1.3',
    sub: '1.3.f',
    level: 2,
    ref: 'https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality-metrics.html',
    q: 'A balanced spam filter must limit both missed spam and false blocks. Which metric pair is most informative?',
    options: [
      'Precision and recall, often summarized with F1 when both matter',
      'Peak GPU temperature readings during the training job only',
      'S3 bucket name length compared across experiment branches',
      'CloudTrail event rate unrelated to labeled evaluation outcomes'
    ],
    correct: 0,
    explain:
      'Precision/recall trade off false positives vs false negatives; F1 balances them. Strongest distractor: "CloudTrail event rate unrelated to labeled evaluation outcomes" — audit volume is not a classifier metric.'
  },
  {
    id: 'aws_aif-0075',
    mode: 'comparison',
    obj: '2.1',
    sub: '2.1.d',
    level: 1,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html',
    q: 'Besides model choice, what operational input most directly scales Bedrock spend?',
    options: [
      'Billable tokens in prompts and completions per InvokeModel call',
      'Number of Route 53 hosted zones registered in the same AWS account',
      'Count of IAM users with console access unrelated to model APIs',
      'Physical rack units occupied by on-premises backup tape libraries'
    ],
    correct: 0,
    explain:
      'Token usage drives inference cost. Strongest distractor: "Count of IAM users with console access unrelated to model APIs" — IAM user count is not metered per token.'
  },
  {
    id: 'aws_aif-0076',
    mode: 'comparison',
    obj: '2.1',
    sub: '2.1.e',
    level: 2,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html',
    q: 'Context engineering for LLMs primarily addresses which constraint?',
    options: [
      'Finite context windows and what evidence fits inside one prompt',
      'Mandatory quarterly foundation-model pretraining from public web crawls',
      'Replacing TLS encryption on Bedrock HTTPS endpoints with plain HTTP',
      'Eliminating IAM permissions because models run inside the VPC only'
    ],
    correct: 0,
    explain:
      'Teams curate snippets that fit token limits while preserving task signal. Strongest distractor: "Mandatory quarterly foundation-model pretraining from public web crawls" — inference does not retrain the FM each query.'
  },
  {
    id: 'aws_aif-0077',
    mode: 'comparison',
    obj: '2.1',
    sub: '2.1.a',
    level: 1,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html',
    q: 'Which phrase best describes a foundation model (FM)?',
    options: [
      'A large pretrained model adaptable to many downstream tasks via prompting or tuning',
      'A spreadsheet macro that sums columns without any neural network layers',
      'A hardware load balancer distributing HTTP requests across EC2 instances',
      'An IAM policy document listing allowed API actions for developers'
    ],
    correct: 0,
    explain:
      'FMs are broad pretrained models reused across tasks. Strongest distractor: "A hardware load balancer distributing HTTP requests across EC2 instances" — networking gear, not an FM.'
  },
  {
    id: 'aws_aif-0078',
    mode: 'comparison',
    obj: '2.2',
    sub: '2.2.b',
    level: 2,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html',
    q: 'Model hallucination in GenAI most often means what?',
    options: [
      'Confident-sounding output that is factually wrong or unsupported by sources',
      'Automatic rotation of KMS keys backing encrypted model artifacts',
      'GPU thermal throttling during unusually long training jobs',
      'S3 lifecycle expiration deleting old inference log objects'
    ],
    correct: 0,
    explain:
      'Hallucinations are plausible but incorrect generations. Strongest distractor: "GPU thermal throttling during unusually long training jobs" — hardware throttling, not fabricated facts.'
  },
  {
    id: 'aws_aif-0079',
    mode: 'comparison',
    obj: '2.3',
    sub: '2.3.a',
    level: 1,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html',
    q: 'Amazon Bedrock is primarily which type of AWS offering?',
    options: [
      'A managed generative AI service exposing multiple foundation models through APIs',
      'A physical tape library appliance shipped to your data center loading dock',
      'A domain registrar selling public DNS names for marketing websites',
      'A batch-only analytics database replacing every operational OLTP store'
    ],
    correct: 0,
    explain:
      'Bedrock delivers managed FM access. Strongest distractor: "A domain registrar selling public DNS names for marketing websites" — Route 53 domains, not Bedrock.'
  },
  {
    id: 'aws_aif-0080',
    mode: 'comparison',
    obj: '2.3',
    sub: '2.3.d',
    level: 2,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html',
    q: 'When is Amazon Bedrock provisioned throughput usually the best fit?',
    options: [
      'Steady high-volume production traffic needing reserved model capacity',
      'One-off exploratory prompts from a single developer laptop per month',
      'Static marketing pages served from Amazon S3 without any model calls',
      'ICMP health checks between subnets that never invoke generative APIs'
    ],
    correct: 0,
    explain:
      'Provisioned throughput commits capacity for predictable load. Strongest distractor: "One-off exploratory prompts from a single developer laptop per month" — on-demand suits sporadic use.'
  }
];

const ID_PATCHES = {
  'aws_aif-0005': { mode: 'exam' },
  'aws_aif-0010': {
    options: [
      'Tokenizing raw text into units the model vocabulary can represent',
      'Normalizing letter case and punctuation when tasks require consistency',
      'Assigning unique Elastic IP addresses to each sentence in the corpus',
      'Rotating root-account access keys whenever the tokenizer cache rebuilds',
      'Mounting dedicated EBS volumes per comma character in CSV training exports'
    ],
    explain:
      'Tokenization and normalization prepare text for modeling. Strongest distractor: "Rotating root-account access keys whenever the tokenizer cache rebuilds" — key rotation is unrelated to NLP preprocessing.'
  },
  'aws_aif-0020': { sub: '1.2.a' },
  'aws_aif-0028': {
    q: 'Order these classic ML lifecycle phases from earliest to latest.',
    options: ['Problem definition', 'Data collection', 'Model training', 'Deployment', 'Monitoring'],
    correctOrder: [0, 1, 2, 3, 4],
    explain:
      'Frame the problem, gather data, train, deploy, then monitor production behavior. Strongest distractor: "Deployment" — serving before training would expose an untrained model.'
  },
  'aws_aif-0030': {
    q: 'Order responsible MLOps steps before sending most production traffic to a new model version.',
    options: [
      'Offline evaluation on holdout data',
      'Fairness or bias review on important customer segments',
      'Canary deployment to a small traffic slice',
      'Gradual traffic shift or full cutover after canary success'
    ],
    correctOrder: [0, 1, 2, 3],
    explain:
      'Measure quality, review segment impacts, canary, then expand traffic. Strongest distractor: "Gradual traffic shift or full cutover after canary success" — skipping canary risks wide outages.'
  },
  'aws_aif-0042': {
    mode: 'comparison',
    topic: 'GenAI concepts',
    obj: '2.1',
    sub: '2.1.f',
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html',
    q: 'Which description best captures agentic AI on Amazon Bedrock compared with a single-turn completion?',
    options: [
      'A Bedrock Agent planning multi-step work and calling tools through action groups',
      'A one-shot InvokeModel response with no tools, memory, or orchestration loop',
      'A SageMaker training job fine-tuning embeddings without any runtime planner',
      'An S3 lifecycle rule transitioning objects to Glacier without model reasoning'
    ],
    correct: 0,
    explain:
      'Agentic systems iterate toward goals with tools and memory. Strongest distractor: "A one-shot InvokeModel response with no tools, memory, or orchestration loop" — completions alone lack goal-directed tool use.'
  },
  'aws_aif-0050': {
    obj: '1.3',
    sub: '1.3.f',
    mode: 'exam',
    topic: 'ML development lifecycle',
    q: 'A fraud team cares more about catching fraud than avoiding extra manual reviews. Which metric should they emphasize?',
    options: [
      'Recall on the fraudulent class, even if precision drops slightly',
      'Training loss on the final epoch without any holdout evaluation',
      'Average EC2 instance memory utilization during batch scoring jobs',
      'Number of S3 object tags applied to exported prediction CSV files'
    ],
    correct: 0,
    explain:
      'High recall limits missed fraud when false negatives are costly. Strongest distractor: "Training loss on the final epoch without any holdout evaluation" — loss alone ignores class-specific error costs.'
  },
  'aws_aif-0051': {
    correct: 0,
    options: [
      'Lowering inference temperature toward more deterministic token sampling',
      'Embedding long-lived IAM access keys directly inside application source code',
      'Raising max output tokens without regard to latency or cost budgets',
      'Disabling CloudTrail logging for Bedrock InvokeModel management events'
    ],
    explain:
      'Lower temperature reduces randomness in generated wording. Strongest distractor: "Raising max output tokens without regard to latency or cost budgets" — caps length but does not control randomness.'
  },
  'aws_aif-0053': {
    obj: '2.1',
    sub: '2.1.d',
    q: 'For pay-per-use Bedrock inference, which usage measure most directly maps to monthly spend?',
    options: [
      'Billable input and output tokens recorded for each model invocation',
      'Count of Guardrails policies defined even when never attached to calls',
      'Number of IAM roles in the account that could theoretically call Bedrock',
      'Total size of CloudTrail log files stored unrelated to model traffic'
    ],
    correct: 0,
    explain:
      'Inference billing is primarily token-based. Strongest distractor: "Count of Guardrails policies defined even when never attached to calls" — policy count is not a usage meter.'
  },
  'aws_aif-0056': {
    q: 'Which TWO workflows are poor primary fits for unmanaged GenAI without authoritative retrieval and controls? (Select TWO)',
    options: [
      'Certifying legally binding contract language without source citations',
      'Posting audited general-ledger journal entries from regulated charts of accounts',
      'Suggesting first-draft FAQ answers grounded in an indexed knowledge base',
      'Summarizing internal meeting notes with links to cited source documents',
      'Proposing marketing headline ideas for human editors to refine before publish'
    ],
    correct: [0, 1],
    explain:
      'Legal attestations and ledger posting need authoritative systems, not probabilistic drafts alone. Strongest distractor: "Proposing marketing headline ideas for human editors to refine before publish" — acceptable with human review.'
  },
  'aws_aif-0057': {
    obj: '2.3',
    sub: '2.3.d',
    topic: 'AWS GenAI infrastructure',
    q: 'For consistently high Bedrock traffic in production, which capacity choice is usually best?',
    options: [
      'Provisioned throughput reserving model units for predictable invocation volume',
      'Relying only on default on-demand throttling with no capacity planning',
      'Disabling all model logging to avoid storing any inference metadata',
      'Routing prompts over the public internet without TLS or IAM authentication'
    ],
    correct: 0,
    explain:
      'Provisioned throughput commits capacity for steady production load. Strongest distractor: "Relying only on default on-demand throttling with no capacity planning" — risks throttling under sustained demand.'
  },
  'aws_aif-0055': {
    type: 'multi',
    q: 'When GenAI drafts outward-facing marketing claims, which TWO governance practices are essential? (Select TWO)',
    options: [
      'Applying Bedrock Guardrails or equivalent content filters on prompts and outputs',
      'Publishing raw model output without editorial or compliance checks',
      'Removing all brand and legal guidelines from system prompts',
      'Human review before publication against policy and factual accuracy',
      'Disabling all logging so reviewers cannot trace prompt versions'
    ],
    correct: [0, 3],
    explain:
      'Filters and human review reduce harmful or non-compliant claims. Strongest distractor: "Publishing raw model output without editorial or compliance checks" — risks false or off-brand content.'
  },
  'aws_aif-0069': {
    q: 'Which statement about Amazon Bedrock foundation model access in commercial AWS Regions is accurate?',
    options: [
      'Most models are available on first successful use once IAM allows Bedrock and required marketplace actions; Anthropic models may need a one-time use case form',
      'Every commercial account must open the Bedrock Model access page before any InvokeModel call in that Region',
      'Foundation models stay disabled until you purchase dedicated Bedrock hardware per model ID',
      'Commercial Regions require the same GovCloud Model access console workflow for all providers'
    ],
    correct: 0,
  explain:
      'Commercial Regions enable most models on first use; the separate Model access console page is for AWS GovCloud (US). Anthropic models may require a one-time use case submission. Strongest distractor: "Every commercial account must open the Bedrock Model access page before any InvokeModel call in that Region" — that workflow targets GovCloud, not standard commercial Regions.'
  }
};

function applyTopic(q) {
  if (q.obj && TASK_TOPICS[q.obj]) {
    q.topic = TASK_TOPICS[q.obj];
  }
}

function main() {
  const subMap = JSON.parse(fs.readFileSync(SUB_TAGS, 'utf8'));
  subMap['aws_aif-0020'].sub = '1.2.a';
  subMap['aws_aif-0020'].why = 'Amazon Transcribe speech-to-text use case (1.2.a)';

  global.window = {};
  delete require.cache[path.resolve(BANK_PATH)];
  require(BANK_PATH);
  const bank = global.window.QUESTION_BANK_AWS_AIF;
  const byId = {};
  bank.forEach(function (q) {
    byId[q.id] = q;
  });

  NEW_COMPARISON.forEach(function (nq) {
    if (!byId[nq.id]) {
      bank.push(nq);
      byId[nq.id] = nq;
    }
  });

  bank.forEach(function (q) {
    if (subMap[q.id]) {
      q.sub = subMap[q.id].sub;
      const dot = q.sub.indexOf('.');
      if (dot > 0) {
        q.obj = q.sub.slice(0, dot + 1) + q.sub.split('.')[1];
      }
    }
    if (q.sub) {
      const parts = q.sub.split('.');
      if (parts.length >= 2) {
        q.obj = parts[0] + '.' + parts[1];
      }
    }
    const patch = ID_PATCHES[q.id];
    if (patch) {
      Object.keys(patch).forEach(function (k) {
        patch[k] != null && (q[k] = patch[k]);
      });
    }
    applyTopic(q);
    sanitize: {
      if (q.options) {
        q.options = q.options.map(cleanOptionText);
      }
    }
    if ((q.type || 'single') === 'single') {
      balanceSingleLengths(q);
    }
    if (q.type !== 'order') {
      const pinnedExplain = ID_PATCHES[q.id] && ID_PATCHES[q.id].explain;
      if (!pinnedExplain) {
        fixExplainQuote(q);
      }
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

  const exam = bank.filter(function (q) {
    return q.mode === 'exam';
  }).length;
  const comp = bank.filter(function (q) {
    return q.mode === 'comparison';
  }).length;
  const topics = new Set(bank.map(function (q) {
    return q.topic;
  }));
  console.log('Wrote', bank.length, 'items; exam', exam, 'comparison', comp, 'topics', topics.size);
}

main();