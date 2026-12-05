/**
 * AWS Certified AI Practitioner (AIF-C01) — phase 65a (domains 1–2).
 */
window.QUESTION_BANK_AWS_AIF = [
  {
    "id": "aws_aif-0001",
    "mode": "comparison",
    "topic": "AI and ML concepts",
    "obj": "1.1",
    "sub": "1.1.b",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "Which statement best distinguishes artificial intelligence from simple rule-based automation?",
    "options": [
      "Rule engines require GPUs while AI inference always runs on CPUs only",
      "AI learns from data patterns; rules encode fixed if-then logic in this ML workflow stage",
      "Automation is strictly cloud-only while AI workloads stay on-premises",
      "AI cannot automate document classification or customer-support workflows in this ML workflow stage"
    ],
    "correct": 1,
    "explain": "Machine learning generalizes from data; pure rule lists do not adapt to novel inputs. Strongest distractor: \"AI cannot automate document classification or customer-support workflows in this ML workflow stage\" — GPUs are not inherent to rule engines versus ML inference."
  },
  {
    "id": "aws_aif-0002",
    "mode": "exam",
    "topic": "AI and ML concepts",
    "obj": "1.1",
    "sub": "1.1.e",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "In supervised learning, what do labels provide during training?",
    "options": [
      "VPC subnet identifiers assigned to SageMaker inference endpoints",
      "S3 bucket policies governing training-data access for the ML project in this ML workflow stage",
      "Labeled target outputs paired with each training input example in this ML workflow stage",
      "Random seeds chosen only to initialize neural-network weight tensors"
    ],
    "correct": 2,
    "explain": "Supervised learning pairs each input with a known target output. Strongest distractor: \"S3 bucket policies governing training-data access for the ML project in this ML workflow stage\" — Bucket lifecycle rules govern storage, not supervised labels."
  },
  {
    "id": "aws_aif-0003",
    "mode": "exam",
    "topic": "AI and ML concepts",
    "obj": "1.1",
    "sub": "1.1.a",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "Deep learning is most closely associated with which model structure?",
    "options": [
      "k-means clustering that groups unlabeled records",
      "Ordinary linear regression trained on a single numeric feature column",
      "Shallow decision trees trained without bagging or",
      "Neural networks with multiple stacked hidden layers"
    ],
    "correct": 3,
    "explain": "Deep learning uses deep neural networks to learn hierarchical representations. Strongest distractor: \"Ordinary linear regression trained on a single numeric feature column\" — Linear regression is shallow and not a deep neural architecture."
  },
  {
    "id": "aws_aif-0004",
    "mode": "exam",
    "topic": "AI and ML concepts",
    "obj": "1.1",
    "sub": "1.1.c",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "When a deployed model scores new customer chats in real time, which phase is this?",
    "options": [
      "Online inference scoring new data with a deployed production model in this ML workflow stage",
      "Hyperparameter tuning jobs searching learning rates on training data in this ML workflow stage",
      "Feature engineering pipelines building columns before model training",
      "Data labeling workflows assigning ground-truth tags to raw examples"
    ],
    "correct": 0,
    "explain": "Scoring live customer traffic with a deployed model is inference, not training. Strongest distractor: \"Hyperparameter tuning jobs searching learning rates on training data in this ML workflow stage\" — Hyperparameter tuning optimizes training settings rather than serving live chats."
  },
  {
    "id": "aws_aif-0005",
    "mode": "exam",
    "topic": "AI and ML concepts",
    "obj": "1.1",
    "sub": "1.1.e",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "Which task is a classic unsupervised learning problem?",
    "options": [
      "Predicting house prices from labeled historical sales transactions",
      "Grouping shoppers by purchase behavior without preset category labels",
      "Classifying inbound email as spam or ham using human-tagged messages",
      "Translating French news articles to English with parallel sentence pairs"
    ],
    "correct": 1,
    "explain": "Clustering discovers structure without labeled outcomes. Strongest distractor: \"Translating French news articles to English with parallel sentence pairs\" — Translation with parallel sentences is supervised learning, not clustering."
  },
  {
    "id": "aws_aif-0006",
    "mode": "exam",
    "topic": "AI and ML concepts",
    "obj": "1.1",
    "sub": "1.1.a",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "A model scores 99% on training data but 62% on a holdout set. What is the most likely issue?",
    "options": [
      "Cold start on an empty endpoint",
      "Missing IAM role on the notebook",
      "Overfitting to training noise in this ML workflow stage",
      "Underfitting due to too few features in this ML workflow stage"
    ],
    "correct": 2,
    "explain": "Large train vs validation gap indicates overfitting. Strongest distractor: \"Underfitting due to too few features in this ML workflow stage\" — IAM roles on notebooks do not explain a large train/validation accuracy gap."
  },
  {
    "id": "aws_aif-0007",
    "mode": "exam",
    "topic": "Practical AI use cases",
    "obj": "1.2",
    "sub": "1.2.c",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html",
    "q": "Sentiment analysis that assigns positive, negative, or neutral is which ML problem type?",
    "options": [
      "Dimensionality reduction that compresses feature vectors for visualization",
      "Regression predicting a continuous numeric target from features",
      "Reinforcement learning",
      "Multi-class classification among discrete sentiment categories"
    ],
    "correct": 3,
    "explain": "Discrete category assignment is classification. Strongest distractor: \"Dimensionality reduction that compresses feature vectors for visualization\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0008",
    "mode": "exam",
    "topic": "Practical AI use cases",
    "obj": "1.2",
    "sub": "1.2.c",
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
    "explain": "Continuous numeric targets use regression. Strongest distractor: \"Object detection\" — Object detection is vision localization, not numeric regression."
  },
  {
    "id": "aws_aif-0009",
    "mode": "comparison",
    "topic": "AI and ML concepts",
    "obj": "1.1",
    "sub": "1.1.d",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "Which example best illustrates labeled versus unlabeled data for model training?",
    "options": [
      "Encrypted model weights at rest compared with plaintext checkpoint files on disk",
      "Customer photos with human-verified defect tags versus photos with no quality labels",
      "Batch inference jobs compared with real-time endpoint invocations for the same model",
      "SageMaker notebook instance storage compared with Amazon S3 object storage tiers"
    ],
    "correct": 1,
    "explain": "Labeled data includes explicit targets; unlabeled data does not. Strongest distractor: \"Batch inference jobs compared with real-time endpoint invocations for the same model\" — encryption format is unrelated to supervised label presence."
  },
  {
    "id": "aws_aif-0010",
    "type": "multi",
    "mode": "exam",
    "topic": "AI and ML concepts",
    "obj": "1.1",
    "sub": "1.1.a",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html",
    "q": "Which TWO are core NLP preprocessing steps before transformer training? (Select TWO)",
    "options": [
      "Tokenizing raw text into units the model vocabulary can represent",
      "Normalizing letter case and punctuation when tasks require consistency",
      "Assigning unique Elastic IP addresses to each sentence in the corpus",
      "Rotating root-account access keys whenever the tokenizer cache rebuilds",
      "Mounting dedicated EBS volumes per comma character in CSV training exports"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Tokenization and normalization prepare text for modeling. Strongest distractor: \"Mounting dedicated EBS volumes per comma character in CSV training exports\" — IAM key rotation is security operations, not NLP preprocessing."
  },
  {
    "id": "aws_aif-0011",
    "mode": "exam",
    "topic": "Practical AI use cases",
    "obj": "1.2",
    "sub": "1.2.d",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/rekognition/latest/dg/what-is.html",
    "q": "Detecting faces and bounding boxes in warehouse camera feeds is primarily which capability?",
    "options": [
      "Tabular regression on numeric warehouse sensor readings",
      "Time-series clustering of sequential camera frame timestamps",
      "Computer vision analysis detecting objects in images and video frames",
      "Graph embeddings learned from supply-chain relationship edges in this ML workflow stage"
    ],
    "correct": 2,
    "explain": "Image understanding is computer vision. Strongest distractor: \"Graph embeddings learned from supply-chain relationship edges in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0012",
    "mode": "exam",
    "topic": "AI and ML concepts",
    "obj": "1.1",
    "sub": "1.1.e",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "An agent learns warehouse robot paths by trial-and-error rewards. Which paradigm fits best?",
    "options": [
      "Supervised batch classification",
      "Unsupervised PCA",
      "Static rule macros",
      "Reinforcement learning"
    ],
    "correct": 3,
    "explain": "RL optimizes actions from reward signals. Strongest distractor: \"Supervised batch classification\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0013",
    "mode": "exam",
    "topic": "Practical AI use cases",
    "obj": "1.2",
    "sub": "1.2.e",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html",
    "q": "A support team wants automatic entity extraction from tickets without training a custom model first. Which AWS service fits?",
    "options": [
      "Amazon Comprehend",
      "Amazon Textract in this ML workflow stage",
      "Amazon Kendra",
      "Amazon Lex"
    ],
    "correct": 0,
    "explain": "Comprehend provides managed NLP including entity recognition. Strongest distractor: \"Amazon Textract in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0014",
    "mode": "exam",
    "topic": "Practical AI use cases",
    "obj": "1.2",
    "sub": "1.2.d",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/rekognition/latest/dg/what-is.html",
    "q": "Which scenario is a strong fit for Amazon Rekognition?",
    "options": [
      "Running Amazon Comprehend sentiment analysis on plain-text",
      "Flagging unsafe user-uploaded images in a moderation review queue",
      "Indexing PDF manuals for semantic search with Amazon Kendra",
      "Transcribing call-center audio to text using Amazon Transcribe in this ML workflow stage"
    ],
    "correct": 1,
    "explain": "Rekognition analyzes images and video for labels and moderation. Strongest distractor: \"Transcribing call-center audio to text using Amazon Transcribe in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0015",
    "mode": "comparison",
    "topic": "Practical AI use cases",
    "obj": "1.2",
    "sub": "1.2.c",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "Retail leadership needs probabilistic demand forecasts from historical sales and holidays. Which approach is most appropriate?",
    "options": [
      "Hard-coding last fiscal year totals as next year demand with no model",
      "Running k-means clustering on SKU categories without temporal demand features",
      "Training a time-series forecast on historical sales and holiday features",
      "Fitting a binary classifier that labels each store open or closed by calendar"
    ],
    "correct": 2,
    "explain": "Demand planning uses historical patterns; ML forecasting models handle seasonality. Strongest distractor: \"Running k-means clustering on SKU categories without temporal demand features\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0016",
    "mode": "exam",
    "topic": "Practical AI use cases",
    "obj": "1.2",
    "sub": "1.2.a",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "Real-time card transaction scoring with millisecond latency at scale most often requires what?",
    "options": [
      "Exporting weekly CSV extracts from the data lake into desktop",
      "Manual fraud review of every card authorization by human analysts in this ML workflow stage",
      "Relying on static IP allow lists without behavioral transaction",
      "Real-time inference endpoints scoring transactions with rich features"
    ],
    "correct": 3,
    "explain": "Fraud scoring needs online inference with rich features. Strongest distractor: \"Manual fraud review of every card authorization by human analysts in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0017",
    "mode": "exam",
    "topic": "Practical AI use cases",
    "obj": "1.2",
    "sub": "1.2.d",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "A streaming app recommends shows from viewing history and metadata. Which ML problem framing is typical?",
    "options": [
      "Recommendation ranking learned from viewer history and catalog metadata in this ML workflow stage",
      "Batch sentiment classification labeling each review positive or negative",
      "Object-detection bounding boxes around actors in each video frame thumbnail in this ML workflow stage",
      "Serving identical static HTML catalog pages without collaborative filtering"
    ],
    "correct": 0,
    "explain": "Recommendations learn preferences from interactions. Strongest distractor: \"Object-detection bounding boxes around actors in each video frame thumbnail in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0018",
    "mode": "exam",
    "topic": "Practical AI use cases",
    "obj": "1.2",
    "sub": "1.2.d",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html",
    "q": "Automating invoice field extraction from scanned PDFs in accounts payable most directly benefits from what?",
    "options": [
      "Indexing invoice PDF text with Amazon Kendra without structured field",
      "OCR plus NLP or custom models extracting structured invoice header fields",
      "Running Amazon Comprehend entity detection on invoices without layout-aware",
      "Storing scanned invoices in Amazon S3 Glacier for archival without Textract"
    ],
    "correct": 1,
    "explain": "Invoices need text extraction and field parsing. Strongest distractor: \"Running Amazon Comprehend entity detection on invoices without layout-aware\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0019",
    "mode": "exam",
    "topic": "Practical AI use cases",
    "obj": "1.2",
    "sub": "1.2.e",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html",
    "q": "Which AWS service helps build conversational interfaces with intent and slot fulfillment?",
    "options": [
      "Amazon Connect in this ML workflow stage",
      "Amazon Polly",
      "Amazon Lex conversational AI",
      "Amazon Kendra"
    ],
    "correct": 2,
    "explain": "Lex provides conversational AI building blocks. Strongest distractor: \"Amazon Connect in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0020",
    "mode": "comparison",
    "topic": "Practical AI use cases",
    "obj": "1.2",
    "sub": "1.2.e",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/transcribe/latest/dg/how-it-works.html",
    "q": "Converting call-center audio to searchable text should primarily use which service?",
    "options": [
      "Amazon Polly neural text-to-speech for scripted announcements",
      "Amazon Comprehend topic modeling on existing chat transcript text",
      "Amazon Translate batch localization of support article knowledge bases in this ML workflow stage",
      "Amazon Transcribe automatic speech recognition for call-center recordings"
    ],
    "correct": 3,
    "explain": "Transcribe performs automatic speech recognition. Strongest distractor: \"Amazon Translate batch localization of support article knowledge bases in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0021",
    "mode": "exam",
    "topic": "Practical AI use cases",
    "obj": "1.2",
    "sub": "1.2.e",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/translate/latest/dg/what-is.html",
    "q": "A product catalog must be localized into twelve languages from a single source. Which service is purpose-built?",
    "options": [
      "Amazon Translate",
      "Amazon Comprehend",
      "Amazon Polly",
      "Amazon Transcribe"
    ],
    "correct": 0,
    "explain": "Translate provides neural machine translation at scale. Strongest distractor: \"Amazon Comprehend\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0022",
    "mode": "exam",
    "topic": "Practical AI use cases",
    "obj": "1.2",
    "sub": "1.2.e",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/polly/latest/dg/what-is.html",
    "q": "Turning knowledge-base articles into natural-sounding audio for visually impaired users fits which service?",
    "options": [
      "Amazon RDS read replicas scaling read-heavy relational database traffic",
      "Amazon Polly neural text-to-speech for article narration with neural voices",
      "AWS KMS multi-Region customer master keys for encryption key durability",
      "Elastic Load Balancing distributing HTTP requests across healthy targets in this ML workflow stage"
    ],
    "correct": 1,
    "explain": "Polly synthesizes speech from text. Strongest distractor: \"Elastic Load Balancing distributing HTTP requests across healthy targets in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0023",
    "mode": "exam",
    "topic": "Practical AI use cases",
    "obj": "1.2",
    "sub": "1.2.f",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "When off-the-shelf APIs lack domain-specific defect patterns on factory images, what is the usual next step?",
    "options": [
      "Calling Amazon Rekognition DetectLabels once without custom training on",
      "Running Amazon Comprehend custom classification on OCR text scraped from",
      "Custom SageMaker vision training on labeled images of line-defect patterns",
      "Fine-tuning a large language model on defect write-ups without any labeled"
    ],
    "correct": 2,
    "explain": "Novel domains need custom training on proprietary labels. Strongest distractor: \"Fine-tuning a large language model on defect write-ups without any labeled\" — that describes training-time work, not the inference mode asked about."
  },
  {
    "id": "aws_aif-0024",
    "type": "multi",
    "mode": "exam",
    "topic": "Practical AI use cases",
    "obj": "1.2",
    "sub": "1.2.f",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html",
    "q": "Which TWO capabilities commonly combine for an AI-assisted contact center? (Select TWO)",
    "options": [
      "Automatic speech-to-text transcription streaming for live agent-assist panels",
      "Sentiment or intent classification applied to customer call transcripts",
      "Amazon Connect contact-flow IVR routing without language analytics on",
      "SageMaker Autopilot tabular classification on unrelated product catalog SKUs in this ML workflow stage",
      "Amazon Kendra index rebuilds for static FAQ HTML without live call audio"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Contact centers transcribe calls and analyze language for routing and coaching. Strongest distractor: \"SageMaker Autopilot tabular classification on unrelated product catalog SKUs in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0025",
    "mode": "exam",
    "topic": "ML development lifecycle",
    "obj": "1.3",
    "sub": "1.3.a",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "Which activity belongs in the problem formulation stage of an ML project?",
    "options": [
      "Deploying the trained model endpoint directly to full production traffic",
      "Enabling cross-Region S3 bucket replication for disaster-recovery",
      "Purchasing one-year Reserved Instances to discount GPU training clusters",
      "Defining measurable business outcomes and model success metrics upfront"
    ],
    "correct": 3,
    "explain": "Problem formulation clarifies goals and metrics before building. Strongest distractor: \"Deploying the trained model endpoint directly to full production traffic\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0026",
    "mode": "exam",
    "topic": "ML development lifecycle",
    "obj": "1.3",
    "sub": "1.3.c",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "A team will expose a fine-tuned model to internal apps. Which production pattern matches a managed foundation-model API?",
    "options": [
      "Calling Amazon Bedrock InvokeModel without operating GPU instance fleets",
      "SSH-ing into an EC2 host to run ad hoc Python scoring scripts only in this ML workflow stage",
      "Storing prompts in a static HTML page without any model endpoint",
      "Archiving inference logs to Glacier without a serving layer or API"
    ],
    "correct": 0,
    "explain": "Managed FM APIs like Bedrock serve predictions without you operating GPU fleets. Strongest distractor: \"SSH-ing into an EC2 host to run ad hoc Python scoring scripts only in this ML workflow stage\" — cold storage archives logs; it does not expose a model API."
  },
  {
    "id": "aws_aif-0027",
    "mode": "exam",
    "topic": "ML development lifecycle",
    "obj": "1.3",
    "sub": "1.3.a",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "In an ML pipeline, which component transforms raw sources into informative model inputs?",
    "options": [
      "Hyperparameter search after the model is already in in this ML workflow stage",
      "Data preparation and feature engineering before training",
      "Deleting all historical logs to reduce storage cost",
      "Rotating TLS certificates on unrelated web load"
    ],
    "correct": 1,
    "explain": "Data preparation and feature work belong in the pipeline before model training. Strongest distractor: \"Hyperparameter search after the model is already in in this ML workflow stage\" — that describes training-time work, not the inference mode asked about."
  },
  {
    "id": "aws_aif-0028",
    "type": "single",
    "mode": "exam",
    "topic": "ML development lifecycle",
    "obj": "1.3",
    "sub": "1.3.d",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "During the training stage of an ML pipeline on AWS, which service most directly runs the training jobs?",
    "options": [
      "Amazon Bedrock Knowledge Bases for vector retrieval indexing",
      "AWS CloudFormation for packaging only inference templates",
      "Amazon SageMaker training jobs on managed compute clusters",
      "Amazon Route 53 health checks for endpoint availability probes"
    ],
    "correctOrder": [
      0,
      1,
      2,
      3,
      4
    ],
    "explain": "SageMaker training jobs execute the model fitting stage. Strongest distractor: \"Amazon Route 53 health checks for endpoint availability probes\" — knowledge bases support RAG retrieval, not gradient-based model training.",
    "correct": 2
  },
  {
    "id": "aws_aif-0029",
    "type": "order",
    "mode": "exam",
    "topic": "ML development lifecycle",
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
    "topic": "ML development lifecycle",
    "obj": "1.3",
    "sub": "1.3.e",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "Order responsible MLOps steps before sending most production traffic to a new model version.",
    "options": [
      "Offline evaluation on holdout data",
      "Fairness or bias review on important customer segments",
      "Canary deployment to a small traffic slice",
      "Gradual traffic shift or full cutover after canary success"
    ],
    "correctOrder": [
      0,
      1,
      2,
      3
    ],
    "explain": "Measure quality, review segment impacts, canary, then expand traffic. Strongest distractor: \"Gradual traffic shift or full cutover after canary success\" — skipping canary risks wide outages."
  },
  {
    "id": "aws_aif-0031",
    "mode": "exam",
    "topic": "ML development lifecycle",
    "obj": "1.3",
    "sub": "1.3.f",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "What is the primary purpose of a held-out test set?",
    "options": [
      "Replacing structured application logging exported to Amazon CloudWatch",
      "Archiving Terraform module hyperparameters alongside infrastructure state",
      "Serving as the sole labeled dataset used for both training and evaluation",
      "Estimating generalization on holdout data after hyperparameter selection"
    ],
    "correct": 3,
    "explain": "Test sets provide unbiased final evaluation. Strongest distractor: \"Archiving Terraform module hyperparameters alongside infrastructure state\" — that describes training-time work, not the inference mode asked about."
  },
  {
    "id": "aws_aif-0032",
    "mode": "exam",
    "topic": "ML development lifecycle",
    "obj": "1.3",
    "sub": "1.3.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "Which practice improves label quality for supervised training?",
    "options": [
      "Clear guidelines and inter-annotator",
      "Random guessing for speed",
      "Mixing train and test rows before",
      "Deleting minority classes to balance"
    ],
    "correct": 0,
    "explain": "Consistent labeling rubrics reduce noise. Strongest distractor: \"Deleting minority classes to balance\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0033",
    "mode": "exam",
    "topic": "ML development lifecycle",
    "obj": "1.3",
    "sub": "1.3.f",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "When comparing algorithms on the same dataset, what must stay constant for a fair comparison?",
    "options": [
      "Varying train and validation splits independently for each algorithm trial",
      "Fixed train/validation splits and consistent evaluation metric definitions",
      "Changing the evaluation metric definition between algorithm leaderboard",
      "Tuning different random seeds without documenting hyperparameter search"
    ],
    "correct": 1,
    "explain": "Fixed splits and metrics isolate algorithm differences. Strongest distractor: \"Varying train and validation splits independently for each algorithm trial\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0034",
    "mode": "exam",
    "topic": "ML development lifecycle",
    "obj": "1.3",
    "sub": "1.3.e",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/governance.html",
    "q": "After deployment, which signal best indicates data drift?",
    "options": [
      "SageMaker endpoint instance count remaining flat despite traffic",
      "Training job wall-clock duration increasing after switching GPU",
      "Input feature distributions shifting away from training-time baselines",
      "Holdout test accuracy improving while production precision on live in this ML workflow stage"
    ],
    "correct": 2,
    "explain": "Drift shows up as changing input statistics. Strongest distractor: \"Holdout test accuracy improving while production precision on live in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0035",
    "mode": "exam",
    "topic": "ML development lifecycle",
    "obj": "1.3",
    "sub": "1.3.e",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "When production accuracy drops after a market shift, what is a sound ML ops response?",
    "options": [
      "Deleting production endpoints immediately without any rollback contingency",
      "Disabling SageMaker and CloudWatch alarms to silence perceived noise alerts",
      "Freezing model weights indefinitely to avoid any perceived production",
      "Retraining on recent labeled examples with validation before staged rollout"
    ],
    "correct": 3,
    "explain": "Concept drift often needs refreshed training and governed rollout. Strongest distractor: \"Disabling SageMaker and CloudWatch alarms to silence perceived noise alerts\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0036",
    "type": "multi",
    "mode": "exam",
    "topic": "ML development lifecycle",
    "obj": "1.3",
    "sub": "1.3.f",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "Which TWO artifacts should be versioned for reproducible training and deployment runs? (Select TWO)",
    "options": [
      "Training datasets and feature snapshots used for the approved model build",
      "Only the marketing display name shown on an internal wiki page",
      "Registered model packages and evaluation metric records from the training",
      "Ephemeral shell history on a data scientist laptop without job linkage",
      "Chart color palettes chosen for internal slide decks only"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Data and configuration/code hashes enable reproducibility. Strongest distractor: \"Ephemeral shell history on a data scientist laptop without job linkage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0037",
    "mode": "exam",
    "topic": "GenAI concepts",
    "obj": "2.1",
    "sub": "2.1.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Generative AI models are best described as systems that do what?",
    "options": [
      "Generating novel text or images conditioned on patterns learned from data",
      "Classifying each inbound record into one of several predefined static labels",
      "Compressing foundation model weights with quantization for cheaper inference",
      "Eliminating every human reviewer from high-risk medical triage decisions"
    ],
    "correct": 0,
    "explain": "GenAI creates novel outputs conditioned on prompts or context. Strongest distractor: \"Classifying each inbound record into one of several predefined static labels\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0038",
    "mode": "exam",
    "topic": "GenAI concepts",
    "obj": "2.1",
    "sub": "2.1.a",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-models.html",
    "q": "What distinguishes a foundation model from a small task-specific model?",
    "options": [
      "It cannot be hosted in any public or private cloud environment",
      "Broad pretraining on large corpora, adapted by prompting or fine-tuning",
      "It never requires content guardrails when exposed to external end users",
      "It executes forward passes without storing any learned weight"
    ],
    "correct": 1,
    "explain": "FMs are large pretrained models adapted downstream. Strongest distractor: \"It never requires content guardrails when exposed to external end users\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0039",
    "mode": "exam",
    "topic": "GenAI concepts",
    "obj": "2.1",
    "sub": "2.1.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/models.html",
    "q": "Large language models primarily operate on which type of input representation?",
    "options": [
      "Fixed-length one-hot encodings of entire documents without subword in this ML workflow stage",
      "Aggregated time-series telemetry features from IoT device metric",
      "Sequences of subword tokens derived from natural-language text input",
      "Hand-crafted regular-expression patterns matched against raw"
    ],
    "correct": 2,
    "explain": "LLMs model token sequences. Strongest distractor: \"Fixed-length one-hot encodings of entire documents without subword in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0040",
    "mode": "exam",
    "topic": "GenAI concepts",
    "obj": "2.1",
    "sub": "2.1.a",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/models.html",
    "q": "Image generation models using iterative denoising are commonly associated with which approach?",
    "options": [
      "k-means clustering",
      "Linear SVMs",
      "Variational autoencoders",
      "Diffusion models"
    ],
    "correct": 3,
    "explain": "Diffusion models denoise latent representations to synthesize images. Strongest distractor: \"Variational autoencoders\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0041",
    "type": "multi",
    "mode": "exam",
    "topic": "GenAI concepts",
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
    "explain": "Attention links distant tokens and trains efficiently on accelerators. Strongest distractor: \"Eliminating the need for curated training corpora when fine-tuning transformers\" — that describes training-time work, not the inference mode asked about."
  },
  {
    "id": "aws_aif-0042",
    "mode": "comparison",
    "topic": "GenAI concepts",
    "obj": "2.1",
    "sub": "2.1.f",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html",
    "q": "Which description best captures agentic AI on Amazon Bedrock compared with a single-turn completion?",
    "options": [
      "A Bedrock Agent planning multi-step work and calling tools through action groups",
      "A one-shot InvokeModel response with no tools, memory, or orchestration loop",
      "A SageMaker training job fine-tuning embeddings without any runtime planner",
      "An S3 lifecycle rule transitioning objects to Glacier without model reasoning in this ML workflow stage"
    ],
    "correct": 0,
    "explain": "Agentic systems iterate toward goals with tools and memory. Strongest distractor: \"An S3 lifecycle rule transitioning objects to Glacier without model reasoning in this ML workflow stage\" — that describes training-time work, not the inference mode asked about."
  },
  {
    "id": "aws_aif-0043",
    "mode": "exam",
    "topic": "GenAI concepts",
    "obj": "2.1",
    "sub": "2.1.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Text embeddings are used to represent what?",
    "options": [
      "Sparse bag-of-words frequency histograms without learned dense in this ML workflow stage",
      "Dense vectors encoding semantic similarity between text passages used",
      "Principal-component scores from tabular numeric columns in a",
      "SHA-256 checksum hashes of raw document bytes stored for"
    ],
    "correct": 1,
    "explain": "Embeddings encode meaning for similarity and retrieval. Strongest distractor: \"Sparse bag-of-words frequency histograms without learned dense in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0044",
    "mode": "exam",
    "topic": "GenAI concepts",
    "obj": "2.1",
    "sub": "2.1.b",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/models.html",
    "q": "A model that accepts an image and a text question about the image is called what?",
    "options": [
      "Unimodal batch-only",
      "Non-neural ruleset",
      "Multimodal",
      "Regression"
    ],
    "correct": 2,
    "explain": "Multimodal models fuse multiple input modalities. Strongest distractor: \"Unimodal batch-only\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0045",
    "mode": "exam",
    "topic": "GenAI concepts",
    "obj": "2.1",
    "sub": "2.1.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/models.html",
    "q": "In GenAI, model parameters primarily store what?",
    "options": [
      "Hyperparameter values such as learning rate and batch size chosen before in this ML workflow stage",
      "Inference prompt templates and guardrail policy identifiers stored in",
      "SageMaker training job Amazon Resource Names logged for billing",
      "Learned numerical weights tuned during training that shape model behavior"
    ],
    "correct": 3,
    "explain": "Parameters are numerical weights tuned during training. Strongest distractor: \"Hyperparameter values such as learning rate and batch size chosen before in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0046",
    "mode": "exam",
    "topic": "GenAI capabilities and limits",
    "obj": "2.2",
    "sub": "2.2.b",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "When an LLM fabricates a plausible but false citation, this is commonly called what?",
    "options": [
      "Hallucination in this ML workflow stage",
      "Prompt injection attacks in this ML workflow stage",
      "Temperature drift",
      "Knowledge cutoff"
    ],
    "correct": 0,
    "explain": "Hallucinations are confident but incorrect generations. Strongest distractor: \"Prompt injection attacks in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0047",
    "mode": "exam",
    "topic": "GenAI concepts",
    "obj": "2.1",
    "sub": "2.1.c",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-models.html",
    "q": "Pretraining a foundation model typically involves which activity?",
    "options": [
      "Fine-tuning a small classifier head on a few dozen labeled enterprise",
      "Learning general representations from very large unlabeled or mixed corpora",
      "Distilling a compact student model from a teacher without broad corpus in this ML workflow stage",
      "Running hyperparameter search on a tiny curated dataset without"
    ],
    "correct": 1,
    "explain": "Pretraining learns broad representations before specialization. Strongest distractor: \"Distilling a compact student model from a teacher without broad corpus in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0048",
    "type": "multi",
    "mode": "exam",
    "topic": "GenAI concepts",
    "obj": "2.1",
    "sub": "2.1.b",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Which TWO are common generative output modalities supported by modern FMs? (Select TWO)",
    "options": [
      "Natural language text and chat responses from prompts",
      "Synthetic images or video frames from text or image inputs",
      "Static VPC route tables advertised during network convergence",
      "Immutable SHA-256 file digests used only for storage",
      "EC2 instance reboot schedules tracked in a shared spreadsheet"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "FMs commonly generate text and images among other modalities. Strongest distractor: \"Static VPC route tables advertised during network convergence\" — that option describes infrastructure administration, not the certification objective."
  },
  {
    "id": "aws_aif-0049",
    "mode": "exam",
    "topic": "GenAI capabilities and limits",
    "obj": "2.2",
    "sub": "2.2.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Which use case is a strong GenAI fit compared with rigid templates alone?",
    "options": [
      "Parsing fixed-width mainframe logs with deterministic",
      "Computing exact payroll tax withholdings from statute",
      "Drafting varied customer email responses from policy snippets",
      "Translating relational schema DDL scripts between database in this ML workflow stage"
    ],
    "correct": 2,
    "explain": "Language variation from guidance suits GenAI; statutory math needs deterministic logic. Strongest distractor: \"Translating relational schema DDL scripts between database in this ML workflow stage\" — Statutory payroll math is deterministic, not generative language variation."
  },
  {
    "id": "aws_aif-0050",
    "mode": "exam",
    "topic": "ML development lifecycle",
    "obj": "1.3",
    "sub": "1.3.f",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "A fraud team cares more about catching fraud than avoiding extra manual reviews. Which metric should they emphasize?",
    "options": [
      "Training loss on the final epoch without any holdout evaluation",
      "Average EC2 instance memory utilization during batch scoring jobs",
      "Number of S3 object tags applied to exported prediction CSV files",
      "Recall on the fraudulent class, even if precision drops slightly"
    ],
    "correct": 3,
    "explain": "Recall emphasizes catching positive cases when misses are costly. Strongest distractor: \"Average EC2 instance memory utilization during batch scoring jobs\" — GPU utilization does not measure recall for fraud detection."
  },
  {
    "id": "aws_aif-0051",
    "mode": "exam",
    "topic": "GenAI capabilities and limits",
    "obj": "2.2",
    "sub": "2.2.c",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "For reproducible audit logs of model wording, which inference setting is most relevant?",
    "options": [
      "Lowering inference temperature toward more deterministic token sampling",
      "Embedding long-lived IAM access keys directly inside application source",
      "Raising max output tokens without regard to latency or cost budgets",
      "Disabling CloudTrail logging for Bedrock InvokeModel management events"
    ],
    "correct": 0,
    "explain": "Lower temperature reduces sampling randomness between similar prompts. Strongest distractor: \"Embedding long-lived IAM access keys directly inside application source\" — Max output tokens caps length, not sampling randomness."
  },
  {
    "id": "aws_aif-0052",
    "mode": "exam",
    "topic": "AWS GenAI infrastructure",
    "obj": "2.2",
    "sub": "2.2.d",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "A chatbot must cite internal policy PDFs that change monthly. Which pattern reduces stale answers?",
    "options": [
      "Hard-coding the entire policy corpus inside a static, rarely edited system in this ML workflow stage",
      "Retrieval-augmented generation querying an updated enterprise knowledge base",
      "Freezing all policy PDF uploads so the chatbot never ingests revised",
      "Persisting policy paragraphs exclusively inside visitor browser cookie"
    ],
    "correct": 1,
    "explain": "RAG retrieves current passages at query time. Strongest distractor: \"Hard-coding the entire policy corpus inside a static, rarely edited system in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0053",
    "mode": "exam",
    "topic": "GenAI concepts",
    "obj": "2.1",
    "sub": "2.1.d",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "For pay-per-use Bedrock inference, which usage measure most directly maps to monthly spend?",
    "options": [
      "Count of Guardrails policies defined even when never attached to in this ML workflow stage",
      "Number of IAM roles in the account that could theoretically call",
      "Billable input and output tokens recorded for each model invocation",
      "Total size of CloudTrail log files stored unrelated to model"
    ],
    "correct": 2,
    "explain": "Inference billing is primarily token-based. Strongest distractor: \"Count of Guardrails policies defined even when never attached to in this ML workflow stage\" — Guardrails policy counts are not billable inference usage meters."
  },
  {
    "id": "aws_aif-0054",
    "mode": "exam",
    "topic": "GenAI capabilities and limits",
    "obj": "2.2",
    "sub": "2.2.c",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "For interactive chat, which model choice tradeoff is most important?",
    "options": [
      "Disabling response streaming to increase time-to-first-token for chat UX in this ML workflow stage",
      "Ignoring documented model prompt-length and context-window limits",
      "Selecting the largest available foundation model regardless of response",
      "Balancing interactive latency against answer quality for expected prompts"
    ],
    "correct": 3,
    "explain": "UX requires acceptable latency with sufficient quality. Strongest distractor: \"Disabling response streaming to increase time-to-first-token for chat UX in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0055",
    "type": "multi",
    "mode": "exam",
    "topic": "GenAI capabilities and limits",
    "obj": "2.2",
    "sub": "2.2.c",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "When GenAI drafts outward-facing marketing claims, which TWO governance practices are essential? (Select TWO)",
    "options": [
      "Applying Bedrock Guardrails or equivalent content filters on prompts",
      "Publishing raw model output without editorial or compliance checks in this ML workflow stage",
      "Removing all brand and legal guidelines from system prompts",
      "Human review before publication against policy and factual accuracy",
      "Disabling all logging so reviewers cannot trace prompt versions"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "Filters and human review reduce harmful or non-compliant claims. Strongest distractor: \"Publishing raw model output without editorial or compliance checks in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0056",
    "type": "multi",
    "mode": "exam",
    "topic": "GenAI capabilities and limits",
    "obj": "2.2",
    "sub": "2.2.d",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Which TWO workflows are poor primary fits for unmanaged GenAI without authoritative retrieval and controls? (Select TWO)",
    "options": [
      "Certifying legally binding contract language without source citations",
      "Posting audited general-ledger journal entries from regulated charts of accounts",
      "Suggesting first-draft FAQ answers grounded in an indexed knowledge base",
      "Summarizing internal meeting notes with links to cited source documents",
      "Proposing marketing headline ideas for human editors to refine before publish in this ML workflow stage"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Legal attestations and ledger posting need authoritative systems, not probabilistic drafts alone. Strongest distractor: \"Proposing marketing headline ideas for human editors to refine before publish in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0057",
    "mode": "exam",
    "topic": "AWS GenAI infrastructure",
    "obj": "2.3",
    "sub": "2.3.d",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "For consistently high Bedrock traffic in production, which capacity choice is usually best?",
    "options": [
      "Provisioned throughput reserving model units for predictable invocation volume",
      "Relying only on default on-demand throttling with no capacity planning",
      "Disabling all model logging to avoid storing any inference metadata",
      "Routing prompts over the public internet without TLS or IAM authentication in this ML workflow stage"
    ],
    "correct": 0,
    "explain": "Provisioned throughput commits capacity for steady production load. Strongest distractor: \"Routing prompts over the public internet without TLS or IAM authentication in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0058",
    "mode": "exam",
    "topic": "GenAI concepts",
    "obj": "2.1",
    "sub": "2.1.e",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "A user pastes a 400-page manual into one prompt and key facts are missing from the answer. What limitation is most likely?",
    "options": [
      "Bedrock runtime APIs rejecting structured JSON bodies in InvokeModel",
      "Finite context-window limits relative to the pasted manual’s token length",
      "Mandatory full foundation-model pretraining from scratch before each user",
      "Amazon Bedrock lacking TLS encryption on model invocation HTTPS endpoints"
    ],
    "correct": 1,
    "explain": "Models attend within a finite context window. Strongest distractor: \"Mandatory full foundation-model pretraining from scratch before each user\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0059",
    "mode": "exam",
    "topic": "GenAI capabilities and limits",
    "obj": "2.2",
    "sub": "2.2.d",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "Before launching a customer-facing GenAI assistant, which evaluation is MOST critical?",
    "options": [
      "Total Bedrock API request count without labeled safety or quality annotations in this ML workflow stage",
      "Average model latency percentiles without human review of harmful generations",
      "Task accuracy and harmful-output rates on production-like prompt sets in this ML workflow stage",
      "Number of unique IAM principals granted Bedrock InvokeModel permissions"
    ],
    "correct": 2,
    "explain": "Business risk hinges on quality and safety on real prompts. Strongest distractor: \"Total Bedrock API request count without labeled safety or quality annotations in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0060",
    "mode": "exam",
    "topic": "AWS GenAI infrastructure",
    "obj": "2.3",
    "sub": "2.3.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Amazon Bedrock primarily provides what for builders?",
    "options": [
      "On-premises installation of open-weight models without any AWS managed in this ML workflow stage",
      "A drop-in replacement eliminating every operational or analytical",
      "A SageMaker-only experience that cannot invoke third-party foundation",
      "Managed access to multiple foundation models through unified service APIs"
    ],
    "correct": 3,
    "explain": "Bedrock is a managed FM service with APIs and tooling. Strongest distractor: \"On-premises installation of open-weight models without any AWS managed in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0061",
    "mode": "exam",
    "topic": "AWS GenAI infrastructure",
    "obj": "2.3",
    "sub": "2.3.a",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "When a team needs full control to train custom deep networks on proprietary code and containers, which service is usually primary?",
    "options": [
      "Amazon SageMaker AI for custom training pipelines and managed deployment in this ML workflow stage",
      "Using Amazon Bedrock as the only service for arbitrary custom GPU training",
      "Hosting live inference endpoints on Amazon S3 Glacier archival storage classes in this ML workflow stage",
      "Using AWS Budgets cost alerts to implement stochastic gradient-descent updates"
    ],
    "correct": 0,
    "explain": "SageMaker supports custom training pipelines; Bedrock focuses on managed FMs. Strongest distractor: \"Hosting live inference endpoints on Amazon S3 Glacier archival storage classes in this ML workflow stage\" — that option describes infrastructure administration, not the certification objective."
  },
  {
    "id": "aws_aif-0062",
    "mode": "exam",
    "topic": "AWS GenAI infrastructure",
    "obj": "2.3",
    "sub": "2.3.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-models.html",
    "q": "SageMaker JumpStart helps teams do what faster?",
    "options": [
      "Authoring custom CUDA kernels inside JumpStart without using pretrained artifacts in this ML workflow stage",
      "Deploying pretrained models and solution notebooks from curated JumpStart templates",
      "Provisioning Amazon RDS Multi-AZ clusters from the SageMaker Studio landing page",
      "Rotating organization-wide IAM access keys from the JumpStart model catalog UI"
    ],
    "correct": 1,
    "explain": "JumpStart offers pretrained models and solution templates. Strongest distractor: \"Authoring custom CUDA kernels inside JumpStart without using pretrained artifacts in this ML workflow stage\" — that option describes infrastructure administration, not the certification objective."
  },
  {
    "id": "aws_aif-0063",
    "mode": "exam",
    "topic": "AWS GenAI infrastructure",
    "obj": "2.3",
    "sub": "2.3.a",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "Bedrock Knowledge Bases primarily automate which integration step for RAG?",
    "options": [
      "Manually writing cosine-similarity loops in application code without",
      "Exporting raw PDF binaries to Amazon S3 without chunking or embedding in this ML workflow stage",
      "Embeddings ingestion, vector storage, and retrieval orchestration for RAG",
      "Invoking foundation models directly without retrieving grounded"
    ],
    "correct": 2,
    "explain": "Knowledge Bases handle ingestion, embedding, and retrieval orchestration. Strongest distractor: \"Exporting raw PDF binaries to Amazon S3 without chunking or embedding in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0064",
    "mode": "exam",
    "topic": "AWS GenAI infrastructure",
    "obj": "2.3",
    "sub": "2.3.a",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "Bedrock Guardrails are used to do what?",
    "options": [
      "Replacing AWS CloudTrail management and data-event logging for every AWS API",
      "Launching additional EC2 instances in a secondary Region for horizontal",
      "Persisting exclusive Terraform state locking metadata inside a DynamoDB",
      "Applying configurable safety and policy filters on model prompts and outputs"
    ],
    "correct": 3,
    "explain": "Guardrails filter harmful or off-policy content. Strongest distractor: \"Replacing AWS CloudTrail management and data-event logging for every AWS API\" — that option describes infrastructure administration, not the certification objective."
  },
  {
    "id": "aws_aif-0065",
    "mode": "exam",
    "topic": "AWS GenAI infrastructure",
    "obj": "2.3",
    "sub": "2.3.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/canvas.html",
    "q": "Which SageMaker tool targets business analysts building models without writing code?",
    "options": [
      "SageMaker Canvas",
      "Amazon Inspector",
      "SageMaker Model Monitor only",
      "AWS Cloud9"
    ],
    "correct": 0,
    "explain": "Canvas provides visual ML for analysts. Strongest distractor: \"SageMaker Model Monitor only\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0066",
    "type": "multi",
    "mode": "exam",
    "topic": "AWS GenAI infrastructure",
    "obj": "2.3",
    "sub": "2.3.a",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Which TWO AWS components commonly appear in a Bedrock RAG architecture? (Select TWO)",
    "options": [
      "Invoking a foundation model through the Amazon Bedrock runtime InvokeModel API",
      "A managed vector store backing a Bedrock Knowledge Base retrieval index",
      "Amazon OpenSearch Serverless collections storing only unstructured log lines in this ML workflow stage",
      "AWS Lambda functions resizing user-uploaded images without retrieval or",
      "Amazon Kinesis Data Streams ingesting clickstream events without vector"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "RAG chains retrieval from a vector store into FM calls. Strongest distractor: \"Amazon OpenSearch Serverless collections storing only unstructured log lines in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0067",
    "mode": "exam",
    "topic": "AWS GenAI infrastructure",
    "obj": "2.3",
    "sub": "2.3.c",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html",
    "q": "Which practice secures Bedrock API access in a shared account?",
    "options": [
      "Disabling authentication requirements for Bedrock calls on internal VPC subnets",
      "Least-privilege IAM policies granting only required Bedrock model API actions",
      "Embedding long-term IAM access keys inside publicly distributed mobile binaries",
      "Invoking Bedrock using the AWS account root user for everyday application"
    ],
    "correct": 1,
    "explain": "Scoped IAM limits blast radius for model APIs. Strongest distractor: \"Disabling authentication requirements for Bedrock calls on internal VPC subnets\" — that option describes infrastructure administration, not the certification objective."
  },
  {
    "id": "aws_aif-0068",
    "mode": "exam",
    "topic": "AWS GenAI infrastructure",
    "obj": "2.3",
    "sub": "2.3.c",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html",
    "q": "Private connectivity from a VPC to Bedrock without traversing the internet commonly uses what?",
    "options": [
      "Routing all Bedrock traffic through a public NAT gateway in this ML workflow stage",
      "Publishing Bedrock model artifacts to a public Amazon S3",
      "AWS PrivateLink interface VPC endpoint for Amazon Bedrock",
      "Invoking Bedrock over the public internet without TLS or"
    ],
    "correct": 2,
    "explain": "Interface endpoints provide private Bedrock access. Strongest distractor: \"Routing all Bedrock traffic through a public NAT gateway in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0069",
    "mode": "exam",
    "topic": "AWS GenAI infrastructure",
    "obj": "2.3",
    "sub": "2.3.a",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html",
    "q": "Which statement about Amazon Bedrock foundation model access in commercial AWS Regions is accurate?",
    "options": [
      "Every commercial account must open the Bedrock Model access page before any InvokeModel call in that Region",
      "Foundation models stay disabled until you purchase dedicated Bedrock hardware per model ID",
      "Commercial Regions require the same GovCloud Model access console workflow for all providers",
      "Most models are available on first successful use once IAM allows Bedrock and required marketplace actions;"
    ],
    "correct": 3,
    "explain": "Commercial Regions enable most models on first use; the separate Model access console page is for AWS GovCloud (US). Anthropic models may require a one-time use case submission. Strongest distractor: \"Every commercial account must open the Bedrock Model access page before any InvokeModel call in that Region\" — that choice targets a different layer of the stack than the stem asks about."
  },
  {
    "id": "aws_aif-0070",
    "mode": "exam",
    "topic": "AWS GenAI infrastructure",
    "obj": "2.3",
    "sub": "2.3.c",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "When rolling out a GenAI feature handling PII, which AWS-layer combination is MOST appropriate?",
    "options": [
      "Private VPC connectivity, scoped IAM, Bedrock Guardrails, and audit logging",
      "Storing database passwords as hard-coded Lambda environment variable",
      "Disabling AWS CloudTrail logging to reduce perceived operational alert in this ML workflow stage",
      "Exposing anonymous public HTTPS endpoints without encryption or"
    ],
    "correct": 0,
    "explain": "Defense in depth combines network privacy, authZ, safety filters, and audit logs. Strongest distractor: \"Disabling AWS CloudTrail logging to reduce perceived operational alert in this ML workflow stage\" — Hard-coded secrets weaken security but do not replace VPC-private endpoints and Guardrails."
  },
  {
    "id": "aws_aif-0071",
    "mode": "comparison",
    "obj": "1.3",
    "sub": "1.3.f",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality-metrics.html",
    "q": "On a heavily imbalanced fraud dataset, which metric best highlights missed fraudulent transactions?",
    "options": [
      "Overall accuracy when negatives",
      "Recall on the positive (fraud) class",
      "Mean absolute error treating class IDs",
      "Training wall-clock duration logged in"
    ],
    "correct": 1,
    "explain": "Recall highlights coverage of rare positive cases under class imbalance. Strongest distractor: \"Mean absolute error treating class IDs\" — that choice targets a different layer of the stack than the stem asks about.",
    "topic": "ML development lifecycle"
  },
  {
    "id": "aws_aif-0072",
    "mode": "comparison",
    "obj": "1.1",
    "sub": "1.1.c",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "Which inference pattern scores one user request at a time with low latency?",
    "options": [
      "Batch transform jobs that score large S3 files",
      "Offline hyperparameter tuning experiments over many training",
      "Real-time (online) inference on a persistent HTTPS endpoint",
      "Monthly manual exports of predictions emailed as spreadsheet"
    ],
    "correct": 2,
    "explain": "Real-time endpoints answer individual requests with low latency. Strongest distractor: \"Offline hyperparameter tuning experiments over many training\" — Batch transform scores bulk files asynchronously rather than single interactive requests.",
    "topic": "AI and ML concepts"
  },
  {
    "id": "aws_aif-0073",
    "mode": "comparison",
    "obj": "1.2",
    "sub": "1.2.b",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "Which problem is usually a better fit for deterministic rules than training a new ML model?",
    "options": [
      "Ranking millions of product recommendations from sparse click in this ML workflow stage",
      "Detecting novel image defects on a factory line with uneven",
      "Forecasting hourly energy demand from weather and calendar",
      "Validating payment card numbers with published checksum algorithms"
    ],
    "correct": 3,
    "explain": "Checksum rules are exact and auditable; ML adds little value. Strongest distractor: \"Ranking millions of product recommendations from sparse click in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about.",
    "topic": "Practical AI use cases"
  },
  {
    "id": "aws_aif-0074",
    "mode": "comparison",
    "obj": "1.3",
    "sub": "1.3.f",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality-metrics.html",
    "q": "A balanced spam filter must limit both missed spam and false blocks. Which metric pair is most informative?",
    "options": [
      "Precision and recall, often summarized with F1 when both matter",
      "Peak GPU temperature readings during the training job only",
      "S3 bucket name length compared across experiment branches",
      "CloudTrail event rate unrelated to labeled evaluation outcomes in this ML workflow stage"
    ],
    "correct": 0,
    "explain": "Precision/recall trade off false positives vs false negatives; F1 balances them. Strongest distractor: \"CloudTrail event rate unrelated to labeled evaluation outcomes in this ML workflow stage\" — that describes training-time work, not the inference mode asked about.",
    "topic": "ML development lifecycle"
  },
  {
    "id": "aws_aif-0075",
    "mode": "comparison",
    "obj": "2.2",
    "sub": "2.2.d",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Besides model choice, what operational input most directly scales Bedrock spend?",
    "options": [
      "Number of Route 53 hosted zones registered in the same AWS",
      "Billable tokens in prompts and completions per InvokeModel call",
      "Count of IAM users with console access unrelated to model APIs in this ML workflow stage",
      "Physical rack units occupied by on-premises backup tape"
    ],
    "correct": 1,
    "explain": "Containment/deflection measures operational efficiency of self-service assistants. Strongest distractor: \"Count of IAM users with console access unrelated to model APIs in this ML workflow stage\" — that option describes infrastructure administration, not the certification objective.",
    "topic": "GenAI capabilities and limits"
  },
  {
    "id": "aws_aif-0076",
    "mode": "comparison",
    "obj": "2.1",
    "sub": "2.1.e",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Context engineering for LLMs primarily addresses which constraint?",
    "options": [
      "Mandatory quarterly foundation-model pretraining from public",
      "Replacing TLS encryption on Bedrock HTTPS endpoints with plain in this ML workflow stage",
      "Finite context windows and what evidence fits inside one prompt",
      "Eliminating IAM permissions because models run inside the VPC"
    ],
    "correct": 2,
    "explain": "Teams curate snippets that fit token limits while preserving task signal. Strongest distractor: \"Replacing TLS encryption on Bedrock HTTPS endpoints with plain in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about.",
    "topic": "GenAI concepts"
  },
  {
    "id": "aws_aif-0077",
    "mode": "comparison",
    "obj": "1.3",
    "sub": "1.3.b",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Where can teams obtain pretrained foundation models without training from scratch on AWS?",
    "options": [
      "Writing every model weight by hand in a spreadsheet before deployment",
      "Purchasing on-premises GPU racks before evaluating any managed catalog",
      "Disabling all data labeling because pretrained models need no examples ever in this ML workflow stage",
      "SageMaker JumpStart and the Amazon Bedrock model catalog in this ML workflow stage"
    ],
    "correct": 3,
    "explain": "JumpStart and Bedrock surface pretrained models for fine-tuning or invocation. Strongest distractor: \"Disabling all data labeling because pretrained models need no examples ever in this ML workflow stage\" — weights are learned in training, not typed manually in spreadsheets.",
    "topic": "ML development lifecycle"
  },
  {
    "id": "aws_aif-0078",
    "mode": "comparison",
    "obj": "2.1",
    "sub": "2.1.f",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "What does the Model Context Protocol (MCP) help agentic systems do?",
    "options": [
      "Connect agents to approved external tools and data through a standard interface",
      "Rotate KMS keys backing encrypted model artifacts automatically each hour",
      "Replace foundation-model pretraining before every user query",
      "Store prompts only inside visitor browser cookies without server-side retrieval"
    ],
    "correct": 0,
    "explain": "MCP standardizes how agents reach external tools and context sources. Strongest distractor: \"Store prompts only inside visitor browser cookies without server-side retrieval\" — cookie storage is not a protocol for wiring agent tools.",
    "topic": "GenAI concepts"
  },
  {
    "id": "aws_aif-0079",
    "mode": "comparison",
    "obj": "2.3",
    "sub": "2.3.b",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Amazon Bedrock is primarily which type of AWS offering?",
    "options": [
      "A physical tape library appliance shipped to your data center loading dock in this ML workflow stage",
      "A managed generative AI service exposing multiple foundation models through APIs",
      "A domain registrar selling public DNS names for marketing websites",
      "A batch-only analytics database replacing every operational OLTP store"
    ],
    "correct": 1,
    "explain": "Managed services reduce undifferentiated FM operations for builders. Strongest distractor: \"A physical tape library appliance shipped to your data center loading dock in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about.",
    "topic": "AWS GenAI infrastructure"
  },
  {
    "id": "aws_aif-0080",
    "mode": "comparison",
    "obj": "2.3",
    "sub": "2.3.d",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "q": "When is Amazon Bedrock provisioned throughput usually the best fit?",
    "options": [
      "One-off exploratory prompts from a single developer laptop per month in this ML workflow stage",
      "Static marketing pages served from Amazon S3 without any model calls",
      "Steady high-volume production traffic needing reserved model capacity",
      "ICMP health checks between subnets that never invoke generative APIs"
    ],
    "correct": 2,
    "explain": "Provisioned throughput commits capacity for predictable high volume. Strongest distractor: \"One-off exploratory prompts from a single developer laptop per month in this ML workflow stage\" — that choice targets a different layer of the stack than the stem asks about.",
    "topic": "AWS GenAI infrastructure"
  }
];
