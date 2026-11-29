addProjects([
  {
    "id": "realtime-price-endpoint",
    "tag": "ML 14",
    "track": "ML",
    "domain": 3,
    "skills": ["3.1.3", "3.2.6", "4.2.1"],
    "area": "Real-time inference",
    "title": "Real-time price endpoint",
    "subtitle": "Quote a trade-in value for a used bike in milliseconds: a SageMaker AI real-time endpoint behind API Gateway and Lambda, an instance type picked by load tests, and target-tracking auto scaling on the right metric.",
    "level": "Intermediate",
    "minutes": 11,
    "chips": [
      {"label": "Service model", "value": "Managed endpoint"},
      {"label": "Scaling", "value": "Target tracking"},
      {"label": "You pay for", "value": "Instance hours"},
      {"label": "You manage", "value": "Instance type, policy"}
    ],
    "zones": [
      {"id": "scale", "label": "AUTO SCALING", "from": [8.2, 1.7], "to": [10.8, 7.8], "tone": "d3", "labelAt": 1}
    ],
    "nodes": [
      {"id": "client", "label": "Trade-in form", "sub": "web + app", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "Customers enter the brand, model, year, frame size and condition of their old bike and see a trade-in value instantly. Traffic peaks at about 40 requests per second on weekend afternoons and drops to 2 at night.",
        "steps": [
          "The form posts the bike details as JSON",
          "The value must appear in under 300 ms, end to end",
          "Each answer is a single number with a range"
        ]},
      {"id": "apigw", "label": "API Gateway", "sub": "REST API", "shape": "slab", "tone": "d2", "at": [3, 3], "service": "api-gateway", "icon": "api-gateway",
        "here": "The public HTTPS front door. It throttles abusive clients and passes each request to the Lambda function, so the SageMaker endpoint is never exposed to the internet.",
        "steps": [
          "`POST /trade-in-quote` with a JSON body",
          "Throttling: 100 requests per second per client, bursts of 200",
          "Lambda proxy integration hands the whole request to the function"
        ],
        "code": {"title": "a request from the form", "src": "import requests\n\nresp = requests.post(\"https://api.shop.example/trade-in-quote\", json={\n    \"brand\": \"Cube\", \"model\": \"Reaction\", \"year\": 2021,\n    \"frame_size\": \"L\", \"condition\": \"good\",\n})\nprint(resp.json())   # {'value_eur': 640, 'range_eur': [590, 690]}"}},
      {"id": "lambda", "label": "Lambda", "sub": "validate + call", "shape": "cube", "tone": "d2", "at": [6, 3], "service": "lambda", "icon": "lambda",
        "here": "The function checks the input, turns it into the CSV row the model expects and calls the endpoint with `InvokeEndpoint`. Its role may invoke only this endpoint.",
        "steps": [
          "Reject impossible inputs, such as a year in the future",
          "Encode the row in the training column order",
          "`InvokeEndpoint` with `text/csv`",
          "Round the prediction and add a range"
        ],
        "code": {"title": "the function", "src": "import json, boto3\n\nsmr = boto3.client(\"sagemaker-runtime\")\n\ndef handler(event, context):\n    \"\"\"Validate the form and ask the price model for a value.\"\"\"\n    bike = json.loads(event[\"body\"])\n    row = to_csv_row(bike)                      # same column order as training\n    resp = smr.invoke_endpoint(EndpointName=\"trade-in-price\",\n                               ContentType=\"text/csv\", Body=row)\n    value = round(float(resp[\"Body\"].read()), -1)\n    return {\"statusCode\": 200,\n            \"body\": json.dumps({\"value_eur\": value,\n                                \"range_eur\": [value - 50, value + 50]})}"}},
      {"id": "ep", "label": "Real-time endpoint", "sub": "2-8 x ml.c6i.xlarge", "shape": "cube", "tone": "d3", "at": [9.5, 3], "service": "sagemaker-realtime", "icon": "sagemaker",
        "here": "A persistent HTTPS endpoint with an XGBoost regression model on CPU instances. It always has at least two instances, so it answers instantly and survives the loss of one, and it scales out on busy afternoons.",
        "steps": [
          "Endpoint configuration: one production variant, `ml.c6i.xlarge`, initial count 2",
          "Model latency is about 8 ms per request",
          "Instances run all the time, so you pay even at night",
          "Payloads must stay within 25 MB and responses within 60 seconds"
        ],
        "options": {"title": "Inference options", "items": [
          ["Real-time", "Persistent instances, low latency, steady traffic. This project."],
          ["Serverless", "No instances to manage; scales with requests; cold starts after idle periods."],
          ["Asynchronous", "Queued requests, large payloads, long processing, results in S3."],
          ["Batch transform", "Whole datasets offline, no endpoint."]
        ]},
        "code": {"title": "the endpoint", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\nsm.create_endpoint_config(\n    EndpointConfigName=\"trade-in-price-c6i\",\n    ProductionVariants=[{\n        \"VariantName\": \"AllTraffic\",\n        \"ModelName\": \"trade-in-xgb-v7\",\n        \"InstanceType\": \"ml.c6i.xlarge\",\n        \"InitialInstanceCount\": 2,\n    }],\n)\nsm.create_endpoint(EndpointName=\"trade-in-price\",\n                   EndpointConfigName=\"trade-in-price-c6i\")"},
        "fit": [
          "Interactive answers in milliseconds with steady daytime traffic",
          "A small tree model is fast on CPUs; GPUs would sit idle"
        ],
        "instead": [
          "Long idle periods and tolerance for cold starts: Serverless Inference",
          "Quotes computed for the whole catalog overnight: Batch Transform"
        ]},
      {"id": "ir", "label": "Inference Recommender", "sub": "load tests", "shape": "disc", "tone": "d1", "at": [9.5, -1.5], "service": "inference-recommender", "icon": "sagemaker",
        "here": "Before choosing an instance, the team ran an advanced Inference Recommender job: a load test at up to 60 requests per second on several instance types, with a 50 ms p99 latency limit. It reported cost per hour and maximum invocations for each.",
        "steps": [
          "Register the model version, then start an Advanced job",
          "Candidates: `ml.c6i.xlarge`, `ml.c7i.xlarge`, `ml.m6i.xlarge`, `ml.g5.xlarge`",
          "Traffic pattern: steps from 5 to 60 requests per second",
          "Result: `ml.c6i.xlarge` meets the latency limit at the lowest cost per request",
          "The GPU instance was fastest but the most expensive for a small tree model"
        ],
        "options": {"title": "Instance families for inference", "items": [
          ["Compute-optimized CPU (c)", "Small, fast models such as gradient-boosted trees."],
          ["Graviton CPU (for example c7g)", "Arm64 instances; the container must be built for arm64."],
          ["GPU (g5, g6)", "Deep learning models, large batches, image or language models."],
          ["Inferentia (inf2)", "AWS Inferentia2 chips for deep learning inference; models are compiled with the Neuron SDK."]
        ]},
        "code": {"title": "an advanced load test", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\nsm.create_inference_recommendations_job(\n    JobName=\"trade-in-loadtest\",\n    JobType=\"Advanced\",\n    RoleArn=ROLE_ARN,\n    InputConfig={\n        \"ModelPackageVersionArn\": MODEL_PACKAGE_ARN,\n        \"EndpointConfigurations\": [{\"InstanceType\": t} for t in\n            [\"ml.c6i.xlarge\", \"ml.c7i.xlarge\", \"ml.m6i.xlarge\", \"ml.g5.xlarge\"]],\n        \"TrafficPattern\": {\"TrafficType\": \"PHASES\", \"Phases\": [\n            {\"InitialNumberOfUsers\": 5, \"SpawnRate\": 5, \"DurationInSeconds\": 300}]},\n    },\n    StoppingConditions={\"ModelLatencyThresholds\": [\n        {\"Percentile\": \"P99\", \"ValueInMilliseconds\": 50}]},\n)"},
        "fit": [
          "Data instead of guesses when picking the instance type and count"
        ],
        "instead": [
          "A running endpoint's health: CloudWatch metrics"
        ]},
      {"id": "scaler", "label": "Target tracking", "sub": "InvocationsPerInstance", "shape": "slab", "tone": "d3", "at": [9.5, 6.5], "service": "endpoint-auto-scaling", "icon": "cloudwatch-alarm",
        "here": "Application Auto Scaling keeps the average invocations per instance near a target. The load test showed one instance handles about 900 per minute within the latency limit, so the target is 450, leaving room for sudden bursts. It scales out quickly and in slowly.",
        "steps": [
          "Register `sagemaker:variant:DesiredInstanceCount` as the scalable target: min 2, max 8",
          "Target tracking on `SageMakerVariantInvocationsPerInstance`, target 450 per minute",
          "`ScaleOutCooldown` 60 s, `ScaleInCooldown` 600 s, so it does not flap",
          "For fast bursts, the high-resolution concurrency metric reports every 10 seconds"
        ],
        "options": {"title": "Metrics to scale on", "items": [
          ["InvocationsPerInstance", "Requests per minute per instance; the usual choice for short, similar requests."],
          ["ConcurrentRequestsPerModel (high resolution)", "Requests in flight, including queued ones, every 10 seconds; good for bursts and long requests."],
          ["CPUUtilization (custom metric)", "When the work per request varies a lot."]
        ]},
        "code": {"title": "register and attach the policy", "src": "import boto3\n\naas = boto3.client(\"application-autoscaling\")\nresource = \"endpoint/trade-in-price/variant/AllTraffic\"\n\naas.register_scalable_target(\n    ServiceNamespace=\"sagemaker\", ResourceId=resource,\n    ScalableDimension=\"sagemaker:variant:DesiredInstanceCount\",\n    MinCapacity=2, MaxCapacity=8,\n)\naas.put_scaling_policy(\n    PolicyName=\"invocations-450\", ServiceNamespace=\"sagemaker\",\n    ResourceId=resource, ScalableDimension=\"sagemaker:variant:DesiredInstanceCount\",\n    PolicyType=\"TargetTrackingScaling\",\n    TargetTrackingScalingPolicyConfiguration={\n        \"TargetValue\": 450.0,\n        \"PredefinedMetricSpecification\": {\n            \"PredefinedMetricType\": \"SageMakerVariantInvocationsPerInstance\"},\n        \"ScaleOutCooldown\": 60, \"ScaleInCooldown\": 600,\n    },\n)"},
        "fit": [
          "Daily peaks without paying for peak capacity all night"
        ],
        "instead": [
          "A known event, such as a spring sale: add a scheduled action as well"
        ]}
    ],
    "flows": [
      {"id": "quote", "kind": "request", "path": ["client", "apigw", "lambda", "ep"]},
      {"id": "metrics", "kind": "logs", "path": ["ep", "scaler"]},
      {"id": "loadtest", "kind": "private", "path": ["ir", "ep"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "An instant trade-in quote",
        "caption": "The shop accepts used bikes as part-payment and wants to show a trade-in value as soon as a customer fills in the form. The price model is ready: an XGBoost regression trained on past trade-ins. It must answer in under 300 ms, cope with weekend peaks of 40 requests per second, and not cost peak prices all night.",
        "show": ["client", "ep"],
        "focus": ["client"],
        "flows": [],
        "callout": {"node": "client", "side": "right", "title": "Requirements", "lines": ["Answer in < 300 ms", "Peaks of 40 requests/s", "Cheap at night", "Not public to the internet"]}
      },
      {
        "kind": "what",
        "title": "Real-time inference",
        "caption": "A SageMaker AI real-time endpoint is a persistent HTTPS endpoint backed by instances you choose, for interactive, low-latency predictions with sustained traffic. Requests must fit in 25 MB and finish within 60 seconds. You pay for the instances while they run, so the instance type and how the count scales are the main cost decisions.",
        "show": ["client", "apigw", "lambda", "ep"],
        "focus": ["ep"],
        "flows": ["quote"],
        "callout": {"node": "ep", "side": "bottom", "title": "Real-time endpoint", "lines": ["Always-on instances", "Milliseconds per request", "25 MB, 60 s limits"]}
      },
      {
        "kind": "how",
        "title": "Measure, then scale",
        "caption": "API Gateway receives the form and Lambda validates it and calls `InvokeEndpoint`. An advanced Inference Recommender job load-tested four instance types against a 50 ms p99 limit; `ml.c6i.xlarge` was cheapest per request. Target tracking keeps `SageMakerVariantInvocationsPerInstance` near 450 per minute, half of what one instance handled in the test, between 2 and 8 instances.",
        "show": "all",
        "focus": [],
        "flows": ["quote", "loadtest", "metrics"],
        "notes": {"ir": "c6i.xlarge: ~900 invocations/min per instance under 50 ms p99, lowest cost per request.", "scaler": "Target 450/min per instance; min 2, max 8; scale in after 10 minutes."}
      },
      {
        "kind": "action",
        "title": "Saturday afternoon",
        "caption": "At 14:00 a newsletter goes out and requests climb from 6 to 38 per second in ten minutes. Invocations per instance pass 450, and target tracking adds instances, from 2 to 6 within a few minutes. p99 latency stays at 31 ms end to end. In the evening traffic falls, and after the 10-minute scale-in cooldowns the endpoint shrinks back to 2 instances for the night.",
        "show": "all",
        "focus": [],
        "flows": ["quote", "metrics"],
        "notes": {"scaler": "14:05: 2 -> 4 instances. 14:12: 4 -> 6. 21:30: back to 2.", "ep": "p99 latency 31 ms end to end at the peak."},
        "callout": {"node": "scaler", "side": "left", "title": "Instances today", "lines": ["Night: 2", "Peak: 6", "p99: 31 ms"]}
      },
      {
        "kind": "features",
        "title": "Choosing the scaling metric",
        "caption": "`InvocationsPerInstance` reports every minute and suits short, similar requests like these. The high-resolution concurrency metrics report every 10 seconds and count requests queued in the container, which reacts faster to bursts and long requests, including streamed responses. A custom metric such as CPU utilization helps when work per request varies. Cooldowns stop the policy from scaling in and out repeatedly.",
        "show": "all",
        "focus": ["scaler", "ep"],
        "flows": ["metrics"],
        "cards": [
          {"title": "InvocationsPerInstance", "text": "Per minute; set the target from a load test, with headroom."},
          {"title": "Concurrency (high resolution)", "text": "Every 10 s; counts queued requests; faster reaction."},
          {"title": "Custom metrics", "text": "CPUUtilization or others via CustomizedMetricSpecification."},
          {"title": "Cooldowns", "text": "ScaleOutCooldown short, ScaleInCooldown longer, to avoid flapping."}
        ]
      },
      {
        "kind": "when",
        "title": "Which inference option",
        "caption": "Use a real-time endpoint for interactive predictions with sustained traffic. Use Serverless Inference when traffic has long idle gaps and cold starts are acceptable. Use Asynchronous Inference for large payloads or long processing. Use Batch Transform when predictions for a whole dataset can be computed in advance. Pick CPU, Graviton, GPU or Inferentia instances by load testing the actual model.",
        "show": "all",
        "focus": ["ep", "ir"],
        "flows": [],
        "cards": [
          {"title": "Real-time", "text": "Always-on instances; milliseconds; this project."},
          {"title": "Serverless", "text": "Pay per request; idle costs nothing; cold starts."},
          {"title": "Asynchronous", "text": "Queue, large payloads, long jobs, results in S3."},
          {"title": "Batch transform", "text": "Whole datasets on a schedule; no endpoint."}
        ]
      },
      {
        "kind": "recap",
        "title": "The price endpoint in one picture",
        "caption": "The trade-in form calls API Gateway, which passes the request to a Lambda function that validates it and invokes a real-time endpoint on `ml.c6i.xlarge` instances. Inference Recommender chose that instance type by load testing. Target tracking on invocations per instance keeps 2 to 8 instances running, so the quote stays fast at peaks and cheap at night.",
        "show": "all",
        "focus": [],
        "flows": ["quote", "loadtest", "metrics"]
      }
    ],
    "cheat": [
      ["Real-time", "persistent instances, ms latency"],
      ["Limits", "25 MB payload, 60 s response"],
      ["Pick instance", "Inference Recommender load test"],
      ["Scale on", "InvocationsPerInstance"],
      ["Bursts", "high-resolution concurrency, 10 s"],
      ["Avoid flapping", "longer ScaleInCooldown"],
      ["Idle gaps", "consider Serverless Inference"]
    ],
    "links": [
      {"to": "endpoint-autoscaling", "kind": "needs", "why": "Target tracking and scaling metrics, interactively."},
      {"to": "inference-options", "kind": "needs", "why": "Real-time, serverless, async and batch compared."},
      {"to": "deploy-guardrails", "kind": "next", "why": "Rolling out the next model version safely."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/inference-recommender.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/inference-recommender-load-test.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-prerequisites.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-add-code-define.html",
      "https://docs.aws.amazon.com/ec2/latest/instancetypes/ac.html"
    ]
  }
]);
