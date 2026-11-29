addProjects([
  {
    "id": "part-compatibility-graph",
    "tag": "GENAI 09",
    "track": "GENAI",
    "domain": 2,
    "skills": ["2.1.5"],
    "area": "RAG patterns",
    "title": "Part compatibility graph",
    "subtitle": "\"Will this shifter work with my derailleur and cassette?\" The answer is spread over a chart, two manuals and a service bulletin. Plain vector RAG finds one piece; GraphRAG in Amazon Bedrock Knowledge Bases with Neptune Analytics follows the links between parts to find the rest.",
    "level": "Advanced",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Managed GraphRAG"},
      {"label": "Scaling", "value": "Fixed graph capacity"},
      {"label": "You pay for", "value": "Graph, tokens, embeddings"},
      {"label": "You manage", "value": "Documents, model choice"}
    ],
    "zones": [
      {"id": "graphrag", "label": "GRAPHRAG", "from": [5.8, -2.6], "to": [8.2, 4.2], "tone": "d1", "labelAt": 0.5}
    ],
    "nodes": [
      {"id": "askers", "label": "Mechanics", "sub": "and customers", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "Compatibility is the most common pre-sales question: will this shifter, derailleur, cassette and chain work together? A wrong answer means a return, or worse, a bike that shifts badly.",
        "steps": [
          "\"Shimano XT 12-speed shifter with a SRAM Eagle derailleur?\"",
          "Answers depend on pull ratio, speeds, cassette range and bulletins",
          "Facts sit in different documents from different brands"
        ]},
      {"id": "docs", "label": "Compatibility docs", "sub": "1,800 files in S3", "shape": "stack", "tone": "muted", "at": [0, -0.5], "icon": "s3-bucket",
        "info": "Compatibility charts, manuals, and service bulletins from 40 brands. GraphRAG supports only S3 as the data source, with up to 1,000 files per data source by default, so the bucket is split into folders by document type.",
        "steps": [
          "`charts/`, `manuals/`, `bulletins/`: each folder under 1,000 files",
          "Limit can be raised to 10,000 files per data source",
          "Bulletins often override what a manual says"
        ]},
      {"id": "builder", "label": "Graph construction", "sub": "foundation model", "shape": "cube", "tone": "d3", "at": [3.5, -0.5], "icon": "bedrock",
        "info": "During ingestion, a foundation model chosen for graph construction identifies entities, such as parts, standards and speeds, and how chunks relate to them. Choosing a construction model also turns on contextual enrichment. How the graph is built can't be customized.",
        "steps": [
          "Model chosen when creating the knowledge base or data source",
          "Pick a currently supported model, not a legacy one",
          "Entities: part models, drivetrain standards, speeds, brands",
          "No options to customize the graph build"
        ]},
      {"id": "assistant", "label": "Fit assistant", "sub": "Lambda", "shape": "cube", "tone": "d3", "at": [3.5, 3], "service": "lambda", "icon": "lambda",
        "info": "The assistant passes the question to the knowledge base with the usual RetrieveAndGenerate call. Nothing in the application changes; the graph works inside retrieval.",
        "steps": [
          "Same API as any knowledge base",
          "Answer cites every document it used"
        ],
        "code": {"title": "same call as vector RAG", "src": "import boto3\n\nrt = boto3.client(\"bedrock-agent-runtime\")\nresp = rt.retrieve_and_generate(\n    input={\"text\": \"Does a Shimano XT M8100 12-speed shifter work \"\n                    \"with a SRAM GX Eagle derailleur and a 10-52 cassette?\"},\n    retrieveAndGenerateConfiguration={\"type\": \"KNOWLEDGE_BASE\",\n        \"knowledgeBaseConfiguration\": {\"knowledgeBaseId\": COMPAT_KB_ID,\n                                       \"modelArn\": ANSWER_MODEL_ARN}},\n)\nfor c in resp[\"citations\"]:\n    print([r[\"location\"] for r in c[\"retrievedReferences\"]])"}},
      {"id": "kb", "label": "GraphRAG knowledge base", "sub": "vector + graph", "shape": "cube", "tone": "accent", "at": [7, 3], "service": "graphrag-neptune", "icon": "bedrock",
        "here": "Retrieval starts with a normal vector search. Then GraphRAG looks up the graph nodes linked to the chunks it found, traverses to related chunks, and adds them to the context. A bulletin that never mentions the user's wording, but is linked to the same derailleur model, now reaches the answer.",
        "steps": [
          "1. Vector search for the closest chunks",
          "2. Find graph nodes linked to those chunks",
          "3. Traverse to related chunks and fetch them",
          "4. Answer from the enriched context"
        ],
        "fit": ["Questions that connect entities across several documents"],
        "instead": ["Single-passage answers: plain vector RAG is cheaper", "Exact numbers from tables: a structured knowledge base"]},
      {"id": "neptune", "label": "Neptune Analytics", "sub": "graph store", "shape": "disc", "tone": "d1", "at": [7, -0.5], "icon": "neptune",
        "info": "The graph and its vectors live in a Neptune Analytics graph. Its capacity is fixed: Neptune Analytics graphs don't auto scale, so size it for peak use. Deleting the knowledge base doesn't delete the graph; delete it separately to stop charges.",
        "steps": [
          "No autoscaling: plan capacity",
          "Delete the knowledge base first, then the graph",
          "With hierarchical chunking, GraphRAG returns child chunks only"
        ]},
      {"id": "answer", "label": "Answer model", "sub": "with citations", "shape": "cube", "tone": "d3", "at": [10.5, 3], "icon": "bedrock",
        "info": "The answer model gets the chunks from vector search plus the linked chunks from the graph, and explains the verdict with sources: compatible, compatible with a condition, or not compatible.",
        "steps": [
          "Verdict plus the reason",
          "Sources from chart, manual and bulletin"
        ]}
    ],
    "flows": [
      {"id": "ingest", "kind": "ingest", "path": ["docs", "builder", "neptune"]},
      {"id": "ask", "kind": "request", "path": ["askers", "assistant", "kb"]},
      {"id": "traverse", "kind": "retrieval", "path": ["kb", "neptune"]},
      {"id": "reply", "kind": "response", "path": ["kb", "answer"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Half of the answer",
        "caption": "The fit assistant uses vector RAG over 1,800 compatibility documents. Asked whether a Shimano 12-speed shifter works with a SRAM Eagle derailleur, it finds the shifter manual and answers yes. It misses the SRAM chart on pull ratios and a bulletin that rules the combination out. Each document alone looks unrelated to the question.",
        "show": ["askers", "assistant", "answer"],
        "focus": ["askers"],
        "flows": [],
        "callout": {"node": "askers", "side": "right", "title": "Requirements", "lines": ["Connect facts across docs", "Include bulletins", "Cite every source", "Same app API"]}
      },
      {
        "kind": "what",
        "title": "GraphRAG",
        "caption": "GraphRAG combines a vector index with a graph of entities and relationships, built automatically from your documents by a foundation model and stored in Amazon Neptune Analytics. After vector search finds the first chunks, the knowledge base follows graph links to related chunks in other documents, so multi-step questions get the full context.",
        "show": ["docs", "builder", "kb", "neptune"],
        "focus": ["kb", "neptune"],
        "flows": ["ingest", "traverse"],
        "cards": [
          {"title": "Graph build", "text": "An FM extracts entities and links."},
          {"title": "Store", "text": "Neptune Analytics graph."},
          {"title": "Retrieval", "text": "Vector search, then traversal."},
          {"title": "Data source", "text": "Amazon S3 only."}
        ]
      },
      {
        "kind": "how",
        "title": "Build once, traverse on every question",
        "caption": "Documents in S3, split into folders of under 1,000 files, are ingested with a graph construction model that links chunks to entities like part models and drivetrain standards. Questions go through the same RetrieveAndGenerate call. Vector search finds the shifter manual; the graph leads from the derailleur model to the SRAM chart and the bulletin.",
        "show": "all",
        "focus": [],
        "flows": ["ingest", "ask", "traverse", "reply"],
        "notes": {"builder": "Entities: part models, standards, speeds, brands.", "kb": "Vector hits plus graph-linked chunks."}
      },
      {
        "kind": "action",
        "title": "The bulletin that changed the answer",
        "caption": "Asked again, the assistant answers: not compatible. Shimano and SRAM 12-speed use different cable pull ratios, and a service bulletin in the library confirms that mixing them causes poor shifting. It cites the chart, the manual and the bulletin. On 150 test questions, correct answers rose from 63% to 86%; on questions that need three or more documents, from 41% to 82%.",
        "show": "all",
        "focus": [],
        "flows": ["traverse", "reply"],
        "notes": {"neptune": "Path: derailleur model to pull ratio to bulletin.", "answer": "Not compatible, with three citations."},
        "callout": {"node": "docs", "side": "right", "title": "Correct answers", "lines": ["Vector RAG: 63%", "GraphRAG: 86%", "Multi-doc: 41% to 82%"]}
      },
      {
        "kind": "features",
        "title": "Limits to plan for",
        "caption": "GraphRAG reads only from S3, with up to 1,000 files per data source unless raised, so organize folders. You choose the graph construction model, but can't customize how the graph is built. Neptune Analytics graphs don't auto scale. With hierarchical chunking, GraphRAG returns child chunks only. Delete the graph after deleting the knowledge base, or it keeps costing money.",
        "show": "all",
        "focus": ["docs", "builder", "neptune"],
        "flows": ["ingest"],
        "cards": [
          {"title": "S3 only", "text": "Up to 1,000 files per data source."},
          {"title": "Fixed build", "text": "Choose the model, not the graph schema."},
          {"title": "No autoscaling", "text": "Size the graph for peak."},
          {"title": "Cleanup", "text": "Graph survives KB deletion."}
        ]
      },
      {
        "kind": "when",
        "title": "GraphRAG or another pattern",
        "caption": "Choose GraphRAG when answers connect entities across many documents: compatibility, dependencies, who-works-with-whom. Choose plain vector RAG when one passage usually answers the question; it's simpler and cheaper. Choose a structured knowledge base for numbers in tables. Combine patterns behind one assistant when users ask all three kinds.",
        "show": "all",
        "focus": ["kb"],
        "flows": [],
        "cards": [
          {"title": "GraphRAG", "text": "Multi-document, entity links."},
          {"title": "Vector RAG", "text": "One passage answers it."},
          {"title": "Structured", "text": "Calculations over tables."},
          {"title": "Combine", "text": "Route by question type."}
        ]
      },
      {
        "kind": "recap",
        "title": "GraphRAG in one picture",
        "caption": "Compatibility documents in S3 are ingested with a graph construction model into a Neptune Analytics graph. The fit assistant asks with the usual RetrieveAndGenerate call; the knowledge base runs vector search, follows graph links to related chunks in other documents, and the answer model gives a verdict with every source, now right 86% of the time.",
        "show": "all",
        "focus": [],
        "flows": ["ingest", "ask", "traverse", "reply"]
      }
    ],
    "cheat": [
      ["Multi-document links", "GraphRAG"],
      ["Graph store", "Neptune Analytics"],
      ["Retrieval", "vector search, then traverse"],
      ["Data source", "S3 only, 1,000 files"],
      ["Graph build", "FM chosen, not customizable"],
      ["Scaling", "no autoscaling"],
      ["Cleanup", "delete graph separately"]
    ],
    "links": [
      {"to": "rag", "kind": "vs", "why": "Plain vector RAG and where it falls short."},
      {"to": "embeddings", "kind": "needs", "why": "The vector search that starts every query."},
      {"to": "agents-tools", "kind": "next", "why": "Agents that combine several retrieval patterns."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-graphs.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html"
    ]
  }
]);
