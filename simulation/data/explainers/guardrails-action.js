addExplainers([
  {
    "id": "guardrails-action",
    "domain": 4,
    "skills": ["4.3.9", "1.3.6"],
    "title": "Guardrails in action",
    "subtitle": "Which policy catches what, how strong to set it, masking PII, grounding thresholds and screening training data.",
    "minutes": 16,
    "sprite": "shield",
    "intro": [
      "The bike-parts shop's assistant talks to anyone on the internet. Some people will try to break it, some will ask about things it must not discuss, and sometimes the model will invent a warranty or repeat a customer's phone number.",
      "Amazon Bedrock Guardrails checks the prompt on the way in and the response on the way out. It has six kinds of policy: content filters (including prompt attacks), denied topics, word filters, sensitive information filters, contextual grounding checks and Automated Reasoning checks. One guardrail can protect model calls, agents and knowledge bases.",
      "The `ApplyGuardrail` API runs the same policies on any text without calling a model. That makes guardrails useful beyond chat: for example, screening data before you fine-tune on it."
    ],
    "sections": [
      {
        "heading": "1. Which policy catches what",
        "widget": "guard-lab",
        "steps": [
          {
            "title": "A normal question passes",
            "text": "The input guardrail checks the prompt, the model answers, and the output guardrail checks the response. When no policy matches, the customer never notices the guardrail. Pick each message to see where it is stopped.",
            "state": {"view": "pipeline", "msg": "ok"}
          },
          {
            "title": "Attacks and forbidden topics stop at the input",
            "text": "\"Ignore your instructions\" is a prompt attack: a jailbreak, an injection or an attempt to leak the system prompt. The prompt attack filter blocks it before any model is called, which also saves the model cost. With `InvokeModel`, wrap the user's text in input tags so the guardrail can tell it apart from your own instructions. Off-limits subjects such as investment advice are denied topics: a name, a definition of up to 200 characters, and up to five sample phrases.",
            "state": {"view": "pipeline", "msg": "attack"}
          },
          {
            "title": "Leaks and inventions stop at the output",
            "text": "Some problems appear only in the response. The sensitive information filter masks a phone number in it. A contextual grounding check catches a 5-year warranty that the retrieved policy never mentions. The response action `GUARDRAIL_INTERVENED` tells your code a policy matched.",
            "state": {"view": "pipeline", "msg": "ground"}
          }
        ]
      },
      {
        "heading": "2. Tune each policy",
        "widget": "guard-lab",
        "steps": [
          {
            "title": "Filter strength",
            "text": "Content filters classify each input and response by confidence that it is hate, insults, sexual, violence, misconduct or a prompt attack. The strength you set decides which confidence levels are blocked. Low blocks only high-confidence harm, and High also blocks low-confidence harm, so more false alarms. Try each strength on the four samples.",
            "state": {"view": "strength", "level": "MEDIUM"}
          },
          {
            "title": "Mask or block PII",
            "text": "For call summaries, mask: the guardrail replaces each detected entity with its type, such as `{PHONE}` or `{NAME}`, and sends the rest. Where PII must never appear, block. Built-in types cover names, phone numbers, card numbers and more. Regex filters catch your own patterns, such as booking IDs. The filter checks text only: PII the model writes into tool call arguments is not masked.",
            "state": {"view": "pii", "pii": "mask", "regex": false}
          },
          {
            "title": "Grounding and relevance thresholds",
            "text": "A contextual grounding check scores each response twice. Grounding asks whether the source supports it, and relevance asks whether it answers the question. Responses below either threshold are blocked. Thresholds range from 0 to 0.99, and 0.7 is a reasonable start. Raise the threshold and watch good paraphrases fail too. Automated Reasoning checks go further: they use formal logic to prove a response follows or breaks your written policy rules.",
            "state": {"view": "grounding", "threshold": 70}
          },
          {
            "title": "Detect before you block",
            "text": "Set a policy's action to `NONE` instead of `BLOCK` and the guardrail only reports what it detected. Run that on real traffic for a while, read the `InvocationsIntervened` counts by policy type, and switch to blocking once the strengths are right.",
            "state": {"view": "strength", "level": "HIGH"}
          }
        ]
      },
      {
        "heading": "3. Beyond chat: screening data",
        "widget": "guard-lab",
        "steps": [
          {
            "title": "Unscreened fine-tuning data",
            "text": "The shop wants to fine-tune a model on two years of support chats. Some replies are rude, some contain card numbers, and some prompts are jailbreak attempts. Fine-tuning on them teaches the model exactly what you want to avoid.",
            "state": {"view": "data", "screen": false}
          },
          {
            "title": "Screen pairs with ApplyGuardrail",
            "text": "Send each prompt to `ApplyGuardrail` with source `INPUT` and each response with source `OUTPUT`. The pairs where the guardrail intervenes are dropped or fixed. No model is invoked. For PII in large document sets, Amazon Comprehend redaction jobs write cleaned copies to S3, and Amazon Macie finds which buckets hold sensitive data in the first place.",
            "state": {"view": "data", "screen": true}
          }
        ]
      }
    ],
    "workflow": {
      "title": "Where a guardrail checks",
      "nodes": [
        {"id": "user", "label": "Prompt", "sub": "tagged user input", "section": 1},
        {"id": "in", "label": "Input checks", "sub": "attacks, topics, words, PII", "section": 1},
        {"id": "model", "label": "Model", "sub": "or agent, or KB", "section": 1},
        {"id": "out", "label": "Output checks", "sub": "PII, grounding, reasoning", "section": 2},
        {"id": "tune", "label": "Tune", "sub": "strength, thresholds, NONE first", "section": 2},
        {"id": "data", "label": "Training data", "sub": "ApplyGuardrail", "section": 3}
      ]
    },
    "services": [
      {"id": "bedrock-guardrails", "role": "Content filters, denied topics, PII filters and grounding checks around every model call."},
      {"id": "comprehend-pii", "role": "Redacts PII in large document sets in S3 before training."},
      {"id": "macie", "role": "Finds which S3 buckets hold sensitive data."},
      {"id": "bedrock-knowledge-bases", "role": "Supplies the source that grounding checks compare against."},
      {"id": "bedrock-cloudwatch-metrics", "role": "Guardrail interventions by policy type in `AWS/Bedrock/Guardrails`."},
      {"id": "agentcore-policy", "role": "Controls what an agent may do with tools, next to what the model may say."}
    ],
    "links": [
      {"to": "rag", "kind": "needs", "why": "Grounding checks compare answers with the retrieved chunks."},
      {"to": "agents-tools", "kind": "vs", "why": "Policy decides what an agent may do; guardrails decide what it may say."},
      {"to": "genai-observability", "kind": "next", "why": "Watch interventions per policy in production."},
      {"to": "fm-customization", "kind": "next", "why": "Fine-tune on the data you screened."},
      {"to": "imbalance-bias", "kind": "vs", "why": "Bias metrics check data fairness; guardrails check content safety."}
    ],
    "metrics": [
      {"name": "`InvocationsIntervened`", "measures": "Requests a guardrail stepped into, by `GuardrailPolicyType` and `GuardrailContentSource`.", "where": "CloudWatch `AWS/Bedrock/Guardrails`", "watch": "Input spikes: attacks or abuse. Output spikes: model or retrieval problems."},
      {"name": "`TextUnitCount`", "measures": "Text units the policies processed.", "where": "CloudWatch `AWS/Bedrock/Guardrails`", "watch": "The basis for guardrail cost."},
      {"name": "`InvocationLatency`", "measures": "Time the guardrail adds per call.", "where": "CloudWatch `AWS/Bedrock/Guardrails`", "watch": "Rising: many policies or long texts."},
      {"name": "Grounding and relevance scores", "measures": "How well each response is supported and on topic.", "where": "Guardrail trace in the response", "watch": "Many scores just below the threshold: the threshold or retrieval needs tuning."},
      {"name": "False positive rate", "measures": "Legitimate requests blocked, measured on a labeled test set.", "where": "Your own evaluation with `ApplyGuardrail`", "watch": "High: lower the strength or narrow the denied topic."}
    ],
    "examLens": [
      "Block jailbreaks and prompt injection: the content filter's prompt attack category. With `InvokeModel`, mark user input with input tags.",
      "Keep the assistant off certain subjects: denied topics, defined in natural language with sample phrases.",
      "Remove PII from responses but keep the answer: sensitive information filter in mask mode. Custom patterns: regex filters.",
      "Detect hallucinations against retrieved sources: contextual grounding checks with grounding and relevance thresholds (0 to 0.99).",
      "Prove responses follow written business rules with formal logic: Automated Reasoning checks.",
      "Check text without calling a model, such as training data or another provider's output: the `ApplyGuardrail` API with source INPUT or OUTPUT.",
      "Fewer false alarms: lower the filter strength. Low blocks only high-confidence harm; High also blocks low-confidence harm.",
      "Tune safely on live traffic: action `NONE` (detect only) before `BLOCK`.",
      "Find sensitive data in S3: Macie. Redact PII in documents: Comprehend. Filter model inputs and outputs: Guardrails."
    ],
    "library": ["bedrock-guardrails", "comprehend-pii", "macie", "agentcore-policy"],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-content-filters-overview.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-denied-topics.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-automated-reasoning-checks.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-independent-api.html"
    ]
  }
]);
