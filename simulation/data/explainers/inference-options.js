addExplainers([
  {
    "id": "inference-options",
    "domain": 3,
    "skills": ["3.1.3", "3.1.1", "3.1.2"],
    "title": "Choosing an inference option",
    "subtitle": "Real-time, serverless, asynchronous or batch: fit the request, the traffic and the number of models.",
    "minutes": 15,
    "sprite": "deploy",
    "intro": [
      "The bike-parts shop has trained three models: a fraud score for each checkout, a video model that checks returned frames for cracks, and a demand forecast for every part in stock. All three run on Amazon SageMaker AI, and each needs a different way to serve predictions.",
      "SageMaker AI offers four inference options. A real-time endpoint answers each request on instances that are always on. Serverless Inference answers on compute that scales to zero. Asynchronous Inference queues requests and writes results to Amazon S3. Batch Transform scores a whole dataset in a job, with no endpoint at all.",
      "Three questions pick the option: does the caller wait, how big and slow is one request, and what does the traffic look like over a day? A fourth one comes up when you have many models."
    ],
    "sections": [
      {
        "heading": "1. Fit the request",
        "widget": "infer-pick",
        "steps": [
          {
            "title": "A checkout waits for its fraud score",
            "text": "The payload is a few kilobytes and the model answers in milliseconds, while the customer waits on the checkout page. Both a real-time endpoint and Serverless Inference fit. Real-time accepts up to 25 MB and 60 seconds per request, and serverless up to 4 MB and 60 seconds. Move the sliders to find where each one stops.",
            "state": {"view": "limits", "caller": "sync", "mb": 0, "sec": 0}
          },
          {
            "title": "A 500 MB video that takes 20 minutes",
            "text": "Each returned frame is filmed, and the crack detector needs about 20 minutes per video. No synchronous option takes that. Asynchronous Inference does: the request points to the video in S3, the endpoint queues it, and the result lands in S3, optionally with an Amazon SNS notification. It takes payloads up to 1 GB and processing up to 1 hour.",
            "state": {"view": "limits", "caller": "queue", "mb": 5, "sec": 4}
          },
          {
            "title": "The nightly forecast for every part",
            "text": "Every night the forecast scores the whole parts catalog, which is already in S3. Nobody calls the model, and nothing needs to stay running afterwards. Batch Transform starts instances for the job, splits the files into mini-batches, writes predictions to S3 and stops. Use join source to keep each part ID next to its prediction.",
            "state": {"view": "limits", "caller": "dataset", "mb": 6, "sec": 6}
          }
        ]
      },
      {
        "heading": "2. Fit the traffic",
        "widget": "infer-pick",
        "steps": [
          {
            "title": "Steady all day",
            "text": "Checkout traffic is steady around the clock. A real-time endpoint keeps its instances busy and never starts cold. It also supports GPUs, VPC settings and multi-model hosting, which Serverless Inference does not. Scale it with target tracking on `InvocationsPerInstance`, and a SageMaker AI Savings Plan lowers the hourly price for a 1- or 3-year commitment.",
            "state": {"view": "traffic", "pattern": "steady"}
          },
          {
            "title": "Office hours only",
            "text": "An internal tool for the warehouse team is busy from 8 to 6 and silent at night. A real-time endpoint pays for every idle hour. Serverless Inference scales to zero and back, and you pay only for the compute used, at the price of an occasional cold start. Provisioned Concurrency keeps capacity warm ahead of known peaks.",
            "state": {"view": "traffic", "pattern": "office"}
          },
          {
            "title": "A few bursts a day",
            "text": "With only a few bursts a day, paying per use costs a fraction of always-on instances. If the callers can wait for results, Asynchronous Inference can scale to zero too: set the minimum capacity to 0 and scale on `ApproximateBacklogSizePerInstance`. Before going live, SageMaker Inference Recommender load-tests instance types to find the cheapest configuration that meets your latency target.",
            "state": {"view": "traffic", "pattern": "rare"}
          }
        ]
      },
      {
        "heading": "3. Many models",
        "widget": "infer-pick",
        "steps": [
          {
            "title": "One model per customer",
            "text": "The shop's B2B customers each get their own pricing model: 800 small models of the same framework, each used a few times a day. 800 endpoints would mostly sit idle. A multi-model endpoint hosts them all on one shared fleet. Each model loads from S3 on its first call and stays cached, so a rarely used model may start cold.",
            "state": {"view": "multi", "case": "many"}
          },
          {
            "title": "Different containers, one endpoint",
            "text": "A preprocessor written in one framework feeds a model in another. A multi-container endpoint hosts up to 15 containers. Invoke each one directly, or chain them as a serial inference pipeline so one call runs preprocess, predict and postprocess in order.",
            "state": {"view": "multi", "case": "mixed"}
          },
          {
            "title": "One hot model",
            "text": "The fraud model gets steady, heavy traffic and must always answer fast. It earns its own real-time endpoint with auto scaling, so its latency never depends on other models being loaded or evicted.",
            "state": {"view": "multi", "case": "hot"}
          }
        ]
      }
    ],
    "workflow": {
      "title": "Three questions that pick the option",
      "nodes": [
        {"id": "wait", "label": "Does the caller wait?", "sub": "now, later, or no caller", "section": 1},
        {"id": "size", "label": "Size and time per request", "sub": "25 MB / 4 MB / 1 GB", "section": 1},
        {"id": "batch", "label": "Batch Transform", "sub": "whole dataset in S3", "section": 1},
        {"id": "async", "label": "Asynchronous Inference", "sub": "queue, S3, SNS", "section": 1},
        {"id": "traffic", "label": "Traffic over a day", "sub": "steady, office hours, bursts", "section": 2},
        {"id": "rt", "label": "Real-time endpoint", "sub": "always on, auto scaling", "section": 2},
        {"id": "sl", "label": "Serverless Inference", "sub": "scales to zero", "section": 2},
        {"id": "many", "label": "How many models?", "sub": "multi-model or multi-container", "section": 3}
      ]
    },
    "services": [
      {"id": "sagemaker-realtime", "role": "Serves the fraud score on always-on instances with auto scaling."},
      {"id": "sagemaker-serverless", "role": "Serves the warehouse tool and scales to zero at night."},
      {"id": "sagemaker-async", "role": "Queues the 20-minute crack checks on returned-frame videos."},
      {"id": "sagemaker-batch", "role": "Scores the whole parts catalog every night, then stops."},
      {"id": "multi-model-endpoints", "role": "Hosts 800 per-customer pricing models on one fleet."},
      {"id": "inference-recommender", "role": "Load-tests instance types to find the cheapest one that meets latency."},
      {"id": "endpoint-auto-scaling", "role": "Adds and removes instances as traffic changes."},
      {"id": "sagemaker-savings-plans", "role": "Lowers the hourly price of steady endpoints for a 1- or 3-year commitment."}
    ],
    "links": [
      {"to": "endpoint-autoscaling", "kind": "next", "why": "Size the real-time endpoint for its traffic."},
      {"to": "deploy-guardrails", "kind": "next", "why": "Roll a new model onto the endpoint safely."},
      {"to": "genai-cost", "kind": "vs", "why": "The same choice for foundation models in Amazon Bedrock: on demand, batch or provisioned."}
    ],
    "metrics": [
      {"name": "`ModelLatency`, `OverheadLatency`", "measures": "Time the model container takes, and the time SageMaker AI adds around it.", "where": "CloudWatch `AWS/SageMaker`", "watch": "Model latency up: a slower model or an instance that is too small."},
      {"name": "`InvocationsPerInstance`", "measures": "Requests per instance per minute.", "where": "CloudWatch `AWS/SageMaker`", "watch": "The usual target-tracking metric for real-time auto scaling."},
      {"name": "`ApproximateBacklogSizePerInstance`", "measures": "Queued requests per instance on an asynchronous endpoint.", "where": "CloudWatch `AWS/SageMaker`", "watch": "Backlog growing: add instances. Zero for long: scale to zero."},
      {"name": "`Invocation4XXErrors`, `Invocation5XXErrors`", "measures": "Requests rejected because of the request, or failed in the model or the endpoint.", "where": "CloudWatch `AWS/SageMaker`", "watch": "5XX up after a deployment: roll back."},
      {"name": "`ModelSetupTime`", "measures": "Time to start new compute for a serverless endpoint.", "where": "CloudWatch `AWS/SageMaker`", "watch": "High and frequent: cold starts hurt, add Provisioned Concurrency."},
      {"name": "`ModelLoadingWaitTime`, `ModelCacheHit`", "measures": "On a multi-model endpoint, the wait for a model to load, and how often it was already cached.", "where": "CloudWatch `AWS/SageMaker`", "watch": "Low cache hits: too many models for the fleet's memory."}
    ],
    "examLens": [
      "Interactive, low latency, steady traffic: a real-time endpoint (payloads up to 25 MB, 60 seconds per request).",
      "Intermittent traffic with idle periods, cold starts acceptable: Serverless Inference (up to 4 MB, 60 seconds, no GPUs, no VPC).",
      "Large payloads (up to 1 GB) or long processing (up to 1 hour), caller does not wait: Asynchronous Inference, with S3 output and SNS notifications.",
      "Score a whole dataset on a schedule with no persistent endpoint: Batch Transform.",
      "Asynchronous endpoints can scale to zero: set minimum capacity to 0 and scale on `ApproximateBacklogSizePerInstance`.",
      "Hundreds of same-framework models with low traffic each, lowest cost: a multi-model endpoint.",
      "Different frameworks or a preprocess-predict-postprocess chain on one endpoint: a multi-container endpoint (up to 15 containers) or a serial inference pipeline.",
      "Pick the instance type with the best price for a latency target: SageMaker Inference Recommender.",
      "Serverless cold starts before predictable peaks: Provisioned Concurrency.",
      "Steady endpoint usage for 1 or 3 years: a SageMaker AI Savings Plan."
    ],
    "library": ["sagemaker-realtime", "sagemaker-serverless", "sagemaker-async", "sagemaker-batch", "multi-model-endpoints", "inference-recommender", "endpoint-auto-scaling", "sagemaker-savings-plans"],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoints.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/multi-container-endpoints.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/inference-recommender.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html"
    ]
  }
]);
