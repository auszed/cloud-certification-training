addExplainers([
  {
    "id": "embeddings",
    "domain": 1,
    "skills": ["1.2.5", "1.1.7"],
    "title": "Embeddings: meaning as points",
    "subtitle": "How embedding models turn text, images, video and audio into vectors, how to size them, and where to store them.",
    "minutes": 13,
    "sprite": "data",
    "intro": [
      "A customer types \"chain for 11-speed?\" into the bike-parts shop's search box. No product is called that, and keyword search finds nothing useful. Semantic search does: it compares meanings, not words.",
      "An embedding model turns each piece of content into a vector, a list of numbers, so that similar meanings land close together. Search becomes geometry: embed the question, then find the nearest vectors. RAG, recommendations and clustering all build on this.",
      "Three choices follow. Pick the embedding model by modality, pick the number of dimensions by trading accuracy against storage, and pick a vector store by scale, query rate and what the vectors must sit next to."
    ],
    "sections": [
      {
        "heading": "1. Meaning as points",
        "widget": "embed-space",
        "steps": [
          {
            "title": "Nearest neighbors",
            "text": "Every catalog item was embedded once, and the question is embedded at search time with the same model. The three nearest items are chain products, although none contains the words \"for 11-speed\". Chains, tires and brakes form their own clusters. Raise k to return more neighbors.",
            "state": {"view": "space", "k": 3, "metric": "cosine"}
          },
          {
            "title": "Cosine or Euclidean",
            "text": "Cosine distance compares the direction of two vectors. Euclidean distance measures the straight line between them. For normalized vectors (Titan Text Embeddings V2 can normalize its output), both rank results the same way. The distance metric is fixed when you create a vector index: in S3 Vectors you choose `Cosine` or `Euclidean`, and you cannot change it later.",
            "state": {"view": "space", "k": 3, "metric": "euclid"}
          }
        ]
      },
      {
        "heading": "2. Choosing an embedding model",
        "widget": "embed-space",
        "steps": [
          {
            "title": "Text only",
            "text": "For product descriptions and support articles, Titan Text Embeddings V2 takes up to 8,192 tokens and returns 1,024, 512 or 256 dimensions. Embed documents and queries with the same model. Vectors from different models live in different spaces, so switching models means re-embedding the whole corpus.",
            "state": {"view": "models", "model": "titan"}
          },
          {
            "title": "Images and beyond",
            "text": "To find product photos from a text question, the model must put text and images in one space: Titan Multimodal Embeddings G1 does. Amazon Nova Multimodal Embeddings also adds documents, video and audio, so \"how to fit a quick link\" can find the right moment in a repair video. Pick the model by the modalities you need to search across.",
            "state": {"view": "models", "model": "nova"}
          }
        ]
      },
      {
        "heading": "3. Dimensions and storage",
        "widget": "embed-space",
        "steps": [
          {
            "title": "Fewer dimensions, smaller index",
            "text": "Twenty million chunks at 1,024 float32 dimensions take about 82 GB before index overhead. At 256 dimensions they take about 20 GB, and search gets faster. You lose some retrieval accuracy, so measure recall on your own queries before you shrink. Binary embeddings (Titan Text V2 can return them) use one bit per dimension.",
            "state": {"view": "dims", "dims": 1024, "bin": false}
          }
        ]
      },
      {
        "heading": "4. Choosing a vector store",
        "widget": "embed-space",
        "steps": [
          {
            "title": "Big and rarely queried",
            "text": "Half a billion vectors of archived manuals, searched a few times a second: Amazon S3 Vectors is pay per use, holds up to 2 billion vectors per index, and needs no cluster. Queries are sub-second when infrequent.",
            "state": {"view": "stores", "vectors": 500, "qps": 5, "sql": false}
          },
          {
            "title": "High query rates, or SQL",
            "text": "The storefront search runs hundreds of queries a second and mixes keywords with filters: Amazon OpenSearch Service gives low-latency k-NN plus full-text search for hybrid queries. When vectors must be joined with the orders and customers tables, use pgvector on Aurora PostgreSQL or Amazon RDS. Move the sliders to see the choice change.",
            "state": {"view": "stores", "vectors": 50, "qps": 300, "sql": false}
          }
        ]
      }
    ],
    "workflow": {
      "title": "From content to search results",
      "nodes": [
        {"id": "content", "label": "Content", "sub": "text, images, video, audio", "section": 2},
        {"id": "model", "label": "Embedding model", "sub": "Titan, Nova", "section": 2},
        {"id": "dims", "label": "Dimensions", "sub": "accuracy vs storage", "section": 3},
        {"id": "store", "label": "Vector store", "sub": "S3 Vectors, OpenSearch, pgvector", "section": 4},
        {"id": "query", "label": "Embed the query", "sub": "same model", "section": 1},
        {"id": "knn", "label": "Nearest neighbors", "sub": "cosine or Euclidean", "section": 1}
      ]
    },
    "services": [
      {"id": "embeddings", "role": "Titan Text Embeddings V2 for descriptions and articles."},
      {"id": "nova-multimodal-embeddings", "role": "One space for photos, manuals, repair videos and audio."},
      {"id": "s3-vectors", "role": "Pay-per-use store for very large, rarely queried vector sets."},
      {"id": "opensearch-vector", "role": "Low-latency k-NN and hybrid search for the storefront."},
      {"id": "pgvector", "role": "Vectors next to relational order data, joined in SQL."},
      {"id": "bedrock-knowledge-bases", "role": "Embeds and stores chunks for RAG in any of these stores."},
      {"id": "hybrid-search", "role": "Combines vector and keyword search for part numbers."}
    ],
    "links": [
      {"to": "rag", "kind": "next", "why": "Retrieval for RAG is nearest-neighbor search on these vectors."},
      {"to": "genai-cost", "kind": "next", "why": "Embedding tokens and vector storage on the bill."},
      {"to": "genai-scoring", "kind": "next", "why": "Semantic similarity metrics use embeddings."},
      {"to": "columnar-formats", "kind": "vs", "why": "Analytics storage is optimized for scans; vector stores for similarity."}
    ],
    "metrics": [
      {"name": "Recall at k", "measures": "Share of the truly relevant items found in the top k results.", "where": "Offline evaluation on labeled queries", "watch": "Drops after shrinking dimensions or switching to approximate indexes."},
      {"name": "Query latency", "measures": "Time to return the nearest neighbors.", "where": "Vector store metrics (OpenSearch, CloudWatch)", "watch": "Too slow at peak: move to OpenSearch or add capacity."},
      {"name": "Index size", "measures": "Storage taken by vectors and index structures.", "where": "Vector store", "watch": "Growing fast: fewer dimensions or binary vectors."},
      {"name": "Embedding tokens", "measures": "Tokens embedded at ingestion and per query.", "where": "CloudWatch `AWS/Bedrock` `InputTokenCount`", "watch": "Spikes: a full re-embed, often after a model change."}
    ],
    "examLens": [
      "Semantic search over text: an embedding model such as Titan Text Embeddings V2, with documents and queries embedded by the same model.",
      "Search images with text: a multimodal embedding model (Titan Multimodal Embeddings G1). Text, images, documents, video and audio together: Amazon Nova Multimodal Embeddings.",
      "Cut vector storage: fewer dimensions (Titan Text V2: 1,024, 512 or 256) or binary embeddings, after checking recall.",
      "Changing the embedding model requires re-embedding all content.",
      "Billions of vectors at the lowest cost, queried infrequently: Amazon S3 Vectors.",
      "High query rates, low latency, hybrid keyword and vector search: Amazon OpenSearch Service.",
      "Vectors joined with relational data in SQL: pgvector on Aurora PostgreSQL or Amazon RDS.",
      "Exact IDs or part numbers: keyword search or hybrid search, not embeddings alone."
    ],
    "library": ["embeddings", "nova-multimodal-embeddings", "s3-vectors", "opensearch-vector", "pgvector", "hybrid-search"],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-titan-embed-text.html",
      "https://docs.aws.amazon.com/nova/latest/userguide/nova-embeddings.html",
      "https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-indexes.html",
      "https://docs.aws.amazon.com/opensearch-service/latest/developerguide/knn.html",
      "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.VectorDB.html"
    ]
  }
]);
