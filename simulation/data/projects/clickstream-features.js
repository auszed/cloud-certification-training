addProjects([
  {
    "id": "clickstream-features",
    "tag": "ML 01",
    "track": "ML",
    "domain": 1,
    "skills": ["1.1.4", "1.2.3", "1.1.9", "1.2.2", "1.1.3"],
    "area": "Data preparation",
    "title": "Clickstream to live features",
    "subtitle": "Turn the shop's clicks into fresh session features in seconds: Kinesis Data Streams, Managed Service for Apache Flink and SageMaker Feature Store, with the same features kept for training.",
    "level": "Intermediate",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Managed streaming"},
      {"label": "Scaling", "value": "On-demand + KPUs"},
      {"label": "You pay for", "value": "GB, KPU-hours, writes"},
      {"label": "You manage", "value": "Window logic & keys"}
    ],
    "zones": [
      {"id": "stream", "label": "STREAMING", "from": [1.8, 2.4], "to": [8, 5.6], "tone": "d2", "labelAt": 0.2},
      {"id": "fs", "label": "FEATURE GROUP", "from": [8.6, 1.2], "to": [11.6, 7.6], "tone": "d3", "labelAt": 0.6}
    ],
    "nodes": [
      {"id": "users", "label": "Shoppers", "sub": "web + app clicks", "shape": "users", "tone": "d4", "at": [0, 4],
        "info": "Every product view, search and add-to-cart in the shop's website and app becomes one small JSON event, sent to the stream with the shopper's `session_id`. The shop gets about 400 events a second, and up to ten times that during a sale.",
        "steps": [
          "The page or app builds an event: `session_id`, `product_id`, `category`, `price`, `action` and `event_time`",
          "The shop's backend sends it to the stream with `PutRecord` (or `PutRecords`, up to 500 at once)",
          "The `session_id` is the partition key, so one session's clicks stay in order on one shard",
          "A few seconds later the recommendations on the next page already reflect those clicks"
        ],
        "code": {"title": "sending one click", "src": "import json\nimport boto3\n\nkinesis = boto3.client(\"kinesis\")\n\nevent = {\n    \"session_id\": \"s-7f3a\",\n    \"product_id\": \"chainring-50t\",\n    \"category\": \"drivetrain\",\n    \"price\": 89.0,\n    \"action\": \"view\",\n    \"event_time\": \"2026-11-28T10:15:02Z\",\n}\n\nkinesis.put_record(\n    StreamARN=STREAM_ARN,  # AWS recommends the ARN over the name\n    Data=json.dumps(event).encode(),\n    PartitionKey=event[\"session_id\"],  # same session, same shard, in order\n)"}},
      {"id": "kds", "label": "Kinesis Data Streams", "sub": "clicks", "shape": "slab", "tone": "d2", "at": [3, 4], "service": "kinesis-data-streams",
        "here": "The `clicks` stream receives every event and keeps it for 24 hours (the default), so the Flink job can replay after a failure and other consumers can read the same events. It runs in On-demand mode, so a sale-day spike needs no shard planning.",
        "steps": [
          "Producers write each event with `session_id` as the partition key; an MD5 hash of the key picks the shard",
          "Records of one key keep their order within the shard",
          "Flink reads every shard; with enhanced fan-out each consumer gets its own 2 MB/s per shard",
          "Records stay for the retention period (24 hours by default, up to 365 days), whether read or not"
        ],
        "options": {"title": "Capacity modes", "items": [
          ["On-demand Standard", "This project. No capacity planning; a new stream starts at 4 MB/s write and handles up to double its peak of the last 30 days. You pay per GB written and read."],
          ["On-demand Advantage", "An account-level mode: you can warm a stream's write capacity ahead of a known spike, and per-GB prices are at least 60% lower than On-demand Standard."],
          ["Provisioned", "You choose the shards: each takes 1 MB/s or 1,000 records/s of writes. Cheapest for steady, predictable traffic; you resize with `UpdateShardCount`."]
        ]},
        "code": {"title": "creating the stream in On-demand mode", "src": "import boto3\n\nkinesis = boto3.client(\"kinesis\")\n\nkinesis.create_stream(\n    StreamName=\"clicks\",\n    StreamModeDetails={\"StreamMode\": \"ON_DEMAND\"},  # no ShardCount needed\n)\n\n# Keep a week of clicks so a new consumer can backfill\nkinesis.increase_stream_retention_period(\n    StreamName=\"clicks\", RetentionPeriodHours=168\n)"},
        "fit": [
          "Clicks must be processed within seconds, not in an hourly batch",
          "Several consumers (Flink now, an archive later) read the same events independently",
          "Ordered events per session, thanks to the partition key"
        ],
        "instead": [
          "You only need to land the raw clicks in S3 with no processing: Amazon Data Firehose is simpler",
          "The shop already runs Apache Kafka: Amazon MSK keeps the Kafka APIs",
          "Events arrive once a day as files: a batch load into S3, no stream"
        ]},
      {"id": "flink", "label": "Managed Flink", "sub": "session windows", "shape": "cube", "tone": "d1", "at": [6.5, 4], "service": "managed-flink",
        "here": "A Flink job reads the `clicks` stream and keeps a sliding 10-minute window per session. Every minute it emits each active session's features: views, distinct categories and average price viewed. A small sink in the job writes them to the feature group with `PutRecord`.",
        "steps": [
          "The job reads the stream and uses `event_time` with a 5-second watermark, so late clicks still land in the right window",
          "A hopping window of 10 minutes, sliding every minute, groups the clicks by `session_id`",
          "For each window it computes `views_10m`, `categories_10m` and `avg_price_10m`",
          "The sink calls `PutRecord` for each session, with the window end as `event_time`",
          "Checkpoints back up the window state, so after a failure the job resumes without losing counts"
        ],
        "options": {"title": "How you write the job", "items": [
          ["Flink SQL", "This project: windows and aggregates in SQL, run from a Python (PyFlink) or Java application."],
          ["DataStream API (Java or Python)", "Full control over state and timers, for logic SQL cannot express."],
          ["Studio notebook", "Interactive Flink SQL in a notebook to explore the stream before you deploy the job."]
        ]},
        "code": {"title": "the window, in Flink SQL", "src": "from pyflink.table import EnvironmentSettings, TableEnvironment\n\nt_env = TableEnvironment.create(EnvironmentSettings.in_streaming_mode())\n# CREATE TABLE clicks ... (the Kinesis source) is omitted here\n\nfeatures = t_env.sql_query(\"\"\"\n    SELECT session_id,\n           window_end                AS event_time,\n           COUNT(*)                  AS views_10m,\n           COUNT(DISTINCT category)  AS categories_10m,\n           AVG(price)                AS avg_price_10m\n    FROM TABLE(HOP(TABLE clicks, DESCRIPTOR(event_time),\n                   INTERVAL '1' MINUTE, INTERVAL '10' MINUTES))\n    GROUP BY session_id, window_start, window_end\n\"\"\")\n# A sink writes each row to Feature Store with PutRecord"},
        "fit": [
          "Rolling counts over time windows need state that survives restarts: Flink keeps it and checkpoints it",
          "Automatic scaling doubles parallelism when CPU stays at 75% or more for 15 minutes",
          "Managed: no cluster to patch; you pay for KPUs (1 vCPU and 4 GB each)"
        ],
        "instead": [
          "Each event only needs reshaping or filtering, with no windows: a Lambda function on the stream",
          "Features computed once a night from S3: an AWS Glue or Amazon EMR Spark job",
          "Features built by analysts with a visual tool: SageMaker Data Wrangler, then batch ingestion"
        ]},
      {"id": "online", "label": "Online store", "sub": "latest per session", "shape": "cylinder", "tone": "d3", "at": [10, 2.5], "service": "feature-store", "icon": "sagemaker",
        "here": "Holds only the latest record for each `session_id`, for low-latency lookups with `GetRecord`. The recommender reads it on every page view. A 24-hour TTL removes sessions that ended, so the store does not grow forever.",
        "steps": [
          "`PutRecord` arrives with a newer `event_time`: the record replaces the session's previous one here and is also written to the offline store",
          "A record with an older `event_time` is history: it goes only to the offline store",
          "The recommender calls `GetRecord` with the `session_id` and gets the latest features",
          "After `event_time` plus the 24-hour `TtlDuration`, the record is hard deleted from the online store"
        ],
        "options": {"title": "Online store types", "items": [
          ["Standard", "This project and the default: a managed low-latency store."],
          ["Standard_V2", "Adds `UpdateRecord`, which changes single features without rewriting the whole record."],
          ["InMemory", "An in-memory tier for the lowest read latency, at a higher price."]
        ]},
        "code": {"title": "creating the feature group", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\nsm.create_feature_group(\n    FeatureGroupName=\"session-activity\",\n    RecordIdentifierFeatureName=\"session_id\",\n    EventTimeFeatureName=\"event_time\",\n    FeatureDefinitions=[\n        {\"FeatureName\": \"session_id\", \"FeatureType\": \"String\"},\n        {\"FeatureName\": \"event_time\", \"FeatureType\": \"String\"},\n        {\"FeatureName\": \"views_10m\", \"FeatureType\": \"Integral\"},\n        {\"FeatureName\": \"categories_10m\", \"FeatureType\": \"Integral\"},\n        {\"FeatureName\": \"avg_price_10m\", \"FeatureType\": \"Fractional\"},\n    ],\n    OnlineStoreConfig={\n        \"EnableOnlineStore\": True,\n        \"StorageType\": \"Standard\",\n        \"TtlDuration\": {\"Unit\": \"Hours\", \"Value\": 24},\n    },\n    OfflineStoreConfig={\n        \"S3StorageConfig\": {\"S3Uri\": \"s3://shop-features/offline\"},\n        \"TableFormat\": \"Iceberg\",\n    },\n    RoleArn=FEATURE_STORE_ROLE_ARN,\n)"},
        "fit": [
          "The recommender needs the current session's features within milliseconds",
          "One feature definition serves both training and inference, so they cannot drift apart"
        ],
        "instead": [
          "Features for one notebook experiment: keep them in a DataFrame or S3",
          "The model only needs the request itself, no stored history: skip the online store"
        ]},
      {"id": "offline", "label": "Offline store", "sub": "all history, Parquet", "shape": "stack", "tone": "d3", "at": [10, 6], "service": "feature-store", "icon": "s3-bucket",
        "here": "Every record ever written, in your own S3 bucket as Parquet, registered as a table in the AWS Glue Data Catalog. Feature Store buffers writes and lands them within 15 minutes. This is where training data comes from.",
        "steps": [
          "Each `PutRecord` is buffered and written to S3 within 15 minutes",
          "With the Glue table format, files are partitioned by event time into hourly folders; this project uses Iceberg",
          "An Iceberg table becomes queryable after an extra asynchronous commit",
          "Records that expire from the online store are kept here"
        ],
        "options": {"title": "Table formats", "items": [
          ["AWS Glue (default)", "Parquet files in fixed hourly partitions by event time; you cannot change the partitioning."],
          ["Apache Iceberg", "This project: Parquet plus Iceberg metadata, so Athena can run time-travel queries and read incrementally by snapshot."]
        ]},
        "code": {"title": "finding the offline table", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\nfg = sm.describe_feature_group(FeatureGroupName=\"session-activity\")\ncatalog = fg[\"OfflineStoreConfig\"][\"DataCatalogConfig\"]\nprint(catalog[\"Database\"], catalog[\"TableName\"])\n# Query this table with Athena to build a training set"},
        "fit": [
          "Training needs every historical value, not only the latest",
          "Parquet in S3 is cheap to keep and fast to scan by column"
        ],
        "instead": [
          "Data must be readable within seconds of writing: read the online store, not the offline one",
          "You never train on these features: turn the offline store off and save the storage"
        ]},
      {"id": "athena", "label": "Athena", "sub": "training set", "shape": "cube", "tone": "d4", "at": [13.5, 7.2], "service": "athena", "icon": "athena",
        "here": "Builds the weekly training set with SQL on the offline table: it joins each purchase label to the session features as they were just before the purchase, so the model never trains on values from the future.",
        "steps": [
          "A query reads the offline table and the orders table",
          "For each order it keeps the latest feature row with `event_time` before the order time (point-in-time correct)",
          "Results land in S3 as the training dataset",
          "The training job reads that S3 prefix"
        ],
        "code": {"title": "a point-in-time training query", "src": "import boto3\n\nathena = boto3.client(\"athena\")\n\nsql = \"\"\"\nSELECT o.order_id, o.bought, f.views_10m, f.categories_10m, f.avg_price_10m\nFROM orders o\nJOIN session_activity f\n  ON f.session_id = o.session_id\n AND f.event_time <= o.order_time   -- never use features from the future\n\"\"\"\n# (A real query keeps only the latest row per order with ROW_NUMBER.)\n\nathena.start_query_execution(\n    QueryString=sql,\n    QueryExecutionContext={\"Database\": DATABASE},  # from describe_feature_group\n    WorkGroup=\"ml-training\",\n)"},
        "fit": [
          "SQL over Parquet in S3 with no cluster to run",
          "You pay per query for the data scanned, and Parquet keeps that small"
        ],
        "instead": [
          "Heavy joins over terabytes every hour: a Spark job on AWS Glue or Amazon EMR",
          "Dashboards that query the same data all day: a data warehouse such as Amazon Redshift"
        ]},
      {"id": "endpoint", "label": "Recommender", "sub": "real-time endpoint", "shape": "cube", "tone": "accent", "at": [13.5, 0], "service": "sagemaker-realtime", "icon": "sagemaker",
        "here": "The model that ranks products. On every page view the shop's backend reads the session's latest features from the online store and sends them to this SageMaker AI real-time endpoint, which returns the products to show.",
        "steps": [
          "The backend calls `GetRecord` with the `session_id`",
          "It adds the product being viewed and calls `InvokeEndpoint`",
          "The model returns the top products, and the page shows them",
          "If the session has no record yet, the backend falls back to best sellers"
        ],
        "code": {"title": "features in, recommendations out", "src": "import json\nimport boto3\n\nfs = boto3.client(\"sagemaker-featurestore-runtime\")\nsmr = boto3.client(\"sagemaker-runtime\")\n\nrec = fs.get_record(\n    FeatureGroupName=\"session-activity\",\n    RecordIdentifierValueAsString=\"s-7f3a\",\n    FeatureNames=[\"views_10m\", \"categories_10m\", \"avg_price_10m\"],\n)\nfeatures = {f[\"FeatureName\"]: f[\"ValueAsString\"] for f in rec.get(\"Record\", [])}\n\nresp = smr.invoke_endpoint(\n    EndpointName=\"recommender\",\n    ContentType=\"application/json\",\n    Body=json.dumps({\"product_id\": \"chainring-50t\", **features}),\n)\nprint(json.loads(resp[\"Body\"].read()))"},
        "fit": [
          "Recommendations must change while the shopper browses",
          "Steady daytime traffic keeps the endpoint's instances busy"
        ],
        "instead": [
          "Recommendations recomputed once a night for every shopper: batch transform, no endpoint",
          "Very spiky traffic with long quiet hours: Serverless Inference"
        ]},
      {"id": "cw", "label": "CloudWatch", "sub": "AWS/Kinesis + Flink", "shape": "disc", "tone": "d1", "at": [3, 8], "icon": "cloudwatch",
        "info": "Watches the pipeline. `WriteProvisionedThroughputExceeded` shows producers being throttled, `GetRecords.IteratorAgeMilliseconds` shows how far behind the readers are, and Flink's `containerCPUUtilization` drives its automatic scaling.",
        "steps": [
          "Kinesis publishes stream metrics in the `AWS/Kinesis` namespace, per stream and optionally per shard",
          "An alarm on `WriteProvisionedThroughputExceeded` warns that writes are throttled",
          "A growing iterator age means the consumer cannot keep up: add parallelism or fix a slow sink",
          "Throttled writes must be retried by the producer, or the clicks are lost"
        ],
        "code": {"title": "an alarm on throttled writes", "src": "import boto3\n\ncw = boto3.client(\"cloudwatch\")\n\ncw.put_metric_alarm(\n    AlarmName=\"clicks-write-throttled\",\n    Namespace=\"AWS/Kinesis\",\n    MetricName=\"WriteProvisionedThroughputExceeded\",\n    Dimensions=[{\"Name\": \"StreamName\", \"Value\": \"clicks\"}],\n    Statistic=\"Sum\",\n    Period=60,\n    EvaluationPeriods=5,\n    Threshold=0,\n    ComparisonOperator=\"GreaterThanThreshold\",\n    AlarmActions=[ONCALL_TOPIC_ARN],\n)"}}
    ],
    "flows": [
      {"id": "clicks", "kind": "ingest", "path": ["users", "kds", "flink"]},
      {"id": "features", "kind": "ingest", "path": ["flink", "online"]},
      {"id": "history", "kind": "ingest", "path": ["online", "offline"]},
      {"id": "train", "kind": "retrieval", "path": ["offline", "athena"]},
      {"id": "serve", "kind": "retrieval", "path": ["endpoint", "online"]},
      {"id": "logs", "kind": "logs", "path": ["kds", "cw"]},
      {"id": "flinklogs", "kind": "logs", "path": ["flink", "cw"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Recommendations that lag behind the shopper",
        "caption": "The shop's recommender is retrained weekly and gets its features from a nightly batch, so a shopper who has viewed three chainrings in two minutes still sees helmets. The shop wants features that reflect the current session within seconds, the same features stored for training, and a pipeline that survives sale-day traffic of ten times the normal 400 clicks a second.",
        "show": ["users", "endpoint"],
        "focus": ["users"],
        "flows": [],
        "callout": {"node": "users", "side": "right", "title": "Requirements", "lines": ["Session features fresh within seconds", "Same features for training and serving", "No capacity planning for sale days", "Full history for retraining"]}
      },
      {
        "kind": "what",
        "title": "A feature store with two sides",
        "caption": "Amazon SageMaker Feature Store keeps features in a feature group with a record identifier (here `session_id`) and an event time. The online store keeps only the latest record per identifier for low-latency reads at inference time. The offline store in S3 keeps every record for training. Writing once with `PutRecord` fills both, so training and serving use the same feature definitions.",
        "show": ["flink", "online", "offline", "athena", "endpoint"],
        "focus": ["online", "offline"],
        "flows": ["history"],
        "notes": {"offline": "Every record, as Parquet in S3 and registered in the Glue Data Catalog. Writes land within 15 minutes; training queries read from here."},
        "callout": {"node": "online", "side": "top", "title": "One write, two stores", "lines": ["Online: latest record per id, `GetRecord`", "Offline: all history in S3", "Same names and types in both"]}
      },
      {
        "kind": "how",
        "title": "Stream, window, store",
        "caption": "Clicks go into a Kinesis data stream with the `session_id` as the partition key, so each session stays in order on one shard. A Managed Service for Apache Flink job reads the stream, keeps a 10-minute window per session that slides every minute, and writes each session's features to the feature group. Feature Store copies every record to the offline store, and Athena turns that history into training data.",
        "show": "all",
        "focus": [],
        "flows": ["clicks", "features", "history", "train"],
        "callout": {"node": "flink", "side": "top", "title": "Window per session", "lines": ["10 minutes, sliding every 1", "views, categories, avg price", "Checkpoints keep the state"]}
      },
      {
        "kind": "action",
        "title": "Three chainrings in two minutes",
        "caption": "Session s-7f3a views three chainrings between 10:13 and 10:15. Each view is one record on the stream. At 10:16 the window ending then counts `views_10m` = 3 with `categories_10m` = 1, and the job writes that record to the feature group. When the shopper opens the next page, the backend reads the record with `GetRecord`, sends it to the recommender endpoint, and the page shows chains and cassettes that match.",
        "show": "all",
        "focus": [],
        "flows": ["clicks", "features", "serve"],
        "notes": {"online": "s-7f3a now reads views_10m = 3, categories_10m = 1. The previous record for the session is replaced; the offline store keeps both."},
        "callout": {"node": "endpoint", "side": "top", "title": "Recommender", "lines": ["In: `GetRecord` features + product", "Out: products to show", "Seconds after the click"]}
      },
      {
        "kind": "features",
        "title": "Surviving sale day",
        "caption": "In On-demand mode a stream handles up to double its peak of the last 30 days, but writes can be throttled if traffic jumps past that within 15 minutes; producers must retry them. A hot partition key, such as one bot session sending thousands of clicks, overloads one shard however many there are. In Provisioned mode each shard takes 1 MB/s or 1,000 records/s of writes. CloudWatch shows throttling with `WriteProvisionedThroughputExceeded` and slow readers with `GetRecords.IteratorAgeMilliseconds`. Flink scales itself, and the online store's TTL drops ended sessions.",
        "show": "all",
        "focus": ["kds", "cw", "flink", "online"],
        "flows": ["clicks", "logs", "flinklogs"],
        "notes": {"cw": "Alarm on WriteProvisionedThroughputExceeded for throttled writes, and on GetRecords.IteratorAgeMilliseconds when readers fall behind.", "flink": "Automatic scaling doubles parallelism (and KPUs) when CPU stays at 75% or more for 15 minutes, and halves it after six hours below 10%.", "online": "A 24-hour TtlDuration hard-deletes ended sessions from the online store; the offline store keeps them."},
        "callout": {"node": "kds", "side": "bottom", "title": "Throttled writes?", "lines": ["Retry throttled records", "Spread load: a better partition key", "On-demand, or more shards", "Warm capacity (On-demand Advantage)"]}
      },
      {
        "kind": "when",
        "title": "Which streaming tool for which job",
        "caption": "Choose this design when features must follow the user within seconds and need state over time windows. If the clicks only need to land in S3, a delivery stream is simpler. If each event needs only a small change, a Lambda function on the stream is enough. If features are recomputed once a day, a batch job costs less than an always-on stream.",
        "show": "all",
        "focus": ["kds", "flink"],
        "flows": [],
        "cards": [
          {"title": "Data Firehose", "text": "Delivers a stream to S3, Redshift or OpenSearch with optional light transforms. No windows or state to manage."},
          {"title": "Lambda on the stream", "text": "Per-record changes such as filtering or enriching. Little state: at most a tumbling window."},
          {"title": "Flink (this project)", "text": "Windows, joins and state that survives restarts, for features that summarise recent behavior."},
          {"title": "Batch with Glue or EMR", "text": "Features from data at rest, recomputed hourly or nightly. Cheapest when freshness can wait."}
        ]
      },
      {
        "kind": "recap",
        "title": "The clickstream pipeline in one picture",
        "caption": "Shoppers' clicks go into a Kinesis data stream in On-demand mode, keyed by session. A Managed Service for Apache Flink job turns them into windowed session features and writes them to a SageMaker Feature Store feature group. The online store serves the latest features to the recommender endpoint in milliseconds, the offline store keeps the history in S3 for Athena training queries, and CloudWatch watches for throttled writes and slow readers.",
        "show": "all",
        "focus": [],
        "flows": ["clicks", "features", "history", "train", "serve", "logs", "flinklogs"]
      }
    ],
    "cheat": [
      ["What", "Streaming features for real-time ML"],
      ["Model", "managed: Kinesis + Flink + Feature Store"],
      ["Use for", "session, fraud and IoT features within seconds"],
      ["Avoid", "daily features (batch); landing only (Firehose)"],
      ["Shard", "1 MB/s or 1,000 records/s writes (provisioned)"],
      ["Watch", "WriteProvisionedThroughputExceeded, iterator age"],
      ["Price", "GB streamed, KPU-hours, feature writes and reads"]
    ],
    "links": [
      {"to": "shards-partition-keys", "kind": "needs", "why": "How partition keys spread records across shards, and why one hot key throttles."},
      {"to": "columnar-formats", "kind": "next", "why": "Why the offline store keeps Parquet and how that cuts query cost."},
      {"to": "inference-options", "kind": "next", "why": "Real-time, serverless, async or batch for the recommender."},
      {"to": "drift-detection", "kind": "next", "why": "Watching these features drift once the model is live."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html",
      "https://docs.aws.amazon.com/streams/latest/dev/how-do-i-size-a-stream.html",
      "https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html",
      "https://docs.aws.amazon.com/streams/latest/dev/monitoring-with-cloudwatch.html",
      "https://docs.aws.amazon.com/kinesis/latest/APIReference/API_PutRecord.html",
      "https://docs.aws.amazon.com/managed-flink/latest/java/how-scaling.html",
      "https://docs.aws.amazon.com/managed-flink/latest/java/how-scaling-auto.html",
      "https://docs.aws.amazon.com/managed-flink/latest/java/how-fault.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-concepts.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-ingest-data.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-storage-configurations-online-store.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-offline.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-time-to-live.html",
      "https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_feature_store_PutRecord.html",
      "https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_feature_store_GetRecord.html",
      "https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_OnlineStoreConfig.html",
      "https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_OfflineStoreConfig.html"
    ]
  }
]);
