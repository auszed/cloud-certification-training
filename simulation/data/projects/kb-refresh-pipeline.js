addProjects([
  {
    "id": "kb-refresh-pipeline",
    "tag": "GENAI 10",
    "track": "GENAI",
    "domain": 3,
    "skills": ["3.3.11"],
    "area": "RAG operations",
    "title": "Knowledge base refresh pipeline",
    "subtitle": "A new return policy was live for five days before the assistant knew about it. Automate the refresh: a scheduled Step Functions workflow syncs the knowledge base, waits for the ingestion job, checks its statistics and logs, runs canary questions, and alerts on failures, with direct ingestion for urgent changes.",
    "level": "Intermediate",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Serverless orchestration"},
      {"label": "Scaling", "value": "One job per data source"},
      {"label": "You pay for", "value": "Embeddings, state transitions"},
      {"label": "You manage", "value": "Schedule, checks, alerts"}
    ],
    "zones": [
      {"id": "workflow", "label": "REFRESH WORKFLOW", "from": [5.8, -2.7], "to": [11.7, 0.7], "tone": "d2", "labelAt": 0.5}
    ],
    "nodes": [
      {"id": "editors", "label": "Content team", "sub": "policies, manuals", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "The content team changes about 300 documents a week. Until now an engineer synced the knowledge base by hand on Fridays, so answers could be a week out of date. The new return policy was missed for five days.",
        "steps": [
          "Uploads, edits and deletions every day",
          "Some changes are urgent: recalls, safety notices",
          "Nobody noticed when files failed to ingest"
        ]},
      {"id": "bucket", "label": "Docs bucket", "sub": "S3 data source", "shape": "stack", "tone": "muted", "at": [3.5, 3], "icon": "s3-bucket",
        "info": "Documents land in the S3 bucket that is the knowledge base's data source. A knowledge base doesn't see changes in S3 until the data source is synced.",
        "steps": [
          "Added, changed and deleted files since the last sync",
          "Text files up to 50 MB per file in an ingestion job"
        ]},
      {"id": "scheduler", "label": "Scheduler", "sub": "every 30 minutes", "shape": "disc", "tone": "d2", "at": [3.5, -0.5], "service": "eventbridge-scheduler", "icon": "eventbridge-scheduler",
        "info": "An EventBridge Scheduler schedule starts the workflow every 30 minutes during working hours. Batching changes on a schedule fits the service limit of one running ingestion job per data source better than starting a job for every upload.",
        "steps": [
          "`rate(30 minutes)`, Europe/Berlin, 06:00 to 22:00",
          "One concurrent ingestion job per data source and per knowledge base",
          "Five concurrent ingestion jobs per account"
        ]},
      {"id": "sfn", "label": "Step Functions", "sub": "sync and verify", "shape": "cube", "tone": "accent", "at": [7, -0.5], "service": "step-functions", "icon": "step-functions",
        "here": "The workflow starts an ingestion job through the AWS SDK integration, then polls its status, because Bedrock doesn't send EventBridge events for ingestion jobs. When the job completes it reads the statistics, waits a few minutes for new vectors to become searchable, and runs canary questions.",
        "steps": [
          "`startIngestionJob`, then wait and `getIngestionJob` until COMPLETE or FAILED",
          "Fail if `numberOfDocumentsFailed` is above zero",
          "Wait 5 minutes: new vectors take a few minutes to appear in most stores",
          "Canary: 10 known questions must retrieve their expected documents"
        ],
        "code": {"title": "start and poll the ingestion job", "src": "\"StartSync\": {\n  \"Type\": \"Task\",\n  \"Resource\": \"arn:aws:states:::aws-sdk:bedrockagent:startIngestionJob\",\n  \"Arguments\": {\"KnowledgeBaseId\": \"KB7X2Q\", \"DataSourceId\": \"DS4M9P\"},\n  \"Output\": {\"jobId\": \"{% $states.result.IngestionJob.IngestionJobId %}\"},\n  \"Next\": \"WaitForJob\"\n},\n\"WaitForJob\": {\"Type\": \"Wait\", \"Seconds\": 60, \"Next\": \"CheckJob\"},\n\"CheckJob\": {\n  \"Type\": \"Task\",\n  \"Resource\": \"arn:aws:states:::aws-sdk:bedrockagent:getIngestionJob\",\n  \"Arguments\": {\"KnowledgeBaseId\": \"KB7X2Q\", \"DataSourceId\": \"DS4M9P\",\n                \"IngestionJobId\": \"{% $states.input.jobId %}\"},\n  \"Next\": \"IsDone\"\n}"},
        "fit": ["Multi-step refresh with waits, checks and alerts, without servers"],
        "instead": ["A single urgent document: direct ingestion with IngestKnowledgeBaseDocuments"]},
      {"id": "kb", "label": "Knowledge base", "sub": "incremental sync", "shape": "cube", "tone": "d3", "at": [7, 3], "service": "kb-sync", "icon": "bedrock",
        "here": "Each sync is incremental: only documents added, modified or deleted since the last sync are parsed, chunked and embedded. Deleted files are removed from the vector store too. Urgent changes skip the wait with direct ingestion, which indexes documents in one call without a sync.",
        "steps": [
          "Statistics: scanned, new indexed, modified indexed, deleted, failed, skipped",
          "Direct ingestion: `IngestKnowledgeBaseDocuments` for S3 or custom data sources",
          "Recall notices are pushed this way within a minute",
          "Up to 5,000,000 files to add or update per ingestion job"
        ]},
      {"id": "logs", "label": "Ingestion logs", "sub": "CloudWatch Logs", "shape": "disc", "tone": "d1", "at": [10.5, 3], "icon": "cloudwatch-logs",
        "info": "Knowledge base application logs record what happened to each file in an ingestion job, delivered to CloudWatch Logs. A metric filter counts failed files, so a corrupt PDF raises an alarm with its name instead of disappearing silently.",
        "steps": [
          "Log type `APPLICATION_LOGS`: status per file",
          "Statuses such as INDEXED, PARTIALLY_INDEXED, RESOURCE_IGNORED, FAILED",
          "Destination: CloudWatch Logs, S3 or Data Firehose",
          "Metric filter on failed statuses drives an alarm"
        ]},
      {"id": "alert", "label": "Data team alert", "sub": "SNS", "shape": "disc", "tone": "d1", "at": [10.5, -0.5], "service": "sns", "icon": "sns",
        "info": "If the job fails, files fail, or a canary question no longer finds its document, the workflow publishes to an SNS topic with the job ID and the failing file names from the logs.",
        "steps": [
          "Message includes job ID, failed count and file names",
          "Canary failures block nothing but page the owner"
        ]}
    ],
    "flows": [
      {"id": "upload", "kind": "ingest", "path": ["editors", "bucket", "kb"]},
      {"id": "trigger", "kind": "request", "path": ["scheduler", "sfn"]},
      {"id": "sync", "kind": "private", "path": ["sfn", "kb"]},
      {"id": "filelogs", "kind": "logs", "path": ["kb", "logs"]},
      {"id": "notify", "kind": "alert", "path": ["sfn", "alert"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Five days out of date",
        "caption": "The content team updates around 300 documents a week, but the knowledge base was synced by hand on Fridays. A new 60-day return policy went live on a Monday; the assistant kept quoting 30 days until Saturday. Worse, a batch of scanned PDFs had failed to ingest weeks earlier and nobody knew. The team wants fresh answers, visible failures and a fast lane for recalls.",
        "show": ["editors", "bucket", "kb"],
        "focus": ["kb"],
        "flows": ["upload"],
        "callout": {"node": "editors", "side": "right", "title": "Requirements", "lines": ["Fresh within 30 min", "Failures visible", "Recalls immediately", "No manual syncs"]}
      },
      {
        "kind": "what",
        "title": "Syncing a knowledge base",
        "caption": "A knowledge base only sees data source changes after a sync. StartIngestionJob runs an incremental sync: only added, modified or deleted files are processed. Only one job can run per data source at a time. GetIngestionJob reports status and statistics. Application logs show each file's result. Direct ingestion indexes individual documents without a sync.",
        "show": ["editors", "bucket", "kb", "logs"],
        "focus": ["kb"],
        "flows": ["upload", "filelogs"],
        "cards": [
          {"title": "Incremental", "text": "Only changed files are processed."},
          {"title": "One at a time", "text": "One running job per data source."},
          {"title": "Statistics", "text": "New, modified, deleted, failed."},
          {"title": "Direct ingestion", "text": "Index documents without a sync."}
        ]
      },
      {
        "kind": "how",
        "title": "Schedule, sync, verify, alert",
        "caption": "Every 30 minutes, EventBridge Scheduler starts a Step Functions workflow. It starts an incremental ingestion job, polls until the job completes, fails on any failed documents, waits for new vectors to become searchable and runs ten canary questions. File-level logs go to CloudWatch Logs with an alarm on failures, and problems reach the data team through SNS.",
        "show": "all",
        "focus": [],
        "flows": ["upload", "trigger", "sync", "filelogs", "notify"],
        "notes": {"sfn": "Polls getIngestionJob: no EventBridge events for ingestion jobs.", "kb": "Incremental sync; recalls use direct ingestion."}
      },
      {
        "kind": "action",
        "title": "A Tuesday afternoon",
        "caption": "At 14:30 the workflow syncs 42 changed files: 38 modified, 3 new, 1 deleted, 0 failed, done in 4 minutes. The canary confirms the new chain-wear guide is retrieved. At 15:10 a supplier recalls a batch of brake rotors; the content team pushes the notice with direct ingestion and the assistant answers with it a minute later. At 16:00 a corrupt PDF fails, and the alert names the file.",
        "show": "all",
        "focus": [],
        "flows": ["sync", "notify"],
        "notes": {"kb": "42 changed files indexed in 4 minutes.", "alert": "16:00: 1 failed file, named in the alert."},
        "callout": {"node": "editors", "side": "bottom", "title": "Freshness", "lines": ["Before: up to 7 days", "Now: under 30 minutes", "Recalls: about 1 minute"]}
      },
      {
        "kind": "features",
        "title": "Designing the refresh",
        "caption": "Batch changes on a schedule because only one ingestion job runs per data source. Poll job status from the workflow; ingestion jobs don't emit EventBridge events. Treat failed documents as failures, not warnings. Allow a few minutes after completion before testing retrieval. Turn on application logs to see each file's status. Use direct ingestion for urgent single documents.",
        "show": "all",
        "focus": ["scheduler", "sfn", "logs"],
        "flows": ["trigger", "sync", "filelogs"],
        "cards": [
          {"title": "Batch", "text": "Scheduled syncs, one job at a time."},
          {"title": "Poll", "text": "getIngestionJob until done."},
          {"title": "Verify", "text": "Statistics plus canary questions."},
          {"title": "Logs", "text": "Per-file status in CloudWatch."}
        ]
      },
      {
        "kind": "when",
        "title": "Which refresh method",
        "caption": "Use scheduled incremental syncs for the steady flow of document changes. Use direct ingestion when a single document must be live within a minute. Use a full re-ingestion only after changing the parser, chunking or embedding model. Use a managed knowledge base with native connectors when you'd rather not run this pipeline yourself.",
        "show": "all",
        "focus": ["kb", "sfn"],
        "flows": [],
        "cards": [
          {"title": "Scheduled sync", "text": "Steady flow of changes."},
          {"title": "Direct ingestion", "text": "One urgent document."},
          {"title": "Full re-ingest", "text": "After parser or model changes."},
          {"title": "Managed KB", "text": "Let the service handle connectors."}
        ]
      },
      {
        "kind": "recap",
        "title": "The refresh pipeline in one picture",
        "caption": "Content changes land in the S3 data source. Every 30 minutes EventBridge Scheduler starts a Step Functions workflow that runs an incremental ingestion job, polls it, checks failed documents and canary questions, and alerts through SNS. File-level logs flow to CloudWatch Logs, and urgent notices use direct ingestion. Answers are now at most 30 minutes old.",
        "show": "all",
        "focus": [],
        "flows": ["upload", "trigger", "sync", "filelogs", "notify"]
      }
    ],
    "cheat": [
      ["Sync", "StartIngestionJob, incremental"],
      ["Concurrency", "1 job per data source"],
      ["Status", "poll GetIngestionJob"],
      ["Failures", "numberOfDocumentsFailed"],
      ["Per-file", "APPLICATION_LOGS"],
      ["Urgent doc", "IngestKnowledgeBaseDocuments"],
      ["Orchestrate", "Scheduler + Step Functions"]
    ],
    "links": [
      {"to": "rag", "kind": "needs", "why": "What the refreshed index feeds."},
      {"to": "genai-observability", "kind": "next", "why": "Watching the assistant after each refresh."},
      {"to": "drift-detection", "kind": "vs", "why": "Keeping ML models fresh instead of documents."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-direct-ingestion.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-bases-logging.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-eventbridge.html",
      "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_IngestionJobStatistics.html",
      "https://docs.aws.amazon.com/general/latest/gr/bedrock.html",
      "https://docs.aws.amazon.com/step-functions/latest/dg/supported-services-awssdk.html"
    ]
  }
]);
