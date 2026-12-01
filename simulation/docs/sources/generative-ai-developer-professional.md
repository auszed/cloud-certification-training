# AIP-C01 source review

Read on 2026-12-01. All questions and projects are written from the exam guide and the AWS docs.

## Official sources

- Exam guide AIP-C01 (AWS Certified Generative AI Developer - Professional): https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html
  - 5 domains (31, 26, 20, 12, 11 percent), 20 tasks, 98 numbered skills (28, 25, 15, 16, 14).
  - 75 questions (65 scored, 10 unscored), multiple choice and multiple response, scaled score 100-1,000, pass mark 750.
  - Target candidate: 2 or more years building production applications on AWS or with open-source tools, general AI/ML or data engineering experience, and 1 year of hands-on GenAI work.
  - Out of scope for the candidate: model development and training, advanced ML techniques, data and feature engineering.
- Certification page: https://aws.amazon.com/certification/certified-generative-ai-developer-professional/
  - 180 minutes, 300 USD, English, Japanese, Korean and Simplified Chinese.
- Dates (AWS Training and Certification blog, "AWS expands AI certification portfolio", edited 2026-03-17, and the March 2026 new offerings post):
  - Beta registration opened 2025-11-18 (85 questions, 205 minutes).
  - Registration for the standard exam opened in March 2026; the refreshed standard exam adds Amazon Bedrock AgentCore.
  - The last day for the beta exam was 2026-03-31.

## Domains

1. Foundation Model Integration, Data Management, and Compliance (31 percent): solution design, FM selection and configuration, data validation and processing, vector stores, retrieval, prompt engineering and governance.
2. Implementation and Integration (26 percent): agentic AI and tools, model deployment, enterprise integration, FM API integration, application patterns and developer tools.
3. AI Safety, Security, and Governance (20 percent): input and output safety, data security and privacy, governance and compliance, responsible AI.
4. Operational Efficiency and Optimization (12 percent): cost and resource efficiency, application performance, monitoring.
5. Testing, Validation, and Troubleshooting (11 percent): evaluation systems, troubleshooting.

## Newer names (checked in the AWS docs)

- Amazon Bedrock Prompt Flows is now Amazon Bedrock Flows.
- AWS Chatbot is now Amazon Q Developer in chat applications.
- The guide says Amazon Quick Sight (the BI feature of Amazon Quick).
- Amazon Bedrock Agents is now Amazon Bedrock Agents Classic (see below).
- X-Ray SDKs are in maintenance mode; instrumentation answers use AWS Distro for OpenTelemetry.

## Service status

- **Never a correct answer:**
  - Amazon Bedrock Agents Classic: no new sign-ups. Agent answers use Amazon Bedrock AgentCore (Runtime, Gateway, Memory, Identity, Observability, Evaluations, Policy) with the Strands Agents SDK. Guide skills that name Bedrock agent tracing (3.4.1) or Bedrock Agent evaluations (5.1.7) are answered with AgentCore Observability and AgentCore Evaluations.
  - Amazon Q Business and Q Business Apps: no longer open to new customers; AWS points to Amazon Quick.
  - Amazon Kendra: no longer open to new customers; use Bedrock Knowledge Bases.
  - Amazon Augmented AI (A2I) and SageMaker Ground Truth: no longer open to new customers. Human review uses Step Functions task tokens with API Gateway, and Bedrock Evaluations human-based jobs.
  - SageMaker Clarify and SageMaker Model Monitor: no longer open to new customers. FM evaluation uses Bedrock Evaluations; bias metrics are computed in a pipeline step and tracked (for example in MLflow).
  - Amazon Comprehend topic modeling, event detection and prompt safety classification: no longer available to new customers. Comprehend PII detection, entity recognition and toxicity detection are fine; prompt attack filtering uses Bedrock Guardrails.
  - AWS App Runner: no longer open to new customers (AWS points to Amazon ECS Express Mode).
  - Amazon Q Developer IDE plugins end support on 2027-04-30; IDE answers prefer Kiro (Q Developer CLI and chat applications are fine).
  - SageMaker Studio Classic: no new onboarding; use the current SageMaker Studio.
- **Available:** Bedrock (Knowledge Bases, Guardrails, Prompt Management, Flows, Evaluations, Data Automation, Cross-Region inference, Provisioned Throughput, prompt caching, batch inference), AgentCore, Titan Text Embeddings, SageMaker AI endpoints, JumpStart, Model Registry, Processing, Data Wrangler, Neo, Unified Studio, Comprehend (PII, entities, toxicity), Macie, Textract, Transcribe, Rekognition, Lex V2, OpenSearch Service (vector search, Neural plugin), Aurora PostgreSQL with pgvector, AppConfig, Amplify.
- Knowledge Bases: AWS now recommends the Bedrock Managed Knowledge Base (Bedrock runs the datastore, embedding and reranking; native connectors for S3, SharePoint, Confluence, Web Crawler, Google Drive, OneDrive and custom). From 2026-09-30, customer-managed knowledge bases can't create new Confluence, SharePoint, Salesforce or Web Crawler connectors; existing ones keep working.
- Bedrock models move through Active, Legacy and EOL states; questions name model families only where the docs list them as Active.

## Tracks for projects

- FMI: Foundation models, data and retrieval (Domain 1)
- INT: Implementation and integration (Domain 2)
- SAFE: AI safety, security and governance (Domain 3)
- OPS: Operational efficiency and monitoring (Domain 4)
- EVAL: Testing, validation and troubleshooting (Domain 5)
