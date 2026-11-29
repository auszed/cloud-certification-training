addProjects([
  {
    "id": "hyperparameter-tuning",
    "tag": "ML 09",
    "track": "ML",
    "domain": 2,
    "skills": ["2.2.3", "2.2.4", "2.2.7", "2.1.6"],
    "area": "Hyperparameter tuning",
    "title": "Hyperparameter tuning",
    "subtitle": "Find better settings for the demand forecast without guessing: SageMaker AI automatic model tuning with Hyperband, log-scaled ranges, a custom metric from the logs, warm start, and the trade-off between accuracy, time and cost.",
    "level": "Intermediate",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Managed search"},
      {"label": "Scaling", "value": "Parallel training jobs"},
      {"label": "You pay for", "value": "Every training job"},
      {"label": "You manage", "value": "Ranges, budget"}
    ],
    "zones": [
      {"id": "trials", "label": "TRIALS", "from": [5.8, -1.4], "to": [8.2, 3.4], "tone": "d3", "labelAt": 0}
    ],
    "nodes": [
      {"id": "template", "label": "Training job", "sub": "the forecast script", "shape": "cube", "tone": "d3", "at": [0, 3], "icon": "sagemaker-train",
        "info": "The PyTorch forecast from the weekly training job, unchanged. It prints its validation error after every epoch, such as `epoch=4 val_wape=0.183`, which is all the tuner needs.",
        "steps": [
          "Same image, script, data channels and instance type as the weekly job",
          "Static hyperparameters stay fixed, such as the forecast horizon of 56 days",
          "Tunable ones come from the tuner: learning rate, batch size, hidden size, dropout",
          "The script prints the objective metric to stdout every epoch"
        ],
        "code": {"title": "the line the tuner looks for", "src": "for epoch in range(args.epochs):\n    train_one_epoch(model, loader, opt)\n    wape = evaluate(model, val_loader)        # weighted absolute percentage error\n    print(f\"epoch={epoch} val_wape={wape:.4f}\", flush=True)"}},
      {"id": "tuner", "label": "Tuning job", "sub": "Hyperband", "shape": "cube", "tone": "d3", "at": [3.5, 3], "service": "automatic-model-tuning", "icon": "sagemaker",
        "here": "Automatic model tuning launches training jobs with different hyperparameter values and minimizes `validation:wape`. Hyperband gives every configuration a few epochs, keeps training the promising ones and stops the rest, so most of the budget goes to good settings.",
        "steps": [
          "Objective: minimize `validation:wape`, read from the logs with a regex",
          "Ranges: learning rate 1e-4 to 1e-1 (logarithmic), batch size 128 to 2,048, hidden size 64 to 512, dropout 0 to 0.5",
          "Strategy Hyperband, maximum 30 epochs per job (`MaxResource`)",
          "Budget: at most 60 training jobs, 6 at a time",
          "`TrainingJobEarlyStoppingType` must be OFF: Hyperband stops jobs itself"
        ],
        "options": {"title": "Search strategies", "items": [
          ["Bayesian (default)", "Learns from finished jobs to choose the next values; benefits less from very high parallelism."],
          ["Hyperband", "For iterative training that reports a metric per epoch; stops weak configurations early."],
          ["Random", "Independent choices; runs the most jobs in parallel."],
          ["Grid", "Every combination of categorical values only."]
        ]},
        "code": {"title": "the tuning job", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\nsm.create_hyper_parameter_tuning_job(\n    HyperParameterTuningJobName=\"demand-hpo-2026-11\",\n    HyperParameterTuningJobConfig={\n        \"Strategy\": \"Hyperband\",\n        \"StrategyConfig\": {\"HyperbandStrategyConfig\": {\"MinResource\": 2, \"MaxResource\": 30}},\n        \"TrainingJobEarlyStoppingType\": \"OFF\",\n        \"HyperParameterTuningJobObjective\": {\"Type\": \"Minimize\", \"MetricName\": \"validation:wape\"},\n        \"ResourceLimits\": {\"MaxNumberOfTrainingJobs\": 60, \"MaxParallelTrainingJobs\": 6},\n        \"ParameterRanges\": {\n            \"ContinuousParameterRanges\": [\n                {\"Name\": \"learning-rate\", \"MinValue\": \"0.0001\", \"MaxValue\": \"0.1\",\n                 \"ScalingType\": \"Logarithmic\"},\n                {\"Name\": \"dropout\", \"MinValue\": \"0.0\", \"MaxValue\": \"0.5\", \"ScalingType\": \"Linear\"}],\n            \"IntegerParameterRanges\": [\n                {\"Name\": \"hidden-size\", \"MinValue\": \"64\", \"MaxValue\": \"512\", \"ScalingType\": \"Auto\"}],\n            \"CategoricalParameterRanges\": [\n                {\"Name\": \"batch-size\", \"Values\": [\"128\", \"512\", \"2048\"]}],\n        },\n    },\n    TrainingJobDefinition={\n        \"AlgorithmSpecification\": {\n            \"TrainingImage\": PYTORCH_IMAGE, \"TrainingInputMode\": \"FastFile\",\n            \"MetricDefinitions\": [{\"Name\": \"validation:wape\",\n                                   \"Regex\": \"val_wape=([0-9\\\\.]+)\"}]},\n        \"StaticHyperParameters\": {\"horizon\": \"56\", \"epochs\": \"30\",\n                                  \"sagemaker_program\": \"train.py\",\n                                  \"sagemaker_submit_directory\": SOURCE_TAR_S3},\n        \"RoleArn\": TRAINING_ROLE_ARN,\n        \"InputDataConfig\": TRAIN_AND_VALIDATION_CHANNELS,\n        \"OutputDataConfig\": {\"S3OutputPath\": \"s3://shop-ml/demand/hpo/\"},\n        \"ResourceConfig\": {\"InstanceType\": \"ml.g5.2xlarge\", \"InstanceCount\": 1,\n                           \"VolumeSizeInGB\": 100},\n        \"StoppingCondition\": {\"MaxRuntimeInSeconds\": 14400},\n    },\n)"},
        "fit": [
          "Several hyperparameters interact, and guessing them one by one is slow",
          "Hyperband suits a neural network that reports its metric every epoch"
        ],
        "instead": [
          "Only categorical choices to compare exhaustively: Grid",
          "XGBoost with no per-epoch metric worth using: Bayesian with early stopping AUTO"
        ]},
      {"id": "jobs", "label": "Training jobs", "sub": "6 in parallel", "shape": "cube", "tone": "d3", "at": [7, 1], "icon": "sagemaker-train",
        "info": "Each trial is an ordinary training job with its own hyperparameter values. Hyperband stops most of them after a few epochs; only the best configurations train for all 30.",
        "steps": [
          "The tuner launches up to 6 jobs at a time, 60 in total",
          "Each job prints `val_wape` every epoch",
          "Hyperband compares jobs at the same epoch and stops weak ones",
          "Stopped jobs are billed only for the epochs they ran"
        ],
        "code": {"title": "how the trials ended", "src": "import boto3\nfrom collections import Counter\n\nsm = boto3.client(\"sagemaker\")\n\njobs = sm.list_training_jobs_for_hyper_parameter_tuning_job(\n    HyperParameterTuningJobName=\"demand-hpo-2026-11\", MaxResults=100\n)[\"TrainingJobSummaries\"]\nprint(Counter(j[\"TrainingJobStatus\"] for j in jobs))\n# Counter({'Stopped': 47, 'Completed': 13})"}},
      {"id": "cw", "label": "CloudWatch", "sub": "logs + metrics", "shape": "disc", "tone": "d1", "at": [7, 5.5], "icon": "cloudwatch",
        "info": "The tuner reads each job's stdout and stderr, applies the metric regex and records the values. The same metrics appear in CloudWatch, so the team can plot the learning curves of all trials.",
        "steps": [
          "Each job's log stream goes to `/aws/sagemaker/TrainingJobs`",
          "The regex `val_wape=([0-9\\.]+)` turns log lines into metric values",
          "Up to 40 metrics can be defined; one is the objective",
          "Built-in algorithms define their metrics for you"
        ],
        "code": {"title": "a log line and the regex", "src": "import re\n\nline = \"epoch=4 val_wape=0.1830\"\nprint(re.search(r\"val_wape=([0-9\\.]+)\", line).group(1))   # 0.1830"}},
      {"id": "best", "label": "Best model", "sub": "WAPE 0.141", "shape": "cube", "tone": "accent", "at": [10.5, 3], "icon": "sagemaker-model",
        "info": "The tuning job reports the best training job and its hyperparameters. Its model artifact becomes the candidate for next week, and its settings become the new static values in the weekly job.",
        "steps": [
          "`BestTrainingJob` holds the winning values and the final metric",
          "Learning rate 0.0031, batch size 512, hidden size 256, dropout 0.2",
          "WAPE improved from 0.183 to 0.141",
          "The weekly job adopts these values"
        ],
        "code": {"title": "reading the winner", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\nbest = sm.describe_hyper_parameter_tuning_job(\n    HyperParameterTuningJobName=\"demand-hpo-2026-11\")[\"BestTrainingJob\"]\nprint(best[\"TunedHyperParameters\"])\nprint(best[\"FinalHyperParameterTuningJobObjectiveMetric\"][\"Value\"])   # 0.141"}},
      {"id": "parent", "label": "Last month's tuning", "sub": "warm start", "shape": "disc", "tone": "muted", "at": [3.5, -1], "icon": "sagemaker",
        "info": "Next month's tuning job does not start from scratch: a warm start loads this job's results. With new weeks of data, the type is TRANSFER_LEARNING; with the same data and image, IDENTICAL_DATA_AND_ALGORITHM.",
        "steps": [
          "Up to 5 parent jobs, all in a terminal state",
          "The objective metric must be the same",
          "The set of static plus tunable hyperparameters and their types must not change",
          "Warm start is not recursive: a parent's own parents are not used"
        ],
        "code": {"title": "warm start from this month's job", "src": "warm_start = {\n    \"ParentHyperParameterTuningJobs\": [\n        {\"HyperParameterTuningJobName\": \"demand-hpo-2026-11\"}],\n    \"WarmStartType\": \"TRANSFER_LEARNING\",   # new data since last time\n}\n# sm.create_hyper_parameter_tuning_job(..., WarmStartConfig=warm_start)"}}
    ],
    "flows": [
      {"id": "define", "kind": "request", "path": ["template", "tuner"]},
      {"id": "launch", "kind": "request", "path": ["tuner", "jobs"]},
      {"id": "metrics", "kind": "logs", "path": ["jobs", "cw"]},
      {"id": "objective", "kind": "retrieval", "path": ["cw", "tuner"]},
      {"id": "winner", "kind": "response", "path": ["jobs", "best"]},
      {"id": "warm", "kind": "retrieval", "path": ["parent", "tuner"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Settings chosen by hand",
        "caption": "The demand forecast trains well, but its learning rate, batch size and network size were picked by hand a year ago. A data scientist spent two weeks trying values one at a time and gave up. The team wants better accuracy with a fixed budget of about 60 GPU training runs, results within a day, and a way to build on the search next month.",
        "show": ["template", "best"],
        "focus": ["template"],
        "flows": [],
        "callout": {"node": "template", "side": "right", "title": "Requirements", "lines": ["Better accuracy", "At most ~60 training runs", "Results within a day", "Reuse the search later"]}
      },
      {
        "kind": "what",
        "title": "Automatic model tuning",
        "caption": "SageMaker AI automatic model tuning (AMT) runs many training jobs with different hyperparameter values and searches for the values that optimize one objective metric. You give it ranges, a strategy (Bayesian, Hyperband, random or grid), the metric and its regex for custom scripts, and resource limits: the total number of jobs and how many run in parallel.",
        "show": ["template", "tuner", "jobs", "best"],
        "focus": ["tuner"],
        "flows": ["define", "launch", "winner"],
        "callout": {"node": "tuner", "side": "bottom", "title": "You define", "lines": ["Ranges and scales", "Strategy", "Objective metric", "Max jobs, max parallel"]}
      },
      {
        "kind": "how",
        "title": "Hyperband on the forecast",
        "caption": "The tuner launches six jobs at a time. Each prints `val_wape` every epoch; the tuner reads it from the logs with the metric regex. Hyperband gives each configuration a few epochs, then keeps training only the best and stops the others, up to 30 epochs per job. Learning rate is searched on a logarithmic scale, because 0.001 and 0.01 differ as much as 0.01 and 0.1.",
        "show": "all",
        "focus": [],
        "flows": ["define", "launch", "metrics", "objective"],
        "notes": {"tuner": "Strategy Hyperband, TrainingJobEarlyStoppingType OFF, MaxResource 30 epochs.", "cw": "Regex val_wape=([0-9\\.]+) turns each log line into a metric value."}
      },
      {
        "kind": "action",
        "title": "60 trials, 13 finished",
        "caption": "In 9 hours the tuner runs 60 jobs: 47 are stopped after 2 to 8 epochs, 13 train for all 30. The best uses learning rate 0.0031, batch size 512, hidden size 256 and dropout 0.2, and reaches WAPE 0.141 against 0.183 before. Because most trials stopped early, the whole search used about as much GPU time as 18 full runs.",
        "show": "all",
        "focus": [],
        "flows": ["launch", "winner"],
        "notes": {"jobs": "47 stopped early by Hyperband, 13 completed all 30 epochs.", "best": "lr 0.0031, batch 512, hidden 256, dropout 0.2. WAPE 0.183 -> 0.141."}
      },
      {
        "kind": "features",
        "title": "Epochs, batch size and the budget",
        "caption": "An epoch is one pass over the training data; steps per epoch are the number of samples divided by the batch size. A larger batch means fewer, faster steps and more GPU memory, and often needs a higher learning rate. More epochs can improve accuracy until validation error stops falling, while every extra epoch costs money. Fewer tuned hyperparameters (up to 30 are allowed) converge faster. Warm start lets next month's search begin from this one.",
        "show": "all",
        "focus": ["tuner", "parent"],
        "flows": ["warm"],
        "notes": {"parent": "TRANSFER_LEARNING when the data has changed; IDENTICAL_DATA_AND_ALGORITHM otherwise. Up to 5 parents."},
        "cards": [
          {"title": "Epochs", "text": "More passes can help until validation stops improving; each costs time."},
          {"title": "Batch size", "text": "Bigger batches: fewer steps, more memory, often a higher learning rate."},
          {"title": "Learning rate", "text": "Search it on a logarithmic scale."},
          {"title": "Budget", "text": "MaxNumberOfTrainingJobs and MaxParallelTrainingJobs cap time and cost."}
        ]
      },
      {
        "kind": "when",
        "title": "Which strategy",
        "caption": "Use Hyperband for iterative training that reports a metric every epoch, such as neural networks, and large searches. Use Bayesian for expensive jobs where learning from each result pays off, with moderate parallelism; add early stopping AUTO to stop jobs that fall behind the median. Use random search to run the most jobs in parallel. Use grid search to try every combination of a few categorical values.",
        "show": "all",
        "focus": ["tuner"],
        "flows": [],
        "cards": [
          {"title": "Hyperband", "text": "Per-epoch metrics; stops weak trials itself; early stopping must be OFF."},
          {"title": "Bayesian", "text": "Default; learns from finished jobs; early stopping AUTO stops below-median trials."},
          {"title": "Random", "text": "Independent trials; the most parallelism."},
          {"title": "Grid", "text": "Categorical values only; tries every combination."}
        ]
      },
      {
        "kind": "recap",
        "title": "Tuning in one picture",
        "caption": "The forecast's training job becomes the template. The tuning job searches learning rate, batch size, hidden size and dropout with Hyperband, six jobs at a time, reading `val_wape` from the logs. Weak trials stop early, the best training job is reported with its values, and next month's search warm-starts from this one.",
        "show": "all",
        "focus": [],
        "flows": ["define", "launch", "metrics", "objective", "winner", "warm"]
      }
    ],
    "cheat": [
      ["What", "many training jobs, one objective"],
      ["Default", "Bayesian search"],
      ["Per epoch", "Hyperband, early stopping OFF"],
      ["Most parallel", "Random search"],
      ["Scale", "Logarithmic for learning rate"],
      ["Custom metric", "regex on stdout or stderr"],
      ["Reuse", "warm start, up to 5 parents"]
    ],
    "links": [
      {"to": "hpo-search", "kind": "needs", "why": "How Bayesian, random and Hyperband search differ, interactively."},
      {"to": "overfitting", "kind": "needs", "why": "Why validation error, not training error, is the objective."},
      {"to": "genai-cost", "kind": "vs", "why": "Cost trade-offs when the model is a foundation model."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-how-it-works.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-define-ranges.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-define-metrics-variables.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-early-stopping.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-warm-start.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-considerations.html",
      "https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_HyperbandStrategyConfig.html",
      "https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_HyperParameterTuningJobConfig.html"
    ]
  }
]);
