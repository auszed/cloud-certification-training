addProjects([
  {
    "id": "genai-dashboard",
    "tag": "GENAI 24",
    "track": "GENAI",
    "domain": 4,
    "skills": ["4.1.1", "4.2.3"],
    "area": "Observability",
    "title": "GenAI observability dashboard",
    "subtitle": "Riders complained that the support assistant had become vague, but every graph looked green. Turn on model invocation logging, use CloudWatch generative AI observability and one dashboard for latency, tokens, errors and quality, score a weekly sample of real answers with Amazon Bedrock Evaluations, and alarm when questions drift.",
    "level": "Intermediate",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Managed monitoring"},
      {"label": "Scaling", "value": "Per metric, log GB, eval job"},
      {"label": "You pay for", "value": "Logs, dashboards, judge tokens"},
      {"label": "You manage", "value": "Widgets, alarms, samples"}
    ],
    "zones": [
      {"id": "cw", "label": "CLOUDWATCH", "from": [5.8, -1.6], "to": [11.7, 4.2], "tone": "d1", "labelAt": 0.5}
    ],
    "nodes": [
      {"id": "riders", "label": "Riders", "sub": "support chat", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "About 6,000 support conversations a day. In March, thumbs-down ratings rose from 6% to 11%, and riders said answers had become vague. The operations dashboard only showed invocations and errors, both normal.",
        "steps": [
          "Thumbs up or down on each answer",
          "Complaints: vague and generic answers",
          "Nothing in the old dashboard explained it"
        ]},
      {"id": "models", "label": "Support assistant", "sub": "Bedrock Converse", "shape": "cube", "tone": "d3", "at": [3.5, 3], "icon": "bedrock",
        "info": "The assistant calls Bedrock through its inference profile and passes request metadata such as the app and the conversation channel. With invocation logging on, every request and response is recorded with its token counts.",
        "steps": [
          "Invocation logging on for text",
          "Small bodies to CloudWatch Logs, large ones to S3",
          "`requestMetadata` tags each call with app and channel"
        ],
        "code": {"title": "turn on invocation logging", "src": "import boto3\n\nbedrock = boto3.client(\"bedrock\")\nbedrock.put_model_invocation_logging_configuration(loggingConfig={\n    \"cloudWatchConfig\": {\n        \"logGroupName\": \"/bedrock/invocations\",\n        \"roleArn\": LOGGING_ROLE_ARN,\n        \"largeDataDeliveryS3Config\": {\"bucketName\": LOG_BUCKET,\n                                      \"keyPrefix\": \"large\"}},\n    \"s3Config\": {\"bucketName\": LOG_BUCKET, \"keyPrefix\": \"invocations\"},\n    \"textDataDeliveryEnabled\": True,\n    \"imageDataDeliveryEnabled\": False,\n    \"embeddingDataDeliveryEnabled\": False,\n})"}},
      {"id": "genaiobs", "label": "GenAI observability", "sub": "CloudWatch", "shape": "cube", "tone": "accent", "at": [7, 3], "service": "cloudwatch-genai-observability", "icon": "cloudwatch",
        "here": "CloudWatch generative AI observability gives a ready-made Model Invocations view: invocations, token use per query, latency with P90 and P99, errors and throttles, plus a table of logged prompts and responses. The team found the cause there in an hour: answers had become 40% shorter after a prompt change.",
        "steps": [
          "Model Invocations dashboard for any Bedrock model",
          "Token use: total, per query, input, output",
          "Latency average, P90, P99; errors and throttles",
          "Invocation log table with prompts and responses"
        ],
        "fit": ["Seeing usage, latency and the actual content in one place"],
        "instead": ["Agents on AgentCore: the AgentCore view adds sessions, tools and memory"]},
      {"id": "dashboard", "label": "Team dashboard", "sub": "PutDashboard", "shape": "slab", "tone": "d2", "at": [10.5, 3], "icon": "cloudwatch",
        "info": "One dashboard per assistant, stored as code, puts operations and quality side by side: latency, throttles, tokens per request, thumbs-down rate, the weekly judge scores and the drift metric. The dashboard JSON lives in the repository and is deployed with PutDashboard.",
        "steps": [
          "Row 1: invocations, P99 latency, throttles",
          "Row 2: tokens per request, cache reads",
          "Row 3: thumbs-down rate, judge scores",
          "Row 4: question drift, guardrail interventions"
        ],
        "code": {"title": "dashboard as code (one widget)", "src": "import json\n\ncw = boto3.client(\"cloudwatch\")\nwidget = {\"type\": \"metric\", \"width\": 12, \"height\": 6, \"properties\": {\n    \"title\": \"Support assistant latency\",\n    \"metrics\": [[\"AWS/Bedrock\", \"InvocationLatency\", \"ModelId\", SUPPORT_PROFILE_ID,\n                 {\"stat\": \"p99\"}]],\n    \"period\": 300, \"region\": \"eu-central-1\"}}\ncw.put_dashboard(DashboardName=\"support-assistant\",\n                 DashboardBody=json.dumps({\"widgets\": [widget]}))"}},
      {"id": "logs", "label": "Invocation logs", "sub": "S3", "shape": "disc", "tone": "d1", "at": [0, -0.5], "service": "model-invocation-logging", "icon": "s3",
        "info": "Gzipped JSON log records in S3 keep every prompt, response, model ID, caller identity and token count. They contain customer text, so the bucket is encrypted with KMS, access is limited to two roles, and a lifecycle rule deletes records after 90 days.",
        "steps": [
          "Fields: modelId, identity.arn, input and output token counts",
          "KMS encryption and restricted access",
          "Lifecycle rule: delete after 90 days"
        ]},
      {"id": "evals", "label": "Weekly quality check", "sub": "Bedrock Evaluations", "shape": "cube", "tone": "d3", "at": [3.5, -0.5], "service": "bedrock-evaluations", "icon": "bedrock",
        "info": "Every Monday, a job samples 300 logged conversations and runs an LLM-as-a-judge evaluation on them, bringing the logged responses instead of generating new ones. Helpfulness, completeness and harmfulness scores go to CloudWatch as custom metrics.",
        "steps": [
          "300 conversations sampled from the logs",
          "Logged answers supplied as `modelResponses`",
          "Judge metrics: Helpfulness, Completeness, Harmfulness",
          "Scores published as custom metrics"
        ],
        "code": {"title": "one record of the weekly dataset", "src": "record = {\n    \"prompt\": logged[\"question\"],\n    \"modelResponses\": [{\n        \"response\": logged[\"answer\"],\n        \"modelIdentifier\": \"support-assistant-prod\"}],\n}\n# job metrics: Builtin.Helpfulness, Builtin.Completeness, Builtin.Harmfulness"}},
      {"id": "drift", "label": "Question drift", "sub": "Lambda, daily", "shape": "cube", "tone": "d3", "at": [7, -0.5], "service": "lambda", "icon": "lambda",
        "info": "A daily job embeds the day's questions and compares them with a baseline from the launch month. It publishes the share of questions far from every known topic as a custom metric. When the new cargo e-bike launched, that share jumped from 4% to 19%: the knowledge base had no cargo pages.",
        "steps": [
          "Embed today's questions",
          "Distance to the nearest baseline topic",
          "Publish OffTopicShare with PutMetricData",
          "Rebuild the baseline after each content update"
        ]},
      {"id": "alarms", "label": "Alarms", "sub": "CloudWatch", "shape": "disc", "tone": "d2", "at": [10.5, -0.5], "icon": "cloudwatch-alarm",
        "info": "Alarms cover operations and quality, and each one names an owner and a runbook. Quality alarms open a ticket for the content team instead of paging someone at night.",
        "steps": [
          "P99 latency above 6 s for 15 minutes: page",
          "InvocationThrottles above 1%: page",
          "Helpfulness down 10% week over week: ticket",
          "OffTopicShare above 10%: ticket"
        ]}
    ],
    "flows": [
      {"id": "ask", "kind": "request", "path": ["riders", "models", "genaiobs", "dashboard"]},
      {"id": "record", "kind": "logs", "path": ["models", "logs"]},
      {"id": "judge", "kind": "logs", "path": ["logs", "evals", "drift"]},
      {"id": "alert", "kind": "private", "path": ["drift", "alarms"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Green graphs, unhappy riders",
        "caption": "In March, thumbs-down ratings on the support assistant nearly doubled and riders called its answers vague. The operations dashboard showed invocations and errors, both normal. Nobody logged prompts or responses, so the team couldn't see what riders actually got. They need to see quality, not just uptime.",
        "show": ["riders", "models", "dashboard"],
        "focus": ["models"],
        "flows": [],
        "callout": {"node": "riders", "side": "bottom", "title": "Requirements", "lines": ["See real answers", "Track quality weekly", "Detect new topics", "One dashboard"]}
      },
      {
        "kind": "what",
        "title": "What to watch in a GenAI app",
        "caption": "Classic metrics like invocations, latency, errors and throttles show if the app works. GenAI apps also need tokens per request, the actual prompts and responses, quality scores and drift in what users ask. Model invocation logging records the content, CloudWatch generative AI observability shows usage and logs together, and evaluations score quality.",
        "show": ["models", "genaiobs", "logs", "evals"],
        "focus": ["genaiobs"],
        "flows": ["record"],
        "cards": [
          {"title": "Operations", "text": "Latency, errors, throttles."},
          {"title": "Usage", "text": "Tokens per request."},
          {"title": "Content", "text": "Logged prompts and answers."},
          {"title": "Quality + drift", "text": "Judge scores, new topics."}
        ]
      },
      {
        "kind": "how",
        "title": "Log, view, score, alarm",
        "caption": "Invocation logging writes every prompt and response to CloudWatch Logs and S3. The GenAI observability view shows tokens, latency and the log table. Each Monday, an LLM-as-a-judge evaluation scores 300 logged answers, and a daily job measures how far new questions are from known topics. Both publish metrics to one team dashboard with alarms.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "record", "judge", "alert"],
        "notes": {"evals": "300 logged answers per week.", "drift": "Share of off-topic questions."}
      },
      {
        "kind": "action",
        "title": "Two problems found",
        "caption": "The log table showed it in an hour: answers had become 40% shorter after a prompt change. Rolling it back raised Helpfulness from 0.71 to 0.86 and brought thumbs-down back to 6%. In May, the drift metric rose from 4% to 19% the week the cargo e-bike launched. The content team added cargo pages before complaints arrived.",
        "show": "all",
        "focus": [],
        "flows": ["judge", "alert"],
        "notes": {"evals": "Helpfulness 0.71 to 0.86.", "drift": "4% to 19% at the cargo launch."},
        "callout": {"node": "logs", "side": "right", "title": "Findings", "lines": ["Answers 40% shorter", "Helpfulness: 0.86", "Cargo topic gap found"]}
      },
      {
        "kind": "features",
        "title": "Dashboard design that helps",
        "caption": "Put operations and quality on the same dashboard so a change in one explains the other. Use P99 latency, not just the average. Show tokens per request to catch prompt growth. Store the dashboard JSON in the repository. Logs hold customer text, so encrypt them, restrict access and set retention. Large bodies only go to S3.",
        "show": "all",
        "focus": ["dashboard", "logs", "alarms"],
        "flows": ["record", "alert"],
        "cards": [
          {"title": "Side by side", "text": "Operations next to quality."},
          {"title": "Percentiles", "text": "P90 and P99 latency."},
          {"title": "As code", "text": "PutDashboard from the repo."},
          {"title": "Private logs", "text": "KMS, access, retention."}
        ]
      },
      {
        "kind": "when",
        "title": "Which signal for which question",
        "caption": "Is it up and fast? Use runtime metrics and alarms. What did users actually get? Use invocation logs and the observability log table. Are answers still good? Run scheduled evaluations on sampled real traffic. Are users asking new things? Track drift in question embeddings. For agents on AgentCore, add the AgentCore observability view.",
        "show": "all",
        "focus": ["genaiobs", "evals", "drift"],
        "flows": [],
        "cards": [
          {"title": "Up and fast", "text": "Runtime metrics."},
          {"title": "What users got", "text": "Invocation logs."},
          {"title": "Still good", "text": "Scheduled evaluations."},
          {"title": "New questions", "text": "Embedding drift."}
        ]
      },
      {
        "kind": "recap",
        "title": "Observability in one picture",
        "caption": "Every support assistant call is logged to CloudWatch Logs and S3. CloudWatch generative AI observability shows tokens, latency and the actual answers. A weekly Bedrock evaluation scores 300 logged answers, a daily job tracks question drift, and one dashboard with alarms shows operations and quality side by side.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "record", "judge", "alert"]
      }
    ],
    "cheat": [
      ["Record prompts and answers", "model invocation logging"],
      ["Large bodies, images", "S3 destination only"],
      ["Ready-made GenAI view", "CloudWatch GenAI observability"],
      ["Score real answers", "evaluation with modelResponses"],
      ["New user topics", "embedding drift metric"],
      ["Dashboard as code", "PutDashboard"],
      ["Tail latency", "P99, not average"]
    ],
    "links": [
      {"to": "genai-observability", "kind": "needs", "why": "The signals a GenAI app should emit."},
      {"to": "drift-detection", "kind": "needs", "why": "How drift is measured."},
      {"to": "genai-scoring", "kind": "vs", "why": "Judge metrics for answer quality."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/GenAI-observability.html",
      "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/create_dashboard.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
      "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_LoggingConfig.html",
      "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_CloudWatchConfig.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-prompt-datasets-judge.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-metrics.html"
    ]
  }
]);
