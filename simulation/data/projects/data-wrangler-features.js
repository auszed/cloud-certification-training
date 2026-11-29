addProjects([
  {
    "id": "data-wrangler-features",
    "tag": "ML 04",
    "track": "ML",
    "domain": 1,
    "skills": ["1.2.1", "1.2.4"],
    "area": "Feature engineering",
    "title": "Feature engineering in Data Wrangler",
    "subtitle": "Turn raw orders into model-ready features without a cluster: SageMaker Data Wrangler in Canvas for scaling, log transforms, binning, encoding and splits, exported to S3 on a schedule and reused at inference.",
    "level": "Beginner",
    "minutes": 11,
    "chips": [
      {"label": "Service model", "value": "Visual, low code"},
      {"label": "Scaling", "value": "Local, then remote job"},
      {"label": "You pay for", "value": "Canvas time, jobs"},
      {"label": "You manage", "value": "The flow's steps"}
    ],
    "zones": [
      {"id": "canvas", "label": "SAGEMAKER CANVAS", "from": [1.2, -3.1], "to": [4.6, 4.2], "tone": "d3", "labelAt": 0.5}
    ],
    "nodes": [
      {"id": "src", "label": "Orders table", "sub": "curated Parquet", "shape": "stack", "tone": "d4", "at": [0, 3], "service": "columnar-formats", "icon": "s3-bucket",
        "here": "The curated orders from the data lake: one row per order with the order value, delivery distance, country, timestamp, customer age, a size code such as `M-29` and whether the order was returned. The model will predict `returned`.",
        "steps": [
          "Data Wrangler imports the table from S3 (or through Athena)",
          "It samples rows for the interactive preview, so editing stays fast",
          "Every step you add is recorded in the flow, not applied to the file",
          "The export job later applies the whole flow to the full table"
        ],
        "code": {"title": "a look at the raw columns", "src": "import pandas as pd\n\ndf = pd.read_parquet(\"s3://shop-lake/curated/training_orders/order_date=2026-11-27/\")\nprint(df[[\"order_value\", \"distance_km\", \"country\", \"size_code\",\n          \"customer_age\", \"ordered_at\", \"returned\"]].head())\nprint(df[\"order_value\"].skew())  # strongly right-skewed"}},
      {"id": "insights", "label": "Insights report", "sub": "quality + leakage", "shape": "disc", "tone": "d3", "at": [2, -2], "icon": "sagemaker",
        "info": "The Data Quality and Insights Report, run on the raw table before any transform. It summarizes each feature, trains a quick model to estimate how predictive the data is, and its target leakage analysis flagged `refund_id`, a column that only exists after a return.",
        "steps": [
          "Choose the target column (`returned`) and the problem type (classification)",
          "The report lists missing values, duplicates, outliers and the class balance of the target",
          "A quick model gives a first accuracy estimate and feature importances",
          "Target leakage: `refund_id` predicts the target almost perfectly but is not known at order time, so it is dropped"
        ],
        "options": {"title": "Analyses you can add at any step", "items": [
          ["Data Quality and Insights Report", "The full summary, quick model and warnings."],
          ["Target leakage", "Columns that predict the target suspiciously well, often because they come from after the event."],
          ["Histogram and scatter plot", "See a distribution before and after a transform, such as the skew of `order_value`."],
          ["Multicollinearity", "Features that carry the same information."],
          ["Bias report", "Compare outcomes across groups, such as age bands."]
        ]},
        "code": {"title": "why refund_id leaks", "src": "# refund_id is only filled in after the parcel comes back\nprint(df.groupby(df[\"refund_id\"].notna())[\"returned\"].mean())\n# refund_id present -> returned = 1.0\n# refund_id missing -> returned = 0.0\n# A model would learn this and fail on new orders, where it is always missing"}},
      {"id": "dw", "label": "Data Wrangler", "sub": "the data flow", "shape": "cube", "tone": "d3", "at": [3.5, 3], "service": "data-wrangler", "icon": "sagemaker",
        "here": "The flow is a list of steps, each previewed on the sample. It drops the leaky column, log-transforms the skewed order value, standardizes distance, bins customer age, one-hot encodes country, splits the size code and featurizes the timestamp, then splits train and test by the target.",
        "steps": [
          "Manage columns: drop `refund_id` (target leakage)",
          "Custom formula: `log1p(order_value)` makes a skewed value more symmetric",
          "Process numeric: Standard Scaler on `distance_km`",
          "Custom transform (pandas): bin `customer_age` into bands; split `size_code` into frame size and wheel size",
          "Encode categorical: one-hot `country`; Featurize datetime: day of week and hour from `ordered_at`",
          "Split data: stratified 80/20 on `returned`, so both sets keep the same share of returns"
        ],
        "options": {"title": "Transforms used here", "items": [
          ["Process numeric", "Standard, Robust, Min Max or Max Absolute scaler. Robust uses statistics that resist outliers."],
          ["Custom formula", "A Spark SQL expression that creates a column, such as `log1p(order_value)`."],
          ["Custom transform", "Your own pandas, PySpark, PySpark SQL or Python function on the dataframe `df`, here for binning."],
          ["Encode categorical", "One-hot, ordinal or similarity encoding."],
          ["Split data", "Randomized, ordered, stratified, or split by key so one customer never lands in both sets."]
        ]},
        "code": {"title": "the custom steps", "src": "# Custom formula step (Spark SQL), output column order_value_log\nlog1p(order_value)\n\n# Custom transform step (pandas): the dataframe is always df\nimport pandas as pd\ndf[\"age_band\"] = pd.cut(\n    df[\"customer_age\"],\n    bins=[0, 25, 35, 50, 65, 120],\n    labels=[\"<25\", \"25-34\", \"35-49\", \"50-64\", \"65+\"],\n)\ndf[[\"frame_size\", \"wheel_in\"]] = df[\"size_code\"].str.split(\"-\", expand=True)"},
        "fit": [
          "Data scientists can try a transform, see the histogram change and keep or undo it",
          "The same recorded steps run later on the full data and at inference",
          "Built-in analyses catch leakage before it reaches a model"
        ],
        "instead": [
          "A data engineering pipeline that merges many sources on a schedule: AWS Glue ETL",
          "Analysts cleaning data for reports rather than ML: AWS Glue DataBrew",
          "Transformations on a live stream: Managed Service for Apache Flink"
        ]},
      {"id": "job", "label": "Export job", "sub": "full dataset", "shape": "cube", "tone": "d1", "at": [7, 3], "icon": "sagemaker",
        "info": "Exporting to S3 applies the flow to the whole table. Canvas processes the data in its own memory when it fits; above 5 GB it starts a remote job, by default on Amazon EMR Serverless, or on a SageMaker Processing job you configure.",
        "steps": [
          "Choose the last node of the flow and export to Amazon S3",
          "Canvas checks the size: up to 5 GB it processes locally, above that it starts a remote job",
          "The job refits the transforms on the full data, such as the scaler's mean and standard deviation",
          "It writes the train and test splits to their S3 prefixes"
        ],
        "options": {"title": "Where the export runs", "items": [
          ["In Canvas", "Datasets that fit in the application's memory (up to 5 GB)."],
          ["EMR Serverless (default remote)", "Larger datasets, with no cluster to manage."],
          ["SageMaker Processing job", "A remote job with your own instance settings."]
        ]},
        "code": {"title": "checking the export job's output", "src": "import boto3\n\ns3 = boto3.client(\"s3\")\n\nfor prefix in [\"features/returns/train/\", \"features/returns/test/\"]:\n    resp = s3.list_objects_v2(Bucket=\"shop-ml\", Prefix=prefix)\n    total = sum(o[\"Size\"] for o in resp.get(\"Contents\", []))\n    print(prefix, resp.get(\"KeyCount\", 0), \"files\", total // 1_000_000, \"MB\")"},
        "fit": [
          "The full table is larger than the preview sample, so a job applies the flow to all of it",
          "No cluster to create: Canvas starts the remote job for you"
        ],
        "instead": [
          "The flow must be one step of a larger workflow with training and approval: export it to SageMaker Pipelines"
        ]},
      {"id": "train", "label": "Train split", "sub": "80%", "shape": "stack", "tone": "d2", "at": [10.5, 1.5], "service": "feature-transforms", "icon": "s3-bucket",
        "here": "80% of the orders, with the same share of returns as the whole table, ready for the training job. The scaler and bin edges were fitted on this data.",
        "steps": [
          "Written by the export job to `s3://shop-ml/features/returns/train/`",
          "Contains the engineered columns, not the raw ones they replaced",
          "The training job reads it as its `train` channel"
        ],
        "code": {"title": "the stratified split, in plain scikit-learn", "src": "from sklearn.model_selection import train_test_split\n\n# What the stratified split step does\ntrain, test = train_test_split(\n    df, test_size=0.2, stratify=df[\"returned\"], random_state=42\n)\nprint(train[\"returned\"].mean(), test[\"returned\"].mean())  # about equal"},
        "fit": [
          "Returns are only 8% of orders: a stratified split keeps that share in both sets"
        ],
        "instead": [
          "Time-ordered data such as demand: an ordered split, so the test set is the most recent period",
          "Several orders per customer: split by key so no customer appears in both sets"
        ]},
      {"id": "test", "label": "Test split", "sub": "20%", "shape": "stack", "tone": "d2", "at": [10.5, 4.5], "service": "feature-transforms", "icon": "s3-bucket",
        "here": "The 20% held back to measure the model honestly. It went through the same flow, but it was not used to fit any transform, so it stands in for future orders.",
        "steps": [
          "Written to `s3://shop-ml/features/returns/test/`",
          "Never used for training or tuning decisions",
          "Used once, at the end, to report the model's real performance"
        ],
        "code": {"title": "scoring the held-out set", "src": "from sklearn.metrics import average_precision_score\n\nX_test = test.drop(columns=[\"returned\"])\nscores = model.predict_proba(X_test)[:, 1]\nprint(\"PR-AUC:\", average_precision_score(test[\"returned\"], scores))"},
        "fit": [
          "An honest estimate needs data the model and the transforms never saw"
        ],
        "instead": [
          "You also tune hyperparameters: split three ways (train, validation, test)"
        ]},
      {"id": "sched", "label": "Schedule", "sub": "EventBridge rule", "shape": "slab", "tone": "d1", "at": [4, 6.5], "service": "eventbridge", "icon": "eventbridge-scheduler",
        "here": "Every Monday the export runs again on the latest orders. Data Wrangler creates the EventBridge rule for you when you add a schedule to the export.",
        "steps": [
          "When exporting, add a schedule with a cron or rate expression",
          "Data Wrangler creates an EventBridge rule that starts the processing job",
          "The rule's role needs a trust policy that lets EventBridge assume it",
          "You pay for the rule and the job's instances"
        ],
        "code": {"title": "the schedule expression", "src": "# Every Monday at 03:00 UTC (EventBridge cron syntax)\nschedule = \"cron(0 3 ? * MON *)\"\n\n# Or every 7 days\nschedule = \"rate(7 days)\""},
        "fit": [
          "Weekly retraining needs freshly engineered features with no one clicking export"
        ],
        "instead": [
          "Feature preparation followed by training and evaluation: schedule a SageMaker pipeline instead"
        ]},
      {"id": "infer", "label": "Inference pipeline", "sub": "same transforms", "shape": "cube", "tone": "accent", "at": [7.5, -2.5], "icon": "sagemaker-model",
        "info": "At checkout the model receives a raw order, not engineered features. A serial inference pipeline built from the flow applies the same refitted transforms first, such as the training mean for the scaler, then calls the model.",
        "steps": [
          "Generate the inference pipeline notebook from the flow",
          "The transforms are refitted on the full dataset and carried into the pipeline",
          "A raw order arrives: the first container applies the flow, the second runs the model",
          "Training and serving use identical transforms, so there is no skew between them"
        ],
        "code": {"title": "sending a raw order", "src": "import boto3\n\nsmr = boto3.client(\"sagemaker-runtime\")\n\n# Raw columns, exactly as the shop's backend has them\nrow = \"129.90,412,DE,M-29,34,2026-11-28T18:40:00\"\nresp = smr.invoke_endpoint(\n    EndpointName=\"returns-risk\",\n    ContentType=\"text/csv\",\n    Body=row,\n)\nprint(resp[\"Body\"].read())  # probability of a return"},
        "fit": [
          "The backend sends raw orders; the pipeline does the feature work",
          "One definition of each transform for training and serving"
        ],
        "instead": [
          "Features already stored for serving: read them from SageMaker Feature Store"
        ]}
    ],
    "flows": [
      {"id": "import", "kind": "ingest", "path": ["src", "dw"]},
      {"id": "analyze", "kind": "retrieval", "path": ["dw", "insights"]},
      {"id": "export", "kind": "ingest", "path": ["dw", "job"]},
      {"id": "split", "kind": "ingest", "path": ["job", "train"]},
      {"id": "splittest", "kind": "ingest", "path": ["job", "test"]},
      {"id": "trigger", "kind": "request", "path": ["sched", "job"]},
      {"id": "serve", "kind": "private", "path": ["dw", "infer"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Raw columns, weak model",
        "caption": "The shop wants to predict which orders will be returned, so it can show a fit guide before checkout. A first model trained on the raw table did poorly: order values span from 5 to 3,000 euros, distance is in kilometres while age is in years, country is text, and one column quietly leaked the answer. The data scientists want to engineer features quickly, without running a cluster, and reuse the same steps every week and at inference.",
        "show": ["src", "dw"],
        "focus": ["src"],
        "flows": [],
        "callout": {"node": "src", "side": "right", "title": "Requirements", "lines": ["Engineer features with little code", "Find leaks before training", "Rerun weekly on new orders", "Same steps at inference"]}
      },
      {
        "kind": "what",
        "title": "A recorded data flow",
        "caption": "SageMaker Data Wrangler, now part of SageMaker Canvas, records each preparation step in a data flow and previews it on a sample. Built-in transforms cover scaling, encoding, missing values, outliers, datetime and text; custom formulas and pandas or PySpark code cover the rest. Analyses such as the Data Quality and Insights Report and target leakage run at any step.",
        "show": ["src", "dw", "insights"],
        "focus": ["dw"],
        "flows": ["import", "analyze"],
        "notes": {"insights": "Quick model, feature summary and warnings. Target leakage flagged refund_id, which only exists after a return."},
        "callout": {"node": "dw", "side": "bottom", "title": "Each step is recorded", "lines": ["Previewed on a sample", "Undo or reorder any time", "Replayed later on all the data"]}
      },
      {
        "kind": "how",
        "title": "Transform, split, export",
        "caption": "The flow drops the leaky column, applies `log1p` to the skewed order value, standardizes distance, bins age into bands, one-hot encodes country, splits the size code in two and extracts day of week and hour. A stratified split keeps the 8% return rate in both train and test. Exporting to S3 applies the flow to the full table: in Canvas up to 5 GB, otherwise in a remote job on EMR Serverless by default.",
        "show": "all",
        "focus": [],
        "flows": ["import", "export", "split", "splittest"]
      },
      {
        "kind": "action",
        "title": "One order, before and after",
        "caption": "An order of 129.90 euros, 412 km away, from Germany, size `M-29`, by a 34-year-old on a Friday evening. After the flow it becomes `order_value_log` = 4.87, `distance_km` = 0.6 standard deviations above the mean, `age_band` = 25-34, `country_DE` = 1, `frame_size` = M, `wheel_in` = 29, `day_of_week` = Friday, `hour` = 18. Every training row is built this way, and at checkout the inference pipeline builds the same row from the raw order.",
        "show": "all",
        "focus": [],
        "flows": ["export", "split", "serve"],
        "notes": {"infer": "The raw order goes in; the same refitted steps turn it into the same features the model trained on."},
        "callout": {"node": "dw", "side": "bottom", "title": "129.90 euros becomes", "lines": ["`order_value_log` = 4.87", "`age_band` = 25-34", "`country_DE` = 1, `wheel_in` = 29"]}
      },
      {
        "kind": "features",
        "title": "Choosing the right transform",
        "caption": "Scaling changes a feature's range but keeps its shape, which helps distance- and gradient-based models; tree models such as XGBoost usually do not need it. A log transform changes the shape and pulls in a long right tail. Binning trades detail for robustness. One-hot suits categories with no order. Fit every transform on the training data only, then apply it to test data and at inference; refitting in the export does exactly that.",
        "show": "all",
        "focus": ["dw", "train", "test"],
        "flows": ["split", "splittest"],
        "notes": {"train": "The scaler's mean and standard deviation and the bin edges come from this split.", "test": "Transformed with the training statistics, never refitted, so it stands in for new orders."},
        "callout": {"node": "dw", "side": "bottom", "title": "Which one?", "lines": ["Different ranges: scale", "Long right tail: log", "No order: one-hot", "Outliers: Robust Scaler"]}
      },
      {
        "kind": "when",
        "title": "Which preparation tool",
        "caption": "Use Data Wrangler when data scientists explore and engineer features for a model and want the steps reusable in training and inference. Use DataBrew for analysts' visual cleaning. Use Glue ETL when a data engineering team merges many sources on a schedule. Use Feature Store when engineered features must be shared and served at low latency.",
        "show": "all",
        "focus": ["dw"],
        "flows": [],
        "cards": [
          {"title": "Data Wrangler (this project)", "text": "ML-focused: analyses like target leakage and quick model, transforms, splits, export to S3 or Pipelines."},
          {"title": "DataBrew", "text": "Visual cleaning recipes and profiling for analysts; no ML-specific analyses."},
          {"title": "Glue ETL", "text": "Code-first Spark jobs that merge and convert many sources for the data lake."},
          {"title": "Feature Store", "text": "Stores engineered features for reuse across models and serves them online."}
        ]
      },
      {
        "kind": "recap",
        "title": "The feature flow in one picture",
        "caption": "Data Wrangler in Canvas imports the curated orders, checks them with the insights report and target leakage, and records a flow of transforms: drop, log, scale, bin, encode, split and featurize. Exporting to S3 applies the flow to the full table in a job and writes stratified train and test splits. An EventBridge schedule reruns it weekly, and a serial inference pipeline applies the same refitted steps to each raw order at checkout.",
        "show": "all",
        "focus": [],
        "flows": ["import", "analyze", "export", "split", "splittest", "trigger", "serve"]
      }
    ],
    "cheat": [
      ["What", "Visual feature engineering for ML"],
      ["Where", "Data Wrangler inside SageMaker Canvas"],
      ["Scale", "Standard, Robust, Min Max, Max Absolute"],
      ["Skew", "log transform (custom formula)"],
      ["Split", "random, ordered, stratified, by key"],
      ["Export", "S3: local up to 5 GB, else remote job"],
      ["Reuse", "schedule; Pipelines; serial inference pipeline"]
    ],
    "links": [
      {"to": "overfitting", "kind": "next", "why": "Why an honest test split matters when judging the model."},
      {"to": "imbalance-bias", "kind": "next", "why": "The 8% return rate: imbalance and how to handle it."},
      {"to": "precision-recall", "kind": "next", "why": "Measuring a rare-event model with PR-AUC."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-data-prep.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-analyses.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-export-data.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-data-export.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-data-export-schedule-job.html"
    ]
  }
]);
