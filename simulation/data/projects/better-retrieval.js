addProjects([
  {
    "id": "better-retrieval",
    "tag": "GENAI 06",
    "track": "GENAI",
    "domain": 3,
    "skills": ["3.1.8", "2.2.9", "3.2.8"],
    "area": "Retrieval tuning",
    "title": "Better retrieval",
    "subtitle": "The workshop assistant finds the right manual page only 71% of the time. Measure retrieval on real questions, then add hybrid search for part numbers, a reranker, metadata filters and query decomposition, one change at a time.",
    "level": "Advanced",
    "minutes": 13,
    "chips": [
      {"label": "Service model", "value": "Managed RAG queries"},
      {"label": "Scaling", "value": "Per query"},
      {"label": "You pay for", "value": "Search, rerank, tokens"},
      {"label": "You manage", "value": "Retrieval settings, tests"}
    ],
    "zones": [
      {"id": "retrieval", "label": "RETRIEVAL", "from": [5.8, -1.7], "to": [11.7, 0.7], "tone": "d1", "labelAt": 0.5}
    ],
    "nodes": [
      {"id": "mechanics", "label": "Mechanics", "sub": "12 workshops", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "Mechanics ask the workshop assistant about fitting and servicing parts, often typing exact part numbers such as RD-M8100-SGS, or comparing two parts. Wrong manual pages lead to wrong torque values and returned bikes.",
        "steps": [
          "Questions in English and German",
          "Many include exact part numbers",
          "Some compare two parts in one question"
        ]},
      {"id": "tests", "label": "Retrieval test set", "sub": "300 questions", "shape": "stack", "tone": "muted", "at": [3.5, -0.5], "icon": "s3-bucket",
        "info": "Before changing anything, the team writes down 300 real questions with the manual page that answers each one. Every change is measured by hit rate: how often the right page is among the five chunks passed to the model.",
        "steps": [
          "300 questions from real chats, 40% containing part numbers",
          "Expected manual and page for each",
          "Metric: hit@5, plus answer correctness on a sample",
          "One change at a time, measured on the same set"
        ]},
      {"id": "api", "label": "Assistant API", "sub": "Lambda", "shape": "cube", "tone": "d3", "at": [3.5, 3], "service": "lambda", "icon": "lambda",
        "info": "The assistant's Lambda function builds the retrieval configuration for each question: search type, number of results, reranking and a metadata filter from the part the mechanic scanned.",
        "steps": [
          "Scanned part gives brand and part category for the filter",
          "Compare questions turn on query decomposition"
        ]},
      {"id": "kb", "label": "Knowledge base", "sub": "workshop manuals", "shape": "cube", "tone": "accent", "at": [7, 3], "service": "bedrock-knowledge-bases", "icon": "bedrock",
        "here": "A customer-managed knowledge base, so every retrieval setting can be tuned per query. It searches, reranks, filters and passes the best five chunks to the answer model.",
        "steps": [
          "Retrieve 30 candidates with hybrid search",
          "Rerank to the best 5",
          "Filter by brand and part category",
          "Query decomposition for multi-part questions in RetrieveAndGenerate"
        ],
        "code": {"title": "retrieval settings for one question", "src": "import boto3\n\nrt = boto3.client(\"bedrock-agent-runtime\")\nresp = rt.retrieve(\n    knowledgeBaseId=MANUALS_KB_ID,\n    retrievalQuery={\"text\": \"Cable fixing bolt torque RD-M8100-SGS?\"},\n    retrievalConfiguration={\"vectorSearchConfiguration\": {\n        \"numberOfResults\": 30,\n        \"overrideSearchType\": \"HYBRID\",\n        \"filter\": {\"andAll\": [\n            {\"equals\": {\"key\": \"brand\", \"value\": \"Shimano\"}},\n            {\"in\": {\"key\": \"part_category\",\n                    \"value\": [\"rear-derailleur\", \"shifter\"]}}]},\n        \"rerankingConfiguration\": {\n            \"type\": \"BEDROCK_RERANKING_MODEL\",\n            \"bedrockRerankingConfiguration\": {\n                \"numberOfRerankedResults\": 5,\n                \"modelConfiguration\": {\"modelArn\": RERANK_MODEL_ARN}}}}},\n)"}},
      {"id": "store", "label": "OpenSearch Serverless", "sub": "vectors + text", "shape": "disc", "tone": "d1", "at": [7, -0.5], "service": "hybrid-search", "icon": "opensearch",
        "here": "Semantic search alone treats RD-M8100-SGS and RD-M6100-SGS as nearly the same thing. Hybrid search also matches the raw text, so exact part numbers win. It works here because the store is OpenSearch Serverless with a filterable text field.",
        "steps": [
          "`overrideSearchType`: HYBRID or SEMANTIC",
          "Hybrid supported on OpenSearch Serverless, Amazon RDS and MongoDB with a text field",
          "Other stores fall back to semantic search",
          "Managed knowledge bases always use hybrid search"
        ],
        "fit": ["Queries with exact codes, names or rare terms that embeddings blur"],
        "instead": ["Purely conversational questions: semantic search is enough"]},
      {"id": "rerank", "label": "Reranker", "sub": "Cohere Rerank 3.5", "shape": "cube", "tone": "d3", "at": [10.5, -0.5], "service": "reranking", "icon": "bedrock",
        "here": "A reranker model reads the question with each of the 30 candidates and scores how relevant each one really is. Only the top 5 reach the prompt: more relevant context and fewer tokens.",
        "steps": [
          "Wide recall first (30), precise rerank second (5)",
          "Up to 100 reranked results per query",
          "Models: Amazon Rerank 1.0, Cohere Rerank 3.5",
          "Adds a little latency and a per-query charge"
        ],
        "options": {"title": "Retrieval levers", "items": [
          ["Hybrid search", "Exact terms plus meaning."],
          ["Reranking", "Reorders candidates by true relevance."],
          ["Metadata filters", "Only the right brand, year, language."],
          ["Query decomposition", "Splits multi-part questions."]
        ]}},
      {"id": "fm", "label": "Answer model", "sub": "cites the page", "shape": "cube", "tone": "d3", "at": [10.5, 3], "icon": "bedrock",
        "info": "The answer model receives the five reranked chunks and writes the answer with a citation to manual and page. Better retrieval improves answers without touching the model or the prompt.",
        "steps": [
          "Five chunks instead of ten: fewer input tokens",
          "Citation lets the mechanic check the page"
        ]}
    ],
    "flows": [
      {"id": "ask", "kind": "request", "path": ["mechanics", "api", "kb"]},
      {"id": "search", "kind": "retrieval", "path": ["kb", "store", "rerank"]},
      {"id": "answer", "kind": "response", "path": ["kb", "fm"]},
      {"id": "measure", "kind": "logs", "path": ["tests", "api"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "The right page, 71% of the time",
        "caption": "After the ingestion fix, answers read tables correctly, but the assistant still often looks at the wrong page. Questions with exact part numbers return a similar part's manual, top results include other brands, and questions comparing two parts get half an answer. The team wants a measured improvement, not guesswork.",
        "show": ["mechanics", "api", "kb", "fm"],
        "focus": ["kb"],
        "flows": ["ask", "answer"],
        "callout": {"node": "mechanics", "side": "right", "title": "Problems", "lines": ["Part numbers missed", "Other brands in results", "Comparisons half answered"]}
      },
      {
        "kind": "what",
        "title": "Retrieval strategies",
        "caption": "Retrieval decides which chunks the model sees. Hybrid search combines vector similarity with text matching. A reranker model rescores candidates against the question. Metadata filters restrict results to matching attributes, set manually or generated from the question by implicit filtering. Query decomposition splits complex questions into sub-queries.",
        "show": "all",
        "focus": ["store", "rerank", "kb"],
        "flows": ["search"],
        "cards": [
          {"title": "Hybrid", "text": "Vectors plus raw text."},
          {"title": "Rerank", "text": "Relevance model reorders results."},
          {"title": "Filters", "text": "Manual or implicit, by metadata."},
          {"title": "Decomposition", "text": "Sub-queries for complex questions."}
        ]
      },
      {
        "kind": "how",
        "title": "Measure, change one thing, measure",
        "caption": "300 real questions with known answer pages form the test set. The Lambda function now retrieves 30 candidates with hybrid search, filtered by the scanned part's brand and category, reranks them with Cohere Rerank 3.5 and passes the best 5 to the answer model. Compare questions use query decomposition in RetrieveAndGenerate.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "search", "answer", "measure"],
        "notes": {"store": "HYBRID search: exact part numbers now match.", "rerank": "30 candidates in, best 5 out."}
      },
      {
        "kind": "action",
        "title": "Each change on the same 300 questions",
        "caption": "Semantic search alone: 71% hit@5. Hybrid search: 80%, mostly from part-number questions. Retrieving 30 and reranking to 5: 88%. Brand and category filters: 92%. Query decomposition raised correct answers on compare questions from 52% to 84%. The team also tried Cohere Embed Multilingual instead of Titan V2; hit@5 didn't improve on this set, so they kept Titan and avoided a full re-embed.",
        "show": "all",
        "focus": [],
        "flows": ["search", "measure"],
        "notes": {"tests": "71% to 80% to 88% to 92% hit@5.", "kb": "Compare questions: 52% to 84% with decomposition."},
        "callout": {"node": "tests", "side": "left", "title": "hit@5", "lines": ["Semantic: 71%", "+ hybrid: 80%", "+ rerank: 88%", "+ filters: 92%"]}
      },
      {
        "kind": "features",
        "title": "Tuning the pipeline",
        "caption": "Measure retrieval separately from generation, with a fixed test set. Retrieve wide, then rerank narrow. Filter on metadata you trust; implicit filtering derives filters from the question but needs a supported model. Remember hierarchical chunking can return fewer results than requested. The embedding model is a retrieval component too, but changing it means re-embedding everything, so test it on your own questions first.",
        "show": "all",
        "focus": ["tests", "rerank", "kb"],
        "flows": ["search", "measure"],
        "cards": [
          {"title": "Test set", "text": "Real questions with known answer pages."},
          {"title": "Wide then narrow", "text": "Retrieve 30, rerank to 5."},
          {"title": "Filters", "text": "Manual from context, or implicit."},
          {"title": "Embedding model", "text": "Test first; switching means re-embedding."}
        ]
      },
      {
        "kind": "when",
        "title": "Which lever for which symptom",
        "caption": "Exact codes or names missed: hybrid search. Right chunks found but ranked too low: reranking. Results from the wrong product, year or language: metadata filters. Multi-part or comparison questions: query decomposition. Answers wrong even with the right chunks: fix the prompt or the model, not retrieval.",
        "show": "all",
        "focus": ["store", "rerank", "kb"],
        "flows": [],
        "cards": [
          {"title": "Codes missed", "text": "Hybrid search."},
          {"title": "Ranked too low", "text": "Reranker."},
          {"title": "Wrong product", "text": "Metadata filters."},
          {"title": "Multi-part", "text": "Query decomposition."}
        ]
      },
      {
        "kind": "recap",
        "title": "Retrieval in one picture",
        "caption": "Mechanics' questions reach the knowledge base through the assistant API with a brand filter from the scanned part. Hybrid search in OpenSearch Serverless returns 30 candidates, Cohere Rerank 3.5 keeps the best 5, and the answer model cites the page. Measured on 300 real questions, the right page is now found 92% of the time instead of 71%.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "search", "answer", "measure"]
      }
    ],
    "cheat": [
      ["Exact terms", "overrideSearchType HYBRID"],
      ["Hybrid stores", "OpenSearch Serverless, RDS, MongoDB"],
      ["Better order", "reranker, top N of many"],
      ["Rerank models", "Amazon Rerank 1.0, Cohere 3.5"],
      ["Right product", "metadata filter / implicit"],
      ["Multi-part", "query decomposition"],
      ["Measure", "hit@k on a fixed test set"]
    ],
    "links": [
      {"to": "rag", "kind": "needs", "why": "Where retrieval sits in the RAG flow."},
      {"to": "embeddings", "kind": "vs", "why": "What semantic search can and can't match."},
      {"to": "genai-scoring", "kind": "next", "why": "Scoring retrieval and answers automatically."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-supported.html",
      "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_KnowledgeBaseVectorSearchConfiguration.html",
      "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_VectorSearchBedrockRerankingConfiguration.html",
      "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_ImplicitFilterConfiguration.html"
    ]
  }
]);
