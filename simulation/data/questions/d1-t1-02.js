addQuestions([
 {
  "id": "q-1.1.4-02", "skill": "1.1.4", "type": "single",
  "question": "A food delivery app sends order events to an Amazon Kinesis data stream. A fraud model needs, for each customer, the number of orders in the last 10 minutes, available at inference time with millisecond latency. Which solution meets these requirements?",
  "options": [
   "Use Amazon Data Firehose to deliver the events to Amazon S3 and query the counts with Amazon Athena at inference time.",
   "Use Amazon Managed Service for Apache Flink to compute the 10-minute window counts and write them to the SageMaker Feature Store online store.",
   "Use an AWS Lambda function that stores each event in Amazon S3 and recounts the customer's files on every prediction request.",
   "Increase the stream's retention period to 7 days and have the inference code read the customer's last 10 minutes of records from the stream directly on every prediction request."
  ],
  "answer": [1],
  "hint": "A rolling count across events needs a processor that keeps state.",
  "explanation": "Managed Service for Apache Flink keeps state across events, so it can compute windowed aggregations such as a 10-minute count per customer. Writing the result to the Feature Store online store makes the latest value available with low latency at inference.",
  "optionNotes": [
   "Wrong: Athena queries take seconds and Firehose adds buffering delay.",
   "Correct: stateful windows plus a low-latency online store.",
   "Wrong: recounting files on every request is slow and does not scale.",
   "Wrong: reading a stream is not a low-latency lookup for one customer."
  ],
  "visual": {"use": "streaming-options", "map": ["firehose", "flink", "lambda", "kds"]},
  "library": ["managed-flink", "feature-store", "kinesis-data-streams"],
  "refs": ["https://docs.aws.amazon.com/managed-flink/latest/java/what-is.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html"]
 },
 {
  "id": "q-1.1.4-03", "skill": "1.1.4", "type": "single",
  "question": "A company runs Apache Kafka on premises to collect sensor data for ML. It is moving to AWS and wants to keep its existing Kafka producers and consumers with as few code changes as possible, without managing Kafka brokers. Which service should it use?",
  "options": [
   "Amazon Kinesis Data Streams with the Kinesis Producer Library",
   "Amazon Managed Streaming for Apache Kafka (Amazon MSK)",
   "Amazon Simple Queue Service (Amazon SQS) FIFO queues",
   "Amazon Data Firehose with direct PUT from each producer"
  ],
  "answer": [1],
  "hint": "Which option speaks the Kafka protocol?",
  "explanation": "Amazon MSK runs Apache Kafka as a managed service, so existing Kafka clients keep working with only connection changes and no brokers to operate.",
  "optionNotes": [
   "Wrong: Kinesis uses a different API, so producers and consumers must be rewritten.",
   "Correct: managed Kafka, compatible with existing clients.",
   "Wrong: SQS is a queue with a different API and no Kafka compatibility.",
   "Wrong: Firehose has its own API and no Kafka consumers."
  ],
  "visual": {"use": "streaming-options", "map": ["kds", "msk", null, "firehose"]},
  "library": ["kinesis-data-streams"],
  "refs": ["https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html"]
 },
 {
  "id": "q-1.1.4-04", "skill": "1.1.4", "type": "single",
  "question": "A web application sends JSON clickstream events that must land in Amazon S3 in Apache Parquet format for model training. The team wants no custom code or servers. A table for the events already exists in the AWS Glue Data Catalog. Which solution meets these requirements?",
  "options": [
   "Send the events to Amazon Data Firehose with record format conversion to Parquet, using the Glue table for the schema.",
   "Send the events to Amazon Kinesis Data Streams and write a consumer application that converts each batch to Parquet.",
   "Send the events to Amazon S3 as JSON and run an hourly AWS Glue job on an EC2 schedule to convert them.",
   "Send the events to Amazon SQS and have a Lambda function append each message to the current hour's Parquet file in S3, rotating to a new file every hour."
  ],
  "answer": [0],
  "hint": "One delivery service can change the record format on its way to S3.",
  "explanation": "Amazon Data Firehose can convert incoming JSON to Apache Parquet or Apache ORC before writing to S3. It uses a table in the AWS Glue Data Catalog for the schema, with no code to write.",
  "optionNotes": [
   "Correct: managed delivery with built-in Parquet conversion.",
   "Wrong: works, but you must write and run the conversion code.",
   "Wrong: adds a separate scheduled conversion step, more to operate than built-in conversion.",
   "Wrong: Parquet files cannot be appended to one message at a time."
  ],
  "visual": {"use": "streaming-options", "map": ["firehose", "kds", null, "lambda"]},
  "library": ["columnar-formats"],
  "refs": ["https://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html"]
 },
 {
  "id": "q-1.1.4-05", "skill": "1.1.4", "type": "single",
  "question": "A bug in a feature pipeline that consumes an Amazon Kinesis data stream corrupted 3 days of features. After the fix, the team must reprocess the original events from those 3 days. The stream uses the default retention. What should the team have configured to make this possible, and should configure now?",
  "options": [
   "Enhanced fan-out for the feature pipeline consumer",
   "A longer data retention period on the stream, such as 7 days",
   "On-demand capacity mode for the stream",
   "Server-side encryption with an AWS KMS customer managed key, so that records can be decrypted again after the bug fix"
  ],
  "answer": [1],
  "hint": "How long does a stream keep records by default?",
  "explanation": "Kinesis Data Streams keeps records for 24 hours by default, and you can extend retention up to 365 days. With 7-day retention, consumers can re-read the last 7 days of records after a bug fix.",
  "optionNotes": [
   "Wrong: enhanced fan-out adds read throughput, not history.",
   "Correct: retention decides how far back consumers can replay.",
   "Wrong: capacity mode affects throughput, not how long records are kept.",
   "Wrong: encryption protects records but does not keep them longer."
  ],
  "visual": {"use": "streaming-options", "map": [null, "kds", null, null]},
  "library": ["kinesis-data-streams"],
  "refs": ["https://docs.aws.amazon.com/streams/latest/dev/kinesis-extended-retention.html"]
 },
 {
  "id": "q-1.1.4-06", "skill": "1.1.4", "type": "single",
  "question": "A startup launches a mobile game and streams gameplay events into Amazon Kinesis Data Streams to train a churn model. Traffic is impossible to predict and may grow tenfold in a day. The team does not want to plan or adjust shards. Which configuration should the team use?",
  "options": [
   "Provisioned mode with an AWS Lambda function that splits shards every hour",
   "On-demand capacity mode",
   "Provisioned mode with 1,000 shards created up front",
   "Provisioned mode with enhanced fan-out for every consumer"
  ],
  "answer": [1],
  "hint": "One capacity mode adjusts to traffic for you.",
  "explanation": "In on-demand mode, Kinesis Data Streams scales capacity automatically with traffic, so there are no shards to plan or adjust. Provisioned mode requires shard planning.",
  "optionNotes": [
   "Wrong: custom resharding code is what the team wants to avoid.",
   "Correct: automatic scaling with no shard management.",
   "Wrong: 1,000 idle shards are expensive and may still be too few.",
   "Wrong: enhanced fan-out adds read throughput but does not scale writes."
  ],
  "visual": {"use": "streaming-options", "map": ["lambda", "kds", "kds", "kds"]},
  "library": ["kinesis-data-streams"],
  "refs": ["https://docs.aws.amazon.com/streams/latest/dev/how-do-i-size-a-stream.html"]
 },
 {
  "id": "q-1.1.4-07", "skill": "1.1.4", "type": "single",
  "question": "Amazon Data Firehose delivers events from many customers to Amazon S3. Each customer's events must be stored under its own prefix, such as customer_id=123/, so that each customer's model can be trained on its own data. The team does not want to write code. Which feature should the team use?",
  "options": [
   "S3 Event Notifications with an AWS Lambda function that reads each delivered object and moves its records to per-customer prefixes",
   "Firehose dynamic partitioning with a partitioning key taken from the customer_id field",
   "An S3 Lifecycle rule that filters objects by tag",
   "A Glue crawler that reorganizes the objects after delivery"
  ],
  "answer": [1],
  "hint": "Firehose can choose the S3 prefix from the data itself.",
  "explanation": "Firehose dynamic partitioning uses keys from the records, for example extracted from a JSON field with inline parsing, to build the S3 prefix. Each customer's events land under its own prefix without custom code.",
  "optionNotes": [
   "Wrong: moving objects after delivery needs code and doubles the writes.",
   "Correct: prefixes built from record fields at delivery time.",
   "Wrong: Lifecycle rules change storage classes or expire objects; they do not move data between prefixes.",
   "Wrong: crawlers catalog data; they do not move it."
  ],
  "visual": {"use": "streaming-options", "map": ["lambda", "firehose", null, null]},
  "library": ["columnar-formats"],
  "refs": ["https://docs.aws.amazon.com/firehose/latest/dev/dynamic-partitioning.html"]
 },
 {
  "id": "q-1.1.4-08", "skill": "1.1.4", "type": "single",
  "question": "A payment processor streams card transactions into an Amazon Kinesis data stream. Each transaction must be scored by a fraud model hosted on a SageMaker AI real-time endpoint within a few seconds of arrival. Which solution meets this requirement with the LEAST operational overhead?",
  "options": [
   "Use Amazon Data Firehose to deliver the transactions to S3 and run a Batch Transform job every hour.",
   "Configure an AWS Lambda function with the stream as an event source that invokes the endpoint for each batch of records.",
   "Run a fleet of Amazon EC2 instances that poll the stream with the Kinesis Client Library and call the endpoint.",
   "Store the transactions in Amazon DynamoDB with a TTL attribute and scan the table for unscored items every 5 minutes from a scheduled job."
  ],
  "answer": [1],
  "hint": "Which consumer reads the stream for you and scales with the shards?",
  "explanation": "A Lambda event source mapping reads batches from the stream and invokes the function, which calls the endpoint. There are no servers to manage, and scoring happens seconds after each record arrives.",
  "optionNotes": [
   "Wrong: hourly batch scoring misses the few-seconds requirement.",
   "Correct: serverless, near real-time scoring.",
   "Wrong: works, but you must run and scale the EC2 fleet.",
   "Wrong: polling every 5 minutes misses the requirement and scans are costly."
  ],
  "visual": {"use": "streaming-options", "map": ["firehose", "lambda", "kds", null]},
  "library": ["lambda", "kinesis-data-streams", "sagemaker-realtime"],
  "refs": ["https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html"]
 },
 {
  "id": "q-1.1.4-09", "skill": "1.1.4", "type": "single",
  "question": "A predictive maintenance model must see each machine's sensor readings in the exact order they were produced. Thousands of machines send readings. Which ingestion design preserves order for each machine while still scaling across machines?",
  "options": [
   "An Amazon SQS standard queue with many consumers",
   "An Amazon Kinesis data stream with machine_id as the partition key",
   "An Amazon Kinesis data stream with a random partition key for every record",
   "Amazon Data Firehose delivering to S3 with a 60-second buffer"
  ],
  "answer": [1],
  "hint": "Ordering in Kinesis is kept per shard, and the partition key chooses the shard.",
  "explanation": "Kinesis Data Streams keeps records in order within a shard, and all records with the same partition key go to the same shard. With machine_id as the key, each machine's readings stay in order, while different machines spread across shards.",
  "optionNotes": [
   "Wrong: standard queues do not guarantee order.",
   "Correct: order per machine, scale across machines.",
   "Wrong: random keys spread one machine's readings across shards, so their order is lost.",
   "Wrong: Firehose batches data for delivery and gives no per-machine ordering for consumers."
  ],
  "visual": {"use": "streaming-options", "map": [null, "kds", "kds", "firehose"]},
  "library": ["kinesis-data-streams"],
  "refs": ["https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html"]
 },
 {
  "id": "q-1.1.4-10", "skill": "1.1.4", "type": "multi",
  "question": "A company collects IoT events in an Amazon MSK cluster. The ML team wants the events delivered to Amazon S3 continuously for training, without writing a custom consumer application. Which solutions meet this requirement? (Select TWO.)",
  "options": [
   "Amazon Data Firehose with the MSK cluster as its source",
   "MSK Connect with an Amazon S3 sink connector",
   "An AWS Glue crawler pointed at the Kafka topic",
   "Amazon Athena federated queries against the topic every minute",
   "Amazon SNS subscribed to the Kafka topic"
  ],
  "answer": [0, 1],
  "hint": "Look for managed ways to read a Kafka topic and write to S3.",
  "explanation": "Firehose can read from an MSK cluster and deliver to S3. MSK Connect runs Kafka Connect connectors, such as an S3 sink connector, as a managed service. Neither needs a custom consumer application.",
  "optionNotes": [
   "Correct: managed delivery from MSK to S3.",
   "Correct: a managed Kafka Connect sink to S3.",
   "Wrong: crawlers catalog data; they do not move streaming data.",
   "Wrong: repeated queries are not continuous delivery.",
   "Wrong: SNS cannot subscribe to Kafka topics."
  ],
  "visual": {"use": "streaming-options", "map": ["firehose", "msk", null, null, null]},
  "library": ["kinesis-data-streams"],
  "refs": ["https://docs.aws.amazon.com/firehose/latest/dev/writing-with-msk.html", "https://docs.aws.amazon.com/msk/latest/developerguide/msk-connect.html"]
 },
 {
  "id": "q-1.1.4-11", "skill": "1.1.4", "type": "single",
  "question": "A recommendation team needs a rolling 1-hour count of product views per user, computed continuously from a stream of view events. If the processing application restarts, it must continue from where it stopped without losing or double-counting events. Which service is the BEST fit?",
  "options": [
   "AWS Lambda with the stream as an event source",
   "Amazon Managed Service for Apache Flink with checkpointing",
   "Amazon Data Firehose with a transformation Lambda function",
   "An AWS Glue crawler that runs every minute on the raw event files and updates a view-count column in the Data Catalog"
  ],
  "answer": [1],
  "hint": "Which option keeps state and recovers it after a restart?",
  "explanation": "Apache Flink keeps state for windows and aggregations and takes checkpoints. After a restart, the application restores state from the latest checkpoint, so the counts stay correct. Managed Service for Apache Flink runs it without servers to manage.",
  "optionNotes": [
   "Wrong: Lambda is stateless between invocations, so rolling counts need an external store and careful code.",
   "Correct: stateful windows with checkpoint recovery.",
   "Wrong: Firehose transforms records one batch at a time and keeps no state across batches.",
   "Wrong: crawlers infer schemas; they do not process streams."
  ],
  "visual": {"use": "streaming-options", "map": ["lambda", "flink", "firehose", null]},
  "library": ["managed-flink"],
  "refs": ["https://docs.aws.amazon.com/managed-flink/latest/java/how-fault.html"]
 },
 {
  "id": "q-1.1.5-02", "skill": "1.1.5", "type": "single",
  "question": "An ML engineer is preparing a dataset of prompt and completion pairs to fine-tune a model in Amazon Bedrock. Which file format should the engineer use for the training data?",
  "options": [
   "A single JSON array that contains all records",
   "JSON Lines (.jsonl), with one JSON object per line",
   "Apache Parquet files partitioned by date",
   "CSV with a header row of prompt and completion, encoded as UTF-8 and stored in the same S3 bucket as the validation set"
  ],
  "answer": [1],
  "hint": "Bedrock customization datasets put one record on each line.",
  "explanation": "Amazon Bedrock fine-tuning datasets use JSON Lines: each line is one JSON object holding one training record, following the schema for the chosen model.",
  "optionNotes": [
   "Wrong: one large array is not the JSON Lines format.",
   "Correct: one record per line in a .jsonl file.",
   "Wrong: Parquet is for analytics and tabular training, not Bedrock fine-tuning datasets.",
   "Wrong: CSV is not the supported format for Bedrock customization."
  ],
  "visual": {"use": "data-formats", "map": [null, "json", "parquet", "csv"]},
  "library": ["supervised-fine-tuning", "columnar-formats"],
  "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-prepare.html"]
 },
 {
  "id": "q-1.1.5-03", "skill": "1.1.5", "type": "single",
  "question": "A streaming pipeline writes millions of small event records per hour to Amazon S3. Producers add new optional fields every few weeks, and older consumers must keep reading the data. The data is written far more often than it is analyzed. Which format fits these requirements BEST?",
  "options": [
   "Apache Avro",
   "Apache Parquet",
   "CSV with a header row",
   "Plain text logs"
  ],
  "answer": [0],
  "hint": "Look for a row-based binary format that stores its schema with the data.",
  "explanation": "Apache Avro is a row-based binary format that stores the schema with the data and supports schema evolution. Row-based writing suits write-heavy streaming pipelines.",
  "optionNotes": [
   "Correct: write-friendly rows with schema evolution.",
   "Wrong: Parquet is columnar and best for analytical reads; it is less suited to many small streaming writes.",
   "Wrong: CSV has no schema beyond a header, so added fields break readers.",
   "Wrong: plain text has no schema at all."
  ],
  "visual": {"use": "data-formats", "map": ["avro", "parquet", "csv", null]},
  "library": ["columnar-formats"],
  "refs": ["https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-format-avro-home.html"]
 },
 {
  "id": "q-1.1.5-04", "skill": "1.1.5", "type": "single",
  "question": "An ML engineer trains a model with a SageMaker AI built-in algorithm on CSV data. The training job fails because the algorithm reads the column names as data and treats the wrong column as the label. The label is currently the last column. How should the engineer fix the CSV files?",
  "options": [
   "Keep the header row and set the label column name in the hyperparameters.",
   "Remove the header row and move the target variable to the first column.",
   "Convert the files to JSON Lines with a label field.",
   "Quote every value and keep the label as the last column."
  ],
  "answer": [1],
  "hint": "Built-in algorithms expect a specific CSV layout.",
  "explanation": "For CSV training data, SageMaker AI requires that the file has no header record and that the target variable is in the first column. For unsupervised algorithms with no target, you set label_size=0 in the content type.",
  "optionNotes": [
   "Wrong: header rows are not supported for CSV training data.",
   "Correct: no header, target in the first column.",
   "Wrong: built-in algorithms that read CSV do not use a JSON label field.",
   "Wrong: quoting does not change the required header and column layout."
  ],
  "visual": {"use": "data-formats", "map": ["csv", "csv", "json", "csv"]},
  "library": ["xgboost"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-training.html"]
 },
 {
  "id": "q-1.1.5-05", "skill": "1.1.5", "type": "single",
  "question": "An AWS Glue Spark job reads one 200 GB gzip-compressed CSV file each night. The job uses 20 workers, but one task runs for hours while the others sit idle. Which change will let the job read the data in parallel?",
  "options": [
   "Add more G.1X workers to the job.",
   "Store the data as many smaller files, or in a splittable format such as Parquet.",
   "Change the compression from gzip to zip and raise the number of workers to 40 so that each worker gets a smaller share of the file.",
   "Enable job bookmarks."
  ],
  "answer": [1],
  "hint": "Can Spark split a single gzip file across tasks?",
  "explanation": "A gzip file cannot be split, so Spark reads the whole 200 GB file in one task. Writing the data as many smaller files, or in a splittable columnar format such as Parquet, lets every worker read part of it.",
  "optionNotes": [
   "Wrong: more workers do not help when only one task can read the file.",
   "Correct: splittable input lets work spread across workers.",
   "Wrong: zip has the same problem for a single large file.",
   "Wrong: bookmarks skip already processed data; they do not split files."
  ],
  "visual": {"use": "data-formats", "map": ["csv", "parquet", "csv", null]},
  "library": ["columnar-formats", "glue-etl"],
  "refs": ["https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html", "https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-format-csv-home.html"]
 },
 {
  "id": "q-1.1.5-06", "skill": "1.1.5", "type": "single",
  "question": "An AWS Glue job writes 3 years of transaction data to Amazon S3 as Parquet for Athena and model training. Most queries filter by transaction date, and some by country. The table has 40 million distinct customer IDs. How should the data be partitioned?",
  "options": [
   "By customer_id",
   "By year, month, and day of the transaction date",
   "By transaction_id",
   "Not at all, and instead sort the files by customer_id so that queries can skip files by using Parquet statistics"
  ],
  "answer": [1],
  "hint": "Partition on columns that queries filter on and that have a moderate number of values.",
  "explanation": "Partitioning by date matches how queries filter, so Athena reads only the relevant prefixes. High-cardinality keys such as customer or transaction IDs would create millions of tiny partitions and files.",
  "optionNotes": [
   "Wrong: 40 million partitions create tiny files and slow every query.",
   "Correct: matches the common filter with a manageable number of partitions.",
   "Wrong: every row would be its own partition.",
   "Wrong: without partitions, every query scans all 3 years."
  ],
  "visual": {"use": "data-formats", "map": [null, "parquet", null, null]},
  "library": ["athena", "columnar-formats"],
  "refs": ["https://docs.aws.amazon.com/athena/latest/ug/partitions.html"]
 },
 {
  "id": "q-1.1.5-07", "skill": "1.1.5", "type": "single",
  "question": "A team writes new daily partitions to Amazon S3 in Hive style, such as s3://bucket/events/dt=2026-11-29/. Athena queries do not return the newest days until someone runs a repair command. The team wants new partitions to be queryable immediately without maintenance. What should the team configure?",
  "options": [
   "Partition projection on the Athena table",
   "An S3 Lifecycle rule for the events prefix",
   "S3 Versioning on the bucket",
   "A larger Athena workgroup data scanned limit"
  ],
  "answer": [0],
  "hint": "One Athena feature calculates partition locations instead of reading them from the catalog.",
  "explanation": "With partition projection, Athena computes partition values and locations from rules in the table properties, so new date partitions are queryable as soon as the data lands. No repair command or crawler run is needed.",
  "optionNotes": [
   "Correct: partitions are calculated, so there is nothing to register.",
   "Wrong: Lifecycle rules manage storage classes and expiration.",
   "Wrong: versioning keeps object versions; it does not register partitions.",
   "Wrong: scan limits control cost, not partition discovery."
  ],
  "visual": {"use": "data-formats", "map": ["parquet", null, null, null]},
  "library": ["athena"],
  "refs": ["https://docs.aws.amazon.com/athena/latest/ug/partition-projection.html"]
 },
 {
  "id": "q-1.1.5-08", "skill": "1.1.5", "type": "single",
  "question": "A SageMaker AI Batch Transform job scores a 50 GB CSV file in which each line is one record. The job fails because whole-file requests are larger than the container accepts. Which setting fixes this?",
  "options": [
   "Set SplitType to Line so that records are sent in mini-batches.",
   "Set the input mode to Pipe.",
   "Increase the instance count to 10.",
   "Compress the file with gzip and set the content type to application/x-gzip so that the container decompresses it before inference."
  ],
  "answer": [0],
  "hint": "Batch Transform can split a file into records before sending requests.",
  "explanation": "With SplitType set to Line, Batch Transform splits the CSV file into records and sends them in mini-batches that fit the maximum payload size, instead of sending the whole file as one request.",
  "optionNotes": [
   "Correct: requests become mini-batches of lines.",
   "Wrong: Pipe is a training input mode, not a transform request setting.",
   "Wrong: more instances still send the whole file as one request.",
   "Wrong: compression does not split the file into records."
  ],
  "visual": {"use": "sm-inference", "map": ["batch", null, null, null]},
  "library": ["sagemaker-batch"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html"]
 },
 {
  "id": "q-1.1.5-09", "skill": "1.1.5", "type": "single",
  "question": "A team stores nested JSON order documents, each with a list of line items, and wants analysts to query them efficiently with Athena while reading only a few fields. The nested structure must be kept. Which format should the team convert the data to?",
  "options": [
   "CSV, with each line item flattened into extra columns",
   "Apache Parquet, which supports nested types",
   "Uncompressed JSON Lines",
   "Plain text with a custom delimiter"
  ],
  "answer": [1],
  "hint": "Look for a columnar format that also supports nesting.",
  "explanation": "Parquet is columnar and supports nested types, so Athena can read just the needed fields, including fields inside nested structures, while keeping the original shape of the data.",
  "optionNotes": [
   "Wrong: flattening loses the nested structure and CSV is row-based.",
   "Correct: columnar reads with nesting kept.",
   "Wrong: JSON Lines keeps nesting but is row-based, so queries scan whole records.",
   "Wrong: custom delimited text loses structure and types."
  ],
  "visual": {"use": "data-formats", "map": ["csv", "parquet", "json", null]},
  "library": ["columnar-formats", "athena"],
  "refs": ["https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html"]
 },
 {
  "id": "q-1.1.5-10", "skill": "1.1.5", "type": "single",
  "question": "A data scientist wants to train a k-means clustering model with a SageMaker AI built-in algorithm on CSV data that has no label column. Which content type should the training channel use?",
  "options": [
   "text/csv;label_size=0",
   "text/csv;header=present",
   "application/json",
   "text/csv;label_size=1"
  ],
  "answer": [0],
  "hint": "Unsupervised algorithms have no target column.",
  "explanation": "For unsupervised algorithms that have no target, you set the number of label columns in the content type to zero: text/csv;label_size=0. Otherwise SageMaker AI treats the first column as the target.",
  "optionNotes": [
   "Correct: tells the algorithm there is no label column.",
   "Wrong: CSV training data must not have a header record.",
   "Wrong: this algorithm reads CSV or RecordIO-protobuf data, not this JSON content type.",
   "Wrong: this would treat the first feature as a label."
  ],
  "visual": {"use": "data-formats", "map": ["csv", "csv", "json", "csv"]},
  "library": [],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-training.html"]
 },
 {
  "id": "q-1.1.5-11", "skill": "1.1.5", "type": "multi",
  "question": "A team wants to store a large training dataset in a columnar format so that queries and training jobs read only the columns they need. Which formats are columnar? (Select TWO.)",
  "options": [
   "Apache Parquet",
   "Apache ORC",
   "Apache Avro",
   "JSON Lines",
   "CSV"
  ],
  "answer": [0, 1],
  "hint": "Two of these formats store each column separately.",
  "explanation": "Parquet and ORC store each column separately with per-column compression and statistics. Avro, JSON Lines, and CSV store whole records together.",
  "optionNotes": [
   "Correct: columnar.",
   "Correct: columnar.",
   "Wrong: row-based binary.",
   "Wrong: row-based text.",
   "Wrong: row-based text."
  ],
  "visual": {"use": "data-formats", "map": ["parquet", "orc", "avro", "json", "csv"]},
  "library": ["columnar-formats"],
  "refs": ["https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html"]
 },
 {
  "id": "q-1.1.6-01", "skill": "1.1.6", "type": "single",
  "question": "Every night, an ML team must join 400 GB of clickstream data in Amazon S3 with customer records from an Amazon RDS database and write the result as Parquet for training. The team wants a serverless solution. Which service should the team use?",
  "options": [
   "An AWS Lambda function that loads both datasets into memory",
   "An AWS Glue ETL job that reads both sources and writes Parquet to Amazon S3",
   "An Amazon Athena view over the clickstream only, with the customer records joined later in the training script",
   "A SageMaker AI notebook instance that runs the join with pandas each night"
  ],
  "answer": [1],
  "hint": "Look for serverless Spark that can read JDBC and S3 sources.",
  "explanation": "AWS Glue ETL jobs run Apache Spark without servers to manage. A job can read the RDS tables through a JDBC connection and the clickstream data from S3, join them in parallel, and write partitioned Parquet.",
  "optionNotes": [
   "Wrong: 400 GB does not fit in a Lambda function's memory, and runs are time-limited.",
   "Correct: serverless Spark built for large joins across sources.",
   "Wrong: moves the join into training code instead of producing a clean dataset.",
   "Wrong: a notebook instance is a server you manage, and pandas on one machine struggles with 400 GB."
  ],
  "visual": {"use": "data-prep-tools", "map": [null, "glue", null, "dw"]},
  "library": ["glue-etl", "rds"],
  "refs": ["https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html"]
 },
 {
  "id": "q-1.1.6-02", "skill": "1.1.6", "type": "single",
  "question": "A company merged with a competitor. Customer records from the two CRMs must be combined into one training dataset, but the same customer often appears in both with different IDs and slightly different names and addresses. Which approach finds these duplicates with the LEAST custom code?",
  "options": [
   "Join the two datasets on customer ID in an AWS Glue job.",
   "Use the FindMatches ML transform in AWS Glue, trained with a small set of labeled matching examples.",
   "Remove rows with identical email addresses by using a SQL DISTINCT query.",
   "Export both datasets to a spreadsheet and ask a data analyst to compare the records manually, marking duplicates for deletion."
  ],
  "answer": [1],
  "hint": "Exact joins cannot match records that differ slightly.",
  "explanation": "FindMatches is a machine learning transform that identifies records referring to the same entity even when fields do not match exactly. You teach it with labeled examples of matches and non-matches, then run it in a Glue job.",
  "optionNotes": [
   "Wrong: the IDs differ between the systems, so an ID join finds nothing.",
   "Correct: fuzzy matching learned from a few labeled examples.",
   "Wrong: exact matches miss records with different or missing emails.",
   "Wrong: manual comparison does not scale."
  ],
  "visual": {"kind": "flow", "title": "Finding duplicate customers across systems", "nodes": [{"id": "crm1", "label": "CRM A records"}, {"id": "crm2", "label": "CRM B records"}, {"id": "fm", "label": "FindMatches transform", "sub": "trained on labeled pairs"}, {"id": "out", "label": "Deduplicated customers"}], "focus": "fm", "map": [null, "fm", null, null]},
  "library": ["glue-etl", "data-cleaning"],
  "refs": ["https://docs.aws.amazon.com/glue/latest/dg/machine-learning.html"]
 },
 {
  "id": "q-1.1.6-03", "skill": "1.1.6", "type": "single",
  "question": "A nightly AWS Glue job merges new order files from Amazon S3 with existing reference data. The job re-reads 3 years of order files every night, even though only one day of files is new. Which feature should the team enable so that each run processes only new files?",
  "options": [
   "Glue job bookmarks",
   "Glue Flex execution class",
   "Auto scaling for the job",
   "A Glue crawler schedule"
  ],
  "answer": [0],
  "hint": "Which feature remembers what an earlier run already processed?",
  "explanation": "Job bookmarks track the data that a job has already processed, so a scheduled run reads only new data.",
  "optionNotes": [
   "Correct: incremental processing of new files.",
   "Wrong: Flex lowers cost but still reads everything.",
   "Wrong: auto scaling adjusts workers but does not skip old files.",
   "Wrong: a crawler updates the catalog; it does not control what the job reads."
  ],
  "visual": {"use": "data-prep-tools", "map": ["glue", null, null, null]},
  "library": ["glue-etl"],
  "refs": ["https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html"]
 },
 {
  "id": "q-1.1.6-04", "skill": "1.1.6", "type": "single",
  "question": "Customer profile updates arrive daily and must be merged into a customer table in the S3 data lake: new customers inserted, existing customers updated, and closed accounts deleted. Analysts query the table with Athena. Which approach supports this with the LEAST custom code?",
  "options": [
   "Store the table as Apache Iceberg and run an Athena MERGE INTO statement each day.",
   "Append the daily files to the existing CSV table and deduplicate in every query.",
   "Rewrite the whole table from scratch every day with a Lambda function.",
   "Store each day's updates in a new table in the Glue Data Catalog and union all daily tables in an Athena view that analysts query."
  ],
  "answer": [0],
  "hint": "One table format supports transactional inserts, updates, and deletes from Athena.",
  "explanation": "Athena supports MERGE INTO for Apache Iceberg tables. A single transactional statement can insert, update, and delete rows based on the daily updates.",
  "optionNotes": [
   "Correct: transactional upserts and deletes in one statement.",
   "Wrong: every query must handle duplicates, which is slow and error-prone.",
   "Wrong: full rewrites do not scale and need custom code.",
   "Wrong: the view grows forever and does not apply updates or deletes."
  ],
  "visual": {"kind": "flow", "title": "Upserting daily changes into the data lake", "nodes": [{"id": "updates", "label": "Daily profile updates"}, {"id": "merge", "label": "Athena MERGE INTO", "sub": "insert, update, delete"}, {"id": "iceberg", "label": "Iceberg table in S3"}, {"id": "query", "label": "Analysts and training"}], "focus": "merge", "map": ["merge", null, null, null]},
  "library": ["athena"],
  "refs": ["https://docs.aws.amazon.com/athena/latest/ug/merge-into-statement.html"]
 },
 {
  "id": "q-1.1.6-05", "skill": "1.1.6", "type": "single",
  "question": "A Spark job on AWS Glue joins a 2 TB fact table of events with a 50 MB table of product categories. The join stage shuffles huge amounts of data and runs slowly. Which change will MOST improve the join?",
  "options": [
   "Use a broadcast join so that the small category table is copied to every worker.",
   "Repartition the 2 TB table into a single partition before the join.",
   "Convert the category table to CSV.",
   "Lower the number of workers to reduce network traffic, and increase spark.sql.shuffle.partitions to 2,000 for the join stage."
  ],
  "answer": [0],
  "hint": "Avoid moving the large table across the network.",
  "explanation": "When one side of a join is small, a broadcast join sends that table to every worker, so the large table is joined where it already is and does not need to be shuffled.",
  "optionNotes": [
   "Correct: avoids shuffling the large table.",
   "Wrong: one partition removes all parallelism.",
   "Wrong: the format of a 50 MB table is not the bottleneck.",
   "Wrong: fewer workers make the job slower."
  ],
  "visual": {"use": "data-prep-tools", "map": ["glue", "glue", null, null]},
  "library": ["glue-etl"],
  "refs": ["https://docs.aws.amazon.com/glue/latest/dg/monitor-profile-debug-straggler.html"]
 },
 {
  "id": "q-1.1.6-06", "skill": "1.1.6", "type": "single",
  "question": "A business analyst with little coding experience needs to combine a sales dataset in Amazon S3 with a customer dataset from Amazon Athena by joining on customer_id, then prepare the result for a model. Which tool lets the analyst do this visually?",
  "options": [
   "SageMaker Data Wrangler, using its Join transform in a data flow",
   "An AWS Glue ETL script written in PySpark",
   "An Amazon EMR cluster with a Spark notebook",
   "The AWS CLI with the s3 sync command, followed by a spreadsheet lookup on the downloaded files"
  ],
  "answer": [0],
  "hint": "Look for the low-code option.",
  "explanation": "SageMaker Data Wrangler imports data from sources such as S3 and Athena, and its data flow includes join and concatenate transforms that analysts configure visually.",
  "optionNotes": [
   "Correct: visual joins with no code.",
   "Wrong: requires writing PySpark.",
   "Wrong: requires running a cluster and writing Spark code.",
   "Wrong: copies files but does not join datasets."
  ],
  "visual": {"use": "data-prep-tools", "map": ["dw", "glue", "emr", null]},
  "library": ["data-wrangler"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html"]
 },
 {
  "id": "q-1.1.6-07", "skill": "1.1.6", "type": "single",
  "question": "An analyst wants to explore whether order data in Amazon DynamoDB, joined with return records in Amazon S3, is useful for a returns model. The analyst wants to run ad hoc SQL joins without first copying the DynamoDB table. Which solution meets this requirement?",
  "options": [
   "Use Amazon Athena federated query with the DynamoDB connector to join the table with the S3 data.",
   "Export the table to S3 every hour and join the exports in Athena.",
   "Load both datasets into a SageMaker AI notebook with Boto3 scans.",
   "Create a Glue crawler on the DynamoDB table so that Athena reads the table natively."
  ],
  "answer": [0],
  "hint": "Athena can query some sources in place through connectors.",
  "explanation": "Athena federated query uses data source connectors, including one for DynamoDB, to query data where it lives. A single SQL statement can join the DynamoDB table with data in S3, without copying it first.",
  "optionNotes": [
   "Correct: query in place and join with S3 in SQL.",
   "Wrong: works, but adds a copy pipeline the analyst wanted to avoid.",
   "Wrong: scans read through table capacity and this is manual work.",
   "Wrong: a crawler alone does not let Athena read DynamoDB; that needs a connector."
  ],
  "visual": {"kind": "flow", "title": "Query DynamoDB and S3 together", "nodes": [{"id": "ddb", "label": "DynamoDB orders"}, {"id": "conn", "label": "Athena DynamoDB connector"}, {"id": "athena", "label": "Athena SQL join"}, {"id": "s3", "label": "S3 returns data"}], "focus": "conn", "map": ["conn", null, null, null]},
  "library": ["athena", "dynamodb"],
  "refs": ["https://docs.aws.amazon.com/athena/latest/ug/connectors-dynamodb.html"]
 },
 {
  "id": "q-1.1.6-08", "skill": "1.1.6", "type": "single",
  "question": "An AWS Glue job merges product data from two suppliers. In one supplier's files, the price column is sometimes a number and sometimes a string such as \"N/A\", so the DynamicFrame shows the column as a choice type and the write fails. How should the engineer resolve the column with the LEAST effort?",
  "options": [
   "Use the resolveChoice transform to cast the column to a single type.",
   "Delete the supplier's files that contain strings.",
   "Convert the files to CSV before the job reads them.",
   "Run the Glue crawler more often so that the Data Catalog records the price column as a string for this supplier."
  ],
  "answer": [0],
  "hint": "DynamicFrames have a transform for ambiguous types.",
  "explanation": "When a DynamicFrame finds mixed types in a column, it records a choice type. The resolveChoice transform resolves it, for example by casting the column to a double so that non-numeric values become null.",
  "optionNotes": [
   "Correct: resolves the ambiguous type in the job.",
   "Wrong: throws away valid data.",
   "Wrong: CSV makes typing harder, not easier.",
   "Wrong: crawling again does not fix mixed values in the data."
  ],
  "visual": {"use": "data-prep-tools", "map": ["glue", null, null, null]},
  "library": ["glue-etl", "data-cleaning"],
  "refs": ["https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-crawler-pyspark-transforms-ResolveChoice.html"]
 },
 {
  "id": "q-1.1.6-09", "skill": "1.1.6", "type": "single",
  "question": "A data science team already has PySpark code that merges several large datasets. They want to run it as a step in a SageMaker AI Pipelines workflow before training, without managing a cluster. Which option fits BEST?",
  "options": [
   "A SageMaker AI Processing job that uses the PySparkProcessor",
   "A SageMaker AI training job that uses the built-in XGBoost algorithm",
   "A SageMaker AI real-time endpoint that runs the merge on each request",
   "An Amazon EC2 instance started from a Lambda function"
  ],
  "answer": [0],
  "hint": "Processing jobs can run Spark code as a pipeline step.",
  "explanation": "SageMaker AI Processing supports Apache Spark through the PySparkProcessor, which runs existing PySpark scripts on managed instances as a processing step in a pipeline.",
  "optionNotes": [
   "Correct: managed Spark as a pipeline step.",
   "Wrong: training jobs train models; XGBoost does not run PySpark merges.",
   "Wrong: endpoints serve predictions, not batch data preparation.",
   "Wrong: you would manage the instance and Spark yourself."
  ],
  "visual": {"use": "data-prep-tools", "map": ["emr", null, null, null]},
  "library": ["sagemaker-pipelines"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/use-spark-processing-container.html"]
 },
 {
  "id": "q-1.1.6-10", "skill": "1.1.6", "type": "single",
  "question": "An ML engineer builds a churn training set by joining customer labels (churned or not, with a label date) to features in the SageMaker Feature Store offline store. Features change over time. The model looks far better in validation than in production. What is the MOST likely cause, and how should the join be done?",
  "options": [
   "The model is underfitting; join more feature groups.",
   "The join used the latest feature values, which leak future information; use a point-in-time join that takes each feature's value as of the label date.",
   "The offline store keeps data in Parquet, which reorders rows during the join; convert it to CSV before joining.",
   "The online store should be used for training instead of the offline store."
  ],
  "answer": [1],
  "hint": "Which feature values were actually known when each label was created?",
  "explanation": "Joining on the latest values gives training rows information from after the label date, so validation scores look too good. A point-in-time join takes each feature's value as of the event time of the label, matching what was known at prediction time.",
  "optionNotes": [
   "Wrong: too-good validation scores point to leakage, not underfitting.",
   "Correct: point-in-time joins prevent leakage of future values.",
   "Wrong: the file format does not cause leakage.",
   "Wrong: the online store keeps only the latest values, which makes leakage worse."
  ],
  "visual": {"kind": "flow", "title": "Point-in-time join for training data", "nodes": [{"id": "labels", "label": "Labels with event time"}, {"id": "offline", "label": "Offline store history"}, {"id": "pit", "label": "Point-in-time join", "sub": "feature value as of label time"}, {"id": "train", "label": "Leak-free training set"}], "focus": "pit", "map": [null, "pit", null, null]},
  "library": ["feature-store"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-create-a-dataset.html"]
 },
 {
  "id": "q-1.1.6-11", "skill": "1.1.6", "type": "multi",
  "question": "An ML engineer builds a nightly AWS Glue pipeline that merges new order files in Amazon S3 with customer tables from Amazon RDS. The output must be discoverable by Athena, and each run must process only the new order files. Which Glue features should the engineer use? (Select TWO.)",
  "options": [
   "Job bookmarks",
   "The AWS Glue Data Catalog, updated by a crawler or by the job",
   "The Flex execution class for every run",
   "Glue DataBrew profile jobs",
   "S3 Object Lock on the output bucket"
  ],
  "answer": [0, 1],
  "hint": "One feature skips old data; the other makes tables visible to Athena.",
  "explanation": "Job bookmarks let each run process only data that earlier runs have not seen. The Glue Data Catalog stores the table definitions that Athena uses, and a crawler or the job itself can add new partitions.",
  "optionNotes": [
   "Correct: incremental processing.",
   "Correct: Athena reads table definitions from the Data Catalog.",
   "Wrong: Flex lowers cost but does nothing for incremental processing or discovery.",
   "Wrong: profiling measures data quality; it does not merge or catalog.",
   "Wrong: Object Lock prevents deletion; it does not help discovery."
  ],
  "visual": {"use": "data-prep-tools", "map": ["glue", "glue", null, "databrew", null]},
  "library": ["glue-etl", "athena"],
  "refs": ["https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html", "https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html"]
 }
]);
