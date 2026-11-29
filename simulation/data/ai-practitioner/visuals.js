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
 }
]);
