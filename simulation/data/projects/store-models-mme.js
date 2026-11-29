addProjects([
  {
    "id": "store-models-mme",
    "tag": "ML 17",
    "track": "ML",
    "domain": 3,
    "skills": ["3.1.2", "4.2.4"],
    "area": "Multi-model hosting",
    "title": "One model per store",
    "subtitle": "Serve 340 per-workshop spare-parts forecasts from one SageMaker AI multi-model endpoint: models load from S3 on first use, stay cached while busy, and new versions go live by copying a file.",
    "level": "Intermediate",
    "minutes": 11,
    "chips": [
      {"label": "Service model", "value": "Shared endpoint fleet"},
      {"label": "Scaling", "value": "Instances, model cache"},
      {"label": "You pay for", "value": "Shared instance hours"},
      {"label": "You manage", "value": "Instance size, S3 prefix"}
    ],
    "zones": [
      {"id": "fleet", "label": "SHARED FLEET", "from": [5.7, 1.6], "to": [8.3, 4.6], "tone": "d3", "labelAt": 1}
    ],
    "nodes": [
      {"id": "stores", "label": "Partner workshops", "sub": "340 stores", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "Each partner workshop orders spare parts from the shop. Its stock screen asks for a two-week forecast per part a few times an hour. The 50 busiest workshops call constantly; the rest only during opening hours.",
        "steps": [
          "The stock screen sends the store ID and the parts list",
          "A forecast must come back within a second",
          "Each store has its own model, trained on its own sales"
        ]},
      {"id": "api", "label": "Forecast API", "sub": "Lambda", "shape": "cube", "tone": "d2", "at": [3.5, 3], "service": "lambda", "icon": "lambda",
        "here": "The function maps the store ID to the store's current model file and calls the shared endpoint with `TargetModel`. It retries when a large model is still loading.",
        "steps": [
          "Look up the current artifact name, such as `store-0187-v12.tar.gz`",
          "`InvokeEndpoint` with `TargetModel` set to that name",
          "Retry on `ModelNotReadyException`, which can happen when a model takes longer than 60 seconds to load"
        ],
        "code": {"title": "calling one store's model", "src": "import boto3\n\nsmr = boto3.client(\"sagemaker-runtime\")\n\ndef forecast(store_id, rows_csv):\n    \"\"\"Invoke the store's own model on the shared endpoint.\"\"\"\n    resp = smr.invoke_endpoint(\n        EndpointName=\"store-forecasts\",\n        TargetModel=current_model[store_id],   # e.g. \"store-0187-v12.tar.gz\"\n        ContentType=\"text/csv\",\n        Body=rows_csv,\n    )\n    return resp[\"Body\"].read().decode()"}},
      {"id": "mme", "label": "Multi-model endpoint", "sub": "2-4 x ml.m5d.2xlarge", "shape": "cube", "tone": "accent", "at": [7, 3], "service": "multi-model-endpoints", "icon": "sagemaker",
        "here": "One endpoint with an XGBoost serving container in `MultiModel` mode. It holds no model at start: the first request for a store downloads that model from S3 and loads it, later requests reuse it, and models that are not used are unloaded when memory runs short.",
        "steps": [
          "`create_model` with `Mode` MultiModel and `ModelDataUrl` pointing to an S3 prefix",
          "Instance memory is the model cache; vCPUs limit concurrent invocations",
          "The m5d family has a local NVMe SSD, which speeds up model downloads",
          "Leave spare memory so models from a failed instance can load elsewhere",
          "Auto scaling works as on any endpoint: 2 to 4 instances"
        ],
        "options": {"title": "Hosting many models", "items": [
          ["Multi-model endpoint", "Many same-framework models of similar size, loaded on demand. This project."],
          ["Inference components", "Each model gets its own CPU, memory and copy count, and can scale to zero."],
          ["Multi-container (Direct)", "Up to 15 different containers or frameworks on one endpoint."],
          ["One endpoint per model", "Full isolation, but you pay for 340 sets of instances."]
        ]},
        "code": {"title": "a multi-model endpoint", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\nsm.create_model(\n    ModelName=\"store-forecasts-mme\",\n    ExecutionRoleArn=ROLE_ARN,\n    PrimaryContainer={\n        \"Image\": XGBOOST_IMAGE,\n        \"Mode\": \"MultiModel\",\n        \"ModelDataUrl\": \"s3://shop-ml/store-models/\",   # a prefix, not one file\n    },\n)\nsm.create_endpoint_config(\n    EndpointConfigName=\"store-forecasts-m5d\",\n    ProductionVariants=[{\"VariantName\": \"AllTraffic\",\n                         \"ModelName\": \"store-forecasts-mme\",\n                         \"InstanceType\": \"ml.m5d.2xlarge\",\n                         \"InitialInstanceCount\": 2}],\n)\nsm.create_endpoint(EndpointName=\"store-forecasts\",\n                   EndpointConfigName=\"store-forecasts-m5d\")"},
        "fit": [
          "Hundreds of models with the same framework and similar size and latency",
          "A mix of busy and rarely used models sharing the same instances"
        ],
        "instead": [
          "Models with very different sizes, frameworks or resource needs: inference components or multi-container endpoints",
          "Strict latency even for the first request of a rare model: dedicated endpoints or inference components with copies kept loaded"
        ]},
      {"id": "models", "label": "Model artifacts", "sub": "S3 prefix", "shape": "stack", "tone": "muted", "at": [7, -1], "icon": "s3-bucket",
        "info": "All 340 model files sit under one S3 prefix, about 40 MB each. Adding a model means copying a file there; it can be invoked at once, without updating the endpoint.",
        "steps": [
          "One `.tar.gz` per store and version",
          "New versions get a new, unique name; never overwrite a file that may still be cached",
          "To retire a model, stop calling it and delete its file"
        ],
        "code": {"title": "publish a new version", "src": "import boto3\n\ns3 = boto3.client(\"s3\")\ns3.upload_file(\"model.tar.gz\", \"shop-ml\",\n               \"store-models/store-0187-v13.tar.gz\")   # new name, not v12 again\nset_current_model(\"store-0187\", \"store-0187-v13.tar.gz\")"}},
      {"id": "train", "label": "Weekly retraining", "sub": "per-store jobs", "shape": "cube", "tone": "d3", "at": [3.5, -1], "icon": "sagemaker-train",
        "info": "Every Sunday a pipeline retrains each store's model on its latest sales and copies the passing ones to the model prefix under new version names. The API's lookup table switches stores to the new file.",
        "steps": [
          "One small training job per store, run in parallel",
          "Only models that beat the current one on the last four weeks are published",
          "Old versions are deleted a week later"
        ],
        "code": {"title": "which stores get a new model", "src": "for store in stores:\n    new_mape = evaluate(new_model[store], holdout[store])\n    if new_mape < current_mape[store]:\n        publish(store, new_model[store])     # copy to S3 under a new name"}},
      {"id": "cw", "label": "CloudWatch", "sub": "cache metrics", "shape": "disc", "tone": "d1", "at": [10.5, 3], "icon": "cloudwatch",
        "info": "Multi-model endpoints publish extra metrics about the model cache. They show whether the instances have enough memory for the models in use, and drive the decision to add instances or pick a larger size.",
        "steps": [
          "`ModelCacheHit`: share of requests whose model was already loaded",
          "`ModelLoadingWaitTime`: how long requests waited for a download or load",
          "`LoadedModelCount`: models in memory per instance",
          "`ModelUnloadingTime`, `ModelDownloadingTime` and `ModelLoadingTime` for more detail"
        ],
        "code": {"title": "check the cache hit rate", "src": "import boto3, datetime as dt\n\ncw = boto3.client(\"cloudwatch\")\nstats = cw.get_metric_statistics(\n    Namespace=\"AWS/SageMaker\", MetricName=\"ModelCacheHit\",\n    Dimensions=[{\"Name\": \"EndpointName\", \"Value\": \"store-forecasts\"},\n                {\"Name\": \"VariantName\", \"Value\": \"AllTraffic\"}],\n    StartTime=dt.datetime.now(dt.UTC) - dt.timedelta(days=1),\n    EndTime=dt.datetime.now(dt.UTC), Period=3600, Statistics=[\"Average\"])\nprint([round(p[\"Average\"], 3) for p in stats[\"Datapoints\"]])"}}
    ],
    "flows": [
      {"id": "call", "kind": "request", "path": ["stores", "api", "mme"]},
      {"id": "load", "kind": "private", "path": ["models", "mme"]},
      {"id": "publish", "kind": "ingest", "path": ["train", "models"]},
      {"id": "metrics", "kind": "logs", "path": ["mme", "cw"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "340 models, 340 endpoints?",
        "caption": "Each of the shop's 340 partner workshops has its own spare-parts forecast model, because sales differ a lot between a city commuter shop and a mountain-bike workshop. Today each model runs on its own real-time endpoint, and most of them are idle most of the day. The team wants to keep one model per store but stop paying for 340 sets of instances.",
        "show": ["stores", "mme"],
        "focus": ["stores"],
        "flows": [],
        "callout": {"node": "stores", "side": "right", "title": "Requirements", "lines": ["One model per store", "Answer within 1 s", "Cut hosting cost", "Update models weekly"]}
      },
      {
        "kind": "what",
        "title": "Multi-model endpoints",
        "caption": "A multi-model endpoint hosts many models behind one endpoint with a shared serving container. Models are stored under an S3 prefix and loaded on demand when a request names them with `TargetModel`. Instance memory acts as a cache: busy models stay loaded, unused ones are unloaded when space is needed. It works best when the models use the same framework and are similar in size and latency.",
        "show": ["stores", "api", "mme", "models"],
        "focus": ["mme", "models"],
        "flows": ["call", "load"],
        "callout": {"node": "mme", "side": "bottom", "title": "Multi-model endpoint", "lines": ["Many models, one container", "Loaded from S3 on demand", "Memory = model cache"]}
      },
      {
        "kind": "how",
        "title": "Name the model in the request",
        "caption": "The Forecast API calls one endpoint and sets `TargetModel` to the store's current file, such as `store-0187-v12.tar.gz`. If the model is not on the instance, SageMaker AI downloads it from S3 and loads it; the first call is slower, later ones are fast. Weekly retraining copies new versions to the prefix under new names, and they can be invoked immediately.",
        "show": "all",
        "focus": [],
        "flows": ["call", "load", "publish", "metrics"],
        "notes": {"models": "One file per store and version under s3://shop-ml/store-models/.", "mme": "Mode MultiModel; ModelDataUrl is the prefix."}
      },
      {
        "kind": "action",
        "title": "Monday morning",
        "caption": "At 08:00 workshops open and request forecasts. Store 0187's new v13 model is not yet on any instance, so its first request waits 1.4 s for the download and load; the next ones take 25 ms. By 09:00 about 290 models are loaded across two instances and `ModelCacheHit` averages 0.97. The busiest workshops never notice a load at all. Hosting now costs two to four instances instead of 340 endpoints.",
        "show": "all",
        "focus": [],
        "flows": ["call", "load", "metrics"],
        "notes": {"mme": "First call for store-0187-v13: 1.4 s (load). Then 25 ms.", "cw": "ModelCacheHit 0.97; LoadedModelCount about 145 per instance."},
        "callout": {"node": "train", "side": "left", "title": "09:00", "lines": ["Cache hit rate 0.97", "~290 models loaded", "2 instances"]}
      },
      {
        "kind": "features",
        "title": "Sizing the shared fleet",
        "caption": "Pick instances with enough memory to keep the active models loaded, plus slack for when an instance fails, and enough vCPUs for the concurrency you need. Instances with local NVMe storage, such as m5d, load models faster. Watch `ModelCacheHit` and `ModelLoadingWaitTime`: a falling hit rate means models keep getting evicted. Multi-model endpoints support all CPU instance types and single-GPU types, auto scaling, and one multi-model container in a serial inference pipeline.",
        "show": "all",
        "focus": ["mme", "cw"],
        "flows": ["metrics"],
        "cards": [
          {"title": "Memory", "text": "The model cache; leave slack for failover."},
          {"title": "vCPUs", "text": "Limit how many models run at the same time."},
          {"title": "Cache metrics", "text": "ModelCacheHit, ModelLoadingWaitTime, LoadedModelCount."},
          {"title": "Updates", "text": "New unique file name; never overwrite a cached artifact."}
        ]
      },
      {
        "kind": "when",
        "title": "Which multi-model pattern",
        "caption": "Use a multi-model endpoint for many models of the same framework and similar size where a slower first call is acceptable. Use inference components when each model needs its own resources or scaling, including scaling to zero copies. Use a multi-container endpoint in Direct mode for up to 15 models in different containers. Use separate endpoints when a model needs full isolation or guaranteed latency on every call.",
        "show": "all",
        "focus": ["mme"],
        "flows": [],
        "cards": [
          {"title": "Multi-model endpoint", "text": "Hundreds of similar models, loaded on demand; this project."},
          {"title": "Inference components", "text": "Per-model CPU, memory, copies and scaling."},
          {"title": "Multi-container", "text": "Up to 15 containers; Direct or Serial mode."},
          {"title": "Dedicated endpoint", "text": "Isolation and steady latency; highest cost."}
        ]
      },
      {
        "kind": "recap",
        "title": "Per-store models in one picture",
        "caption": "Workshops call one Forecast API, which invokes a shared multi-model endpoint with the store's model name. Models load from an S3 prefix on first use and stay cached while busy. Weekly retraining publishes new versions under new names, and CloudWatch cache metrics show whether two to four instances are enough.",
        "show": "all",
        "focus": [],
        "flows": ["call", "load", "publish", "metrics"]
      }
    ],
    "cheat": [
      ["Many models", "multi-model endpoint"],
      ["Pick one", "InvokeEndpoint TargetModel"],
      ["Setup", "Mode MultiModel, S3 prefix"],
      ["First call", "slower: download + load"],
      ["Add model", "copy to S3, new unique name"],
      ["Cache health", "ModelCacheHit, LoadingWaitTime"],
      ["Per-model resources", "inference components"]
    ],
    "links": [
      {"to": "inference-options", "kind": "needs", "why": "Hosting options before choosing a multi-model pattern."},
      {"to": "endpoint-autoscaling", "kind": "next", "why": "Scaling the shared fleet with traffic."},
      {"to": "genai-cost", "kind": "vs", "why": "Sharing capacity to cut cost, for foundation models."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoints.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/create-multi-model-endpoint.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/invoke-multi-model-endpoint.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/add-models-to-endpoint.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoint-instance.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoint-cloudwatch-metrics.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html"
    ]
  }
]);
