addProjects([
  {
    "id": "token-bill",
    "tag": "GENAI 22",
    "track": "GENAI",
    "domain": 4,
    "skills": ["4.2.7", "4.2.9", "4.2.10"],
    "area": "GenAI cost",
    "title": "Cutting the token bill",
    "subtitle": "The Amazon Bedrock bill tripled in six months and nobody could say which app caused it. Tag every app with an application inference profile, read token metrics, then cut usage where it goes: prompt caching for long prompts, intelligent prompt routing, batch inference for nightly jobs, and the Flex tier for work that can wait.",
    "level": "Intermediate",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Usage optimization"},
      {"label": "Scaling", "value": "Per token, per request"},
      {"label": "You pay for", "value": "Input, output, cache tokens"},
      {"label": "You manage", "value": "Tags, prompts, tiers"}
    ],
    "zones": [
      {"id": "opt", "label": "USAGE OPTIMIZATIONS", "from": [5.8, -1.6], "to": [11.7, 4.2], "tone": "d1", "labelAt": 0.5}
    ],
    "nodes": [
      {"id": "apps", "label": "Four AI apps", "sub": "one AWS account", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "Support assistant, product copy tool, nightly review summaries and the FAQ chat all call Bedrock from one account. Until now the bill showed only a total per model.",
        "steps": [
          "Support assistant: long system prompt, many turns",
          "Review summaries: 40,000 reviews every night",
          "FAQ chat: simple questions on the largest model",
          "Evaluation jobs: weekly, not urgent"
        ]},
      {"id": "profiles", "label": "Inference profiles", "sub": "one per app", "shape": "cube", "tone": "accent", "at": [3.5, 3], "service": "application-inference-profiles", "icon": "bedrock",
        "here": "Each app now calls Bedrock through its own application inference profile with app and team tags. Activated as cost allocation tags, they split the bill per app in Cost Explorer, and CloudWatch token metrics show usage per profile.",
        "steps": [
          "Copy from a cross-Region profile to keep Region routing",
          "Tags: app, team, environment",
          "Activate the tags for cost allocation",
          "Apps pass the profile ARN as `modelId`"
        ],
        "code": {"title": "one profile per app", "src": "import boto3\n\nbedrock = boto3.client(\"bedrock\", region_name=\"eu-central-1\")\nprofile = bedrock.create_inference_profile(\n    inferenceProfileName=\"support-assistant\",\n    modelSource={\"copyFrom\": EU_NOVA_PRO_PROFILE_ARN},\n    tags=[{\"key\": \"app\", \"value\": \"support-assistant\"},\n          {\"key\": \"team\", \"value\": \"customer-care\"}],\n)\nSUPPORT_MODEL_ID = profile[\"inferenceProfileArn\"]"},
        "fit": ["Knowing which app, team or tenant spends what"],
        "instead": ["Separate AWS accounts per team when isolation is also needed"]},
      {"id": "metrics", "label": "Token metrics", "sub": "CloudWatch", "shape": "disc", "tone": "d1", "at": [0, -0.5], "icon": "cloudwatch",
        "info": "Bedrock publishes token counts per model ID, including inference profile IDs. The team graphs input, output and cache tokens per app, plus embedding tokens per knowledge base sync and vector storage size.",
        "steps": [
          "InputTokenCount, OutputTokenCount per profile",
          "CacheReadInputTokenCount, CacheWriteInputTokenCount",
          "Embedding tokens per sync; vector storage in GB",
          "Alarm: input tokens per request up 30%"
        ]},
      {"id": "costs", "label": "Cost per app", "sub": "Cost Explorer", "shape": "disc", "tone": "d1", "at": [3.5, -0.5], "icon": "cost-explorer",
        "info": "With tags active, Cost Explorer shows the split: the support assistant 46% of spend, review summaries 22%, FAQ chat 18%, evaluations 9%. A budget per app alerts its team.",
        "steps": [
          "Group by the app tag",
          "Budget per app with alerts",
          "Cost per 1,000 conversations as the team KPI"
        ]},
      {"id": "cache", "label": "Prompt caching", "sub": "support assistant", "shape": "cube", "tone": "d3", "at": [7, 3], "service": "prompt-caching", "icon": "bedrock",
        "info": "The support assistant resent a 6,000-token system prompt and policy text on every turn. A cache checkpoint after that static prefix lets Bedrock reuse it; cached reads cost less and return faster. The TTL resets on every hit.",
        "steps": [
          "Static content first, a cache point, then the dynamic part",
          "Minimum prefix size depends on the model",
          "Many models: 5-minute TTL; some also 1 hour",
          "Check CacheReadInputTokenCount to confirm hits"
        ],
        "code": {"title": "cache the static prefix", "src": "resp = rt.converse(\n    modelId=SUPPORT_MODEL_ID,\n    system=[{\"text\": SUPPORT_RULES_AND_POLICIES},   # 6,000 static tokens\n            {\"cachePoint\": {\"type\": \"default\"}}],\n    messages=conversation,                          # dynamic part\n)\nusage = resp[\"usage\"]   # includes cache read and write token counts"}},
      {"id": "router", "label": "Prompt router", "sub": "FAQ chat", "shape": "cube", "tone": "d3", "at": [10.5, 3], "service": "intelligent-prompt-routing", "icon": "bedrock",
        "info": "The FAQ chat sent every question to Nova Pro. An intelligent prompt router with Nova Lite and Nova Pro predicts which model will answer well and sends easy questions to the cheaper one. It's optimized for English prompts, so the German FAQ stays on a fixed model.",
        "steps": [
          "Fallback model plus a response quality difference",
          "Router ARN used as `modelId`",
          "70% of English FAQ prompts went to Nova Lite",
          "Response shows which model answered"
        ]},
      {"id": "batch", "label": "Batch inference", "sub": "nightly summaries", "shape": "cube", "tone": "d3", "at": [7, -0.5], "service": "bedrock-batch-inference", "icon": "bedrock",
        "info": "40,000 review summaries a night don't need instant answers. A batch inference job reads JSONL records from S3 and writes results back, at batch pricing instead of on-demand.",
        "steps": [
          "Records in InvokeModel or Converse format",
          "Not for provisioned models",
          "Tool calling only with the InvokeModel format",
          "Results ready before the morning"
        ]},
      {"id": "flex", "label": "Flex tier", "sub": "evaluations", "shape": "disc", "tone": "d2", "at": [10.5, -0.5], "service": "bedrock-service-tiers", "icon": "bedrock",
        "info": "Weekly evaluation runs and background agent tasks can wait longer for responses. The Flex service tier processes them at a discount; customer-facing chat stays on Standard, and checkout help uses Priority.",
        "steps": [
          "`service_tier`: reserved, priority, default or flex",
          "No tier set means Standard",
          "On-demand quota shared by priority, default and flex",
          "Reserved: separate capacity via the account team"
        ]}
    ],
    "flows": [
      {"id": "chat", "kind": "request", "path": ["apps", "profiles", "cache", "router"]},
      {"id": "offline", "kind": "request", "path": ["profiles", "batch", "flex"]},
      {"id": "spend", "kind": "logs", "path": ["profiles", "costs"]},
      {"id": "tokens", "kind": "logs", "path": ["profiles", "metrics"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Who spent it?",
        "caption": "The monthly Bedrock bill grew from 6,100 to 18,400 euros in six months. All four apps share one account, so the bill only showed spend per model. Finance asked which app to blame and the team couldn't say. They need cost per app first, then real reductions without making answers worse.",
        "show": ["apps", "metrics"],
        "focus": ["apps"],
        "flows": [],
        "callout": {"node": "apps", "side": "bottom", "title": "Requirements", "lines": ["Cost per app", "Find token waste", "Cut 40% or more", "Keep answer quality"]}
      },
      {
        "kind": "what",
        "title": "Where GenAI costs come from",
        "caption": "Foundation model inference is billed by tokens: input, output, and cache reads and writes, with prices that differ by model and service tier. RAG adds embedding tokens and vector storage. Costs grow with prompt length, conversation turns, model size and request volume, so you cut them by sending fewer or cheaper tokens to smaller or discounted capacity.",
        "show": ["apps", "profiles", "metrics", "costs"],
        "focus": ["profiles"],
        "flows": ["spend", "tokens"],
        "cards": [
          {"title": "Input tokens", "text": "Prompts, history, context."},
          {"title": "Output tokens", "text": "Usually pricier per token."},
          {"title": "Model and tier", "text": "Size and urgency set the price."},
          {"title": "RAG extras", "text": "Embeddings, vector storage."}
        ]
      },
      {
        "kind": "how",
        "title": "Measure per app, then optimize",
        "caption": "Every app calls Bedrock through its own tagged application inference profile, so Cost Explorer and CloudWatch show spend and tokens per app. Then each app gets the right fix: prompt caching for the support assistant's long static prefix, a prompt router for the FAQ chat, batch inference for nightly summaries, and the Flex tier for evaluations.",
        "show": "all",
        "focus": [],
        "flows": ["chat", "offline", "spend", "tokens"],
        "notes": {"profiles": "Tags split the bill per app.", "cache": "6,000-token prefix cached."}
      },
      {
        "kind": "action",
        "title": "From 18,400 to 7,900 euros",
        "caption": "The tags showed the support assistant at 46% of spend. With caching, 78% of its input tokens became cache reads and its cost fell 58%. The router moved 70% of English FAQ prompts to Nova Lite with no drop in rated quality. Batch inference and the Flex tier cut the offline work. The next month's bill was 7,900 euros, 57% lower.",
        "show": "all",
        "focus": [],
        "flows": ["chat", "offline"],
        "notes": {"cache": "78% of input tokens from cache.", "router": "70% of English FAQ to Nova Lite."},
        "callout": {"node": "metrics", "side": "right", "title": "Monthly bill", "lines": ["Before: 18,400 euros", "After: 7,900 euros", "Support assistant: -58%"]}
      },
      {
        "kind": "features",
        "title": "Watching AI-specific cost patterns",
        "caption": "Track tokens per request, not just total spend: a growing conversation history or a bigger retrieved context shows up there first. Watch cache read versus write tokens to confirm caching works. Count embedding tokens per knowledge base sync and keep syncs incremental. Watch vector storage growth and pick dimensions carefully. Alarm on sudden changes per app.",
        "show": "all",
        "focus": ["metrics", "costs", "cache"],
        "flows": ["tokens", "spend"],
        "cards": [
          {"title": "Tokens per request", "text": "Catches prompt growth."},
          {"title": "Cache hit ratio", "text": "Read vs write tokens."},
          {"title": "Embeddings", "text": "Tokens per sync, incremental."},
          {"title": "Vector storage", "text": "GB and dimensions."}
        ]
      },
      {
        "kind": "when",
        "title": "Which optimization fits",
        "caption": "Use prompt caching when many requests share a long static prefix. Use intelligent prompt routing when easy and hard English prompts mix in one app. Use batch inference for large offline jobs. Use the Flex tier for work that can wait, Priority for latency-critical requests, and Reserved for steady, mission-critical volume. Use smaller or distilled models when quality allows.",
        "show": "all",
        "focus": ["cache", "router", "batch", "flex"],
        "flows": [],
        "cards": [
          {"title": "Caching", "text": "Long shared prefixes."},
          {"title": "Routing", "text": "Mixed easy and hard prompts."},
          {"title": "Batch", "text": "Large offline jobs."},
          {"title": "Tiers", "text": "Flex, Standard, Priority, Reserved."}
        ]
      },
      {
        "kind": "recap",
        "title": "The token bill in one picture",
        "caption": "Each app calls Bedrock through a tagged application inference profile, so cost and tokens are visible per app. The support assistant caches its static prefix, the FAQ chat uses a prompt router, nightly summaries run as batch inference, and evaluations use the Flex tier. Token metrics and budgets keep watch, and the bill fell by 57%.",
        "show": "all",
        "focus": [],
        "flows": ["chat", "offline", "spend", "tokens"]
      }
    ],
    "cheat": [
      ["Cost per app", "application inference profiles + tags"],
      ["Long static prefix", "prompt caching (cachePoint)"],
      ["Easy vs hard prompts", "intelligent prompt routing"],
      ["Big offline job", "batch inference"],
      ["Can wait", "Flex tier"],
      ["Must be fast", "Priority tier"],
      ["Cache working?", "CacheReadInputTokenCount"]
    ],
    "links": [
      {"to": "genai-cost", "kind": "needs", "why": "How token pricing adds up."},
      {"to": "genai-observability", "kind": "next", "why": "Dashboards for token metrics."},
      {"to": "inference-options", "kind": "vs", "why": "Cost levers for SageMaker hosting."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles-create.html",
      "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_CreateInferenceProfile.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html"
    ]
  }
]);
