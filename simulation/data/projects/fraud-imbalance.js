addProjects([
  {
    "id": "fraud-imbalance",
    "tag": "ML 06",
    "track": "ML",
    "domain": 1,
    "skills": ["1.3.5", "1.3.3", "2.2.1", "2.1.3"],
    "area": "Imbalanced data",
    "title": "Fraud model with rare positives",
    "subtitle": "Catch the 0.4% of fraudulent orders: stratified splits, class weights or resampling, the built-in XGBoost and Linear Learner algorithms compared, and PR-AUC instead of accuracy.",
    "level": "Intermediate",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Built-in algorithms"},
      {"label": "Scaling", "value": "Training jobs"},
      {"label": "You pay for", "value": "Instance time"},
      {"label": "You manage", "value": "Weights, threshold"}
    ],
    "zones": [
      {"id": "candidates", "label": "CANDIDATE MODELS", "from": [5.8, -0.4], "to": [8.2, 6.4], "tone": "d3", "labelAt": 0}
    ],
    "nodes": [
      {"id": "orders", "label": "Labeled orders", "sub": "0.4% fraud", "shape": "stack", "tone": "d4", "at": [0, 3], "icon": "s3-bucket",
        "info": "Eighteen months of card payments with a label from chargebacks: 2.1 million orders, 8,400 of them fraud. A model that always answers \"not fraud\" is 99.6% accurate and catches nothing.",
        "steps": [
          "Each row: order value, basket size, account age, shipping-billing distance, device and hour, and `is_fraud`",
          "The label arrives weeks later, when the chargeback comes in",
          "For the built-in algorithms, CSV files have no header and the target in the first column"
        ],
        "code": {"title": "how rare is rare", "src": "import pandas as pd\n\ndf = pd.read_parquet(\"s3://shop-ml/fraud/labeled/\")\nprint(df[\"is_fraud\"].value_counts())\n# 0    2091600\n# 1       8400\nprint(f\"fraud rate: {df['is_fraud'].mean():.2%}\")   # 0.40%\nprint(\"always 'no' accuracy:\", 1 - df[\"is_fraud\"].mean())  # 0.996"}},
      {"id": "split", "label": "Split + balance", "sub": "stratified", "shape": "cube", "tone": "d3", "at": [3.5, 3], "service": "data-wrangler", "icon": "sagemaker",
        "here": "A stratified split keeps the 0.4% fraud rate in train, validation and test, so each one has enough fraud to learn from or measure. Any resampling touches the training split only; validation and test keep the real rate, or the scores would be meaningless.",
        "steps": [
          "Stratified split on `is_fraud`: 70% train, 15% validation, 15% test",
          "Shuffle, so no month or merchant sits in only one split",
          "Option A: keep the data as is and weight positives in the algorithm",
          "Option B: Balance data on the train split only (oversample, undersample or SMOTE)",
          "Validation and test are never resampled"
        ],
        "options": {"title": "Ways to handle the imbalance", "items": [
          ["Class weights", "`scale_pos_weight` (XGBoost) or `positive_example_weight_mult` (Linear Learner). No data is copied or dropped."],
          ["Random oversampling", "Duplicates fraud rows in the training split. Simple; can overfit to the duplicates."],
          ["Random undersampling", "Drops normal rows. Faster training; throws information away."],
          ["SMOTE", "Interpolates new fraud rows between real neighbors (numeric features; others are copied)."]
        ]},
        "code": {"title": "split first, then resample only train", "src": "from sklearn.model_selection import train_test_split\n\ntrain, rest = train_test_split(df, test_size=0.30, stratify=df[\"is_fraud\"],\n                               shuffle=True, random_state=7)\nval, test = train_test_split(rest, test_size=0.50, stratify=rest[\"is_fraud\"],\n                             random_state=7)\n\n# Built-in algorithm CSV: no header, label first\ncols = [\"is_fraud\"] + [c for c in train.columns if c != \"is_fraud\"]\nfor name, part in [(\"train\", train), (\"validation\", val), (\"test\", test)]:\n    part[cols].to_csv(f\"s3://shop-ml/fraud/{name}/data.csv\", header=False, index=False)"},
        "fit": [
          "Stratifying guarantees fraud cases in every split",
          "Resampling only train keeps the evaluation honest"
        ],
        "instead": [
          "Fraud patterns change over time: also hold out the most recent month as an ordered test"
        ]},
      {"id": "xgb", "label": "XGBoost", "sub": "scale_pos_weight", "shape": "cube", "tone": "d3", "at": [7, 1], "service": "xgboost", "icon": "sagemaker-train",
        "here": "The built-in XGBoost algorithm (version 3.0-5) in a training job. `scale_pos_weight` = negatives / positives, about 249, makes each missed fraud cost as much as 249 false alarms in the loss. Early stopping watches the validation score and keeps the best round.",
        "steps": [
          "Choose the SageMaker XGBoost image with an explicit version such as 3.0-5, never `:latest`",
          "`objective` = `binary:logistic`; `eval_metric` = `aucpr` to watch precision and recall, not error",
          "`scale_pos_weight` = 249 (sum of negatives / sum of positives)",
          "`max_delta_step` = 1 keeps the logistic updates conservative, which helps with heavy weights",
          "`early_stopping_rounds` = 50: training stops when validation stops improving, and hosting uses the best model"
        ],
        "code": {"title": "the training job", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\nsm.create_training_job(\n    TrainingJobName=\"fraud-xgb-2026-11-28\",\n    AlgorithmSpecification={\"TrainingImage\": XGB_3_0_5_IMAGE,  # explicit version tag\n                            \"TrainingInputMode\": \"File\"},\n    RoleArn=TRAINING_ROLE_ARN,\n    HyperParameters={\n        \"objective\": \"binary:logistic\",\n        \"eval_metric\": \"aucpr\",\n        \"scale_pos_weight\": \"249\",\n        \"max_delta_step\": \"1\",\n        \"max_depth\": \"6\",\n        \"eta\": \"0.1\",\n        \"num_round\": \"1000\",\n        \"early_stopping_rounds\": \"50\",\n    },\n    InputDataConfig=[\n        {\"ChannelName\": ch, \"ContentType\": \"text/csv\",\n         \"DataSource\": {\"S3DataSource\": {\"S3DataType\": \"S3Prefix\",\n                        \"S3Uri\": f\"s3://shop-ml/fraud/{ch}/\"}}}\n        for ch in [\"train\", \"validation\"]\n    ],\n    ResourceConfig={\"InstanceType\": \"ml.m5.2xlarge\", \"InstanceCount\": 1, \"VolumeSizeInGB\": 30},\n    OutputDataConfig={\"S3OutputPath\": \"s3://shop-ml/fraud/models/\"},\n    StoppingCondition={\"MaxRuntimeInSeconds\": 3600},\n)"},
        "fit": [
          "Tabular data with non-linear patterns, such as small first orders shipped far away at night",
          "Fast to train and fast to score at checkout"
        ],
        "instead": [
          "Investigators must read exactly why each order was flagged: a linear model is easier to explain",
          "No labels yet: Random Cut Forest gives an anomaly score without them"
        ]},
      {"id": "ll", "label": "Linear Learner", "sub": "interpretable baseline", "shape": "cube", "tone": "d3", "at": [7, 5], "icon": "sagemaker-train",
        "info": "The built-in Linear Learner as a baseline. Its weights can be read directly, which the risk team likes. `positive_example_weight_mult` = `balanced` weights fraud automatically, and it can choose its model for a target recall.",
        "steps": [
          "`predictor_type` = `binary_classifier`",
          "`positive_example_weight_mult` = `balanced`: errors on both classes weigh the same in the loss",
          "`binary_classifier_model_selection_criteria` = `precision_at_target_recall` with `target_recall` = 0.8",
          "Compare its PR-AUC with XGBoost on the same validation split"
        ],
        "options": {"title": "Choosing between the candidates", "items": [
          ["XGBoost", "Usually the most accurate on tabular data; explained afterwards with SHAP values."],
          ["Linear Learner", "Weights are the explanation; weaker on interactions between features."],
          ["AutoGluon-Tabular", "Built-in AutoML that trains and stacks several models; less control."],
          ["Random Cut Forest", "Unsupervised anomaly scores when there are no labels."]
        ]},
        "code": {"title": "Linear Learner hyperparameters", "src": "ll_hyperparameters = {\n    \"predictor_type\": \"binary_classifier\",\n    \"feature_dim\": \"14\",\n    \"positive_example_weight_mult\": \"balanced\",\n    \"binary_classifier_model_selection_criteria\": \"precision_at_target_recall\",\n    \"target_recall\": \"0.8\",\n    \"epochs\": \"15\",\n}\n# Same train/validation channels and create_training_job call as XGBoost,\n# with the Linear Learner image instead"}},
      {"id": "eval", "label": "Evaluation", "sub": "PR-AUC + threshold", "shape": "disc", "tone": "d1", "at": [10.5, 3], "icon": "sagemaker-notebook",
        "info": "Both models score the untouched test split. Accuracy is ignored. PR-AUC compares them, then the team picks the score threshold from the precision-recall curve: the review team can check 300 orders a day, which fixes how many alerts are affordable.",
        "steps": [
          "Score the test split with both models (real fraud rate, no resampling)",
          "PR-AUC: XGBoost 0.71, Linear Learner 0.52; the random baseline is the fraud rate, 0.004",
          "Read the precision-recall curve: at threshold 0.83, recall 0.78 and precision 0.41",
          "That is about 290 alerts a day, within the review team's capacity",
          "Accuracy is 99.6% for every model here, so it tells you nothing"
        ],
        "code": {"title": "metrics that work for rare positives", "src": "from sklearn.metrics import average_precision_score, precision_recall_curve\n\ny = test[\"is_fraud\"].to_numpy()\nfor name, scores in [(\"xgboost\", xgb_scores), (\"linear\", ll_scores)]:\n    print(name, \"PR-AUC\", round(average_precision_score(y, scores), 2))\n\nprecision, recall, thresholds = precision_recall_curve(y, xgb_scores)\nok = precision[:-1] >= 0.40           # review team: at most ~300 alerts/day\nbest = thresholds[ok][recall[:-1][ok].argmax()]\nprint(\"threshold\", round(best, 2))"},
        "fit": [
          "PR-AUC focuses on the rare class; ROC-AUC can look good even when precision is poor",
          "The threshold is a business decision, made from the curve"
        ],
        "instead": [
          "Automatic model tuning needs an objective it supports, such as `validation:auc` or `validation:f1`"
        ]},
      {"id": "model", "label": "Chosen model", "sub": "XGBoost + threshold", "shape": "cube", "tone": "accent", "at": [13.5, 3], "icon": "sagemaker-model",
        "info": "The XGBoost artifact and the 0.83 threshold are stored together, so whoever deploys it uses the threshold the team agreed on. Orders above it go to manual review rather than being refused outright.",
        "steps": [
          "`model.tar.gz` from the best round, written by the training job",
          "The threshold and test metrics are kept in the model's metadata",
          "Next steps: register the model, deploy it behind checkout"
        ],
        "code": {"title": "applying the agreed threshold", "src": "THRESHOLD = 0.83\n\ndef route(order_score: float) -> str:\n    \"\"\"Send risky orders to review instead of refusing them.\"\"\"\n    return \"manual_review\" if order_score >= THRESHOLD else \"approve\""}}
    ],
    "flows": [
      {"id": "prep", "kind": "ingest", "path": ["orders", "split"]},
      {"id": "trainxgb", "kind": "ingest", "path": ["split", "xgb"]},
      {"id": "trainll", "kind": "ingest", "path": ["split", "ll"]},
      {"id": "scorexgb", "kind": "response", "path": ["xgb", "eval"]},
      {"id": "scorell", "kind": "response", "path": ["ll", "eval"]},
      {"id": "choose", "kind": "private", "path": ["eval", "model"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "99.6% accurate, zero fraud caught",
        "caption": "Chargebacks are costing the shop. A first model reported 99.6% accuracy and flagged nothing, because only 0.4% of orders are fraud and predicting \"never fraud\" is almost always right. The team needs a model that actually finds fraud, sends no more alerts than the three reviewers can check in a day, and can be explained to the risk team.",
        "show": ["orders", "model"],
        "focus": ["orders"],
        "flows": [],
        "callout": {"node": "orders", "side": "right", "title": "Requirements", "lines": ["Find the rare fraud cases", "At most ~300 alerts a day", "Explainable to the risk team", "Judge by the right metric"]}
      },
      {
        "kind": "what",
        "title": "Imbalance, handled on purpose",
        "caption": "With rare positives, the loss is dominated by the majority class. You can weight the rare class in the loss (`scale_pos_weight` in XGBoost, `positive_example_weight_mult` in Linear Learner) or change the training data (random oversampling, undersampling, SMOTE). Either way, split first with stratification, change only the training split, and measure with precision, recall and PR-AUC.",
        "show": ["orders", "split", "xgb", "ll"],
        "focus": ["split"],
        "flows": ["prep", "trainxgb", "trainll"],
        "notes": {"split": "Stratified 70/15/15. Resampling, if any, only on the 70% train split."},
        "callout": {"node": "split", "side": "top", "title": "Order matters", "lines": ["1. Stratified split", "2. Balance train only", "3. Evaluate on real rates"]}
      },
      {
        "kind": "how",
        "title": "Two built-in algorithms, one test",
        "caption": "Both candidates train on the same splits. XGBoost 3.0-5 uses `scale_pos_weight` = 249 and stops early on validation `aucpr`. Linear Learner uses `balanced` positive weights and picks its model for 80% recall. Both then score the untouched test split, and the team compares PR-AUC and the precision-recall curves.",
        "show": "all",
        "focus": [],
        "flows": ["trainxgb", "trainll", "scorexgb", "scorell"],
        "notes": {"xgb": "scale_pos_weight = 2,091,600 / 8,400, about 249.", "ll": "positive_example_weight_mult = balanced; model chosen at target recall 0.8."}
      },
      {
        "kind": "action",
        "title": "Picking the threshold",
        "caption": "On the test split, XGBoost reaches PR-AUC 0.71 against 0.52 for Linear Learner, where a random model would score 0.004. On its precision-recall curve, a threshold of 0.83 catches 78% of fraud at 41% precision: about 290 alerts a day. The team keeps XGBoost with that threshold and will explain individual flags with SHAP values.",
        "show": "all",
        "focus": [],
        "flows": ["scorexgb", "scorell", "choose"],
        "notes": {"eval": "XGBoost PR-AUC 0.71, Linear Learner 0.52. Threshold 0.83: recall 0.78, precision 0.41.", "model": "XGBoost artifact plus threshold 0.83, stored together."},
        "callout": {"node": "eval", "side": "bottom", "title": "Test split result", "lines": ["XGBoost PR-AUC 0.71", "Linear Learner 0.52", "Threshold 0.83: ~290 alerts/day"]}
      },
      {
        "kind": "features",
        "title": "Beyond tabular data",
        "caption": "The same rule holds for text and images: change only the training data and measure on real rates. For rare text classes, add paraphrased or back-translated examples. For rare image classes, such as cracked frames among product photos, augment with flips, crops and lighting changes or collect more images. Bias in data also comes from how it is split: shuffle and stratify so that no period, region or merchant ends up in only one split.",
        "show": "all",
        "focus": ["split"],
        "flows": ["prep"],
        "cards": [
          {"title": "Numeric", "text": "Class weights, random over- or undersampling, SMOTE on the training split."},
          {"title": "Text", "text": "Paraphrase or back-translate rare-class examples; collect more labeled text."},
          {"title": "Images", "text": "Flips, crops, rotations and color changes for the rare class; collect more images."},
          {"title": "Splits", "text": "Shuffle and stratify; hold out recent data when patterns drift over time."}
        ]
      },
      {
        "kind": "when",
        "title": "Which algorithm for the job",
        "caption": "Use XGBoost for labeled tabular data when accuracy matters most, and explain it afterwards. Use Linear Learner when the weights themselves must be the explanation or as a quick baseline. Use AutoGluon-Tabular to try many models with little effort. Without labels, Random Cut Forest gives anomaly scores to investigate.",
        "show": "all",
        "focus": ["xgb", "ll"],
        "flows": [],
        "cards": [
          {"title": "XGBoost", "text": "Gradient-boosted trees; strong on tabular data; scale_pos_weight for imbalance."},
          {"title": "Linear Learner", "text": "Readable weights; balanced or auto positive weights; selects by target recall or precision."},
          {"title": "AutoGluon-Tabular", "text": "Built-in AutoML that trains and stacks several models."},
          {"title": "Random Cut Forest", "text": "Unsupervised anomaly scores when no labels exist yet."}
        ]
      },
      {
        "kind": "recap",
        "title": "The fraud model in one picture",
        "caption": "Labeled orders with 0.4% fraud are split with stratification, and only the training split could be resampled. XGBoost with `scale_pos_weight` and Linear Learner with balanced weights train on the same data. Both are judged on the untouched test split by PR-AUC, and the threshold comes from the precision-recall curve and the review team's capacity.",
        "show": "all",
        "focus": [],
        "flows": ["prep", "trainxgb", "trainll", "scorexgb", "scorell", "choose"]
      }
    ],
    "cheat": [
      ["Trap", "accuracy hides the rare class"],
      ["Split", "stratify, resample train only"],
      ["XGBoost", "scale_pos_weight = neg / pos"],
      ["Linear", "positive_example_weight_mult"],
      ["Resample", "oversample, undersample, SMOTE"],
      ["Measure", "PR-AUC, precision, recall"],
      ["Threshold", "from the PR curve and capacity"]
    ],
    "links": [
      {"to": "imbalance-bias", "kind": "needs", "why": "Why rare classes break accuracy, with interactive examples."},
      {"to": "precision-recall", "kind": "needs", "why": "Reading precision, recall and the PR curve."},
      {"to": "hpo-search", "kind": "next", "why": "Tuning eta, max_depth and the weight automatically."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost_hyperparameters.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost-tuning.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/ll_hyperparameters.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-training.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html"
    ]
  }
]);
