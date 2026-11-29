addProjects([
  {
    "id": "distributed-training",
    "tag": "ML 10",
    "track": "ML",
    "domain": 3,
    "skills": ["2.2.4", "3.2.10"],
    "area": "GPU training",
    "title": "Distributed image training",
    "subtitle": "Cut a three-day image training run to one night: data-parallel training on 16 GPUs with the SMDDP library, FSx for Lustre to keep the GPUs fed, reserved GPU capacity and the metrics that show where the bottleneck is.",
    "level": "Advanced",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Managed GPU cluster"},
      {"label": "Scaling", "value": "Add instances, GPUs"},
      {"label": "You pay for", "value": "GPU instance hours"},
      {"label": "You manage", "value": "Script, batch, data path"}
    ],
    "zones": [
      {"id": "vpc", "label": "VPC, ONE AZ", "from": [2.3, 1.6], "to": [8.4, 4.4], "tone": "d1", "labelAt": 0}
    ],
    "nodes": [
      {"id": "s3", "label": "Product photos", "sub": "1.2M images, S3", "shape": "stack", "tone": "d4", "at": [0, 3], "icon": "s3-bucket",
        "info": "1.2 million labeled photos of parts, 900 GB, used to train the model that sorts new supplier photos into 400 categories. The data stays in S3; FSx for Lustre serves it to the cluster.",
        "steps": [
          "One folder per category, JPEG files of about 750 KB",
          "Every epoch reads all 1.2 million files",
          "Linked to the file system through a data repository association"
        ],
        "code": {"title": "the dataset layout", "src": "s3://shop-ml/catalog-images/train/\n    brake-calipers/000001.jpg\n    brake-calipers/000002.jpg\n    ...\n    wheels-29in/381944.jpg\n# 400 folders, 1.2M files, ~900 GB"}},
      {"id": "fsx", "label": "FSx for Lustre", "sub": "linked to S3", "shape": "cube", "tone": "d4", "at": [3.5, 3], "service": "fsx-lustre", "icon": "fsx-lustre",
        "here": "A Lustre file system linked to the S3 prefix serves the photos as files with high throughput and low latency. With S3 alone, the GPUs waited for data most of the time; AWS recommends FSx for Lustre over S3 for SMDDP training.",
        "steps": [
          "A data repository association links `/fsx/catalog-images` to `s3://shop-ml/catalog-images/`",
          "The file system lives in one Availability Zone; the training job uses a subnet in that zone",
          "The job mounts it read-only through a `FileSystemDataSource`",
          "Every epoch after the first reads from the file system, not from S3"
        ],
        "code": {"title": "the file system as a training channel", "src": "input_config = [{\n    \"ChannelName\": \"training\",\n    \"DataSource\": {\"FileSystemDataSource\": {\n        \"FileSystemId\": \"fs-0abc1234def567890\",\n        \"FileSystemType\": \"FSxLustre\",\n        \"DirectoryPath\": \"/fsx/catalog-images/train\",\n        \"FileSystemAccessMode\": \"ro\",\n    }},\n}]\nvpc_config = {\"Subnets\": [SUBNET_IN_FSX_AZ],\n              \"SecurityGroupIds\": [TRAINING_SG]}"},
        "fit": [
          "Many GPUs reading the same large dataset again every epoch",
          "Data loading was the bottleneck, not the GPUs"
        ],
        "instead": [
          "A smaller dataset or one pass: S3 with FastFile mode, no VPC needed"
        ]},
      {"id": "cluster", "label": "Training cluster", "sub": "2 x ml.p4d.24xlarge", "shape": "cube", "tone": "d3", "at": [7, 3], "service": "distributed-training", "icon": "sagemaker-train",
        "here": "Two `ml.p4d.24xlarge` instances, 8 GPUs each, train one copy of the model per GPU. Each GPU processes its own slice of every batch; the SMDDP library averages the gradients across all 16 with an AllReduce optimized for AWS networking, then every copy applies the same update.",
        "steps": [
          "The script initializes PyTorch distributed with `backend=\"smddp\"` and wraps the model in DDP",
          "Each GPU gets a different shard of the data through a `DistributedSampler`",
          "Global batch = 16 replicas x 128 images = 2,048",
          "A larger global batch usually needs a higher learning rate with a warmup",
          "The security group allows all traffic between the instances (needed for EFA)"
        ],
        "options": {"title": "Ways to split the work", "items": [
          ["Data parallel", "The model fits on one GPU; each GPU trains on different data. This project."],
          ["Model parallel or sharded (FSDP)", "The model is too large for one GPU's memory; parameters are split across GPUs."],
          ["Heterogeneous cluster", "Add CPU instances for heavy preprocessing when GPUs wait on the CPU."]
        ]},
        "code": {"title": "script change and launch", "src": "# train.py: the distributed parts\nimport torch.distributed as dist\nimport smdistributed.dataparallel.torch.torch_smddp\nfrom torch.nn.parallel import DistributedDataParallel as DDP\n\ndist.init_process_group(backend=\"smddp\")\nlocal_rank = int(os.environ[\"LOCAL_RANK\"])\nmodel = DDP(build_model().cuda(local_rank), device_ids=[local_rank])\nsampler = torch.utils.data.distributed.DistributedSampler(dataset)\n\n# launch.py\nfrom sagemaker.train import ModelTrainer\nfrom sagemaker.train.configs import Compute, SourceCode\n\ntrainer = ModelTrainer(\n    training_image=PYTORCH_GPU_IMAGE,\n    source_code=SourceCode(source_dir=\"src\", entry_script=\"train.py\"),\n    role=TRAINING_ROLE_ARN,\n    compute=Compute(instance_type=\"ml.p4d.24xlarge\", instance_count=2),\n    distribution={\"pytorchddp\": {\"enabled\": True}},   # mpirun, SMDDP AllReduce\n    hyperparameters={\"per-gpu-batch\": \"128\", \"learning-rate\": \"0.8\", \"warmup-epochs\": \"5\"},\n)"},
        "fit": [
          "The model fits on one GPU, but one GPU takes three days",
          "SMDDP gives near-linear scaling on supported instances such as ml.p4d.24xlarge"
        ],
        "instead": [
          "Tabular models that train in minutes on CPUs: one instance is cheaper",
          "Communication overhead outweighs the gain for small models and datasets"
        ]},
      {"id": "plan", "label": "Training plan", "sub": "reserved GPUs", "shape": "slab", "tone": "d2", "at": [7, -0.8], "icon": "sagemaker",
        "info": "p4d instances are in high demand, and twice the job waited hours for capacity. A SageMaker training plan reserves a block of GPU instances (type, quantity and Availability Zone) for the dates the team needs.",
        "steps": [
          "Search offerings for 2 x `ml.p4d.24xlarge` for the night runs",
          "Reserve the capacity block in the file system's Availability Zone",
          "Training jobs that name the plan run on the reserved instances",
          "Plans can also reserve capacity for HyperPod clusters and inference endpoints"
        ],
        "code": {"title": "finding a capacity block", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\noffers = sm.search_training_plan_offerings(\n    InstanceType=\"ml.p4d.24xlarge\",\n    InstanceCount=2,\n    DurationHours=72,\n    TargetResources=[\"training-job\"],\n)\nfor o in offers[\"TrainingPlanOfferings\"][:3]:\n    print(o[\"TrainingPlanOfferingId\"], o.get(\"UpfrontFee\"), o.get(\"CurrencyCode\"))"}},
      {"id": "cw", "label": "CloudWatch", "sub": "GPU utilization", "shape": "disc", "tone": "d1", "at": [7, 7], "icon": "cloudwatch",
        "info": "Training jobs publish `GPUUtilization`, `GPUMemoryUtilization` and `CPUUtilization` per instance. These numbers showed the real problem: before FSx, GPUs sat at 35% while the job waited for images.",
        "steps": [
          "Instance metrics are under `/aws/sagemaker/TrainingJobs`",
          "GPU values add up across GPUs: with 8 GPUs the range is 0 to 800%",
          "Low GPU and high CPU utilization: preprocessing is the bottleneck (more data loader workers, or a heterogeneous cluster)",
          "Low GPU and low CPU: data loading is the bottleneck (FSx for Lustre)",
          "High GPU memory: the per-GPU batch is near the limit"
        ],
        "code": {"title": "GPU utilization of one host", "src": "import boto3, datetime as dt\n\ncw = boto3.client(\"cloudwatch\")\n\nstats = cw.get_metric_statistics(\n    Namespace=\"/aws/sagemaker/TrainingJobs\",\n    MetricName=\"GPUUtilization\",\n    Dimensions=[{\"Name\": \"Host\", \"Value\": \"catalog-ddp-2026-11-28/algo-1\"}],\n    StartTime=dt.datetime.utcnow() - dt.timedelta(hours=2),\n    EndTime=dt.datetime.utcnow(), Period=300, Statistics=[\"Average\"],\n)\nprint([round(p[\"Average\"] / 8) for p in stats[\"Datapoints\"]])   # per GPU"}},
      {"id": "model", "label": "Model artifact", "sub": "rank 0 saves", "shape": "cube", "tone": "accent", "at": [10.5, 3], "icon": "sagemaker-model",
        "info": "All 16 copies end with identical weights, so only one process (rank 0) saves the model to the model directory, which becomes `model.tar.gz` in S3.",
        "steps": [
          "Rank 0 writes the weights to `SM_MODEL_DIR`",
          "Checkpoints are also written by rank 0 only",
          "Training took 7.5 hours instead of 3 days"
        ],
        "code": {"title": "save once, not 16 times", "src": "if dist.get_rank() == 0:\n    torch.save(model.module.state_dict(), f\"{os.environ['SM_MODEL_DIR']}/model.pt\")\ndist.barrier()"}}
    ],
    "flows": [
      {"id": "link", "kind": "ingest", "path": ["s3", "fsx"]},
      {"id": "read", "kind": "ingest", "path": ["fsx", "cluster"]},
      {"id": "reserve", "kind": "private", "path": ["plan", "cluster"]},
      {"id": "metrics", "kind": "logs", "path": ["cluster", "cw"]},
      {"id": "save", "kind": "response", "path": ["cluster", "model"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Three days on one GPU",
        "caption": "The shop's catalog model sorts supplier photos into 400 part categories. Retraining it on 1.2 million images takes three days on one GPU, so new categories wait a week. The team wants a run to finish overnight, without rewriting the model, and without paying for GPUs that sit idle.",
        "show": ["s3", "model"],
        "focus": ["s3"],
        "flows": [],
        "callout": {"node": "s3", "side": "right", "title": "Requirements", "lines": ["Train overnight, not in 3 days", "Keep the PyTorch model", "Keep the GPUs busy", "Reliable access to GPUs"]}
      },
      {
        "kind": "what",
        "title": "Data-parallel training",
        "caption": "In data parallelism, every GPU holds a full copy of the model and trains on a different slice of each batch. After the backward pass, the gradients are averaged across all GPUs (AllReduce) so every copy stays identical. The SageMaker AI distributed data parallelism (SMDDP) library provides AllReduce and AllGather optimized for AWS networking and instance topology. Global batch size = replicas x per-replica batch.",
        "show": ["s3", "fsx", "cluster", "model"],
        "focus": ["cluster"],
        "flows": ["read", "save"],
        "callout": {"node": "cluster", "side": "bottom", "title": "16 GPUs, one model", "lines": ["Each GPU: different data", "AllReduce averages gradients", "Global batch 16 x 128"]}
      },
      {
        "kind": "how",
        "title": "Feed the GPUs, then scale",
        "caption": "The script adds three things: `init_process_group(backend=\"smddp\")`, a DDP wrapper and a distributed sampler. The job runs on two `ml.p4d.24xlarge` instances with the `pytorchddp` launcher. The photos come from FSx for Lustre linked to S3, mounted read-only in the job's VPC subnet. A training plan reserves the GPU instances, and CloudWatch shows GPU and CPU utilization per host.",
        "show": "all",
        "focus": [],
        "flows": ["link", "read", "reserve", "metrics", "save"],
        "notes": {"fsx": "Data repository association to S3; same Availability Zone as the training subnet.", "plan": "Reserved: 2 x ml.p4d.24xlarge for the night runs."}
      },
      {
        "kind": "action",
        "title": "From 35% to 92% GPU busy",
        "caption": "The first distributed run read from S3, and CloudWatch showed GPUs at 35% with low CPU: the job was waiting for data. After switching the channel to FSx for Lustre, GPU utilization rose to 92%. With the global batch at 2,048, the learning rate scaled up and 5 warmup epochs, accuracy matched the single-GPU model. The run finished in 7.5 hours.",
        "show": "all",
        "focus": [],
        "flows": ["read", "metrics", "save"],
        "notes": {"cw": "Run 1 (S3): about 35% per GPU (GPUUtilization adds up 8 GPUs, so it read 280%). Run 2 (FSx): 92% per GPU.", "model": "Same top-1 accuracy as before; 7.5 hours instead of 3 days."},
        "callout": {"node": "cw", "side": "left", "title": "GPU utilization", "lines": ["S3 input: 35%", "FSx for Lustre: 92%", "7.5 h instead of 3 days"]}
      },
      {
        "kind": "features",
        "title": "Reading the bottleneck",
        "caption": "Low GPU with low CPU means data loading is slow: use FSx for Lustre or more data loader workers. Low GPU with high CPU means preprocessing is slow: a heterogeneous cluster can add CPU instances for it. High GPU memory means the per-GPU batch is at its limit. If the model itself no longer fits on one GPU, switch from data parallelism to sharded data parallelism (FSDP) or model parallelism.",
        "show": "all",
        "focus": ["cw", "cluster"],
        "flows": ["metrics"],
        "cards": [
          {"title": "GPU low, CPU low", "text": "Waiting for data: FSx for Lustre, more loader workers."},
          {"title": "GPU low, CPU high", "text": "Preprocessing bound: heterogeneous cluster with CPU instances."},
          {"title": "GPU memory full", "text": "Smaller per-GPU batch, or shard the model (FSDP)."},
          {"title": "No capacity", "text": "Reserve GPU instances with a SageMaker training plan."}
        ]
      },
      {
        "kind": "when",
        "title": "When to distribute",
        "caption": "Use data parallelism when the model fits on one GPU but training takes too long. Use sharded or model parallelism when it does not fit. Stay on one instance for small models, quick jobs and tabular models on CPUs, where communication overhead outweighs the gain. Add FSx for Lustre when GPUs wait for data, and a training plan when you need guaranteed GPU capacity on specific dates.",
        "show": "all",
        "focus": ["cluster", "fsx"],
        "flows": [],
        "cards": [
          {"title": "Data parallel (SMDDP)", "text": "Model fits on one GPU; scale out to finish sooner."},
          {"title": "Sharded / model parallel", "text": "Model too large for one GPU's memory."},
          {"title": "Single instance", "text": "Small models and datasets; avoid communication overhead."},
          {"title": "Training plans", "text": "Reserved GPU capacity blocks for planned runs."}
        ]
      },
      {
        "kind": "recap",
        "title": "Distributed training in one picture",
        "caption": "Photos in S3 are served by FSx for Lustre, linked through a data repository association and mounted in the job's VPC subnet. Two `ml.p4d.24xlarge` instances train 16 model copies with SMDDP AllReduce and a global batch of 2,048, on capacity reserved by a training plan. CloudWatch GPU metrics confirm the GPUs stay busy, and rank 0 saves the model.",
        "show": "all",
        "focus": [],
        "flows": ["link", "read", "reserve", "metrics", "save"]
      }
    ],
    "cheat": [
      ["Data parallel", "full model per GPU, split data"],
      ["SMDDP", "AllReduce tuned for AWS"],
      ["Script", "backend smddp + DDP + sampler"],
      ["Batch", "global = replicas x per-GPU"],
      ["Data path", "FSx for Lustre, VPC, same AZ"],
      ["Capacity", "SageMaker training plans"],
      ["Watch", "GPUUtilization, GPUMemoryUtilization"]
    ],
    "links": [
      {"to": "hpo-search", "kind": "next", "why": "Tuning the scaled learning rate and warmup."},
      {"to": "overfitting", "kind": "needs", "why": "Checking that the big-batch model still generalizes."},
      {"to": "genai-cost", "kind": "vs", "why": "GPU cost levers for foundation models."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/data-parallel.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/data-parallel-modify-sdp-pt.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/data-parallel-use-api.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/data-parallel-framework-estimator.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-data-parallel-support.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/reserve-capacity-with-training-plans.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/train-heterogeneous-cluster.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html",
      "https://docs.aws.amazon.com/fsx/latest/LustreGuide/create-dra-linked-data-repo.html"
    ]
  }
]);
