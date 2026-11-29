addProjects([
  {
    "id": "agents-in-production",
    "tag": "GENAI 19",
    "track": "GENAI",
    "domain": 4,
    "skills": ["4.1.5", "3.3.8", "4.2.8", "4.2.2"],
    "area": "Agent operations",
    "title": "Running agents in production",
    "subtitle": "A prompt change made the order agent call the carrier API in a loop, and nobody noticed for a day. Run agents like software: a pipeline that tests and promotes immutable AgentCore Runtime versions through endpoints, AgentCore Observability with traces and resource metrics, and alarms that roll back automatically.",
    "level": "Advanced",
    "minutes": 14,
    "chips": [
      {"label": "Service model", "value": "Managed telemetry + pipeline"},
      {"label": "Scaling", "value": "Per version and endpoint"},
      {"label": "You pay for", "value": "Logs, spans, builds"},
      {"label": "You manage", "value": "Tests, alarms, promotion"}
    ],
    "zones": [
      {"id": "cw", "label": "CLOUDWATCH", "from": [5.8, -5.5], "to": [11.7, 0.6], "tone": "d1", "labelAt": 0.1}
    ],
    "nodes": [
      {"id": "team", "label": "Agent team", "sub": "prompt + tool changes", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "Two developers change the order agent's prompt, tools and framework version several times a week. Each change can alter how the agent reasons, which tools it calls and how long it runs.",
        "steps": [
          "Changes to prompt, model, tools and dependencies",
          "Merges to main trigger the pipeline",
          "On-call rotation for the agent"
        ]},
      {"id": "pipeline", "label": "Deploy pipeline", "sub": "CodePipeline", "shape": "cube", "tone": "d3", "at": [0, -0.5], "service": "codepipeline", "icon": "codepipeline",
        "info": "CodeBuild builds the agent image, runs unit tests on the tools and 60 scripted conversations against a test runtime, then updates the runtime. Only if the scripted conversations pass on the new version does the pipeline move the PROD endpoint to it.",
        "steps": [
          "Build image, push to ECR",
          "Update the runtime: creates a new immutable version",
          "60 scripted chats: answers, tool calls per turn, latency",
          "Promote: point the PROD endpoint at the new version"
        ],
        "code": {"title": "promote, or roll back, a version", "src": "import boto3\n\nctl = boto3.client(\"bedrock-agentcore-control\")\nctl.update_agent_runtime_endpoint(\n    agentRuntimeId=ORDER_AGENT_ID,\n    endpointName=\"PROD\",\n    agentRuntimeVersion=new_version,     # rollback: previous version\n)"}},
      {"id": "runtime", "label": "Runtime versions", "sub": "DEFAULT + PROD", "shape": "stack", "tone": "d3", "at": [3.5, -0.5], "service": "agentcore-runtime", "icon": "agentcore",
        "info": "Every runtime update creates a new immutable version. The DEFAULT endpoint always follows the latest version and is used for pipeline tests; the website calls the PROD endpoint, which only moves when the pipeline or the rollback function says so.",
        "steps": [
          "Versions are immutable and self-contained",
          "DEFAULT follows the latest version automatically",
          "PROD is updated explicitly",
          "Rollback = point PROD at the previous version"
        ]},
      {"id": "obs", "label": "AgentCore Observability", "sub": "metrics + traces", "shape": "cube", "tone": "accent", "at": [7, -0.5], "service": "agentcore-observability", "icon": "agentcore",
        "here": "AgentCore sends built-in metrics for runtime, gateway and memory to CloudWatch, and the agent's OpenTelemetry instrumentation adds spans for every model call and tool call. The observability dashboard shows sessions, traces, errors and resource use per endpoint.",
        "steps": [
          "Runtime: Invocations, Latency, Throttles, ActiveSessionCount, errors",
          "Resources: CPUUsed-vCPUHours, MemoryUsed-GBHours",
          "Gateway: TargetExecutionTime, SystemErrors, UserErrors per target",
          "Custom: ToolCallsPerTurn, TruncatedReplies"
        ],
        "code": {"title": "custom agent metrics per turn", "src": "cw = boto3.client(\"cloudwatch\")\ncw.put_metric_data(Namespace=\"ShopAgents\", MetricData=[\n    {\"MetricName\": \"ToolCallsPerTurn\", \"Value\": tool_calls,\n     \"Dimensions\": [{\"Name\": \"Endpoint\", \"Value\": \"PROD\"}]},\n    {\"MetricName\": \"TruncatedReplies\",\n     \"Value\": 1 if stop_reason == \"max_tokens\" else 0,\n     \"Dimensions\": [{\"Name\": \"Endpoint\", \"Value\": \"PROD\"}]},\n])"},
        "fit": ["Seeing what agents do: steps, tools, errors and resource use"],
        "instead": ["Model-only apps without agents: CloudWatch generative AI observability for Bedrock calls"]},
      {"id": "traces", "label": "Traces", "sub": "X-Ray, Transaction Search", "shape": "disc", "tone": "d1", "at": [9.5, -4.5], "icon": "x-ray",
        "info": "Spans flow through X-Ray into CloudWatch once Transaction Search is turned on, a one-time setup. One trace shows a whole agent turn: each model call, each tool call with inputs, outputs and duration, and where it failed.",
        "steps": [
          "Enable CloudWatch Transaction Search once",
          "ADOT: `aws-opentelemetry-distro` in the agent image",
          "Strands, LangChain and CrewAI spans are captured"
        ]},
      {"id": "alarms", "label": "Alarms", "sub": "per PROD endpoint", "shape": "disc", "tone": "d1", "at": [10.5, -0.5], "icon": "cloudwatch-alarm",
        "info": "Alarms watch what goes wrong with agents specifically: loops of tool calls, failing tools, cut-off answers, errors, latency and resource use per session.",
        "steps": [
          "Tool loop: ToolCallsPerTurn p95 above 6",
          "Tool failure: gateway target errors above 2%",
          "Truncated: TruncatedReplies above 1%",
          "Cost drift: vCPU-hours per 1,000 sessions up 30%"
        ]},
      {"id": "rollback", "label": "Auto rollback", "sub": "Lambda", "shape": "cube", "tone": "d3", "at": [7, 3], "service": "lambda", "icon": "lambda",
        "info": "Critical alarms trigger a Lambda function through EventBridge. Within 15 minutes of a promotion, it points PROD back to the previous version and pages the on-call developer; later it only pages.",
        "steps": [
          "EventBridge rule on alarm state change",
          "Within 15 minutes of a release: roll back, then page",
          "Otherwise: page with links to the failing traces"
        ]}
    ],
    "flows": [
      {"id": "merge", "kind": "ingest", "path": ["team", "pipeline"]},
      {"id": "release", "kind": "private", "path": ["pipeline", "runtime"]},
      {"id": "telemetry", "kind": "logs", "path": ["runtime", "obs"]},
      {"id": "spans", "kind": "logs", "path": ["runtime", "traces"]},
      {"id": "watch", "kind": "alert", "path": ["obs", "alarms", "rollback", "runtime"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "A loop nobody saw",
        "caption": "A small prompt change told the order agent to \"always confirm the latest tracking status\". It started calling the carrier API up to eleven times per question. Answers got slow, some were cut off mid-sentence, and the carrier throttled the shop's API key. It took a day and an angry email to notice. The team wants safe releases and fast detection.",
        "show": ["team", "pipeline", "runtime"],
        "focus": ["runtime"],
        "flows": ["merge", "release"],
        "callout": {"node": "team", "side": "bottom", "title": "Requirements", "lines": ["Test before promoting", "Instant rollback", "See every tool call", "Alarm on agent failures"]}
      },
      {
        "kind": "what",
        "title": "Versions, endpoints and observability",
        "caption": "AgentCore Runtime makes each update an immutable version; endpoints like PROD point to a chosen version, so promotion and rollback are one call. AgentCore Observability sends built-in runtime, gateway and memory metrics to CloudWatch, and OpenTelemetry spans show each step of every agent turn as a trace.",
        "show": ["runtime", "obs", "traces", "alarms"],
        "focus": ["runtime", "obs"],
        "flows": ["telemetry", "spans"],
        "cards": [
          {"title": "Versions", "text": "Immutable, one per update."},
          {"title": "Endpoints", "text": "PROD points to a version."},
          {"title": "Metrics", "text": "Runtime, gateway, resources."},
          {"title": "Traces", "text": "Every model and tool call."}
        ]
      },
      {
        "kind": "how",
        "title": "Release, watch, roll back",
        "caption": "A merge starts CodePipeline: build, update the runtime to a new version, run 60 scripted conversations against DEFAULT, then move PROD. Built-in and custom metrics flow to CloudWatch, spans to X-Ray and Transaction Search. Alarms on tool loops, tool failures, truncated replies and resource use trigger a Lambda function that rolls PROD back right after a release.",
        "show": "all",
        "focus": [],
        "flows": ["merge", "release", "telemetry", "spans", "watch"],
        "notes": {"pipeline": "Promotes only after scripted chats pass.", "rollback": "PROD to previous version within minutes."}
      },
      {
        "kind": "action",
        "title": "Version 14",
        "caption": "Version 14 passes the scripted chats, but real customers phrase things differently. Twelve minutes after promotion, ToolCallsPerTurn p95 jumps from 3 to 9 and the alarm fires. The Lambda function points PROD back to version 13 within a minute and pages the developer, whose trace view shows track_shipment called again and again. The fix ships as version 15 the same afternoon.",
        "show": "all",
        "focus": [],
        "flows": ["watch", "spans"],
        "notes": {"alarms": "ToolCallsPerTurn p95: 3 to 9.", "runtime": "PROD back on version 13."},
        "callout": {"node": "pipeline", "side": "right", "title": "Version 14", "lines": ["Alarm: 12 min after release", "Rollback: under 1 min", "Before: 1 day to notice"]}
      },
      {
        "kind": "features",
        "title": "What to watch in agents",
        "caption": "Agents fail in their own ways: loops of tool calls, coordination failures between steps, failing or slow tools, and answers cut off by token limits or dropped streams. Measure those directly with gateway target metrics and custom metrics per turn. Watch vCPU-hours and memory GB-hours per session for cost drift. Use traces to find the exact failing step.",
        "show": "all",
        "focus": ["obs", "alarms", "traces"],
        "flows": ["telemetry", "spans"],
        "cards": [
          {"title": "Tool loops", "text": "Tool calls per turn."},
          {"title": "Tool failures", "text": "Gateway target errors, time."},
          {"title": "Truncation", "text": "max_tokens stops, dropped streams."},
          {"title": "Resources", "text": "vCPU-hours, memory GB-hours."}
        ]
      },
      {
        "kind": "when",
        "title": "Which tool for which question",
        "caption": "Use the AgentCore observability dashboard for an overview of sessions, latency and errors per agent. Use traces in X-Ray and Transaction Search to see why one conversation failed. Use CloudWatch metrics and alarms to catch trends and automate responses. Use CloudTrail to audit who changed the gateway or promoted a version.",
        "show": "all",
        "focus": ["obs", "traces"],
        "flows": [],
        "cards": [
          {"title": "Dashboard", "text": "Health of each agent."},
          {"title": "Traces", "text": "Why one turn failed."},
          {"title": "Alarms", "text": "Trends and automation."},
          {"title": "CloudTrail", "text": "Who changed what."}
        ]
      },
      {
        "kind": "recap",
        "title": "Agents in production in one picture",
        "caption": "Merges flow through a pipeline that creates a new runtime version, tests it on DEFAULT and promotes PROD. AgentCore Observability and custom metrics feed CloudWatch, spans feed X-Ray, and alarms on tool loops, tool failures, truncation and resource use trigger an automatic rollback. A bad release now lasts minutes, not a day.",
        "show": "all",
        "focus": [],
        "flows": ["merge", "release", "telemetry", "spans", "watch"]
      }
    ],
    "cheat": [
      ["Each update", "new immutable runtime version"],
      ["DEFAULT endpoint", "follows the latest version"],
      ["Promote / roll back", "UpdateAgentRuntimeEndpoint"],
      ["Agent metrics", "AWS/Bedrock-AgentCore"],
      ["Resource use", "vCPU-hours, memory GB-hours"],
      ["Traces", "X-Ray + Transaction Search"],
      ["Tool loops, truncation", "custom metrics + alarms"]
    ],
    "links": [
      {"to": "genai-observability", "kind": "needs", "why": "Metrics, logs and traces for GenAI apps."},
      {"to": "deploy-guardrails", "kind": "vs", "why": "Safe rollouts for SageMaker endpoints."},
      {"to": "agents-tools", "kind": "needs", "why": "The tool calls being traced."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agent-runtime-versioning.html",
      "https://docs.aws.amazon.com/bedrock-agentcore-control/latest/APIReference/API_UpdateAgentRuntimeEndpoint.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-runtime-metrics.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-gateway-metrics.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-configure.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-telemetry.html"
    ]
  }
]);
