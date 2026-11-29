addExplainers([
  {
    "id": "drift-detection",
    "domain": 4,
    "skills": ["4.1.3", "2.3.2"],
    "title": "Drift detection",
    "subtitle": "Baselines, distribution checks, data drift versus concept drift, and an open-source drift pipeline on AWS.",
    "minutes": 14,
    "sprite": "data",
    "intro": [
      "The bike-parts shop's fraud model scored well when it was approved. Six months later nobody knows if it still does. Customers buy differently after a sale, fraudsters change tactics, and a new checkout page sends a field in different units.",
      "A model does not fail loudly when the world changes. It keeps answering, only less well. Drift detection catches the change early. It compares what production sends the model with a baseline taken from the training data, and compares predictions with real outcomes once labels arrive.",
      "SageMaker Model Monitor used to be the default tool for this, and it is no longer open to new customers. AWS now points to open-source monitoring with SageMaker AI MLflow Apps and Evidently AI, plus Amazon QuickSight dashboards and Amazon CloudWatch alarms."
    ],
    "sections": [
      {
        "heading": "1. Baselines and distributions",
        "widget": "drift-watch",
        "steps": [
          {
            "title": "Start with a baseline",
            "text": "Before launch, compute statistics for each feature from the training data: the distribution of order values, the share of each payment type, how often a field is missing. That baseline is what production is compared against. In the first week, production looks just like it.",
            "state": {"view": "dist", "weeks": 1}
          },
          {
            "title": "Something moves",
            "text": "Three weeks in, a premium-bike sale shifts orders toward higher values. A distribution check per feature measures the gap. The population stability index (PSI) is one common score, and statistical tests such as Kolmogorov-Smirnov are others. By a common rule of thumb, 0.16 is worth watching but not yet alarming.",
            "state": {"view": "dist", "weeks": 3}
          },
          {
            "title": "Drift",
            "text": "Two months in, the score is far above 0.25. The model is now scoring orders unlike most of what it learned from. Drag the slider to see the score grow. The usual decision is to alert, check model quality, and probably retrain on recent data.",
            "state": {"view": "dist", "weeks": 8}
          }
        ]
      },
      {
        "heading": "2. Data drift versus concept drift",
        "widget": "drift-watch",
        "steps": [
          {
            "title": "Data drift: inputs change",
            "text": "When the inputs move, a data drift check notices right away, because it needs no labels. That makes it an early warning. It does not prove the model got worse: here accuracy barely changes, because the model handles higher order values fine.",
            "state": {"view": "kinds", "kind": "data"}
          },
          {
            "title": "Concept drift: the meaning changes",
            "text": "Fraudsters switch to small orders that look normal. The inputs stay the same, so data drift checks see nothing, but the link between inputs and fraud has changed and accuracy falls. Only model quality monitoring catches this: it compares predictions with ground truth labels, which for fraud arrive weeks later as chargebacks. Run both checks.",
            "state": {"view": "kinds", "kind": "concept"}
          }
        ]
      },
      {
        "heading": "3. A drift pipeline on AWS",
        "widget": "drift-watch",
        "steps": [
          {
            "title": "The data drift check",
            "text": "The endpoint captures its requests to Amazon S3. Each new capture file triggers a Lambda function that runs an Evidently data drift report against the training baseline. For Batch Transform jobs, a scheduled SageMaker Pipeline does the same. Reports and metrics go to a SageMaker AI MLflow App, and Amazon SNS alerts the team. AWS publishes this pattern as open-source monitoring solutions.",
            "state": {"view": "pipeline", "stage": "data"}
          },
          {
            "title": "The model quality check",
            "text": "When labels land in S3, a second function joins them with the captured predictions and computes F1, accuracy and ROC AUC. It alerts when one falls below its threshold, and the threshold comes from the test score at approval. Amazon QuickSight governance dashboards show drift and performance trends, including late-arriving ground truth.",
            "state": {"view": "pipeline", "stage": "quality"}
          },
          {
            "title": "From alert to retraining",
            "text": "An alert can start the training pipeline through Amazon EventBridge. The new version is registered for approval and rolled out with deployment guardrails. CloudWatch keeps watching the system side: latency, errors, CPU and GPU, and anomaly detection alarms on custom metrics.",
            "state": {"view": "pipeline", "stage": "retrain"}
          }
        ]
      }
    ],
    "workflow": {
      "title": "The drift loop",
      "nodes": [
        {"id": "baseline", "label": "Baseline", "sub": "training data statistics", "section": 1},
        {"id": "capture", "label": "Captured inputs", "sub": "S3", "section": 3},
        {"id": "datacheck", "label": "Data drift check", "sub": "Evidently, PSI, KS", "section": 1},
        {"id": "labels", "label": "Ground truth", "sub": "arrives late", "section": 2},
        {"id": "quality", "label": "Model quality check", "sub": "F1, accuracy, AUC", "section": 2},
        {"id": "track", "label": "MLflow App and QuickSight", "sub": "reports, trends", "section": 3},
        {"id": "alert", "label": "Alert", "sub": "SNS, EventBridge", "section": 3},
        {"id": "retrain", "label": "Retrain and redeploy", "sub": "pipeline, approval", "section": 3}
      ]
    },
    "services": [
      {"id": "drift-detection", "role": "Compares production inputs with the training baseline on a schedule or per file."},
      {"id": "mlflow", "role": "Stores every drift and quality report as runs in a SageMaker AI MLflow App."},
      {"id": "clarify", "role": "Bias metrics and SHAP, computed per segment and compared over time; Clarify itself is closed to new customers."},
      {"id": "model-registry", "role": "Receives the retrained version for approval."},
      {"id": "deployment-guardrails", "role": "Rolls out the retrained model with automatic rollback."},
      {"id": "sagemaker-batch", "role": "Batch scoring jobs whose outputs are checked by a scheduled pipeline."}
    ],
    "links": [
      {"to": "precision-recall", "kind": "needs", "why": "The quality metrics that model monitoring tracks."},
      {"to": "genai-observability", "kind": "vs", "why": "System health right now, against data change over weeks."},
      {"to": "deploy-guardrails", "kind": "next", "why": "Roll out the retrained model safely."},
      {"to": "imbalance-bias", "kind": "vs", "why": "Bias can drift too, by group, not just overall."}
    ],
    "metrics": [
      {"name": "Population stability index (PSI)", "measures": "How far a feature's production distribution has moved from the baseline.", "where": "Evidently reports in the MLflow App", "watch": "Above 0.25 (rule of thumb): significant drift; check quality."},
      {"name": "Share of drifted features", "measures": "How many features fail their distribution test in a window.", "where": "Evidently data drift report", "watch": "Many features at once: an upstream pipeline or schema change."},
      {"name": "Missing values and new categories", "measures": "Nulls and unseen values compared with the baseline.", "where": "Data quality report", "watch": "A sudden jump: a broken integration, not real-world drift."},
      {"name": "F1, accuracy, ROC AUC", "measures": "Prediction quality against ground truth labels.", "where": "Model quality check, MLflow App", "watch": "Below the approval baseline: retrain."},
      {"name": "Prediction distribution", "measures": "The share of orders the model flags as fraud.", "where": "Captured predictions", "watch": "Shifts without input drift: possible concept drift."},
      {"name": "`ModelLatency`, `Invocation5XXErrors`", "measures": "Endpoint health.", "where": "CloudWatch `AWS/SageMaker`", "watch": "System problems, which drift checks do not cover."}
    ],
    "examLens": [
      "Detect changes in production inputs without waiting for labels: data drift checks against a training baseline.",
      "Accuracy drops while inputs look unchanged: concept drift, found only by model quality monitoring with ground truth labels.",
      "Baseline for data drift: statistics computed from the training dataset. Baseline for quality: the evaluation score when the model was approved.",
      "New drift monitoring designs: open-source pipelines with SageMaker AI MLflow Apps and Evidently AI, QuickSight dashboards and CloudWatch alarms. SageMaker Model Monitor is no longer open to new customers.",
      "Automate retraining on drift: an alert through EventBridge starts a SageMaker Pipeline; the new version still goes through Model Registry approval.",
      "Endpoint latency and errors are CloudWatch metrics, not drift; drift is about the data and the predictions.",
      "Drift alone does not prove a worse model: confirm with quality metrics before retraining."
    ],
    "library": ["drift-detection", "mlflow", "clarify", "model-registry", "deployment-guardrails"],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines.html"
    ]
  }
]);
