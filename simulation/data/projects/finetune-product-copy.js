addProjects([
  {
    "id": "finetune-product-copy",
    "tag": "GENAI 12",
    "track": "GENAI",
    "domain": 1,
    "skills": ["1.2.9", "2.1.2", "1.3.6", "3.3.10"],
    "area": "Fine-tuning",
    "title": "Fine-tune product copy",
    "subtitle": "Long few-shot prompts still produce product descriptions that don't sound like the shop. Fine-tune Amazon Nova Lite on approved copy instead: validate and screen every training pair, run the customization job from a pipeline, and swap versions behind one on-demand deployment.",
    "level": "Advanced",
    "minutes": 14,
    "chips": [
      {"label": "Service model", "value": "Managed customization"},
      {"label": "Scaling", "value": "On-demand deployment"},
      {"label": "You pay for", "value": "Training tokens, inference"},
      {"label": "You manage", "value": "Data, hyperparameters, versions"}
    ],
    "zones": [
      {"id": "custom", "label": "MODEL CUSTOMIZATION", "from": [5.8, -2.4], "to": [11.7, 0.6], "tone": "d1", "labelAt": 0.45}
    ],
    "nodes": [
      {"id": "writers", "label": "Copywriters", "sub": "and merchandisers", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "Three copywriters can't keep up with 600 new products a month. A model drafts descriptions from the spec sheet, but even with a long prompt and ten examples the drafts sound generic and need heavy editing.",
        "steps": [
          "Brand voice: short, practical, a little dry",
          "Fixed structure: hook, three benefits, fit notes",
          "Writers edit drafts instead of writing from scratch"
        ]},
      {"id": "raw", "label": "Approved copy", "sub": "1,400 pairs in S3", "shape": "stack", "tone": "muted", "at": [0, -0.5], "icon": "s3-bucket",
        "info": "Years of published descriptions, each paired with the spec sheet it was written from. This is exactly the behavior the shop wants: spec in, on-brand description out.",
        "steps": [
          "Spec sheet (input) and published description (output)",
          "Exported from the product information system",
          "Includes old copy written before the 2024 style guide"
        ]},
      {"id": "validate", "label": "Validate + screen", "sub": "Lambda", "shape": "cube", "tone": "d3", "at": [3.5, -0.5], "service": "lambda", "icon": "lambda",
        "info": "Before any training, a Lambda function checks every prompt-response pair: valid format, roles in order, length limits, no reserved keywords, no duplicates, no pre-2024 style. It screens each pair with Amazon Bedrock Guardrails for harmful content and personal data, then writes training and validation files.",
        "steps": [
          "Schema: `bedrock-conversation-2024`, user turn first, assistant last",
          "Drop duplicates, pre-2024 copy, and pairs over the token limit",
          "Reject reserved words such as `User:` or `Bot:` in prompts",
          "`ApplyGuardrail` screens for harmful content and names or emails",
          "Split 90/10 into train.jsonl and validation.jsonl"
        ],
        "code": {"title": "one training record and the safety screen", "src": "record = {\n  \"schemaVersion\": \"bedrock-conversation-2024\",\n  \"system\": [{\"text\": \"Write a product description in the shop's voice.\"}],\n  \"messages\": [\n    {\"role\": \"user\", \"content\": [{\"text\": spec_sheet}]},\n    {\"role\": \"assistant\", \"content\": [{\"text\": approved_copy}]}]}\n\ncheck = rt.apply_guardrail(\n    guardrailIdentifier=SCREEN_ID, guardrailVersion=\"3\", source=\"OUTPUT\",\n    content=[{\"text\": {\"text\": approved_copy}}])\nkeep = check[\"action\"] == \"NONE\""}},
      {"id": "sfn", "label": "Training pipeline", "sub": "Step Functions", "shape": "disc", "tone": "d2", "at": [4, -3], "service": "step-functions", "icon": "step-functions",
        "info": "Each month, after writers approve new copy, a Step Functions workflow validates the data, starts a customization job, evaluates the new model against the live one, and waits for an editor's approval before switching the deployment.",
        "steps": [
          "Validate data, then start the customization job",
          "Customization job state changes arrive through EventBridge",
          "Evaluate new vs live model on 150 held-out specs",
          "Human approval step, then update the deployment"
        ]},
      {"id": "sft", "label": "Fine-tuning job", "sub": "Nova Lite", "shape": "cube", "tone": "accent", "at": [7, -0.5], "service": "supervised-fine-tuning", "icon": "bedrock",
        "here": "A supervised fine-tuning job trains a private copy of Amazon Nova Lite on the validated pairs. SFT teaches behavior, structure and tone, not new facts, which is exactly what's needed; product facts still come from the spec sheet in the prompt.",
        "steps": [
          "At least about 100 good samples per task; quality beats quantity",
          "Same system prompt in training and at inference",
          "Hyperparameters: `epochCount` 1 to 5, `learningRate`, warmup steps",
          "Watch validation loss: too many epochs overfit narrow data"
        ],
        "options": {"title": "Customization strategies", "items": [
          ["Supervised fine-tuning", "Labeled pairs teach behavior and style."],
          ["Continued pre-training", "Unlabeled domain text teaches vocabulary."],
          ["Distillation", "A large teacher trains a smaller student."],
          ["Reinforcement fine-tuning", "Graders reward the right answers."]
        ]},
        "code": {"title": "start the customization job", "src": "bedrock.create_model_customization_job(\n    jobName=\"copy-sft-2026-11\",\n    customModelName=\"product-copy-2026-11\",\n    customModelTags=[{\"key\": \"dataset\", \"value\": \"copy-v7\"}],\n    roleArn=CUSTOMIZATION_ROLE_ARN,\n    baseModelIdentifier=\"amazon.nova-lite-v1:0:300k\",\n    customizationType=\"FINE_TUNING\",\n    trainingDataConfig={\"s3Uri\": \"s3://shop-ft/copy-v7/train.jsonl\"},\n    validationDataConfig={\"validators\": [\n        {\"s3Uri\": \"s3://shop-ft/copy-v7/validation.jsonl\"}]},\n    outputDataConfig={\"s3Uri\": \"s3://shop-ft/output/\"},\n    hyperParameters={\"epochCount\": \"2\", \"learningRate\": \"0.00001\",\n                     \"learningRateWarmupSteps\": \"10\"},\n)"},
        "fit": ["Consistent style and format that prompting can't reach"],
        "instead": ["New or changing facts: RAG", "Only unlabeled domain text: continued pre-training"]},
      {"id": "versions", "label": "Custom models", "sub": "one per month", "shape": "stack", "tone": "d1", "at": [10.5, -0.5], "icon": "bedrock",
        "info": "Each run creates a new custom model, named by month and tagged with its dataset version. Old models stay available, so rolling back is just pointing the deployment at the previous ARN.",
        "steps": [
          "`product-copy-2026-10`, `product-copy-2026-11`, ...",
          "Tags: dataset version, eval scores, approver",
          "Keep the last three; delete older ones"
        ]},
      {"id": "app", "label": "Copy tool", "sub": "Lambda", "shape": "cube", "tone": "d3", "at": [3.5, 3], "service": "lambda", "icon": "lambda",
        "info": "The writers' tool sends each spec sheet with the same short system prompt used in training. It calls the deployment ARN as the model ID, so it never changes when a new model version goes live.",
        "steps": [
          "`modelId` = custom model deployment ARN",
          "Short prompt: no more few-shot examples",
          "Writers still review every draft"
        ]},
      {"id": "deploy", "label": "On-demand deployment", "sub": "stable ARN", "shape": "disc", "tone": "d3", "at": [7, 3], "icon": "bedrock",
        "info": "A custom model deployment gives on-demand inference: pay per use, no provisioned capacity. Updating the deployment with a new model ARN switches versions without creating a new endpoint, and pointing it back is the rollback.",
        "steps": [
          "`CreateCustomModelDeployment` once, then `UpdateCustomModelDeployment`",
          "Status `Active` means ready for traffic",
          "Supported for Nova Lite, Micro, Pro and others in listed Regions"
        ],
        "code": {"title": "promote the approved model", "src": "bedrock.update_custom_model_deployment(\n    customModelDeploymentIdentifier=COPY_DEPLOYMENT_ARN,\n    modelArn=new_model_arn)   # rollback: pass the previous model ARN"}}
    ],
    "flows": [
      {"id": "prep", "kind": "ingest", "path": ["raw", "validate", "sft"]},
      {"id": "orchestrate", "kind": "request", "path": ["sfn", "sft"]},
      {"id": "produce", "kind": "ingest", "path": ["sft", "versions"]},
      {"id": "promote", "kind": "private", "path": ["versions", "deploy"]},
      {"id": "use", "kind": "request", "path": ["writers", "app", "deploy"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "It doesn't sound like us",
        "caption": "The copy tool sends spec sheets to a general model with a 3,000-token prompt: the style guide and ten example descriptions. Drafts are correct but bland, the structure varies, and writers rewrite most of them. The long prompt also costs money on every call. The shop has 1,400 approved descriptions that show exactly what good looks like.",
        "show": ["writers", "app", "raw"],
        "focus": ["writers"],
        "flows": [],
        "callout": {"node": "writers", "side": "bottom", "title": "Requirements", "lines": ["Brand voice and structure", "Clean training data", "Versioned models", "Easy rollback"]}
      },
      {
        "kind": "what",
        "title": "Supervised fine-tuning",
        "caption": "Fine-tuning trains a private copy of a foundation model on prompt-response examples, so the behavior the examples show becomes the model's default. In Amazon Bedrock, a model customization job reads JSONL files from S3 and creates a custom model. A custom model deployment then serves it on demand behind a stable ARN.",
        "show": ["raw", "sft", "versions", "deploy"],
        "focus": ["sft"],
        "flows": ["produce", "promote"],
        "cards": [
          {"title": "Teaches behavior", "text": "Style and format, not facts."},
          {"title": "JSONL pairs", "text": "Conversation format with roles."},
          {"title": "Custom model", "text": "Private copy of the base model."},
          {"title": "Deployment", "text": "On-demand, stable ARN."}
        ]
      },
      {
        "kind": "how",
        "title": "Validate, train, approve, swap",
        "caption": "A monthly Step Functions workflow turns approved copy into checked training data: valid conversation records, no duplicates or old-style copy, screened with Guardrails. It fine-tunes Nova Lite, compares the new model with the live one on held-out specs, and after an editor approves, updates the deployment to the new model ARN. The copy tool never changes.",
        "show": "all",
        "focus": [],
        "flows": ["prep", "orchestrate", "produce", "promote", "use"],
        "notes": {"validate": "Format, duplicates, length, Guardrails screen.", "deploy": "UpdateCustomModelDeployment switches versions."}
      },
      {
        "kind": "action",
        "title": "From 1,400 pairs to a model",
        "caption": "Validation keeps 1,180 of 1,400 pairs: 95 duplicates, 88 pre-2024 copy, 25 over the length limit, 12 flagged for personal data. Training runs two epochs. On 150 held-out specs, editors rate 89% of drafts on-brand, against 54% for the prompted model, and edit time per description falls from 11 to 4 minutes. Input tokens per call drop by 85% without the long prompt.",
        "show": "all",
        "focus": [],
        "flows": ["prep", "produce"],
        "notes": {"validate": "1,180 of 1,400 pairs kept.", "sft": "2 epochs; validation loss flat after epoch 2."},
        "callout": {"node": "raw", "side": "right", "title": "Held-out specs", "lines": ["On-brand: 54% to 89%", "Edit time: 11 to 4 min", "Input tokens: -85%"]}
      },
      {
        "kind": "features",
        "title": "Data integrity and versioning",
        "caption": "Training data shapes the model, so validate it like code: schema, role order, length, duplicates, and outdated examples. Screen for harmful content and personal data before training, because the model can repeat what it learns. Hold out data the model never sees for evaluation. Name and tag each custom model by dataset version, and switch versions only by updating the deployment.",
        "show": "all",
        "focus": ["validate", "versions", "deploy"],
        "flows": ["prep", "promote"],
        "cards": [
          {"title": "Pair checks", "text": "Schema, roles, length, duplicates."},
          {"title": "Safety screen", "text": "Harmful content, personal data."},
          {"title": "Held-out set", "text": "Never trained on; used to compare."},
          {"title": "Versions", "text": "New model per run; deployment points."}
        ]
      },
      {
        "kind": "when",
        "title": "Which customization strategy",
        "caption": "Try prompt engineering first; fine-tune when style or format stays inconsistent and you have a few hundred good labeled pairs. Use RAG for facts that change. Use continued pre-training when you only have unlabeled domain text. Use distillation to make a large model's skills cheaper. Use reinforcement fine-tuning when you can grade answers but can't write ideal ones.",
        "show": "all",
        "focus": ["sft"],
        "flows": [],
        "cards": [
          {"title": "Fine-tuning", "text": "Labeled pairs, consistent style."},
          {"title": "RAG", "text": "Fresh facts with citations."},
          {"title": "Pre-training", "text": "Unlabeled domain text."},
          {"title": "Distillation", "text": "Big model skills, small cost."}
        ]
      },
      {
        "kind": "recap",
        "title": "Fine-tuned copy in one picture",
        "caption": "Approved descriptions are validated and screened into training and validation files. A Step Functions pipeline fine-tunes Nova Lite each month, evaluates the new custom model against the live one, and after approval updates the on-demand deployment. The copy tool keeps calling the same deployment ARN and gets on-brand drafts with a short prompt.",
        "show": "all",
        "focus": [],
        "flows": ["prep", "orchestrate", "produce", "promote", "use"]
      }
    ],
    "cheat": [
      ["Style and format", "supervised fine-tuning"],
      ["Data format", "JSONL conversation records"],
      ["Data checks", "schema, dupes, length, safety"],
      ["Nova epochs", "epochCount 1 to 5"],
      ["Serve", "custom model deployment"],
      ["New version", "UpdateCustomModelDeployment"],
      ["Rollback", "point to previous model ARN"]
    ],
    "links": [
      {"to": "fm-customization", "kind": "needs", "why": "Fine-tuning, pre-training and distillation compared."},
      {"to": "overfitting", "kind": "vs", "why": "Too many epochs on narrow data."},
      {"to": "genai-scoring", "kind": "next", "why": "Comparing the new model with the live one."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-model-fine-tuning.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-prepare.html",
      "https://docs.aws.amazon.com/nova/latest/userguide/fine-tune-prepare-data-understanding.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models-hp.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/deploy-custom-model-on-demand.html",
      "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_CreateModelCustomizationJob.html",
      "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_UpdateCustomModelDeployment.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-eventbridge.html"
    ]
  }
]);
