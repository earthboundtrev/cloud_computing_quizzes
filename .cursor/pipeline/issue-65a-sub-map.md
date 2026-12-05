# Issue 65a — AIF sub-objective map

| id | sub | why |
|----|-----|-----|
| aws_aif-0001 | 1.1.a | Defines how AI differs from automation (basic AI concept) |
| aws_aif-0002 | 1.1.b | Supervised learning and the role of labels |
| aws_aif-0003 | 1.1.c | Deep learning as neural-network terminology |
| aws_aif-0004 | 1.1.c | Real-time inferencing on live traffic |
| aws_aif-0005 | 1.1.e | Unsupervised clustering paradigm |
| aws_aif-0006 | 1.1.a | Model fit / overfitting terminology |
| aws_aif-0007 | 1.1.b | Supervised classification problem type |
| aws_aif-0008 | 1.1.c | Regression as supervised learning for numeric targets |
| aws_aif-0009 | 1.1.d | Bias as a core ML concept |
| aws_aif-0010 | 1.1.e | NLP preprocessing tied to basic NLP terminology |
| aws_aif-0011 | 1.1.a | Computer vision capability terminology |
| aws_aif-0012 | 1.1.b | Reinforcement learning paradigm |
| aws_aif-0013 | 1.2.a | Amazon Comprehend managed NLP service |
| aws_aif-0014 | 1.2.d | Computer vision application (Rekognition) |
| aws_aif-0015 | 1.2.c | Regression for demand forecasting |
| aws_aif-0016 | 1.2.d | Fraud-detection style real-world ML application |
| aws_aif-0017 | 1.2.e | Recommendation-system application |
| aws_aif-0018 | 1.2.f | Document intelligence / managed extraction service fit |
| aws_aif-0019 | 1.2.a | Amazon Lex conversational AI service |
| aws_aif-0020 | 1.2.b | Amazon Transcribe speech-to-text use case (1.2.b) |
| aws_aif-0021 | 1.2.c | Amazon Translate managed service |
| aws_aif-0022 | 1.2.d | Amazon Polly speech synthesis service |
| aws_aif-0023 | 1.2.e | Custom CV when managed APIs are insufficient |
| aws_aif-0024 | 1.2.f | Contact-center speech/NLP application pattern |
| aws_aif-0025 | 1.3.a | Problem formulation stage of ML pipeline |
| aws_aif-0026 | 1.3.b | Data collection quality in pipeline |
| aws_aif-0027 | 1.3.c | Feature engineering in pipeline |
| aws_aif-0028 | 1.3.d | ML lifecycle / pipeline phase ordering |
| aws_aif-0029 | 1.3.e | SageMaker experimentation services in pipeline |
| aws_aif-0030 | 1.3.f | MLOps production handoff practices |
| aws_aif-0031 | 1.3.a | Holdout test set and evaluation metrics |
| aws_aif-0032 | 1.3.b | Label quality during data preparation |
| aws_aif-0033 | 1.3.c | Fair model comparison using metrics |
| aws_aif-0034 | 1.3.d | Production monitoring for data drift (MLOps) |
| aws_aif-0035 | 1.3.e | Retraining response after drift (MLOps) |
| aws_aif-0036 | 1.3.f | Versioned artifacts for reproducible MLOps runs |
| aws_aif-0037 | 2.1.a | Foundational GenAI concept (generation) |
| aws_aif-0038 | 2.1.b | Foundation model vs task-specific model concept |
| aws_aif-0039 | 2.1.c | Token representation in LLMs |
| aws_aif-0040 | 2.1.a | Diffusion-model concept |
| aws_aif-0041 | 2.1.a | Transformer / self-attention concept |
| aws_aif-0042 | 2.1.f | Agentic AI with Bedrock Agents (2.1.f) |
| aws_aif-0043 | 2.1.a | Embeddings and vector representations |
| aws_aif-0044 | 2.1.b | Multimodal model concept |
| aws_aif-0045 | 2.1.c | What model parameters store (FM concepts) |
| aws_aif-0046 | 2.2.b | Hallucination as GenAI limitation |
| aws_aif-0047 | 2.1.c | Pretraining step in FM lifecycle |
| aws_aif-0048 | 2.1.b | Generative output modalities / use cases |
| aws_aif-0049 | 2.2.a | GenAI adaptability advantage vs rigid templates |
| aws_aif-0050 | 2.2.b | GenAI limitations when a deterministic outcome is required |
| aws_aif-0051 | 2.2.c | Inference settings when selecting model behavior |
| aws_aif-0052 | 2.2.d | Stale/hallucinated answers without grounded retrieval |
| aws_aif-0053 | 2.1.d | Token-based inference pricing driver (2.1.d) |
| aws_aif-0054 | 2.2.b | Latency vs quality model-selection tradeoff |
| aws_aif-0055 | 2.2.c | Business governance before customer-facing claims |
| aws_aif-0056 | 2.2.d | GenAI limitations for regulated deterministic workflows |
| aws_aif-0057 | 2.3.d | Provisioned throughput for steady Bedrock production traffic |
| aws_aif-0058 | 2.1.e | Context limits / context engineering (2.1.e) |
| aws_aif-0059 | 2.2.c | Pre-launch business evaluation criteria |
| aws_aif-0060 | 2.3.a | Amazon Bedrock as GenAI building-block service |
| aws_aif-0061 | 2.3.b | SageMaker AI for custom training control |
| aws_aif-0062 | 2.3.c | SageMaker JumpStart pretrained models |
| aws_aif-0063 | 2.3.d | Bedrock Knowledge Bases RAG service |
| aws_aif-0064 | 2.3.a | Bedrock Guardrails service feature |
| aws_aif-0065 | 2.3.b | SageMaker Canvas low-code ML service |
| aws_aif-0066 | 2.3.c | Bedrock + vector store RAG components |
| aws_aif-0067 | 2.3.d | IAM least-privilege for Bedrock API access |
| aws_aif-0068 | 2.3.a | Interface VPC endpoint private Bedrock access |
| aws_aif-0069 | 2.3.a | Bedrock Anthropic model access / use-case policy |
| aws_aif-0070 | 2.3.c | Safety/compliance layering (Guardrails) for PII workloads |
| aws_aif-0071 | 1.3.f | Recall metric when false negatives are costly |
| aws_aif-0072 | 1.1.c | Real-time vs batch inference patterns |
| aws_aif-0073 | 1.2.b | When deterministic rules beat ML (card checksums) |
| aws_aif-0074 | 1.3.f | Precision, recall, and F1 for balanced error tradeoffs |
| aws_aif-0075 | 2.1.d | Token volume as Bedrock spend driver |
| aws_aif-0076 | 2.1.e | Context engineering and finite context windows |
| aws_aif-0077 | 2.1.a | Foundation model definition (concept item) |
| aws_aif-0078 | 2.2.b | Hallucination terminology (concept item) |
| aws_aif-0079 | 2.3.a | Bedrock as managed GenAI service (concept item) |
| aws_aif-0080 | 2.3.d | Provisioned throughput fit (concept item) |
