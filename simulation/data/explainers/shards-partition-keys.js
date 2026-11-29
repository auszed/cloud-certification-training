addExplainers([
  {
    "id": "shards-partition-keys",
    "domain": 1,
    "skills": ["1.1.3", "1.1.4"],
    "title": "Shards and partition keys",
    "subtitle": "How Kinesis Data Streams spreads records, why one key makes a hot shard, sizing writes and reads, and streaming into features.",
    "minutes": 12,
    "sprite": "data",
    "intro": [
      "Every click, cart change and checkout on the bike-parts shop's site becomes an event. The fraud model needs some of them within seconds, as features like \"orders from this customer in the last 10 minutes\". Batch files arrive hours too late.",
      "Amazon Kinesis Data Streams carries the events. A stream is made of shards, and each shard takes up to 1,000 records or 1 MB per second of writes and serves up to 2 MB per second of reads. Each record has a partition key, and the key's hash decides the shard. Records with the same key stay in order on one shard.",
      "Most streaming capacity problems come down to two things: the choice of partition key, and the number of shards."
    ],
    "sections": [
      {
        "heading": "1. Partition keys spread the load",
        "widget": "shard-lab",
        "steps": [
          {
            "title": "A hot shard",
            "text": "The first design used the store ID as the partition key. The flagship store sends 70% of events, and all of them hash to the same shard. That shard exceeds 1,000 records per second while another sits idle. Producers get `ProvisionedThroughputExceededException`, although the stream as a whole has room.",
            "state": {"view": "keys", "key": "store", "rate": 2000}
          },
          {
            "title": "A high-cardinality key",
            "text": "With the customer ID as the key, thousands of distinct values hash evenly across the shards, and each customer's events still arrive in order, which per-customer features need. A random key spreads load perfectly too, but loses that order. Raise the rate and see when even shards fill up.",
            "state": {"view": "keys", "key": "customer", "rate": 2000}
          }
        ]
      },
      {
        "heading": "2. Sizing and troubleshooting",
        "widget": "shard-lab",
        "steps": [
          {
            "title": "Reads can need more shards than writes",
            "text": "Four MB per second arrives, so writes need 4 shards. But three consumers (the feature job, the archive and an analytics app) share each shard's 2 MB per second of reads and 5 read calls per second, so reads need 6 shards. Consumers falling behind is a read capacity problem.",
            "state": {"view": "capacity", "mb": 4, "consumers": 3, "efo": false}
          },
          {
            "title": "Enhanced fan-out and on-demand",
            "text": "Enhanced fan-out gives each registered consumer its own 2 MB per second per shard, pushed to it, so consumers stop competing. In provisioned mode you choose and reshard the shard count. In on-demand mode, Kinesis manages the shards and scales with traffic: the simpler choice for spiky or unknown loads. Retention is 24 hours by default and can be extended to 365 days, so consumers can replay.",
            "state": {"view": "capacity", "mb": 4, "consumers": 3, "efo": true}
          }
        ]
      },
      {
        "heading": "3. Streaming into features",
        "widget": "shard-lab",
        "steps": [
          {
            "title": "Kinesis, Flink, Feature Store",
            "text": "Amazon Managed Service for Apache Flink reads the stream, keeps state per customer and computes windowed features, such as orders in the last 10 minutes. It writes them to the SageMaker Feature Store online store, where the fraud endpoint looks them up in milliseconds. The offline store keeps the history for training, so training and inference use the same features.",
            "state": {"view": "pipeline", "sink": "features"}
          },
          {
            "title": "Archive, or Kafka",
            "text": "Amazon Data Firehose reads the same stream and lands it in S3 with no code, batching records and converting JSON to Parquet. Teams already on Apache Kafka use Amazon MSK, where partitions play the role of shards and the key picks the partition. The hot-key problem is the same. Switch between the pipelines.",
            "state": {"view": "pipeline", "sink": "archive"}
          }
        ]
      }
    ],
    "workflow": {
      "title": "Streaming events into features",
      "nodes": [
        {"id": "producers", "label": "Producers", "sub": "web and app events", "section": 1},
        {"id": "key", "label": "Partition key", "sub": "high cardinality", "section": 1},
        {"id": "shards", "label": "Shards", "sub": "1 MB/s in, 2 MB/s out each", "section": 2},
        {"id": "flink", "label": "Managed Flink", "sub": "windowed features", "section": 3},
        {"id": "fs", "label": "Feature Store", "sub": "online and offline", "section": 3},
        {"id": "firehose", "label": "Firehose", "sub": "S3 in Parquet", "section": 3}
      ]
    },
    "services": [
      {"id": "kinesis-data-streams", "role": "Carries the site events in shards, ordered per customer."},
      {"id": "managed-flink", "role": "Computes per-customer windowed features from the stream."},
      {"id": "feature-store", "role": "Serves the latest features online and keeps history offline."},
      {"id": "columnar-formats", "role": "The Parquet files Firehose lands in S3 for analytics and training."}
    ],
    "links": [
      {"to": "columnar-formats", "kind": "next", "why": "How the archived events should be stored for queries and training."},
      {"to": "endpoint-autoscaling", "kind": "vs", "why": "Scaling consumers of a stream versus scaling an endpoint."},
      {"to": "drift-detection", "kind": "next", "why": "Streaming features drift too."}
    ],
    "metrics": [
      {"name": "`WriteProvisionedThroughputExceeded`", "measures": "Write requests throttled for exceeding shard limits.", "where": "CloudWatch `AWS/Kinesis`", "watch": "Non-zero with spare total capacity: a hot partition key."},
      {"name": "`ReadProvisionedThroughputExceeded`", "measures": "Read requests throttled.", "where": "CloudWatch `AWS/Kinesis`", "watch": "Several consumers sharing shards: enhanced fan-out or more shards."},
      {"name": "`GetRecords.IteratorAgeMilliseconds`", "measures": "How far behind the newest record a consumer is.", "where": "CloudWatch `AWS/Kinesis`", "watch": "Growing: the consumer cannot keep up; features get stale."},
      {"name": "`IncomingBytes`, `IncomingRecords`", "measures": "Write volume into the stream.", "where": "CloudWatch `AWS/Kinesis`", "watch": "Approaching shards x 1 MB/s: reshard or use on-demand."}
    ],
    "examLens": [
      "`ProvisionedThroughputExceededException` with spare stream capacity: a hot shard. Use a higher-cardinality partition key.",
      "Each shard: writes up to 1,000 records or 1 MB per second; reads up to 2 MB per second and 5 read calls per second, shared by consumers.",
      "Several consumers starve each other: enhanced fan-out (2 MB per second per shard per consumer).",
      "Unknown or spiky traffic without shard planning: on-demand capacity mode.",
      "Records for one entity must stay in order: use that entity's ID as the partition key.",
      "Real-time features from a stream: Kinesis Data Streams to Managed Service for Apache Flink to the SageMaker Feature Store online store.",
      "Land a stream in S3 as Parquet with no code: Amazon Data Firehose with record format conversion.",
      "Already on Kafka: Amazon MSK; partitions behave like shards."
    ],
    "library": ["kinesis-data-streams", "managed-flink", "feature-store", "columnar-formats"],
    "refs": [
      "https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html",
      "https://docs.aws.amazon.com/streams/latest/dev/how-do-i-size-a-stream.html",
      "https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html",
      "https://docs.aws.amazon.com/streams/latest/dev/monitoring-with-cloudwatch.html",
      "https://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html"
    ]
  }
]);
