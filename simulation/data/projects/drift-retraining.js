addProjects([
  {
    "id": "drift-retraining",
    "tag": "ML 22",
    "track": "ML",
    "domain": 4,
    "skills": ["2.3.2", "4.1.3", "3.3.5"],
    "area": "Drift and retraining",
    "title": "Drift detection and retraining",
    "subtitle": "Notice when the used-bike market moves away from what the trade-in price model learned: log every quote, compare it weekly with the training baseline using Evidently in SageMaker Pipelines, track it in MLflow, and retrain automatically when a CloudWatch alarm fires.",
    "level": "Advanced",
    "minutes": 13,
    "chips": [
      {"label": "Service model", "value": "Your checks, managed jobs"},
      {"label": "Scaling", "value": "Scheduled pipeline runs"},
      {"label": "You pay for", "value": "Jobs, storage, alarms"},
      {"label": "You manage", "value": "Baselines, thresholds"}
    ],
    "zones": [
      {"id": "react", "label": "AUTOMATIC RETRAIN", "from": [9.3, -0.4], "to": [11.7, 5.9], "tone": "d3", "labelAt": 0}
    ],
    "nodes": [
      {"id": "app", "label": "Quote service", "sub": "logs every quote", "shape": "cube", "tone": "d2", "at": [0, 2], "service": "lambda", "icon": "lambda",
        "here": "The function that calls the price endpoint also writes each request's features, the predicted value, the model version and a quote ID to a log. The application owns this log, so no endpoint data capture is needed.",
        "steps": [
          "One record per quote: features, prediction, model version, quote ID, timestamp",
          "Sent through Amazon Data Firehose into S3 as Parquet, partitioned by day",
          "The quote ID later joins the record with the real resale price"
        ],
        "code": {"title": "log the request and the answer", "src": "import json, boto3, datetime as dt\n\nfirehose = boto3.client(\"firehose\")\n\ndef log_quote(quote_id, features, value, model_version):\n    \"\"\"Write one inference record for drift and quality monitoring.\"\"\"\n    record = {\"quote_id\": quote_id, \"ts\": dt.datetime.now(dt.UTC).isoformat(),\n              \"model_version\": model_version, \"prediction\": value, **features}\n    firehose.put_record(DeliveryStreamName=\"trade-in-inference-log\",\n                        Record={\"Data\": (json.dumps(record) + \"\\n\").encode()})"}},
      {"id": "log", "label": "Inference log", "sub": "S3, by day", "shape": "stack", "tone": "muted", "at": [3.5, -0.5], "icon": "s3-bucket",
        "info": "About 15,000 logged quotes a week. Together with the training dataset, saved when the model was trained, it gives the two sides of every comparison: what the model learned from, and what it sees now.",
        "steps": [
          "Current data: the last 7 days of logged features",
          "Reference data: the training dataset of the production model version",
          "Queried with Athena; old partitions move to cheaper storage after 90 days"
        ],
        "code": {"title": "one logged quote", "src": "{\"quote_id\": \"Q-772104\", \"model_version\": \"v8\", \"prediction\": 640,\n \"brand\": \"Cube\", \"year\": 2021, \"is_ebike\": 0, \"frame_size\": \"L\",\n \"condition\": \"good\", \"list_price_new\": 1499}"}},
      {"id": "truth", "label": "Resale prices", "sub": "arrive ~3 weeks later", "shape": "stack", "tone": "muted", "at": [6.5, -3], "icon": "s3-bucket",
        "info": "The ground truth for a quote is the price the bike actually sold for after refurbishment, about three weeks later. Joining it to the log by quote ID gives the real error, but only for quotes that have matured.",
        "steps": [
          "Exported nightly from the resale system",
          "Joined to logged quotes by `quote_id`",
          "Model quality can only be measured on quotes at least 3 weeks old"
        ]},
      {"id": "monitor", "label": "Monitoring pipeline", "sub": "weekly, Evidently", "shape": "cube", "tone": "d3", "at": [7, 1], "service": "sagemaker-pipelines", "icon": "sagemaker",
        "here": "An EventBridge schedule starts a SageMaker pipeline every Monday. A processing step runs Evidently: `DataDriftPreset` compares each feature of last week's quotes with the training baseline, computing PSI and KS statistics, and a quality step computes MAE on matured quotes. Results go to MLflow and to CloudWatch as custom metrics.",
        "steps": [
          "Baseline: training data distribution and the validation MAE of the production model, 41 EUR",
          "Data drift: per-feature PSI and KS against the baseline; no labels needed",
          "Model quality: MAE on quotes whose resale price is known",
          "Publish `DriftedFeatureShare` and `MatureMAE` to CloudWatch"
        ],
        "options": {"title": "What to watch", "items": [
          ["Data drift", "Input distributions move; needs no labels; early warning."],
          ["Prediction drift", "The distribution of predicted values moves."],
          ["Model quality", "Error against ground truth; reliable, but labels arrive late."],
          ["Endpoint health", "Latency and errors in CloudWatch; says nothing about accuracy."]
        ]},
        "code": {"title": "the drift step", "src": "import boto3, pandas as pd, mlflow\nfrom evidently import Report\nfrom evidently.presets import DataDriftPreset\n\nreference = pd.read_parquet(\"/opt/ml/processing/baseline/train.parquet\")\ncurrent = pd.read_parquet(\"/opt/ml/processing/current/\")\n\nreport = Report([DataDriftPreset()])\nresult = report.run(reference_data=reference, current_data=current)\nshare = drifted_share(result.dict())        # share of features flagged as drifted\n\nwith mlflow.start_run(run_name=\"drift-2026-11-23\"):\n    mlflow.log_metric(\"drifted_feature_share\", share)\n    result.save_html(\"drift.html\")\n    mlflow.log_artifact(\"drift.html\")\n\nboto3.client(\"cloudwatch\").put_metric_data(Namespace=\"ShopML/TradeIn\",\n    MetricData=[{\"MetricName\": \"DriftedFeatureShare\", \"Value\": share}])"},
        "fit": [
          "Model Monitor is no longer open to new customers; AWS points to Evidently with MLflow Apps, QuickSight and CloudWatch"
        ],
        "instead": [
          "Endpoint latency or errors: CloudWatch endpoint metrics and alarms"
        ]},
      {"id": "mlflow", "label": "MLflow App", "sub": "drift history", "shape": "disc", "tone": "d1", "at": [7, 5], "service": "mlflow", "icon": "sagemaker",
        "info": "Every weekly run is an MLflow run with the drift share, per-feature scores, the MAE and the full Evidently HTML report. The team can see a trend building before any alarm fires.",
        "steps": [
          "One experiment, `trade-in-monitoring`, one run per week",
          "Metrics: drifted feature share, PSI of key features, mature MAE",
          "Artifacts: the Evidently report for that week"
        ]},
      {"id": "alarm", "label": "CloudWatch alarms", "sub": "drift or error", "shape": "disc", "tone": "d1", "at": [10.5, 1], "icon": "cloudwatch-alarm",
        "info": "Two alarms turn the metrics into a decision: more than 30% of features drifted, or mature MAE more than 15% above the baseline. An EventBridge rule on the alarm state change starts the retraining pipeline and notifies the team.",
        "steps": [
          "`DriftedFeatureShare` > 0.3",
          "`MatureMAE` > 47 EUR (baseline 41 EUR + 15%)",
          "EventBridge rule on `CloudWatch Alarm State Change` to ALARM",
          "Targets: the retraining pipeline and an SNS topic"
        ],
        "code": {"title": "alarm -> retrain", "src": "import json, boto3\n\nevents = boto3.client(\"events\")\nevents.put_rule(Name=\"retrain-on-drift\", EventPattern=json.dumps({\n    \"source\": [\"aws.cloudwatch\"],\n    \"detail-type\": [\"CloudWatch Alarm State Change\"],\n    \"detail\": {\"alarmName\": [\"trade-in-drift\", \"trade-in-mature-mae\"],\n               \"state\": {\"value\": [\"ALARM\"]}},\n}))\nevents.put_targets(Rule=\"retrain-on-drift\", Targets=[{\n    \"Id\": \"retrain\", \"Arn\": RETRAIN_PIPELINE_ARN, \"RoleArn\": EVENTS_ROLE_ARN,\n    \"SageMakerPipelineParameters\": {\"PipelineParameterList\": [\n        {\"Name\": \"Reason\", \"Value\": \"drift-alarm\"}]},\n}])"}},
      {"id": "retrain", "label": "Retraining pipeline", "sub": "gate + register", "shape": "cube", "tone": "accent", "at": [10.5, 4.5], "service": "sagemaker-pipelines", "icon": "sagemaker-train",
        "here": "Retraining uses the latest 12 months of matured quotes and resale prices, evaluates on the most recent month, and registers the new version only if it beats the current model on that month. Approval and a canary rollout (ML 18) follow, so a bad retrain never goes straight to customers.",
        "steps": [
          "Training window: last 12 months, recent weeks weighted higher",
          "Test set: the most recent matured month",
          "Register as PendingManualApproval only if MAE improves",
          "Save the new training data as the next drift baseline"
        ],
        "options": {"title": "When to retrain", "items": [
          ["On a schedule", "Simple; may retrain when nothing changed or too late."],
          ["On drift or quality alarms", "Reacts to real change. This project."],
          ["On new data volume", "After N new labelled examples arrive."]
        ]}}
    ],
    "flows": [
      {"id": "logq", "kind": "ingest", "path": ["app", "log"]},
      {"id": "compare", "kind": "retrieval", "path": ["log", "monitor"]},
      {"id": "labels", "kind": "retrieval", "path": ["truth", "monitor"]},
      {"id": "history", "kind": "logs", "path": ["monitor", "mlflow"]},
      {"id": "metrics", "kind": "logs", "path": ["monitor", "alarm"]},
      {"id": "trigger", "kind": "alert", "path": ["alarm", "retrain"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "The market moved, the model didn't",
        "caption": "Trade-in price model v8 was trained on last year's quotes, when e-bikes were 12% of trade-ins. This autumn they are 31%, and their resale prices dropped as new models arrived. Nobody noticed for two months, until refurbishment margins went negative. The team wants an early warning when inputs change, a real error measure once resale prices are known, and retraining that starts on its own.",
        "show": ["app", "monitor", "retrain"],
        "focus": ["app"],
        "flows": [],
        "callout": {"node": "app", "side": "right", "title": "Requirements", "lines": ["Warn when inputs change", "Measure real error", "Retrain automatically", "No Model Monitor"]}
      },
      {
        "kind": "what",
        "title": "Baselines and drift",
        "caption": "A baseline records what the model was trained and validated on: feature distributions and a validation error. Data drift compares recent inputs with that baseline and needs no labels, so it warns early. Model quality compares predictions with ground truth, which is reliable but arrives late. Model Monitor is no longer open to new customers; AWS recommends Evidently with SageMaker AI MLflow Apps, plus QuickSight and CloudWatch.",
        "show": ["log", "truth", "monitor", "mlflow"],
        "focus": ["monitor"],
        "flows": ["compare", "labels", "history"],
        "cards": [
          {"title": "Baseline", "text": "Training distributions and validation MAE of v8."},
          {"title": "Data drift", "text": "PSI and KS per feature; no labels needed."},
          {"title": "Model quality", "text": "MAE once resale prices are known."},
          {"title": "Model Monitor", "text": "Closed to new customers; use Evidently + MLflow."}
        ]
      },
      {
        "kind": "how",
        "title": "Log, compare, alarm, retrain",
        "caption": "The quote service logs every request and prediction to S3. Each Monday a SageMaker pipeline runs Evidently's `DataDriftPreset` on last week's quotes against the training baseline and computes MAE on quotes whose resale price has arrived. It logs the report to MLflow and publishes two CloudWatch metrics. An alarm on either one triggers an EventBridge rule that starts the retraining pipeline.",
        "show": "all",
        "focus": [],
        "flows": ["logq", "compare", "labels", "history", "metrics", "trigger"],
        "notes": {"monitor": "Weekly: DataDriftPreset vs training baseline; MAE on matured quotes.", "alarm": "Drift share > 0.3 or mature MAE > 47 EUR."}
      },
      {
        "kind": "action",
        "title": "Caught in week three",
        "caption": "Week 1: `is_ebike` PSI rises to 0.14; drift share 0.12, no alarm, but the MLflow trend is visible. Week 2: e-bike share and `list_price_new` drift, share 0.25. Week 3: share 0.38 and the drift alarm fires on Monday at 06:20. The retraining pipeline trains on 12 months with recent weeks weighted higher, and the new model's MAE on the last month is 36 EUR against v8's 58. It is registered for approval and rolled out as a canary.",
        "show": "all",
        "focus": [],
        "flows": ["metrics", "trigger"],
        "notes": {"mlflow": "Drift share 0.12 -> 0.25 -> 0.38 over three weeks.", "retrain": "v9: MAE 36 EUR on the last month vs 58 for v8."},
        "callout": {"node": "retrain", "side": "bottom", "title": "Week 3", "lines": ["Drift share 0.38", "Alarm 06:20 Monday", "v9 MAE 36 vs 58"]}
      },
      {
        "kind": "features",
        "title": "Making it trustworthy",
        "caption": "Keep the reference dataset with each model version, so drift is measured against what that model learned. Choose thresholds from history: replay past weeks and see which values would have warned in time without crying wolf. Labels arrive late, so watch data drift for speed and mature MAE for truth. A retrain must still pass a quality gate and a safe rollout; save its training data as the next baseline.",
        "show": "all",
        "focus": ["monitor", "alarm", "retrain"],
        "flows": ["metrics", "trigger"],
        "cards": [
          {"title": "Versioned baseline", "text": "Reference data stored with each model version."},
          {"title": "Tuned thresholds", "text": "Replay history to pick drift and error limits."},
          {"title": "Late labels", "text": "Drift for speed; mature error for truth."},
          {"title": "Gated retrain", "text": "Quality gate, approval, canary; new baseline."}
        ]
      },
      {
        "kind": "when",
        "title": "Which signal for which question",
        "caption": "Use data drift when labels are slow and you need an early warning. Use model quality metrics when ground truth arrives, to confirm real harm. Use CloudWatch endpoint metrics for latency and errors, which say nothing about accuracy. Retrain on alarms when change is irregular, on a schedule when it is steady, and always behind a quality gate.",
        "show": "all",
        "focus": ["monitor"],
        "flows": [],
        "cards": [
          {"title": "Data drift", "text": "Early, label-free, may flag harmless shifts."},
          {"title": "Model quality", "text": "Ground truth; late but decisive."},
          {"title": "Endpoint metrics", "text": "Health only: latency, errors, utilization."},
          {"title": "Retrain trigger", "text": "Alarm-driven or scheduled; always gated."}
        ]
      },
      {
        "kind": "recap",
        "title": "Drift and retraining in one picture",
        "caption": "The quote service logs every prediction. A weekly SageMaker pipeline runs Evidently against the training baseline, measures MAE on quotes with known resale prices, logs the results to MLflow and publishes CloudWatch metrics. When an alarm fires, EventBridge starts a retraining pipeline that registers a better model for approval and a safe rollout.",
        "show": "all",
        "focus": [],
        "flows": ["logq", "compare", "labels", "history", "metrics", "trigger"]
      }
    ],
    "cheat": [
      ["Baseline", "training data + validation error"],
      ["Data drift", "no labels: PSI, KS per feature"],
      ["Model quality", "needs ground truth, arrives late"],
      ["Model Monitor", "closed: Evidently + MLflow App"],
      ["Inference log", "app logs requests to S3"],
      ["Trigger", "CW alarm -> EventBridge -> pipeline"],
      ["Retrain", "gate, approve, canary"]
    ],
    "links": [
      {"to": "drift-detection", "kind": "needs", "why": "How distribution drift is measured, interactively."},
      {"to": "deploy-guardrails", "kind": "next", "why": "Rolling out the retrained model safely."},
      {"to": "overfitting", "kind": "vs", "why": "Poor results from training problems rather than drift."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/pipeline-eventbridge.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines-overview.html",
      "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-and-eventbridge.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html"
    ]
  }
]);
