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
    "q": "How does machine learning differ from hand-written rule-based automation for messy real-world inputs?",
    "options": [
      "Rule engines always require GPUs while ML inference must run on CPUs on the",
      "ML learns patterns from data instead of relying only on fixed if-then",
      "Automation cannot run in the cloud but ML workloads must stay on-premises",
      "Rule-based systems cannot classify documents or route support tickets"
    ],
    "correct": 1,
    "explain": "Machine learning generalizes from data; pure rule lists do not adapt to novel inputs. Strongest distractor: \"Rule engines always require GPUs while ML inference must run on CPUs on the\" — fixed rules do not learn from new data the way statistical models do."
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
      "Random seeds used only to initialize neural-network",
      "VPC subnet identifiers assigned to inference endpoints",
      "Ground-truth target values paired with each training",
      "S3 bucket lifecycle rules governing training-data retention"
    ],
    "correct": 2,
    "explain": "Supervised learning pairs each input with a known target output. Strongest distractor: \"S3 bucket lifecycle rules governing training-data retention\" — bucket policies govern storage access, not supervised training labels."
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
      "Ordinary linear regression trained on a single numeric",
      "Shallow decision trees trained without bagging or",
      "Neural networks with multiple stacked hidden layers"
    ],
    "correct": 3,
    "explain": "Deep learning uses deep neural networks to learn hierarchical representations. Strongest distractor: \"Ordinary linear regression trained on a single numeric\" — k-means is unsupervised clustering, not deep neural networks."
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
      "Online inference scoring new data with a deployed production model for",
      "Hyperparameter tuning jobs searching learning rates on training data in typ",
      "Feature engineering pipelines building columns before model training",
      "Data labeling workflows assigning ground-truth tags to raw examples"
    ],
    "correct": 0,
    "explain": "Inference applies a trained model to new data. Strongest distractor: \"Hyperparameter tuning jobs searching learning rates on training data in typ\" — hyperparameter tuning searches training settings rather than scoring live traffic."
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
    "explain": "Clustering discovers structure without labeled outcomes. Strongest distractor: \"Translating French news articles to English with parallel sentence pairs\" — translation with parallel sentences is supervised learning, not clustering."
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
      "Overfitting to training noise",
      "Underfitting due to too few"
    ],
    "correct": 2,
    "explain": "Large train vs validation gap indicates overfitting. Strongest distractor: \"Missing IAM role on the notebook\" — underfitting usually hurts both training and validation accuracy."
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
      "Dimensionality reduc",
      "Regression",
      "Reinforcement learn",
      "Multi-class classifi"
    ],
    "correct": 3,
    "explain": "Discrete category assignment is classification. Strongest distractor: \"Dimensionality reduc\" — dimensionality reduction is not multi-class sentiment classification."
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
    "explain": "Continuous numeric targets use regression. Strongest distractor: \"Object detection\" — binary classification predicts discrete classes, not continuous kWh values."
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
      "Encrypted model weights at rest compared with plaintext checkpoint files",
      "Customer photos with human-verified defect tags vs photos with no",
      "Batch inference jobs compared with real-time endpoint invocations",
      "SageMaker notebook instance storage compared with Amazon S3 object"
    ],
    "correct": 1,
    "explain": "Labeled data includes explicit targets; unlabeled data does not. Strongest distractor: \"Encrypted model weights at rest compared with plaintext checkpoint files\" — comparing encryption or storage classes is not labeled versus unlabeled training data."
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
      "Tokenizing text into units the model vocabulary can represent",
      "Normalizing letter case and punctuation when the task requires",
      "Stemming or lemmatizing tokens to reduce vocabulary sparsity",
      "Splitting documents into training, validation, and test partitions",
      "Shuffling batches each epoch to reduce order bias during optimization"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Tokenization and normalization prepare raw text for transformer models. Strongest distractor: \"Shuffling batches each epoch to reduce order bias during optimization\" — train/validation splits are dataset partitioning, not tokenizer preprocessing."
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
      "Computer vision analysis detecting objects in images and",
      "Graph embeddings learned from supply-chain relationship edges"
    ],
    "correct": 2,
    "explain": "Image understanding is computer vision. Strongest distractor: \"Graph embeddings learned from supply-chain relationship edges\" — the option answers a different objective than the stem targets."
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
      "Supervised batch class",
      "Unsupervised PCA",
      "Static rule macros",
      "Reinforcement learning"
    ],
    "correct": 3,
    "explain": "RL optimizes actions from reward signals. Strongest distractor: \"Supervised batch class\" — the option answers a different objective than the stem targets."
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
      "Amazon Compreh",
      "Amazon Textract",
      "Amazon Kendra",
      "Amazon Lex"
    ],
    "correct": 0,
    "explain": "Comprehend provides managed NLP including entity recognition. Strongest distractor: \"Amazon Textract\" — the option answers a different objective than the stem targets."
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
      "Running Amazon Comprehend sentiment analysis on plain-text support",
      "Flagging unsafe user-uploaded images in a moderation review queue",
      "Indexing PDF manuals for semantic search with Amazon Kendra",
      "Transcribing call-center audio to text using Amazon Transcribe"
    ],
    "correct": 1,
    "explain": "Rekognition analyzes images and video for labels and moderation. Strongest distractor: \"Running Amazon Comprehend sentiment analysis on plain-text support\" — the option answers a different objective than the stem targets."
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
      "Running k-means clustering on SKU categories without temporal demand featur",
      "Training a time-series forecast on historical sales and holiday features",
      "Fitting a binary classifier that labels each store open or closed by calend"
    ],
    "correct": 2,
    "explain": "Demand planning uses historical patterns; ML forecasting models handle seasonality. Strongest distractor: \"Running k-means clustering on SKU categories without temporal demand featur\" — the option answers a different objective than the stem targets."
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
      "Exporting weekly CSV extracts from the data lake into desktop spreadshe",
      "Manual fraud review of every card authorization by human analysts",
      "Relying on static IP allow lists without behavioral transaction feature",
      "Real-time inference endpoints scoring transactions with rich features"
    ],
    "correct": 3,
    "explain": "Fraud scoring needs online inference with rich features. Strongest distractor: \"Exporting weekly CSV extracts from the data lake into desktop spreadshe\" — the option answers a different objective than the stem targets."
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
      "Recommendation ranking learned from viewer history and catalog metadata for",
      "Batch sentiment classification labeling each review positive or negative only in ty",
      "Object-detection bounding boxes around actors in each video frame thumbnail",
      "Serving identical static HTML catalog pages without collaborative filtering"
    ],
    "correct": 0,
    "explain": "Recommendations learn preferences from interactions. Strongest distractor: \"Batch sentiment classification labeling each review positive or negative only in ty\" — the option answers a different objective than the stem targets."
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
      "Indexing invoice PDF text with Amazon Kendra without structured field extraction on",
      "OCR plus NLP or custom models extracting structured invoice header fields for the",
      "Running Amazon Comprehend entity detection on invoices without layout-aware OCR",
      "Storing scanned invoices in Amazon S3 Glacier for archival without Textract parsing"
    ],
    "correct": 1,
    "explain": "Invoices need text extraction and field parsing. Strongest distractor: \"Indexing invoice PDF text with Amazon Kendra without structured field extraction on\" — the option answers a different objective than the stem targets."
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
      "Amazon Conne",
      "Amazon Polly",
      "Amazon Lex",
      "Amazon Kendr"
    ],
    "correct": 2,
    "explain": "Lex provides conversational AI building blocks. Strongest distractor: \"Amazon Conne\" — the option answers a different objective than the stem targets."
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
      "Amazon Translate batch localization of support article knowledge",
      "Amazon Transcribe automatic speech recognition for call-center"
    ],
    "correct": 3,
    "explain": "Transcribe performs automatic speech recognition. Strongest distractor: \"Amazon Comprehend topic modeling on existing chat transcript text\" — the option answers a different objective than the stem targets."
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
    "explain": "Translate provides neural machine translation at scale. Strongest distractor: \"Amazon Comprehend\" — the option answers a different objective than the stem targets."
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
      "Elastic Load Balancing distributing HTTP requests across healthy targets"
    ],
    "correct": 1,
    "explain": "Polly synthesizes speech from text. Strongest distractor: \"Elastic Load Balancing distributing HTTP requests across healthy targets\" — load balancers distribute HTTP traffic; they do not synthesize speech from text."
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
      "Running Amazon Comprehend custom classification on OCR text scraped from images",
      "Custom SageMaker vision training on labeled images of line-defect patterns",
      "Fine-tuning a large language model on defect write-ups without any labeled"
    ],
    "correct": 2,
    "explain": "Novel domains need custom training on proprietary labels. Strongest distractor: \"Running Amazon Comprehend custom classification on OCR text scraped from images\" — the option answers a different objective than the stem targets."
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
      "Amazon Connect contact-flow IVR routing without language analytics on tra u u",
      "SageMaker Autopilot tabular classification on unrelated product catalog SKUs",
      "Amazon Kendra index rebuilds for static FAQ HTML without live call audio i"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Contact centers transcribe calls and analyze language for routing and coaching. Strongest distractor: \"Amazon Connect contact-flow IVR routing without language analytics on tra u u\" — the option answers a different objective than the stem targets."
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
      "Enabling cross-Region S3 bucket replication for disaster-recovery backups",
      "Purchasing one-year Reserved Instances to discount GPU training clusters",
      "Defining measurable business outcomes and model success metrics upfront"
    ],
    "correct": 3,
    "explain": "Problem formulation clarifies goals and metrics before building. Strongest distractor: \"Enabling cross-Region S3 bucket replication for disaster-recovery backups\" — the option answers a different objective than the stem targets."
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
      "Calling Amazon Bedrock InvokeModel without operating GPU",
      "SSH-ing into an EC2 host to run ad hoc Python scoring",
      "Storing prompts in a static HTML page without any model",
      "Archiving inference logs to Glacier without a serving layer"
    ],
    "correct": 0,
    "explain": "Managed FM APIs like Bedrock serve predictions without you operating GPU fleets. Strongest distractor: \"Archiving inference logs to Glacier without a serving layer\" — the option answers a different objective than the stem targets."
  },
  {
    "id": "aws_aif-0027",
    "mode": "exam",
    "topic": "ML development lifecycle",
    "obj": "1.3",
    "sub": "1.3.a",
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
    "explain": "Good features expose signal algorithms can use. Strongest distractor: \"It removes any requirement for held-out validation or test evaluation sets\" — the option answers a different objective than the stem targets."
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
      "Amazon Bedrock Knowledge Bases for vector retrieval",
      "AWS CloudFormation for packaging only inference",
      "Amazon SageMaker training jobs on managed compute",
      "Amazon Route 53 health checks for endpoint availability"
    ],
    "explain": "SageMaker training jobs execute the model fitting stage. Strongest distractor: \"Amazon Route 53 health checks for endpoint availability\" — that is generic cloud operations, not the ML or GenAI concept tested.",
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
    "q": "Order responsible MLOps steps before shifting most production traffic to a new model version.",
    "options": [
      "Offline evaluation on holdout data",
      "Bias or fairness review on key customer segments",
      "Canary deployment on a small traffic slice",
      "Gradual traffic increase after canary metrics pass"
    ],
    "correctOrder": [
      0,
      1,
      2,
      3
    ],
    "explain": "Measure quality, review segment impacts, canary, then expand traffic. Strongest distractor: \"Canary deployment on a small traffic slice\" — running a full traffic shift before offline evaluation skips quality gates."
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
    "explain": "Test sets provide unbiased final evaluation. Strongest distractor: \"Archiving Terraform module hyperparameters alongside infrastructure state\" — the option answers a different objective than the stem targets."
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
      "Clear guidelines and inter-annotato",
      "Random guessing for speed",
      "Mixing train and test rows before s",
      "Deleting minority classes to bal"
    ],
    "correct": 0,
    "explain": "Consistent labeling rubrics reduce noise. Strongest distractor: \"Mixing train and test rows before s\" — the option answers a different objective than the stem targets."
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
      "Varying train and validation splits independently for each algorithm trial run",
      "Fixed train/validation splits and consistent evaluation metric definitions for",
      "Changing the evaluation metric definition between algorithm leaderboard comparisons",
      "Tuning different random seeds without documenting hyperparameter search budgets"
    ],
    "correct": 1,
    "explain": "Fixed splits and metrics isolate algorithm differences. Strongest distractor: \"Changing the evaluation metric definition between algorithm leaderboard comparisons\" — the option answers a different objective than the stem targets."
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
      "SageMaker endpoint instance count remaining flat despite traffic growth patterns",
      "Training job wall-clock duration increasing after switching GPU",
      "Input feature distributions shifting away from training-time baselines",
      "Holdout test accuracy improving while production precision on live traffic drops"
    ],
    "correct": 2,
    "explain": "Drift shows up as changing input statistics. Strongest distractor: \"SageMaker endpoint instance count remaining flat despite traffic growth patterns\" — the option answers a different objective than the stem targets."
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
      "Deleting production endpoints immediately without any rollback contingency plan",
      "Disabling SageMaker and CloudWatch alarms to silence perceived noise alerts",
      "Freezing model weights indefinitely to avoid any perceived production change risk",
      "Retraining on recent labeled examples with validation before staged rollout"
    ],
    "correct": 3,
    "explain": "Concept drift often needs refreshed training and governed rollout. Strongest distractor: \"Freezing model weights indefinitely to avoid any perceived production change risk\" — the option answers a different objective than the stem targets."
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
      "Training datasets and feature snapshots used for the approved",
      "Only the marketing display name shown on an internal wiki page",
      "Registered model packages and evaluation metric records from the",
      "Ephemeral shell history on a data scientist laptop without job",
      "Chart color palettes chosen for internal slide decks only"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Version datasets, registered models, and metric records to reproduce runs. Strongest distractor: \"Only the marketing display name shown on an internal wiki page\" — marketing names or unversioned laptop copies do not reproduce training lineage."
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
      "Compressing foundation model weights with quantization for cheaper inference o",
      "Eliminating every human reviewer from high-risk medical triage decisions"
    ],
    "correct": 0,
    "explain": "GenAI creates novel outputs conditioned on prompts or context. Strongest distractor: \"Compressing foundation model weights with quantization for cheaper inference o\" — the option answers a different objective than the stem targets."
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
      "A single-purpose rules engine with no learned parameters on the",
      "A large pretrained model adaptable to many downstream tasks via",
      "A spreadsheet macro that sums numeric columns without neural",
      "An IAM policy listing allowed API actions for developers"
    ],
    "correct": 1,
    "explain": "FMs are large pretrained models adapted downstream. Strongest distractor: \"A single-purpose rules engine with no learned parameters on the\" — the option answers a different objective than the stem targets."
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
      "Fixed-length one-hot encodings of entire documents without subword",
      "Aggregated time-series telemetry features from IoT device metric streams",
      "Sequences of subword tokens derived from natural-language text input",
      "Hand-crafted regular-expression patterns matched against raw character"
    ],
    "correct": 2,
    "explain": "LLMs model token sequences. Strongest distractor: \"Aggregated time-series telemetry features from IoT device metric streams\" — the option answers a different objective than the stem targets."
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
      "Variational autoen",
      "Diffusion models"
    ],
    "correct": 3,
    "explain": "Diffusion models denoise latent representations to synthesize images. Strongest distractor: \"k-means clustering\" — the option answers a different objective than the stem targets."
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
    "explain": "Attention links distant tokens and trains efficiently on accelerators. Strongest distractor: \"Eliminating the need for curated training corpora when fine-tuning transformers\" — the option answers a different objective than the stem targets."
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
      "A Bedrock Agent planning multi-step work and calling tools through action",
      "A one-shot InvokeModel response with no tools, memory, or orchestration",
      "A SageMaker training job fine-tuning embeddings without any runtime planner",
      "An S3 lifecycle rule transitioning objects to Glacier without model"
    ],
    "correct": 0,
    "explain": "Agentic systems iterate toward goals with tools and memory. Strongest distractor: \"A SageMaker training job fine-tuning embeddings without any runtime planner\" — the option answers a different objective than the stem targets."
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
      "Sparse bag-of-words frequency histograms without learned",
      "Dense vectors encoding semantic similarity between text",
      "Principal-component scores from tabular numeric columns",
      "SHA-256 checksum hashes of raw document bytes stored for"
    ],
    "correct": 1,
    "explain": "Embeddings encode meaning for similarity and retrieval. Strongest distractor: \"Sparse bag-of-words frequency histograms without learned\" — the option answers a different objective than the stem targets."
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
      "Unimodal batch-o",
      "Non-neural rules",
      "Multimodal",
      "Regression"
    ],
    "correct": 2,
    "explain": "Multimodal models fuse multiple input modalities. Strongest distractor: \"Unimodal batch-o\" — the option answers a different objective than the stem targets."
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
      "Hyperparameter values such as learning rate and batch size chosen",
      "Inference prompt templates and guardrail policy identifiers stored in",
      "SageMaker training job Amazon Resource Names logged for billing",
      "Learned numerical weights tuned during training that shape model"
    ],
    "correct": 3,
    "explain": "Parameters are numerical weights tuned during training. Strongest distractor: \"Inference prompt templates and guardrail policy identifiers stored in\" — the option answers a different objective than the stem targets."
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
      "Hallucination",
      "Prompt injectio",
      "Temperature",
      "Knowledge cutoff"
    ],
    "correct": 0,
    "explain": "Hallucinations are confident but incorrect generations. Strongest distractor: \"Knowledge cutoff\" — the option answers a different objective than the stem targets."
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
      "Fine-tuning a small classifier head on a few dozen labeled",
      "Learning general representations from very large unlabeled or",
      "Distilling a compact student model from a teacher without",
      "Running hyperparameter search on a tiny curated dataset without"
    ],
    "correct": 1,
    "explain": "Pretraining learns broad representations before specialization. Strongest distractor: \"Running hyperparameter search on a tiny curated dataset without\" — the option answers a different objective than the stem targets."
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
      "Natural language summaries and chat responses generated from prompts",
      "Synthetic images or video frames produced from text or image inputs",
      "Static VPC route tables advertised during network convergence",
      "Immutable SHA-256 file digests used only for storage deduplication",
      "EC2 instance reboot schedules tracked in a shared spreadsheet"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Modern FMs commonly produce language and visual media outputs. Strongest distractor: \"Immutable SHA-256 file digests used only for storage deduplication\" — route tables and checksums are networking or storage artifacts, not generative outputs."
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
      "Computing statutory payroll tax withholdings from fixed legal",
      "Parsing fixed-width mainframe logs with deterministic regular",
      "Drafting varied customer email responses guided by policy snippets",
      "Translating DDL between database engines with byte-for-byte fidelity"
    ],
    "correct": 2,
    "explain": "Language variation from guidance suits GenAI; statutory math needs deterministic logic. Strongest distractor: \"Translating DDL between database engines with byte-for-byte fidelity\" — deterministic regex parsing does not need probabilistic language generation."
  },
  {
    "id": "aws_aif-0050",
    "mode": "exam",
    "topic": "ML development lifecycle",
    "obj": "1.3",
    "sub": "1.3.f",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality-metrics.html",
    "q": "A fraud team cares more about catching fraud than avoiding extra manual reviews. Which metric should they emphasize?",
    "options": [
      "Training loss on the final epoch without any holdout",
      "Peak GPU utilization during overnight batch scoring",
      "Count of S3 object tags attached to exported",
      "Recall on the fraudulent class when missed fraud is"
    ],
    "correct": 3,
    "explain": "Recall emphasizes catching positive cases when misses are costly. Strongest distractor: \"Training loss on the final epoch without any holdout\" — infrastructure utilization metrics do not measure fraud detection recall."
  },
  {
    "id": "aws_aif-0051",
    "mode": "exam",
    "topic": "GenAI capabilities and limits",
    "obj": "2.2",
    "sub": "2.2.c",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Which inference setting most reduces randomness in token sampling for similar prompts?",
    "options": [
      "Lowering temperature toward more deterministic generation",
      "Embedding long-lived IAM access keys inside application",
      "Raising max output tokens without regard to latency budgets",
      "Disabling CloudTrail logging for InvokeModel management events"
    ],
    "correct": 0,
    "explain": "Lower temperature reduces sampling randomness between similar prompts. Strongest distractor: \"Disabling CloudTrail logging for InvokeModel management events\" — max output tokens caps length, not sampling randomness."
  },
  {
    "id": "aws_aif-0052",
    "mode": "exam",
    "topic": "GenAI capabilities and limits",
    "obj": "2.2",
    "sub": "2.2.d",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "A chatbot must cite internal policy PDFs that change monthly. Which pattern reduces stale answers?",
    "options": [
      "Hard-coding the entire policy corpus inside a static, rarely edited system",
      "Retrieval-augmented generation querying an updated enterprise knowledge base",
      "Freezing all policy PDF uploads so the chatbot never ingests revised guidance",
      "Persisting policy paragraphs exclusively inside visitor browser cookie storage"
    ],
    "correct": 1,
    "explain": "RAG retrieves current passages at query time. Strongest distractor: \"Persisting policy paragraphs exclusively inside visitor browser cookie storage\" — the option answers a different objective than the stem targets."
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
      "Count of Guardrails policies defined even when never attached to calls",
      "Number of IAM roles in the account that could theoretically call",
      "Billable input and output tokens recorded for each model invocation",
      "Total size of CloudTrail log files stored unrelated to model traffic"
    ],
    "correct": 2,
    "explain": "Inference billing is primarily token-based. Strongest distractor: \"Count of Guardrails policies defined even when never attached to calls\" — IAM role counts are not billable inference usage meters."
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
      "Disabling response streaming to increase time-to-first-token for chat UX",
      "Ignoring documented model prompt-length and context-window limits entirely",
      "Selecting the largest available foundation model regardless of response time",
      "Balancing interactive latency against answer quality for expected prompts"
    ],
    "correct": 3,
    "explain": "UX requires acceptable latency with sufficient quality. Strongest distractor: \"Selecting the largest available foundation model regardless of response time\" — the option answers a different objective than the stem targets."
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
      "Applying Bedrock Guardrails or equivalent content filters on prompts and outputs",
      "Publishing raw model output without editorial or compliance checks under nor u u",
      "Removing all brand and legal guidelines from system prompts",
      "Human review before publication against policy and factual accuracy",
      "Disabling all logging so reviewers cannot trace prompt versions"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "Filters and human review reduce harmful or non-compliant claims. Strongest distractor: \"Publishing raw model output without editorial or compliance checks under nor u u\" — the option answers a different objective than the stem targets."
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
      "Suggesting first-draft FAQ answers grounded in an indexed knowledge base u u u u",
      "Summarizing internal meeting notes with links to cited source documents",
      "Proposing marketing headline ideas for human editors to refine before publish"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Legal attestations and ledger posting need authoritative systems, not probabilistic drafts alone. Strongest distractor: \"Suggesting first-draft FAQ answers grounded in an indexed knowledge base u u u u\" — the option answers a different objective than the stem targets."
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
      "Provisioned throughput reserving model units for predictable",
      "Relying only on default on-demand throttling with no capacity",
      "Disabling all model logging to avoid storing any inference metadata",
      "Routing prompts over the public internet without TLS or IAM"
    ],
    "correct": 0,
    "explain": "Provisioned throughput commits capacity for steady production load. Strongest distractor: \"Disabling all model logging to avoid storing any inference metadata\" — the option answers a different objective than the stem targets."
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
      "Bedrock runtime APIs rejecting structured JSON bodies in InvokeModel requests",
      "Finite context-window limits relative to the pasted manual’s token length",
      "Mandatory full foundation-model pretraining from scratch before each user query",
      "Amazon Bedrock lacking TLS encryption on model invocation HTTPS endpoints"
    ],
    "correct": 1,
    "explain": "Models attend within a finite context window. Strongest distractor: \"Mandatory full foundation-model pretraining from scratch before each user query\" — the option answers a different objective than the stem targets."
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
      "Total Bedrock API request count without labeled safety or quality",
      "Average model latency percentiles without human review of harmful",
      "Task accuracy and harmful-output rates on production-like prompt sets",
      "Number of unique IAM principals granted Bedrock InvokeModel permissions"
    ],
    "correct": 2,
    "explain": "Business risk hinges on quality and safety on real prompts. Strongest distractor: \"Number of unique IAM principals granted Bedrock InvokeModel permissions\" — that is generic cloud operations, not the ML or GenAI concept tested."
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
      "On-premises installation of open-weight models without any AWS managed",
      "A drop-in replacement eliminating every operational or analytical database",
      "A SageMaker-only experience that cannot invoke third-party foundation models",
      "Managed access to multiple foundation models through unified service APIs"
    ],
    "correct": 3,
    "explain": "Bedrock is a managed FM service with APIs and tooling. Strongest distractor: \"A SageMaker-only experience that cannot invoke third-party foundation models\" — the option answers a different objective than the stem targets."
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
      "Amazon SageMaker AI for custom training pipelines and managed deployment",
      "Using Amazon Bedrock as the only service for arbitrary custom GPU",
      "Hosting live inference endpoints on Amazon S3 Glacier archival storage classes",
      "Using AWS Budgets cost alerts to implement stochastic gradient-descent updates"
    ],
    "correct": 0,
    "explain": "SageMaker supports custom training pipelines; Bedrock focuses on managed FMs. Strongest distractor: \"Hosting live inference endpoints on Amazon S3 Glacier archival storage classes\" — the option answers a different objective than the stem targets."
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
      "Authoring custom CUDA kernels inside JumpStart without using pretrained",
      "Deploying pretrained models and solution notebooks from curated JumpStart",
      "Provisioning Amazon RDS Multi-AZ clusters from the SageMaker Studio landing",
      "Rotating organization-wide IAM access keys from the JumpStart model catalog UI"
    ],
    "correct": 1,
    "explain": "JumpStart offers pretrained models and solution templates. Strongest distractor: \"Rotating organization-wide IAM access keys from the JumpStart model catalog UI\" — that is generic cloud operations, not the ML or GenAI concept tested."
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
      "Exporting raw PDF binaries to Amazon S3 without chunking or embedding",
      "Embeddings ingestion, vector storage, and retrieval orchestration for RAG",
      "Invoking foundation models directly without retrieving grounded enterprise"
    ],
    "correct": 2,
    "explain": "Knowledge Bases handle ingestion, embedding, and retrieval orchestration. Strongest distractor: \"Invoking foundation models directly without retrieving grounded enterprise\" — the option answers a different objective than the stem targets."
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
      "Launching additional EC2 instances in a secondary Region for horizontal scaling",
      "Persisting exclusive Terraform state locking metadata inside a DynamoDB table",
      "Applying configurable safety and policy filters on model prompts and outputs"
    ],
    "correct": 3,
    "explain": "Guardrails filter harmful or off-policy content. Strongest distractor: \"Launching additional EC2 instances in a secondary Region for horizontal scaling\" — that is generic cloud operations, not the ML or GenAI concept tested."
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
      "SageMaker Model",
      "AWS Cloud9"
    ],
    "correct": 0,
    "explain": "Canvas provides visual ML for analysts. Strongest distractor: \"Amazon Inspector\" — the option answers a different objective than the stem targets."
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
      "Amazon OpenSearch Serverless collections storing only unstructured log lines u",
      "AWS Lambda functions resizing user-uploaded images without retrieval or ge",
      "Amazon Kinesis Data Streams ingesting clickstream events without vector"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "RAG chains retrieval from a vector store into FM calls. Strongest distractor: \"Amazon OpenSearch Serverless collections storing only unstructured log lines u\" — the option answers a different objective than the stem targets."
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
      "Sharing the account root user access keys with every developer",
      "Least-privilege IAM policies granting only required Bedrock",
      "Disabling TLS on private subnets to reduce encryption overhead",
      "Publishing Bedrock API keys in a public source repository"
    ],
    "correct": 1,
    "explain": "Scoped IAM limits blast radius for model APIs. Strongest distractor: \"Sharing the account root user access keys with every developer\" — root user keys violate least privilege for everyday API access."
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
      "Routing all Bedrock traffic through a public NAT gateway",
      "Publishing Bedrock model artifacts to a public Amazon S3 bucket",
      "AWS PrivateLink interface VPC endpoint for Amazon Bedrock",
      "Invoking Bedrock over the public internet without TLS or SigV4"
    ],
    "correct": 2,
    "explain": "Interface endpoints provide private Bedrock access. Strongest distractor: \"Publishing Bedrock model artifacts to a public Amazon S3 bucket\" — the option answers a different objective than the stem targets."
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
      "Every commercial account must use the Bedrock Model access page before any InvokeModel call in",
      "Foundation models stay disabled until you purchase dedicated Bedrock hardware per model ID",
      "Commercial Regions require the same GovCloud Model access console workflow for all providers",
      "Most models are available on first successful use once IAM allows Bedrock; Anthropic models"
    ],
    "correct": 3,
    "explain": "Commercial Regions enable most models on first use; the separate Model access console page is for AWS GovCloud (US). Anthropic models may require a one-time use case submission. Strongest distractor: \"Every commercial account must use the Bedrock Model access page before any InvokeModel call in\" — the Model access page workflow targets GovCloud, not standard commercial Regions."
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
      "Private VPC connectivity, scoped IAM, Bedrock Guardrails,",
      "Hard-coded database passwords in Lambda environment variables",
      "Anonymous public HTTPS endpoints without authentication for",
      "Disabling CloudTrail to reduce operational alert volume"
    ],
    "correct": 0,
    "explain": "Defense in depth combines network privacy, authZ, safety filters, and audit logs. Strongest distractor: \"Hard-coded database passwords in Lambda environment variables\" — public anonymous endpoints would expose sensitive prompts and bypass authentication."
  },
  {
    "id": "aws_aif-0071",
    "mode": "comparison",
    "obj": "1.3",
    "sub": "1.3.f",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality-metrics.html",
    "q": "When false negatives are especially costly, which classification metric should the team prioritize improving?",
    "options": [
      "Accuracy alone on a balanced dataset without",
      "Recall (sensitivity), measuring how many actual",
      "Mean absolute error treating class labels as",
      "Total training epoch count logged in experiment"
    ],
    "correct": 1,
    "explain": "Recall measures coverage of true positives; optimize it when misses are expensive. Strongest distractor: \"Total training epoch count logged in experiment\" — the option answers a different objective than the stem targets.",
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
      "Batch transform scoring large input files asynchronously overnight",
      "Offline hyperparameter tuning experiments across many training",
      "Real-time inference on a persistent HTTPS endpoint serving single",
      "Monthly manual exports of predictions emailed as spreadsheet"
    ],
    "correct": 2,
    "explain": "Real-time endpoints answer individual requests with low latency. Strongest distractor: \"Batch transform scoring large input files asynchronously overnight\" — batch transform processes large backlogs asynchronously rather than single interactive requests.",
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
      "Ranking millions of product recommendations from sparse click",
      "Detecting novel image defects on a factory line with uneven lighting",
      "Forecasting hourly energy demand from weather and calendar features",
      "Validating payment card numbers with published checksum algorithms"
    ],
    "correct": 3,
    "explain": "Checksum rules are exact and auditable; ML adds little value. Strongest distractor: \"Detecting novel image defects on a factory line with uneven lighting\" — the option answers a different objective than the stem targets.",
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
      "Peak GPU temperature readings during the training job only in typ",
      "S3 bucket name length compared across experiment branches",
      "CloudTrail event rate unrelated to labeled evaluation outcomes"
    ],
    "correct": 0,
    "explain": "Precision/recall trade off false positives vs false negatives; F1 balances them. Strongest distractor: \"Peak GPU temperature readings during the training job only in typ\" — the option answers a different objective than the stem targets.",
    "topic": "ML development lifecycle"
  },
  {
    "id": "aws_aif-0075",
    "mode": "comparison",
    "obj": "2.2",
    "sub": "2.2.d",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Which metric best shows whether a GenAI assistant is improving customer self-service efficiency?",
    "options": [
      "Number of Route 53 hosted zones registered in the AWS account",
      "Ticket deflection rate or containment after assistant rollout",
      "Total count of IAM users with console access",
      "Physical rack units used by on-premises tape libraries"
    ],
    "correct": 1,
    "explain": "Containment/deflection measures operational efficiency of self-service assistants. Strongest distractor: \"Number of Route 53 hosted zones registered in the AWS account\" — DNS or IAM inventory counts do not measure assistant business outcomes.",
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
      "Mandatory quarterly foundation-model pretraining from public web",
      "Replacing TLS encryption on Bedrock HTTPS endpoints with plain",
      "Finite context windows and what evidence fits inside one prompt",
      "Eliminating IAM permissions because models run inside the VPC only"
    ],
    "correct": 2,
    "explain": "Teams curate snippets that fit token limits while preserving task signal. Strongest distractor: \"Eliminating IAM permissions because models run inside the VPC only\" — that is generic cloud operations, not the ML or GenAI concept tested.",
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
      "Writing every model weight by hand in a spreadsheet before",
      "Purchasing on-premises GPU racks before evaluating any",
      "Disabling all data labeling because pretrained models",
      "SageMaker JumpStart and the Amazon Bedrock model catalog"
    ],
    "correct": 3,
    "explain": "JumpStart and Bedrock surface pretrained models for fine-tuning or invocation. Strongest distractor: \"Writing every model weight by hand in a spreadsheet before\" — hand-writing weights or buying racks is not how teams consume pretrained FMs on AWS.",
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
    "explain": "MCP standardizes how agents reach external tools and context sources. Strongest distractor: \"Store prompts only inside visitor browser cookies without server-side retrieval\" — KMS rotation and cookie-only storage do not define agent tool connectivity.",
    "topic": "GenAI concepts"
  },
  {
    "id": "aws_aif-0079",
    "mode": "comparison",
    "obj": "2.3",
    "sub": "2.3.b",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "What is a primary advantage of building GenAI apps on managed AWS services such as Bedrock?",
    "options": [
      "Eliminating the need for any IAM permissions on model",
      "Faster time to market without operating FM infrastructure",
      "Guaranteeing zero hallucinations on every model response",
      "Replacing every operational database with a single FM"
    ],
    "correct": 1,
    "explain": "Managed services reduce undifferentiated FM operations for builders. Strongest distractor: \"Guaranteeing zero hallucinations on every model response\" — IAM is still required and hallucinations are not eliminated by managed hosting alone.",
    "topic": "AWS GenAI infrastructure"
  },
  {
    "id": "aws_aif-0080",
    "mode": "comparison",
    "obj": "2.3",
    "sub": "2.3.d",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "q": "When evaluating AWS GenAI cost tradeoffs, which choice improves availability for steady traffic but adds committed spend?",
    "options": [
      "Disabling inference logging to avoid storing metadata",
      "Sending prompts over unencrypted HTTP to reduce TLS",
      "Bedrock provisioned throughput reserving model capacity",
      "Using only the smallest model regardless of quality"
    ],
    "correct": 2,
    "explain": "Provisioned throughput commits capacity for predictable high volume. Strongest distractor: \"Disabling inference logging to avoid storing metadata\" — turning off TLS or logging does not provide committed throughput capacity.",
    "topic": "AWS GenAI infrastructure"
  }
];
