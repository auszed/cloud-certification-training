addProjects([
  {
    "id": "experiments-registry",
    "tag": "ML 11",
    "track": "ML",
    "domain": 3,
    "skills": ["2.3.1", "3.3.6"],
    "area": "MLOps",
    "title": "Experiments to registry",
    "subtitle": "Answer the auditor's question \"which data and code built this model?\": every run tracked in a SageMaker AI MLflow App, models synced into SageMaker Model Registry, lifecycle aliases, approvals and an event that starts deployment.",
    "level": "Intermediate",
    "minutes": 11,
    "chips": [
      {"label": "Service model", "value": "Managed MLflow + registry"},
      {"label": "Scaling", "value": "Serverless app"},
      {"label": "You pay for", "value": "Artifact storage, jobs"},
      {"label": "You manage", "value": "What each run logs"}
    ],
    "zones": [
      {"id": "track", "label": "TRACKING", "from": [2.3, -0.4], "to": [4.7, 6.4], "tone": "d1", "labelAt": 0}
    ],
    "nodes": [
      {"id": "team", "label": "Data scientists", "sub": "Studio notebooks", "shape": "users", "tone": "d4", "at": [0, 3], "icon": "sagemaker-notebook",
        "info": "Four people try features and settings for the fraud model every week. Before, results lived in notebooks and spreadsheets, and nobody could rebuild last March's model exactly.",
        "steps": [
          "Each experiment runs as a training job from a notebook or a pipeline",
          "Code lives in Git; every run records the commit it used",
          "Runs are compared in the MLflow UI, not in spreadsheets"
        ],
        "code": {"title": "starting a tracked run", "src": "import mlflow\n\nmlflow.set_tracking_uri(MLFLOW_APP_ARN)   # pip install sagemaker-mlflow\nmlflow.set_experiment(\"fraud-model\")"}},
      {"id": "data", "label": "Training data", "sub": "S3, versioned", "shape": "stack", "tone": "muted", "at": [0, 7], "icon": "s3-bucket",
        "info": "The bucket has S3 Versioning turned on, so a run can record the exact version ID of each file it trained on. Overwriting the file later does not change what that run used.",
        "steps": [
          "S3 Versioning keeps every version of `fraud/train/data.csv`",
          "The run logs the object's version ID as a parameter",
          "Rebuilding a model reads that version, not the latest file"
        ],
        "code": {"title": "recording the exact data version", "src": "import boto3\n\ns3 = boto3.client(\"s3\")\n\nhead = s3.head_object(Bucket=\"shop-ml\", Key=\"fraud/train/data.csv\")\ndata_version = head[\"VersionId\"]   # logged with the run"}},
      {"id": "jobs", "label": "Training runs", "sub": "log everything", "shape": "cube", "tone": "d3", "at": [3.5, 1], "icon": "sagemaker-train",
        "info": "Each training job logs what is needed to repeat it: code commit, data version, container image, random seed and hyperparameters, plus metrics and the model itself.",
        "steps": [
          "Parameters: hyperparameters, seed, Git commit, S3 version ID, image URI",
          "Metrics: PR-AUC, recall at the chosen threshold, training time",
          "Artifacts: the model, the feature list, the precision-recall plot",
          "Tags: who ran it and why"
        ],
        "code": {"title": "what a reproducible run logs", "src": "import mlflow, mlflow.xgboost\n\nwith mlflow.start_run(run_name=\"depth8-weight249\") as run:\n    mlflow.log_params({**hyperparameters,\n                       \"seed\": 7,\n                       \"git_commit\": GIT_COMMIT,\n                       \"data_version\": data_version,\n                       \"image\": XGB_IMAGE_URI})\n    booster = train(hyperparameters, seed=7)\n    mlflow.log_metrics({\"pr_auc\": 0.71, \"recall_at_0_83\": 0.78})\n    mlflow.log_figure(pr_curve_fig, \"pr_curve.png\")\n    mlflow.xgboost.log_model(booster, name=\"model\")"},
        "fit": [
          "Anyone can rerun an experiment from its logged parameters"
        ],
        "instead": [
          "Prompt and FM experiments for GenAI: Bedrock Prompt Management versions and Bedrock Evaluations"
        ]},
      {"id": "mlflow", "label": "MLflow App", "sub": "experiments + runs", "shape": "disc", "tone": "d1", "at": [3.5, 5], "service": "mlflow", "icon": "sagemaker",
        "here": "A SageMaker AI MLflow App stores every run, and the team compares runs side by side in the MLflow UI. Automatic model registration is turned on, so registering a model in MLflow also creates the version in SageMaker Model Registry.",
        "steps": [
          "Turn on Model Registry sync with `ModelRegistrationMode` = `AutoModelRegistrationEnabled`",
          "Compare runs: sort by PR-AUC, filter by data version",
          "Register the best run's model with `mlflow.register_model()`",
          "SageMaker creates a model package group and a new version"
        ],
        "code": {"title": "turn on sync, then find the best run", "src": "import boto3, mlflow\n\nboto3.client(\"sagemaker\").update_mlflow_app(\n    Arn=MLFLOW_APP_ARN,\n    ModelRegistrationMode=\"AutoModelRegistrationEnabled\",\n)\n\nbest = mlflow.search_runs(\n    experiment_names=[\"fraud-model\"],\n    filter_string=f\"params.data_version = '{data_version}'\",\n    order_by=[\"metrics.pr_auc DESC\"], max_results=1,\n).iloc[0]\nprint(best[\"run_id\"], best[\"metrics.pr_auc\"])"},
        "fit": [
          "One place for every experiment, with no server to run",
          "Registration flows straight into the registry used for deployment"
        ],
        "instead": [
          "Endpoint health alarms such as latency and errors: CloudWatch"
        ]},
      {"id": "registry", "label": "Model Registry", "sub": "versions + approval", "shape": "cube", "tone": "accent", "at": [7.5, 3], "service": "model-registry", "icon": "sagemaker-model",
        "here": "Each registered model becomes a numbered version in a model package group, with its metrics as a model card, its approval status and its lifecycle stage. The MLflow alias `sagemakerlifecycle-staging-pending` sets the stage; the risk team's approval sets the status to Approved.",
        "steps": [
          "`mlflow.register_model()` creates version 14 of the group",
          "The version starts as PendingManualApproval",
          "Alias `sagemakerlifecycle-staging-pending`, later `sagemakerlifecycle-production-active`",
          "IAM condition keys can stop data scientists from setting the production stage",
          "The risk team approves version 14 with a description"
        ],
        "code": {"title": "register, stage, approve", "src": "import boto3, mlflow\nfrom mlflow import MlflowClient\n\nmv = mlflow.register_model(f\"runs:/{best['run_id']}/model\", \"fraud-xgb\")\nMlflowClient().set_registered_model_alias(\n    \"fraud-xgb\", \"sagemakerlifecycle-staging-pending\", mv.version)\n\n# Later, by the risk team:\nboto3.client(\"sagemaker\").update_model_package(\n    ModelPackageArn=PACKAGE_ARN,\n    ModelApprovalStatus=\"Approved\",\n    ApprovalDescription=\"PR-AUC 0.71, reviewed 2026-11-28\",\n)"},
        "fit": [
          "Auditable history of every version, who approved it and when",
          "Only Approved versions reach production"
        ],
        "instead": [
          "Only comparing experiments, never deploying: MLflow tracking alone"
        ]},
      {"id": "eb", "label": "On approval", "sub": "EventBridge rule", "shape": "slab", "tone": "d2", "at": [11, 1], "service": "eventbridge", "icon": "eventbridge-rule",
        "here": "Approving a version emits a `SageMaker Model Package State Change` event. A rule matches Approved versions of the fraud group and starts the deployment pipeline, so approval is the only manual step.",
        "steps": [
          "The event has `source` = `aws.sagemaker` and the group, version and approval status",
          "The rule matches `ModelApprovalStatus` = `Approved` for this group",
          "The target starts the deployment pipeline",
          "Rejecting the current version can trigger a redeploy of the last approved one"
        ],
        "code": {"title": "the approval rule", "src": "import json, boto3\n\nboto3.client(\"events\").put_rule(\n    Name=\"fraud-model-approved\",\n    EventPattern=json.dumps({\n        \"source\": [\"aws.sagemaker\"],\n        \"detail-type\": [\"SageMaker Model Package State Change\"],\n        \"detail\": {\"ModelPackageGroupName\": [FRAUD_GROUP],\n                   \"ModelApprovalStatus\": [\"Approved\"]},\n    }),\n)"}},
      {"id": "audit", "label": "Auditor", "sub": "March question", "shape": "users", "tone": "d4", "at": [11, 5.5],
        "info": "The auditor asks which model scored a disputed order in March and how it was built. The registry names the version that was approved then; its MLflow run lists the commit, data version, image and seed.",
        "steps": [
          "Find the version approved before the disputed date",
          "Open its MLflow run through the run ID recorded on the version",
          "Read the commit, data version ID, image and seed",
          "Rebuild the model from those values if needed"
        ],
        "code": {"title": "which version was live in March?", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\nversions = sm.list_model_packages(ModelPackageGroupName=FRAUD_GROUP,\n                                  SortBy=\"CreationTime\", SortOrder=\"Descending\")\nfor v in versions[\"ModelPackageSummaryList\"]:\n    print(v[\"ModelPackageVersion\"], v[\"ModelApprovalStatus\"], v[\"CreationTime\"])"}}
    ],
    "flows": [
      {"id": "run", "kind": "request", "path": ["team", "jobs"]},
      {"id": "read", "kind": "ingest", "path": ["data", "jobs"]},
      {"id": "log", "kind": "logs", "path": ["jobs", "mlflow"]},
      {"id": "register", "kind": "private", "path": ["mlflow", "registry"]},
      {"id": "approve", "kind": "request", "path": ["registry", "eb"]},
      {"id": "audit", "kind": "retrieval", "path": ["audit", "registry"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Which model scored this order?",
        "caption": "A customer disputes a fraud flag from last March, and an auditor asks which model made that decision, what data and code built it, and who approved it. The team cannot say: results lived in notebooks, the training file has been overwritten twice, and models were deployed by hand. They need every experiment repeatable and every production model traceable.",
        "show": ["team", "audit"],
        "focus": ["audit"],
        "flows": [],
        "callout": {"node": "team", "side": "right", "title": "Requirements", "lines": ["Repeat any experiment", "Trace a model to data + code", "Record who approved it", "Deploy only approved models"]}
      },
      {
        "kind": "what",
        "title": "Track runs, register versions",
        "caption": "Experiment tracking records each run's parameters, metrics and artifacts; MLflow on SageMaker AI does this as a managed MLflow App. SageMaker Model Registry keeps numbered model versions in model package groups, each with an approval status (PendingManualApproval, Approved, Rejected) and a lifecycle stage. With automatic registration on, registering a model in MLflow creates the registry version.",
        "show": ["team", "jobs", "mlflow", "registry"],
        "focus": ["mlflow", "registry"],
        "flows": ["run", "log", "register"],
        "callout": {"node": "registry", "side": "right", "title": "Each version has", "lines": ["A number in its group", "Metrics as a model card", "Approval status", "Lifecycle stage"]}
      },
      {
        "kind": "how",
        "title": "Log what repeats a run",
        "caption": "Each training run logs hyperparameters, the random seed, the Git commit, the S3 version ID of its data and the container image, then its metrics and model. The team compares runs in MLflow and registers the best with `mlflow.register_model()`. The registry version starts as PendingManualApproval; the alias `sagemakerlifecycle-staging-pending` marks it for staging.",
        "show": "all",
        "focus": [],
        "flows": ["run", "read", "log", "register"],
        "notes": {"jobs": "Seed, commit, data version ID and image URI make the run repeatable.", "data": "S3 Versioning: the logged version ID always points at the same bytes."}
      },
      {
        "kind": "action",
        "title": "Version 14 goes live",
        "caption": "This week's best run reaches PR-AUC 0.71 and is registered as version 14. The risk team reviews its MLflow run and approves it. The approval emits a model package state change event; the rule matches Approved for the fraud group and starts the deployment pipeline. When the auditor's March question comes, the registry shows version 9 was approved then, and its run lists commit `a41f9c2`, the data version ID and seed 7.",
        "show": "all",
        "focus": [],
        "flows": ["register", "approve", "audit"],
        "notes": {"eb": "Matched: aws.sagemaker, Model Package State Change, fraud group, Approved.", "audit": "March: version 9. Run: commit a41f9c2, data version 3HL4kqtJ..., seed 7."},
        "callout": {"node": "registry", "side": "right", "title": "fraud-xgb", "lines": ["v14: Approved today", "v13: Rejected", "v9: live in March"]}
      },
      {
        "kind": "features",
        "title": "Guardrails on the lifecycle",
        "caption": "Lifecycle aliases follow a naming convention, such as `sagemakerlifecycle-production-active`. IAM condition keys on the stage and status let you deny production promotions to data scientists while allowing staging. Metrics logged before registration appear as a model card on the version. An approval event can start CI/CD, and rejecting the current version can redeploy the latest approved one.",
        "show": "all",
        "focus": ["registry", "eb"],
        "flows": ["approve"],
        "cards": [
          {"title": "Aliases", "text": "sagemakerlifecycle-<stage>-<status>: staging or production, pending or active."},
          {"title": "IAM condition keys", "text": "Allow staging/pending, deny production to some roles."},
          {"title": "Model card", "text": "Evaluation metrics logged before registration travel with the version."},
          {"title": "Events", "text": "Model Package State Change events start deployment pipelines."}
        ]
      },
      {
        "kind": "when",
        "title": "Which tool keeps which history",
        "caption": "Use MLflow tracking for experiments: every run, compared side by side. Use SageMaker Model Registry for versions that may be deployed, with approvals and an audit trail. For generative AI work, version prompts with Amazon Bedrock Prompt Management and compare models or prompts with Amazon Bedrock Evaluations. Use S3 Versioning so that a data reference stays valid.",
        "show": "all",
        "focus": ["mlflow", "registry"],
        "flows": [],
        "cards": [
          {"title": "MLflow App", "text": "Runs, parameters, metrics, artifacts; managed by SageMaker AI."},
          {"title": "Model Registry", "text": "Deployable versions, approval status, lifecycle stage, events."},
          {"title": "Bedrock Prompt Management", "text": "Versioned prompts for reproducible GenAI experiments."},
          {"title": "Bedrock Evaluations", "text": "Repeatable comparisons of models, prompts and RAG setups."}
        ]
      },
      {
        "kind": "recap",
        "title": "From experiment to audit",
        "caption": "Training runs read versioned data and log their seed, commit, data version, image, metrics and model to a SageMaker AI MLflow App. The best run is registered, which creates a Model Registry version through automatic registration. The risk team approves it, the approval event starts deployment, and any later question about a model is answered from the registry and its run.",
        "show": "all",
        "focus": [],
        "flows": ["run", "read", "log", "register", "approve", "audit"]
      }
    ],
    "cheat": [
      ["Track", "SageMaker AI MLflow App"],
      ["Repeat", "seed, commit, data version, image"],
      ["Register", "mlflow.register_model()"],
      ["Sync", "AutoModelRegistrationEnabled"],
      ["Approve", "Pending -> Approved / Rejected"],
      ["Stage", "sagemakerlifecycle-* aliases"],
      ["Deploy", "Model Package State Change event"]
    ],
    "links": [
      {"to": "least-privilege", "kind": "next", "why": "Who may approve or promote a model version."},
      {"to": "deploy-guardrails", "kind": "next", "why": "Rolling out the approved version safely."},
      {"to": "drift-detection", "kind": "next", "why": "Watching the live version and deciding when to retrain."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow-track-experiments.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow-track-experiments-model-registration.html",
      "https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateMlflowApp.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-version.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-approve.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/automating-sagemaker-with-eventbridge.html"
    ]
  }
]);
