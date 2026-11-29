addExplainers([
  {
    "id": "fm-customization",
    "domain": 2,
    "skills": ["2.1.2", "2.1.4", "1.2.9"],
    "title": "Customizing foundation models",
    "subtitle": "Prompting, RAG, supervised and reinforcement fine-tuning, distillation and continued pre-training: what each fixes, and the data each needs.",
    "minutes": 15,
    "sprite": "model",
    "intro": [
      "The bike-parts shop's assistant is not quite right. Sometimes the format is off, sometimes it does not know a new policy, sometimes it sounds wrong, and the model is expensive. Each problem has a different fix, and only some of them change the model.",
      "Start light. Prompt engineering and RAG change only what goes into the model, so they are cheap and quick to undo. Amazon Bedrock offers three methods that change the weights: supervised fine-tuning, reinforcement fine-tuning and distillation. Continued pre-training for Amazon Nova runs on SageMaker AI.",
      "Each method needs a different kind of data. And sometimes a foundation model is not the answer at all."
    ],
    "sections": [
      {
        "heading": "1. Start with the lightest fix",
        "widget": "fm-tune",
        "steps": [
          {
            "title": "A format problem",
            "text": "The assistant returns the return status as a sentence one time and as a list the next. State the exact output format and allowed values in the prompt, and add a few examples. Prompting is the fastest and cheapest fix and costs no training. Pick each problem to see where it lands on the ladder.",
            "state": {"view": "ladder", "problem": "format"}
          },
          {
            "title": "A knowledge problem",
            "text": "The model does not know this month's return policy. Fine-tuning would bake today's policy into the weights, with no citations, and it would be outdated next month. Knowledge that changes belongs in a knowledge base, retrieved at question time.",
            "state": {"view": "ladder", "problem": "facts"}
          }
        ]
      },
      {
        "heading": "2. Change the model",
        "widget": "fm-tune",
        "steps": [
          {
            "title": "Supervised fine-tuning",
            "text": "Even with examples in the prompt, the support tone drifts. With a few thousand good prompt-response pairs from the best agents, supervised fine-tuning trains the model to answer that way every time. Training is charged by tokens processed (dataset tokens times epochs), plus monthly storage for the custom model.",
            "state": {"view": "ladder", "problem": "style"}
          },
          {
            "title": "Reinforcement fine-tuning",
            "text": "The shop wants the model to write price rules that pass its own validator, but nobody can write the ideal rule for every case. Reinforcement fine-tuning needs no labeled answers. A reward function scores each response, here a Lambda function that runs the validator, and the model learns to score higher. For subjective goals, an AI judge can give the reward.",
            "state": {"view": "ladder", "problem": "reward"}
          },
          {
            "title": "Distillation and continued pre-training",
            "text": "A large model answers well but is slow and expensive. Distillation lets it act as the teacher on your prompts and fine-tunes a smaller student on its answers. A different problem: the model misreads catalog codes and trade jargon. Continued pre-training on lots of raw domain text teaches that vocabulary, and it is usually followed by supervised fine-tuning.",
            "state": {"view": "ladder", "problem": "cost"}
          }
        ]
      },
      {
        "heading": "3. Prepare the data",
        "widget": "fm-tune",
        "steps": [
          {
            "title": "Labeled pairs for supervised fine-tuning",
            "text": "Each line of a JSONL file holds one example: a `prompt` and a `completion`, or the Converse message format with system, user and assistant turns for models that use it. Hold out a validation set. Remove PII and screen toxic or jailbreak pairs first, for example with `ApplyGuardrail`, so the model does not learn them.",
            "state": {"view": "data", "method": "sft"}
          },
          {
            "title": "Prompts, rewards and raw text",
            "text": "Reinforcement fine-tuning and distillation start from prompts only, either a dataset or existing Bedrock invocation logs. Reinforcement fine-tuning adds the reward function, and distillation lets the teacher write the answers. Continued pre-training takes raw text with no labels: blend in general text to limit forgetting. Switch between the methods.",
            "state": {"view": "data", "method": "rft"}
          }
        ]
      },
      {
        "heading": "4. Build, buy or customize",
        "widget": "fm-tune",
        "steps": [
          {
            "title": "Four ways to get a model",
            "text": "A purpose-built AI service (such as Amazon Comprehend for sentiment) needs no training, but it only does what it was built for. A pre-trained FM on Bedrock, with prompts and RAG, ships fastest for language tasks. A customized FM costs training and data. Your own model in SageMaker AI, such as XGBoost for fraud on tabular data, gives full control and often the lowest cost per prediction, but needs the most work. Compare them.",
            "state": {"view": "tradeoff", "option": "fm"}
          },
          {
            "title": "Run the custom model",
            "text": "After customization, the model needs inference capacity. Deploy it for on-demand inference through a custom model deployment and pay per use, or buy Provisioned Throughput for dedicated capacity. Evaluate it against the base model on the same test set, old tasks included, before switching traffic.",
            "state": {"view": "tradeoff", "option": "tuned"}
          }
        ]
      }
    ],
    "workflow": {
      "title": "From problem to method",
      "nodes": [
        {"id": "prompt", "label": "Prompt engineering", "sub": "format, examples", "section": 1},
        {"id": "rag", "label": "RAG", "sub": "fresh, cited knowledge", "section": 1},
        {"id": "sft", "label": "Supervised fine-tuning", "sub": "labeled pairs", "section": 2},
        {"id": "rft", "label": "Reinforcement fine-tuning", "sub": "rewards", "section": 2},
        {"id": "distill", "label": "Distillation", "sub": "teacher to student", "section": 2},
        {"id": "cpt", "label": "Continued pre-training", "sub": "raw domain text", "section": 2},
        {"id": "data", "label": "Prepare data", "sub": "JSONL, screened", "section": 3},
        {"id": "host", "label": "Host and evaluate", "sub": "on demand or provisioned", "section": 4}
      ]
    },
    "services": [
      {"id": "prompt-engineering", "role": "Fixes format and labels with instructions and examples, versioned in Prompt Management."},
      {"id": "bedrock-knowledge-bases", "role": "Adds this month's policies at question time."},
      {"id": "supervised-fine-tuning", "role": "Teaches the support tone from labeled pairs."},
      {"id": "reinforcement-fine-tuning", "role": "Optimizes price rules against a Lambda reward."},
      {"id": "model-distillation", "role": "Moves the large model's skill into a cheaper student."},
      {"id": "continued-pretraining", "role": "Teaches catalog codes and trade jargon from raw text."},
      {"id": "catastrophic-forgetting", "role": "The risk every weight-changing method carries."},
      {"id": "bedrock-guardrails", "role": "Screens the training pairs with ApplyGuardrail."},
      {"id": "provisioned-throughput", "role": "Dedicated capacity for the custom model."}
    ],
    "links": [
      {"to": "rag", "kind": "vs", "why": "Retrieval adds knowledge without changing the model."},
      {"to": "overfitting", "kind": "needs", "why": "Epochs, learning rate and forgetting apply to fine-tuning too."},
      {"to": "genai-scoring", "kind": "next", "why": "Measure whether the customized model is better."},
      {"to": "guardrails-action", "kind": "needs", "why": "Screen the training data first."},
      {"to": "genai-cost", "kind": "vs", "why": "Routing, caching and distillation all cut cost; compare them."}
    ],
    "metrics": [
      {"name": "Training and validation loss", "measures": "How well the model fits the training data and held-out examples.", "where": "Customization job metrics", "watch": "Validation loss rising: too many epochs, overfitting."},
      {"name": "Task score against the base model", "measures": "Quality on a held-out test set, before and after.", "where": "Amazon Bedrock Evaluations", "watch": "No gain: the problem was knowledge or prompting, not behavior."},
      {"name": "Old-task score", "measures": "General skills after customization.", "where": "Held-out general test set", "watch": "Dropping: catastrophic forgetting."},
      {"name": "Reward", "measures": "Average reward per response during reinforcement fine-tuning.", "where": "Reinforcement fine-tuning training metrics", "watch": "Rising reward with worse real answers: the reward can be gamed."},
      {"name": "Cost and latency per request", "measures": "What the customized or distilled model costs to run.", "where": "CloudWatch `AWS/Bedrock`, the bill", "watch": "Training cost plus storage must pay for itself."}
    ],
    "examLens": [
      "Output format or labels inconsistent: prompt engineering first (instructions, few-shot examples).",
      "Model lacks current or private knowledge that must be cited: RAG, not fine-tuning.",
      "Consistent task behavior or style from labeled prompt-response pairs: supervised fine-tuning.",
      "No labeled answers, but quality can be scored (tests, validators, judges): reinforcement fine-tuning with reward functions, for example in Lambda.",
      "A large model is accurate but too slow or expensive: distillation into a smaller student, using prompts or invocation logs.",
      "Domain vocabulary from large amounts of unlabeled text: continued pre-training (for Amazon Nova, on SageMaker AI).",
      "Fine-tuning data: JSONL with prompt and completion, or Converse messages; include a validation set.",
      "Customization cost: tokens processed (dataset tokens x epochs) plus monthly model storage; then on-demand deployment or Provisioned Throughput.",
      "Tabular predictions such as fraud: a custom model like XGBoost is usually faster and cheaper than an FM."
    ],
    "library": ["prompt-engineering", "supervised-fine-tuning", "reinforcement-fine-tuning", "model-distillation", "continued-pretraining", "catastrophic-forgetting", "amazon-nova"],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-model-fine-tuning.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/reinforcement-fine-tuning.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-prepare.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-use.html"
    ]
  }
]);
