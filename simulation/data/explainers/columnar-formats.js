addExplainers([
  {
    "id": "columnar-formats",
    "domain": 1,
    "skills": ["1.1.5", "1.1.2"],
    "title": "Columns, partitions and formats",
    "subtitle": "Row versus columnar formats, why Parquet and partitions shrink every scan, and S3 storage classes over a dataset's life.",
    "minutes": 11,
    "sprite": "data",
    "intro": [
      "The bike-parts shop keeps a year of orders in S3 as CSV: 365 GB, 40 columns. The nightly training query needs 3 of those columns for one day, and it costs as much as reading everything.",
      "How data is laid out decides how much of it every read touches. Row formats such as CSV, JSON Lines and Avro keep each record together. Columnar formats such as Parquet and ORC keep each column together. Partitioning splits files into folders by a key, such as the date, so queries can skip whole folders.",
      "The same data then ages: read nightly at first, then rarely, then kept only for audits. S3 storage classes and Lifecycle rules match its cost to that pattern."
    ],
    "sections": [
      {
        "heading": "1. Rows versus columns",
        "widget": "format-lab",
        "steps": [
          {
            "title": "Row formats read everything",
            "text": "In CSV, each line is one order with all its columns. To get 3 columns, a query still reads all of them. Row formats suit writing one record at a time (JSON Lines, Avro), exchanging small files, and algorithms that expect CSV. Amazon Bedrock fine-tuning datasets are JSON Lines.",
            "state": {"view": "layout", "layout": "row"}
          },
          {
            "title": "Columnar formats read what you need",
            "text": "Parquet and ORC store each column together, compressed, with min and max statistics per block. A query reads only the columns it selects and skips blocks whose statistics cannot match. Similar values side by side compress well.",
            "state": {"view": "layout", "layout": "col"}
          }
        ]
      },
      {
        "heading": "2. What a query scans",
        "widget": "format-lab",
        "steps": [
          {
            "title": "From 365 GB",
            "text": "Amazon Athena charges for the data each query scans. On plain CSV, the one-day, three-column query scans all 365 GB. Gzip makes it four times smaller, but it is still row-based, and a gzip file cannot be split across parallel readers.",
            "state": {"view": "scan", "fmt": "csv"}
          },
          {
            "title": "Down to megabytes",
            "text": "As Parquet, the query reads only its 3 columns: about 7 GB. Partitioned by date (`date=2026-11-27/`), it reads one day's folder: about 19 MB. Partition on the column most queries filter by, and avoid partitions so fine that each holds only tiny files. Athena CTAS rewrites a CSV table as partitioned Parquet in one statement, and AWS Glue jobs can do the same at scale. Try each format.",
            "state": {"view": "scan", "fmt": "part"}
          }
        ]
      },
      {
        "heading": "3. Storage over the data's life",
        "widget": "format-lab",
        "steps": [
          {
            "title": "Hot, then cooling",
            "text": "For the first month, training reads the data every night: S3 Standard, with no retrieval fees. After that, it is read only for occasional retraining: S3 Standard-IA stores it for less but charges per GB retrieved, with a 30-day minimum storage duration. For large datasets, SageMaker AI FastFile input mode streams files to training on demand instead of downloading everything first.",
            "state": {"view": "life", "age": 1}
          },
          {
            "title": "Archive, and compliance",
            "text": "After 90 days, orders are kept for seven years for audits: S3 Glacier Deep Archive is the lowest-cost class, with standard restores within 12 hours and a 180-day minimum. A Lifecycle rule moves data down the classes automatically. If nobody knows the access pattern, S3 Intelligent-Tiering moves objects for you. If records must not be changed or deleted, even by administrators, add S3 Object Lock in compliance mode.",
            "state": {"view": "life", "age": 2}
          }
        ]
      }
    ],
    "workflow": {
      "title": "Storing training data",
      "nodes": [
        {"id": "raw", "label": "Raw CSV or JSON", "sub": "as it arrives", "section": 1},
        {"id": "convert", "label": "Convert to Parquet", "sub": "CTAS, Glue, Firehose", "section": 2},
        {"id": "partition", "label": "Partition", "sub": "by date", "section": 2},
        {"id": "query", "label": "Query and train", "sub": "Athena, FastFile", "section": 2},
        {"id": "lifecycle", "label": "Lifecycle", "sub": "Standard, IA, Deep Archive", "section": 3},
        {"id": "lock", "label": "Object Lock", "sub": "compliance retention", "section": 3}
      ]
    },
    "services": [
      {"id": "columnar-formats", "role": "Parquet and ORC for analytics; CSV and JSON Lines where they fit."},
      {"id": "athena", "role": "Queries the orders in S3 and pays by data scanned; CTAS converts formats."},
      {"id": "s3-storage-classes", "role": "Moves the orders from Standard to IA to Deep Archive as they age."},
      {"id": "s3-object-lock", "role": "Keeps audit records immutable for seven years."},
      {"id": "training-input-modes", "role": "FastFile streams large datasets to training jobs."},
      {"id": "feature-store", "role": "Its offline store keeps feature history in S3, queried with Athena."}
    ],
    "links": [
      {"to": "shards-partition-keys", "kind": "needs", "why": "Where the streamed events come from."},
      {"to": "embeddings", "kind": "vs", "why": "Vector stores are built for similarity, not scans."},
      {"to": "genai-cost", "kind": "vs", "why": "Storage and scan costs on the ML side of the bill."}
    ],
    "metrics": [
      {"name": "Data scanned per query", "measures": "Bytes Athena read to answer a query.", "where": "Athena query statistics", "watch": "Close to the table size: convert to columnar and partition."},
      {"name": "Files per partition and file size", "measures": "How data is split on S3.", "where": "S3 Inventory, Glue Data Catalog", "watch": "Many tiny files: compact them; overhead dominates."},
      {"name": "Storage by class", "measures": "GB stored in each S3 storage class.", "where": "S3 Storage Lens", "watch": "Old data still in Standard: add a Lifecycle rule."},
      {"name": "Retrieval charges", "measures": "Fees for reading IA and Glacier data.", "where": "Cost and usage reports", "watch": "High: the data is hotter than its class assumes."}
    ],
    "examLens": [
      "CSV in S3 and high Athena cost or slow queries: convert to Parquet or ORC and partition by the common filter, such as date.",
      "Analytical queries and training that read a few columns of wide tables: columnar formats.",
      "Record-at-a-time streaming writes or exchange files: row formats such as JSON Lines or Avro.",
      "Compressed CSV is smaller but still row-based, and gzip files cannot be split for parallel reads.",
      "Rewrite a table in a new format and partition layout with SQL: Athena CTAS.",
      "Data read less often as it ages: Lifecycle rules to Standard-IA (30-day minimum), then Glacier Deep Archive (180-day minimum, restores within 12 hours).",
      "Unknown or changing access patterns: S3 Intelligent-Tiering.",
      "Records that must stay immutable, even for administrators: S3 Object Lock in compliance mode.",
      "Large datasets slow to download before training: FastFile input mode."
    ],
    "library": ["columnar-formats", "athena", "s3-storage-classes", "s3-object-lock", "training-input-modes"],
    "refs": [
      "https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html",
      "https://docs.aws.amazon.com/athena/latest/ug/partitions.html",
      "https://docs.aws.amazon.com/athena/latest/ug/ctas.html",
      "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html",
      "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html"
    ]
  }
]);
