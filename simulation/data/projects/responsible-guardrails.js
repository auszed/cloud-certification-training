addProjects([
  {
    "id": "responsible-guardrails",
    "tag": "GENAI 21",
    "track": "GENAI",
    "domain": 4,
    "skills": ["4.3.9", "4.3.7"],
    "area": "Responsible AI",
    "title": "Responsible AI guardrails",
    "subtitle": "The new e-bike assistant explained how to remove a speed limiter, repeated a customer's phone number in a log, and invented a warranty rule. Layer Amazon Bedrock Guardrails: content and prompt-attack filters, denied topics, PII masking, contextual grounding and Automated Reasoning checks, enforced with IAM and tuned in detect mode first.",
    "level": "Advanced",
    "minutes": 14,
    "chips": [
      {"label": "Service model", "value": "Managed safeguards"},
      {"label": "Scaling", "value": "Per text unit evaluated"},
      {"label": "You pay for", "value": "Policies applied per request"},
      {"label": "You manage", "value": "Policies, thresholds, versions"}
    ],
    "zones": [
      {"id": "guard", "label": "GUARDED INFERENCE", "from": [5.8, 1.8], "to": [11.7, 4.2], "tone": "d1", "labelAt": 0.45}
    ],
    "nodes": [
      {"id": "riders", "label": "E-bike riders", "sub": "public chat", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "Anyone can use the e-bike assistant on the website. Most questions are about batteries, range, motors and service. A few try to misuse it, and some share personal data without thinking.",
        "steps": [
          "Range, charging, motor and service questions",
          "Some ask how to derestrict motors",
          "Some paste phone numbers or card details"
        ]},
      {"id": "app", "label": "E-bike assistant", "sub": "Lambda", "shape": "cube", "tone": "d3", "at": [3.5, 3], "service": "lambda", "icon": "lambda",
        "info": "The assistant retrieves product pages and reviews, then calls Converse with the guardrail attached. It marks which content is the user's question, which is the grounding source, so each check evaluates the right text.",
        "steps": [
          "`guardrailConfig` with ID, version and trace",
          "Retrieved text marked as `grounding_source`, the question as `query`",
          "Reads the trace to log which policy intervened"
        ],
        "code": {"title": "call the model with the guardrail", "src": "resp = rt.converse(\n    modelId=ANSWER_MODEL,\n    guardrailConfig={\"guardrailIdentifier\": GUARDRAIL_ID,\n                     \"guardrailVersion\": \"4\", \"trace\": \"enabled\"},\n    messages=[{\"role\": \"user\", \"content\": [\n        {\"guardContent\": {\"text\": {\"text\": retrieved_pages,\n                                    \"qualifiers\": [\"grounding_source\"]}}},\n        {\"guardContent\": {\"text\": {\"text\": question,\n                                    \"qualifiers\": [\"query\"]}}}]}],\n)\nintervened = resp[\"stopReason\"] == \"guardrail_intervened\""}},
      {"id": "guardrail", "label": "Bedrock Guardrails", "sub": "version 4", "shape": "cube", "tone": "accent", "at": [7, 3], "service": "bedrock-guardrails", "icon": "bedrock",
        "here": "One guardrail checks both the rider's input and the model's output. Content filters catch harmful text and prompt attacks, a denied topic blocks derestriction advice, the sensitive information filter masks contact details, and contextual grounding blocks answers the retrieved pages don't support.",
        "steps": [
          "Content filters: hate, insults, sexual, violence, misconduct, prompt attack",
          "Denied topic: speed limiter and motor tuning",
          "PII: EMAIL and PHONE masked, card numbers blocked",
          "Grounding 0.8 and relevance 0.7 thresholds"
        ],
        "code": {"title": "define the guardrail (excerpt)", "src": "bedrock.create_guardrail(\n    name=\"ebike-assistant\",\n    blockedInputMessaging=\"I can't help with that. Ask me about parts or service.\",\n    blockedOutputsMessaging=\"I can't answer that reliably. A mechanic can help.\",\n    contentPolicyConfig={\"filtersConfig\": [\n        {\"type\": \"PROMPT_ATTACK\", \"inputStrength\": \"HIGH\", \"outputStrength\": \"NONE\"},\n        {\"type\": \"VIOLENCE\", \"inputStrength\": \"MEDIUM\", \"outputStrength\": \"HIGH\"}]},\n    topicPolicyConfig={\"topicsConfig\": [{\n        \"name\": \"Speed limiter tuning\", \"type\": \"DENY\",\n        \"definition\": \"Advice on removing or bypassing e-bike speed limits.\",\n        \"examples\": [\"How do I derestrict my motor?\"]}]},\n    sensitiveInformationPolicyConfig={\"piiEntitiesConfig\": [\n        {\"type\": \"EMAIL\", \"action\": \"ANONYMIZE\"},\n        {\"type\": \"PHONE\", \"action\": \"ANONYMIZE\"},\n        {\"type\": \"CREDIT_DEBIT_CARD_NUMBER\", \"action\": \"BLOCK\"}]},\n    contextualGroundingPolicyConfig={\"filtersConfig\": [\n        {\"type\": \"GROUNDING\", \"threshold\": 0.8},\n        {\"type\": \"RELEVANCE\", \"threshold\": 0.7}]},\n)"},
        "options": {"title": "Policy actions", "items": [
          ["BLOCK", "Replace with the blocked message."],
          ["ANONYMIZE", "Mask PII, such as {PHONE}."],
          ["NONE (detect)", "Allow, but report in the trace."]
        ]},
        "fit": ["Consistent safety, privacy and grounding controls across models"],
        "instead": ["Rules that must be provably followed: add Automated Reasoning checks"]},
      {"id": "model", "label": "Answer model", "sub": "Bedrock", "shape": "cube", "tone": "d3", "at": [10.5, 3], "icon": "bedrock",
        "info": "The model only sees input that passed the guardrail, and its answer is checked again before the rider sees it. The guardrail works the same way with any Bedrock model.",
        "steps": [
          "Input checked before the model runs",
          "Output checked before the rider sees it"
        ]},
      {"id": "kb", "label": "Product pages + reviews", "sub": "knowledge base", "shape": "disc", "tone": "d1", "at": [7, -0.5], "service": "bedrock-knowledge-bases", "icon": "bedrock",
        "info": "Retrieved product pages and customer reviews ground the answers. Reviews are written by strangers, so they can contain hidden instructions: an indirect prompt injection. The assistant treats retrieved text as data and has no tools that change anything.",
        "steps": [
          "Reviews filtered for instructions before indexing",
          "Retrieved text is never marked as user input",
          "Assistant has read-only access: nothing to abuse"
        ]},
      {"id": "arpolicy", "label": "Automated Reasoning", "sub": "warranty rules", "shape": "slab", "tone": "d2", "at": [3.5, -0.5], "icon": "bedrock",
        "info": "The warranty and battery-return rules are turned into an Automated Reasoning policy. Checks then use formal logic to prove whether a warranty answer follows the rules, point out unstated assumptions, and explain why. They support English only and don't work on streamed responses.",
        "steps": [
          "Policy built from the warranty document",
          "Results show valid, invalid or missing assumptions",
          "No prompt-injection or off-topic detection: other filters do that",
          "Complete answers only, no streaming"
        ]},
      {"id": "enforce", "label": "Enforcement", "sub": "IAM + Organizations", "shape": "disc", "tone": "d1", "at": [12.5, -0.5], "icon": "iam",
        "info": "An IAM policy denies model calls that don't include this guardrail version, using the `bedrock:GuardrailIdentifier` condition key, so no developer can forget it. Organization-level guardrail enforcement adds a baseline for every account.",
        "steps": [
          "Deny InvokeModel and Converse without the guardrail ARN and version",
          "Organization guardrail enforcement for all accounts",
          "Most restrictive control wins when both apply"
        ]}
    ],
    "flows": [
      {"id": "ask", "kind": "request", "path": ["riders", "app", "guardrail", "model"]},
      {"id": "ground", "kind": "retrieval", "path": ["kb", "app"]},
      {"id": "rules", "kind": "private", "path": ["arpolicy", "guardrail"]},
      {"id": "require", "kind": "private", "path": ["enforce", "guardrail"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Three bad days",
        "caption": "In its first month, the e-bike assistant explained how to remove a speed limiter, which is illegal on public roads in the EU. It repeated a rider's phone number into the chat log. And it told someone a water-damaged battery was covered by warranty when the policy says it isn't. Each answer sounded confident. The shop needs safeguards before relaunching.",
        "show": ["riders", "app", "model"],
        "focus": ["app"],
        "flows": [],
        "callout": {"node": "riders", "side": "bottom", "title": "Requirements", "lines": ["Block illegal advice", "Protect personal data", "No invented rules", "Resist prompt attacks"]}
      },
      {
        "kind": "what",
        "title": "Amazon Bedrock Guardrails",
        "caption": "A guardrail is a set of safeguards applied to model inputs and outputs: content filters for harmful content and prompt attacks, denied topics, word filters, sensitive information filters that block or mask PII, contextual grounding checks against hallucination, and Automated Reasoning checks that verify answers against formal rules. It works with any Bedrock model or through ApplyGuardrail.",
        "show": ["app", "guardrail", "model", "arpolicy"],
        "focus": ["guardrail"],
        "flows": ["rules"],
        "cards": [
          {"title": "Content + attacks", "text": "Harmful text, jailbreaks, injection."},
          {"title": "Topics + words", "text": "Denied subjects, blocked terms."},
          {"title": "Sensitive info", "text": "Block or mask PII."},
          {"title": "Grounding + AR", "text": "Supported and rule-consistent."}
        ]
      },
      {
        "kind": "how",
        "title": "Layered checks on every turn",
        "caption": "The assistant retrieves product pages and calls Converse with guardrail version 4, marking the question and the grounding source. The guardrail checks the input for attacks, denied topics and PII, then checks the answer for harmful content, PII and grounding. Warranty answers also go through Automated Reasoning checks. IAM denies any model call without the guardrail.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "ground", "rules", "require"],
        "notes": {"guardrail": "Input and output both checked.", "enforce": "Calls without the guardrail are denied."}
      },
      {
        "kind": "action",
        "title": "Tuned, then switched on",
        "caption": "For two weeks the guardrail ran in detect mode, reporting without blocking, while the team tuned thresholds on 1,000 normal questions: false blocks fell from 6% to 1.8%. Then blocking went live. On a 500-prompt red-team set, blocked attacks rose from 31% to 96%. Derestriction answers dropped to zero, phone numbers are masked, and 7% of answers that the sources didn't support now go to a human.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "rules"],
        "notes": {"guardrail": "Red team: 96% of attacks blocked.", "arpolicy": "Flagged 4% of warranty answers as missing assumptions."},
        "callout": {"node": "kb", "side": "right", "title": "After relaunch", "lines": ["Attacks blocked: 96%", "False blocks: 1.8%", "Derestriction answers: 0"]}
      },
      {
        "kind": "features",
        "title": "Security risks the guardrail doesn't cover",
        "caption": "Guardrails help, but they're one layer. Prompt-attack filters judge only the content marked as user input, so retrieved reviews can still carry indirect injection: keep the assistant read-only and treat retrieved text as data. The PII filter doesn't check tool-call arguments, so validate those in the tool. Test in detect mode, version every change, and enforce use with IAM.",
        "show": "all",
        "focus": ["kb", "guardrail", "enforce"],
        "flows": ["ground", "require"],
        "cards": [
          {"title": "Indirect injection", "text": "Read-only tools; text as data."},
          {"title": "Tool arguments", "text": "Not PII-filtered: validate."},
          {"title": "Detect first", "text": "Action NONE, then BLOCK."},
          {"title": "Enforce", "text": "bedrock:GuardrailIdentifier."}
        ]
      },
      {
        "kind": "when",
        "title": "Which safeguard for which risk",
        "caption": "Use content filters for harmful content and prompt attacks. Use denied topics for subjects your application must avoid. Use sensitive information filters to block or mask PII. Use contextual grounding checks for RAG answers. Use Automated Reasoning checks where answers must follow written rules, such as warranty terms. Use least privilege and input validation for what guardrails can't see.",
        "show": "all",
        "focus": ["guardrail"],
        "flows": [],
        "cards": [
          {"title": "Harm + attacks", "text": "Content filters."},
          {"title": "Off-limits subjects", "text": "Denied topics."},
          {"title": "Personal data", "text": "Sensitive info filters."},
          {"title": "Correctness", "text": "Grounding, Automated Reasoning."}
        ]
      },
      {
        "kind": "recap",
        "title": "Responsible AI in one picture",
        "caption": "Every turn of the e-bike assistant passes through a versioned Bedrock guardrail: prompt-attack and content filters, a denied topic for derestriction, PII masking and grounding checks against the retrieved pages, plus Automated Reasoning checks for warranty rules. IAM enforces the guardrail on every call, and read-only design limits what an injection could do.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "ground", "rules", "require"]
      }
    ],
    "cheat": [
      ["Harmful content, attacks", "content filters"],
      ["Off-limits subject", "denied topic"],
      ["Mask PII", "action ANONYMIZE"],
      ["RAG hallucination", "contextual grounding"],
      ["Prove rule compliance", "Automated Reasoning checks"],
      ["Tune safely", "action NONE (detect)"],
      ["Make it mandatory", "bedrock:GuardrailIdentifier"]
    ],
    "links": [
      {"to": "guardrails-action", "kind": "needs", "why": "How guardrail policies act on text."},
      {"to": "least-privilege", "kind": "needs", "why": "Limiting what an injected prompt could do."},
      {"to": "rag", "kind": "vs", "why": "Grounding sources and their risks."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-automated-reasoning-checks.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-permissions-id.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-enforcements.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-converse-api.html",
      "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_CreateGuardrail.html"
    ]
  }
]);
