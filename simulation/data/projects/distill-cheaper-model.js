addProjects([
  {
    "id": "distill-cheaper-model",
    "tag": "GENAI 13",
    "track": "GENAI",
    "domain": 2,
    "skills": ["1.2.9", "2.1.7"],
    "area": "Model distillation",
    "title": "Distill a cheaper model",
    "subtitle": "The part finder turns every search question into a structured query with Amazon Nova Pro: accurate, but slow at peak and the biggest line on the AI bill. Use Amazon Bedrock Model Distillation to teach Nova Micro the same task from production invocation logs, then weigh accuracy, latency and cost.",
    "level": "Advanced",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Managed distillation"},
      {"label": "Scaling", "value": "On-demand deployment"},
      {"label": "You pay for", "value": "Training, teacher calls, inference"},
      {"label": "You manage", "value": "Logs, filters, evaluation"}
    ],
    "zones": [
      {"id": "distill", "label": "MODEL DISTILLATION", "from": [9.3, -3.0], "to": [11.7, 4.2], "tone": "d1", "labelAt": 0}
    ],
    "nodes": [
      {"id": "shoppers", "label": "Shoppers", "sub": "search box", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "Shoppers type questions like \"11-speed chain for a Shimano GRX, not too heavy\". About 1.2 million a month, with sharp peaks on Sunday evenings and during sales.",
        "steps": [
          "Free-text questions about parts",
          "Expect results in under a second",
          "Peaks at four times the weekday average"
        ]},
      {"id": "app", "label": "Part finder", "sub": "Lambda", "shape": "cube", "tone": "d3", "at": [3.5, 3], "service": "lambda", "icon": "lambda",
        "info": "The part finder asks a model to turn the question into a JSON query: category, speeds, brand, standard, and limits like weight or price. Search then runs on that query. Every call is tagged with request metadata so it can be found in the invocation logs later.",
        "steps": [
          "Output: JSON with category, constraints and sort order",
          "`requestMetadata` tags each call with the task name",
          "Switched from teacher to student after evaluation"
        ],
        "code": {"title": "tag each call for later distillation", "src": "import boto3\n\nrt = boto3.client(\"bedrock-runtime\")\nresp = rt.converse(\n    modelId=\"us.amazon.nova-pro-v1:0\",\n    system=[{\"text\": PART_FINDER_SYSTEM_PROMPT}],\n    messages=[{\"role\": \"user\", \"content\": [{\"text\": question}]}],\n    requestMetadata={\"task\": \"part-finder\", \"channel\": \"web\"},\n)\nquery = resp[\"output\"][\"message\"][\"content\"][0][\"text\"]"}},
      {"id": "teacher", "label": "Nova Pro", "sub": "teacher", "shape": "cube", "tone": "d3", "at": [7, -0.5], "service": "amazon-nova", "icon": "nova",
        "info": "Nova Pro gets 95% of queries exactly right, but its latency rises at peak and its token price is far higher than a small model's. It becomes the teacher: the quality the student should reach.",
        "steps": [
          "Exact-match accuracy: 95%",
          "p90 latency at peak: 2.8 s",
          "Supported teacher for Nova Lite and Nova Micro students"
        ]},
      {"id": "logs", "label": "Invocation logs", "sub": "S3", "shape": "stack", "tone": "muted", "at": [10.5, -0.5], "service": "model-invocation-logging", "icon": "s3-bucket",
        "info": "Model invocation logging writes every prompt and response, with its request metadata, to S3. Months of real part-finder traffic answered by the teacher become the training data, with no labeling work.",
        "steps": [
          "Logging enabled with an S3 destination",
          "Filter by request metadata: task = part-finder",
          "At least 100 prompt-response pairs from exactly the teacher model"
        ]},
      {"id": "distiller", "label": "Distillation job", "sub": "teacher to student", "shape": "cube", "tone": "accent", "at": [10.5, 3], "service": "model-distillation", "icon": "bedrock",
        "here": "A distillation job fine-tunes the student on teacher responses. It can use prompt-response pairs from the logs as they are, or use only the prompts and let the teacher generate fresh responses, sometimes with data synthesis that adds teacher inference charges.",
        "steps": [
          "Student: Nova Micro; teacher: Nova Pro, same Region",
          "`usePromptResponse: true` reuses logged answers",
          "`requestMetadataFilters` selects only part-finder calls",
          "Result is a private custom model only you can use"
        ],
        "options": {"title": "Training data sources", "items": [
          ["Your prompts", "Teacher generates responses; can add synthesis."],
          ["Logs: prompts only", "Teacher re-answers logged prompts."],
          ["Logs: prompt-response pairs", "Logged teacher answers used as is."]
        ]},
        "code": {"title": "distill from production logs", "src": "bedrock.create_model_customization_job(\n    jobName=\"part-finder-distill-2026-11\",\n    customModelName=\"part-finder-micro-2026-11\",\n    roleArn=DISTILL_ROLE_ARN,\n    baseModelIdentifier=\"amazon.nova-micro-v1:0:128k\",\n    customizationType=\"DISTILLATION\",\n    trainingDataConfig={\"invocationLogsConfig\": {\n        \"usePromptResponse\": True,\n        \"invocationLogSource\": {\"s3Uri\": \"s3://shop-bedrock-logs/AWSLogs/\"},\n        \"requestMetadataFilters\": {\"equals\": {\"task\": \"part-finder\"}}}},\n    outputDataConfig={\"s3Uri\": \"s3://shop-ft/distill/\"},\n    customizationConfig={\"distillationConfig\": {\"teacherModelConfig\": {\n        \"teacherModelIdentifier\": \"amazon.nova-pro-v1:0\",\n        \"maxResponseLengthForInference\": 1000}}},\n)"},
        "fit": ["A narrow, high-volume task where a big model is accurate but too slow or costly"],
        "instead": ["Broad open-ended tasks: keep the larger model", "No teacher outputs and good labels: supervised fine-tuning"]},
      {"id": "student", "label": "Distilled Nova Micro", "sub": "on-demand deployment", "shape": "cube", "tone": "d1", "at": [7, 3], "icon": "nova",
        "info": "The distilled model runs behind a custom model deployment with on-demand pricing. It reaches nearly the teacher's accuracy on this one task, at a fraction of the latency and cost.",
        "steps": [
          "Exact-match accuracy: 93% (base Nova Micro: 81%)",
          "p90 latency at peak: 0.9 s",
          "Teacher stays as fallback for low-confidence queries"
        ]},
      {"id": "compare", "label": "Trade-off check", "sub": "held-out questions", "shape": "slab", "tone": "d2", "at": [3.5, -0.5], "service": "bedrock-evaluations", "icon": "bedrock",
        "info": "Before switching, 2,000 held-out questions with checked answers go through teacher, base student and distilled student. The team compares accuracy, p90 latency and cost per 1,000 queries side by side and agrees the acceptable accuracy loss in advance.",
        "steps": [
          "Accuracy: exact match of the JSON query",
          "Latency: p50 and p90 under peak load",
          "Cost: tokens per query times price",
          "Rule: switch if accuracy loss is 3 points or less"
        ]}
    ],
    "flows": [
      {"id": "serve", "kind": "request", "path": ["shoppers", "app", "student"]},
      {"id": "before", "kind": "request", "path": ["app", "teacher"]},
      {"id": "log", "kind": "logs", "path": ["teacher", "logs"]},
      {"id": "train", "kind": "ingest", "path": ["logs", "distiller", "student"]},
      {"id": "check", "kind": "retrieval", "path": ["compare", "student"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Accurate, slow and expensive",
        "caption": "The part finder sends every search question to Nova Pro to build a structured query. It's right 95% of the time, but at Sunday peaks the p90 latency hits 2.8 seconds and shoppers bounce. It's also the largest item on the AI bill. A small model is fast and cheap, but out of the box it gets only 81% right.",
        "show": ["shoppers", "app", "teacher"],
        "focus": ["teacher"],
        "flows": ["before"],
        "callout": {"node": "shoppers", "side": "right", "title": "Requirements", "lines": ["Near Pro accuracy", "p90 under 1 s", "Much lower cost", "No labeling work"]}
      },
      {
        "kind": "what",
        "title": "Model distillation",
        "caption": "Distillation transfers a large teacher model's skill on your task to a smaller student model. Amazon Bedrock Model Distillation takes your prompts, or your invocation logs, gets the teacher's responses and fine-tunes the student on them in one managed job. The result is a private custom model that is faster and cheaper for that task.",
        "show": ["teacher", "logs", "distiller", "student"],
        "focus": ["distiller"],
        "flows": ["log", "train"],
        "cards": [
          {"title": "Teacher", "text": "Large, accurate: Nova Pro."},
          {"title": "Student", "text": "Small, fast: Nova Micro."},
          {"title": "Data", "text": "Your prompts or invocation logs."},
          {"title": "Output", "text": "Private custom model."}
        ]
      },
      {
        "kind": "how",
        "title": "Learn from production traffic",
        "caption": "Every part-finder call carries request metadata and is logged to S3. A distillation job filters the logs for the part-finder task and fine-tunes Nova Micro on Nova Pro's logged answers. A trade-off check on held-out questions compares accuracy, latency and cost; the distilled model then serves traffic through an on-demand deployment.",
        "show": "all",
        "focus": [],
        "flows": ["before", "log", "train", "check"],
        "notes": {"logs": "Filtered by requestMetadata task = part-finder.", "distiller": "usePromptResponse: logged teacher answers."}
      },
      {
        "kind": "action",
        "title": "The numbers side by side",
        "caption": "On 2,000 held-out questions, the distilled Nova Micro gets 93% exactly right: 2 points below Nova Pro and 12 above the base Micro. p90 latency at peak falls from 2.8 to 0.9 seconds and cost per 1,000 queries drops by about 85%. Within the agreed 3-point rule, the part finder switches over, with Nova Pro kept as a fallback for queries the student marks as unsure.",
        "show": "all",
        "focus": [],
        "flows": ["serve", "check"],
        "notes": {"student": "93% accurate, p90 0.9 s.", "compare": "Within the 3-point accuracy rule."},
        "callout": {"node": "compare", "side": "left", "title": "Pro vs distilled Micro", "lines": ["Accuracy: 95% vs 93%", "p90: 2.8 s vs 0.9 s", "Cost: about -85%"]}
      },
      {
        "kind": "features",
        "title": "Weighing performance, latency and cost",
        "caption": "Bigger models are usually more accurate but slower and pricier per token. Decide what matters before testing: an accuracy floor, a latency target and a budget. Measure all three on the same held-out set, at realistic load. Distillation works best for narrow, repeated tasks; tag calls with request metadata early so the logs are ready. Re-distill when the task or teacher changes.",
        "show": "all",
        "focus": ["compare", "logs", "student"],
        "flows": ["check", "log"],
        "cards": [
          {"title": "Agree targets", "text": "Accuracy floor, latency, budget."},
          {"title": "Same test set", "text": "Compare all models fairly."},
          {"title": "Narrow tasks", "text": "Where distillation shines."},
          {"title": "Tag early", "text": "requestMetadata on every call."}
        ]
      },
      {
        "kind": "when",
        "title": "Which way to cut cost and latency",
        "caption": "Distill when a large model is accurate on a narrow task and you need it faster and cheaper. Try a smaller model with a better prompt first; sometimes it's enough. Use prompt caching or batch inference when the cost is repeated context or offline work. Use intelligent prompt routing to send easy requests to a smaller model automatically.",
        "show": "all",
        "focus": ["distiller"],
        "flows": [],
        "cards": [
          {"title": "Distillation", "text": "Teacher skill in a small model."},
          {"title": "Smaller model", "text": "Try with a better prompt first."},
          {"title": "Caching, batch", "text": "Repeated context, offline jobs."},
          {"title": "Prompt routing", "text": "Easy requests to small models."}
        ]
      },
      {
        "kind": "recap",
        "title": "Distillation in one picture",
        "caption": "Part-finder calls to Nova Pro are tagged and logged to S3. A distillation job uses those logged teacher answers to fine-tune Nova Micro. A trade-off check confirms 93% accuracy, a third of the latency and about 85% lower cost, and the distilled model now serves shoppers through an on-demand deployment.",
        "show": "all",
        "focus": [],
        "flows": ["serve", "log", "train", "check"]
      }
    ],
    "cheat": [
      ["Big model skill, small cost", "model distillation"],
      ["Teacher / student", "Nova Pro / Nova Micro"],
      ["Data from production", "invocation logs in S3"],
      ["Select calls", "requestMetadataFilters"],
      ["Reuse answers", "usePromptResponse: true"],
      ["Minimum pairs", "100 from the teacher"],
      ["Decide", "accuracy vs latency vs cost"]
    ],
    "links": [
      {"to": "fm-customization", "kind": "needs", "why": "Where distillation fits among customization options."},
      {"to": "genai-cost", "kind": "vs", "why": "Other ways to cut token cost."},
      {"to": "genai-scoring", "kind": "next", "why": "Comparing teacher and student fairly."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/prequisites-model-distillation.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/distillation-data-prep-option-2.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/submit-model-distillation-job.html",
      "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_DistillationConfig.html",
      "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_InvocationLogsConfig.html"
    ]
  }
]);
