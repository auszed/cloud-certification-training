addProjects([
  {
    "id": "pii-safe-data",
    "tag": "ML 05",
    "track": "ML",
    "domain": 1,
    "skills": ["1.2.8", "4.3.9"],
    "area": "Sensitive data",
    "title": "PII-safe training data",
    "subtitle": "Train on support tickets and orders without exposing customers: Macie finds the sensitive data, Glue Detect PII hashes and redacts columns, Comprehend redacts free text, and KMS keys limit who can read what.",
    "level": "Intermediate",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Managed detection"},
      {"label": "Scaling", "value": "Batch jobs"},
      {"label": "You pay for", "value": "Data scanned, jobs"},
      {"label": "You manage", "value": "Entity lists, keys"}
    ],
    "zones": [
      {"id": "clean", "label": "PII REMOVAL", "from": [2.3, 2.8], "to": [4.7, 8.7], "tone": "d1", "labelAt": 1}
    ],
    "nodes": [
      {"id": "raw", "label": "Raw zone", "sub": "tickets + orders", "shape": "stack", "tone": "bad", "at": [0, 4], "icon": "s3-bucket",
        "info": "Support tickets (free text) and the orders table land here as they come from the shop's systems: customer names, email addresses, phone numbers, street addresses and IP addresses included. Only the PII pipeline roles can decrypt this bucket.",
        "steps": [
          "Tickets arrive as one JSON document per line; orders as Parquet",
          "Both are encrypted with SSE-KMS under the raw-zone key",
          "Macie scans the bucket every week",
          "The Glue job and the Comprehend job read from here; data scientists cannot"
        ],
        "code": {"title": "a ticket as it arrives", "src": "{\"ticket_id\": \"T-88213\",\n \"text\": \"Hi, this is Jana Novak, order 55120. The 29in wheel arrived bent. Call me on +49 151 2345 6789 or jana.novak@example.com. Loyalty card LC-0042318876.\",\n \"label\": \"damaged_in_transit\"}"}},
      {"id": "macie", "label": "Amazon Macie", "sub": "find + verify", "shape": "shield", "tone": "d1", "at": [3, 0], "service": "macie", "icon": "macie",
        "here": "Macie answers two questions: where is the sensitive data, and did any survive the cleanup? A weekly job scans the raw zone with managed data identifiers plus a custom identifier for the shop's loyalty card numbers. A second job scans the PII-safe zone; any finding there means the pipeline missed something.",
        "steps": [
          "A scheduled sensitive data discovery job scans the raw and PII-safe buckets weekly",
          "Managed data identifiers detect credentials, financial data and personal information",
          "A custom data identifier (regex plus keywords) detects loyalty card numbers such as `LC-0042318876`",
          "Each sensitive object becomes a finding; findings go to EventBridge",
          "Macie only reports: it does not change or redact any object"
        ],
        "options": {"title": "How Macie can scan", "items": [
          ["Sensitive data discovery job", "One-time or scheduled (daily, weekly, monthly) on chosen buckets, with the identifiers you pick."],
          ["Automated sensitive data discovery", "Samples objects across all your buckets every day and scores each bucket's sensitivity."],
          ["Custom data identifiers", "Your own regex, optional keywords near the match and words to ignore. Findings default to Medium severity."]
        ]},
        "code": {"title": "the custom identifier and the weekly job", "src": "import boto3\n\nmacie = boto3.client(\"macie2\")\n\ncdi = macie.create_custom_data_identifier(\n    name=\"loyalty-card\",\n    regex=r\"LC-\\d{10}\",\n    keywords=[\"loyalty\", \"card\"],\n    maximumMatchDistance=50,\n)[\"customDataIdentifierId\"]\n\nmacie.create_classification_job(\n    name=\"weekly-pii-scan\",\n    jobType=\"SCHEDULED\",\n    scheduleFrequency={\"weeklySchedule\": {\"dayOfWeek\": \"MONDAY\"}},\n    managedDataIdentifierSelector=\"RECOMMENDED\",\n    customDataIdentifierIds=[cdi],\n    s3JobDefinition={\"bucketDefinitions\": [\n        {\"accountId\": ACCOUNT_ID, \"buckets\": [\"shop-raw\", \"shop-pii-safe\"]}\n    ]},\n)"},
        "fit": [
          "You need to know which buckets hold PII before deciding what to clean",
          "An independent check proves the PII-safe zone really is safe"
        ],
        "instead": [
          "Rewriting the text to remove PII: Comprehend redaction or Glue Detect PII",
          "Data outside S3, such as a database: scan it after export, or use Glue Detect PII in the ETL job"
        ]},
      {"id": "glue", "label": "Glue Detect PII", "sub": "hash + redact columns", "shape": "cube", "tone": "d1", "at": [3.5, 4], "service": "glue-etl", "icon": "glue",
        "here": "The orders table has PII in known columns. The Glue job's Detect PII transform hashes `email` with SHA-256, so the same customer still gets the same value and per-customer splits keep working, and redacts names and IP addresses.",
        "steps": [
          "The job reads the orders table from the raw zone",
          "Detect PII scans every cell for EMAIL, PERSON_NAME and IP_ADDRESS",
          "Fine-grained actions: `SHA256_HASH` on the email column, `REDACT` on name and IP columns",
          "The cleaned table is written to the PII-safe zone"
        ],
        "options": {"title": "Actions on detected PII", "items": [
          ["DETECT", "Only add a column listing the entities found; the data is unchanged."],
          ["REDACT", "Replace the value with your text, or `*******` by default."],
          ["PARTIAL_REDACT", "Keep the ends, or mask characters matching a regex. Not in Glue 2.0."],
          ["SHA256_HASH", "Replace the value with its SHA-256 hash: still joinable, no longer readable."]
        ]},
        "code": {"title": "the detection parameters (fine-grained actions)", "src": "# Detect PII settings for the orders table, one entry per entity type\ndetection_parameters = {\n    \"EMAIL\": [{\n        \"action\": \"SHA256_HASH\",\n        \"sourceColumns\": [\"email\"],\n    }],\n    \"PERSON_NAME\": [{\n        \"action\": \"REDACT\",\n        \"sourceColumns\": [\"customer_name\", \"ship_to_name\"],\n        \"actionOptions\": {\"redactText\": \"[NAME]\"},\n    }],\n    \"IP_ADDRESS\": [{\n        \"action\": \"REDACT\",\n        \"sourceColumns\": [\"client_ip\"],\n    }],\n}"},
        "fit": [
          "PII sits in known columns of tables the data lake already processes with Glue",
          "Hashing keeps an ID usable for joins and splits without revealing it"
        ],
        "instead": [
          "Long free text where PII can appear anywhere: Comprehend redaction",
          "A hash of a guessable value can be reversed by guessing; drop the column if no join needs it"
        ]},
      {"id": "comp", "label": "Comprehend", "sub": "redact ticket text", "shape": "cube", "tone": "d1", "at": [3.5, 7.5], "service": "comprehend-pii", "icon": "comprehend",
        "here": "The ticket text is what the model learns from, and customers write their details anywhere in it. An asynchronous PII detection job in redaction mode writes a copy of every ticket with each entity replaced by its type, so the model still sees that a name or a phone number was there.",
        "steps": [
          "The job reads the ticket files from the raw zone (one document per line)",
          "Mode `ONLY_REDACTION` with `MaskMode` = `REPLACE_WITH_PII_ENTITY_TYPE`",
          "\"Jana Novak\" becomes `[NAME]`, the email `[EMAIL]`, the phone `[PHONE]`",
          "Output files, named after the input with `.out` added, land in the PII-safe zone",
          "The service role reads the input and writes the output; both buckets are in the same Region"
        ],
        "options": {"title": "Ways to use Comprehend PII", "items": [
          ["Asynchronous job, ONLY_REDACTION", "Writes redacted copies of a whole document set to S3."],
          ["Asynchronous job, ONLY_OFFSETS", "Writes the entity types and character offsets, for your own processing."],
          ["DetectPiiEntities / ContainsPiiEntities", "Real time, one document up to 100 KB, such as a check before a prompt is sent."]
        ]},
        "code": {"title": "the redaction job", "src": "import boto3\n\ncomprehend = boto3.client(\"comprehend\")\n\ncomprehend.start_pii_entities_detection_job(\n    JobName=\"tickets-redact-2026-11\",\n    Mode=\"ONLY_REDACTION\",\n    RedactionConfig={\n        \"MaskMode\": \"REPLACE_WITH_PII_ENTITY_TYPE\",\n        \"PiiEntityTypes\": [\"NAME\", \"EMAIL\", \"PHONE\", \"ADDRESS\"],\n    },\n    InputDataConfig={\"S3Uri\": \"s3://shop-raw/tickets/2026-11/\",\n                     \"InputFormat\": \"ONE_DOC_PER_LINE\"},\n    OutputDataConfig={\"S3Uri\": \"s3://shop-pii-safe/tickets/2026-11/\"},\n    DataAccessRoleArn=COMPREHEND_ROLE_ARN,\n    LanguageCode=\"en\",\n)"},
        "fit": [
          "PII hides in free text, not in fixed columns",
          "Replacing with the entity type keeps the sentence meaningful for training"
        ],
        "instead": [
          "Tickets in German or French: Comprehend PII supports English and Spanish only",
          "Scanned letters or photos: extract the text first, for example with Textract"
        ]},
      {"id": "safe", "label": "PII-safe zone", "sub": "for data science", "shape": "stack", "tone": "d4", "at": [7.5, 5.5], "icon": "s3-bucket",
        "info": "The only bucket data scientists can read. It holds the hashed and redacted orders and the redacted tickets, encrypted with a separate KMS key whose policy allows the data science roles.",
        "steps": [
          "The Glue job writes cleaned orders; the Comprehend job writes redacted tickets",
          "SSE-KMS with the PII-safe key and an S3 Bucket Key",
          "Macie scans it weekly: no findings expected",
          "The training job reads its data from here"
        ],
        "code": {"title": "the same ticket, after redaction", "src": "{\"ticket_id\": \"T-88213\",\n \"text\": \"Hi, this is [NAME], order 55120. The 29in wheel arrived bent. Call me on [PHONE] or [EMAIL]. Loyalty card LC-0042318876.\",\n \"label\": \"damaged_in_transit\"}\n# The loyalty card number is not a Comprehend entity type.\n# Macie's custom identifier finds it here -> the pipeline gets a new rule."}},
      {"id": "kms", "label": "KMS keys", "sub": "raw key, safe key", "shape": "disc", "tone": "accent", "at": [7, 1.5], "service": "kms", "icon": "kms",
        "here": "Two customer managed keys. The raw-zone key's policy allows only the Glue and Comprehend roles to decrypt; the PII-safe key allows the data science and training roles. Bucket permissions alone are not enough to read raw data.",
        "steps": [
          "Each bucket's default encryption is SSE-KMS with its own key",
          "An S3 Bucket Key reduces the requests S3 sends to KMS, cutting KMS request costs by up to 99%",
          "Key policies name exactly which roles may decrypt",
          "The training job also encrypts its storage volume and output with the PII-safe key"
        ],
        "code": {"title": "the PII-safe bucket's default encryption", "src": "import boto3\n\ns3 = boto3.client(\"s3\")\n\ns3.put_bucket_encryption(\n    Bucket=\"shop-pii-safe\",\n    ServerSideEncryptionConfiguration={\"Rules\": [{\n        \"ApplyServerSideEncryptionByDefault\": {\n            \"SSEAlgorithm\": \"aws:kms\",\n            \"KMSMasterKeyID\": SAFE_KEY_ARN,\n        },\n        \"BucketKeyEnabled\": True,\n    }]},\n)"},
        "fit": [
          "Two keys give two clearly separated audiences",
          "A key policy is a second lock, even if a bucket policy is too broad"
        ],
        "instead": [
          "No need to control the key policy: the default AWS owned key costs nothing"
        ]},
      {"id": "train", "label": "Training job", "sub": "ticket classifier", "shape": "cube", "tone": "d3", "at": [11, 5.5], "icon": "sagemaker-train",
        "info": "Trains the returns-reason classifier on the redacted tickets and the cleaned orders. It never sees a real name or email, and its volume and model artifacts are encrypted with the PII-safe key.",
        "steps": [
          "The training channel points at the PII-safe zone",
          "`VolumeKmsKeyId` encrypts the instance's storage volume",
          "`OutputDataConfig` `KmsKeyId` encrypts the model artifacts",
          "The model cannot repeat PII it never saw"
        ],
        "code": {"title": "encryption settings on the training job", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\nsm.create_training_job(\n    TrainingJobName=\"returns-reason-2026-11\",\n    AlgorithmSpecification={\"TrainingImage\": IMAGE_URI, \"TrainingInputMode\": \"File\"},\n    RoleArn=TRAINING_ROLE_ARN,\n    InputDataConfig=[{\"ChannelName\": \"train\", \"DataSource\": {\"S3DataSource\": {\n        \"S3DataType\": \"S3Prefix\", \"S3Uri\": \"s3://shop-pii-safe/tickets/2026-11/\"}}}],\n    ResourceConfig={\"InstanceType\": \"ml.g5.xlarge\", \"InstanceCount\": 1,\n                    \"VolumeSizeInGB\": 50, \"VolumeKmsKeyId\": SAFE_KEY_ARN},\n    OutputDataConfig={\"S3OutputPath\": \"s3://shop-pii-safe/models/\", \"KmsKeyId\": SAFE_KEY_ARN},\n    StoppingCondition={\"MaxRuntimeInSeconds\": 3600},\n)"}},
      {"id": "alert", "label": "Security alert", "sub": "EventBridge -> SNS", "shape": "slab", "tone": "bad", "at": [6.5, -2], "service": "eventbridge", "icon": "eventbridge-rule",
        "here": "A rule matches Macie findings and sends them to the security team's SNS topic. A finding in the PII-safe bucket is treated as an incident: the pipeline missed a type of PII.",
        "steps": [
          "Macie publishes each new finding as an event with `source` = `aws.macie`",
          "The rule matches `detail-type` = `Macie Finding`",
          "The target is the security team's SNS topic",
          "The team adds the missed type to the pipeline and reruns it"
        ],
        "code": {"title": "the rule for Macie findings", "src": "import json\nimport boto3\n\nevents = boto3.client(\"events\")\n\nevents.put_rule(\n    Name=\"macie-findings\",\n    EventPattern=json.dumps({\n        \"source\": [\"aws.macie\"],\n        \"detail-type\": [\"Macie Finding\"],\n    }),\n)\nevents.put_targets(Rule=\"macie-findings\",\n                   Targets=[{\"Id\": \"security\", \"Arn\": SECURITY_TOPIC_ARN}])"},
        "fit": [
          "Findings need a person the same day, not a monthly report"
        ],
        "instead": [
          "Automatic action on a finding, such as blocking access: a Lambda function as the target"
        ]}
    ],
    "flows": [
      {"id": "scan", "kind": "retrieval", "path": ["raw", "macie"]},
      {"id": "tabular", "kind": "ingest", "path": ["raw", "glue", "safe"]},
      {"id": "text", "kind": "ingest", "path": ["raw", "comp", "safe"]},
      {"id": "verify", "kind": "retrieval", "path": ["safe", "macie"]},
      {"id": "findings", "kind": "alert", "path": ["macie", "alert"]},
      {"id": "keys", "kind": "private", "path": ["kms", "safe"]},
      {"id": "train", "kind": "ingest", "path": ["safe", "train"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Real customers in the training data",
        "caption": "The shop wants a model that reads support tickets and predicts the reason for a return. The tickets are full of names, phone numbers, email addresses and loyalty card numbers, and the orders table has emails and IP addresses. Privacy policy says data scientists must never see that data and a model must never learn it. The team still needs the text, and a way to follow one customer across orders.",
        "show": ["raw", "train"],
        "focus": ["raw"],
        "flows": [],
        "callout": {"node": "raw", "side": "right", "title": "Requirements", "lines": ["Find all PII in the raw data", "Remove it before training", "Keep customers joinable", "Prove nothing slipped through"]}
      },
      {
        "kind": "what",
        "title": "Find, then remove",
        "caption": "Amazon Macie discovers sensitive data in S3 with managed and custom data identifiers and reports findings; it does not change objects. Removal is a separate step: AWS Glue Detect PII masks, redacts or hashes PII in table columns, and Amazon Comprehend writes redacted copies of free text. Encryption with KMS keys protects storage, but it is not anonymization: anyone allowed to decrypt still reads the PII.",
        "show": ["raw", "macie", "glue", "comp"],
        "focus": ["macie"],
        "flows": ["scan"],
        "notes": {"macie": "Managed identifiers plus a custom one for loyalty cards (regex `LC-\\d{10}`). Reports only."},
        "callout": {"node": "macie", "side": "right", "title": "Macie reports", "lines": ["Which buckets, which objects", "Which types of PII", "It never redacts"]}
      },
      {
        "kind": "how",
        "title": "Two cleaning paths, one safe zone",
        "caption": "Tables go through the Glue job: Detect PII hashes the email column with SHA-256 and redacts names and IP addresses. Tickets go through a Comprehend job in ONLY_REDACTION mode that replaces each entity with its type, such as `[NAME]`. Both write to the PII-safe zone, encrypted with a separate KMS key that only data science roles can use. The training job reads only from there.",
        "show": "all",
        "focus": [],
        "flows": ["tabular", "text", "keys", "train"],
        "notes": {"glue": "Email -> SHA-256 hash (still joinable). Names and IPs -> redacted.", "comp": "MaskMode REPLACE_WITH_PII_ENTITY_TYPE: the sentence keeps its meaning."}
      },
      {
        "kind": "action",
        "title": "One ticket through the pipeline",
        "caption": "Jana's ticket mentions her name, phone, email and loyalty card. Comprehend turns it into \"this is [NAME] ... Call me on [PHONE] or [EMAIL]\", but the loyalty card number is not one of its entity types and stays. On Monday, Macie's job scans the PII-safe zone, its custom identifier matches `LC-0042318876`, and the finding reaches the security team through EventBridge and SNS. The team adds a regex replacement step for loyalty numbers before the next run.",
        "show": "all",
        "focus": [],
        "flows": ["text", "verify", "findings"],
        "notes": {"safe": "Name, phone and email are gone; the loyalty number is still there.", "alert": "Finding in shop-pii-safe: custom identifier loyalty-card. Treated as an incident."},
        "callout": {"node": "macie", "side": "right", "title": "Monday's scan", "lines": ["Bucket: shop-pii-safe", "Match: loyalty-card", "Finding sent to EventBridge"]}
      },
      {
        "kind": "features",
        "title": "Mask, redact, hash, encrypt",
        "caption": "Redaction removes the value (Glue REDACT, Comprehend MASK). Replacing with the entity type keeps context for language models. Partial redaction keeps the ends, such as the last four digits. A SHA-256 hash pseudonymizes: values stay joinable but are not anonymous, since a guessable value can be found by hashing guesses. Two KMS keys separate who can decrypt raw from who can decrypt safe data, and S3 Bucket Keys keep SSE-KMS request costs low.",
        "show": "all",
        "focus": ["glue", "comp", "kms"],
        "flows": ["tabular", "text", "keys"],
        "notes": {"kms": "Raw key: Glue and Comprehend roles only. Safe key: data science and training roles.", "glue": "Pick per column: DETECT, REDACT, PARTIAL_REDACT or SHA256_HASH."}
      },
      {
        "kind": "when",
        "title": "Which tool for which PII",
        "caption": "Use Macie to find sensitive data in S3 and to verify a cleaned zone. Use Glue Detect PII when PII sits in table columns your ETL already processes. Use Comprehend for free text in English or Spanish. For prompts and responses of a generative AI application, Amazon Bedrock Guardrails can block or mask PII at run time; it does not clean a training dataset at rest.",
        "show": "all",
        "focus": ["macie", "glue", "comp"],
        "flows": [],
        "cards": [
          {"title": "Amazon Macie", "text": "Discovers and reports sensitive data in S3. Never modifies objects."},
          {"title": "Glue Detect PII", "text": "Detect, redact, partially redact or hash PII in columns during ETL."},
          {"title": "Comprehend PII", "text": "Finds or redacts PII entities in English or Spanish text, in real time or as batch jobs."},
          {"title": "Bedrock Guardrails", "text": "Masks or blocks PII in live prompts and model responses, not in stored datasets."}
        ]
      },
      {
        "kind": "recap",
        "title": "PII-safe data in one picture",
        "caption": "Raw tickets and orders sit in a bucket only the pipeline can decrypt. Macie finds the PII and later checks the cleaned zone. The Glue job hashes and redacts PII columns; a Comprehend job replaces PII in ticket text with entity types. Both write to a PII-safe zone with its own KMS key for data science roles, the training job reads only from there, and Macie findings reach the security team through EventBridge.",
        "show": "all",
        "focus": [],
        "flows": ["scan", "tabular", "text", "verify", "findings", "keys", "train"]
      }
    ],
    "cheat": [
      ["Find", "Macie: managed + custom identifiers"],
      ["Macie", "reports only, never redacts"],
      ["Columns", "Glue Detect PII: redact, hash, partial"],
      ["Free text", "Comprehend ONLY_REDACTION job"],
      ["Context", "REPLACE_WITH_PII_ENTITY_TYPE"],
      ["Keys", "KMS key policy per audience"],
      ["Live GenAI", "Bedrock Guardrails mask PII"]
    ],
    "links": [
      {"to": "guardrails-action", "kind": "vs", "why": "Masking PII in live prompts and responses, not stored data."},
      {"to": "least-privilege", "kind": "next", "why": "Which roles may decrypt which key, and nothing more."},
      {"to": "imbalance-bias", "kind": "next", "why": "After the PII is gone: is the data balanced and fair?"}
    ],
    "refs": [
      "https://docs.aws.amazon.com/macie/latest/user/discovery-jobs.html",
      "https://docs.aws.amazon.com/macie/latest/user/discovery-asdd.html",
      "https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html",
      "https://docs.aws.amazon.com/macie/latest/user/custom-data-identifiers.html",
      "https://docs.aws.amazon.com/macie/latest/user/findings-monitor-events-eventbridge.html",
      "https://docs.aws.amazon.com/glue/latest/dg/detect-PII.html",
      "https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-sensitive-data-example.html",
      "https://docs.aws.amazon.com/glue/latest/dg/sensitive-data-managed-data-types.html",
      "https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html",
      "https://docs.aws.amazon.com/comprehend/latest/dg/async-pii-api.html",
      "https://docs.aws.amazon.com/comprehend/latest/APIReference/API_RedactionConfig.html",
      "https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html",
      "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html",
      "https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-key.html"
    ]
  }
]);
