addProjects([
  {
    "id": "pick-foundation-model",
    "tag": "GENAI 02",
    "track": "GENAI",
    "domain": 2,
    "skills": ["2.1.1", "2.3.9", "2.3.7", "4.1.6"],
    "area": "Model selection",
    "title": "Picking the right foundation model",
    "subtitle": "Choose the model that drafts replies to customer emails with evidence instead of gut feeling: shortlist by requirements, score candidates with an LLM-as-a-judge job in Amazon Bedrock Evaluations, let support agents compare the top two, and re-check the winner every month.",
    "level": "Intermediate",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Managed evaluation jobs"},
      {"label": "Scaling", "value": "Up to 1,000 prompts a job"},
      {"label": "You pay for", "value": "Generator + judge tokens"},
      {"label": "You manage", "value": "Prompts, metrics, team"}
    ],
    "zones": [
      {"id": "evals", "label": "BEDROCK EVALUATIONS", "from": [5.8, 1.6], "to": [11.7, 4.6], "tone": "d3", "labelAt": 0.3}
    ],
    "nodes": [
      {"id": "team", "label": "Support team", "sub": "1,800 emails a week", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "The support team answers 1,800 customer emails a week about warranty, shipping, sizing and e-bike problems. Many customers attach photos of a damaged part. They want a model that drafts a reply an agent can check and send.",
        "steps": [
          "Reply drafts in the shop's tone, citing the right policy",
          "Must read text and photos",
          "Under 3 seconds per draft, at a predictable cost",
          "Agents always review before sending"
        ]},
      {"id": "catalog", "label": "Model catalog", "sub": "shortlist of 3", "shape": "slab", "tone": "d2", "at": [3.5, -0.5], "service": "amazon-nova", "icon": "bedrock",
        "here": "Requirements cut the catalog to a shortlist before any testing. Photos rule out text-only models such as Nova Micro. Long email threads fit easily in a 300K context. The team shortlists Nova 2 Lite, Nova Pro and Nova Premier, all available in its Region.",
        "steps": [
          "Modality first: text and images in, text out",
          "Then context window, latency, price per token and Region",
          "Then customization support, in case fine-tuning is needed later",
          "Nova Micro: text only, 128K context, so it's out"
        ],
        "options": {"title": "Nova understanding models", "items": [
          ["Nova Micro", "Text only, lowest latency and cost, 128K context."],
          ["Nova Lite / Nova 2 Lite", "Text, images, video; fast and low cost."],
          ["Nova Pro", "Multimodal, balance of accuracy, speed and cost, 300K."],
          ["Nova Premier", "Most capable, 1M context, for complex tasks."]
        ]}},
      {"id": "dataset", "label": "Prompt dataset", "sub": "400 real emails", "shape": "stack", "tone": "muted", "at": [3.5, 3], "icon": "s3-bucket",
        "info": "The team builds a JSONL dataset from 400 past emails, with personal data removed. Each line has the prompt, a category, and the reply a senior agent actually sent, as the reference response.",
        "steps": [
          "JSON Lines in S3, up to 1,000 prompts per job",
          "`category` gives a score per topic: warranty, shipping, sizing, e-bike",
          "`referenceResponse` is used for Correctness and Completeness",
          "Same dataset for every candidate, so the scores compare fairly"
        ],
        "code": {"title": "one line of the dataset", "src": "{\"prompt\": \"Customer: My carbon seatpost cracked after 4 months. Order 30417. Is that covered?\\nWrite a reply in the shop's tone.\",\n \"category\": \"warranty\",\n \"referenceResponse\": \"Sorry to hear that. Carbon seatposts have a 2-year warranty against defects. Please send a photo of the crack and we'll arrange a free replacement...\"}"}},
      {"id": "judge", "label": "Judge evaluation", "sub": "LLM-as-a-judge", "shape": "cube", "tone": "accent", "at": [7, 3], "service": "bedrock-evaluations", "icon": "bedrock",
        "here": "One model evaluation job per candidate. Each candidate is the generator; a different model, Claude Sonnet 4.5, is the evaluator. It scores every reply on the chosen metrics and explains each score. Reports go to S3, and the console shows a histogram of scores.",
        "steps": [
          "Metrics: Correctness, Completeness, Faithfulness, Helpfulness, Professional style and tone",
          "Safety metrics: Harmfulness, Stereotyping, Refusal",
          "Generator and evaluator are two different models",
          "Models hosted outside Bedrock can be scored by bringing their own responses"
        ],
        "code": {"title": "score one candidate", "src": "import boto3\n\nbedrock = boto3.client(\"bedrock\")\nbedrock.create_evaluation_job(\n    jobName=\"reply-drafts-nova-2-lite\",\n    roleArn=EVAL_ROLE_ARN,\n    applicationType=\"ModelEvaluation\",\n    evaluationConfig={\"automated\": {\n        \"datasetMetricConfigs\": [{\n            \"taskType\": \"General\",\n            \"dataset\": {\"name\": \"support-emails\", \"datasetLocation\":\n                        {\"s3Uri\": \"s3://shop-evals/support-emails.jsonl\"}},\n            \"metricNames\": [\"Builtin.Correctness\", \"Builtin.Completeness\"]}],\n        \"evaluatorModelConfig\": {\"bedrockEvaluatorModels\": [\n            {\"modelIdentifier\": \"anthropic.claude-sonnet-4-5-20250929-v1:0\"}]}}},\n    inferenceConfig={\"models\": [{\"bedrockModel\":\n        {\"modelIdentifier\": \"amazon.nova-2-lite-v1:0\"}}]},\n    outputDataConfig={\"s3Uri\": \"s3://shop-evals/reports/\"},\n)"},
        "fit": ["Many prompts scored quickly on qualities that word-overlap metrics can't measure"],
        "instead": ["Fixed answers such as labels or yes/no: automatic jobs with accuracy, F1 or BERTScore"]},
      {"id": "human", "label": "Support agents", "sub": "human evaluation", "shape": "users", "tone": "d4", "at": [10.5, 3], "service": "bedrock-evaluations",
        "here": "A model evaluation job that uses human workers lets six senior agents compare the two best candidates on 100 prompts. They see the prompt, both replies and the reference reply, and choose the better one, which catches tone and policy details the judge can miss.",
        "steps": [
          "Compares up to two models in one job",
          "Rating methods: thumbs up/down, Likert scale, or comparison choice",
          "Work team created in the Bedrock console and managed in Amazon Cognito",
          "Console jobs need CORS on the S3 output bucket for the review portal"
        ]},
      {"id": "chosen", "label": "Chosen model", "sub": "Nova 2 Lite", "shape": "cube", "tone": "d3", "at": [10.5, -1.5], "icon": "nova",
        "info": "Nova 2 Lite scored within 0.03 of Nova Premier on correctness, and agents preferred it in 52 of 100 comparisons with Nova Pro, at the lowest price and latency. It goes into the reply-draft service.",
        "steps": [
          "Correctness 0.88 vs 0.91 for Premier, at a fraction of the price",
          "Median draft time 1.4 s",
          "Weakest category: e-bike electronics, flagged for prompt work"
        ]},
      {"id": "recheck", "label": "Monthly re-check", "sub": "scheduled job", "shape": "disc", "tone": "d1", "at": [7, -1.5], "icon": "eventbridge-scheduler",
        "info": "Quality can drift as products, policies and questions change. Once a month a schedule runs the judge job again on a fresh sample of 300 real emails and the replies the model actually produced, taken from invocation logs, and alarms if correctness drops.",
        "steps": [
          "EventBridge Scheduler starts a Lambda function that creates the job",
          "Bring-your-own responses from model invocation logging",
          "Score per category tracked over time",
          "New model versions run the same dataset before any switch"
        ]}
    ],
    "flows": [
      {"id": "collect", "kind": "ingest", "path": ["team", "dataset"]},
      {"id": "prompts", "kind": "ingest", "path": ["dataset", "judge"]},
      {"id": "candidates", "kind": "request", "path": ["catalog", "judge"]},
      {"id": "top2", "kind": "response", "path": ["judge", "human"]},
      {"id": "pick", "kind": "response", "path": ["human", "chosen"]},
      {"id": "monitor", "kind": "logs", "path": ["chosen", "recheck", "judge"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Which model drafts the replies?",
        "caption": "The support team wants a model to draft replies to 1,800 customer emails a week, many with photos of damaged parts. A developer suggests the biggest model; finance suggests the cheapest. Nobody can say which one writes better replies for this shop. The team needs evidence: quality per topic, safety, speed and cost.",
        "show": ["team", "catalog", "chosen"],
        "focus": ["team"],
        "flows": [],
        "callout": {"node": "team", "side": "right", "title": "Requirements", "lines": ["Text + photos in", "Shop tone, right policy", "Under 3 s per draft", "Predictable cost"]}
      },
      {
        "kind": "what",
        "title": "Amazon Bedrock Evaluations",
        "caption": "Bedrock Evaluations runs evaluation jobs on models and knowledge bases. Automatic jobs compute metrics such as accuracy, robustness and toxicity on your dataset or a built-in one. LLM-as-a-judge jobs use an evaluator model to score each response and explain why. Human evaluation jobs let your own team rate or compare responses from up to two models.",
        "show": "all",
        "focus": ["judge", "human"],
        "flows": ["prompts", "top2"],
        "cards": [
          {"title": "Automatic", "text": "Accuracy, robustness, toxicity; BERTScore, F1."},
          {"title": "LLM-as-a-judge", "text": "Evaluator scores and explains each response."},
          {"title": "Human", "text": "Your team rates or compares two models."},
          {"title": "Reports", "text": "Written to S3; console summary cards."}
        ]
      },
      {
        "kind": "how",
        "title": "Shortlist, score, compare, re-check",
        "caption": "Requirements cut the catalog to three Nova models. 400 real emails with categories and reference replies go into one judge job per candidate, scored by a different evaluator model. The two best go to a human evaluation where senior agents choose the better reply. The winner is re-scored every month on fresh real traffic.",
        "show": "all",
        "focus": [],
        "flows": ["collect", "prompts", "candidates", "top2", "pick", "monitor"],
        "notes": {"judge": "Evaluator: Claude Sonnet 4.5, scoring correctness, completeness, style and safety.", "human": "Comparison choice on 100 prompts, Nova 2 Lite vs Nova Pro."}
      },
      {
        "kind": "action",
        "title": "The scores",
        "caption": "Correctness: Nova Premier 0.91, Nova Pro 0.89, Nova 2 Lite 0.88. All three score near zero on harmfulness and stereotyping. Per category, e-bike electronics is weakest for every model. In the human comparison, agents prefer Nova 2 Lite in 52 of 100 cases against Nova Pro. Nova 2 Lite wins: equal quality to the agents, the lowest price and a 1.4 s median draft.",
        "show": "all",
        "focus": [],
        "flows": ["top2", "pick"],
        "notes": {"chosen": "Nova 2 Lite: 0.88 correctness, preferred 52/100, cheapest.", "judge": "Category scores show e-bike electronics weakest for all models."},
        "callout": {"node": "dataset", "side": "bottom", "title": "Correctness", "lines": ["Nova Premier: 0.91", "Nova Pro: 0.89", "Nova 2 Lite: 0.88"]}
      },
      {
        "kind": "features",
        "title": "Designing a fair evaluation",
        "caption": "Use your own prompts from real traffic, not only public benchmarks. Add reference responses so Correctness and Completeness can compare against them, and categories so weak topics show up. Score every candidate on the same dataset with the same evaluator, which must be a different model from the generator. Check safety metrics too. Use people for what a judge can't settle, such as tone and policy nuance.",
        "show": "all",
        "focus": ["dataset", "judge", "human"],
        "flows": ["prompts", "top2"],
        "cards": [
          {"title": "Real prompts", "text": "Up to 1,000 per job, from your own traffic."},
          {"title": "References", "text": "Needed for Correctness and Completeness."},
          {"title": "Categories", "text": "Scores per topic reveal weak spots."},
          {"title": "People last", "text": "Humans compare the final two."}
        ]
      },
      {
        "kind": "when",
        "title": "Which evaluation for which question",
        "caption": "Use automatic jobs when answers are fixed, such as classification or short factual answers. Use LLM-as-a-judge for open-ended text at scale: correctness, helpfulness, style and safety, with explanations. Use human evaluation for the final choice or when brand tone matters. Use RAG evaluations when a knowledge base is involved. Re-run the same job to monitor quality after launch.",
        "show": "all",
        "focus": ["judge", "human", "recheck"],
        "flows": [],
        "cards": [
          {"title": "Automatic", "text": "Fixed answers; accuracy, F1, BERTScore."},
          {"title": "Judge", "text": "Open-ended text, at scale, explained."},
          {"title": "Human", "text": "Final choice, tone, policy nuance."},
          {"title": "Re-run", "text": "Monitor quality month after month."}
        ]
      },
      {
        "kind": "recap",
        "title": "Model selection in one picture",
        "caption": "Requirements shortlist three Nova models. Real support emails with reference replies feed an LLM-as-a-judge job per candidate, and senior agents compare the best two in a human evaluation. Nova 2 Lite wins on equal quality at the lowest cost, and a monthly scheduled job re-scores it on real traffic.",
        "show": "all",
        "focus": [],
        "flows": ["collect", "prompts", "candidates", "top2", "pick", "monitor"]
      }
    ],
    "cheat": [
      ["Shortlist", "modality, context, latency, cost"],
      ["Dataset", "JSONL in S3, max 1,000 prompts"],
      ["References", "for Correctness, Completeness"],
      ["Judge", "evaluator scores + explains"],
      ["Human", "up to 2 models; work team"],
      ["Fixed answers", "automatic: accuracy, F1"],
      ["After launch", "re-run on real traffic"]
    ],
    "links": [
      {"to": "genai-scoring", "kind": "needs", "why": "How judge scores and reference metrics are computed."},
      {"to": "genai-cost", "kind": "next", "why": "Cost per request decides between equally good models."},
      {"to": "fm-customization", "kind": "vs", "why": "When no candidate is good enough without tuning."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-prompt-datasets-judge.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-built-in-metrics.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-type-judge-prompt-nova.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-type-human.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-jobs-management-create-human.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks.html",
      "https://docs.aws.amazon.com/nova/latest/userguide/what-is-nova.html",
      "https://docs.aws.amazon.com/nova/latest/nova2-userguide/what-is-nova-2.html"
    ]
  }
]);
