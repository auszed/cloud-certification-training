addExplainers([
  {
    "id": "genai-observability",
    "domain": 4,
    "skills": ["4.1.1", "4.1.5", "4.2.2", "4.2.3", "4.2.8"],
    "title": "Watching a GenAI app in production",
    "subtitle": "Metrics, logs and traces for models, agents, tools, guardrails, knowledge bases, voice, images and video.",
    "minutes": 20,
    "sprite": "shield",
    "intro": [
      "The bike-parts shop from the RAG essay now runs a support agent. It answers in chat and on a voice line, remembers each customer, looks up orders through a tool, searches the policy files in a knowledge base, and passes every answer through a guardrail.",
      "One slow or wrong answer can come from any of those parts. Each AWS service in the chain publishes its own CloudWatch metrics, in its own namespace. Logs keep the full requests and responses, and traces show where the time of a single request went.",
      "This essay walks the stack from the model up, then follows one request from start to finish. Every metric name here is the one CloudWatch shows. The numbers in the pictures are made up for teaching."
    ],
    "sections": [
      {
        "heading": "1. Every layer reports",
        "widget": "obs-model",
        "steps": [
          {
            "title": "One question, five layers",
            "text": "A customer asks the agent: \"Where is my order, and can I return the chain?\" The request crosses AgentCore Runtime (the agent), AgentCore Gateway (the order tool), a knowledge base, a guardrail and a model in Amazon Bedrock. Each layer sends metrics to CloudWatch on its own. Start at the bottom: the model publishes to the `AWS/Bedrock` namespace.",
            "state": {"view": "layers", "layer": "model"}
          },
          {
            "title": "Each layer has its own namespace",
            "text": "AgentCore Runtime and Gateway publish to `AWS/Bedrock-AgentCore`, guardrails to `AWS/Bedrock/Guardrails`, and a Bedrock Managed Knowledge Base to `AWS/Bedrock/KnowledgeBases`. Names repeat across layers (`Invocations`, `Throttles`), so a dashboard must pick the right namespace and dimensions. Select each layer to see its metrics.",
            "state": {"view": "layers", "layer": "agent"}
          },
          {
            "title": "Slower, or just longer? Output tokens per second",
            "text": "`InvocationLatency` rose from 5.4 to 10.4 seconds. Either the model generates more slowly, or it generates more tokens. Output tokens per second (OTPS) separates the two: OTPS = `OutputTokenCount` / (`InvocationLatency` - `TimeToFirstToken`) x 1000. Here OTPS is steady and responses doubled in length, so nothing is broken. Now lower OTPS and watch a real slowdown appear. `TimeToFirstToken` exists only for streaming calls (`ConverseStream`, `InvokeModelWithResponseStream`), so OTPS needs them.",
            "state": {"view": "otps", "out": 600, "otps": 60}
          }
        ]
      },
      {
        "heading": "2. Agents and tools",
        "widget": "obs-agent",
        "steps": [
          {
            "title": "Is it the platform or your agent?",
            "text": "AgentCore Runtime reports `Latency` (the whole request, to the final response token) and `OverheadLatency` (the time the runtime itself adds, excluding your agent's processing). If overhead is a small slice, the time is in your code, the model calls or the tools. `SessionCount` counts new sessions once, when they start. `ActiveSessionCount` is a gauge of the sessions running right now. `Throttles` (429), `UserErrors` (4xx) and `SystemErrors` (5xx) tell you who has to act.",
            "state": {"view": "runtime", "agentMs": 1400}
          },
          {
            "title": "A slow tool behind the Gateway",
            "text": "The order lookup is a Lambda function behind AgentCore Gateway. Gateway reports `Latency` (time to the first response token), `Duration` (the whole call) and `TargetExecutionTime` (time spent in the Lambda, OpenAPI or MCP target). When `Duration` jumps and `TargetExecutionTime` jumps with it, the target is slow, not the gateway. `TargetType` counts calls per target type. Switch the target to slow.",
            "state": {"view": "gateway", "target": "fast"}
          },
          {
            "title": "What the agents consume",
            "text": "AgentCore Runtime reports the compute your sessions use as `CPUUsed-vCPUHours` and `MemoryUsed-GBHours`, per agent and for the account. Usage logs record vCPU and memory use per session, so you can tell which agent or session pattern drives consumption. Move the slider to see consumption grow with traffic.",
            "state": {"view": "usage", "sessions": 2000}
          }
        ]
      },
      {
        "heading": "3. Guardrails, voice, images and video",
        "widget": "obs-signals",
        "steps": [
          {
            "title": "Which policy blocks what",
            "text": "`InvocationsIntervened` counts the requests a guardrail stepped into. Split it by `GuardrailPolicyType` (content, topic, word, sensitive information, contextual grounding) and by `GuardrailContentSource` (input or output). Input spikes point at users or prompt attacks. Output spikes point at the model or the retrieved content: here contextual grounding blocks answers the sources do not support. `TextUnitCount` counts the text units the policies consume.",
            "state": {"view": "guard", "source": "Input"}
          },
          {
            "title": "The voice line",
            "text": "The phone channel is a voice agent on AgentCore Runtime. Bidirectional streaming keeps one connection open, so the customer and the agent can talk and interrupt each other. Over WebSocket the runtime streams audio both ways, for example with Amazon Nova Sonic. It reports `ActiveStreamingConnections`, `InboundStreamingBytesProcessed` and `OutboundStreamingBytesProcessed`. WebRTC carries real-time audio and video to browsers and phones. It needs VPC network mode and a TURN relay such as the managed TURN of Amazon Kinesis Video Streams.",
            "state": {"view": "media", "channel": "ws", "calls": 80}
          },
          {
            "title": "Images and video",
            "text": "The shop also generates product pictures. Image models publish `OutputImageCount` in `AWS/Bedrock`, by model, image size and step count. That is the image counterpart of the token counts. Video has no runtime metric of its own. Model invocation logging has Text, Image, Embedding and Video data types, and large or binary data is stored only in Amazon S3, not in CloudWatch Logs. Compare the channels.",
            "state": {"view": "media", "channel": "image"}
          }
        ]
      },
      {
        "heading": "4. Traces and dashboards",
        "widget": "obs-trace",
        "steps": [
          {
            "title": "Follow one request",
            "text": "Metrics say that something is slow. A trace says where. Each step of the request becomes a span: memory, knowledge base, model calls, the tool. Pick the slow tool case: one span takes most of the time. Pick the throttled case: a model call fails fast and is retried. Spans need a one-time CloudWatch Transaction Search setup. Instrument your own code with the AWS Distro for OpenTelemetry (ADOT) to add custom spans, also for agents outside AgentCore.",
            "state": {"view": "trace", "trace": "normal"}
          },
          {
            "title": "Dashboards ready to use",
            "text": "CloudWatch generative AI observability has two prebuilt views. Model Invocations works for any model in Amazon Bedrock: invocations, latency, tokens, throttles and errors. Turn on model invocation logging to also see each request's input and output. The AgentCore view covers agents, memory, built-in tools, gateways and identity, with latency at P90 and P99. Any graph can become an alarm.",
            "state": {"view": "dashboard", "tab": "models"}
          }
        ]
      }
    ],
    "workflow": {
      "title": "Signals from one support request",
      "nodes": [
        {"id": "client", "label": "Chat or voice", "sub": "WebSocket or WebRTC", "section": 3},
        {"id": "agent", "label": "Agent", "sub": "AgentCore Runtime", "section": 2},
        {"id": "tool", "label": "Order tool", "sub": "AgentCore Gateway", "section": 2},
        {"id": "kb", "label": "Policy search", "sub": "Knowledge base", "section": 1},
        {"id": "model", "label": "Model", "sub": "Amazon Bedrock", "section": 1},
        {"id": "guard", "label": "Guardrail", "sub": "Bedrock Guardrails", "section": 3},
        {"id": "metrics", "label": "Metrics", "sub": "CloudWatch namespaces", "section": 1},
        {"id": "traces", "label": "Traces and logs", "sub": "Transaction Search, invocation logs", "section": 4},
        {"id": "dash", "label": "Dashboards and alarms", "sub": "GenAI observability", "section": 4}
      ]
    },
    "services": [
      {"id": "cloudwatch-genai-observability", "role": "Prebuilt Model Invocations and AgentCore views, with traces, logs and alarms in one place."},
      {"id": "bedrock-cloudwatch-metrics", "role": "Model latency, tokens, throttles, cache use and image counts in `AWS/Bedrock`."},
      {"id": "model-invocation-logging", "role": "Keeps the input and output of each model call: text, image, embedding and video data."},
      {"id": "agentcore-observability", "role": "Metrics, spans and logs for agents, memory, gateways, tools and identity."},
      {"id": "agentcore-runtime", "role": "Hosts the agent and reports latency, overhead, sessions, errors and vCPU and memory usage."},
      {"id": "agentcore-gateway", "role": "Fronts the order tool and reports duration and target execution time per call."},
      {"id": "agentcore-memory", "role": "Stores what each customer said; its operations appear as spans and logs."},
      {"id": "agentcore-streaming", "role": "Carries the voice line over WebSocket or WebRTC and reports streaming connections and bytes."},
      {"id": "bedrock-guardrails", "role": "Reports interventions by policy type and by input or output."},
      {"id": "bedrock-knowledge-bases", "role": "A managed knowledge base reports invocations, errors, throttles, agentic iterations and data size."},
      {"id": "amazon-nova", "role": "Amazon Nova Sonic can power the speech-to-speech voice agent."},
      {"id": "cloudtrail", "role": "Records who called which API, for audits rather than performance."}
    ],
    "links": [
      {"to": "rag", "kind": "needs", "why": "The agent searches the knowledge base built there."},
      {"to": "agents-tools", "kind": "needs", "why": "What the agent, memory and gateway do before you watch them."},
      {"to": "drift-detection", "kind": "vs", "why": "Drift compares data over weeks. These metrics watch health right now."},
      {"to": "genai-cost", "kind": "next", "why": "Turn token, image and vCPU counts into a bill."},
      {"to": "guardrails-action", "kind": "next", "why": "Tune the policies behind the intervention counts."}
    ],
    "metrics": [
      {"name": "`InvocationLatency`, `TimeToFirstToken`, OTPS", "measures": "Time to the last token, time to the first token (streaming only), and output tokens per second computed from them.", "where": "CloudWatch `AWS/Bedrock`", "watch": "Latency up with OTPS steady: longer outputs. OTPS down: the model generates more slowly."},
      {"name": "`InputTokenCount`, `OutputTokenCount`, `EstimatedTPMQuotaUsage`", "measures": "Tokens per call and the estimated share of the tokens-per-minute quota.", "where": "CloudWatch `AWS/Bedrock`", "watch": "Quota usage near the limit: throttling is next. Request more quota or spread traffic."},
      {"name": "`InvocationThrottles`, `InvocationClientErrors`, `InvocationServerErrors`", "measures": "Throttled calls, and calls that failed on the client or the AWS side.", "where": "CloudWatch `AWS/Bedrock`", "watch": "Throttles are not counted in `Invocations`, so alarm on them directly."},
      {"name": "`CacheReadInputTokenCount`, `CacheWriteInputTokenCount`", "measures": "Input tokens read from and written to the prompt cache.", "where": "CloudWatch `AWS/Bedrock`", "watch": "Reads near zero with caching on: the prefix is not stable."},
      {"name": "`OutputImageCount`", "measures": "Images returned by image generation models, by model, size and step count.", "where": "CloudWatch `AWS/Bedrock`", "watch": "Image volume per model and size, the input for image cost."},
      {"name": "`Latency`, `OverheadLatency`", "measures": "AgentCore Runtime end-to-end time, and the part the runtime itself adds.", "where": "CloudWatch `AWS/Bedrock-AgentCore`", "watch": "Small overhead with high latency: look in the agent code, model calls and tools."},
      {"name": "`SessionCount`, `ActiveSessionCount`", "measures": "New sessions per period, and sessions running right now.", "where": "CloudWatch `AWS/Bedrock-AgentCore`", "watch": "Active sessions climbing without new ones: sessions are not ending."},
      {"name": "`Throttles`, `UserErrors`, `SystemErrors`", "measures": "429, 4xx and 5xx responses of AgentCore Runtime and Gateway.", "where": "CloudWatch `AWS/Bedrock-AgentCore`", "watch": "User errors: fix requests or permissions. System errors: a service-side issue."},
      {"name": "`CPUUsed-vCPUHours`, `MemoryUsed-GBHours`", "measures": "Compute consumed by agent sessions, per agent and for the account.", "where": "CloudWatch `AWS/Bedrock-AgentCore`, usage logs", "watch": "Growth faster than sessions: each session got heavier."},
      {"name": "`Duration`, `TargetExecutionTime`, `TargetType`", "measures": "Gateway call time, the part spent in the target, and calls per target type.", "where": "CloudWatch `AWS/Bedrock-AgentCore`", "watch": "Target time close to duration: the tool, not the gateway, is slow."},
      {"name": "`ActiveStreamingConnections`, `InboundStreamingBytesProcessed`, `OutboundStreamingBytesProcessed`", "measures": "Open WebSocket connections and the bytes streamed in each direction.", "where": "CloudWatch `AWS/Bedrock-AgentCore`", "watch": "Sudden drops: voice calls are breaking."},
      {"name": "`InvocationsIntervened`, `TextUnitCount`", "measures": "Requests a guardrail stepped into, by policy type and input or output, and text units consumed.", "where": "CloudWatch `AWS/Bedrock/Guardrails`", "watch": "Grounding interventions up: retrieval is missing facts."},
      {"name": "`Throttles`, `TotalIterationCount`, `RawDataSize`", "measures": "Managed knowledge base throttles, agentic retrieval iterations, and source data size.", "where": "CloudWatch `AWS/Bedrock/KnowledgeBases`", "watch": "More iterations per request: questions need more retrieval rounds."},
      {"name": "Invocation logs", "measures": "Input and output of each model call, for Text, Image, Embedding and Video data.", "where": "CloudWatch Logs or Amazon S3 (large and binary data: S3 only)", "watch": "Use them to explain a bad answer that the metrics only counted."}
    ],
    "examLens": [
      "Prebuilt monitoring of model usage, tokens, latency and errors across Bedrock models: CloudWatch generative AI observability, Model Invocations view. Seeing each request's input and output needs model invocation logging.",
      "Monitor agents, memory, tools, gateways and identity: the AgentCore view of CloudWatch generative AI observability. Spans need a one-time CloudWatch Transaction Search setup.",
      "Find which step of a request is slow: traces and spans (AgentCore observability, AWS X-Ray), not a metric average. Add custom spans with the AWS Distro for OpenTelemetry.",
      "Latency rose: compute output tokens per second. Steady OTPS means longer outputs; falling OTPS means slower generation. It needs `TimeToFirstToken`, which only streaming calls publish.",
      "Throttled model calls are not counted in `Invocations` or the error metrics: alarm on `InvocationThrottles`, and on `EstimatedTPMQuotaUsage` before you reach the limit.",
      "Agent slow but `OverheadLatency` small: the time is in your agent, its model calls or its tools.",
      "Tool failures and slow tools: Gateway `TargetExecutionTime`, `UserErrors` and `SystemErrors` per target.",
      "Agent resource consumption: `CPUUsed-vCPUHours` and `MemoryUsed-GBHours`, with usage logs per session.",
      "Which guardrail policy is blocking: `InvocationsIntervened` by `GuardrailPolicyType` and `GuardrailContentSource`.",
      "Voice agents with real-time audio: AgentCore Runtime bidirectional streaming. WebSocket reports streaming connections and bytes. WebRTC adds video and needs VPC mode and a TURN relay.",
      "Image generation volume: `OutputImageCount`. Video and other large or binary data in invocation logs goes to Amazon S3 only.",
      "Who changed or called what, for compliance: AWS CloudTrail. Performance and health: CloudWatch."
    ],
    "library": ["cloudwatch-genai-observability", "bedrock-cloudwatch-metrics", "model-invocation-logging", "agentcore-observability", "agentcore-runtime", "agentcore-gateway", "agentcore-memory", "agentcore-streaming", "bedrock-guardrails", "cloudtrail"],
    "refs": [
      "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/GenAI-observability.html",
      "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/model-invocations.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-otps.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-guardrails-cw-metrics.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-managed-observability.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-service-provided.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-runtime-metrics.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-gateway-metrics.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-bidirectional-streaming.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-webrtc.html"
    ]
  }
]);
