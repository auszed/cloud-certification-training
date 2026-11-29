addQuestions([
 {
  "id": "aif-q-5.1.1-01",
  "skill": "5.1.1",
  "type": "single",
  "question": "Only an application's backend should be able to call Amazon Bedrock models, with no other permissions. What should the team use?",
  "options": [
   "An IAM role with least privilege",
   "The root user's access keys stored in the app code",
   "A public API with no authentication",
   "A shared password written into the prompt"
  ],
  "answer": [
   0
  ],
  "hint": "Least privilege.",
  "explanation": "IAM roles and policies control who can call models; least privilege grants only what is needed.",
  "optionNotes": [
   "Correct: least-privilege IAM.",
   "Wrong: root keys should never be used for apps.",
   "Wrong: public access is unsafe.",
   "Wrong: secrets in prompts can leak."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html"
  ],
  "visual": {
   "use": "ai-security-tools",
   "map": [
    "iam",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.1.1-02",
  "skill": "5.1.1",
  "type": "single",
  "question": "Calls from an application in a VPC to Amazon Bedrock must not travel over the public internet. What fits?",
  "options": [
   "A PrivateLink interface endpoint",
   "A public IP address on every instance in the VPC",
   "Amazon CloudFront",
   "Disabling encryption"
  ],
  "answer": [
   0
  ],
  "hint": "Private connection.",
  "explanation": "An interface VPC endpoint with AWS PrivateLink gives a private connection from the VPC to Bedrock.",
  "optionNotes": [
   "Correct: PrivateLink keeps traffic private.",
   "Wrong: public IPs expose instances.",
   "Wrong: CloudFront is a content network.",
   "Wrong: encryption should stay on."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/usingVPC.html"
  ],
  "visual": {
   "use": "ai-security-tools",
   "map": [
    "privatelink",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.1.1-03",
  "skill": "5.1.1",
  "type": "single",
  "question": "A team must find personal data, such as ID numbers, in training files stored in Amazon S3. Which service fits?",
  "options": [
   "Amazon Macie",
   "Amazon Polly",
   "AWS Budgets",
   "Amazon Translate"
  ],
  "answer": [
   0
  ],
  "hint": "Find sensitive data.",
  "explanation": "Amazon Macie discovers sensitive data such as PII in Amazon S3.",
  "optionNotes": [
   "Correct: Macie finds PII.",
   "Wrong: Polly makes speech.",
   "Wrong: Budgets tracks spend.",
   "Wrong: Translate changes languages."
  ],
  "refs": [
   "https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html"
  ],
  "visual": {
   "use": "ai-security-tools",
   "map": [
    "macie",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.1.1-04",
  "skill": "5.1.1",
  "type": "multi",
  "question": "Agents must call tools on behalf of signed-in users, and refunds over 500 USD must always be blocked. Which TWO AgentCore features fit? (Select TWO.)",
  "options": [
   "AgentCore Identity",
   "Policy in AgentCore",
   "Amazon Polly",
   "AWS Budgets",
   "Amazon CloudFront"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Who the agent is and what it may do.",
  "explanation": "AgentCore Identity manages agent identity and access to tools. Policy in AgentCore enforces deterministic rules on tool calls.",
  "optionNotes": [
   "Correct: identity and access.",
   "Correct: deterministic rules.",
   "Wrong: speech service.",
   "Wrong: cost tracking.",
   "Wrong: content delivery."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity.html",
   "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html"
  ],
  "visual": {
   "use": "ai-security-tools",
   "map": [
    "identity",
    "policy",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.1.2-01",
  "skill": "5.1.2",
  "type": "single",
  "question": "Auditors ask where each training dataset came from and how it was changed before training. What should the team keep?",
  "options": [
   "Data lineage records",
   "A larger context window",
   "A higher temperature",
   "More GPUs"
  ],
  "answer": [
   0
  ],
  "hint": "History of the data.",
  "explanation": "Data lineage records where data came from and how it was transformed.",
  "optionNotes": [
   "Correct: lineage answers the auditors.",
   "Wrong: context size is unrelated.",
   "Wrong: temperature is a setting.",
   "Wrong: hardware is unrelated."
  ],
  "refs": [
   "https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html"
  ],
  "visual": {
   "use": "data-lineage",
   "map": [
    "lineage",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.1.2-02",
  "skill": "5.1.2",
  "type": "single",
  "question": "Teams cannot find which datasets exist or what their columns mean. Which tool gives a searchable inventory of datasets and schemas?",
  "options": [
   "AWS Glue Data Catalog",
   "Amazon Polly",
   "AWS Budgets",
   "Amazon Lex"
  ],
  "answer": [
   0
  ],
  "hint": "A catalog.",
  "explanation": "The AWS Glue Data Catalog stores metadata about datasets and their schemas.",
  "optionNotes": [
   "Correct: a data catalog.",
   "Wrong: Polly makes speech.",
   "Wrong: Budgets tracks spend.",
   "Wrong: Lex builds chatbots."
  ],
  "refs": [
   "https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html"
  ],
  "visual": {
   "use": "data-lineage",
   "map": [
    "catalog",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.1.2-03",
  "skill": "5.1.2",
  "type": "single",
  "question": "Where can a team document a model's training data, intended use and evaluation results for reviewers?",
  "options": [
   "Amazon SageMaker Model Cards",
   "Amazon CloudFront distributions",
   "AWS Budgets",
   "Amazon VPC route tables"
  ],
  "answer": [
   0
  ],
  "hint": "Model documentation.",
  "explanation": "SageMaker Model Cards document key model details for governance and audits.",
  "optionNotes": [
   "Correct: Model Cards.",
   "Wrong: content delivery.",
   "Wrong: cost tracking.",
   "Wrong: networking."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html"
  ],
  "visual": {
   "use": "data-lineage",
   "map": [
    "cards",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.1.2-04",
  "skill": "5.1.2",
  "type": "multi",
  "question": "Which TWO practices support source citation and documenting data origins? (Select TWO.)",
  "options": [
   "Show the source documents behind each RAG answer",
   "Record data origins in a data catalog",
   "Delete source metadata after loading",
   "Train on data from unknown websites",
   "Hide document names from users"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Trace answers and data.",
  "explanation": "Citations and catalogs make sources traceable. The other options remove traceability.",
  "optionNotes": [
   "Correct: citations.",
   "Correct: cataloging.",
   "Wrong: removes traceability.",
   "Wrong: unknown origin.",
   "Wrong: removes traceability."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
   "https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html"
  ],
  "visual": {
   "use": "data-lineage",
   "map": [
    "citation",
    "catalog",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.1.3-01",
  "skill": "5.1.3",
  "type": "single",
  "question": "Before fine-tuning on support chats, a team replaces customer names and phone numbers with placeholders. What is this?",
  "options": [
   "Masking, a privacy technique",
   "Data poisoning of the chat logs",
   "Model distillation",
   "Prompt caching of repeated chats"
  ],
  "answer": [
   0
  ],
  "hint": "Protect personal data.",
  "explanation": "Masking or anonymizing personal data is a privacy-enhancing technique.",
  "optionNotes": [
   "Correct: masking protects privacy.",
   "Wrong: poisoning is an attack.",
   "Wrong: distillation trains a model.",
   "Wrong: caching saves cost."
  ],
  "refs": [
   "https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html"
  ],
  "visual": {
   "use": "secure-data-eng",
   "map": [
    "privacy",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.1.3-02",
  "skill": "5.1.3",
  "type": "single",
  "question": "Only the data science team may read certain tables in a data lake, down to specific columns. Which service helps manage this?",
  "options": [
   "AWS Lake Formation",
   "Amazon Polly",
   "Amazon Translate",
   "AWS Budgets"
  ],
  "answer": [
   0
  ],
  "hint": "Fine-grained data access.",
  "explanation": "AWS Lake Formation manages fine-grained permissions on data lake tables and columns.",
  "optionNotes": [
   "Correct: Lake Formation controls access.",
   "Wrong: Polly makes speech.",
   "Wrong: Translate changes languages.",
   "Wrong: Budgets tracks spend."
  ],
  "refs": [
   "https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html"
  ],
  "visual": {
   "use": "secure-data-eng",
   "map": [
    "access",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.1.3-03",
  "skill": "5.1.3",
  "type": "single",
  "question": "A team checks its training data for missing values, wrong entries and duplicates. Which practice is this?",
  "options": [
   "Assessing data quality",
   "Jailbreaking",
   "Provisioned Throughput",
   "Cross-Region inference routing"
  ],
  "answer": [
   0
  ],
  "hint": "Clean data first.",
  "explanation": "Assessing data quality finds problems before they reach the model.",
  "optionNotes": [
   "Correct: data quality.",
   "Wrong: an attack.",
   "Wrong: a capacity option.",
   "Wrong: a routing option."
  ],
  "refs": [
   "https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html"
  ],
  "visual": {
   "use": "secure-data-eng",
   "map": [
    "quality",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.1.3-04",
  "skill": "5.1.3",
  "type": "multi",
  "question": "Which TWO practices protect the integrity of training data? (Select TWO.)",
  "options": [
   "Use versioning and checksums to detect changes",
   "Limit who can write to the training data",
   "Make the training bucket public",
   "Share root credentials with the team",
   "Turn off encryption"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Prevent and detect tampering.",
  "explanation": "Versioning, checksums and limited write access protect integrity. The other options weaken security.",
  "optionNotes": [
   "Correct: detects changes.",
   "Correct: prevents tampering.",
   "Wrong: exposes data.",
   "Wrong: unsafe practice.",
   "Wrong: weakens protection."
  ],
  "refs": [
   "https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html"
  ],
  "visual": {
   "use": "secure-data-eng",
   "map": [
    "integrity",
    "access",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.1.4-01",
  "skill": "5.1.4",
  "type": "single",
  "question": "A company must keep a record of every prompt and response sent to Amazon Bedrock for audits. What should it turn on?",
  "options": [
   "Model invocation logging",
   "A higher temperature for every request",
   "Prompt caching",
   "Batch inference jobs in Amazon S3"
  ],
  "answer": [
   0
  ],
  "hint": "Log prompts and responses.",
  "explanation": "Model invocation logging collects request and response data; it is off by default.",
  "optionNotes": [
   "Correct: invocation logging.",
   "Wrong: a model setting.",
   "Wrong: a cost feature.",
   "Wrong: an inference option."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html"
  ],
  "visual": {
   "use": "ai-threats",
   "map": [
    "audit",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.1.4-02",
  "skill": "5.1.4",
  "type": "single",
  "question": "A team must find software vulnerabilities in the EC2 instances and container images that run its AI app. Which service fits?",
  "options": [
   "Amazon Inspector",
   "Amazon Translate",
   "AWS Artifact",
   "Amazon Polly"
  ],
  "answer": [
   0
  ],
  "hint": "Vulnerability management.",
  "explanation": "Amazon Inspector scans workloads for software vulnerabilities and network exposure.",
  "optionNotes": [
   "Correct: Inspector scans for vulnerabilities.",
   "Wrong: Translate changes languages.",
   "Wrong: Artifact holds AWS reports.",
   "Wrong: Polly makes speech."
  ],
  "refs": [
   "https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html"
  ],
  "visual": {
   "use": "ai-threats",
   "map": [
    "vuln",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.1.4-03",
  "skill": "5.1.4",
  "type": "single",
  "question": "A RAG assistant once showed one customer's order details to another customer. What prevents this data leakage?",
  "options": [
   "Access-aware retrieval and output filters",
   "Raise the temperature so answers vary more",
   "Use a bigger model",
   "Turn off logging"
  ],
  "answer": [
   0
  ],
  "hint": "Access-aware retrieval.",
  "explanation": "Data leakage is prevented with access control on retrieved data and output filtering.",
  "optionNotes": [
   "Correct: access control and filtering.",
   "Wrong: temperature adds randomness.",
   "Wrong: size does not add access control.",
   "Wrong: logs help investigate leaks."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html",
   "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html"
  ],
  "visual": {
   "use": "ai-threats",
   "map": [
    "leakage",
    null,
    null,
    "audit"
   ]
  }
 },
 {
  "id": "aif-q-5.1.4-04",
  "skill": "5.1.4",
  "type": "multi",
  "question": "Which TWO are good security and privacy practices for an AI application? (Select TWO.)",
  "options": [
   "Encrypt data at rest and in transit",
   "Filter toxic and harmful outputs",
   "Put administrator keys in the system prompt",
   "Turn off all logs",
   "Accept every input without validation"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Protect data and outputs.",
  "explanation": "Encryption protects data, and output filtering stops toxic content. The other options create risk.",
  "optionNotes": [
   "Correct: encryption.",
   "Correct: output filtering.",
   "Wrong: secrets can leak.",
   "Wrong: logs are needed for audits.",
   "Wrong: inputs should be validated."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/data-encryption.html",
   "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html"
  ],
  "visual": {
   "use": "ai-threats",
   "map": [
    null,
    "toxicity",
    null,
    "audit",
    "injection"
   ]
  }
 },
 {
  "id": "aif-q-5.1.5-01",
  "skill": "5.1.5",
  "type": "single",
  "question": "An assistant invents answers about company policy. Which technique gives the model the real policy text to answer from?",
  "options": [
   "RAG grounding",
   "Raising the temperature",
   "A longer maximum output",
   "Model distillation"
  ],
  "answer": [
   0
  ],
  "hint": "Give it the facts.",
  "explanation": "RAG retrieves relevant documents and adds them to the prompt so answers are grounded in them.",
  "optionNotes": [
   "Correct: RAG grounds answers.",
   "Wrong: temperature adds randomness.",
   "Wrong: length does not add facts.",
   "Wrong: distillation makes a smaller model."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/retrieval-augmented-generation/"
  ],
  "visual": {
   "use": "grounding",
   "map": [
    "rag",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.1.5-02",
  "skill": "5.1.5",
  "type": "single",
  "question": "Before showing a quoted price, an app checks it against the product database and blocks answers that do not match. What is this?",
  "options": [
   "Output validation",
   "Prompt caching",
   "Few-shot prompting",
   "Data poisoning"
  ],
  "answer": [
   0
  ],
  "hint": "Check before showing.",
  "explanation": "Output validation checks generated answers against rules or trusted data before users see them.",
  "optionNotes": [
   "Correct: output validation.",
   "Wrong: caching saves cost.",
   "Wrong: a prompt technique.",
   "Wrong: an attack."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html"
  ],
  "visual": {
   "use": "grounding",
   "map": [
    "validate",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.1.5-03",
  "skill": "5.1.5",
  "type": "single",
  "question": "An app sends answers that the system rates as low confidence to a human reviewer. Which method is this?",
  "options": [
   "Confidence scoring",
   "Chunking",
   "Top K sampling",
   "Batch inference"
  ],
  "answer": [
   0
  ],
  "hint": "Flag uncertain answers.",
  "explanation": "Confidence scoring flags uncertain answers for review.",
  "optionNotes": [
   "Correct: confidence scoring.",
   "Wrong: chunking splits documents.",
   "Wrong: a sampling parameter.",
   "Wrong: an inference option."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html"
  ],
  "visual": {
   "use": "grounding",
   "map": [
    "confidence",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.1.5-04",
  "skill": "5.1.5",
  "type": "multi",
  "question": "Which TWO Amazon Bedrock Guardrails features help detect hallucinations? (Select TWO.)",
  "options": [
   "Contextual grounding check",
   "Automated Reasoning checks",
   "Provisioned Throughput",
   "Prompt caching",
   "Cross-Region inference"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Check answers against sources and rules.",
  "explanation": "The contextual grounding check flags ungrounded answers, and Automated Reasoning checks verify answers against policy rules.",
  "optionNotes": [
   "Correct: grounding check.",
   "Correct: rule-based checks.",
   "Wrong: capacity option.",
   "Wrong: cost option.",
   "Wrong: routing option."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html",
   "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-automated-reasoning-checks.html"
  ],
  "visual": {
   "use": "grounding",
   "map": [
    "check",
    "reasoning",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.2.1-01",
  "skill": "5.2.1",
  "type": "single",
  "question": "An auditor asks who called a Bedrock API, when and from where. Which service records this?",
  "options": [
   "AWS CloudTrail",
   "Amazon Polly",
   "AWS Budgets",
   "Amazon Lex"
  ],
  "answer": [
   0
  ],
  "hint": "API activity log.",
  "explanation": "AWS CloudTrail records API calls with the caller, time and source.",
  "optionNotes": [
   "Correct: CloudTrail logs API calls.",
   "Wrong: Polly makes speech.",
   "Wrong: Budgets tracks spend.",
   "Wrong: Lex builds chatbots."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html"
  ],
  "visual": {
   "use": "governance-services",
   "map": [
    "cloudtrail",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.2.1-02",
  "skill": "5.2.1",
  "type": "single",
  "question": "A team must check that every S3 bucket with training data stays encrypted and see when settings change. Which service fits?",
  "options": [
   "AWS Config",
   "Amazon Translate",
   "Amazon Polly",
   "Amazon Lex"
  ],
  "answer": [
   0
  ],
  "hint": "Track settings against rules.",
  "explanation": "AWS Config records resource configurations and evaluates them against rules.",
  "optionNotes": [
   "Correct: Config tracks settings.",
   "Wrong: Translate changes languages.",
   "Wrong: Polly makes speech.",
   "Wrong: Lex builds chatbots."
  ],
  "refs": [
   "https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html"
  ],
  "visual": {
   "use": "governance-services",
   "map": [
    "config",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.2.1-03",
  "skill": "5.2.1",
  "type": "single",
  "question": "Auditors want the AWS SOC and ISO reports for the services the company uses. Where can the team download them?",
  "options": [
   "AWS Artifact",
   "Amazon Inspector",
   "AWS CloudTrail",
   "Amazon Macie"
  ],
  "answer": [
   0
  ],
  "hint": "Compliance reports.",
  "explanation": "AWS Artifact provides on-demand access to AWS security and compliance reports.",
  "optionNotes": [
   "Correct: Artifact has the reports.",
   "Wrong: Inspector scans vulnerabilities.",
   "Wrong: CloudTrail logs API calls.",
   "Wrong: Macie finds PII."
  ],
  "refs": [
   "https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html"
  ],
  "visual": {
   "use": "governance-services",
   "map": [
    "artifact",
    "inspector",
    "cloudtrail",
    null
   ]
  }
 },
 {
  "id": "aif-q-5.2.1-04",
  "skill": "5.2.1",
  "type": "multi",
  "question": "Which TWO AWS services help with governance of AI workloads? (Select TWO.)",
  "options": [
   "Amazon Inspector for vulnerability findings",
   "AWS Trusted Advisor for best-practice checks",
   "Amazon Polly",
   "Amazon Translate",
   "Amazon Lex"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Find risks and gaps.",
  "explanation": "Inspector finds vulnerabilities and Trusted Advisor checks best practices. The others are AI services, not governance tools.",
  "optionNotes": [
   "Correct: governance.",
   "Correct: governance.",
   "Wrong: speech service.",
   "Wrong: translation service.",
   "Wrong: chatbot service."
  ],
  "refs": [
   "https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html",
   "https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html"
  ],
  "visual": {
   "use": "governance-services",
   "map": [
    "inspector",
    "ta",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.2.2-01",
  "skill": "5.2.2",
  "type": "single",
  "question": "Rules require that customer data used by an AI app stays inside the European Union. Which strategy is this?",
  "options": [
   "Data residency",
   "Prompt caching",
   "Fine-tuning",
   "Chunking"
  ],
  "answer": [
   0
  ],
  "hint": "Where data lives.",
  "explanation": "Data residency keeps data in approved locations, for example by choosing EU Regions.",
  "optionNotes": [
   "Correct: residency.",
   "Wrong: a cost feature.",
   "Wrong: a training method.",
   "Wrong: a document step."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/models-regions.html"
  ],
  "visual": {
   "use": "data-governance",
   "map": [
    "residency",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.2.2-02",
  "skill": "5.2.2",
  "type": "single",
  "question": "Policy says prompt logs must be deleted after 90 days. How can the team enforce this for logs in Amazon S3?",
  "options": [
   "An S3 Lifecycle expiration rule",
   "Raise the model temperature",
   "Keep the logs forever in S3 Glacier Deep Archive",
   "Copy the logs to every Region"
  ],
  "answer": [
   0
  ],
  "hint": "Retention by rule.",
  "explanation": "S3 Lifecycle rules can expire objects after a set time, enforcing retention policy.",
  "optionNotes": [
   "Correct: lifecycle rules enforce retention.",
   "Wrong: a model setting.",
   "Wrong: breaks the policy.",
   "Wrong: spreads the data."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html"
  ],
  "visual": {
   "use": "data-governance",
   "map": [
    "retention",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.2.2-03",
  "skill": "5.2.2",
  "type": "single",
  "question": "A team wants to know who accesses training data and how it is used over time. Which strategies fit?",
  "options": [
   "Logging and monitoring",
   "Model distillation",
   "Few-shot prompting",
   "Prompt versioning"
  ],
  "answer": [
   0
  ],
  "hint": "Watch and record.",
  "explanation": "Logging and monitoring record and observe access to data and models.",
  "optionNotes": [
   "Correct: logging and monitoring.",
   "Wrong: a training method.",
   "Wrong: a prompt technique.",
   "Wrong: a prompt feature."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html"
  ],
  "visual": {
   "use": "data-governance",
   "map": [
    "logging",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.2.2-04",
  "skill": "5.2.2",
  "type": "multi",
  "question": "Which TWO are data governance strategies? (Select TWO.)",
  "options": [
   "Define a lifecycle for data from creation to deletion",
   "Log access to data and models",
   "Keep all data forever with no owner",
   "Copy data to any Region for speed",
   "Let anyone change training data"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Control data over time.",
  "explanation": "Lifecycles and access logging are governance strategies. The others break governance.",
  "optionNotes": [
   "Correct: a strategy.",
   "Correct: a strategy.",
   "Wrong: no ownership or retention.",
   "Wrong: breaks residency.",
   "Wrong: breaks integrity."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html",
   "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html"
  ],
  "visual": {
   "use": "data-governance",
   "map": [
    "lifecycle",
    "logging",
    null,
    "residency",
    null
   ]
  }
 },
 {
  "id": "aif-q-5.2.3-01",
  "skill": "5.2.3",
  "type": "single",
  "question": "A security team wants a framework that groups GenAI use cases by how much the company owns, from public consumer apps to self-trained models. What fits?",
  "options": [
   "The GenAI Security Scoping Matrix",
   "A confusion matrix of model errors per class",
   "The OSI model",
   "A prompt template"
  ],
  "answer": [
   0
  ],
  "hint": "Scopes 1 to 5.",
  "explanation": "The Generative AI Security Scoping Matrix defines five scopes, from consumer apps to self-trained models.",
  "optionNotes": [
   "Correct: the scoping matrix.",
   "Wrong: a model metric tool.",
   "Wrong: a networking model.",
   "Wrong: a prompt feature."
  ],
  "refs": [
   "https://aws.amazon.com/ai/security/generative-ai-scoping-matrix/"
  ],
  "visual": {
   "use": "scoping-matrix",
   "map": [
    "s1",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.2.3-02",
  "skill": "5.2.3",
  "type": "single",
  "question": "A company fine-tunes a foundation model in Amazon Bedrock with its own data. Which scope of the Scoping Matrix is this?",
  "options": [
   "Scope 4: Fine-tuned models",
   "Scope 1: Consumer app",
   "Scope 2: Enterprise app",
   "Scope 5: Self-trained models"
  ],
  "answer": [
   0
  ],
  "hint": "Tuned with your data.",
  "explanation": "Fine-tuning an existing FM with your data is Scope 4. Training from scratch is Scope 5.",
  "optionNotes": [
   "Correct: Scope 4.",
   "Wrong: Scope 1 is a public consumer app.",
   "Wrong: Scope 2 is a vendor's business app.",
   "Wrong: Scope 5 is training from scratch."
  ],
  "refs": [
   "https://aws.amazon.com/ai/security/generative-ai-scoping-matrix/"
  ],
  "visual": {
   "use": "scoping-matrix",
   "map": [
    "s4",
    "s1",
    "s2",
    "s5"
   ]
  }
 },
 {
  "id": "aif-q-5.2.3-03",
  "skill": "5.2.3",
  "type": "single",
  "question": "A company reviews every AI system each quarter with a named group of reviewers and a checklist. Which governance practices are these?",
  "options": [
   "A review cadence and strategy",
   "Prompt caching for the reviewers' questions",
   "Data poisoning",
   "Batch inference"
  ],
  "answer": [
   0
  ],
  "hint": "Regular, defined reviews.",
  "explanation": "A review cadence sets how often reviews happen; a review strategy sets who reviews and what they check.",
  "optionNotes": [
   "Correct: cadence and strategy.",
   "Wrong: a cost feature.",
   "Wrong: an attack.",
   "Wrong: an inference option."
  ],
  "refs": [
   "https://aws.amazon.com/ai/security/generative-ai-scoping-matrix/"
  ],
  "visual": {
   "use": "governance-process",
   "map": [
    "cadence",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-5.2.3-04",
  "skill": "5.2.3",
  "type": "multi",
  "question": "Which TWO are governance practices for AI systems? (Select TWO.)",
  "options": [
   "Train teams on AI policies and risks",
   "Publish standards on how AI is used and disclosed",
   "Have no written AI policies",
   "Review AI systems only once at launch",
   "Let each team pick its own rules with no oversight"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Rules, people and transparency.",
  "explanation": "Team training and transparency standards are governance practices. The others leave AI ungoverned.",
  "optionNotes": [
   "Correct: team training.",
   "Correct: transparency standards.",
   "Wrong: no policies.",
   "Wrong: reviews must be ongoing.",
   "Wrong: no oversight."
  ],
  "refs": [
   "https://aws.amazon.com/ai/security/generative-ai-scoping-matrix/",
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "governance-process",
   "map": [
    "training",
    "transparency",
    "policies",
    "cadence",
    null
   ]
  }
 }
]);
