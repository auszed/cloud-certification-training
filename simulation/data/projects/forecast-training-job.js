addProjects([
  {
    "id": "forecast-training-job",
    "tag": "ML 08",
    "track": "ML",
    "domain": 2,
    "skills": ["2.2.2", "3.3.3", "4.2.6"],
    "area": "Training jobs",
    "title": "Demand forecast training job",
    "subtitle": "Train a PyTorch demand forecast the managed way: script mode on an AWS framework container, FastFile input, Spot capacity with checkpoints, and the right purchasing option for each kind of workload.",
    "level": "Intermediate",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Your script, AWS container"},
      {"label": "Scaling", "value": "Per job instances"},
      {"label": "You pay for", "value": "Billable seconds"},
      {"label": "You manage", "value": "Script, job settings"}
    ],
    "zones": [
      {"id": "job", "label": "TRAINING JOB", "from": [2.3, 2.3], "to": [4.7, 8.7], "tone": "d3", "labelAt": 1}
    ],
    "nodes": [
      {"id": "data", "label": "Sales history", "sub": "4,000 Parquet files", "shape": "stack", "tone": "d4", "at": [0, 3], "service": "columnar-formats", "icon": "s3-bucket",
        "here": "Three years of daily sales for 2,500 parts in 40 stores: 180 GB in 4,000 Parquet files. With File mode, every job first spent 25 minutes downloading all of it.",
        "steps": [
          "Partitioned by `store_id`, one file per store and month",
          "The training channel points at `s3://shop-ml/demand/train/`",
          "FastFile mode streams each file when the script opens it"
        ],
        "code": {"title": "what the script reads", "src": "import pandas as pd\n\nsales = pd.read_parquet(\"s3://shop-ml/demand/train/store_id=17/\")\nprint(sales[[\"date\", \"sku\", \"units\", \"price\", \"promo\"]].tail(3))"},
        "fit": [
          "Columnar files let the script read only the columns it needs"
        ],
        "instead": [
          "A few hundred MB in total: File mode is simplest"
        ]},
      {"id": "script", "label": "train.py", "sub": "script mode", "shape": "disc", "tone": "d3", "at": [3, -0.5], "icon": "sagemaker-notebook",
        "info": "In script mode you write only the training script; SageMaker runs it inside an AWS-managed PyTorch container. The script reads hyperparameters as command-line arguments, data from the channel directory and saves the model to the model directory.",
        "steps": [
          "Hyperparameters arrive as arguments, such as `--epochs 30 --batch-size 512`",
          "The `training` channel is mounted at `/opt/ml/input/data/training` (`SM_CHANNEL_TRAINING`)",
          "Checkpoints go to `/opt/ml/checkpoints`; on restart the script resumes from the latest one",
          "The final model is saved to `SM_MODEL_DIR`, which SageMaker uploads as `model.tar.gz`"
        ],
        "code": {"title": "the parts of train.py SageMaker cares about", "src": "import argparse, glob, os\nimport torch\n\np = argparse.ArgumentParser()\np.add_argument(\"--epochs\", type=int, default=30)\np.add_argument(\"--batch-size\", type=int, default=512)\np.add_argument(\"--learning-rate\", type=float, default=1e-3)\nargs = p.parse_args()\n\ndata_dir = os.environ[\"SM_CHANNEL_TRAINING\"]\nmodel_dir = os.environ[\"SM_MODEL_DIR\"]\nckpt_dir = \"/opt/ml/checkpoints\"\n\nmodel, opt, start = build_model(args), None, 0\nckpts = sorted(glob.glob(f\"{ckpt_dir}/epoch-*.pt\"))\nif ckpts:                                   # resumed after a Spot interruption\n    state = torch.load(ckpts[-1])\n    model.load_state_dict(state[\"model\"]); start = state[\"epoch\"] + 1\n\nfor epoch in range(start, args.epochs):\n    train_one_epoch(model, data_dir, args)\n    torch.save({\"model\": model.state_dict(), \"epoch\": epoch},\n               f\"{ckpt_dir}/epoch-{epoch:03d}.pt\")\n\ntorch.save(model.state_dict(), f\"{model_dir}/model.pt\")"},
        "fit": [
          "Your own model code without building or patching a container",
          "The same script runs on a laptop and in SageMaker"
        ],
        "instead": [
          "System libraries the framework container lacks: bring your own container",
          "A standard problem a built-in algorithm solves: no script at all"
        ]},
      {"id": "job", "label": "Training job", "sub": "PyTorch, FastFile", "shape": "cube", "tone": "d3", "at": [3.5, 3.5], "service": "training-input-modes", "icon": "sagemaker-train",
        "here": "The job launches a GPU instance with the PyTorch training image, streams the sales files in FastFile mode and runs `train.py`. It also sets the limits: maximum runtime, maximum wait for Spot capacity and where checkpoints go.",
        "steps": [
          "Training image: the AWS PyTorch container for your Region and version",
          "Compute: one `ml.g5.2xlarge`, 100 GB volume",
          "Input mode `FastFile`: training starts at once and files stream on demand",
          "`MaxRuntimeInSeconds` 4 hours; `MaxWaitTimeInSeconds` 8 hours (must be larger, for Spot)",
          "`CheckpointConfig` copies `/opt/ml/checkpoints` to S3"
        ],
        "options": {"title": "Input modes", "items": [
          ["File", "Downloads the whole channel before training starts. Simple; slow for large data."],
          ["FastFile", "Streams files on demand behind normal file paths; training starts right away."],
          ["Pipe", "Streams data sequentially; the script reads a stream, not files."]
        ]},
        "code": {"title": "script mode with ModelTrainer", "src": "from sagemaker.train import ModelTrainer\nfrom sagemaker.train.configs import Compute, SourceCode, InputData\nfrom sagemaker.core import image_uris\n\nimage = image_uris.retrieve(framework=\"pytorch\", region=REGION, version=PT_VERSION,\n                            py_version=PY_VERSION, instance_type=\"ml.g5.2xlarge\",\n                            image_scope=\"training\")\n\ntrainer = ModelTrainer(\n    training_image=image,\n    source_code=SourceCode(source_dir=\"src\", entry_script=\"train.py\"),\n    role=TRAINING_ROLE_ARN,\n    compute=Compute(instance_type=\"ml.g5.2xlarge\", instance_count=1,\n                    volume_size_in_gb=100),\n    hyperparameters={\"epochs\": \"30\", \"batch-size\": \"512\", \"learning-rate\": \"1e-3\"},\n)\ntrainer.train(input_data_config=[\n    InputData(channel_name=\"training\", data_source=\"s3://shop-ml/demand/train/\")\n])"},
        "fit": [
          "Managed instances that exist only while the job runs",
          "Every setting is recorded with the job, so runs are reproducible"
        ],
        "instead": [
          "Many quick experiments in a row: a warm pool keeps the instance between jobs (not with Spot)"
        ]},
      {"id": "spot", "label": "Spot capacity", "sub": "up to 90% off", "shape": "cube", "tone": "d2", "at": [3.5, 7.5], "service": "managed-spot-training", "icon": "ec2",
        "here": "The weekly retrain has no hard deadline, so it runs on spare EC2 capacity. If the instance is reclaimed, SageMaker waits for new capacity, restores the checkpoints and the script resumes from the last epoch.",
        "steps": [
          "`EnableManagedSpotTraining` = True",
          "`MaxWaitTimeInSeconds` (8 h) must be larger than `MaxRuntimeInSeconds` (4 h)",
          "On interruption, SageMaker restarts the job and copies checkpoints back from S3",
          "If no capacity appears before the maximum wait, the job stops; it does not switch to on-demand",
          "Savings = (1 - BillableTimeInSeconds / TrainingTimeInSeconds) x 100"
        ],
        "code": {"title": "the Spot settings on the job", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\nsm.create_training_job(\n    TrainingJobName=\"demand-2026-w48\",\n    AlgorithmSpecification={\"TrainingImage\": PYTORCH_IMAGE, \"TrainingInputMode\": \"FastFile\"},\n    HyperParameters={\"sagemaker_program\": \"train.py\",\n                     \"sagemaker_submit_directory\": SOURCE_TAR_S3, \"epochs\": \"30\"},\n    RoleArn=TRAINING_ROLE_ARN,\n    InputDataConfig=[{\"ChannelName\": \"training\", \"DataSource\": {\"S3DataSource\": {\n        \"S3DataType\": \"S3Prefix\", \"S3Uri\": \"s3://shop-ml/demand/train/\"}}}],\n    ResourceConfig={\"InstanceType\": \"ml.g5.2xlarge\", \"InstanceCount\": 1, \"VolumeSizeInGB\": 100},\n    OutputDataConfig={\"S3OutputPath\": \"s3://shop-ml/demand/models/\"},\n    EnableManagedSpotTraining=True,\n    StoppingCondition={\"MaxRuntimeInSeconds\": 14400, \"MaxWaitTimeInSeconds\": 28800},\n    CheckpointConfig={\"S3Uri\": \"s3://shop-ml/demand/checkpoints/\",\n                      \"LocalPath\": \"/opt/ml/checkpoints\"},\n)"},
        "fit": [
          "Jobs that can finish later than planned",
          "Scripts that checkpoint every epoch and resume cleanly"
        ],
        "instead": [
          "A forecast that must be ready by 06:00 for the buyers: on-demand",
          "Built-in algorithms without checkpointing are limited to a 3,600-second maximum wait"
        ]},
      {"id": "ckpt", "label": "Checkpoints", "sub": "S3", "shape": "stack", "tone": "muted", "at": [7.5, 6.5], "icon": "s3-bucket",
        "info": "SageMaker copies everything the script writes to `/opt/ml/checkpoints` into this S3 prefix during training, and back to the new instance after an interruption. Without checkpoints, an interrupted Spot job would start from epoch 0.",
        "steps": [
          "The script saves one file per epoch",
          "SageMaker syncs the local folder to `s3://shop-ml/demand/checkpoints/`",
          "After an interruption, the files are restored before the script starts again",
          "Old checkpoints can be cleaned up by an S3 lifecycle rule"
        ],
        "code": {"title": "how far did the interrupted job get?", "src": "import boto3\n\ns3 = boto3.client(\"s3\")\nkeys = s3.list_objects_v2(Bucket=\"shop-ml\", Prefix=\"demand/checkpoints/\")[\"Contents\"]\nprint(sorted(k[\"Key\"] for k in keys)[-1])   # demand/checkpoints/epoch-017.pt"}},
      {"id": "model", "label": "Model artifact", "sub": "model.tar.gz", "shape": "cube", "tone": "accent", "at": [8, 2], "icon": "sagemaker-model",
        "info": "When the script ends, SageMaker packs `SM_MODEL_DIR` into `model.tar.gz` in the output path. The job record shows training time and billable time, so the team can see what Spot saved.",
        "steps": [
          "Written to `s3://shop-ml/demand/models/<job-name>/output/model.tar.gz`",
          "`DescribeTrainingJob` returns `TrainingTimeInSeconds` and `BillableTimeInSeconds`",
          "The next steps register and deploy the model"
        ],
        "code": {"title": "what Spot saved this week", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\njob = sm.describe_training_job(TrainingJobName=\"demand-2026-w48\")\ntrain, billed = job[\"TrainingTimeInSeconds\"], job[\"BillableTimeInSeconds\"]\nprint(f\"saved {(1 - billed / train) * 100:.0f}%\")"}},
      {"id": "plan", "label": "Savings Plan", "sub": "for steady usage", "shape": "slab", "tone": "d1", "at": [11.5, 4], "service": "sagemaker-savings-plans", "icon": "savings-plans",
        "here": "Spot suits the weekly job, but the forecast endpoint and the team's notebooks run every hour of every day. A one-year SageMaker AI Savings Plan covers that steady usage at a lower price, whatever instance types they use.",
        "steps": [
          "Commit to an amount of SageMaker AI usage per hour, for 1 or 3 years",
          "It applies across instance families, sizes, components and Regions",
          "Cost Explorer recommends a commitment from past usage",
          "Spiky or occasional jobs stay on Spot or on-demand"
        ],
        "options": {"title": "Purchasing options", "items": [
          ["On-demand", "No commitment; pay per second. Deadlines, short or unpredictable work."],
          ["Managed Spot", "Up to 90% lower; can be interrupted. Checkpointed training with flexible timing."],
          ["SageMaker AI Savings Plan", "Lower price for a 1- or 3-year hourly commitment. Steady, always-on usage."]
        ]},
        "code": {"title": "asking Cost Explorer for a recommendation", "src": "import boto3\n\nce = boto3.client(\"ce\")\n\nrec = ce.get_savings_plans_purchase_recommendation(\n    SavingsPlansType=\"SAGEMAKER_SP\",\n    TermInYears=\"ONE_YEAR\",\n    PaymentOption=\"NO_UPFRONT\",\n    LookbackPeriodInDays=\"THIRTY_DAYS\",\n)\nprint(rec[\"SavingsPlansPurchaseRecommendation\"][\"SavingsPlansPurchaseRecommendationSummary\"])"},
        "fit": [
          "Usage that runs every hour, such as endpoints"
        ],
        "instead": [
          "Jobs that run a few hours a week: the commitment would be paid for idle hours"
        ]}
    ],
    "flows": [
      {"id": "code", "kind": "request", "path": ["script", "job"]},
      {"id": "stream", "kind": "ingest", "path": ["data", "job"]},
      {"id": "capacity", "kind": "private", "path": ["spot", "job"]},
      {"id": "save", "kind": "logs", "path": ["job", "ckpt"]},
      {"id": "output", "kind": "response", "path": ["job", "model"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Slow, expensive, all-or-nothing",
        "caption": "The buyers order parts from a weekly demand forecast, and the data scientists retrain it every Sunday on a GPU machine they manage themselves. Each run first downloads 180 GB, takes five hours on on-demand prices, and when the machine crashed last month the run started again from zero. They want to keep their PyTorch code, start faster, pay less and survive interruptions.",
        "show": ["data", "script", "model"],
        "focus": ["script"],
        "flows": [],
        "callout": {"node": "data", "side": "right", "title": "Requirements", "lines": ["Keep the PyTorch script", "No 25-minute download", "Cut the training bill", "Resume after interruptions"]}
      },
      {
        "kind": "what",
        "title": "Script mode training jobs",
        "caption": "A SageMaker training job runs your script inside an AWS framework container, here PyTorch, on instances that exist only for the job. Script mode means you bring the code, not the container. The job definition sets everything else: image, instance type and count, input channels and mode, hyperparameters, maximum runtime and where the model goes.",
        "show": ["data", "script", "job", "model"],
        "focus": ["job"],
        "flows": ["code", "stream", "output"],
        "notes": {"script": "Hyperparameters as arguments; data from SM_CHANNEL_TRAINING; model to SM_MODEL_DIR."}
      },
      {
        "kind": "how",
        "title": "Stream, checkpoint, resume",
        "caption": "FastFile mode lets training start immediately and streams each Parquet file when the script opens it. Managed Spot training runs the job on spare capacity; `MaxWaitTimeInSeconds` is set larger than `MaxRuntimeInSeconds`. The script saves a checkpoint every epoch to `/opt/ml/checkpoints`, which SageMaker copies to S3 and restores after an interruption. At the end, the model directory becomes `model.tar.gz`.",
        "show": "all",
        "focus": [],
        "flows": ["code", "stream", "capacity", "save", "output"]
      },
      {
        "kind": "action",
        "title": "Interrupted at epoch 17",
        "caption": "Sunday 02:00: the job starts in under five minutes instead of 30. At epoch 17 the Spot instance is reclaimed. SageMaker waits 40 minutes for capacity, restores `epoch-017.pt` and the script continues from epoch 18. The job finishes at 05:10. `TrainingTimeInSeconds` is 11,200 and `BillableTimeInSeconds` 3,900, a 65% saving on top of the shorter run.",
        "show": "all",
        "focus": [],
        "flows": ["capacity", "save", "output"],
        "notes": {"ckpt": "epoch-017.pt restored after the interruption; the script resumed at epoch 18.", "model": "Training 11,200 s, billable 3,900 s: (1 - 3900/11200) x 100 = 65% saved."},
        "callout": {"node": "model", "side": "right", "title": "This week's bill", "lines": ["Training: 11,200 s", "Billable: 3,900 s", "Saved: 65%"]}
      },
      {
        "kind": "features",
        "title": "More job settings that matter",
        "caption": "Warm pools keep the instance alive after a job (`KeepAlivePeriodInSeconds`, up to 3,600 seconds), so the next similar job starts in seconds; they cannot be used with Spot. A larger volume holds File-mode data and local checkpoints. Pipe mode streams sequentially for scripts that read a stream. Built-in algorithms without checkpointing can wait at most 3,600 seconds for Spot capacity.",
        "show": "all",
        "focus": ["job", "spot"],
        "flows": ["capacity"],
        "cards": [
          {"title": "Warm pools", "text": "Reuse the instance for up to an hour between similar jobs. Not with Spot."},
          {"title": "Input modes", "text": "File downloads first; FastFile streams by path; Pipe streams in order."},
          {"title": "Stopping condition", "text": "MaxRuntimeInSeconds caps the job; with Spot, MaxWaitTimeInSeconds must be larger."},
          {"title": "Checkpoints", "text": "Local /opt/ml/checkpoints synced to S3; needed for long Spot jobs."}
        ]
      },
      {
        "kind": "when",
        "title": "Which purchasing option",
        "caption": "Use Spot for training that can finish later and checkpoints, such as this weekly retrain. Use on-demand when a deadline cannot slip or the job is too short to bother. Use a SageMaker AI Savings Plan for usage that runs every hour, such as the forecast endpoint and notebooks, with a 1- or 3-year commitment.",
        "show": "all",
        "focus": ["spot", "plan"],
        "flows": [],
        "cards": [
          {"title": "Managed Spot", "text": "Up to 90% off; interruptions; checkpoints; can't use warm pools."},
          {"title": "On-demand", "text": "No commitment; predictable start; for deadlines and short jobs."},
          {"title": "SageMaker AI Savings Plan", "text": "1 or 3 years of hourly commitment for steady usage like endpoints."},
          {"title": "Warm pools", "text": "Faster iteration on on-demand instances, billed while kept alive."}
        ]
      },
      {
        "kind": "recap",
        "title": "The training job in one picture",
        "caption": "`train.py` runs in script mode on the AWS PyTorch container. The job streams the sales history in FastFile mode, runs on managed Spot capacity with a maximum wait above the maximum runtime, and checkpoints every epoch to S3 so interruptions only cost time. The model lands in S3 as `model.tar.gz`, while steady always-on usage is covered by a Savings Plan.",
        "show": "all",
        "focus": [],
        "flows": ["code", "stream", "capacity", "save", "output"]
      }
    ],
    "cheat": [
      ["Script mode", "your script, AWS framework image"],
      ["Inputs", "SM_CHANNEL_*, hyperparameters as args"],
      ["Output", "SM_MODEL_DIR -> model.tar.gz"],
      ["Big data", "FastFile: start now, stream files"],
      ["Spot", "MaxWait > MaxRuntime, checkpoint"],
      ["Warm pool", "up to 3,600 s, not with Spot"],
      ["Steady use", "SageMaker AI Savings Plan"]
    ],
    "links": [
      {"to": "hpo-search", "kind": "next", "why": "Tuning the learning rate and batch size with many jobs."},
      {"to": "overfitting", "kind": "needs", "why": "Reading train and validation loss across epochs."},
      {"to": "genai-cost", "kind": "vs", "why": "How cost levers differ for generative AI workloads."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/pytorch.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/model-train-storage.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/model-checkpoints.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/train-warm-pools.html",
      "https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html"
    ]
  }
]);
