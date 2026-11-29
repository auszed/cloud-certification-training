addProjects([
  {
    "id": "data-quality-gate",
    "tag": "ML 03",
    "track": "ML",
    "domain": 1,
    "skills": ["1.3.1", "1.3.7", "4.1.2"],
    "area": "Data quality",
    "title": "Data quality gate",
    "subtitle": "Stop bad data before it reaches training: AWS Glue Data Quality rules and anomaly detection in the ETL job, DataBrew profiling and cleaning, and an EventBridge alert to the team through SNS.",
    "level": "Intermediate",
    "minutes": 11,
    "chips": [
      {"label": "Service model", "value": "Rules in the pipeline"},
      {"label": "Scaling", "value": "Serverless"},
      {"label": "You pay for", "value": "DPU-hours, job nodes"},
      {"label": "You manage", "value": "Rules & thresholds"}
    ],
    "zones": [
      {"id": "alerting", "label": "ALERTING", "from": [3.4, 7.6], "to": [11.6, 9.4], "tone": "bad", "labelAt": 1}
    ],
    "nodes": [
      {"id": "staging", "label": "Staging", "sub": "tonight's batch", "shape": "stack", "tone": "muted", "at": [0, 3], "service": "s3-storage-classes", "icon": "s3-bucket",
        "here": "The nightly batch from the order data lake lands here first, not in the curated zone. Nothing reaches training until it passes the checks.",
        "steps": [
          "The ETL job from the order data lake writes tonight's rows to `s3://shop-lake/staging/`",
          "A DataBrew profile job reads it to collect statistics",
          "The quality job reads it and evaluates the ruleset",
          "Once the run is evaluated, the staging prefix is cleared for the next night"
        ],
        "code": {"title": "where tonight's batch lands", "src": "# The order data lake job now writes here instead of curated/\nglue_context.write_dynamic_frame.from_options(\n    frame=features_dyf,\n    connection_type=\"s3\",\n    connection_options={\"path\": \"s3://shop-lake/staging/training_orders/\"},\n    format=\"parquet\",\n)"},
        "fit": [
          "A separate landing prefix means bad data never mixes with good data",
          "Reruns are simple: fix the cause and run the gate again"
        ],
        "instead": [
          "Data that must be used within seconds: check it in the stream instead",
          "A one-off file for an experiment: profile it in a notebook"
        ]},
      {"id": "brew", "label": "DataBrew", "sub": "profile + recipe", "shape": "cube", "tone": "d4", "at": [3.5, -0.5], "service": "glue-databrew",
        "here": "Two jobs. A profile job reports each column's statistics, missing values and duplicate rows, which is how the team chose the rules. A recipe job does the routine cleaning: it removes duplicate orders, fills missing prices with the median and replaces extreme quantities.",
        "steps": [
          "The profile job writes column statistics, missing-value counts and duplicate counts to S3 as a report",
          "The team reads the report to decide which rules the gate should enforce",
          "The recipe job runs `REMOVE_DUPLICATES` on `order_id`, then `FILL_WITH_MEDIAN` on `unit_price`",
          "`REPLACE_OUTLIERS` with a modified z-score replaces impossible quantities with the median"
        ],
        "options": {"title": "Cleaning steps DataBrew offers", "items": [
          ["Missing values", "`FILL_WITH_MEDIAN`, `FILL_WITH_AVERAGE`, `FILL_WITH_MODE`, `FILL_WITH_LAST_VALID` or `REMOVE_MISSING`."],
          ["Duplicates", "`REMOVE_DUPLICATES` on a column, or `DELETE_DUPLICATE_ROWS` for whole rows; `FLAG_DUPLICATE_ROWS` to keep them marked."],
          ["Outliers", "`FLAG_OUTLIERS`, `REMOVE_OUTLIERS` or `REPLACE_OUTLIERS`, by z-score or modified z-score (median-based)."]
        ]},
        "code": {"title": "the cleaning recipe", "src": "import boto3\n\nbrew = boto3.client(\"databrew\")\n\nbrew.create_recipe(\n    Name=\"orders-cleanup\",\n    Steps=[\n        {\"Action\": {\"Operation\": \"REMOVE_DUPLICATES\",\n                    \"Parameters\": {\"sourceColumn\": \"order_id\"}}},\n        {\"Action\": {\"Operation\": \"FILL_WITH_MEDIAN\",\n                    \"Parameters\": {\"sourceColumn\": \"unit_price\"}}},\n        {\"Action\": {\"Operation\": \"REPLACE_OUTLIERS\",\n                    \"Parameters\": {\"sourceColumn\": \"quantity\",\n                                   \"outlierStrategy\": \"MODIFIED_Z_SCORE\",\n                                   \"threshold\": \"3\",\n                                   \"replaceType\": \"REPLACE_WITH_MEDIAN\"}}},\n    ],\n)"},
        "fit": [
          "Analysts can read the profile and edit the recipe without writing Spark",
          "Median-based steps are not thrown off by the extreme values themselves"
        ],
        "instead": [
          "Data scientists cleaning while exploring features: SageMaker Data Wrangler",
          "Extreme values are the signal, as in fraud: flag them, do not replace them"
        ]},
      {"id": "dq", "label": "Data Quality", "sub": "ruleset + anomalies", "shape": "shield", "tone": "d1", "at": [3.5, 3], "service": "glue-data-quality", "icon": "glue-data-quality",
        "here": "The gate itself: the `EvaluateDataQuality` transform inside the Glue job checks every batch against a DQDL ruleset and marks each row passed or failed. Passed rows go to the curated zone; failed rows go to quarantine. Analyzers and anomaly detection learn the normal row count and catch a batch that is suddenly much smaller.",
        "steps": [
          "The job reads the staging batch and runs the ruleset: completeness, valid values, unique keys and row count",
          "Row-level results add `DataQualityEvaluationResult` (Passed or Failed) to each row",
          "Passed rows are written to the curated zone, failed rows to the quarantine prefix",
          "Anomaly detection compares tonight's statistics with past runs (it needs at least three data points)",
          "The run publishes metrics to CloudWatch and an event to EventBridge"
        ],
        "options": {"title": "Kinds of checks", "items": [
          ["Static rules", "`IsComplete \"order_id\"`, `IsUnique \"order_id\"`, `ColumnValues \"unit_price\" between 0 and 5000`."],
          ["Dynamic rules", "Compare with past runs, such as `RowCount > min(last(7)) - 1000`. Only in Glue ETL, not in the Data Catalog."],
          ["Analyzers + anomaly detection", "Collect statistics without a fixed threshold; an ML model learns trends and seasonality and flags values outside the predicted range."]
        ]},
        "code": {"title": "the ruleset in the Glue job", "src": "from awsgluedq.transforms import EvaluateDataQuality\nfrom awsglue.transforms import SelectFromCollection\n\nruleset = \"\"\"Rules = [\n    IsComplete \"order_id\",\n    IsUnique \"order_id\",\n    ColumnValues \"unit_price\" between 0 and 5000,\n    ColumnValues \"country\" in [\"DE\", \"FR\", \"NL\", \"ES\"],\n    RowCount > min(last(7)) - 1000\n]\nAnalyzers = [ AllStatistics \"quantity\" ]\"\"\"\n\nresults = EvaluateDataQuality().process_rows(\n    frame=staging_dyf,\n    ruleset=ruleset,\n    publishing_options={\n        \"dataQualityEvaluationContext\": \"orders_gate\",\n        \"enableDataQualityResultsPublishing\": True,  # CloudWatch + EventBridge\n    },\n)\nrows = SelectFromCollection.apply(dfc=results, key=\"rowLevelOutcomes\").toDF()\npassed = rows.filter(rows.DataQualityEvaluationResult == \"Passed\")\nfailed = rows.filter(rows.DataQualityEvaluationResult == \"Failed\")"},
        "fit": [
          "The check runs in the same job that moves the data, so nothing slips past it",
          "Row-level results keep the good rows instead of failing the whole night",
          "Anomaly detection catches problems no one wrote a rule for"
        ],
        "instead": [
          "Checking the data a deployed model receives: a drift detection pipeline",
          "ML-specific checks such as target leakage: the Data Wrangler insights report"
        ]},
      {"id": "curated", "label": "Curated zone", "sub": "passed rows", "shape": "stack", "tone": "d4", "at": [8, 2], "service": "columnar-formats", "icon": "s3-bucket",
        "here": "Only rows that passed every rule are appended to `shop_curated.training_orders`. The weekly training job reads from here, so it never sees a negative price or a duplicate order.",
        "steps": [
          "Passed rows are written as Parquet, partitioned by `order_date`",
          "The Data Catalog table already points here, so Athena and training see the new partition",
          "The data quality score for the run is kept with the results, so you can see each night's quality"
        ],
        "code": {"title": "writing only the passed rows", "src": "from awsglue.dynamicframe import DynamicFrame\n\nglue_context.write_dynamic_frame.from_options(\n    frame=DynamicFrame.fromDF(passed.drop(\"DataQualityRulesPass\", \"DataQualityRulesFail\",\n                                          \"DataQualityRulesSkip\", \"DataQualityEvaluationResult\"),\n                              glue_context, \"passed\"),\n    connection_type=\"s3\",\n    connection_options={\"path\": \"s3://shop-lake/curated/training_orders/\",\n                        \"partitionKeys\": [\"order_date\"]},\n    format=\"parquet\",\n)"},
        "fit": [
          "Training sets stay clean without anyone checking by hand",
          "Good rows from a partly bad batch still arrive on time"
        ],
        "instead": [
          "If any failure means the whole batch is suspect: fail the job and load nothing"
        ]},
      {"id": "quarantine", "label": "Quarantine", "sub": "failed rows", "shape": "stack", "tone": "bad", "at": [8, 5], "service": "data-cleaning", "icon": "s3-bucket",
        "here": "Failed rows wait in `s3://shop-lake/quarantine/` with the names of the rules they broke, so someone can fix the source and replay them.",
        "steps": [
          "Each failed row keeps the columns `DataQualityRulesFail` and `DataQualityEvaluationResult`",
          "The rows are grouped by night, such as `quarantine/dt=2026-11-27/`",
          "The team queries them with Athena to find the cause",
          "After the fix, the rows are replayed through the gate"
        ],
        "code": {"title": "keeping the failed rows and why", "src": "failed.select(\"order_id\", \"unit_price\", \"country\", \"DataQualityRulesFail\") \\\n      .write.mode(\"append\") \\\n      .parquet(\"s3://shop-lake/quarantine/dt=2026-11-27/\")\n\n# In Athena, the next morning:\n# SELECT DataQualityRulesFail, COUNT(*) FROM quarantine GROUP BY 1"},
        "fit": [
          "Bad rows are kept as evidence, not silently dropped",
          "The rule names point straight at the broken source"
        ],
        "instead": [
          "Small fixable issues such as a missing price: clean them in the recipe instead of rejecting the row"
        ]},
      {"id": "cw", "label": "CloudWatch", "sub": "DQ metrics", "shape": "disc", "tone": "d1", "at": [0, 7], "icon": "cloudwatch",
        "info": "Glue Data Quality publishes each run's results as CloudWatch metrics. That option is on by default and must stay on, because EventBridge events are only published when it is. A dashboard shows the score night by night.",
        "steps": [
          "Each evaluation run publishes how many rules passed and failed",
          "The \"Publish metrics to Amazon CloudWatch\" option must stay selected for EventBridge publishing to work",
          "A dashboard plots the nightly score, so a slow decline is visible before it fails",
          "The job's own logs show errors that are not data problems, such as a lost connection"
        ],
        "code": {"title": "reading a run's result afterwards", "src": "import boto3\n\nglue = boto3.client(\"glue\")\n\nres = glue.get_data_quality_result(ResultId=RESULT_ID)  # from the event\nprint(res[\"Score\"])\nfor r in res[\"RuleResults\"]:\n    if r[\"Result\"] != \"PASS\":\n        print(r[\"Name\"], r.get(\"EvaluationMessage\"))"}},
      {"id": "eb", "label": "EventBridge rule", "sub": "state = FAILED", "shape": "slab", "tone": "bad", "at": [4.5, 8.5], "service": "eventbridge", "icon": "eventbridge-rule",
        "here": "Listens for the `Data Quality Evaluation Results Available` event from the gate job. When the state is FAILED, or the score drops to 0.7 or below, it sends the event to the SNS topic.",
        "steps": [
          "Every evaluation run emits an event with `source` = `aws.glue-dataquality`",
          "The event carries the job name, the ruleset, the score and the counts of rules passed and failed",
          "The rule's pattern matches this job and a FAILED state",
          "The matched event goes to its target, the SNS topic"
        ],
        "code": {"title": "the rule and its target", "src": "import json\nimport boto3\n\nevents = boto3.client(\"events\")\n\nevents.put_rule(\n    Name=\"orders-gate-failed\",\n    EventPattern=json.dumps({\n        \"source\": [\"aws.glue-dataquality\"],\n        \"detail-type\": [\"Data Quality Evaluation Results Available\"],\n        \"detail\": {\n            \"context\": {\"contextType\": [\"GLUE_JOB\"], \"jobName\": [\"orders-gate\"]},\n            \"state\": [\"FAILED\"],\n        },\n    }),\n)\nevents.put_targets(Rule=\"orders-gate-failed\",\n                   Targets=[{\"Id\": \"team\", \"Arn\": TEAM_TOPIC_ARN}])"},
        "fit": [
          "The gate already emits an event; a rule turns it into an alert with no polling",
          "A score threshold catches slow decline as well as hard failures"
        ],
        "instead": [
          "Alarming on a metric trend rather than on each run: a CloudWatch alarm on the published metric"
        ]},
      {"id": "sns", "label": "SNS topic", "sub": "data-team-alerts", "shape": "slab", "tone": "bad", "at": [7.5, 8.5], "service": "sns", "icon": "sns",
        "here": "The topic delivers the alert to everyone subscribed: the data team's email list and the on-call chat channel. One publish reaches every subscriber.",
        "steps": [
          "EventBridge publishes the matched event to the topic",
          "SNS delivers a copy to each subscription",
          "Email subscribers had to confirm their subscription once before they receive anything",
          "The message includes the result ID, so the on-call person can open the details"
        ],
        "code": {"title": "the topic and an email subscriber", "src": "import boto3\n\nsns = boto3.client(\"sns\")\n\ntopic = sns.create_topic(Name=\"data-team-alerts\")[\"TopicArn\"]\nsns.subscribe(TopicArn=topic, Protocol=\"email\",\n              Endpoint=\"data-team@example.com\")  # must be confirmed\n# The topic policy must allow events.amazonaws.com to publish"},
        "fit": [
          "Several people and tools need the same alert",
          "No code: EventBridge publishes and SNS delivers"
        ],
        "instead": [
          "A program must process each failure reliably and retry: an SQS queue as the target"
        ]},
      {"id": "team", "label": "Data team", "sub": "on call", "shape": "users", "tone": "d4", "at": [10.5, 8.5],
        "info": "Gets the alert in the morning, opens the result to see which rules failed, looks at the quarantined rows and fixes the source, often a change in an upstream system.",
        "steps": [
          "Read the alert: job, ruleset, score, rules failed",
          "Open the result details with `get_data_quality_result`",
          "Query the quarantined rows grouped by the failed rule",
          "Fix the source, then replay the rows through the gate"
        ]}
    ],
    "flows": [
      {"id": "profile", "kind": "retrieval", "path": ["staging", "brew"]},
      {"id": "check", "kind": "ingest", "path": ["staging", "dq"]},
      {"id": "pass", "kind": "response", "path": ["dq", "curated"]},
      {"id": "fail", "kind": "alert", "path": ["dq", "quarantine"]},
      {"id": "metrics", "kind": "logs", "path": ["dq", "cw"]},
      {"id": "event", "kind": "alert", "path": ["dq", "eb", "sns", "team"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "One bad night poisoned the model",
        "caption": "Last month an upstream change wrote prices in cents instead of euros, and a retry loaded the same day's orders twice. The weekly model trained on that data and recommended the wrong products for a week before anyone noticed. The shop wants every nightly batch checked before it reaches training, bad rows kept aside with the reason, and the data team told the same morning.",
        "show": ["staging", "curated"],
        "focus": ["staging"],
        "flows": [],
        "callout": {"node": "staging", "side": "right", "title": "Requirements", "lines": ["Check every batch before training", "Keep good rows, set bad ones aside", "Say which rule each row broke", "Alert the team the same morning"]}
      },
      {
        "kind": "what",
        "title": "A gate inside the pipeline",
        "caption": "AWS Glue Data Quality evaluates rules written in Data Quality Definition Language (DQDL) on a dataset. Rules can check completeness, valid values, uniqueness and row counts, and dynamic rules compare tonight's numbers with past runs. Inside a Glue ETL job, the results can be row by row, so the job can route passed rows and failed rows to different places.",
        "show": ["staging", "dq", "curated", "quarantine"],
        "focus": ["dq"],
        "flows": ["check", "pass", "fail"],
        "callout": {"node": "dq", "side": "top", "title": "DQDL rules", "lines": ["`IsComplete \"order_id\"`", "`ColumnValues \"unit_price\" between 0 and 5000`", "`RowCount > min(last(7)) - 1000`"]}
      },
      {
        "kind": "how",
        "title": "Profile, clean, check, route",
        "caption": "A DataBrew profile job showed the team the real problems: missing prices, duplicate order IDs and a few absurd quantities. A DataBrew recipe now fixes the routine ones. Each night the Glue job evaluates the ruleset on the staging batch, writes passed rows to the curated zone and failed rows to quarantine, and publishes the run's results to CloudWatch and EventBridge.",
        "show": "all",
        "focus": [],
        "flows": ["profile", "check", "pass", "fail", "metrics"],
        "notes": {"brew": "The profile showed what to check; the recipe removes duplicates, fills missing prices with the median and replaces outlier quantities."}
      },
      {
        "kind": "action",
        "title": "The night prices came in cents",
        "caption": "At 02:00 the batch arrives with 12,000 orders. 340 rows have prices 100 times too high and break `ColumnValues \"unit_price\" between 0 and 5000`; 80 rows repeat an `order_id`. The job writes 11,580 rows to curated and 420 to quarantine with the failed rule names. The run's state is FAILED, so EventBridge sends the event to SNS, and at 07:30 the team reads which rule failed and traces it to the new payment export.",
        "show": "all",
        "focus": [],
        "flows": ["check", "pass", "fail", "event"],
        "notes": {"quarantine": "420 rows: 340 broke the price limit, 80 repeated an order_id. Each row names the rule it failed.", "eb": "Matched source aws.glue-dataquality, this job, state FAILED. Sent to the SNS topic."},
        "callout": {"node": "dq", "side": "top", "title": "Tonight's run", "lines": ["12,000 rows checked", "11,580 passed, 420 failed", "State: FAILED"]}
      },
      {
        "kind": "features",
        "title": "Rules, anomalies and alerts",
        "caption": "Static rules catch what you can name. Dynamic rules use `last()` to compare with recent runs, so a batch far smaller than any recent night fails. Analyzers collect statistics on key columns, and anomaly detection learns their trend and seasonality from at least three runs and flags values outside the predicted range. Publishing metrics to CloudWatch must stay on, because EventBridge events depend on it. An event pattern can match a FAILED state or a score at or below a threshold.",
        "show": "all",
        "focus": ["dq", "cw", "eb"],
        "flows": ["metrics", "event"],
        "notes": {"cw": "Metrics publishing is on by default and must stay on: without it no EventBridge event is sent.", "eb": "Pattern on detail.state = FAILED, or detail.score with numeric <= 0.7 for a softer alert."},
        "callout": {"node": "dq", "side": "top", "title": "Anomaly detection", "lines": ["Analyzers: statistics, no threshold", "Learns trend and seasonality", "Needs at least 3 data points"]}
      },
      {
        "kind": "when",
        "title": "Which quality tool where",
        "caption": "Use Glue Data Quality when checks must run inside the pipeline and stop or route data automatically. Use DataBrew when analysts want to profile and clean visually. Use the Data Wrangler insights report while building features, for ML-specific warnings. Once a model is live, watch the data it receives with a drift detection pipeline, because these checks only see training data.",
        "show": "all",
        "focus": ["dq", "brew"],
        "flows": [],
        "cards": [
          {"title": "Glue Data Quality", "text": "DQDL rules and anomaly detection in ETL jobs or on Data Catalog tables; route or stop data automatically."},
          {"title": "DataBrew", "text": "Visual profiling and no-code recipes for missing values, duplicates and outliers."},
          {"title": "Data Wrangler insights", "text": "ML-focused checks while you build features, such as target leakage and quick-model estimates."},
          {"title": "Drift detection", "text": "After deployment: compares live inputs with the training baseline. A different job from this gate."}
        ]
      },
      {
        "kind": "recap",
        "title": "The quality gate in one picture",
        "caption": "The nightly batch lands in staging. DataBrew profiles it and its recipe cleans routine problems. The Glue job evaluates a DQDL ruleset with row-level results: passed rows go to the curated zone, failed rows to quarantine with their failed rules. The run publishes metrics to CloudWatch and an event to EventBridge, whose rule alerts the data team through an SNS topic when the run fails.",
        "show": "all",
        "focus": [],
        "flows": ["profile", "check", "pass", "fail", "metrics", "event"]
      }
    ],
    "cheat": [
      ["What", "Quality checks that gate the training data"],
      ["Model", "Glue Data Quality in the ETL job"],
      ["Rules", "DQDL: IsComplete, IsUnique, ColumnValues"],
      ["Dynamic", "RowCount > min(last(7)) - 1000, ETL only"],
      ["Anomalies", "analyzers + ML, at least 3 data points"],
      ["Alert", "EventBridge on FAILED -> SNS topic"],
      ["Clean", "DataBrew: median fill, dedupe, outliers"]
    ],
    "links": [
      {"to": "imbalance-bias", "kind": "next", "why": "After the data is clean: is it balanced and fair?"},
      {"to": "drift-detection", "kind": "vs", "why": "Checking live inputs after deployment, not training batches."},
      {"to": "columnar-formats", "kind": "needs", "why": "The Parquet layout of the curated and quarantine zones."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/glue/latest/dg/dqdl.html",
      "https://docs.aws.amazon.com/glue/latest/dg/data-quality-gs-studio-notebooks.html",
      "https://docs.aws.amazon.com/glue/latest/dg/data-quality-anomaly-detection.html",
      "https://docs.aws.amazon.com/glue/latest/dg/data-quality-alerts.html",
      "https://docs.aws.amazon.com/databrew/latest/dg/jobs.profile.html",
      "https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.data-quality.html",
      "https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.outliers.html",
      "https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.REPLACE_OUTLIERS.html",
      "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rules.html",
      "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-targets.html",
      "https://docs.aws.amazon.com/sns/latest/dg/welcome.html",
      "https://docs.aws.amazon.com/sns/latest/dg/sns-email-notifications.html"
    ]
  }
]);
