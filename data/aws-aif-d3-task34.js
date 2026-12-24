/**
 * AWS Certified AI Practitioner (AIF-C01) — Domain 3 task 3.4 FM evaluation.
 * IDs aws_aif-0154 through aws_aif-0178.
 */
'use strict';

module.exports = [
  {
    id: 'aws_aif-0154',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.a',
    level: 1,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-human.html',
    q: 'Human-in-the-loop evaluation of a foundation model primarily relies on what?',
    options: [
      'People rating quality, safety, or preference of model responses',
      'Automatic n-gram overlap scores computed with no reviewer input',
      'Public leaderboard ranks published from a shared benchmark run',
      'Token counts billed for each InvokeModel request in production'
    ],
    correct: 0,
    explain:
      'Human-in-the-loop evaluation uses reviewers to judge qualities such as helpfulness, tone, and safety. Strongest distractor: "Automatic n-gram overlap scores computed with no reviewer input" — overlap metrics are automatic scoring, not human review of the responses.'
  },
  {
    id: 'aws_aif-0155',
    mode: 'comparison',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.a',
    level: 1,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks.html',
    q: 'What is the main purpose of a benchmark dataset when evaluating foundation models?',
    options: [
      'Repeatable comparison of models on a shared set of test tasks',
      'Live A/B tests of production chats with real customer traffic',
      'Human pairwise ranking of tone and helpfulness on open answers',
      'Measuring monthly Bedrock spend for each application user session'
    ],
    correct: 0,
    explain:
      'Benchmarks give a shared, repeatable test set so teams can compare models or versions. Strongest distractor: "Human pairwise ranking of tone and helpfulness on open answers" — pairwise ranking is human evaluation, not a standardized benchmark dataset.'
  },
  {
    id: 'aws_aif-0156',
    type: 'multi',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.a',
    level: 2,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Which TWO Amazon Bedrock Model Evaluation job types can score foundation-model quality? (Select TWO)',
    options: [
      'Automatic jobs that compute metrics on built-in or custom prompt datasets',
      'Human-worker jobs that collect ratings from a configured work team',
      'Guardrails content-filter jobs that replace model quality scoring',
      'CloudWatch alarm jobs that count throttled InvokeModel errors in production',
      'IAM policy simulation jobs that score prompt injection resistance'
    ],
    correct: [0, 1],
    explain:
      'Bedrock evaluations include automatic metric jobs and human-worker rating jobs. Strongest distractor: "Guardrails content-filter jobs that replace model quality scoring" — Guardrails filter content at inference time; they are not a Bedrock Model Evaluation job type.'
  },
  {
    id: 'aws_aif-0157',
    type: 'order',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.a',
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Order these Bedrock model-selection evaluation steps from first to last.',
    options: [
      'Define the business task and success criteria',
      'Prepare an evaluation dataset for the candidate models',
      'Run automatic or human evaluation jobs',
      'Compare scores and review failure cases before selecting a model'
    ],
    correctOrder: [0, 1, 2, 3],
    explain:
      'Teams define the task, assemble data, run evaluation jobs, then compare results before choosing a model. Strongest distractor: "Compare scores and review failure cases before selecting a model" — comparison comes after jobs finish, not before the dataset and evaluation runs.'
  },
  {
    id: 'aws_aif-0158',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.a',
    level: 4,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'A model ranks first on a public question-answering benchmark but fails the company internal policy questions. What is the best interpretation?',
    options: [
      'The public rank already proves the model meets every internal policy requirement',
      'Internal policy questions should be dropped because they are absent from the leaderboard',
      'Public benchmarks can miss proprietary tasks, so add business-specific evaluation data',
      'Token pricing differences fully explain the gap between benchmark and policy answers'
    ],
    correct: 2,
    explain:
      'A public benchmark measures the tasks it contains; proprietary policy questions still need a business-specific evaluation set. Strongest distractor: "The public rank already proves the model meets every internal policy requirement" — leaderboard rank does not cover unpublished internal policy items the company actually asks.'
  },
  {
    id: 'aws_aif-0159',
    mode: 'comparison',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.b',
    level: 1,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks.html',
    q: 'Which metric is commonly used to score generated summaries against reference summaries?',
    options: [
      'BLEU n-gram precision designed mainly for machine translation',
      'BERTScore embedding similarity used when wording may differ',
      'LLM-as-a-judge rubric scoring that needs no reference text',
      'ROUGE overlap between generated text and reference summaries'
    ],
    correct: 3,
    explain:
      'ROUGE is the recall-oriented overlap metric commonly applied to summarization. Strongest distractor: "BLEU n-gram precision designed mainly for machine translation" — BLEU is the usual translation metric, not the default summarization overlap score.'
  },
  {
    id: 'aws_aif-0160',
    mode: 'comparison',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.b',
    level: 2,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'A team evaluates machine translation against human reference translations. Which metric fits best?',
    options: [
      'ROUGE recall overlap typically applied to summarization evaluation tasks',
      'BLEU n-gram overlap against the human reference translation texts',
      'Task completion rate for an agent that books travel reservations',
      'User satisfaction ratings collected after a support chat session'
    ],
    correct: 1,
    explain:
      'BLEU compares generated translations with reference translations using n-gram overlap. Strongest distractor: "ROUGE recall overlap typically applied to summarization evaluation tasks" — ROUGE is the usual summarization overlap metric, not the standard translation score.'
  },
  {
    id: 'aws_aif-0161',
    type: 'multi',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.b',
    level: 2,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Which TWO metrics require reference texts to score foundation-model outputs? (Select TWO)',
    options: [
      'ROUGE comparing generated summaries with reference summaries',
      'BLEU comparing translations with human reference translations',
      'LLM-as-a-judge scoring open-ended answers against a rubric',
      'User satisfaction ratings collected after a chat session ends',
      'Cost per interaction computed from token and tool-call spend'
    ],
    correct: [0, 1],
    explain:
      'ROUGE and BLEU score overlap against reference texts. Strongest distractor: "LLM-as-a-judge scoring open-ended answers against a rubric" — a judge model can score with a rubric and does not require a gold reference string.'
  },
  {
    id: 'aws_aif-0162',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.b',
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks.html',
    q: 'Generated answers are correct but use different wording than the gold answers. Which metric better credits semantic similarity?',
    options: [
      'BLEU exact n-gram precision against the reference wording used',
      'ROUGE recall of overlapping words found in the reference text',
      'Exact-match scoring that requires identical character strings',
      'BERTScore using contextual embeddings of output and reference'
    ],
    correct: 3,
    explain:
      'BERTScore uses contextual embeddings, so paraphrases can still score as similar. Strongest distractor: "BLEU exact n-gram precision against the reference wording used" — BLEU rewards shared n-grams and can penalize a correct paraphrase that uses different words.'
  },
  {
    id: 'aws_aif-0163',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.b',
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html',
    q: 'When is LLM-as-a-judge most appropriate for foundation-model evaluation?',
    options: [
      'Scoring open-ended responses at scale with a written rubric',
      'Replacing every human review because the judge cannot be wrong',
      'Computing BLEU n-gram precision on machine translation pairs',
      'Counting billed tokens for each production InvokeModel call'
    ],
    correct: 0,
    explain:
      'A judge model can apply a rubric to open-ended answers faster than reviewing every item by hand. Strongest distractor: "Replacing every human review because the judge cannot be wrong" — judge models can err or share biases, so periodic human calibration is still needed.'
  },
  {
    id: 'aws_aif-0164',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.c',
    level: 1,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Which outcome shows an FM application is meeting a productivity business objective?',
    options: [
      'The model scores higher on a public trivia benchmark than it did last quarter',
      'GPU utilization on the training cluster stays above a target percentage all week long',
      'Support agents finish case summaries in less time after the assistant is deployed',
      'The prompt template uses fewer tokens than an earlier draft version'
    ],
    correct: 2,
    explain:
      'Productivity is about business work getting done faster or with less effort, such as shorter case-summary time. Strongest distractor: "The model scores higher on a public trivia benchmark than it did last quarter" — a public benchmark gain does not show that agents finish real case summaries faster.'
  },
  {
    id: 'aws_aif-0165',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.c',
    level: 2,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'A summarizer has high ROUGE scores, but agents still rewrite most summaries. What should the team conclude?',
    options: [
      'Automatic overlap scores alone do not prove the tool meets the business objective',
      'High ROUGE guarantees the summarizer already meets productivity goals for support agents',
      'Agents rewriting summaries is unrelated to whether the FM is useful at work',
      'The team should stop measuring handling time because ROUGE overlap is sufficient'
    ],
    correct: 0,
    explain:
      'Business success needs workflow evidence such as rewrite rate and handling time, not overlap scores alone. Strongest distractor: "High ROUGE guarantees the summarizer already meets productivity goals for support agents" — high overlap with a reference can still leave summaries that agents must rewrite.'
  },
  {
    id: 'aws_aif-0166',
    type: 'multi',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.c',
    level: 2,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Which TWO measures help determine whether an FM meets business objectives? (Select TWO)',
    options: [
      'Reduction in average handling time for the supported workflow',
      'Repeat usage and return rate of employees using the assistant',
      'Number of foundation models listed in the Bedrock catalog',
      'Size of the largest GPU instance available in the Region',
      'Count of IAM users who can open the Amazon Bedrock console'
    ],
    correct: [0, 1],
    explain:
      'Productivity and engagement signals show whether the application helps the business, not catalog or console counts. Strongest distractor: "Number of foundation models listed in the Bedrock catalog" — catalog size does not measure handling time or whether employees keep using the assistant.'
  },
  {
    id: 'aws_aif-0167',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.c',
    level: 2,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Why is user engagement an incomplete signal of FM business success?',
    options: [
      'Engagement metrics prove the model answers are factually correct',
      'Engagement is identical to ROUGE and BLEU overlap on reference texts',
      'Users may return because the assistant is confusing or unfinished',
      'Engagement can be measured after fine-tuning a custom model run'
    ],
    correct: 2,
    explain:
      'Repeat visits can reflect confusion or failed tasks, so engagement must be read with quality and completion. Strongest distractor: "Engagement is identical to ROUGE and BLEU overlap on reference texts" — engagement is a usage signal, not an overlap metric against reference texts.'
  },
  {
    id: 'aws_aif-0168',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.c',
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'What does task engineering mean when judging whether an FM meets business objectives?',
    options: [
      'Raising temperature so outputs vary more during playground experiments',
      'Defining the concrete job the application must complete and success criteria',
      'Selecting the largest model regardless of latency or workflow fit for the task',
      'Counting tokens in the system prompt without defining the user job'
    ],
    correct: 1,
    explain:
      'Task engineering names the job to be done and the measurable criteria used to judge success. Strongest distractor: "Raising temperature so outputs vary more during playground experiments" — temperature changes sampling diversity; it does not define the business task or success criteria.'
  },
  {
    id: 'aws_aif-0169',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.d',
    level: 1,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html',
    q: 'A RAG evaluation should assess which pair of application stages?',
    options: [
      'Model pretraining loss and fine-tuning checkpoint selection steps',
      'IAM role creation and Amazon S3 bucket encryption settings used',
      'Prompt cache hit rate and provisioned throughput unit counts in Bedrock',
      'Retrieval of relevant source passages and generation of the answer'
    ],
    correct: 3,
    explain:
      'RAG quality depends on both retrieving the right passages and generating an answer from them. Strongest distractor: "Model pretraining loss and fine-tuning checkpoint selection steps" — training-stage metrics do not evaluate retrieval or grounded generation in a RAG application.'
  },
  {
    id: 'aws_aif-0170',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.d',
    level: 2,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html',
    q: 'A team changed the embedding model and wants to isolate retrieval quality. Which Bedrock RAG evaluation type fits?',
    options: [
      'Retrieve-and-generate evaluation that also scores the final generated answer',
      'Retrieve-only evaluation that scores passages returned by the knowledge base',
      'Human-worker evaluation of marketing tone on unconstrained chat replies',
      'Automatic toxicity scoring on a public RealToxicityPrompts dataset run'
    ],
    correct: 1,
    explain:
      'Retrieve-only jobs score the passages a knowledge base returns, so retrieval changes can be isolated. Strongest distractor: "Retrieve-and-generate evaluation that also scores the final generated answer" — that job mixes generator wording into the score, which hides a retrieval-only embedding change.'
  },
  {
    id: 'aws_aif-0171',
    type: 'multi',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.d',
    level: 2,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html',
    q: 'Which TWO checks belong in evaluation of an FM agent application? (Select TWO)',
    options: [
      'Whether the agent completed the requested task with the correct action',
      'Whether the agent selected appropriate tools and APIs for each step',
      'Whether the Bedrock console theme matches the company brand colors',
      'Whether developers preferred a larger context window in a hallway poll',
      'Whether the monthly AWS invoice PDF used a smaller font size on page one'
    ],
    correct: [0, 1],
    explain:
      'Agent evaluation checks task completion and whether the right tools were called. Strongest distractor: "Whether developers preferred a larger context window in a hallway poll" — an informal context-window preference does not measure completed actions or tool selection.'
  },
  {
    id: 'aws_aif-0172',
    type: 'order',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.d',
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html',
    q: 'Order RAG application evaluation from first to last.',
    options: [
      'Curate queries with expected retrieved passages and answers',
      'Score whether retrieval returned the relevant source chunks',
      'Score whether the generated answer is grounded in those chunks',
      'Review end-to-end failures before promoting the RAG change'
    ],
    correctOrder: [0, 1, 2, 3],
    explain:
      'RAG evaluation starts with labeled queries, then retrieval, then grounded generation, then failure review. Strongest distractor: "Review end-to-end failures before promoting the RAG change" — failure review happens after retrieval and generation scores, not before the labeled queries exist.'
  },
  {
    id: 'aws_aif-0173',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.d',
    level: 4,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html',
    q: 'An agent completes bookings, but traces show extra tool calls that triple cost while users still rate the bot highly. What evaluation view is required?',
    options: [
      'Treat high user ratings as sufficient proof that the agent workflow is already healthy',
      'Ignore tool traces because completion rate already covers agent quality scores',
      'Measure BLEU against a reference booking confirmation sentence string',
      'Combine task completion, tool-use traces, satisfaction, and cost per interaction'
    ],
    correct: 3,
    explain:
      'Agent applications need completion, tool traces, satisfaction, and cost together because one metric can hide a workflow problem. Strongest distractor: "Treat high user ratings as sufficient proof that the agent workflow is already healthy" — high ratings can coexist with extra tool calls that triple cost per booking.'
  },
  {
    id: 'aws_aif-0174',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.e',
    level: 1,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html',
    q: 'Task completion rate for an FM application measures what?',
    options: [
      'The share of user tasks finished successfully by the application',
      'The n-gram overlap between a summary and a reference summary text',
      'The number of tokens consumed while generating one model response',
      'The cosine similarity of embeddings for two paraphrased answers'
    ],
    correct: 0,
    explain:
      'Task completion rate is the share of user tasks the application finishes successfully. Strongest distractor: "The n-gram overlap between a summary and a reference summary text" — that describes ROUGE-style overlap, not whether the user task was completed.'
  },
  {
    id: 'aws_aif-0175',
    mode: 'comparison',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.e',
    level: 1,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'User satisfaction for an FM assistant is typically measured how?',
    options: [
      'ROUGE scores computed against a hidden gold summary corpus',
      'BLEU scores computed against human reference translations',
      'BERTScore computed from contextual embeddings of gold reference answers',
      'Ratings, surveys, or thumbs-up feedback from people using the assistant'
    ],
    correct: 3,
    explain:
      'Satisfaction comes from user ratings, surveys, or thumbs feedback. Strongest distractor: "ROUGE scores computed against a hidden gold summary corpus" — ROUGE measures summary overlap, not how satisfied users are with the assistant.'
  },
  {
    id: 'aws_aif-0176',
    type: 'multi',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.e',
    level: 2,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'Which TWO are business alignment metrics for FM applications? (Select TWO)',
    options: [
      'Task completion rate for the user workflow being automated in production',
      'Cost per interaction including tokens and downstream tool calls',
      'BERTScore semantic similarity against gold reference answers',
      'ROUGE recall overlap for generated summaries versus gold reference texts',
      'BLEU n-gram precision for machine translation against references'
    ],
    correct: [0, 1],
    explain:
      'Task completion rate and cost per interaction align the application with business outcomes. Strongest distractor: "BERTScore semantic similarity against gold reference answers" — BERTScore is an FM quality metric, not a business alignment metric such as completion or cost.'
  },
  {
    id: 'aws_aif-0177',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.e',
    level: 2,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html',
    q: 'Cost per interaction for a RAG assistant should include which spend?',
    options: [
      'The one-time cost of creating the Amazon S3 bucket used for source documents',
      'The public list price of unused GPU instances in another AWS account',
      'Average cost of tokens, embeddings, retrieval, and related calls per request',
      'The salary of the team that originally wrote the knowledge-base articles'
    ],
    correct: 2,
    explain:
      'Cost per interaction is the average spend to serve one user request, including tokens, embeddings, and retrieval. Strongest distractor: "The one-time cost of creating the Amazon S3 bucket used for source documents" — bucket creation is a setup cost, not the recurring per-request interaction cost.'
  },
  {
    id: 'aws_aif-0178',
    mode: 'exam',
    topic: 'FM evaluation',
    obj: '3.4',
    sub: '3.4.e',
    level: 3,
    ref: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
    q: 'A cheaper model lowers cost per interaction, but satisfaction and completion drop below targets. What should the team do?',
    options: [
      'Ship the cheaper model because lower cost per interaction outweighs the other targets',
      'Hold the cheaper model until completion and satisfaction meet the business targets',
      'Ignore satisfaction because cost per interaction is the remaining success metric',
      'Raise temperature on the cheaper model so users perceive more varied wording'
    ],
    correct: 1,
    explain:
      'Cost savings do not justify a model that misses completion and satisfaction targets. Strongest distractor: "Ship the cheaper model because lower cost per interaction outweighs the other targets" — business alignment requires the completion and satisfaction targets as well as cost.'
  }
];
