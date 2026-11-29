addProjects([
  {
    "id": "bike-jargon-cpt",
    "tag": "GENAI 14",
    "track": "GENAI",
    "domain": 2,
    "skills": ["2.2.5", "2.1.2", "1.2.6"],
    "area": "Continued pre-training",
    "title": "Teach the bike jargon",
    "subtitle": "The shop's parent distributor wants a model that truly speaks workshop: \"chainsuck\", \"BB30 creak\", \"ghost shifting\". Continued pre-training of Amazon Nova 2 Lite on SageMaker HyperPod, with careful text preparation and checks against overfitting and catastrophic forgetting, followed by instruction tuning.",
    "level": "Advanced",
    "minutes": 14,
    "chips": [
      {"label": "Service model", "value": "Recipes on HyperPod"},
      {"label": "Scaling", "value": "4 to 32 GPU instances"},
      {"label": "You pay for", "value": "Cluster hours, storage"},
      {"label": "You manage", "value": "Corpus, recipe, evaluation"}
    ],
    "zones": [
      {"id": "hyperpod", "label": "SAGEMAKER HYPERPOD", "from": [5.8, -1.6], "to": [11.7, 0.6], "tone": "d1", "labelAt": 0.5}
    ],
    "nodes": [
      {"id": "experts", "label": "Workshop experts", "sub": "write the tests", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "Senior mechanics across the group's dealers know what the jargon means and which symptom points to which cause. They write the domain test set and judge whether the model really understands workshop language.",
        "steps": [
          "2,000 domain questions with checked answers",
          "Symptoms, slang, part standards in six languages",
          "Review samples from every training run"
        ]},
      {"id": "corpus", "label": "Group text corpus", "sub": "about 20B tokens", "shape": "stack", "tone": "muted", "at": [0, -0.5], "icon": "s3-bucket",
        "info": "Thirty years of the distributor's text: service tickets, translated workshop manuals, a dealer forum and the parts catalog. Continued pre-training needs a lot of text; AWS recommends tens of billions of domain tokens for best results, so a single shop's documents wouldn't be enough.",
        "steps": [
          "Service tickets, manuals, forum posts, catalog records",
          "Six languages, much of it informal",
          "Personal data removed before it enters the corpus"
        ]},
      {"id": "prep", "label": "Text preparation", "sub": "Spark on Glue", "shape": "cube", "tone": "d3", "at": [3.5, -0.5], "icon": "glue",
        "info": "A Glue Spark job turns raw text into training records. It cleans and deduplicates, serializes catalog records with shuffled fields and randomly dropped keys so the model learns meanings instead of positions, and packs samples into 8,192-token windows to avoid paying for padding.",
        "steps": [
          "Clean markup, normalize units, remove near-duplicates",
          "Catalog: shuffle field order, drop 15% of keys at random",
          "Count tokens and pack whole samples with ` [DOC] ` up to 8,192",
          "JSONL with a single `text` field; 1% held out for validation"
        ],
        "code": {"title": "augment and pack", "src": "import random\n\ndef serialize(item: dict, drop: float = 0.15) -> str:\n    \"\"\"Write a catalog record with shuffled fields and random key dropout.\"\"\"\n    fields = [(k, v) for k, v in item.items() if random.random() > drop]\n    random.shuffle(fields)\n    return \" | \".join(f\"{k}: {v}\" for k, v in fields)\n\ndef pack(texts, count_tokens, limit=8192):\n    \"\"\"Join whole samples with ' [DOC] ' until the token limit.\"\"\"\n    batch, size = [], 0\n    for t in texts:\n        n = count_tokens(t)\n        if batch and size + n > limit:\n            yield {\"text\": \" [DOC] \".join(batch)}\n            batch, size = [], 0\n        batch.append(t)\n        size += n\n    if batch:\n        yield {\"text\": \" [DOC] \".join(batch)}"}},
      {"id": "cpt", "label": "Continued pre-training", "sub": "Nova 2 Lite", "shape": "cube", "tone": "accent", "at": [7, -0.5], "service": "continued-pretraining", "icon": "sagemaker-train",
        "here": "Continued pre-training keeps training the base model on unlabeled domain text with next-token prediction, so vocabulary, standards and symptom patterns become part of what it knows. For Nova 2 Lite it runs as a recipe on a SageMaker HyperPod cluster, not as a SageMaker training job.",
        "steps": [
          "Recipe `task_type: cpt`, `max_length` up to 8,192",
          "8 replicas of p5.48xlarge, metrics to MLflow",
          "Regularize: `hidden_dropout`, `weight_decay`, low `lr`",
          "Watch validation loss every `val_check_interval` steps"
        ],
        "code": {"title": "CPT recipe (excerpt)", "src": "run:\n  name: \"bike-jargon-cpt-r2\"\n  model_type: \"amazon.nova-2-lite-v1:0:256k\"\n  model_name_or_path: \"nova-lite-2/prod\"\n  replicas: 8\n  data_s3_path: \"s3://group-cpt/packed/train.jsonl\"\n  validation_data_s3_path: \"s3://group-cpt/packed/val.jsonl\"\n  output_s3_path: \"s3://group-cpt/output/\"\ntraining_config:\n  task_type: cpt\n  max_length: 8192\n  global_batch_size: 256\n  model:\n    hidden_dropout: 0.1\n  optim:\n    lr: 1e-5\n    weight_decay: 0.05\n    sched:\n      warmup_steps: 10\n      min_lr: 1e-6"},
        "fit": ["Deep domain vocabulary from a very large unlabeled corpus"],
        "instead": ["Small document sets or fast-changing facts: RAG", "Style or format only: supervised fine-tuning"]},
      {"id": "sft", "label": "Instruction tuning", "sub": "SFT after CPT", "shape": "cube", "tone": "d3", "at": [10.5, -0.5], "service": "supervised-fine-tuning", "icon": "sagemaker-train",
        "info": "A CPT model knows the language but still completes text rather than answering. Supervised fine-tuning on 4,000 workshop question-and-answer pairs, starting from the CPT checkpoint, teaches it to answer like a senior mechanic.",
        "steps": [
          "Start from the CPT checkpoint in S3",
          "4,000 reviewed Q&A pairs in conversation format",
          "Same forgetting checks as after CPT"
        ]},
      {"id": "forget", "label": "Forgetting check", "sub": "domain + general", "shape": "slab", "tone": "d2", "at": [7, 3], "service": "catastrophic-forgetting", "icon": "sagemaker-notebook",
        "here": "Every checkpoint is scored on two test sets: the experts' domain questions, and a general set of reasoning, writing and translation tasks the base model already did well. Domain gains that come with big general losses mean catastrophic forgetting.",
        "steps": [
          "Domain test: 2,000 expert questions",
          "General test: 1,500 tasks the base model handled",
          "Overfitting: validation loss rising while training loss falls",
          "Underfitting: both losses flat and high; train longer or raise lr"
        ],
        "options": {"title": "Ways to limit forgetting", "items": [
          ["Lower learning rate", "Smaller updates to existing knowledge."],
          ["Blend general data", "Nova Forge can mix in Nova-curated data."],
          ["Regularize", "Dropout and weight decay."],
          ["Stop early", "Keep the best validation checkpoint."]
        ]}},
      {"id": "deploy", "label": "Bedrock deployment", "sub": "on-demand", "shape": "disc", "tone": "d1", "at": [10.5, 3], "icon": "bedrock",
        "info": "The final SageMaker-trained Nova model is imported into Amazon Bedrock and served through a custom model deployment with on-demand pricing. Dealer tools call it like any other Bedrock model.",
        "steps": [
          "Import the SageMaker AI-trained Nova model",
          "Custom model deployment: pay per use",
          "Dealer workshop assistant calls the deployment ARN"
        ]}
    ],
    "flows": [
      {"id": "prepare", "kind": "ingest", "path": ["corpus", "prep", "cpt"]},
      {"id": "tune", "kind": "ingest", "path": ["cpt", "sft"]},
      {"id": "score", "kind": "logs", "path": ["cpt", "forget"]},
      {"id": "tests", "kind": "ingest", "path": ["experts", "forget"]},
      {"id": "ship", "kind": "private", "path": ["sft", "deploy"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "It doesn't speak workshop",
        "caption": "Dealers type things like \"chainsuck on the small ring after the wet ride, also BB30 creak\". General models misread the slang, mix up standards and give generic advice. Retrieval helps with facts but not with understanding the language itself. The parent distributor has about 20 billion tokens of workshop text and wants a model that truly knows it.",
        "show": ["experts", "corpus"],
        "focus": ["corpus"],
        "flows": [],
        "callout": {"node": "experts", "side": "bottom", "title": "Requirements", "lines": ["Understand the jargon", "Keep general skills", "Answer like a mechanic", "Serve from Bedrock"]}
      },
      {
        "kind": "what",
        "title": "Continued pre-training",
        "caption": "Continued pre-training (CPT) trains an existing foundation model further on raw domain text, using the same next-token objective as the original pre-training. It adds knowledge, vocabulary and patterns; it doesn't teach the model to follow instructions, so instruction tuning usually follows. Too much narrow training can overwrite general skills: catastrophic forgetting.",
        "show": ["corpus", "cpt", "sft", "forget"],
        "focus": ["cpt"],
        "flows": ["tune", "score"],
        "cards": [
          {"title": "Raw text", "text": "JSONL records with one text field."},
          {"title": "Knowledge", "text": "Vocabulary and domain patterns."},
          {"title": "Then SFT", "text": "Teach it to answer."},
          {"title": "Risk", "text": "Catastrophic forgetting."}
        ]
      },
      {
        "kind": "how",
        "title": "Prepare, pre-train, check, tune",
        "caption": "A Glue Spark job cleans, deduplicates, augments and packs the corpus into 8,192-token records. A CPT recipe trains Nova 2 Lite on a HyperPod cluster, logging to MLflow. Each checkpoint is scored on the experts' domain test and a general test. The best checkpoint gets instruction tuning, then the model is imported into Bedrock for on-demand use.",
        "show": "all",
        "focus": [],
        "flows": ["prepare", "tune", "score", "tests", "ship"],
        "notes": {"prep": "Shuffled fields, key dropout, packing.", "forget": "Domain and general scores per checkpoint."}
      },
      {
        "kind": "action",
        "title": "The run that forgot",
        "caption": "Run 1 used a learning rate of 1e-4: domain score rose from 58% to 81%, but the general score fell 9 points, and translation suffered most. Run 2 lowered the rate to 1e-5, added weight decay and dropout, blended general data, and kept the best validation checkpoint: domain 79%, general down only 1 point. After instruction tuning, the domain score reached 86%.",
        "show": "all",
        "focus": [],
        "flows": ["score", "tune"],
        "notes": {"cpt": "Run 2: lr 1e-5, weight decay 0.05, dropout 0.1.", "forget": "General score: -9 in run 1, -1 in run 2."},
        "callout": {"node": "corpus", "side": "right", "title": "Domain / general", "lines": ["Base: 58% / baseline", "Run 1: 81% / -9", "Run 2 + SFT: 86% / -1"]}
      },
      {
        "kind": "features",
        "title": "Text prep and training hygiene",
        "caption": "Tokenization sets the budget: count tokens and pack whole samples into the context window instead of padding. Augment structured data by shuffling fields and dropping keys so the model learns meaning, not position. Guard against overfitting with a validation set, dropout and weight decay; against underfitting by training longer; and against forgetting with a low learning rate, blended general data and general tests.",
        "show": "all",
        "focus": ["prep", "cpt", "forget"],
        "flows": ["prepare", "score"],
        "cards": [
          {"title": "Tokens", "text": "Count, then pack to 8,192."},
          {"title": "Augment", "text": "Shuffle fields, drop keys."},
          {"title": "Overfitting", "text": "Validation loss, dropout, decay."},
          {"title": "Forgetting", "text": "Low lr, blend data, test general."}
        ]
      },
      {
        "kind": "when",
        "title": "Which strategy fits",
        "caption": "Use continued pre-training when you have a very large domain corpus and the model must understand the language itself. Use RAG when knowledge lives in a manageable set of documents or changes often. Use supervised fine-tuning for style, format and task behavior. Combine them: CPT for language, SFT for answers, RAG for current facts.",
        "show": "all",
        "focus": ["cpt"],
        "flows": [],
        "cards": [
          {"title": "CPT", "text": "Huge corpus, deep vocabulary."},
          {"title": "RAG", "text": "Documents, fresh facts."},
          {"title": "SFT", "text": "Style and task behavior."},
          {"title": "Combine", "text": "Language, answers, facts."}
        ]
      },
      {
        "kind": "recap",
        "title": "Continued pre-training in one picture",
        "caption": "A 20-billion-token workshop corpus is cleaned, augmented and packed by a Glue Spark job. Nova 2 Lite is continued-pre-trained on SageMaker HyperPod, with every checkpoint scored for domain gains and general losses. The best checkpoint is instruction-tuned and served from Amazon Bedrock. Dealers now get answers from a model that speaks workshop.",
        "show": "all",
        "focus": [],
        "flows": ["prepare", "tune", "score", "tests", "ship"]
      }
    ],
    "cheat": [
      ["Domain language", "continued pre-training"],
      ["Data", "JSONL, one text field"],
      ["Volume", "tens of billions of tokens"],
      ["Nova 2 Lite CPT", "SageMaker HyperPod recipe"],
      ["Packing", "' [DOC] ' up to 8,192 tokens"],
      ["Forgetting", "low lr, blend data, test general"],
      ["After CPT", "instruction tuning"]
    ],
    "links": [
      {"to": "fm-customization", "kind": "needs", "why": "CPT, fine-tuning and distillation compared."},
      {"to": "overfitting", "kind": "needs", "why": "Validation loss, dropout and regularization."},
      {"to": "rag", "kind": "vs", "why": "Adding knowledge without training."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/nova/latest/nova2-userguide/nova-hp-training.html",
      "https://docs.aws.amazon.com/nova/latest/nova2-userguide/nova-cpt-2.html",
      "https://docs.aws.amazon.com/nova/latest/nova2-userguide/nova-data-prep-cpt-2.html",
      "https://docs.aws.amazon.com/nova/latest/nova2-userguide/nova-model-training-job.html",
      "https://docs.aws.amazon.com/nova/latest/nova2-userguide/nova-forge.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/deploy-custom-model-on-demand.html"
    ]
  }
]);
