addProjects([
  {
    "id": "nightly-batch-scoring",
    "tag": "ML 16",
    "track": "ML",
    "domain": 3,
    "skills": ["3.1.3", "3.3.3"],
    "area": "Batch inference",
    "title": "Nightly batch scoring",
    "subtitle": "Score 1.2 million customers every night for the morning's service-reminder emails: EventBridge Scheduler starts a Step Functions workflow that runs a SageMaker AI batch transform job, with no endpoint left running.",
    "level": "Intermediate",
    "minutes": 11,
    "chips": [
      {"label": "Service model", "value": "Scheduled jobs"},
      {"label": "Scaling", "value": "Instances per job"},
      {"label": "You pay for", "value": "Job instance time"},
      {"label": "You manage", "value": "Job settings, workflow"}
    ],
    "zones": [
      {"id": "workflow", "label": "STATE MACHINE", "from": [2.3, -1.6], "to": [8.4, 2.2], "tone": "d2", "labelAt": 0}
    ],
    "nodes": [
      {"id": "sched", "label": "Scheduler", "sub": "02:00 Berlin time", "shape": "slab", "tone": "d2", "at": [-0.5, 0.3], "service": "eventbridge-scheduler", "icon": "eventbridge-scheduler",
        "here": "A cron schedule starts the workflow every night at 02:00 in the Europe/Berlin time zone, so it follows daylight saving time without anyone changing it. The target is the Step Functions state machine, with the date passed as input.",
        "steps": [
          "Expression `cron(0 2 * * ? *)` with time zone `Europe/Berlin`",
          "Target: `StartExecution` on the state machine",
          "Flexible time window off: the run must start at 02:00",
          "Targets are invoked with 60-second precision"
        ],
        "code": {"title": "the nightly schedule", "src": "import boto3\n\nboto3.client(\"scheduler\").create_schedule(\n    Name=\"nightly-service-reminders\",\n    ScheduleExpression=\"cron(0 2 * * ? *)\",\n    ScheduleExpressionTimezone=\"Europe/Berlin\",\n    FlexibleTimeWindow={\"Mode\": \"OFF\"},\n    Target={\n        \"Arn\": STATE_MACHINE_ARN,\n        \"RoleArn\": SCHEDULER_ROLE_ARN,   # may call states:StartExecution\n        \"Input\": '{\"run\": \"nightly\"}',\n    },\n)"},
        "fit": ["A job that must run at a fixed local time every day"],
        "instead": ["Run when something happens, such as new data landing: an EventBridge rule"]},
      {"id": "sfn", "label": "Step Functions", "sub": "Standard workflow", "shape": "cube", "tone": "d2", "at": [3.5, 0.3], "service": "step-functions", "icon": "step-functions",
        "here": "A Standard workflow runs the night's steps in order: build the feature files, run the batch transform, then load the scores for the email tool. The `.sync` integrations wait for each SageMaker AI job to finish, and failures retry once before alerting the team.",
        "steps": [
          "`createProcessingJob.sync`: export yesterday's customer features as 24 CSV files",
          "`createTransformJob.sync`: score all files",
          "Lambda: copy scores above 0.6 to the campaign table",
          "On error: retry once, then publish to the on-call SNS topic"
        ],
        "options": {"title": "Ways to orchestrate", "items": [
          ["Step Functions", "Any AWS services in one workflow, retries, waits, branches. This project."],
          ["SageMaker Pipelines", "When every step is a SageMaker AI job, with lineage in Studio."],
          ["EventBridge rule + Lambda", "One step reacting to one event; no state between steps."]
        ]},
        "code": {"title": "the transform state", "src": "{\n  \"ScoreCustomers\": {\n    \"Type\": \"Task\",\n    \"Resource\": \"arn:aws:states:::sagemaker:createTransformJob.sync\",\n    \"Arguments\": {\n      \"TransformJobName\": \"{% 'reminders-' & $states.context.Execution.Name %}\",\n      \"ModelName\": \"service-due-xgb-v5\",\n      \"TransformInput\": {\"...\": \"see the batch transform block\"},\n      \"TransformResources\": {\"InstanceType\": \"ml.c5.2xlarge\", \"InstanceCount\": 4}\n    },\n    \"Retry\": [{\"ErrorEquals\": [\"States.ALL\"], \"MaxAttempts\": 1}],\n    \"Catch\": [{\"ErrorEquals\": [\"States.ALL\"], \"Next\": \"AlertOnCall\"}],\n    \"Next\": \"LoadCampaign\"\n  }\n}"},
        "fit": ["Several services in sequence, waiting for long jobs, with retries and a visible history"],
        "instead": ["High-rate, short event processing: Express workflows (up to five minutes, Request Response only)"]},
      {"id": "feats", "label": "Feature files", "sub": "24 CSV files in S3", "shape": "stack", "tone": "muted", "at": [9.5, -2.4], "icon": "s3-bucket",
        "info": "The processing step writes one row per customer: an ID followed by the features the model was trained on. It writes 24 files rather than one, because batch transform hands whole files to instances.",
        "steps": [
          "Columns: `customer_id`, then 31 numeric features in training order",
          "No header row and no embedded newlines",
          "24 files of about 50,000 rows, so 4 instances share the work"
        ],
        "code": {"title": "one input row", "src": "C-104882,412,3,1,0,2.5,18,...\n# customer_id, days_since_service, bikes_owned, ..."}},
      {"id": "bt", "label": "Batch transform", "sub": "4 x ml.c5.2xlarge", "shape": "cube", "tone": "accent", "at": [7, 0.3], "service": "sagemaker-batch", "icon": "sagemaker",
        "here": "A transform job starts four instances, splits the files between them, scores every row and shuts the instances down. Input and output filters keep the customer ID next to each prediction without sending it to the model.",
        "steps": [
          "`SplitType` Line and `BatchStrategy` MultiRecord: many rows per request, up to `MaxPayloadInMB`",
          "`InputFilter` `$[1:]`: drop the ID column before the model sees the row",
          "`JoinSource` Input, `OutputFilter` `$[0,-1]`: output is the ID and the score",
          "`AssembleWith` Line: one output line per input line, in the same order",
          "Each input file gets a matching `.out` file"
        ],
        "code": {"title": "the transform job settings", "src": "transform_job = {\n    \"TransformJobName\": \"reminders-2026-11-28\",\n    \"ModelName\": \"service-due-xgb-v5\",\n    \"BatchStrategy\": \"MultiRecord\",\n    \"MaxPayloadInMB\": 6,\n    \"MaxConcurrentTransforms\": 8,\n    \"TransformInput\": {\n        \"DataSource\": {\"S3DataSource\": {\"S3DataType\": \"S3Prefix\",\n            \"S3Uri\": \"s3://shop-ml/reminders/features/2026-11-28/\"}},\n        \"ContentType\": \"text/csv\",\n        \"SplitType\": \"Line\",\n    },\n    \"TransformOutput\": {\"S3OutputPath\": \"s3://shop-ml/reminders/scores/2026-11-28/\",\n                        \"AssembleWith\": \"Line\"},\n    \"TransformResources\": {\"InstanceType\": \"ml.c5.2xlarge\", \"InstanceCount\": 4},\n    \"DataProcessing\": {\"InputFilter\": \"$[1:]\", \"JoinSource\": \"Input\",\n                       \"OutputFilter\": \"$[0,-1]\"},\n}\n# boto3.client(\"sagemaker\").create_transform_job(**transform_job)"},
        "fit": [
          "The whole dataset is known in advance and nobody waits for single answers",
          "Instances exist only during the job, so nothing runs during the day"
        ],
        "instead": [
          "Each request answered as it arrives: a real-time or serverless endpoint",
          "Single large items processed on demand with a notification: Asynchronous Inference"
        ]},
      {"id": "scores", "label": "Scores", "sub": "S3 .out files", "shape": "stack", "tone": "muted", "at": [10.5, 2.5], "icon": "s3-bucket",
        "info": "Each `.out` file holds the customer ID and the probability that the customer's bike is due for a service in the next 30 days. A Lambda step copies customers above 0.6 into the email tool's table before 06:00.",
        "steps": [
          "24 files named like `part-07.csv.out`",
          "Rows in the same order as the input file",
          "About 85,000 customers above the 0.6 threshold per night"
        ],
        "code": {"title": "one output row", "src": "C-104882,0.83"}},
      {"id": "sns", "label": "On-call alert", "sub": "SNS", "shape": "slab", "tone": "d2", "at": [3.5, 4], "service": "sns", "icon": "sns",
        "here": "If a step still fails after its retry, the workflow's catch branch publishes the execution name and error to an SNS topic that pages the on-call engineer, so the emails are not sent with yesterday's list.",
        "steps": [
          "Catch `States.ALL` on each task",
          "Message includes the failed state and the error cause",
          "The campaign tool skips the day if no fresh scores arrive"
        ],
        "code": {"title": "the alert state", "src": "{\n  \"AlertOnCall\": {\n    \"Type\": \"Task\",\n    \"Resource\": \"arn:aws:states:::sns:publish\",\n    \"Arguments\": {\"TopicArn\": \"arn:aws:sns:eu-central-1:111122223333:ml-on-call\",\n                  \"Message\": \"{% $states.input %}\"},\n    \"Next\": \"Failed\"\n  }\n}"}}
    ],
    "flows": [
      {"id": "start", "kind": "request", "path": ["sched", "sfn"]},
      {"id": "run", "kind": "private", "path": ["sfn", "bt"]},
      {"id": "read", "kind": "ingest", "path": ["feats", "bt"]},
      {"id": "write", "kind": "response", "path": ["bt", "scores"]},
      {"id": "alert", "kind": "alert", "path": ["sfn", "sns"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Who needs a service reminder?",
        "caption": "Every morning the shop emails customers whose bikes are probably due for a service. The model is ready, but it is currently scored on a real-time endpoint that runs all day, called once per customer by a script that takes five hours. The team wants all 1.2 million customers scored overnight, ready by 06:00, with no endpoint running in between and an alert if anything fails.",
        "show": ["sched", "bt", "scores"],
        "focus": ["bt"],
        "flows": [],
        "callout": {"node": "bt", "side": "right", "title": "Requirements", "lines": ["1.2 M customers nightly", "Ready by 06:00", "Nothing running by day", "Alert on failure"]}
      },
      {
        "kind": "what",
        "title": "Batch transform",
        "caption": "SageMaker AI Batch Transform runs a model over a whole dataset in S3 without a persistent endpoint. It starts instances, distributes the input files among them, writes one output file per input file and stops. It suits scheduled scoring of data available in advance. Filters and a join keep record IDs next to predictions.",
        "show": ["feats", "bt", "scores"],
        "focus": ["bt"],
        "flows": ["read", "write"],
        "callout": {"node": "bt", "side": "left", "title": "Batch transform", "lines": ["No endpoint", "Files split across instances", "input.csv -> input.csv.out"]}
      },
      {
        "kind": "how",
        "title": "Scheduler, workflow, job",
        "caption": "EventBridge Scheduler starts a Step Functions Standard workflow at 02:00 Berlin time. The workflow runs a processing job that writes 24 feature files, then a transform job through the `createTransformJob.sync` integration, which waits until it completes. A Lambda step loads the high scores for the email tool. Any failure retries once, then alerts on-call through SNS.",
        "show": "all",
        "focus": [],
        "flows": ["start", "run", "read", "write", "alert"],
        "notes": {"sched": "cron(0 2 * * ? *), time zone Europe/Berlin.", "sfn": ".sync waits for each job; Retry once, then Catch to SNS."}
      },
      {
        "kind": "action",
        "title": "Last night's run",
        "caption": "At 02:00 the schedule fires. The processing job finishes at 02:14 with 24 files. The transform job starts four instances; each takes six files, sends 6 MB mini-batches of rows, and the job finishes at 02:51. The output holds 1,204,331 lines of ID and score. At 02:53 the Lambda step loads 86,120 customers above 0.6. The instances were billed for about 37 minutes, against 24 hours for the old endpoint.",
        "show": "all",
        "focus": [],
        "flows": ["start", "run", "read", "write"],
        "notes": {"bt": "02:14 to 02:51: 4 instances, 6 files each, 1,204,331 rows scored.", "scores": "86,120 customers above 0.6 loaded at 02:53."},
        "callout": {"node": "scores", "side": "right", "title": "Night of 28 Nov", "lines": ["Done at 02:53", "1.2 M rows scored", "~37 min of instances"]}
      },
      {
        "kind": "features",
        "title": "Job settings that matter",
        "caption": "Batch transform maps S3 objects to instances, so one large file keeps only one instance busy: write several files. `SplitType` Line with `BatchStrategy` MultiRecord packs many rows into each request, up to `MaxPayloadInMB`; `MaxConcurrentTransforms` sets parallel requests per instance. `InputFilter`, `JoinSource` and `OutputFilter` take JSONPath-style expressions to drop the ID before scoring and put it back in the output.",
        "show": "all",
        "focus": ["bt", "feats"],
        "flows": ["read", "write"],
        "cards": [
          {"title": "Many files", "text": "Files are spread across instances; one huge file uses one instance."},
          {"title": "Mini-batches", "text": "SplitType Line, BatchStrategy MultiRecord, MaxPayloadInMB."},
          {"title": "Keep the ID", "text": "InputFilter $[1:], JoinSource Input, OutputFilter $[0,-1]."},
          {"title": "Wait for it", "text": "Step Functions .sync integrations wait for the job to finish."}
        ]
      },
      {
        "kind": "when",
        "title": "Batch or something else",
        "caption": "Use batch transform when the input is known in advance and results can wait, such as nightly scoring. Use a real-time or serverless endpoint when requests arrive one at a time and need an answer now. Use Asynchronous Inference for single large requests with a notification. Use Step Functions to chain any AWS services with retries; use SageMaker Pipelines when the steps are all SageMaker AI jobs and you want lineage.",
        "show": "all",
        "focus": ["bt", "sfn"],
        "flows": [],
        "cards": [
          {"title": "Batch transform", "text": "Whole datasets on a schedule; no endpoint."},
          {"title": "Real-time / serverless", "text": "One request at a time, answered immediately."},
          {"title": "Step Functions", "text": "Any services, retries, waits; Standard runs up to a year."},
          {"title": "SageMaker Pipelines", "text": "SageMaker-only steps with lineage and caching."}
        ]
      },
      {
        "kind": "recap",
        "title": "Nightly scoring in one picture",
        "caption": "EventBridge Scheduler starts a Step Functions workflow at 02:00. It builds 24 feature files, runs a batch transform job on four instances that keeps each customer ID next to its score, and loads the results for the morning emails. Failures page on-call through SNS, and no endpoint runs during the day.",
        "show": "all",
        "focus": [],
        "flows": ["start", "run", "read", "write", "alert"]
      }
    ],
    "cheat": [
      ["Batch transform", "whole dataset, no endpoint"],
      ["Parallel", "many files, several instances"],
      ["Mini-batches", "SplitType Line + MultiRecord"],
      ["Keep IDs", "InputFilter, JoinSource, OutputFilter"],
      ["Output", "input.csv -> input.csv.out"],
      ["Schedule", "EventBridge Scheduler cron + TZ"],
      ["Wait for job", "Step Functions .sync"]
    ],
    "links": [
      {"to": "inference-options", "kind": "needs", "why": "When batch beats real-time, serverless or async."},
      {"to": "columnar-formats", "kind": "vs", "why": "File formats and sizes for large S3 datasets."},
      {"to": "genai-cost", "kind": "next", "why": "Batch inference for foundation models works the same way."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform-data-processing.html",
      "https://docs.aws.amazon.com/step-functions/latest/dg/connect-sagemaker.html",
      "https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html",
      "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
      "https://docs.aws.amazon.com/scheduler/latest/UserGuide/what-is-scheduler.html",
      "https://docs.aws.amazon.com/scheduler/latest/UserGuide/schedule-types.html"
    ]
  }
]);
