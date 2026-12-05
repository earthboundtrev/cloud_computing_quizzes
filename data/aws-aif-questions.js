/**
 * AWS Certified AI Practitioner (AIF-C01) — phase 65a (domains 1–2).
 */
window.QUESTION_BANK_AWS_AIF = [
  {
    "id": "aws_aif-0001",
    "mode": "comparison",
    "topic": "AI and ML concepts",
    "obj": "1.1",
    "sub": "1.1.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "Which statement best distinguishes artificial intelligence from simple rule-based automation?",
    "options": [
      "Rule engines require GPUs while AI inference always runs on CPUs",
      "AI learns from data patterns; rules encode fixed if-then logic",
      "Automation is strictly cloud-only while AI workloads stay on-premises",
      "AI cannot automate document classification or customer-support workflows"
    ],
    "correct": 1,
    "explain": "Machine learning generalizes from data; pure rule lists do not adapt to novel inputs. Strongest distractor: \"AI cannot automate document classification or customer-support workflows\" — the stem contrasts learning from data with fixed rules, not whether automation is possible."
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
      "Random seeds chosen only to initialize neural-network weight tensors",
      "Hyperparameters such as learning rate set before the training job starts",
      "Labeled target outputs paired with each training input example",
      "Train/validation split ratios that partition rows before fitting weights"
    ],
    "correct": 2,
    "explain": "Supervised learning pairs each input with a known target output. Strongest distractor: \"Hyperparameters such as learning rate set before the training job starts\" — learning rate is a training knob, not a labeled target output paired with each example."
  },
  {
    "id": "aws_aif-0003",
    "mode": "exam",
    "topic": "AI and ML concepts",
    "obj": "1.1",
    "sub": "1.1.b",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "How do AI, machine learning, deep learning, generative AI, and agentic AI relate in scope?",
    "options": [
      "Machine learning is unrelated to AI and excludes every neural-network-based approach",
      "Agentic AI and generative AI are only rule engines that never use learned neural models",
      "ML and deep learning nest within AI; GenAI uses learned models; agentic adds tools on GenAI",
      "Deep learning is broader than AI and covers symbolic expert systems without any learning"
    ],
    "correct": 2,
    "explain": "AI is broad; ML learns from data; deep learning is multi-layer neural ML; GenAI creates content; agentic systems orchestrate GenAI with tools and goals. Strongest distractor: \"Agentic AI and generative AI are only rule engines that never use learned neural models\" — modern GenAI and agents typically rely on trained neural foundation models, not fixed rule lists."
  },
  {
    "id": "aws_aif-0004",
    "mode": "exam",
    "topic": "AI and ML concepts",
    "obj": "1.1",
    "sub": "1.1.c",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
    "q": "After training finishes, which phase describes scoring live customer chats on a deployed endpoint?",
    "options": [
      "Online inference scoring new data with a deployed production model",
      "Hyperparameter tuning jobs searching learning rates on training data",
      "Feature engineering pipelines building columns before model training",
      "Data labeling workflows assigning ground-truth tags to raw examples"
    ],
    "correct": 0,
    "explain": "Scoring live customer traffic with a deployed model is inference, not training. Strongest distractor: \"Hyperparameter tuning jobs searching learning rates on training data\" — tuning optimizes training settings; it is not online inference on deployed traffic."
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
    "explain": "Clustering discovers structure without labeled outcomes. Strongest distractor: \"Translating French news articles to English with parallel sentence pairs\" — translation with parallel pairs is supervised sequence learning, not unsupervised structure discovery."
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
      "Overfitting to training noise on the labeled training set",
      "Underfitting due to too few features"
    ],
    "correct": 2,
    "explain": "Large train vs validation gap indicates overfitting. Strongest distractor: \"Underfitting due to too few features\" — high training accuracy with poor holdout fits overfitting, not underfitting from too few features."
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
    "explain": "Discrete category assignment is classification. Strongest distractor: \"Dimensionality reduction that compresses feature vectors for visualization\" — visualization compression does not assign sentiment classes to each text."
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
    "explain": "Continuous numeric targets use regression. Strongest distractor: \"Object detection\" — bounding-box vision tasks do not forecast continuous energy usage series."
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
    "explain": "Labeled data includes explicit targets; unlabeled data does not. Strongest distractor: \"Batch inference jobs compared with real-time endpoint invocations for the same model\" — deployment modes are unrelated to whether training rows include target labels."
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
      "Stemming or lemmatizing tokens to reduce inflectional variants",
      "Stop-word removal when rare terms are not needed for the task on large general-domain corpora",
      "Building a fixed bag-of-words dictionary without modern subword byte-pair segmentation"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Tokenization and normalization prepare text for modeling. Strongest distractor: \"Stemming or lemmatizing tokens to reduce inflectional variants\" — classical stemming is optional; modern transformer pipelines usually rely on subword tokenization instead."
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
      "Graph embeddings learned from supply-chain relationship edges"
    ],
    "correct": 2,
    "explain": "Image understanding is computer vision. Strongest distractor: \"Graph embeddings learned from supply-chain relationship edges\" — supply-chain graph vectors do not localize faces in camera frames."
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
    "explain": "RL optimizes actions from reward signals. Strongest distractor: \"Supervised batch classification\" — supervised classification needs fixed labeled examples, not rewards earned through trial-and-error interaction."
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
      "Amazon Textract",
      "Amazon Kendra",
      "Amazon Lex"
    ],
    "correct": 0,
    "explain": "Comprehend provides managed NLP including entity recognition. Strongest distractor: \"Amazon Textract\" — OCR layout extraction differs from Comprehend entity detection on plain conversation text."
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
      "Transcribing call-center audio to text using Amazon Transcribe"
    ],
    "correct": 1,
    "explain": "Rekognition analyzes images and video for labels and moderation. Strongest distractor: \"Transcribing call-center audio to text using Amazon Transcribe\" — speech-to-text does not analyze image content for Rekognition use cases."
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
    "explain": "Probabilistic forecasting suits demand with uncertainty bands. Strongest distractor: \"Running k-means clustering on SKU categories without temporal demand features\" — static clustering ignores time-ordered demand signals forecasting needs."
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
      "Exporting weekly CSV extracts from the data lake into desktop spreadsheets",
      "Manual fraud review of every card authorization by human analysts",
      "Relying on static IP allow lists without behavioral transaction features",
      "Real-time endpoints scoring transactions with rich features"
    ],
    "correct": 3,
    "explain": "Fraud scoring needs online inference with rich features. Strongest distractor: \"Exporting weekly CSV extracts from the data lake into desktop spreadsheets\" — weekly spreadsheet exports are not millisecond real-time scoring paths."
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
      "Recommendation ranking learned from viewer history and catalog metadata",
      "Batch sentiment classification labeling each review positive or negative",
      "Object-detection bounding boxes around actors in each video frame thumbnail",
      "Serving identical static HTML catalog pages without collaborative filtering"
    ],
    "correct": 0,
    "explain": "Recommendations learn preferences from interactions. Strongest distractor: \"Object-detection bounding boxes around actors in each video frame thumbnail\" — per-frame boxes are computer vision, not collaborative ranking from viewing history."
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
      "Indexing invoice PDF text with Amazon Kendra without structured field parsing",
      "OCR plus NLP or custom models extracting structured invoice header fields",
      "Running Amazon Comprehend entity detection on invoices without layout-aware OCR",
      "Storing scanned invoices in Amazon S3 Glacier for archival without Textract"
    ],
    "correct": 1,
    "explain": "Invoices need layout-aware text and field extraction. Strongest distractor: \"Running Amazon Comprehend entity detection on invoices without layout-aware OCR\" — entity tagging on text without OCR misses structured fields locked in scanned PDF layouts."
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
      "Amazon Connect",
      "Amazon Polly",
      "Amazon Lex conversational AI",
      "Amazon Kendra"
    ],
    "correct": 2,
    "explain": "Lex provides conversational AI building blocks. Strongest distractor: \"Amazon Connect\" — contact-center telephony routing is not the Lex/Bot service for building conversational bots."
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
      "Amazon Translate batch localization of support article knowledge bases",
      "Amazon Transcribe automatic speech recognition for call-center recordings"
    ],
    "correct": 3,
    "explain": "Transcribe converts audio to text for search. Strongest distractor: \"Amazon Translate batch localization of support article knowledge bases\" — written translation batches do not transcribe spoken call audio to text."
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
    "explain": "Translate provides neural machine translation at scale. Strongest distractor: \"Amazon Comprehend\" — Comprehend analyzes text; it does not perform multi-language document translation at scale."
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
      "Amazon Transcribe converting user speech audio",
      "Amazon Polly neural TTS for article narration",
      "Amazon Translate localizing article text into other written languages",
      "Amazon Kendra indexing articles for FAQ search without spoken output"
    ],
    "correct": 1,
    "explain": "Polly synthesizes speech from text. Strongest distractor: \"Amazon Translate localizing article text into other written languages\" — written translation does not synthesize spoken audio narration."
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
      "Fine-tuning a large language model on defect write-ups without any labeled images or acceptance criteria",
      "Calling Amazon Rekognition DetectLabels on product photos without custom training classes",
      "Custom SageMaker vision training on labeled images of proprietary defect patterns",
      "Running Amazon Comprehend custom classification on OCR text scraped from images"
    ],
    "correct": 2,
    "explain": "Novel domains need custom training on proprietary labels. Strongest distractor: \"Fine-tuning a large language model on defect write-ups without any labeled images or acceptance criteria\" — text-only fine-tuning without labeled images cannot learn visual defect patterns from photos."
  },
  {
    "id": "aws_aif-0024",
    "type": "multi",
    "mode": "exam",
    "topic": "Practical AI use cases",
    "obj": "1.2",
    "sub": "1.2.e",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html",
    "q": "Which TWO capabilities commonly combine for an AI-assisted contact center? (Select TWO)",
    "options": [
      "Live call speech-to-text streaming for real-time agent-assist coaching panels",
      "Sentiment or intent classification applied to customer call transcripts",
      "Amazon Connect contact-flow IVR routing without any language analytics layer",
      "SageMaker Autopilot tabular classification on unrelated product catalog SKUs",
      "Amazon Kendra rebuilds for static FAQ pages without live call audio feeds"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Contact centers transcribe calls and analyze language for routing and coaching. Strongest distractor: \"Amazon Connect contact-flow IVR routing without any language analytics layer\" — IVR call routing alone omits transcription and language understanding for assistant features."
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
    "explain": "Problem formulation clarifies goals and metrics before building. Strongest distractor: \"Deploying the trained model endpoint directly to full production traffic\" — production endpoint deployment happens after goals and success metrics are defined."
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
      "SSH-ing into an EC2 host to run ad hoc Python scoring scripts only",
      "Storing prompts in a static HTML page without any model endpoint",
      "Archiving inference logs to Glacier without a serving layer or API"
    ],
    "correct": 0,
    "explain": "Managed FM APIs like Bedrock serve predictions without you operating GPU fleets. Strongest distractor: \"SSH-ing into an EC2 host to run ad hoc Python scoring scripts only\" — self-managed EC2 scripts are DIY hosting, not the managed foundation-model API in the stem."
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
      "Data preparation and feature engineering before training",
      "Hyperparameter search after the model is already in production",
      "Deleting all historical logs to reduce storage cost",
      "Rotating TLS certificates on unrelated web load balancers"
    ],
    "correct": 0,
    "explain": "Data preparation and feature work belong in the pipeline before model training. Strongest distractor: \"Hyperparameter search after the model is already in production\" — post-deploy tuning is unrelated to upstream data preparation in the training pipeline."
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
      "Amazon EventBridge rules scheduling only weekly report emails"
    ],
    "explain": "SageMaker training jobs execute the model fitting stage. Strongest distractor: \"Amazon Bedrock Knowledge Bases for vector retrieval indexing\" — retrieval indexes support inference RAG; they do not run the heavy model-fitting training jobs in the stem.",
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
      "Tuning hyperparameters repeatedly on the same holdout rows each trial",
      "Pooling training and evaluation labels into one split for convenience",
      "Serving as the sole labeled dataset used for both training and evaluation",
      "Estimating generalization on holdout data after hyperparameter selection"
    ],
    "correct": 3,
    "explain": "Test sets provide unbiased final evaluation. Strongest distractor: \"Serving as the sole labeled dataset used for both training and evaluation\" — reusing the same labels for training and scoring optimistically leaks signal and is not an unbiased holdout test."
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
      "Clear annotation guidelines and inter-annotator agreement checks",
      "Random guessing labels to maximize labeling throughput only",
      "Shuffling labeled train and test rows into one pool before splitting",
      "Deleting minority classes to artificially balance category counts"
    ],
    "correct": 0,
    "explain": "Consistent labeling rubrics reduce noise. Strongest distractor: \"Shuffling labeled train and test rows into one pool before splitting\" — pooling train and test before splitting leaks labels and distorts quality measurement."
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
      "Fixed train and validation splits and consistent evaluation metric definitions across trials",
      "Varying train and validation splits independently for each algorithm trial run",
      "Changing the evaluation metric definition between algorithm leaderboard comparisons",
      "Tuning different random seeds without documenting hyperparameter search budgets"
    ],
    "correct": 0,
    "explain": "Fair algorithm bake-offs require identical splits and metrics so scores are comparable. Strongest distractor: \"Varying train and validation splits independently for each algorithm trial run\" — changing splits per trial confounds data luck with true algorithm quality."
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
      "SageMaker endpoint instance count remaining flat despite rising traffic",
      "Training job wall-clock duration increasing after switching GPU instance types",
      "Input feature distributions shifting away from training-time baselines",
      "Holdout test accuracy improving while production precision on live traffic falls"
    ],
    "correct": 2,
    "explain": "Drift shows up as changing input statistics. Strongest distractor: \"Holdout test accuracy improving while production precision on live traffic falls\" — that mismatch can appear when the holdout no longer mirrors live inputs, but shifting feature distributions is the direct drift signal called for in the stem."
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
      "Retraining on recent labeled examples with validation before staged rollout",
      "Monitoring dashboards only while refusing any refreshed training data",
      "Freezing model weights indefinitely to avoid any perceived production change risk",
      "Rolling back to the prior model version without measuring post-shift validation metrics"
    ],
    "correct": 0,
    "explain": "Concept drift often needs refreshed training and governed rollout. Strongest distractor: \"Freezing model weights indefinitely to avoid any perceived production change risk\" — never updating weights prevents retraining or refresh when the market distribution shifts."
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
      "Amazon SageMaker Feature Store tables used as the only reproducibility record",
      "Registered model packages and evaluation metric records from the training run",
      "Ephemeral shell command history on a data scientist laptop without linkage to training job IDs",
      "Chart color palettes chosen for internal slide decks only"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Versioned datasets and registered packages tie runs to measurable builds. Strongest distractor: \"Amazon SageMaker Feature Store tables used as the only reproducibility record\" — Feature Store serves online features; alone it cannot replace versioned training datasets and registered model packages."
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
    "explain": "GenAI creates novel outputs conditioned on prompts or context. Strongest distractor: \"Classifying each inbound record into one of several predefined static labels\" — fixed-label classification generates no novel text or media samples."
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
      "It is pretrained at scale but cannot be fine-tuned or adapted for downstream tasks",
      "Broad pretraining on large corpora, adapted by prompting or fine-tuning",
      "It is always smaller than task-specific models and never needs accelerator hardware",
      "It runs inference without retaining any learned parameters in model weights"
    ],
    "correct": 1,
    "explain": "FMs are large pretrained models adapted downstream. Strongest distractor: \"It is pretrained at scale but cannot be fine-tuned or adapted for downstream tasks\" — foundation models are defined by large pretraining plus downstream adaptation, not by being frozen after pretraining."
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
      "Sequences of subword tokens derived from natural-language text input",
      "Fixed-length one-hot encodings of entire documents without subword segmentation",
      "Streaming IoT device telemetry packets with only MAC address headers",
      "Raw waveform audio samples with no tokenizer vocabulary mapping"
    ],
    "correct": 0,
    "explain": "LLMs model token sequences. Strongest distractor: \"Fixed-length one-hot encodings of entire documents without subword segmentation\" — LLMs use subword token sequences, not whole-document one-hot vectors."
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
    "explain": "Diffusion models denoise latent representations to synthesize images. Strongest distractor: \"Variational autoencoders\" — classic VAEs are not the diffusion denoising architecture described for modern image generators."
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
      "Modeling long-range dependencies between distant tokens in long sequences",
      "Parallelizing self-attention matrix work across token positions during training",
      "Eliminating the need for curated training corpora when fine-tuning transformers",
      "Guaranteeing factual answers without retrieval-augmented grounding pipelines",
      "Removing GPU memory consumption during billion-parameter training runs"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Attention links distant tokens and trains efficiently on accelerators. Strongest distractor: \"Eliminating the need for curated training corpora when fine-tuning transformers\" — transformers still need training or fine-tuning data; attention changes sequence modeling, not data requirements."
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
      "An Amazon S3 lifecycle expiration rule deleting objects after ninety days"
    ],
    "correct": 0,
    "explain": "Agentic systems iterate toward goals with tools and memory. Strongest distractor: \"A one-shot InvokeModel response with no tools, memory, or orchestration loop\" — single completions answer once; agents iterate with tools and memory across steps."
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
      "Sparse bag-of-words frequency histograms without learned dense vectors",
      "Dense vectors encoding semantic similarity between text passages",
      "Principal-component scores from tabular numeric columns in a warehouse",
      "SHA-256 checksum hashes of raw document bytes stored for integrity"
    ],
    "correct": 1,
    "explain": "Embeddings encode semantic similarity. Strongest distractor: \"Sparse bag-of-words frequency histograms without learned dense vectors\" — count histograms lack the dense semantic vectors embeddings provide."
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
    "explain": "Multimodal models fuse multiple input modalities. Strongest distractor: \"Unimodal batch-only\" — image-plus-text questioning requires multimodal input fusion, not batch-only unimodal scoring."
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
      "Hyperparameter values such as learning rate and batch size chosen before training",
      "Inference prompt templates and guardrail policy identifiers in application config",
      "SageMaker training job Amazon Resource Names logged for billing attribution",
      "Learned numerical weights tuned during training that shape model behavior"
    ],
    "correct": 3,
    "explain": "Parameters are numerical weights tuned during training. Strongest distractor: \"Hyperparameter values such as learning rate and batch size chosen before training\" — those are preset training settings, not the learned numerical weights updated during fitting."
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
      "Hallucination: confident but false or ungrounded model output",
      "Prompt injection attacks altering model instructions maliciously",
      "Temperature drift from hardware thermal throttling on GPU hosts",
      "Knowledge cutoff dates limiting training data recency only"
    ],
    "correct": 0,
    "explain": "Hallucinations are confident but incorrect generations. Strongest distractor: \"Prompt injection attacks altering model instructions maliciously\" — injection hijacks prompts; it is not the term for fabricating false citations."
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
      "Fine-tuning a small classifier head on a few dozen labeled enterprise rows",
      "Learning general representations from very large unlabeled or mixed corpora",
      "Distilling a compact student model from a teacher without a broad corpus",
      "Running hyperparameter search on a tiny curated dataset without pretraining"
    ],
    "correct": 1,
    "explain": "Pretraining learns broad representations before specialization. Strongest distractor: \"Running hyperparameter search on a tiny curated dataset without pretraining\" — small-dataset tuning is not large-scale pretraining of a foundation model corpus."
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
      "Natural language text and chat responses generated from user prompts",
      "Synthetic images or video frames synthesized from text or image inputs",
      "Dense embedding vectors from a text model without novel natural language generation",
      "Batch speech-to-text transcripts exported from Amazon Transcribe offline jobs",
      "Tabular classification labels from a gradient-boosted tree model trained on CSV columns"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "FMs commonly generate text and images among other modalities. Strongest distractor: \"Batch speech-to-text transcripts exported from Amazon Transcribe offline jobs\" — ASR transcripts are speech conversion outputs, not the multimodal generative image-and-text synthesis the stem describes."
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
      "Parsing fixed-width mainframe logs with deterministic COBOL",
      "Computing exact payroll tax withholdings from statute tables and brackets",
      "Drafting varied customer email responses from policy snippets",
      "Translating relational schema DDL scripts between database engines verbatim"
    ],
    "correct": 2,
    "explain": "Language variation from guidance suits GenAI; statutory math needs deterministic logic. Strongest distractor: \"Translating relational schema DDL scripts between database engines verbatim\" — verbatim schema translation is deterministic tooling, not open-ended generative drafting."
  },
  {
    "id": "aws_aif-0050",
    "mode": "exam",
    "topic": "ML development lifecycle",
    "obj": "1.3",
    "sub": "1.3.f",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality-metrics.html",
    "q": "When false negatives on fraud are far costlier than extra manual reviews, which metric should the team prioritize?",
    "options": [
      "Precision on the fraudulent class to minimize analyst review queue size",
      "Overall accuracy on the full transaction set without class weighting",
      "Mean squared error treating fraud labels as continuous regression targets",
      "Recall on the fraudulent class, even if precision on flagged cases drops"
    ],
    "correct": 3,
    "explain": "High recall catches more fraud even when precision falls and reviews rise. Strongest distractor: \"Precision on the fraudulent class to minimize analyst review queue size\" — optimizing precision alone shrinks review queues but misses costly false negatives when fraud is rare."
  },
  {
    "id": "aws_aif-0051",
    "mode": "exam",
    "topic": "GenAI capabilities and limits",
    "obj": "2.2",
    "sub": "2.2.c",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "When legal needs the same policy summary wording on repeated runs, which Bedrock inference control matters most?",
    "options": [
      "Lowering inference temperature toward more deterministic token sampling",
      "Embedding long-lived IAM access keys directly inside application source",
      "Raising max output tokens without regard to latency or cost budgets",
      "Disabling CloudTrail logging for Bedrock InvokeModel management events"
    ],
    "correct": 0,
    "explain": "Lower temperature narrows sampling so repeated prompts produce more similar wording. Strongest distractor: \"Raising max output tokens without regard to latency or cost budgets\" — token limits cap length and spend; they do not make repeated sampling more deterministic."
  },
  {
    "id": "aws_aif-0052",
    "mode": "exam",
    "topic": "AWS GenAI infrastructure",
    "obj": "2.3",
    "sub": "2.3.a",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "A chatbot must cite internal policy PDFs that change monthly. Which pattern reduces stale answers?",
    "options": [
      "Hard-coding the entire policy corpus inside a static, rarely edited system prompt",
      "Retrieval-augmented generation querying an updated enterprise knowledge base",
      "Freezing all policy PDF uploads so the chatbot never ingests revised documents",
      "Persisting policy paragraphs exclusively inside visitor browser cookies"
    ],
    "correct": 1,
    "explain": "RAG retrieves current passages at query time. Strongest distractor: \"Hard-coding the entire policy corpus inside a static, rarely edited system prompt\" — static prompts stale when PDF policies update unless retrieval refreshes context."
  },
  {
    "id": "aws_aif-0053",
    "mode": "exam",
    "topic": "GenAI concepts",
    "obj": "2.1",
    "sub": "2.1.d",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "For on-demand Amazon Bedrock pricing, which usage dimension most directly drives inference charges?",
    "options": [
      "Count of Guardrails policies defined even when never attached to models",
      "Number of IAM roles in the account that could theoretically call Bedrock",
      "Billable input and output tokens recorded for each model invocation",
      "Total size of CloudTrail log files stored unrelated to model invocations"
    ],
    "correct": 2,
    "explain": "Inference billing is primarily token-based. Strongest distractor: \"Number of IAM roles in the account that could theoretically call Bedrock\" — role counts are unrelated to billable input and output tokens per invocation."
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
      "Balancing interactive latency against answer quality for expected prompt patterns",
      "Selecting the largest available foundation model regardless of response latency needs",
      "Disabling streaming responses entirely to minimize engineering effort on the UI",
      "Hard-coding every possible user question without retrieval or guardrails"
    ],
    "correct": 0,
    "explain": "UX requires acceptable latency with sufficient quality. Strongest distractor: \"Selecting the largest available foundation model regardless of response latency needs\" — ignoring latency sacrifices responsive chat UX for marginal capability gains."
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
      "Bedrock Guardrails filtering harmful prompts and model responses",
      "Publishing raw model output without editorial or compliance checks",
      "Removing all brand and legal guidelines from system prompts",
      "Human review before publication against policy and factual accuracy",
      "Disabling all logging so reviewers cannot trace prompt versions"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "Filters and human review reduce harmful or non-compliant claims. Strongest distractor: \"Publishing raw model output without editorial or compliance checks\" — unchecked generations can publish non-compliant claims without human review."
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
      "Posting audited ledger journal entries from regulated GL account charts",
      "Suggesting draft FAQ answers grounded in an indexed knowledge base",
      "Summarizing internal meeting notes with links to cited source documents",
      "Proposing marketing headline ideas for human editors to refine before publish"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "Legal attestations and ledger posting need authoritative systems, not probabilistic drafts alone. Strongest distractor: \"Proposing marketing headline ideas for human editors to refine before publish\" — human-refined headline ideation is a common managed-GenAI assist, not a poor primary fit."
  },
  {
    "id": "aws_aif-0057",
    "mode": "exam",
    "topic": "AWS GenAI infrastructure",
    "obj": "2.3",
    "sub": "2.3.d",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Operations sees sustained Bedrock InvokeModel traffic near service quotas. Which capacity model should they evaluate first?",
    "options": [
      "Provisioned throughput reserving units for predictable traffic",
      "Relying on default on-demand throttling without reserving dedicated model capacity",
      "Migrating steady traffic to another AWS Region without purchasing additional quota",
      "Expanding IAM policy size limits instead of securing provisioned throughput units"
    ],
    "correct": 0,
    "explain": "Provisioned throughput commits capacity for steady production load. Strongest distractor: \"Relying on default on-demand throttling without reserving dedicated model capacity\" — on-demand throttling does not reserve throughput units for sustained quota pressure."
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
      "Finite context windows and what evidence fits inside one prompt at inference time",
      "Mandatory full foundation-model pretraining from scratch before each user query",
      "Retrieval chunking that failed to index the manual sections the user asked about",
      "The model training knowledge cutoff date excluding content added after pretraining"
    ],
    "correct": 0,
    "explain": "Models attend within a finite context window. Strongest distractor: \"Retrieval chunking that failed to index the manual sections the user asked about\" — bad RAG can omit facts, but a 400-page paste still hits context limits even when retrieval is unrelated."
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
      "Total Bedrock API request count without labeled safety or quality annotations",
      "Average model latency percentiles without human review of harmful generations",
      "Task accuracy and harmful-output rates on production-like prompt sets",
      "Number of unique IAM principals granted Bedrock InvokeModel permissions"
    ],
    "correct": 2,
    "explain": "Business risk hinges on quality and safety on real prompts. Strongest distractor: \"Total Bedrock API request count without labeled safety or quality annotations\" — raw API counts do not measure harmful outputs or task accuracy on prompt sets."
  },
  {
    "id": "aws_aif-0060",
    "mode": "exam",
    "topic": "AWS GenAI infrastructure",
    "obj": "2.3",
    "sub": "2.3.a",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "Which capability do builders get from Amazon Bedrock as a managed generative AI layer?",
    "options": [
      "On-premises installation of open-weight models without AWS managed hosting",
      "A drop-in replacement eliminating every operational ML concern entirely",
      "A SageMaker-only tool that cannot invoke third-party foundation models",
      "Managed access to multiple foundation models via Bedrock APIs"
    ],
    "correct": 3,
    "explain": "Bedrock is a managed FM service with APIs and tooling. Strongest distractor: \"On-premises installation of open-weight models without AWS managed hosting\" — Bedrock is a managed AWS API service, not customer-hosted open-weight installs."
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
      "Using Amazon Bedrock as the only service for arbitrary custom GPU training",
      "Running large-scale training only inside AWS Lambda with a fifteen-minute ceiling",
      "Using AWS Cost Explorer spend forecasts to pick stochastic gradient learning rates"
    ],
    "correct": 0,
    "explain": "SageMaker supports custom training pipelines; Bedrock focuses on managed FMs. Strongest distractor: \"Using Amazon Bedrock as the only service for arbitrary custom GPU training\" — Bedrock consumes managed FMs; it is not the primary path for arbitrary custom container training."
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
      "Authoring custom CUDA kernels inside JumpStart without using pretrained artifacts",
      "Deploying pretrained models and solution notebooks from curated JumpStart templates",
      "Provisioning Amazon RDS Multi-AZ clusters from the SageMaker Studio landing page",
      "Rotating organization-wide IAM access keys from the JumpStart model catalog UI"
    ],
    "correct": 1,
    "explain": "JumpStart offers pretrained models and solution templates. Strongest distractor: \"Authoring custom CUDA kernels inside JumpStart without using pretrained artifacts\" — JumpStart delivers pretrained artifacts and notebooks, not hand-written CUDA kernel authoring."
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
      "Manually writing cosine-similarity loops in application code without a vector store",
      "Exporting raw PDF binaries to Amazon S3 without chunking or embedding them",
      "Embeddings ingestion, vector storage, and retrieval orchestration for RAG pipelines",
      "Invoking foundation models directly without retrieving grounded document chunks"
    ],
    "correct": 2,
    "explain": "Knowledge Bases handle ingestion, embedding, and retrieval orchestration. Strongest distractor: \"Manually writing cosine-similarity loops in application code without a vector store\" — Knowledge Bases automate ingestion and retrieval; manual similarity code is what the service replaces."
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
    "explain": "Guardrails filter harmful or off-policy content. Strongest distractor: \"Launching additional EC2 instances in a secondary Region for horizontal scaling\" — extra compute instances scale capacity; they are not Bedrock Guardrails content filters."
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
    "explain": "Canvas provides visual ML for analysts. Strongest distractor: \"SageMaker Model Monitor only\" — Model Monitor tracks drift; Canvas targets analyst-led AutoML without notebook coding."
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
      "Bedrock InvokeModel runtime API calls to hosted foundation model endpoints",
      "A managed vector store backing a Bedrock Knowledge Base retrieval index",
      "Amazon OpenSearch Serverless collections storing only unstructured log lines",
      "AWS Lambda functions resizing images without retrieval or embeddings",
      "Amazon Kinesis Data Streams ingesting clickstream events without vectors"
    ],
    "correct": [
      0,
      1
    ],
    "explain": "RAG chains retrieval from a vector store into FM calls. Strongest distractor: \"Amazon OpenSearch Serverless collections storing only unstructured log lines\" — log-only indexes lack embedded document chunks used for semantic retrieval in RAG."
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
      "Rotating one shared IAM user access key stored in a team wiki for every service",
      "Least-privilege IAM policies granting only required Bedrock model API actions",
      "Embedding the same long-term access key in every mobile build for convenience",
      "Attaching AdministratorAccess to every developer principal invoking Bedrock APIs"
    ],
    "correct": 1,
    "explain": "Scoped IAM limits blast radius for model APIs. Strongest distractor: \"Attaching AdministratorAccess to every developer principal invoking Bedrock APIs\" — broad admin rights overscope Bedrock access compared with least-privilege model API policies."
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
      "Routing all Bedrock traffic through a public NAT gateway and the internet",
      "Publishing Bedrock model artifact files to a public Amazon S3 website bucket",
      "AWS PrivateLink interface VPC endpoint for Amazon Bedrock in your VPC",
      "Invoking Bedrock over the public internet without TLS or IAM credentials"
    ],
    "correct": 2,
    "explain": "PrivateLink keeps Bedrock traffic off the public internet. Strongest distractor: \"Routing all Bedrock traffic through a public NAT gateway and the internet\" — NAT still egresses to the public internet instead of a private interface endpoint to Bedrock."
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
      "Most models are available on first successful use once IAM allows Bedrock; Anthropic models may need a one-time use case form"
    ],
    "correct": 3,
    "explain": "Commercial Regions enable most FMs when IAM permits; GovCloud uses a separate access workflow. Strongest distractor: \"Every commercial account must open the Bedrock Model access page before any InvokeModel call in that Region\" — many commercial models need only IAM; blanket console approval misstates default access."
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
      "Private VPC links, scoped IAM, Bedrock Guardrails, and CloudTrail audit logs",
      "Reusing one shared database credential across all Lambda environment configs",
      "Lowering CloudTrail log retention to the minimum duration to cut storage costs",
      "Allowing unauthenticated public InvokeModel calls during a short prototype phase"
    ],
    "correct": 0,
    "explain": "Defense in depth combines network privacy, authZ, safety filters, and audit logs. Strongest distractor: \"Lowering CloudTrail log retention to the minimum duration to cut storage costs\" — shorter retention weakens audit evidence; it is not a substitute for private links, IAM, and guardrails."
  },
  {
    "id": "aws_aif-0071",
    "mode": "comparison",
    "obj": "1.3",
    "sub": "1.3.f",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality-metrics.html",
    "q": "For production model quality monitoring on an imbalanced fraud classifier, which metric best tracks missed fraud?",
    "options": [
      "Overall accuracy when negatives dominate the labeled evaluation set",
      "Recall on the positive (fraud) class from held-out labeled transactions",
      "Mean absolute error treating class ID numbers as continuous targets",
      "Training wall-clock duration logged in CloudWatch for the fit job only"
    ],
    "correct": 1,
    "explain": "Model Monitor quality metrics on fraud should track recall on the rare positive class. Strongest distractor: \"Overall accuracy when negatives dominate the labeled evaluation set\" — accuracy looks high when negatives dominate and hides missed fraud on the rare positive class.",
    "topic": "ML development lifecycle"
  },
  {
    "id": "aws_aif-0072",
    "mode": "comparison",
    "obj": "1.1",
    "sub": "1.1.c",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html",
    "q": "Which SageMaker pattern answers individual HTTPS requests with low latency at scale?",
    "options": [
      "Batch transform jobs that score large S3 input files without a persistent HTTPS endpoint",
      "Offline hyperparameter tuning experiments across many training jobs",
      "Real-time inference on a persistent SageMaker HTTPS endpoint",
      "Manual prediction spreadsheets emailed monthly without an API endpoint"
    ],
    "correct": 2,
    "explain": "Real-time endpoints serve one request at a time with low latency. Strongest distractor: \"Batch transform jobs that score large S3 input files without a persistent HTTPS endpoint\" — batch jobs score bulk S3 inputs asynchronously instead of serving low-latency HTTPS requests.",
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
      "Ranking millions of product recommendations from sparse click histories",
      "Detecting novel image defects on a factory line with uneven lighting",
      "Forecasting hourly energy demand from weather and calendar features",
      "Validating payment card numbers with published checksum algorithms"
    ],
    "correct": 3,
    "explain": "Checksum rules are exact and auditable; ML adds little value. Strongest distractor: \"Ranking millions of product recommendations from sparse click histories\" — recommendation ranking is a learned ML problem, not deterministic checksum validation.",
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
      "Overall accuracy on a balanced corpus ignoring per-class false positives",
      "Mean absolute percentage error on continuous revenue forecasts",
      "CloudWatch log ingestion volume in gigabytes per hour"
    ],
    "correct": 0,
    "explain": "Precision/recall trade off false positives vs false negatives; F1 balances them. Strongest distractor: \"Overall accuracy on a balanced corpus ignoring per-class false positives\" — overall accuracy hides false blocks and missed spam when both error types matter.",
    "topic": "ML development lifecycle"
  },
  {
    "id": "aws_aif-0075",
    "mode": "comparison",
    "obj": "2.2",
    "sub": "2.2.d",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "A finance lead forecasts next quarter Bedrock spend from steady chat traffic. Which input should the model use?",
    "options": [
      "Average characters per user prompt before applying the model tokenizer",
      "Billable tokens in prompts and completions per InvokeModel call",
      "Count of Bedrock foundation models enabled in the Regional model catalog",
      "Aggregate Amazon S3 storage terabytes in the same AWS Region as the workload"
    ],
    "correct": 1,
    "explain": "Spend forecasts multiply per-call token usage by expected request volume. Strongest distractor: \"Average characters per user prompt before applying the model tokenizer\" — character counts approximate size but Bedrock billing and forecasts use tokenized input and output units.",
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
      "Running complete foundation-model pretraining before every minor prompt tweak",
      "Raising TLS cipher strength so larger prompts fit inside the context window",
      "Finite context windows and what evidence fits inside one prompt",
      "Granting AdministratorAccess broadly so engineers can iterate on prompts faster"
    ],
    "correct": 2,
    "explain": "Teams curate snippets that fit token limits while preserving task signal. Strongest distractor: \"Running complete foundation-model pretraining before every minor prompt tweak\" — pretraining is unrelated to selecting and ordering evidence within an existing context window.",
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
      "SageMaker JumpStart and the Amazon Bedrock model catalog listings",
      "Hand-authoring every model weight in a spreadsheet before any inference",
      "Purchasing on-premises GPU racks before evaluating any managed FM catalog",
      "Assuming pretrained models never need labeled data for fine-tuning or evaluation"
    ],
    "correct": 0,
    "explain": "JumpStart and Bedrock expose pretrained FMs without training weights from scratch. Strongest distractor: \"Assuming pretrained models never need labeled data for fine-tuning or evaluation\" — fine-tuning and evaluation still require labeled or curated task data.",
    "topic": "ML development lifecycle"
  },
  {
    "id": "aws_aif-0078",
    "mode": "comparison",
    "obj": "2.1",
    "sub": "2.1.f",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-context-protocol.html",
    "q": "In agentic Bedrock designs, what does the Model Context Protocol (MCP) standardize?",
    "options": [
      "Connect agents to approved external tools and data through a standard interface",
      "Wire each external tool through bespoke application HTTPS handlers with custom schemas",
      "Expose tools exclusively via Bedrock Agent action groups with no MCP integration layer",
      "Pull context solely from Knowledge Bases without any external tool contract standard"
    ],
    "correct": 0,
    "explain": "MCP defines how agents reach tools and context providers consistently. Strongest distractor: \"Wire each external tool through bespoke application HTTPS handlers with custom schemas\" — custom one-off integrations lack the shared MCP contract for tools and context across agents.",
    "topic": "GenAI concepts"
  },
  {
    "id": "aws_aif-0079",
    "mode": "comparison",
    "obj": "2.3",
    "sub": "2.3.b",
    "level": 1,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    "q": "How is Amazon Bedrock classified in the AWS service portfolio for exam purposes?",
    "options": [
      "A fully managed relational OLTP database engine like Amazon RDS for transactions",
      "A managed generative AI service exposing FMs via APIs",
      "A batch Spark analytics cluster service like Amazon EMR for ETL only",
      "A third-party data listing marketplace like AWS Data Exchange for file subscriptions"
    ],
    "correct": 1,
    "explain": "Managed services reduce undifferentiated FM operations for builders. Strongest distractor: \"A fully managed relational OLTP database engine like Amazon RDS for transactions\" — RDS serves transactional records; Bedrock serves managed foundation-model inference APIs.",
    "topic": "AWS GenAI infrastructure"
  },
  {
    "id": "aws_aif-0080",
    "mode": "comparison",
    "obj": "2.3",
    "sub": "2.3.d",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    "q": "Finance approved a budget for predictable high-volume Bedrock production traffic. Which purchase model fits?",
    "options": [
      "On-demand InvokeModel billing with no provisioned throughput commitment",
      "Bedrock provisioned throughput purchasing reserved model capacity units",
      "One-off exploratory prompts from a single developer laptop per month",
      "Static marketing pages served from Amazon S3 without any model calls"
    ],
    "correct": 1,
    "explain": "Provisioned throughput commits capacity for predictable high volume. Strongest distractor: \"On-demand InvokeModel billing with no provisioned throughput commitment\" — pure on-demand tokens lack reserved capacity for finance-approved steady high-volume traffic.",
    "topic": "AWS GenAI infrastructure"
  }
];
