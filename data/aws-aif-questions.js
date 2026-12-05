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
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "Which statement best distinguishes artificial intelligence from simple rule-based automation?",
    "options": [
      "AI learns from data patterns; rules encode fixed if-then logic, as described",
      "Rule engines require GPUs while AI inference always runs on CPUs only",
      "Automation is strictly cloud-only while AI workloads stay on-premises",
      "AI cannot automate document classification or customer-support workflows, as described"
    ],
    "correct": 0,
    "explain": "AI learns statistical patterns; classic automation encodes explicit rules. Strongest distractor: \"AI cannot automate document classification or customer-support workflows, as described\" — hardware is not the defining difference."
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
      "S3 bucket policies governing training-data access for the ML project, as described",
      "Labeled target outputs paired with each training input example, as described",
      "Random seeds chosen only to initialize neural-network weight tensors"
    ],
    "correct": 2,
    "explain": "Supervised learning uses labeled input-output pairs to learn a mapping. Strongest distractor: \"S3 bucket policies governing training-data access for the ML project, as described\" — governance matters but is not what labels mean in ML."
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
      "k-means clustering that groups unlabeled records without neural layers, as described",
      "Neural networks with multiple stacked hidden layers, as described, in this case",
      "Ordinary linear regression trained on a single numeric feature column",
      "Shallow decision trees trained without bagging or boosting ensembles"
    ],
    "correct": 1,
    "explain": "Deep learning uses deep neural networks to learn hierarchical representations. Strongest distractor: \"k-means clustering that groups unlabeled records without neural layers, as described\" — clustering is unsupervised and not synonymous with deep learning."
  },
  {
    "id": "aws_aif-0004",
    "mode": "exam",
    "topic": "Inference vs training",
    "obj": "1.1",
    "sub": "1.1.c",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "When a deployed model scores new customer chats in real time, which phase is this?",
    "options": [
      "Online inference scoring new data with a deployed production model",
      "Hyperparameter tuning jobs searching learning rates on training data",
      "Feature engineering pipelines building columns before model training",
      "Data labeling workflows assigning ground-truth tags to raw examples"
    ],
    "correct": 0,
    "explain": "Inference applies a trained model to new data. Strongest distractor: \"Hyperparameter tuning jobs searching learning rates on training data\" — features may be built earlier; scoring live traffic is inference."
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
    "explain": "Clustering discovers structure without labeled outcomes. Strongest distractor: \"Translating French news articles to English with parallel sentence pairs\" — that is supervised classification."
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
      "Overfitting to training noise, as described",
      "Underfitting due to too few features, as described"
    ],
    "correct": 2,
    "explain": "Large train vs validation gap indicates overfitting. Strongest distractor: \"Underfitting due to too few features, as described\" — underfitting usually hurts both train and validation."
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
      "Dimensionality reduction that projects features into fewer components, as described",
      "Multi-class classification among several discrete sentiment categories",
      "Regression",
      "Reinforcement learning"
    ],
    "correct": 1,
    "explain": "Discrete category assignment is classification. Strongest distractor: \"Dimensionality reduction that projects features into fewer components, as described\" — regression predicts continuous values, not sentiment labels."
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
      "Clustering",
      "Topic modeling",
      "Object detection"
    ],
    "correct": 0,
    "explain": "Continuous numeric targets use regression. Strongest distractor: \"Clustering\" — kWh is continuous, not two classes."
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
    "explain": "High bias reflects underfitting from overly simple hypotheses. Strongest distractor: \"It memorizes every training row and cannot generalize to validation data\" — memorization aligns with high variance/overfitting."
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
      "Stemming or lemmatization reducing tokens to consistent root word forms",
      "Training custom skip-gram word embeddings from scratch on every document",
      "Applying batch normalization between transformer blocks as NLP preprocessing"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Tokenization and normalization prepare text for modeling. Strongest distractor: \"Applying batch normalization between transformer blocks as NLP preprocessing\" — layer normalization aids training stability, not classic text preprocessing."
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
      "Tabular regression on numeric warehouse sensor readings",
      "Time-series clustering of sequential camera frame timestamps",
      "Graph embeddings learned from supply-chain relationship edges",
      "Computer vision analysis detecting objects in images and video"
    ],
    "correct": 3,
    "explain": "Image understanding is computer vision. Strongest distractor: \"Time-series clustering of sequential camera frame timestamps\" — video may be time-ordered but face detection is vision, not TS clustering."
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
      "Amazon Textract",
      "Amazon Comprehend",
      "Amazon Kendra",
      "Amazon Lex"
    ],
    "correct": 1,
    "explain": "Comprehend provides managed NLP including entity recognition. Strongest distractor: \"Amazon Kendra\" — enterprise search indexes documents; Comprehend extracts entities from text without a custom model."
  },
  {
    "id": "aws_aif-0014",
    "mode": "exam",
    "topic": "Rekognition",
    "obj": "1.2",
    "sub": "1.2.d",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/rekognition/latest/dg/what-is.html",
    "q": "Which scenario is a strong fit for Amazon Rekognition?",
    "options": [
      "Running Amazon Comprehend sentiment analysis on plain-text support tickets",
      "Indexing PDF manuals for semantic search with Amazon Kendra enterprise search",
      "Flagging unsafe user-uploaded images in a moderation review queue",
      "Transcribing call-center audio to text using Amazon Transcribe batch jobs"
    ],
    "correct": 2,
    "explain": "Rekognition analyzes images and video for labels and moderation. Strongest distractor: \"Transcribing call-center audio to text using Amazon Transcribe batch jobs\" — speech-to-text, not image moderation."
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
      "Running k-means clustering on SKU categories without temporal demand features",
      "Fitting a binary classifier that labels each store open or closed by calendar day"
    ],
    "correct": 1,
    "explain": "Demand planning uses historical patterns; ML forecasting models handle seasonality. Strongest distractor: \"Hard-coding last fiscal year totals as next year demand with no model\" — ignores uncertainty and drivers."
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
    "explain": "Fraud scoring needs online inference with rich features. Strongest distractor: \"Exporting weekly CSV extracts from the data lake into desktop spreadsheets\" — too slow for real-time authorization."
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
      "Batch sentiment classification labeling each review positive or negative only",
      "Object-detection bounding boxes around actors in each video frame thumbnail",
      "Serving identical static HTML catalog pages without collaborative filtering"
    ],
    "correct": 0,
    "explain": "Recommendations learn preferences from interactions. Strongest distractor: \"Serving identical static HTML catalog pages without collaborative filtering\" — static pages improve delivery, not personalized ranking."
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
      "Indexing invoice PDF text with Amazon Kendra without structured field extraction",
      "Running Amazon Comprehend entity detection on invoices without layout-aware OCR",
      "OCR plus NLP or custom models extracting structured invoice header fields",
      "Storing scanned invoices in Amazon S3 Glacier for archival without Textract parsing"
    ],
    "correct": 2,
    "explain": "Invoices need text extraction and field parsing. Strongest distractor: \"Running Amazon Comprehend entity detection on invoices without layout-aware OCR\" — entities alone miss layout-specific invoice fields."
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
      "Amazon Connect",
      "Amazon Polly",
      "Amazon Kendra",
      "Amazon Lex conversational AI"
    ],
    "correct": 3,
    "explain": "Lex provides conversational AI building blocks. Strongest distractor: \"Amazon Connect\" — contact-center telephony, not intent and slot dialog authoring."
  },
  {
    "id": "aws_aif-0020",
    "mode": "comparison",
    "topic": "Speech",
    "obj": "1.2",
    "sub": "1.2.b",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/transcribe/latest/dg/how-it-works.html",
    "q": "Converting call-center audio to searchable text should primarily use which service?",
    "options": [
      "Amazon Transcribe automatic speech recognition for call-center recordings",
      "Amazon Polly neural text-to-speech for scripted announcements",
      "Amazon Comprehend topic modeling on existing chat transcript text",
      "Amazon Translate batch localization of support article knowledge bases"
    ],
    "correct": 0,
    "explain": "Transcribe performs automatic speech recognition. Strongest distractor: \"Amazon Polly neural text-to-speech for scripted announcements\" — synthesis is the inverse of speech-to-text transcription."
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
      "Amazon Comprehend",
      "Amazon Translate",
      "Amazon Polly",
      "Amazon Transcribe"
    ],
    "correct": 1,
    "explain": "Translate provides neural machine translation at scale. Strongest distractor: \"Amazon Comprehend\" — NLP analysis, not cross-language neural translation."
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
      "Amazon Polly neural text-to-speech for article narration, as described, in this case",
      "Amazon RDS read replicas scaling read-heavy relational database traffic",
      "AWS KMS multi-Region customer master keys for encryption key durability",
      "Elastic Load Balancing distributing HTTP requests across healthy targets, as described"
    ],
    "correct": 0,
    "explain": "Polly synthesizes speech from text. Strongest distractor: \"Elastic Load Balancing distributing HTTP requests across healthy targets, as described\" — database scaling, not speech synthesis."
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
      "Calling Amazon Rekognition DetectLabels once without custom training on defect classes",
      "Custom SageMaker vision training on labeled images of line-defect patterns",
      "Running Amazon Comprehend custom classification on OCR text scraped from images",
      "Fine-tuning a large language model on defect write-ups without any labeled images"
    ],
    "correct": 1,
    "explain": "Novel domains need custom training on proprietary labels. Strongest distractor: \"Fine-tuning a large language model on defect write-ups without any labeled images\" — text-only tuning lacks visual defect signal."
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
      "Amazon Connect contact-flow IVR routing without language analytics on transcripts",
      "SageMaker Autopilot tabular classification on unrelated product catalog SKUs",
      "Amazon Kendra index rebuilds for static FAQ HTML without live call audio ingestion"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Contact centers transcribe calls and analyze language for routing and coaching. Strongest distractor: \"Amazon Kendra index rebuilds for static FAQ HTML without live call audio ingestion\" — search indexing alone misses live speech analytics."
  },
  {
    "id": "aws_aif-0025",
    "mode": "exam",
    "topic": "ML lifecycle",
    "obj": "1.3",
    "sub": "1.3.a",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "Which activity belongs in the problem formulation stage of an ML project?",
    "options": [
      "Deploying the trained model endpoint directly to full production traffic",
      "Enabling cross-Region S3 bucket replication for disaster-recovery backups, as described",
      "Purchasing one-year Reserved Instances to discount GPU training clusters",
      "Defining measurable business outcomes and model success metrics upfront, as described"
    ],
    "correct": 3,
    "explain": "Problem formulation clarifies goals and metrics before building. Strongest distractor: \"Enabling cross-Region S3 bucket replication for disaster-recovery backups, as described\" — that is later operations."
  },
  {
    "id": "aws_aif-0026",
    "mode": "exam",
    "topic": "Data collection",
    "obj": "1.3",
    "sub": "1.3.b",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "During data collection, which concern is most critical for model validity?",
    "options": [
      "Oversampling only the majority class to inflate headline accuracy metrics",
      "Publishing exploratory Jupyter notebooks to a public GitHub gist repository",
      "Representative samples that reflect the production customer population",
      "Collecting training rows exclusively from a single pilot region or channel"
    ],
    "correct": 2,
    "explain": "Representative data prevents skewed generalization. Strongest distractor: \"Collecting training rows exclusively from a single pilot region or channel\" — narrow sampling introduces geographic or channel bias."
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
    "explain": "Good features expose signal algorithms can use. Strongest distractor: \"It removes any requirement for held-out validation or test evaluation sets\" — validation remains essential."
  },
  {
    "id": "aws_aif-0028",
    "type": "order",
    "mode": "exam",
    "topic": "Lifecycle order",
    "obj": "1.3",
    "sub": "1.3.d",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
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
      "Replacing structured application logging exported to Amazon CloudWatch Logs, as described",
      "Estimating generalization on holdout data after hyperparameter selection, as described",
      "Archiving Terraform module hyperparameters alongside infrastructure state",
      "Serving as the sole labeled dataset used for both training and evaluation"
    ],
    "correct": 1,
    "explain": "Test sets provide unbiased final evaluation. Strongest distractor: \"Replacing structured application logging exported to Amazon CloudWatch Logs, as described\" — that would leak evaluation into training."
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
    "explain": "Consistent labeling rubrics reduce noise. Strongest distractor: \"Deleting minority classes to balance counts artificially\" — causes data leakage."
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
      "Varying train and validation splits independently for each algorithm trial run",
      "Changing the evaluation metric definition between algorithm leaderboard comparisons",
      "Tuning different random seeds without documenting hyperparameter search budgets",
      "Fixed train/validation splits and consistent evaluation metric definitions"
    ],
    "correct": 3,
    "explain": "Fixed splits and metrics isolate algorithm differences. Strongest distractor: \"Varying train and validation splits independently for each algorithm trial run\" — changing splits confounds algorithm comparisons."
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
      "SageMaker endpoint instance count remaining flat despite traffic growth patterns",
      "Training job wall-clock duration increasing after switching GPU instance families",
      "Holdout test accuracy improving while production precision on live traffic drops"
    ],
    "correct": 0,
    "explain": "Drift shows up as changing input statistics. Strongest distractor: \"Holdout test accuracy improving while production precision on live traffic drops\" — metric divergence can indicate issues but feature distribution shift is the drift signal."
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
    "explain": "Concept drift often needs refreshed training and governed rollout. Strongest distractor: \"Freezing model weights indefinitely to avoid any perceived production change risk\" — perpetuates poor accuracy."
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
      "Exported CloudWatch dashboard PNG screenshots stored with each training job",
      "Curated Amazon SageMaker Feature Store offline feature group schema versions",
      "Default VPC security group identifiers logged beside each hyperparameter sweep"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Data and configuration/code hashes enable reproducibility. Strongest distractor: \"Curated Amazon SageMaker Feature Store offline feature group schema versions\" — useful lineage but not a substitute for dataset and code snapshots."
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
      "Compressing foundation model weights with quantization for cheaper inference only",
      "Eliminating every human reviewer from high-risk medical triage decisions",
      "Generating novel text or images conditioned on patterns learned from data"
    ],
    "correct": 3,
    "explain": "GenAI creates novel outputs conditioned on prompts or context. Strongest distractor: \"Classifying each inbound record into one of several predefined static labels\" — that describes traditional discriminative models."
  },
  {
    "id": "aws_aif-0038",
    "mode": "exam",
    "topic": "Foundation models",
    "obj": "2.1",
    "sub": "2.1.b",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models.html",
    "q": "What distinguishes a foundation model from a small task-specific model?",
    "options": [
      "It cannot be hosted in any public or private cloud environment",
      "It never requires content guardrails when exposed to external end users",
      "Broad pretraining on large corpora, adapted by prompting or fine-tuning",
      "It executes forward passes without storing any learned weight parameters"
    ],
    "correct": 2,
    "explain": "FMs are large pretrained models adapted downstream. Strongest distractor: \"It executes forward passes without storing any learned weight parameters\" — all neural models have parameters."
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
      "Fixed-length one-hot encodings of entire documents without subword segmentation",
      "Sequences of subword tokens derived from natural-language text input",
      "Aggregated time-series telemetry features from IoT device metric streams",
      "Hand-crafted regular-expression patterns matched against raw character strings"
    ],
    "correct": 1,
    "explain": "LLMs model token sequences. Strongest distractor: \"Fixed-length one-hot encodings of entire documents without subword segmentation\" — bag-of-words style encodings are not the primary LLM input representation."
  },
  {
    "id": "aws_aif-0040",
    "mode": "exam",
    "topic": "Diffusion",
    "obj": "2.1",
    "sub": "2.1.a",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/models.html",
    "q": "Image generation models using iterative denoising are commonly associated with which approach?",
    "options": [
      "Diffusion models",
      "k-means clustering",
      "Linear SVMs",
      "Variational autoencoders"
    ],
    "correct": 0,
    "explain": "Diffusion models denoise latent representations to synthesize images. Strongest distractor: \"Variational autoencoders\" — VAEs generate but iterative denoising diffusion is the cited image approach."
  },
  {
    "id": "aws_aif-0041",
    "type": "multi",
    "mode": "exam",
    "topic": "Transformers",
    "obj": "2.1",
    "sub": "2.1.a",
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
    "explain": "Attention links distant tokens and trains efficiently on accelerators. Strongest distractor: \"Eliminating the need for curated training corpora when fine-tuning transformers\" — attention does not ensure factuality."
  },
  {
    "id": "aws_aif-0042",
    "mode": "exam",
    "topic": "Agentic AI",
    "obj": "2.1",
    "sub": "2.1.f",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html",
    "q": "Which description best captures agentic AI on Amazon Bedrock compared with a single-turn text completion?",
    "options": [
      "A Bedrock Agent orchestrating multi-step tasks with tool APIs via action groups",
      "A one-shot InvokeModel call returning static text with no tool or memory orchestration",
      "A SageMaker training job fine-tuning embeddings without any runtime planning loop",
      "An S3 lifecycle rule transitioning objects to Glacier without model reasoning"
    ],
    "correct": 0,
    "explain": "Agentic systems plan steps, call tools, and iterate toward goals. Strongest distractor: \"A one-shot InvokeModel call returning static text with no tool or memory orchestration\" — completion alone lacks goal-directed tool use."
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
      "Sparse bag-of-words frequency histograms without learned dense representations",
      "Dense vectors encoding semantic similarity between text passages used",
      "Principal-component scores from tabular numeric columns in a spreadsheet export",
      "SHA-256 checksum hashes of raw document bytes stored for deduplication only"
    ],
    "correct": 1,
    "explain": "Embeddings encode meaning for similarity and retrieval. Strongest distractor: \"Sparse bag-of-words frequency histograms without learned dense representations\" — counts lack dense semantic geometry."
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
      "Regression"
    ],
    "correct": 0,
    "explain": "Multimodal models fuse multiple input modalities. Strongest distractor: \"Unimodal batch-only\" — regression predicts numbers, not vision-language reasoning."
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
      "Hyperparameter values such as learning rate and batch size chosen before training",
      "Inference prompt templates and guardrail policy identifiers stored in Parameter Store",
      "SageMaker training job Amazon Resource Names logged for billing reconciliation",
      "Learned numerical weights tuned during training that shape model behavior"
    ],
    "correct": 3,
    "explain": "Parameters are numerical weights tuned during training. Strongest distractor: \"Hyperparameter values such as learning rate and batch size chosen before training\" — hyperparameters configure training but are not learned weight tensors."
  },
  {
    "id": "aws_aif-0046",
    "mode": "exam",
    "topic": "Hallucination intro",
    "obj": "2.2",
    "sub": "2.2.b",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "When an LLM fabricates a plausible but false citation, this is commonly called what?",
    "options": [
      "Prompt injection attacks",
      "Temperature drift",
      "Hallucination",
      "Knowledge cutoff"
    ],
    "correct": 2,
    "explain": "Hallucinations are confident but incorrect generations. Strongest distractor: \"Knowledge cutoff\" — stale training data limits facts but is not the name for fabricated citations."
  },
  {
    "id": "aws_aif-0047",
    "mode": "exam",
    "topic": "Pretraining",
    "obj": "2.1",
    "sub": "2.1.c",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models.html",
    "q": "Pretraining a foundation model typically involves which activity?",
    "options": [
      "Fine-tuning a small classifier head on a few dozen labeled enterprise examples",
      "Learning general representations from very large unlabeled or mixed corpora",
      "Distilling a compact student model from a teacher without broad corpus exposure",
      "Running hyperparameter search on a tiny curated dataset without foundation-scale data"
    ],
    "correct": 1,
    "explain": "Pretraining learns broad representations before specialization. Strongest distractor: \"Fine-tuning a small classifier head on a few dozen labeled enterprise examples\" — fine-tuning adapts pretrained models; it is not large-corpus pretraining."
  },
  {
    "id": "aws_aif-0048",
    "type": "multi",
    "mode": "exam",
    "topic": "GenAI outputs",
    "obj": "2.1",
    "sub": "2.1.b",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Which TWO are common generative output modalities supported by modern FMs? (Select TWO)",
    "options": [
      "Natural language text",
      "Synthetic images from generative models",
      "Structured tabular feature vectors for classical gradient-boosted models",
      "Real-time BGP route table entries advertised by edge routers",
      "Lossless PNG checksum digests used only for filesystem integrity checks"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "FMs commonly generate text and images among other modalities. Strongest distractor: \"Structured tabular feature vectors for classical gradient-boosted models\" — classical ML inputs, not generative FM outputs."
  },
  {
    "id": "aws_aif-0049",
    "mode": "exam",
    "topic": "GenAI fit",
    "obj": "2.2",
    "sub": "2.2.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Which use case is a strong GenAI fit compared with rigid templates alone?",
    "options": [
      "Parsing fixed-width mainframe logs with deterministic regular-expression rules only",
      "Drafting varied customer email responses from policy snippets",
      "Computing exact payroll tax withholdings from statute formulas",
      "Translating relational schema DDL scripts between database engines verbatim"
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
      "Large language models can run only on-premises mainframe hardware partitions, as described",
      "LLMs may hallucinate or miscalculate safety-critical medication dosage values",
      "Large language models cannot be invoked through interface VPC endpoints"
    ],
    "correct": 2,
    "explain": "High-risk numeric tasks need verified systems; LLMs are probabilistic. Strongest distractor: \"Large language models can run only on-premises mainframe hardware partitions, as described\" — they can output numbers but unreliably."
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
      "Lowering sampling temperature toward more deterministic token generation, as described",
      "Raising max output tokens without limit regardless of cost or latency budgets, as described",
      "Turning off all model-invocation and API audit logging across the account"
    ],
    "correct": 1,
    "explain": "Lower temperature reduces randomness in token sampling. Strongest distractor: \"Raising max output tokens without limit regardless of cost or latency budgets, as described\" — affects length, not reproducibility directly."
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
      "Retrieval-augmented generation querying an updated enterprise knowledge base, as described",
      "Hard-coding the entire policy corpus inside a static, rarely edited system prompt, as described",
      "Freezing all policy PDF uploads so the chatbot never ingests revised guidance",
      "Persisting policy paragraphs exclusively inside visitor browser cookie storage"
    ],
    "correct": 0,
    "explain": "RAG retrieves current passages at query time. Strongest distractor: \"Hard-coding the entire policy corpus inside a static, rarely edited system prompt, as described\" — goes stale when policies change."
  },
  {
    "id": "aws_aif-0053",
    "mode": "exam",
    "topic": "Cost awareness",
    "obj": "2.1",
    "sub": "2.1.d",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Which factor most directly drives inference cost for a large FM on Bedrock?",
    "options": [
      "Number of Guardrails policies attached without measuring invoked token volume",
      "Choosing provisioned versus on-demand SageMaker endpoint instance families only",
      "Count of enabled Amazon Bedrock foundation models in the account catalog",
      "Billable input and output token counts recorded for each inference request"
    ],
    "correct": 3,
    "explain": "Token-based pricing ties cost to prompt and completion size. Strongest distractor: \"Count of enabled Amazon Bedrock foundation models in the account catalog\" — catalog size does not bill per inference token."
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
    "explain": "UX requires acceptable latency with sufficient quality. Strongest distractor: \"Selecting the largest available foundation model regardless of response time\" — may violate interactive SLAs."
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
      "Publishing raw model output without checks, as described",
      "Removing all brand guidelines from prompts",
      "Disabling content filters entirely",
      "Human review before publication, as described"
    ],
    "correct": 3,
    "explain": "Human oversight catches errors and policy violations. Strongest distractor: \"Publishing raw model output without checks, as described\" — risks false or non-compliant claims."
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
    "explain": "High-stakes legal and accounting tasks need authoritative systems, not probabilistic drafts alone. Strongest distractor: \"Brainstorming marketing taglines with optional human editor refinement passes\" — manageable with RAG and review."
  },
  {
    "id": "aws_aif-0057",
    "mode": "exam",
    "topic": "Data privacy",
    "obj": "2.3",
    "sub": "2.3.c",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Why might a team choose a private VPC endpoint for Bedrock invocations?",
    "options": [
      "Eliminating IAM-authenticated SigV4 signing on private Bedrock API calls",
      "Guaranteeing zero hallucinations solely by switching to private networking",
      "Removing per-token inference charges by enabling VPC interface endpoints",
      "Keeping generative API traffic off the public internet using private links"
    ],
    "correct": 3,
    "explain": "Private connectivity reduces exposure of sensitive prompts on public networks. Strongest distractor: \"Guaranteeing zero hallucinations solely by switching to private networking\" — networking does not fix model behavior."
  },
  {
    "id": "aws_aif-0058",
    "mode": "exam",
    "topic": "Context limits",
    "obj": "2.1",
    "sub": "2.1.e",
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
    "explain": "Models attend within a finite context window. Strongest distractor: \"Mandatory full foundation-model pretraining from scratch before each user query\" — inference does not require retraining per query."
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
      "Total Bedrock API request count without labeled safety or quality annotations",
      "Average model latency percentiles without human review of harmful generations",
      "Number of unique IAM principals granted Bedrock InvokeModel permissions"
    ],
    "correct": 0,
    "explain": "Business risk hinges on quality and safety on real prompts. Strongest distractor: \"Average model latency percentiles without human review of harmful generations\" — latency alone does not measure harmful outputs."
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
      "On-premises installation of open-weight models without any AWS managed hosting",
      "A drop-in replacement eliminating every operational or analytical database",
      "A SageMaker-only experience that cannot invoke third-party foundation models"
    ],
    "correct": 0,
    "explain": "Bedrock is a managed FM service with APIs and tooling. Strongest distractor: \"A SageMaker-only experience that cannot invoke third-party foundation models\" — Bedrock is distinct from SageMaker custom training."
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
      "Using Amazon Bedrock as the only service for arbitrary custom GPU training jobs, as described",
      "Hosting live inference endpoints on Amazon S3 Glacier archival storage classes",
      "Using AWS Budgets cost alerts to implement stochastic gradient-descent updates",
      "Amazon SageMaker AI for custom training pipelines and managed deployment, as described"
    ],
    "correct": 3,
    "explain": "SageMaker supports custom training pipelines; Bedrock focuses on managed FMs. Strongest distractor: \"Using Amazon Bedrock as the only service for arbitrary custom GPU training jobs, as described\" — Bedrock is not a full custom training platform for arbitrary networks."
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
      "Authoring custom CUDA kernels inside JumpStart without using pretrained artifacts",
      "Provisioning Amazon RDS Multi-AZ clusters from the SageMaker Studio landing page",
      "Rotating organization-wide IAM access keys from the JumpStart model catalog UI"
    ],
    "correct": 0,
    "explain": "JumpStart offers pretrained models and solution templates. Strongest distractor: \"Authoring custom CUDA kernels inside JumpStart without using pretrained artifacts\" — JumpStart emphasizes curated pretrained artifacts, not bare CUDA authoring."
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
      "Manually writing cosine-similarity loops in application code without vector indexes",
      "Embeddings ingestion, vector storage, and retrieval orchestration for RAG",
      "Exporting raw PDF binaries to Amazon S3 without chunking or embedding pipelines",
      "Invoking foundation models directly without retrieving grounded enterprise passages"
    ],
    "correct": 1,
    "explain": "Knowledge Bases handle ingestion, embedding, and retrieval orchestration. Strongest distractor: \"Invoking foundation models directly without retrieving grounded enterprise passages\" — generation without retrieval is not automated RAG integration."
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
    "explain": "Guardrails filter harmful or off-policy content. Strongest distractor: \"Launching additional EC2 instances in a secondary Region for horizontal scaling\" — audit logging remains separate."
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
    "explain": "Canvas provides visual ML for analysts. Strongest distractor: \"SageMaker Model Monitor only\" — vulnerability scanning, not no-code ML."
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
      "Amazon OpenSearch Serverless collections storing only unstructured log lines",
      "AWS Lambda functions resizing user-uploaded images without retrieval or generation",
      "Amazon Kinesis Data Streams ingesting clickstream events without vector indexing"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "RAG chains retrieval from a vector store into FM calls. Strongest distractor: \"Amazon Kinesis Data Streams ingesting clickstream events without vector indexing\" — streaming ingestion alone does not embed or retrieve passages for RAG."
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
      "Least-privilege IAM policies granting only required Bedrock model API actions, as described",
      "Embedding long-term IAM access keys inside publicly distributed mobile binaries",
      "Invoking Bedrock using the AWS account root user for everyday application traffic, as described"
    ],
    "correct": 1,
    "explain": "Scoped IAM limits blast radius for model APIs. Strongest distractor: \"Invoking Bedrock using the AWS account root user for everyday application traffic, as described\" — violates least privilege."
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
      "Routing all Bedrock traffic through a public NAT gateway internet egress path",
      "Publishing Bedrock model artifacts to a public Amazon S3 bucket without auth",
      "Invoking Bedrock over the public internet without TLS or SigV4 request signing"
    ],
    "correct": 0,
    "explain": "Interface endpoints provide private Bedrock access. Strongest distractor: \"Routing all Bedrock traffic through a public NAT gateway internet egress path\" — still sends sensitive prompts over public internet paths."
  },
  {
    "id": "aws_aif-0069",
    "mode": "exam",
    "topic": "Model choice on AWS",
    "obj": "2.3",
    "sub": "2.3.a",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html",
    "q": "Before developers in a commercial Region invoke certain Anthropic Claude models in Amazon Bedrock for the first time in an AWS account, which requirement typically applies?",
    "options": [
      "Submit first-time use case details for the Anthropic model (or inherit org management-account approval)",
      "Disable all default Bedrock model access in every Region before opening the model catalog",
      "Purchase a dedicated Bedrock hardware cluster for each model ID in the account",
      "Enable every Bedrock model in all Regions before reviewing Anthropic use-case forms"
    ],
    "correct": 0,
    "explain": "Anthropic models before Claude Opus 4.7 need a one-time use case submission per account (or org inheritance); most other models are enabled on first use with Marketplace IAM permissions. Strongest distractor: \"Disable all default Bedrock model access in every Region before opening the model catalog\" — commercial Regions enable many models on first use; there is no global disable step."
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
      "Private VPC connectivity, scoped IAM, Bedrock Guardrails, and audit logging, as described",
      "Exposing anonymous public HTTPS endpoints without encryption or authentication, as described"
    ],
    "correct": 2,
    "explain": "Defense in depth combines network privacy, authZ, safety filters, and audit logs. Strongest distractor: \"Exposing anonymous public HTTPS endpoints without encryption or authentication, as described\" — exposes data and abuse risk."
  }
];
