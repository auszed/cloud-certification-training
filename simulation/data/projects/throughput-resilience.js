addProjects([
  {
    "id": "throughput-resilience",
    "tag": "GENAI 23",
    "track": "GENAI",
    "domain": 3,
    "skills": ["3.2.1", "4.2.4"],
    "area": "Capacity",
    "title": "Throughput and resilience",
    "subtitle": "During the spring sale, the checkout assistant got 429 throttling errors on 14% of requests and riders abandoned carts. Spread on-demand traffic with an EU cross-Region inference profile, retry with backoff, reserve less quota per request, raise quotas, and buy Provisioned Throughput only where the load is steady.",
    "level": "Advanced",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "On-demand + provisioned"},
      {"label": "Scaling", "value": "Tokens per minute quotas"},
      {"label": "You pay for", "value": "Tokens, or model units per hour"},
      {"label": "You manage", "value": "Profiles, retries, capacity"}
    ],
    "zones": [
      {"id": "cap", "label": "CAPACITY", "from": [5.8, -1.6], "to": [11.7, 4.2], "tone": "d1", "labelAt": 0.5}
    ],
    "nodes": [
      {"id": "shoppers", "label": "Sale shoppers", "sub": "10x normal traffic", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "The spring sale brings ten times the usual chat traffic for three days, with sharp peaks when the newsletter goes out. Questions are about sizes, delivery dates and battery compatibility, and every slow answer risks an abandoned cart.",
        "steps": [
          "Peaks at 09:00 and 18:00",
          "Checkout questions need answers in seconds",
          "Data must stay in the EU"
        ]},
      {"id": "app", "label": "Checkout assistant", "sub": "Lambda", "shape": "cube", "tone": "d3", "at": [3.5, 3], "service": "lambda", "icon": "lambda",
        "info": "The assistant calls Converse through an EU inference profile. The client retries throttling and capacity errors with exponential backoff and jitter, and `maxTokens` matches real answer length because the full value is reserved from the quota when each request starts.",
        "steps": [
          "Standard retry mode with exponential backoff and jitter",
          "`maxTokens` 4,096 lowered to 700",
          "429 means quota exceeded, 503 means temporary capacity",
          "After retries fail: short apology and a link to the FAQ"
        ],
        "code": {"title": "retries and a realistic maxTokens", "src": "import boto3\nfrom botocore.config import Config\n\nrt = boto3.client(\"bedrock-runtime\", region_name=\"eu-central-1\",\n                  config=Config(retries={\"mode\": \"standard\", \"max_attempts\": 6}))\n\nresp = rt.converse(\n    modelId=EU_PROFILE_ID,              # geographic cross-Region profile\n    messages=conversation,\n    inferenceConfig={\"maxTokens\": 700},  # reserved from TPM at request start\n)"}},
      {"id": "profile", "label": "EU inference profile", "sub": "cross-Region", "shape": "cube", "tone": "accent", "at": [7, 3], "service": "cross-region-inference", "icon": "bedrock",
        "here": "The geographic EU cross-Region inference profile routes each request to a Region in the EU that has capacity, so a peak in one Region doesn't throttle the shop. Data stays inside the EU geography. A global profile would cost about 10% less but routes worldwide, which the shop's data rules don't allow.",
        "steps": [
          "Call from the source Region with the profile ID",
          "Requests stay within the EU geography",
          "SCPs must allow every destination Region in the profile",
          "Cross-Region TPM quota is separate from on-demand"
        ],
        "options": {"title": "Profile types", "items": [
          ["Geographic (EU)", "Stays in the geography: data residency."],
          ["Global", "All commercial Regions, about 10% cheaper."],
          ["Single Region", "No spreading: throttles first."]
        ]},
        "fit": ["Bursty on-demand traffic that must survive regional peaks"],
        "instead": ["Steady, mission-critical volume: Reserved tier or Provisioned Throughput"]},
      {"id": "regions", "label": "EU Regions", "sub": "destination Regions", "shape": "disc", "tone": "d1", "at": [10.5, 3], "icon": "bedrock",
        "info": "The profile lists the EU destination Regions it can route to. Bedrock picks one with capacity for each request. CloudTrail records which Region served a request, so audits can confirm it stayed in the EU.",
        "steps": [
          "Routing picked by Bedrock, per request",
          "Served Region visible in CloudTrail",
          "Blocking a destination Region in an SCP breaks routing"
        ]},
      {"id": "metrics", "label": "Throttle metrics", "sub": "CloudWatch", "shape": "disc", "tone": "d1", "at": [0, -0.5], "icon": "cloudwatch",
        "info": "CloudWatch shows throttled requests per model and how much of the TPM quota is in use. The team alarms well before the quota is reached and watches latency so retries don't hide a real problem.",
        "steps": [
          "InvocationThrottles per model or profile",
          "EstimatedTPMQuotaUsage against the quota",
          "InvocationLatency and TimeToFirstToken",
          "Alarm at 80% of TPM quota"
        ]},
      {"id": "quotas", "label": "Service Quotas", "sub": "TPM increase", "shape": "disc", "tone": "d2", "at": [3.5, -0.5], "icon": "cloudwatch",
        "info": "Before the next sale, the team asked for higher cross-Region and on-demand tokens-per-minute quotas for the model. Increases aren't automatic and aren't granted for Legacy models, so they check the model's lifecycle status and ask weeks ahead.",
        "steps": [
          "Cross-Region and on-demand TPM quotas requested together",
          "Adjustable quotas through Service Quotas",
          "Check the model is not Legacy or Deprecated",
          "Output tokens may burn quota faster on some models"
        ]},
      {"id": "pt", "label": "Provisioned Throughput", "sub": "product copy model", "shape": "cube", "tone": "d3", "at": [7, -0.5], "service": "provisioned-throughput", "icon": "bedrock",
        "info": "The fine-tuned product copy model writes descriptions all day at a steady rate. Provisioned Throughput buys model units, each a fixed number of input and output tokens per minute, billed hourly. A 1-month commitment is cheaper per hour than no commitment.",
        "steps": [
          "Model units sized from steady tokens per minute",
          "Commitment: none, 1 month or 6 months",
          "Billed hourly until deleted",
          "Inference profiles don't support it"
        ],
        "code": {"title": "buy model units", "src": "bedrock.create_provisioned_model_throughput(\n    provisionedModelName=\"product-copy-pt\",\n    modelId=PRODUCT_COPY_MODEL_ARN,\n    modelUnits=2,\n    commitmentDuration=\"OneMonth\",\n)"}},
      {"id": "reserved", "label": "On-demand vs reserved", "sub": "capacity choice", "shape": "slab", "tone": "d2", "at": [10.5, -0.5], "service": "bedrock-service-tiers", "icon": "bedrock",
        "info": "Chat traffic is spiky, so it stays on-demand: pay per token, spread with the cross-Region profile. Reserving capacity pays off only for steady volume. The Reserved tier starts at 100,000 input and 10,000 output tokens per minute and is arranged through the account team.",
        "steps": [
          "Spiky chat: on-demand plus cross-Region",
          "Steady custom model: Provisioned Throughput",
          "Steady, critical FM traffic: Reserved tier",
          "Review utilization monthly"
        ]}
    ],
    "flows": [
      {"id": "ask", "kind": "request", "path": ["shoppers", "app", "profile", "regions"]},
      {"id": "copy", "kind": "request", "path": ["app", "pt"]},
      {"id": "watch", "kind": "logs", "path": ["app", "metrics"]},
      {"id": "plan", "kind": "private", "path": ["quotas", "pt", "reserved"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Throttled at checkout",
        "caption": "On the first morning of the spring sale, the checkout assistant hit 429 ThrottlingException on 14% of requests. Riders got an error instead of a delivery date, and cart abandonment doubled. Every call went to one Region with a 4,096-token maxTokens, and nobody had checked the quotas before the sale.",
        "show": ["shoppers", "app", "metrics"],
        "focus": ["app"],
        "flows": ["watch"],
        "callout": {"node": "shoppers", "side": "bottom", "title": "Requirements", "lines": ["Survive 10x peaks", "Data stays in the EU", "Answers in seconds", "Pay for steady load only"]}
      },
      {
        "kind": "what",
        "title": "Quotas, profiles and provisioned capacity",
        "caption": "On-demand Bedrock inference is limited by tokens-per-minute quotas. The full maxTokens is reserved at the start of a request. A cross-Region inference profile spreads requests across Regions in a geography, or globally. Provisioned Throughput buys model units with a fixed throughput per hour, and the Reserved tier reserves capacity for steady, critical workloads.",
        "show": ["shoppers", "app", "profile", "regions", "pt"],
        "focus": ["profile"],
        "flows": ["ask", "copy"],
        "cards": [
          {"title": "TPM quotas", "text": "maxTokens reserved up front."},
          {"title": "Cross-Region", "text": "Geographic or global."},
          {"title": "Provisioned", "text": "Model units, hourly."},
          {"title": "Reserved tier", "text": "Steady, critical traffic."}
        ]
      },
      {
        "kind": "how",
        "title": "Spread, retry, reserve where steady",
        "caption": "The assistant now calls an EU geographic profile, so Bedrock routes each request to an EU Region with capacity. The client retries 429 and 503 errors with backoff and jitter, and maxTokens dropped to 700. Higher quotas were requested ahead of time. The steady product copy model runs on Provisioned Throughput, and CloudWatch alarms at 80% of the quota.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "copy", "watch", "plan"],
        "notes": {"profile": "Routes within the EU.", "app": "maxTokens 4,096 to 700."}
      },
      {
        "kind": "action",
        "title": "The summer sale",
        "caption": "At the summer sale, traffic peaked 12% higher than in spring. Throttled requests fell from 14% to 0.3%, and retries handled almost all of those. p95 latency stayed under 3 seconds. Lowering maxTokens alone freed about a third of the quota. Provisioned Throughput for the copy model ran at 81% average utilization, so the 1-month commitment paid off.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "watch"],
        "notes": {"metrics": "Throttles: 14% to 0.3%.", "pt": "81% utilization."},
        "callout": {"node": "metrics", "side": "right", "title": "Summer sale", "lines": ["Throttles: 0.3%", "p95 latency: < 3 s", "Peak: +12% vs spring"]}
      },
      {
        "kind": "features",
        "title": "Reliability details that matter",
        "caption": "A 429 ThrottlingException means your quota was exceeded. A 503 ServiceUnavailable means temporary capacity limits. Retry both with exponential backoff and jitter, but cap the attempts. Cross-Region quotas are separate from on-demand ones. SCPs that block unused Regions must allow every destination Region in the profile. Provisioned Throughput can't be used through inference profiles.",
        "show": "all",
        "focus": ["app", "profile", "quotas"],
        "flows": ["ask", "plan"],
        "cards": [
          {"title": "429 vs 503", "text": "Quota vs capacity."},
          {"title": "Backoff + jitter", "text": "Capped retries."},
          {"title": "SCPs", "text": "Allow destination Regions."},
          {"title": "maxTokens", "text": "Reserved per request."}
        ]
      },
      {
        "kind": "when",
        "title": "On-demand or provisioned",
        "caption": "Use on-demand for spiky or unpredictable traffic, with a geographic profile when data must stay in a region or a global profile when it needn't. Use Provisioned Throughput for steady load on a model that supports it, such as a custom model. Use the Reserved tier for steady, mission-critical foundation model traffic. Request quota increases before known peaks.",
        "show": "all",
        "focus": ["profile", "pt", "reserved"],
        "flows": [],
        "cards": [
          {"title": "Spiky", "text": "On-demand + cross-Region."},
          {"title": "Data residency", "text": "Geographic profile."},
          {"title": "Steady custom model", "text": "Provisioned Throughput."},
          {"title": "Known peak", "text": "Quota increase first."}
        ]
      },
      {
        "kind": "recap",
        "title": "Throughput in one picture",
        "caption": "The checkout assistant calls Bedrock through an EU geographic cross-Region profile, retries throttling with backoff and jitter, and reserves only 700 tokens per request. Quotas are raised before each sale and alarmed at 80%. The steady product copy model runs on Provisioned Throughput, while spiky chat stays on-demand.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "copy", "watch", "plan"]
      }
    ],
    "cheat": [
      ["429 ThrottlingException", "quota exceeded: backoff, raise quota"],
      ["503 ServiceUnavailable", "temporary capacity: retry"],
      ["Spread load, stay in EU", "geographic cross-Region profile"],
      ["Cheapest, no residency", "global cross-Region profile"],
      ["Hitting TPM early", "lower maxTokens"],
      ["Steady custom model", "Provisioned Throughput"],
      ["Watch quota", "EstimatedTPMQuotaUsage"]
    ],
    "links": [
      {"to": "endpoint-autoscaling", "kind": "vs", "why": "Scaling capacity on SageMaker endpoints."},
      {"to": "genai-cost", "kind": "next", "why": "What each capacity option costs."},
      {"to": "inference-options", "kind": "vs", "why": "Choosing how to serve a model."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/geographic-cross-region-inference.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/global-cross-region-inference.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
      "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_CreateProvisionedModelThroughput.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-runtime.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html",
      "https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html"
    ]
  }
]);
