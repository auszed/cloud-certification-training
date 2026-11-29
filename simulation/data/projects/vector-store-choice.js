addProjects([
  {
    "id": "vector-store-choice",
    "tag": "GENAI 05",
    "track": "GENAI",
    "domain": 1,
    "skills": ["1.1.7", "4.2.10"],
    "area": "Vector databases",
    "title": "Choosing a vector store",
    "subtitle": "Three AI features, three very different vector workloads: rarely queried support documents in S3 Vectors, a fast catalog search in OpenSearch Serverless, and similar-case lookups next to order data in Aurora PostgreSQL with pgvector, with embedding and storage costs watched for all of them.",
    "level": "Intermediate",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Managed vector storage"},
      {"label": "Scaling", "value": "Per store's own model"},
      {"label": "You pay for", "value": "Storage, queries, OCUs"},
      {"label": "You manage", "value": "Dimensions, capacity, indexes"}
    ],
    "zones": [
      {"id": "stores", "label": "VECTOR STORES", "from": [5.8, -3.1], "to": [8.2, 6.2], "tone": "d1", "labelAt": 0.6}
    ],
    "nodes": [
      {"id": "content", "label": "Content", "sub": "docs, catalog, cases", "shape": "stack", "tone": "muted", "at": [0, 3], "icon": "s3-bucket",
        "info": "Three features need semantic search: the support assistant over 42,000 policy and manual chunks, the website's catalog search over 1.2 million products, and an agent tool that finds similar past cases for an order. Each has different size, speed and data needs.",
        "steps": [
          "Support docs: 42,000 chunks, about 2,000 queries a day",
          "Catalog: 1.2 million products, 80 queries a second at peak, p95 under 80 ms",
          "Past cases: 300,000 rows that must be joined with order tables"
        ]},
      {"id": "embed", "label": "Embeddings", "sub": "Titan V2, 512 dims", "shape": "cube", "tone": "d3", "at": [3.5, 3], "service": "embeddings", "icon": "bedrock",
        "here": "One embedding model for all three, so vectors are comparable and pipelines are shared. Titan Text Embeddings V2 can output 1,024, 512 or 256 dimensions; 512 halves storage and memory against 1,024 with almost no loss in recall on the shop's test questions.",
        "steps": [
          "`dimensions`: 1024 (default), 512 or 256",
          "`embeddingTypes`: float, binary or both",
          "Recall@5 on 300 test questions: 0.94 at 1,024, 0.93 at 512",
          "Only new or changed items are re-embedded"
        ],
        "code": {"title": "a 512-dimension embedding", "src": "import json, boto3\n\nrt = boto3.client(\"bedrock-runtime\")\nresp = rt.invoke_model(\n    modelId=\"amazon.titan-embed-text-v2:0\",\n    body=json.dumps({\"inputText\": text, \"dimensions\": 512,\n                     \"normalize\": True}))\nvector = json.loads(resp[\"body\"].read())[\"embedding\"]"}},
      {"id": "s3v", "label": "S3 Vectors", "sub": "support docs", "shape": "disc", "tone": "d1", "at": [7, -2], "service": "s3-vectors", "icon": "s3",
        "here": "The support assistant's knowledge base uses an S3 vector index. The data is modest and queried a few thousand times a day, so pay-per-use storage with sub-second queries beats keeping a cluster warm. There is no capacity to manage.",
        "steps": [
          "Vector bucket with one index, 512 dimensions",
          "Up to 2 billion vectors per index, 1 to 4,096 dimensions",
          "Metadata filters; full-text and hybrid queries are available too",
          "Hierarchical chunking is not recommended on this store"
        ],
        "code": {"title": "query with a metadata filter", "src": "import boto3\n\ns3v = boto3.client(\"s3vectors\")\nresp = s3v.query_vectors(\n    vectorBucketName=\"shop-support-vectors\",\n    indexName=\"policies\",\n    queryVector={\"float32\": vector},\n    topK=5,\n    filter={\"language\": \"de\"},\n    returnMetadata=True,\n)"},
        "fit": ["Large or rarely queried vector sets where cost matters more than single-digit milliseconds"],
        "instead": ["High query rates with consistently low latency, facets or aggregations: OpenSearch"]},
      {"id": "oss", "label": "OpenSearch Serverless", "sub": "catalog search", "shape": "disc", "tone": "d1", "at": [7, 1.5], "service": "opensearch-vector", "icon": "opensearch",
        "here": "Catalog search needs low latency at high traffic, keyword plus vector matching, filters on price and size, and facet counts. A vector search collection in OpenSearch Serverless provides all of this and scales its compute in OCUs within limits the team sets.",
        "steps": [
          "Minimum search OCUs avoid cold-start delays",
          "Maximum OCUs cap the spend",
          "Indexing and search capacity scale separately",
          "Hybrid queries plus facets on brand, price and size"
        ],
        "options": {"title": "Capacity levers", "items": [
          ["Minimum OCUs", "Always provisioned; no cold start."],
          ["Maximum OCUs", "Budget ceiling for scaling."],
          ["Fewer dimensions", "Less memory per vector."],
          ["Managed domain", "Choose instances yourself for steady load."]
        ]}},
      {"id": "aurora", "label": "Aurora PostgreSQL", "sub": "pgvector, HNSW", "shape": "disc", "tone": "d1", "at": [7, 5], "service": "pgvector", "icon": "aurora",
        "here": "Past cases already live in Aurora PostgreSQL next to orders and customers. Adding a vector column with the pgvector extension lets one SQL query find similar cases and join them with order data, with no second database to keep in sync.",
        "steps": [
          "pgvector 0.5.0 or later for HNSW indexes",
          "HNSW index for fast approximate search",
          "One query: nearest cases joined with the order's parts",
          "As a knowledge base store it needs the RDS Data API and a Secrets Manager secret"
        ],
        "code": {"title": "similar cases for an order", "src": "CREATE EXTENSION IF NOT EXISTS vector;\nALTER TABLE support_cases ADD COLUMN embedding vector(512);\nCREATE INDEX ON support_cases USING hnsw (embedding vector_cosine_ops);\n\nSELECT c.case_id, c.resolution, o.order_id\nFROM support_cases c JOIN orders o ON o.order_id = c.order_id\nWHERE o.part_family = 'carbon-seatpost'\nORDER BY c.embedding <=> :query_vector\nLIMIT 5;"}},
      {"id": "apps", "label": "Three features", "sub": "assistant, search, agent", "shape": "users", "tone": "d4", "at": [10.5, 1.5],
        "info": "Each feature queries its own store: the support assistant through its knowledge base, the website through the OpenSearch query API, and the agent tool through SQL.",
        "steps": [
          "Assistant: knowledge base Retrieve on S3 Vectors",
          "Website: hybrid query with facets on OpenSearch",
          "Agent tool: SQL with a vector ORDER BY on Aurora"
        ]},
      {"id": "cost", "label": "Cost watch", "sub": "tags + metrics", "shape": "disc", "tone": "d2", "at": [3.5, -1.5], "icon": "cost-explorer",
        "info": "AI costs hide in three places: embedding tokens, vector storage and query capacity. Each store is tagged by feature, Cost Explorer splits the bill, and CloudWatch tracks embedding token counts and OCU usage, so a runaway re-index or an oversized minimum shows up within days.",
        "steps": [
          "Embedding tokens: Bedrock InputTokenCount for the Titan model",
          "OpenSearch Serverless OCU hours for indexing and search",
          "S3 Vectors storage and query charges per feature tag",
          "Full re-embeds only after a model or dimension change"
        ]}
    ],
    "flows": [
      {"id": "vectorize", "kind": "ingest", "path": ["content", "embed"]},
      {"id": "to-s3v", "kind": "ingest", "path": ["embed", "s3v"]},
      {"id": "to-oss", "kind": "ingest", "path": ["embed", "oss"]},
      {"id": "to-aurora", "kind": "ingest", "path": ["embed", "aurora"]},
      {"id": "q-s3v", "kind": "retrieval", "path": ["apps", "s3v"]},
      {"id": "q-oss", "kind": "retrieval", "path": ["apps", "oss"]},
      {"id": "q-aurora", "kind": "retrieval", "path": ["apps", "aurora"]},
      {"id": "meter", "kind": "logs", "path": ["s3v", "cost"]},
      {"id": "meter2", "kind": "logs", "path": ["oss", "cost"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "One vector database for everything?",
        "caption": "The shop is adding three AI features that all need vector search. An architect proposes one large OpenSearch domain for all of them. But the support assistant is queried a few thousand times a day, the website search must answer 80 queries a second in under 80 ms, and the agent's similar-case lookup must be joined with order tables. Finance also wants to see what AI storage and embeddings cost.",
        "show": ["content", "apps"],
        "focus": ["content"],
        "flows": [],
        "callout": {"node": "content", "side": "right", "title": "Requirements", "lines": ["Fit each workload", "Low latency where needed", "Join with order data", "Visible AI costs"]}
      },
      {
        "kind": "what",
        "title": "Vector stores on AWS",
        "caption": "A vector store keeps embeddings and finds the nearest ones to a query vector. S3 Vectors is pay-per-use storage with sub-second queries. OpenSearch adds k-NN search to full-text search, filters and aggregations, as managed domains or serverless collections. pgvector adds vector columns and indexes to PostgreSQL on RDS and Aurora. All three can back a Bedrock knowledge base.",
        "show": ["embed", "s3v", "oss", "aurora"],
        "focus": ["s3v", "oss", "aurora"],
        "flows": ["to-s3v", "to-oss", "to-aurora"],
        "cards": [
          {"title": "S3 Vectors", "text": "Cheapest at scale; sub-second; no capacity."},
          {"title": "OpenSearch", "text": "Fast, hybrid, facets; OCUs or instances."},
          {"title": "pgvector", "text": "Vectors next to relational data, in SQL."},
          {"title": "Knowledge bases", "text": "Can use any of the three as the store."}
        ]
      },
      {
        "kind": "how",
        "title": "One embedding model, three stores",
        "caption": "Titan Text Embeddings V2 at 512 dimensions turns all content into vectors. Support chunks go to an S3 vector index behind the knowledge base. Products go to an OpenSearch Serverless vector collection with minimum and maximum OCUs set. Past cases get a pgvector column with an HNSW index in the existing Aurora database. Tags and metrics track each store's cost.",
        "show": "all",
        "focus": [],
        "flows": ["vectorize", "to-s3v", "to-oss", "to-aurora", "q-s3v", "q-oss", "q-aurora", "meter", "meter2"],
        "notes": {"oss": "Min OCUs avoid cold starts; max OCUs cap the bill.", "aurora": "HNSW index; one SQL query joins cases and orders."}
      },
      {
        "kind": "action",
        "title": "The cost review after one month",
        "caption": "Cost Explorer shows the catalog collection is the biggest item, as expected. Dropping from 1,024 to 512 dimensions cut vector storage and OpenSearch memory by about half, and recall@5 moved only from 0.94 to 0.93. A bug that re-embedded the whole catalog nightly showed up as a spike in embedding tokens and was fixed to embed only changed products. S3 Vectors for the support docs costs a few dollars a month.",
        "show": "all",
        "focus": [],
        "flows": ["meter", "meter2"],
        "notes": {"embed": "Nightly full re-embed bug: tokens 40x normal, fixed to changed items only.", "s3v": "Support docs: a few dollars a month."},
        "callout": {"node": "cost", "side": "left", "title": "Month one", "lines": ["512 dims: half the storage", "Recall@5: 0.94 to 0.93", "Re-embed bug caught"]}
      },
      {
        "kind": "features",
        "title": "Sizing and cost levers",
        "caption": "Fewer dimensions mean less storage, memory and query cost; measure recall before and after. Embedding is paid per token, so re-embed only what changed. OpenSearch Serverless bills OCU hours: the minimum is what you pay when idle, the maximum is your ceiling. S3 Vectors bills storage and queries, which suits large, quiet data. pgvector reuses a database you already pay for.",
        "show": "all",
        "focus": ["embed", "oss", "cost"],
        "flows": ["to-oss", "meter2"],
        "cards": [
          {"title": "Dimensions", "text": "1,024, 512 or 256; test recall."},
          {"title": "Embedding cost", "text": "Per token; incremental only."},
          {"title": "OCUs", "text": "Min = idle cost, max = ceiling."},
          {"title": "Tags", "text": "Cost per feature in Cost Explorer."}
        ]
      },
      {
        "kind": "when",
        "title": "Which store for which workload",
        "caption": "Choose S3 Vectors for large or infrequently queried vectors where cost matters most and sub-second is fast enough. Choose OpenSearch for high query rates, consistently low latency, hybrid search and facets. Choose pgvector when vectors belong next to relational data you already query with SQL. Choose Neptune Analytics when relationships between entities matter, as in GraphRAG.",
        "show": "all",
        "focus": ["s3v", "oss", "aurora"],
        "flows": [],
        "cards": [
          {"title": "S3 Vectors", "text": "Big, quiet, cost-first."},
          {"title": "OpenSearch", "text": "Busy, fast, hybrid, facets."},
          {"title": "pgvector", "text": "Joins with relational data."},
          {"title": "Neptune Analytics", "text": "Graph relationships (GraphRAG)."}
        ]
      },
      {
        "kind": "recap",
        "title": "Vector stores in one picture",
        "caption": "One Titan embedding model at 512 dimensions feeds three stores, each chosen for its workload: S3 Vectors for the quiet support knowledge base, OpenSearch Serverless for fast catalog search, and pgvector in Aurora for case lookups joined with orders. Tags and metrics keep embedding, storage and capacity costs visible.",
        "show": "all",
        "focus": [],
        "flows": ["vectorize", "to-s3v", "to-oss", "to-aurora", "q-s3v", "q-oss", "q-aurora", "meter", "meter2"]
      }
    ],
    "cheat": [
      ["Cheap, quiet, huge", "S3 Vectors"],
      ["Fast + hybrid + facets", "OpenSearch"],
      ["Join with tables", "pgvector on Aurora/RDS"],
      ["Relationships", "Neptune Analytics GraphRAG"],
      ["Less storage", "512 or 256 dimensions"],
      ["Serverless cost", "min OCUs idle, max OCUs cap"],
      ["Embedding cost", "re-embed changes only"]
    ],
    "links": [
      {"to": "embeddings", "kind": "needs", "why": "What the stored vectors represent."},
      {"to": "rag", "kind": "next", "why": "How a knowledge base queries the store."},
      {"to": "genai-cost", "kind": "vs", "why": "Token costs beside storage costs."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html",
      "https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-limitations.html",
      "https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-query.html",
      "https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-vector-search.html",
      "https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-scaling.html",
      "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.VectorDB.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-titan-embed-text.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html"
    ]
  }
]);
