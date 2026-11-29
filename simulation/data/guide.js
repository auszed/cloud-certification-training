setGuide({
 "exam": "AWS Certified Machine Learning Engineer - Associate",
 "code": "MLA-C02",
 "betaCode": "ME1-C02",
 "previousCode": "MLA-C01",
 "gaDate": "2027-01-14",
 "tracks": {"ML": "Machine learning", "GENAI": "Generative AI"},
 "description": "Validates the ability to build, operationalize, deploy, and maintain AI and ML solutions and pipelines on AWS, working with traditional ML models and foundation models (FMs).",
 "validates": [
  "Ingest, transform, validate, and prepare data for AI and ML modeling.",
  "Select general modeling approaches, train models, tune hyperparameters, analyze model performance, and manage model versions.",
  "Choose deployment infrastructure and endpoints, provision compute resources, and configure auto scaling based on requirements.",
  "Set up CI/CD pipelines to automate the orchestration of AI and ML workflows.",
  "Build agentic workflows and maintain observability to optimize efficiency and cost.",
  "Monitor models, agentic workflows, data, and infrastructure to detect issues.",
  "Secure AI and ML systems and resources through access controls, compliance features, and best practices."
 ],
 "dates": [
  {
   "date": "2026-09-01",
   "event": "Beta registration opens (English only); exam guide released"
  },
  {
   "date": "2026-09-28",
   "event": "Last day to take MLA-C01 in English (Japanese, Korean, Simplified Chinese stay available during beta)"
  },
  {
   "date": "2026-09-29",
   "event": "Beta delivery begins"
  },
  {
   "date": "2027-01-14",
   "event": "GA delivery begins in all languages; MLA-C01 retired in all languages"
  }
 ],
 "gaRegistration": "TBD on the AWS certification page",
 "scale": {"min": 100, "max": 1000, "pass": 720},
 "formats": {
  "beta": {
   "label": "Beta (ME1-C02)",
   "simNote": "Same form as the current beta exam (ME1-C02): 85 questions in 170 minutes.",
   "questions": 85,
   "minutes": 170,
   "price": "$75 USD",
   "language": "English only",
   "delivery": "Pearson VUE (test center or online proctoring)",
   "results": "Typically within 5 business days of completion",
   "note": "Beta exams contain additional items used for statistical evaluation. They do not affect your score; the extra time and questions account for them. Pass/fail designation does not apply in the same way to the beta."
  },
  "standard": {
   "label": "Standard (GA)",
   "simNote": "Same form as the GA exam: 65 questions (50 scored + 15 unscored on the real exam). Here every question counts. GA duration is assumed.",
   "questions": 65,
   "scored": 50,
   "unscored": 15,
   "minutes": 130,
   "minutesNote": "GA duration not yet published; 130 minutes assumed from MLA-C01."
  }
 },
 "questionTypes": [
  {
   "type": "Multiple choice",
   "text": "One correct response and three incorrect responses (distractors)."
  },
  {
   "type": "Multiple response",
   "text": "Two or more correct responses out of five or more options. You must select all correct responses to receive credit."
  }
 ],
 "scoring": [
  "Unanswered questions are scored as incorrect. There is no penalty for guessing.",
  "50 questions affect your score; 15 unscored questions are mixed in and not identified.",
  "Results are a scaled score from 100 to 1,000. The minimum passing score is 720.",
  "Compensatory scoring: you do not need to pass each section, only the overall exam.",
  "The score report may classify your performance per section; use caution interpreting it.",
  "Scaled scoring equates scores across exam forms of slightly different difficulty."
 ],
 "whatsNew": [
  "Generative AI implementation: building and deploying GenAI solutions, fine-tuning FMs, RAG architectures",
  "Agentic AI: orchestrating AI agents and complex workflows",
  "Foundation models and LLMs: selecting, customizing, and operationalizing LLMs",
  "Amazon Bedrock: expanded coverage of Bedrock capabilities for GenAI workloads",
  "Responsible AI practices across traditional ML and GenAI",
  "Domain structure unchanged; existing task statements and skills updated to current practice"
 ],
 "targetCandidate": [
  "At least 1 year of experience using Amazon SageMaker AI, Amazon Bedrock, and other AWS services for ML engineering",
  "At least 1 year in a related role such as backend software developer, DevOps developer, data engineer, or data scientist",
  "Experience with both traditional ML and generative AI"
 ],
 "targetRoles": [
  "ML Engineers and MLOps Engineers (end-to-end ML lifecycle)",
  "LLMOps Engineers operationalizing FMs and GenAI applications",
  "Data Engineers building ML data pipelines",
  "Software Developers integrating ML/GenAI into applications",
  "Data Scientists transitioning into ML engineering",
  "ML Architects and Solutions Architects designing ML systems"
 ],
 "itKnowledge": [
  "Common ML algorithms and their use cases",
  "FM capabilities, limitations, and common use cases",
  "Data engineering fundamentals: data formats, ingestion, transformation",
  "Querying and transforming data",
  "Software engineering best practices for modular, reusable code, deployment, and debugging",
  "Provisioning and monitoring cloud and on-premises ML resources",
  "CI/CD pipelines and infrastructure as code (IaC)"
 ],
 "awsKnowledge": [
  "SageMaker AI capabilities and algorithms for traditional ML and GenAI models",
  "Amazon Bedrock features and capabilities",
  "AWS data storage and processing services to prepare data for modeling",
  "Deploying applications and infrastructure on AWS",
  "Monitoring tools for logging and troubleshooting ML systems",
  "AWS services for automation and orchestration of CI/CD pipelines",
  "AWS security best practices: identity and access management, encryption, data protection"
 ],
 "outOfScopeTasks": [
  "Designing and architecting full end-to-end AI and ML solutions",
  "Setting up best practices and guiding ML strategies",
  "Handling integration with a wide array of services or new tools and technologies",
  "Working deeply in two or more ML domains"
 ],
 "shortNames": [
  [
   "AWS CDK",
   "AWS Cloud Development Kit"
  ],
  [
   "AWS CLI",
   "AWS Command Line Interface"
  ],
  [
   "AWS DMS",
   "AWS Database Migration Service"
  ],
  [
   "Amazon DocumentDB",
   "Amazon DocumentDB (with MongoDB compatibility)"
  ],
  [
   "Amazon EBS",
   "Amazon Elastic Block Store"
  ],
  [
   "Amazon EC2",
   "Amazon Elastic Compute Cloud"
  ],
  [
   "Amazon ECR",
   "Amazon Elastic Container Registry"
  ],
  [
   "Amazon ECS",
   "Amazon Elastic Container Service"
  ],
  [
   "Amazon EFS",
   "Amazon Elastic File System"
  ],
  [
   "Amazon EKS",
   "Amazon Elastic Kubernetes Service"
  ],
  [
   "IAM",
   "AWS Identity and Access Management"
  ],
  [
   "Amazon Keyspaces",
   "Amazon Keyspaces (for Apache Cassandra)"
  ],
  [
   "AWS KMS",
   "AWS Key Management Service"
  ],
  [
   "AWS Managed Microsoft AD",
   "AWS Directory Service for Microsoft Active Directory"
  ],
  [
   "AWS Private CA",
   "AWS Private Certificate Authority"
  ],
  [
   "Amazon RDS",
   "Amazon Relational Database Service"
  ],
  [
   "Amazon S3",
   "Amazon Simple Storage Service"
  ],
  [
   "AWS SAM",
   "AWS Serverless Application Model"
  ],
  [
   "AWS SCT",
   "AWS Schema Conversion Tool"
  ],
  [
   "Amazon SES",
   "Amazon Simple Email Service"
  ],
  [
   "Amazon SNS",
   "Amazon Simple Notification Service"
  ],
  [
   "Amazon SQS",
   "Amazon Simple Queue Service"
  ],
  [
   "AWS STS",
   "AWS Security Token Service"
  ],
  [
   "Amazon VPC",
   "Amazon Virtual Private Cloud"
  ]
 ],
 "shortNamesNote": "Not every abbreviation is spelled out (for example, Amazon API Gateway, Amazon EMR). Out-of-scope services on the list will not appear on the exam.",
 "prepPlan": [
  {
   "step": "Get to know the exam with exam-style questions",
   "items": [
    "Review the exam guide",
    "Take the AWS Certification Official Practice Question Set",
    "Take the AWS Certification Official Pretest"
   ]
  },
  {
   "step": "Refresh your AWS knowledge and skills",
   "items": [
    "Enroll in digital courses to fill gaps",
    "Practice with AWS Builder Labs, AWS Cloud Quest, and AWS Jam"
   ]
  },
  {
   "step": "Review and practice for your exam",
   "items": [
    "Review each domain and how it maps to AWS services",
    "Use exam-style questions and flashcards",
    "Follow instructor walkthroughs of exam-style questions",
    "Keep practicing with AWS Builder Labs and/or AWS SimuLearn"
   ]
  },
  {
   "step": "Assess your exam readiness",
   "items": [
    "Take the AWS Certification Official Practice Exam"
   ]
  }
 ],
 "sources": [
  "https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02.html",
  "https://aws.amazon.com/blogs/training-and-certification/updates-to-aws-certified-machine-learning-engineer-associate-mla-c02/",
  "https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/"
 ],
 "domains": [
  {
   "id": 1,
   "name": "Data Preparation for ML and AI",
   "weight": 28,
   "previousWeight": 28,
   "tasks": [
    {
     "id": "1.1",
     "name": "Collect and store data",
     "skills": [
      {
       "id": "1.1.1",
       "text": "Extract data from data sources (for example, Amazon S3, Amazon EBS, Amazon EFS, Amazon RDS, Amazon DynamoDB, Amazon OpenSearch Service).",
       "short": "Extract data from sources",
       "new": false
      },
      {
       "id": "1.1.2",
       "text": "Make storage decisions and configure storage services based on cost, performance, data structure, and data compliance.",
       "short": "Storage decisions",
       "new": false
      },
      {
       "id": "1.1.3",
       "text": "Troubleshoot and debug data ingestion and storage issues that involve capacity and scalability.",
       "short": "Ingestion/storage troubleshooting",
       "new": false
      },
      {
       "id": "1.1.4",
       "text": "Use AWS streaming data sources to ingest data (for example, by using Amazon Kinesis, Apache Flink, Apache Kafka).",
       "short": "Streaming ingestion",
       "new": false
      },
      {
       "id": "1.1.5",
       "text": "Ingest from and write by using appropriate data formats (for example, Apache Parquet, JSON, CSV, ORC) based on data access patterns.",
       "short": "Data formats",
       "new": false
      },
      {
       "id": "1.1.6",
       "text": "Merge data from multiple sources (for example, by using programming techniques, AWS Glue, Apache Spark).",
       "short": "Merge data sources",
       "new": false
      },
      {
       "id": "1.1.7",
       "text": "Configure scalable vector databases for AI applications (for example, OpenSearch Service, Amazon RDS with pgvector, Amazon S3) based on specifications.",
       "short": "Vector databases",
       "new": true
      },
      {
       "id": "1.1.8",
       "text": "Ingest and store diverse data types (for example, text, images, audio) for AI and ML applications.",
       "short": "Diverse data types",
       "new": true
      },
      {
       "id": "1.1.9",
       "text": "Ingest data into SageMaker Feature Store.",
       "short": "Feature Store ingestion",
       "new": false
      }
     ]
    },
    {
     "id": "1.2",
     "name": "Perform data transformation, feature engineering, and pre-processing",
     "skills": [
      {
       "id": "1.2.1",
       "text": "Transform data by using AWS tools (for example, AWS Glue, AWS Glue DataBrew, Spark on Amazon EMR, SageMaker Data Wrangler).",
       "short": "Transformation tools",
       "new": false
      },
      {
       "id": "1.2.2",
       "text": "Create and manage features by using AWS tools (for example, SageMaker Feature Store).",
       "short": "Feature management",
       "new": false
      },
      {
       "id": "1.2.3",
       "text": "Transform streaming data (for example, by using AWS Lambda, Spark).",
       "short": "Streaming transforms",
       "new": false
      },
      {
       "id": "1.2.4",
       "text": "Perform feature engineering (for example, scaling, standardization, feature splitting, binning, log transformation, normalization).",
       "short": "Feature engineering",
       "new": false
      },
      {
       "id": "1.2.5",
       "text": "Configure and use embedding models to transform text and image data into numerical representations.",
       "short": "Embedding models",
       "new": true
      },
      {
       "id": "1.2.6",
       "text": "Apply advanced text pre-processing techniques (for example, tokenization, domain-specific augmentation).",
       "short": "Text pre-processing",
       "new": true
      },
      {
       "id": "1.2.7",
       "text": "Prepare documents for Retrieval Augmented Generation (RAG) applications (for example, chunking strategies, metadata extraction).",
       "short": "RAG document prep",
       "new": true
      },
      {
       "id": "1.2.8",
       "text": "Mask, redact, and anonymize data.",
       "short": "Mask, redact, anonymize",
       "new": true
      },
      {
       "id": "1.2.9",
       "text": "Prepare data for FM fine-tuning, continuous pre-training, and model distillation.",
       "short": "Data for FM customization",
       "new": true
      }
     ]
    },
    {
     "id": "1.3",
     "name": "Validate data quality and manage bias",
     "skills": [
      {
       "id": "1.3.1",
       "text": "Validate data quality (for example, by using DataBrew, AWS Glue Data Quality).",
       "short": "Data quality validation",
       "new": false
      },
      {
       "id": "1.3.2",
       "text": "Label and annotate data.",
       "short": "Labeling and annotation",
       "new": false
      },
      {
       "id": "1.3.3",
       "text": "Identify and mitigate sources of bias in data by using AWS tools and techniques (for example, dataset splitting, shuffling, augmentation).",
       "short": "Bias mitigation",
       "new": false
      },
      {
       "id": "1.3.4",
       "text": "Optimize multimodal data distributions by applying bias metrics across numeric, text, and image assets.",
       "short": "Multimodal bias metrics",
       "new": true
      },
      {
       "id": "1.3.5",
       "text": "Resolve class imbalance in numeric, text, and image datasets.",
       "short": "Class imbalance",
       "new": false
      },
      {
       "id": "1.3.6",
       "text": "Validate AI training data integrity (for example, prompt-response pair validation, content safety screening).",
       "short": "Training data integrity",
       "new": true
      },
      {
       "id": "1.3.7",
       "text": "Clean data (for example, by detecting outliers, imputing missing data, deduplication).",
       "short": "Data cleaning",
       "new": true
      }
     ]
    }
   ]
  },
  {
   "id": 2,
   "name": "ML Model and Foundation Model (FM) Development",
   "weight": 24,
   "previousWeight": 26,
   "tasks": [
    {
     "id": "2.1",
     "name": "Choose appropriate modeling approaches for ML and AI solutions",
     "skills": [
      {
       "id": "2.1.1",
       "text": "Evaluate and select appropriate FMs from Amazon Bedrock based on task requirements and performance criteria.",
       "short": "Select Bedrock FMs",
       "new": true
      },
      {
       "id": "2.1.2",
       "text": "Identify fine-tuning strategies for pre-trained FMs to meet business needs.",
       "short": "Fine-tuning strategies",
       "new": true
      },
      {
       "id": "2.1.3",
       "text": "Compare and select appropriate ML models, generative AI (GenAI) models, algorithms, and solution templates to meet business needs (for example, interpretability, domain-specific performance, latency).",
       "short": "Compare models and algorithms",
       "new": false
      },
      {
       "id": "2.1.4",
       "text": "Evaluate tradeoffs between custom solutions, managed services, pre-trained models, and FMs to meet business needs.",
       "short": "Custom vs managed vs FM",
       "new": true
      },
      {
       "id": "2.1.5",
       "text": "Select Retrieval Augmented Generation (RAG) architecture patterns based on use case requirements.",
       "short": "RAG architecture patterns",
       "new": true
      },
      {
       "id": "2.1.6",
       "text": "Assess tradeoffs between ML model performance, training time, and cost.",
       "short": "ML performance vs time vs cost",
       "new": false
      },
      {
       "id": "2.1.7",
       "text": "Assess tradeoffs between AI model performance, latency, and cost.",
       "short": "AI performance vs latency vs cost",
       "new": true
      },
      {
       "id": "2.1.8",
       "text": "Apply AWS AI services to solve specific business problems (for example, Amazon Textract, Amazon Rekognition, Amazon Comprehend, Amazon Transcribe).",
       "short": "AWS AI services",
       "new": false
      }
     ]
    },
    {
     "id": "2.2",
     "name": "Train, fine-tune, and customize models for ML and AI solutions",
     "skills": [
      {
       "id": "2.2.1",
       "text": "Apply Amazon SageMaker AI built-in algorithms and common ML libraries.",
       "short": "Built-in algorithms",
       "new": false
      },
      {
       "id": "2.2.2",
       "text": "Configure SageMaker AI script mode with supported frameworks for simplicity and performance.",
       "short": "Script mode",
       "new": false
      },
      {
       "id": "2.2.3",
       "text": "Implement hyperparameter optimization (for example, SageMaker AI automatic model tuning [AMT]).",
       "short": "Hyperparameter optimization",
       "new": false
      },
      {
       "id": "2.2.4",
       "text": "Implement training time reduction techniques (for example, early stopping, distributed training).",
       "short": "Training time reduction",
       "new": false
      },
      {
       "id": "2.2.5",
       "text": "Prevent model overfitting, underfitting, and catastrophic forgetting.",
       "short": "Overfitting and forgetting",
       "new": false
      },
      {
       "id": "2.2.6",
       "text": "Combine multiple ML models to improve performance or reduce cost.",
       "short": "Ensembles",
       "new": false
      },
      {
       "id": "2.2.7",
       "text": "Adjust fundamental hyperparameters (for example, epoch, steps, batch size).",
       "short": "Fundamental hyperparameters",
       "new": false
      },
      {
       "id": "2.2.8",
       "text": "Apply customization techniques for AI solutions (for example, task-specific prompt engineering, fine-tuning).",
       "short": "Prompt engineering and fine-tuning",
       "new": true
      },
      {
       "id": "2.2.9",
       "text": "Optimize retrieval components and embedding models.",
       "short": "Retrieval and embedding optimization",
       "new": true
      }
     ]
    },
    {
     "id": "2.3",
     "name": "Analyze and evaluate the performance of ML and AI systems",
     "skills": [
      {
       "id": "2.3.1",
       "text": "Perform reproducible experiments (for example, by using MLflow on SageMaker AI, Amazon Bedrock evaluations, Amazon Bedrock Prompt Management).",
       "short": "Reproducible experiments",
       "new": false
      },
      {
       "id": "2.3.2",
       "text": "Create model performance baselines and implement drift detection.",
       "short": "Baselines and drift",
       "new": false
      },
      {
       "id": "2.3.3",
       "text": "Compare the performance of shadow variants to production variants.",
       "short": "Shadow variants",
       "new": false
      },
      {
       "id": "2.3.4",
       "text": "Explain model outputs.",
       "short": "Explain model outputs",
       "new": false
      },
      {
       "id": "2.3.5",
       "text": "Debug model convergence issues.",
       "short": "Convergence debugging",
       "new": false
      },
      {
       "id": "2.3.6",
       "text": "Apply comprehensive model evaluation techniques for traditional ML and GenAI models.",
       "short": "Model evaluation",
       "new": false
      },
      {
       "id": "2.3.7",
       "text": "Implement integrated human evaluation frameworks (for example, human-in-the-loop workflows, text generation quality assessment).",
       "short": "Human evaluation",
       "new": true
      },
      {
       "id": "2.3.8",
       "text": "Apply natural language processing (NLP) evaluation metrics (for example, bilingual evaluation understudy [BLEU], Recall-Oriented Understudy for Gisting Evaluation [ROUGE], BERTScore, semantic similarity).",
       "short": "NLP metrics",
       "new": true
      },
      {
       "id": "2.3.9",
       "text": "Perform AI evaluation (for example, model output assessment, content quality validation, bias detection, LLM-as-a-judge frameworks).",
       "short": "AI evaluation and LLM-as-a-judge",
       "new": true
      },
      {
       "id": "2.3.10",
       "text": "Configure RAG system monitoring, including retrieval accuracy assessment.",
       "short": "RAG monitoring",
       "new": true
      }
     ]
    }
   ]
  },
  {
   "id": 3,
   "name": "Deployment and Orchestration of ML and AI Workflows",
   "weight": 24,
   "previousWeight": 22,
   "tasks": [
    {
     "id": "3.1",
     "name": "Manage deployment infrastructure for ML and AI model types",
     "skills": [
      {
       "id": "3.1.1",
       "text": "Select appropriate compute environments and deployment targets.",
       "short": "Compute and targets",
       "new": false
      },
      {
       "id": "3.1.2",
       "text": "Select deployment orchestrators and multi-model or multi-container deployment strategies.",
       "short": "Orchestrators, multi-model/container",
       "new": false
      },
      {
       "id": "3.1.3",
       "text": "Select model inference strategies (for example, real-time and batch processing).",
       "short": "Inference strategies",
       "new": false
      },
      {
       "id": "3.1.4",
       "text": "Evaluate and select appropriate foundation model (FM) deployment options.",
       "short": "FM deployment options",
       "new": true
      },
      {
       "id": "3.1.5",
       "text": "Deploy models that were built outside of AWS into AWS environments (for example, Amazon SageMaker AI, Amazon Bedrock Custom Model Import).",
       "short": "Import external models",
       "new": true
      },
      {
       "id": "3.1.6",
       "text": "Deploy and configure agents for specific tasks, integration with other services and tools, and agent communication protocols.",
       "short": "Agents and protocols",
       "new": true
      },
      {
       "id": "3.1.7",
       "text": "Configure FM deployment, model hosting, and resource allocation.",
       "short": "FM hosting and resources",
       "new": true
      },
      {
       "id": "3.1.8",
       "text": "Apply Retrieval Augmented Generation (RAG) system configurations (for example, retrieval strategies, reranking).",
       "short": "RAG retrieval and reranking",
       "new": true
      }
     ]
    },
    {
     "id": "3.2",
     "name": "Provision and configure resources for ML and AI workloads based on existing architecture and requirements",
     "skills": [
      {
       "id": "3.2.1",
       "text": "Optimize resource provisioning between on-demand and provisioned resources for performance and cost efficiency.",
       "short": "On-demand vs provisioned",
       "new": false
      },
      {
       "id": "3.2.2",
       "text": "Automate compute resource provisioning with integrated communication between stacks and orchestration services.",
       "short": "Automated provisioning",
       "new": false
      },
      {
       "id": "3.2.3",
       "text": "Build and maintain containers for ML and AI workloads.",
       "short": "Containers",
       "new": false
      },
      {
       "id": "3.2.4",
       "text": "Configure SageMaker AI endpoints within VPC network environments.",
       "short": "Endpoints in a VPC",
       "new": false
      },
      {
       "id": "3.2.5",
       "text": "Deploy and host models programmatically (for example, by using the SageMaker AI SDK for Python, AWS CLI, Boto3).",
       "short": "Programmatic deployment",
       "new": false
      },
      {
       "id": "3.2.6",
       "text": "Select specific metrics for auto scaling implementations.",
       "short": "Auto scaling metrics",
       "new": false
      },
      {
       "id": "3.2.7",
       "text": "Create and manage Amazon Bedrock knowledge bases with vector database configurations, document indexing, and retrieval optimization.",
       "short": "Bedrock knowledge bases",
       "new": true
      },
      {
       "id": "3.2.8",
       "text": "Implement retrieval pipelines to meet business needs.",
       "short": "Retrieval pipelines",
       "new": true
      },
      {
       "id": "3.2.9",
       "text": "Implement agent state management systems.",
       "short": "Agent state management",
       "new": true
      },
      {
       "id": "3.2.10",
       "text": "Implement AI-specific resource scaling for GPU workloads.",
       "short": "GPU scaling",
       "new": true
      },
      {
       "id": "3.2.11",
       "text": "Deploy agentic workflow infrastructure.",
       "short": "Agentic workflow infrastructure",
       "new": true
      }
     ]
    },
    {
     "id": "3.3",
     "name": "Implement automated orchestration and continuous integration and continuous delivery (CI/CD) pipelines for MLOps and AI workloads",
     "skills": [
      {
       "id": "3.3.1",
       "text": "Implement automated deployment strategies and rollback actions.",
       "short": "Deployment strategies and rollback",
       "new": false
      },
      {
       "id": "3.3.2",
       "text": "Configure and troubleshoot AWS CodeBuild, AWS CodeCommit, AWS CodeDeploy, AWS CodePipeline, and AWS CodeConnections.",
       "short": "AWS developer tools",
       "new": false
      },
      {
       "id": "3.3.3",
       "text": "Configure training and inference jobs.",
       "short": "Training and inference jobs",
       "new": false
      },
      {
       "id": "3.3.4",
       "text": "Configure automated testing strategies within CI/CD pipelines for traditional ML and AI workloads.",
       "short": "Automated testing in CI/CD",
       "new": false
      },
      {
       "id": "3.3.5",
       "text": "Build and integrate mechanisms to re-train models.",
       "short": "Retraining mechanisms",
       "new": false
      },
      {
       "id": "3.3.6",
       "text": "Manage model versions for repeatability and audits (for example, SageMaker Model Registry, MLflow on SageMaker AI).",
       "short": "Model versioning",
       "new": false
      },
      {
       "id": "3.3.7",
       "text": "Manage prompts (for example, Amazon Bedrock Prompt Management).",
       "short": "Prompt management",
       "new": true
      },
      {
       "id": "3.3.8",
       "text": "Implement automated agent deployment pipelines and agent version management.",
       "short": "Agent deployment pipelines",
       "new": true
      },
      {
       "id": "3.3.9",
       "text": "Implement AI model testing frameworks, including prompt testing.",
       "short": "Prompt and model testing",
       "new": true
      },
      {
       "id": "3.3.10",
       "text": "Configure FM deployment automation with fine-tuned model versioning.",
       "short": "Fine-tuned FM versioning",
       "new": true
      },
      {
       "id": "3.3.11",
       "text": "Configure AI-specific pipeline orchestration for RAG system updates and knowledge base refresh cycles.",
       "short": "RAG refresh pipelines",
       "new": true
      }
     ]
    }
   ]
  },
  {
   "id": 4,
   "name": "Operating, Monitoring, and Securing ML and AI Solutions",
   "weight": 24,
   "previousWeight": 24,
   "tasks": [
    {
     "id": "4.1",
     "name": "Monitor ML and AI model inference and performance",
     "skills": [
      {
       "id": "4.1.1",
       "text": "Monitor model performance in production by using Amazon CloudWatch generative AI observability, Amazon Bedrock Model Evaluation, and drift detection pipelines.",
       "short": "Production monitoring",
       "new": false
      },
      {
       "id": "4.1.2",
       "text": "Monitor workflows to detect anomalies or errors in data processing or model inference.",
       "short": "Workflow anomalies",
       "new": false
      },
      {
       "id": "4.1.3",
       "text": "Detect changes in data distribution that can affect model performance.",
       "short": "Data distribution changes",
       "new": false
      },
      {
       "id": "4.1.4",
       "text": "Monitor model performance in production by using A/B testing.",
       "short": "A/B testing",
       "new": false
      },
      {
       "id": "4.1.5",
       "text": "Monitor and automate the management of agent performance and coordination (for example, coordination failure detection, truncated streaming, tool failures).",
       "short": "Agent performance monitoring",
       "new": true
      },
      {
       "id": "4.1.6",
       "text": "Configure AI-specific performance monitoring for foundation models (FMs), such as Amazon Bedrock evaluations.",
       "short": "FM performance monitoring",
       "new": true
      }
     ]
    },
    {
     "id": "4.2",
     "name": "Optimize and manage ML and AI infrastructure costs and performance",
     "skills": [
      {
       "id": "4.2.1",
       "text": "Select inference instance families to optimize performance and cost.",
       "short": "Inference instance families",
       "new": false
      },
      {
       "id": "4.2.2",
       "text": "Configure and use tools to troubleshoot and analyze resources (for example, Amazon CloudWatch, Amazon Bedrock AgentCore Observability, AWS X-Ray).",
       "short": "Troubleshooting tools",
       "new": false
      },
      {
       "id": "4.2.3",
       "text": "Set up dashboards to monitor performance metrics.",
       "short": "Dashboards",
       "new": false
      },
      {
       "id": "4.2.4",
       "text": "Optimize capacity for cost, performance, and reliability.",
       "short": "Capacity optimization",
       "new": false
      },
      {
       "id": "4.2.5",
       "text": "Optimize costs and set cost quotas by using appropriate cost management tools.",
       "short": "Cost tools and quotas",
       "new": false
      },
      {
       "id": "4.2.6",
       "text": "Optimize infrastructure costs by selecting purchasing options.",
       "short": "Purchasing options",
       "new": false
      },
      {
       "id": "4.2.7",
       "text": "Evaluate cost implications of using FMs for inference in production.",
       "short": "FM inference cost",
       "new": true
      },
      {
       "id": "4.2.8",
       "text": "Monitor agent resource consumption patterns.",
       "short": "Agent resource consumption",
       "new": true
      },
      {
       "id": "4.2.9",
       "text": "Manage FM inference costs with usage optimization.",
       "short": "FM usage optimization",
       "new": true
      },
      {
       "id": "4.2.10",
       "text": "Monitor AI-specific cost patterns (for example, token usage optimization, embedding computation costs, vector database storage optimization).",
       "short": "AI cost patterns",
       "new": true
      }
     ]
    },
    {
     "id": "4.3",
     "name": "Secure ML and AI workloads and model endpoints",
     "skills": [
      {
       "id": "4.3.1",
       "text": "Secure continuous integration and continuous delivery (CI/CD) pipelines by checking for code and image vulnerabilities (for example, by using Amazon CodeGuru, Amazon Inspector).",
       "short": "Pipeline vulnerability scanning",
       "new": true
      },
      {
       "id": "4.3.2",
       "text": "Configure least privilege access to ML and AI artifacts.",
       "short": "Least privilege on artifacts",
       "new": false
      },
      {
       "id": "4.3.3",
       "text": "Configure IAM policies and roles for users and applications in ML and AI systems.",
       "short": "IAM policies and roles",
       "new": false
      },
      {
       "id": "4.3.4",
       "text": "Configure comprehensive monitoring, auditing, compliance, and logging for ML and AI systems (for example, AWS CloudTrail, AWS Config).",
       "short": "Auditing and compliance",
       "new": false
      },
      {
       "id": "4.3.5",
       "text": "Troubleshoot and debug security issues in ML and AI systems.",
       "short": "Security troubleshooting",
       "new": false
      },
      {
       "id": "4.3.6",
       "text": "Create VPCs, subnets, and security groups to securely isolate ML and AI systems.",
       "short": "Network isolation",
       "new": false
      },
      {
       "id": "4.3.7",
       "text": "Identify and mitigate security risks and vulnerabilities in ML and AI systems.",
       "short": "Security risks",
       "new": false
      },
      {
       "id": "4.3.8",
       "text": "Select the appropriate credential type to access FMs (for example, Amazon Bedrock API keys, IAM credentials).",
       "short": "FM credential types",
       "new": true
      },
      {
       "id": "4.3.9",
       "text": "Implement safeguards and sensitive data protection to meet application requirements and responsible AI policies (for example, by using Amazon Bedrock Guardrails).",
       "short": "Guardrails and responsible AI",
       "new": true
      }
     ]
    }
   ]
  }
 ],
 "removedTopics": [
  {
   "task": "1.3",
   "text": "Configuring data to load into the model training resource (for example, Amazon EFS, Amazon FSx)"
  },
  {
   "task": "2.2",
   "text": "Using custom datasets to fine-tune pre-trained models (for example, Amazon Bedrock, SageMaker JumpStart)"
  },
  {
   "task": "2.2",
   "text": "Reducing model size (for example, by altering data types, pruning, updating feature selection, compression)"
  },
  {
   "task": "3.1",
   "text": "Methods to optimize models on edge devices (for example, SageMaker Neo)"
  },
  {
   "task": "3.2",
   "text": "Bring your own container (BYOC) with SageMaker"
  },
  {
   "task": "4.2",
   "text": "Monitoring infrastructure (for example, by using Amazon EventBridge events)"
  },
  {
   "task": "4.2",
   "text": "Troubleshooting capacity concerns that involve cost and performance (for example, provisioned concurrency, service quotas, auto scaling)"
  }
 ],
 "inScope": {
  "Analytics": [
   "Amazon Athena",
   "Amazon Data Firehose",
   "Amazon EMR",
   "AWS Glue",
   "AWS Glue DataBrew",
   "AWS Glue Data Quality",
   "Amazon Kinesis",
   "AWS Lake Formation",
   "Amazon Managed Service for Apache Flink",
   "Amazon OpenSearch Service",
   "AWS Quick",
   "Amazon Redshift"
  ],
  "Application Integration": [
   "Amazon EventBridge",
   "Amazon Managed Workflows for Apache Airflow (Amazon MWAA)",
   "Amazon SNS",
   "Amazon SQS",
   "AWS Step Functions"
  ],
  "Cloud Financial Management": [
   "AWS Billing and Cost Management",
   "AWS Budgets",
   "AWS Cost Explorer"
  ],
  "Compute": [
   "AWS Batch",
   "Amazon EC2",
   "AWS Lambda"
  ],
  "Containers": [
   "Amazon ECR",
   "Amazon ECS",
   "Amazon EKS"
  ],
  "Database": [
   "Amazon DocumentDB",
   "Amazon DynamoDB",
   "Amazon ElastiCache",
   "Amazon Neptune",
   "Amazon RDS"
  ],
  "Developer Tools": [
   "AWS CDK",
   "AWS CodeArtifact",
   "AWS CodeBuild",
   "AWS CodeCommit",
   "AWS CodeConnections",
   "AWS CodeDeploy",
   "AWS CodePipeline",
   "AWS X-Ray"
  ],
  "Machine Learning and Artificial Intelligence": [
   "Amazon Bedrock",
   "Amazon Bedrock AgentCore",
   "Amazon CodeGuru",
   "Amazon Comprehend",
   "Amazon Comprehend Medical",
   "Amazon DevOps Guru",
   "AWS HealthLake",
   "Amazon Lex",
   "Amazon Personalize",
   "Amazon Polly",
   "Amazon Rekognition",
   "Amazon SageMaker AI",
   "Amazon Textract",
   "Amazon Transcribe",
   "Amazon Translate"
  ],
  "Management and Governance": [
   "AWS Auto Scaling",
   "AWS CloudFormation",
   "AWS CloudTrail",
   "Amazon CloudWatch",
   "AWS Compute Optimizer",
   "AWS Config",
   "AWS Organizations",
   "AWS Service Catalog",
   "AWS Systems Manager",
   "AWS Trusted Advisor"
  ],
  "Media": [
   "Amazon Kinesis Video Streams"
  ],
  "Migration and Transfer": [
   "AWS DataSync"
  ],
  "Networking and Content Delivery": [
   "Amazon API Gateway",
   "Amazon CloudFront",
   "AWS Direct Connect",
   "Amazon VPC"
  ],
  "Security, Identity, and Compliance": [
   "IAM",
   "Amazon Inspector",
   "AWS KMS",
   "Amazon Macie",
   "AWS Secrets Manager"
  ],
  "Storage": [
   "Amazon EBS",
   "Amazon EFS",
   "Amazon FSx",
   "Amazon S3",
   "Amazon S3 Glacier",
   "AWS Storage Gateway"
  ]
 },
 "outOfScope": {
  "Analytics": [
   "AWS Clean Rooms",
   "Amazon DataZone",
   "Amazon FinSpace"
  ],
  "Application Integration": [
   "Amazon AppFlow",
   "Amazon MQ",
   "Amazon Simple Workflow Service (Amazon SWF)"
  ],
  "Business Applications": [
   "Amazon Connect",
   "Amazon Honeycode",
   "Amazon SES",
   "AWS Supply Chain",
   "AWS Wickr",
   "Amazon WorkDocs",
   "Amazon WorkMail"
  ],
  "Cloud Financial Management": [
   "AWS Application Cost Profiler"
  ],
  "Compute": [
   "AWS App Runner",
   "AWS Elastic Beanstalk",
   "Amazon Lightsail",
   "AWS Outposts"
  ],
  "Containers": [
   "Red Hat OpenShift Service on AWS (ROSA)"
  ],
  "Customer Enablement": [
   "AWS Activate for startups",
   "AWS IQ",
   "AWS re:Post Private"
  ],
  "Developer Tools": [
   "AWS Infrastructure Composer",
   "AWS CloudShell",
   "Amazon CodeCatalyst",
   "AWS Fault Injection Service"
  ],
  "End User Computing": [
   "Amazon AppStream 2.0",
   "Amazon WorkSpaces",
   "Amazon WorkSpaces Secure Browser",
   "Amazon WorkSpaces Thin Client"
  ],
  "Frontend Web and Mobile": [
   "AWS Amplify",
   "AWS Device Farm",
   "Amazon Location Service"
  ],
  "Internet of Things (IoT)": [
   "FreeRTOS",
   "AWS IoT 1-Click",
   "AWS IoT Core",
   "AWS IoT Device Defender",
   "AWS IoT Device Management",
   "AWS IoT Events",
   "AWS IoT FleetWise",
   "AWS IoT Greengrass",
   "AWS IoT RoboRunner",
   "AWS IoT SiteWise",
   "AWS IoT TwinMaker"
  ],
  "Machine Learning and Artificial Intelligence": [
   "AWS DeepRacer",
   "AWS HealthImaging",
   "AWS HealthOmics"
  ],
  "Management and Governance": [
   "AWS AppConfig",
   "AWS Control Tower",
   "AWS Launch Wizard",
   "AWS License Manager",
   "Amazon Managed Grafana",
   "AWS Proton",
   "AWS Resilience Hub",
   "AWS Resource Explorer",
   "AWS Telco Network Builder",
   "AWS User Notifications"
  ],
  "Media": [
   "Amazon Elastic Transcoder",
   "AWS Elemental Appliances and Software",
   "AWS Elemental MediaConnect",
   "AWS Elemental MediaConvert",
   "AWS Elemental MediaLive",
   "AWS Elemental MediaPackage",
   "AWS Elemental MediaStore",
   "AWS Elemental MediaTailor",
   "Amazon Interactive Video Service (Amazon IVS)",
   "Amazon Nimble Studio"
  ],
  "Migration and Transfer": [
   "AWS Application Discovery Service",
   "AWS Application Migration Service",
   "AWS Mainframe Modernization"
  ],
  "Network and Content Delivery": [
   "AWS App Mesh",
   "AWS Cloud Map",
   "AWS Global Accelerator",
   "AWS Private 5G",
   "Amazon Route 53",
   "Amazon Route 53 Application Recovery Controller",
   "Amazon VPC IP Address Manager (IPAM)"
  ],
  "Security, Identity, and Compliance": [
   "AWS Artifact",
   "AWS Audit Manager",
   "AWS Certificate Manager (ACM)",
   "AWS CloudHSM",
   "Amazon Cognito",
   "Amazon Detective",
   "AWS Firewall Manager",
   "Amazon GuardDuty",
   "AWS Payment Cryptography",
   "AWS Private Certificate Authority",
   "AWS Resource Access Manager (AWS RAM)",
   "AWS Security Hub",
   "AWS Security Hub CSPM",
   "AWS Shield",
   "AWS Signer",
   "Amazon Verified Permissions",
   "AWS WAF"
  ],
  "Storage": [
   "AWS Elastic Disaster Recovery"
  ]
 }
});
