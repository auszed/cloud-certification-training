addProjects([
  {
    "id": "rag-quality",
    "tag": "GENAI 11",
    "track": "GENAI",
    "domain": 2,
    "skills": ["2.3.10", "2.3.6", "2.3.8"],
    "area": "RAG evaluation",
    "title": "Measuring RAG quality",
    "subtitle": "A parser change quietly broke warranty answers, and the team only heard about it from angry customers. Measure the assistant instead: a golden question set, Amazon Bedrock RAG evaluation jobs for retrieval and answers, fast text metrics on every change, and alarms when scores fall.",
    "level": "Intermediate",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Managed evaluation jobs"},
      {"label": "Scaling", "value": "Up to 1,000 prompts per job"},
      {"label": "You pay for", "value": "Judge and generator tokens"},
      {"label": "You manage", "value": "Golden set, thresholds"}
    ],
    "zones": [
      {"id": "evals", "label": "BEDROCK EVALUATIONS", "from": [5.8, -2.4], "to": [11.7, 0.6], "tone": "d1", "labelAt": 0.6}
    ],
    "nodes": [
      {"id": "team", "label": "Support + ML team", "sub": "owns the golden set", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "Support agents know which questions customers really ask and what the right answer is. Together with the ML team they keep a golden set of questions with reference answers, and add every new failure they see.",
        "steps": [
          "400 real questions across 8 topics",
          "Reference answer written by a support agent for each",
          "Every escalated wrong answer becomes a new test"
        ]},
      {"id": "golden", "label": "Golden set", "sub": "JSONL in S3", "shape": "stack", "tone": "muted", "at": [0, -0.5], "icon": "s3-bucket",
        "info": "The golden set is a JSONL prompt dataset: each line holds a conversation turn with the question as `prompt` and the expected answer in `referenceResponses`. A RAG evaluation dataset can hold up to 1,000 prompts.",
        "steps": [
          "One JSON object per line, `conversationTurns` with prompt and reference",
          "Reference answers enable Correctness, Completeness and Context coverage",
          "Versioned in S3 so scores compare like with like"
        ],
        "code": {"title": "one line of the golden set (expanded)", "src": "{\"conversationTurns\": [{\n  \"prompt\": {\"content\": [{\"text\":\n      \"Is a cracked carbon seatpost covered by warranty?\"}]},\n  \"referenceResponses\": [{\"content\": [{\"text\":\n      \"Yes, for 2 years if the torque limit printed on the post \"\n      \"was respected. Crash damage is not covered.\"}]}]\n}]}"}},
      {"id": "textm", "label": "Text metrics gate", "sub": "CodeBuild", "shape": "cube", "tone": "d3", "at": [3.5, 3], "service": "text-metrics", "icon": "codebuild",
        "here": "On every prompt or retrieval change, a CodeBuild step asks the knowledge base all 400 questions and scores the answers against the references with ROUGE-L and BERTScore. It's cheap and runs in minutes, so it catches big regressions before the slower judge-based job.",
        "steps": [
          "ROUGE-L: word overlap with the reference answer",
          "BERTScore: semantic similarity that tolerates rewording",
          "BLEU fits translation better than free-form answers",
          "Fail the build if BERTScore F1 drops by more than 0.02"
        ],
        "options": {"title": "NLP metrics", "items": [
          ["ROUGE", "Recall-oriented overlap; summaries."],
          ["BLEU", "Precision-oriented n-grams; translation."],
          ["BERTScore", "Embedding similarity; paraphrases count."],
          ["Semantic similarity", "Cosine of answer and reference embeddings."]
        ]},
        "fit": ["Fast, cheap regression checks on every change"],
        "instead": ["Judging correctness, faithfulness and citations: a judge model"]},
      {"id": "trigger", "label": "Weekly + after refresh", "sub": "EventBridge Scheduler", "shape": "disc", "tone": "d2", "at": [4, -3], "service": "eventbridge-scheduler", "icon": "eventbridge-scheduler",
        "info": "The full evaluation runs every Monday and after any change to parsing, chunking or the embedding model. Content-only refreshes are covered by the canary questions in the refresh workflow.",
        "steps": [
          "`cron(0 6 ? * MON *)` in Europe/Berlin",
          "Also started by the deploy pipeline after retrieval changes"
        ]},
      {"id": "evaljob", "label": "RAG evaluation jobs", "sub": "judge model", "shape": "cube", "tone": "accent", "at": [7, -0.5], "service": "bedrock-evaluations", "icon": "bedrock",
        "here": "Two RAG evaluation jobs call the knowledge base with every golden question. A retrieve-only job scores what was retrieved; a retrieve-and-generate job scores the answers. An evaluator model, Amazon Nova Pro, applies the built-in metrics and writes a report to S3.",
        "steps": [
          "Retrieve only: Context relevance, Context coverage (needs references)",
          "Retrieve and generate: Correctness, Completeness, Faithfulness",
          "Also Citation precision and Citation coverage for grounding",
          "Can evaluate your own RAG system's responses too, not only knowledge bases"
        ],
        "options": {"title": "Job types", "items": [
          ["Retrieve only", "Is the right context found? Tests chunking, search, reranking."],
          ["Retrieve and generate", "Is the answer correct, complete and grounded?"],
          ["Bring your own responses", "Score an external RAG system's saved outputs."]
        ]},
        "code": {"title": "weekly retrieve-and-generate job", "src": "import boto3\n\nbedrock = boto3.client(\"bedrock\")\nbedrock.create_evaluation_job(\n    jobName=\"rag-weekly-2026-w48\",\n    roleArn=EVAL_ROLE_ARN,\n    applicationType=\"RagEvaluation\",\n    inferenceConfig={\"ragConfigs\": [{\"knowledgeBaseConfig\": {\n        \"retrieveAndGenerateConfig\": {\"type\": \"KNOWLEDGE_BASE\",\n            \"knowledgeBaseConfiguration\": {\"knowledgeBaseId\": KB_ID,\n                                           \"modelArn\": ANSWER_MODEL_ARN}}}}]},\n    outputDataConfig={\"s3Uri\": \"s3://shop-evals/reports/\"},\n    evaluationConfig={\"automated\": {\n        \"datasetMetricConfigs\": [{\"taskType\": \"General\",\n            \"dataset\": {\"name\": \"golden-400\", \"datasetLocation\":\n                        {\"s3Uri\": \"s3://shop-evals/golden-400.jsonl\"}},\n            \"metricNames\": [\"Builtin.Correctness\", \"Builtin.Completeness\",\n                            \"Builtin.Faithfulness\", \"Builtin.CitationPrecision\"]}],\n        \"evaluatorModelConfig\": {\"bedrockEvaluatorModels\": [\n            {\"modelIdentifier\": \"amazon.nova-pro-v1:0\"}]}}},\n)"},
        "fit": ["Scoring retrieval and answer quality at scale with a judge model"],
        "instead": ["Subjective style judgments by experts: a human evaluation job"]},
      {"id": "kb", "label": "Knowledge base", "sub": "system under test", "shape": "cube", "tone": "d3", "at": [7, 3], "service": "bedrock-knowledge-bases", "icon": "bedrock",
        "info": "The evaluation calls the production knowledge base configuration, with the same retrieval settings and answer model, so scores reflect what customers get.",
        "steps": [
          "Same retrieval settings as production",
          "Same answer model and prompt template"
        ]},
      {"id": "report", "label": "Reports", "sub": "S3", "shape": "stack", "tone": "muted", "at": [10.5, -0.5], "icon": "s3-bucket",
        "info": "Each job writes per-question scores with the judge's explanation, plus averages per metric. A small Lambda function reads the report and publishes each average as a CloudWatch metric, per topic too.",
        "steps": [
          "Per question: score and the judge's reasoning",
          "Per metric: average across the dataset",
          "Lambda publishes averages as custom metrics"
        ]},
      {"id": "alarms", "label": "Quality alarms", "sub": "CloudWatch", "shape": "disc", "tone": "d1", "at": [10.5, 3], "icon": "cloudwatch-alarm",
        "info": "A dashboard shows every metric week by week. Alarms fire when Correctness or Context coverage drop below a threshold, or a topic falls more than 5 points, and page the team.",
        "steps": [
          "Correctness below 0.80: alarm",
          "Any topic down 5 points week on week: alarm",
          "Trend graphs per metric and topic"
        ]}
    ],
    "flows": [
      {"id": "curate", "kind": "ingest", "path": ["team", "golden"]},
      {"id": "dataset", "kind": "ingest", "path": ["golden", "evaljob"]},
      {"id": "schedule", "kind": "request", "path": ["trigger", "evaljob"]},
      {"id": "probe", "kind": "request", "path": ["evaljob", "kb"]},
      {"id": "fast", "kind": "request", "path": ["golden", "textm", "kb"]},
      {"id": "results", "kind": "logs", "path": ["evaljob", "report", "alarms"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Heard it from customers",
        "caption": "Two weeks after a new document parser went live, support noticed a run of complaints: the assistant said cracked carbon parts weren't covered by warranty. They are. The parser had split the warranty tables badly, but no one measured answer quality, so nothing flagged it. The team wants to know about quality drops before customers do.",
        "show": ["team", "kb"],
        "focus": ["kb"],
        "flows": [],
        "callout": {"node": "team", "side": "right", "title": "Requirements", "lines": ["Score retrieval", "Score answers", "Check every change", "Alarm on drops"]}
      },
      {
        "kind": "what",
        "title": "RAG evaluations",
        "caption": "Amazon Bedrock RAG evaluations run a prompt dataset through a knowledge base and let an evaluator model score the results. Retrieve-only jobs measure the context found: relevance, and coverage of the reference. Retrieve-and-generate jobs measure answers: correctness, completeness, faithfulness to the retrieved text, and citation quality.",
        "show": ["golden", "evaljob", "kb", "report"],
        "focus": ["evaljob"],
        "flows": ["dataset", "probe"],
        "cards": [
          {"title": "Retrieve only", "text": "Context relevance and coverage."},
          {"title": "Retrieve + generate", "text": "Correctness, faithfulness, citations."},
          {"title": "Judge model", "text": "Scores and explains each answer."},
          {"title": "Dataset", "text": "Up to 1,000 prompts, JSONL."}
        ]
      },
      {
        "kind": "how",
        "title": "Two speeds of measurement",
        "caption": "Support and ML keep a golden set of 400 questions with reference answers in S3. Every change runs a fast CodeBuild gate with ROUGE-L and BERTScore. Every Monday, and after retrieval changes, RAG evaluation jobs score retrieval and answers with a judge model. A Lambda function turns report averages into CloudWatch metrics with alarms.",
        "show": "all",
        "focus": [],
        "flows": ["curate", "dataset", "schedule", "probe", "fast", "results"],
        "notes": {"textm": "ROUGE-L and BERTScore on every change.", "evaljob": "Weekly judge-based scores for retrieval and answers."}
      },
      {
        "kind": "action",
        "title": "Catching the next parser change",
        "caption": "A month later, a chunking change passes the text metrics gate: BERTScore barely moves. The Monday job tells a different story. Context coverage for warranty questions falls from 0.84 to 0.61 and Correctness from 0.88 to 0.71, while other topics are stable. The alarm fires, the report shows the missed table rows, and the change is rolled back the same morning.",
        "show": "all",
        "focus": [],
        "flows": ["probe", "results"],
        "notes": {"evaljob": "Warranty context coverage 0.84 to 0.61.", "alarms": "Topic alarm fired Monday 06:40."},
        "callout": {"node": "golden", "side": "right", "title": "Warranty topic", "lines": ["Coverage: 0.84 to 0.61", "Correctness: 0.88 to 0.71", "Rolled back in 3 hours"]}
      },
      {
        "kind": "features",
        "title": "Choosing the right metrics",
        "caption": "Separate retrieval from generation: if Context coverage is low, fix chunking or search, not the prompt. Low Faithfulness with good coverage points at the answer model. Text metrics like ROUGE and BERTScore are fast and cheap but miss factual errors that keep the wording; judge metrics catch them. Track scores per topic, since averages hide local failures.",
        "show": "all",
        "focus": ["evaljob", "textm", "alarms"],
        "flows": ["fast", "results"],
        "cards": [
          {"title": "Retrieval first", "text": "Low coverage: fix search."},
          {"title": "Faithfulness", "text": "Answers stick to retrieved text."},
          {"title": "Text metrics", "text": "Fast gate, misses facts."},
          {"title": "Per topic", "text": "Averages hide failures."}
        ]
      },
      {
        "kind": "when",
        "title": "Which evaluation method",
        "caption": "Use a retrieve-only job when you change parsing, chunking, embeddings or search. Use retrieve-and-generate when you change the answer model or prompt. Use ROUGE, BLEU or BERTScore for quick regression checks against references. Use a human evaluation job when experts must judge tone or style. Bring your own responses to score a RAG system outside Bedrock.",
        "show": "all",
        "focus": ["evaljob"],
        "flows": [],
        "cards": [
          {"title": "Retrieve only", "text": "Search and chunking changes."},
          {"title": "Retrieve + generate", "text": "Model and prompt changes."},
          {"title": "Text metrics", "text": "Quick checks vs references."},
          {"title": "Human jobs", "text": "Tone, style, expert judgment."}
        ]
      },
      {
        "kind": "recap",
        "title": "RAG quality in one picture",
        "caption": "A golden set of real questions and reference answers drives two checks. A CodeBuild gate scores every change with ROUGE-L and BERTScore. Weekly RAG evaluation jobs score retrieval and answers with a judge model, and CloudWatch alarms fire on drops per topic. Quality problems now surface on Monday morning, not in customer complaints.",
        "show": "all",
        "focus": [],
        "flows": ["curate", "dataset", "schedule", "probe", "fast", "results"]
      }
    ],
    "cheat": [
      ["Retrieval quality", "Context relevance, coverage"],
      ["Answer quality", "Correctness, Completeness"],
      ["Hallucination", "Faithfulness"],
      ["Grounding", "Citation precision, coverage"],
      ["Dataset", "JSONL, up to 1,000 prompts"],
      ["Fast gate", "ROUGE, BERTScore"],
      ["Monitoring", "scheduled jobs + alarms"]
    ],
    "links": [
      {"to": "genai-scoring", "kind": "needs", "why": "How judge and text metrics score answers."},
      {"to": "rag", "kind": "needs", "why": "The retrieval and generation steps being measured."},
      {"to": "genai-observability", "kind": "next", "why": "Live signals between evaluation runs."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-prompt-retrieve.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-prompt-retrieve-generate.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-create-randg.html",
      "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_RAGConfig.html"
    ]
  }
]);
