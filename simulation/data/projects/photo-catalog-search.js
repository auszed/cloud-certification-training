addProjects([
  {
    "id": "photo-catalog-search",
    "tag": "GENAI 07",
    "track": "GENAI",
    "domain": 1,
    "skills": ["1.1.8", "1.2.5"],
    "area": "Multimodal embeddings",
    "title": "Search the catalog by photo",
    "subtitle": "Let a customer photograph a worn part and find the replacement, or type a description and get matching product photos and the right moment in a fitting video. Product photos, descriptions and videos go through Amazon Nova Multimodal Embeddings into S3 Vectors.",
    "level": "Intermediate",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Embedding model + vector index"},
      {"label": "Scaling", "value": "Per request, pay per use"},
      {"label": "You pay for", "value": "Embeddings, vector storage"},
      {"label": "You manage", "value": "Purposes, dimensions, indexes"}
    ],
    "zones": [
      {"id": "bucket", "label": "S3 VECTOR BUCKET", "from": [9.3, -3.0], "to": [11.7, 4.2], "tone": "d1", "labelAt": 0}
    ],
    "nodes": [
      {"id": "shoppers", "label": "Shoppers", "sub": "photo or words", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "Customers rarely know a part's name or number. They have a broken part in their hand, or they can describe it: black 12-speed rear derailleur, long cage. Today they search by keyword and give up.",
        "steps": [
          "Upload a photo of the old part",
          "Or type a description in their own words",
          "Expect matching products, then a fitting video"
        ]},
      {"id": "media", "label": "Product media", "sub": "photos, text, videos", "shape": "stack", "tone": "muted", "at": [0, -0.5], "icon": "s3-bucket",
        "info": "All raw content stays in S3, organized by type: 180,000 product photos, product descriptions, and 2,400 fitting videos. The S3 key and the SKU tie every vector back to its source file and product.",
        "steps": [
          "`photos/` JPEG and WebP, `text/` descriptions, `videos/` MP4",
          "New uploads trigger embedding through S3 events",
          "SKU, brand and stock status kept as vector metadata"
        ]},
      {"id": "ingest", "label": "Embedding jobs", "sub": "sync + async", "shape": "cube", "tone": "d3", "at": [3.5, -0.5], "service": "lambda", "icon": "lambda",
        "here": "A Lambda function embeds each new photo with a synchronous call. Videos are longer than the 30 seconds one embedding covers, so they go through the asynchronous API, which splits them into segments and returns one embedding per segment.",
        "steps": [
          "Photos: `invoke_model`, purpose `GENERIC_INDEX`, `STANDARD_IMAGE`",
          "Videos: `start_async_invoke` with segmented embedding, 15-second segments",
          "Each vector stored with SKU, brand, in_stock and source key",
          "One-time backfill, then only new or changed media"
        ]},
      {"id": "api", "label": "Search API", "sub": "Lambda", "shape": "cube", "tone": "d3", "at": [3.5, 3], "service": "lambda", "icon": "lambda",
        "info": "The search API embeds the customer's photo or text with a retrieval purpose that matches the index it searches, then queries S3 Vectors with a filter for products in stock.",
        "steps": [
          "Photo or text query to `IMAGE_RETRIEVAL` against the photo index",
          "Text query to `VIDEO_RETRIEVAL` against the video index",
          "Filter: in_stock = true"
        ],
        "code": {"title": "find products from a customer's photo", "src": "import json, boto3\n\nrt = boto3.client(\"bedrock-runtime\")\ns3v = boto3.client(\"s3vectors\")\n\nbody = {\"taskType\": \"SINGLE_EMBEDDING\", \"singleEmbeddingParams\": {\n    \"embeddingPurpose\": \"IMAGE_RETRIEVAL\",\n    \"embeddingDimension\": 1024,\n    \"image\": {\"format\": \"jpeg\", \"detailLevel\": \"STANDARD_IMAGE\",\n              \"source\": {\"s3Location\": {\"uri\": upload_uri}}}}}\nresp = rt.invoke_model(modelId=\"amazon.nova-2-multimodal-embeddings-v1:0\",\n                       body=json.dumps(body))\nvector = json.loads(resp[\"body\"].read())[\"embeddings\"][0][\"embedding\"]\n\nhits = s3v.query_vectors(vectorBucketName=\"shop-media-vectors\",\n                         indexName=\"product-photos\",\n                         queryVector={\"float32\": vector}, topK=8,\n                         filter={\"in_stock\": True}, returnMetadata=True)"}},
      {"id": "nova", "label": "Nova Multimodal Embeddings", "sub": "one vector space", "shape": "cube", "tone": "accent", "at": [7, 3], "service": "nova-multimodal-embeddings", "icon": "nova",
        "here": "One model embeds text, images, documents, video and audio into a single vector space, so a typed description lands near the photo of the matching part. The embedding purpose tunes each vector for its role: indexing content or querying it.",
        "steps": [
          "Index side: `GENERIC_INDEX` for every stored item",
          "Query side: a retrieval purpose such as `IMAGE_RETRIEVAL` or `VIDEO_RETRIEVAL`",
          "Dimensions 3,072, 1,024, 384 or 256; the shop uses 1,024",
          "Up to 8K tokens, or 30 s of video or audio, per embedding"
        ],
        "options": {"title": "Embedding purposes", "items": [
          ["GENERIC_INDEX", "For content you store and search."],
          ["IMAGE_RETRIEVAL", "Query against an index of standard images only."],
          ["VIDEO_RETRIEVAL / DOCUMENT_RETRIEVAL", "Query against video or document-image indexes."],
          ["CLASSIFICATION / CLUSTERING", "Vectors tuned for those tasks."]
        ]},
        "fit": ["Cross-modal search: text finds images or video, images find images"],
        "instead": ["Text-only search: a text embedding model such as Titan Text Embeddings V2"]},
      {"id": "photos", "label": "Photo index", "sub": "180,000 images", "shape": "disc", "tone": "d1", "at": [10.5, -0.5], "service": "s3-vectors", "icon": "s3",
        "info": "One S3 vector index holds only standard-image embeddings of product photos, which is what the `IMAGE_RETRIEVAL` purpose expects. Metadata carries SKU, brand and stock status for filtering.",
        "steps": [
          "1,024-dimension vectors, cosine distance",
          "Metadata: sku, brand, in_stock (filterable), source_key",
          "Pay per use: no cluster for a search used in bursts"
        ]},
      {"id": "videos", "label": "Video index", "sub": "fitting clips", "shape": "disc", "tone": "d1", "at": [10.5, 3], "service": "s3-vectors", "icon": "s3",
        "info": "A second index holds one vector per video segment, with the video key and start time as metadata. A text query such as \"adjust the B-tension screw\" jumps straight to the right 15 seconds.",
        "steps": [
          "One vector per 15-second segment",
          "Metadata: video_key, start_seconds, sku"
        ]}
    ],
    "flows": [
      {"id": "load", "kind": "ingest", "path": ["media", "ingest", "nova"]},
      {"id": "store-photos", "kind": "ingest", "path": ["nova", "photos"]},
      {"id": "store-videos", "kind": "ingest", "path": ["nova", "videos"]},
      {"id": "query", "kind": "request", "path": ["shoppers", "api", "nova"]},
      {"id": "search", "kind": "retrieval", "path": ["api", "photos"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "I don't know what it's called",
        "caption": "A third of site searches end without a click, and support hears the same thing every day: customers don't know the name of the part they need. They could take a photo of it, or describe it in their own words. The shop has 180,000 product photos and 2,400 fitting videos that keyword search can't use.",
        "show": ["shoppers", "media"],
        "focus": ["shoppers"],
        "flows": [],
        "callout": {"node": "shoppers", "side": "bottom", "title": "Requirements", "lines": ["Search by photo", "Search by description", "Find the video moment", "Only in-stock items"]}
      },
      {
        "kind": "what",
        "title": "Multimodal embeddings",
        "caption": "An embedding model turns content into a vector; similar meaning gives nearby vectors. Amazon Nova Multimodal Embeddings maps text, images, documents, video and audio into one shared space, so a photo, a sentence and a video clip about the same part end up close together. A vector index then finds the nearest neighbours.",
        "show": ["media", "nova", "photos", "videos"],
        "focus": ["nova"],
        "flows": ["store-photos", "store-videos"],
        "cards": [
          {"title": "One space", "text": "Text, images, video and audio together."},
          {"title": "Purpose", "text": "Index vectors vs query vectors."},
          {"title": "Dimensions", "text": "3,072 down to 256 to save storage."},
          {"title": "Sync + async", "text": "Async API segments long media."}
        ]
      },
      {
        "kind": "how",
        "title": "Ingest by type, query by purpose",
        "caption": "Raw media stays in S3 by type. A Lambda function embeds each photo synchronously; videos go through the asynchronous API in 15-second segments. Vectors land in two S3 vector indexes with SKU, brand and stock metadata. At search time, the photo or text is embedded with the retrieval purpose matching the index, and the query filters for products in stock.",
        "show": "all",
        "focus": [],
        "flows": ["load", "store-photos", "store-videos", "query", "search"],
        "notes": {"ingest": "Photos sync with GENERIC_INDEX; videos async, segmented.", "api": "IMAGE_RETRIEVAL query, filter in_stock = true."}
      },
      {
        "kind": "action",
        "title": "A photo of a broken derailleur",
        "caption": "A customer uploads a blurry photo of a snapped rear derailleur. The search API embeds it and the photo index returns eight in-stock derailleurs; the right model is first. The customer taps it and asks how to fit it; the video index jumps to the 15-second segment on setting the B-tension. In the first month, searches ending without a click fell from 33% to 19%.",
        "show": "all",
        "focus": [],
        "flows": ["query", "search"],
        "notes": {"photos": "Right model ranked first of 8 in-stock matches.", "videos": "Jumps to the B-tension segment of the fitting video."},
        "callout": {"node": "media", "side": "right", "title": "Month one", "lines": ["No-click searches: 33% to 19%", "Photo searches: 21% of all", "Video clicks: x3"]}
      },
      {
        "kind": "features",
        "title": "Storing diverse data well",
        "caption": "Keep raw media in S3 and store only vectors and metadata in the index, with the S3 key to link back. Use the right purpose on each side: GENERIC_INDEX for stored items, a matching retrieval purpose for queries. IMAGE_RETRIEVAL expects an index of standard-image embeddings only, so separate indexes by kind. Pick dimensions for cost: 1,024 instead of 3,072 cuts storage by two thirds.",
        "show": "all",
        "focus": ["media", "nova", "photos"],
        "flows": ["load", "store-photos"],
        "cards": [
          {"title": "Raw in S3", "text": "Vectors link back by key and SKU."},
          {"title": "Purposes", "text": "Index side vs query side."},
          {"title": "Separate indexes", "text": "Photos and video segments apart."},
          {"title": "Dimensions", "text": "1,024 of 3,072 to save storage."}
        ]
      },
      {
        "kind": "when",
        "title": "Which embedding approach",
        "caption": "Use a multimodal embedding model when queries and content are in different forms, like text finding images. Use a text embedding model when everything is text. Use Rekognition labels or Custom Labels when you need fixed categories rather than similarity. Use a generation model when you need a description written, not a match found.",
        "show": "all",
        "focus": ["nova"],
        "flows": [],
        "cards": [
          {"title": "Multimodal", "text": "Text, images, video in one space."},
          {"title": "Text embeddings", "text": "Text-only search, smaller vectors."},
          {"title": "Rekognition", "text": "Fixed labels, not similarity."},
          {"title": "Generation", "text": "Write a description, don't search."}
        ]
      },
      {
        "kind": "recap",
        "title": "Photo search in one picture",
        "caption": "Product photos, descriptions and videos stay in S3. Embedding jobs turn them into vectors with Nova Multimodal Embeddings, synchronously for photos and asynchronously in segments for videos, and store them in two S3 vector indexes. Customers search with a photo or words, embedded with the matching retrieval purpose, and get in-stock parts and the right video moment.",
        "show": "all",
        "focus": [],
        "flows": ["load", "store-photos", "store-videos", "query", "search"]
      }
    ],
    "cheat": [
      ["Cross-modal search", "Nova Multimodal Embeddings"],
      ["Stored items", "purpose GENERIC_INDEX"],
      ["Query images", "purpose IMAGE_RETRIEVAL"],
      ["Long video", "async API, segmented"],
      ["Per embedding", "8K tokens or 30 s media"],
      ["Storage", "3072, 1024, 384, 256 dims"],
      ["Raw files", "S3; vectors + metadata in index"]
    ],
    "links": [
      {"to": "embeddings", "kind": "needs", "why": "What a vector space is and how distance works."},
      {"to": "rag", "kind": "next", "why": "Using multimodal vectors to ground answers."},
      {"to": "genai-cost", "kind": "vs", "why": "Embedding and storage costs at catalog scale."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/nova/latest/nova2-userguide/embeddings.html",
      "https://docs.aws.amazon.com/nova/latest/userguide/nova-embeddings.html",
      "https://docs.aws.amazon.com/nova/latest/userguide/embeddings-schema.html",
      "https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html",
      "https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-query.html"
    ]
  }
]);
