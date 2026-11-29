addProjects([
  {
    "id": "secure-bedrock-access",
    "tag": "GENAI 25",
    "track": "GENAI",
    "domain": 4,
    "skills": ["4.3.8", "4.3.3"],
    "area": "Security",
    "title": "Secure access to Bedrock",
    "subtitle": "A long-term Amazon Bedrock API key turned up in a public code snippet, and every app shared one broad role. Give apps IAM roles scoped to their own models, give developers short-term API keys only where a tool needs a bearer token, block long-term keys with an SCP, keep traffic on a VPC endpoint, and audit with CloudTrail.",
    "level": "Advanced",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "IAM + credentials"},
      {"label": "Scaling", "value": "Per principal and app"},
      {"label": "You pay for", "value": "Nothing extra for IAM"},
      {"label": "You manage", "value": "Roles, keys, policies"}
    ],
    "zones": [
      {"id": "iam", "label": "IAM", "from": [2.3, 1.8], "to": [8.2, 4.2], "tone": "d1", "labelAt": 0.5}
    ],
    "nodes": [
      {"id": "devs", "label": "Developers", "sub": "Identity Center", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "Eight developers build and test the shop's AI features. They sign in through IAM Identity Center and get temporary credentials for a developer role. A few tools they use only accept a bearer token, so they generate short-term API keys from that role.",
        "steps": [
          "Sign in with IAM Identity Center",
          "Temporary credentials for the developer role",
          "Short-term API key only when a tool needs one"
        ],
        "code": {"title": "short-term key from the developer role", "src": "import os\nfrom aws_bedrock_token_generator import provide_token\n\n# uses the developer's temporary credentials; valid up to 12 hours,\n# only in the Region it was generated for\nos.environ[\"AWS_BEARER_TOKEN_BEDROCK\"] = provide_token()"}},
      {"id": "apps", "label": "Shop apps", "sub": "Lambda roles", "shape": "cube", "tone": "d3", "at": [3.5, 3], "service": "lambda", "icon": "lambda",
        "info": "Each app has its own execution role. The support assistant may only call its own inference profile and the models behind it, and may only use the guardrail it must apply. No app has `bedrock:*` and no app uses an API key.",
        "steps": [
          "One role per app, temporary credentials, SigV4",
          "Allow only Converse and InvokeModel on its profile",
          "Profile ARN plus the foundation models it routes to",
          "No long-lived secrets in code or environment"
        ],
        "code": {"title": "support assistant role policy", "src": "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [{\n    \"Effect\": \"Allow\",\n    \"Action\": [\"bedrock:InvokeModel\", \"bedrock:InvokeModelWithResponseStream\"],\n    \"Resource\": [\n      \"<support inference profile ARN>\",\n      \"<foundation model ARN in each destination Region>\"\n    ]\n  }]\n}"}},
      {"id": "creds", "label": "Credential choice", "sub": "IAM vs API keys", "shape": "cube", "tone": "accent", "at": [7, 3], "service": "bedrock-api-keys", "icon": "iam",
        "here": "Bedrock accepts SigV4-signed requests from IAM credentials or a bearer token from a Bedrock API key. Apps use IAM roles. Short-term keys inherit the permissions of the principal that made them and last up to 12 hours. Long-term keys create an IAM user and are meant only for exploration, so the shop blocks them.",
        "steps": [
          "Production apps: IAM roles, temporary credentials",
          "People: Identity Center, short-term keys if needed",
          "Long-term keys: exploration only, blocked here",
          "API keys aren't logged; the calls are"
        ],
        "options": {"title": "Credential types", "items": [
          ["IAM role", "Temporary, scoped: apps."],
          ["Short-term key", "Up to 12 h, one Region."],
          ["Long-term key", "Creates an IAM user: avoid."]
        ]},
        "fit": ["Choosing the right credential for each caller"],
        "instead": ["Every AWS-hosted workload: an IAM role, never an API key"]},
      {"id": "endpoint", "label": "VPC endpoint", "sub": "bedrock-runtime", "shape": "disc", "tone": "d1", "at": [7, -0.5], "service": "vpc-interface-endpoints", "icon": "vpc-endpoints",
        "info": "Apps reach Bedrock through an interface endpoint for `bedrock-runtime`, so traffic stays off the internet. The endpoint policy allows only the inference actions and only principals from the shop's account.",
        "steps": [
          "com.amazonaws.<region>.bedrock-runtime",
          "Endpoint policy: inference actions, own account only",
          "Default policy would allow full Bedrock access"
        ]},
      {"id": "scp", "label": "Organization guardrails", "sub": "SCP", "shape": "slab", "tone": "d2", "at": [3.5, -0.5], "icon": "iam",
        "info": "A service control policy denies long-term API key use on both Bedrock endpoints and denies creating Bedrock service-specific credentials. It applies to every account, whatever the local IAM policies say.",
        "steps": [
          "Deny bedrock:CallWithBearerToken for LONG_TERM keys",
          "Also deny bedrock-mantle:CallWithBearerToken",
          "Deny iam:CreateServiceSpecificCredential for Bedrock",
          "Guardrail use required with bedrock:GuardrailIdentifier"
        ],
        "code": {"title": "SCP: no long-term API keys", "src": "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\"Effect\": \"Deny\", \"Action\": \"bedrock:CallWithBearerToken\", \"Resource\": \"*\",\n     \"Condition\": {\"StringEquals\": {\"bedrock:bearerTokenType\": \"LONG_TERM\"}}},\n    {\"Effect\": \"Deny\", \"Action\": \"bedrock-mantle:CallWithBearerToken\", \"Resource\": \"*\",\n     \"Condition\": {\"StringEquals\": {\"bedrock-mantle:bearerTokenType\": \"LONG_TERM\"}}},\n    {\"Effect\": \"Deny\", \"Action\": \"iam:CreateServiceSpecificCredential\", \"Resource\": \"*\",\n     \"Condition\": {\"StringEquals\": {\n       \"iam:ServiceSpecificCredentialServiceName\": \"bedrock.amazonaws.com\"}}}\n  ]\n}"}},
      {"id": "bedrock", "label": "Amazon Bedrock", "sub": "models + guardrail", "shape": "cube", "tone": "d3", "at": [10.5, 3], "icon": "bedrock",
        "info": "Bedrock checks every request against the caller's identity policies, the SCP and the endpoint policy. Requests that don't name the required guardrail are denied by the guardrail condition key.",
        "steps": [
          "Identity policy, SCP and endpoint policy all apply",
          "An explicit deny anywhere wins",
          "Guardrail required on every inference call"
        ]},
      {"id": "trail", "label": "CloudTrail", "sub": "audit", "shape": "disc", "tone": "d1", "at": [10.5, -0.5], "icon": "cloudtrail",
        "info": "CloudTrail records InvokeModel, Converse and their streaming versions as management events, with the caller's identity. The API key itself is never logged. An EventBridge rule alerts security when anyone creates a service-specific credential or changes the SCP.",
        "steps": [
          "InvokeModel and Converse as management events",
          "Caller identity on every event; keys not logged",
          "Alert on CreateServiceSpecificCredential",
          "Access Analyzer to find unused permissions"
        ]}
    ],
    "flows": [
      {"id": "call", "kind": "private", "path": ["apps", "creds", "bedrock"]},
      {"id": "dev", "kind": "request", "path": ["devs", "apps"]},
      {"id": "net", "kind": "private", "path": ["creds", "endpoint"]},
      {"id": "policy", "kind": "private", "path": ["scp", "endpoint"]},
      {"id": "audit", "kind": "logs", "path": ["bedrock", "trail"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "A key in a public snippet",
        "caption": "A security scanner found a long-term Bedrock API key in a code snippet a developer had posted publicly. The key could call any model. Worse, all four shop apps shared one role with bedrock:*, so nobody could say which app called what. The key was revoked within an hour, but the shop needs access that can't leak like this again.",
        "show": ["devs", "apps", "bedrock"],
        "focus": ["apps"],
        "flows": [],
        "callout": {"node": "devs", "side": "bottom", "title": "Requirements", "lines": ["No long-lived keys", "One role per app", "Private network path", "Full audit trail"]}
      },
      {
        "kind": "what",
        "title": "Two ways to authenticate",
        "caption": "Amazon Bedrock accepts IAM credentials, which sign each request with SigV4, or a Bedrock API key sent as a bearer token. Short-term API keys last up to 12 hours, work only in one Region, and inherit the permissions of the principal that generated them. Long-term keys last until they expire and create an IAM user, so AWS recommends them only for exploration.",
        "show": ["devs", "apps", "creds", "bedrock"],
        "focus": ["creds"],
        "flows": ["call", "dev"],
        "cards": [
          {"title": "IAM role", "text": "Temporary, signed requests."},
          {"title": "Short-term key", "text": "12 h, one Region."},
          {"title": "Long-term key", "text": "Exploration only."},
          {"title": "Permissions", "text": "IAM decides either way."}
        ]
      },
      {
        "kind": "how",
        "title": "Least privilege at every layer",
        "caption": "Each app has its own role, allowed to invoke only its inference profile and the models behind it. Developers sign in with Identity Center and use short-term keys only for tools that need a bearer token. An SCP blocks long-term keys. Apps reach Bedrock through a VPC endpoint with a tight policy, and CloudTrail records every call with its caller.",
        "show": "all",
        "focus": [],
        "flows": ["call", "dev", "net", "policy", "audit"],
        "notes": {"scp": "Long-term keys denied.", "apps": "One role per app."}
      },
      {
        "kind": "action",
        "title": "Locked down in two weeks",
        "caption": "Within two weeks the shared role was gone: four app roles replaced it, each with two actions on its own resources. Access Analyzer showed the old role had used 3 of its 60 granted actions. Long-term keys dropped from 11 to zero, and a test key made in a sandbox account was denied by the SCP. CloudTrail now shows which app made each call.",
        "show": "all",
        "focus": [],
        "flows": ["call", "audit"],
        "notes": {"creds": "Long-term keys: 11 to 0.", "trail": "Every call tied to an app role."},
        "callout": {"node": "scp", "side": "right", "title": "After two weeks", "lines": ["Shared role removed", "Long-term keys: 0", "4 scoped app roles"]}
      },
      {
        "kind": "features",
        "title": "Details that matter",
        "caption": "To block API keys fully, deny CallWithBearerToken on both bedrock and bedrock-mantle. Use the bearerTokenType condition to block only long-term keys. Cross-Region profiles need permission for the profile and the foundation models in each destination Region. The default VPC endpoint policy allows full access, so write your own. API keys aren't logged, but the calls are.",
        "show": "all",
        "focus": ["scp", "endpoint", "trail"],
        "flows": ["policy", "audit"],
        "cards": [
          {"title": "Both endpoints", "text": "bedrock and bedrock-mantle."},
          {"title": "bearerTokenType", "text": "SHORT_TERM or LONG_TERM."},
          {"title": "Profile ARNs", "text": "Plus models per Region."},
          {"title": "Endpoint policy", "text": "Default is full access."}
        ]
      },
      {
        "kind": "when",
        "title": "Which credential for which caller",
        "caption": "Use IAM roles for anything running on AWS: Lambda, ECS, EC2, SageMaker. Use IAM Identity Center for people. Use short-term API keys when a tool or SDK only supports bearer tokens, generated from a properly scoped role. Use long-term keys only for brief exploration, in a sandbox account, with a short expiry, and never in production.",
        "show": "all",
        "focus": ["creds", "apps", "devs"],
        "flows": [],
        "cards": [
          {"title": "Workloads on AWS", "text": "IAM roles."},
          {"title": "People", "text": "Identity Center."},
          {"title": "Bearer-only tools", "text": "Short-term keys."},
          {"title": "Exploration", "text": "Long-term, sandbox only."}
        ]
      },
      {
        "kind": "recap",
        "title": "Secure access in one picture",
        "caption": "Each shop app calls Bedrock with its own least-privilege IAM role through a VPC endpoint with a tight policy. Developers use Identity Center and short-term API keys only when a tool needs a bearer token. An SCP blocks long-term keys and requires the guardrail, and CloudTrail ties every model call to the role that made it.",
        "show": "all",
        "focus": [],
        "flows": ["call", "dev", "net", "policy", "audit"]
      }
    ],
    "cheat": [
      ["App on AWS calls Bedrock", "IAM role, least privilege"],
      ["Tool needs a bearer token", "short-term API key"],
      ["Long-term API key", "exploration only"],
      ["Block long-term keys", "bearerTokenType LONG_TERM deny"],
      ["Block all keys", "deny CallWithBearerToken (both)"],
      ["Private path", "bedrock-runtime interface endpoint"],
      ["Who called the model", "CloudTrail management events"]
    ],
    "links": [
      {"to": "least-privilege", "kind": "needs", "why": "Scoping roles to the minimum."},
      {"to": "guardrails-action", "kind": "next", "why": "Requiring a guardrail on every call."},
      {"to": "agents-tools", "kind": "vs", "why": "Credentials for agent tools."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys-how.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys-use.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys-permissions.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/geographic-cross-region-inference.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-permissions-id.html"
    ]
  }
]);
