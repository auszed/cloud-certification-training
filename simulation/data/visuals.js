addVisuals([
 {
  "id": "sm-inference",
  "kind": "decision",
  "title": "Choosing a SageMaker AI inference option",
  "root": {
   "q": "Does the caller wait for the prediction (synchronous request)?",
   "yes": {
    "q": "Is traffic intermittent or unpredictable, with idle periods, and are cold starts acceptable?",
    "yes": {"id": "serverless", "leaf": "Serverless Inference", "sub": "Pay per use, scales to zero. Payload up to 4 MB, up to 60 s."},
    "no": {"id": "realtime", "leaf": "Real-time endpoint", "sub": "Persistent instances, lowest latency. Payload up to 25 MB, 60 s (8 min streaming)."}
   },
   "no": {
    "q": "Should each request be queued and processed as it arrives (large payloads or long processing)?",
    "yes": {"id": "async", "leaf": "Asynchronous Inference", "sub": "Internal queue, output to S3, SNS notifications. Up to 1 GB and 1 hour. Can scale to zero."},
    "no": {"id": "batch", "leaf": "Batch Transform", "sub": "Whole dataset offline, no persistent endpoint. GBs of data, runs for days."}
   }
  },
  "caption": "Limits from the SageMaker AI developer guide (inference options)."
 },
 {
  "id": "fm-customization",
  "kind": "compare",
  "title": "Ways to adapt a foundation model",
  "columns": [
   {"id": "prompt", "label": "Prompt engineering"},
   {"id": "rag", "label": "RAG (Bedrock Knowledge Bases)"},
   {"id": "sft", "label": "Supervised fine-tuning"},
   {"id": "rft", "label": "Reinforcement fine-tuning"},
   {"id": "cpt", "label": "Continued pre-training"},
   {"id": "distill", "label": "Model distillation"}
  ],
  "rows": [
   {"label": "Changes model weights", "cells": ["No", "No", "Yes", "Yes", "Yes", "Yes (trains a smaller student)"]},
   {"label": "Data you provide", "cells": ["Instructions and a few examples in the prompt", "Documents indexed in a vector store", "Labeled prompt-response pairs (JSONL)", "Prompts plus reward functions that score responses", "Large unlabeled domain text corpus", "Use-case prompts; the teacher model generates responses"]},
   {"label": "Keeps answers current", "cells": ["Only what is in the prompt", "Yes: re-sync the data source", "No: retrain on new data", "No: retrain", "No: retrain", "No: retrain"]},
   {"label": "Effort and cost", "cells": ["Lowest", "Low to medium (embeddings + vector store)", "Medium to high (training + custom model hosting)", "Medium to high", "Highest (large corpus, long training)", "Medium training cost, then cheaper and faster inference"]},
   {"label": "Best for", "cells": ["Format, tone, simple task steering", "Private or changing knowledge with source citations", "Consistent task-specific behavior and output style", "Aligning behavior to quality criteria without labeled outputs", "Domain vocabulary and knowledge the base model lacks", "Near-teacher accuracy at lower latency and cost"]}
  ],
  "caption": "Bedrock supports supervised fine-tuning, reinforcement fine-tuning, and distillation. Continued pre-training is available for Amazon Nova through SageMaker AI."
 },
 {
  "id": "rag-pipeline",
  "kind": "flow",
  "title": "RAG pipeline (Bedrock Knowledge Bases)",
  "nodes": [
   {"id": "source", "label": "Documents in Amazon S3"},
   {"id": "chunk", "label": "Parse and chunk", "sub": "default, fixed-size, hierarchical, semantic, none"},
   {"id": "embed", "label": "Embedding model", "sub": "text and image vectors"},
   {"id": "store", "label": "Vector store", "sub": "OpenSearch Serverless, Aurora pgvector, S3 Vectors"},
   {"id": "retrieve", "label": "Retrieve top-k", "sub": "hybrid search, metadata filters, reranking"},
   {"id": "generate", "label": "FM generates answer", "sub": "grounded, with citations"}
  ]
 },
 {
  "id": "s3-retention",
  "kind": "compare",
  "title": "Cost tiering and retention controls for data in S3",
  "columns": [
   {"id": "lifecycle", "label": "S3 Lifecycle transitions"},
   {"id": "compliance", "label": "Object Lock: compliance mode"},
   {"id": "governance", "label": "Object Lock: governance mode"},
   {"id": "mfa", "label": "Versioning with MFA Delete"},
   {"id": "efs", "label": "EFS lifecycle to Archive"}
  ],
  "rows": [
   {"label": "What it does", "cells": ["Moves objects to cheaper storage classes as they age, for example Standard-IA, then Glacier Deep Archive", "Write once, read many: a locked version cannot be overwritten or deleted until its retention date", "Blocks overwrites and deletes, but privileged users can bypass it", "Requires an MFA code to permanently delete a version or change the versioning state", "Moves files that are not accessed to cheaper EFS storage classes"]},
   {"label": "Can an administrator or the root user delete data early?", "cells": ["Not a protection control", "No: nobody can, including the root user", "Yes: users with s3:BypassGovernanceRetention", "Yes: the bucket owner, with an MFA code", "Yes"], "key": true},
   {"label": "Lowers the cost of aging data", "cells": ["Yes", "No", "No", "No", "Partly: EFS costs more than S3 archive classes"]},
   {"label": "Typical use", "cells": ["Data that is read less often over time", "Regulatory WORM retention", "Guard against accidental deletes while allowing approved overrides", "Extra protection for a versioned bucket", "Shared file systems for compute"]}
  ],
  "caption": "Object Lock protection is kept through S3 Lifecycle transitions between storage classes (S3 user guide)."
 },
 {
  "id": "data-formats",
  "kind": "compare",
  "title": "Data formats for ML and analytics",
  "columns": [
   {"id": "csv", "label": "CSV"},
   {"id": "json", "label": "JSON Lines"},
   {"id": "avro", "label": "Apache Avro"},
   {"id": "parquet", "label": "Apache Parquet"},
   {"id": "orc", "label": "Apache ORC"}
  ],
  "rows": [
   {"label": "Layout", "cells": ["Row-based text", "Row-based text, one JSON object per line", "Row-based binary", "Columnar binary", "Columnar binary"]},
   {"label": "Reads only the columns a query needs", "cells": ["No", "No", "No", "Yes", "Yes"], "key": true},
   {"label": "Compression", "cells": ["Whole file; gzip files cannot be split for parallel reads", "Whole file; gzip files cannot be split", "Block-level, splittable", "Per column, with min/max statistics to skip blocks", "Per column, with min/max statistics to skip blocks"]},
   {"label": "Schema", "cells": ["None beyond an optional header row", "Field names repeated in every record; supports nesting", "Stored with the data; supports schema evolution", "Stored in the file; supports nesting", "Stored in the file; rich complex types"]},
   {"label": "Typical ML use", "cells": ["Simple exchange; input for many built-in algorithms", "Semi-structured records; Bedrock fine-tuning datasets", "Streaming and write-heavy pipelines", "Large training sets; Athena, Spark, and Glue queries", "Hive and Spark analytics; often the smallest files"]}
  ],
  "caption": "Partitioning (for example by date) works with every format and limits which S3 prefixes a query reads. Columnar formats also limit which columns are read."
 },
 {
  "id": "vector-stores",
  "kind": "compare",
  "title": "Choosing a vector store",
  "columns": [
   {"id": "s3v", "label": "Amazon S3 Vectors"},
   {"id": "oss", "label": "OpenSearch Serverless vector collection"},
   {"id": "osd", "label": "OpenSearch Service domain (k-NN)"},
   {"id": "pg", "label": "PostgreSQL with pgvector (RDS or Aurora)"}
  ],
  "rows": [
   {"label": "What you manage", "cells": ["Nothing: vector buckets and indexes", "No servers; capacity (OCUs) scales automatically", "Domain, instance types, nodes, and shards", "Database instances (or Aurora Serverless capacity)"]},
   {"label": "Cost model", "cells": ["Pay per use: storage, requests, and queries", "Compute capacity (OCUs) plus storage", "Provisioned instances plus storage", "Database instances plus storage"], "key": true},
   {"label": "Query latency", "cells": ["Sub-second for infrequent queries; as low as about 100 ms when frequent", "Low latency at high query rates", "Low latency; you tune instances and indexes", "Low latency at moderate scale"]},
   {"label": "Best for", "cells": ["Large vector sets with infrequent queries, at the lowest cost", "High query rates without cluster management", "Advanced search features (aggregations, faceting, filters) with full control", "Vectors kept next to relational data in PostgreSQL"]}
  ],
  "caption": "S3 Vectors limits: up to 2 billion vectors per index and 1 to 4,096 dimensions per vector (S3 user guide)."
 },
 {
  "id": "data-prep-tools",
  "kind": "compare",
  "title": "Data transformation tools for ML",
  "columns": [
   {"id": "dw", "label": "SageMaker Data Wrangler"},
   {"id": "databrew", "label": "AWS Glue DataBrew"},
   {"id": "glue", "label": "AWS Glue ETL (Glue Studio)"},
   {"id": "emr", "label": "Spark on Amazon EMR"}
  ],
  "rows": [
   {"label": "How you work", "cells": ["Visual data flows in SageMaker Canvas, with built-in ML transforms", "Visual recipes of built-in transforms, no code", "Visual editor or PySpark and Scala scripts, serverless", "Your own Spark code on clusters you configure (or EMR Serverless)"]},
   {"label": "Built-in data checks", "cells": ["Data Quality and Insights Report: missing values, duplicates, outliers, target leakage, quick model", "Profile jobs with column statistics; data quality rules", "AWS Glue Data Quality rules written in DQDL", "Whatever you code"]},
   {"label": "Hands off to ML workflows", "cells": ["Export to SageMaker Pipelines, Feature Store, Amazon S3, or Python code", "Scheduled recipe jobs that write to S3", "Scheduled jobs and workflows; Glue Data Catalog tables", "Steps you script or orchestrate yourself"], "key": true},
   {"label": "Best for", "cells": ["Preparing ML features inside SageMaker AI", "Analysts cleaning and normalizing data without code", "Serverless ETL that integrates many sources", "Large or custom Spark workloads with full control"]}
  ],
  "caption": "All four can prepare training data. ML-specific insights plus SageMaker Pipelines integration point to Data Wrangler."
 },
 {
  "id": "feature-transforms",
  "kind": "compare",
  "title": "Common numeric and categorical transformations",
  "columns": [
   {"id": "log", "label": "Log transform"},
   {"id": "standard", "label": "Standardization (z-score)"},
   {"id": "minmax", "label": "Min-max scaling"},
   {"id": "binning", "label": "Binning"},
   {"id": "onehot", "label": "One-hot encoding"}
  ],
  "rows": [
   {"label": "What it does", "cells": ["Replaces x with log(1 + x), compressing large values", "Subtracts the mean and divides by the standard deviation", "Rescales values to a fixed range, usually 0 to 1", "Groups values into ranges (buckets)", "Turns each category into its own 0/1 column"]},
   {"label": "Changes the shape of the distribution", "cells": ["Yes: reduces right skew", "No: same shape, centered at 0", "No: same shape, squeezed into the range", "Yes: loses the detail inside each bin", "Not for numbers: meant for categories"], "key": true},
   {"label": "Effect of extreme values", "cells": ["Reduced: large values are compressed", "They shift the mean and standard deviation", "One extreme value squeezes all others together", "They fall into the top bin", "Not applicable"]},
   {"label": "Use when", "cells": ["Positive, right-skewed values across orders of magnitude (income, prices, counts)", "Features on different scales for distance- or gradient-based models", "A bounded range is required, such as pixel values", "Effects that change by range, such as age groups", "Categories with no order, such as country or color"]}
  ],
  "caption": "Fit scalers and bin edges on the training data only, then apply them unchanged to validation, test, and inference data."
 },
 {
  "id": "labeling-options",
  "kind": "compare",
  "title": "Ways to get labels for a custom image model",
  "columns": [
   {"id": "custom-labels", "label": "Rekognition Custom Labels, small labeled set"},
   {"id": "manual", "label": "Label every image by hand"},
   {"id": "rekognition", "label": "Rekognition DetectLabels"},
   {"id": "fm-describe", "label": "Unreviewed FM descriptions"}
  ],
  "rows": [
   {"label": "What it does", "cells": ["People label a small set in the dataset gallery (or by S3 folder name); a model built on pretrained vision models learns the custom classes", "People label every image, optionally several people per image with a majority vote", "Returns generic, pretrained labels for objects and scenes", "A foundation model writes free-text descriptions of each image"]},
   {"label": "Human effort for a large new dataset", "cells": ["Low: typically a few hundred labeled images", "Highest: every image, every annotator", "None, but the labels are generic", "None, but nobody checks the labels"], "key": true},
   {"label": "Custom label classes", "cells": ["Yes", "Yes", "No", "No: free text, not fixed classes"]},
   {"label": "Use when", "cells": ["Business-specific objects, scenes, or defects with few labeled images", "Small datasets, or when every label must be checked", "Common objects where generic labels are enough", "Drafts that people review, never as unchecked training labels"]}
  ],
  "caption": "SageMaker Ground Truth and Amazon Augmented AI (A2I) are no longer open to new customers; existing customers can keep using them."
 },
 {
  "id": "clarify-bias",
  "kind": "compare",
  "title": "Bias, explainability, and FM evaluation checks",
  "columns": [
   {"id": "pre", "label": "Pre-training bias metrics"},
   {"id": "post", "label": "Post-training bias metrics"},
   {"id": "fm-eval", "label": "Amazon Bedrock Evaluations"},
   {"id": "shap", "label": "SHAP feature attributions"}
  ],
  "rows": [
   {"label": "When it runs", "cells": ["Before training, on the dataset", "After training, on model predictions", "On foundation model responses to a prompt dataset", "After training or in production"], "key": true},
   {"label": "Needs a trained model", "cells": ["No", "Yes", "Yes, a foundation model", "Yes"]},
   {"label": "Example metrics", "cells": ["Class Imbalance (CI), Difference in Proportions of Labels (DPL)", "Difference in Positive Proportions in Predicted Labels (DPPL), Disparate Impact (DI)", "Correctness, faithfulness, harmfulness, stereotyping", "Feature attributions per prediction (for images, the regions that mattered)"]},
   {"label": "How to run it", "cells": ["pandas in a SageMaker Pipelines processing step, logged to MLflow", "pandas and scikit-learn in a processing step, logged to MLflow", "A Bedrock evaluation job", "The SHAP library in a processing step, logged to MLflow"]},
   {"label": "Answers the question", "cells": ["Is each group represented, and do labels differ by group?", "Does the model treat groups differently?", "Are the FM's answers correct, safe, and unbiased?", "Why did the model make this prediction?"]}
  ],
  "caption": "For image, audio, or text data, compute bias metrics on the metadata that identifies each group (a tabular facet column). SageMaker Clarify used to compute the bias metrics and SHAP values; it is no longer open to new customers."
 },
 {
  "id": "imbalance-fixes",
  "kind": "compare",
  "title": "Handling a rare positive class",
  "columns": [
   {"id": "weight", "label": "Class weights (scale_pos_weight)"},
   {"id": "resample", "label": "Resampling the training data"},
   {"id": "metric", "label": "F1, recall, PR AUC"},
   {"id": "accuracy", "label": "Accuracy or error rate"}
  ],
  "rows": [
   {"label": "What it changes", "cells": ["Training: errors on the rare class cost more in the loss", "Training data: the class mix the model learns from", "Evaluation: focuses on how well the rare class is found", "Evaluation: the share of all predictions that are right"]},
   {"label": "Good for 0.5% fraud?", "cells": ["Yes: set it to about negatives / positives", "Yes, if it raises the minority share; adding majority records makes it worse", "Yes: shows how much fraud is caught and how precise the alerts are", "No: predicting \"not fraud\" for everything scores 99.5%"], "key": true},
   {"label": "How to apply it", "cells": ["XGBoost hyperparameter; class weights in other frameworks", "Data Wrangler Balance data: random oversampling, random undersampling, or SMOTE", "Use it to evaluate, or as the tuning objective (for example validation:f1)", "The default metric of many classifiers"]}
  ],
  "caption": "Fix imbalance in training (weights or resampling), and always measure with metrics that focus on the rare class."
 },
 {
  "id": "cleaning-options",
  "kind": "compare",
  "title": "Handling missing values and outliers",
  "columns": [
   {"id": "median-clip", "label": "Median imputation + clip outliers"},
   {"id": "mean", "label": "Mean imputation"},
   {"id": "drop", "label": "Drop affected rows"},
   {"id": "zero", "label": "Fill with a constant (0)"}
  ],
  "rows": [
   {"label": "Keeps every row", "cells": ["Yes", "Yes", "No", "Yes"]},
   {"label": "Effect of extreme values", "cells": ["The median ignores them, and clipping caps them at the outlier bound", "They pull the mean up, so every imputed value is biased", "Removed, together with the valid values in the same rows", "Left in place, and 0 adds a second impossible value"], "key": true},
   {"label": "In Data Wrangler", "cells": ["Handle missing: Impute (median); Handle outliers: Robust standard deviation with Clip", "Handle missing: Impute (mean)", "Handle missing: Drop missing", "Handle missing: Fill missing"]},
   {"label": "Use when", "cells": ["Skewed data with outliers, when rows must be kept", "Roughly symmetric data without outliers", "Few affected rows and plenty of data", "Missing truly means zero, such as no purchases"]}
  ],
  "caption": "Fit imputation values and outlier bounds on the training split, then reuse them for validation, test, and inference data."
 },
 {
  "id": "nova-models",
  "kind": "compare",
  "title": "Amazon Nova models by input and output",
  "columns": [
   {"id": "micro", "label": "Amazon Nova Micro"},
   {"id": "premier", "label": "Amazon Nova Premier"},
   {"id": "sonic", "label": "Amazon Nova Sonic"},
   {"id": "canvas", "label": "Amazon Nova Canvas"},
   {"id": "reel", "label": "Amazon Nova Reel"}
  ],
  "rows": [
   {"label": "Input", "cells": ["Text", "Text, images, video, documents, code", "Speech", "Text and images", "Text and images"]},
   {"label": "Output", "cells": ["Text", "Text", "Speech, with text transcripts", "Images", "Video"], "key": true},
   {"label": "Best for", "cells": ["Lowest latency and cost for text-only tasks", "The most complex multimodal tasks", "Real-time voice conversations in five languages", "Image generation and editing", "Video generation"]}
  ],
  "caption": "Context windows: Nova Micro 128K, Nova Lite and Nova Pro 300K, Nova Premier 1M tokens. Nova 2 Lite and Nova 2 Sonic are the next generation of Lite and Sonic."
 },
 {
  "id": "build-approach",
  "kind": "compare",
  "title": "AI service, custom model, or foundation model?",
  "columns": [
   {"id": "ai", "label": "Managed AI service"},
   {"id": "custom", "label": "Custom model (SageMaker AI)"},
   {"id": "fm-prompt", "label": "FM with prompting or RAG"},
   {"id": "fm-tune", "label": "Fine-tuned FM"}
  ],
  "rows": [
   {"label": "Data you need", "cells": ["None: pre-trained for a common task", "Labeled examples for your task, often tabular", "A few examples in the prompt; documents for RAG", "Hundreds to thousands of labeled prompt-response pairs"]},
   {"label": "Latency and cost per prediction", "cells": ["Low, with per-request pricing", "Lowest for structured data: small models answer in milliseconds", "Higher: large models with per-token pricing", "Higher: large models, plus custom model hosting"], "key": true},
   {"label": "Explainability", "cells": ["Limited to what the service returns", "Strong: feature attributions such as SHAP", "A generated reason is not a verifiable feature attribution", "Same as prompting"]},
   {"label": "Best for", "cells": ["Standard tasks: OCR, sentiment, transcription, image labels", "Predictions from structured data with strict latency or explainability needs", "Open-ended language tasks and changing knowledge", "Consistent style or task behavior that prompting cannot reach"]}
  ],
  "caption": "Structured data with strict latency usually points to a custom model; open-ended language tasks point to an FM."
 },
 {
  "id": "ai-services",
  "kind": "compare",
  "title": "Pre-trained AI services by input and output",
  "columns": [
   {"id": "textract", "label": "Amazon Textract"},
   {"id": "rekognition", "label": "Amazon Rekognition"},
   {"id": "comprehend", "label": "Amazon Comprehend"},
   {"id": "transcribe", "label": "Amazon Transcribe"},
   {"id": "translate", "label": "Amazon Translate"}
  ],
  "rows": [
   {"label": "Input", "cells": ["Scanned documents and forms (PDF, TIFF, JPEG, PNG)", "Images and videos", "Text", "Speech in audio and video", "Text"]},
   {"label": "Output", "cells": ["Text, key-value pairs (forms), tables, query answers, signatures", "Labels, faces, text in images, unsafe content", "Entities, key phrases, sentiment, PII, custom classes", "Transcripts with timestamps, speaker labels, PII redaction", "Text in another language"], "key": true},
   {"label": "Example use", "cells": ["Extract fields from loan applications", "Moderate user-uploaded images", "Route support tickets by topic", "Turn call recordings into searchable text", "Localize product descriptions"]}
  ],
  "caption": "Chain services when needed: for example, Transcribe a call, then Comprehend the transcript."
 },
 {
  "id": "builtin-algorithms",
  "kind": "decision",
  "title": "Choosing a SageMaker AI built-in algorithm",
  "root": {
   "q": "Do you have labels (a target to predict)?",
   "yes": {
    "q": "Is the target a future value of a time series?",
    "yes": {"id": "deepar", "leaf": "DeepAR forecasting", "sub": "Forecasts many related time series, with probabilistic outputs."},
    "no": {
     "q": "Is the input tabular data?",
     "yes": {"id": "xgb", "leaf": "XGBoost or Linear Learner", "sub": "Classification and regression on rows and columns."},
     "no": {"id": "media", "leaf": "Image classification, object detection, or BlazingText", "sub": "Images and text."}
    }
   },
   "no": {
    "q": "Do you need an anomaly score for each record?",
    "yes": {"id": "rcf", "leaf": "Random Cut Forest (RCF)", "sub": "Unsupervised anomaly detection: high scores are anomalies."},
    "no": {"id": "kmeans", "leaf": "K-Means or PCA", "sub": "Find groups (clustering) or reduce the number of features."}
   }
  },
  "caption": "Built-in algorithms run as SageMaker AI training jobs with no training code to write."
 },
 {
  "id": "distributed-training",
  "kind": "compare",
  "title": "Making deep learning training faster, or possible",
  "columns": [
   {"id": "dp", "label": "Data parallelism"},
   {"id": "mp", "label": "Model parallelism"},
   {"id": "spot", "label": "Managed spot training"},
   {"id": "cpu", "label": "Larger CPU instance"}
  ],
  "rows": [
   {"label": "Use when", "cells": ["The model fits on one GPU, but the dataset is large", "The model is too large for one GPU's memory", "Lower cost matters more than finishing time", "Classical ML on modest tabular data"]},
   {"label": "How it works", "cells": ["Each GPU holds a full model replica and trains on a different part of each batch; gradients are averaged (AllReduce)", "The model is split across GPUs, which pass activations to each other", "Training runs on spare EC2 capacity, with checkpoints to resume after interruptions", "More vCPUs and memory on one machine"]},
   {"label": "Effect on training time", "cells": ["Near-linear speedup as GPUs and instances are added (SMDDP library)", "Makes training possible; communication overhead means no speedup for a small model", "Often longer, because of interruptions", "Much slower than GPUs for deep learning"], "key": true}
  ],
  "caption": "When adding data-parallel workers, scale the global batch size and retune the learning rate."
 },
 {
  "id": "deployment-tests",
  "kind": "compare",
  "title": "Testing a new model version",
  "columns": [
   {"id": "shadow", "label": "Shadow test (shadow variant)"},
   {"id": "ab", "label": "A/B test (production variants)"},
   {"id": "canary", "label": "Blue/green with canary traffic shifting"},
   {"id": "offline", "label": "Offline evaluation (batch transform)"}
  ],
  "rows": [
   {"label": "Do real users receive the new model's responses?", "cells": ["No: only the production variant's responses are returned", "Yes, for their share of the traffic", "Yes: first a small canary share, then all traffic", "No"], "key": true},
   {"label": "Uses live traffic", "cells": ["Yes: a copy of each request", "Yes", "Yes", "No: historical data"]},
   {"label": "Purpose", "cells": ["Compare latency, errors, and outputs with no user impact", "Compare business metrics between versions", "Roll out safely, with automatic rollback on CloudWatch alarms", "Measure accuracy on held-out data before deployment"]}
  ],
  "caption": "Shadow tests validate changes to the model, the container, or the instance with live requests before promotion."
 },
 {
  "id": "training-curves",
  "kind": "decision",
  "title": "Reading training and validation loss curves",
  "root": {
   "q": "Does the training loss go down steadily?",
   "yes": {
    "q": "Is the validation loss rising while the training loss keeps falling?",
    "yes": {"id": "overfit", "leaf": "Overfitting", "sub": "Regularization (L1/L2, dropout), early stopping, more or augmented data, a simpler model."},
    "no": {
     "q": "Are both losses still high?",
     "yes": {"id": "underfit", "leaf": "Underfitting", "sub": "More capacity or features, longer training, less regularization."},
     "no": {"id": "good", "leaf": "Good fit", "sub": "Keep the checkpoint with the best validation loss."}
    }
   },
   "no": {
    "q": "Does it jump around or spike (diverge)?",
    "yes": {"id": "lr-high", "leaf": "Learning rate too high", "sub": "Lower the learning rate, add warmup steps, or clip gradients."},
    "no": {"id": "lr-low", "leaf": "Loss barely moves", "sub": "Raise the learning rate a little; check the data, labels, and feature scaling."}
   }
  },
  "caption": "A learning rate that is too high makes training unstable; one that is too low makes the loss fall very slowly."
 },
 {
  "id": "text-metrics",
  "kind": "compare",
  "title": "Metrics for generated text",
  "columns": [
   {"id": "rouge", "label": "ROUGE"},
   {"id": "bleu", "label": "BLEU"},
   {"id": "bertscore", "label": "BERTScore"},
   {"id": "perplexity", "label": "Perplexity"},
   {"id": "wer", "label": "Word error rate (WER)"}
  ],
  "rows": [
   {"label": "Compares against", "cells": ["Reference text", "Reference text", "Reference text", "No reference: the model's own token probabilities", "Reference transcript"]},
   {"label": "What it measures", "cells": ["Overlap of n-grams or the longest common subsequence; recall-oriented (how much of the reference is covered)", "Overlap of n-grams; precision-oriented, with a brevity penalty", "Semantic similarity of contextual embeddings, so paraphrases still score well", "How well a language model predicts the text; lower means more expected text", "Word insertions, deletions, and substitutions needed to match the reference"], "key": true},
   {"label": "Typical use", "cells": ["Summarization", "Machine translation", "Summarization, question answering, and other tasks where wording varies", "Comparing language models", "Speech recognition"]}
  ],
  "caption": "Bedrock automatic evaluation scores summarization accuracy with BERTScore; the open-source fmeval library (the engine behind SageMaker Clarify FMEval) reports ROUGE-N, METEOR, and BERTScore."
 },
 {
  "id": "eval-methods",
  "kind": "compare",
  "title": "Ways to evaluate a GenAI application",
  "columns": [
   {"id": "judge", "label": "LLM-as-a-judge"},
   {"id": "auto", "label": "Automatic (programmatic) metrics"},
   {"id": "human", "label": "Human evaluation"},
   {"id": "ops", "label": "Operational metrics"}
  ],
  "rows": [
   {"label": "Needs reference answers", "cells": ["No (optional for some metrics, such as correctness)", "Yes, for accuracy metrics", "No", "No"]},
   {"label": "Measures", "cells": ["Quality criteria such as correctness, helpfulness, faithfulness, and harmfulness, with an explanation for each score", "Similarity to references (BERTScore, F1), robustness, toxicity", "Any criteria that people can judge, such as brand voice", "Latency, errors, and token usage"], "key": true},
   {"label": "Scale and cost", "cells": ["Thousands of responses quickly, at model inference cost", "Fast and cheap", "Slow and costly; limited by reviewer time", "Continuous and cheap"]},
   {"label": "Use when", "cells": ["Subjective quality at scale without labeled answers", "Reference datasets exist", "High-stakes or nuanced judgments, or to calibrate a judge model", "Monitoring production health, not answer quality"]}
  ],
  "caption": "Bedrock Evaluations supports automatic, human, and LLM-as-a-judge evaluation jobs, plus knowledge base (RAG) evaluation."
 },
 {
  "id": "multi-model-hosting",
  "kind": "compare",
  "title": "Hosting many models on SageMaker AI",
  "columns": [
   {"id": "single", "label": "One endpoint per model"},
   {"id": "mme", "label": "Multi-model endpoint"},
   {"id": "mce", "label": "Multi-container endpoint"},
   {"id": "batch", "label": "Batch transform"}
  ],
  "rows": [
   {"label": "Models per endpoint", "cells": ["One", "Thousands, sharing one serving container and fleet", "Up to 15 containers, each with its own model or framework", "Not an endpoint: a job that runs and then stops"]},
   {"label": "How models load", "cells": ["Loaded when the endpoint is created", "Loaded from S3 on first invocation, then cached; rarely used models can see cold starts", "All containers load when the endpoint is created", "Loaded for each job"]},
   {"label": "Best for", "cells": ["A few high-traffic models", "Many models of the same framework with infrequent or uneven traffic", "A few models that need different frameworks, or a serial inference pipeline", "Offline predictions on large datasets, with no real-time API"], "key": true}
  ],
  "caption": "A multi-model endpoint serves models that use the same framework; a multi-container endpoint fits models that need different frameworks."
 },
 {
  "id": "agentcore",
  "kind": "compare",
  "title": "Amazon Bedrock AgentCore services",
  "columns": [
   {"id": "runtime", "label": "AgentCore Runtime"},
   {"id": "gateway", "label": "AgentCore Gateway"},
   {"id": "memory", "label": "AgentCore Memory"},
   {"id": "identity", "label": "AgentCore Identity"},
   {"id": "observability", "label": "AgentCore Observability"}
  ],
  "rows": [
   {"label": "What it does", "cells": ["Serverless hosting for agents and tools built with any framework", "Turns APIs, Lambda functions, and existing services into MCP tools", "Short-term memory within a session; long-term memory across sessions", "Agent identity and authentication with existing identity providers", "Traces and metrics for each step of an agent's work"], "key": true},
   {"label": "Key facts", "cells": ["Each session runs in a dedicated microVM for up to 8 hours; supports MCP and A2A", "OpenAPI, Smithy, and Lambda targets; inbound and outbound authentication", "Long-term memory extracts user preferences, facts, and session summaries", "Works with identity providers such as Amazon Cognito and Okta", "Inspect execution paths, intermediate outputs, and bottlenecks"]},
   {"label": "Use when", "cells": ["Deploying an agent without managing servers, including long-running tasks", "Many agents must discover and call the same tools securely", "Agents must remember users and context between visits", "Agents act for users or call tools that need credentials", "Debugging and monitoring agents in production"]}
  ],
  "caption": "The services work together or independently. Others include Code Interpreter, Browser, Policy, Evaluations, and Registry."
 },
 {
  "id": "bedrock-inference-options",
  "kind": "compare",
  "title": "Amazon Bedrock inference options",
  "columns": [
   {"id": "ondemand", "label": "On-demand"},
   {"id": "cris", "label": "Cross-Region inference"},
   {"id": "pt", "label": "Provisioned Throughput"},
   {"id": "batch", "label": "Batch inference"}
  ],
  "rows": [
   {"label": "How you pay", "cells": ["Per input and output token", "Per token, at the price of the Region you call from; no extra routing cost", "Fixed hourly price per model unit; 1-month and 6-month commitments lower the hourly price", "Per token, for jobs that read prompts from S3"]},
   {"label": "Capacity", "cells": ["Shared capacity with account quotas; requests can be throttled at peaks", "Requests are routed to Regions within a geography (or globally) for more throughput; capacity is not reserved", "A fixed throughput level that you buy: each model unit processes a set number of input and output tokens per minute", "Large jobs run asynchronously; results are written to S3"], "key": true},
   {"label": "Best for", "cells": ["Variable or unpredictable traffic, and prototypes", "Traffic bursts and higher availability, with no commitment", "Steady, predictable, high-volume traffic", "Offline workloads where no user waits, such as nightly summaries"]}
  ],
  "caption": "Batch inference is not supported for provisioned models, and inference profiles do not support Provisioned Throughput."
 },
 {
  "id": "traffic-shifting",
  "kind": "compare",
  "title": "SageMaker AI deployment guardrails",
  "columns": [
   {"id": "allatonce", "label": "Blue/green: all at once"},
   {"id": "canary", "label": "Blue/green: canary"},
   {"id": "linear", "label": "Blue/green: linear"},
   {"id": "rolling", "label": "Rolling deployment"}
  ],
  "rows": [
   {"label": "How traffic moves", "cells": ["All traffic shifts to the new (green) fleet in one step", "A canary portion (up to 50% of the green fleet) first, then the rest", "Several steps of 10-50% of the green fleet's capacity", "The fleet is updated in batches of 5-50% of its instances"]},
   {"label": "Extra capacity during the update", "cells": ["A full second fleet", "A full second fleet", "A full second fleet", "About one batch: old instances are removed after each batch"], "key": true},
   {"label": "Safety", "cells": ["Baking period with CloudWatch alarms; rollback to the old fleet", "Baking period on the canary; rollback if alarms trip", "Baking period after each step; rollback if alarms trip", "Baking period after each batch; auto-rollback if alarms trip"]}
  ],
  "caption": "Rolling deployments suit large models, large endpoints, and accelerated (GPU) instances that are in high demand."
 },
 {
  "id": "bedrock-observability",
  "kind": "compare",
  "title": "Observing GenAI applications on AWS",
  "columns": [
   {"id": "genai", "label": "CloudWatch generative AI observability"},
   {"id": "metrics", "label": "Bedrock runtime metrics (CloudWatch)"},
   {"id": "invlog", "label": "Bedrock model invocation logging"},
   {"id": "cloudtrail", "label": "AWS CloudTrail"}
  ],
  "rows": [
   {"label": "Captures", "cells": ["Curated views of latency, usage, and errors, plus end-to-end traces across models, knowledge bases, guardrails, and tools", "Aggregated numbers: invocations, latency, time to first token, tokens, throttles, errors", "Full input and output data of every model invocation, with token counts", "API activity: which identity called which API, and when"], "key": true},
   {"label": "Where it goes", "cells": ["CloudWatch console views and traces", "CloudWatch metrics, for alarms and dashboards", "CloudWatch Logs, Amazon S3, or both", "CloudTrail event history and trails"]},
   {"label": "Use for", "cells": ["Finding which component of a GenAI application is slow or failing", "Alarms on latency, throttling, and usage", "Auditing and debugging what was asked and answered", "Security auditing of who did what"]}
  ],
  "caption": "Model invocation logging is disabled by default; turn it on in each Region before you need the records."
 },
 {
  "id": "fm-cost-levers",
  "kind": "compare",
  "title": "Levers for FM inference cost",
  "columns": [
   {"id": "cache", "label": "Prompt caching"},
   {"id": "routing", "label": "Intelligent prompt routing"},
   {"id": "batch", "label": "Batch inference"},
   {"id": "distill", "label": "Model distillation"}
  ],
  "rows": [
   {"label": "Cuts cost by", "cells": ["Reusing a cached prompt prefix, so repeated input tokens cost less and responses start sooner", "Using a smaller fallback model unless a larger model in the same family is predicted to answer clearly better", "Processing large offline jobs asynchronously instead of request by request", "Training a smaller student model on a larger teacher model's responses for one use case"]},
   {"label": "Best for", "cells": ["Long prompt prefixes that repeat: system prompts, documents, tool definitions, multi-turn chats", "Mixed traffic of easy and hard requests, in English", "Workloads where no user is waiting", "High-volume, narrow tasks where a smaller model can match the larger one"], "key": true},
   {"label": "Watch out for", "cells": ["The cache expires without hits (many models use a 5-minute TTL)", "Routes only between models of the same family", "Results arrive only when the job completes", "Needs a distillation job and evaluation before use"]}
  ],
  "caption": "Choosing a smaller model and trimming prompt and output length are the simplest levers of all."
 },
 {
  "id": "guardrail-policies",
  "kind": "compare",
  "title": "Amazon Bedrock Guardrails policies",
  "columns": [
   {"id": "content", "label": "Content filters"},
   {"id": "topics", "label": "Denied topics"},
   {"id": "words", "label": "Word filters"},
   {"id": "pii", "label": "Sensitive information filters"},
   {"id": "grounding", "label": "Contextual grounding checks"},
   {"id": "reasoning", "label": "Automated Reasoning checks"}
  ],
  "rows": [
   {"label": "Catches", "cells": ["Harmful categories (Hate, Insults, Sexual, Violence, Misconduct) and prompt attacks such as jailbreaks and prompt injections", "Topics you define as off limits", "Exact words or phrases you list, plus a ready-to-use profanity filter", "PII in standard formats and custom regex entities, in inputs and responses", "Responses not grounded in the source information, or irrelevant to the user's query", "Responses that break logical rules and policies you define"], "key": true},
   {"label": "Example", "cells": ["Block a jailbreak attempt in a user prompt", "A banking assistant avoids illegal investment advice", "Block competitor names", "Mask email addresses in responses", "Block a RAG answer that adds facts missing from the retrieved documents", "Check that an answer follows the rules in a policy written in natural language"]}
  ],
  "caption": "Contextual grounding checks need a reference source and the user query with each response; you set grounding and relevance thresholds from 0 to 0.99."
 },
 {"id": "training-data-sources", "kind": "compare", "title": "Where a SageMaker AI training job reads its data",
  "columns": [{"id": "s3file", "label": "S3, File mode"}, {"id": "fastfile", "label": "S3, FastFile mode"}, {"id": "pipe", "label": "S3, Pipe mode"}, {"id": "fsx", "label": "FSx for Lustre"}, {"id": "efs", "label": "Amazon EFS"}],
  "rows": [
   {"label": "How data arrives", "cells": ["Whole dataset downloaded to the instance's EBS volume before training", "Files listed at start, streamed on demand behind a POSIX file view", "Streamed sequentially into a named pipe", "Mounted file system, optionally linked to an S3 bucket", "Mounted NFS file system"]},
   {"label": "Training starts", "cells": ["After the download finishes", "Almost immediately", "Almost immediately", "Almost immediately", "Almost immediately"], "key": true},
   {"label": "Disk needed on the instance", "cells": ["Room for the full dataset", "Little", "Only the model artifacts", "None for data", "None for data"]},
   {"label": "Notes", "cells": ["Default mode; simplest", "Random access works, sequential reads work best; no augmented manifests", "Largely replaced by FastFile", "Highest throughput, lowest latency; job runs in a VPC subnet in the file system's AZ", "Shared files across jobs and notebooks; job runs in the VPC"]}
  ],
  "caption": "File, FastFile and Pipe modes also accept S3 Express One Zone directory buckets as the input location."},
 {"id": "ingest-bottlenecks", "kind": "compare", "title": "Common capacity limits in ML data ingestion",
  "columns": [{"id": "kds", "label": "Kinesis Data Streams (provisioned)"}, {"id": "s3prefix", "label": "Amazon S3 prefix"}, {"id": "ddb", "label": "DynamoDB table"}, {"id": "glue", "label": "AWS Glue Spark job"}, {"id": "ebs", "label": "Training instance volume"}],
  "rows": [
   {"label": "Symptom", "cells": ["ProvisionedThroughputExceededException", "503 Slow Down errors", "ProvisionedThroughputExceededException or throttled requests", "Out-of-memory errors or slow stages", "No space left on device"]},
   {"label": "Limit", "cells": ["1,000 records per second written per shard; 2 MB/s read per shard (shared by standard consumers)", "At least 3,500 writes and 11,000 reads per second per partitioned prefix", "Read and write capacity of the table and its partitions", "Memory and cores of each worker (DPU)", "VolumeSizeInGB of the training instance"]},
   {"label": "Fix", "cells": ["More shards, on-demand mode, a better partition key, or enhanced fan-out", "Spread keys across more prefixes; retry with backoff", "On-demand mode, more capacity, or a key that spreads traffic", "Larger worker type (G.2X) or more workers", "Larger volume, or FastFile mode instead of File mode"], "key": true}
  ],
  "caption": "Find the component that throttles first, then fix that component; adding capacity elsewhere does not help."},
 {"id": "s3-classes", "kind": "compare", "title": "Amazon S3 storage classes for ML data",
  "columns": [{"id": "standard", "label": "S3 Standard"}, {"id": "it", "label": "S3 Intelligent-Tiering"}, {"id": "ia", "label": "S3 Standard-IA"}, {"id": "gir", "label": "S3 Glacier Instant Retrieval"}, {"id": "gfr", "label": "S3 Glacier Flexible Retrieval"}, {"id": "gda", "label": "S3 Glacier Deep Archive"}, {"id": "xoz", "label": "S3 Express One Zone"}],
  "rows": [
   {"label": "Access pattern", "cells": ["Frequent", "Unknown or changing", "About once a month", "About once a quarter", "About once a year", "Less than once a year", "Very frequent, latency-sensitive"]},
   {"label": "First byte", "cells": ["Milliseconds", "Milliseconds (archive tiers optional)", "Milliseconds", "Milliseconds", "Minutes to hours, after a restore", "Hours, after a restore", "Single-digit milliseconds"], "key": true},
   {"label": "Minimum storage duration", "cells": ["None", "None", "30 days", "90 days", "90 days", "180 days", "None"]},
   {"label": "Notes", "cells": ["Default class", "Monitoring fee per object; no retrieval fees", "Per-GB retrieval fee; 128 KB minimum billable size", "Per-GB retrieval fee", "Restore before reading", "Lowest storage price", "Directory buckets in one Availability Zone"]}
  ],
  "caption": "Lifecycle rules move objects to colder classes as they age; Object Lock makes them write-once-read-many."},
 {"id": "streaming-options", "kind": "compare", "title": "AWS streaming ingestion options for ML",
  "columns": [{"id": "kds", "label": "Kinesis Data Streams"}, {"id": "firehose", "label": "Amazon Data Firehose"}, {"id": "flink", "label": "Managed Service for Apache Flink"}, {"id": "msk", "label": "Amazon MSK"}, {"id": "lambda", "label": "AWS Lambda consumer"}],
  "rows": [
   {"label": "Role", "cells": ["Durable stream with ordered records per shard", "Managed delivery to S3 and other destinations", "Stateful stream processing", "Managed Apache Kafka", "Per-batch processing code"]},
   {"label": "Best for", "cells": ["Many consumers, replay within the retention period", "Landing data in S3 with no code, optionally as Parquet or ORC", "Windows, joins and aggregations, such as rolling features", "Moving existing Kafka producers and consumers with few changes", "Light transforms or calling an endpoint for each event"], "key": true},
   {"label": "Keeps state across events", "cells": ["No (stores records)", "No", "Yes, with checkpoints", "No (stores records)", "No"]},
   {"label": "Replay", "cells": ["Yes, 24 hours by default, up to 365 days", "No", "From its source", "Yes, per topic retention", "From its source"]}
  ],
  "caption": "A common pattern: Kinesis Data Streams into Managed Service for Apache Flink, which writes aggregated features to the SageMaker Feature Store online store."},
 {"id": "feature-store-stores", "kind": "compare", "title": "SageMaker Feature Store storage options",
  "columns": [{"id": "online", "label": "Online store: Standard"}, {"id": "standardv2", "label": "Online store: Standard_V2"}, {"id": "inmemory", "label": "Online store: InMemory"}, {"id": "offline", "label": "Offline store in S3"}],
  "rows": [
   {"label": "Keeps", "cells": ["Latest record per ID, by event time", "Latest record per ID, by event time", "Latest record per ID, by event time", "Every record, appended (full history)"]},
   {"label": "Best for", "cells": ["Low-latency lookups at inference (the default tier)", "Wide records where only a few features change: partial writes with UpdateRecord", "Very low latency; list, set and vector collection types (ElastiCache for Redis OSS)", "Training sets and point-in-time queries with Athena; Iceberg format recommended"], "key": true},
   {"label": "Throughput mode", "cells": ["On-demand or provisioned", "On-demand", "On-demand", "On-demand or provisioned (offline-only groups)"]}
  ],
  "caption": "Ingest with PutRecord (batches or streams), the Feature Store Spark connector (large backfills), or a Data Wrangler export. A TtlDuration hard deletes expired records from the online store and adds them to the offline store."},
{"id": "rag-patterns", "kind": "compare", "title": "RAG patterns in Amazon Bedrock Knowledge Bases",
  "columns": [{"id": "vector", "label": "Vector knowledge base"}, {"id": "structured", "label": "Structured data (text-to-SQL)"}, {"id": "graph", "label": "GraphRAG"}],
  "rows": [
    {"label": "Your data", "cells": ["Documents: PDF, HTML, text, office files", "Tables in Amazon Redshift or the AWS Glue Data Catalog", "Documents whose facts refer to each other"]},
    {"label": "How it retrieves", "cells": ["Embeds the question and returns the closest chunks", "Turns the question into SQL and runs it on the query engine", "Vector search first, then follows graph links in Amazon Neptune Analytics to related chunks"]},
    {"label": "Best for", "cells": ["Answers found in one or a few passages, with citations", "Exact counts, sums, filters and joins", "Questions that connect entities across several documents"], "key": true},
    {"label": "Watch out for", "cells": ["Cannot add up rows or follow links between documents", "Enforce access with database permissions; sync after schema changes", "Costs more than plain vector search; Neptune Analytics has no auto scaling"]}
  ],
  "caption": "One assistant can use more than one pattern: a structured knowledge base for numbers and a vector knowledge base for policies."},
{"id": "hpo-strategies", "kind": "compare", "title": "Search strategies in SageMaker AI automatic model tuning",
  "columns": [{"id": "bayesian", "label": "Bayesian (default)"}, {"id": "hyperband", "label": "Hyperband"}, {"id": "random", "label": "Random"}, {"id": "grid", "label": "Grid"}],
  "rows": [
    {"label": "How it chooses values", "cells": ["Learns from finished jobs to choose the next values", "Compares jobs at the same epoch and stops the weak ones early", "Independent random choices", "Every combination of the listed values"]},
    {"label": "Best for", "cells": ["The best result from a limited number of jobs", "Iterative training that reports a metric every epoch", "The most jobs in parallel, to finish fast", "Small sets of categorical values that must all be tried"], "key": true},
    {"label": "Watch out for", "cells": ["Benefits less from very high parallelism", "Turn the tuning job's own early stopping off", "Does not learn from earlier results", "Categorical values only"]}
  ],
  "caption": "Warm start reuses up to 5 earlier tuning jobs that have the same objective metric and hyperparameters."},
{"id": "training-code-options", "kind": "compare", "title": "Three ways to bring training code to SageMaker AI", "columns": [{"id": "builtin", "label": "Built-in algorithm"}, {"id": "script", "label": "Script mode"}, {"id": "byoc", "label": "Your own container image"}], "rows": [{"label": "You provide", "cells": ["Data and hyperparameters only", "A training script; AWS provides the framework container", "A complete container image in Amazon ECR"]}, {"label": "Best for", "cells": ["A standard problem that an existing algorithm solves", "Your own model code in PyTorch, TensorFlow, scikit-learn or XGBoost", "System libraries or runtimes that the framework containers lack"], "key": true}, {"label": "How inputs and outputs work", "cells": ["Fixed data formats, such as CSV with the target in the first column", "Hyperparameters as arguments, channels at SM_CHANNEL_* paths, model saved to SM_MODEL_DIR", "Your image must follow the same /opt/ml paths"]}], "caption": "Script mode is the usual choice for custom models: the least work that still runs your own code."},
{"id": "ensemble-methods", "kind": "compare", "title": "Ways to combine models", "columns": [{"id": "stack", "label": "Stacking"}, {"id": "average", "label": "Averaging or voting"}, {"id": "cascade", "label": "Cascade"}, {"id": "boost", "label": "Boosting or bagging"}], "rows": [{"label": "How it works", "cells": ["A meta-model learns from the base models' predictions", "The mean of the probabilities, or a majority vote", "A cheap model answers first; an expensive one handles the rest", "Many weak learners trained inside one algorithm"]}, {"label": "Best for", "cells": ["Models with different strengths, when labeled data is available", "A quick gain with no extra training", "Lower inference cost at almost the same accuracy", "Strong tabular models such as XGBoost or random forests"], "key": true}, {"label": "Watch out for", "cells": ["Train the meta-model on out-of-fold predictions to avoid leakage", "Every model runs for every request", "Needs a reliable confidence signal from the cheap model", "It is one algorithm, not a way to merge finished models"]}], "caption": "Models that make different mistakes gain the most from being combined."},
{"id": "retrieval-levers", "kind": "compare", "title": "Levers to improve retrieval in a knowledge base", "columns": [{"id": "hybrid", "label": "Hybrid search"}, {"id": "rerank", "label": "Reranking"}, {"id": "filter", "label": "Metadata filters"}, {"id": "decompose", "label": "Query decomposition"}], "rows": [{"label": "What it does", "cells": ["Combines keyword matching with semantic search", "A reranker model reorders the retrieved candidates by relevance", "Searches only chunks whose metadata matches", "Splits a complex question into sub-questions and retrieves for each"]}, {"label": "Fixes", "cells": ["Exact codes, names or rare terms that embeddings blur", "The right chunk is retrieved but ranked too low", "Chunks from the wrong product, year or language", "Multi-part questions where only one part is covered"], "key": true}, {"label": "Watch out for", "cells": ["The vector store must support it and have a text field", "Adds a little latency and a per-query charge", "Documents need the metadata first", "More retrieval calls per question"]}], "caption": "Change one lever at a time and measure it on a fixed set of test questions."},
{"id": "experiment-record", "kind": "compare", "title": "Where reproducible experiments are recorded", "columns": [{"id": "mlflow", "label": "SageMaker AI MLflow App"}, {"id": "registry", "label": "SageMaker Model Registry"}, {"id": "prompts", "label": "Bedrock Prompt Management"}, {"id": "evals", "label": "Bedrock Evaluations"}], "rows": [{"label": "Records", "cells": ["Runs: parameters, metrics, artifacts and tags", "Model versions with an approval status", "Prompt drafts and immutable numbered versions", "Scores of models or RAG systems on a prompt dataset"], "key": true}, {"label": "Makes repeatable", "cells": ["A training run: code commit, data version, image, seed, hyperparameters", "Which model version was approved and deployed, and by whom", "Which wording and model settings produced a reply", "A quality comparison: the same dataset for every candidate"]}, {"label": "Typical next step", "cells": ["Register the best run's model", "Approval starts the deployment pipeline", "The application calls a version; rollback points to the previous one", "Choose a model or prompt, then run it again after changes"]}], "caption": "Traditional ML experiments live in MLflow and Model Registry. Generative AI experiments live in Prompt Management and Bedrock Evaluations."},
{"id": "drift-signals", "kind": "compare", "title": "What to watch after a model is deployed", "columns": [{"id": "data", "label": "Data drift"}, {"id": "prediction", "label": "Prediction drift"}, {"id": "quality", "label": "Model quality"}, {"id": "health", "label": "Endpoint health"}], "rows": [{"label": "Compares", "cells": ["Input feature distributions with the training data baseline", "The distribution of predicted values with the baseline", "Predictions with ground truth, against the validation error", "Latency, errors and utilization in Amazon CloudWatch"]}, {"label": "Needs labels", "cells": ["No", "No", "Yes, and they often arrive late", "No"], "key": true}, {"label": "Tells you", "cells": ["Early warning that the world has changed", "The model's outputs are shifting", "Whether the predictions are still accurate", "Whether requests are answered; nothing about accuracy"]}], "caption": "The baseline is the training data and validation error of the model in production. After retraining, the new training data becomes the next baseline."},
{"id": "rag-eval-metrics", "kind": "compare", "title": "Metrics for a RAG system in Amazon Bedrock Evaluations", "columns": [{"id": "retrieve", "label": "Retrieval quality"}, {"id": "generate", "label": "Answer quality"}, {"id": "citation", "label": "Grounding in sources"}, {"id": "text", "label": "Text metrics"}], "rows": [{"label": "Metrics", "cells": ["Context relevance, Context coverage", "Correctness, Completeness, Faithfulness", "Citation precision, Citation coverage", "ROUGE, BERTScore"], "key": true}, {"label": "Job type", "cells": ["Retrieve only", "Retrieve and generate", "Retrieve and generate", "Your own script, for example in a build pipeline"]}, {"label": "Answers the question", "cells": ["Did the knowledge base find the right context?", "Is the answer right, complete, and supported by the context?", "Do the cited sources back up the answer?", "Did a change move the answers away from the references?"]}, {"label": "Needs reference answers", "cells": ["For Context coverage", "For Correctness and Completeness", "No", "Yes"]}], "caption": "A low Faithfulness score means the answer says things that the retrieved context does not support."},
{"id": "orchestrators", "kind": "compare", "title": "Choosing an orchestrator for ML workflows", "columns": [{"id": "sfn", "label": "AWS Step Functions"}, {"id": "pipelines", "label": "SageMaker Pipelines"}, {"id": "rule", "label": "EventBridge rule + Lambda"}, {"id": "scheduler", "label": "EventBridge Scheduler"}], "rows": [{"label": "What it does", "cells": ["Runs a state machine across any AWS services, and can wait for long jobs", "Runs a graph of SageMaker AI steps, with lineage in Studio", "Reacts to one event with one function", "Starts a target at a fixed time or rate, with a time zone"]}, {"label": "Best for", "cells": ["Several services in sequence, with retries, branches and error handling", "Workflows in which every step is a SageMaker AI job", "One short step when something happens", "Starting a workflow on a schedule"], "key": true}, {"label": "Watch out for", "cells": ["You define each state and its error handling", "Steps outside SageMaker AI need a Lambda or callback step", "No state between steps and no waiting for long jobs", "It only starts things; it does not orchestrate the steps"]}], "caption": "A common design: EventBridge Scheduler starts a Step Functions state machine, which runs the SageMaker AI jobs."},
{"id": "fm-deployment", "kind": "compare", "title": "Where to deploy a foundation model", "columns": [{"id": "catalog", "label": "Bedrock catalog model"}, {"id": "import", "label": "Bedrock Custom Model Import"}, {"id": "sagemaker", "label": "SageMaker AI endpoint"}], "rows": [{"label": "Which model", "cells": ["A model that Amazon Bedrock already offers", "Your own open-weights model with a supported architecture", "Any model in any container"]}, {"label": "You manage", "cells": ["Nothing: no hosting at all", "The import job; serving is serverless", "Instances, container, scaling and resource allocation"], "key": true}, {"label": "You pay for", "cells": ["Tokens (on-demand) or model units (Provisioned Throughput)", "Active model copies in 5-minute windows", "Instance time while the endpoint exists"]}, {"label": "Watch out for", "cells": ["Check this option first", "ModelNotReadyException after idle time: retry. No batch inference", "Idle instances are still billed"]}], "caption": "Check the catalog first, then Custom Model Import, and use a SageMaker AI endpoint when you need a custom container or full control."},
{"id": "vpc-endpoint-types", "kind": "compare", "title": "Private network paths from a VPC to AWS services", "columns": [{"id": "interface", "label": "Interface VPC endpoint"}, {"id": "gateway", "label": "Gateway VPC endpoint"}, {"id": "nat", "label": "NAT gateway"}], "rows": [{"label": "What it is", "cells": ["Private IP addresses in your subnets for one AWS API (AWS PrivateLink)", "A route table entry to the service", "Outbound internet access for private subnets"]}, {"label": "Services", "cells": ["Most AWS APIs, such as SageMaker AI Runtime, Amazon Bedrock and AWS KMS", "Amazon S3 and Amazon DynamoDB only", "Anything on the internet"], "key": true}, {"label": "Access control", "cells": ["Security groups, an endpoint policy, and the aws:SourceVpce condition key", "An endpoint policy, and aws:SourceVpce in bucket policies", "None for AWS APIs: traffic leaves the VPC"]}], "caption": "With private DNS on an interface endpoint, the normal API hostname resolves to the private addresses, so code does not change."},
{"id": "endpoint-objects", "kind": "compare", "title": "The three objects behind a SageMaker AI real-time endpoint", "columns": [{"id": "model", "label": "Model"}, {"id": "config", "label": "Endpoint configuration"}, {"id": "endpoint", "label": "Endpoint"}], "rows": [{"label": "Defines", "cells": ["Container image, model artifact in S3, execution role, environment variables", "Production variants: model, instance type and count; optional KMS key", "The HTTPS endpoint that serves requests"], "key": true}, {"label": "Created with", "cells": ["create_model", "create_endpoint_config", "create_endpoint"]}, {"label": "To change it", "cells": ["Create a new model", "Create a new endpoint configuration", "update_endpoint with the new configuration: same name, no downtime"]}], "caption": "In AWS CloudFormation these are AWS::SageMaker::Model, AWS::SageMaker::EndpointConfig and AWS::SageMaker::Endpoint."},
{"id": "scaling-metrics", "kind": "compare", "title": "Metrics for scaling SageMaker AI inference", "columns": [{"id": "invocations", "label": "Invocations per instance"}, {"id": "concurrency", "label": "Concurrent requests"}, {"id": "backlog", "label": "Backlog per instance"}, {"id": "cpu", "label": "CPU or GPU utilization"}], "rows": [{"label": "Measures", "cells": ["Requests per minute for each instance", "Requests in flight, including queued ones; reported every 10 seconds", "Queued requests divided by instances", "How busy the hardware is"]}, {"label": "Best for", "cells": ["Real-time endpoints with short, similar requests", "Bursts and long or streaming requests, such as LLMs", "Asynchronous Inference, including scale to zero", "Requests whose work varies a lot"], "key": true}, {"label": "Watch out for", "cells": ["Reacts slowly to sudden bursts; use a longer scale-in cooldown against flapping", "Limit the concurrency on each instance so that a GPU is not overloaded", "At zero instances, a step policy on HasBacklogWithoutCapacity starts the first one", "A custom metric for target tracking"]}], "caption": "Target tracking keeps the chosen metric near a target value by adding and removing instances."},
{"id": "cicd-tools", "kind": "compare", "title": "AWS developer tools in an ML release pipeline", "columns": [{"id": "connections", "label": "AWS CodeConnections"}, {"id": "pipeline", "label": "AWS CodePipeline"}, {"id": "build", "label": "AWS CodeBuild"}], "rows": [{"label": "Role", "cells": ["Links AWS to GitHub, GitLab or Bitbucket", "Runs the stages: source, build, train, deploy, approve", "Runs commands from a buildspec: tests, image build, scans"], "key": true}, {"label": "Typical problem", "cells": ["Status PENDING: complete the connection in the console", "Source action denied: the role lacks codeconnections:UseConnection", "A failing command fails the build and stops the release"]}, {"label": "Useful features", "cells": ["One connection covers the repositories of an organization", "Manual approval actions with Amazon SNS; rejected after 7 days without an answer", "Test reports show every test case, for example from JUnit XML"]}], "caption": "Code in AWS CodeCommit needs no connection: the CodeCommit source action reads it directly."},
{"id": "ml-tests", "kind": "compare", "title": "Automated tests in an ML pipeline", "columns": [{"id": "unit", "label": "Unit and prompt tests"}, {"id": "data", "label": "Data tests"}, {"id": "gate", "label": "Model quality gate"}, {"id": "smoke", "label": "Smoke and integration tests"}], "rows": [{"label": "Checks", "cells": ["Code or a prompt gives known outputs for known inputs", "Schema, value ranges and missing values of new data", "The evaluation metric beats a threshold or the live model", "The deployed endpoint or agent answers correctly"], "key": true}, {"label": "Runs", "cells": ["In the build stage, on every change", "Before training", "After evaluation, before registration or promotion", "After the staging deployment, before production"]}, {"label": "Catches", "cells": ["Bugs in feature code; prompt regressions and injections", "Broken or shifted input files", "A retrained or fine-tuned model that is worse", "Wrong container, configuration or permissions"]}], "caption": "Cheap tests run first. Each failed test stops the pipeline before the next, more expensive stage."},
{"id": "retrain-triggers", "kind": "compare", "title": "When to retrain a model", "columns": [{"id": "schedule", "label": "On a schedule"}, {"id": "alarm", "label": "On a drift or quality alarm"}, {"id": "volume", "label": "On new data volume"}], "rows": [{"label": "Trigger", "cells": ["EventBridge Scheduler at a fixed time", "A CloudWatch alarm whose state change matches an EventBridge rule", "A count of new labeled examples reaches a threshold"]}, {"label": "Best for", "cells": ["Fixed rules, such as a quarterly retraining requirement", "Reacting to real change in the data or in accuracy", "Labels that arrive in irregular batches"], "key": true}, {"label": "Watch out for", "cells": ["May retrain when nothing changed, or too late", "Needs a baseline and monitoring first", "Needs a reliable count of new labels"]}], "caption": "Whatever starts it, a retraining pipeline should register the new model only if it beats the one in production."},
{"id": "instance-families", "kind": "compare", "title": "Instance families for SageMaker AI inference", "columns": [{"id": "cpu", "label": "Compute-optimized CPU"}, {"id": "graviton", "label": "AWS Graviton CPU"}, {"id": "gpu", "label": "GPU"}, {"id": "inferentia", "label": "AWS Inferentia"}], "rows": [{"label": "Best for", "cells": ["Small, fast models such as gradient-boosted trees", "The same CPU workloads at a lower price", "Deep learning: large vision and language models", "Deep learning inference at a lower cost for each request"], "key": true}, {"label": "Watch out for", "cells": ["Too slow for large neural networks", "The container image must be built for arm64", "Costly if a small model leaves it idle", "The model must be compiled for the chip"]}, {"label": "How to choose", "cells": ["Meets the latency target at the lowest cost", "Test with an arm64 image", "When CPUs miss the latency target by a wide margin", "Compare with GPUs in a load test"]}], "caption": "An Inference Recommender load test compares candidates on latency, throughput and cost for each request."},
{"id": "purchasing-options", "kind": "compare", "title": "Ways to pay for SageMaker AI compute", "columns": [{"id": "ondemand", "label": "On-demand"}, {"id": "spot", "label": "Managed Spot Training"}, {"id": "sp", "label": "SageMaker AI Savings Plan"}, {"id": "serverless", "label": "Serverless or scale to zero"}], "rows": [{"label": "How it works", "cells": ["No commitment; pay for what runs", "Spare capacity at a large discount; can be interrupted", "A 1-year or 3-year hourly commitment at a lower price", "Pay per use; nothing while idle"]}, {"label": "Best for", "cells": ["Deadlines, short or unpredictable work", "Training that checkpoints and can finish later", "Steady usage that runs every hour, such as production endpoints", "Development and intermittent traffic"], "key": true}, {"label": "Watch out for", "cells": ["The highest price for steady load", "Maximum wait time must exceed maximum runtime; no fallback to on-demand", "Paid for idle hours too; Compute Savings Plans do not cover SageMaker AI", "Cold starts"]}], "caption": "Right-size and remove idle resources first. Commit last, and only to the steady base."},
{"id": "service-tiers", "kind": "compare", "title": "Amazon Bedrock service tiers", "columns": [{"id": "flex", "label": "Flex"}, {"id": "standard", "label": "Standard"}, {"id": "priority", "label": "Priority"}, {"id": "reserved", "label": "Reserved"}], "rows": [{"label": "Price and speed", "cells": ["Lower price; longer processing times are possible", "The default when no tier is set", "Higher price; preferential processing", "Dedicated capacity, arranged with AWS"]}, {"label": "Best for", "cells": ["Work that can wait: evaluations, summaries, background agents", "Everyday interactive traffic", "Latency-critical, customer-facing requests", "Steady, mission-critical volume"], "key": true}, {"label": "Quota", "cells": ["Shares the on-demand quota", "Shares the on-demand quota", "Shares the on-demand quota", "Separate capacity"]}], "caption": "The tier is chosen for each request, so one account can mix tiers by application."},
{"id": "access-controls", "kind": "compare", "title": "Where access to ML resources is decided", "columns": [{"id": "identity", "label": "Identity policy on a role"}, {"id": "resource", "label": "Resource policy"}, {"id": "scp", "label": "Service control policy"}, {"id": "condition", "label": "Condition keys"}], "rows": [{"label": "Attached to", "cells": ["A user or role", "A resource: an S3 bucket policy or a KMS key policy", "An organization, organizational unit or account", "Statements in any of these policies"]}, {"label": "Typical use", "cells": ["Allow only the actions and resources a job needs; restrict iam:PassRole", "A second lock: name the roles that may read a bucket or use a key", "Organization-wide limits, such as blocking long-term API keys", "Require settings: a volume KMS key, VPC subnets, a guardrail, matching tags"], "key": true}, {"label": "Evaluation", "cells": ["An allow here is needed", "Must also allow, for encrypted or cross-account data", "Never grants; only limits", "Refine when a statement applies"]}], "caption": "An explicit deny in any applicable policy always wins over every allow."},
{"id": "audit-tools", "kind": "compare", "title": "Auditing ML systems on AWS", "columns": [{"id": "trail", "label": "CloudTrail management events"}, {"id": "data", "label": "CloudTrail data events"}, {"id": "config", "label": "AWS Config"}], "rows": [{"label": "Answers", "cells": ["Who created, changed or deleted a resource, and when", "Who invoked an endpoint or read an object", "What a resource looks like, how it changed, and whether it complies"], "key": true}, {"label": "Default", "cells": ["On: 90 days in the event history", "Off: enable them in a trail", "Off: turn on the recorder and rules"]}, {"label": "Examples", "cells": ["CreateModel, DeleteEndpoint, access denied errors; Bedrock InvokeModel", "SageMaker AI InvokeEndpoint, without request bodies", "Managed rules: network isolation enabled, model in a VPC, KMS key configured"]}], "caption": "For long-term retention, a trail delivers logs to Amazon S3; S3 Object Lock protects them from deletion."},
{"id": "bedrock-credentials", "kind": "compare", "title": "Credentials for calling Amazon Bedrock", "columns": [{"id": "role", "label": "IAM role"}, {"id": "short", "label": "Short-term API key"}, {"id": "long", "label": "Long-term API key"}], "rows": [{"label": "What it is", "cells": ["Temporary credentials, signed requests", "A bearer token made from your current credentials", "A bearer token backed by an IAM user"]}, {"label": "Lifetime", "cells": ["Refreshed automatically", "Up to 12 hours, in one Region", "Long-lived until it expires or is deleted"]}, {"label": "Use for", "cells": ["Every workload that runs on AWS", "Tools that can only send a bearer token", "Exploration only"], "key": true}, {"label": "Control", "cells": ["Least-privilege policy on the role", "Inherits the permissions of the identity that created it", "Can be blocked with a service control policy"]}], "caption": "CloudTrail logs the calls and the caller identity. The API key itself is not logged."},
{"id": "pii-tools", "kind": "compare", "title": "Tools for sensitive data in ML pipelines", "columns": [{"id": "macie", "label": "Amazon Macie"}, {"id": "glue", "label": "AWS Glue Detect PII"}, {"id": "comprehend", "label": "Amazon Comprehend PII"}, {"id": "guardrails", "label": "Amazon Bedrock Guardrails"}], "rows": [{"label": "Works on", "cells": ["Objects in Amazon S3", "Columns of tables in an ETL job", "Free text, in jobs or in real time", "Prompts and responses of a live application"]}, {"label": "Does", "cells": ["Finds and reports sensitive data; never changes it", "Detects, redacts, partially redacts or hashes values", "Redacts entities or returns their positions", "Masks or blocks personal data in a conversation"], "key": true}, {"label": "Good to know", "cells": ["Managed and custom data identifiers; findings go to EventBridge", "A SHA-256 hash keeps a column joinable", "Replacing with the entity type keeps context", "Each type can be anonymized or blocked"]}], "caption": "Find with Macie, remove with Glue or Comprehend before training, and protect live traffic with a guardrail."},
{"id": "chunking-strategies", "kind": "compare", "title": "Chunking strategies in Amazon Bedrock Knowledge Bases", "columns": [{"id": "fixed", "label": "Default or fixed-size"}, {"id": "hierarchical", "label": "Hierarchical"}, {"id": "semantic", "label": "Semantic"}, {"id": "custom", "label": "No chunking + Lambda"}], "rows": [{"label": "How it splits", "cells": ["By a number of tokens, with optional overlap", "Small child chunks inside larger parent chunks", "Where the meaning of neighboring sentences changes", "Your own code decides"]}, {"label": "Best for", "cells": ["Short, self-contained documents such as FAQ entries", "Facts that need the surrounding section or table for context", "Long documents whose topic shifts without clear headings", "Split rules that no built-in strategy reproduces"], "key": true}, {"label": "Watch out for", "cells": ["Can cut tables and sections in half", "Children are searched, parents are returned; fewer results than requested is normal", "Uses a model during ingestion, which adds cost", "You write and maintain the function"]}], "caption": "Chunking is set on the data source. Changing it means ingesting the documents again."},
{"id": "split-strategies", "kind": "compare", "title": "Ways to split data into training and test sets", "columns": [{"id": "random", "label": "Random (shuffled)"}, {"id": "stratified", "label": "Stratified"}, {"id": "ordered", "label": "Ordered (by time)"}, {"id": "key", "label": "By key"}], "rows": [{"label": "How it works", "cells": ["Rows are shuffled and divided", "Each split keeps the same share of a label or group", "Older rows train; the most recent rows test", "All rows with the same key stay in one split"]}, {"label": "Use when", "cells": ["Rows are independent and classes are balanced", "A class or group is rare", "Data has a time order, such as demand or prices", "Several rows belong to one customer, patient or device"], "key": true}, {"label": "Prevents", "cells": ["Splits that follow the file order", "Splits that miss a rare class or group", "Training on the future", "The same entity in training and test"]}], "caption": "SageMaker Data Wrangler offers all four as its Split data transform. Resample only the training split, never the validation or test split."}
]);
