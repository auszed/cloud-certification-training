setGuide({
 "exam": "AWS Certified AI Practitioner",
 "code": "AIF-C01",
 "tracks": {
  "ML": "AI and ML foundations",
  "GENAI": "Generative AI applications",
  "TRUST": "Responsible and secure AI"
 },
 "description": "Validates a foundational understanding of AI concepts and AWS AI tools, focused on practical business applications of AI.",
 "validates": [
  "Describe AI, ML, and generative AI (GenAI) concepts, methods, and strategies in general and on AWS.",
  "Identify the appropriate use of AI/ML and GenAI technologies to solve business problems.",
  "Determine the correct types of AI/ML technologies to apply to specific use cases.",
  "Use AI, ML, and GenAI technologies responsibly."
 ],
 "dates": [
  {
   "date": "2026-10-15",
   "event": "Exam in Italian and German retired"
  },
  {
   "date": "2026-10-29",
   "event": "Exam guide version 1.2 published"
  }
 ],
 "scale": {
  "min": 100,
  "max": 1000,
  "pass": 700
 },
 "formats": {
  "standard": {
   "label": "Standard",
   "simNote": "Same form as the real exam: 65 questions (50 scored + 15 unscored on the real exam) in 90 minutes. Here every question counts.",
   "questions": 65,
   "scored": 50,
   "unscored": 15,
   "minutes": 90
  }
 },
 "questionTypes": [
  {
   "type": "Multiple choice",
   "text": "One correct response and three incorrect responses (distractors)."
  },
  {
   "type": "Multiple response",
   "text": "Two or more correct responses out of five or more options."
  }
 ],
 "scoring": [
  "Unanswered questions are scored as incorrect. There is no penalty for guessing.",
  "50 questions affect your score; 15 unscored questions are mixed in and not identified.",
  "Results are a scaled score from 100 to 1,000. The minimum passing score is 700.",
  "Compensatory scoring: you do not need to pass each section, only the overall exam.",
  "The score report may classify your performance per section; use caution interpreting it."
 ],
 "targetCandidate": [
  "Up to 6 months of exposure to AI/ML technologies on AWS",
  "Uses but does not necessarily build AI/ML solutions on AWS"
 ],
 "targetRoles": [
  "Business and technical people who use AI/ML solutions on AWS"
 ],
 "itKnowledge": [
  "No specific IT background is required by the exam guide"
 ],
 "awsKnowledge": [
  "Core AWS services and their use cases (for example, Amazon EC2, Amazon S3, AWS Lambda, Amazon Bedrock, Amazon SageMaker AI)",
  "The AWS shared responsibility model",
  "AWS Identity and Access Management (IAM)",
  "AWS service pricing models"
 ],
 "outOfScopeTasks": [
  "Developing or coding AI/ML models or algorithms",
  "Implementing data engineering or feature engineering techniques",
  "Performing hyperparameter tuning or model optimization",
  "Building and deploying AI/ML pipelines or infrastructure",
  "Conducting mathematical or statistical analysis of AI/ML models",
  "Implementing security or compliance protocols for AI/ML systems",
  "Developing and implementing governance frameworks and policies for AI/ML solutions"
 ],
 "shortNames": [
  [
   "FM",
   "Foundation model"
  ],
  [
   "LLM",
   "Large language model"
  ],
  [
   "GenAI",
   "Generative AI"
  ],
  [
   "RAG",
   "Retrieval Augmented Generation"
  ],
  [
   "MCP",
   "Model Context Protocol"
  ],
  [
   "NLP",
   "Natural language processing"
  ],
  [
   "RLHF",
   "Reinforcement learning from human feedback"
  ],
  [
   "MLOps",
   "ML operations"
  ],
  [
   "ROI",
   "Return on investment"
  ],
  [
   "ROUGE",
   "Recall-Oriented Understudy for Gisting Evaluation"
  ],
  [
   "BLEU",
   "Bilingual Evaluation Understudy"
  ],
  [
   "IAM",
   "AWS Identity and Access Management"
  ],
  [
   "AWS KMS",
   "AWS Key Management Service"
  ]
 ],
 "shortNamesNote": "Abbreviations as used in the exam guide. Out-of-scope services on the list will not appear on the exam.",
 "prepPlan": [
  {
   "step": "Get to know the exam",
   "items": [
    "Review the exam guide",
    "Take the AWS Certification Official Practice Question Set"
   ]
  },
  {
   "step": "Refresh your AWS knowledge and skills",
   "items": [
    "Take the AWS Certification Official Pretest",
    "Take the AI Practitioner core course"
   ]
  },
  {
   "step": "Review and practice",
   "items": [
    "Review each domain",
    "Practice each domain with exam-style questions and flashcards",
    "Keep practicing with hands-on labs and games"
   ]
  },
  {
   "step": "Assess your readiness",
   "items": [
    "Take the AWS Certification Official Practice Exam"
   ]
  }
 ],
 "sources": [
  "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html",
  "https://aws.amazon.com/certification/certified-ai-practitioner/"
 ],
 "domains": [
  {
   "id": 1,
   "name": "Fundamentals of AI and ML",
   "weight": 20,
   "tasks": [
    {
     "id": "1.1",
     "name": "Explain basic AI concepts and terminologies",
     "skills": [
      {
       "id": "1.1.1",
       "text": "Define basic AI terms (for example, AI, ML, deep learning, neural networks, computer vision, natural language processing [NLP], model, algorithm, training and inferencing, bias, fairness, fit, large language model [LLM], generative AI [GenAI], agentic AI).",
       "short": "AI terms",
       "new": false
      },
      {
       "id": "1.1.2",
       "text": "Describe the similarities and differences between AI, ML, GenAI, deep learning, and agentic AI.",
       "short": "AI vs ML vs GenAI vs agentic",
       "new": false
      },
      {
       "id": "1.1.3",
       "text": "Describe various types of inferencing (for example, batch, real-time, asynchronous, serverless).",
       "short": "Types of inferencing",
       "new": false
      },
      {
       "id": "1.1.4",
       "text": "Describe the different types of data in AI models (for example, labeled and unlabeled, tabular, time-series, image, text, structured and unstructured).",
       "short": "Types of data",
       "new": false
      },
      {
       "id": "1.1.5",
       "text": "Describe different types of AI/ML learning (for example, supervised learning, unsupervised learning, reinforcement learning methods).",
       "short": "Types of learning",
       "new": false
      }
     ]
    },
    {
     "id": "1.2",
     "name": "Identify practical use cases for AI",
     "skills": [
      {
       "id": "1.2.1",
       "text": "Recognize applications where AI/ML can provide value (for example, assist human decision making, solution scalability, automation).",
       "short": "Where AI adds value",
       "new": false
      },
      {
       "id": "1.2.2",
       "text": "Determine when AI/ML solutions are not appropriate (for example, cost-benefit analyses, situations when a specific outcome is needed instead of a prediction).",
       "short": "When AI is not appropriate",
       "new": false
      },
      {
       "id": "1.2.3",
       "text": "Select the appropriate AI/ML techniques for specific use cases (for example, regression, classification, clustering).",
       "short": "Regression, classification, clustering",
       "new": false
      },
      {
       "id": "1.2.4",
       "text": "Identify examples of real-world AI applications (for example, computer vision, NLP, speech recognition, recommendation systems, fraud detection, forecasting, knowledge bases, agentic AI).",
       "short": "Real-world AI applications",
       "new": false
      },
      {
       "id": "1.2.5",
       "text": "Explain the capabilities of AWS managed AI/ML services (for example, Amazon SageMaker AI, Amazon Transcribe, Amazon Translate, Amazon Comprehend, Amazon Lex, Amazon Polly).",
       "short": "AWS managed AI services",
       "new": false
      },
      {
       "id": "1.2.6",
       "text": "Identify when traditional ML models or foundation models (FMs) are appropriate for a specific use case (for example, based on regulatory concerns, explainability requirements, operational constraints).",
       "short": "Traditional ML vs FMs",
       "new": false
      }
     ]
    },
    {
     "id": "1.3",
     "name": "Describe the AI/ML development lifecycle",
     "skills": [
      {
       "id": "1.3.1",
       "text": "Describe and differentiate components of an AI/ML pipeline.",
       "short": "ML pipeline components",
       "new": false
      },
      {
       "id": "1.3.2",
       "text": "Describe sources of FM models (for example, open source pre-trained models, training custom models).",
       "short": "Sources of models",
       "new": false
      },
      {
       "id": "1.3.3",
       "text": "Describe methods to use a model in production (for example, managed API service, self-hosted API).",
       "short": "Using a model in production",
       "new": false
      },
      {
       "id": "1.3.4",
       "text": "Identify relevant AWS services and features for each stage of an AI/ML pipeline (for example, Amazon Bedrock, Amazon Quick, Kiro, SageMaker AI).",
       "short": "AWS services per pipeline stage",
       "new": false
      },
      {
       "id": "1.3.5",
       "text": "Describe fundamental concepts of ML operations (MLOps) (for example, experimentation, repeatable processes, scalable systems, managing technical debt, achieving production readiness, model monitoring, model re-training).",
       "short": "MLOps concepts",
       "new": false
      },
      {
       "id": "1.3.6",
       "text": "Describe model performance metrics (for example, accuracy, precision, recall, F1 score) and business metrics (for example, cost per user, development costs, customer feedback, return on investment [ROI]) to evaluate ML models.",
       "short": "Model and business metrics",
       "new": false
      }
     ]
    }
   ]
  },
  {
   "id": 2,
   "name": "Fundamentals of GenAI",
   "weight": 24,
   "tasks": [
    {
     "id": "2.1",
     "name": "Explain the basic concepts of generative AI (GenAI)",
     "skills": [
      {
       "id": "2.1.1",
       "text": "Define foundational GenAI concepts (for example, tokens, chunking, embeddings, vectors, prompt engineering, transformer-based large language models [LLMs], foundation models [FMs], multi-modal models, diffusion models).",
       "short": "GenAI concepts",
       "new": false
      },
      {
       "id": "2.1.2",
       "text": "Identify potential use cases for GenAI models (for example, image, video, and audio generation; summarization; AI assistants; translation; code generation; customer service agents; search; recommendation engines).",
       "short": "GenAI use cases",
       "new": false
      },
      {
       "id": "2.1.3",
       "text": "Describe the FM lifecycle (for example, data selection, model selection, pre-training, fine-tuning, evaluation, deployment, feedback).",
       "short": "FM lifecycle",
       "new": false
      },
      {
       "id": "2.1.4",
       "text": "Describe the token-based pricing model and its effect on cost and performance for inference.",
       "short": "Token-based pricing",
       "new": false
      },
      {
       "id": "2.1.5",
       "text": "Describe the role of context engineering in FM applications.",
       "short": "Context engineering",
       "new": false
      },
      {
       "id": "2.1.6",
       "text": "Define foundational agentic AI concepts (for example, multi-agent system patterns for complex AI applications, Model Context Protocol [MCP] and its role in connecting agents to external systems, multi-agent communication patterns, memory management, tool usage, and workflow orchestration).",
       "short": "Agentic AI concepts",
       "new": false
      }
     ]
    },
    {
     "id": "2.2",
     "name": "Understand the capabilities and limitations of GenAI for solving business problems",
     "skills": [
      {
       "id": "2.2.1",
       "text": "Describe the advantages of GenAI (for example, adaptability, responsiveness, conversational capabilities, ability to generate content).",
       "short": "GenAI advantages",
       "new": false
      },
      {
       "id": "2.2.2",
       "text": "Identify disadvantages of GenAI solutions (for example, hallucinations, interpretability, inaccuracy, nondeterminism).",
       "short": "GenAI disadvantages",
       "new": false
      },
      {
       "id": "2.2.3",
       "text": "Identify factors to consider when selecting GenAI models (for example, model types, performance requirements, capabilities, constraints, compliance, cost, latency, model complexity).",
       "short": "Choosing a GenAI model",
       "new": false
      },
      {
       "id": "2.2.4",
       "text": "Determine business value and metrics for GenAI applications (for example, cross-domain performance, ROI, efficiency, conversion rate, average revenue per user, accuracy, customer lifetime value).",
       "short": "GenAI business value",
       "new": false
      }
     ]
    },
    {
     "id": "2.3",
     "name": "Describe AWS infrastructure and technologies for building GenAI applications",
     "skills": [
      {
       "id": "2.3.1",
       "text": "Identify AWS services and features to develop GenAI applications (for example, Amazon Bedrock, Amazon SageMaker AI, SageMaker JumpStart, Amazon Quick, Kiro, Strands Agents, Amazon Bedrock AgentCore).",
       "short": "AWS GenAI services",
       "new": false
      },
      {
       "id": "2.3.2",
       "text": "Describe the advantages of using AWS GenAI services to build applications (for example, accessibility, lower barrier to entry, efficiency, cost-effectiveness, speed to market, ability to meet business objectives).",
       "short": "Advantages of AWS GenAI services",
       "new": false
      },
      {
       "id": "2.3.3",
       "text": "Describe the benefits of AWS infrastructure for GenAI applications (for example, security, compliance, responsibility, safety).",
       "short": "AWS infrastructure benefits",
       "new": false
      },
      {
       "id": "2.3.4",
       "text": "Describe cost tradeoffs of AWS GenAI services (for example, responsiveness, availability, redundancy, performance, regional coverage, token-based pricing, provision throughput, custom models).",
       "short": "GenAI cost tradeoffs",
       "new": false
      }
     ]
    }
   ]
  },
  {
   "id": 3,
   "name": "Applications of Foundation Models",
   "weight": 28,
   "tasks": [
    {
     "id": "3.1",
     "name": "Describe design considerations for applications that use foundation models (FMs)",
     "skills": [
      {
       "id": "3.1.1",
       "text": "Identify selection criteria to choose FMs (for example, cost, modality, latency, multi-lingual, model size, model complexity, customization, input/output length, prompt caching).",
       "short": "Choosing an FM",
       "new": false
      },
      {
       "id": "3.1.2",
       "text": "Describe the effect of inference parameters on model responses (for example, temperature, input/output length).",
       "short": "Inference parameters",
       "new": false
      },
      {
       "id": "3.1.3",
       "text": "Define Retrieval Augmented Generation (RAG) and describe its business applications (for example, Amazon Bedrock Knowledge Bases).",
       "short": "RAG",
       "new": false
      },
      {
       "id": "3.1.4",
       "text": "Identify AWS services that help store embeddings within vector databases (for example, Amazon OpenSearch Service, Amazon Aurora, Amazon Neptune, Amazon RDS for PostgreSQL).",
       "short": "Vector databases on AWS",
       "new": false
      },
      {
       "id": "3.1.5",
       "text": "Explain the cost tradeoffs of various approaches to FM customization (for example, pre-training, fine-tuning, in-context learning, RAG, model distillation).",
       "short": "Customization cost tradeoffs",
       "new": false
      },
      {
       "id": "3.1.6",
       "text": "Define the role of AI agents and describe AI agents' business applications.",
       "short": "AI agents",
       "new": false
      }
     ]
    },
    {
     "id": "3.2",
     "name": "Choose effective prompt engineering techniques",
     "skills": [
      {
       "id": "3.2.1",
       "text": "Define the concepts and constructs of prompt engineering (for example, context, instruction, negative prompts).",
       "short": "Prompt constructs",
       "new": false
      },
      {
       "id": "3.2.2",
       "text": "Define techniques for prompt engineering (for example, chain-of-thought, zero-shot, single-shot, few-shot, prompt templates).",
       "short": "Prompt techniques",
       "new": false
      },
      {
       "id": "3.2.3",
       "text": "Identify and describe the benefits and best practices for prompt engineering (for example, response quality improvement, experimentation, guardrails, discovery, specificity and concision, using multiple comments).",
       "short": "Prompt best practices",
       "new": false
      },
      {
       "id": "3.2.4",
       "text": "Define potential risks and limitations of prompt engineering (for example, exposure, poisoning, hijacking, jailbreaking).",
       "short": "Prompt risks",
       "new": false
      },
      {
       "id": "3.2.5",
       "text": "Describe prompt versioning and management strategies that use Amazon Bedrock Prompt Management.",
       "short": "Prompt Management",
       "new": false
      }
     ]
    },
    {
     "id": "3.3",
     "name": "Describe the training and fine-tuning process for FMs",
     "skills": [
      {
       "id": "3.3.1",
       "text": "Describe the key elements of training an FM (for example, pre-training, fine-tuning, continuous pre-training, distillation).",
       "short": "Training an FM",
       "new": false
      },
      {
       "id": "3.3.2",
       "text": "Define methods for fine-tuning an FM (for example, instruction tuning, adapting models for specific domains, transfer learning, continuous pre-training).",
       "short": "Fine-tuning methods",
       "new": false
      },
      {
       "id": "3.3.3",
       "text": "Describe how to prepare data to fine-tune an FM (for example, data curation, governance, size, labeling, representativeness, reinforcement learning from human feedback [RLHF]).",
       "short": "Preparing fine-tuning data",
       "new": false
      }
     ]
    },
    {
     "id": "3.4",
     "name": "Describe methods to evaluate FM performance",
     "skills": [
      {
       "id": "3.4.1",
       "text": "Determine approaches to evaluate FM performance (for example, human-in-the-loop evaluation, benchmark datasets, Amazon Bedrock Model Evaluation).",
       "short": "Evaluating FMs",
       "new": false
      },
      {
       "id": "3.4.2",
       "text": "Identify relevant metrics to assess FM performance (for example, Recall-Oriented Understudy for Gisting Evaluation [ROUGE], Bilingual Evaluation Understudy [BLEU], BERTScore, LLM-as-a-judge).",
       "short": "FM metrics",
       "new": false
      },
      {
       "id": "3.4.3",
       "text": "Determine whether an FM effectively meets business objectives (for example, productivity, user engagement, task engineering).",
       "short": "Meeting business objectives",
       "new": false
      },
      {
       "id": "3.4.4",
       "text": "Identify approaches to evaluate the performance of applications built with FM (for example, RAG, agents, workflows).",
       "short": "Evaluating FM applications",
       "new": false
      },
      {
       "id": "3.4.5",
       "text": "Identify business objective alignment metrics for AI applications (for example, task completion rate, user satisfaction, cost per interaction).",
       "short": "Business alignment metrics",
       "new": false
      }
     ]
    }
   ]
  },
  {
   "id": 4,
   "name": "Guidelines for Responsible AI",
   "weight": 14,
   "tasks": [
    {
     "id": "4.1",
     "name": "Explain the development of AI systems that are responsible",
     "skills": [
      {
       "id": "4.1.1",
       "text": "Identify features of responsible AI (for example, bias, fairness, inclusivity, robustness, safety, veracity).",
       "short": "Responsible AI features",
       "new": false
      },
      {
       "id": "4.1.2",
       "text": "Explain how to use tools to identify features of responsible AI (for example, Amazon Bedrock Guardrails).",
       "short": "Responsible AI tools",
       "new": false
      },
      {
       "id": "4.1.3",
       "text": "Define responsible practices to select a model (for example, environmental considerations, sustainability).",
       "short": "Responsible model selection",
       "new": false
      },
      {
       "id": "4.1.4",
       "text": "Identify legal risks of working with generative AI (GenAI) (for example, intellectual property infringement claims, biased model outputs, loss of customer trust, end user risk, hallucinations).",
       "short": "Legal risks of GenAI",
       "new": false
      },
      {
       "id": "4.1.5",
       "text": "Identify characteristics of datasets (for example, inclusivity, diversity, curated data sources, balanced datasets).",
       "short": "Dataset characteristics",
       "new": false
      },
      {
       "id": "4.1.6",
       "text": "Describe effects of bias and variance (for example, effects on demographic groups, inaccuracy, overfitting, underfitting).",
       "short": "Bias and variance",
       "new": false
      },
      {
       "id": "4.1.7",
       "text": "Describe tools to detect and monitor bias, trustworthiness, and truthfulness (for example, analyzing label quality, human audits, subgroup analysis).",
       "short": "Detecting bias",
       "new": false
      }
     ]
    },
    {
     "id": "4.2",
     "name": "Recognize the importance of transparent and explainable models",
     "skills": [
      {
       "id": "4.2.1",
       "text": "Describe the differences between models that are transparent and explainable and models that are not transparent and explainable.",
       "short": "Transparent vs opaque models",
       "new": false
      },
      {
       "id": "4.2.2",
       "text": "Describe tools to identify transparent and explainable models (for example, Amazon SageMaker Model Cards, Amazon Bedrock Model Evaluations, open source models, data, licensing).",
       "short": "Transparency tools",
       "new": false
      },
      {
       "id": "4.2.3",
       "text": "Identify tradeoffs between model safety and transparency (for example, measure interpretability and performance).",
       "short": "Safety vs transparency",
       "new": false
      },
      {
       "id": "4.2.4",
       "text": "Describe principles of human-centered design for explainable AI (for example, user-feedback mechanisms, AI decision transparency).",
       "short": "Human-centered design",
       "new": false
      }
     ]
    }
   ]
  },
  {
   "id": 5,
   "name": "Security, Compliance, and Governance for AI Solutions",
   "weight": 14,
   "tasks": [
    {
     "id": "5.1",
     "name": "Explain methods to secure AI systems",
     "skills": [
      {
       "id": "5.1.1",
       "text": "Identify AWS services and features to secure AI systems (for example, IAM roles, policies, and permissions; encryption; Amazon Macie; AWS PrivateLink; AWS shared responsibility model; Amazon Bedrock AgentCore Identity; Policy in AgentCore; Amazon Bedrock Guardrails).",
       "short": "Securing AI systems",
       "new": false
      },
      {
       "id": "5.1.2",
       "text": "Describe the concept of source citation and documenting data origins (for example, data lineage, data cataloging, Amazon SageMaker Model Cards).",
       "short": "Data lineage and citation",
       "new": false
      },
      {
       "id": "5.1.3",
       "text": "Describe best practices for secure data engineering (for example, assessing data quality, implementing privacy-enhancing technologies, data access control, data integrity).",
       "short": "Secure data engineering",
       "new": false
      },
      {
       "id": "5.1.4",
       "text": "Describe security and privacy considerations for AI systems (for example, application security, threat detection, vulnerability management, infrastructure protection, prompt injection, encryption at rest and in transit, data leakage prevention, output filtering and validation, audit trail and logging requirements for AI interactions, toxicity).",
       "short": "Security and privacy risks",
       "new": false
      },
      {
       "id": "5.1.5",
       "text": "Describe hallucination detection methods and grounding techniques to improve output accuracy (for example, Retrieval Augmented Generation [RAG] grounding, output validation, confidence scoring).",
       "short": "Grounding and hallucinations",
       "new": false
      }
     ]
    },
    {
     "id": "5.2",
     "name": "Recognize governance and compliance regulations for AI systems",
     "skills": [
      {
       "id": "5.2.1",
       "text": "Identify AWS services and features to assist with governance and regulation compliance (for example, AWS Config, Amazon Inspector, AWS Artifact, AWS CloudTrail, AWS Trusted Advisor).",
       "short": "Governance services",
       "new": false
      },
      {
       "id": "5.2.2",
       "text": "Describe data governance strategies (for example, data lifecycles, logging, residency, monitoring, observation, retention).",
       "short": "Data governance",
       "new": false
      },
      {
       "id": "5.2.3",
       "text": "Describe processes to follow governance protocols (for example, policies, review cadence, review strategies, governance frameworks such as the Generative AI Security Scoping Matrix, transparency standards, team training requirements).",
       "short": "Governance processes",
       "new": false
      }
     ]
    }
   ]
  }
 ],
 "inScope": {
  "Analytics": [
   "AWS Data Exchange",
   "Amazon EMR",
   "AWS Glue",
   "AWS Glue DataBrew",
   "AWS Lake Formation",
   "Amazon OpenSearch Service",
   "Amazon Quick",
   "Amazon Redshift"
  ],
  "Cloud Financial Management": [
   "AWS Budgets",
   "AWS Cost Explorer"
  ],
  "Compute": [
   "Amazon EC2",
   "AWS Lambda"
  ],
  "Containers": [
   "Amazon Elastic Container Service (Amazon ECS)",
   "Amazon Elastic Kubernetes Service (Amazon EKS)"
  ],
  "Database": [
   "Amazon Aurora",
   "Amazon DocumentDB (with MongoDB compatibility)",
   "Amazon DynamoDB",
   "Amazon ElastiCache",
   "Amazon Neptune",
   "Amazon RDS"
  ],
  "Developer Tools": [
   "Kiro",
   "Strands Agents"
  ],
  "Machine Learning": [
   "Amazon Bedrock",
   "Amazon Bedrock AgentCore",
   "Amazon Comprehend",
   "Amazon Lex",
   "Amazon Nova",
   "Amazon Personalize",
   "Amazon Polly",
   "Amazon Rekognition",
   "Amazon SageMaker AI",
   "Amazon SageMaker JumpStart",
   "Amazon Textract",
   "Amazon Transcribe",
   "Amazon Translate",
   "AWS Transform"
  ],
  "Management and Governance": [
   "AWS CloudTrail",
   "Amazon CloudWatch",
   "AWS Config",
   "AWS Trusted Advisor",
   "AWS Well-Architected Tool"
  ],
  "Networking and Content Delivery": [
   "Amazon CloudFront",
   "Amazon VPC"
  ],
  "Security, Identity, and Compliance": [
   "AWS Artifact",
   "AWS Identity and Access Management (IAM)",
   "Amazon Inspector",
   "AWS Key Management Service (AWS KMS)",
   "Amazon Macie",
   "AWS Secrets Manager"
  ],
  "Storage": [
   "Amazon S3",
   "Amazon S3 Glacier"
  ]
 },
 "outOfScope": {
  "Analytics": [
   "AWS Clean Rooms",
   "Amazon CloudSearch",
   "Amazon Managed Streaming for Apache Kafka (Amazon MSK)"
  ],
  "Application Integration": [
   "Amazon AppFlow",
   "Amazon MQ",
   "Amazon Simple Workflow Service (Amazon SWF)"
  ],
  "Business Applications": [
   "Amazon Simple Email Service (Amazon SES)",
   "AWS Supply Chain",
   "AWS Wickr"
  ],
  "Cloud Financial Management": [
   "AWS Application Cost Profiler",
   "AWS Billing Conductor"
  ],
  "Compute": [
   "AWS Elastic Beanstalk",
   "EC2 Image Builder",
   "Amazon Lightsail"
  ],
  "Containers": [
   "Red Hat OpenShift Service on AWS (ROSA)"
  ],
  "Customer Enablement": [
   "AWS Managed Services (AMS)",
   "AWS re:Post Private",
   "AWS Support"
  ],
  "Database": [
   "Amazon Keyspaces (for Apache Cassandra)",
   "Amazon Timestream"
  ],
  "Developer Tools": [
   "AWS AppConfig",
   "AWS Application Composer",
   "AWS CloudShell",
   "AWS Fault Injection Service",
   "AWS X-Ray"
  ],
  "End User Computing": [
   "Amazon AppStream 2.0",
   "Amazon WorkSpaces",
   "Amazon WorkSpaces Thin Client",
   "Amazon WorkSpaces Secure Browser"
  ],
  "Frontend Web and Mobile": [
   "AWS Amplify",
   "AWS Device Farm",
   "Amazon Location Service"
  ],
  "Internet of Things (IoT)": [
   "AWS IoT Core",
   "AWS IoT Device Defender",
   "AWS IoT Device Management",
   "AWS IoT FleetWise",
   "FreeRTOS",
   "AWS IoT Greengrass",
   "AWS IoT SiteWise",
   "AWS IoT TwinMaker"
  ],
  "Machine Learning": [
   "AWS HealthImaging",
   "AWS HealthOmics"
  ],
  "Management and Governance": [
   "AWS Control Tower",
   "AWS Health Dashboard",
   "AWS Launch Wizard",
   "AWS License Manager",
   "Amazon Managed Grafana",
   "Amazon Managed Service for Prometheus",
   "AWS Resilience Hub",
   "AWS Resource Explorer",
   "AWS Resource Groups",
   "AWS Systems Manager Incident Manager",
   "AWS Service Catalog",
   "Service Quotas",
   "AWS Telco Network Builder",
   "AWS User Notifications"
  ],
  "Media": [
   "AWS Elemental MediaConnect",
   "AWS Elemental MediaConvert",
   "AWS Elemental MediaLive",
   "AWS Elemental MediaPackage",
   "AWS Elemental MediaTailor",
   "Amazon Interactive Video Service (Amazon IVS)"
  ],
  "Migration and Transfer": [
   "AWS Application Discovery Service",
   "AWS Application Migration Service",
   "AWS Database Migration Service (AWS DMS)",
   "AWS DataSync",
   "AWS Mainframe Modernization",
   "AWS Migration Hub",
   "AWS Transfer Family"
  ],
  "Networking and Content Delivery": [
   "AWS Cloud Map",
   "AWS Direct Connect",
   "AWS Global Accelerator",
   "Amazon Route 53",
   "Amazon Route 53 Application Recovery Controller",
   "Amazon VPC IP Address Manager (IPAM)"
  ],
  "Security, Identity, and Compliance": [
   "AWS Certificate Manager (ACM)",
   "AWS CloudHSM",
   "Amazon Cognito",
   "Amazon Detective",
   "AWS Directory Service",
   "AWS Firewall Manager",
   "Amazon GuardDuty",
   "AWS Payment Cryptography",
   "AWS Private Certificate Authority",
   "AWS Resource Access Manager (AWS RAM)",
   "AWS Security Hub",
   "Amazon Security Lake",
   "AWS Shield",
   "AWS Signer",
   "Amazon Verified Permissions",
   "AWS WAF"
  ],
  "Storage": [
   "AWS Backup",
   "AWS Elastic Disaster Recovery"
  ]
 }
});
