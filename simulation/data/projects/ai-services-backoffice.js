addProjects([
  {
    "id": "ai-services-backoffice",
    "tag": "ML 26",
    "track": "ML",
    "domain": 2,
    "skills": ["2.1.8", "1.3.2", "2.1.4"],
    "area": "AI services",
    "title": "AI services for the back office",
    "subtitle": "Automate three manual back-office jobs without training a model from scratch: Textract reads supplier invoices, Rekognition Custom Labels spots damaged returned parts from a few hundred labelled photos, and Transcribe Call Analytics with Comprehend sorts support calls.",
    "level": "Foundational",
    "minutes": 11,
    "chips": [
      {"label": "Service model", "value": "Pre-trained AI services"},
      {"label": "Scaling", "value": "Per request"},
      {"label": "You pay for", "value": "Pages, images, minutes"},
      {"label": "You manage", "value": "Labels, thresholds, flow"}
    ],
    "zones": [
      {"id": "ai", "label": "AI SERVICES", "from": [5.8, -6.2], "to": [8.2, 5.2], "tone": "d3", "labelAt": 0.1}
    ],
    "nodes": [
      {"id": "office", "label": "Back office", "sub": "5 people", "shape": "users", "tone": "d4", "at": [0, 0],
        "info": "Five people spend most of their week on three manual tasks: typing 2,400 supplier invoices a month into the ERP, inspecting photos of returned parts to approve refunds, and listening to support calls to find recurring problems.",
        "steps": [
          "Invoices: about 6 minutes each to key in",
          "Return photos: about 900 a month, judged by eye",
          "Support calls: only 5% are ever listened to"
        ]},
      {"id": "invoices", "label": "Supplier invoices", "sub": "PDF in S3", "shape": "stack", "tone": "muted", "at": [3, -4], "icon": "s3-bucket",
        "info": "Invoices arrive by email from 140 suppliers, each with its own layout, and are saved to S3. A new object starts the extraction.",
        "steps": [
          "One to five pages per invoice",
          "S3 event starts the asynchronous expense analysis"
        ]},
      {"id": "textract", "label": "Textract", "sub": "AnalyzeExpense", "shape": "cube", "tone": "d3", "at": [7, -4], "service": "textract", "icon": "textract",
        "here": "The expense analysis API reads invoices without templates: it returns normalized summary fields such as vendor name, invoice ID and total, plus each line item, whatever words the supplier used. Fields with low confidence go to a review queue in the ERP.",
        "steps": [
          "`StartExpenseAnalysis` for multipage PDFs; `AnalyzeExpense` for single pages",
          "Summary fields: `VENDOR_NAME`, `INVOICE_RECEIPT_ID`, `TOTAL`, `SUBTOTAL`",
          "Line items with `PRICE` and quantities, matched to purchase orders",
          "Confidence below 90% on a total: a person checks it in the ERP"
        ],
        "code": {"title": "read the totals of an invoice", "src": "import boto3\n\ntx = boto3.client(\"textract\")\nresp = tx.analyze_expense(Document={\"S3Object\": {\n    \"Bucket\": \"shop-invoices\", \"Name\": \"2026/11/inv-ac-cycles-8812.pdf\"}})\n\nfor field in resp[\"ExpenseDocuments\"][0][\"SummaryFields\"]:\n    kind = field[\"Type\"][\"Text\"]\n    if kind in (\"VENDOR_NAME\", \"INVOICE_RECEIPT_ID\", \"TOTAL\"):\n        print(kind, field[\"ValueDetection\"][\"Text\"],\n              round(field[\"ValueDetection\"][\"Confidence\"], 1))"},
        "fit": ["Many invoice layouts, no templates to maintain"],
        "instead": ["Text in photos of scenes or products: Rekognition text detection"]},
      {"id": "photos", "label": "Return photos", "sub": "S3", "shape": "stack", "tone": "muted", "at": [3, 0], "icon": "s3-bucket",
        "info": "Customers returning parts upload photos. For training, the team sorted 600 past photos into folders named after the label, which Rekognition Custom Labels can use as image-level labels.",
        "steps": [
          "Folders: `ok/`, `cracked_carbon/`, `bent_rotor/`, `worn_chain/`",
          "About 150 photos per label",
          "Labels taken from folder names when creating the dataset"
        ]},
      {"id": "rek", "label": "Rekognition Custom Labels", "sub": "defect classifier", "shape": "cube", "tone": "accent", "at": [7, 0], "service": "rekognition-custom-labels", "icon": "rekognition",
        "here": "Generic labels know \"bicycle\" but not \"cracked carbon\". Custom Labels trains a model on the shop's own few hundred labelled photos in a few hours, with no ML code. The model runs only during working hours, because it is billed per running hour and inference unit.",
        "steps": [
          "Labels from folder names; image-level labels train a classifier",
          "Bounding boxes would train an object detector, if the location mattered",
          "Its own labeling tools replace SageMaker Ground Truth, which is closed to new customers",
          "Start with one inference unit at 08:00, stop at 18:00"
        ],
        "code": {"title": "classify a returned part", "src": "import boto3\n\nrek = boto3.client(\"rekognition\")\nresp = rek.detect_custom_labels(\n    ProjectVersionArn=DEFECT_MODEL_ARN,\n    Image={\"S3Object\": {\"Bucket\": \"shop-returns\", \"Name\": \"R-30417/1.jpg\"}},\n    MinConfidence=70,\n)\nprint([(l[\"Name\"], round(l[\"Confidence\"])) for l in resp[\"CustomLabels\"]])"},
        "fit": [
          "Shop-specific objects or defects, with hundreds rather than thousands of labelled images"
        ],
        "instead": [
          "Common objects and scenes: Rekognition DetectLabels, with no training",
          "Full control over architecture and training: a SageMaker AI training job"
        ]},
      {"id": "calls", "label": "Support calls", "sub": "two-channel audio", "shape": "stack", "tone": "muted", "at": [3, 4], "icon": "s3-bucket",
        "info": "The phone system records each call with the customer and the agent on separate channels and saves it to S3 after hang-up, about 3,000 calls a month.",
        "steps": [
          "Stereo recording: one channel per speaker",
          "Saved to S3 when the call ends"
        ]},
      {"id": "transcribe", "label": "Transcribe", "sub": "Call Analytics", "shape": "cube", "tone": "d3", "at": [7, 4], "service": "transcribe", "icon": "transcribe",
        "here": "Post-call analytics transcribe each recording and add sentiment per speaker, talk time, interruptions, detected issues and a generative call summary. PII such as card numbers is redacted from the transcript.",
        "steps": [
          "`StartCallAnalyticsJob` on the S3 recording",
          "Sentiment per speaker and per part of the call",
          "Categories flag calls that mention \"refund\" or miss the required disclaimer",
          "PII redaction in the transcript"
        ]},
      {"id": "comprehend", "label": "Comprehend", "sub": "custom classifier", "shape": "disc", "tone": "d1", "at": [10.5, 4], "service": "comprehend", "icon": "comprehend",
        "here": "A custom classifier, trained on 1,200 past transcripts labelled by the support lead, routes each call to the team that owns its problem: shipping, sizing, warranty or e-bike electronics.",
        "steps": [
          "Training data: transcript text and its team label",
          "Multi-class mode: one team per call",
          "Asynchronous classification job over each day's transcripts",
          "Weekly report: issues by team and sentiment trend"
        ],
        "options": {"title": "Build or use?", "items": [
          ["Pre-trained AI service", "Textract, Rekognition, Transcribe: no training at all."],
          ["Customizable AI service", "Custom Labels, Comprehend custom classification: your labels, no ML code."],
          ["Foundation model", "Bedrock for open-ended tasks such as free-form summaries or answers."],
          ["Custom SageMaker AI model", "Full control and effort, when no service fits."]
        ]}}
    ],
    "flows": [
      {"id": "inv", "kind": "ingest", "path": ["invoices", "textract"]},
      {"id": "img", "kind": "ingest", "path": ["photos", "rek"]},
      {"id": "aud", "kind": "ingest", "path": ["calls", "transcribe", "comprehend"]},
      {"id": "upload", "kind": "request", "path": ["office", "photos"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Three manual jobs",
        "caption": "The back office types supplier invoices into the ERP, judges photos of returned parts by eye, and has no idea what most support calls are about. The team has no ML engineers, wants results within weeks, and has only a few hundred examples for anything shop-specific. They ask whether they need to build models at all.",
        "show": ["office", "invoices", "photos", "calls"],
        "focus": ["office"],
        "flows": [],
        "callout": {"node": "invoices", "side": "right", "title": "Requirements", "lines": ["No ML engineers", "Weeks, not months", "Few labelled examples", "Keep people in control"]}
      },
      {
        "kind": "what",
        "title": "AWS AI services",
        "caption": "AWS AI services are pre-trained models behind an API. Textract extracts text, forms, tables and invoice fields from documents. Rekognition analyzes images, and Custom Labels adapts it to your own labels. Transcribe turns speech into text, with Call Analytics for contact centers. Comprehend analyzes text, including custom classifiers trained on your labels.",
        "show": "all",
        "focus": ["textract", "rek", "transcribe", "comprehend"],
        "flows": ["inv", "img", "aud"],
        "cards": [
          {"title": "Textract", "text": "Documents: text, forms, tables, invoices."},
          {"title": "Rekognition", "text": "Images and video; Custom Labels for your own classes."},
          {"title": "Transcribe", "text": "Speech to text; Call Analytics insights."},
          {"title": "Comprehend", "text": "Sentiment, entities, custom classification."}
        ]
      },
      {
        "kind": "how",
        "title": "One service per job",
        "caption": "Invoices land in S3 and Textract's expense analysis returns vendor, invoice ID, total and line items. Return photos go to a Rekognition Custom Labels model trained on 600 photos sorted into label folders. Call recordings go through Transcribe Call Analytics, and a Comprehend custom classifier routes each transcript to the owning team. Low-confidence results go to a person.",
        "show": "all",
        "focus": [],
        "flows": ["inv", "img", "aud", "upload"],
        "notes": {"rek": "Labels from folder names; trained in a few hours.", "comprehend": "Classifier trained on 1,200 labelled transcripts."}
      },
      {
        "kind": "action",
        "title": "The first month",
        "caption": "Textract reads 2,380 invoices; 91% post to the ERP without changes, and the rest need a quick check of one field. The defect model reaches 94% precision on a held-out set of 120 photos, so refunds for clear cases are approved automatically and borderline ones go to a person. Call Analytics shows that 18% of negative calls are about e-bike charger delays, which the warranty team had not known.",
        "show": "all",
        "focus": [],
        "flows": ["inv", "img", "aud"],
        "notes": {"textract": "91% of invoices posted without edits.", "transcribe": "18% of negative calls: e-bike charger delays."},
        "callout": {"node": "comprehend", "side": "right", "title": "Month one", "lines": ["Invoices: 91% straight through", "Defects: 94% precision", "Calls: new top issue found"]}
      },
      {
        "kind": "features",
        "title": "Labels with few examples",
        "caption": "Custom Labels can take labels from S3 folder names, so sorting photos into folders is the labelling step; image-level labels train a classifier, bounding boxes train an object detector. It needs a few hundred images, not thousands. Comprehend custom classification learns from labelled documents. SageMaker Ground Truth is no longer open to new customers, so these built-in labeling paths matter. Keep a held-out set to measure precision before automating decisions.",
        "show": "all",
        "focus": ["photos", "rek", "comprehend"],
        "flows": ["img", "aud"],
        "cards": [
          {"title": "Folder labels", "text": "Folder name = label when creating the dataset."},
          {"title": "Classification vs detection", "text": "Image labels vs bounding boxes."},
          {"title": "Few examples", "text": "Typically a few hundred images or less."},
          {"title": "Held-out test", "text": "Measure precision before automating."}
        ]
      },
      {
        "kind": "when",
        "title": "Service, foundation model or custom model",
        "caption": "Choose a pre-trained AI service when the task is a standard one, such as reading invoices or transcribing calls. Choose a customizable service when you need your own classes but have few examples and no ML team. Choose a foundation model in Bedrock for open-ended language tasks. Build a custom SageMaker AI model only when no service fits and the effort is justified.",
        "show": "all",
        "focus": ["textract", "rek", "comprehend"],
        "flows": [],
        "cards": [
          {"title": "Pre-trained", "text": "Fastest; no data or training."},
          {"title": "Customizable", "text": "Your labels, hundreds of examples, no ML code."},
          {"title": "Foundation model", "text": "Open-ended text tasks in Bedrock."},
          {"title": "Custom model", "text": "Most control, most effort and cost."}
        ]
      },
      {
        "kind": "recap",
        "title": "The back office in one picture",
        "caption": "Textract reads supplier invoices into the ERP. A Rekognition Custom Labels model, trained on 600 photos labelled by folder, sorts returned parts. Transcribe Call Analytics turns calls into transcripts with sentiment and issues, and a Comprehend custom classifier routes them to teams. No model was built from scratch, and people check the uncertain cases.",
        "show": "all",
        "focus": [],
        "flows": ["inv", "img", "aud", "upload"]
      }
    ],
    "cheat": [
      ["Invoices", "Textract AnalyzeExpense"],
      ["Forms, tables", "Textract AnalyzeDocument"],
      ["Own image classes", "Rekognition Custom Labels"],
      ["Labels cheaply", "S3 folder names"],
      ["Calls", "Transcribe Call Analytics"],
      ["Route text", "Comprehend custom classifier"],
      ["Open-ended text", "foundation model in Bedrock"]
    ],
    "links": [
      {"to": "fm-customization", "kind": "vs", "why": "When a foundation model fits better than an AI service."},
      {"to": "precision-recall", "kind": "needs", "why": "Choosing thresholds before automating decisions."},
      {"to": "guardrails-action", "kind": "next", "why": "Redacting personal data in text and transcripts."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/textract/latest/dg/invoices-receipts.html",
      "https://docs.aws.amazon.com/rekognition/latest/customlabels-dg/what-is.html",
      "https://docs.aws.amazon.com/rekognition/latest/customlabels-dg/running-model.html",
      "https://docs.aws.amazon.com/transcribe/latest/dg/call-analytics.html",
      "https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html",
      "https://docs.aws.amazon.com/comprehend/latest/dg/how-document-classification.html",
      "https://docs.aws.amazon.com/comprehend/latest/dg/how-sentiment.html"
    ]
  }
]);
