addProjects([
  {
    "id": "serverless-async-inference",
    "tag": "ML 15",
    "track": "ML",
    "domain": 3,
    "skills": ["3.1.1", "3.1.3"],
    "area": "Inference options",
    "title": "Spiky and slow inference",
    "subtitle": "Two models that don't fit an always-on endpoint: a frame-size advisor with long idle hours runs on Serverless Inference, and a video damage check that takes minutes per request runs on Asynchronous Inference that scales to zero.",
    "level": "Intermediate",
    "minutes": 11,
    "chips": [
      {"label": "Service model", "value": "Serverless + async endpoints"},
      {"label": "Scaling", "value": "Per request / to zero"},
      {"label": "You pay for", "value": "Compute while working"},
      {"label": "You manage", "value": "Memory, concurrency, policy"}
    ],
    "zones": [
      {"id": "async", "label": "ASYNC, SCALES TO ZERO", "from": [6.2, 2.6], "to": [8.8, 7.4], "tone": "d3", "labelAt": 0}
    ],
    "nodes": [
      {"id": "app", "label": "Shop app", "sub": "customers", "shape": "users", "tone": "d4", "at": [0, 2],
        "info": "Two features in the shop app need predictions. The frame-size advisor answers a few hundred questions a day, mostly in the evening. The trade-in damage check takes a 2-minute video of a used bike and returns a list of scratches, dents and worn parts.",
        "steps": [
          "Frame-size advisor: height, inseam and riding style in, size out, while the customer waits",
          "Damage check: the app uploads the video to S3 and gets a notification when the report is ready",
          "Neither feature has steady traffic"
        ]},
      {"id": "sizer", "label": "Serverless endpoint", "sub": "frame-size advisor", "shape": "cube", "tone": "d3", "at": [4, -0.5], "service": "sagemaker-serverless", "icon": "sagemaker",
        "here": "A small scikit-learn model on a serverless endpoint. There are no instances to choose: SageMaker AI adds and removes compute with the requests, and nothing is billed while it is idle overnight. The first request after a quiet period waits for a cold start.",
        "steps": [
          "`ServerlessConfig`: `MemorySizeInMB` 2048 and `MaxConcurrency` 20",
          "Memory can be 1024 to 6144 MB in 1 GB steps; compute is assigned in proportion",
          "Up to 200 concurrent invocations per endpoint, 50 serverless endpoints per Region",
          "`OverheadLatency` in CloudWatch shows how long cold starts take",
          "Provisioned Concurrency keeps capacity warm for the predictable Saturday-morning rush"
        ],
        "options": {"title": "Serverless settings", "items": [
          ["On-demand", "Pay per request and duration; cold starts after idle periods. Weekdays here."],
          ["Provisioned Concurrency", "Warm capacity for predictable bursts; must be at most MaxConcurrency."],
          ["Scaling Provisioned Concurrency", "Target tracking on SageMakerVariantProvisionedConcurrencyUtilization."]
        ]},
        "code": {"title": "a serverless endpoint configuration", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\nsm.create_endpoint_config(\n    EndpointConfigName=\"frame-size-serverless\",\n    ProductionVariants=[{\n        \"VariantName\": \"AllTraffic\",\n        \"ModelName\": \"frame-size-v4\",\n        \"ServerlessConfig\": {\n            \"MemorySizeInMB\": 2048,\n            \"MaxConcurrency\": 20,\n            \"ProvisionedConcurrency\": 5,   # optional, <= MaxConcurrency\n        },\n    }],\n)\nsm.create_endpoint(EndpointName=\"frame-size\",\n                   EndpointConfigName=\"frame-size-serverless\")"},
        "fit": [
          "Idle periods between bursts, and a small CPU model",
          "No instance types, counts or scaling policies to manage"
        ],
        "instead": [
          "GPUs, VPC configuration, network isolation or several production variants: a real-time endpoint",
          "Strict latency on every request with no cold starts: a real-time endpoint or Provisioned Concurrency"
        ]},
      {"id": "upload", "label": "Video uploads", "sub": "S3 input", "shape": "stack", "tone": "muted", "at": [4, 4.5], "icon": "s3-bucket",
        "info": "The app uploads each walk-around video, 150 to 600 MB, straight to S3 with a presigned URL. The endpoint is then invoked with a pointer to the object, not the video itself.",
        "steps": [
          "Presigned upload to `s3://shop-tradein/videos/`",
          "The backend calls `InvokeEndpointAsync` with the `InputLocation`",
          "The call returns at once with an inference ID and the future output location"
        ],
        "code": {"title": "queue a request", "src": "import boto3\n\nsmr = boto3.client(\"sagemaker-runtime\")\n\nresp = smr.invoke_endpoint_async(\n    EndpointName=\"damage-check\",\n    InputLocation=\"s3://shop-tradein/videos/T-58213.mp4\",\n    ContentType=\"video/mp4\",\n)\nprint(resp[\"InferenceId\"], resp[\"OutputLocation\"])"}},
      {"id": "async", "label": "Async endpoint", "sub": "0-4 x ml.g5.xlarge", "shape": "cube", "tone": "accent", "at": [7.5, 4.5], "service": "sagemaker-async", "icon": "sagemaker",
        "here": "A computer-vision model on GPU instances behind an asynchronous endpoint. Requests wait in an internal queue, each video takes 3 to 6 minutes, and the result is written to S3. With no videos waiting, the endpoint scales down to zero instances.",
        "steps": [
          "`AsyncInferenceConfig`: output path in S3, SNS success and error topics",
          "`MaxConcurrentInvocationsPerInstance` 2, so one GPU is not overloaded",
          "Target tracking on `ApproximateBacklogSizePerInstance`, target 5, `MinCapacity` 0",
          "A step-scaling policy on `HasBacklogWithoutCapacity` starts an instance when a request arrives at zero",
          "Payloads up to 1 GB and processing up to one hour per request"
        ],
        "code": {"title": "async config and scale to zero", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\nsm.create_endpoint_config(\n    EndpointConfigName=\"damage-check-async\",\n    ProductionVariants=[{\"VariantName\": \"AllTraffic\", \"ModelName\": \"damage-cv-v2\",\n                         \"InstanceType\": \"ml.g5.xlarge\", \"InitialInstanceCount\": 1}],\n    AsyncInferenceConfig={\n        \"OutputConfig\": {\n            \"S3OutputPath\": \"s3://shop-tradein/reports/\",\n            \"NotificationConfig\": {\"SuccessTopic\": DONE_TOPIC, \"ErrorTopic\": FAIL_TOPIC},\n        },\n        \"ClientConfig\": {\"MaxConcurrentInvocationsPerInstance\": 2},\n    },\n)\n\naas = boto3.client(\"application-autoscaling\")\nresource = \"endpoint/damage-check/variant/AllTraffic\"\naas.register_scalable_target(ServiceNamespace=\"sagemaker\", ResourceId=resource,\n    ScalableDimension=\"sagemaker:variant:DesiredInstanceCount\", MinCapacity=0, MaxCapacity=4)\naas.put_scaling_policy(PolicyName=\"backlog-5\", ServiceNamespace=\"sagemaker\",\n    ResourceId=resource, ScalableDimension=\"sagemaker:variant:DesiredInstanceCount\",\n    PolicyType=\"TargetTrackingScaling\",\n    TargetTrackingScalingPolicyConfiguration={\n        \"TargetValue\": 5.0,\n        \"CustomizedMetricSpecification\": {\n            \"MetricName\": \"ApproximateBacklogSizePerInstance\", \"Namespace\": \"AWS/SageMaker\",\n            \"Dimensions\": [{\"Name\": \"EndpointName\", \"Value\": \"damage-check\"}],\n            \"Statistic\": \"Average\"}})"},
        "fit": [
          "Large payloads and minutes of processing per request",
          "Callers can wait for a notification instead of holding a connection",
          "Bursty uploads with quiet days: scale to zero between them"
        ],
        "instead": [
          "Answers needed within the request: real-time or serverless",
          "A whole folder of videos scored once a night: Batch Transform"
        ]},
      {"id": "reports", "label": "Damage reports", "sub": "S3 output", "shape": "stack", "tone": "muted", "at": [11, 4.5], "icon": "s3-bucket",
        "info": "Each finished request writes a JSON report to the output path: parts found, damage type, a severity score and frame timestamps. The trade-in team uses it to adjust the offer.",
        "steps": [
          "One `.out` file per inference ID under `s3://shop-tradein/reports/`",
          "Failures are reported to the error topic with the reason",
          "The app shows the report and an updated offer"
        ],
        "code": {"title": "a finished report", "src": "{\n  \"trade_in\": \"T-58213\",\n  \"findings\": [\n    {\"part\": \"top tube\", \"type\": \"scratch\", \"severity\": 0.2, \"at_s\": 41.5},\n    {\"part\": \"chainring\", \"type\": \"worn teeth\", \"severity\": 0.7, \"at_s\": 88.0}\n  ],\n  \"offer_adjustment_eur\": -45\n}"}},
      {"id": "sns", "label": "SNS topics", "sub": "done / failed", "shape": "slab", "tone": "d2", "at": [11, 1], "service": "sns", "icon": "sns",
        "here": "The endpoint publishes to a success topic when a report is written and to an error topic when a request fails. A subscribed Lambda function pushes a notification to the customer's phone; the error topic also emails the support team.",
        "steps": [
          "`SuccessTopic`: message includes the inference ID and output location",
          "`ErrorTopic`: message includes the failure reason",
          "No polling of S3 needed"
        ],
        "code": {"title": "react to a finished report", "src": "import json\n\ndef handler(event, context):\n    \"\"\"Tell the customer their trade-in report is ready.\"\"\"\n    msg = json.loads(event[\"Records\"][0][\"Sns\"][\"Message\"])\n    output = msg[\"responseParameters\"][\"outputLocation\"]\n    notify_customer(msg[\"inferenceId\"], output)"}}
    ],
    "flows": [
      {"id": "size", "kind": "request", "path": ["app", "sizer"]},
      {"id": "upload", "kind": "ingest", "path": ["app", "upload"]},
      {"id": "queue", "kind": "request", "path": ["upload", "async"]},
      {"id": "result", "kind": "response", "path": ["async", "reports"]},
      {"id": "notify", "kind": "alert", "path": ["async", "sns"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Not every model needs an always-on endpoint",
        "caption": "The shop has two new models. A frame-size advisor gets a few hundred requests a day, with nights and weekday mornings almost silent. A trade-in damage check analyses a 2-minute video per bike, which takes several minutes on a GPU. Running both on real-time endpoints would mean paying for idle instances, and the video requests would exceed real-time payload and timeout limits.",
        "show": ["app", "sizer", "async"],
        "focus": ["app"],
        "flows": [],
        "callout": {"node": "app", "side": "right", "title": "Requirements", "lines": ["Pay little when idle", "Videos up to 600 MB", "Minutes per video", "Notify when done"]}
      },
      {
        "kind": "what",
        "title": "Serverless and asynchronous inference",
        "caption": "Serverless Inference runs a model without instances: you set memory and maximum concurrency, it scales with requests, and idle time is not billed, at the cost of cold starts. Asynchronous Inference queues requests, reads payloads up to 1 GB from S3, allows up to an hour of processing, writes results to S3 and notifies through SNS. Its instances can scale down to zero when the queue is empty.",
        "show": ["app", "sizer", "upload", "async"],
        "focus": ["sizer", "async"],
        "flows": ["size", "upload", "queue"],
        "cards": [
          {"title": "Serverless", "text": "1-6 GB memory, up to 200 concurrent, no GPUs, cold starts."},
          {"title": "Provisioned Concurrency", "text": "Warm serverless capacity for predictable bursts."},
          {"title": "Asynchronous", "text": "Queue, 1 GB payloads, up to 1 hour, results in S3."},
          {"title": "Scale to zero", "text": "Async endpoints can have MinCapacity 0."}
        ]
      },
      {
        "kind": "how",
        "title": "Two paths through the app",
        "caption": "The size advisor calls `InvokeEndpoint` on a serverless endpoint with 2048 MB and a maximum concurrency of 20. For the damage check, the app uploads the video to S3 and the backend calls `InvokeEndpointAsync` with its location. The async endpoint processes it on a GPU, writes the report to S3 and publishes to an SNS topic, which notifies the customer.",
        "show": "all",
        "focus": [],
        "flows": ["size", "upload", "queue", "result", "notify"],
        "notes": {"sizer": "2048 MB, MaxConcurrency 20; idle nights cost nothing.", "async": "Queue in front of 0 to 4 GPU instances."}
      },
      {
        "kind": "action",
        "title": "A quiet Tuesday",
        "caption": "At 07:10 the first size question of the day waits 1.9 s for a cold start, visible in `OverheadLatency`; the next ones take 60 ms. No videos arrive until 11:00, so the async endpoint sits at zero instances. The first upload sets `HasBacklogWithoutCapacity`, the step policy starts one instance, and the report is ready 9 minutes later. Five more videos at lunchtime raise the backlog, and a second instance joins. By 15:00 the queue is empty and both instances are gone.",
        "show": "all",
        "focus": [],
        "flows": ["size", "queue", "result", "notify"],
        "notes": {"sizer": "First call 1.9 s (cold start), then about 60 ms.", "async": "11:00: 0 -> 1 instance. 12:30: 1 -> 2. 15:00: back to 0."},
        "callout": {"node": "async", "side": "right", "title": "Instances today", "lines": ["Before 11:00: 0", "Lunch peak: 2", "After 15:00: 0"]}
      },
      {
        "kind": "features",
        "title": "Settings that matter",
        "caption": "For serverless, memory decides compute and cost; measure the model and pick the smallest size that meets latency. Cold starts can be avoided with Provisioned Concurrency, scaled by target tracking on `SageMakerVariantProvisionedConcurrencyUtilization`. For async, `MaxConcurrentInvocationsPerInstance` protects the container, and scaling on `ApproximateBacklogSizePerInstance` with a scale-from-zero step policy keeps the queue moving without idle GPUs.",
        "show": "all",
        "focus": ["sizer", "async"],
        "flows": ["queue", "notify"],
        "cards": [
          {"title": "Memory size", "text": "1024 to 6144 MB; compute grows with it."},
          {"title": "Cold starts", "text": "Watch OverheadLatency; add Provisioned Concurrency."},
          {"title": "Backlog scaling", "text": "ApproximateBacklogSizePerInstance target, MinCapacity 0."},
          {"title": "From zero", "text": "Step policy on HasBacklogWithoutCapacity."}
        ]
      },
      {
        "kind": "when",
        "title": "Picking the deployment target",
        "caption": "Real-time endpoints suit steady, latency-critical traffic and support GPUs, VPCs and variants. Serverless suits intermittent traffic with small CPU models when an occasional cold start is fine. Asynchronous suits large inputs and long processing where the caller can wait for a notification. Batch Transform suits whole datasets on a schedule. Serverless does not support GPUs, VPC configuration, network isolation or multiple production variants.",
        "show": "all",
        "focus": ["sizer", "async"],
        "flows": [],
        "cards": [
          {"title": "Real-time", "text": "Steady traffic, milliseconds, GPUs and VPCs."},
          {"title": "Serverless", "text": "Idle gaps, small CPU models, cold starts OK."},
          {"title": "Asynchronous", "text": "Large payloads, minutes per request, notify when done."},
          {"title": "Batch transform", "text": "Whole datasets offline, no endpoint."}
        ]
      },
      {
        "kind": "recap",
        "title": "Spiky and slow in one picture",
        "caption": "The size advisor runs on a serverless endpoint that costs nothing when idle. Damage-check videos go to S3, and an asynchronous endpoint queues them, processes each on a GPU, writes reports to S3 and announces them through SNS. Backlog-based scaling takes it from zero to four instances and back.",
        "show": "all",
        "focus": [],
        "flows": ["size", "upload", "queue", "result", "notify"]
      }
    ],
    "cheat": [
      ["Serverless", "memory 1-6 GB, concurrency <= 200"],
      ["Cold start", "OverheadLatency, Provisioned Conc."],
      ["No GPU/VPC", "serverless can't; use real-time"],
      ["Async", "1 GB payload, up to 1 hour"],
      ["Input", "S3 + InvokeEndpointAsync"],
      ["Done", "S3 output + SNS topics"],
      ["Scale to zero", "backlog metric, MinCapacity 0"]
    ],
    "links": [
      {"to": "inference-options", "kind": "needs", "why": "All four inference options side by side."},
      {"to": "endpoint-autoscaling", "kind": "vs", "why": "Scaling real-time endpoints on invocations instead of a backlog."},
      {"to": "genai-cost", "kind": "next", "why": "Paying only for what you use, applied to generative AI."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints-create-config.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints-autoscale.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference-create-endpoint-create-endpoint-config.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference-check-predictions.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference-autoscale.html"
    ]
  }
]);
