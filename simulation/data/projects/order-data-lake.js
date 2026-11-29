addProjects([
  {
    "id": "order-data-lake",
    "tag": "ML 02",
    "track": "ML",
    "domain": 1,
    "skills": ["1.1.1", "1.1.5", "1.1.6", "1.1.2"],
    "area": "Data preparation",
    "title": "Order data lake for training",
    "subtitle": "Merge orders from Amazon RDS, carts from DynamoDB and click logs into one partitioned Parquet table with AWS Glue, query it with Athena and train from it.",
    "level": "Intermediate",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Serverless ETL"},
      {"label": "Scaling", "value": "Glue workers (DPUs)"},
      {"label": "You pay for", "value": "DPU-hours, TB scanned"},
      {"label": "You manage", "value": "Jobs, schema, layout"}
    ],
    "zones": [
      {"id": "vpc", "label": "VPC-SHOP", "from": [-1.4, 0], "to": [1.4, 3], "tone": "accent", "labelAt": 0.85},
      {"id": "lake", "label": "S3 DATA LAKE", "from": [2, 3.7], "to": [11.4, 6.3], "tone": "d4", "labelAt": 0.95}
    ],
    "nodes": [
      {"id": "rds", "label": "RDS PostgreSQL", "sub": "orders", "shape": "cylinder", "tone": "d2", "at": [0, 1.5], "service": "rds",
        "here": "The shop's transactional database: 4 million orders and their order lines. It must keep serving checkout, so the lake reads only the rows added since the last run, through a JDBC connection inside the VPC.",
        "steps": [
          "The database sits in a private subnet; nothing on the internet can reach it",
          "A Glue connection gives the ETL job the VPC subnet and a security group with a self-referencing rule for all TCP ports",
          "Glue places network interfaces in that subnet and reads the `orders` table over JDBC",
          "The job bookmark on `order_id` means each night reads only new orders"
        ],
        "options": {"title": "Ways to get the orders out", "items": [
          ["Glue JDBC read with bookmarks", "This project: nightly, only new rows, transformed in the same job."],
          ["Snapshot export to S3", "RDS writes a snapshot to S3 as compressed Parquet in the background, without slowing the database. Good for a full copy."],
          ["Read the table from a notebook", "Fine for a one-off sample, not for a pipeline."]
        ]},
        "code": {"title": "reading only new orders over JDBC", "src": "# Inside the Glue job (job bookmarks enabled)\norders = glue_context.create_dynamic_frame.from_catalog(\n    database=\"shop_raw\",\n    table_name=\"shop_public_orders\",  # crawled from the JDBC connection\n    transformation_ctx=\"orders\",  # names the bookmark state\n    additional_options={\n        \"jobBookmarkKeys\": [\"order_id\"],  # strictly increasing\n        \"jobBookmarkKeysSortOrder\": \"asc\",\n    },\n)"},
        "fit": [
          "The orders change every minute, but training needs only a nightly copy",
          "Reading new rows only keeps the load on checkout small"
        ],
        "instead": [
          "You need a full, consistent copy without querying the database: export a snapshot to S3",
          "Analysts need the data within seconds: stream changes, not a nightly batch"
        ]},
      {"id": "ddb", "label": "DynamoDB", "sub": "carts", "shape": "slab", "tone": "d2", "at": [0, 5], "service": "dynamodb",
        "here": "Holds every shopper's cart and wishlist. Abandoned carts are a strong signal for the model. A nightly incremental export copies only the items that changed to the raw zone, without using any of the table's read capacity.",
        "steps": [
          "Point-in-time recovery (PITR) is on; export needs it",
          "Each night an incremental export covers the last 24 hours, with `NEW_IMAGE` (the item after the change)",
          "DynamoDB writes the files to `s3://shop-lake/raw/carts/` in DynamoDB JSON",
          "Checkout keeps its full capacity: exports read from the backups, not the table"
        ],
        "options": {"title": "Export choices", "items": [
          ["Full export", "The whole table at one point in time; charged by table size."],
          ["Incremental export", "This project: only items changed in a period; charged by data processed, at least 10 MB."],
          ["DynamoDB JSON or Amazon Ion", "The two export formats. Neither is Parquet, so the Glue job converts them."]
        ]},
        "code": {"title": "the nightly incremental export", "src": "from datetime import datetime, timedelta, timezone\nimport boto3\n\nddb = boto3.client(\"dynamodb\")\nnow = datetime.now(timezone.utc)\n\nddb.export_table_to_point_in_time(\n    TableArn=CARTS_TABLE_ARN,  # PITR must be enabled\n    S3Bucket=\"shop-lake\",\n    S3Prefix=\"raw/carts/\",\n    ExportFormat=\"DYNAMODB_JSON\",\n    ExportType=\"INCREMENTAL_EXPORT\",\n    IncrementalExportSpecification={\n        \"ExportFromTime\": now - timedelta(days=1),\n        \"ExportToTime\": now,\n        \"ExportViewType\": \"NEW_IMAGE\",\n    },\n)"},
        "fit": [
          "No read capacity used, so checkout is never slowed",
          "Only a day of changes is copied each night"
        ],
        "instead": [
          "You need every change within seconds: DynamoDB Streams with a consumer",
          "A small table for a one-off experiment: a full export once"
        ]},
      {"id": "raw", "label": "Raw zone", "sub": "JSON + CSV, as landed", "shape": "stack", "tone": "muted", "at": [3, 5], "service": "s3-storage-classes", "icon": "s3-bucket",
        "here": "`s3://shop-lake/raw/` keeps everything exactly as it arrived: the cart exports and the web servers' CSV click logs. Nothing is changed here, so a buggy job can always be rerun. A lifecycle rule moves old raw files to cheaper storage classes.",
        "steps": [
          "Exports and logs land under their own prefixes, such as `raw/carts/` and `raw/clicks/`",
          "The crawler reads samples to learn each format and schema",
          "The Glue job reads the new files and writes the curated table",
          "After 30 days the files move to S3 Standard-IA, after 180 days to S3 Glacier Flexible Retrieval"
        ],
        "options": {"title": "Storage classes for raw data", "items": [
          ["S3 Standard", "New data that jobs read every night."],
          ["S3 Standard-IA", "Rarely read, but needed fast when a job reruns; charged per GB retrieved, at least 30 days."],
          ["S3 Glacier Flexible Retrieval", "Kept for audits; restores take minutes to hours."],
          ["S3 Intelligent-Tiering", "When nobody knows how often data will be read: moves objects after 30 and 90 days without access."]
        ]},
        "code": {"title": "the lifecycle rule for raw data", "src": "import boto3\n\ns3 = boto3.client(\"s3\")\n\ns3.put_bucket_lifecycle_configuration(\n    Bucket=\"shop-lake\",\n    LifecycleConfiguration={\"Rules\": [{\n        \"ID\": \"raw-ages-out\",\n        \"Filter\": {\"Prefix\": \"raw/\"},\n        \"Status\": \"Enabled\",\n        \"Transitions\": [\n            {\"Days\": 30, \"StorageClass\": \"STANDARD_IA\"},\n            {\"Days\": 180, \"StorageClass\": \"GLACIER\"},  # Flexible Retrieval\n        ],\n    }]},\n)\n# Objects under 128 KB do not transition by default"},
        "fit": [
          "Keeping the original files makes every curated table reproducible",
          "Lifecycle rules cut the cost of old raw data with no code"
        ],
        "instead": [
          "Data that no one may delete for a set period: add S3 Object Lock",
          "Many tiny files: compact them first; objects under 128 KB do not transition by default"
        ]},
      {"id": "crawler", "label": "Glue crawler", "sub": "infers schemas", "shape": "cube", "tone": "d1", "at": [3, 8.5], "service": "glue-etl", "icon": "glue-crawler",
        "here": "Runs each night before the job. It samples the raw files and the RDS tables, infers formats and columns, and creates or updates tables in the AWS Glue Data Catalog, including new partitions.",
        "steps": [
          "It runs its classifiers to recognize each format (CSV, JSON, the DynamoDB export) and schema",
          "It groups files with the same schema into one table and finds Hive-style folders such as `dt=2026-11-28` as partitions",
          "Through the JDBC connection it also reads the RDS table definitions",
          "It writes the tables to the `shop_raw` database in the Data Catalog"
        ],
        "code": {"title": "a nightly crawler", "src": "import boto3\n\nglue = boto3.client(\"glue\")\n\nglue.create_crawler(\n    Name=\"shop-raw\",\n    Role=CRAWLER_ROLE_ARN,\n    DatabaseName=\"shop_raw\",\n    Targets={\n        \"S3Targets\": [{\"Path\": \"s3://shop-lake/raw/\"}],\n        \"JdbcTargets\": [{\"ConnectionName\": \"shop-rds\", \"Path\": \"shop/public/%\"}],\n    },\n    Schedule=\"cron(0 1 * * ? *)\",  # 01:00 UTC, before the job\n)"},
        "fit": [
          "Click-log columns change now and then; the crawler updates the table for you",
          "New date folders become partitions without manual DDL"
        ],
        "instead": [
          "A schema that never changes: define the table once with DDL and skip the crawler",
          "Partitions follow a fixed pattern: Athena partition projection, no crawl needed"
        ]},
      {"id": "catalog", "label": "Data Catalog", "sub": "shop_raw, shop_curated", "shape": "disc", "tone": "d1", "at": [6.5, 8.5], "icon": "glue-data-catalog",
        "info": "The shared table definitions: names, columns, formats, S3 locations and partitions. The Glue job, Athena and the training pipeline all read the same definitions, so a column means the same thing everywhere.",
        "steps": [
          "The crawler writes the raw tables to `shop_raw`",
          "The Glue job reads its sources by table name, not by file path",
          "The job's output becomes `shop_curated.training_orders`",
          "Athena queries both databases by name"
        ],
        "code": {"title": "what the catalog knows about a table", "src": "import boto3\n\nglue = boto3.client(\"glue\")\n\nt = glue.get_table(DatabaseName=\"shop_curated\", Name=\"training_orders\")[\"Table\"]\nprint(t[\"StorageDescriptor\"][\"Location\"])  # s3://shop-lake/curated/...\nprint([c[\"Name\"] for c in t[\"StorageDescriptor\"][\"Columns\"]])\nprint([k[\"Name\"] for k in t[\"PartitionKeys\"]])  # ['order_date']"}},
      {"id": "etl", "label": "Glue ETL job", "sub": "Spark: merge + convert", "shape": "cube", "tone": "d1", "at": [6.5, 2.5], "service": "glue-etl", "icon": "glue",
        "here": "The heart of the pipeline: a Spark job that reads new orders, cart changes and click logs, joins them per customer, cleans types and writes one training table as Parquet, partitioned by order date.",
        "steps": [
          "Reads new orders over JDBC (bookmark on `order_id`) and new raw files from S3 (bookmarks on the S3 sources)",
          "Flattens the DynamoDB JSON and parses the CSV click logs",
          "Joins carts and clicks to orders by `customer_id` and computes per-order features",
          "Writes Parquet to `s3://shop-lake/curated/training_orders/` with `order_date` as the partition key",
          "Commits the bookmark, so tomorrow's run starts where this one ended"
        ],
        "options": {"title": "Run settings", "items": [
          ["G.1X workers", "1 DPU each (4 vCPUs, 16 GB): the usual choice for transforms and joins."],
          ["G.2X workers", "Twice the memory per worker, for wide joins."],
          ["Flex execution class", "Cheaper for jobs that can wait, such as backfills and tests; not for the nightly deadline."],
          ["Glue version", "Sets the Spark and Python versions; new jobs default to Glue 6.0."]
        ]},
        "code": {"title": "the merge, in PySpark", "src": "import sys\nfrom awsglue.context import GlueContext\nfrom awsglue.dynamicframe import DynamicFrame\nfrom awsglue.job import Job\nfrom awsglue.utils import getResolvedOptions\nfrom pyspark.context import SparkContext\nfrom pyspark.sql import functions as F\n\nargs = getResolvedOptions(sys.argv, [\"JOB_NAME\"])\nglue_context = GlueContext(SparkContext.getOrCreate())\njob = Job(glue_context)\njob.init(args[\"JOB_NAME\"], args)\n\nsrc = lambda t: glue_context.create_dynamic_frame.from_catalog(\n    database=\"shop_raw\", table_name=t, transformation_ctx=t).toDF()\norders, carts, clicks = src(\"shop_public_orders\"), src(\"carts\"), src(\"clicks\")\n\nfeatures = (orders\n    .join(carts.groupBy(\"customer_id\").agg(F.count(\"*\").alias(\"cart_items\")), \"customer_id\", \"left\")\n    .join(clicks.groupBy(\"customer_id\").agg(F.count(\"*\").alias(\"views_30d\")), \"customer_id\", \"left\")\n    .fillna({\"cart_items\": 0, \"views_30d\": 0})\n    .withColumn(\"order_date\", F.to_date(\"created_at\")))\n\nglue_context.write_dynamic_frame.from_options(\n    frame=DynamicFrame.fromDF(features, glue_context, \"features\"),\n    connection_type=\"s3\",\n    connection_options={\"path\": \"s3://shop-lake/curated/training_orders/\",\n                        \"partitionKeys\": [\"order_date\"]},\n    format=\"parquet\",\n)\njob.commit()  # saves the bookmarks"},
        "fit": [
          "Three sources in three formats must become one table",
          "Serverless Spark: no cluster to keep running between nightly runs",
          "Bookmarks make each run incremental"
        ],
        "instead": [
          "Analysts clean the data visually without code: AWS Glue DataBrew or SageMaker Data Wrangler",
          "A long-running cluster with custom Spark tuning: Amazon EMR",
          "Sub-second freshness: a streaming job instead of a nightly batch"
        ]},
      {"id": "curated", "label": "Curated zone", "sub": "Parquet by order_date", "shape": "stack", "tone": "d4", "at": [10.5, 4.5], "service": "columnar-formats", "icon": "s3-bucket",
        "here": "`s3://shop-lake/curated/training_orders/order_date=.../` holds the merged table as compressed Parquet, one folder per day. Queries that filter on a date range read only those folders, and only the columns they ask for.",
        "steps": [
          "The job writes one Hive-style folder per `order_date`",
          "Parquet stores each column separately, compressed, with statistics per block",
          "Athena and the training job read only the partitions and columns they need",
          "The table is registered as `shop_curated.training_orders`"
        ],
        "options": {"title": "File formats", "items": [
          ["Parquet", "This project: columnar, compressed, splittable. The usual choice for analytics and training."],
          ["ORC", "Also columnar; common in Hive-based stacks."],
          ["CSV or JSON Lines", "Row formats: easy to read by eye, but queries scan every column."]
        ]},
        "code": {"title": "a partition-pruned read in the next job", "src": "# Reads only October's folders, not the whole table\noctober = glue_context.create_dynamic_frame.from_catalog(\n    database=\"shop_curated\",\n    table_name=\"training_orders\",\n    push_down_predicate=\"order_date >= '2026-10-01' and order_date < '2026-11-01'\",\n)"},
        "fit": [
          "Training reads a few columns of millions of rows: columnar storage is much faster",
          "Most queries filter by date, so date partitions skip most of the data"
        ],
        "instead": [
          "Too many tiny partitions (such as one per customer): fewer, larger files read faster",
          "Rows updated in place often: an open table format such as Apache Iceberg"
        ]},
      {"id": "athena", "label": "Athena", "sub": "ad hoc SQL", "shape": "cube", "tone": "d4", "at": [13.5, 2.5], "service": "athena",
        "here": "Data scientists explore the curated table with SQL before training. Because the table is Parquet and partitioned by date, a query for last month scans a small share of the data, and Athena bills per byte scanned.",
        "steps": [
          "The query names `shop_curated.training_orders`; Athena finds the files in the Data Catalog",
          "The `WHERE order_date ...` filter keeps it to the matching partitions",
          "Only the selected columns are read from the Parquet files",
          "`DataScannedInBytes` in the query statistics shows what you paid for"
        ],
        "code": {"title": "a query, and what it scanned", "src": "import boto3\n\nathena = boto3.client(\"athena\")\n\nqid = athena.start_query_execution(\n    QueryString=\"\"\"\n        SELECT order_date, AVG(cart_items) AS avg_cart\n        FROM shop_curated.training_orders\n        WHERE order_date >= DATE '2026-10-01'\n        GROUP BY order_date\n    \"\"\",\n    WorkGroup=\"data-science\",\n)[\"QueryExecutionId\"]\n\n# Later, once the query has finished\nstats = athena.get_query_execution(QueryExecutionId=qid)[\"QueryExecution\"][\"Statistics\"]\nprint(stats[\"DataScannedInBytes\"])"},
        "fit": [
          "Ad hoc SQL with no cluster to start",
          "Pay per query, made cheap by Parquet and partitions"
        ],
        "instead": [
          "Hundreds of dashboard queries a minute: a warehouse such as Amazon Redshift",
          "The same heavy transformation every night: put it in the Glue job"
        ]},
      {"id": "train", "label": "Training job", "sub": "reads curated", "shape": "cube", "tone": "accent", "at": [14, 7], "service": "training-input-modes", "icon": "sagemaker-train",
        "here": "The weekly SageMaker AI training job reads the last 12 months of the curated table straight from S3. FastFile mode lets it start without first downloading every file.",
        "steps": [
          "The training input points at the curated prefix",
          "FastFile mode streams files on demand behind normal file paths",
          "The script reads Parquet with pandas or PyArrow",
          "The model artifact goes to S3, ready for the registry"
        ],
        "code": {"title": "the training input", "src": "# Part of a create_training_job request\n\"InputDataConfig\": [{\n    \"ChannelName\": \"train\",\n    \"InputMode\": \"FastFile\",  # starts without a full download\n    \"DataSource\": {\"S3DataSource\": {\n        \"S3DataType\": \"S3Prefix\",\n        \"S3Uri\": \"s3://shop-lake/curated/training_orders/\",\n        \"S3DataDistributionType\": \"FullyReplicated\",\n    }},\n}],"},
        "fit": [
          "The training data is already clean, merged and columnar",
          "Large data starts training faster with FastFile"
        ],
        "instead": [
          "A small dataset: File mode, the simplest",
          "Features needed at inference time too: put them in SageMaker Feature Store"
        ]}
    ],
    "flows": [
      {"id": "export", "kind": "ingest", "path": ["ddb", "raw"]},
      {"id": "crawl", "kind": "retrieval", "path": ["raw", "crawler", "catalog"]},
      {"id": "extract", "kind": "private", "path": ["rds", "etl"]},
      {"id": "transform", "kind": "ingest", "path": ["raw", "etl", "curated"]},
      {"id": "schema", "kind": "retrieval", "path": ["catalog", "etl"]},
      {"id": "query", "kind": "retrieval", "path": ["curated", "athena"]},
      {"id": "trainread", "kind": "ingest", "path": ["curated", "train"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Training data scattered across three stores",
        "caption": "To predict which shoppers will buy again, the data team needs orders, carts and browsing in one table. Today orders sit in an RDS database, carts in DynamoDB and clicks in CSV logs, and an analyst exports them by hand each month. Queries on the CSV files are slow and expensive. The shop wants a nightly, repeatable pipeline that never slows checkout and produces one training table that is cheap to query.",
        "show": ["rds", "ddb", "raw"],
        "focus": ["rds", "ddb"],
        "flows": [],
        "notes": {"ddb": "Carts and wishlists. Scanning this table for training would compete with checkout for read capacity."},
        "callout": {"node": "rds", "side": "right", "title": "Requirements", "lines": ["One merged training table", "No load on checkout", "Cheap, fast SQL on it", "Raw data kept, at low cost"]}
      },
      {
        "kind": "what",
        "title": "A data lake in two zones",
        "caption": "A data lake keeps data in S3 in zones. The raw zone stores files exactly as they arrived, so any result can be rebuilt. The curated zone stores cleaned, merged tables in a columnar format, partitioned the way people query them. The AWS Glue Data Catalog holds the table definitions, so every tool reads the same names and columns.",
        "show": ["raw", "catalog", "curated", "athena"],
        "focus": ["raw", "curated"],
        "flows": [],
        "notes": {"raw": "As landed: DynamoDB JSON exports and CSV logs. Never edited, so a job can always be rerun."},
        "callout": {"node": "curated", "side": "top", "title": "Curated zone", "lines": ["Parquet, compressed", "Partitioned by `order_date`", "Registered in the Data Catalog"]}
      },
      {
        "kind": "how",
        "title": "Export, crawl, transform",
        "caption": "Each night DynamoDB exports the changed cart items to the raw zone, using no read capacity. A Glue crawler infers the schemas of the raw files and the RDS tables and updates the Data Catalog. Then a Glue ETL job, running Spark, reads new orders over a JDBC connection inside the VPC, joins them with carts and clicks, and writes Parquet to the curated zone, partitioned by order date.",
        "show": "all",
        "focus": [],
        "flows": ["export", "crawl", "extract", "transform"],
        "callout": {"node": "etl", "side": "top", "title": "Glue ETL job", "lines": ["Reads 3 sources by table name", "Joins per customer", "Writes partitioned Parquet"]}
      },
      {
        "kind": "action",
        "title": "Last night's run",
        "caption": "At 01:00 the crawler finds the new `dt=2026-11-27` folder of click logs and adds it as a partition. At 02:00 the job reads the 11,400 orders added since its bookmark, the cart changes exported for the day and the new click logs. It joins them by `customer_id` and writes `order_date=2026-11-27` to the curated zone. In the morning an Athena query for October scans only October's folders.",
        "show": "all",
        "focus": [],
        "flows": ["extract", "transform", "schema", "query"],
        "notes": {"rds": "Only orders with an order_id above the bookmark are read: 11,400 rows, not 4 million.", "crawler": "Found the new dt=2026-11-27 folder and added it as a partition."},
        "callout": {"node": "athena", "side": "top", "title": "Morning query", "lines": ["`WHERE order_date >= '2026-10-01'`", "Reads October's folders only", "Only the selected columns"]}
      },
      {
        "kind": "features",
        "title": "Formats, networking and storage cost",
        "caption": "Three choices make the lake cheap and safe. Parquet stores each column separately and compressed, so queries read only what they need, and date partitions skip whole folders. The job reaches the private database through a Glue connection: subnets, a security group with a self-referencing inbound rule for all TCP ports, and an S3 VPC endpoint for the writes. A lifecycle rule moves raw files to S3 Standard-IA after 30 days and to S3 Glacier Flexible Retrieval after 180.",
        "show": "all",
        "focus": ["curated", "rds", "raw"],
        "flows": ["extract", "transform"],
        "notes": {"rds": "Glue creates network interfaces in the VPC subnet. They need a security group with a self-referencing inbound rule for all TCP ports, and an S3 endpoint for writing results.", "raw": "Lifecycle: Standard-IA after 30 days, Glacier Flexible Retrieval after 180. Objects under 128 KB stay put by default."},
        "callout": {"node": "curated", "side": "left", "title": "Why Parquet + partitions", "lines": ["Reads only the needed columns", "Skips whole date folders", "Athena bills per byte scanned"]}
      },
      {
        "kind": "when",
        "title": "Which tool moves the data",
        "caption": "Choose Glue ETL when several sources must be merged and converted on a schedule. If you only need a copy of one database, the managed exports are simpler. If analysts want to clean data visually, a visual tool fits better. If the features must be fresh within seconds, use a streaming pipeline instead of a nightly batch.",
        "show": "all",
        "focus": ["etl"],
        "flows": [],
        "cards": [
          {"title": "Managed exports", "text": "RDS snapshot export (Parquet) or DynamoDB export to S3: a full copy with no code and no load on the database."},
          {"title": "Glue ETL (this project)", "text": "Merge many sources, convert formats and partition, incrementally with bookmarks, on a schedule."},
          {"title": "DataBrew or Data Wrangler", "text": "Visual, no-code cleaning and feature work for analysts and data scientists."},
          {"title": "Streaming", "text": "Kinesis and Managed Service for Apache Flink when features must update within seconds."}
        ]
      },
      {
        "kind": "recap",
        "title": "The order data lake in one picture",
        "caption": "DynamoDB exports cart changes to the raw zone, and click logs land there too. A Glue crawler keeps the Data Catalog up to date. A Glue ETL job reads new orders from RDS over JDBC inside the VPC, merges everything per customer and writes partitioned Parquet to the curated zone. Athena queries it cheaply, and the weekly training job reads it in FastFile mode.",
        "show": "all",
        "focus": [],
        "flows": ["export", "crawl", "extract", "transform", "schema", "query", "trainread"]
      }
    ],
    "cheat": [
      ["What", "Batch data lake for training data"],
      ["Model", "serverless: Glue crawler + Spark job"],
      ["Use for", "merging databases and logs on a schedule"],
      ["Avoid", "second-fresh features (stream)"],
      ["Format", "Parquet, partitioned by query filter"],
      ["Incremental", "job bookmarks; DynamoDB incremental export"],
      ["Price", "DPU-hours, Athena bytes scanned, S3 storage"]
    ],
    "links": [
      {"to": "columnar-formats", "kind": "needs", "why": "Why Parquet and partitions make queries faster and cheaper."},
      {"to": "shards-partition-keys", "kind": "vs", "why": "Partition keys in streams are about spreading load, not skipping data."},
      {"to": "least-privilege", "kind": "next", "why": "Roles for the crawler and job, scoped to their prefixes."},
      {"to": "imbalance-bias", "kind": "next", "why": "Checking the merged table for imbalance before training."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html",
      "https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html",
      "https://docs.aws.amazon.com/glue/latest/dg/add-job.html",
      "https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html",
      "https://docs.aws.amazon.com/glue/latest/dg/programming-etl-connect-bookmarks.html",
      "https://docs.aws.amazon.com/glue/latest/dg/connection-JDBC-VPC.html",
      "https://docs.aws.amazon.com/glue/latest/dg/connection-S3-VPC.html",
      "https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-partitions.html",
      "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/S3DataExport.HowItWorks.html",
      "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/S3DataExport_Requesting.html",
      "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_IncrementalExportSpecification.html",
      "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ExportSnapshot.html",
      "https://docs.aws.amazon.com/athena/latest/ug/partitions.html",
      "https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html",
      "https://docs.aws.amazon.com/AmazonS3/latest/userguide/intelligent-tiering-overview.html"
    ]
  }
]);
