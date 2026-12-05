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
      "AI learns from data patterns; rules encode fixed if-then logic",
      "Rule engines require GPUs while AI inference always runs on CPUs only",
      "Automation is strictly cloud-only while AI workloads stay on-premises",
      "AI cannot automate document classification or customer-support workflows"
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
      "VPC subnet identifiers assigned to SageMaker inference endpoints",
      "S3 bucket policies governing training-data access for the ML project",
      "Labeled target outputs paired with each training input example",
      "Random seeds chosen only to initialize neural-network weight tensors"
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
      "k-means clustering that groups unlabeled records without neural layers",
      "Neural networks with multiple stacked hidden layers",
      "Ordinary linear regression trained on a single numeric feature column",
      "Shallow decision trees trained without bagging or boosting ensembles"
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
      "Predicting house prices from labeled historical sales transactions",
      "Classifying inbound email as spam or ham using human-tagged messages",
      "Translating French news articles to English with parallel sentence pairs",
      "Grouping shoppers by purchase behavior without preset category labels"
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
      "Dimensionality reduction that projects features into fewer components",
      "Multi-class classification among several discrete sentiment categories",
      "Regression",
      "Reinforcement learning"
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
      "It memorizes every training row and cannot generalize to validation data",
      "It requires a GPU accelerator for every low-latency inference request",
      "It eliminates the need for any holdout validation or test dataset",
      "It is too simple to capture meaningful patterns in the training data"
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
      "Tokenizing raw text into vocabulary units the transformer encoder consumes",
      "Normalizing letter case and punctuation based on each NLP task’s requirements",
      "Assigning a separate Elastic IP address to every sentence in the corpus",
      "Rotating IAM access keys synchronously with each tokenizer vocabulary rebuild",
      "Mounting Amazon EFS volumes to store individual comma characters from CSV exports"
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
      "Supervised batch classification",
      "Unsupervised PCA",
      "Static rule macros"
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
      "Amazon Route 53",
      "Amazon Comprehend",
      "Amazon EC2 Auto Scaling",
      "AWS CloudTrail"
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
      "Rotating relational-database master passwords on a fixed monthly schedule",
      "Scheduling cron-driven batch jobs on a general-purpose EC2 instance",
      "Flagging unsafe user-uploaded images in a moderation review queue",
      "Provisioning VPC peering connections between isolated analytics subnets"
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
      "Hard-coding last fiscal year totals as next year demand with no model",
      "Training a time-series forecast on historical sales and holiday features",
      "Applying Route 53 geolocation DNS routing policies for seasonal traffic",
      "Archiving raw sales receipts in S3 Glacier without analytical processing"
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
      "Real-time inference endpoints scoring transactions with rich features",
      "Exporting weekly CSV extracts from the data lake into desktop spreadsheets",
      "Manual fraud review of every card authorization by human analysts",
      "Relying on static IP allow lists without behavioral transaction features"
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
      "Recommendation ranking learned from viewer history and catalog metadata",
      "Allocating IPv6 address blocks across dual-stack application VPC subnets",
      "Cryptographically signing device firmware images before factory deployment",
      "Serving identical cached web pages to every user without personalization"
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
      "Disabling server-side encryption on the finance team’s S3 invoice bucket",
      "Running ad hoc shell scripts on EC2 without OCR or document-understanding ML",
      "OCR plus NLP or custom models extracting structured invoice header fields",
      "Lowering public DNS TTL values to accelerate global catalog propagation"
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
      "Amazon MQ managed message broker for decoupled application workloads",
      "AWS Artifact compliance report portal for audit documentation",
      "Amazon Lightsail simplified VPS instances for small web applications"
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
      "Amazon Polly neural text-to-speech for article narration",
      "Amazon RDS read replicas scaling read-heavy relational database traffic",
      "AWS KMS multi-Region customer master keys for encryption key durability",
      "Elastic Load Balancing distributing HTTP requests across healthy targets"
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
      "Routing factory camera traffic using Route 53 geolocation DNS policies only",
      "Custom SageMaker vision training on labeled images of line-defect patterns",
      "Replacing industrial cameras with consumer spinning-rust hard-disk arrays",
      "Deleting all labeled defect imagery to reduce monthly S3 storage charges"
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
      "Automatic speech-to-text transcription streaming for live agent-assist panels",
      "Sentiment or intent classification applied to customer call transcripts",
      "Bare-metal server rack inventory reconciliation in a colocation facility",
      "Enforcing organization-wide S3 bucket naming convention compliance audits",
      "Applying emergency patches to static NAT gateway configuration during incidents"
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
      "Deploying the trained model endpoint directly to full production traffic",
      "Enabling cross-Region S3 bucket replication for disaster-recovery backups",
      "Purchasing one-year Reserved Instances to discount GPU training clusters",
      "Defining measurable business outcomes and model success metrics upfront"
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
      "Selecting the cheapest S3 storage class regardless of data-access patterns",
      "Publishing exploratory Jupyter notebooks to a public GitHub gist repository",
      "Representative samples that reflect the production customer population",
      "Painting EC2 instance chassis colors to match corporate marketing palettes"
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
      "It replaces continuous SageMaker Model Monitor drift detection entirely",
      "Informative features improve model learnability and human interpretability",
      "It removes any requirement for held-out validation or test evaluation sets",
      "It guarantees near-zero per-inference cost on every deployment endpoint"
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
      "Replacing structured application logging exported to Amazon CloudWatch Logs",
      "Estimating generalization on holdout data after hyperparameter selection",
      "Archiving Terraform module hyperparameters alongside infrastructure state",
      "Serving as the sole labeled dataset used for both training and evaluation"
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
      "Random guessing for speed",
      "Mixing train and test rows before split",
      "Deleting minority classes to balance counts artificially"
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
      "Sharing the AWS account root user password across data-science team members",
      "Editing public internet gateway route tables during algorithm comparison",
      "Recording employee badge colors in the experiment-tracking spreadsheet",
      "Fixed train/validation splits and consistent evaluation metric definitions"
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
      "Input feature distributions shifting away from training-time baselines",
      "Static CloudFront HTML cache hit ratio remaining unchanged week over week",
      "Timestamp of the most recent IAM policy document revision in IAM Identity Center",
      "Provisioned EBS volume capacity shown in the EC2 console block-device mapping"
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
      "Deleting production endpoints immediately without any rollback contingency plan",
      "Retraining on recent labeled examples with validation before staged rollout",
      "Disabling SageMaker and CloudWatch alarms to silence perceived noise alerts",
      "Freezing model weights indefinitely to avoid any perceived production change risk"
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
      "Versioned training-dataset snapshot checksums or content-addressable hashes",
      "Recorded model hyperparameters plus Git commit identifiers for training code",
      "Office seating-chart PDFs archived in a shared human-resources document share",
      "Weekly cafeteria menu PDFs stored alongside experiment metadata spreadsheets",
      "Unused DNS TTL integer copied from a deprecated Route 53 hosted zone record"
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
      "Classifying each inbound record into one of several predefined static labels",
      "Automatically reprogramming VPC route tables when application traffic spikes",
      "Eliminating every human reviewer from high-risk medical triage decisions",
      "Generating novel text or images conditioned on patterns learned from data"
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
      "It cannot be hosted in any public or private cloud environment",
      "It never requires content guardrails when exposed to external end users",
      "Broad pretraining on large corpora, adapted by prompting or fine-tuning",
      "It executes forward passes without storing any learned weight parameters"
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
      "Raw IAM policy JSON documents attached to IAM roles and users",
      "Sequences of subword tokens derived from natural-language text input",
      "Captured DNS query and response packets from a Resolver query log",
      "Manufacturer GPU serial numbers etched on accelerator hardware trays"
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
      "Modeling long-range dependencies between distant tokens in a sequence",
      "Parallelizing self-attention matrix work across token positions during training",
      "Eliminating the need for curated training corpora when fine-tuning transformers",
      "Guaranteeing factual answers without retrieval-augmented grounding pipelines",
      "Removing all GPU memory consumption during billion-parameter model training"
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
      "OpenSSH host-key fingerprints administrators store in known_hosts files",
      "Dense vectors encoding semantic similarity between text passages",
      "Physical rack-unit coordinates printed on data-center floor-plan diagrams",
      "Aggregated monthly AWS invoice line items sorted by service and Region"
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
      "Interactive-console passwords end users memorize for AWS Management Console login",
      "S3 object ACL grant entries listing canonical IDs and permission bits",
      "CloudFormation stack names visible in the CloudFormation console resource list",
      "Learned numerical weights tuned during training that shape model behavior"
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
      "Configuring DHCP option sets that assign DNS resolvers to VPC subnets",
      "Learning general representations from very large unlabeled or mixed corpora",
      "Authoring a unique IAM policy document for every single Bedrock inference call",
      "Mounting shared Amazon EFS file systems on each developer laptop workstation"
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
      "EBS snapshot IDs",
      "IAM user ARNs"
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
      "Configuring inter-Region VPC peering",
      "Drafting varied customer email responses from policy snippets",
      "Computing exact payroll tax withholdings from statute formulas",
      "Assigning consecutive S3 object keys manually"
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
      "Large language models refuse to emit any numeric characters in responses",
      "Large language models can run only on-premises mainframe hardware partitions",
      "LLMs may hallucinate or miscalculate safety-critical medication dosage values",
      "Large language models cannot be invoked through interface VPC endpoints"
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
      "Embedding long-lived root-account access keys directly in application code",
      "Lowering sampling temperature toward more deterministic token generation",
      "Raising max output tokens without limit regardless of cost or latency budgets",
      "Turning off all model-invocation and API audit logging across the account"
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
      "Retrieval-augmented generation querying an updated enterprise knowledge base",
      "Hard-coding the entire policy corpus inside a static, rarely edited system prompt",
      "Freezing all policy PDF uploads so the chatbot never ingests revised guidance",
      "Persisting policy paragraphs exclusively inside visitor browser cookie storage"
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
      "Counting IAM groups defined in IAM Identity Center permission-set assignments",
      "Choosing light versus dark theme colors in the AWS Management Console UI",
      "Age in days since the VPC resource was originally created in CloudFormation",
      "Billable input and output token counts recorded for each inference request"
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
      "Disabling response streaming to increase time-to-first-token for chat UX",
      "Ignoring documented model prompt-length and context-window limits entirely",
      "Balancing interactive latency against answer quality for expected prompts",
      "Selecting the largest available foundation model regardless of response time"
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
      "Verifying binding contract clauses without authoritative document retrieval",
      "Posting exact double-entry ledger entries from regulated accounting charts",
      "Brainstorming marketing taglines with optional human editor refinement passes",
      "Summarizing internal meeting notes with hyperlinks to cited source passages",
      "Drafting FAQ answer suggestions grounded in an indexed knowledge-base corpus"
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
      "Eliminating IAM-authenticated SigV4 signing on private Bedrock API calls",
      "Guaranteeing zero hallucinations solely by switching to private networking",
      "Removing per-token inference charges by enabling VPC interface endpoints",
      "Keeping generative API traffic off the public internet using private links"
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
      "Bedrock runtime APIs rejecting structured JSON bodies in InvokeModel requests",
      "Mandatory full foundation-model pretraining from scratch before each user query",
      "Finite context-window limits relative to the pasted manual’s token length",
      "Amazon Bedrock lacking TLS encryption on model invocation HTTPS endpoints"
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
      "Task accuracy and harmful-output rates on production-like prompt sets",
      "Number of colorful operational dashboards pinned in the admin console UI",
      "Organization-wide count of S3 buckets regardless of data sensitivity labels",
      "Average CPU utilization percentages collected from bastion host EC2 instances"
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
      "Managed access to multiple foundation models through unified service APIs",
      "Physical shipment of GPU accelerators directly to your corporate office",
      "A drop-in replacement eliminating every operational or analytical database",
      "Domain registration and DNS hosting sold as part of the Bedrock service"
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
      "Using Amazon Bedrock as the only service for arbitrary custom GPU training jobs",
      "Hosting live inference endpoints on Amazon S3 Glacier archival storage classes",
      "Using AWS Budgets cost alerts to implement stochastic gradient-descent updates",
      "Amazon SageMaker AI for custom training pipelines and managed deployment"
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
      "Deploying pretrained models and solution notebooks from curated JumpStart templates",
      "Creating large numbers of IAM users without attaching least-privilege IAM policies",
      "Registering trademarked internet domain names through the SageMaker console",
      "Patching Windows desktop operating systems from the SageMaker Studio UI"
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
      "Negotiating carrier BGP peering sessions between external autonomous systems",
      "Embeddings ingestion, vector storage, and retrieval orchestration for RAG",
      "Preparing corporate income-tax filings submitted to national revenue agencies",
      "Scheduling preventive maintenance on on-premises diesel backup generators"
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
      "Applying configurable safety and policy filters on model prompts and outputs",
      "Replacing AWS CloudTrail management and data-event logging for every AWS API",
      "Launching additional EC2 instances in a secondary Region for horizontal scaling",
      "Persisting exclusive Terraform state locking metadata inside a DynamoDB table"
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
      "Amazon Inspector",
      "SageMaker Canvas",
      "SageMaker Model Monitor only",
      "AWS Cloud9"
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
      "Invoking a foundation model through the Amazon Bedrock runtime InvokeModel API",
      "A managed vector store backing a Bedrock Knowledge Base retrieval index",
      "Amazon DynamoDB Accelerator clusters pretending to replace GPU training nodes",
      "AWS Snowmobile appliances physically shipping prompt payloads between sites",
      "Amazon Route 53 health checks probing load-balancer targets instead of embeddings"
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
      "Disabling authentication requirements for Bedrock calls on internal VPC subnets",
      "Least-privilege IAM policies granting only required Bedrock model API actions",
      "Embedding long-term IAM access keys inside publicly distributed mobile binaries",
      "Invoking Bedrock using the AWS account root user for everyday application traffic"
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
      "AWS PrivateLink interface VPC endpoint for Amazon Bedrock",
      "Hosting static marketing websites from a public Amazon S3 bucket endpoint",
      "Opening Remote Desktop Protocol from 0.0.0.0/0 to every EC2 instance",
      "Sending ICMP echo requests to every routable host in the VPC CIDR block"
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
      "Rebooting every EC2 instance in the account on a fixed weekly maintenance window",
      "Disabling AWS KMS encryption for all S3 buckets storing model-artifact data",
      "Migrating public DNS zones from Route 53 to an external domain registrar",
      "Enabling model access for the account or IAM principal in Bedrock settings"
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
      "Storing database passwords as hard-coded Lambda environment variable strings",
      "Disabling AWS CloudTrail logging to reduce perceived operational alert volume",
      "Private VPC connectivity, scoped IAM, Bedrock Guardrails, and audit logging",
      "Exposing anonymous public HTTPS endpoints without encryption or authentication"
    ],
    "correct": 2,
    "explain": "Defense in depth combines network privacy, authZ, safety filters, and audit logs. Strongest distractor: \"Public anonymous endpoints without encryption\" — exposes data and abuse risk."
  }
];
