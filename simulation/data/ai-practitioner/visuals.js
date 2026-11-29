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
 }
]);
