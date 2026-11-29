addQuestions([
 {
  "id": "q-1.1.7-02", "skill": "1.1.7", "type": "single",
  "question": "A team runs a RAG application on an Amazon OpenSearch Serverless vector search collection. Finance requires a hard ceiling on the collection's monthly compute spend, even during traffic spikes. Which setting meets this requirement?",
  "options": [
   "Set a maximum OCU value for indexing and for search on the collection group.",
   "Set a minimum OCU value for indexing and for search on the collection group so that capacity is reserved in advance.",
   "Disable automatic scaling on the collection and resize the collection manually whenever traffic changes.",
   "Move the collection to a smaller instance type in the collection's capacity settings during quiet periods."
  ],
  "answer": [0],
  "hint": "OpenSearch Serverless has two capacity settings: one avoids cold starts, the other caps spend.",
  "explanation": "OpenSearch Serverless scales compute (OCUs) automatically. You set minimum and maximum OCU values per collection group, separately for indexing and search. The maximum is the budget control: the service does not scale beyond it.",
  "optionNotes": [
   "Correct: the maximum OCU value caps how far capacity can scale.",
   "Wrong: the minimum keeps capacity warm to avoid cold starts; it does not cap spend.",
   "Wrong: OpenSearch Serverless scales automatically; there is no manual resize.",
   "Wrong: serverless collections have no instance types to choose."
  ],
  "visual": {"use": "vector-stores", "map": ["oss", "oss", "osd", "osd"]},
  "library": ["opensearch-vector"],
  "refs": ["https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-scaling.html"]
 },
 {
  "id": "q-1.1.7-03", "skill": "1.1.7", "type": "single",
  "question": "A company stores 20 million product embeddings in an Amazon Aurora PostgreSQL table with the pgvector extension. Similarity queries take several seconds because every query compares the query vector with every row. Which change will MOST reduce query latency?",
  "options": [
   "Create an HNSW index on the embedding column with the matching distance operator class.",
   "Add a B-tree index on the embedding column and run VACUUM FULL on the table every night.",
   "Increase the length of each embedding so that the distance calculations are more precise.",
   "Move the embeddings to a separate table and join it to the product table in every query."
  ],
  "answer": [0],
  "hint": "Without an approximate nearest neighbor index, pgvector scans the whole table.",
  "explanation": "pgvector supports HNSW indexes for approximate nearest neighbor search, for example CREATE INDEX ON items USING hnsw (embedding vector_cosine_ops). The index avoids comparing the query with every row.",
  "optionNotes": [
   "Correct: an approximate nearest neighbor index removes the full scan.",
   "Wrong: B-tree indexes do not support vector similarity search.",
   "Wrong: longer vectors make every comparison slower.",
   "Wrong: a join adds work and still scans every vector."
  ],
  "visual": {"use": "vector-stores", "map": ["pg", "pg", null, "pg"]},
  "library": ["pgvector"],
  "refs": ["https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.VectorDB.html"]
 },
 {
  "id": "q-1.1.7-04", "skill": "1.1.7", "type": "single",
  "question": "A media company plans to store 5 billion image embeddings in Amazon S3 Vectors for a visual search feature. What should the ML engineer plan for?",
  "options": [
   "Split the vectors across several vector indexes, because one index holds up to 2 billion vectors.",
   "Request a quota increase so that a single vector index can hold all 5 billion vectors at once.",
   "Store the vectors in a general purpose S3 bucket as Parquet files and query them with Athena.",
   "Reduce each embedding to 8 dimensions so that the 5 billion vectors fit within one index."
  ],
  "answer": [0],
  "hint": "Check the per-index limit for S3 Vectors.",
  "explanation": "S3 Vectors supports up to 2 billion vectors per vector index and up to 10,000 indexes per vector bucket. A 5-billion-vector set needs at least three indexes, for example split by image category.",
  "optionNotes": [
   "Correct: spread the vectors over several indexes within the limits.",
   "Wrong: the 2 billion limit is documented as a limitation of the service, not a quota you raise for one index.",
   "Wrong: Athena does not run similarity search over vectors.",
   "Wrong: dimension count does not change the number of vectors an index holds, and 8 dimensions would ruin search quality."
  ],
  "visual": {"use": "vector-stores", "map": ["s3v", "s3v", null, null]},
  "library": ["s3-vectors"],
  "refs": ["https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-limitations.html"]
 },
 {
  "id": "q-1.1.7-05", "skill": "1.1.7", "type": "single",
  "question": "A knowledge base uses Amazon Titan Text Embeddings V2 with 1,024-dimension vectors. Vector storage cost is now the largest line item. Tests show that a small drop in retrieval quality is acceptable. Which change reduces vector storage the MOST directly?",
  "options": [
   "Configure the model to output 256-dimension or 512-dimension vectors and re-embed the documents.",
   "Keep 1,024 dimensions and add more metadata fields to each vector so that queries can filter results.",
   "Switch to Amazon Titan Embeddings G1 - Text, which outputs 1,536-dimension vectors for each chunk.",
   "Split each document into many smaller chunks so that every vector covers less text than before."
  ],
  "answer": [0],
  "hint": "Titan Text Embeddings V2 supports more than one vector size.",
  "explanation": "Titan Text Embeddings V2 supports 256, 512, and 1,024 dimensions. Fewer dimensions mean smaller vectors and lower storage, with some loss of accuracy. Changing the dimension requires embedding the documents again.",
  "optionNotes": [
   "Correct: smaller vectors directly reduce storage.",
   "Wrong: more metadata adds storage.",
   "Wrong: 1,536 dimensions increase storage.",
   "Wrong: smaller chunks create more vectors and more storage."
  ],
  "visual": {"use": "vector-stores", "map": [null, null, null, null]},
  "library": ["embeddings", "bedrock-knowledge-bases"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-supported.html"]
 },
 {
  "id": "q-1.1.7-06", "skill": "1.1.7", "type": "single",
  "question": "An e-commerce application stores products, prices, and stock in Amazon Aurora PostgreSQL. The team wants semantic search over product descriptions, and each query must also filter on live stock and price in the same transaction. The team wants to avoid syncing data to another system. Which vector store fits BEST?",
  "options": [
   "Aurora PostgreSQL with the pgvector extension",
   "Amazon S3 Vectors, synced every hour from the Aurora database by an AWS Glue job",
   "An Amazon OpenSearch Serverless vector collection fed by a change data capture pipeline",
   "An Amazon OpenSearch Service domain loaded nightly from an Aurora snapshot export"
  ],
  "answer": [0],
  "hint": "Where does the stock and price data already live?",
  "explanation": "pgvector keeps embeddings in the same PostgreSQL tables as the relational data, so one SQL query can combine similarity search with live filters on stock and price, with no sync pipeline.",
  "optionNotes": [
   "Correct: vectors next to the relational data, queried in one transaction.",
   "Wrong: hourly syncs mean stock and price filters are out of date.",
   "Wrong: works, but adds a pipeline and a second system to keep in sync.",
   "Wrong: nightly loads make the filters a day old."
  ],
  "visual": {"use": "vector-stores", "map": ["pg", "s3v", "oss", "osd"]},
  "library": ["pgvector"],
  "refs": ["https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.VectorDB.html"]
 },
 {
  "id": "q-1.1.7-07", "skill": "1.1.7", "type": "single",
  "question": "A search team needs vector search combined with keyword search, aggregations, faceted navigation, and fine-grained control over shards, instance types, and index settings. Query rates are high and steady. Which option fits BEST?",
  "options": [
   "An Amazon OpenSearch Service domain with k-NN indexes",
   "Amazon S3 Vectors with metadata filters",
   "Amazon Aurora PostgreSQL with pgvector",
   "Amazon DynamoDB with a global secondary index on the embedding attribute"
  ],
  "answer": [0],
  "hint": "Which option gives full control over the search cluster?",
  "explanation": "An OpenSearch Service domain supports k-NN vector search alongside full-text search, aggregations, and facets, and you control instance types, nodes, and shards. Steady, high query rates suit provisioned capacity.",
  "optionNotes": [
   "Correct: full search features with full control.",
   "Wrong: S3 Vectors suits large, infrequently queried sets and does not offer aggregations or facets.",
   "Wrong: pgvector suits vectors kept next to relational data, not full search features.",
   "Wrong: DynamoDB indexes do not perform vector similarity search."
  ],
  "visual": {"use": "vector-stores", "map": ["osd", "s3v", "pg", null]},
  "library": ["opensearch-vector"],
  "refs": ["https://docs.aws.amazon.com/opensearch-service/latest/developerguide/knn.html"]
 },
 {
  "id": "q-1.1.7-08", "skill": "1.1.7", "type": "single",
  "question": "An engineer created an OpenSearch k-NN index with a knn_vector field of dimension 1,536 for an older embedding model. After switching to an embedding model that outputs 1,024-dimension vectors, indexing requests fail. What should the engineer do?",
  "options": [
   "Pad each new vector with 512 zeros so that it matches the existing 1,536-dimension mapping.",
   "Create a new index with a knn_vector field of dimension 1,024 and index all documents with the new model.",
   "Set index.knn to false on the existing index and retry the requests with the new vectors.",
   "Store the new vectors in a text field so that OpenSearch can convert them during search."
  ],
  "answer": [1],
  "hint": "The field's dimension must match the vectors, and vectors from different models cannot be compared.",
  "explanation": "A knn_vector field has a fixed dimension that must match the vectors indexed into it. Vectors from different embedding models live in different spaces, so the documents must be embedded again with the new model and stored in an index whose dimension is 1,024.",
  "optionNotes": [
   "Wrong: padded vectors are still in a different space from the old ones, so similarity scores are meaningless.",
   "Correct: matching dimension and a consistent embedding space.",
   "Wrong: index.knn must be true for k-NN search.",
   "Wrong: text fields do not support vector search."
  ],
  "visual": {"use": "vector-stores", "map": [null, "osd", "osd", null]},
  "library": ["opensearch-vector", "embeddings"],
  "refs": ["https://docs.aws.amazon.com/opensearch-service/latest/developerguide/knn.html"]
 },
 {
  "id": "q-1.1.7-09", "skill": "1.1.7", "type": "single",
  "question": "A RAG application stores product manual chunks in Amazon S3 Vectors. Users choose a product line in the UI, and results must come only from that product line's manuals. What is the simplest way to support this?",
  "options": [
   "Store the product line as filterable metadata on each vector and apply a metadata filter in QueryVectors.",
   "Create a separate vector bucket for every manual page and query each bucket in turn for every request.",
   "Retrieve the top 10,000 results for every query and filter them by product line in the application.",
   "Append the product line name to the query text so that the embedding drifts toward the right manuals."
  ],
  "answer": [0],
  "hint": "Vectors can carry metadata that queries filter on.",
  "explanation": "S3 Vectors stores metadata with each vector, and filterable metadata can be used in query filters. Filtering by product line in the query returns only matching chunks.",
  "optionNotes": [
   "Correct: filter at query time with filterable metadata.",
   "Wrong: one bucket per page is unmanageable and slow to query.",
   "Wrong: wasteful, and relevant results may still fall outside the top results.",
   "Wrong: changing the query text does not guarantee that results come from one product line."
  ],
  "visual": {"use": "vector-stores", "map": ["s3v", "s3v", null, null]},
  "library": ["s3-vectors"],
  "refs": ["https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-limitations.html", "https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html"]
 },
 {
  "id": "q-1.1.7-10", "skill": "1.1.7", "type": "single",
  "question": "A team serves a vector search application on an Amazon OpenSearch Serverless collection. The first queries after quiet nights are slow while capacity scales up from its lowest level. The team wants consistent latency for the first morning queries. What should the team configure?",
  "options": [
   "A higher minimum OCU value for search on the collection group",
   "A lower maximum OCU value for search so that the collection scales more slowly",
   "A second collection in another Region that receives the morning traffic instead",
   "A smaller HNSW index so that queries scan fewer vectors while capacity is low"
  ],
  "answer": [0],
  "hint": "Which capacity setting keeps compute provisioned regardless of traffic?",
  "explanation": "OpenSearch Serverless always provisions the minimum OCU value, regardless of traffic. Raising the minimum avoids cold-start delays when traffic returns, at the cost of paying for that capacity overnight.",
  "optionNotes": [
   "Correct: capacity stays warm through quiet periods.",
   "Wrong: a lower maximum limits scaling and can make spikes slower.",
   "Wrong: adds cost and complexity without keeping capacity warm.",
   "Wrong: the index size is not the cause of the cold start."
  ],
  "visual": {"use": "vector-stores", "map": ["oss", "oss", null, null]},
  "library": ["opensearch-vector"],
  "refs": ["https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-scaling.html"]
 },
 {
  "id": "q-1.1.7-11", "skill": "1.1.7", "type": "multi",
  "question": "An ML engineer creates an index on an Amazon OpenSearch Service domain to store document embeddings for k-NN search. Which settings are required? (Select TWO.)",
  "options": [
   "Set index.knn to true in the index settings.",
   "Map the embedding field as type knn_vector with a dimension that matches the embedding model.",
   "Map the embedding field as type keyword.",
   "Enable UltraWarm storage for the index.",
   "Create one shard for each vector dimension."
  ],
  "answer": [0, 1],
  "hint": "One setting is at index level, one is in the field mapping.",
  "explanation": "To use k-NN, you create an index with the index.knn setting and add one or more fields of the knn_vector data type, each with a dimension.",
  "optionNotes": [
   "Correct: enables k-NN on the index.",
   "Correct: the vector field type and its dimension.",
   "Wrong: keyword fields hold exact-match strings, not vectors.",
   "Wrong: UltraWarm is a storage tier, not a k-NN requirement.",
   "Wrong: shards are not tied to vector dimensions."
  ],
  "visual": {"use": "vector-stores", "map": ["osd", "osd", null, null, null]},
  "library": ["opensearch-vector"],
  "refs": ["https://docs.aws.amazon.com/opensearch-service/latest/developerguide/knn.html"]
 },
 {
  "id": "q-1.1.8-01", "skill": "1.1.8", "type": "single",
  "question": "A support team has 2 years of recorded customer calls as audio files in Amazon S3. The ML team wants to train a text classifier that predicts the reason for each call. Which first step prepares this data with the LEAST effort?",
  "options": [
   "Run Amazon Transcribe batch jobs on the audio files and store the transcripts in Amazon S3.",
   "Run Amazon Comprehend directly on the audio files to extract the topics of each call.",
   "Convert the audio files to spectrogram images and train an image classifier on them instead.",
   "Ask agents to listen to every call again and type a short written summary into a spreadsheet."
  ],
  "answer": [0],
  "hint": "A text classifier needs text.",
  "explanation": "Amazon Transcribe converts speech in audio and video files to text. Batch transcription jobs read the recordings from S3 and write transcripts that the team can label and use to train the classifier.",
  "optionNotes": [
   "Correct: managed speech-to-text for the recordings.",
   "Wrong: Comprehend analyzes text, not audio.",
   "Wrong: much more effort, and it is not a text classifier.",
   "Wrong: manual and slow for 2 years of calls."
  ],
  "visual": {"use": "ai-services", "map": ["transcribe", "comprehend", null, null]},
  "library": ["transcribe"],
  "refs": ["https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html"]
 },
 {
  "id": "q-1.1.8-02", "skill": "1.1.8", "type": "single",
  "question": "A team builds an Amazon Bedrock knowledge base over engineering PDFs that contain many charts and tables. With the default settings, answers ignore the information in the charts and tables. Which change fixes this?",
  "options": [
   "Use Amazon Bedrock Data Automation or a foundation model as the parser for the data source.",
   "Increase the chunk size so that every chart and table fits within a single chunk of text.",
   "Convert the PDFs to plain .txt files before syncing so that the default parser reads them.",
   "Switch the embedding model to one with more dimensions so that more detail is captured."
  ],
  "answer": [0],
  "hint": "What does the default parser extract from a PDF?",
  "explanation": "The default parser extracts only text. For documents with figures, charts, tables, or images, Bedrock Data Automation or a foundation model parser extracts that content so it can be embedded and retrieved.",
  "optionNotes": [
   "Correct: these parsers handle multimodal content in PDFs.",
   "Wrong: the chart content is never extracted, whatever the chunk size.",
   "Wrong: converting to text loses the charts entirely.",
   "Wrong: the content is missing before embedding happens."
  ],
  "visual": {"use": "rag-pipeline", "map": ["source", "chunk", "source", "embed"]},
  "library": ["kb-parsing", "bedrock-knowledge-bases"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-advanced-parsing.html"]
 },
 {
  "id": "q-1.1.8-03", "skill": "1.1.8", "type": "single",
  "question": "A sports retailer wants customers to type a question such as \"red trail helmet\" and find matching product photos and short product videos. Which approach supports this with a single index?",
  "options": [
   "Embed the photos, videos, and text with Amazon Nova Multimodal Embeddings and store all vectors in one vector index.",
   "Embed the text with a text embedding model and the photos with Amazon Rekognition labels in two indexes.",
   "Store the photos and videos in S3 and run a keyword search on the object file names.",
   "Generate captions for each photo manually and embed only the captions."
  ],
  "answer": [0],
  "hint": "Cross-modal search needs all content in the same vector space.",
  "explanation": "Nova Multimodal Embeddings maps text, documents, images, video, and audio into a single vector space, so a text query can find a matching photo or video clip in one index.",
  "optionNotes": [
   "Correct: one model and one space for all content types.",
   "Wrong: vectors and labels from different methods cannot be compared in one similarity search.",
   "Wrong: file names rarely describe the content.",
   "Wrong: manual captions do not scale and lose visual detail."
  ],
  "visual": {"use": "vector-stores", "map": ["s3v", null, null, null]},
  "library": ["nova-multimodal-embeddings", "embeddings"],
  "refs": ["https://docs.aws.amazon.com/nova/latest/userguide/nova-embeddings.html"]
 },
 {
  "id": "q-1.1.8-04", "skill": "1.1.8", "type": "single",
  "question": "An application stores product records in Amazon DynamoDB. Developers try to store a 3 MB product photo as a binary attribute in each item, and the writes fail. What should they do?",
  "options": [
   "Store the photos in Amazon S3 and keep each object's key as an attribute in the DynamoDB item.",
   "Switch the table to on-demand capacity mode so that larger writes are accepted by the table.",
   "Compress each photo to just under 1 MB before writing it as a binary attribute in the item.",
   "Split each photo across several attributes of the same item to stay under the attribute limit."
  ],
  "answer": [0],
  "hint": "DynamoDB has a maximum size for a whole item.",
  "explanation": "DynamoDB items have a maximum size of 400 KB, including binary attributes. Large objects such as photos belong in S3, with the S3 key stored in the item.",
  "optionNotes": [
   "Correct: S3 for large objects, DynamoDB for the pointer and metadata.",
   "Wrong: capacity mode does not change the item size limit.",
   "Wrong: 1 MB is still above the 400 KB item limit.",
   "Wrong: the limit applies to the whole item, not to each attribute."
  ],
  "visual": {"kind": "flow", "title": "Large objects in S3, pointers in DynamoDB", "nodes": [{"id": "app", "label": "Application"}, {"id": "s3", "label": "S3", "sub": "photos"}, {"id": "ddb", "label": "DynamoDB item", "sub": "metadata + S3 key, under 400 KB"}], "focus": "s3", "map": ["s3", "ddb", "ddb", "ddb"]},
  "library": ["dynamodb"],
  "refs": ["https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Constraints.html"]
 },
 {
  "id": "q-1.1.8-05", "skill": "1.1.8", "type": "single",
  "question": "A media company wants to make its video library searchable for a generative AI assistant. It needs scene summaries, text that appears on screen, and content classification for each video, without building a custom pipeline of models. Which service fits BEST?",
  "options": [
   "Amazon Bedrock Data Automation",
   "Amazon Textract",
   "Amazon Translate",
   "Amazon Comprehend"
  ],
  "answer": [0],
  "hint": "One service extracts insights from documents, images, video, and audio with generative AI.",
  "explanation": "Bedrock Data Automation uses generative AI to extract insights from unstructured content, including video. For media, it can create scene summaries, extract text that appears in the video, and classify content.",
  "optionNotes": [
   "Correct: managed multimodal extraction, including video.",
   "Wrong: Textract extracts text and data from documents, not video.",
   "Wrong: Translate converts text between languages.",
   "Wrong: Comprehend analyzes text, not video."
  ],
  "visual": {"use": "ai-services", "map": [null, "textract", "translate", "comprehend"]},
  "library": ["kb-parsing"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/bda.html"]
 },
 {
  "id": "q-1.1.8-06", "skill": "1.1.8", "type": "single",
  "question": "An insurer receives thousands of scanned claim forms every day as PDF and PNG files. A model needs the field values and the line-item tables from each form as structured data. Which service should extract this data?",
  "options": [
   "Amazon Rekognition label detection",
   "Amazon Textract with form and table analysis",
   "Amazon Comprehend entity recognition on the PDF files",
   "Amazon Transcribe with custom vocabulary"
  ],
  "answer": [1],
  "hint": "Which service reads documents and returns key-value pairs and tables?",
  "explanation": "Amazon Textract extracts text, key-value pairs from forms, and tables from scanned documents, returning structured output for downstream models.",
  "optionNotes": [
   "Wrong: label detection describes objects and scenes, not form fields.",
   "Correct: forms and tables as structured data.",
   "Wrong: Comprehend needs text input and does not read scanned images.",
   "Wrong: Transcribe converts speech, not documents."
  ],
  "visual": {"use": "ai-services", "map": ["rekognition", "textract", "comprehend", "transcribe"]},
  "library": ["textract"],
  "refs": ["https://docs.aws.amazon.com/textract/latest/dg/what-is.html"]
 },
 {
  "id": "q-1.1.8-07", "skill": "1.1.8", "type": "single",
  "question": "A team adds a folder of .jpeg product photos to the S3 data source of an Amazon Bedrock knowledge base that uses the default parser. The photos are not searchable after a sync. What should the team change?",
  "options": [
   "Choose Amazon Bedrock Data Automation or a foundation model as the parser so that images are processed.",
   "Rename the photos with descriptive file names so that the default parser indexes their contents.",
   "Convert the photos to .docx files so that the default parser accepts them during the next sync.",
   "Run the sync job twice so that the default parser processes the images on the second pass."
  ],
  "answer": [0],
  "hint": "The default parser reads text from text files only.",
  "explanation": "The default parser only parses text in text files such as .txt, .md, .html, .docx, .xlsx, and .pdf. The Bedrock Data Automation and foundation model parsers can process .jpeg and .png image files.",
  "optionNotes": [
   "Correct: these parsers handle image files.",
   "Wrong: file names do not make image content searchable.",
   "Wrong: wrapping an image in a document does not extract its content with the default parser.",
   "Wrong: rerunning the same parser gives the same result."
  ],
  "visual": {"use": "rag-pipeline", "map": ["source", null, "source", null]},
  "library": ["kb-parsing"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-advanced-parsing.html"]
 },
 {
  "id": "q-1.1.8-08", "skill": "1.1.8", "type": "single",
  "question": "A contact center wants live transcripts of calls while they are in progress so that a model can suggest answers to agents in real time. Which option meets this requirement?",
  "options": [
   "Amazon Transcribe streaming transcription over HTTP/2 or WebSockets",
   "Amazon Transcribe batch jobs that run on each recording after the call ends",
   "Amazon Comprehend real-time endpoints that receive the raw call audio",
   "Amazon Textract asynchronous analysis of the call recordings in S3"
  ],
  "answer": [0],
  "hint": "Transcription must happen while the call is still in progress.",
  "explanation": "Amazon Transcribe streaming produces transcriptions in real time from media delivered as it happens, over HTTP/2 or WebSockets. Batch transcription works on uploaded files after the fact.",
  "optionNotes": [
   "Correct: real-time transcripts during the call.",
   "Wrong: batch jobs run after the call, too late for live suggestions.",
   "Wrong: Comprehend analyzes text, not audio.",
   "Wrong: Textract reads documents, not audio."
  ],
  "visual": {"use": "ai-services", "map": ["transcribe", "transcribe", "comprehend", "textract"]},
  "library": ["transcribe"],
  "refs": ["https://docs.aws.amazon.com/transcribe/latest/dg/streaming.html"]
 },
 {
  "id": "q-1.1.8-09", "skill": "1.1.8", "type": "single",
  "question": "A bank transcribes customer calls with Amazon Transcribe to build a training dataset. Card numbers and other personal details spoken during the calls must not appear in the transcripts used for training. Which approach meets this requirement with the LEAST effort?",
  "options": [
   "Enable PII redaction in the Transcribe jobs and use the redacted transcripts for training.",
   "Write regular expressions that search the transcripts for card numbers after each job completes.",
   "Ask agents to pause the recording whenever a customer starts to read out personal details.",
   "Encrypt the transcripts with an AWS KMS key so that the personal details are hidden from the model."
  ],
  "answer": [0],
  "hint": "Transcribe can mask sensitive content itself.",
  "explanation": "Amazon Transcribe can redact personally identifiable information from transcripts. You can choose to produce only a redacted transcript, or both a redacted and an unredacted one.",
  "optionNotes": [
   "Correct: built-in redaction with no custom code.",
   "Wrong: custom patterns miss many PII types and need maintenance.",
   "Wrong: manual and unreliable.",
   "Wrong: encryption protects storage; the model still sees the plaintext."
  ],
  "visual": {"use": "ai-services", "map": ["transcribe", null, null, null]},
  "library": ["transcribe", "comprehend-pii"],
  "refs": ["https://docs.aws.amazon.com/transcribe/latest/dg/pii-redaction.html"]
 },
 {
  "id": "q-1.1.8-10", "skill": "1.1.8", "type": "single",
  "question": "A team stores millions of training images for a computer vision model. Each image has labels, a capture date, and a camera ID, and data scientists filter on these attributes to build datasets. Where should the images and their attributes be stored?",
  "options": [
   "Images in Amazon S3, with the attributes in a table cataloged in AWS Glue and queried with Athena.",
   "Images and attributes together as binary items in an Amazon DynamoDB table with one item each.",
   "Images in an Amazon RDS table as BLOB columns, with the attributes in the same rows as each image.",
   "Images on the EBS volume of a notebook instance, with the attributes in file names on that volume."
  ],
  "answer": [0],
  "hint": "Separate large objects from the metadata used for filtering.",
  "explanation": "S3 is the standard store for large unstructured objects such as images. Keeping the attributes in a cataloged table, for example Parquet in S3 queried with Athena, lets data scientists filter and build dataset lists without moving the images.",
  "optionNotes": [
   "Correct: objects in S3, queryable metadata alongside.",
   "Wrong: DynamoDB items are limited to 400 KB.",
   "Wrong: storing millions of images in a relational database is costly and slow.",
   "Wrong: one notebook volume does not scale or share well."
  ],
  "visual": {"use": "data-formats", "map": ["parquet", null, null, null]},
  "library": ["athena"],
  "refs": ["https://docs.aws.amazon.com/athena/latest/ug/what-is.html"]
 },
 {
  "id": "q-1.1.8-11", "skill": "1.1.8", "type": "multi",
  "question": "A company wants to turn unstructured media into text for model training: recorded sales calls and scanned paper contracts. Which services convert these inputs to text? (Select TWO.)",
  "options": [
   "Amazon Transcribe",
   "Amazon Textract",
   "Amazon Polly",
   "Amazon Translate",
   "Amazon Comprehend"
  ],
  "answer": [0, 1],
  "hint": "One service handles speech, the other handles documents.",
  "explanation": "Amazon Transcribe converts speech in audio to text, and Amazon Textract extracts text and data from scanned documents. Polly does the opposite of Transcribe, while Translate and Comprehend need text as their input.",
  "optionNotes": [
   "Correct: speech to text.",
   "Correct: scanned documents to text.",
   "Wrong: Polly converts text to speech.",
   "Wrong: Translate converts text into another language.",
   "Wrong: Comprehend analyzes text that already exists."
  ],
  "visual": {"use": "ai-services", "map": ["transcribe", "textract", null, "translate", "comprehend"]},
  "library": ["transcribe", "textract"],
  "refs": ["https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html", "https://docs.aws.amazon.com/textract/latest/dg/what-is.html"]
 },
 {
  "id": "q-1.1.9-02", "skill": "1.1.9", "type": "single",
  "question": "A Kinesis data stream carries user activity events. An AWS Lambda function computes a user's latest session features from each batch and must make them available to an inference endpoint within seconds. How should the function write the features?",
  "options": [
   "Call the PutRecord API for the feature group, which writes to the online store synchronously.",
   "Write the features to the offline store's S3 prefix so that the online store picks them up.",
   "Write the features to a CSV file in S3 and start a Glue crawler to register them in Feature Store.",
   "Collect the features for a day and load them with a nightly batch ingestion job from Amazon EMR."
  ],
  "answer": [0],
  "hint": "Which Feature Store API supports streaming updates?",
  "explanation": "PutRecord is a synchronous API that ingests small batches of records, including from streaming sources such as Kinesis or Kafka. Values are available in the online store right away, which keeps features fresh.",
  "optionNotes": [
   "Correct: synchronous streaming ingestion to the online store.",
   "Wrong: the online store does not read from the offline store's S3 files.",
   "Wrong: a crawler catalogs files; it does not ingest records into a feature group.",
   "Wrong: a nightly load is far too slow for features needed within seconds."
  ],
  "visual": {"kind": "flow", "title": "Streaming ingestion into Feature Store", "nodes": [{"id": "kds", "label": "Kinesis data stream"}, {"id": "lambda", "label": "Lambda", "sub": "computes features"}, {"id": "put", "label": "PutRecord"}, {"id": "online", "label": "Online store"}, {"id": "offline", "label": "Offline store"}], "focus": "put", "map": ["put", "offline", null, null]},
  "library": ["feature-store", "lambda"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-ingest-data.html"]
 },
 {
  "id": "q-1.1.9-03", "skill": "1.1.9", "type": "single",
  "question": "A team must backfill 3 years of historical features, about 2 billion rows stored as Parquet in Amazon S3, into a new feature group. Which approach is the MOST efficient?",
  "options": [
   "Use the Feature Store Spark connector to batch ingest the data from a Spark job.",
   "Loop over the rows in a notebook and call PutRecord once for every row in the dataset.",
   "Copy the Parquet files into the offline store's S3 location by using the AWS CLI s3 sync command.",
   "Run an Amazon Athena INSERT INTO statement that targets the feature group's online store."
  ],
  "answer": [0],
  "hint": "Large backfills need a distributed batch path.",
  "explanation": "The Feature Store Spark connector ingests large datasets in batches from Spark, for example on Amazon EMR or in a processing job, using parallel workers. Single-row calls from one notebook would take far too long.",
  "optionNotes": [
   "Correct: distributed batch ingestion built for large backfills.",
   "Wrong: 2 billion sequential calls from one notebook are far too slow.",
   "Wrong: copying files bypasses ingestion, so the feature group does not register the records.",
   "Wrong: Athena cannot write to the online store."
  ],
  "visual": {"kind": "flow", "title": "Batch backfill into Feature Store", "nodes": [{"id": "s3", "label": "Historical Parquet in S3"}, {"id": "spark", "label": "Spark job", "sub": "Feature Store Spark connector"}, {"id": "fg", "label": "Feature group"}], "focus": "spark", "map": ["spark", null, "s3", null]},
  "library": ["feature-store"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/batch-ingestion-spark-connector-setup.html"]
 },
 {
  "id": "q-1.1.9-04", "skill": "1.1.9", "type": "single",
  "question": "A data scientist built a set of feature transforms in a SageMaker Data Wrangler flow. The team now wants the transformed features stored in SageMaker Feature Store for reuse by other models, with the least extra code. What should the data scientist do?",
  "options": [
   "Export the Data Wrangler flow to Feature Store so that the transformed data is ingested into a feature group.",
   "Download the output as CSV and upload it by hand in the console for each feature group.",
   "Rewrite the transforms as an AWS Glue job and have it write Parquet to the offline store's prefix.",
   "Save the flow file in Amazon S3 so that other teams can run the same transforms themselves."
  ],
  "answer": [0],
  "hint": "Data Wrangler integrates directly with Feature Store.",
  "explanation": "Data Wrangler can export a data flow to Feature Store, which creates or uses a feature group and ingests the transformed data, without rewriting the transforms.",
  "optionNotes": [
   "Correct: built-in integration with no rewrite.",
   "Wrong: manual and not repeatable.",
   "Wrong: rewriting is extra work, and writing files to the prefix is not ingestion.",
   "Wrong: sharing the flow does not store the features centrally."
  ],
  "visual": {"use": "data-prep-tools", "map": ["dw", null, "glue", null]},
  "library": ["data-wrangler", "feature-store"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-ingest-data.html"]
 },
 {
  "id": "q-1.1.9-05", "skill": "1.1.9", "type": "single",
  "question": "A pipeline replays delayed events into a feature group. For one customer, a record with event time 09:00 arrives after a record with event time 10:00 was already ingested. What happens in the online store and the offline store?",
  "options": [
   "The online store keeps the 10:00 record, and the offline store appends the 09:00 record.",
   "The online store overwrites the 10:00 record with the 09:00 record, and the offline store ignores it.",
   "Both stores reject the 09:00 record, and PutRecord returns a validation error to the caller.",
   "Both stores replace the 10:00 record with the 09:00 record because it arrived most recently."
  ],
  "answer": [0],
  "hint": "The online store keeps the latest value by event time; the offline store keeps history.",
  "explanation": "In the online store, a record with an older event time than the existing one is not applied, while a newer or equal event time overwrites it. In the offline store, new records are appended, so the 09:00 record is kept in the history.",
  "optionNotes": [
   "Correct: latest by event time online, full history offline.",
   "Wrong: the online store only overwrites with an equal or newer event time.",
   "Wrong: late records are not errors.",
   "Wrong: arrival order does not decide what the online store keeps."
  ],
  "visual": {"use": "feature-store-stores", "map": ["online", "online", null, "offline"]},
  "library": ["feature-store"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-create-feature-group.html"]
 },
 {
  "id": "q-1.1.9-06", "skill": "1.1.9", "type": "single",
  "question": "A fraud model uses session features that are useful for only 24 hours. The team wants these records removed from the online store automatically after a day, while keeping their history for training. Which configuration meets this requirement?",
  "options": [
   "Set a TtlDuration of 24 hours on the feature group's online store.",
   "Run a scheduled Lambda function that calls DeleteRecord for each record older than a day.",
   "Add an S3 Lifecycle rule that expires the offline store's objects after 24 hours.",
   "Recreate the feature group every night so that the online store starts empty each day."
  ],
  "answer": [0],
  "hint": "Feature Store can hard delete online records after a time.",
  "explanation": "With TtlDuration, a record expires at its EventTime plus the TTL duration and is hard deleted from the online store. The deleted record is added to the offline store, so the history for training is kept.",
  "optionNotes": [
   "Correct: automatic expiry online, history kept offline.",
   "Wrong: works, but custom code the TTL feature makes unnecessary.",
   "Wrong: this deletes the history and does not touch the online store.",
   "Wrong: disruptive and loses the history."
  ],
  "visual": {"use": "feature-store-stores", "map": ["online", null, "offline", null]},
  "library": ["feature-store"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-time-to-live.html"]
 },
 {
  "id": "q-1.1.9-07", "skill": "1.1.9", "type": "single",
  "question": "An engineer creates a feature group with the offline store in Apache Iceberg table format. Creation fails. The event time feature is defined with the Fractional type. What should the engineer change?",
  "options": [
   "Define the event time feature with the String type.",
   "Disable the online store for the feature group so that the offline store accepts the Fractional type.",
   "Remove the event time feature, because Iceberg tables track time on their own through snapshots.",
   "Define the event time feature with the Integral type, holding the epoch time in milliseconds."
  ],
  "answer": [0],
  "hint": "Iceberg feature groups have a specific requirement for the event time type.",
  "explanation": "For feature groups in Iceberg table format, the event time feature must be of type String; otherwise the feature group cannot be created. Iceberg is the recommended format because it supports compaction of small files for faster queries.",
  "optionNotes": [
   "Correct: Iceberg requires a String event time.",
   "Wrong: the requirement comes from the Iceberg table format of the offline store, not from the online store.",
   "Wrong: every feature group needs an event time feature.",
   "Wrong: Iceberg feature groups require String, not Integral."
  ],
  "visual": {"use": "feature-store-stores", "map": [null, "offline", "offline", null]},
  "library": ["feature-store"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-create-feature-group.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-storage-configurations-offline-store.html"]
 },
 {
  "id": "q-1.1.9-08", "skill": "1.1.9", "type": "single",
  "question": "A recommendation service stores a list of each user's last 20 viewed product IDs as one feature and needs very low-latency reads. Which online store configuration supports this?",
  "options": [
   "The InMemory online store tier with a List collection type feature",
   "The Standard online store tier with a String feature that holds JSON",
   "An offline-only feature group in Iceberg format with a list column",
   "The Standard online store tier with 20 separate String features"
  ],
  "answer": [0],
  "hint": "Only one tier supports collection types.",
  "explanation": "The InMemory tier, powered by Amazon ElastiCache (Redis OSS), supports very low-latency retrieval and is the only online store tier that supports collection types: list, set, and vector.",
  "optionNotes": [
   "Correct: native list feature with very low latency.",
   "Wrong: works as a workaround, but needs parsing on every read and is not a native collection.",
   "Wrong: the offline store is for training, not low-latency reads.",
   "Wrong: clumsy to maintain and not a collection."
  ],
  "visual": {"use": "feature-store-stores", "map": ["inmemory", "online", "offline", "online"]},
  "library": ["feature-store"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-collection-types.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-storage-configurations-online-store.html"]
 },
 {
  "id": "q-1.1.9-09", "skill": "1.1.9", "type": "single",
  "question": "A feature group with the Standard online store receives a steady, predictable 2,000 writes per second around the clock. The team wants the lowest cost for this traffic. Which throughput mode should the team use?",
  "options": [
   "Provisioned throughput mode",
   "On-demand throughput mode",
   "InMemory throughput mode",
   "Offline-only throughput mode"
  ],
  "answer": [0],
  "hint": "Match the pricing model to the traffic pattern.",
  "explanation": "Feature Store offers on-demand and provisioned throughput modes. On-demand suits less predictable traffic, and provisioned suits consistent, predictable traffic. Provisioned mode works with offline-only feature groups or the Standard storage type.",
  "optionNotes": [
   "Correct: steady traffic fits provisioned capacity.",
   "Wrong: on-demand fits unpredictable traffic.",
   "Wrong: InMemory is a storage tier, not a throughput mode.",
   "Wrong: offline-only is a storage configuration, not a throughput mode."
  ],
  "visual": {"use": "feature-store-stores", "map": ["online", "online", "inmemory", "offline"]},
  "library": ["feature-store"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-throughput-mode.html"]
 },
 {
  "id": "q-1.1.9-10", "skill": "1.1.9", "type": "single",
  "question": "A feature group holds 300 user features, but only two of them, last_login and click_count, change on most writes. Sending the full record on every update is costly. Which online store option lets the team write only the changed features?",
  "options": [
   "The Standard_V2 tier with the UpdateRecord operation",
   "The Standard tier with the PutRecord operation and the full record",
   "The offline store with Iceberg compaction turned on for the table",
   "A TtlDuration that expires unchanged features from the online store"
  ],
  "answer": [0],
  "hint": "One tier supports partial updates.",
  "explanation": "The Standard_V2 tier supports partial updates to individual features with the UpdateRecord operation, so only the changed features are written, which lowers write cost and latency for wide records.",
  "optionNotes": [
   "Correct: feature-level partial updates.",
   "Wrong: PutRecord on the Standard tier writes the full record.",
   "Wrong: compaction speeds up offline queries; it does not change online writes.",
   "Wrong: TTL expires whole records; it does not update features."
  ],
  "visual": {"use": "feature-store-stores", "map": ["standardv2", "online", "offline", "online"]},
  "library": ["feature-store"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-storage-configurations-online-store.html"]
 },
 {
  "id": "q-1.1.9-11", "skill": "1.1.9", "type": "multi",
  "question": "An ML platform team documents the supported ways to ingest data into SageMaker Feature Store. Which methods should the team list? (Select THREE.)",
  "options": [
   "The PutRecord API, including from streaming sources such as Kinesis or Kafka",
   "Batch ingestion with the Feature Store Spark connector",
   "Exporting a SageMaker Data Wrangler flow to Feature Store",
   "Copying Parquet files into the offline store's S3 prefix to update the online store",
   "Running a Glue crawler on the feature group's online store",
   "Pointing Amazon Athena INSERT INTO statements at the online store"
  ],
  "answer": [0, 1, 2],
  "hint": "Feature Store has one ingestion API plus two integrations.",
  "explanation": "Feature Store ingests records through the PutRecord API, for batches or streaming sources, through the Spark connector for batch ingestion, and through Data Wrangler's export to Feature Store.",
  "optionNotes": [
   "Correct: the core ingestion API.",
   "Correct: distributed batch ingestion.",
   "Correct: built-in Data Wrangler integration.",
   "Wrong: the online store is not loaded from offline store files.",
   "Wrong: crawlers catalog S3 data; they do not ingest records.",
   "Wrong: Athena queries the offline store; it cannot write to the online store."
  ],
  "visual": {"use": "feature-store-stores", "map": ["online", "offline", "online", "offline", null, "offline"]},
  "library": ["feature-store"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-ingest-data.html"]
 }
]);
