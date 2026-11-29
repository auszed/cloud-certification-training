addQuestions([
 {
  "id": "q-3.1.3-01",
  "skill": "3.1.3",
  "type": "single",
  "question": "A company has trained an XGBoost model that classifies insurance claims. A claims application calls the model synchronously and waits for the result. Requests arrive unpredictably, from a few dozen to a few hundred per day, with hours of no traffic. Each payload is about 200 KB, inference takes less than 1 second, and the application can tolerate an occasional delay of a few seconds. Which deployment option will meet these requirements MOST cost-effectively?",
  "options": [
   "Deploy the model to a SageMaker AI real-time endpoint on a single ml.m5.large instance.",
   "Deploy the model to a SageMaker AI Serverless Inference endpoint.",
   "Deploy the model to a SageMaker AI Asynchronous Inference endpoint that scales to zero.",
   "Run a SageMaker AI Batch Transform job every hour on the accumulated claims."
  ],
  "answer": [1],
  "hint": "Traffic has long idle periods and the caller waits for the answer. Which option does not bill for idle compute?",
  "explanation": "Serverless Inference serves synchronous requests, scales to zero between bursts, and bills only for processing time. The 200 KB payload and sub-second inference are well within its limits (4 MB, 60 seconds), and the occasional cold start is acceptable to the application.",
  "optionNotes": [
   "Wrong: a real-time endpoint keeps its instance running and billed through the idle hours.",
   "Correct: synchronous, pay per use, scales to zero, and the cold-start delay is acceptable.",
   "Wrong: asynchronous inference writes results to S3 and notifies later. The application needs the answer in the same call.",
   "Wrong: batch transform is offline. Claims would wait up to an hour, and the application cannot get a synchronous answer."
  ],
  "visual": {"use": "sm-inference", "map": ["realtime", "serverless", "async", "batch"]},
  "library": ["sagemaker-serverless", "sagemaker-realtime"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html"]
 },
 {
  "id": "q-3.1.3-02",
  "skill": "3.1.3",
  "type": "single",
  "question": "A media company runs a computer vision model that analyzes user-uploaded videos. Each request contains a video file of up to 800 MB, and processing takes 10 to 25 minutes. Users expect an email notification with results within about 30 minutes of upload. Uploads stop completely at night, and the company wants to avoid paying for idle instances. Which solution meets these requirements?",
  "options": [
   "Deploy the model to a SageMaker AI real-time endpoint and invoke it with response streaming.",
   "Deploy the model to a SageMaker AI Serverless Inference endpoint with Provisioned Concurrency.",
   "Deploy the model to a SageMaker AI Asynchronous Inference endpoint, configure an Amazon SNS topic for completion notifications, and set the auto scaling minimum capacity to 0.",
   "Run a SageMaker AI Batch Transform job each night on the videos uploaded that day."
  ],
  "answer": [2],
  "hint": "Compare each option's payload and processing-time limits with an 800 MB file and 25 minutes of processing.",
  "explanation": "Asynchronous Inference queues requests, accepts payloads up to 1 GB, and allows processing for up to 1 hour. Results are written to S3, and SNS sends success or error notifications. With a minimum capacity of 0, the endpoint scales in to zero instances when the queue is empty.",
  "optionNotes": [
   "Wrong: real-time endpoints accept payloads up to 25 MB and run for up to 60 seconds (8 minutes with streaming).",
   "Wrong: Serverless Inference accepts payloads up to 4 MB and runs for up to 60 seconds. Provisioned Concurrency also bills while idle.",
   "Correct: 1 GB payloads, up to 1 hour of processing, SNS notifications, and scale to zero overnight.",
   "Wrong: a nightly job would miss the 30-minute expectation for daytime uploads."
  ],
  "visual": {"use": "sm-inference", "map": ["realtime", "serverless", "async", "batch"]},
  "library": ["sagemaker-async", "sagemaker-batch"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference-autoscale.html"]
 },
 {
  "id": "q-1.2.7-01",
  "skill": "1.2.7",
  "type": "single",
  "question": "A company is building a RAG assistant with Amazon Bedrock Knowledge Bases over 3,000 long technical manuals stored in Amazon S3. The data source uses default chunking. Users report that answers quote the right sentence but miss the surrounding procedure steps, which appear in the same section of the manual. The company wants precise retrieval matches while giving the FM the broader section context. Which change will meet these requirements?",
  "options": [
   "Re-create the data source with hierarchical chunking that uses small child chunks and larger parent chunks, and sync it.",
   "Increase the number of retrieved results from 5 to 50 in the RetrieveAndGenerate request.",
   "Switch to an embedding model with a larger vector dimension and sync the data source again.",
   "Fine-tune the FM on the manuals so that it memorizes the procedures."
  ],
  "answer": [0],
  "hint": "The search already finds the right sentence. The problem is how much text comes back with it.",
  "explanation": "Hierarchical chunking embeds small child chunks for precise matching, then replaces retrieved child chunks with their parent chunks so the FM receives the whole section. The chunking strategy cannot be changed after a data source is created, so the data source must be re-created and synced.",
  "optionNotes": [
   "Correct: child chunks keep matches precise, and parent chunks return the surrounding procedure.",
   "Wrong: more results add more small, often unrelated fragments and tokens, not the missing section context.",
   "Wrong: a different embedding model changes similarity scores, not the boundaries of what each chunk contains.",
   "Wrong: fine-tuning is costly, goes stale when manuals change, cannot cite sources, and does not change retrieval."
  ],
  "visual": {"use": "rag-pipeline", "focus": "chunk", "map": ["chunk", "retrieve", "embed", null], "labels": [null, null, null, "Fine-tune the FM"]},
  "library": ["chunking", "bedrock-knowledge-bases"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-customize-ingestion.html"]
 },
 {
  "id": "q-2.1.2-01",
  "skill": "2.1.2",
  "type": "single",
  "question": "A pharmaceutical company wants an FM that understands its internal terminology for compounds, assays, and trial phases. The company has 40 GB of unlabeled internal research reports and no labeled question-answer examples. General-purpose models often misinterpret the terms. The company plans to tune the model for specific tasks later. Which customization approach should the company use FIRST?",
  "options": [
   "Supervised fine-tuning with the research reports as the training dataset.",
   "Continued pre-training on the unlabeled research reports.",
   "Model distillation from a larger teacher model.",
   "Reinforcement fine-tuning with reward functions that score correct use of the terminology."
  ],
  "answer": [1],
  "hint": "Look at the kind of data the company has, and which method can learn from that kind of data.",
  "explanation": "Continued pre-training extends a model's pre-training on raw, unlabeled domain text so that it learns domain vocabulary and knowledge. It is typically followed by supervised fine-tuning for specific tasks. For Amazon Nova models, continued pre-training is available through SageMaker AI.",
  "optionNotes": [
   "Wrong: supervised fine-tuning needs labeled prompt-response pairs, which the company does not have.",
   "Correct: learns domain language from a large unlabeled corpus and prepares the model for later task tuning.",
   "Wrong: distillation copies a teacher model's behavior into a smaller model. The teacher does not know the terminology either.",
   "Wrong: reinforcement fine-tuning optimizes responses against reward functions. It does not teach vocabulary from raw domain text."
  ],
  "visual": {"use": "fm-customization", "map": ["sft", "cpt", "distill", "rft"]},
  "library": ["continued-pretraining", "supervised-fine-tuning"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/nova-hp-training.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html"]
 },
 {
  "id": "q-2.1.5-01",
  "skill": "2.1.5",
  "type": "multi",
  "question": "A company's HR assistant uses an FM on Amazon Bedrock to answer employee policy questions. The policies are PDF files in Amazon S3 that change every week. Answers must reflect the latest policies and cite the source document. The company wants to avoid retraining models. Which combination of steps will meet these requirements? (Select TWO.)",
  "options": [
   "Create an Amazon Bedrock knowledge base with the S3 bucket as its data source, and answer questions with the RetrieveAndGenerate API.",
   "Start an ingestion job to sync the data source whenever policy files change in the S3 bucket.",
   "Fine-tune the FM every week on the updated policy documents.",
   "Run continued pre-training every month on all policy documents.",
   "Increase the temperature inference parameter so that the FM generates more complete answers."
  ],
  "answer": [0, 1],
  "hint": "One step connects the FM to the documents. The other keeps that connection current.",
  "explanation": "A knowledge base retrieves relevant policy chunks at query time, and RetrieveAndGenerate returns answers with citations, so no model is retrained. Syncing the data source with an ingestion job after files change re-indexes new and updated documents, so answers reflect the latest policies.",
  "optionNotes": [
   "Correct: RAG grounds answers in the policy files and returns source citations.",
   "Correct: an ingestion job re-indexes changed files so that retrieval stays current.",
   "Wrong: weekly fine-tuning is costly, always lags the latest change, and cannot cite sources.",
   "Wrong: continued pre-training is the most expensive option, is never current, and gives no citations.",
   "Wrong: temperature controls randomness, not knowledge. Higher values increase the risk of hallucination."
  ],
  "visual": {"use": "fm-customization", "map": ["rag", "rag", "sft", "cpt", null]},
  "library": ["bedrock-knowledge-bases"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html"]
 },
 {
  "id": "q-1.1.4-01",
  "skill": "1.1.4",
  "type": "multi",
  "question": "An ecommerce company wants to use the number of products each user viewed in the last 10 minutes as a feature for a real-time recommendation model. Clickstream events arrive continuously from the website. The feature must be available for online inference within 1 minute of each event. Which combination of services should the company use to ingest the events and compute the feature? (Select TWO.)",
  "options": [
   "Amazon Kinesis Data Streams to ingest the clickstream events.",
   "Amazon Managed Service for Apache Flink to compute the 10-minute rolling count and write it to the SageMaker Feature Store online store.",
   "An AWS Glue ETL job that runs every hour to aggregate the events in Amazon S3.",
   "Amazon Athena queries that run on a schedule over the raw events in Amazon S3.",
   "AWS Glue DataBrew recipe jobs that run on a schedule."
  ],
  "answer": [0, 1],
  "hint": "A 1-minute freshness target rules out anything that runs on a schedule.",
  "explanation": "Kinesis Data Streams ingests events within seconds. Managed Service for Apache Flink keeps state across a sliding 10-minute window and writes the updated count to the Feature Store online store with the PutRecord API, so the model reads a fresh value at inference time.",
  "optionNotes": [
   "Correct: real-time ingestion with low latency and support for multiple consumers.",
   "Correct: stateful windowed aggregation, written to the online store for low-latency lookups.",
   "Wrong: an hourly batch job cannot meet a 1-minute freshness requirement.",
   "Wrong: scheduled queries are batch processing, so results would be minutes to hours old.",
   "Wrong: DataBrew is a visual batch data-preparation tool, not a stream processor."
  ],
  "visual": {
   "kind": "flow",
   "title": "Real-time feature pipeline",
   "nodes": [
    {"id": "web", "label": "Website clickstream"},
    {"id": "kds", "label": "Kinesis Data Streams"},
    {"id": "flink", "label": "Managed Service for Apache Flink", "sub": "10-minute sliding window"},
    {"id": "fs", "label": "Feature Store online store"},
    {"id": "model", "label": "Real-time endpoint"}
   ],
   "focus": "flink",
   "map": ["kds", "flink", null, null, null],
   "labels": [null, null, "Glue job every hour", "Scheduled Athena query", "Scheduled DataBrew job"]
  },
  "library": ["kinesis-data-streams", "managed-flink", "feature-store"],
  "refs": ["https://docs.aws.amazon.com/streams/latest/dev/introduction.html", "https://docs.aws.amazon.com/managed-flink/latest/java/what-is.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-ingest-data.html"]
 },
 {
  "id": "q-1.1.2-01",
  "skill": "1.1.2",
  "type": "multi",
  "question": "A bank stores ML training datasets and model artifacts in an Amazon S3 bucket. New objects are read often for 30 days, read a few times during the next 5 months for model audits, and then rarely read again. Regulations require every object to be kept for 7 years, and no user, including administrators and the root user, may delete or overwrite an object during that time. After 6 months, a retrieval time of up to 48 hours is acceptable. Which combination of steps will meet these requirements MOST cost-effectively? (Select TWO.)",
  "options": [
   "Create an S3 Lifecycle rule that transitions objects to S3 Standard-IA after 30 days and to S3 Glacier Deep Archive after 180 days.",
   "Enable S3 Object Lock on the bucket with a default retention period of 7 years in governance mode.",
   "Enable S3 Object Lock on the bucket with a default retention period of 7 years in compliance mode.",
   "Enable S3 Versioning with MFA Delete, and deny s3:DeleteObject to all IAM roles in the bucket policy.",
   "Copy the objects to Amazon EFS and use EFS lifecycle management to move them to the EFS Archive storage class."
  ],
  "answer": [0, 2],
  "hint": "Split the requirements into a cost part and a retention part. For the retention part, check who can override each protection.",
  "explanation": "There are two separate needs. An S3 Lifecycle rule lowers cost as data ages: Standard-IA while audits still read the objects, then Glacier Deep Archive, the lowest-cost class, whose restores fit the 48-hour window. S3 Object Lock in compliance mode makes each object version write-once-read-many: no user, including the root user, can delete or overwrite it or shorten its retention. Object Lock protection is kept through Lifecycle transitions between storage classes.",
  "optionNotes": [
   "Correct: Standard-IA cuts cost while audits still read the data, and Glacier Deep Archive is the lowest-cost class, with restores that complete within 48 hours.",
   "Wrong: in governance mode, users with the s3:BypassGovernanceRetention permission can delete objects or shorten retention, so administrators could still delete data.",
   "Correct: in compliance mode, no user, including the root user, can overwrite or delete a locked version, and its retention period cannot be shortened.",
   "Wrong: MFA Delete adds a second factor, but the bucket owner can still delete versions with an MFA code, and administrators can change the bucket policy.",
   "Wrong: EFS is a shared file system for compute, costs more than S3 archive storage, and cannot stop administrators from deleting files."
  ],
  "visual": {"use": "s3-retention", "map": ["lifecycle", "governance", "compliance", "mfa", "efs"]},
  "library": ["s3-storage-classes", "s3-object-lock"],
  "refs": ["https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html", "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock-managing.html", "https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html"]
 },
 {
  "id": "q-1.1.3-01",
  "skill": "1.1.3",
  "type": "single",
  "question": "A logistics company streams GPS events from 20,000 delivery trucks into an Amazon Kinesis data stream that uses provisioned capacity mode with 20 shards. The events feed features for an ETA prediction model. Producers use the truck's operating region as the partition key, and the company operates in 3 regions. Producers receive ProvisionedThroughputExceededException errors. Amazon CloudWatch shows 3 shards at their write limit while the other 17 shards are almost idle. The total write rate is well below the capacity of 20 shards. Which change will resolve the errors?",
  "options": [
   "Change the partition key to a high-cardinality value, such as the truck ID.",
   "Reshard the stream to 40 shards with the UpdateShardCount API and keep the current producer code.",
   "Register each consuming application as an enhanced fan-out consumer of the stream.",
   "Increase the stream's data retention period from 24 hours to 7 days to absorb bursts."
  ],
  "answer": [0],
  "hint": "Look at how Kinesis decides which shard receives each record.",
  "explanation": "Kinesis Data Streams maps each record to a shard with an MD5 hash of its partition key, and each shard has its own write limit. With only 3 distinct keys, every write lands on 3 hot shards while the rest sit idle. A high-cardinality key, such as the truck ID, spreads records across all 20 shards, so the existing capacity is used. Records for one truck stay in order because they share a key.",
  "optionNotes": [
   "Correct: thousands of distinct truck IDs hash evenly across all 20 shards.",
   "Wrong: each of the 3 keys still hashes to a single shard, so at most 3 shards receive writes no matter how many shards exist.",
   "Wrong: enhanced fan-out adds dedicated read throughput for each consumer. These errors are write throttling on the producer side.",
   "Wrong: retention controls how long records stay readable, not how fast a shard accepts writes."
  ],
  "visual": {
   "kind": "flow",
   "title": "How records reach shards",
   "nodes": [
    {"id": "producers", "label": "20,000 trucks (producers)"},
    {"id": "key", "label": "Partition key", "sub": "MD5 hash picks one shard per key"},
    {"id": "shards", "label": "20 shards", "sub": "each shard has its own write limit"},
    {"id": "consumers", "label": "Consumers", "sub": "feature pipeline for the ETA model"}
   ],
   "focus": "key",
   "map": ["key", "shards", "consumers", null],
   "labels": [null, null, null, "Longer retention period"]
  },
  "library": ["kinesis-data-streams"],
  "refs": ["https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html", "https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html"]
 },
 {
  "id": "q-1.1.5-01",
  "skill": "1.1.5",
  "type": "single",
  "question": "A retail company stores 3 years of clickstream data in Amazon S3 as uncompressed CSV files, about 2 TB per month. Data scientists use Amazon Athena to build training datasets. Almost every query filters on a range of a few days and selects 5 of the 200 columns. Athena costs are high because each query scans large amounts of data. Which change will MOST reduce the amount of data that each query scans?",
  "options": [
   "Compress the CSV files with gzip and partition them by event date.",
   "Convert the data to Apache Parquet and partition it by event date.",
   "Convert the data to JSON Lines and partition it by event date.",
   "Convert the data to Apache Avro and partition it by event date."
  ],
  "answer": [1],
  "hint": "All four options partition by date. Compare how each format stores the 200 columns.",
  "explanation": "Partitioning by date limits the S3 prefixes that Athena reads to the queried days. A columnar format such as Parquet (or ORC) stores each column separately, so Athena reads only the 5 referenced columns, and per-column compression with min/max statistics skips even more data. Row-based formats force Athena to read every column of every row in the partitions, however well they are compressed.",
  "optionNotes": [
   "Wrong: gzip shrinks the files, but CSV is row-based, so Athena still reads all 200 columns of every row in the selected partitions.",
   "Correct: partitions limit the days scanned, and columnar Parquet reads only the 5 columns that the query needs.",
   "Wrong: JSON Lines is row-based and repeats every field name in each record, so it scans even more data than CSV.",
   "Wrong: Avro is compact and splittable, but it is row-based, so every column is still read."
  ],
  "visual": {"use": "data-formats", "map": ["csv", "parquet", "json", "avro"]},
  "library": ["columnar-formats", "athena"],
  "refs": ["https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html", "https://docs.aws.amazon.com/athena/latest/ug/partitions.html"]
 },
 {
  "id": "q-1.1.7-01",
  "skill": "1.1.7",
  "type": "single",
  "question": "A legal research company has generated embeddings for 1.5 billion archived case-file passages. Analysts search the archive about 200 times per day from an internal tool, and response times under 1 second are acceptable. The company wants the lowest cost for storing and querying the vectors and does not want to provision or manage clusters, instances, or capacity. Which solution meets these requirements?",
  "options": [
   "Store the embeddings in a vector index in an Amazon S3 vector bucket.",
   "Store the embeddings in an Amazon OpenSearch Serverless vector search collection.",
   "Store the embeddings in an Amazon OpenSearch Service domain with k-NN indexes on memory-optimized nodes.",
   "Store the embeddings in Amazon RDS for PostgreSQL with the pgvector extension and an HNSW index."
  ],
  "answer": [0],
  "hint": "Weigh how often the archive is queried, and the latency it needs, against how each store is billed.",
  "explanation": "S3 Vectors is purpose-built, pay-per-use vector storage with no infrastructure to provision. It answers infrequent queries in under a second (as low as about 100 ms for frequent ones), and one vector index holds up to 2 billion vectors, so it is the lowest-cost fit for a large, rarely queried archive. OpenSearch fits better when an application needs high query rates, consistently very low latency, or features such as aggregations and faceted search.",
  "optionNotes": [
   "Correct: pay-per-use vector storage with nothing to manage, and sub-second queries suit 200 searches a day.",
   "Wrong: there is no cluster to manage, but OpenSearch Serverless is built for high query rates and bills for its compute capacity (OCUs), which costs more for a rarely queried archive.",
   "Wrong: you must size and manage the domain and its nodes, and keeping 1.5 billion vectors on memory-optimized nodes is expensive.",
   "Wrong: you manage the database instance, and one PostgreSQL instance is a poor, costly fit for 1.5 billion vectors."
  ],
  "visual": {"use": "vector-stores", "map": ["s3v", "oss", "osd", "pg"]},
  "library": ["s3-vectors", "opensearch-vector", "pgvector"],
  "refs": ["https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html", "https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-limitations.html"]
 },
 {
  "id": "q-1.1.9-01",
  "skill": "1.1.9",
  "type": "single",
  "question": "A company stores customer features in an Amazon SageMaker Feature Store feature group that has both the online store and the offline store enabled. Production endpoints read the latest values from the online store. The ML team must backfill 3 years of historical feature values, about 4 billion rows in Parquet files in Amazon S3, to build point-in-time training datasets. The historical records must not be written to the online store, and the backfill must finish as quickly and cost-effectively as possible. Which solution meets these requirements?",
  "options": [
   "Run an AWS Lambda function for each Parquet file that calls the PutRecord API once for every row.",
   "Run a Spark job with the Feature Store Spark connector and call ingest_data with target_stores=[\"OfflineStore\"].",
   "Run a Spark job with the Feature Store Spark connector and call ingest_data without setting the target_stores parameter.",
   "Create a second feature group with only the online store enabled, and ingest the historical rows into it."
  ],
  "answer": [1],
  "hint": "Training needs the full history. The production endpoints need only the latest values.",
  "explanation": "The Feature Store Spark connector has three ingestion modes. With target_stores=[\"OfflineStore\"], it batch-writes the dataframe directly into the offline store (S3 with an AWS Glue Data Catalog table). That is the fastest way to load a large history, and it leaves the online store untouched. The default mode first ingests into the online store with PutRecord and then into the offline store, and per-row PutRecord calls do not scale to billions of rows.",
  "optionNotes": [
   "Wrong: billions of single-record PutRecord calls are slow and costly, Lambda has a 15-minute timeout, and PutRecord also writes to the online store.",
   "Correct: the connector batch-ingests the dataframe directly into the offline store and does not update the online store.",
   "Wrong: by default, the connector writes to the online store first with PutRecord, then to the offline store. It is slower and sends the history to the online store.",
   "Wrong: the online store keeps only the latest record for each record ID, so the history would be lost, and training queries need the offline store."
  ],
  "visual": {
   "kind": "flow",
   "title": "Backfill history into the offline store",
   "nodes": [
    {"id": "s3", "label": "Parquet history in S3"},
    {"id": "spark", "label": "Feature Store Spark connector", "sub": "ingest_data with target_stores=[\"OfflineStore\"]"},
    {"id": "offline", "label": "Offline store", "sub": "S3 + Glue table, full history"},
    {"id": "athena", "label": "Athena point-in-time query", "sub": "training dataset"}
   ],
   "focus": "spark",
   "map": [null, "spark", null, null],
   "labels": ["Lambda calls PutRecord per row", null, "Default ingest_data (online store first)", "Online-only feature group"]
  },
  "library": ["feature-store", "athena"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/batch-ingestion-spark-connector-setup.html"]
 },
 {
  "id": "q-1.2.1-01",
  "skill": "1.2.1",
  "type": "single",
  "question": "A data scientist at an insurance company has imported a 25 GB claims dataset into Amazon SageMaker Data Wrangler. Before building features, the data scientist wants a quick assessment that flags missing values, duplicate rows, and outliers, warns about possible target leakage, and estimates how well a model could predict the target column. The final transformations must then run every week as a step in an existing SageMaker Pipelines workflow. Which solution meets these requirements with the LEAST development effort?",
  "options": [
   "Run an AWS Glue DataBrew profile job on the dataset, then schedule a DataBrew recipe job with the transformations.",
   "Create a Data Quality and Insights Report in Data Wrangler for the target column, then export the flow to SageMaker Pipelines.",
   "Write PySpark code in an Amazon EMR notebook to compute the statistics, then schedule the notebook with a cron job on the primary node.",
   "Build an AWS Glue Studio job with an Evaluate Data Quality transform, and write DQDL rules for each column."
  ],
  "answer": [1],
  "hint": "Look for the option that covers the ML-specific checks (target leakage, predictive power) and the Pipelines integration together.",
  "explanation": "The Data Wrangler Data Quality and Insights Report analyzes an imported dataset in one step: missing values, duplicate rows, anomalous samples and outliers, and, when you select a target column, target leakage and a quick model that estimates the expected prediction quality. The finished data flow can be exported to SageMaker Pipelines (or to Feature Store, Amazon S3, or Python code), so the same transformations run every week without being rewritten.",
  "optionNotes": [
   "Wrong: a profile job reports column statistics, but it does not check for target leakage or estimate model quality, and the recipe job would run outside the Pipelines workflow.",
   "Correct: the report covers missing values, duplicates, outliers, target leakage, and a quick model, and the flow exports directly to SageMaker Pipelines.",
   "Wrong: hand-written statistics and cron scheduling take far more effort, and the job runs outside the Pipelines workflow.",
   "Wrong: DQDL rules check conditions that you write in advance. They do not detect target leakage or estimate how predictive the data is."
  ],
  "visual": {"use": "data-prep-tools", "map": ["databrew", "dw", "emr", "glue"]},
  "library": ["data-wrangler", "glue-databrew"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-data-insights.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-export-data-flow.html"]
 },
 {
  "id": "q-1.2.4-01",
  "skill": "1.2.4",
  "type": "single",
  "question": "An ML engineer is training a linear regression model to predict customer lifetime value. One input feature, annual purchase amount, is strongly right-skewed: most customers spend between $50 and $500 a year, but a few spend more than $500,000. The values span several orders of magnitude, and the few largest values dominate the model's fit. Which transformation should the engineer apply to this feature?",
  "options": [
   "Apply min-max scaling so that every value falls between 0 and 1.",
   "One-hot encode the purchase amount so that each distinct amount becomes its own column.",
   "Apply a log transformation, such as log(1 + amount), to the purchase amount.",
   "Bin the purchase amount into two buckets: below and above the median."
  ],
  "answer": [2],
  "hint": "Ask which transformation changes the shape of the distribution, not just its range.",
  "explanation": "A log transformation is the standard fix for positive, right-skewed values that span orders of magnitude, such as income, prices, and counts. It turns multiplicative differences into additive ones, so the distribution becomes closer to symmetric and the largest values no longer dominate a linear model. Min-max scaling and standardization change the range but keep the skewed shape. Use log(1 + x) when values can be 0. In Data Wrangler, a Custom formula transform with the Spark SQL expression log1p(amount) creates the feature.",
  "optionNotes": [
   "Wrong: min-max scaling keeps the same skewed shape, and the extreme values push almost every other customer close to 0.",
   "Wrong: one-hot encoding is for categories. Encoding a continuous amount creates thousands of sparse columns and loses the ordering.",
   "Correct: a log transform compresses large values and spreads out small ones, which reduces the skew and the pull of extreme values.",
   "Wrong: two bins throw away almost all the information in the feature, including the difference between $600 and $500,000."
  ],
  "visual": {"use": "feature-transforms", "map": ["minmax", "onehot", "log", "binning"]},
  "library": ["feature-transforms", "data-wrangler"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html"]
 },
 {
  "id": "q-1.2.5-01",
  "skill": "1.2.5",
  "type": "single",
  "question": "An online furniture retailer has 2 million product photos in Amazon S3. The company wants customers to type a description, such as \"mid-century walnut coffee table\", and see products that look like the description, even when the product listing text does not contain those words. The company wants to build the search with Amazon Bedrock and a vector store. Which approach meets these requirements?",
  "options": [
   "Embed the product listing text with Amazon Titan Text Embeddings V2, and search with an embedding of the query text.",
   "Embed the product photos and the query text with Amazon Titan Multimodal Embeddings G1, and run a similarity search.",
   "Tag each photo with Amazon Rekognition DetectLabels, and run keyword searches on the stored labels.",
   "Fine-tune a text generation model on the product catalog, and prompt it to return matching product IDs."
  ],
  "answer": [1],
  "hint": "The match must be made on what the products look like, starting from words that the customer types.",
  "explanation": "Amazon Titan Multimodal Embeddings G1 translates text, images, or both into embeddings in a shared semantic space. Embedding every photo, storing the vectors, and embedding the customer's text with the same model lets a similarity search return photos whose content matches the description, whatever the listing text says. Output vectors have 1,024 dimensions by default, and 384 or 256 dimensions are available to cut storage cost.",
  "optionNotes": [
   "Wrong: text embeddings capture only what the listing text says, so products that look right but are described differently are missed.",
   "Correct: photos and text are embedded into the same vector space, so a text query finds visually similar photos.",
   "Wrong: generic labels such as Table or Furniture rarely capture style details like mid-century or walnut, and keyword matching misses synonyms.",
   "Wrong: a generative model cannot reliably recall 2 million products, can invent IDs, and must be retrained whenever the catalog changes."
  ],
  "visual": {
   "kind": "flow",
   "title": "Text-to-image search with multimodal embeddings",
   "nodes": [
    {"id": "photos", "label": "Product photos in S3"},
    {"id": "embed", "label": "Multimodal embedding model", "sub": "images and text share one vector space"},
    {"id": "store", "label": "Vector store", "sub": "one vector per photo"},
    {"id": "query", "label": "Query text, embedded with the same model"},
    {"id": "results", "label": "Nearest photos returned"}
   ],
   "focus": "embed",
   "map": [null, "embed", null, null],
   "labels": ["Text-only embeddings of listings", null, "Rekognition labels + keyword search", "Fine-tuned text generator"]
  },
  "library": ["embeddings"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/titan-multiemb-models.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html"]
 },
 {
  "id": "q-1.2.8-01",
  "skill": "1.2.8",
  "type": "single",
  "question": "A healthcare company stores 5 million English call-center transcripts as text files in Amazon S3. Before the transcripts are used to fine-tune a summarization model, every name, phone number, address, and credit card number must be replaced with a placeholder that shows the entity type, such as [NAME]. The company wants a managed solution with the LEAST development effort. Which solution meets these requirements?",
  "options": [
   "Run Amazon Macie sensitive data discovery jobs on the bucket to locate the PII and redact it in each transcript.",
   "Encrypt the transcripts with an AWS KMS customer managed key before the fine-tuning job reads them.",
   "Run an Amazon Comprehend asynchronous PII redaction job that replaces each entity with its entity type.",
   "Write an AWS Lambda function that uses regular expressions to find and replace each type of PII."
  ],
  "answer": [2],
  "hint": "Finding the PII is not enough here. The output must be a rewritten copy of each transcript.",
  "explanation": "Amazon Comprehend detects PII entities in English or Spanish text. An asynchronous PII job with Mode set to ONLY_REDACTION writes a copy of each input document to the S3 output location with every entity redacted. With MaskMode set to REPLACE_WITH_PII_ENTITY_TYPE, \"Jane Doe\" becomes \"[NAME]\", which keeps the sentence structure that the summarization model needs while removing the personal data.",
  "optionNotes": [
   "Wrong: Macie discovers and reports sensitive data in S3 as findings. It does not rewrite objects to redact it.",
   "Wrong: encryption protects the data at rest, but the training job decrypts it and still learns from the real PII.",
   "Correct: a managed batch job writes a redacted copy of every document to S3 and replaces each entity with its type, such as [NAME].",
   "Wrong: names and addresses do not follow fixed patterns, so regular expressions miss many entities, and the code must be built and maintained."
  ],
  "visual": {
   "kind": "flow",
   "title": "Redact PII before fine-tuning",
   "nodes": [
    {"id": "raw", "label": "Transcripts in S3", "sub": "English text"},
    {"id": "redact", "label": "Comprehend async PII job", "sub": "Mode ONLY_REDACTION"},
    {"id": "clean", "label": "Redacted copies in S3", "sub": "\"Jane Doe\" becomes [NAME]"},
    {"id": "train", "label": "Fine-tuning dataset"}
   ],
   "focus": "redact",
   "map": [null, null, "redact", null],
   "labels": ["Macie discovery job", "KMS encryption", null, "Regular expressions in Lambda"]
  },
  "library": ["comprehend-pii", "macie"],
  "refs": ["https://docs.aws.amazon.com/comprehend/latest/dg/redact-api-pii.html", "https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html"]
 },
 {
  "id": "q-1.2.9-01",
  "skill": "1.2.9",
  "type": "single",
  "question": "A company wants to fine-tune a foundation model in Amazon Bedrock so that it drafts support replies in the company's approved style. The company has 8,000 resolved support tickets in a relational database, each with the customer's message and the approved agent reply. Which data preparation approach should an ML engineer use?",
  "options": [
   "Write each message and approved reply as one JSON Lines record in the base model's format, split the records into training and validation files, and upload them to S3.",
   "Split the ticket text into chunks, generate embeddings for the chunks, and store the vectors in a knowledge base that the customization job reads during training.",
   "Export the messages and replies into one CSV file with a column for each field, and upload the file to Amazon S3 as the training dataset.",
   "Export only the customer messages as plain text so that the model learns the support vocabulary through continued pre-training."
  ],
  "answer": [0],
  "hint": "First decide which customization method fits a goal about style and task, then which data format its jobs accept.",
  "explanation": "Supervised fine-tuning learns from labeled examples. For Amazon Bedrock model customization, the training data (and, where the model supports it, the validation data) must be .jsonl files in Amazon S3, with one JSON object per line in the format that the base model requires, for example a prompt with its completion, or a conversation with user and assistant turns. A validation file lets you watch validation loss to spot overfitting.",
  "optionNotes": [
   "Correct: Bedrock customization jobs read .jsonl training and validation files from S3, with one labeled prompt-response record per line.",
   "Wrong: chunking and embedding prepare documents for RAG. A customization job reads labeled records from S3, not from a vector store.",
   "Wrong: Bedrock customization jobs require JSON Lines files, not CSV.",
   "Wrong: unlabeled text suits continued pre-training, which teaches domain language, not how to write the approved reply to a message."
  ],
  "visual": {
   "kind": "flow",
   "title": "Prepare data for a Bedrock fine-tuning job",
   "nodes": [
    {"id": "source", "label": "Tickets + approved replies", "sub": "relational database"},
    {"id": "jsonl", "label": "JSON Lines records", "sub": "one prompt-response pair per line"},
    {"id": "split", "label": "Training + validation files"},
    {"id": "s3", "label": "Upload to Amazon S3"},
    {"id": "job", "label": "Model customization job"}
   ],
   "focus": "jsonl",
   "map": ["jsonl", null, null, null],
   "labels": [null, "Chunk + embed into a knowledge base", "Single CSV file", "Messages only, for continued pre-training"]
  },
  "library": ["supervised-fine-tuning", "continued-pretraining"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-prepare.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-model-fine-tuning.html"]
 },
 {
  "id": "q-1.3.1-01",
  "skill": "1.3.1",
  "type": "single",
  "question": "A company runs a nightly AWS Glue ETL job that loads customer transactions from Amazon S3 into a curated dataset used to retrain a churn model. Last month, an upstream change produced files where customer_id was empty in many rows and amount had negative values, and the bad data silently degraded the model. The company wants every job run to check the data and stop before the curated dataset is written when these rules are broken. Which solution meets these requirements with the LEAST operational overhead?",
  "options": [
   "Create a SageMaker Model Monitor data quality monitoring schedule that compares each new curated dataset with a baseline after it is loaded.",
   "Run an AWS Glue crawler after each load, and have an analyst review the inferred schema in the AWS Glue Data Catalog before retraining.",
   "Add an Evaluate Data Quality transform with the rules IsComplete \"customer_id\" and ColumnValues \"amount\" > 0, set to fail the job.",
   "Add an AWS Lambda function, triggered by S3 PUT events on the raw files, that deletes any file that contains a negative amount."
  ],
  "answer": [2],
  "hint": "The check must run inside every job run and be able to stop the write.",
  "explanation": "AWS Glue Data Quality evaluates rules written in Data Quality Definition Language (DQDL) inside the ETL job. IsComplete \"customer_id\" fails when any value is missing, and ColumnValues \"amount\" > 0 fails on amounts that are not positive. In the Evaluate Data Quality transform, the On ruleset failure action can fail the job without loading the target data, so bad data never reaches the curated dataset. The results can also be published to Amazon CloudWatch for alerts.",
  "optionNotes": [
   "Wrong: Model Monitor checks data captured from deployed models against a baseline. It runs after the data has landed, cannot stop the Glue job, and is no longer open to new customers.",
   "Wrong: a crawler infers the schema. Empty IDs and negative amounts still fit the schema, and a manual review adds overhead.",
   "Correct: the rules run inside every job run, and the failure action stops the job before the curated dataset is written.",
   "Wrong: custom code covers only one rule, deleting raw files destroys data, and nothing stops the ETL job itself."
  ],
  "visual": {
   "kind": "flow",
   "title": "Data quality gate inside the ETL job",
   "nodes": [
    {"id": "raw", "label": "Raw files in S3"},
    {"id": "etl", "label": "Glue ETL job"},
    {"id": "dq", "label": "Evaluate Data Quality", "sub": "IsComplete \"customer_id\", ColumnValues \"amount\" > 0"},
    {"id": "curated", "label": "Curated dataset", "sub": "written only when the rules pass"},
    {"id": "train", "label": "Churn model retraining"}
   ],
   "focus": "dq",
   "map": [null, null, "dq", null],
   "labels": ["Model Monitor schedule after the load", "Crawler + manual schema review", null, "Lambda deletes bad files"]
  },
  "library": ["glue-data-quality"],
  "refs": ["https://docs.aws.amazon.com/glue/latest/dg/tutorial-data-quality.html", "https://docs.aws.amazon.com/glue/latest/dg/dqdl.html"]
 },
 {
  "id": "q-1.3.2-01",
  "skill": "1.3.2",
  "type": "single",
  "question": "A manufacturing company has 400,000 unlabeled photos of circuit boards in Amazon S3 and needs a model that classifies each photo into one of 6 defect types. A small team of inspectors can label photos, but labeling all of them would take months. The company has no ML specialists and wants to reduce labeling cost and time as much as possible while keeping label quality high. Which solution meets these requirements?",
  "options": [
   "Have the inspectors label a small set of photos for the 6 defect types in the Amazon Rekognition Custom Labels dataset gallery, then train a Custom Labels model to classify the remaining photos.",
   "Have 3 inspectors label each of the 400,000 photos, take the majority label, and then train an image classification model in SageMaker AI.",
   "Call Amazon Rekognition DetectLabels for every photo, and store the returned labels as the training labels.",
   "Prompt a foundation model in Amazon Bedrock to describe each photo, and use the descriptions as training labels without review."
  ],
  "answer": [0],
  "hint": "Think about which option needs the fewest photos labeled by a person, without giving up human-checked labels.",
  "explanation": "Amazon Rekognition Custom Labels builds on models already trained on tens of millions of images, so it needs only a small labeled set, typically a few hundred images, instead of thousands. The inspectors assign image-level labels in the Custom Labels dataset gallery, or sort photos into one S3 folder per defect type and let Custom Labels assign the folder names as labels. The trained model then classifies the remaining photos. Human labels on the small set keep quality high, and no ML expertise is needed. SageMaker Ground Truth and Amazon A2I, older answers for labeling and human review, are no longer open to new customers.",
  "optionNotes": [
   "Correct: Custom Labels starts from pretrained vision models, so a few hundred human-labeled photos stand in for hundreds of thousands.",
   "Wrong: three inspectors per photo improves agreement, but it multiplies the human effort across all 400,000 photos.",
   "Wrong: DetectLabels returns generic labels such as Electronics. It does not know the company's 6 defect types.",
   "Wrong: free-text descriptions are not the 6 defect classes, and labels that nobody reviews give no quality guarantee."
  ],
  "visual": {"use": "labeling-options", "map": ["custom-labels", "manual", "rekognition", "fm-describe"]},
  "library": ["rekognition-custom-labels", "rekognition"],
  "refs": ["https://docs.aws.amazon.com/rekognition/latest/customlabels-dg/what-is.html", "https://docs.aws.amazon.com/rekognition/latest/customlabels-dg/md-labeling-images.html", "https://docs.aws.amazon.com/rekognition/latest/customlabels-dg/md-create-dataset-s3.html"]
 },
 {
  "id": "q-1.3.4-01",
  "skill": "1.3.4",
  "type": "single",
  "question": "A company is training an image model that screens selfies for an identity-verification service. The training manifest lists the S3 URI of each image, its label (accept or reject), and the self-reported age group of the person in the photo. Before training, the company must measure whether any age group is underrepresented and whether the share of accept labels differs between age groups. Which solution meets these requirements?",
  "options": [
   "Train the model, then compute post-training bias metrics such as Difference in Positive Proportions in Predicted Labels (DPPL) on its predictions.",
   "Add a SageMaker Pipelines processing step that computes Class Imbalance (CI) and Difference in Proportions of Labels (DPL) from the manifest, with age group as the facet, and logs the results to a SageMaker AI MLflow App.",
   "Run an Amazon Bedrock Evaluations job with the stereotyping metric on the selfie images.",
   "Compute SHAP feature attributions that show which image regions drive each prediction."
  ],
  "answer": [1],
  "hint": "Notice when the measurement must happen, and what exists at that point.",
  "explanation": "Pre-training bias metrics analyze the dataset itself, so no model is needed. With age group as the facet, Class Imbalance (CI) shows whether some age groups have far fewer images, and DPL shows whether accept labels are more common for some groups. For image data, the metrics run on the tabular metadata that identifies each group. They are standard formulas on label counts, so a processing step can compute them with pandas, and logging them to a SageMaker AI MLflow App keeps a versioned record for audits. This is the path AWS recommends now that SageMaker Clarify, which used to compute these metrics, is no longer open to new customers.",
  "optionNotes": [
   "Wrong: post-training metrics compare a trained model's predictions across groups. The requirement is to measure before training.",
   "Correct: CI and DPL need only the dataset. A pipeline step makes the check repeatable, and MLflow keeps the results for audits.",
   "Wrong: Bedrock Evaluations scores foundation model responses. It does not measure group representation or label balance in a training dataset.",
   "Wrong: SHAP explains which inputs drive predictions. It needs a trained model and does not measure group representation or label balance."
  ],
  "visual": {"use": "clarify-bias", "map": ["post", "pre", "fm-eval", "shap"]},
  "library": ["clarify", "mlflow"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-availability-change.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html"]
 },
 {
  "id": "q-1.3.5-01",
  "skill": "1.3.5",
  "type": "multi",
  "question": "A payments company is training a binary classifier with the SageMaker AI built-in XGBoost algorithm to detect fraudulent transactions. Only 0.5% of the 20 million training records are fraud. The first model reports 99.5% accuracy on the validation set but catches almost no fraud. Which combination of actions should the ML engineer take to improve fraud detection and measure it correctly? (Select TWO.)",
  "options": [
   "Set the scale_pos_weight hyperparameter to about sum(negative cases) / sum(positive cases), which is roughly 199.",
   "Evaluate the model with the F1 score or the area under the precision-recall curve (PR AUC) for the fraud class instead of accuracy.",
   "Increase num_round and max_depth so that the model has more capacity to learn the fraud patterns.",
   "Tune the model with the validation error rate, the default eval_metric for classification, as the objective metric.",
   "Randomly duplicate non-fraud records so that the model sees more examples of normal behavior."
  ],
  "answer": [0, 1],
  "hint": "One action changes how the model learns from the rare class. The other changes how you judge the model.",
  "explanation": "With 0.5% fraud, a model that always predicts \"not fraud\" scores 99.5% accuracy, so accuracy hides the problem. scale_pos_weight makes each fraud example weigh more in the loss; the documentation suggests sum(negative cases) / sum(positive cases), about 199 here. The F1 score or PR AUC for the fraud class shows how much fraud is caught and how many alerts are false. Resampling that raises the minority share (random oversampling or SMOTE, or undersampling the majority class) is another valid fix.",
  "optionNotes": [
   "Correct: each fraud example weighs about 199 times more in the loss, so the model can no longer ignore the rare class.",
   "Correct: F1 and PR AUC focus on the fraud class, so they show whether the model catches fraud with useful precision.",
   "Wrong: more rounds and deeper trees add capacity, but the loss still rewards predicting the majority class, so the model keeps ignoring fraud.",
   "Wrong: the error rate is 1 minus accuracy, so it still rewards predicting \"not fraud\" for every transaction.",
   "Wrong: adding non-fraud records makes the imbalance worse. Resampling should raise the minority share, for example with oversampling or SMOTE."
  ],
  "visual": {"use": "imbalance-fixes", "map": ["weight", "metric", null, "accuracy", "resample"], "labels": [null, null, "More rounds and deeper trees", null, null]},
  "library": ["class-imbalance"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost_hyperparameters.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost-tuning.html"]
 },
 {
  "id": "q-1.3.6-01",
  "skill": "1.3.6",
  "type": "single",
  "question": "A company is preparing 50,000 prompt-response pairs collected from public forums to fine-tune an FM in Amazon Bedrock. Before training, the company must remove pairs that contain hate speech, insults, sexual or violent content, or personal data such as email addresses and phone numbers. The company already has an Amazon Bedrock guardrail with these policies for its chat application and wants to reuse the same policies with the LEAST development effort. Which solution meets these requirements?",
  "options": [
   "Run Amazon Comprehend sentiment analysis on each response, and drop the pairs that have negative sentiment.",
   "Run Amazon Macie on the S3 bucket that stores the dataset, and remove every file that has a sensitive data finding.",
   "Call the ApplyGuardrail API with the existing guardrail on each prompt and response, and drop flagged pairs.",
   "Send each prompt-response pair to Amazon Rekognition content moderation, and drop the pairs that it flags as unsafe."
  ],
  "answer": [2],
  "hint": "The policies already exist. Look for a way to run them on text that is not part of a model call.",
  "explanation": "The ApplyGuardrail API evaluates any text against a configured Amazon Bedrock guardrail without invoking a foundation model. Sending each prompt (source INPUT) and response (source OUTPUT) through the existing guardrail applies the same content filters (hate, insults, sexual, violence) and sensitive information filters (PII such as email addresses and phone numbers). Pairs where the guardrail returns GUARDRAIL_INTERVENED are dropped, so the training data meets the same safety policy as the chat application.",
  "optionNotes": [
   "Wrong: sentiment is not safety. Politely worded hate speech passes, honest negative answers are dropped, and PII is not detected.",
   "Wrong: Macie reports sensitive data in S3 objects. It does not detect hate speech or violence, and it flags whole files, not pairs.",
   "Correct: reuses the exact guardrail policies on any text, with no model invocation, and flags each pair that violates them.",
   "Wrong: Rekognition content moderation analyzes images and videos, not text."
  ],
  "visual": {
   "kind": "flow",
   "title": "Screen fine-tuning data with an existing guardrail",
   "nodes": [
    {"id": "pairs", "label": "Prompt-response pairs", "sub": "JSONL in S3"},
    {"id": "apply", "label": "ApplyGuardrail", "sub": "content and sensitive information filters, no model call"},
    {"id": "keep", "label": "Keep pairs the guardrail passes", "sub": "drop GUARDRAIL_INTERVENED"},
    {"id": "train", "label": "Bedrock fine-tuning job"}
   ],
   "focus": "apply",
   "map": [null, null, "apply", null],
   "labels": ["Comprehend sentiment filter", "Macie findings per file", null, "Rekognition content moderation"]
  },
  "library": ["bedrock-guardrails", "macie"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-independent-api.html"]
 },
 {
  "id": "q-1.3.7-01",
  "skill": "1.3.7",
  "type": "single",
  "question": "An ML engineer is preparing sensor data in SageMaker Data Wrangler to train a regression model that predicts machine temperature. About 4% of the pressure readings are missing at random, and a few readings are 100 times higher than normal because of a known sensor glitch. The pressure feature is right-skewed even without the glitches. The engineer must keep every row and wants to limit the effect of the bad values without writing code. Which approach meets these requirements?",
  "options": [
   "Drop every row that has a missing pressure value or a pressure reading above the 99th percentile of the column.",
   "Impute missing pressure values with the mean of the column, then standardize the column to zero mean and unit variance.",
   "Impute missing values with the median, and clip outliers with the robust standard deviation outlier transform.",
   "Fill missing pressure values with 0, and keep the extreme readings so that the model learns from the full range of values."
  ],
  "answer": [2],
  "hint": "Some statistics move when a few values are 100 times too high. Choose the statistic that the glitches cannot move.",
  "explanation": "The median is not pulled by a few extreme readings, so it is a safer fill value than the mean for skewed data with glitches. The Robust standard deviation numeric outliers transform detects outliers with statistics that are robust to outliers, and its Clip fix method caps them at the detection bound instead of removing rows. Both are built-in Data Wrangler transforms, so no code is needed and every row is kept.",
  "optionNotes": [
   "Wrong: the requirement is to keep every row, and dropping rows also throws away the valid readings in their other columns.",
   "Wrong: the glitch values pull the mean up, so every imputed value is too high, and standardization keeps the outliers.",
   "Correct: the median ignores the glitches, and clipping caps them at the outlier bound while keeping every row.",
   "Wrong: 0 is an impossible pressure reading that distorts the feature, and the glitch values stay in the data."
  ],
  "visual": {"use": "cleaning-options", "map": ["drop", "mean", "median-clip", "zero"]},
  "library": ["data-cleaning", "data-wrangler"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html"]
 },
 {
  "id": "q-2.1.1-01",
  "skill": "2.1.1",
  "type": "single",
  "question": "A retailer is building a voice assistant for its customer phone line. Callers speak naturally and expect spoken answers with very low latency. The company wants to use a single model in Amazon Bedrock that accepts speech as input and produces speech as output, instead of chaining separate speech-to-text, text generation, and text-to-speech services. Which model should the company choose?",
  "options": [
   "Amazon Nova Micro, combined with Amazon Transcribe for speech input and Amazon Polly for speech output.",
   "Amazon Nova Sonic.",
   "Amazon Nova Premier, the most capable multimodal model in the Nova family.",
   "Amazon Nova Reel."
  ],
  "answer": [1],
  "hint": "Compare each model's input and output types with the requirement.",
  "explanation": "Amazon Nova Sonic is a speech-to-speech foundation model for conversational applications. It accepts speech as input and returns speech, with text transcriptions, in five languages. A single model avoids the latency and integration work of chaining speech-to-text, a text model, and text-to-speech. FM selection starts with modality (what goes in and what must come out), then context window, latency, and cost.",
  "optionNotes": [
   "Wrong: Nova Micro is text-only, so this chains three services, which the company wants to avoid, and each hop adds latency.",
   "Correct: one model takes speech in and returns speech out, and it is built for real-time voice conversations.",
   "Wrong: Nova Premier understands text, images, video, and documents, but it returns text, not speech.",
   "Wrong: Nova Reel generates videos from text and image inputs."
  ],
  "visual": {"use": "nova-models", "map": ["micro", "sonic", "premier", "reel"]},
  "library": ["amazon-nova"],
  "refs": ["https://docs.aws.amazon.com/nova/latest/userguide/what-is-nova.html", "https://docs.aws.amazon.com/nova/latest/nova2-userguide/what-is-nova-2.html"]
 },
 {
  "id": "q-2.1.4-01",
  "skill": "2.1.4",
  "type": "single",
  "question": "A lender wants to predict loan default from 2 million labeled historical applications, each with 60 numeric and categorical features. The model must return a default probability in under 20 ms at peaks of 3,000 requests per second, and regulators require the main factors behind each decision to be explained. Which approach meets these requirements MOST cost-effectively?",
  "options": [
   "Send each application to a large FM in Amazon Bedrock with a prompt that asks for a default probability and the reasons.",
   "Fine-tune an FM in Amazon Bedrock on the 2 million applications converted to text, and serve it with Provisioned Throughput.",
   "Train a model with the SageMaker AI built-in XGBoost algorithm, host it on a real-time endpoint, and explain its predictions with SHAP values.",
   "Convert each application to text and classify it with an Amazon Comprehend custom classification endpoint."
  ],
  "answer": [2],
  "hint": "Look at the shape of the data and the latency target before considering generative AI.",
  "explanation": "This is a classic supervised problem on structured data with plenty of labels. A gradient-boosted tree model such as XGBoost is small, fast, and accurate on tabular data, answers in milliseconds on modest instances, and returns a probability. SHAP feature attributions show which features drove each prediction; the open-source SHAP library, the same engine SageMaker Clarify used, runs directly against the model. An FM adds per-token cost and latency, and its generated reasons are not verifiable feature attributions.",
  "optionNotes": [
   "Wrong: a large FM adds per-token cost and latency at 3,000 requests per second, its probabilities are not calibrated, and generated reasons are not verifiable explanations.",
   "Wrong: fine-tuning an FM on tabular rows is costly to train and host, and the result is still slower and harder to explain than a tree model.",
   "Correct: tree models fit labeled tabular data, answer in milliseconds, return probabilities, and SHAP values explain each prediction feature by feature.",
   "Wrong: Comprehend classifies natural-language text. Flattening numeric features into text discards their meaning, and it gives no per-feature explanations."
  ],
  "visual": {"use": "build-approach", "map": ["fm-prompt", "fm-tune", "custom", "ai"]},
  "library": ["xgboost", "clarify"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-availability-change.html"]
 },
 {
  "id": "q-2.1.8-01",
  "skill": "2.1.8",
  "type": "single",
  "question": "A bank receives 30,000 scanned loan application forms per day as multipage PDF files in Amazon S3. It must extract fields such as applicant name, annual income, and loan amount as key-value pairs, along with the rows of an assets table, and store them as features for an ML risk model. The bank wants the LEAST development effort. Which solution meets these requirements?",
  "options": [
   "Use Amazon Rekognition DetectText on each page image, and write code that parses the detected lines into fields and table rows.",
   "Use Amazon Textract asynchronous document analysis (StartDocumentAnalysis) with the FORMS and TABLES feature types.",
   "Train an Amazon Comprehend custom entity recognizer that finds each field in the PDF files.",
   "Fine-tune a multimodal FM in Amazon Bedrock on labeled forms so that it returns the fields as JSON."
  ],
  "answer": [1],
  "hint": "Look for the service that returns document structure, not just text.",
  "explanation": "Amazon Textract analyzes documents and returns their structure: form data as key-value pairs (for example Name: Jane Doe), tables with rows and cells, query answers, and signatures. Multipage PDF files are processed with the asynchronous operations, such as StartDocumentAnalysis with the FORMS and TABLES feature types. No model training or custom parsing code is needed.",
  "optionNotes": [
   "Wrong: DetectText finds text in images such as signs and labels. It returns no key-value pairs or table structure, so custom parsing is needed.",
   "Correct: returns key-value pairs and tables directly, and the asynchronous API handles multipage PDF files.",
   "Wrong: a custom recognizer needs annotated training data and model training, and it does not return table structure.",
   "Wrong: fine-tuning needs labeled examples, training, and custom model hosting, which is far more effort than a managed document service."
  ],
  "visual": {"use": "ai-services", "map": ["rekognition", "textract", "comprehend", null], "labels": [null, null, null, "Fine-tuned multimodal FM"]},
  "library": ["textract", "rekognition"],
  "refs": ["https://docs.aws.amazon.com/textract/latest/dg/how-it-works-analyzing.html", "https://docs.aws.amazon.com/textract/latest/dg/api-async.html"]
 },
 {
  "id": "q-2.2.1-01",
  "skill": "2.2.1",
  "type": "single",
  "question": "A utility company collects readings every minute from 50,000 smart meters, including voltage, current, and temperature. The readings are not labeled. The company wants an anomaly score for each reading so that investigators can review possible faults or tampering. Which SageMaker AI built-in algorithm should an ML engineer use?",
  "options": [
   "XGBoost",
   "Random Cut Forest (RCF)",
   "K-Means",
   "DeepAR forecasting"
  ],
  "answer": [1],
  "hint": "Two facts decide it: the data has no labels, and the output must be a score for each record.",
  "explanation": "Random Cut Forest is an unsupervised algorithm built for anomaly detection. It assigns an anomaly score to each data point: low scores are normal, and high scores indicate anomalies (common practice treats scores more than 3 standard deviations above the mean as anomalous). It works on multi-dimensional records, such as several meter readings together, and needs no labels.",
  "optionNotes": [
   "Wrong: XGBoost is supervised and needs a labeled target, which the readings do not have.",
   "Correct: unsupervised, and it returns an anomaly score for every reading.",
   "Wrong: K-Means groups records into clusters. It does not return an anomaly score, and turning distances into scores needs extra work.",
   "Wrong: DeepAR forecasts future values of time series. It does not score each reading as an anomaly."
  ],
  "visual": {"use": "builtin-algorithms", "map": ["xgb", "rcf", "kmeans", "deepar"]},
  "library": ["random-cut-forest"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/randomcutforest.html"]
 },
 {
  "id": "q-2.2.3-01",
  "skill": "2.2.3",
  "type": "single",
  "question": "An ML team retunes an XGBoost model every month with SageMaker AI automatic model tuning after new records are added to the training dataset. Each tuning job runs 200 training jobs with Bayesian search and takes 2 days. The team wants each new tuning job to reuse what earlier jobs learned about good hyperparameter values, so that it finds a good model with fewer training jobs. Which solution meets these requirements?",
  "options": [
   "Run each new tuning job as a warm start tuning job of type IDENTICAL_DATA_AND_ALGORITHM, with earlier tuning jobs as parents.",
   "Switch the tuning strategy to grid search so that every hyperparameter combination is tested each month.",
   "Run each new tuning job as a warm start tuning job of type TRANSFER_LEARNING, with earlier tuning jobs as parents.",
   "Set the maximum number of parallel training jobs to 200 so that the whole tuning job runs in one round."
  ],
  "answer": [2],
  "hint": "There are two warm start types. Check which one accepts training data that has changed.",
  "explanation": "Warm start tuning uses the results of one or more parent tuning jobs as a starting point, so the new job needs fewer training jobs to find good values. Type TRANSFER_LEARNING allows the new job to use different input data, hyperparameter ranges, and job limits than its parents, which fits a dataset that grows every month. Type IDENTICAL_DATA_AND_ALGORITHM requires the same input data and training image as the parents.",
  "optionNotes": [
   "Wrong: this type requires the same input data and training image as the parent jobs, but the dataset changes every month.",
   "Wrong: grid search ignores earlier results, tries every combination, and supports only categorical hyperparameters.",
   "Correct: reuses the parent jobs' results while allowing the new, larger training dataset.",
   "Wrong: Bayesian search improves by learning from completed jobs. Launching all 200 at once removes that benefit, and nothing is reused from earlier months."
  ],
  "visual": {
   "kind": "compare",
   "title": "Speeding up repeated tuning jobs",
   "columns": [
    {"id": "warm-tl", "label": "Warm start: TRANSFER_LEARNING"},
    {"id": "warm-id", "label": "Warm start: IDENTICAL_DATA_AND_ALGORITHM"},
    {"id": "grid", "label": "Grid search"},
    {"id": "parallel", "label": "All jobs in parallel"}
   ],
   "rows": [
    {"label": "Reuses results of earlier tuning jobs", "cells": ["Yes", "Yes", "No", "No"]},
    {"label": "Allows new or changed training data", "cells": ["Yes: data, ranges, and limits can differ from the parents", "No: same input data and training image as the parents", "Not applicable", "Not applicable"], "key": true},
    {"label": "Effect", "cells": ["Starts from what earlier jobs learned, so fewer training jobs find a good model", "Fits reruns on the same data with new ranges or more jobs", "Tries every combination; categorical hyperparameters only", "Bayesian search has no completed results to learn from, so it loses its advantage"]}
   ],
   "map": ["warm-id", "grid", "warm-tl", "parallel"]
  },
  "library": ["automatic-model-tuning"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-warm-start.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-considerations.html"]
 },
 {
  "id": "q-2.2.4-01",
  "skill": "2.2.4",
  "type": "single",
  "question": "A company trains an image classification model on 40 million images with a custom PyTorch script in SageMaker AI. The model fits easily in the memory of a single GPU. Training on one ml.p4d.24xlarge instance with 8 GPUs takes 6 days, and the company needs training to finish in about 1 day. Which solution will meet this requirement?",
  "options": [
   "Use model parallelism to split the model's layers across the GPUs of 6 instances.",
   "Enable managed spot training with checkpointing on the current instance.",
   "Use data parallel training on 6 or more instances with the SageMaker AI distributed data parallelism (SMDDP) library.",
   "Move training to the largest available CPU instance to get more vCPUs and memory."
  ],
  "answer": [2],
  "hint": "Ask what limits the job: the size of the model, or the amount of data that each epoch must process.",
  "explanation": "When the model fits on one GPU but the dataset is large, data parallelism cuts training time. Each GPU holds a full model replica, processes a different part of each global batch, and the gradients are averaged across GPUs. The SMDDP library provides collective communication optimized for AWS infrastructure with near-linear scaling, so moving from 8 GPUs to 48 or more brings 6 days toward 1 day. Scale the global batch size and retune the learning rate when adding workers.",
  "optionNotes": [
   "Wrong: model parallelism is for models that do not fit in one GPU's memory. Splitting a small model adds communication and does not speed up training.",
   "Wrong: spot training lowers cost, but interruptions can make training take longer, not shorter.",
   "Correct: each GPU trains on a different part of every batch, so adding instances cuts training time nearly linearly.",
   "Wrong: CPUs are far slower than GPUs for deep learning on images."
  ],
  "visual": {"use": "distributed-training", "map": ["mp", "spot", "dp", "cpu"]},
  "library": ["distributed-training"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/data-parallel.html"]
 },
 {
  "id": "q-2.2.5-01",
  "skill": "2.2.5",
  "type": "single",
  "question": "A company fine-tuned an FM in Amazon Bedrock on 20,000 examples of legal contract analysis, using the maximum number of epochs and a high learning rate. The custom model now analyzes contracts well, but it gives poor answers to general business requests that the base model handled well, such as summarizing emails. The company wants one model that does both tasks well. Which change will MOST likely fix the problem?",
  "options": [
   "Fine-tune the custom model for more epochs on the contract examples only.",
   "Fine-tune the base model again on a mix of contract examples and general instruction examples, with fewer epochs and a lower learning rate.",
   "Increase the temperature at inference time so that the model gives broader, more general answers.",
   "Run continued pre-training of the custom model on a larger corpus of legal contracts."
  ],
  "answer": [1],
  "hint": "The model lost skills that it had before fine-tuning. Think about what the training data and settings did to it.",
  "explanation": "This is catastrophic forgetting: training only on narrow data with aggressive settings (many epochs, a high learning rate) overwrites what the model learned before. Fine-tuning the base model again on a mix of domain and general examples keeps both skills in the training signal, and gentler settings (fewer epochs, a lower learning rate) limit how far the weights move. Evaluate both task types on held-out data before releasing the new version.",
  "optionNotes": [
   "Wrong: more narrow training repeats the cause and pushes the model further from its general skills.",
   "Correct: general examples keep those skills in the training signal, and gentler settings limit how far the weights move.",
   "Wrong: temperature only changes how tokens are sampled at inference. It cannot restore knowledge that the weights lost.",
   "Wrong: more legal text narrows the model further and does not restore general skills."
  ],
  "visual": {
   "kind": "compare",
   "title": "Fixing catastrophic forgetting after fine-tuning",
   "columns": [
    {"id": "mix", "label": "Mixed data, gentler training"},
    {"id": "more", "label": "More epochs on domain data only"},
    {"id": "temp", "label": "Higher temperature"},
    {"id": "cpt", "label": "Continued pre-training on more domain text"}
   ],
   "rows": [
    {"label": "Effect on contract analysis", "cells": ["Kept: the domain examples are still in the data", "Slightly better, or overfit", "No change to what the model knows", "Moves the model further toward legal text"]},
    {"label": "Effect on general skills", "cells": ["Restored: general examples keep them in the training signal", "Worse: the model drifts further from its general training", "Not restored: randomness is not knowledge", "Worse: even narrower training"], "key": true},
    {"label": "Why", "cells": ["Forgetting comes from narrow data plus aggressive updates (many epochs, high learning rate)", "Repeats the cause of the problem", "Temperature changes sampling at inference only", "Repeats the cause, with unlabeled text"]}
   ],
   "map": ["more", "mix", "temp", "cpt"]
  },
  "library": ["catastrophic-forgetting", "supervised-fine-tuning"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models-hp.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-model-fine-tuning.html"]
 },
 {
  "id": "q-2.2.8-01",
  "skill": "2.2.8",
  "type": "single",
  "question": "A company uses an FM in Amazon Bedrock to classify customer emails into 8 categories and return a JSON object with category and urgency fields. In testing, about 15% of responses use category names that are not on the list or add extra text around the JSON. The company has 40 labeled example emails and wants the fastest, lowest-cost fix, in a form that teams can version and reuse across applications. Which solution meets these requirements?",
  "options": [
   "Fine-tune the FM on the 40 labeled example emails and use the custom model for classification.",
   "Write a prompt with the 8 allowed categories, the exact JSON format, and a few labeled examples, and save versions of it in Amazon Bedrock Prompt Management.",
   "Increase the temperature to 1.0 so that the model explores more category names before it answers.",
   "Run continued pre-training on the company's archive of historical customer emails."
  ],
  "answer": [1],
  "hint": "The model already understands emails. It needs clearer instructions, not new knowledge.",
  "explanation": "Format and label errors like these are best fixed with prompt engineering: state the allowed categories, show the exact JSON structure, and add a few labeled examples (few-shot prompting). This takes minutes and adds no training cost. Amazon Bedrock Prompt Management stores the prompt with variables, lets teams compare variants, and creates versions that applications deploy and reuse. Fine-tuning would need many more examples and adds training and custom model hosting cost.",
  "optionNotes": [
   "Wrong: 40 examples are a very small training set, and fine-tuning adds training time and custom model hosting cost for a problem that prompting can fix.",
   "Correct: explicit categories, an exact output format, and few-shot examples fix format errors quickly, and Prompt Management versions the prompt for reuse.",
   "Wrong: a higher temperature makes outputs more random, so invalid categories and extra text become more likely.",
   "Wrong: continued pre-training teaches domain language from unlabeled text. It is the most expensive option and does not teach the output format."
  ],
  "visual": {"use": "fm-customization", "map": ["sft", "prompt", null, "cpt"], "labels": [null, null, "Higher temperature", null]},
  "library": ["prompt-engineering", "supervised-fine-tuning"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html"]
 },
 {
  "id": "q-2.2.9-01",
  "skill": "2.2.9",
  "type": "multi",
  "question": "A company uses an Amazon Bedrock knowledge base with an Amazon OpenSearch Serverless vector store that has a filterable text field. The knowledge base contains 400 product manuals. Users ask questions such as \"How do I reset the XR-7710 controller?\", but the retrieved chunks often come from manuals for similar products, because semantic search does not match exact model numbers well. Each manual has a product_model metadata attribute, and the application knows which product each user owns. Which combination of changes will MOST improve retrieval accuracy? (Select TWO.)",
  "options": [
   "Set overrideSearchType to HYBRID in the retrieval configuration so that keyword matching on the raw text complements semantic search.",
   "Add a metadata filter that uses the equals operator on product_model with the product that the user owns.",
   "Increase numberOfResults from 5 to 100 so that the correct chunks are more likely to be included in the prompt.",
   "Configure the embedding model to output 256-dimensional vectors instead of 1,024-dimensional vectors.",
   "Increase the temperature of the generation model so that it draws on more of the retrieved chunks."
  ],
  "answer": [0, 1],
  "hint": "One change helps exact identifiers match. The other limits the search to the right documents.",
  "explanation": "Semantic search compares meaning, so exact tokens such as part and model numbers can be missed. Hybrid search combines vector search with search over the raw text, so the exact model number counts in the ranking. Bedrock supports it for OpenSearch Serverless, Amazon RDS, and MongoDB vector stores with a filterable text field. A metadata filter (equals on product_model) restricts retrieval to the user's product, which removes chunks from similar manuals.",
  "optionNotes": [
   "Correct: keyword matching on the raw text lets exact model numbers count in the ranking.",
   "Correct: the filter limits retrieval to chunks from the manual for the user's own product.",
   "Wrong: more results add noise and tokens to the prompt, and wrong chunks can still outrank the right ones.",
   "Wrong: smaller vectors cut storage cost but keep less detail. They do not help exact identifiers match.",
   "Wrong: temperature controls randomness in generation. It does not change which chunks are retrieved."
  ],
  "visual": {"use": "rag-pipeline", "focus": "retrieve", "map": ["retrieve", "retrieve", null, "embed", "generate"], "labels": [null, null, "Retrieve 100 results", null, null]},
  "library": ["hybrid-search", "bedrock-knowledge-bases"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html"]
 },
 {
  "id": "q-2.3.1-01",
  "skill": "2.3.1",
  "type": "single",
  "question": "A team of 12 data scientists runs hundreds of training experiments each week in SageMaker AI. Parameters and metrics are copied into spreadsheets, so the team cannot reliably compare runs or find the artifacts behind a result. The team wants experiment tracking with a UI to compare runs side by side, and a path to register approved models in SageMaker Model Registry. Which solution meets these requirements with the LEAST operational overhead?",
  "options": [
   "Install open-source MLflow on an EC2 instance with an RDS for PostgreSQL backend store and an S3 artifact store, and log runs from the training scripts.",
   "Create a managed MLflow tracking server in SageMaker AI, log runs with the MLflow SDK, and register approved models in the MLflow Model Registry.",
   "Publish training parameters and metrics as Amazon CloudWatch custom metrics, and compare runs on a CloudWatch dashboard.",
   "Write each run's parameters and metrics to an Amazon DynamoDB table, and build a custom web dashboard to compare runs."
  ],
  "answer": [1],
  "hint": "Look for the option where AWS runs the tracking software for the team.",
  "explanation": "Fully managed MLflow on SageMaker AI provides MLflow tracking servers with no infrastructure for the team to run. Training scripts log parameters, metrics, and artifacts with the standard MLflow SDK, and the MLflow UI compares runs side by side. Models registered in the MLflow Model Registry are automatically registered in SageMaker Model Registry, which connects experiments to deployment.",
  "optionNotes": [
   "Wrong: this works, but the team must patch, scale, back up, and secure the server and the database itself.",
   "Correct: SageMaker AI runs MLflow, the MLflow UI compares runs, and registered models also appear in SageMaker Model Registry.",
   "Wrong: CloudWatch stores metrics over time, but not run parameters or artifacts, and it has no run comparison or model registration.",
   "Wrong: a custom store and dashboard must be built and maintained, and it still lacks artifact tracking and model registration."
  ],
  "visual": {
   "kind": "flow",
   "title": "Experiment tracking with fully managed MLflow",
   "nodes": [
    {"id": "log", "label": "Training jobs and notebooks", "sub": "Log parameters, metrics, and artifacts with the MLflow SDK"},
    {"id": "tracking", "label": "Managed MLflow tracking server", "sub": "Run by SageMaker AI"},
    {"id": "compare", "label": "Compare runs", "sub": "Side by side in the MLflow UI"},
    {"id": "mlflow-reg", "label": "MLflow Model Registry", "sub": "Register the approved model"},
    {"id": "sm-reg", "label": "SageMaker Model Registry", "sub": "Registered automatically, ready to deploy"}
   ],
   "focus": "tracking",
   "map": [null, "tracking", null, null],
   "labels": ["Self-managed MLflow on EC2 and RDS", null, "CloudWatch custom metrics", "DynamoDB table and custom dashboard"],
   "caption": "Scripts keep using the standard MLflow SDK, so no custom tracking code is needed."
  },
  "library": ["mlflow"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html"]
 },
 {
  "id": "q-2.3.3-01",
  "skill": "2.3.3",
  "type": "single",
  "question": "A company serves a fraud detection model from a SageMaker AI real-time endpoint. A retrained version scored better offline. Before switching, the company wants to compare the new version's latency, error rate, and predictions with the current version on live production traffic for 7 days. During the test, customers must receive only responses from the current version. Which solution meets these requirements?",
  "options": [
   "Add the new version to the endpoint as a second production variant with 10% of the traffic weight, and compare the variants' CloudWatch metrics.",
   "Create a SageMaker AI shadow test that deploys the new version as a shadow variant on the same endpoint.",
   "Update the endpoint with a blue/green deployment that uses canary traffic shifting and automatic rollback on CloudWatch alarms.",
   "Run a batch transform job with the new version on the last 7 days of captured requests, and compare the outputs offline."
  ],
  "answer": [1],
  "hint": "Customers must not see the new version's responses, yet it must still receive live requests.",
  "explanation": "A shadow test deploys the new version as a shadow variant behind the same endpoint. SageMaker AI routes a copy of each inference request to it in real time, but only the production variant's responses are returned to callers. The test runs for a set duration with a live dashboard that compares latency, errors, and outputs, so the company can decide whether to promote the new version. A/B tests with production variants and canary deployments both send real customers to the new version.",
  "optionNotes": [
   "Wrong: 10% of customers would receive the new version's responses, which the requirement forbids.",
   "Correct: the shadow variant gets a copy of every live request, and only the production variant's responses go back to customers.",
   "Wrong: canary traffic shifting sends real customers to the new version. It is a rollout method, not a 7-day side-by-side comparison.",
   "Wrong: replaying old requests offline is not live traffic, and batch transform does not measure endpoint latency under production load."
  ],
  "visual": {"use": "deployment-tests", "map": ["ab", "shadow", "canary", "offline"]},
  "library": ["shadow-testing", "sagemaker-realtime"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-blue-green.html"]
 },
 {
  "id": "q-2.3.5-01",
  "skill": "2.3.5",
  "type": "single",
  "question": "An ML engineer trains a custom PyTorch image model in a SageMaker AI training job and logs the training and validation loss after every epoch. Both losses jump up and down sharply between epochs and show no downward trend after 20 epochs. The engineer has confirmed that the labels are correct and that the input features are normalized. Which change will MOST likely fix the problem?",
  "options": [
   "Increase the number of epochs to 100 so that the model has more time to converge.",
   "Lower the learning rate by a factor of 10, and add learning rate warmup steps.",
   "Add dropout layers and L2 weight decay to reduce overfitting on the training data.",
   "Add more layers to the network so that it has enough capacity to learn the task."
  ],
  "answer": [1],
  "hint": "Ask which hyperparameter controls the size of each weight update.",
  "explanation": "Loss that oscillates or spikes without a downward trend, in both training and validation, is the classic sign of a learning rate that is too high: each update overshoots, so the optimizer cannot settle. Lowering the learning rate (often by 10x), adding warmup steps, or clipping gradients stabilizes training. Overfitting and underfitting look different: a growing gap between the two curves, or two curves that fall slowly and stay high.",
  "optionNotes": [
   "Wrong: more epochs help a model that learns slowly. Unstable loss does not settle with more time at the same learning rate.",
   "Correct: a learning rate that is too high makes updates overshoot, so the loss jumps around. Smaller steps and a warmup let training converge.",
   "Wrong: overfitting shows as falling training loss with rising validation loss. Here the training loss does not fall at all.",
   "Wrong: more capacity helps underfitting, where both losses fall slowly and stay high. A larger model with the same learning rate stays unstable."
  ],
  "visual": {"use": "training-curves", "map": ["underfit", "lr-high", "overfit", "underfit"]},
  "library": ["training-curves"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models-hp.html"]
 },
 {
  "id": "q-2.3.8-01",
  "skill": "2.3.8",
  "type": "multi",
  "question": "An insurance company uses an FM to summarize claim adjuster reports. It has 2,000 reports, each with a reference summary written by a senior adjuster. The company wants two automated metrics that compare each generated summary with its reference: one that measures how much of the reference's wording the summary covers, and one that gives credit when the summary uses different words with the same meaning. Which metrics should the company use? (Select TWO.)",
  "options": [
   "ROUGE",
   "BLEU",
   "BERTScore",
   "Perplexity",
   "Word error rate (WER)"
  ],
  "answer": [0, 2],
  "hint": "Rule out metrics that need no reference, and metrics built for other tasks.",
  "explanation": "ROUGE (Recall-Oriented Understudy for Gisting Evaluation) measures n-gram or longest-common-subsequence overlap with a reference, and it is the standard summarization metric. BERTScore compares contextual embeddings of the generated and reference text, so it rewards the same meaning even when the wording differs. Amazon Bedrock automatic evaluation uses BERTScore for summarization accuracy, and the open-source fmeval library reports ROUGE-N, METEOR, and BERTScore for summarization.",
  "optionNotes": [
   "Correct: counts overlapping n-grams with the reference and is recall-oriented, so it measures how much of the reference the summary covers.",
   "Wrong: BLEU also counts n-gram overlap, but it is precision-oriented and designed for machine translation.",
   "Correct: compares contextual embeddings of the two texts, so a paraphrase with the same meaning still scores well.",
   "Wrong: perplexity measures how well a language model predicts text. It does not compare a summary with a reference.",
   "Wrong: word error rate scores speech recognition transcripts against a reference transcript, word by word."
  ],
  "visual": {"use": "text-metrics", "map": ["rouge", "bleu", "bertscore", "perplexity", "wer"]},
  "library": ["text-metrics"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-foundation-model-evaluate-auto-lib.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks.html"]
 },
 {
  "id": "q-2.3.9-01",
  "skill": "2.3.9",
  "type": "single",
  "question": "A company has 5,000 recorded conversations from a customer support assistant that runs on a model hosted outside Amazon Bedrock. There are no reference answers, and no staff are available to review responses. The company wants each response scored for correctness, helpfulness, and harmfulness, with an explanation of each score. Which solution meets these requirements with the LEAST effort?",
  "options": [
   "Create an Amazon Bedrock automatic model evaluation job that computes BERTScore accuracy for each recorded response.",
   "Create an Amazon Bedrock model evaluation job that uses human workers to rate each response against a rubric.",
   "Create an Amazon Bedrock evaluation job that uses a judge model with built-in metrics, and supply the recorded responses in the prompt dataset.",
   "Publish each response's latency and error status to Amazon CloudWatch, and create alarms for anomalies."
  ],
  "answer": [2],
  "hint": "Look for a method that scales to thousands of responses and needs neither references nor people.",
  "explanation": "In a model evaluation job that uses LLM-as-a-judge, an evaluator model scores each prompt and response pair and explains each score. Built-in metrics include Correctness, Completeness, Helpfulness, Faithfulness, Harmfulness, Stereotyping, and Refusal. Reference responses are optional: if you supply them, the judge considers them when scoring correctness and completeness. To evaluate a model hosted elsewhere, bring your own inference responses in the prompt dataset. The full report is written to the S3 bucket that you specify.",
  "optionNotes": [
   "Wrong: BERTScore accuracy needs reference answers, which do not exist, and it does not measure helpfulness or harmfulness.",
   "Wrong: no reviewers are available, and rating 5,000 responses by hand is slow and costly.",
   "Correct: the judge model scores each response on built-in metrics, explains every score, and needs no reference answers. Your own responses can come from any model.",
   "Wrong: latency and errors describe operational health, not the quality or safety of the answers."
  ],
  "visual": {"use": "eval-methods", "map": ["auto", "human", "judge", "ops"]},
  "library": ["bedrock-evaluations"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-metrics.html"]
 },
 {
  "id": "q-3.1.2-01",
  "skill": "3.1.2",
  "type": "single",
  "question": "A software company trains a separate XGBoost model for each of its 2,000 customers. Each model is invoked a few times per hour through a real-time API. An extra few hundred milliseconds of latency on the first request after a model has been idle is acceptable. The company wants to minimize hosting cost and the number of endpoints to manage. Which solution meets these requirements?",
  "options": [
   "Deploy each customer's model to its own SageMaker AI real-time endpoint on the smallest available instance type.",
   "Deploy a SageMaker AI multi-container endpoint with one container for each customer's model.",
   "Deploy a SageMaker AI multi-model endpoint that loads each customer's model from Amazon S3 when it is invoked.",
   "Run a SageMaker AI batch transform job every hour that scores the pending requests for all customers."
  ],
  "answer": [2],
  "hint": "Look at how many models there are, how often each one is used, and whether they share a framework.",
  "explanation": "A multi-model endpoint hosts many models behind one endpoint on a shared serving container and fleet. SageMaker AI loads each model from S3 on its first invocation and caches it, so rarely used models can see a cold start, which the company accepts. Because 2,000 low-traffic models share the same instances, cost drops far below one endpoint per model. Multi-container endpoints are for a few models that need different frameworks, with a limit of 15 containers.",
  "optionNotes": [
   "Wrong: 2,000 endpoints that sit mostly idle cost far more, and are harder to manage, than one shared endpoint.",
   "Wrong: a multi-container endpoint supports up to 15 containers and is meant for models that need different frameworks.",
   "Correct: one endpoint and fleet serve all 2,000 same-framework models, loading each model from S3 on demand.",
   "Wrong: batch transform is an offline job and cannot serve a real-time API."
  ],
  "visual": {"use": "multi-model-hosting", "map": ["single", "mce", "mme", "batch"]},
  "library": ["multi-model-endpoints"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoints.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/multi-container-create.html"]
 },
 {
  "id": "q-3.1.6-01",
  "skill": "3.1.6",
  "type": "single",
  "question": "A company has 30 internal REST APIs, each described by an OpenAPI specification, and 12 AWS Lambda functions. Teams are building agents with different frameworks, including Strands Agents and LangGraph. All agents must discover and call these APIs and functions as tools through the Model Context Protocol (MCP), and only authorized agents may call them. Which solution meets these requirements with the LEAST development and operational effort?",
  "options": [
   "Build a custom MCP server for each API, host the 30 servers on Amazon ECS, and implement OAuth token validation in every server.",
   "Create an AgentCore Gateway with OpenAPI targets for the APIs and Lambda targets for the functions, with inbound authorization.",
   "Publish the APIs through Amazon API Gateway with API keys, and add each OpenAPI specification to every agent's system prompt.",
   "Wrap each REST API in a new Lambda function, and grant the IAM role of every agent permission to invoke all of the functions directly."
  ],
  "answer": [1],
  "hint": "Look for a managed service that turns existing APIs and functions into MCP tools.",
  "explanation": "AgentCore Gateway converts APIs, Lambda functions, and existing services into MCP-compatible tools behind one secure endpoint. It supports OpenAPI, Smithy, and Lambda targets, so the 30 OpenAPI specifications and 12 functions become tools without new code. Any MCP-capable agent framework can discover and call them, and Gateway handles inbound authentication (which agents may call) and outbound authentication (credentials for the tools).",
  "optionNotes": [
   "Wrong: 30 custom servers mean code, hosting, scaling, and security work that Gateway provides as a managed service.",
   "Correct: Gateway turns the OpenAPI specifications and Lambda functions into MCP tools behind one secured endpoint.",
   "Wrong: this is not MCP, specifications in every prompt waste tokens, and shared API keys do not identify which agent is calling.",
   "Wrong: this adds 30 new functions and framework-specific tool code, and agents still cannot discover the tools through MCP."
  ],
  "visual": {
   "kind": "compare",
   "title": "Giving many agents access to existing tools",
   "columns": [
    {"id": "gateway", "label": "AgentCore Gateway"},
    {"id": "custom-mcp", "label": "Custom MCP servers on ECS"},
    {"id": "apigw", "label": "API Gateway + specifications in prompts"},
    {"id": "lambda", "label": "New Lambda wrappers, called directly"}
   ],
   "rows": [
    {"label": "Tools over MCP for any framework", "cells": ["Yes", "Yes", "No", "No: each framework needs its own tool code"]},
    {"label": "Work to add 30 APIs and 12 functions", "cells": ["Add OpenAPI and Lambda targets; no new code", "Write, host, scale, and patch 30 servers", "Little setup, but every prompt carries all the specifications", "Write and maintain 30 new functions"], "key": true},
    {"label": "Controls which agents can call", "cells": ["Inbound authorization built in", "Custom code in each server", "API keys, which do not identify the agent", "IAM permissions on each agent's role"]}
   ],
   "map": ["custom-mcp", "gateway", "apigw", "lambda"]
  },
  "library": ["agentcore-gateway"],
  "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html"]
 },
 {
  "id": "q-3.1.8-01",
  "skill": "3.1.8",
  "type": "single",
  "question": "A company's RAG assistant uses an Amazon Bedrock knowledge base and sends the top 5 chunks from vector search to the FM. An evaluation shows that the chunk that answers a question is usually among the top 50 results but is often ranked below the top 5. The company wants more relevant chunks in the prompt without increasing the prompt size. Which change meets these requirements?",
  "options": [
   "Return 50 results from the knowledge base instead of 5, and include all 50 retrieved chunks in the prompt sent to the FM.",
   "Increase the chunk size from 300 to 2,000 tokens so that each chunk contains more context.",
   "Rerank a larger set of retrieved candidates with a reranker model, such as Amazon Rerank 1.0, and send the top 5 to the FM.",
   "Lower the temperature of the FM so that it relies more closely on the retrieved chunks."
  ],
  "answer": [2],
  "hint": "The right chunk is already being retrieved. The problem is its rank.",
  "explanation": "A reranker model calculates how relevant each retrieved chunk is to the query and reorders the results by that score. Retrieving a wider candidate set and reranking it brings the chunk that answers the question into the top 5, so the prompt stays the same size. Amazon Bedrock offers Amazon Rerank 1.0 and Cohere Rerank 3.5, which you can configure in a knowledge base query or call through the Rerank API.",
  "optionNotes": [
   "Wrong: 50 chunks make the prompt about 10 times larger, which raises cost and latency, and irrelevant chunks can distract the model.",
   "Wrong: larger chunks also make the prompt larger and mix more unrelated text into each chunk. They do not fix the ranking.",
   "Correct: the reranker scores each candidate against the query, so the most relevant chunks move into the top 5.",
   "Wrong: temperature changes how the FM samples tokens. It cannot change which chunks were retrieved or their order."
  ],
  "visual": {"use": "rag-pipeline", "focus": "retrieve", "map": [null, "chunk", "retrieve", "generate"], "labels": ["Send all 50 chunks", null, null, null]},
  "library": ["reranking", "bedrock-knowledge-bases"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/rerank-supported.html"]
 },
 {
  "id": "q-3.2.1-01",
  "skill": "3.2.1",
  "type": "single",
  "question": "A company runs a customer-facing assistant on a base FM in Amazon Bedrock with on-demand inference. Traffic is steady around the clock at a high rate, and during daily peaks the application receives throttling errors. Usage is forecast to stay at this level for at least the next 6 months. The company needs reserved throughput at the lowest hourly price. Which solution meets these requirements?",
  "options": [
   "Switch to a cross-Region inference profile so that requests are routed to other Regions in the same geography.",
   "Purchase Provisioned Throughput with no commitment, and delete it outside the daily peaks.",
   "Purchase Provisioned Throughput with a 6-month commitment, sized in model units for the peak load.",
   "Submit the requests as Amazon Bedrock batch inference jobs, and return the results when each job completes."
  ],
  "answer": [2],
  "hint": "Two requirements decide it: capacity that is reserved, and usage that is forecast for months.",
  "explanation": "Provisioned Throughput buys a fixed level of throughput for a model, measured in model units that each process a set number of input and output tokens per minute. It is billed hourly, and longer commitments (1 month or 6 months) lower the hourly price. With steady 24/7 traffic forecast for 6 months, a 6-month commitment sized for the peak gives reserved capacity at the lowest hourly rate. Cross-Region inference adds throughput for bursts, but it does not reserve capacity.",
  "optionNotes": [
   "Wrong: cross-Region inference helps absorb bursts at no extra routing cost, but capacity is not reserved, so throttling can still occur.",
   "Wrong: traffic is high around the clock, so there is no quiet period to delete it in, and no commitment has the highest hourly price.",
   "Correct: reserved throughput for steady traffic, at the lowest hourly price because of the 6-month commitment.",
   "Wrong: batch inference is asynchronous, so a customer-facing assistant cannot wait for jobs to complete."
  ],
  "visual": {"use": "bedrock-inference-options", "map": ["cris", null, "pt", "batch"], "labels": [null, "Provisioned Throughput, no commitment", null, null]},
  "library": ["provisioned-throughput", "cross-region-inference"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html"]
 },
 {
  "id": "q-3.2.4-01",
  "skill": "3.2.4",
  "type": "multi",
  "question": "A bank hosts a credit risk model on a SageMaker AI real-time endpoint. The client application runs in private subnets that have no internet gateway or NAT device. Security requires that invocation traffic from the application never traverses the internet, and that the model container cannot send data to any network destination, even if the container code is compromised. Which combination of steps meets these requirements? (Select TWO.)",
  "options": [
   "Create an interface VPC endpoint for the SageMaker AI Runtime in the application's VPC, with private DNS enabled.",
   "Enable network isolation on the SageMaker AI model that the endpoint hosts.",
   "Add a NAT gateway so that the application can reach the public SageMaker AI Runtime endpoint.",
   "Create a gateway VPC endpoint for Amazon S3 in the application's VPC.",
   "Attach a security group that allows all outbound traffic to the model's VPC configuration."
  ],
  "answer": [0, 1],
  "hint": "One step keeps the invocation path private. The other limits what the container itself can reach.",
  "explanation": "An interface VPC endpoint, powered by AWS PrivateLink, connects the VPC directly to the SageMaker AI Runtime without an internet gateway, NAT device, VPN, or Direct Connect connection. With private DNS enabled, the default Runtime hostname resolves to the endpoint, so application code does not change. Network isolation stops the container from making any outbound network calls, even to Amazon S3, while SageMaker AI still downloads the model artifacts by using the execution role.",
  "optionNotes": [
   "Correct: InvokeEndpoint calls travel over AWS PrivateLink inside the AWS network, not over the internet.",
   "Correct: the container cannot make any outbound network calls, so compromised code cannot send data out.",
   "Wrong: a NAT gateway needs an internet gateway and sends calls to the public Runtime endpoint, which breaks the first requirement.",
   "Wrong: InvokeEndpoint calls go to the SageMaker AI Runtime, not to S3, so an S3 gateway endpoint does not carry them.",
   "Wrong: allowing all outbound traffic is the opposite of the second requirement."
  ],
  "visual": {
   "kind": "flow",
   "title": "Private invocation of an isolated model",
   "nodes": [
    {"id": "app", "label": "Application", "sub": "Private subnets, no internet access"},
    {"id": "vpce", "label": "Interface VPC endpoint", "sub": "SageMaker AI Runtime, through AWS PrivateLink"},
    {"id": "endpoint", "label": "SageMaker AI endpoint", "sub": "InvokeEndpoint"},
    {"id": "container", "label": "Model container", "sub": "Network isolation: no outbound calls"}
   ],
   "focus": "vpce",
   "map": ["vpce", "container", null, null, null],
   "labels": [null, null, "NAT gateway to the public endpoint", "Gateway VPC endpoint for S3", "Security group allowing all outbound traffic"],
   "caption": "With network isolation, SageMaker AI still downloads the model artifacts from S3 for the container by using the execution role."
  },
  "library": ["vpc-interface-endpoints", "network-isolation"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/interface-vpc-endpoint.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/mkt-algo-model-internet-free.html"]
 },
 {
  "id": "q-3.2.6-01",
  "skill": "3.2.6",
  "type": "single",
  "question": "A company hosts an LLM on a SageMaker AI real-time endpoint and streams responses token by token. Requests take between 5 and 40 seconds. The endpoint uses target tracking on SageMakerVariantInvocationsPerInstance, but during sudden traffic spikes it scales out too slowly and requests queue inside the model containers. Which metric should the scaling policy track instead?",
  "options": [
   "SageMakerVariantConcurrentRequestsPerModelHighResolution",
   "SageMakerVariantInvocationsPerInstance, with a lower target value",
   "CPUUtilization of the endpoint instances",
   "ModelLatency, averaged over 5 minutes"
  ],
  "answer": [0],
  "hint": "Long streaming requests make invocation counts misleading. Look for a metric that counts work in progress and reports often.",
  "explanation": "The high-resolution concurrency metrics count the requests that the model containers are handling at the same moment, including requests queued inside the containers. For streaming responses, a request counts until its last token is sent. They emit data every 10 seconds instead of once a minute, so target tracking scales out much sooner when concurrent traffic jumps. Invocation counts undercount the load from long requests.",
  "optionNotes": [
   "Correct: it counts in-flight and queued requests, including streams until the last token, and it reports every 10 seconds.",
   "Wrong: this metric still reports once a minute and counts requests received, not the long requests still in progress.",
   "Wrong: an LLM's load is mostly on the GPUs, so CPU utilization can stay low while requests queue.",
   "Wrong: latency rises only after requests already queue, and it varies with response length, so it is a slow, noisy signal."
  ],
  "visual": {
   "kind": "compare",
   "title": "Scaling metrics for long, streaming LLM requests",
   "columns": [
    {"id": "concurrency", "label": "ConcurrentRequestsPerModel (high resolution)"},
    {"id": "invocations", "label": "InvocationsPerInstance"},
    {"id": "cpu", "label": "CPUUtilization"},
    {"id": "latency", "label": "ModelLatency"}
   ],
   "rows": [
    {"label": "What it measures", "cells": ["Requests being handled at once, including requests queued in the container", "Requests received per instance", "CPU use on each instance", "Time the model takes to respond"]},
    {"label": "How often it reports", "cells": ["Every 10 seconds", "Every minute", "Every minute", "Every minute"]},
    {"label": "Fit for long, streaming requests", "cells": ["Good: counts each stream until its last token, so it reflects real load quickly", "Poor: a 40-second request counts once, like a short one", "Poor: the GPUs are the bottleneck", "Poor: rises only after queues form, and varies with response length"], "key": true}
   ],
   "map": ["concurrency", "invocations", "cpu", "latency"]
  },
  "library": ["endpoint-auto-scaling"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-add-code-define.html"]
 },
 {
  "id": "q-3.2.7-01",
  "skill": "3.2.7",
  "type": "single",
  "question": "A company is building an Amazon Bedrock knowledge base over 8,000 PDF financial reports. Many answers depend on values in tables and charts. In testing with the default parser, answers about table values are often wrong, and data that appears only in charts is never retrieved. Which change will MOST improve retrieval of this content?",
  "options": [
   "Keep the default parser, and increase the chunk size so that each table fits in one chunk.",
   "Create the data source with a foundation model as the parser, and sync the documents again.",
   "Convert each PDF file to plain text with a script before uploading it to the S3 data source.",
   "Switch to an embedding model that produces vectors with more dimensions."
  ],
  "answer": [1],
  "hint": "Ask what the knowledge base can see in each document before chunking and embedding begin.",
  "explanation": "The default parser outputs only text, so tables lose their structure and charts are skipped. Amazon Bedrock Data Automation or a foundation model used as the parser can extract figures, charts, tables, and images, and AWS recommends one of them when documents include such content. Parsing happens before chunking and embedding, so no chunking or embedding change can recover content that the parser never extracted.",
  "optionNotes": [
   "Wrong: the default parser outputs only text, so bigger chunks still hold flattened tables and no chart data.",
   "Correct: an FM parser extracts tables, charts, and figures, so their content becomes searchable.",
   "Wrong: plain-text conversion loses table structure and chart data, which is the same problem as the default parser.",
   "Wrong: better embeddings cannot recover content that the parser never extracted."
  ],
  "visual": {"use": "rag-pipeline", "focus": "chunk", "map": [null, "chunk", "source", "embed"], "labels": ["Bigger chunks with the default parser", null, null, null]},
  "library": ["kb-parsing", "bedrock-knowledge-bases"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-advanced-parsing.html"]
 },
 {
  "id": "q-3.2.9-01",
  "skill": "3.2.9",
  "type": "single",
  "question": "A company is building a meal-planning agent on AgentCore Runtime. Users return days or weeks later and expect the agent to remember dietary restrictions and favorite cuisines from earlier conversations without repeating them. The company wants to keep prompts small and write as little custom code as possible. Which solution meets these requirements?",
  "options": [
   "Store each full conversation transcript in Amazon S3, and add all of a user's past transcripts to every new prompt.",
   "Use AgentCore Memory with long-term memory that extracts user preferences, and retrieve them in each new session.",
   "Use only short-term memory, so that the agent keeps the recent turns of the current conversation in context.",
   "Switch to a model with a 1M-token context window so that more conversation history fits into each prompt."
  ],
  "answer": [1],
  "hint": "The agent needs facts that outlive a session, without carrying whole conversations around.",
  "explanation": "AgentCore Memory provides short-term memory for the turns of a conversation and long-term memory that persists across sessions. Long-term memory automatically extracts key insights, such as user preferences, facts, and session summaries, so the agent can retrieve only the relevant preferences at the start of a new session. Prompts stay small, and no custom extraction or storage code is needed.",
  "optionNotes": [
   "Wrong: prompts grow with every conversation, which raises cost and latency until they no longer fit.",
   "Correct: preferences are extracted and stored across sessions, and only the relevant ones are added to the prompt.",
   "Wrong: short-term memory covers the current conversation. It does not carry preferences into a session weeks later.",
   "Wrong: a larger window still needs the history stored and resent, and long prompts cost more on every request."
  ],
  "visual": {
   "kind": "compare",
   "title": "Remembering users between sessions",
   "columns": [
    {"id": "ltm", "label": "AgentCore long-term memory"},
    {"id": "transcripts", "label": "Full transcripts in every prompt"},
    {"id": "stm", "label": "Short-term memory only"},
    {"id": "bigctx", "label": "Larger context window"}
   ],
   "rows": [
    {"label": "Remembers across sessions", "cells": ["Yes: extracted preferences, facts, and summaries persist", "Yes, as raw text", "No: covers the current conversation", "No: the window holds only what you send"], "key": true},
    {"label": "Prompt size", "cells": ["Small: only relevant memories", "Grows with every conversation", "Small", "Large, and every token is billed"]},
    {"label": "Custom code", "cells": ["None for extraction and storage", "Storage and retrieval code", "None", "Storage code, plus prompt assembly"]}
   ],
   "map": ["transcripts", "ltm", "stm", "bigctx"]
  },
  "library": ["agentcore-memory"],
  "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html"]
 },
 {
  "id": "q-3.2.11-01",
  "skill": "3.2.11",
  "type": "single",
  "question": "A company built a research agent with LangGraph. A single task can run for up to 3 hours while the agent searches sources and calls tools. Each user's session must be isolated from other users' sessions, and the company does not want to manage servers or clusters. Which solution meets these requirements?",
  "options": [
   "Deploy the agent as an AWS Lambda function behind Amazon API Gateway.",
   "Deploy the agent to AgentCore Runtime.",
   "Run the agent in containers on an Amazon ECS cluster of EC2 instances, with one task for each user session.",
   "Host the agent on a SageMaker AI real-time endpoint with auto scaling."
  ],
  "answer": [1],
  "hint": "Check each option against the 3-hour task length, per-user isolation, and no infrastructure to manage.",
  "explanation": "AgentCore Runtime is serverless hosting built for agents, and it works with any framework, including LangGraph. Each user session runs in a dedicated microVM, which isolates sessions from each other, and sessions can run for up to 8 hours, which covers 3-hour tasks. There are no servers or clusters to manage.",
  "optionNotes": [
   "Wrong: a standard Lambda function times out after at most 30 minutes, far short of a 3-hour task.",
   "Correct: serverless, a dedicated microVM for each session, and sessions of up to 8 hours.",
   "Wrong: this can work, but the company must manage the cluster, the instances, and session isolation itself.",
   "Wrong: real-time endpoints serve short request-response calls. They are not built for multi-hour agent sessions or per-user isolation."
  ],
  "visual": {
   "kind": "compare",
   "title": "Hosting a long-running agent",
   "columns": [
    {"id": "runtime", "label": "AgentCore Runtime"},
    {"id": "lambda", "label": "AWS Lambda"},
    {"id": "ecs", "label": "Amazon ECS on EC2"},
    {"id": "sm", "label": "SageMaker AI real-time endpoint"}
   ],
   "rows": [
    {"label": "Longest task", "cells": ["Sessions of up to 8 hours", "Up to 30 minutes per invocation", "No limit", "Short request-response calls"], "key": true},
    {"label": "Per-user session isolation", "cells": ["Built in: a dedicated microVM for each session", "Execution environments are reused across requests, not tied to a user session", "You design and run it", "Not built in"]},
    {"label": "Infrastructure to manage", "cells": ["None", "None", "Cluster, instances, scaling, and patching", "Instances and scaling policies"]}
   ],
   "map": ["lambda", "runtime", "ecs", "sm"]
  },
  "library": ["agentcore-runtime"],
  "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html", "https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html"]
 },
 {
  "id": "q-3.3.1-01",
  "skill": "3.3.1",
  "type": "single",
  "question": "A company serves an LLM from a SageMaker AI real-time endpoint that runs on 40 GPU instances. GPU capacity in the Region is limited, and an earlier blue/green update failed because SageMaker AI could not provision a second fleet of 40 instances. The company wants to update the model gradually, monitor each step, and roll back automatically if CloudWatch alarms trip. Which deployment option meets these requirements?",
  "options": [
   "A blue/green deployment with linear traffic shifting in steps of 10% of the new fleet's capacity.",
   "A blue/green deployment with canary traffic shifting and a 30-minute baking period.",
   "A rolling deployment that updates 10% of the instances per batch, with a baking period and alarm-based auto-rollback.",
   "A blue/green deployment with all-at-once traffic shifting and CloudWatch alarms."
  ],
  "answer": [2],
  "hint": "Every blue/green mode first provisions a complete new fleet.",
  "explanation": "Blue/green deployments, in all-at-once, canary, or linear mode, provision a complete new (green) fleet before shifting traffic, which is what failed here. A rolling deployment updates the existing fleet in batches of 5-50% of the instances and removes old instances after each batch, so it needs far less extra capacity. Each batch has a baking period in which CloudWatch alarms watch the new instances; if an alarm trips, all traffic rolls back to the old fleet. AWS suggests rolling deployments for large models, large endpoints, and accelerated instances that are in high demand.",
  "optionNotes": [
   "Wrong: linear shifting is gradual, but blue/green still provisions a full second fleet of 40 GPU instances first.",
   "Wrong: canary shifting also needs the complete green fleet before any traffic moves.",
   "Correct: batches replace instances in place, so only about one batch of extra GPU capacity is needed, with baking periods and auto-rollback.",
   "Wrong: this needs a full second fleet, and it moves all traffic in a single step instead of gradually."
  ],
  "visual": {"use": "traffic-shifting", "map": ["linear", "canary", "rolling", "allatonce"]},
  "library": ["deployment-guardrails"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-rolling.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-blue-green.html"]
 },
 {
  "id": "q-3.3.3-01",
  "skill": "3.3.3",
  "type": "single",
  "question": "A company trains a PyTorch image model in SageMaker AI training jobs on 3 TB of image files stored in Amazon S3. Each job spends about 45 minutes downloading the dataset before training starts. The training script opens image files by path in random order. The company wants training to begin without waiting for the full download, and without changing the script's data loading code. Which configuration change meets these requirements?",
  "options": [
   "Set the input mode of the training channel to FastFile.",
   "Set the input mode of the training channel to Pipe.",
   "Keep File mode, and choose an instance type with more local storage and network bandwidth.",
   "Package all of the images into one compressed archive in S3 so that the job downloads a single object."
  ],
  "answer": [0],
  "hint": "Look for the mode that keeps a normal file system view but fetches data only as it is read.",
  "explanation": "FastFile mode presents the S3 data as a file system without downloading it first: training can start without waiting for the entire dataset, and content streams from S3 on demand as the script reads it. Because it supports random access through normal file paths, the existing data loader works unchanged. File mode downloads everything before training starts, and Pipe mode streams data sequentially, which requires reading from a stream instead of opening files by path.",
  "optionNotes": [
   "Correct: training starts right away, files are fetched from S3 as they are read, and file paths with random access still work.",
   "Wrong: Pipe mode streams data sequentially, so the script would have to be rewritten to read the stream instead of opening files.",
   "Wrong: File mode still downloads the entire dataset before training starts. A faster instance only shortens the wait.",
   "Wrong: the job still downloads 3 TB before it starts, and then it must also extract the archive."
  ],
  "visual": {
   "kind": "compare",
   "title": "How a training job reads data from S3",
   "columns": [
    {"id": "file", "label": "File mode"},
    {"id": "fastfile", "label": "FastFile mode"},
    {"id": "pipe", "label": "Pipe mode"},
    {"id": "archive", "label": "One compressed archive"}
   ],
   "rows": [
    {"label": "When training can start", "cells": ["After the whole dataset is downloaded", "Right away: files stream from S3 on demand", "Right away: data streams from S3", "After the archive is downloaded and extracted"], "key": true},
    {"label": "How the script reads data", "cells": ["Files by path, in any order", "Files by path, in any order", "A sequential stream", "Files by path, after extraction"]},
    {"label": "Code changes", "cells": ["None", "None", "Rewrite the data loader", "Add an extraction step"]}
   ],
   "map": ["fastfile", "pipe", "file", "archive"]
  },
  "library": ["training-input-modes"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html"]
 },
 {
  "id": "q-3.3.6-01",
  "skill": "3.3.6",
  "type": "multi",
  "question": "An ML team must keep an auditable history of every model version, including its metrics and approval status. Only approved versions may reach the production endpoint, and deployment must start automatically as soon as a reviewer approves a version. Which combination of steps meets these requirements? (Select TWO.)",
  "options": [
   "Register each model version in a SageMaker Model Registry model package group with the approval status PendingManualApproval.",
   "Create an EventBridge rule that matches SageMaker Model Package State Change events with the status Approved and starts the deployment pipeline.",
   "Save each model artifact under an S3 prefix named after its version, and record approvals in a shared spreadsheet.",
   "Schedule a Lambda function that checks for new training jobs every hour and deploys the newest model.",
   "Tag the production endpoint with the name of the training job after each deployment."
  ],
  "answer": [0, 1],
  "hint": "One step records versions behind an approval gate. The other reacts to the approval.",
  "explanation": "SageMaker Model Registry stores each model version in a model package group with its metrics, lineage, and an approval status. New versions start as PendingManualApproval, and a reviewer sets the status to Approved or Rejected. Each status change emits a SageMaker Model Package State Change event, so an EventBridge rule that matches the Approved status can start the CI/CD pipeline that deploys the approved version. Nothing unapproved is deployed.",
  "optionNotes": [
   "Correct: versions, metrics, and approval status are recorded in one auditable place, and new versions wait for review.",
   "Correct: the approval itself emits the event that starts deployment, with no polling.",
   "Wrong: a spreadsheet is not a reliable audit trail, and nothing connects an approval to a deployment.",
   "Wrong: it deploys the newest model whether or not anyone approved it, and it can wait up to an hour.",
   "Wrong: a tag added after deployment records history, but it does not stop unapproved versions or trigger deployment."
  ],
  "visual": {
   "kind": "flow",
   "title": "Approval-gated deployment with SageMaker Model Registry",
   "nodes": [
    {"id": "train", "label": "Training pipeline", "sub": "Registers a new model version"},
    {"id": "registry", "label": "Model package group", "sub": "Version status: PendingManualApproval"},
    {"id": "review", "label": "Reviewer", "sub": "Sets the status to Approved or Rejected"},
    {"id": "event", "label": "EventBridge rule", "sub": "Model Package State Change, status Approved"},
    {"id": "deploy", "label": "Deployment pipeline", "sub": "Deploys the approved version"}
   ],
   "focus": "registry",
   "map": ["registry", "event", null, null, null],
   "labels": [null, null, "S3 prefixes and a spreadsheet", "Hourly Lambda deploys the newest model", "Tag the endpoint after deployment"]
  },
  "library": ["model-registry"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-approve.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/automating-sagemaker-with-eventbridge.html"]
 },
 {
  "id": "q-3.3.8-01",
  "skill": "3.3.8",
  "type": "single",
  "question": "A company runs a customer service agent on AgentCore Runtime. Its CI/CD pipeline updates the agent runtime with a new container image on every merge, and the production application invokes the DEFAULT endpoint. Last week, a faulty build reached customers minutes after it was merged. The company wants every build tested in staging before customers receive it, and wants to roll back quickly without changing the application. Which solution meets these requirements?",
  "options": [
   "Keep the application on the DEFAULT endpoint, and rebuild and redeploy the previous container image whenever a build fails.",
   "Point the application at a PROD endpoint pinned to a tested version, and update PROD to each new version only after staging tests pass.",
   "Create a separate agent runtime for every build, and update the application's configuration with the new runtime's ARN after testing passes.",
   "Turn on AgentCore Observability and alarm on errors so that faulty builds are detected sooner."
  ],
  "answer": [1],
  "hint": "Every update creates a new immutable version. Decide which endpoint should follow the newest version automatically, and which should not.",
  "explanation": "AgentCore Runtime versions every update automatically, and versions are immutable. The DEFAULT endpoint always moves to the latest version, which is why the faulty build reached customers. A custom endpoint, such as PROD, points to a specific version and changes only when it is updated explicitly. Staging tests each new version, the pipeline then updates PROD, and a rollback is a single endpoint update back to the previous version, with no change to the application.",
  "optionNotes": [
   "Wrong: DEFAULT moves to every new version, so untested builds still reach customers, and a rollback waits for a rebuild.",
   "Correct: PROD changes only when the pipeline updates it after testing, and rolling back means pointing it to the previous version.",
   "Wrong: the application must change for every release, and each extra runtime adds operational overhead.",
   "Wrong: faster detection still lets faulty builds reach customers, and it does not provide a rollback."
  ],
  "visual": {
   "kind": "compare",
   "title": "Releasing agent versions on AgentCore Runtime",
   "columns": [
    {"id": "pinned", "label": "PROD endpoint pinned to a tested version"},
    {"id": "default", "label": "DEFAULT endpoint only"},
    {"id": "newruntime", "label": "New runtime for each build"},
    {"id": "alarms", "label": "Alarms only"}
   ],
   "rows": [
    {"label": "Do untested builds reach customers?", "cells": ["No: PROD moves only when the pipeline updates it", "Yes: DEFAULT follows the latest version", "No, but every release changes the application", "Yes: alarms only detect problems"], "key": true},
    {"label": "Rollback", "cells": ["Point PROD to the previous version", "Rebuild and redeploy the old image", "Change the application configuration back", "None"]},
    {"label": "Application changes per release", "cells": ["None", "None", "Every release", "None"]}
   ],
   "map": ["default", "pinned", "newruntime", "alarms"]
  },
  "library": ["agentcore-runtime"],
  "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agent-runtime-versioning.html"]
 },
 {
  "id": "q-3.3.11-01",
  "skill": "3.3.11",
  "type": "single",
  "question": "A company's Amazon Bedrock knowledge base uses an S3 data source that holds 50,000 policy documents. About 200 documents are added, changed, or deleted each day, but users report that answers still reflect old policies. The company wants the knowledge base to stay current every day at the lowest cost and effort. Which solution meets these requirements?",
  "options": [
   "Delete and re-create the knowledge base every night, and ingest all 50,000 documents again.",
   "Use EventBridge Scheduler to run a Lambda function each night that calls StartIngestionJob for the data source.",
   "Run a nightly AWS Glue job that re-chunks and re-embeds every document and writes the vectors to the vector store.",
   "Increase the number of results that each query retrieves so that newer documents are more likely to be included."
  ],
  "answer": [1],
  "hint": "The knowledge base does not watch S3 on its own. Look for the cheapest way to process only what changed.",
  "explanation": "A knowledge base reflects new content only after its data source is synced with StartIngestionJob. Syncing is incremental: Amazon Bedrock processes only the documents added, modified, or deleted since the last sync, so a nightly sync handles about 200 documents instead of 50,000. A scheduled Lambda function, or a trigger after uploads, automates the refresh with very little code.",
  "optionNotes": [
   "Wrong: re-creating the knowledge base re-embeds all 50,000 documents every night, and answers are unavailable while it rebuilds.",
   "Correct: each sync processes only the documents added, modified, or deleted since the last sync.",
   "Wrong: re-embedding every document costs far more than an incremental sync and rebuilds what the knowledge base already manages.",
   "Wrong: unsynced changes are not in the index at all, so retrieving more results cannot find them."
  ],
  "visual": {
   "kind": "flow",
   "title": "Nightly incremental refresh of a knowledge base",
   "nodes": [
    {"id": "s3", "label": "S3 data source", "sub": "About 200 documents change each day"},
    {"id": "schedule", "label": "EventBridge Scheduler", "sub": "Runs a Lambda function nightly"},
    {"id": "sync", "label": "StartIngestionJob", "sub": "Syncs the data source"},
    {"id": "process", "label": "Parse, chunk, and embed", "sub": "Only added, modified, or deleted documents"},
    {"id": "index", "label": "Vector index", "sub": "Answers use current policies"}
   ],
   "focus": "sync",
   "map": [null, "sync", null, null],
   "labels": ["Re-create the knowledge base nightly", null, "Glue job re-embeds every document", "Retrieve more results per query"]
  },
  "library": ["kb-sync", "bedrock-knowledge-bases"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html"]
 },
 {
  "id": "q-4.1.1-01",
  "skill": "4.1.1",
  "type": "single",
  "question": "A company's assistant uses an Amazon Bedrock knowledge base, a guardrail, and several tools orchestrated with LangGraph. Some responses take more than 20 seconds, and the team cannot tell whether the delay comes from retrieval, the guardrail, a tool, or the model. The team wants prebuilt views and end-to-end traces with the LEAST setup. Which solution meets these requirements?",
  "options": [
   "Use CloudWatch generative AI observability for prebuilt latency and error views and end-to-end traces across the components.",
   "Turn on model invocation logging, and search the logged prompts and responses in CloudWatch Logs Insights for the slow requests.",
   "Run an Amazon Bedrock model evaluation job each week on a sample of production prompts.",
   "Create a CloudTrail trail for Amazon Bedrock API calls, and compare the timestamps of the events for each slow request."
  ],
  "answer": [0],
  "hint": "The team needs to see time spent in each component of one request, not just the model's input and output.",
  "explanation": "CloudWatch generative AI observability provides preconfigured views of latency, usage, and errors for generative AI workloads, and end-to-end prompt tracing across models, knowledge bases, guardrails, tools, and agents. It works with frameworks such as Strands Agents, LangChain, and LangGraph, so the team can open a slow request's trace and see which component took the time. Invocation logs and CloudTrail records each cover only one part of the picture.",
  "optionNotes": [
   "Correct: prebuilt views and end-to-end traces show how long each component took, across retrieval, the guardrail, tools, and the model.",
   "Wrong: invocation logs record the model's inputs and outputs, but not retrieval, guardrail, or tool timing, so the slow component stays hidden.",
   "Wrong: evaluation jobs score response quality offline. They do not show where production latency comes from.",
   "Wrong: CloudTrail records who called which API and when, not the step-by-step timing inside a request."
  ],
  "visual": {"use": "bedrock-observability", "map": ["genai", "invlog", null, "cloudtrail"], "labels": [null, null, "Weekly model evaluation job", null]},
  "library": ["cloudwatch-genai-observability"],
  "refs": ["https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/GenAI-observability.html"]
 },
 {
  "id": "q-4.1.3-01",
  "skill": "4.1.3",
  "type": "single",
  "question": "A lender's credit model runs on a SageMaker AI real-time endpoint. Actual repayment outcomes (labels) arrive 90 days after each prediction. The risk team wants an alert within a day when the distribution of incoming feature values shifts away from the training data. Which approach meets this requirement?",
  "options": [
   "Wait for the repayment labels to arrive, and then alert when the model's accuracy on each month of predictions falls below a threshold.",
   "Log inference inputs to S3, and run a daily job that compares feature distributions with a training-data baseline and alerts on drift.",
   "Retrain the model every day on the most recent inference data.",
   "Create CloudWatch alarms on the endpoint's CPU utilization and model latency."
  ],
  "answer": [1],
  "hint": "Ask which signal is available before the labels arrive.",
  "explanation": "Data drift, a change in the distribution of input features, can be measured without labels by comparing recent inference inputs with statistics computed from the training data, for example with distribution distance or population stability tests. A scheduled drift detection pipeline (inference inputs logged to S3, a daily analysis job, alerts through Amazon SNS or CloudWatch) warns the team long before labels allow accuracy to be measured. SageMaker Model Monitor is no longer open to new customers; AWS suggests open-source monitoring built on SageMaker AI MLflow Apps and Evidently AI instead.",
  "optionNotes": [
   "Wrong: accuracy needs labels, which arrive 90 days later, far too late for an alert within a day.",
   "Correct: comparing live input distributions with a training baseline needs no labels, so drift is detected the next day.",
   "Wrong: daily retraining is costly, needs labels the team does not have yet, and never tells anyone that the data changed.",
   "Wrong: CPU and latency describe the endpoint's health, not the statistics of the input data."
  ],
  "visual": {
   "kind": "compare",
   "title": "Detecting input drift when labels are delayed",
   "columns": [
    {"id": "drift", "label": "Daily drift check against a training baseline"},
    {"id": "accuracy", "label": "Accuracy after labels arrive"},
    {"id": "retrain", "label": "Daily retraining"},
    {"id": "sysmetrics", "label": "CPU and latency alarms"}
   ],
   "rows": [
    {"label": "Works before labels arrive", "cells": ["Yes: compares inputs with the training baseline", "No: waits 90 days", "No: training needs labels", "Yes, but it measures the wrong thing"], "key": true},
    {"label": "Detects a change in input distributions", "cells": ["Yes", "Only indirectly, months later", "No", "No"]},
    {"label": "Cost", "cells": ["A small scheduled job", "Low, but too late", "High: a training job every day", "Low"]}
   ],
   "map": ["accuracy", "drift", "retrain", "sysmetrics"]
  },
  "library": ["drift-detection"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html"]
 },
 {
  "id": "q-4.1.4-01",
  "skill": "4.1.4",
  "type": "single",
  "question": "A company hosts model A on a SageMaker AI endpoint and has added model B as a second production variant on the same endpoint. Before exposing customers to model B, the company wants 200 internal testers to always receive model B, while all customer traffic continues to receive model A. The testers use the same application as customers. Which solution meets these requirements with the LEAST effort?",
  "options": [
   "Set the variant weights to 99% for model A and 1% for model B.",
   "Pass TargetVariant with model B's variant name in the InvokeEndpoint calls made for internal testers.",
   "Create a shadow test so that model B receives a copy of every request.",
   "Deploy model B to a separate endpoint, and give the testers a separate build of the application that calls it."
  ],
  "answer": [1],
  "hint": "Look for a way to choose the variant per request instead of by random share.",
  "explanation": "Production variants share one endpoint. Variant weights split traffic randomly, while the TargetVariant parameter of InvokeEndpoint sends a request to a specific variant, and targeted routing overrides the weighted distribution. The application sets TargetVariant only for internal testers, so they always reach model B and customers keep getting model A.",
  "optionNotes": [
   "Wrong: weights split traffic randomly, so 1% of customers would get model B and testers would mostly get model A.",
   "Correct: targeted routing overrides the weighted distribution for those requests, so testers always reach model B.",
   "Wrong: in a shadow test nobody sees model B's responses, so the testers could not try it.",
   "Wrong: this works, but it adds an endpoint and a separate application build, which is more effort than one request parameter."
  ],
  "visual": {
   "kind": "compare",
   "title": "Sending chosen users to a new model",
   "columns": [
    {"id": "target", "label": "TargetVariant on each request"},
    {"id": "weights", "label": "Variant weights"},
    {"id": "shadow", "label": "Shadow test"},
    {"id": "separate", "label": "Separate endpoint and app build"}
   ],
   "rows": [
    {"label": "Who receives model B", "cells": ["Exactly the requests that name its variant", "A random share of all traffic", "Nobody sees its responses", "Whoever uses the second build"], "key": true},
    {"label": "Effort", "cells": ["One request parameter", "One configuration change", "A shadow test setup", "A new endpoint and a second application build"]}
   ],
   "map": ["weights", "target", "shadow", "separate"]
  },
  "library": ["ab-testing"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html"]
 },
 {
  "id": "q-4.1.5-01",
  "skill": "4.1.5",
  "type": "single",
  "question": "A company runs a travel-booking agent on AgentCore Runtime. The agent calls an LLM and four tools. Some sessions end with incomplete itineraries, and the team cannot tell which tool call failed or which step was slow. Which solution gives the team step-by-step visibility with the LEAST effort?",
  "options": [
   "Use AgentCore Observability to inspect the traces and spans of the affected sessions in CloudWatch.",
   "Search AWS CloudTrail for the API calls that the agent's execution role made during the sessions.",
   "Turn on Amazon Bedrock model invocation logging, and read the model's prompts and responses.",
   "Add print statements around every tool call, redeploy the agent, and search the container logs for errors."
  ],
  "answer": [0],
  "hint": "Look for telemetry that follows one session through every step.",
  "explanation": "AgentCore Observability emits traces, metrics, and logs in an OpenTelemetry-compatible format and stores them in CloudWatch. Each step of a session, including model calls and tool calls, appears as a span with its timing and errors, so the team can open an affected session and see which tool failed or which step was slow. CloudTrail, invocation logs, and custom print statements each show only part of the picture.",
  "optionNotes": [
   "Correct: each session's trace shows every step as a span, including tool calls, errors, and latency.",
   "Wrong: CloudTrail shows AWS API calls, not the agent's steps, calls to non-AWS tools, or step latency.",
   "Wrong: invocation logs show the model's inputs and outputs, but not the tool calls or how long each step took.",
   "Wrong: custom logging takes code changes and a redeployment, and it still lacks connected traces across steps."
  ],
  "visual": {
   "kind": "compare",
   "title": "Finding a failing step in an agent session",
   "columns": [
    {"id": "obs", "label": "AgentCore Observability"},
    {"id": "cloudtrail", "label": "AWS CloudTrail"},
    {"id": "invlog", "label": "Model invocation logs"},
    {"id": "custom", "label": "Custom print logging"}
   ],
   "rows": [
    {"label": "Shows tool calls and agent steps", "cells": ["Yes: each step is a span in the session's trace", "Only AWS API calls", "Only the model's inputs and outputs", "Only what you print"], "key": true},
    {"label": "Shows latency per step", "cells": ["Yes", "No", "Not for tool calls", "Only if you add timing code"]},
    {"label": "Effort", "cells": ["Open the traces in CloudWatch", "Low, but the data is missing", "Low, but the data is incomplete", "Code changes and a redeployment"]}
   ],
   "map": ["obs", "cloudtrail", "invlog", "custom"]
  },
  "library": ["agentcore-observability"],
  "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability.html"]
 },
 {
  "id": "q-4.1.6-01",
  "skill": "4.1.6",
  "type": "multi",
  "question": "A chat application streams answers from an FM in Amazon Bedrock with the ConverseStream API. Users complain that at busy times the assistant takes too long to start answering, and some requests fail. The team wants one CloudWatch alarm on the delay before the first token appears, and another on requests rejected for exceeding quotas. Which metrics should the alarms use? (Select TWO.)",
  "options": [
   "TimeToFirstToken",
   "InvocationThrottles",
   "InvocationLatency",
   "OutputTokenCount",
   "InvocationClientErrors"
  ],
  "answer": [0, 1],
  "hint": "One alarm is about the first token, not the whole answer. The other is about rejected requests, which have their own metric.",
  "explanation": "TimeToFirstToken measures the time from sending a streaming request (ConverseStream or InvokeModelWithResponseStream) to receiving the first token, which is the wait users notice. InvocationThrottles counts requests that Amazon Bedrock throttled; throttled requests are not counted in the Invocations, InvocationClientErrors, or InvocationServerErrors metrics. InvocationLatency runs until the last token, so it grows with answer length.",
  "optionNotes": [
   "Correct: measures the time from sending a streaming request to receiving the first token, which is what users notice.",
   "Correct: counts the requests that Amazon Bedrock throttled, for example when quotas are exceeded.",
   "Wrong: measures the time until the last token, so it grows with answer length and does not isolate the wait for the first token.",
   "Wrong: counts generated tokens, which shows usage and cost, not delays or rejections.",
   "Wrong: throttled requests are not counted in InvocationClientErrors; they have their own metric."
  ],
  "visual": {
   "kind": "compare",
   "title": "Amazon Bedrock runtime metrics",
   "columns": [
    {"id": "ttft", "label": "TimeToFirstToken"},
    {"id": "throttles", "label": "InvocationThrottles"},
    {"id": "latency", "label": "InvocationLatency"},
    {"id": "output", "label": "OutputTokenCount"},
    {"id": "client", "label": "InvocationClientErrors"}
   ],
   "rows": [
    {"label": "Measures", "cells": ["Time from the request to the first token (streaming APIs)", "Requests that Bedrock throttled", "Time from the request to the last token", "Tokens generated", "Requests that failed with client errors, not counting throttles"], "key": true},
    {"label": "Answers the question", "cells": ["How long do users wait before text appears?", "Are requests rejected for exceeding quotas?", "How long does a full answer take?", "How much output is generated?", "Are requests malformed or not allowed?"]}
   ],
   "map": ["ttft", "throttles", "latency", "output", "client"]
  },
  "library": ["bedrock-cloudwatch-metrics"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html"]
 },
 {
  "id": "q-4.2.1-01",
  "skill": "4.2.1",
  "type": "single",
  "question": "A company will deploy a new image classification model to a SageMaker AI real-time endpoint. The model must keep P95 latency under 150 ms during the company's recorded daily traffic pattern. An ML engineer must find the instance type and instance count that meet this requirement at the lowest cost, with the LEAST manual effort. Which solution meets these requirements?",
  "options": [
   "Run an Inference Recommender Default job, and deploy the instance type that it ranks first.",
   "Run an Inference Recommender Advanced job with the recorded traffic pattern and the latency requirement, and deploy the lowest-cost configuration that meets the requirement.",
   "Deploy the model to several instance types in turn, and run a custom load-testing script against each endpoint.",
   "Deploy the model on the largest GPU instance type available so that latency always stays below the target."
  ],
  "answer": [1],
  "hint": "Ask which option tests the company's own traffic pattern and latency target without custom tooling.",
  "explanation": "SageMaker Inference Recommender automates load testing across SageMaker AI instance types to find the endpoint configuration that delivers the best performance at the lowest cost. An Advanced job runs a custom load test: you choose the instances, provide a custom traffic pattern, and set latency and throughput requirements. It takes about 2 hours on average. A Default job needs only a model package ARN and returns preliminary recommendations within 45 minutes, but it does not test the company's traffic pattern or latency target.",
  "optionNotes": [
   "Wrong: a Default job runs preliminary load tests on recommended instance types. It does not use the company's traffic pattern or the 150 ms requirement.",
   "Correct: the custom load test replays the recorded traffic pattern and checks each configuration against the latency requirement.",
   "Wrong: this can work, but building and running load tests for each instance type is the manual effort that Inference Recommender automates.",
   "Wrong: the largest GPU instance probably meets the target, but it costs far more than needed, and the requirement is the lowest cost."
  ],
  "visual": {
   "kind": "compare",
   "title": "Choosing an endpoint configuration",
   "columns": [
    {"id": "advanced", "label": "Inference Recommender Advanced job"},
    {"id": "default", "label": "Inference Recommender Default job"},
    {"id": "manual", "label": "Custom load tests"},
    {"id": "largest", "label": "Largest GPU instance"}
   ],
   "rows": [
    {"label": "Tests your traffic pattern and latency target", "cells": ["Yes: a custom load test", "No: preliminary tests on recommended instances", "Yes, once you build the tests", "No testing at all"], "key": true},
    {"label": "Effort and time", "cells": ["Automated, about 2 hours on average", "Automated, within 45 minutes", "Building and running tests for each instance type", "None"]},
    {"label": "Finds the lowest-cost configuration", "cells": ["Yes", "Only a preliminary pick", "Only if you test enough options", "No: overprovisioned"]}
   ],
   "map": ["default", "advanced", "manual", "largest"]
  },
  "library": ["inference-recommender"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/inference-recommender-recommendation-jobs.html"]
 },
 {
  "id": "q-4.2.5-01",
  "skill": "4.2.5",
  "type": "single",
  "question": "Three product teams share one AWS account, and all of them call the same Amazon Bedrock model with on-demand invocations. Finance needs a monthly Bedrock cost report for each team and an alert when any team exceeds its monthly budget. Which solution meets these requirements with the LEAST operational overhead?",
  "options": [
   "Create an application inference profile for each team with a team tag, activate the tag as a cost allocation tag, have each team invoke the model through its profile, and create an AWS Budgets budget for each team filtered by the tag.",
   "Move each team to its own AWS account, and compare the accounts' bills at the end of each month.",
   "Turn on model invocation logging, and run a monthly script that adds up each team's token counts from the logs and multiplies them by the model's prices.",
   "Create CloudWatch alarms on the model's InputTokenCount and OutputTokenCount metrics, with one threshold for each team."
  ],
  "answer": [0],
  "hint": "Look for a way to attach a team label to each request that the AWS cost tools already understand.",
  "explanation": "An application inference profile tracks the usage and costs of a model. Tags attached to the profile track costs for on-demand invocations sent through it, using the profile's ARN as the model ID. After the tag is activated as a cost allocation tag, AWS Cost Explorer can group the shared model's costs by team, and AWS Budgets can filter each team's budget by the tag and send an alert. No custom code or account migration is needed.",
  "optionNotes": [
   "Correct: tagged profiles split the shared model's cost by team, Cost Explorer reports it, and AWS Budgets alerts on each team's tag.",
   "Wrong: separate accounts split costs, but migrating three teams is far more effort, and comparing bills by hand sends no alert.",
   "Wrong: a custom script must map requests to teams and track price changes, and it still sends no budget alerts.",
   "Wrong: the model's metrics combine all three teams' requests, so a threshold for each team cannot be applied."
  ],
  "visual": {
   "kind": "flow",
   "title": "Splitting one model's cost by team",
   "nodes": [
    {"id": "request", "label": "Team's on-demand request"},
    {"id": "profile", "label": "Team's application inference profile, tagged team=..."},
    {"id": "model", "label": "Shared Bedrock model"},
    {"id": "tag", "label": "Activated cost allocation tag"},
    {"id": "report", "label": "Cost Explorer report and AWS Budgets alert for each team"}
   ],
   "focus": "profile",
   "map": ["profile", null, null, null],
   "labels": [null, "One account per team", "Invocation logs and a monthly script", "Alarms on the model's token metrics"]
  },
  "library": ["application-inference-profiles"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html", "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-create-filters.html"]
 },
 {
  "id": "q-4.2.6-01",
  "skill": "4.2.6",
  "type": "multi",
  "question": "A company runs three SageMaker AI real-time endpoints on GPU instances 24 hours a day with steady traffic. It expects this usage to continue for at least 3 years, possibly on newer instance families. The company also runs a 4-hour training job every night. The job saves checkpoints and only needs to finish before 8 AM. Which combination of purchasing options will MOST reduce costs? (Select TWO.)",
  "options": [
   "Buy a 3-year SageMaker AI Savings Plan sized to the endpoints' steady hourly usage.",
   "Use managed spot training for the nightly job, with checkpoints in S3 and a maximum wait time that ends before 8 AM.",
   "Buy a 3-year Compute Savings Plan sized to the endpoints' steady hourly usage.",
   "Buy Amazon Bedrock Provisioned Throughput with a 6-month commitment for the endpoints.",
   "Buy a 1-year SageMaker AI Savings Plan sized to the training job's full hourly usage."
  ],
  "answer": [0, 1],
  "hint": "Match each workload's pattern to a purchasing option: steady around the clock, or a few flexible hours each night.",
  "explanation": "SageMaker AI Savings Plans lower the price of SageMaker AI instance usage in exchange for a commitment to a specified amount of usage per hour for one or three years, regardless of instance family, size, component, or Region. That fits steady endpoints that may move to newer instances. Managed spot training runs on spare capacity at up to 90% lower cost than on-demand instances. Checkpoints let an interrupted job resume instead of restarting, and if spot capacity is unavailable, the job waits until MaxWaitTimeInSeconds and then stops rather than switching to on-demand instances.",
  "optionNotes": [
   "Correct: steady usage around the clock uses the whole hourly commitment, and the plan still applies if the endpoints move to newer instance families.",
   "Correct: spot capacity costs up to 90% less, checkpoints let interrupted runs resume, and the flexible deadline absorbs waits for capacity.",
   "Wrong: Compute Savings Plans apply to EC2, Fargate, and Lambda usage, not to SageMaker AI instances.",
   "Wrong: Provisioned Throughput reserves capacity for Amazon Bedrock models. It does not apply to SageMaker AI endpoints.",
   "Wrong: the commitment applies to every hour of the term, so sizing it to a 4-hour nightly job wastes it for the other 20 hours of each day."
  ],
  "visual": {
   "kind": "compare",
   "title": "Matching purchasing options to usage patterns",
   "columns": [
    {"id": "sp-endpoints", "label": "SageMaker AI Savings Plan for the endpoints"},
    {"id": "spot", "label": "Managed spot training"},
    {"id": "compute-sp", "label": "Compute Savings Plan"},
    {"id": "pt", "label": "Bedrock Provisioned Throughput"},
    {"id": "sp-training", "label": "Savings Plan sized to the training job"}
   ],
   "rows": [
    {"label": "Applies to this usage", "cells": ["Yes: SageMaker AI instance usage of any family", "Yes: training jobs that tolerate interruptions", "No: covers EC2, Fargate, and Lambda", "No: covers Amazon Bedrock models", "Yes, but the job runs only 4 of every 24 hours"], "key": true},
    {"label": "Fits the pattern", "cells": ["Steady around the clock for years", "A flexible nightly window with checkpoints", "Does not apply", "Does not apply", "No: 20 idle hours of commitment each day"]},
    {"label": "Savings", "cells": ["Lower prices for a 1- or 3-year commitment", "Up to 90% compared with on-demand", "None for SageMaker AI", "None for SageMaker AI", "Lost on the idle hours"]}
   ],
   "map": ["sp-endpoints", "spot", "compute-sp", "pt", "sp-training"]
  },
  "library": ["sagemaker-savings-plans", "managed-spot-training"],
  "refs": ["https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html"]
 },
 {
  "id": "q-4.2.7-01",
  "skill": "4.2.7",
  "type": "single",
  "question": "A law firm's assistant on Amazon Bedrock sends a 2,000-token system prompt and a 50,000-token contract with every question. Lawyers usually ask 10 to 20 questions about the same contract within a few minutes, and the questions need the reasoning of the current model. Input tokens make up most of the cost, and users wait a long time for the first token. Which change reduces cost and latency with the LEAST effort?",
  "options": [
   "Add a cache checkpoint after the system prompt and the contract so that later questions reuse the cached prefix.",
   "Create an intelligent prompt router that sends simple questions to a smaller model in the same family.",
   "Send the questions through batch inference jobs instead of on-demand calls.",
   "Distill the current model into a smaller student model for contract questions."
  ],
  "answer": [0],
  "hint": "Find the part of every request that repeats.",
  "explanation": "Prompt caching reduces inference response latency and input token costs on supported models. A cache checkpoint marks the end of the prefix to cache, here the system prompt and the contract. While the cache lives, later questions reuse the prefix instead of processing it again. The cache's Time To Live (TTL) resets with each cache hit; many models support 5 minutes and some support 1 hour, which fits questions asked a few minutes apart.",
  "optionNotes": [
   "Correct: the 52,000-token prefix repeats in every request, so caching it lowers input token costs and the wait for the first token.",
   "Wrong: the questions need the current model's reasoning, and every request would still process the full 52,000-token prompt.",
   "Wrong: batch jobs run asynchronously, but lawyers wait for each answer during the session.",
   "Wrong: distillation needs a training job and evaluation, the questions need the current model's reasoning, and every request would still send the full contract."
  ],
  "visual": {"use": "fm-cost-levers", "map": ["cache", "routing", "batch", "distill"]},
  "library": ["prompt-caching"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html"]
 },
 {
  "id": "q-4.2.9-01",
  "skill": "4.2.9",
  "type": "single",
  "question": "A company's support assistant sends every request to Amazon Nova Pro through Amazon Bedrock. About 70% of the requests are short, simple questions in English that Amazon Nova Lite answers equally well. Prompts are short and different for every user, and traffic varies a lot during the day. The company wants to lower its inference cost without building or maintaining its own request classifier. Which solution meets these requirements?",
  "options": [
   "Create an intelligent prompt router with Amazon Nova Lite as the fallback model and Amazon Nova Pro as the other model.",
   "Add cache checkpoints to every prompt so that repeated tokens are read from the cache.",
   "Buy Provisioned Throughput for Amazon Nova Pro, and send all requests to it.",
   "Write a Lambda function that classifies each request with keyword rules and sends the simple questions to Amazon Nova Lite."
  ],
  "answer": [0],
  "hint": "Look for a managed feature that decides for each request which model should answer it.",
  "explanation": "Amazon Bedrock intelligent prompt routing provides a single serverless endpoint that routes requests between models in the same family. It predicts the response quality of each model for each request. With Nova Lite as the fallback model, the router switches to Nova Pro only when Nova Pro's predicted response quality is better by more than the response quality difference you set, so simple questions stay on the cheaper model. Routing is optimized for English prompts, which matches this traffic.",
  "optionNotes": [
   "Correct: the router keeps simple requests on Nova Lite and switches to Nova Pro only when it predicts a clearly better answer, with no custom classifier.",
   "Wrong: the prompts are short and different for every user, so there is no long repeated prefix to cache.",
   "Wrong: Provisioned Throughput is billed hourly, which suits steady high volume, and every request would still use the larger model.",
   "Wrong: this is the custom classifier that the company does not want to build or maintain."
  ],
  "visual": {"use": "fm-cost-levers", "map": ["routing", "cache", null, null], "labels": [null, null, "Provisioned Throughput for Nova Pro", "Custom keyword classifier in Lambda"]},
  "library": ["intelligent-prompt-routing"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html"]
 },
 {
  "id": "q-4.3.1-01",
  "skill": "4.3.1",
  "type": "single",
  "question": "A company's CodePipeline pipeline builds inference container images and pushes them to Amazon ECR, where the registry uses basic scanning on push. Images that were clean when pushed often stay in production for months. The security team wants new findings whenever a newly published CVE affects an image that is already in the registry, including vulnerabilities in the Python packages inside the image. Which solution meets these requirements with the LEAST operational overhead?",
  "options": [
   "Switch the registry to enhanced scanning with Amazon Inspector, and turn on continuous scanning for the repositories.",
   "Keep basic scanning, and add a nightly CodeBuild job that pushes every production image again to trigger a scan on push.",
   "Turn on AWS Config to record configuration changes to the ECR repositories.",
   "Run Amazon Macie sensitive data discovery jobs on the S3 bucket that stores the pipeline's build artifacts."
  ],
  "answer": [0],
  "hint": "Look for scanning that reacts to new vulnerability data, not only to new images.",
  "explanation": "Amazon ECR basic scanning scans images on push or manually. Enhanced scanning uses Amazon Inspector to scan for operating system and programming language package vulnerabilities. With continuous scanning, Inspector rescans an image whenever it adds a new CVE to its database that is relevant to that image. Images stay monitored while they were pushed or used recently (within 7 days by default) or within the configured re-scan duration, so images running in production keep getting findings.",
  "optionNotes": [
   "Correct: continuous scanning rescans images when Inspector adds a relevant CVE, and enhanced scanning covers programming language packages such as Python libraries.",
   "Wrong: re-pushing images every night is a custom workaround to maintain, and basic scanning still runs only on push or manually.",
   "Wrong: AWS Config records and evaluates resource configurations. It does not scan image contents for vulnerabilities.",
   "Wrong: Macie finds sensitive data such as PII in S3. It does not scan container images for vulnerabilities."
  ],
  "visual": {
   "kind": "compare",
   "title": "Finding new vulnerabilities in images already in ECR",
   "columns": [
    {"id": "enhanced", "label": "Inspector enhanced scanning, continuous"},
    {"id": "repush", "label": "Basic scanning with nightly re-push"},
    {"id": "config", "label": "AWS Config"},
    {"id": "macie", "label": "Amazon Macie"}
   ],
   "rows": [
    {"label": "Finds new CVEs in images already pushed", "cells": ["Yes: rescans when Inspector adds a relevant CVE", "Only by pushing every image again", "No: records configuration changes", "No: finds sensitive data in S3"], "key": true},
    {"label": "Scans when", "cells": ["After push and whenever relevant CVEs are added", "On push or manually", "When resource configurations change", "When a discovery job runs"]},
    {"label": "Overhead", "cells": ["A registry setting", "A custom nightly job to maintain", "Low, but no vulnerability data", "Low, but no vulnerability data"]}
   ],
   "map": ["enhanced", "repush", "config", "macie"]
  },
  "library": ["amazon-inspector"],
  "refs": ["https://docs.aws.amazon.com/inspector/latest/user/scanning-ecr.html"]
 },
 {
  "id": "q-4.3.2-01",
  "skill": "4.3.2",
  "type": "multi",
  "question": "An ML team runs SageMaker AI training jobs that read training data from s3://acme-ml-data/train/ and write model artifacts to s3://acme-ml-artifacts/models/. The training data is encrypted with SSE-KMS by using a customer managed key. The jobs' execution role has the AmazonS3FullAccess managed policy attached, and a security review requires least privilege for the role. Which combination of changes meets this requirement? (Select TWO.)",
  "options": [
   "Replace AmazonS3FullAccess with a policy that allows s3:ListBucket on the data bucket, s3:GetObject on the train/ objects, and s3:PutObject on the models/ path.",
   "Allow the role kms:Decrypt on the customer managed key that encrypts the training data.",
   "Replace AmazonS3FullAccess with the AmazonSageMakerFullAccess managed policy.",
   "Allow the role kms:* on all KMS keys in the account so that encryption never blocks a job.",
   "Add bucket policies that allow s3:* on both buckets for every principal in the account."
  ],
  "answer": [0, 1],
  "hint": "List exactly what the job touches: which objects it reads, where it writes, and what it must decrypt.",
  "explanation": "SageMaker AI assumes the execution role to run the training job, so the role needs only what the job does. AWS documents a scoped training policy: s3:ListBucket on the input bucket, and s3:GetObject and s3:PutObject on the input objects and the output path. Because the input uses SSE-KMS, the role also needs kms:Decrypt on that key. An output KMS key would need kms:Encrypt, and a volume KMS key would need kms:CreateGrant, but this job uses neither.",
  "optionNotes": [
   "Correct: the role can list the data bucket, read only the train/ objects, and write only to models/, which is all the job needs from S3.",
   "Correct: reading SSE-KMS encrypted input requires kms:Decrypt on that key, and the job needs nothing more from KMS.",
   "Wrong: AmazonSageMakerFullAccess grants S3 actions only on buckets or objects with sagemaker or aws-glue in the name, so these buckets would fail, and it adds many other permissions.",
   "Wrong: kms:* on every key allows far more than decrypting one key, the opposite of least privilege.",
   "Wrong: this opens both buckets to every principal in the account, which widens access instead of limiting it."
  ],
  "visual": {
   "kind": "flow",
   "title": "Least privilege for a training job",
   "nodes": [
    {"id": "job", "label": "Training job assumes the execution role"},
    {"id": "s3scope", "label": "Role policy: list the data bucket, read train/, write models/"},
    {"id": "kms", "label": "kms:Decrypt on the data's customer managed key"},
    {"id": "read", "label": "Reads the SSE-KMS training data"},
    {"id": "write", "label": "Writes model artifacts to models/"}
   ],
   "focus": "s3scope",
   "map": ["s3scope", "kms", null, null, null],
   "labels": [null, null, "AmazonSageMakerFullAccess", "kms:* on all keys", "s3:* bucket policies for all principals"]
  },
  "library": ["sagemaker-execution-roles"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html"]
 },
 {
  "id": "q-4.3.4-01",
  "skill": "4.3.4",
  "type": "single",
  "question": "During an audit, a company finds a SageMaker AI endpoint configuration that does not specify a KMS key. The security team must find out who created the configuration and when. The team must also be notified automatically whenever an endpoint configuration without a KMS key exists in the future. Which solution meets these requirements with the LEAST operational overhead?",
  "options": [
   "Look up the CreateEndpointConfig event in AWS CloudTrail, and turn on the AWS Config managed rule sagemaker-endpoint-configuration-kms-key-configured with notifications for noncompliant results.",
   "Search the endpoint's CloudWatch Logs for the creation event, and schedule a Lambda function that checks every endpoint configuration for a KMS key each day.",
   "Trace the application's requests to the endpoint with AWS X-Ray, and create a CloudWatch alarm on the endpoint's invocation errors.",
   "Look up the CreateEndpointConfig event in AWS CloudTrail, and ask each team to review its endpoint configurations every month."
  ],
  "answer": [0],
  "hint": "One requirement is about the past (who did it), the other about the future (detect it automatically).",
  "explanation": "CloudTrail captures all API calls for SageMaker AI as events, and every event records who made the request, so the CreateEndpointConfig event shows the identity and time. Event history keeps 90 days of management events; a trail keeps an ongoing record in S3. The AWS Config managed rule sagemaker-endpoint-configuration-kms-key-configured marks an endpoint configuration NON_COMPLIANT when KmsKeyId is not specified, and compliance changes can trigger notifications, for example through Amazon EventBridge rules.",
  "optionNotes": [
   "Correct: CloudTrail answers who and when, and the managed Config rule flags every future configuration without a KMS key, with no custom code.",
   "Wrong: the endpoint's container logs do not record who called the SageMaker API, and a custom daily Lambda check adds code to maintain.",
   "Wrong: X-Ray traces requests through an application, and invocation errors measure endpoint health. Neither shows who created a configuration or checks its KMS settings.",
   "Wrong: CloudTrail finds the creator, but monthly manual reviews are neither automatic nor timely."
  ],
  "visual": {
   "kind": "compare",
   "title": "Auditing changes and enforcing rules",
   "columns": [
    {"id": "ct-config", "label": "CloudTrail + Config managed rule"},
    {"id": "logs-lambda", "label": "Container logs + daily Lambda check"},
    {"id": "xray", "label": "X-Ray + error alarm"},
    {"id": "ct-manual", "label": "CloudTrail + monthly manual review"}
   ],
   "rows": [
    {"label": "Finds who created the configuration", "cells": ["Yes: the CloudTrail event records the caller", "No: container logs do not record API callers", "No", "Yes: the CloudTrail event records the caller"]},
    {"label": "Flags future configurations without a KMS key automatically", "cells": ["Yes: NON_COMPLIANT when KmsKeyId is missing", "Yes, with custom code to maintain", "No", "No: depends on people each month"], "key": true},
    {"label": "Overhead", "cells": ["Managed rule, no code", "A Lambda function and a schedule", "Low, but wrong data", "Recurring manual work"]}
   ],
   "map": ["ct-config", "logs-lambda", "xray", "ct-manual"]
  },
  "library": ["cloudtrail", "aws-config"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/logging-using-cloudtrail.html", "https://docs.aws.amazon.com/config/latest/developerguide/sagemaker-endpoint-configuration-kms-key-configured.html"]
 },
 {
  "id": "q-4.3.8-01",
  "skill": "4.3.8",
  "type": "single",
  "question": "A company runs a third-party summarization tool in an Amazon ECS task. The tool can authenticate to Amazon Bedrock only with an API key sent as a bearer token; it cannot sign requests with AWS credentials. The task already has an IAM task role with permissions for the required model. The security team requires credentials that expire within hours and no long-lived secrets. Which solution meets these requirements?",
  "options": [
   "Use the token generator library with the task role's credentials to create short-term Amazon Bedrock API keys, calling it before each request.",
   "Create a long-term Amazon Bedrock API key, and rotate it manually every 90 days.",
   "Create a long-term Amazon Bedrock API key, store it in AWS Secrets Manager, and have the task read it at startup.",
   "Give the tool the access key ID and secret access key of an IAM user that has Bedrock permissions."
  ],
  "answer": [0],
  "hint": "Which credential works as a bearer token, comes from the role the task already has, and expires on its own?",
  "explanation": "Amazon Bedrock API keys authenticate requests with a bearer token instead of AWS credentials. A short-term key inherits the permissions of the IAM principal that generated it, lasts up to 12 hours (or the session duration, whichever is shorter), works only in the Region where it was generated, and is recommended for production. For long-running applications, AWS recommends calling the token generator before each request; it returns a cached token while it is still valid or generates a new one. Long-term keys are associated with an IAM user, last until a configured expiration date, and are for exploration only.",
  "optionNotes": [
   "Correct: the keys come from the task role, expire within 12 hours, and no long-lived secret exists anywhere.",
   "Wrong: a long-term key lasts until its configured expiration date, is tied to an IAM user, and is meant for exploration only.",
   "Wrong: Secrets Manager protects where the key is stored, but the key itself is still long-lived and tied to an IAM user.",
   "Wrong: the tool cannot sign requests with AWS credentials, and IAM user access keys are long-lived secrets."
  ],
  "visual": {
   "kind": "compare",
   "title": "Credentials for calling Amazon Bedrock",
   "columns": [
    {"id": "short", "label": "Short-term API key from the task role"},
    {"id": "long", "label": "Long-term API key"},
    {"id": "long-sm", "label": "Long-term API key in Secrets Manager"},
    {"id": "iam-user", "label": "IAM user access keys"}
   ],
   "rows": [
    {"label": "Works with a bearer-token-only tool", "cells": ["Yes", "Yes", "Yes", "No: the tool cannot sign requests"]},
    {"label": "Lifetime", "cells": ["Up to 12 hours, or the session if shorter", "Until a configured expiration date", "Until a configured expiration date", "Until someone deactivates or deletes them"], "key": true},
    {"label": "Identity behind it", "cells": ["The task's IAM role", "An IAM user created for the key", "An IAM user created for the key", "An IAM user"]}
   ],
   "map": ["short", "long", "long-sm", "iam-user"]
  },
  "library": ["bedrock-api-keys"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys.html"]
 },
 {
  "id": "q-4.3.9-01",
  "skill": "4.3.9",
  "type": "single",
  "question": "A company's RAG assistant answers employee questions from HR policy documents in an Amazon Bedrock knowledge base. Reviewers find that some answers state benefit amounts that do not appear in the retrieved documents, and some answers do not address the employee's question. The company wants to block such responses automatically. Which Amazon Bedrock Guardrails policy meets this requirement?",
  "options": [
   "A contextual grounding check with grounding and relevance thresholds.",
   "A denied topic that describes questions about benefit amounts.",
   "A word filter that lists the benefit amounts that the company offers.",
   "Content filters set to high strength for every harmful category."
  ],
  "answer": [0],
  "hint": "The problem is not harmful content. It is answers that the source does not support.",
  "explanation": "Contextual grounding checks detect and filter hallucinations in model responses when a reference source and a user query are provided. Each response gets a grounding score (is it supported by the source?) and a relevance score (does it answer the query?), and the thresholds you set, from 0 to 0.99, are the minimum scores a response needs. Supported use cases include summarization, paraphrasing, and question answering, which covers RAG answers.",
  "optionNotes": [
   "Correct: the grounding score catches amounts the source does not support, and the relevance score catches answers that miss the question.",
   "Wrong: a denied topic blocks the whole subject, including correct answers about benefits.",
   "Wrong: word filters match exact words. They cannot tell whether an amount is supported by the retrieved documents.",
   "Wrong: content filters detect harmful categories such as hate or violence, not unsupported facts or irrelevant answers."
  ],
  "visual": {"use": "guardrail-policies", "map": ["grounding", "topics", "words", "content"]},
  "library": ["bedrock-guardrails"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html"]
 }
]);
