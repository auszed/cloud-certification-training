addExplainers([
  {
    "id": "agents-tools",
    "domain": 3,
    "skills": ["3.1.6", "3.2.9", "3.2.11"],
    "title": "Agents and tools",
    "subtitle": "The agent loop, tools over MCP, agents over A2A, policies, memory across sessions, and versioned deployment on AgentCore.",
    "minutes": 18,
    "sprite": "mascot",
    "intro": [
      "A chatbot answers from what it knows. An agent can also act: it looks up an order, reads the returns policy, issues a refund, and then explains what it did. The bike-parts shop wants that for its support line.",
      "An agent is a loop. The model reads the request and decides on a step, a tool runs it, the result goes back to the model, and so on until the model answers. Everything around that loop has to run in production too: hosting, tools, credentials, rules, memory and versions.",
      "Amazon Bedrock AgentCore provides those parts as separate services. Runtime hosts the agent, Gateway exposes tools, Identity holds credentials, Policy enforces rules and Memory keeps state. Code Interpreter and Browser are built-in tools. Use them together or one at a time, with any agent framework."
    ],
    "sections": [
      {
        "heading": "1. The agent loop",
        "widget": "agent-loop",
        "steps": [
          {
            "title": "No tool, no agent",
            "text": "\"What sizes do chains come in?\" needs one model call, plus a knowledge base if the answer lives in documents. There is no decision to make and no tool to call. An agent would only add latency and cost. Keep simple requests simple.",
            "state": {"view": "loop", "task": "chat"}
          },
          {
            "title": "One tool call",
            "text": "\"Where is order 4411?\" needs live data. The model sees a `get_order` tool in its tool list, asks to call it, the agent runs the tool, and the model writes the answer from the result. That is two model calls and one tool call.",
            "state": {"view": "loop", "task": "order"}
          },
          {
            "title": "A multi-step task",
            "text": "\"Return my chain and refund me\" takes eight steps: recall the customer, fetch the order, check the returns policy in the knowledge base, issue the refund, and answer. Each step depends on the last result, so the model plans as it goes. Long loops resend more context on each call, so cap the steps and keep tool results short.",
            "state": {"view": "loop", "task": "refund"}
          }
        ]
      },
      {
        "heading": "2. Tools, other agents and rules",
        "widget": "agent-loop",
        "steps": [
          {
            "title": "Tools over MCP, through a Gateway",
            "text": "The order system is a Lambda function, and the shipping partner has an OpenAPI. AgentCore Gateway turns both into Model Context Protocol (MCP) tools behind one endpoint, and can also front existing MCP servers. Any agent framework can discover and call them. Gateway checks which agents may call it (inbound), and AgentCore Identity supplies each tool's credentials (outbound) from its token vault.",
            "state": {"view": "protocols", "proto": "mcp"}
          },
          {
            "title": "Other agents over A2A",
            "text": "As the support agent grows, returns and billing become their own agents, each owned by a different team. The Agent-to-Agent (A2A) protocol lets the support agent discover them and hand off work. AgentCore Runtime serves agents over HTTP, MCP or A2A.",
            "state": {"view": "protocols", "proto": "a2a"}
          },
          {
            "title": "Rules the model cannot bend",
            "text": "The model must never refund more than 100 without a human. A prompt instruction is not enough, because a clever prompt injection can override it. AgentCore Policy attaches a policy engine to the gateway and evaluates every tool call against Cedar rules, based on the user's identity and the tool's input, before the tool runs. Move the amount above 100.",
            "state": {"view": "protocols", "proto": "policy", "amount": 60}
          }
        ]
      },
      {
        "heading": "3. State across turns and sessions",
        "widget": "agent-loop",
        "steps": [
          {
            "title": "Short-term memory and sessions",
            "text": "Each turn is stored as an event in AgentCore Memory with `CreateEvent`. Short-term memory gives the agent the conversation so far within the session. The session runs in its own microVM on AgentCore Runtime, isolated from other customers, for up to 8 hours. In the background, long-term memory extracts insights from the events and consolidates them with what it already knows.",
            "state": {"view": "memory", "session": 1}
          },
          {
            "title": "Long-term memory a week later",
            "text": "The customer returns in a new session. Short-term memory is empty, but long-term memory recalls that they ride 11-speed and asked about chain sizes. The agent retrieves only the relevant records into the prompt, which keeps it small. Built-in strategies decide what is kept: semantic facts, user preferences, summaries and episodes. Several agents can share one memory store.",
            "state": {"view": "memory", "session": 2}
          }
        ]
      },
      {
        "heading": "4. Deploying the agent",
        "widget": "agent-loop",
        "steps": [
          {
            "title": "Versions and endpoints",
            "text": "On AgentCore Runtime every update creates a new immutable version. The DEFAULT endpoint follows the latest version, which suits testing. Customers call a custom endpoint, here PROD, pinned to a tested version.",
            "state": {"view": "versions", "act": "deploy"}
          },
          {
            "title": "Promote, and roll back",
            "text": "When version 3 passes its tests, point PROD at it. If it misbehaves, point PROD back at version 2: the rollback is instant. If you would rather not write the loop at all, the managed agent harness defines an agent by configuration (model, prompt, tools) and runs it on the same runtime, with the same versions and endpoints.",
            "state": {"view": "versions", "act": "promote"}
          }
        ]
      }
    ],
    "workflow": {
      "title": "The parts of a production agent",
      "nodes": [
        {"id": "user", "label": "Customer", "sub": "HTTP, WebSocket", "section": 4},
        {"id": "runtime", "label": "Agent", "sub": "AgentCore Runtime", "section": 1},
        {"id": "model", "label": "Model", "sub": "plans each step", "section": 1},
        {"id": "memory", "label": "Memory", "sub": "short and long term", "section": 3},
        {"id": "gateway", "label": "Gateway", "sub": "MCP tools", "section": 2},
        {"id": "policy", "label": "Policy", "sub": "Cedar rules", "section": 2},
        {"id": "identity", "label": "Identity", "sub": "token vault", "section": 2},
        {"id": "agents", "label": "Other agents", "sub": "A2A", "section": 2},
        {"id": "versions", "label": "Versions", "sub": "DEFAULT and PROD", "section": 4}
      ]
    },
    "services": [
      {"id": "agentcore-runtime", "role": "Hosts the support agent, one isolated microVM per session, with versions and endpoints."},
      {"id": "agentcore-gateway", "role": "Turns the order Lambda and the shipping API into MCP tools."},
      {"id": "agentcore-identity", "role": "Keeps each tool's credentials in a token vault, with OAuth 2.0 flows."},
      {"id": "agentcore-policy", "role": "Blocks refunds over the limit before the tool runs."},
      {"id": "agentcore-memory", "role": "Remembers the conversation and, across sessions, the customer's preferences."},
      {"id": "agentcore-code-interpreter", "role": "Lets the agent run code in a sandbox for exact calculations."},
      {"id": "agentcore-browser", "role": "Lets the agent use a web application that has no API."},
      {"id": "agentcore-harness", "role": "Defines an agent by configuration when you do not want to write the loop."},
      {"id": "agentcore-observability", "role": "Traces each step of the loop."},
      {"id": "bedrock-knowledge-bases", "role": "Holds the returns policy the agent looks up."}
    ],
    "links": [
      {"to": "rag", "kind": "needs", "why": "The knowledge base the agent uses as one of its tools."},
      {"to": "guardrails-action", "kind": "next", "why": "Filter what the agent says, alongside Policy for what it does."},
      {"to": "genai-observability", "kind": "next", "why": "Watch the loop in production."},
      {"to": "least-privilege", "kind": "next", "why": "Give the agent and its tools only the permissions they need."},
      {"to": "inference-options", "kind": "vs", "why": "Hosting a model versus hosting an agent that calls models."}
    ],
    "metrics": [
      {"name": "Model calls per answer", "measures": "How many loop iterations one answer takes.", "where": "Traces (AgentCore observability)", "watch": "Rising: the agent loops or retries tools; cap the steps."},
      {"name": "`Latency`, `OverheadLatency`", "measures": "AgentCore Runtime end-to-end time, and the share the runtime adds.", "where": "CloudWatch `AWS/Bedrock-AgentCore`", "watch": "Small overhead: the time is in the model calls and tools."},
      {"name": "`TargetExecutionTime`", "measures": "Time spent in each Gateway tool target.", "where": "CloudWatch `AWS/Bedrock-AgentCore`", "watch": "Close to the call's duration: the tool is the bottleneck."},
      {"name": "`UserErrors`, `SystemErrors`", "measures": "4xx and 5xx responses of Runtime and Gateway.", "where": "CloudWatch `AWS/Bedrock-AgentCore`", "watch": "User errors on tools: wrong inputs from the model or missing permissions."},
      {"name": "`SessionCount`, `ActiveSessionCount`", "measures": "New sessions, and sessions running right now.", "where": "CloudWatch `AWS/Bedrock-AgentCore`", "watch": "Active sessions growing with flat new ones: sessions are not ending."},
      {"name": "Policy denials", "measures": "Tool calls the policy engine refused.", "where": "AgentCore observability, Policy metrics", "watch": "A spike: an attack, or a rule that blocks legitimate work."}
    ],
    "examLens": [
      "Host agent code from any framework, serverless, with each user session isolated: AgentCore Runtime (one microVM per session, up to 8 hours).",
      "Expose Lambda functions or REST APIs (OpenAPI, Smithy) as tools for many agents: AgentCore Gateway, which serves them over MCP.",
      "Agents talking to tools: MCP. Agents talking to other agents: A2A.",
      "An agent calls third-party services on a user's behalf without storing secrets in code: AgentCore Identity token vault with OAuth 2.0.",
      "Enforce business rules on tool calls that the model cannot override: AgentCore Policy (Cedar) attached to the gateway.",
      "Remember context within a conversation: short-term memory. Remember the user across sessions: long-term memory with extraction strategies.",
      "Safe agent updates: immutable versions; pin a custom endpoint such as PROD, and roll back by pointing it to an earlier version.",
      "Run generated code safely: AgentCore Code Interpreter. Use websites without APIs: AgentCore Browser.",
      "No custom orchestration code: the managed agent harness. Existing Strands Agents, LangGraph or CrewAI code: deploy it on AgentCore Runtime.",
      "New agent designs use AgentCore. Amazon Bedrock Agents is now Agents Classic and closed to new customers."
    ],
    "library": ["agentcore-runtime", "agentcore-gateway", "agentcore-identity", "agentcore-policy", "agentcore-memory", "agentcore-code-interpreter", "agentcore-browser", "agentcore-harness", "agentcore-observability"],
    "refs": [
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-service-contract.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-types.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/built-in-strategies.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness.html"
    ]
  }
]);
