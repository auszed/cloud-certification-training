addExplainers([
  {
    "id": "rag",
    "domain": 3,
    "skills": ["1.2.7", "2.1.5", "2.2.9", "3.1.8", "3.2.7", "3.2.8", "3.3.11"],
    "title": "RAG end to end",
    "subtitle": "How a knowledge base turns your files into grounded answers: parse, chunk, embed, retrieve, answer.",
    "minutes": 30,
    "sprite": "data",
    "intro": [
      "A foundation model (FM) knows only what was in its training data. It has never read your company's policies, and it cannot know about a change made this morning.",
      "Retrieval Augmented Generation (RAG) fixes this without retraining the model. Before the model answers, the application searches your documents and adds the most relevant passages to the prompt. Amazon Bedrock Knowledge Bases runs this whole pipeline as a managed service.",
      "Bedrock offers two kinds of knowledge base. In a customer-managed knowledge base you choose the parser, the chunking, the embedding model and the vector store, so every stage is visible: this essay builds one. A Bedrock Managed Knowledge Base runs those stages for you, with a built-in embedding model and reranker, hybrid retrieval, agentic retrieval and native connectors.",
      "This essay follows one small example: an online bike-parts shop with three policy files, `returns.pdf`, `warranty.pdf` and `shipping.pdf`. A customer asks: \"Can I return a used chain after 20 days?\" Scroll down and watch what happens to the files."
    ],
    "sections": [
      {
        "heading": "1. Ingest: from files to vectors",
        "widget": "rag-ingest",
        "steps": [
          {
            "title": "The FM has never seen your documents",
            "text": "The answer is in `returns.pdf`, in an S3 bucket the model has never read. On its own the model can only guess. A knowledge base connects the model to a data source. A customer-managed knowledge base reads from Amazon S3 or a custom source. A Bedrock Managed Knowledge Base also has native connectors for SharePoint, Confluence, Google Drive, OneDrive and a web crawler. Ingestion then prepares the files in four stages: parse, chunk, embed and store.",
            "state": {"view": "docs"}
          },
          {
            "title": "Parse: pull the text out",
            "text": "Each file is first parsed into text. The default parser is free but extracts text only: the table loses its rows and columns, and the picture is dropped. For tables, charts or images, choose Amazon Bedrock Data Automation (managed, no prompt, priced per page or image) or a foundation model as the parser (a prompt you can customize, priced per token). Try all three below. The parser you choose handles every PDF in the data source, even text-only ones.",
            "state": {"view": "parse", "parser": "default"}
          },
          {
            "title": "Chunk: fixed size with overlap",
            "text": "A whole file is too long and covers too many topics to match one question, so it is split into chunks. Fixed-size chunking takes a maximum number of tokens per chunk and an overlap percentage, and it keeps sentences whole. Overlap repeats the end of one chunk at the start of the next, so a fact on a boundary is not cut in half. Default chunking makes chunks of about 300 tokens. Move the sliders: small chunks match precisely but carry little context.",
            "state": {"view": "chunk", "strategy": "fixed", "size": 300, "overlap": 20}
          },
          {
            "title": "Hierarchical: search small, return big",
            "text": "Hierarchical chunking nests small child chunks inside larger parent chunks. You set the parent size, the child size and the overlap tokens. Search compares the question with the precise child chunks, then each matching child is replaced by its parent, so the FM gets the wider context. Several children can share one parent, so you can get back fewer results than you asked for.",
            "state": {"view": "chunk", "strategy": "hierarchical", "parent": 600, "child": 150}
          },
          {
            "title": "Semantic: cut where the topic changes",
            "text": "Semantic chunking compares the meaning of neighboring sentences and cuts where they differ most, so each chunk tends to hold one topic. A higher breakpoint percentile threshold gives fewer, larger chunks. You also set the maximum tokens and a buffer size: how many neighboring sentences are embedded together. It uses a foundation model, so it costs extra. The fourth option, no chunking, keeps each file as one chunk, and citations then show no page numbers.",
            "state": {"view": "chunk", "strategy": "semantic", "size": 300, "threshold": 85}
          },
          {
            "title": "Embed and store",
            "text": "An embedding model turns each chunk into a vector, a list of numbers where similar meanings get similar numbers. Amazon Titan Text Embeddings V2 outputs 1,024, 512 or 256 dimensions. Binary vectors use 1 bit per dimension instead of 32, so they cost less to store but are less precise. The vectors go into a vector store such as OpenSearch Serverless, Amazon Aurora or Amazon S3 Vectors, with each chunk's text and metadata. The map is a simplified 2D picture: chunks from the same file land close together.",
            "state": {"view": "embed", "dims": 1024, "vtype": "float"}
          },
          {
            "title": "Choose a vector store",
            "text": "The vector store decides cost, speed and which search features you get later. Amazon S3 Vectors charges per use with nothing to run, and fits large sets that are queried infrequently. OpenSearch Serverless has no cluster to manage, scales compute in OCUs, and keeps latency low at high query rates. Aurora PostgreSQL with pgvector keeps vectors next to the relational data your application already has. Hybrid search needs RDS, OpenSearch Serverless or MongoDB, and binary vectors need OpenSearch. Pick a need and watch the best fit change.",
            "state": {"view": "stores", "need": "cost"}
          }
        ]
      },
      {
        "heading": "2. Retrieve: find the right chunks",
        "widget": "rag-retrieve",
        "steps": [
          {
            "title": "Your question becomes a vector too",
            "text": "At query time the same embedding model turns the question into a vector, and the vector store returns the chunks closest to it. That is why documents and questions must use the same model. Click anywhere on the map to move the question, drag it with a mouse, or pick another sample question.",
            "state": {"view": "map", "q": 0, "k": 3}
          },
          {
            "title": "How many chunks come back",
            "text": "A knowledge base query returns up to five chunks by default. `numberOfResults` sets the maximum, and fewer can come back. Too few, and the fact you need may be missing: here Item condition, which says used parts cannot be returned, only arrives at rank 5. Too many, and the prompt fills with loosely related text that costs tokens.",
            "state": {"view": "map", "q": 0, "k": 5}
          },
          {
            "title": "Exact terms: hybrid search",
            "text": "Semantic search matches meaning, and a part number such as RX-200 carries little meaning. The general frame warranty (5 years) ranks first and the RX-200 chunk (lifetime) misses the top 2. Switch to hybrid search, which also searches the raw text: the exact term lifts RX-200 to rank 1. In a customer-managed knowledge base, hybrid search works on Amazon RDS, OpenSearch Serverless and MongoDB vector stores with a filterable text field, and other stores use semantic search. A Bedrock Managed Knowledge Base always uses hybrid search.",
            "state": {"view": "hybrid", "q": 1, "k": 2, "hybrid": false}
          },
          {
            "title": "Reranking: read the question and the chunk together",
            "text": "Vector search compares two vectors, so it cannot weigh the word that decides this answer: used. A reranker model reads the question with each candidate chunk, scores how relevant the chunk is, and reorders the list. Turn it on: Item condition climbs from rank 5 to rank 1. Amazon Bedrock offers Amazon Rerank 1.0 and Cohere Rerank 3.5. Reranking works on text only and has its own pricing.",
            "state": {"view": "rerank", "q": 0, "k": 3, "rerank": false}
          },
          {
            "title": "Metadata filters: search only the right files",
            "text": "Each file in S3 can carry attributes in a metadata file next to it, named after the file with `.metadata.json` added, such as `warranty.pdf.metadata.json` (up to 10 KB). Here every file has a `topic`. With five results, the RX-200 question also pulls Damaged in transit from returns.pdf. Filter on `topic = warranty` and only warranty chunks compete. Filters use operators such as `equals`, `in`, `greaterThan` and `lessThan`, combined with `andAll` and `orAll`. Implicit metadata filtering lets the knowledge base build the filter from the question itself.",
            "state": {"view": "filter", "q": 1, "k": 5, "filter": null}
          },
          {
            "title": "Query decomposition: one question, two searches",
            "text": "\"Can I return a used chain, and how long is the RX-200 frame warranty?\" asks two things. As one vector it lands between the topics, and its nearest chunks miss the warranty. Query decomposition breaks a complex question into sub-queries and runs each one against the knowledge base, so each part finds its own chunks. It is a `RetrieveAndGenerate` setting (`QUERY_DECOMPOSITION` in the orchestration configuration) and runs more queries per question. Turn it on.",
            "state": {"view": "decompose", "split": false}
          }
        ]
      },
      {
        "heading": "3. Answer: generate, cite, check, refresh",
        "widget": "rag-answer",
        "steps": [
          {
            "title": "Two APIs: Retrieve or RetrieveAndGenerate",
            "text": "`RetrieveAndGenerate` does everything in one call: search, prompt, FM and citations. It also returns a `sessionId` that keeps the context of a multi-turn conversation. `Retrieve` stops after the search and returns the chunks, so your code builds the prompt and calls whichever model it wants. Pick `Retrieve` when you need your own prompt logic or orchestration. A guardrail checks the input and the generated response, not the chunks that come back from the knowledge base.",
            "state": {"view": "apis", "api": "rag"}
          },
          {
            "title": "Build the prompt",
            "text": "`RetrieveAndGenerate` does the rest in one call. It places the retrieved chunks into a prompt template, where the `$search_results$` placeholder holds them, adds the question and sends the prompt to the FM you chose. Every chunk is paid as input tokens on every request: move the Chunks slider and watch the prompt grow.",
            "state": {"view": "prompt", "q": 0, "k": 3}
          },
          {
            "title": "The answer cites its sources",
            "text": "The FM answers from the chunks rather than from memory, and the response comes back with citations. Each citation links a part of the answer (`generatedResponsePart`) to the chunks it came from (`retrievedReferences`), including their location in S3. Users can check every claim against the source document.",
            "state": {"view": "answer", "q": 0}
          },
          {
            "title": "Block answers the sources do not support",
            "text": "Even with good chunks, an FM can add a claim that no source supports. A guardrail with a contextual grounding check scores each response for grounding (is it supported by the sources?) and relevance (does it answer the question?). You set a threshold from 0 to 0.99 for each score, and responses below it are blocked. Set it too high and good answers are blocked too: try 0.95.",
            "state": {"view": "ground", "q": 0, "madeUp": true, "threshold": 0.7}
          },
          {
            "title": "Documents change: sync the knowledge base",
            "text": "The shop now accepts unused chains for 60 days and updates `returns.pdf` in S3. The knowledge base still answers 30 days, because the vector store holds the old chunk. After you add, change or delete files, sync the data source with an ingestion job (`StartIngestionJob`). Sync is incremental: only new, changed or deleted files are processed. Press Sync now.",
            "state": {"view": "sync", "synced": false}
          }
        ]
      },
      {
        "heading": "4. Beyond documents: tables and graphs",
        "widget": "rag-beyond",
        "steps": [
          {
            "title": "Tables: ask in plain language, get SQL",
            "text": "Some answers live in tables, not PDFs: how many chains came back last month? A knowledge base connected to a structured data store turns the question into SQL, runs it through an Amazon Redshift query engine (Serverless or Provisioned) and answers from the rows. The tables can be in Redshift or in the AWS Glue Data Catalog, for example over S3, and nothing is converted to vectors. `Retrieve` and `RetrieveAndGenerate` work as before, and `GenerateQuery` returns only the SQL. Generated SQL can do anything the role allows, so give the engine a restricted role on read-only data.",
            "state": {"view": "sql", "q": 0}
          },
          {
            "title": "Graphs: follow the links between chunks",
            "text": "\"My RX-200 frame cracked. What do I need to file a claim?\" The claim steps never mention RX-200, so vector search misses them. GraphRAG stores a graph of entities and chunks in Amazon Neptune Analytics, built by a foundation model at ingestion. After the vector search it follows the links (RX-200, frame, claim) to related chunks and adds them to the context. It helps when an answer connects several documents. GraphRAG takes Amazon S3 as its only data source, up to 1,000 files per data source by default.",
            "state": {"view": "graph", "graph": false}
          }
        ]
      },
      {
        "heading": "5. Evaluate and operate",
        "widget": "rag-ops",
        "steps": [
          {
            "title": "Evaluate retrieval before release",
            "text": "Amazon Bedrock Evaluations scores a RAG system with an evaluator model, on a prompt dataset you provide. A retrieve-only job measures context relevance (are the retrieved texts relevant to the question?) and context coverage (do they cover the ground truth? This one needs ground truth in the dataset). Compare two knowledge base configurations. Config A misses Item condition and the RX-200 chunk, as in section 2. Config B adds hybrid search and a reranker. Switch to B.",
            "state": {"view": "evalr", "cfg": "a"}
          },
          {
            "title": "Evaluate the answers",
            "text": "A retrieve-and-generate job also scores the generated answers: correctness, completeness, helpfulness, logical coherence, faithfulness (no claims beyond the retrieved texts), citation precision and citation coverage. Harmfulness, stereotyping and refusal are responsible AI metrics, where lower is better. You can also bring the responses of a RAG system outside Bedrock, or define custom metrics. Set a release bar and see which configuration ships.",
            "state": {"view": "evalg", "cfg": "a", "bar": 0.8}
          },
          {
            "title": "Watch it in production",
            "text": "Bedrock publishes runtime metrics to CloudWatch in the `AWS/Bedrock` namespace: `Invocations`, `InvocationLatency`, `TimeToFirstToken`, `InputTokenCount`, `OutputTokenCount`, `InvocationThrottles` and `EstimatedTPMQuotaUsage`. Every chunk adds input tokens, so more chunks mean higher latency and a quota reached sooner. Throttled calls are not counted in `Invocations`, so alarm on `InvocationThrottles` itself. Model invocation logging keeps full prompts and responses in CloudWatch Logs or S3, and knowledge base logs track each file of an ingestion job. Raise the traffic.",
            "state": {"view": "runtime", "rpm": 60, "k": 3}
          },
          {
            "title": "What one question costs",
            "text": "Every question pays for its input tokens (instructions, chunks, question) and its output tokens. Embedding happens at sync and the vector store has its own pricing, so the prompt dominates per-question cost. Levers: fewer chunks, a reranker so fewer but better chunks reach the FM, a smaller model, intelligent prompt routing between models of one family, and prompt caching. Caching works on a static prompt prefix above the model's minimum size (512 to 4,096 tokens per checkpoint). The retrieved chunks change with every question, so put the static instructions first. Try the levers.",
            "state": {"view": "cost", "k": 3, "model": "large", "cache": false}
          }
        ]
      }
    ],
    "workflow": {
      "title": "RAG with Amazon Bedrock Knowledge Bases",
      "nodes": [
        {"id": "source", "label": "Data sources", "sub": "Amazon S3 or a custom source", "section": 1},
        {"id": "parse", "label": "Parse", "sub": "default, Data Automation or FM parser", "section": 1},
        {"id": "chunk", "label": "Chunk", "sub": "fixed, hierarchical, semantic, none", "section": 1},
        {"id": "embed", "label": "Embed", "sub": "Titan Text Embeddings V2", "section": 1},
        {"id": "store", "label": "Vector store", "sub": "S3 Vectors, OpenSearch Serverless, Aurora", "section": 1},
        {"id": "retrieve", "label": "Retrieve", "sub": "top-k, hybrid, rerank, filters, decomposition", "section": 2},
        {"id": "generate", "label": "Prompt + FM", "sub": "Retrieve or RetrieveAndGenerate", "section": 3},
        {"id": "ground", "label": "Grounding check", "sub": "Bedrock Guardrails", "section": 3},
        {"id": "answer", "label": "Answer with citations", "section": 3},
        {"id": "sync", "label": "Sync", "sub": "ingestion job after changes", "section": 3},
        {"id": "tables", "label": "Tables and graphs", "sub": "Redshift SQL, Neptune GraphRAG", "section": 4},
        {"id": "evaluate", "label": "Evaluate", "sub": "Bedrock Evaluations RAG jobs", "section": 5},
        {"id": "monitor", "label": "Monitor and cost", "sub": "CloudWatch, logs, tokens", "section": 5}
      ]
    },
    "services": [
      {"id": "bedrock-knowledge-bases", "role": "Runs the whole pipeline: connects the data source, ingests the files and serves `Retrieve` and `RetrieveAndGenerate`."},
      {"id": "kb-parsing", "role": "Turns each file into text. Data Automation or an FM parser keeps tables and images that the default parser drops."},
      {"id": "embeddings", "role": "Turns every chunk, and later every question, into a vector. The same model must embed both."},
      {"id": "s3-vectors", "role": "Stores the vectors at the lowest cost when queries are infrequent."},
      {"id": "opensearch-vector", "role": "Stores the vectors for high query rates, and supports hybrid search with a filterable text field."},
      {"id": "pgvector", "role": "Stores the vectors in Aurora or RDS PostgreSQL, next to the application's relational data."},
      {"id": "reranking", "role": "Rescores the retrieved chunks against the question so the best ones reach the prompt."},
      {"id": "bedrock-guardrails", "role": "Blocks answers whose grounding or relevance score is below your threshold."},
      {"id": "kb-sync", "role": "Refreshes the vector store after files are added, changed or deleted. Only those files are processed."},
      {"id": "bedrock-evaluations", "role": "Scores retrieval and answers on a test dataset before release, with an evaluator model."},
      {"id": "bedrock-cloudwatch-metrics", "role": "Tracks latency, tokens and throttles of the FM calls in production."},
      {"id": "model-invocation-logging", "role": "Keeps the full prompts, with their retrieved chunks, and the responses for debugging and audits."},
      {"id": "kb-structured-data", "role": "Answers questions about tables: turns them into SQL for an Amazon Redshift query engine."},
      {"id": "graphrag-neptune", "role": "Stores a graph of entities and chunks in Neptune Analytics, and follows its links to add related chunks."},
      {"id": "prompt-caching", "role": "Cuts input cost and latency for a long static prompt prefix that repeats on every question."},
      {"id": "intelligent-prompt-routing", "role": "Sends simple questions to a smaller model of the same family to lower cost."}
    ],
    "links": [
      {"to": "embeddings", "kind": "needs", "why": "Retrieval compares the question vector with the chunk vectors."},
      {"to": "fm-customization", "kind": "vs", "why": "RAG adds knowledge at query time. Fine-tuning changes the model weights."},
      {"to": "genai-scoring", "kind": "next", "why": "Score retrieval and answers before release."},
      {"to": "guardrails-action", "kind": "next", "why": "Block answers that are not grounded in the sources."},
      {"to": "genai-cost", "kind": "next", "why": "Every retrieved chunk is paid as input tokens."},
      {"to": "agents-tools", "kind": "next", "why": "An agent can use a knowledge base as one of its tools."}
    ],
    "metrics": [
      {"name": "Context relevance", "measures": "How relevant the retrieved texts are to the questions (`Builtin.ContextRelevance`).", "where": "Bedrock Evaluations, retrieve-only job", "watch": "Low: retrieval brings noise. Tune chunking, add hybrid search or a reranker."},
      {"name": "Context coverage", "measures": "How much of the ground truth the retrieved texts cover. Needs ground truth in the prompt dataset.", "where": "Bedrock Evaluations, retrieve-only job", "watch": "Low: facts are missing. Return more results or try hierarchical chunking."},
      {"name": "Correctness and completeness", "measures": "Whether the answer is accurate, and whether it resolves every part of the question.", "where": "Bedrock Evaluations, retrieve-and-generate job", "watch": "Correct but incomplete: the chunk with the missing part was not retrieved."},
      {"name": "Faithfulness", "measures": "How well answers avoid hallucination with respect to the retrieved texts.", "where": "Bedrock Evaluations, retrieve-and-generate job", "watch": "Low: the FM adds claims. Add a contextual grounding check and tighten the prompt."},
      {"name": "Citation precision and coverage", "measures": "Whether cited passages are cited correctly, and whether claims are missing citations.", "where": "Bedrock Evaluations, retrieve-and-generate job", "watch": "Low: users cannot check claims against the sources."},
      {"name": "Grounding and relevance scores", "measures": "A score per response, from 0 to 0.99, compared with your threshold.", "where": "Bedrock Guardrails, contextual grounding check", "watch": "Many blocked answers: the threshold is too high, or retrieval misses the facts."},
      {"name": "`InvocationLatency` and `TimeToFirstToken`", "measures": "Time to the last token, and to the first token of streaming calls, in milliseconds.", "where": "CloudWatch, Bedrock runtime metrics", "watch": "Rises with more and larger chunks in the prompt. Send fewer chunks."},
      {"name": "`InputTokenCount` and `OutputTokenCount`", "measures": "Tokens per call. Every retrieved chunk is paid as input tokens.", "where": "CloudWatch, Bedrock runtime metrics", "watch": "Input grows with the number of results times the chunk size: the main cost driver."},
      {"name": "`InvocationThrottles`", "measures": "Calls the service throttled. They are not counted in `Invocations` or the error metrics.", "where": "CloudWatch, Bedrock runtime metrics", "watch": "Rising: you hit a quota. Spread traffic or request a quota increase."},
      {"name": "`CacheReadInputTokenCount`", "measures": "Input tokens read from the prompt cache. They are charged at a reduced rate and do not count toward the TPM quota.", "where": "CloudWatch, Bedrock runtime metrics", "watch": "Near zero with caching on: the prefix changes between requests, or the cache expires before the next hit."},
      {"name": "Ingestion job status", "measures": "The status of each file during a sync, and the number of resources that failed.", "where": "Knowledge base logs to CloudWatch Logs, S3 or Data Firehose", "watch": "Failed files never reach the vector store, so their facts cannot be retrieved."}
    ],
    "examLens": [
      "Documents with tables, charts or images: choose Amazon Bedrock Data Automation or a foundation model as the parser. The default parser extracts text only.",
      "Precise matches but enough context for the answer: hierarchical chunking searches small child chunks and returns their parents.",
      "Topics change at unpredictable places: semantic chunking, at an extra FM cost. Uniform documents: fixed-size or default chunking (about 300 tokens).",
      "Embed documents and questions with the same embedding model. Vectors from different models cannot be compared, so switching models means embedding every chunk again.",
      "Lower vector storage cost: fewer dimensions (Titan Text Embeddings V2 offers 256 or 512) or binary vectors, which are less precise than float32.",
      "Filter results by document attributes: put a `fileName.extension.metadata.json` file next to each document in S3.",
      "Answers miss facts or carry noise: tune `numberOfResults`, the maximum number of chunks returned (up to 5 by default).",
      "Exact identifiers such as part numbers or error codes get lost in semantic search: use hybrid search, on Amazon RDS, OpenSearch Serverless or MongoDB with a filterable text field.",
      "The right chunks are retrieved but ranked too low: add a reranker model, Amazon Rerank 1.0 or Cohere Rerank 3.5.",
      "`RetrieveAndGenerate` retrieves, fills the prompt template and calls the FM in one request, and returns citations to the source chunks. `Retrieve` returns only the chunks, for your own prompt or orchestration.",
      "Made-up claims in RAG answers: attach a guardrail with a contextual grounding check. Responses whose grounding or relevance score is below your threshold (0 to 0.99) are blocked.",
      "Answers are stale after documents change: sync the data source with an ingestion job (`StartIngestionJob`). Sync is incremental, so it processes only added, changed or deleted files.",
      "RAG adds fresh or private knowledge without retraining. Fine-tuning changes how the model behaves and writes, not what it can look up.",
      "The least setup, with built-in embedding, reranking, hybrid retrieval and native connectors (SharePoint, Confluence, Google Drive, OneDrive, web crawler): a Bedrock Managed Knowledge Base. Your own parser, chunking and vector store: a customer-managed knowledge base.",
      "Lowest-cost vector store for large, rarely queried sets: Amazon S3 Vectors (float32 only, no hybrid search). High query rates or binary vectors: OpenSearch Serverless. Vectors next to relational data: Aurora PostgreSQL with pgvector.",
      "Restrict retrieval by attribute (department, year, document type): a metadata filter with `equals`, `in`, `greaterThan` and similar operators. Implicit metadata filtering builds the filter from the question.",
      "Questions that combine several sub-questions: query decomposition, a `RetrieveAndGenerate` orchestration setting that runs one search per sub-query.",
      "Multi-turn chat over a knowledge base: pass the `sessionId` from the previous `RetrieveAndGenerate` response.",
      "Plain-language questions over tables in a data warehouse: a knowledge base on a structured data store, with Amazon Redshift as the query engine. `GenerateQuery` returns only the SQL.",
      "Answers that connect facts across several documents: GraphRAG with Amazon Neptune Analytics. It supports Amazon S3 data sources only.",
      "Compare knowledge base setups before release: Bedrock Evaluations RAG jobs. Retrieve-only: context relevance and context coverage (needs ground truth). Retrieve-and-generate: correctness, completeness, faithfulness, citation precision and coverage, plus responsible AI metrics.",
      "Throttled requests are not counted in `Invocations`: alarm on `InvocationThrottles` in the `AWS/Bedrock` namespace, and watch `InputTokenCount`, which grows with every retrieved chunk.",
      "Lower the cost per question: send fewer chunks, rerank so fewer but better chunks reach the FM, pick a smaller model or intelligent prompt routing, and cache a long static prompt prefix."
    ],
    "library": ["bedrock-knowledge-bases", "kb-parsing", "chunking", "embeddings", "s3-vectors", "opensearch-vector", "pgvector", "hybrid-search", "reranking", "bedrock-guardrails", "kb-sync",
      "kb-structured-data", "graphrag-neptune", "bedrock-evaluations", "bedrock-cloudwatch-metrics", "model-invocation-logging", "prompt-caching", "intelligent-prompt-routing"],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-data.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-advanced-parsing.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-build-managed.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/s3-data-source-connector.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-structured.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-prereq-structured.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-graphs.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-bases-logging.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html"
    ]
  }
]);
