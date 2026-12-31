'use strict';

module.exports.RAMP13_NEW = [
  {
    "id": "genai-ramp-160",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "q": "Scenario 160: A assistant for sector 1000 must satisfy skill 1.1.1 while account 20000 stays within audit, residency, and latency commitments described in the runbook entry RB-160. Pick 2 responses. (Pick 2)",
    "options": [
      "Implement the AWS pattern described for 1.1.1 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-161",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "Scenario 161: A copilot for sector 1001 needs to satisfy skill 1.1.2 while account 20001 stays within audit, residency, and latency commitments described in the runbook entry RB-161. Resolution ID-161: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.1.2 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-162",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "q": "Scenario 162: A workflow for sector 1002 is required to satisfy skill 1.1.3 while account 20002 stays within audit, residency, and latency commitments described in the runbook entry RB-162. Resolution ID-162: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.1.3 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-163",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html",
    "q": "Scenario 163: A classifier for sector 1003 plans to satisfy skill 1.2.1 while account 20003 stays within audit, residency, and latency commitments described in the runbook entry RB-163. Pick 2 responses. (Pick 2)",
    "options": [
      "Implement the AWS pattern described for 1.2.1 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-164",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "Scenario 164: A research agent for sector 1004 intends to satisfy skill 1.2.2 while account 20004 stays within audit, residency, and latency commitments described in the runbook entry RB-164. Resolution ID-164: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.2.2 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-165",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html",
    "q": "Scenario 165: A support bot for sector 1005 must satisfy skill 1.2.3 while account 20005 stays within audit, residency, and latency commitments described in the runbook entry RB-165. Resolution ID-165: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.2.3 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-166",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html",
    "q": "Scenario 166: A summarizer for sector 1006 needs to satisfy skill 1.2.4 while account 20006 stays within audit, residency, and latency commitments described in the runbook entry RB-166. Pick 2 responses. (Pick 2)",
    "options": [
      "Implement the AWS pattern described for 1.2.4 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-167",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html",
    "q": "Scenario 167: A planner for sector 1007 is required to satisfy skill 1.3.1 while account 20007 stays within audit, residency, and latency commitments described in the runbook entry RB-167. Resolution ID-167: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.3.1 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-168",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/bda.html",
    "q": "Scenario 168: A triage flow for sector 1008 plans to satisfy skill 1.3.2 while account 20008 stays within audit, residency, and latency commitments described in the runbook entry RB-168. Resolution ID-168: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.3.2 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-169",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "Scenario 169: A onboarding guide for sector 1009 intends to satisfy skill 1.3.3 while account 20009 stays within audit, residency, and latency commitments described in the runbook entry RB-169. Pick 2 responses. (Pick 2)",
    "options": [
      "Implement the AWS pattern described for 1.3.3 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-170",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html",
    "q": "Scenario 170: A assistant for sector 1010 must satisfy skill 1.3.4 while account 20010 stays within audit, residency, and latency commitments described in the runbook entry RB-170. Resolution ID-170: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.3.4 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-171",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "sub": "1.4.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "Scenario 171: A copilot for sector 1011 needs to satisfy skill 1.4.4 while account 20011 stays within audit, residency, and latency commitments described in the runbook entry RB-171. Resolution ID-171: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.4.4 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-172",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html",
    "q": "Scenario 172: A workflow for sector 1012 is required to satisfy skill 1.5.2 while account 20012 stays within audit, residency, and latency commitments described in the runbook entry RB-172. Pick 2 responses. (Pick 2)",
    "options": [
      "Implement the AWS pattern described for 1.5.2 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-173",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html",
    "q": "Scenario 173: A classifier for sector 1013 plans to satisfy skill 1.5.2 while account 20013 stays within audit, residency, and latency commitments described in the runbook entry RB-173. Resolution ID-173: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.5.2 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-174",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html",
    "q": "Scenario 174: A research agent for sector 1014 intends to satisfy skill 1.5.5 while account 20014 stays within audit, residency, and latency commitments described in the runbook entry RB-174. Resolution ID-174: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.5.6 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-175",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.6",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html",
    "q": "Scenario 175: A support bot for sector 1015 must satisfy skill 1.5.6 while account 20015 stays within audit, residency, and latency commitments described in the runbook entry RB-175. Pick 2 responses. (Pick 2)",
    "options": [
      "Implement the AWS pattern described for 1.5.6 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-176",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html",
    "q": "Scenario 176: A summarizer for sector 1016 needs to satisfy skill 1.5.5 while account 20016 stays within audit, residency, and latency commitments described in the runbook entry RB-176. Resolution ID-176: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.5.5 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-177",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "Scenario 177: A planner for sector 1017 is required to satisfy skill 1.6.4 while account 20017 stays within audit, residency, and latency commitments described in the runbook entry RB-177. Resolution ID-177: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.6.1 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-178",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "Scenario 178: A triage flow for sector 1018 plans to satisfy skill 1.6.2 while account 20018 stays within audit, residency, and latency commitments described in the runbook entry RB-178. Pick 2 responses. (Pick 2)",
    "options": [
      "Implement the AWS pattern described for 1.6.2 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-179",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "Scenario 179: A onboarding guide for sector 1019 intends to satisfy skill 1.6.4 while account 20019 stays within audit, residency, and latency commitments described in the runbook entry RB-179. Resolution ID-179: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.6.4 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-180",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html",
    "q": "Scenario 180: A assistant for sector 1020 must satisfy skill 1.6.5 while account 20020 stays within audit, residency, and latency commitments described in the runbook entry RB-180. Resolution ID-180: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.6.5 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-181",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "Scenario 181: A copilot for sector 1021 needs to satisfy skill 1.6.6 while account 20021 stays within audit, residency, and latency commitments described in the runbook entry RB-181. Pick 2 responses. (Pick 2)",
    "options": [
      "Implement the AWS pattern described for 1.6.6 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-182",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "q": "Scenario 182: A workflow for sector 1022 is required to satisfy skill 1.1.3 while account 20022 stays within audit, residency, and latency commitments described in the runbook entry RB-182. Resolution ID-182: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.1.1 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-183",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "Scenario 183: A classifier for sector 1023 plans to satisfy skill 1.1.2 while account 20023 stays within audit, residency, and latency commitments described in the runbook entry RB-183. Resolution ID-183: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.1.2 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-184",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "q": "Scenario 184: A research agent for sector 1024 intends to satisfy skill 1.1.3 while account 20024 stays within audit, residency, and latency commitments described in the runbook entry RB-184. Pick 2 responses. (Pick 2)",
    "options": [
      "Implement the AWS pattern described for 1.1.3 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-185",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html",
    "q": "Scenario 185: A support bot for sector 1025 must satisfy skill 1.2.1 while account 20025 stays within audit, residency, and latency commitments described in the runbook entry RB-185. Resolution ID-185: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.2.1 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-186",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "Scenario 186: A summarizer for sector 1026 needs to satisfy skill 1.2.2 while account 20026 stays within audit, residency, and latency commitments described in the runbook entry RB-186. Resolution ID-186: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.2.2 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-187",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html",
    "q": "Scenario 187: A planner for sector 1027 is required to satisfy skill 1.2.3 while account 20027 stays within audit, residency, and latency commitments described in the runbook entry RB-187. Pick 2 responses. (Pick 2)",
    "options": [
      "Implement the AWS pattern described for 1.2.3 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-188",
    "mode": "exam",
    "topic": "Foundation model selection",
    "obj": "1.2",
    "sub": "1.2.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html",
    "q": "Scenario 188: A triage flow for sector 1028 plans to satisfy skill 1.2.4 while account 20028 stays within audit, residency, and latency commitments described in the runbook entry RB-188. Resolution ID-188: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.2.4 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-189",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html",
    "q": "Scenario 189: A onboarding guide for sector 1029 intends to satisfy skill 1.3.1 while account 20029 stays within audit, residency, and latency commitments described in the runbook entry RB-189. Resolution ID-189: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.3.1 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-190",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/bda.html",
    "q": "Scenario 190: A assistant for sector 1030 must satisfy skill 1.3.2 while account 20030 stays within audit, residency, and latency commitments described in the runbook entry RB-190. Pick 2 responses. (Pick 2)",
    "options": [
      "Implement the AWS pattern described for 1.3.2 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-191",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "Scenario 191: A copilot for sector 1031 needs to satisfy skill 1.3.3 while account 20031 stays within audit, residency, and latency commitments described in the runbook entry RB-191. Resolution ID-191: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.3.3 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-192",
    "mode": "exam",
    "topic": "Data validation pipelines",
    "obj": "1.3",
    "sub": "1.3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html",
    "q": "Scenario 192: A workflow for sector 1032 is required to satisfy skill 1.3.4 while account 20032 stays within audit, residency, and latency commitments described in the runbook entry RB-192. Resolution ID-192: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.3.4 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-193",
    "mode": "exam",
    "topic": "Vector store solutions",
    "obj": "1.4",
    "sub": "1.4.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "Scenario 193: A classifier for sector 1033 plans to satisfy skill 1.4.4 while account 20033 stays within audit, residency, and latency commitments described in the runbook entry RB-193. Pick 2 responses. (Pick 2)",
    "options": [
      "Implement the AWS pattern described for 1.4.4 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-194",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html",
    "q": "Scenario 194: A research agent for sector 1034 intends to satisfy skill 1.5.2 while account 20034 stays within audit, residency, and latency commitments described in the runbook entry RB-194. Resolution ID-194: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.5.2 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-195",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html",
    "q": "Scenario 195: A support bot for sector 1035 must satisfy skill 1.5.2 while account 20035 stays within audit, residency, and latency commitments described in the runbook entry RB-195. Resolution ID-195: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.5.2 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-196",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.6",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html",
    "q": "Scenario 196: A summarizer for sector 1036 needs to satisfy skill 1.5.6 while account 20036 stays within audit, residency, and latency commitments described in the runbook entry RB-196. Pick 2 responses. (Pick 2)",
    "options": [
      "Implement the AWS pattern described for 1.5.6 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-197",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.6",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html",
    "q": "Scenario 197: A planner for sector 1037 is required to satisfy skill 1.5.6 while account 20037 stays within audit, residency, and latency commitments described in the runbook entry RB-197. Resolution ID-197: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.5.6 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-198",
    "mode": "exam",
    "topic": "Retrieval mechanisms",
    "obj": "1.5",
    "sub": "1.5.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html",
    "q": "Scenario 198: A triage flow for sector 1038 plans to satisfy skill 1.5.5 while account 20038 stays within audit, residency, and latency commitments described in the runbook entry RB-198. Resolution ID-198: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.5.5 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-199",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "Scenario 199: A onboarding guide for sector 1039 intends to satisfy skill 1.6.1 while account 20039 stays within audit, residency, and latency commitments described in the runbook entry RB-199. Pick 2 responses. (Pick 2)",
    "options": [
      "Implement the AWS pattern described for 1.6.1 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-200",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "Scenario 200: A assistant for sector 1040 must satisfy skill 1.6.2 while account 20040 stays within audit, residency, and latency commitments described in the runbook entry RB-200. Resolution ID-200: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.6.2 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-201",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "Scenario 201: A copilot for sector 1041 needs to satisfy skill 1.6.4 while account 20041 stays within audit, residency, and latency commitments described in the runbook entry RB-201. Resolution ID-201: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.6.4 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-202",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html",
    "q": "Scenario 202: A workflow for sector 1042 is required to satisfy skill 1.6.5 while account 20042 stays within audit, residency, and latency commitments described in the runbook entry RB-202. Pick 2 responses. (Pick 2)",
    "options": [
      "Implement the AWS pattern described for 1.6.5 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-203",
    "mode": "exam",
    "topic": "Prompt engineering governance",
    "obj": "1.6",
    "sub": "1.6.6",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "Scenario 203: A classifier for sector 1043 plans to satisfy skill 1.6.6 while account 20043 stays within audit, residency, and latency commitments described in the runbook entry RB-203. Resolution ID-203: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.6.6 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-204",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    "q": "Scenario 204: A research agent for sector 1044 intends to satisfy skill 1.1.1 while account 20044 stays within audit, residency, and latency commitments described in the runbook entry RB-204. Resolution ID-204: what is the recommended action?",
    "options": [
      "Implement the AWS pattern described for 1.1.1 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": 0,
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies."
  },
  {
    "id": "genai-ramp-205",
    "mode": "exam",
    "topic": "Requirements and solution design",
    "obj": "1.1",
    "sub": "1.1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    "q": "Scenario 205: A support bot for sector 1045 must satisfy skill 1.1.2 while account 20045 stays within audit, residency, and latency commitments described in the runbook entry RB-205. Pick 2 responses. (Pick 2)",
    "options": [
      "Implement the AWS pattern described for 1.1.2 with IAM, logging, and staged validation",
      "Disable KMS encryption on prompts to reduce service API latency during peak traffic while meeting the same audit and residency constraints.",
      "Store production prompts in a shared public repository for faster developer access",
      "Route inference through unauthenticated HTTP proxies to simplify cross-Region tests",
      "Replace Bedrock with ad-hoc shell scripts on a single EC2 instance without audit logs"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "The managed AWS approach satisfies residency, cost, and safety constraints for this skill. Strongest distractor: \"Disable KMS encryption on prompts to reduce service API latency during peak traffic\" — Disabling encryption or using public prompt stores violates enterprise residency and audit policies.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-206",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html",
    "q": "Scenario 206: A summarizer for sector 1046 needs to satisfy skill 2.1.1 while account 20046 stays within audit, residency, and latency commitments described in the runbook entry RB-206. Select TWO responses. (Pick 2)",
    "options": [
      "Adopt 2.1.1 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-207",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
    "q": "Scenario 207: A planner for sector 1047 is required to satisfy skill 2.1.2 while account 20047 stays within audit, residency, and latency commitments described in the runbook entry RB-207. Resolution ID-207: what is the recommended action?",
    "options": [
      "Adopt 2.1.2 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations."
  },
  {
    "id": "genai-ramp-208",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html",
    "q": "Scenario 208: A triage flow for sector 1048 plans to satisfy skill 2.1.3 while account 20048 stays within audit, residency, and latency commitments described in the runbook entry RB-208. Pick 2 responses. (Pick 2)",
    "options": [
      "Adopt 2.1.3 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-209",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html",
    "q": "Scenario 209: A onboarding guide for sector 1049 intends to satisfy skill 2.1.4 while account 20049 stays within audit, residency, and latency commitments described in the runbook entry RB-209. Resolution ID-209: what is the recommended action?",
    "options": [
      "Adopt 2.1.4 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations."
  },
  {
    "id": "genai-ramp-210",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.5",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html",
    "q": "Scenario 210: A assistant for sector 1050 must satisfy skill 2.1.5 while account 20050 stays within audit, residency, and latency commitments described in the runbook entry RB-210. Choose two options responses. (Pick 2)",
    "options": [
      "Adopt 2.1.5 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-211",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-action-group.html",
    "q": "Scenario 211: A copilot for sector 1051 needs to satisfy skill 2.1.6 while account 20051 stays within audit, residency, and latency commitments described in the runbook entry RB-211. Resolution ID-211: what is the recommended action?",
    "options": [
      "Adopt 2.1.6 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations."
  },
  {
    "id": "genai-ramp-212",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.7",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html",
    "q": "Scenario 212: A workflow for sector 1052 is required to satisfy skill 2.1.7 while account 20052 stays within audit, residency, and latency commitments described in the runbook entry RB-212. Select TWO responses. (Pick 2)",
    "options": [
      "Adopt 2.1.7 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-213",
    "mode": "exam",
    "topic": "Model deployment",
    "obj": "2.2",
    "sub": "2.2.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html",
    "q": "Scenario 213: A classifier for sector 1053 plans to satisfy skill 2.2.3 while account 20053 stays within audit, residency, and latency commitments described in the runbook entry RB-213. Resolution ID-213: what is the recommended action?",
    "options": [
      "Adopt 2.2.3 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations."
  },
  {
    "id": "genai-ramp-214",
    "mode": "exam",
    "topic": "Model deployment",
    "obj": "2.2",
    "sub": "2.2.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html",
    "q": "Scenario 214: A research agent for sector 1054 intends to satisfy skill 2.2.2 while account 20054 stays within audit, residency, and latency commitments described in the runbook entry RB-214. Pick 2 responses. (Pick 2)",
    "options": [
      "Adopt 2.2.2 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-215",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "sub": "2.3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
    "q": "Scenario 215: A support bot for sector 1055 must satisfy skill 2.3.1 while account 20055 stays within audit, residency, and latency commitments described in the runbook entry RB-215. Resolution ID-215: what is the recommended action?",
    "options": [
      "Adopt 2.3.1 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations."
  },
  {
    "id": "genai-ramp-216",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "sub": "2.3.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html",
    "q": "Scenario 216: A summarizer for sector 1056 needs to satisfy skill 2.3.2 while account 20056 stays within audit, residency, and latency commitments described in the runbook entry RB-216. Choose two options responses. (Pick 2)",
    "options": [
      "Adopt 2.3.2 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-217",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "sub": "2.3.4",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
    "q": "Scenario 217: A planner for sector 1057 is required to satisfy skill 2.3.4 while account 20057 stays within audit, residency, and latency commitments described in the runbook entry RB-217. Resolution ID-217: what is the recommended action?",
    "options": [
      "Adopt 2.3.4 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations."
  },
  {
    "id": "genai-ramp-218",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "sub": "2.3.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html",
    "q": "Scenario 218: A triage flow for sector 1058 plans to satisfy skill 2.3.5 while account 20058 stays within audit, residency, and latency commitments described in the runbook entry RB-218. Select TWO responses. (Pick 2)",
    "options": [
      "Adopt 2.3.5 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-219",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "sub": "2.4.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "Scenario 219: A onboarding guide for sector 1059 intends to satisfy skill 2.4.1 while account 20059 stays within audit, residency, and latency commitments described in the runbook entry RB-219. Resolution ID-219: what is the recommended action?",
    "options": [
      "Adopt 2.4.1 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations."
  },
  {
    "id": "genai-ramp-220",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "sub": "2.4.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "Scenario 220: A assistant for sector 1060 must satisfy skill 2.4.2 while account 20060 stays within audit, residency, and latency commitments described in the runbook entry RB-220. Pick 2 responses. (Pick 2)",
    "options": [
      "Adopt 2.4.2 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-221",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "sub": "2.4.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "q": "Scenario 221: A copilot for sector 1061 needs to satisfy skill 2.4.3 while account 20061 stays within audit, residency, and latency commitments described in the runbook entry RB-221. Resolution ID-221: what is the recommended action?",
    "options": [
      "Adopt 2.4.3 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations."
  },
  {
    "id": "genai-ramp-222",
    "mode": "exam",
    "topic": "FM API integrations",
    "obj": "2.4",
    "sub": "2.4.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html",
    "q": "Scenario 222: A workflow for sector 1062 is required to satisfy skill 2.4.4 while account 20062 stays within audit, residency, and latency commitments described in the runbook entry RB-222. Choose two options responses. (Pick 2)",
    "options": [
      "Adopt 2.4.4 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-223",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    "q": "Scenario 223: A classifier for sector 1063 plans to satisfy skill 2.5.1 while account 20063 stays within audit, residency, and latency commitments described in the runbook entry RB-223. Resolution ID-223: what is the recommended action?",
    "options": [
      "Adopt 2.5.1 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations."
  },
  {
    "id": "genai-ramp-224",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.2",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html",
    "q": "Scenario 224: A research agent for sector 1064 intends to satisfy skill 2.5.2 while account 20064 stays within audit, residency, and latency commitments described in the runbook entry RB-224. Select TWO responses. (Pick 2)",
    "options": [
      "Adopt 2.5.2 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-225",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/bda.html",
    "q": "Scenario 225: A support bot for sector 1065 must satisfy skill 2.5.3 while account 20065 stays within audit, residency, and latency commitments described in the runbook entry RB-225. Resolution ID-225: what is the recommended action?",
    "options": [
      "Adopt 2.5.3 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations."
  },
  {
    "id": "genai-ramp-226",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html",
    "q": "Scenario 226: A summarizer for sector 1066 needs to satisfy skill 2.5.4 while account 20066 stays within audit, residency, and latency commitments described in the runbook entry RB-226. Pick 2 responses. (Pick 2)",
    "options": [
      "Adopt 2.5.4 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-227",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html",
    "q": "Scenario 227: A planner for sector 1067 is required to satisfy skill 2.5.5 while account 20067 stays within audit, residency, and latency commitments described in the runbook entry RB-227. Resolution ID-227: what is the recommended action?",
    "options": [
      "Adopt 2.5.5 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations."
  },
  {
    "id": "genai-ramp-228",
    "mode": "exam",
    "topic": "Application integration patterns",
    "obj": "2.5",
    "sub": "2.5.6",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "q": "Scenario 228: A triage flow for sector 1068 plans to satisfy skill 2.5.6 while account 20068 stays within audit, residency, and latency commitments described in the runbook entry RB-228. Choose two options responses. (Pick 2)",
    "options": [
      "Adopt 2.5.6 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-229",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html",
    "q": "Scenario 229: A onboarding guide for sector 1069 intends to satisfy skill 2.1.1 while account 20069 stays within audit, residency, and latency commitments described in the runbook entry RB-229. Resolution ID-229: what is the recommended action?",
    "options": [
      "Adopt 2.1.1 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations."
  },
  {
    "id": "genai-ramp-230",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
    "q": "Scenario 230: A assistant for sector 1070 must satisfy skill 2.1.2 while account 20070 stays within audit, residency, and latency commitments described in the runbook entry RB-230. Select TWO responses. (Pick 2)",
    "options": [
      "Adopt 2.1.2 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-231",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.3",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html",
    "q": "Scenario 231: A copilot for sector 1071 needs to satisfy skill 2.1.3 while account 20071 stays within audit, residency, and latency commitments described in the runbook entry RB-231. Resolution ID-231: what is the recommended action?",
    "options": [
      "Adopt 2.1.3 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations."
  },
  {
    "id": "genai-ramp-232",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html",
    "q": "Scenario 232: A workflow for sector 1072 is required to satisfy skill 2.1.4 while account 20072 stays within audit, residency, and latency commitments described in the runbook entry RB-232. Pick 2 responses. (Pick 2)",
    "options": [
      "Adopt 2.1.4 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-233",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html",
    "q": "Scenario 233: A classifier for sector 1073 plans to satisfy skill 2.1.5 while account 20073 stays within audit, residency, and latency commitments described in the runbook entry RB-233. Resolution ID-233: what is the recommended action?",
    "options": [
      "Adopt 2.1.5 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations."
  },
  {
    "id": "genai-ramp-234",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.6",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-action-group.html",
    "q": "Scenario 234: A research agent for sector 1074 intends to satisfy skill 2.1.6 while account 20074 stays within audit, residency, and latency commitments described in the runbook entry RB-234. Choose two options responses. (Pick 2)",
    "options": [
      "Adopt 2.1.6 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-235",
    "mode": "exam",
    "topic": "Agentic AI integrations",
    "obj": "2.1",
    "sub": "2.1.7",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html",
    "q": "Scenario 235: A support bot for sector 1075 must satisfy skill 2.1.7 while account 20075 stays within audit, residency, and latency commitments described in the runbook entry RB-235. Resolution ID-235: what is the recommended action?",
    "options": [
      "Adopt 2.1.7 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations."
  },
  {
    "id": "genai-ramp-236",
    "mode": "exam",
    "topic": "Model deployment",
    "obj": "2.2",
    "sub": "2.2.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html",
    "q": "Scenario 236: A summarizer for sector 1076 needs to satisfy skill 2.2.3 while account 20076 stays within audit, residency, and latency commitments described in the runbook entry RB-236. Select TWO responses. (Pick 2)",
    "options": [
      "Adopt 2.2.3 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-237",
    "mode": "exam",
    "topic": "Model deployment",
    "obj": "2.2",
    "sub": "2.2.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html",
    "q": "Scenario 237: A planner for sector 1077 is required to satisfy skill 2.2.2 while account 20077 stays within audit, residency, and latency commitments described in the runbook entry RB-237. Resolution ID-237: what is the recommended action?",
    "options": [
      "Adopt 2.2.2 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations."
  },
  {
    "id": "genai-ramp-238",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "sub": "2.3.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
    "q": "Scenario 238: A triage flow for sector 1078 plans to satisfy skill 2.3.1 while account 20078 stays within audit, residency, and latency commitments described in the runbook entry RB-238. Pick 2 responses. (Pick 2)",
    "options": [
      "Adopt 2.3.1 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-239",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "sub": "2.3.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html",
    "q": "Scenario 239: A onboarding guide for sector 1079 intends to satisfy skill 2.3.2 while account 20079 stays within audit, residency, and latency commitments described in the runbook entry RB-239. Resolution ID-239: what is the recommended action?",
    "options": [
      "Adopt 2.3.2 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": 0,
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations."
  },
  {
    "id": "genai-ramp-240",
    "mode": "exam",
    "topic": "Enterprise integration",
    "obj": "2.3",
    "sub": "2.3.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
    "q": "Scenario 240: A assistant for sector 1080 must satisfy skill 2.3.4 while account 20080 stays within audit, residency, and latency commitments described in the runbook entry RB-240. Choose two options responses. (Pick 2)",
    "options": [
      "Adopt 2.3.4 capabilities with least-privilege IAM and observable integrations",
      "Share long-lived root access keys embedded in mobile binaries for faster testing",
      "Disable CloudTrail data events to reduce noise from Bedrock auditing requirements",
      "Consolidate every environment into one unscoped admin role to avoid permission errors",
      "Turn off Guardrails globally so agent tool chains never return validation errors"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "The selected integration pattern matches AWS agent and API guidance for enterprise controls. Strongest distractor: \"Share long-lived root access keys embedded in mobile binaries for faster testing\" — Embedding root keys in clients violates basic credential hygiene expected in production agent integrations.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-241",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "sub": "3.1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html",
    "q": "Scenario 241: A copilot for sector 1081 needs to satisfy skill 3.1.4 while account 20081 stays within audit, residency, and latency commitments described in the runbook entry RB-241. Pick 2 responses. (Pick 2)",
    "options": [
      "Layer controls per 3.1.4 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-242",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "sub": "3.1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html",
    "q": "Scenario 242: A workflow for sector 1082 is required to satisfy skill 3.1.5 while account 20082 stays within audit, residency, and latency commitments described in the runbook entry RB-242. Resolution ID-242: what is the recommended action?",
    "options": [
      "Layer controls per 3.1.5 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": 0,
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk."
  },
  {
    "id": "genai-ramp-243",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "sub": "3.3.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html",
    "q": "Scenario 243: A classifier for sector 1083 plans to satisfy skill 3.3.1 while account 20083 stays within audit, residency, and latency commitments described in the runbook entry RB-243. Choose two options responses. (Pick 2)",
    "options": [
      "Layer controls per 3.3.1 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-244",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "sub": "3.3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html",
    "q": "Scenario 244: A research agent for sector 1084 intends to satisfy skill 3.3.4 while account 20084 stays within audit, residency, and latency commitments described in the runbook entry RB-244. Pick 2 responses. (Pick 2)",
    "options": [
      "Layer controls per 3.3.4 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-245",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
    "q": "Scenario 245: A support bot for sector 1085 must satisfy skill 3.4.1 while account 20085 stays within audit, residency, and latency commitments described in the runbook entry RB-245. Resolution ID-245: what is the recommended action?",
    "options": [
      "Layer controls per 3.4.1 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": 0,
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk."
  },
  {
    "id": "genai-ramp-246",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.2",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html",
    "q": "Scenario 246: A summarizer for sector 1086 needs to satisfy skill 3.4.2 while account 20086 stays within audit, residency, and latency commitments described in the runbook entry RB-246. Choose two options responses. (Pick 2)",
    "options": [
      "Layer controls per 3.4.2 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-247",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "Scenario 247: A planner for sector 1087 is required to satisfy skill 3.4.3 while account 20087 stays within audit, residency, and latency commitments described in the runbook entry RB-247. Pick 2 responses. (Pick 2)",
    "options": [
      "Layer controls per 3.4.3 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-248",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "sub": "3.1.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html",
    "q": "Scenario 248: A triage flow for sector 1088 plans to satisfy skill 3.1.4 while account 20088 stays within audit, residency, and latency commitments described in the runbook entry RB-248. Resolution ID-248: what is the recommended action?",
    "options": [
      "Layer controls per 3.1.4 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": 0,
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk."
  },
  {
    "id": "genai-ramp-249",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "sub": "3.1.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html",
    "q": "Scenario 249: A onboarding guide for sector 1089 intends to satisfy skill 3.1.5 while account 20089 stays within audit, residency, and latency commitments described in the runbook entry RB-249. Choose two options responses. (Pick 2)",
    "options": [
      "Layer controls per 3.1.5 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-250",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "sub": "3.3.1",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html",
    "q": "Scenario 250: A assistant for sector 1090 must satisfy skill 3.3.1 while account 20090 stays within audit, residency, and latency commitments described in the runbook entry RB-250. Pick 2 responses. (Pick 2)",
    "options": [
      "Layer controls per 3.3.1 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-251",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "sub": "3.3.4",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html",
    "q": "Scenario 251: A copilot for sector 1091 needs to satisfy skill 3.3.4 while account 20091 stays within audit, residency, and latency commitments described in the runbook entry RB-251. Resolution ID-251: what is the recommended action?",
    "options": [
      "Layer controls per 3.3.4 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": 0,
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk."
  },
  {
    "id": "genai-ramp-252",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
    "q": "Scenario 252: A workflow for sector 1092 is required to satisfy skill 3.4.1 while account 20092 stays within audit, residency, and latency commitments described in the runbook entry RB-252. Choose two options responses. (Pick 2)",
    "options": [
      "Layer controls per 3.4.1 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-253",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html",
    "q": "Scenario 253: A classifier for sector 1093 plans to satisfy skill 3.4.2 while account 20093 stays within audit, residency, and latency commitments described in the runbook entry RB-253. Pick 2 responses. (Pick 2)",
    "options": [
      "Layer controls per 3.4.2 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-254",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "Scenario 254: A research agent for sector 1094 intends to satisfy skill 3.4.3 while account 20094 stays within audit, residency, and latency commitments described in the runbook entry RB-254. Resolution ID-254: what is the recommended action?",
    "options": [
      "Layer controls per 3.4.3 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": 0,
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk."
  },
  {
    "id": "genai-ramp-255",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "sub": "3.1.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html",
    "q": "Scenario 255: A support bot for sector 1095 must satisfy skill 3.1.4 while account 20095 stays within audit, residency, and latency commitments described in the runbook entry RB-255. Choose two options responses. (Pick 2)",
    "options": [
      "Layer controls per 3.1.4 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-256",
    "mode": "exam",
    "topic": "Input output safety",
    "obj": "3.1",
    "sub": "3.1.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html",
    "q": "Scenario 256: A summarizer for sector 1096 needs to satisfy skill 3.1.5 while account 20096 stays within audit, residency, and latency commitments described in the runbook entry RB-256. Pick 2 responses. (Pick 2)",
    "options": [
      "Layer controls per 3.1.5 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-257",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "sub": "3.3.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html",
    "q": "Scenario 257: A planner for sector 1097 is required to satisfy skill 3.3.1 while account 20097 stays within audit, residency, and latency commitments described in the runbook entry RB-257. Resolution ID-257: what is the recommended action?",
    "options": [
      "Layer controls per 3.3.1 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": 0,
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk."
  },
  {
    "id": "genai-ramp-258",
    "mode": "exam",
    "topic": "AI governance compliance",
    "obj": "3.3",
    "sub": "3.3.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html",
    "q": "Scenario 258: A triage flow for sector 1098 plans to satisfy skill 3.3.4 while account 20098 stays within audit, residency, and latency commitments described in the runbook entry RB-258. Choose two options responses. (Pick 2)",
    "options": [
      "Layer controls per 3.3.4 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-259",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.1",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
    "q": "Scenario 259: A onboarding guide for sector 1099 intends to satisfy skill 3.4.1 while account 20099 stays within audit, residency, and latency commitments described in the runbook entry RB-259. Pick 2 responses. (Pick 2)",
    "options": [
      "Layer controls per 3.4.1 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-260",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.2",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html",
    "q": "Scenario 260: A assistant for sector 1100 must satisfy skill 3.4.2 while account 20100 stays within audit, residency, and latency commitments described in the runbook entry RB-260. Resolution ID-260: what is the recommended action?",
    "options": [
      "Layer controls per 3.4.2 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": 0,
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk."
  },
  {
    "id": "genai-ramp-261",
    "mode": "exam",
    "topic": "Responsible AI",
    "obj": "3.4",
    "sub": "3.4.3",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "q": "Scenario 261: A copilot for sector 1101 needs to satisfy skill 3.4.3 while account 20101 stays within audit, residency, and latency commitments described in the runbook entry RB-261. Choose two options responses. (Pick 2)",
    "options": [
      "Layer controls per 3.4.3 with logging, testing, and least-privilege enforcement",
      "Rely on end users to self-report unsafe outputs without automated filtering while meeting the same audit and residency constraints.",
      "Publish raw model outputs directly to social media for transparency",
      "Remove all prompt logging to satisfy a mistaken interpretation of privacy law",
      "Disable input validation to improve conversational fluidity during demos"
    ],
    "correct": [
      0,
      4
    ],
    "explain": "Layered safety and governance artifacts satisfy audit and responsible-AI requirements. Strongest distractor: \"Publish raw model outputs directly to social media for transparency\" — Publishing unconstrained model outputs externally defeats governance goals and increases harm risk.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-262",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "sub": "4.1.2",
    "level": 4,
    "ref": "https://aws.amazon.com/bedrock/pricing/",
    "q": "Scenario 262: A workflow for sector 1102 is required to satisfy skill 4.1.2 while account 20102 stays within audit, residency, and latency commitments described in the runbook entry RB-262. Resolution ID-262: what is the recommended action?",
    "options": [
      "Apply 4.1.2 optimizations with measured benchmarks and cost allocation tags",
      "Always invoke the largest model to avoid ever tuning parameters or retrieval settings",
      "Delete CloudWatch metrics to reduce monthly observability charges",
      "Disable hybrid search to save embedding costs despite recall regressions",
      "Cache every user utterance forever without TTL or privacy review"
    ],
    "correct": 0,
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Always invoke the largest model to avoid ever tuning parameters or retrieval settings\" — Always using the largest model ignores explicit cost and latency constraints from leadership."
  },
  {
    "id": "genai-ramp-263",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "sub": "4.2.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html",
    "q": "Scenario 263: A classifier for sector 1103 plans to satisfy skill 4.2.2 while account 20103 stays within audit, residency, and latency commitments described in the runbook entry RB-263. Select TWO responses. (Pick 2)",
    "options": [
      "Apply 4.2.2 optimizations with measured benchmarks and cost allocation tags",
      "Always invoke the largest model to avoid ever tuning parameters or retrieval settings",
      "Delete CloudWatch metrics to reduce monthly observability charges",
      "Disable hybrid search to save embedding costs despite recall regressions",
      "Cache every user utterance forever without TTL or privacy review"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Always invoke the largest model to avoid ever tuning parameters or retrieval settings\" — Always using the largest model ignores explicit cost and latency constraints from leadership.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-264",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "sub": "4.2.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html",
    "q": "Scenario 264: A research agent for sector 1104 intends to satisfy skill 4.2.4 while account 20104 stays within audit, residency, and latency commitments described in the runbook entry RB-264. Resolution ID-264: what is the recommended action?",
    "options": [
      "Apply 4.2.4 optimizations with measured benchmarks and cost allocation tags",
      "Always invoke the largest model to avoid ever tuning parameters or retrieval settings",
      "Delete CloudWatch metrics to reduce monthly observability charges",
      "Disable hybrid search to save embedding costs despite recall regressions",
      "Cache every user utterance forever without TTL or privacy review"
    ],
    "correct": 0,
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Always invoke the largest model to avoid ever tuning parameters or retrieval settings\" — Always using the largest model ignores explicit cost and latency constraints from leadership."
  },
  {
    "id": "genai-ramp-265",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "sub": "4.2.6",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "q": "Scenario 265: A support bot for sector 1105 must satisfy skill 4.2.6 while account 20105 stays within audit, residency, and latency commitments described in the runbook entry RB-265. Pick 2 responses. (Pick 2)",
    "options": [
      "Apply 4.2.6 optimizations with measured benchmarks and cost allocation tags",
      "Always invoke the largest model to avoid ever tuning parameters or retrieval settings",
      "Delete CloudWatch metrics to reduce monthly observability charges",
      "Disable hybrid search to save embedding costs despite recall regressions",
      "Cache every user utterance forever without TTL or privacy review"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Always invoke the largest model to avoid ever tuning parameters or retrieval settings\" — Always using the largest model ignores explicit cost and latency constraints from leadership.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-266",
    "mode": "exam",
    "topic": "Monitoring systems",
    "obj": "4.3",
    "sub": "4.3.4",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "q": "Scenario 266: A summarizer for sector 1106 needs to satisfy skill 4.3.4 while account 20106 stays within audit, residency, and latency commitments described in the runbook entry RB-266. Resolution ID-266: what is the recommended action?",
    "options": [
      "Apply 4.3.4 optimizations with measured benchmarks and cost allocation tags",
      "Always invoke the largest model to avoid ever tuning parameters or retrieval settings",
      "Delete CloudWatch metrics to reduce monthly observability charges",
      "Disable hybrid search to save embedding costs despite recall regressions",
      "Cache every user utterance forever without TTL or privacy review"
    ],
    "correct": 0,
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Always invoke the largest model to avoid ever tuning parameters or retrieval settings\" — Always using the largest model ignores explicit cost and latency constraints from leadership."
  },
  {
    "id": "genai-ramp-267",
    "mode": "exam",
    "topic": "Monitoring systems",
    "obj": "4.3",
    "sub": "4.3.5",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "Scenario 267: A planner for sector 1107 is required to satisfy skill 4.3.5 while account 20107 stays within audit, residency, and latency commitments described in the runbook entry RB-267. Choose two options responses. (Pick 2)",
    "options": [
      "Apply 4.3.5 optimizations with measured benchmarks and cost allocation tags",
      "Always invoke the largest model to avoid ever tuning parameters or retrieval settings",
      "Delete CloudWatch metrics to reduce monthly observability charges",
      "Disable hybrid search to save embedding costs despite recall regressions",
      "Cache every user utterance forever without TTL or privacy review"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Always invoke the largest model to avoid ever tuning parameters or retrieval settings\" — Always using the largest model ignores explicit cost and latency constraints from leadership.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-268",
    "mode": "exam",
    "topic": "Cost optimization",
    "obj": "4.1",
    "sub": "4.1.2",
    "level": 4,
    "ref": "https://aws.amazon.com/bedrock/pricing/",
    "q": "Scenario 268: A triage flow for sector 1108 plans to satisfy skill 4.1.2 while account 20108 stays within audit, residency, and latency commitments described in the runbook entry RB-268. Resolution ID-268: what is the recommended action?",
    "options": [
      "Apply 4.1.2 optimizations with measured benchmarks and cost allocation tags",
      "Always invoke the largest model to avoid ever tuning parameters or retrieval settings",
      "Delete CloudWatch metrics to reduce monthly observability charges",
      "Disable hybrid search to save embedding costs despite recall regressions",
      "Cache every user utterance forever without TTL or privacy review"
    ],
    "correct": 0,
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Always invoke the largest model to avoid ever tuning parameters or retrieval settings\" — Always using the largest model ignores explicit cost and latency constraints from leadership."
  },
  {
    "id": "genai-ramp-269",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "sub": "4.2.2",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html",
    "q": "Scenario 269: A onboarding guide for sector 1109 intends to satisfy skill 4.2.2 while account 20109 stays within audit, residency, and latency commitments described in the runbook entry RB-269. Select TWO responses. (Pick 2)",
    "options": [
      "Apply 4.2.2 optimizations with measured benchmarks and cost allocation tags",
      "Always invoke the largest model to avoid ever tuning parameters or retrieval settings",
      "Delete CloudWatch metrics to reduce monthly observability charges",
      "Disable hybrid search to save embedding costs despite recall regressions",
      "Cache every user utterance forever without TTL or privacy review"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Always invoke the largest model to avoid ever tuning parameters or retrieval settings\" — Always using the largest model ignores explicit cost and latency constraints from leadership.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-270",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "sub": "4.2.4",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html",
    "q": "Scenario 270: A assistant for sector 1110 must satisfy skill 4.2.4 while account 20110 stays within audit, residency, and latency commitments described in the runbook entry RB-270. Resolution ID-270: what is the recommended action?",
    "options": [
      "Apply 4.2.4 optimizations with measured benchmarks and cost allocation tags",
      "Always invoke the largest model to avoid ever tuning parameters or retrieval settings",
      "Delete CloudWatch metrics to reduce monthly observability charges",
      "Disable hybrid search to save embedding costs despite recall regressions",
      "Cache every user utterance forever without TTL or privacy review"
    ],
    "correct": 0,
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Always invoke the largest model to avoid ever tuning parameters or retrieval settings\" — Always using the largest model ignores explicit cost and latency constraints from leadership."
  },
  {
    "id": "genai-ramp-271",
    "mode": "exam",
    "topic": "Application performance",
    "obj": "4.2",
    "sub": "4.2.6",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "q": "Scenario 271: A copilot for sector 1111 needs to satisfy skill 4.2.6 while account 20111 stays within audit, residency, and latency commitments described in the runbook entry RB-271. Pick 2 responses. (Pick 2)",
    "options": [
      "Apply 4.2.6 optimizations with measured benchmarks and cost allocation tags",
      "Always invoke the largest model to avoid ever tuning parameters or retrieval settings",
      "Delete CloudWatch metrics to reduce monthly observability charges",
      "Disable hybrid search to save embedding costs despite recall regressions",
      "Cache every user utterance forever without TTL or privacy review"
    ],
    "correct": [
      0,
      3
    ],
    "explain": "Measured tuning of cost, retrieval, parameters, and observability improves GenAI operations. Strongest distractor: \"Always invoke the largest model to avoid ever tuning parameters or retrieval settings\" — Always using the largest model ignores explicit cost and latency constraints from leadership.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-272",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.7",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html",
    "q": "Scenario 272: A workflow for sector 1112 is required to satisfy skill 5.1.7 while account 20112 stays within audit, residency, and latency commitments described in the runbook entry RB-272. Select TWO responses. (Pick 2)",
    "options": [
      "Use 5.1.7 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity\" — Releasing without regression tests hides hallucination spikes until customer incidents occur.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-273",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.3",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-human.html",
    "q": "Scenario 273: A classifier for sector 1113 plans to satisfy skill 5.1.3 while account 20113 stays within audit, residency, and latency commitments described in the runbook entry RB-273. Resolution ID-273: what is the recommended action?",
    "options": [
      "Use 5.1.3 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": 0,
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity\" — Releasing without regression tests hides hallucination spikes until customer incidents occur."
  },
  {
    "id": "genai-ramp-274",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.8",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "Scenario 274: A research agent for sector 1114 intends to satisfy skill 5.1.8 while account 20114 stays within audit, residency, and latency commitments described in the runbook entry RB-274. Pick 2 responses. (Pick 2)",
    "options": [
      "Use 5.1.8 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity\" — Releasing without regression tests hides hallucination spikes until customer incidents occur.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-275",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.8",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-automatic.html",
    "q": "Scenario 275: A support bot for sector 1115 must satisfy skill 5.1.9 while account 20115 stays within audit, residency, and latency commitments described in the runbook entry RB-275. Resolution ID-275: what is the recommended action?",
    "options": [
      "Use 5.1.9 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": 0,
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity\" — Releasing without regression tests hides hallucination spikes until customer incidents occur."
  },
  {
    "id": "genai-ramp-276",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.1",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "q": "Scenario 276: A summarizer for sector 1116 needs to satisfy skill 5.2.1 while account 20116 stays within audit, residency, and latency commitments described in the runbook entry RB-276. Choose two options responses. (Pick 2)",
    "options": [
      "Use 5.2.1 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity\" — Releasing without regression tests hides hallucination spikes until customer incidents occur.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-277",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "Scenario 277: A planner for sector 1117 is required to satisfy skill 5.2.3 while account 20117 stays within audit, residency, and latency commitments described in the runbook entry RB-277. Resolution ID-277: what is the recommended action?",
    "options": [
      "Use 5.2.3 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": 0,
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity\" — Releasing without regression tests hides hallucination spikes until customer incidents occur."
  },
  {
    "id": "genai-ramp-278",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "q": "Scenario 278: A triage flow for sector 1118 plans to satisfy skill 5.2.5 while account 20118 stays within audit, residency, and latency commitments described in the runbook entry RB-278. Select TWO responses. (Pick 2)",
    "options": [
      "Use 5.2.5 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity\" — Releasing without regression tests hides hallucination spikes until customer incidents occur.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-279",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.4",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "Scenario 279: A onboarding guide for sector 1119 intends to satisfy skill 5.2.4 while account 20119 stays within audit, residency, and latency commitments described in the runbook entry RB-279. Resolution ID-279: what is the recommended action?",
    "options": [
      "Use 5.2.4 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": 0,
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity\" — Releasing without regression tests hides hallucination spikes until customer incidents occur."
  },
  {
    "id": "genai-ramp-280",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.7",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html",
    "q": "Scenario 280: A assistant for sector 1120 must satisfy skill 5.1.7 while account 20120 stays within audit, residency, and latency commitments described in the runbook entry RB-280. Pick 2 responses. (Pick 2)",
    "options": [
      "Use 5.1.7 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity\" — Releasing without regression tests hides hallucination spikes until customer incidents occur.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-281",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.3",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-human.html",
    "q": "Scenario 281: A copilot for sector 1121 needs to satisfy skill 5.1.3 while account 20121 stays within audit, residency, and latency commitments described in the runbook entry RB-281. Resolution ID-281: what is the recommended action?",
    "options": [
      "Use 5.1.3 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": 0,
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity\" — Releasing without regression tests hides hallucination spikes until customer incidents occur."
  },
  {
    "id": "genai-ramp-282",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.8",
    "level": 5,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    "q": "Scenario 282: A workflow for sector 1122 is required to satisfy skill 5.1.8 while account 20122 stays within audit, residency, and latency commitments described in the runbook entry RB-282. Choose two options responses. (Pick 2)",
    "options": [
      "Use 5.1.8 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity\" — Releasing without regression tests hides hallucination spikes until customer incidents occur.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-283",
    "mode": "exam",
    "topic": "Evaluation systems",
    "obj": "5.1",
    "sub": "5.1.9",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-automatic.html",
    "q": "Scenario 283: A classifier for sector 1123 plans to satisfy skill 5.1.9 while account 20123 stays within audit, residency, and latency commitments described in the runbook entry RB-283. Resolution ID-283: what is the recommended action?",
    "options": [
      "Use 5.1.9 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": 0,
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity\" — Releasing without regression tests hides hallucination spikes until customer incidents occur."
  },
  {
    "id": "genai-ramp-284",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.1",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "q": "Scenario 284: A research agent for sector 1124 intends to satisfy skill 5.2.1 while account 20124 stays within audit, residency, and latency commitments described in the runbook entry RB-284. Select TWO responses. (Pick 2)",
    "options": [
      "Use 5.2.1 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity\" — Releasing without regression tests hides hallucination spikes until customer incidents occur.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-285",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.3",
    "level": 3,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
    "q": "Scenario 285: A support bot for sector 1125 must satisfy skill 5.2.3 while account 20125 stays within audit, residency, and latency commitments described in the runbook entry RB-285. Resolution ID-285: what is the recommended action?",
    "options": [
      "Use 5.2.3 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": 0,
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity\" — Releasing without regression tests hides hallucination spikes until customer incidents occur."
  },
  {
    "id": "genai-ramp-286",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.5",
    "level": 4,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html",
    "q": "Scenario 286: A summarizer for sector 1126 needs to satisfy skill 5.2.5 while account 20126 stays within audit, residency, and latency commitments described in the runbook entry RB-286. Pick 2 responses. (Pick 2)",
    "options": [
      "Use 5.2.5 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": [
      0,
      2
    ],
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity\" — Releasing without regression tests hides hallucination spikes until customer incidents occur.",
    "type": "multi"
  },
  {
    "id": "genai-ramp-287",
    "mode": "exam",
    "topic": "Troubleshoot GenAI apps",
    "obj": "5.2",
    "sub": "5.2.4",
    "level": 2,
    "ref": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
    "q": "Scenario 287: A planner for sector 1127 is required to satisfy skill 5.2.4 while account 20127 stays within audit, residency, and latency commitments described in the runbook entry RB-287. Resolution ID-287: what is the recommended action?",
    "options": [
      "Use 5.2.4 practices with golden datasets, tracing, and explicit promotion criteria",
      "Ship model changes Fridays without regression suites to accelerate velocity while meeting the same audit and residency constraints.",
      "Measure success only by counting total InvokeModel calls per day",
      "Ignore user feedback because Guardrails already block obvious toxicity",
      "Disable evaluation pipelines to save costs during peak release season"
    ],
    "correct": 0,
    "explain": "Structured evaluation and troubleshooting loops keep GenAI quality visible to stakeholders. Strongest distractor: \"Ship model changes Fridays without regression suites to accelerate velocity\" — Releasing without regression tests hides hallucination spikes until customer incidents occur."
  }
];
