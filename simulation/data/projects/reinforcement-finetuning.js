addProjects([
  {
    "id": "reinforcement-finetuning",
    "tag": "GENAI 15",
    "track": "GENAI",
    "domain": 2,
    "skills": ["2.2.8"],
    "area": "Reinforcement fine-tuning",
    "title": "Reward the right answer",
    "subtitle": "The service desk wants draft repair quotes: labor codes and hours from a customer's description. There's no single ideal answer to label, but every draft can be checked against 18,000 completed jobs. Amazon Bedrock reinforcement fine-tuning trains Nova 2 Lite with a Lambda grader that rewards valid, accurate quotes.",
    "level": "Advanced",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Managed RFT job"},
      {"label": "Scaling", "value": "Lambda grader in parallel"},
      {"label": "You pay for", "value": "Training, grader, inference"},
      {"label": "You manage", "value": "Prompts, reward function"}
    ],
    "zones": [
      {"id": "rftzone", "label": "RFT JOB", "from": [5.8, -1.6], "to": [11.7, 0.6], "tone": "d1", "labelAt": 0.5}
    ],
    "nodes": [
      {"id": "desk", "label": "Service desk", "sub": "6 workshops", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "Customers describe problems in their own words: \"skips under load\", \"squeaks when braking downhill\". Staff turn that into a quote with labor codes and estimated hours. Estimates vary a lot between staff, and wrong quotes annoy customers.",
        "steps": [
          "Input: bike, components and the customer's description",
          "Output: labor codes, parts and hours as JSON",
          "Quotes must use real labor codes from the price list"
        ]},
      {"id": "history", "label": "Completed jobs", "sub": "18,000 in S3", "shape": "stack", "tone": "muted", "at": [0, -0.5], "icon": "s3-bucket",
        "info": "Five years of finished repairs: the customer's original description, the labor codes actually used and the real time spent. Not ideal answers to imitate, but a reliable way to check whether a quote was right.",
        "steps": [
          "Description, bike and components at drop-off",
          "Labor codes billed and real hours",
          "Customer names removed before use"
        ]},
      {"id": "dataset", "label": "Prompt dataset", "sub": "JSONL", "shape": "slab", "tone": "d2", "at": [3.5, -0.5], "icon": "s3-bucket",
        "info": "Each record holds the prompt in OpenAI chat completion format and a `reference_answer` the grader uses: here the real hours and labor codes. The first run uses 200 records to prove the reward function, then 3,000.",
        "steps": [
          "`messages`: system and user turns",
          "`reference_answer`: any format the grader understands",
          "At least 100 records; start with 100 to 200"
        ],
        "code": {"title": "one training record", "src": "{\"messages\": [\n   {\"role\": \"system\", \"content\": \"Draft a workshop quote as JSON.\"},\n   {\"role\": \"user\", \"content\": \"Gravel bike, Shimano GRX 2x11. Rear shifting \"\n                               \"skips under load, chain is 4,000 km old.\"}],\n \"reference_answer\": {\"hours\": 0.8,\n                      \"labor_codes\": [\"DRV-CHN-REPL\", \"DRV-IDX-ADJ\"]}}"}},
      {"id": "rft", "label": "RFT job", "sub": "Nova 2 Lite", "shape": "cube", "tone": "accent", "at": [7, -0.5], "service": "reinforcement-fine-tuning", "icon": "bedrock",
        "here": "For each prompt the model generates several candidate quotes, the grader scores each one, and Bedrock trains the model toward higher-scoring answers. No one writes the ideal quote; the reward function defines what good means.",
        "steps": [
          "`customizationType`: REINFORCEMENT_FINE_TUNING",
          "`trainingSamplePerPrompt` 4: four candidates per prompt",
          "`evalInterval` checks validation rewards during training",
          "Supported base models include Nova 2 Lite in us-east-1"
        ],
        "options": {"title": "Reward types", "items": [
          ["RLVR: custom code", "Lambda grader with verifiable rules."],
          ["RLAIF: model as judge", "A Bedrock model scores subjective quality."],
          ["Console templates", "Math, format checks, generic grader."]
        ]},
        "code": {"title": "start the RFT job", "src": "bedrock.create_model_customization_job(\n    jobName=\"quote-rft-2026-11\",\n    customModelName=\"service-quote-rft-2026-11\",\n    roleArn=RFT_ROLE_ARN,\n    baseModelIdentifier=\"amazon.nova-2-lite-v1:0:256k\",\n    customizationType=\"REINFORCEMENT_FINE_TUNING\",\n    trainingDataConfig={\"s3Uri\": \"s3://shop-rft/quotes/train.jsonl\"},\n    outputDataConfig={\"s3Uri\": \"s3://shop-rft/output/\"},\n    customizationConfig={\"rftConfig\": {\n        \"graderConfig\": {\"lambdaGrader\": {\"lambdaArn\": QUOTE_GRADER_ARN}},\n        \"hyperParameters\": {\"epochCount\": 2, \"batchSize\": 64,\n                            \"learningRate\": 0.00001,\n                            \"trainingSamplePerPrompt\": 4,\n                            \"evalInterval\": 10}}},\n)"},
        "fit": ["Answers that can be checked, with many valid forms"],
        "instead": ["Good labeled answers already exist: supervised fine-tuning", "Base model scores near 0: SFT first to build basic skill"]},
      {"id": "grader", "label": "Quote grader", "sub": "Lambda", "shape": "cube", "tone": "d3", "at": [10.5, -0.5], "service": "lambda", "icon": "lambda",
        "info": "The reward function scores each candidate from 0 to 1: valid JSON, only real labor codes, and hours close to the real job. It runs in milliseconds because it loads the labor-code list once per container instead of calling a database for every answer.",
        "steps": [
          "0.2 for valid JSON in the agreed shape",
          "0.3 if every labor code exists",
          "0.5 for hours: full within 10%, falling to 0 at 50% off",
          "Fast and deterministic; Lambda scales out in parallel"
        ],
        "code": {"title": "reward function", "src": "import json, boto3\n\n# Loaded once per container: no database call per answer.\nCODES = {i[\"code\"] for i in\n         boto3.resource(\"dynamodb\").Table(\"labor-codes\").scan()[\"Items\"]}\n\ndef score(response_text: str, reference: dict) -> float:\n    \"\"\"Reward 0..1: valid JSON, real labor codes, hours near the real job.\"\"\"\n    try:\n        quote = json.loads(response_text)\n    except json.JSONDecodeError:\n        return 0.0\n    codes_ok = all(c in CODES for c in quote.get(\"labor_codes\", []))\n    error = abs(quote.get(\"hours\", 0) - reference[\"hours\"]) / reference[\"hours\"]\n    timing = 1.0 if error <= 0.1 else max(0.0, 1 - (error - 0.1) / 0.4)\n    return 0.2 + 0.3 * codes_ok + 0.5 * timing"}},
      {"id": "codes", "label": "Labor codes", "sub": "DynamoDB", "shape": "disc", "tone": "d1", "at": [10.5, 3], "icon": "dynamodb-table",
        "info": "The workshop price list: 1,200 labor codes with standard times. The grader reads it once at start-up; the quote tool uses it to price drafts.",
        "steps": [
          "Code, description, standard hours, price",
          "Updated by the workshop managers"
        ]},
      {"id": "tool", "label": "Quote tool", "sub": "Lambda", "shape": "cube", "tone": "d3", "at": [3.5, 3], "service": "lambda", "icon": "lambda",
        "info": "The service desk tool sends the description to the fine-tuned model and shows the draft quote, priced from the labor-code table. Staff adjust it and confirm with the customer.",
        "steps": [
          "Same system prompt as in training",
          "Staff always confirm before sending"
        ]},
      {"id": "model", "label": "Custom model", "sub": "on-demand deployment", "shape": "disc", "tone": "d3", "at": [7, 3], "icon": "bedrock",
        "info": "The RFT output is a private custom model, served through a custom model deployment with on-demand pricing. The quote tool calls the deployment ARN.",
        "steps": [
          "Deployment ARN as `modelId`",
          "Pay per use, no provisioned capacity"
        ]}
    ],
    "flows": [
      {"id": "build", "kind": "ingest", "path": ["history", "dataset", "rft"]},
      {"id": "grade", "kind": "request", "path": ["rft", "grader"]},
      {"id": "lookup", "kind": "retrieval", "path": ["grader", "codes"]},
      {"id": "release", "kind": "private", "path": ["rft", "model"]},
      {"id": "use", "kind": "request", "path": ["desk", "tool", "model"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "No answer key, but a way to check",
        "caption": "Draft quotes from a prompted model look plausible but invent labor codes 14% of the time and get hours within 10% only 38% of the time. Fine-tuning needs ideal answers, and there's no single ideal quote: several code combinations can be valid. But 18,000 completed jobs record what was really done and how long it took.",
        "show": ["desk", "history", "tool"],
        "focus": ["desk"],
        "flows": [],
        "callout": {"node": "desk", "side": "bottom", "title": "Requirements", "lines": ["Real labor codes only", "Hours within 10%", "Valid JSON", "No hand-labeled answers"]}
      },
      {
        "kind": "what",
        "title": "Reinforcement fine-tuning",
        "caption": "Reinforcement fine-tuning teaches a model what a good response is through rewards instead of labeled answers. Amazon Bedrock sends each training prompt to the model, collects several responses, has your reward function score them, and trains the model toward the higher-scoring ones. Rewards come from code (verifiable rules) or from a judge model.",
        "show": ["dataset", "rft", "grader", "codes"],
        "focus": ["rft", "grader"],
        "flows": ["grade", "lookup"],
        "cards": [
          {"title": "Prompts", "text": "Chat format plus a reference."},
          {"title": "Candidates", "text": "Several responses per prompt."},
          {"title": "Rewards", "text": "Lambda code or a judge model."},
          {"title": "Training", "text": "Toward higher-scoring answers."}
        ]
      },
      {
        "kind": "how",
        "title": "Grade every candidate quote",
        "caption": "Completed jobs become prompts with the real hours and labor codes as reference answers. An RFT job on Nova 2 Lite generates four candidate quotes per prompt, and a Lambda grader scores each for format, real labor codes and accurate hours, using a code list it loads once. The resulting custom model serves the quote tool through an on-demand deployment.",
        "show": "all",
        "focus": [],
        "flows": ["build", "grade", "lookup", "release", "use"],
        "notes": {"grader": "0.2 format + 0.3 codes + 0.5 hours.", "rft": "4 candidates per prompt, eval every 10 steps."}
      },
      {
        "kind": "action",
        "title": "From 0.41 to 0.78",
        "caption": "Before training, the base model averages a reward of 0.41: not zero, not near perfect, so RFT fits. A 200-prompt run confirms the grader behaves; the 3,000-prompt run raises the validation reward to 0.78. On held-out jobs, invented labor codes drop from 14% to 1% and quotes within 10% of real hours rise from 38% to 71%. Staff now adjust drafts instead of writing them.",
        "show": "all",
        "focus": [],
        "flows": ["grade", "use"],
        "notes": {"rft": "Validation reward 0.41 to 0.78.", "model": "Invented codes 14% to 1%."},
        "callout": {"node": "history", "side": "right", "title": "Held-out jobs", "lines": ["Reward: 0.41 to 0.78", "Bad codes: 14% to 1%", "Hours within 10%: 38% to 71%"]}
      },
      {
        "kind": "features",
        "title": "Designing rewards that teach",
        "caption": "Check the base model first: rewards near 0 mean supervised fine-tuning should come first, above 95% mean RFT may be unnecessary. Start with 100 to 200 prompts and verify the reward function before scaling. Give partial credit so the model can improve step by step. Keep graders fast. Watch for overfitting: training rewards rising while validation rewards fall.",
        "show": "all",
        "focus": ["grader", "rft", "dataset"],
        "flows": ["grade", "build"],
        "cards": [
          {"title": "Baseline", "text": "Near 0: SFT first. Above 95%: skip."},
          {"title": "Start small", "text": "100 to 200 prompts first."},
          {"title": "Partial credit", "text": "Format, codes, hours."},
          {"title": "Overfitting", "text": "Validation reward falling."}
        ]
      },
      {
        "kind": "when",
        "title": "Which customization technique",
        "caption": "Use task-specific prompt engineering first; it's cheapest. Use supervised fine-tuning when you have good example answers. Use reinforcement fine-tuning when answers can be checked but not easily written, or many valid answers exist. Use a judge model as reward for subjective goals like tone. Use distillation when a larger model already does the task well.",
        "show": "all",
        "focus": ["rft"],
        "flows": [],
        "cards": [
          {"title": "Prompting", "text": "First, cheapest step."},
          {"title": "SFT", "text": "Good example answers exist."},
          {"title": "RFT", "text": "Checkable, many valid answers."},
          {"title": "Distillation", "text": "A big model already succeeds."}
        ]
      },
      {
        "kind": "recap",
        "title": "Reinforcement fine-tuning in one picture",
        "caption": "Completed jobs become prompts with real hours and codes as references. An RFT job on Nova 2 Lite generates candidate quotes, a Lambda grader rewards valid JSON, real labor codes and accurate hours, and the model learns toward higher rewards. The custom model now drafts quotes for the service desk with 1% invented codes.",
        "show": "all",
        "focus": [],
        "flows": ["build", "grade", "lookup", "release", "use"]
      }
    ],
    "cheat": [
      ["Checkable, no answer key", "reinforcement fine-tuning"],
      ["Data", "chat-format prompts + reference"],
      ["Minimum", "100 records"],
      ["Objective rewards", "RLVR: Lambda grader"],
      ["Subjective rewards", "RLAIF: model as judge"],
      ["Baseline near 0", "SFT first"],
      ["Overfitting", "validation reward falls"]
    ],
    "links": [
      {"to": "fm-customization", "kind": "needs", "why": "RFT among the other customization methods."},
      {"to": "overfitting", "kind": "vs", "why": "Training vs validation rewards."},
      {"to": "genai-scoring", "kind": "next", "why": "Judge models as reward functions."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/reinforcement-fine-tuning.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/rft-prepare-data.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/reward-functions.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/rft-submit-job.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/deploy-custom-model-on-demand.html"
    ]
  }
]);
