addProjects([
  {
    "id": "agent-memory",
    "tag": "GENAI 18",
    "track": "GENAI",
    "domain": 3,
    "skills": ["3.2.9"],
    "area": "Agent state",
    "title": "Agent that remembers",
    "subtitle": "Returning riders have to explain their bikes, sizes and preferences again in every chat. Give the advice agent memory with Amazon Bedrock AgentCore Memory: short-term events within a session, and long-term preferences, facts and summaries extracted per rider, retrieved only when relevant.",
    "level": "Intermediate",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Managed agent memory"},
      {"label": "Scaling", "value": "Per event and record"},
      {"label": "You pay for", "value": "Events, records, retrievals"},
      {"label": "You manage", "value": "Strategies, namespaces, expiry"}
    ],
    "zones": [
      {"id": "memzone", "label": "AGENTCORE MEMORY", "from": [5.8, -1.6], "to": [11.7, 4.2], "tone": "d1", "labelAt": 0.3}
    ],
    "nodes": [
      {"id": "riders", "label": "Riders", "sub": "returning customers", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "38% of advice chats come from riders who have chatted before. They're annoyed when the agent asks again for their bike, height, budget or the brand they prefer.",
        "steps": [
          "\"Same gravel bike as last time, now I want wider tyres\"",
          "Expect the agent to know their bike and preferences",
          "Can view and delete what the agent remembers"
        ]},
      {"id": "agent", "label": "Advice agent", "sub": "AgentCore Runtime", "shape": "cube", "tone": "d3", "at": [3.5, 3], "service": "agentcore-runtime", "icon": "agentcore",
        "info": "The advice agent runs on AgentCore Runtime. Each message and reply is written to memory as an event. At the start of a chat it retrieves the rider's relevant long-term memories and adds them to the prompt.",
        "steps": [
          "`actorId` = rider ID from the sign-in token",
          "`sessionId` = the chat session",
          "Retrieves the top 5 relevant memories, about 300 tokens"
        ],
        "code": {"title": "remember a turn, recall what matters", "src": "import boto3\nfrom datetime import datetime, timezone\n\nmem = boto3.client(\"bedrock-agentcore\")\nmem.create_event(\n    memoryId=MEMORY_ID, actorId=rider_id, sessionId=chat_id,\n    eventTimestamp=datetime.now(timezone.utc),\n    payload=[{\"conversational\": {\"role\": \"USER\",\n              \"content\": {\"text\": \"Same gravel bike, now I want wider tyres\"}}}],\n)\n\nrecalled = mem.retrieve_memory_records(\n    memoryId=MEMORY_ID,\n    namespace=f\"/riders/{rider_id}/preferences\",\n    searchCriteria={\"searchQuery\": \"tyres and wheels\", \"topK\": 5},\n)"}},
      {"id": "model", "label": "Agent model", "sub": "Bedrock", "shape": "cube", "tone": "d3", "at": [3.5, -0.5], "icon": "bedrock",
        "info": "The model sees the recent turns of the current session plus a few retrieved long-term memories, not the full history of every past chat. Prompts stay small and focused.",
        "steps": [
          "Recent turns from short-term memory",
          "Top memories from long-term memory",
          "Full history never pasted into the prompt"
        ]},
      {"id": "events", "label": "Short-term memory", "sub": "events per session", "shape": "cube", "tone": "accent", "at": [7, 3], "service": "agentcore-memory", "icon": "agentcore",
        "here": "Short-term memory stores the raw turns of each session as events, grouped by actor and session. The agent uses it to keep context within a chat, and can load earlier sessions when a rider follows up. Raw events expire after the configured duration.",
        "steps": [
          "`CreateEvent` for each user and assistant turn",
          "Grouped by `actorId` and `sessionId`, with optional metadata",
          "`eventExpiryDuration`: 3 to 3,650 days; the shop uses 90",
          "Events feed the long-term strategies in the background"
        ],
        "code": {"title": "create the memory with three strategies", "src": "ctl = boto3.client(\"bedrock-agentcore-control\")\nctl.create_memory(\n    name=\"rider-memory\",\n    eventExpiryDuration=90,\n    memoryStrategies=[\n        {\"userPreferenceMemoryStrategy\": {\"name\": \"preferences\",\n            \"namespaceTemplates\": [\"/riders/{actorId}/preferences\"]}},\n        {\"semanticMemoryStrategy\": {\"name\": \"facts\",\n            \"namespaceTemplates\": [\"/riders/{actorId}/facts\"]}},\n        {\"summaryMemoryStrategy\": {\"name\": \"summaries\",\n            \"namespaceTemplates\": [\"/riders/{actorId}/sessions/{sessionId}\"]}},\n    ],\n)"},
        "fit": ["Agents that must keep context within and across conversations"],
        "instead": ["Shared product knowledge for everyone: a knowledge base", "Exact order data: a tool that queries the system of record"]},
      {"id": "strategies", "label": "Memory strategies", "sub": "extract + consolidate", "shape": "slab", "tone": "d2", "at": [11, 2.5], "icon": "agentcore",
        "info": "Strategies decide what becomes long-term memory. After events arrive, they extract insights in the background and consolidate them with what's already stored, updating a record instead of piling up duplicates. Without strategies, no long-term memory is created.",
        "steps": [
          "User preference: \"prefers Shimano\", \"budget about 200 euros\"",
          "Semantic: facts like \"rides a 2022 gravel bike, size M\"",
          "Summary: a short recap of each session",
          "Episodic and custom strategies also exist"
        ],
        "options": {"title": "Strategy styles", "items": [
          ["Built-in", "Managed extraction; no configuration."],
          ["Built-in with overrides", "Managed pipeline, custom prompts."],
          ["Self-managed", "Your own extraction pipeline."]
        ]}},
      {"id": "records", "label": "Long-term memory", "sub": "records per rider", "shape": "stack", "tone": "d1", "at": [7, -0.5], "icon": "agentcore",
        "info": "Extracted memory records live under namespaces that include the rider's actor ID, so retrieval and access control stay per rider. The agent searches them semantically. Riders can see their memories and ask to delete them.",
        "steps": [
          "`/riders/{actorId}/preferences`, `/facts`, `/sessions/...`",
          "Semantic search with `searchQuery` and `topK`",
          "Record expiry can be set per strategy",
          "Delete on request from the account page"
        ]}
    ],
    "flows": [
      {"id": "chat", "kind": "request", "path": ["riders", "agent", "events"]},
      {"id": "extract", "kind": "ingest", "path": ["events", "strategies", "records"]},
      {"id": "recall", "kind": "retrieval", "path": ["records", "agent"]},
      {"id": "think", "kind": "request", "path": ["agent", "model"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Tell me about your bike, again",
        "caption": "The advice agent is helpful, but it forgets everything when a chat ends. In 72% of returning riders' chats it asks again which bike they have, their size or their budget. Pasting every past conversation into the prompt would be slow and expensive. The shop wants the agent to remember what matters about each rider, and nothing more.",
        "show": ["riders", "agent", "model"],
        "focus": ["agent"],
        "flows": ["think"],
        "callout": {"node": "riders", "side": "bottom", "title": "Requirements", "lines": ["Context within a chat", "Preferences across chats", "Small prompts", "Per-rider privacy"]}
      },
      {
        "kind": "what",
        "title": "Short-term and long-term memory",
        "caption": "AgentCore Memory gives agents state. Short-term memory stores each session's turns as events. Long-term memory holds insights extracted from those events by memory strategies, such as preferences, facts and session summaries, kept across sessions and organized by namespace. The agent retrieves only the relevant records when it needs them.",
        "show": ["agent", "events", "strategies", "records"],
        "focus": ["events", "records"],
        "flows": ["extract", "recall"],
        "cards": [
          {"title": "Events", "text": "Raw turns within a session."},
          {"title": "Strategies", "text": "Extract and consolidate insights."},
          {"title": "Records", "text": "Kept across sessions."},
          {"title": "Namespaces", "text": "Organized per rider."}
        ]
      },
      {
        "kind": "how",
        "title": "Write every turn, recall a few memories",
        "caption": "The agent writes each turn as an event with the rider as actor and the chat as session. In the background, preference, semantic and summary strategies extract insights into the rider's namespaces and merge them with existing records. When a chat starts, the agent retrieves the top five relevant memories and adds them to a short prompt for the model.",
        "show": "all",
        "focus": [],
        "flows": ["chat", "extract", "recall", "think"],
        "notes": {"strategies": "Runs asynchronously after events arrive.", "agent": "Top 5 memories, about 300 tokens."}
      },
      {
        "kind": "action",
        "title": "Wider tyres for the same gravel bike",
        "caption": "A rider writes: \"same bike as last time, I want wider tyres\". The agent retrieves that they ride a size M 2022 gravel bike with 700c wheels, prefer tubeless and spend about 60 euros per tyre, and suggests three 45 mm tyres that fit the frame. Repeated questions in returning chats fell from 72% to 9%, and prompts stayed under 2,000 tokens.",
        "show": "all",
        "focus": [],
        "flows": ["recall", "think"],
        "notes": {"records": "Size M gravel bike, tubeless, about 60 euros.", "agent": "No repeated questions."},
        "callout": {"node": "model", "side": "right", "title": "Returning riders", "lines": ["Re-asked details: 72% to 9%", "Prompt: under 2,000 tokens", "Memory deletes: 0.4%"]}
      },
      {
        "kind": "features",
        "title": "Managing agent state well",
        "caption": "Use the signed-in rider as actor ID so memories never mix between people. Choose strategies for what the agent really needs, and put the actor ID in every namespace. Retrieve a few relevant records rather than whole histories. Let consolidation update records instead of duplicating them. Set event expiry, and give riders a way to see and delete their memories.",
        "show": "all",
        "focus": ["events", "strategies", "records"],
        "flows": ["extract"],
        "cards": [
          {"title": "Actor ID", "text": "From sign-in, per rider."},
          {"title": "Namespaces", "text": "Include {actorId}."},
          {"title": "Retrieve little", "text": "Top-k relevant records."},
          {"title": "Expiry + delete", "text": "Events 90 days; delete on request."}
        ]
      },
      {
        "kind": "when",
        "title": "Where agent state belongs",
        "caption": "Use short-term memory for context within a conversation. Use long-term memory for what the agent learns about a user across conversations. Use a knowledge base for facts that are the same for everyone, like product manuals. Use tools against the system of record for exact, changing data like orders. Don't store secrets or payment data in memory.",
        "show": "all",
        "focus": ["events", "records"],
        "flows": [],
        "cards": [
          {"title": "Short-term", "text": "This conversation."},
          {"title": "Long-term", "text": "This user, across chats."},
          {"title": "Knowledge base", "text": "Same facts for everyone."},
          {"title": "Tools", "text": "Exact, live records."}
        ]
      },
      {
        "kind": "recap",
        "title": "Agent memory in one picture",
        "caption": "The advice agent writes every turn to AgentCore short-term memory. Preference, semantic and summary strategies extract and consolidate long-term records in each rider's namespace. At the next chat, the agent retrieves only the few relevant memories into a small prompt. Riders no longer repeat themselves, and they control what's remembered.",
        "show": "all",
        "focus": [],
        "flows": ["chat", "extract", "recall", "think"]
      }
    ],
    "cheat": [
      ["Within a session", "short-term memory (events)"],
      ["Across sessions", "long-term memory (records)"],
      ["What to extract", "memory strategies"],
      ["Built-in strategies", "preference, semantic, summary, episodic"],
      ["Organize", "namespaces with {actorId}"],
      ["Recall", "RetrieveMemoryRecords, topK"],
      ["Event expiry", "3 to 3,650 days"]
    ],
    "links": [
      {"to": "agents-tools", "kind": "needs", "why": "The agent loop that memory feeds."},
      {"to": "embeddings", "kind": "needs", "why": "Semantic search over memory records."},
      {"to": "rag", "kind": "vs", "why": "Shared knowledge instead of per-user memory."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-types.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-terminology.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-strategies.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/built-in-strategies.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/APIReference/API_CreateEvent.html",
      "https://docs.aws.amazon.com/bedrock-agentcore/latest/APIReference/API_RetrieveMemoryRecords.html",
      "https://docs.aws.amazon.com/bedrock-agentcore-control/latest/APIReference/API_CreateMemory.html"
    ]
  }
]);
