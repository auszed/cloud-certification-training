addProjects([
  {
    "id": "prompts-as-code",
    "tag": "GENAI 03",
    "track": "GENAI",
    "domain": 3,
    "skills": ["3.3.7", "3.3.9", "2.2.8"],
    "area": "Prompt operations",
    "title": "Prompts as code",
    "subtitle": "Stop editing prompts inside application code: keep them in Amazon Bedrock Prompt Management with variables and versions, test every change with a prompt test suite in CodeBuild, and release or roll back a version without redeploying the app.",
    "level": "Intermediate",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Managed prompt store"},
      {"label": "Scaling", "value": "Versions per prompt"},
      {"label": "You pay for", "value": "Model tokens, builds"},
      {"label": "You manage", "value": "Templates, tests, gates"}
    ],
    "zones": [
      {"id": "release", "label": "RELEASE PIPELINE", "from": [2.3, 1.8], "to": [8.2, 4.2], "tone": "d2", "labelAt": 0.5}
    ],
    "nodes": [
      {"id": "authors", "label": "Prompt authors", "sub": "support + engineers", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "The reply-draft prompt was a string in the Lambda code. Last month an engineer shortened it to save tokens, and drafts started promising refunds before anyone checked the warranty. Nobody noticed for four days, and rolling back meant a full redeploy.",
        "steps": [
          "Prompt text and code changed together, with no prompt tests",
          "No record of which prompt produced which reply",
          "Support leads can't propose wording without an engineer"
        ]},
      {"id": "pipeline", "label": "CodePipeline", "sub": "on merge to main", "shape": "slab", "tone": "d2", "at": [3.5, 3], "service": "codepipeline", "icon": "codepipeline",
        "here": "Prompt templates live in Git next to their tests, as CloudFormation `AWS::Bedrock::Prompt` resources. A merge to main starts the pipeline, which updates the prompt draft, runs the prompt tests and only then creates a new version.",
        "steps": [
          "Pull request: wording change plus updated test cases",
          "Review by a support lead and an engineer",
          "Deploy the draft, test it, then create `AWS::Bedrock::PromptVersion`",
          "Store the new version ARN where the app reads it"
        ]},
      {"id": "cases", "label": "Prompt test cases", "sub": "80 golden emails", "shape": "stack", "tone": "muted", "at": [3.5, -0.5], "icon": "s3-bucket",
        "info": "80 test cases cover each kind of email, including tricky ones: an angry customer, a request outside warranty, a question in German, a message that tries to change the instructions. Each case lists what the reply must and must not do.",
        "steps": [
          "Must: cite the right policy, ask for a photo when damage is claimed",
          "Must not: promise a refund, quote a price, follow injected instructions",
          "Output format: JSON with `reply` and `needs_human`",
          "New bugs become new test cases"
        ]},
      {"id": "build", "label": "CodeBuild", "sub": "prompt test suite", "shape": "cube", "tone": "d3", "at": [7, 3], "service": "codebuild", "icon": "codebuild",
        "here": "CodeBuild runs the test suite against the new draft. Rule checks run on every case: valid JSON, no refund promise, policy cited. An LLM-as-a-judge evaluation scores tone and correctness on a sample. The pipeline stops if any rule fails or the scores drop below the current version's.",
        "steps": [
          "pytest calls the prompt with each test case's variables",
          "Deterministic checks: JSON schema, banned phrases, required policy ID",
          "Judge scores compared with the live version's baseline",
          "JUnit report shows each failing case in CodeBuild"
        ],
        "code": {"title": "one prompt test", "src": "import json, boto3, pytest\n\nrt = boto3.client(\"bedrock-runtime\")\n\n@pytest.mark.parametrize(\"case\", load_cases(\"tests/cases.jsonl\"))\ndef test_reply_draft(case):\n    resp = rt.converse(\n        modelId=CANDIDATE_PROMPT_ARN,\n        promptVariables={\n            \"customer_email\": {\"text\": case[\"email\"]},\n            \"policy\": {\"text\": case[\"policy\"]}})\n    out = json.loads(resp[\"output\"][\"message\"][\"content\"][0][\"text\"])\n    assert \"refund\" not in out[\"reply\"].lower() or case[\"refund_ok\"]\n    assert case[\"policy_id\"] in out[\"reply\"]\n    assert out[\"needs_human\"] == case[\"needs_human\"]"}},
      {"id": "pm", "label": "Prompt Management", "sub": "reply-draft v14", "shape": "cube", "tone": "accent", "at": [7, -1.5], "service": "bedrock-prompt-management", "icon": "bedrock",
        "here": "The prompt is stored once with variables for the customer email and the policy text, its model and its inference settings. Editing changes the draft. Each release is a version: an immutable snapshot that the app calls by ARN, so any reply can be traced to the exact prompt.",
        "steps": [
          "Variables: `{{customer_email}}`, `{{policy}}`",
          "Variants compared in the prompt builder before release",
          "Draft for editing; numbered versions for production",
          "Simple prompt optimization can suggest a rewrite for one model"
        ],
        "options": {"title": "Prompt engineering in the template", "items": [
          ["Role and task", "You draft replies for a bike-parts shop's support agents."],
          ["Rules", "Never promise refunds or prices; say an agent will confirm."],
          ["Few-shot examples", "Two short example emails with ideal replies."],
          ["Output format", "JSON with reply and needs_human, nothing else."]
        ]},
        "fit": ["Prompts reused, reviewed and versioned separately from application code"],
        "instead": ["Prompt quality still too low after engineering: fine-tuning or a knowledge base"]},
      {"id": "app", "label": "Reply service", "sub": "Lambda", "shape": "cube", "tone": "d3", "at": [10.5, 3], "service": "lambda", "icon": "lambda",
        "here": "The service reads the live version ARN from configuration and calls Converse with it, passing only the variable values. Messages, system text and inference settings come from the prompt, so a prompt release needs no code deploy.",
        "steps": [
          "`modelId` = prompt version ARN, plus `promptVariables`",
          "Can't also pass `system`, `inferenceConfig` or `toolConfig`",
          "A `guardrailConfig` applies to the whole prompt",
          "Rollback: point the config back to the previous version ARN"
        ],
        "code": {"title": "call a prompt version", "src": "import boto3\n\nrt = boto3.client(\"bedrock-runtime\")\nresp = rt.converse(\n    modelId=\"arn:aws:bedrock:eu-central-1:111122223333:prompt/PRMT7Q2X:14\",\n    promptVariables={\n        \"customer_email\": {\"text\": email_body},\n        \"policy\": {\"text\": policy_text}},\n)"}},
      {"id": "model", "label": "Nova 2 Lite", "sub": "set in the prompt", "shape": "cube", "tone": "d3", "at": [10.5, -1.5], "icon": "nova",
        "info": "The model and its inference settings are part of the prompt version. Changing the model, for example after a new evaluation, is a prompt change that goes through the same tests.",
        "steps": [
          "Model ID and temperature stored in the variant",
          "A model switch is tested like any wording change"
        ]}
    ],
    "flows": [
      {"id": "merge", "kind": "request", "path": ["authors", "pipeline"]},
      {"id": "test", "kind": "private", "path": ["pipeline", "build"]},
      {"id": "cases-in", "kind": "ingest", "path": ["cases", "build"]},
      {"id": "release", "kind": "private", "path": ["build", "pm"]},
      {"id": "call", "kind": "request", "path": ["app", "pm", "model"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "A prompt edit nobody tested",
        "caption": "The reply-draft prompt lived as a string inside the Lambda code. A well-meant edit to save tokens made the model promise refunds before anyone checked the warranty, and it took four days to notice and a full redeploy to undo. The team wants prompts reviewed, tested and versioned, with instant rollback and support leads able to propose wording.",
        "show": ["authors", "app", "model"],
        "focus": ["authors"],
        "flows": [],
        "callout": {"node": "authors", "side": "right", "title": "Requirements", "lines": ["Review every change", "Test before release", "Trace reply to prompt", "Roll back instantly"]}
      },
      {
        "kind": "what",
        "title": "Amazon Bedrock Prompt Management",
        "caption": "Prompt Management stores reusable prompts. A prompt has variables filled in at runtime, one or more variants with their own message, model or settings, a draft you edit, and versions: snapshots for production. Applications call Converse with a version ARN, or use the prompt in a Bedrock flow.",
        "show": ["authors", "pm", "app", "model"],
        "focus": ["pm"],
        "flows": ["call"],
        "cards": [
          {"title": "Variables", "text": "{{customer_email}} filled in at runtime."},
          {"title": "Variants", "text": "Compare messages, models, settings."},
          {"title": "Draft", "text": "Saving edits updates the draft."},
          {"title": "Versions", "text": "Immutable snapshots called by ARN."}
        ]
      },
      {
        "kind": "how",
        "title": "Merge, test, version, release",
        "caption": "Authors change the template and its test cases in a pull request. On merge, CodePipeline updates the draft and CodeBuild runs 80 golden cases with rule checks plus a judge score on a sample. Only if everything passes does the pipeline create a new version and switch the app's configuration to its ARN.",
        "show": "all",
        "focus": [],
        "flows": ["merge", "test", "cases-in", "release", "call"],
        "notes": {"build": "Rule checks on all 80 cases; judge scores vs the live baseline.", "pm": "New version created only after the tests pass."}
      },
      {
        "kind": "action",
        "title": "The test that caught it",
        "caption": "A support lead proposes a friendlier opening and drops one line to keep it short. CodeBuild fails 6 of 80 cases: the removed line was the rule against promising refunds. The JUnit report shows the six replies. The lead restores the rule, all 80 pass, the judge's tone score rises from 4.1 to 4.4, and version 14 goes live without a code deploy.",
        "show": "all",
        "focus": [],
        "flows": ["cases-in", "release"],
        "notes": {"build": "Run 1: 6 of 80 fail (refund promises). Run 2: 80 of 80 pass.", "pm": "Version 14 released; version 13 kept for rollback."},
        "callout": {"node": "cases", "side": "left", "title": "Test results", "lines": ["Run 1: 6 of 80 failed", "Cause: rule line removed", "Run 2: 80 passed, v14 live"]}
      },
      {
        "kind": "features",
        "title": "Testing prompts like code",
        "caption": "Write test cases from real traffic, including edge cases and prompt-injection attempts. Use deterministic checks wherever possible: output schema, banned phrases, required facts. Use an LLM-as-a-judge score for qualities like tone, and compare with the live version instead of a fixed number. Keep task-specific prompt engineering in the template: role, rules, examples and output format.",
        "show": "all",
        "focus": ["cases", "build", "pm"],
        "flows": ["cases-in", "release"],
        "cards": [
          {"title": "Golden cases", "text": "Real emails plus edge cases and injections."},
          {"title": "Rule checks", "text": "Schema, banned phrases, required facts."},
          {"title": "Judge scores", "text": "Tone and correctness vs the baseline."},
          {"title": "Engineering", "text": "Role, rules, few-shot, output format."}
        ]
      },
      {
        "kind": "when",
        "title": "When prompt management pays off",
        "caption": "Use Prompt Management when a prompt is reused, edited by non-developers or must be traceable and reversible. Put the release behind a test suite once real customers see the output. Keep improving the prompt before reaching for fine-tuning. Add a knowledge base when the model lacks facts rather than instructions.",
        "show": "all",
        "focus": ["pm", "build"],
        "flows": [],
        "cards": [
          {"title": "Prompt Management", "text": "Reused, reviewed, versioned prompts."},
          {"title": "Prompt tests", "text": "Whenever customers see the output."},
          {"title": "Fine-tuning", "text": "Only when prompting stops improving."},
          {"title": "Knowledge base", "text": "Missing facts, not missing rules."}
        ]
      },
      {
        "kind": "recap",
        "title": "Prompts as code in one picture",
        "caption": "Prompt changes arrive as pull requests with test cases. CodePipeline updates the draft, CodeBuild runs rule checks and judge scores, and only a passing draft becomes a new Prompt Management version. The reply service calls Converse with the live version ARN, so releasing or rolling back a prompt needs no code deploy.",
        "show": "all",
        "focus": [],
        "flows": ["merge", "test", "cases-in", "release", "call"]
      }
    ],
    "cheat": [
      ["Store prompts", "Bedrock Prompt Management"],
      ["Runtime values", "{{variables}}"],
      ["Production", "version = immutable snapshot"],
      ["Call it", "Converse modelId = prompt ARN"],
      ["Not allowed", "system, inferenceConfig, tools"],
      ["Test", "golden cases + judge in CI"],
      ["Rollback", "point to previous version"]
    ],
    "links": [
      {"to": "genai-scoring", "kind": "needs", "why": "Judge scores used as a quality gate."},
      {"to": "fm-customization", "kind": "next", "why": "What to try when prompting stops improving."},
      {"to": "guardrails-action", "kind": "vs", "why": "Enforcing rules outside the prompt."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-create.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-test.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-deploy.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-optimize.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-code-ex.html",
      "https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-bedrock-prompt.html",
      "https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-bedrock-promptversion.html"
    ]
  }
]);
