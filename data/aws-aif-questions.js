/**
 * AWS Certified AI Practitioner (AIF-C01) — phase 65a (domains 1–2).
 */
window.QUESTION_BANK_AWS_AIF = [
  {
    "id": "aws_aif-0001",
    "mode": "comparison",
    "topic": "AI vs automation",
    "obj": "1.1",
    "sub": "1.1.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/machine-learning/latest/dg/what-is-amazon-machine-learning.html",
    "q": "Which statement best distinguishes artificial intelligence from simple rule-based automation?",
    "options": [
      "AI systems adapt from data patterns; rule engines follow fixed if-then logic",
      "Rule engines require GPUs; AI runs on CPUs in typical AWS deployments",
      "Automation is cloud-only; AI is on-premises in typical AWS deployments",
      "AI cannot be used for business workflows in typical AWS deployments"
    ],
    "correct": 0,
    "explain": "AI learns statistical patterns; classic automation encodes explicit rules. Strongest distractor: \"Rule engines require GPUs; AI runs on CPUs\" — hardware is not the defining difference."
  },
  {
    "id": "aws_aif-0002",
    "mode": "exam",
    "topic": "ML terminology",
    "obj": "1.1",
    "sub": "1.1.b",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "In supervised learning, what do labels provide during training?",
    "options": [
      "VPC subnet identifiers for endpoints in typical AWS deployments",
      "S3 bucket policies for data access in typical AWS deployments",
      "Known correct outputs paired with input examples",
      "Random seeds for weight initialization in typical AWS deployments"
    ],
    "correct": 2,
    "explain": "Supervised learning uses labeled input-output pairs to learn a mapping. Strongest distractor: \"S3 bucket policies for data access\" — governance matters but is not what labels mean in ML."
  },
  {
    "id": "aws_aif-0003",
    "mode": "exam",
    "topic": "Deep learning",
    "obj": "1.1",
    "sub": "1.1.c",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "Deep learning is most closely associated with which model structure?",
    "options": [
      "k-means clustering for labeling in typical AWS deployments",
      "Neural networks with multiple hidden layers",
      "Linear regression with one feature in typical AWS deployments",
      "Decision trees without ensembling in typical AWS deployments"
    ],
    "correct": 1,
    "explain": "Deep learning uses deep neural networks to learn hierarchical representations. Strongest distractor: \"k-means clustering for labeling\" — clustering is unsupervised and not synonymous with deep learning."
  },
  {
    "id": "aws_aif-0004",
    "mode": "exam",
    "topic": "Inference vs training",
    "obj": "1.1",
    "sub": "1.1.d",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "When a deployed model scores new customer chats in real time, which phase is this?",
    "options": [
      "Inference",
      "Hyperparameter tuning",
      "Feature engineering",
      "Data labeling"
    ],
    "correct": 0,
    "explain": "Inference applies a trained model to new data. Strongest distractor: \"Feature engineering\" — features may be built earlier; scoring live traffic is inference."
  },
  {
    "id": "aws_aif-0005",
    "mode": "comparison",
    "topic": "Unsupervised learning",
    "obj": "1.1",
    "sub": "1.1.e",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "Which task is a classic unsupervised learning problem?",
    "options": [
      "Predicting house prices from labeled sales history in typical AWS deployments",
      "Classifying spam vs ham with tagged emails in typical AWS deployments",
      "Translating French to English with parallel corpora in typical AWS deployments",
      "Grouping shoppers by purchase behavior without preset categories"
    ],
    "correct": 3,
    "explain": "Clustering discovers structure without labeled outcomes. Strongest distractor: \"Classifying spam vs ham with tagged emails\" — that is supervised classification."
  },
  {
    "id": "aws_aif-0006",
    "mode": "exam",
    "topic": "Overfitting",
    "obj": "1.1",
    "sub": "1.1.a",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "A model scores 99% on training data but 62% on a holdout set. What is the most likely issue?",
    "options": [
      "Cold start on an empty endpoint",
      "Missing IAM role on the notebook",
      "Overfitting to training noise",
      "Underfitting due to too few features"
    ],
    "correct": 2,
    "explain": "Large train vs validation gap indicates overfitting. Strongest distractor: \"Underfitting due to too few features\" — underfitting usually hurts both train and validation."
  },
  {
    "id": "aws_aif-0007",
    "mode": "exam",
    "topic": "Classification",
    "obj": "1.1",
    "sub": "1.1.b",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html",
    "q": "Sentiment analysis that assigns positive, negative, or neutral is which ML problem type?",
    "options": [
      "Dimensionality reduction in typical AWS deployments",
      "Multi-class classification",
      "Regression in typical AWS deployments",
      "Reinforcement learning in typical AWS deployments"
    ],
    "correct": 1,
    "explain": "Discrete category assignment is classification. Strongest distractor: \"Regression\" — regression predicts continuous values, not sentiment labels."
  },
  {
    "id": "aws_aif-0008",
    "mode": "exam",
    "topic": "Regression",
    "obj": "1.1",
    "sub": "1.1.c",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "Forecasting next-month energy consumption in kilowatt-hours is typically modeled as what?",
    "options": [
      "Regression",
      "Binary classification",
      "Topic modeling",
      "Object detection"
    ],
    "correct": 0,
    "explain": "Continuous numeric targets use regression. Strongest distractor: \"Binary classification\" — kWh is continuous, not two classes."
  },
  {
    "id": "aws_aif-0009",
    "mode": "comparison",
    "topic": "Bias and variance",
    "obj": "1.1",
    "sub": "1.1.d",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "High bias in a model usually means what about its flexibility?",
    "options": [
      "It memorizes every training example in typical AWS deployments",
      "It requires a GPU for inference in typical AWS deployments",
      "It eliminates the need for a test set in typical AWS deployments",
      "It is too simple to capture real patterns in the data"
    ],
    "correct": 3,
    "explain": "High bias reflects underfitting from overly simple hypotheses. Strongest distractor: \"It memorizes every training example\" — memorization aligns with high variance/overfitting."
  },
  {
    "id": "aws_aif-0010",
    "type": "multi",
    "mode": "exam",
    "topic": "NLP basics",
    "obj": "1.1",
    "sub": "1.1.e",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html",
    "q": "Which TWO are core NLP preprocessing steps before transformer training? (Select TWO)",
    "options": [
      "Tokenizing text into model vocabulary units",
      "Normalizing casing or punctuation per task needs",
      "Allocating Elastic IP addresses per sentence",
      "Rotating IAM access keys each token when considered for enterprise AI workloads",
      "Mounting EFS for every comma character when considered for enterprise AI workloads"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Tokenization and normalization prepare text for modeling. Strongest distractor: \"Rotating IAM access keys each token\" — security hygiene unrelated to NLP pipelines."
  },
  {
    "id": "aws_aif-0011",
    "mode": "exam",
    "topic": "Computer vision",
    "obj": "1.1",
    "sub": "1.1.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/rekognition/latest/dg/what-is.html",
    "q": "Detecting faces and bounding boxes in warehouse camera feeds is primarily which capability?",
    "options": [
      "Tabular regression",
      "Time-series clustering",
      "Graph embeddings",
      "Computer vision"
    ],
    "correct": 3,
    "explain": "Image understanding is computer vision. Strongest distractor: \"Time-series clustering\" — video may be time-ordered but face detection is vision, not TS clustering."
  },
  {
    "id": "aws_aif-0012",
    "mode": "exam",
    "topic": "Reinforcement learning",
    "obj": "1.1",
    "sub": "1.1.b",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "An agent learns warehouse robot paths by trial-and-error rewards. Which paradigm fits best?",
    "options": [
      "Reinforcement learning",
      "Supervised batch classification in typical AWS deployments",
      "Unsupervised PCA in typical AWS deployments",
      "Static rule macros in typical AWS deployments"
    ],
    "correct": 0,
    "explain": "RL optimizes actions from reward signals. Strongest distractor: \"Supervised batch classification\" — lacks sequential reward-based learning."
  },
  {
    "id": "aws_aif-0013",
    "mode": "exam",
    "topic": "Comprehend use case",
    "obj": "1.2",
    "sub": "1.2.a",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html",
    "q": "A support team wants automatic entity extraction from tickets without training a custom model first. Which AWS service fits?",
    "options": [
      "Amazon Route 53 in typical AWS deployments",
      "Amazon Comprehend",
      "Amazon EC2 Auto Scaling in typical AWS deployments",
      "AWS CloudTrail in typical AWS deployments"
    ],
    "correct": 1,
    "explain": "Comprehend provides managed NLP including entity recognition. Strongest distractor: \"AWS CloudTrail\" — CloudTrail logs API activity, it does not parse ticket text."
  },
  {
    "id": "aws_aif-0014",
    "mode": "exam",
    "topic": "Rekognition",
    "obj": "1.2",
    "sub": "1.2.b",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/rekognition/latest/dg/what-is.html",
    "q": "Which scenario is a strong fit for Amazon Rekognition?",
    "options": [
      "Rotating database master passwords in typical AWS deployments in typical AWS deployments",
      "Scheduling cron jobs on an EC2 instance in typical AWS deployments",
      "Flagging unsafe user-uploaded images in a moderation queue",
      "Provisioning VPC peering for analytics subnets in typical AWS deployments"
    ],
    "correct": 2,
    "explain": "Rekognition analyzes images and video for labels and moderation. Strongest distractor: \"Provisioning VPC peering for analytics subnets\" — networking task, not vision AI."
  },
  {
    "id": "aws_aif-0015",
    "mode": "comparison",
    "topic": "Forecasting",
    "obj": "1.2",
    "sub": "1.2.c",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "Retail leadership needs probabilistic demand forecasts from historical sales and holidays. Which approach is most appropriate?",
    "options": [
      "Hard-code last year’s totals as next year’s plan in typical AWS deployments",
      "Train a time-series model on historical sales features",
      "Use DNS routing policies for seasonal traffic in typical AWS deployments",
      "Store receipts in Glacier without analysis in typical AWS deployments"
    ],
    "correct": 1,
    "explain": "Demand planning uses historical patterns; ML forecasting models handle seasonality. Strongest distractor: \"Hard-code last year’s totals as next year’s plan\" — ignores uncertainty and drivers."
  },
  {
    "id": "aws_aif-0016",
    "mode": "exam",
    "topic": "Fraud detection",
    "obj": "1.2",
    "sub": "1.2.d",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "Real-time card transaction scoring with millisecond latency at scale most often requires what?",
    "options": [
      "Low-latency inference endpoints fed engineered features",
      "Batch CSV exports analyzed weekly in spreadsheets in typical AWS deployments",
      "Manual analyst review of every transaction in typical AWS deployments",
      "Static IP allow lists without behavioral signals in typical AWS deployments"
    ],
    "correct": 0,
    "explain": "Fraud scoring needs online inference with rich features. Strongest distractor: \"Batch CSV exports analyzed weekly in spreadsheets\" — too slow for real-time authorization."
  },
  {
    "id": "aws_aif-0017",
    "mode": "exam",
    "topic": "Personalization",
    "obj": "1.2",
    "sub": "1.2.e",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "A streaming app recommends shows from viewing history and metadata. Which ML problem framing is typical?",
    "options": [
      "Recommendation / ranking from user-item interactions",
      "IPv6 address allocation in typical AWS deployments",
      "Binary firmware signing in typical AWS deployments",
      "Static web caching only in typical AWS deployments"
    ],
    "correct": 0,
    "explain": "Recommendations learn preferences from interactions. Strongest distractor: \"Static web caching only\" — caching improves delivery, not personalized ranking."
  },
  {
    "id": "aws_aif-0018",
    "mode": "exam",
    "topic": "Document processing",
    "obj": "1.2",
    "sub": "1.2.f",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html",
    "q": "Automating invoice field extraction from scanned PDFs in accounts payable most directly benefits from what?",
    "options": [
      "Disabling encryption on the finance bucket in typical AWS deployments",
      "Running only shell scripts without ML in typical AWS deployments",
      "OCR plus NLP or custom models for structured extraction",
      "Changing TTL on public DNS records in typical AWS deployments"
    ],
    "correct": 2,
    "explain": "Invoices need text extraction and field parsing. Strongest distractor: \"Running only shell scripts without ML\" — brittle for varied layouts."
  },
  {
    "id": "aws_aif-0019",
    "mode": "exam",
    "topic": "Chatbots",
    "obj": "1.2",
    "sub": "1.2.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html",
    "q": "Which AWS service helps build conversational interfaces with intent and slot fulfillment?",
    "options": [
      "Amazon SNS",
      "AWS Config",
      "Amazon EFS",
      "Amazon Lex"
    ],
    "correct": 3,
    "explain": "Lex provides conversational AI building blocks. Strongest distractor: \"Amazon SNS\" — SNS is pub/sub messaging, not dialog management."
  },
  {
    "id": "aws_aif-0020",
    "mode": "comparison",
    "topic": "Speech",
    "obj": "1.2",
    "sub": "1.2.b",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/transcribe/latest/dg/what-is-transcribe.html",
    "q": "Converting call-center audio to searchable text should primarily use which service?",
    "options": [
      "Amazon Transcribe",
      "Amazon MQ",
      "AWS Artifact",
      "Amazon Lightsail"
    ],
    "correct": 0,
    "explain": "Transcribe performs automatic speech recognition. Strongest distractor: \"Amazon MQ\" — message broker, not speech-to-text."
  },
  {
    "id": "aws_aif-0021",
    "mode": "exam",
    "topic": "Translation",
    "obj": "1.2",
    "sub": "1.2.c",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/translate/latest/dg/what-is.html",
    "q": "A product catalog must be localized into twelve languages from a single source. Which service is purpose-built?",
    "options": [
      "Amazon GuardDuty",
      "Amazon Translate",
      "Amazon Glacier",
      "AWS Snowball Edge"
    ],
    "correct": 1,
    "explain": "Translate provides neural machine translation at scale. Strongest distractor: \"Amazon GuardDuty\" — threat detection, not translation."
  },
  {
    "id": "aws_aif-0022",
    "mode": "exam",
    "topic": "Accessibility",
    "obj": "1.2",
    "sub": "1.2.d",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/polly/latest/dg/what-is.html",
    "q": "Turning knowledge-base articles into natural-sounding audio for visually impaired users fits which service?",
    "options": [
      "Amazon Polly text-to-speech",
      "Amazon RDS read replicas",
      "AWS KMS multi-Region keys",
      "Elastic Load Balancing"
    ],
    "correct": 0,
    "explain": "Polly synthesizes speech from text. Strongest distractor: \"Amazon RDS read replicas\" — database scaling, not speech synthesis."
  },
  {
    "id": "aws_aif-0023",
    "mode": "exam",
    "topic": "Custom ML",
    "obj": "1.2",
    "sub": "1.2.e",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "When off-the-shelf APIs lack domain-specific defect patterns on factory images, what is the usual next step?",
    "options": [
      "Route traffic using geolocation DNS only in typical AWS deployments",
      "Train a custom vision model on labeled defect images in SageMaker",
      "Replace cameras with spinning rust HDD arrays in typical AWS deployments",
      "Delete all training data to reduce storage cost in typical AWS deployments"
    ],
    "correct": 1,
    "explain": "Novel domains need custom training on proprietary labels. Strongest distractor: \"Delete all training data to reduce storage cost\" — destroys the ability to learn defects."
  },
  {
    "id": "aws_aif-0024",
    "type": "multi",
    "mode": "exam",
    "topic": "Contact center AI",
    "obj": "1.2",
    "sub": "1.2.f",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html",
    "q": "Which TWO capabilities commonly combine for an AI-assisted contact center? (Select TWO)",
    "options": [
      "Speech-to-text for agent assist",
      "Sentiment or intent analysis on transcripts",
      "Bare-metal server rack inventory when considered for enterprise AI workloads",
      "S3 bucket naming conventions when considered for enterprise AI workloads",
      "Static NAT gateway patching when considered for enterprise AI workloads"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Contact centers transcribe calls and analyze language for routing and coaching. Strongest distractor: \"Static NAT gateway patching\" — network maintenance, not customer AI."
  },
  {
    "id": "aws_aif-0025",
    "mode": "exam",
    "topic": "ML lifecycle",
    "obj": "1.3",
    "sub": "1.3.a",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works.html",
    "q": "Which activity belongs in the problem formulation stage of an ML project?",
    "options": [
      "Deploy model endpoint to production traffic in typical AWS deployments",
      "Enable cross-Region bucket replication in typical AWS deployments",
      "Purchase Reserved Instances for training in typical AWS deployments",
      "Define measurable business outcome and success metrics"
    ],
    "correct": 3,
    "explain": "Problem formulation clarifies goals and metrics before building. Strongest distractor: \"Deploy model endpoint to production traffic\" — that is later operations."
  },
  {
    "id": "aws_aif-0026",
    "mode": "exam",
    "topic": "Data collection",
    "obj": "1.3",
    "sub": "1.3.b",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works.html",
    "q": "During data collection, which concern is most critical for model validity?",
    "options": [
      "Using the smallest possible S3 storage class in typical AWS deployments",
      "Publishing notebooks to a public gist in typical AWS deployments",
      "Representative samples that match production population",
      "Matching EC2 instance color to brand palette in typical AWS deployments"
    ],
    "correct": 2,
    "explain": "Representative data prevents skewed generalization. Strongest distractor: \"Using the smallest possible S3 storage class\" — cost class does not fix sampling bias."
  },
  {
    "id": "aws_aif-0027",
    "mode": "exam",
    "topic": "Feature work",
    "obj": "1.3",
    "sub": "1.3.c",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "Why is feature engineering still important with modern algorithms?",
    "options": [
      "It replaces model monitoring entirely in typical AWS deployments",
      "Informative features improve learnability and interpretability",
      "It removes the need for any validation data in typical AWS deployments",
      "It guarantees zero inference cost in typical AWS deployments"
    ],
    "correct": 1,
    "explain": "Good features expose signal algorithms can use. Strongest distractor: \"It removes the need for any validation data\" — validation remains essential."
  },
  {
    "id": "aws_aif-0028",
    "type": "order",
    "mode": "exam",
    "topic": "Lifecycle order",
    "obj": "1.3",
    "sub": "1.3.d",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works.html",
    "q": "Order the classic ML lifecycle phases from earliest to latest.",
    "options": [
      "Problem definition",
      "Model training",
      "Deployment",
      "Monitoring"
    ],
    "correctOrder": [
      0,
      1,
      2,
      3
    ],
    "explain": "Teams frame the problem, train, deploy, then monitor drift and performance. Strongest distractor: \"Deployment\" — deploying before training would serve an untrained model."
  },
  {
    "id": "aws_aif-0029",
    "type": "order",
    "mode": "exam",
    "topic": "Experiment workflow",
    "obj": "1.3",
    "sub": "1.3.e",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "Order these SageMaker experimentation steps from first to last for a new algorithm trial.",
    "options": [
      "Prepare dataset",
      "Train job",
      "Evaluate metrics",
      "Register model package"
    ],
    "correctOrder": [
      0,
      1,
      2,
      3
    ],
    "explain": "Data prep precedes training; evaluation gates registration. Strongest distractor: \"Register model package\" — premature without measured quality."
  },
  {
    "id": "aws_aif-0030",
    "type": "order",
    "mode": "exam",
    "topic": "MLOps handoff",
    "obj": "1.3",
    "sub": "1.3.f",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "Order responsible handoff steps before promoting a model to production traffic.",
    "options": [
      "Offline evaluation on holdout",
      "Bias review on key segments",
      "Canary deployment",
      "Full traffic cutover"
    ],
    "correctOrder": [
      0,
      1,
      2,
      3
    ],
    "explain": "Evaluate, check fairness impacts, canary, then scale traffic. Strongest distractor: \"Full traffic cutover\" — skipping canary risks widespread regressions."
  },
  {
    "id": "aws_aif-0031",
    "mode": "exam",
    "topic": "Train/validation/test",
    "obj": "1.3",
    "sub": "1.3.a",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "What is the primary purpose of a held-out test set?",
    "options": [
      "Replace logging in CloudWatch in typical AWS deployments in typical AWS deployments",
      "Estimate generalization on unseen data after model selection",
      "Store hyperparameters for Terraform modules in typical AWS deployments",
      "Serve as the only dataset for training in typical AWS deployments"
    ],
    "correct": 1,
    "explain": "Test sets provide unbiased final evaluation. Strongest distractor: \"Serve as the only dataset for training\" — that would leak evaluation into training."
  },
  {
    "id": "aws_aif-0032",
    "mode": "exam",
    "topic": "Labeling",
    "obj": "1.3",
    "sub": "1.3.b",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "Which practice improves label quality for supervised training?",
    "options": [
      "Clear guidelines and inter-annotator agreement checks",
      "Random guessing for speed in typical AWS deployments in typical AWS deployments",
      "Mixing train and test rows before split in typical AWS deployments",
      "Deleting minority classes to balance counts artificially in typical AWS deployments"
    ],
    "correct": 0,
    "explain": "Consistent labeling rubrics reduce noise. Strongest distractor: \"Mixing train and test rows before split\" — causes data leakage."
  },
  {
    "id": "aws_aif-0033",
    "mode": "exam",
    "topic": "Model selection",
    "obj": "1.3",
    "sub": "1.3.c",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "When comparing algorithms on the same dataset, what must stay constant for a fair comparison?",
    "options": [
      "AWS account root credentials in typical AWS deployments",
      "Public internet routing tables in typical AWS deployments",
      "Employee badge colors in typical AWS deployments in typical AWS deployments",
      "Train/validation splits and evaluation metrics"
    ],
    "correct": 3,
    "explain": "Fixed splits and metrics isolate algorithm differences. Strongest distractor: \"AWS account root credentials\" — unrelated to model comparison fairness."
  },
  {
    "id": "aws_aif-0034",
    "mode": "exam",
    "topic": "Monitoring",
    "obj": "1.3",
    "sub": "1.3.d",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/governance.html",
    "q": "After deployment, which signal best indicates data drift?",
    "options": [
      "Input feature distributions shifting away from training baselines",
      "Static HTML cache hit ratio unchanged in typical AWS deployments",
      "IAM policy document revision date in typical AWS deployments",
      "EBS volume size in the console in typical AWS deployments"
    ],
    "correct": 0,
    "explain": "Drift shows up as changing input statistics. Strongest distractor: \"EBS volume size in the console\" — infrastructure metric, not feature drift."
  },
  {
    "id": "aws_aif-0035",
    "mode": "exam",
    "topic": "Retraining",
    "obj": "1.3",
    "sub": "1.3.e",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "When production accuracy drops after a market shift, what is a sound ML ops response?",
    "options": [
      "Delete endpoints without a replacement plan in typical AWS deployments",
      "Retrain with recent labeled data and validate before rollout",
      "Disable monitoring to reduce alarms in typical AWS deployments",
      "Freeze the model forever to avoid change risk in typical AWS deployments"
    ],
    "correct": 1,
    "explain": "Concept drift often needs refreshed training and governed rollout. Strongest distractor: \"Freeze the model forever to avoid change risk\" — perpetuates poor accuracy."
  },
  {
    "id": "aws_aif-0036",
    "type": "multi",
    "mode": "exam",
    "topic": "Lifecycle artifacts",
    "obj": "1.3",
    "sub": "1.3.f",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "Which TWO artifacts should be versioned for reproducible training runs? (Select TWO)",
    "options": [
      "Training dataset snapshot or hash",
      "Model hyperparameters and code commit",
      "Office seating chart PDF when considered for enterprise AI workloads",
      "Random cafeteria menu when considered for enterprise AI workloads",
      "Unused DNS TTL setting when considered for enterprise AI workloads"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Data and configuration/code hashes enable reproducibility. Strongest distractor: \"Office seating chart PDF\" — irrelevant to experiment replay."
  },
  {
    "id": "aws_aif-0037",
    "mode": "exam",
    "topic": "GenAI definition",
    "obj": "2.1",
    "sub": "2.1.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Generative AI models are best described as systems that do what?",
    "options": [
      "Only classify inputs into predefined labels in typical AWS deployments",
      "Manage VPC route tables automatically in typical AWS deployments",
      "Replace all need for human review in typical AWS deployments",
      "Produce new content such as text or images from learned patterns"
    ],
    "correct": 3,
    "explain": "GenAI creates novel outputs conditioned on prompts or context. Strongest distractor: \"Only classify inputs into predefined labels\" — that describes traditional discriminative models."
  },
  {
    "id": "aws_aif-0038",
    "mode": "exam",
    "topic": "Foundation models",
    "obj": "2.1",
    "sub": "2.1.b",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/foundation-models.html",
    "q": "What distinguishes a foundation model from a small task-specific model?",
    "options": [
      "It cannot be hosted in the cloud in typical AWS deployments in typical AWS deployments",
      "It requires no guardrails for production in typical AWS deployments in typical AWS deployments",
      "Broad pretraining on large diverse data adaptable via prompting or fine-tuning",
      "It runs without any parameters in typical AWS deployments in typical AWS deployments"
    ],
    "correct": 2,
    "explain": "FMs are large pretrained models adapted downstream. Strongest distractor: \"It runs without any parameters\" — all neural models have parameters."
  },
  {
    "id": "aws_aif-0039",
    "mode": "exam",
    "topic": "LLM basics",
    "obj": "2.1",
    "sub": "2.1.c",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/models.html",
    "q": "Large language models primarily operate on which type of input representation?",
    "options": [
      "IAM policy JSON only in typical AWS deployments",
      "Sequences of tokens derived from text",
      "Raw DNS packets in typical AWS deployments",
      "GPU serial numbers in typical AWS deployments"
    ],
    "correct": 1,
    "explain": "LLMs model token sequences. Strongest distractor: \"IAM policy JSON only\" — policies are not the general input modality for LLMs."
  },
  {
    "id": "aws_aif-0040",
    "mode": "exam",
    "topic": "Diffusion",
    "obj": "2.1",
    "sub": "2.1.d",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/models.html",
    "q": "Image generation models using iterative denoising are commonly associated with which approach?",
    "options": [
      "Diffusion models",
      "k-means clustering",
      "Linear SVMs",
      "BGP routing"
    ],
    "correct": 0,
    "explain": "Diffusion models denoise latent representations to synthesize images. Strongest distractor: \"k-means clustering\" — unsupervised grouping, not generative denoising."
  },
  {
    "id": "aws_aif-0041",
    "type": "multi",
    "mode": "exam",
    "topic": "Transformers",
    "obj": "2.1",
    "sub": "2.1.e",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/models.html",
    "q": "Which TWO describe benefits of transformer self-attention for language tasks? (Select TWO)",
    "options": [
      "Model long-range dependencies between distant tokens",
      "Parallelize attention computations across sequence positions during training",
      "Replace the need for any training data when considered for enterprise AI workloads",
      "Guarantee factual grounding without retrieval when considered for enterprise AI workloads",
      "Eliminate GPU memory use entirely when considered for enterprise AI workloads"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Attention links distant tokens and trains efficiently on accelerators. Strongest distractor: \"Guarantee factual grounding without retrieval\" — attention does not ensure factuality."
  },
  {
    "id": "aws_aif-0042",
    "mode": "exam",
    "topic": "Discriminative vs generative",
    "obj": "2.1",
    "sub": "2.1.f",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "Which output is more typical of a discriminative model than a generative model?",
    "options": [
      "A synthetic product photo from a text prompt",
      "An expanded FAQ answer drafted from notes",
      "Probability that an email is phishing",
      "A newly written paragraph summarizing a report"
    ],
    "correct": 2,
    "explain": "Discriminative models estimate conditional labels; generative models create content. Strongest distractor: \"An expanded FAQ answer drafted from notes\" — that is generative text."
  },
  {
    "id": "aws_aif-0043",
    "mode": "exam",
    "topic": "Embeddings",
    "obj": "2.1",
    "sub": "2.1.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Text embeddings are used to represent what?",
    "options": [
      "SSH host key fingerprints in typical AWS deployments in typical AWS deployments",
      "Dense vectors capturing semantic similarity of passages",
      "Physical rack locations in a data center in typical AWS deployments",
      "Monthly AWS invoice line items only in typical AWS deployments"
    ],
    "correct": 1,
    "explain": "Embeddings encode meaning for similarity and retrieval. Strongest distractor: \"SSH host key fingerprints\" — security identifiers, not semantic vectors."
  },
  {
    "id": "aws_aif-0044",
    "mode": "exam",
    "topic": "Multimodal",
    "obj": "2.1",
    "sub": "2.1.b",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/models.html",
    "q": "A model that accepts an image and a text question about the image is called what?",
    "options": [
      "Multimodal",
      "Unimodal batch-only",
      "Non-neural ruleset",
      "Pure regression"
    ],
    "correct": 0,
    "explain": "Multimodal models fuse multiple input modalities. Strongest distractor: \"Pure regression\" — regression predicts numbers, not vision-language reasoning."
  },
  {
    "id": "aws_aif-0045",
    "mode": "exam",
    "topic": "Parameters",
    "obj": "2.1",
    "sub": "2.1.c",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/models.html",
    "q": "In GenAI, model parameters primarily store what?",
    "options": [
      "User passwords for console login in typical AWS deployments in typical AWS deployments",
      "S3 object ACL grants in typical AWS deployments in typical AWS deployments",
      "CloudFormation stack names in typical AWS deployments in typical AWS deployments",
      "Learned weights from training that define model behavior"
    ],
    "correct": 3,
    "explain": "Parameters are numerical weights tuned during training. Strongest distractor: \"User passwords for console login\" — credentials are not model parameters."
  },
  {
    "id": "aws_aif-0046",
    "mode": "exam",
    "topic": "Hallucination intro",
    "obj": "2.1",
    "sub": "2.1.d",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "When an LLM fabricates a plausible but false citation, this is commonly called what?",
    "options": [
      "Auto Scaling",
      "Cold start",
      "Hallucination",
      "Gradient clipping"
    ],
    "correct": 2,
    "explain": "Hallucinations are confident but incorrect generations. Strongest distractor: \"Gradient clipping\" — training stability technique, not false outputs."
  },
  {
    "id": "aws_aif-0047",
    "mode": "exam",
    "topic": "Pretraining",
    "obj": "2.1",
    "sub": "2.1.e",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models.html",
    "q": "Pretraining a foundation model typically involves which activity?",
    "options": [
      "Configuring DHCP options sets in typical AWS deployments in typical AWS deployments",
      "Learning general patterns from very large unlabeled or mixed corpora",
      "Writing IAM policies for each inference request in typical AWS deployments",
      "Mounting EFS volumes on developer laptops in typical AWS deployments in typical AWS deployments"
    ],
    "correct": 1,
    "explain": "Pretraining learns broad representations before specialization. Strongest distractor: \"Configuring DHCP options sets\" — VPC DHCP setup unrelated to pretraining."
  },
  {
    "id": "aws_aif-0048",
    "type": "multi",
    "mode": "exam",
    "topic": "GenAI outputs",
    "obj": "2.1",
    "sub": "2.1.f",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Which TWO are common generative output modalities supported by modern FMs? (Select TWO)",
    "options": [
      "Natural language text",
      "Synthetic images",
      "BGP route advertisements",
      "EBS snapshot IDs when considered for enterprise AI workloads",
      "IAM user ARNs when considered for enterprise AI workloads"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "FMs commonly generate text and images among other modalities. Strongest distractor: \"BGP route advertisements\" — network control plane artifact, not FM output."
  },
  {
    "id": "aws_aif-0049",
    "mode": "exam",
    "topic": "GenAI fit",
    "obj": "2.2",
    "sub": "2.2.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Which use case is a strong GenAI fit compared to rigid templates alone?",
    "options": [
      "Configuring inter-Region VPC peering in typical AWS deployments",
      "Drafting varied customer email responses from policy snippets",
      "Computing exact payroll tax withholdings from statute formulas",
      "Assigning consecutive S3 object keys manually in typical AWS deployments"
    ],
    "correct": 1,
    "explain": "Language variation from guidance suits GenAI; statutory math needs deterministic logic. Strongest distractor: \"Computing exact payroll tax withholdings from statute formulas\" — requires precise rules, not probabilistic text."
  },
  {
    "id": "aws_aif-0050",
    "mode": "exam",
    "topic": "Limitations",
    "obj": "2.2",
    "sub": "2.2.b",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Why should a medical dosing calculator not rely solely on an LLM without validation?",
    "options": [
      "LLMs refuse all numeric outputs in typical AWS deployments",
      "LLMs require on-premises mainframes in typical AWS deployments",
      "LLMs can hallucinate or miscompute critical numeric dosages",
      "LLMs cannot run in VPC endpoints in typical AWS deployments"
    ],
    "correct": 2,
    "explain": "High-risk numeric tasks need verified systems; LLMs are probabilistic. Strongest distractor: \"LLMs refuse all numeric outputs\" — they can output numbers but unreliably."
  },
  {
    "id": "aws_aif-0051",
    "mode": "exam",
    "topic": "Determinism",
    "obj": "2.2",
    "sub": "2.2.c",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "For reproducible audit logs of model wording, which inference setting is most relevant?",
    "options": [
      "Using root account keys in typical AWS deployments in typical AWS deployments",
      "Temperature set lower toward deterministic outputs",
      "Increasing max tokens without bound in typical AWS deployments",
      "Disabling all logging in typical AWS deployments in typical AWS deployments"
    ],
    "correct": 1,
    "explain": "Lower temperature reduces randomness in token sampling. Strongest distractor: \"Increasing max tokens without bound\" — affects length, not reproducibility directly."
  },
  {
    "id": "aws_aif-0052",
    "mode": "exam",
    "topic": "RAG fit",
    "obj": "2.2",
    "sub": "2.2.d",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "A chatbot must cite internal policy PDFs that change monthly. Which pattern reduces stale answers?",
    "options": [
      "Retrieval-augmented generation over an updated knowledge base",
      "Hard-coding policy text inside the system prompt only in typical AWS deployments",
      "Disabling all document updates to keep prompts stable in typical AWS deployments",
      "Storing policies exclusively in browser cookies in typical AWS deployments"
    ],
    "correct": 0,
    "explain": "RAG retrieves current passages at query time. Strongest distractor: \"Hard-coding policy text inside the system prompt only\" — goes stale when policies change."
  },
  {
    "id": "aws_aif-0053",
    "mode": "exam",
    "topic": "Cost awareness",
    "obj": "2.2",
    "sub": "2.2.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Which factor most directly drives inference cost for a large FM on Bedrock?",
    "options": [
      "Number of IAM groups in the account in typical AWS deployments",
      "Color theme of the AWS console in typical AWS deployments",
      "Age of the VPC creation date in typical AWS deployments",
      "Input and output token counts per request"
    ],
    "correct": 3,
    "explain": "Token-based pricing ties cost to prompt and completion size. Strongest distractor: \"Number of IAM groups in the account\" — IAM structure does not bill per token."
  },
  {
    "id": "aws_aif-0054",
    "mode": "exam",
    "topic": "Latency",
    "obj": "2.2",
    "sub": "2.2.b",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "For interactive chat, which model choice tradeoff is most important?",
    "options": [
      "Disable streaming to maximize time-to-first-token in typical AWS deployments",
      "Ignore prompt length limits entirely in typical AWS deployments",
      "Balance latency and quality for the expected prompt size",
      "Pick the largest model regardless of response time in typical AWS deployments"
    ],
    "correct": 2,
    "explain": "UX requires acceptable latency with sufficient quality. Strongest distractor: \"Pick the largest model regardless of response time\" — may violate interactive SLAs."
  },
  {
    "id": "aws_aif-0055",
    "mode": "exam",
    "topic": "Human review",
    "obj": "2.2",
    "sub": "2.2.c",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "When GenAI drafts outward-facing marketing claims, what governance practice is essential?",
    "options": [
      "Publishing raw model output without checks",
      "Removing all brand guidelines from prompts",
      "Disabling content filters entirely",
      "Human review before publication"
    ],
    "correct": 3,
    "explain": "Human oversight catches errors and policy violations. Strongest distractor: \"Publishing raw model output without checks\" — risks false or non-compliant claims."
  },
  {
    "id": "aws_aif-0056",
    "type": "multi",
    "mode": "exam",
    "topic": "When not to use GenAI",
    "obj": "2.2",
    "sub": "2.2.d",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Which TWO problems are poor primary fits for unmanaged GenAI alone? (Select TWO)",
    "options": [
      "Legally binding contract clause verification without retrieval",
      "Exact double-entry ledger posting from regulated charts",
      "Brainstorming marketing taglines with human edit when considered for enterprise AI workloads",
      "Summarizing internal meeting notes with citations when considered for enterprise AI workloads",
      "Suggesting draft FAQ answers from a knowledge base when considered for enterprise AI workloads"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "High-stakes legal and accounting tasks need authoritative systems, not probabilistic drafts alone. Strongest distractor: \"Summarizing internal meeting notes with citations\" — manageable with RAG and review."
  },
  {
    "id": "aws_aif-0057",
    "mode": "exam",
    "topic": "Data privacy",
    "obj": "2.2",
    "sub": "2.2.a",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Why might a team choose a private VPC endpoint for Bedrock invocations?",
    "options": [
      "Eliminate the need for IAM authentication in typical AWS deployments",
      "Guarantee zero hallucinations in typical AWS deployments in typical AWS deployments",
      "Remove all model inference charges in typical AWS deployments",
      "Keep generative traffic off the public internet path"
    ],
    "correct": 3,
    "explain": "Private connectivity reduces exposure of sensitive prompts on public networks. Strongest distractor: \"Guarantee zero hallucinations\" — networking does not fix model behavior."
  },
  {
    "id": "aws_aif-0058",
    "mode": "exam",
    "topic": "Context limits",
    "obj": "2.2",
    "sub": "2.2.b",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "A user pastes a 400-page manual into one prompt and key facts are missing from the answer. What limitation is most likely?",
    "options": [
      "Inability to use JSON request bodies in typical AWS deployments",
      "Requirement to train from scratch per question in typical AWS deployments",
      "Context window size relative to document length",
      "Bedrock lacking HTTPS support in typical AWS deployments"
    ],
    "correct": 2,
    "explain": "Models attend within a finite context window. Strongest distractor: \"Requirement to train from scratch per question\" — inference does not require retraining per query."
  },
  {
    "id": "aws_aif-0059",
    "mode": "exam",
    "topic": "Evaluation",
    "obj": "2.2",
    "sub": "2.2.c",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "Before launching a customer-facing GenAI assistant, which evaluation is MOST critical?",
    "options": [
      "Task-specific accuracy and harmful output rates on representative prompts",
      "Number of colorful dashboards in the admin UI in typical AWS deployments",
      "Total count of S3 buckets in the org in typical AWS deployments",
      "Average CPU utilization of bastion hosts in typical AWS deployments"
    ],
    "correct": 0,
    "explain": "Business risk hinges on quality and safety on real prompts. Strongest distractor: \"Average CPU utilization of bastion hosts\" — infra metric unrelated to assistant quality."
  },
  {
    "id": "aws_aif-0060",
    "mode": "exam",
    "topic": "Bedrock overview",
    "obj": "2.3",
    "sub": "2.3.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Amazon Bedrock primarily provides what for builders?",
    "options": [
      "Managed access to foundation models via unified APIs",
      "Physical GPU shipment to your office in typical AWS deployments",
      "A replacement for all databases in typical AWS deployments",
      "DNS registration for domains in typical AWS deployments"
    ],
    "correct": 0,
    "explain": "Bedrock is a managed FM service with APIs and tooling. Strongest distractor: \"DNS registration for domains\" — Route 53 domain feature, not Bedrock."
  },
  {
    "id": "aws_aif-0061",
    "mode": "exam",
    "topic": "SageMaker vs Bedrock",
    "obj": "2.3",
    "sub": "2.3.b",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "When a team needs full control to train custom deep networks on proprietary code and containers, which service is usually primary?",
    "options": [
      "Amazon Bedrock only for all training workflows in typical AWS deployments",
      "Amazon S3 Glacier for model hosting in typical AWS deployments",
      "AWS Budgets for gradient descent in typical AWS deployments",
      "Amazon SageMaker AI for custom training and deployment"
    ],
    "correct": 3,
    "explain": "SageMaker supports custom training pipelines; Bedrock focuses on managed FMs. Strongest distractor: \"Amazon Bedrock only for all training workflows\" — Bedrock is not a full custom training platform for arbitrary networks."
  },
  {
    "id": "aws_aif-0062",
    "mode": "exam",
    "topic": "JumpStart",
    "obj": "2.3",
    "sub": "2.3.c",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models.html",
    "q": "SageMaker JumpStart helps teams do what faster?",
    "options": [
      "Deploy pretrained models and notebooks with curated templates",
      "Create IAM users without policies in typical AWS deployments",
      "Register trademarked domain names in typical AWS deployments",
      "Patch Windows desktop clients in typical AWS deployments"
    ],
    "correct": 0,
    "explain": "JumpStart offers pretrained models and solution templates. Strongest distractor: \"Patch Windows desktop clients\" — endpoint management outside JumpStart scope."
  },
  {
    "id": "aws_aif-0063",
    "mode": "exam",
    "topic": "Knowledge Bases",
    "obj": "2.3",
    "sub": "2.3.d",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "Bedrock Knowledge Bases primarily automate which integration step for RAG?",
    "options": [
      "Manual BGP peering negotiations in typical AWS deployments",
      "Embeddings, vector storage, and retrieval wiring to models",
      "Corporate tax filing with regulators in typical AWS deployments",
      "On-prem diesel generator maintenance in typical AWS deployments"
    ],
    "correct": 1,
    "explain": "Knowledge Bases handle ingestion, embedding, and retrieval orchestration. Strongest distractor: \"Manual BGP peering negotiations\" — unrelated networking task."
  },
  {
    "id": "aws_aif-0064",
    "mode": "exam",
    "topic": "Guardrails",
    "obj": "2.3",
    "sub": "2.3.a",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "Bedrock Guardrails are used to do what?",
    "options": [
      "Apply configurable safety and policy filters on model I/O",
      "Replace CloudTrail logging for all APIs in typical AWS deployments",
      "Provision EC2 instances in another Region in typical AWS deployments",
      "Store Terraform state locks in typical AWS deployments in typical AWS deployments"
    ],
    "correct": 0,
    "explain": "Guardrails filter harmful or off-policy content. Strongest distractor: \"Replace CloudTrail logging for all APIs\" — audit logging remains separate."
  },
  {
    "id": "aws_aif-0065",
    "mode": "exam",
    "topic": "No-code ML",
    "obj": "2.3",
    "sub": "2.3.b",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/canvas.html",
    "q": "Which SageMaker tool targets business analysts building models without writing code?",
    "options": [
      "Amazon Inspector in typical AWS deployments",
      "SageMaker Canvas",
      "SageMaker Model Monitor only in typical AWS deployments",
      "AWS Cloud9 in typical AWS deployments"
    ],
    "correct": 1,
    "explain": "Canvas provides visual ML for analysts. Strongest distractor: \"Amazon Inspector\" — vulnerability scanning, not no-code ML."
  },
  {
    "id": "aws_aif-0066",
    "type": "multi",
    "mode": "exam",
    "topic": "GenAI architecture",
    "obj": "2.3",
    "sub": "2.3.c",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Which TWO AWS components commonly appear in a Bedrock RAG architecture? (Select TWO)",
    "options": [
      "Foundation model invocation via Bedrock runtime API",
      "Vector store backing a knowledge base",
      "DynamoDB DAX for GPU training clusters when considered for enterprise AI workloads",
      "Snowmobile for prompt shipping when considered for enterprise AI workloads",
      "Route 53 health checks as the embedding model when considered for enterprise AI workloads"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "RAG chains retrieval from a vector store into FM calls. Strongest distractor: \"Route 53 health checks as the embedding model\" — health checks probe endpoints, they do not embed text."
  },
  {
    "id": "aws_aif-0067",
    "mode": "exam",
    "topic": "IAM for GenAI",
    "obj": "2.3",
    "sub": "2.3.d",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html",
    "q": "Which practice secures Bedrock API access in a shared account?",
    "options": [
      "Disabling authentication on private subnets in typical AWS deployments",
      "Least-privilege IAM policies scoped to required model actions",
      "Embedding access keys in mobile app binaries in typical AWS deployments",
      "Using the root user for application calls in typical AWS deployments"
    ],
    "correct": 1,
    "explain": "Scoped IAM limits blast radius for model APIs. Strongest distractor: \"Using the root user for application calls\" — violates least privilege."
  },
  {
    "id": "aws_aif-0068",
    "mode": "exam",
    "topic": "Networking",
    "obj": "2.3",
    "sub": "2.3.a",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html",
    "q": "Private connectivity from a VPC to Bedrock without traversing the internet commonly uses what?",
    "options": [
      "AWS PrivateLink interface VPC endpoint",
      "Public S3 website hosting in typical AWS deployments",
      "Open RDP to 0.0.0.0/0 in typical AWS deployments",
      "ICMP echo to all hosts in typical AWS deployments"
    ],
    "correct": 0,
    "explain": "Interface endpoints provide private Bedrock access. Strongest distractor: \"Open RDP to 0.0.0.0/0\" — insecure and unrelated."
  },
  {
    "id": "aws_aif-0069",
    "mode": "exam",
    "topic": "Model choice on AWS",
    "obj": "2.3",
    "sub": "2.3.b",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/models.html",
    "q": "Bedrock model access policies typically require administrators to do what before developers invoke a model?",
    "options": [
      "Reboot every EC2 instance weekly in typical AWS deployments in typical AWS deployments",
      "Disable all KMS encryption in typical AWS deployments in typical AWS deployments",
      "Migrate DNS to a third-party registrar in typical AWS deployments in typical AWS deployments",
      "Enable model access for the account or role in Bedrock settings"
    ],
    "correct": 3,
    "explain": "Model access must be granted before invocation. Strongest distractor: \"Migrate DNS to a third-party registrar\" — unrelated to Bedrock entitlements."
  },
  {
    "id": "aws_aif-0070",
    "mode": "exam",
    "topic": "Responsible deployment",
    "obj": "2.3",
    "sub": "2.3.c",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "When rolling out a GenAI feature handling PII, which AWS-layer combination is MOST appropriate?",
    "options": [
      "Hard-coded secrets in Lambda environment variables only in typical AWS deployments",
      "Disabling CloudTrail to reduce noise in typical AWS deployments",
      "Private connectivity, IAM-scoped access, Guardrails, and logging",
      "Public anonymous endpoints without encryption in typical AWS deployments"
    ],
    "correct": 2,
    "explain": "Defense in depth combines network privacy, authZ, safety filters, and audit logs. Strongest distractor: \"Public anonymous endpoints without encryption\" — exposes data and abuse risk."
  }
];
