addProjects([
  {
    "id": "multi-agent",
    "tag": "GENAI 20",
    "track": "GENAI",
    "domain": 3,
    "skills": ["3.1.6"],
    "area": "Multi-agent systems",
    "title": "Agents working together",
    "subtitle": "One agent with 23 tools kept picking the wrong one when planning custom bike builds. Split the work: a coordinator agent delegates to fit, compatibility and stock specialists, each an A2A server on Amazon Bedrock AgentCore Runtime with its own agent card, while tools stay behind MCP.",
    "level": "Advanced",
    "minutes": 14,
    "chips": [
      {"label": "Service model", "value": "Agents as A2A servers"},
      {"label": "Scaling", "value": "Each agent independently"},
      {"label": "You pay for", "value": "Runtime use per agent, tokens"},
      {"label": "You manage", "value": "Agent roles, contracts, timeouts"}
    ],
    "zones": [
      {"id": "specialists", "label": "A2A", "from": [5.8, -5.6], "to": [9.7, 4.7], "tone": "d1", "labelAt": 0.3}
    ],
    "nodes": [
      {"id": "customers", "label": "Customers", "sub": "custom builds", "shape": "users", "tone": "d4", "at": [0, 0],
        "info": "Customers planning a custom build ask complex questions: \"a light gravel build around this frame, 1x, under 3,000 euros, for someone 1.75 m tall\". The answer needs sizing, compatibility checks and live stock and prices.",
        "steps": [
          "Frame, groupset, wheels, cockpit, size and budget",
          "Expect a complete, compatible parts list with prices",
          "Many follow-up changes in one chat"
        ]},
      {"id": "coordinator", "label": "Build coordinator", "sub": "AgentCore Runtime", "shape": "cube", "tone": "accent", "at": [3.5, 0], "service": "agentcore-runtime", "icon": "agentcore",
        "here": "The coordinator plans the build and delegates each part of the work to a specialist agent over A2A, sometimes in parallel. It merges their answers into one parts list. It has only a handful of delegation tools, so it rarely picks the wrong one.",
        "steps": [
          "Reads each specialist's agent card to know its skills",
          "Sends A2A `message/send` requests via InvokeAgentRuntime",
          "Fit and stock run in parallel; compatibility checks the result",
          "20-second timeout per specialist, one retry, then a human"
        ],
        "code": {"title": "delegate to a specialist over A2A", "src": "import json, boto3\nfrom uuid import uuid4\n\nac = boto3.client(\"bedrock-agentcore\")\nrequest = {\"jsonrpc\": \"2.0\", \"id\": \"req-1\", \"method\": \"message/send\",\n           \"params\": {\"message\": {\n               \"role\": \"user\", \"messageId\": str(uuid4()),\n               \"parts\": [{\"kind\": \"text\", \"text\":\n                   \"Check: frame GX-7 (12x142, flat mount) with \"\n                   \"SRAM Rival XPLR AXS 1x and 650b wheels.\"}]}}}\nresp = ac.invoke_agent_runtime(\n    agentRuntimeArn=COMPAT_AGENT_ARN,\n    runtimeSessionId=build_session_id,\n    payload=json.dumps(request).encode(),\n)"},
        "fit": ["Complex tasks that split into distinct specialist roles"],
        "instead": ["Simple tasks with a few tools: one agent", "Fixed sequences: Step Functions"]},
      {"id": "cards", "label": "Agent cards", "sub": "discovery", "shape": "stack", "tone": "muted", "at": [3.5, -3.5], "icon": "agentcore",
        "info": "Each A2A agent publishes an agent card at `/.well-known/agent-card.json`: its name, description, skills and how to call it. The coordinator reads the cards at start-up instead of hard-coding what each specialist can do.",
        "steps": [
          "Name, description, skills, input and output modes",
          "Served by each agent at a well-known path",
          "New specialists join by publishing a card"
        ]},
      {"id": "fit", "label": "Fit agent", "sub": "A2A server", "shape": "cube", "tone": "d3", "at": [7, -3.5], "service": "agentcore-runtime", "icon": "agentcore",
        "info": "The fit specialist turns height, inseam and riding style into frame size, stem length and crank length. It has three tools and a short, focused prompt.",
        "steps": [
          "Tools: size chart, geometry lookup, fit rules",
          "Returns sizes with a confidence note",
          "Owned by the bike-fit team"
        ]},
      {"id": "compat", "label": "Compatibility agent", "sub": "A2A server", "shape": "cube", "tone": "d3", "at": [7, 0], "service": "agentcore-runtime", "icon": "agentcore",
        "info": "The compatibility specialist checks every interface: axle standards, brake mounts, drivetrain pull ratios, tyre clearance. It's an A2A server on AgentCore Runtime, built with Strands, and uses the GraphRAG knowledge base for multi-document checks.",
        "steps": [
          "A2A container: stateless HTTP on port 9000, path `/`",
          "JSON-RPC payloads passed through unchanged",
          "SigV4 or OAuth 2.0 for callers"
        ],
        "code": {"title": "a specialist as an A2A server", "src": "from strands import Agent, tool\nfrom strands.multiagent.a2a.executor import StrandsA2AExecutor\nfrom bedrock_agentcore.runtime import serve_a2a\n\n@tool\ndef check_interfaces(frame: str, parts: list[str]) -> dict:\n    \"\"\"Check axle, brake mount, drivetrain and tyre clearance.\"\"\"\n    return compat_kb_check(frame, parts)\n\ndef create_agent(_context_id: str) -> Agent:\n    return Agent(name=\"CompatibilityAgent\",\n                 system_prompt=COMPAT_PROMPT, tools=[check_interfaces])\n\nif __name__ == \"__main__\":\n    serve_a2a(StrandsA2AExecutor(agent_factory=create_agent))"}},
      {"id": "stock", "label": "Stock agent", "sub": "A2A server", "shape": "cube", "tone": "d3", "at": [8.5, 3.5], "service": "agentcore-runtime", "icon": "agentcore",
        "info": "The stock specialist finds in-stock options and prices for each part and suggests alternatives when something is sold out. Its tools come from the shop's AgentCore Gateway over MCP.",
        "steps": [
          "Tools via MCP: inventory, price, delivery time",
          "Suggests alternatives within budget",
          "Owned by the e-commerce team"
        ]},
      {"id": "kb", "label": "Compatibility KB", "sub": "GraphRAG", "shape": "disc", "tone": "d1", "at": [10.5, 0], "service": "graphrag-neptune", "icon": "bedrock",
        "info": "The GraphRAG knowledge base over compatibility charts, manuals and bulletins, built in an earlier project, now serves the compatibility agent.",
        "steps": [
          "Charts, manuals and service bulletins",
          "Graph links connect facts across documents"
        ]},
      {"id": "gateway", "label": "AgentCore Gateway", "sub": "MCP tools", "shape": "disc", "tone": "d1", "at": [12, 3.5], "service": "agentcore-gateway", "icon": "agentcore",
        "info": "The shop's gateway exposes inventory and pricing Lambda functions as MCP tools. Agents use MCP for tools; they use A2A to talk to other agents.",
        "steps": [
          "Inventory and price tools as MCP",
          "Same tools reused by other agents"
        ]}
    ],
    "flows": [
      {"id": "ask", "kind": "request", "path": ["customers", "coordinator"]},
      {"id": "discover", "kind": "retrieval", "path": ["coordinator", "cards"]},
      {"id": "tofit", "kind": "request", "path": ["coordinator", "fit"]},
      {"id": "tocompat", "kind": "request", "path": ["coordinator", "compat", "kb"]},
      {"id": "tostock", "kind": "request", "path": ["coordinator", "stock", "gateway"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Twenty-three tools, one agent",
        "caption": "The build planner started as one agent. Every new feature added tools, until it had 23 and a 9,000-token prompt. On complex builds it picked the wrong tool 30% of the time, forgot to check compatibility, and three teams kept breaking each other's prompts. The shop wants better answers and teams that can work independently.",
        "show": ["customers", "coordinator"],
        "focus": ["coordinator"],
        "flows": ["ask"],
        "callout": {"node": "customers", "side": "bottom", "title": "Requirements", "lines": ["Correct, complete builds", "Fewer tools per agent", "Teams own their agent", "Handle agent failures"]}
      },
      {
        "kind": "what",
        "title": "Multi-agent with A2A",
        "caption": "In a multi-agent system, a coordinator splits a task among specialist agents that each have a narrow role and a few tools. The Agent-to-Agent (A2A) protocol lets agents discover each other through agent cards and exchange JSON-RPC messages. AgentCore Runtime hosts A2A servers with session isolation and SigV4 or OAuth 2.0 authentication.",
        "show": ["coordinator", "cards", "fit", "compat", "stock", "kb", "gateway"],
        "focus": ["coordinator", "compat"],
        "flows": ["discover", "tofit", "tocompat", "tostock"],
        "cards": [
          {"title": "Coordinator", "text": "Plans and delegates."},
          {"title": "Specialists", "text": "Narrow role, few tools."},
          {"title": "Agent cards", "text": "Discovery of skills."},
          {"title": "MCP vs A2A", "text": "Tools vs other agents."}
        ]
      },
      {
        "kind": "how",
        "title": "Plan, delegate, merge",
        "caption": "The coordinator reads the specialists' agent cards, then asks the fit and stock agents in parallel and the compatibility agent to check the result, all over A2A through InvokeAgentRuntime. The compatibility agent queries the GraphRAG knowledge base; the stock agent calls MCP tools through AgentCore Gateway. The coordinator merges everything into one parts list.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "discover", "tofit", "tocompat", "tostock"],
        "notes": {"coordinator": "Parallel delegation, 20 s timeouts.", "compat": "A2A server on port 9000."}
      },
      {
        "kind": "action",
        "title": "A gravel build under 3,000 euros",
        "caption": "The coordinator asks the fit agent for sizes and the stock agent for in-stock 1x groupsets and 650b wheelsets, then sends the draft to the compatibility agent, which flags a brake rotor size the frame doesn't allow. The stock agent swaps the rotors. On 200 test builds, fully correct parts lists rose from 68% to 89%, and median time fell from 14 to 9 seconds.",
        "show": "all",
        "focus": [],
        "flows": ["tofit", "tocompat", "tostock"],
        "notes": {"compat": "Flagged 180 mm rotor; frame allows 160 mm.", "stock": "Swapped to 160 mm rotors in stock."},
        "callout": {"node": "cards", "side": "left", "title": "200 test builds", "lines": ["Correct: 68% to 89%", "Median: 14 s to 9 s", "Tools per agent: 3 to 8"]}
      },
      {
        "kind": "features",
        "title": "Designing agent collaboration",
        "caption": "Give each specialist a narrow role, a short prompt and few tools, owned by one team. Describe skills in agent cards so coordination isn't hard-coded. Use MCP for tools and A2A between agents. Plan for coordination failures: timeouts per specialist, limited retries, a maximum delegation depth, and a human fallback. Trace the whole chain with one session ID.",
        "show": "all",
        "focus": ["coordinator", "cards", "compat"],
        "flows": ["discover", "tocompat"],
        "cards": [
          {"title": "Narrow roles", "text": "Few tools, one owner."},
          {"title": "Agent cards", "text": "Describe skills, not wiring."},
          {"title": "Failures", "text": "Timeouts, retries, max depth."},
          {"title": "One trace", "text": "Shared session ID."}
        ]
      },
      {
        "kind": "when",
        "title": "One agent or many",
        "caption": "Use one agent while the tools are few and the task is narrow; it's simpler and faster. Move to a coordinator with specialists when tool lists grow, roles are distinct, or different teams own the parts. Use A2A when agents are built with different frameworks or by different teams. Use Step Functions when the order of steps never changes.",
        "show": "all",
        "focus": ["coordinator"],
        "flows": [],
        "cards": [
          {"title": "One agent", "text": "Few tools, narrow task."},
          {"title": "Coordinator", "text": "Many tools, distinct roles."},
          {"title": "A2A", "text": "Mixed frameworks and teams."},
          {"title": "Step Functions", "text": "Fixed order of steps."}
        ]
      },
      {
        "kind": "recap",
        "title": "Multi-agent in one picture",
        "caption": "A build coordinator on AgentCore Runtime discovers specialists through agent cards and delegates over A2A: fit, compatibility with the GraphRAG knowledge base, and stock with MCP tools from AgentCore Gateway. Each specialist is small and owned by one team. Complete, correct builds rose from 68% to 89%.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "discover", "tofit", "tocompat", "tostock"]
      }
    ],
    "cheat": [
      ["Agent to agent", "A2A protocol (JSON-RPC)"],
      ["Agent to tools", "MCP"],
      ["Discovery", "/.well-known/agent-card.json"],
      ["A2A on Runtime", "port 9000, path /"],
      ["A2A auth", "SigV4 or OAuth 2.0"],
      ["Too many tools", "split into specialists"],
      ["Coordination failure", "timeouts, retries, fallback"]
    ],
    "links": [
      {"to": "agents-tools", "kind": "needs", "why": "How a single agent chooses tools."},
      {"to": "genai-observability", "kind": "next", "why": "Tracing calls across agents."},
      {"to": "rag", "kind": "vs", "why": "Retrieval inside one specialist."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-a2a.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-a2a-protocol-contract.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-invoke-agent.html"
    ]
  }
]);
