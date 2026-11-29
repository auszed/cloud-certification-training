addVisuals([
 {
  "id": "ai-layers",
  "kind": "compare",
  "title": "AI, ML, deep learning, GenAI and agentic AI",
  "columns": [
   {
    "id": "ai",
    "label": "Artificial intelligence"
   },
   {
    "id": "ml",
    "label": "Machine learning"
   },
   {
    "id": "dl",
    "label": "Deep learning"
   },
   {
    "id": "genai",
    "label": "Generative AI"
   },
   {
    "id": "agentic",
    "label": "Agentic AI"
   }
  ],
  "rows": [
   {
    "label": "What it is",
    "cells": [
     "Any technique that lets computers do tasks that normally need human intelligence",
     "A part of AI where models learn patterns from data instead of following hand-written rules",
     "A part of ML that uses neural networks with many layers",
     "Deep learning models (foundation models) that create new content such as text, images or code",
     "Systems where AI agents plan, use tools and take actions toward a goal with little human input"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "A chess program or a rules-based assistant",
     "Predicting house prices from past sales",
     "Recognizing faces in photos",
     "Writing a product description from a prompt",
     "An agent that books travel by calling several APIs"
    ]
   }
  ],
  "caption": "Each is a subset of the one before: AI > ML > deep learning > GenAI; agentic AI builds on GenAI models."
 },
 {
  "id": "learning-types",
  "kind": "compare",
  "title": "Types of machine learning",
  "columns": [
   {
    "id": "supervised",
    "label": "Supervised"
   },
   {
    "id": "unsupervised",
    "label": "Unsupervised"
   },
   {
    "id": "semi",
    "label": "Semi-supervised"
   },
   {
    "id": "reinforcement",
    "label": "Reinforcement"
   }
  ],
  "rows": [
   {
    "label": "Data",
    "cells": [
     "Labeled examples (input plus the right answer)",
     "Unlabeled data",
     "A little labeled and a lot of unlabeled data",
     "No fixed dataset; an agent acts in an environment and gets rewards"
    ],
    "key": true
   },
   {
    "label": "Used for",
    "cells": [
     "Classification and regression, such as spam or price prediction",
     "Clustering, anomaly detection, finding patterns",
     "When labeling everything is too costly",
     "Robotics, games, route planning; also RLHF for language models"
    ]
   }
  ],
  "caption": "Labels decide the type: with labels it is supervised, without labels unsupervised, with rewards reinforcement."
 },
 {
  "id": "data-kinds",
  "kind": "compare",
  "title": "Kinds of data in AI",
  "columns": [
   {
    "id": "labeled",
    "label": "Labeled"
   },
   {
    "id": "unlabeled",
    "label": "Unlabeled"
   },
   {
    "id": "tabular",
    "label": "Tabular"
   },
   {
    "id": "timeseries",
    "label": "Time-series"
   },
   {
    "id": "image",
    "label": "Image"
   },
   {
    "id": "text",
    "label": "Text"
   }
  ],
  "rows": [
   {
    "label": "What it is",
    "cells": [
     "Each record has a known answer (label)",
     "Records with no answer attached",
     "Rows and columns, like a spreadsheet or table",
     "Values recorded in time order",
     "Pixels from photos, scans or video frames",
     "Words in documents, chats or reviews"
    ],
    "key": true
   },
   {
    "label": "Structured?",
    "cells": [
     "Either",
     "Either",
     "Structured",
     "Structured",
     "Unstructured",
     "Unstructured"
    ]
   }
  ],
  "caption": "Structured data fits a fixed schema; unstructured data (images, text, audio) does not."
 },
 {
  "id": "inference-types",
  "kind": "compare",
  "title": "Ways to get predictions (inference)",
  "columns": [
   {
    "id": "realtime",
    "label": "Real-time"
   },
   {
    "id": "serverless",
    "label": "Serverless"
   },
   {
    "id": "async",
    "label": "Asynchronous"
   },
   {
    "id": "batch",
    "label": "Batch"
   }
  ],
  "rows": [
   {
    "label": "How it works",
    "cells": [
     "A persistent endpoint answers each request in milliseconds",
     "An endpoint with no servers to manage that scales with traffic, even to zero",
     "Requests are queued and processed; results are stored for later",
     "A job runs predictions on a whole dataset at once"
    ],
    "key": true
   },
   {
    "label": "Good for",
    "cells": [
     "Interactive, low-latency apps such as fraud checks at checkout",
     "Traffic with idle periods that can tolerate cold starts",
     "Large payloads (up to 1 GB) or long processing (up to one hour)",
     "Scoring many records overnight when no one waits for an answer"
    ]
   }
  ],
  "caption": "Someone waiting: real-time. Spiky traffic: serverless. Big or slow requests: asynchronous. Whole dataset: batch."
 },
 {
  "id": "ml-techniques",
  "kind": "compare",
  "title": "Choosing an ML technique",
  "columns": [
   {
    "id": "regression",
    "label": "Regression"
   },
   {
    "id": "classification",
    "label": "Classification"
   },
   {
    "id": "clustering",
    "label": "Clustering"
   },
   {
    "id": "rules",
    "label": "No ML (rules)"
   }
  ],
  "rows": [
   {
    "label": "Output",
    "cells": [
     "A number",
     "A category (label)",
     "Groups of similar items",
     "An exact, fixed outcome"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "Forecast next month's sales in dollars",
     "Is this email spam or not?",
     "Group customers by buying habits with no labels",
     "Apply a tax rate that the law defines exactly"
    ]
   }
  ],
  "caption": "Number: regression. Category: classification. Unknown groups: clustering. A fixed answer or a low benefit: skip ML."
 },
 {
  "id": "aws-ai-services",
  "kind": "compare",
  "title": "AWS managed AI services",
  "columns": [
   {
    "id": "sagemaker",
    "label": "Amazon SageMaker AI"
   },
   {
    "id": "transcribe",
    "label": "Amazon Transcribe"
   },
   {
    "id": "translate",
    "label": "Amazon Translate"
   },
   {
    "id": "comprehend",
    "label": "Amazon Comprehend"
   },
   {
    "id": "lex",
    "label": "Amazon Lex"
   },
   {
    "id": "polly",
    "label": "Amazon Polly"
   },
   {
    "id": "rekognition",
    "label": "Amazon Rekognition"
   },
   {
    "id": "textract",
    "label": "Amazon Textract"
   },
   {
    "id": "personalize",
    "label": "Amazon Personalize"
   }
  ],
  "rows": [
   {
    "label": "Does",
    "cells": [
     "Build, train and deploy your own ML models",
     "Speech to text",
     "Translates text between languages",
     "Finds sentiment, entities, key phrases and topics in text",
     "Builds voice and text chatbots",
     "Text to lifelike speech",
     "Analyzes images and videos (objects, faces, text)",
     "Extracts text, forms and tables from documents",
     "Real-time personalized recommendations"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "A custom churn model",
     "Captions for call recordings",
     "A website in Spanish and French",
     "Positive or negative reviews",
     "An order-status bot",
     "Read news articles aloud",
     "Find unsafe images",
     "Read fields from invoices",
     "Products you may like"
    ]
   }
  ],
  "caption": "Pre-trained AI services need no ML expertise; SageMaker AI is for building your own models."
 },
 {
  "id": "ml-pipeline",
  "kind": "compare",
  "title": "Phases of the ML lifecycle",
  "columns": [
   {
    "id": "goal",
    "label": "Business goal"
   },
   {
    "id": "frame",
    "label": "ML problem framing"
   },
   {
    "id": "data",
    "label": "Data processing"
   },
   {
    "id": "develop",
    "label": "Model development"
   },
   {
    "id": "deploy",
    "label": "Deployment"
   },
   {
    "id": "monitor",
    "label": "Monitoring"
   }
  ],
  "rows": [
   {
    "label": "What happens",
    "cells": [
     "Define the problem, the value and how success is measured",
     "Decide what to predict (the label) and which metric to optimize",
     "Collect, clean and prepare data; feature engineering",
     "Train, tune and evaluate models",
     "Put the model behind an endpoint or batch job to make predictions",
     "Watch quality and drift; trigger retraining"
    ],
    "key": true
   },
   {
    "label": "AWS example",
    "cells": [
     "Amazon Quick dashboards of business data",
     "Workshops with business and data teams",
     "Amazon S3, AWS Glue, AWS Glue DataBrew",
     "Amazon SageMaker AI training jobs",
     "SageMaker AI endpoints, Amazon Bedrock",
     "SageMaker Model Monitor, Amazon CloudWatch"
    ]
   }
  ],
  "caption": "The phases form a loop: monitoring results feed back into data processing and retraining."
 },
 {
  "id": "model-sources",
  "kind": "compare",
  "title": "Where a model comes from and how it is served",
  "columns": [
   {
    "id": "managed",
    "label": "Managed API (Amazon Bedrock)"
   },
   {
    "id": "jumpstart",
    "label": "Open source pre-trained (SageMaker JumpStart)"
   },
   {
    "id": "selfhost",
    "label": "Self-hosted endpoint (SageMaker AI)"
   },
   {
    "id": "custom",
    "label": "Custom model trained from scratch"
   }
  ],
  "rows": [
   {
    "label": "What it is",
    "cells": [
     "Call FMs from Amazon and other providers through one API; no servers",
     "Ready pre-trained models you deploy and can fine-tune in your account",
     "You pick the instances and container that serve your model",
     "You collect data and train a model of your own design"
    ],
    "key": true
   },
   {
    "label": "Tradeoff",
    "cells": [
     "Fastest start, pay per use, less control over hosting",
     "Quick start with more control; you pay for the instances",
     "Most control over hardware and network; you size and scale it",
     "Most data, time and cost; full control of the model"
    ]
   }
  ],
  "caption": "Start from a pre-trained model when you can; train from scratch only for unique needs and data."
 },
 {
  "id": "aws-ai-tools",
  "kind": "compare",
  "title": "AWS tools along the AI lifecycle",
  "columns": [
   {
    "id": "bedrock",
    "label": "Amazon Bedrock"
   },
   {
    "id": "quick",
    "label": "Amazon Quick"
   },
   {
    "id": "kiro",
    "label": "Kiro"
   },
   {
    "id": "sagemaker",
    "label": "Amazon SageMaker AI"
   },
   {
    "id": "jumpstart",
    "label": "SageMaker JumpStart"
   }
  ],
  "rows": [
   {
    "label": "Use it to",
    "cells": [
     "Build GenAI apps with foundation models through one API",
     "Ask questions, analyze data, build dashboards, automate tasks and do research with AI agents",
     "Turn prompts into specs, then code, docs and tests with AI agents",
     "Build, train, tune, deploy and monitor ML models",
     "Start from pre-trained and open source models"
    ],
    "key": true
   },
   {
    "label": "Who uses it",
    "cells": [
     "Developers",
     "Business users; no ML expertise needed",
     "Developers",
     "Data scientists and ML engineers",
     "Data scientists and developers"
    ]
   }
  ],
  "caption": "Quick for business users, Kiro for coding, Bedrock for GenAI apps, SageMaker AI for custom ML."
 },
 {
  "id": "mlops-concepts",
  "kind": "compare",
  "title": "MLOps concepts",
  "columns": [
   {
    "id": "experiment",
    "label": "Experimentation"
   },
   {
    "id": "repeat",
    "label": "Repeatable processes"
   },
   {
    "id": "scale",
    "label": "Scalable systems"
   },
   {
    "id": "debt",
    "label": "Technical debt"
   },
   {
    "id": "ready",
    "label": "Production readiness"
   },
   {
    "id": "monitor",
    "label": "Model monitoring"
   },
   {
    "id": "retrain",
    "label": "Re-training"
   }
  ],
  "rows": [
   {
    "label": "Means",
    "cells": [
     "Try and track many runs: data, code, parameters, results",
     "Pipelines that run the same steps the same way every time",
     "Infrastructure that grows with data and traffic",
     "Hidden cost of manual, one-off and undocumented work",
     "Tested, secure, observable and approved before release",
     "Watch data drift and model quality after release",
     "Train again on fresh data when quality drops or on a schedule"
    ],
    "key": true
   }
  ],
  "caption": "MLOps applies DevOps ideas to ML so models move from experiment to production and stay good."
 },
 {
  "id": "model-metrics",
  "kind": "compare",
  "title": "Model metrics and business metrics",
  "columns": [
   {
    "id": "accuracy",
    "label": "Accuracy"
   },
   {
    "id": "precision",
    "label": "Precision"
   },
   {
    "id": "recall",
    "label": "Recall"
   },
   {
    "id": "f1",
    "label": "F1 score"
   },
   {
    "id": "business",
    "label": "Business metrics"
   }
  ],
  "rows": [
   {
    "label": "Measures",
    "cells": [
     "Share of all predictions that are correct",
     "Of the items flagged positive, how many really are",
     "Of the real positives, how many were found",
     "Harmonic mean of precision and recall",
     "Cost per user, development cost, customer feedback, ROI"
    ],
    "key": true
   },
   {
    "label": "Use when",
    "cells": [
     "Classes are balanced",
     "False alarms are costly (good email marked as spam)",
     "Missing a positive is costly (missed fraud or disease)",
     "You need one score that balances both, often on imbalanced data",
     "Deciding if the model is worth it to the business"
    ]
   }
  ],
  "caption": "Accuracy misleads when one class is rare; pair model metrics with business metrics."
 },
 {
  "id": "genai-concepts",
  "kind": "compare",
  "title": "Core generative AI terms",
  "columns": [
   {
    "id": "token",
    "label": "Token"
   },
   {
    "id": "chunk",
    "label": "Chunking"
   },
   {
    "id": "embedding",
    "label": "Embedding"
   },
   {
    "id": "vector",
    "label": "Vector"
   },
   {
    "id": "transformer",
    "label": "Transformer LLM"
   },
   {
    "id": "multimodal",
    "label": "Multimodal model"
   },
   {
    "id": "diffusion",
    "label": "Diffusion model"
   }
  ],
  "rows": [
   {
    "label": "Means",
    "cells": [
     "A unit of text the model reads or writes: a word, part of a word or a symbol",
     "Splitting long documents into smaller pieces",
     "Turning text or images into numbers that capture meaning",
     "The list of numbers an embedding produces; close vectors mean similar meaning",
     "A large language model built on the transformer architecture, which uses attention over the whole input",
     "A model that takes or produces more than one type of data, such as text and images",
     "A model that creates images by starting from noise and removing it step by step"
    ],
    "key": true
   },
   {
    "label": "Why it matters",
    "cells": [
     "Pricing and limits are counted in tokens",
     "Chunks fit the context window and improve search",
     "Enables semantic search and RAG",
     "Stored in vector databases for similarity search",
     "Powers chat, summarization and code generation",
     "Describe a photo or answer questions about a chart",
     "Text-to-image generation"
    ]
   }
  ],
  "caption": "Tokens are what you pay for; embeddings and vectors are how meaning is searched."
 },
 {
  "id": "fm-lifecycle",
  "kind": "compare",
  "title": "Foundation model lifecycle",
  "columns": [
   {
    "id": "data",
    "label": "Data selection"
   },
   {
    "id": "select",
    "label": "Model selection"
   },
   {
    "id": "pretrain",
    "label": "Pre-training"
   },
   {
    "id": "finetune",
    "label": "Fine-tuning"
   },
   {
    "id": "eval",
    "label": "Evaluation"
   },
   {
    "id": "deploy",
    "label": "Deployment"
   },
   {
    "id": "feedback",
    "label": "Feedback"
   }
  ],
  "rows": [
   {
    "label": "What happens",
    "cells": [
     "Gather large, diverse, high-quality data",
     "Choose an architecture or an existing model that fits the need",
     "Train on huge unlabeled data to learn general patterns",
     "Adapt the model to a task or domain with smaller labeled data",
     "Test quality, safety and fit with benchmarks and human review",
     "Make the model available to apps",
     "Use user feedback and monitoring to improve the next version"
    ],
    "key": true
   }
  ],
  "caption": "Most companies start from a pre-trained FM and only fine-tune, evaluate, deploy and collect feedback."
 },
 {
  "id": "token-pricing",
  "kind": "compare",
  "title": "How token-based pricing affects cost and speed",
  "columns": [
   {
    "id": "input",
    "label": "Input tokens"
   },
   {
    "id": "output",
    "label": "Output tokens"
   },
   {
    "id": "ondemand",
    "label": "On-demand"
   },
   {
    "id": "batch",
    "label": "Batch and Flex"
   },
   {
    "id": "pt",
    "label": "Provisioned Throughput"
   }
  ],
  "rows": [
   {
    "label": "What it is",
    "cells": [
     "Tokens in the prompt, including added documents and history",
     "Tokens the model generates in its response",
     "Pay per token with no commitment",
     "Lower price per token for work that can wait",
     "Buy a fixed level of throughput for a model"
    ],
    "key": true
   },
   {
    "label": "Effect",
    "cells": [
     "Longer prompts cost more and take longer to process",
     "Longer answers cost more and take longer to generate",
     "Good for variable or new workloads",
     "Cheaper, but results are not immediate",
     "Steady high volume or custom models; you pay for the reserved capacity"
    ]
   }
  ],
  "caption": "Shorter prompts, a lower maximum output length and batch processing all reduce token spend."
 },
 {
  "id": "context-window",
  "kind": "compare",
  "title": "What goes into the context window",
  "columns": [
   {
    "id": "system",
    "label": "System prompt"
   },
   {
    "id": "query",
    "label": "User query"
   },
   {
    "id": "profile",
    "label": "User profile"
   },
   {
    "id": "memory",
    "label": "Memory"
   },
   {
    "id": "tools",
    "label": "Tools and MCP servers"
   },
   {
    "id": "kb",
    "label": "Knowledge bases"
   }
  ],
  "rows": [
   {
    "label": "Purpose",
    "cells": [
     "Sets the model's role and core task",
     "The actual request or input",
     "Facts about the user, such as plan or history",
     "Earlier conversation so the model can follow along",
     "Lets the model look up or act on outside systems",
     "Retrieved documents (RAG) to ground the answer"
    ],
    "key": true
   }
  ],
  "caption": "Prompt engineering decides what to ask; context engineering decides what to show the model."
 },
 {
  "id": "agentic-concepts",
  "kind": "compare",
  "title": "Agentic AI building blocks",
  "columns": [
   {
    "id": "tools",
    "label": "Tool use"
   },
   {
    "id": "mcp",
    "label": "Model Context Protocol"
   },
   {
    "id": "memory",
    "label": "Memory"
   },
   {
    "id": "orchestration",
    "label": "Workflow orchestration"
   },
   {
    "id": "workflow",
    "label": "Workflow agents"
   },
   {
    "id": "collab",
    "label": "Multi-agent collaboration"
   }
  ],
  "rows": [
   {
    "label": "Means",
    "cells": [
     "The agent calls APIs, functions or code to get data or take actions",
     "An open standard that connects agents to external tools and data sources",
     "Short-term memory for the current conversation; long-term memory across sessions",
     "Running the steps of a task in order, with retries and checks",
     "A central coordinator agent delegates tasks to specialized agents in a set flow",
     "Peer agents with different roles share information and adapt together"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "Look up an order in a database",
     "Expose a ticketing system as tools any agent can use",
     "Remember a user's preferred language",
     "Book, confirm and notify in sequence",
     "A supervisor sends tasks to a research agent and a writer agent",
     "Agents negotiate a plan for a complex problem"
    ]
   }
  ],
  "caption": "Agents reason with an FM, act with tools, remember with memory and coordinate with other agents."
 },
 {
  "id": "genai-tradeoffs",
  "kind": "compare",
  "title": "Generative AI: strengths and weaknesses",
  "columns": [
   {
    "id": "adapt",
    "label": "Adaptability"
   },
   {
    "id": "respond",
    "label": "Responsiveness"
   },
   {
    "id": "converse",
    "label": "Conversation"
   },
   {
    "id": "generate",
    "label": "Content generation"
   },
   {
    "id": "halluc",
    "label": "Hallucination"
   },
   {
    "id": "interp",
    "label": "Interpretability"
   },
   {
    "id": "nondet",
    "label": "Nondeterminism"
   }
  ],
  "rows": [
   {
    "label": "Means",
    "cells": [
     "One model handles many tasks, guided by prompts, without retraining",
     "Answers in seconds, at any hour",
     "Natural back-and-forth dialogue in plain language",
     "Creates new text, images, code or audio",
     "Confident output that is false or made up",
     "Hard to explain why the model gave an answer",
     "The same prompt can give different answers"
    ],
    "key": true
   },
   {
    "label": "Type",
    "cells": [
     "Strength",
     "Strength",
     "Strength",
     "Strength",
     "Weakness",
     "Weakness",
     "Weakness"
    ]
   }
  ],
  "caption": "Ground answers, keep humans in the loop for important decisions, and test outputs to manage the weaknesses."
 },
 {
  "id": "model-selection",
  "kind": "compare",
  "title": "Factors for choosing a GenAI model",
  "columns": [
   {
    "id": "modality",
    "label": "Model type and modality"
   },
   {
    "id": "perf",
    "label": "Performance and capabilities"
   },
   {
    "id": "constraints",
    "label": "Constraints"
   },
   {
    "id": "compliance",
    "label": "Compliance"
   },
   {
    "id": "cost",
    "label": "Cost"
   },
   {
    "id": "latency",
    "label": "Latency"
   },
   {
    "id": "complexity",
    "label": "Model size and complexity"
   }
  ],
  "rows": [
   {
    "label": "Ask",
    "cells": [
     "Text, images, audio, video, embeddings? One type or several?",
     "How well does it do my task, languages and reasoning?",
     "Is the context window and output length enough?",
     "Is it available in my Region and allowed by my rules and licenses?",
     "What is the price per token or per hour at my volume?",
     "How fast must the answer arrive?",
     "Do I need a large model, or will a smaller, faster one do?"
    ],
    "key": true
   }
  ],
  "caption": "Pick the smallest model that meets quality, latency, compliance and cost needs."
 },
 {
  "id": "genai-business-metrics",
  "kind": "compare",
  "title": "Business metrics for GenAI applications",
  "columns": [
   {
    "id": "conversion",
    "label": "Conversion rate"
   },
   {
    "id": "arpu",
    "label": "Average revenue per user"
   },
   {
    "id": "clv",
    "label": "Customer lifetime value"
   },
   {
    "id": "roi",
    "label": "Return on investment"
   },
   {
    "id": "efficiency",
    "label": "Efficiency"
   },
   {
    "id": "accuracy",
    "label": "Accuracy"
   },
   {
    "id": "crossdomain",
    "label": "Cross-domain performance"
   }
  ],
  "rows": [
   {
    "label": "Measures",
    "cells": [
     "Share of visitors who complete a goal, such as a purchase",
     "Revenue divided by the number of users",
     "Total value a customer brings over time",
     "Gain compared with the cost of the solution",
     "Work done per hour or per person",
     "Share of answers that are correct",
     "How well one model works across different tasks or business areas"
    ],
    "key": true
   }
  ],
  "caption": "Tie each GenAI project to one or two business metrics measured before and after launch."
 },
 {
  "id": "genai-services",
  "kind": "compare",
  "title": "AWS services to build GenAI applications",
  "columns": [
   {
    "id": "bedrock",
    "label": "Amazon Bedrock"
   },
   {
    "id": "agentcore",
    "label": "Amazon Bedrock AgentCore"
   },
   {
    "id": "strands",
    "label": "Strands Agents"
   },
   {
    "id": "sagemaker",
    "label": "Amazon SageMaker AI"
   },
   {
    "id": "jumpstart",
    "label": "SageMaker JumpStart"
   },
   {
    "id": "quick",
    "label": "Amazon Quick"
   },
   {
    "id": "kiro",
    "label": "Kiro"
   }
  ],
  "rows": [
   {
    "label": "What it is",
    "cells": [
     "Fully managed access to FMs from Amazon and other providers through one API",
     "Services to deploy and run agents securely at scale with any framework and model",
     "Open source SDK to build agents with a model-driven approach",
     "Build, train, fine-tune and host your own models",
     "Hub of pre-trained and open source models to deploy and customize",
     "AI agents for business users: research, analytics, automation",
     "Agentic coding from specs to code and tests"
    ],
    "key": true
   },
   {
    "label": "Pick it when",
    "cells": [
     "You want FMs with no servers to manage",
     "Your agents need runtime, memory, identity, gateway or observability",
     "You are writing agent code in Python or TypeScript",
     "You need full control over training and hosting",
     "You want to start from an open model",
     "Business users need answers without code",
     "Developers want AI help building software"
    ]
   }
  ],
  "caption": "Bedrock for FMs, AgentCore to run agents, Strands to write them, SageMaker AI for full control."
 },
 {
  "id": "aws-genai-benefits",
  "kind": "compare",
  "title": "Why build GenAI on AWS",
  "columns": [
   {
    "id": "access",
    "label": "Accessibility"
   },
   {
    "id": "barrier",
    "label": "Lower barrier to entry"
   },
   {
    "id": "speed",
    "label": "Speed to market"
   },
   {
    "id": "costeff",
    "label": "Cost-effectiveness"
   },
   {
    "id": "security",
    "label": "Security and privacy"
   },
   {
    "id": "compliance",
    "label": "Compliance"
   },
   {
    "id": "shared",
    "label": "Shared responsibility"
   },
   {
    "id": "safety",
    "label": "Safety"
   }
  ],
  "rows": [
   {
    "label": "Means",
    "cells": [
     "Many models through one API; no ML expertise needed to start",
     "No infrastructure or model training needed to build an app",
     "Prototype and launch in weeks with managed services",
     "Pay per use instead of buying hardware",
     "Encryption, IAM, private connectivity; Bedrock does not use your content to improve base models or share it with model providers",
     "Services in scope for programs such as SOC and ISO",
     "AWS secures the infrastructure; you secure your data, access and app",
     "Tools such as Amazon Bedrock Guardrails filter harmful content"
    ],
    "key": true
   }
  ],
  "caption": "Managed services shorten the path from idea to production while AWS handles the infrastructure."
 },
 {
  "id": "inference-params",
  "kind": "compare",
  "title": "Inference parameters",
  "columns": [
   {
    "id": "temperature",
    "label": "Temperature"
   },
   {
    "id": "topp",
    "label": "Top P"
   },
   {
    "id": "topk",
    "label": "Top K"
   },
   {
    "id": "maxlen",
    "label": "Maximum length"
   },
   {
    "id": "stop",
    "label": "Stop sequences"
   }
  ],
  "rows": [
   {
    "label": "Controls",
    "cells": [
     "How random the next-token choice is",
     "Picks only from the most likely tokens that add up to P percent of probability",
     "Picks only from the K most likely next tokens",
     "The most tokens the response can have",
     "Text that makes the model stop generating"
    ],
    "key": true
   },
   {
    "label": "Low or set value",
    "cells": [
     "More focused, consistent, factual answers",
     "Fewer, safer word choices",
     "Fewer candidate words",
     "Shorter, cheaper responses",
     "Ends output at a known marker"
    ]
   },
   {
    "label": "High value",
    "cells": [
     "More varied, creative answers",
     "More diverse word choices",
     "More candidate words",
     "Longer responses that cost more",
     "Not applicable"
    ]
   }
  ],
  "caption": "Lower temperature for facts and consistency; higher for creative writing; cap length to control cost."
 },
 {
  "id": "aws-vector-dbs",
  "kind": "compare",
  "title": "AWS services that store embeddings for vector search",
  "columns": [
   {
    "id": "opensearch",
    "label": "Amazon OpenSearch Service"
   },
   {
    "id": "aurora",
    "label": "Amazon Aurora PostgreSQL"
   },
   {
    "id": "rdspg",
    "label": "Amazon RDS for PostgreSQL"
   },
   {
    "id": "neptune",
    "label": "Amazon Neptune"
   },
   {
    "id": "s3vectors",
    "label": "Amazon S3 Vectors"
   }
  ],
  "rows": [
   {
    "label": "How",
    "cells": [
     "k-NN vector search, also with keyword search",
     "pgvector extension",
     "pgvector extension",
     "Vector index in Neptune Analytics graphs",
     "Vector buckets and indexes"
    ],
    "key": true
   },
   {
    "label": "Pick it when",
    "cells": [
     "You need search features and fast vector queries at scale",
     "Vectors should live next to relational data in Aurora",
     "Vectors should live next to relational data in RDS",
     "Relationships between items matter (graphs, GraphRAG)",
     "Large vector sets with infrequent queries at low cost"
    ]
   }
  ],
  "caption": "All can back a Bedrock knowledge base; choose by the data you already have and the queries you run."
 },
 {
  "id": "agent-uses",
  "kind": "compare",
  "title": "Business applications of AI agents",
  "columns": [
   {
    "id": "support",
    "label": "Customer service"
   },
   {
    "id": "itops",
    "label": "IT operations"
   },
   {
    "id": "travel",
    "label": "Travel and booking"
   },
   {
    "id": "claims",
    "label": "Claims and back office"
   },
   {
    "id": "sales",
    "label": "Sales assistant"
   }
  ],
  "rows": [
   {
    "label": "The agent",
    "cells": [
     "Looks up orders, processes returns, escalates hard cases",
     "Reads tickets, checks systems, resets access",
     "Searches options, books and confirms",
     "Reads documents, checks rules, routes for approval",
     "Pulls account data, drafts follow-ups, updates the CRM"
    ],
    "key": true
   },
   {
    "label": "Tools it calls",
    "cells": [
     "Order database, returns API",
     "Monitoring and identity systems",
     "Flight and hotel APIs, email",
     "Document extraction, policy rules",
     "CRM, email"
    ]
   }
  ],
  "caption": "Agents fit multi-step tasks that need tools and decisions; keep people in the loop for high-impact actions."
 },
 {
  "id": "prompt-parts",
  "kind": "compare",
  "title": "Parts of a prompt",
  "columns": [
   {
    "id": "instruction",
    "label": "Instruction"
   },
   {
    "id": "context",
    "label": "Context"
   },
   {
    "id": "input",
    "label": "Input data"
   },
   {
    "id": "format",
    "label": "Output format"
   },
   {
    "id": "negative",
    "label": "Negative prompt"
   }
  ],
  "rows": [
   {
    "label": "Purpose",
    "cells": [
     "The task the model must do",
     "Background: role, audience, situation",
     "The text or data to work on",
     "How the answer should look",
     "What the model must avoid or leave out"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "Summarize this email in three bullet points",
     "You write for new employees at a bank",
     "The customer email below",
     "Answer as a table with two columns",
     "Do not mention prices; no text in the image"
    ]
   }
  ],
  "caption": "Clear instructions plus the right context give better answers than a long, vague prompt."
 },
 {
  "id": "prompt-techniques",
  "kind": "compare",
  "title": "Prompt engineering techniques",
  "columns": [
   {
    "id": "zero",
    "label": "Zero-shot"
   },
   {
    "id": "single",
    "label": "Single-shot"
   },
   {
    "id": "few",
    "label": "Few-shot"
   },
   {
    "id": "cot",
    "label": "Chain-of-thought"
   },
   {
    "id": "template",
    "label": "Prompt template"
   }
  ],
  "rows": [
   {
    "label": "How",
    "cells": [
     "Only the task, no examples",
     "One example of input and output",
     "Several examples before the new case",
     "Ask the model to reason step by step",
     "A reusable prompt with placeholders for variables"
    ],
    "key": true
   },
   {
    "label": "Good for",
    "cells": [
     "Simple, common tasks",
     "Showing the format once",
     "Matching a pattern or label set",
     "Math, logic and multi-step questions",
     "Consistent prompts across an app"
    ]
   }
  ],
  "caption": "None of these change the model's weights; they only change what the model sees."
 },
 {
  "id": "prompt-risks",
  "kind": "compare",
  "title": "Risks of prompts",
  "columns": [
   {
    "id": "exposure",
    "label": "Exposure"
   },
   {
    "id": "poisoning",
    "label": "Poisoning"
   },
   {
    "id": "hijacking",
    "label": "Hijacking (prompt injection)"
   },
   {
    "id": "jailbreak",
    "label": "Jailbreaking"
   }
  ],
  "rows": [
   {
    "label": "What happens",
    "cells": [
     "The model reveals its instructions, history or sensitive data",
     "Bad data is planted in training or retrieved content so outputs go wrong",
     "Input overrides the instructions so the model does something else",
     "Tricks such as role-play make the model ignore its safety rules"
    ],
    "key": true
   },
   {
    "label": "Defense",
    "cells": [
     "Keep secrets out of prompts; filter outputs",
     "Curate and control data sources",
     "Guardrails prompt attack filters; validate inputs",
     "Guardrails; test with attacks; human review"
    ]
   }
  ],
  "caption": "Treat every user input and retrieved document as untrusted."
 },
 {
  "id": "prompt-mgmt",
  "kind": "compare",
  "title": "Amazon Bedrock Prompt Management",
  "columns": [
   {
    "id": "create",
    "label": "Create"
   },
   {
    "id": "variables",
    "label": "Variables"
   },
   {
    "id": "variants",
    "label": "Variants"
   },
   {
    "id": "versions",
    "label": "Versions"
   },
   {
    "id": "integrate",
    "label": "Integrate"
   }
  ],
  "rows": [
   {
    "label": "What you do",
    "cells": [
     "Save a reusable prompt with a model and inference settings",
     "Placeholders filled with values at run time",
     "Compare outputs of different prompt variants and keep the best",
     "Save a fixed snapshot of the prompt as you iterate",
     "Use the prompt in model inference or in a flow"
    ],
    "key": true
   }
  ],
  "caption": "Point production at a saved version so later edits do not change live behavior until tested."
 },
 {
  "id": "finetune-methods",
  "kind": "compare",
  "title": "Ways to adapt an FM by training",
  "columns": [
   {
    "id": "instruction",
    "label": "Instruction tuning"
   },
   {
    "id": "domain",
    "label": "Domain adaptation"
   },
   {
    "id": "transfer",
    "label": "Transfer learning"
   },
   {
    "id": "cpt",
    "label": "Continued pre-training"
   },
   {
    "id": "rlhf",
    "label": "RLHF"
   }
  ],
  "rows": [
   {
    "label": "Data",
    "cells": [
     "Examples of instructions and good responses",
     "Text or examples from one field, such as law or medicine",
     "A model trained on one task, plus data for a related task",
     "Large amounts of unlabeled domain text",
     "Human rankings of model responses"
    ],
    "key": true
   },
   {
    "label": "Result",
    "cells": [
     "Follows instructions better",
     "Knows the field's terms and style",
     "Learns the new task faster with less data",
     "Absorbs new domain knowledge",
     "Responses closer to what people prefer"
    ]
   }
  ],
  "caption": "All of these change the model's weights; prompting and RAG do not."
 },
 {
  "id": "finetune-data",
  "kind": "compare",
  "title": "Preparing data to fine-tune an FM",
  "columns": [
   {
    "id": "curation",
    "label": "Curation"
   },
   {
    "id": "governance",
    "label": "Governance"
   },
   {
    "id": "size",
    "label": "Size"
   },
   {
    "id": "labeling",
    "label": "Labeling"
   },
   {
    "id": "represent",
    "label": "Representativeness"
   },
   {
    "id": "rlhf",
    "label": "Human feedback"
   }
  ],
  "rows": [
   {
    "label": "Means",
    "cells": [
     "Remove duplicates, errors and low-quality examples",
     "Track sources, rights, consent and sensitive data",
     "Enough examples for the task; quality beats quantity",
     "Accurate, consistent answers for each example",
     "Covers all the users, cases and groups the model will serve",
     "People rate or rank outputs to guide training (RLHF)"
    ],
    "key": true
   }
  ],
  "caption": "A small, clean, representative dataset usually beats a large, messy one."
 },
 {
  "id": "app-eval",
  "kind": "compare",
  "title": "Evaluating apps built on FMs",
  "columns": [
   {
    "id": "rag",
    "label": "RAG application"
   },
   {
    "id": "agent",
    "label": "Agent"
   },
   {
    "id": "workflow",
    "label": "Workflow"
   }
  ],
  "rows": [
   {
    "label": "Check",
    "cells": [
     "Is the retrieved context relevant, and is the answer correct and faithful to it?",
     "Does the agent pick the right tools and complete the task?",
     "Does each step produce the right output, and does the whole flow succeed?"
    ],
    "key": true
   },
   {
    "label": "AWS help",
    "cells": [
     "Amazon Bedrock RAG evaluations",
     "Amazon Bedrock AgentCore Evaluations",
     "Test sets, logs and traces for each step"
    ]
   }
  ],
  "caption": "Evaluate the whole application, not only the model."
 },
 {
  "id": "alignment-metrics",
  "kind": "compare",
  "title": "Is the AI app meeting business goals?",
  "columns": [
   {
    "id": "completion",
    "label": "Task completion rate"
   },
   {
    "id": "satisfaction",
    "label": "User satisfaction"
   },
   {
    "id": "cpi",
    "label": "Cost per interaction"
   },
   {
    "id": "productivity",
    "label": "Productivity"
   },
   {
    "id": "engagement",
    "label": "User engagement"
   }
  ],
  "rows": [
   {
    "label": "Measures",
    "cells": [
     "Share of requests fully resolved",
     "Ratings and survey scores from users",
     "Total cost divided by the number of interactions",
     "Time or effort saved per task",
     "How often and how long people use it"
    ],
    "key": true
   }
  ],
  "caption": "Pair quality metrics such as ROUGE with business metrics such as task completion and cost per interaction."
 },
 {
  "id": "rai-dimensions",
  "kind": "compare",
  "title": "Dimensions of responsible AI",
  "columns": [
   {
    "id": "fairness",
    "label": "Fairness"
   },
   {
    "id": "explain",
    "label": "Explainability"
   },
   {
    "id": "privacy",
    "label": "Privacy and security"
   },
   {
    "id": "safety",
    "label": "Safety"
   },
   {
    "id": "control",
    "label": "Controllability"
   },
   {
    "id": "veracity",
    "label": "Veracity and robustness"
   },
   {
    "id": "governance",
    "label": "Governance"
   },
   {
    "id": "transparency",
    "label": "Transparency"
   }
  ],
  "rows": [
   {
    "label": "Means",
    "cells": [
     "Considering impacts on different groups of people",
     "Understanding and evaluating why the system gives an output",
     "Protecting data and models from misuse and exposure",
     "Preventing harmful output and misuse",
     "Mechanisms to monitor and steer the system's behavior",
     "Correct outputs, even with unexpected or adversarial inputs",
     "Practices to define, carry out and enforce responsible AI",
     "Helping people make informed choices about using the system"
    ],
    "key": true
   }
  ],
  "caption": "Inclusivity and diverse, balanced data support fairness; guardrails support safety and controllability."
 },
 {
  "id": "genai-legal-risks",
  "kind": "compare",
  "title": "Legal and business risks of generative AI",
  "columns": [
   {
    "id": "ip",
    "label": "Intellectual property"
   },
   {
    "id": "bias",
    "label": "Biased outputs"
   },
   {
    "id": "trust",
    "label": "Loss of customer trust"
   },
   {
    "id": "enduser",
    "label": "End-user risk"
   },
   {
    "id": "halluc",
    "label": "Hallucinations"
   }
  ],
  "rows": [
   {
    "label": "Example",
    "cells": [
     "Generated image or code too close to protected work",
     "Unfair hiring or lending suggestions",
     "A harmful or offensive answer goes public",
     "A user acts on unsafe advice",
     "A made-up policy or citation"
    ],
    "key": true
   },
   {
    "label": "Reduce it",
    "cells": [
     "Review model licenses and outputs; check sources",
     "Test across groups; fair data",
     "Guardrails, testing, human review",
     "Warnings, human oversight for high-impact use",
     "RAG grounding and output checks"
    ]
   }
  ],
  "caption": "Keep a human in the loop where outputs affect people's rights, money or safety."
 },
 {
  "id": "bias-variance",
  "kind": "compare",
  "title": "Bias, variance and fit",
  "columns": [
   {
    "id": "highbias",
    "label": "High bias (underfitting)"
   },
   {
    "id": "highvar",
    "label": "High variance (overfitting)"
   },
   {
    "id": "goodfit",
    "label": "Good fit"
   },
   {
    "id": "groupbias",
    "label": "Bias against a group"
   }
  ],
  "rows": [
   {
    "label": "Signs",
    "cells": [
     "Poor on training and new data; model too simple",
     "Very good on training data, poor on new data",
     "Good on training and new data",
     "Good on average but much worse for one demographic group"
    ],
    "key": true
   },
   {
    "label": "Fix",
    "cells": [
     "More features or a more complex model",
     "More and more diverse data, simpler model, regularization",
     "Keep monitoring",
     "Balanced, representative data; subgroup testing"
    ]
   }
  ],
  "caption": "Check accuracy per group, not only overall, to catch bias that averages hide."
 },
 {
  "id": "dataset-traits",
  "kind": "compare",
  "title": "Characteristics of a responsible dataset",
  "columns": [
   {
    "id": "inclusive",
    "label": "Inclusive"
   },
   {
    "id": "diverse",
    "label": "Diverse"
   },
   {
    "id": "curated",
    "label": "Curated sources"
   },
   {
    "id": "balanced",
    "label": "Balanced"
   }
  ],
  "rows": [
   {
    "label": "Means",
    "cells": [
     "Includes all the groups the model will affect",
     "Varied examples: languages, ages, regions, conditions",
     "Data from reviewed, trusted sources",
     "No group or class far outnumbers the others"
    ],
    "key": true
   },
   {
    "label": "Risk if missing",
    "cells": [
     "Some users are served badly",
     "The model fails on unusual cases",
     "Errors, toxic or unlicensed content",
     "The model ignores the rare class or group"
    ]
   }
  ],
  "caption": "Data problems become model problems."
 },
 {
  "id": "bias-detection",
  "kind": "compare",
  "title": "Ways to detect and monitor bias",
  "columns": [
   {
    "id": "labels",
    "label": "Label quality analysis"
   },
   {
    "id": "audit",
    "label": "Human audits"
   },
   {
    "id": "subgroup",
    "label": "Subgroup analysis"
   },
   {
    "id": "metrics",
    "label": "Bias metrics"
   }
  ],
  "rows": [
   {
    "label": "How",
    "cells": [
     "Check labels for errors and disagreement between labelers",
     "People review samples of outputs for unfair or untrue content",
     "Compare metrics for each group, such as age or region",
     "Standard formulas, such as disparate impact, computed per group from labels and predictions"
    ],
    "key": true
   }
  ],
  "caption": "Combine automated metrics with human review."
 },
 {
  "id": "transparency",
  "kind": "compare",
  "title": "Transparent and explainable models",
  "columns": [
   {
    "id": "transparent",
    "label": "Transparent model"
   },
   {
    "id": "opaque",
    "label": "Opaque (black box) model"
   },
   {
    "id": "cards",
    "label": "SageMaker Model Cards"
   },
   {
    "id": "evals",
    "label": "Bedrock Evaluations"
   },
   {
    "id": "open",
    "label": "Open source models and data"
   }
  ],
  "rows": [
   {
    "label": "What it gives",
    "cells": [
     "You can see how inputs lead to outputs, for example a decision tree or linear model",
     "Hard to see why it gave an output, for example a large neural network",
     "One place to document intended use, risk rating, training details and evaluation results",
     "Scores for quality, safety and accuracy that show how a model behaves",
     "Weights, code, data and licenses that others can inspect"
    ],
    "key": true
   },
   {
    "label": "Tradeoff",
    "cells": [
     "Easier to explain; may be less accurate on complex tasks",
     "Often more accurate; needs extra tools to explain",
     "Must be kept up to date",
     "Shows behavior, not inner reasons",
     "Openness helps audits but can also help misuse"
    ]
   }
  ],
  "caption": "More interpretable models are easier to trust but can perform worse; measure both."
 },
 {
  "id": "human-centered",
  "kind": "compare",
  "title": "Human-centered design for explainable AI",
  "columns": [
   {
    "id": "disclose",
    "label": "Tell users it is AI"
   },
   {
    "id": "why",
    "label": "Explain decisions"
   },
   {
    "id": "feedback",
    "label": "Feedback mechanisms"
   },
   {
    "id": "override",
    "label": "Human review and override"
   }
  ],
  "rows": [
   {
    "label": "Example",
    "cells": [
     "A label that the answer was written by AI",
     "Show the main reasons or sources behind a result",
     "Thumbs up or down, report a problem",
     "A person can check and change an AI decision"
    ],
    "key": true
   }
  ],
  "caption": "People should understand, question and correct AI decisions that affect them."
 },
 {
  "id": "ai-security-tools",
  "kind": "compare",
  "title": "AWS features to secure AI systems",
  "columns": [
   {
    "id": "iam",
    "label": "IAM roles and policies"
   },
   {
    "id": "kms",
    "label": "Encryption (AWS KMS)"
   },
   {
    "id": "macie",
    "label": "Amazon Macie"
   },
   {
    "id": "privatelink",
    "label": "AWS PrivateLink"
   },
   {
    "id": "identity",
    "label": "AgentCore Identity"
   },
   {
    "id": "policy",
    "label": "Policy in AgentCore"
   },
   {
    "id": "guardrails",
    "label": "Bedrock Guardrails"
   }
  ],
  "rows": [
   {
    "label": "Protects",
    "cells": [
     "Who and what can call models and read data (least privilege)",
     "Data at rest and in transit with managed keys",
     "Finds sensitive data such as PII in Amazon S3",
     "Private connection from a VPC to Bedrock, off the internet",
     "Agent identity and access to tools, with existing identity providers",
     "Deterministic rules on what agents may do with tools",
     "Filters harmful content, PII and prompt attacks"
    ],
    "key": true
   }
  ],
  "caption": "Shared responsibility: AWS secures the infrastructure; you secure data, access, prompts and outputs."
 },
 {
  "id": "data-lineage",
  "kind": "compare",
  "title": "Knowing where data and answers come from",
  "columns": [
   {
    "id": "lineage",
    "label": "Data lineage"
   },
   {
    "id": "catalog",
    "label": "Data catalog"
   },
   {
    "id": "cards",
    "label": "Model Cards"
   },
   {
    "id": "citation",
    "label": "Source citation"
   }
  ],
  "rows": [
   {
    "label": "Means",
    "cells": [
     "Record of where data came from and how it changed",
     "Searchable inventory of datasets and schemas, such as the AWS Glue Data Catalog",
     "Document the model's training data, intended use and evaluation",
     "Show which documents an answer used"
    ],
    "key": true
   }
  ],
  "caption": "Lineage and citations make AI outputs auditable."
 },
 {
  "id": "secure-data-eng",
  "kind": "compare",
  "title": "Secure data engineering for AI",
  "columns": [
   {
    "id": "quality",
    "label": "Data quality"
   },
   {
    "id": "privacy",
    "label": "Privacy-enhancing technologies"
   },
   {
    "id": "access",
    "label": "Access control"
   },
   {
    "id": "integrity",
    "label": "Data integrity"
   }
  ],
  "rows": [
   {
    "label": "Practice",
    "cells": [
     "Check for missing, wrong or duplicate values before training",
     "Mask, anonymize or remove personal data",
     "Least-privilege permissions on buckets and tables (IAM, AWS Lake Formation)",
     "Versioning and checksums; limit who can write"
    ],
    "key": true
   }
  ],
  "caption": "Bad, exposed or tampered data leads to bad, leaky or unsafe models."
 },
 {
  "id": "ai-threats",
  "kind": "compare",
  "title": "Security and privacy risks for AI applications",
  "columns": [
   {
    "id": "injection",
    "label": "Prompt injection"
   },
   {
    "id": "leakage",
    "label": "Data leakage"
   },
   {
    "id": "toxicity",
    "label": "Toxic output"
   },
   {
    "id": "vuln",
    "label": "Software vulnerabilities"
   },
   {
    "id": "threat",
    "label": "Threat detection"
   },
   {
    "id": "audit",
    "label": "Audit trail"
   }
  ],
  "rows": [
   {
    "label": "Control",
    "cells": [
     "Guardrails prompt attack filter; validate inputs",
     "Retrieve only data the user may see; filter outputs",
     "Guardrails content filters; output review",
     "Amazon Inspector scans for vulnerabilities",
     "Monitor logs and alerts for unusual activity",
     "CloudTrail for API calls; Bedrock model invocation logging for prompts and responses"
    ],
    "key": true
   }
  ],
  "caption": "Secure the app, the infrastructure, the data and the model's inputs and outputs."
 },
 {
  "id": "grounding",
  "kind": "compare",
  "title": "Detecting hallucinations and grounding answers",
  "columns": [
   {
    "id": "rag",
    "label": "RAG grounding"
   },
   {
    "id": "validate",
    "label": "Output validation"
   },
   {
    "id": "confidence",
    "label": "Confidence scoring"
   },
   {
    "id": "check",
    "label": "Contextual grounding check"
   },
   {
    "id": "reasoning",
    "label": "Automated Reasoning checks"
   }
  ],
  "rows": [
   {
    "label": "How",
    "cells": [
     "Give the model retrieved facts to answer from",
     "Check the answer against rules or data before showing it",
     "Flag low-confidence answers for review",
     "Guardrails flags answers not supported by the source",
     "Guardrails checks answers against formal policy rules"
    ],
    "key": true
   }
  ],
  "caption": "Ground first, then verify; send uncertain answers to a person."
 },
 {
  "id": "governance-services",
  "kind": "compare",
  "title": "AWS services for AI governance and compliance",
  "columns": [
   {
    "id": "config",
    "label": "AWS Config"
   },
   {
    "id": "inspector",
    "label": "Amazon Inspector"
   },
   {
    "id": "artifact",
    "label": "AWS Artifact"
   },
   {
    "id": "cloudtrail",
    "label": "AWS CloudTrail"
   },
   {
    "id": "ta",
    "label": "AWS Trusted Advisor"
   }
  ],
  "rows": [
   {
    "label": "Use it to",
    "cells": [
     "Record resource settings and check them against rules",
     "Find software vulnerabilities and network exposure",
     "Download AWS compliance reports such as SOC and ISO",
     "Log who called which API, when and from where",
     "Get best-practice checks for security, cost and limits"
    ],
    "key": true
   }
  ],
  "caption": "Config: settings. Inspector: vulnerabilities. Artifact: reports. CloudTrail: API activity. Trusted Advisor: best practices."
 },
 {
  "id": "data-governance",
  "kind": "compare",
  "title": "Data governance strategies",
  "columns": [
   {
    "id": "lifecycle",
    "label": "Data lifecycle"
   },
   {
    "id": "logging",
    "label": "Logging"
   },
   {
    "id": "residency",
    "label": "Residency"
   },
   {
    "id": "monitoring",
    "label": "Monitoring and observation"
   },
   {
    "id": "retention",
    "label": "Retention"
   }
  ],
  "rows": [
   {
    "label": "Means",
    "cells": [
     "Rules from creation to deletion, such as S3 Lifecycle",
     "Record access and changes to data and models",
     "Keep data in approved Regions or countries",
     "Watch usage, quality and access over time",
     "Keep data only as long as policy or law requires"
    ],
    "key": true
   }
  ],
  "caption": "Know what data you have, where it is, who uses it and when it is deleted."
 },
 {
  "id": "scoping-matrix",
  "kind": "compare",
  "title": "Generative AI Security Scoping Matrix",
  "columns": [
   {
    "id": "s1",
    "label": "Scope 1: Consumer app"
   },
   {
    "id": "s2",
    "label": "Scope 2: Enterprise app"
   },
   {
    "id": "s3",
    "label": "Scope 3: Pre-trained models"
   },
   {
    "id": "s4",
    "label": "Scope 4: Fine-tuned models"
   },
   {
    "id": "s5",
    "label": "Scope 5: Self-trained models"
   }
  ],
  "rows": [
   {
    "label": "Example",
    "cells": [
     "Employees use a public GenAI chat app",
     "A business app with GenAI features under a vendor agreement",
     "Your app calls an existing FM, such as through Bedrock",
     "You fine-tune an FM with your own data",
     "You train a model from scratch on your data"
    ],
    "key": true
   },
   {
    "label": "You control",
    "cells": [
     "Least",
     "A little more",
     "Your app and data",
     "Your app, data and the tuned model",
     "Most: data, training and the whole model"
    ]
   }
  ],
  "caption": "Higher scopes mean more ownership and more security and governance work."
 },
 {
  "id": "governance-process",
  "kind": "compare",
  "title": "Processes to follow governance protocols",
  "columns": [
   {
    "id": "policies",
    "label": "Policies"
   },
   {
    "id": "cadence",
    "label": "Review cadence"
   },
   {
    "id": "strategy",
    "label": "Review strategy"
   },
   {
    "id": "framework",
    "label": "Governance framework"
   },
   {
    "id": "transparency",
    "label": "Transparency standards"
   },
   {
    "id": "training",
    "label": "Team training"
   }
  ],
  "rows": [
   {
    "label": "Means",
    "cells": [
     "Written rules for how AI may be built and used",
     "Regular, scheduled reviews such as every quarter",
     "Who reviews, what they check and how decisions are made",
     "A shared structure such as the Generative AI Security Scoping Matrix",
     "Document and disclose how AI is used",
     "Teach staff the policies and risks"
    ],
    "key": true
   }
  ],
  "caption": "Governance is ongoing: set rules, review on a schedule and train people."
 }
]);
