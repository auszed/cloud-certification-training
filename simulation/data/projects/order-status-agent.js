addProjects([
  {
    "id": "order-status-agent",
    "tag": "GENAI 17",
    "track": "GENAI",
    "domain": 3,
    "skills": ["3.1.6", "3.2.11"],
    "area": "Agents",
    "title": "Order-status agent",
    "subtitle": "\"Where is my order, and can I return the pedals?\" needs live data from the order system and the carrier, not documents. Build an agent on Amazon Bedrock AgentCore: Runtime hosts it, Gateway turns a Lambda function and the carrier's API into MCP tools, and Identity handles sign-in and the carrier's OAuth credentials.",
    "level": "Advanced",
    "minutes": 14,
    "chips": [
      {"label": "Service model", "value": "Serverless agent hosting"},
      {"label": "Scaling", "value": "One microVM per session"},
      {"label": "You pay for", "value": "Consumed CPU, memory, tokens"},
      {"label": "You manage", "value": "Agent code, tools, auth"}
    ],
    "zones": [
      {"id": "agentcore", "label": "AGENTCORE", "from": [2.3, 1.8], "to": [8.2, 4.2], "tone": "d1", "labelAt": 0.5}
    ],
    "nodes": [
      {"id": "customers", "label": "Customers", "sub": "signed in", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "Four in ten support emails ask where an order is or how to return something. Customers want an answer at 23:00, not the next working day, and they must only ever see their own orders.",
        "steps": [
          "Sign in with the shop account (Amazon Cognito)",
          "Ask in plain language",
          "Get live status, tracking and return options"
        ]},
      {"id": "image", "label": "Agent image", "sub": "ECR", "shape": "stack", "tone": "muted", "at": [0, -0.5], "icon": "ecr",
        "info": "The agent is ordinary Python code with the Strands Agents framework, built into a container image in Amazon ECR. The AgentCore CLI scaffolds, runs locally and deploys it.",
        "steps": [
          "`agentcore create`, then `agentcore dev` to test locally",
          "`agentcore deploy` pushes the image and creates the runtime",
          "Any framework works: Strands, LangGraph, CrewAI or custom"
        ]},
      {"id": "runtime", "label": "AgentCore Runtime", "sub": "order agent", "shape": "cube", "tone": "accent", "at": [3.5, 3], "service": "agentcore-runtime", "icon": "agentcore",
        "here": "AgentCore Runtime hosts the agent serverlessly. Each customer session runs in its own microVM with isolated CPU, memory and filesystem, so one customer's context can never leak into another's. Sessions stay alive between messages and end after 15 minutes idle or 8 hours total.",
        "steps": [
          "Inbound auth: JWT from the shop's Cognito user pool",
          "Customer ID comes from the token, never from the prompt",
          "Streams the answer back while the agent works",
          "Pay for resources actually consumed, not reserved"
        ],
        "code": {"title": "the website calls the agent", "src": "import json, boto3\n\nac = boto3.client(\"bedrock-agentcore\")\nresp = ac.invoke_agent_runtime(\n    agentRuntimeArn=ORDER_AGENT_ARN,\n    runtimeSessionId=chat_session_id,   # same ID keeps the same microVM\n    payload=json.dumps({\"prompt\": \"Where is order 58213? \"\n                                  \"Can I return the pedals?\"}).encode(),\n)"},
        "fit": ["Hosting agents with per-session isolation and long sessions"],
        "instead": ["One fixed sequence of steps: Step Functions", "Questions answered from documents: a knowledge base"]},
      {"id": "identity", "label": "AgentCore Identity", "sub": "token vault", "shape": "disc", "tone": "d2", "at": [3.5, -0.5], "service": "agentcore-identity", "icon": "agentcore",
        "info": "Identity validates the customer's JWT at the runtime and stores the carrier's OAuth client credentials in its token vault. The agent code never sees a secret, and nothing sits in environment variables.",
        "steps": [
          "Inbound: JWT authorizer with the Cognito discovery URL",
          "Outbound: OAuth client credentials grant for the carrier",
          "Tokens fetched and refreshed by the service"
        ]},
      {"id": "model", "label": "Agent model", "sub": "Bedrock", "shape": "cube", "tone": "d3", "at": [7, -0.5], "icon": "bedrock",
        "info": "The agent's reasoning runs on a Bedrock model through a cross-Region inference profile, with temperature 0 for steady tool use. The system prompt lists what the agent may and may not do.",
        "steps": [
          "Chooses tools and writes the answer",
          "Never promises refunds; only starts returns",
          "Any model works with Runtime; this one is on Bedrock"
        ]},
      {"id": "gateway", "label": "AgentCore Gateway", "sub": "MCP tools", "shape": "cube", "tone": "d3", "at": [7, 3], "service": "agentcore-gateway", "icon": "agentcore",
        "here": "Gateway gives the agent one MCP endpoint for all its tools. It turns the order Lambda function and the carrier's OpenAPI description into MCP tools, and handles authentication both ways: who may call the gateway, and how the gateway calls each target.",
        "steps": [
          "Lambda target: `get_order`, `start_return` (gateway service role)",
          "OpenAPI target: carrier `track_shipment` (OAuth client credentials)",
          "Inbound: only the agent's role may call the gateway",
          "Semantic tool search helps when tool lists grow"
        ],
        "code": {"title": "agent connects to the gateway over MCP", "src": "from strands import Agent\nfrom strands.models import BedrockModel\nfrom strands.tools.mcp.mcp_client import MCPClient\nfrom mcp.client.streamable_http import streamablehttp_client\n\ntools_client = MCPClient(lambda: streamablehttp_client(\n    GATEWAY_URL, headers={\"Authorization\": f\"Bearer {gateway_token}\"}))\n\nwith tools_client:\n    agent = Agent(\n        model=BedrockModel(inference_profile_id=MODEL_PROFILE, temperature=0.0),\n        tools=tools_client.list_tools_sync(),\n        system_prompt=ORDER_AGENT_PROMPT,\n    )\n    answer = agent(f\"Customer {customer_id} asks: {prompt}\")"},
        "options": {"title": "Gateway target types", "items": [
          ["Lambda function", "Your code as tools; gateway service role."],
          ["OpenAPI or Smithy", "Existing REST APIs as tools."],
          ["MCP server", "Aggregate other MCP servers."],
          ["API Gateway stage", "Existing REST API stages."]
        ]}},
      {"id": "orders", "label": "Order tools", "sub": "Lambda + DynamoDB", "shape": "cube", "tone": "d3", "at": [10.5, 3], "service": "lambda", "icon": "lambda",
        "info": "One Lambda function implements `get_order` and `start_return` against the order table. It checks that the order belongs to the customer ID passed in, and enforces the 30-day return window itself rather than trusting the model.",
        "steps": [
          "`get_order(customer_id, order_id)`: status, items, carrier tracking ID",
          "`start_return(customer_id, order_id, sku)`: checks return rules",
          "Business rules live in code, not in the prompt"
        ]},
      {"id": "carrier", "label": "Carrier API", "sub": "OAuth 2.0", "shape": "disc", "tone": "d1", "at": [10.5, -0.5], "icon": "api-gateway",
        "info": "The parcel carrier offers a REST tracking API secured with OAuth 2.0. Its OpenAPI description becomes a gateway target, and Identity supplies the access token for each call.",
        "steps": [
          "OpenAPI schema uploaded to S3",
          "Only the `trackShipment` operation exposed",
          "Client credentials stored in the token vault"
        ]}
    ],
    "flows": [
      {"id": "ask", "kind": "request", "path": ["customers", "runtime", "gateway", "orders"]},
      {"id": "track", "kind": "request", "path": ["gateway", "carrier"]},
      {"id": "think", "kind": "request", "path": ["runtime", "model"]},
      {"id": "auth", "kind": "private", "path": ["identity", "runtime"]},
      {"id": "deploy", "kind": "ingest", "path": ["image", "runtime"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Four in ten emails",
        "caption": "Most support emails ask \"where is my order?\" or \"can I return this?\". The answers sit in the order system and the carrier's tracking API, which change by the hour, so a knowledge base can't help. Support wants an assistant that looks things up and starts returns, around the clock, and only ever for the signed-in customer's own orders.",
        "show": ["customers", "orders", "carrier"],
        "focus": ["customers"],
        "flows": [],
        "callout": {"node": "customers", "side": "bottom", "title": "Requirements", "lines": ["Live order and tracking data", "Start returns safely", "Own orders only", "No secrets in code"]}
      },
      {
        "kind": "what",
        "title": "Agents on AgentCore",
        "caption": "An agent is a model that decides which tools to call, calls them, and uses the results to answer. Amazon Bedrock AgentCore provides the infrastructure: Runtime hosts agent code in isolated sessions, Gateway exposes APIs and Lambda functions as MCP tools, and Identity manages who can call the agent and which credentials it uses for tools.",
        "show": ["runtime", "identity", "gateway", "model"],
        "focus": ["runtime", "gateway"],
        "flows": ["think", "auth"],
        "cards": [
          {"title": "Runtime", "text": "Hosts the agent, one microVM per session."},
          {"title": "Gateway", "text": "APIs and Lambda as MCP tools."},
          {"title": "Identity", "text": "Inbound JWT, outbound OAuth."},
          {"title": "Protocols", "text": "MCP to tools, A2A to agents."}
        ]
      },
      {
        "kind": "how",
        "title": "From question to tool calls",
        "caption": "The signed-in customer's chat calls the agent on AgentCore Runtime with a JWT. The agent, built with Strands and deployed from ECR, reasons with a Bedrock model and calls tools through one Gateway MCP endpoint: the order Lambda function for order data and returns, and the carrier's API for tracking, with the OAuth token supplied by Identity.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "track", "think", "auth", "deploy"],
        "notes": {"runtime": "Customer ID taken from the JWT.", "gateway": "Lambda and OpenAPI targets behind one MCP endpoint."}
      },
      {
        "kind": "action",
        "title": "Order 58213",
        "caption": "A customer asks where order 58213 is and whether the pedals can go back. The agent calls get_order, sees the parcel left yesterday, calls track_shipment, and learns it's out for delivery. It calls start_return for the pedals; the Lambda function confirms they're within 30 days and returns a label link. After one month, 61% of order and return chats end without a human.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "track"],
        "notes": {"orders": "Return accepted: day 12 of 30.", "carrier": "Out for delivery, arrives today."},
        "callout": {"node": "image", "side": "right", "title": "Month one", "lines": ["61% resolved by the agent", "Median answer: 6 s", "0 cross-customer leaks"]}
      },
      {
        "kind": "features",
        "title": "Deploying agent infrastructure well",
        "caption": "Take the customer's identity from the validated token, never from what they type. Keep business rules such as return windows in tool code, where the model can't argue with them. Store third-party credentials in the Identity token vault. Expose only the API operations the agent needs. Rely on session isolation for per-customer context instead of building your own.",
        "show": "all",
        "focus": ["identity", "gateway", "orders"],
        "flows": ["auth", "track"],
        "cards": [
          {"title": "Identity from JWT", "text": "Not from the prompt."},
          {"title": "Rules in tools", "text": "Return window in Lambda code."},
          {"title": "Token vault", "text": "No secrets in code or env."},
          {"title": "Few operations", "text": "Expose only what's needed."}
        ]
      },
      {
        "kind": "when",
        "title": "Agent or workflow",
        "caption": "Use an agent when the steps depend on the question: which tools, in which order, how many times. Use Step Functions when the steps are always the same. Use a knowledge base for answers from documents. Use Gateway's MCP interface so the same tools serve other agents later, and A2A when agents need to talk to each other.",
        "show": "all",
        "focus": ["runtime"],
        "flows": [],
        "cards": [
          {"title": "Agent", "text": "Steps depend on the question."},
          {"title": "Step Functions", "text": "Fixed sequence of steps."},
          {"title": "Knowledge base", "text": "Answers in documents."},
          {"title": "MCP / A2A", "text": "Tools / other agents."}
        ]
      },
      {
        "kind": "recap",
        "title": "The order agent in one picture",
        "caption": "Signed-in customers chat with an agent hosted on AgentCore Runtime, one isolated microVM per session. The agent reasons with a Bedrock model and calls tools through AgentCore Gateway: a Lambda function for orders and returns, and the carrier's OpenAPI with OAuth tokens from AgentCore Identity. 61% of order and return chats no longer need a human.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "track", "think", "auth", "deploy"]
      }
    ],
    "cheat": [
      ["Host an agent", "AgentCore Runtime"],
      ["Session isolation", "one microVM per session"],
      ["APIs as tools", "AgentCore Gateway (MCP)"],
      ["Gateway targets", "Lambda, OpenAPI, Smithy, MCP"],
      ["Tool credentials", "AgentCore Identity vault"],
      ["Agent to agent", "A2A protocol"],
      ["Session ends", "15 min idle or 8 h"]
    ],
    "links": [
      {"to": "agents-tools", "kind": "needs", "why": "How agents choose and call tools."},
      {"to": "least-privilege", "kind": "needs", "why": "Scoping what the agent and tools may do."},
      {"to": "genai-observability", "kind": "next", "why": "Tracing agent steps in production."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-how-it-works.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-invoke-agent.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-targets-mcp.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-outbound-auth.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-inbound-auth.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-agent-integration.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-get-started-cli.html"
    ]
  }
]);
