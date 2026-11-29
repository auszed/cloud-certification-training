addProjects([
  {
    "id": "support-assistant",
    "tag": "GENAI 01",
    "track": "GENAI",
    "domain": 3,
    "skills": ["2.1.5", "3.2.7", "4.3.6", "4.3.9"],
    "area": "Generative AI",
    "title": "Support assistant that cites the policy",
    "subtitle": "A private RAG assistant for the bike-parts shop: Amazon Bedrock Knowledge Bases behind API Gateway and Lambda, with Guardrails and PrivateLink.",
    "level": "Intermediate",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Managed RAG"},
      {"label": "Scaling", "value": "Serverless"},
      {"label": "You pay for", "value": "Tokens + vectors"},
      {"label": "You manage", "value": "Docs & prompts"}
    ],
    "zones": [
      {"id": "vpc", "label": "VPC-SUPPORT", "from": [4, 0.4], "to": [11, 6.6], "tone": "accent", "labelAt": 0.3},
      {"id": "subnet", "label": "PRIVATE SUBNET", "from": [4.7, 1.1], "to": [10.4, 5.9], "tone": "d1", "labelAt": 0.75},
      {"id": "bedrock", "label": "AMAZON BEDROCK", "from": [12, 0.8], "to": [18.4, 10.3], "tone": "d3", "labelAt": 0.5}
    ],
    "nodes": [
      {"id": "users", "label": "Shoppers", "sub": "support chat", "shape": "users", "tone": "d4", "at": [0, 3], "info": "Shoppers type into the chat on the shop's website. Each question goes to the API over HTTPS with the conversation's `sessionId`, so follow-ups keep their context."},
      {"id": "apigw", "label": "API Gateway", "sub": "POST /ask", "shape": "slab", "tone": "bad", "at": [2.5, 3], "service": "api-gateway", "here": "Receives the shopper's `POST /ask` over HTTPS and invokes ask-handler. By default it waits up to 29 seconds for the answer, and it can throttle bursts before they reach Bedrock."},
      {"id": "lambda", "label": "Lambda", "sub": "ask-handler", "shape": "cube", "tone": "d2", "at": [6, 2], "service": "lambda",
        "here": "`ask-handler` is the glue between the website and Bedrock. It holds no AI itself: it takes the shopper's question, asks the knowledge base for a cited answer and hands it back. It runs only while a question is being answered, so you pay per question, not per hour.",
        "steps": [
          "API Gateway invokes it with the JSON body: `question`, plus `sessionId` from the second message on",
          "It calls `retrieve_and_generate` with the knowledge base ID, model ARN and guardrail from its environment variables",
          "The call leaves through the VPC endpoint, so it never touches the internet",
          "Bedrock embeds, retrieves, checks and writes the answer; Lambda waits, usually a few seconds",
          "It returns `answer`, `sources` (the cited files) and `sessionId` to API Gateway, and its logs go to CloudWatch"
        ],
        "code": {"title": "the whole ask-handler", "src": "import json, os\nimport boto3\n\nkb = boto3.client(\"bedrock-agent-runtime\")  # goes through the VPC endpoint\n\ndef handler(event, context):\n    body = json.loads(event[\"body\"])\n    args = {\n        \"input\": {\"text\": body[\"question\"]},\n        \"retrieveAndGenerateConfiguration\": {\n            \"type\": \"KNOWLEDGE_BASE\",\n            \"knowledgeBaseConfiguration\": {\n                \"knowledgeBaseId\": os.environ[\"KB_ID\"],\n                \"modelArn\": os.environ[\"MODEL_ARN\"],\n                \"generationConfiguration\": {\n                    \"guardrailConfiguration\": {\n                        \"guardrailId\": os.environ[\"GUARDRAIL_ID\"],\n                        \"guardrailVersion\": \"1\",\n                    }\n                },\n            },\n        },\n    }\n    if body.get(\"sessionId\"):  # a follow-up keeps its context\n        args[\"sessionId\"] = body[\"sessionId\"]\n\n    resp = kb.retrieve_and_generate(**args)\n    sources = sorted({\n        ref[\"location\"][\"s3Location\"][\"uri\"]\n        for c in resp[\"citations\"]\n        for ref in c[\"retrievedReferences\"]\n    })\n    return {\"statusCode\": 200, \"body\": json.dumps({\n        \"answer\": resp[\"output\"][\"text\"],\n        \"sources\": sources,\n        \"sessionId\": resp[\"sessionId\"],\n    })}"},
        "fit": [
          "Each question is one short request and answer, well inside the 29 s API Gateway waits",
          "Chats come in bursts: Lambda scales per request and costs nothing at night",
          "A few lines of glue code need no server to patch or scale"
        ],
        "instead": [
          "The assistant must act, such as checking an order or starting a refund: run an agent in Amazon Bedrock AgentCore",
          "Busy all day at a steady rate: a container on Amazon ECS or AWS Fargate can cost less than paying per request",
          "Work that runs for minutes, such as summarising a whole manual: an asynchronous job, not a request that a shopper waits on"
        ]},
      {"id": "role", "label": "Execution role", "sub": "only what it calls", "shape": "shield", "tone": "muted", "at": [6, 4.6], "icon": "iam", "info": "The Lambda execution role holds the function's permissions: `bedrock:RetrieveAndGenerate` and writing its own logs. That action has no resource type, so it is granted on `*`; `bedrock:Retrieve` can be scoped to the knowledge base ARN. The knowledge base has its own service role that reads only the docs prefix."},
      {"id": "vpce", "label": "VPC endpoint", "sub": "bedrock-agent-runtime", "shape": "slab", "tone": "accent", "at": [9.6, 4.6], "service": "vpc-interface-endpoints", "here": "An interface endpoint for `bedrock-agent-runtime` in the private subnet. With private DNS on, Lambda's `RetrieveAndGenerate` call goes to the endpoint and stays on the AWS network, with no NAT or internet gateway."},
      {"id": "kb", "label": "Knowledge base", "sub": "RetrieveAndGenerate", "shape": "cube", "tone": "d3", "at": [13.5, 3], "service": "bedrock-knowledge-bases", "here": "Takes the question and `sessionId`, embeds the question, finds the closest chunks in S3 Vectors, gives them with the question to the foundation model, and returns the answer with citations."},
      {"id": "guard", "label": "Guardrail", "sub": "PII + grounding", "shape": "shield", "tone": "bad", "at": [16.5, 2.2], "service": "bedrock-guardrails", "here": "Applied to every `RetrieveAndGenerate` call. It masks PII such as phone numbers in the question and the answer, and its contextual grounding check blocks answers the passages do not support."},
      {"id": "fm", "label": "Foundation model", "sub": "writes the answer", "shape": "globe", "tone": "accent", "at": [17, 5.8], "icon": "bedrock",
        "info": "The writer. It never searches anything: the knowledge base hands it the question plus the best-matching chunks, and it writes a short answer from those chunks only. Which model writes is just the `modelArn` in Lambda's call, so you can switch models without touching the documents. You pay per input and output token; the knowledge base does not train or change the model.",
        "steps": [
          "The knowledge base builds the prompt: its instructions, the top retrieved chunks (`$search_results$`) and the question",
          "The guardrail checks the question before the model sees it",
          "The model writes the answer from those chunks; temperature 0 keeps it factual and repeatable",
          "The guardrail checks the answer: it masks phone numbers and blocks claims the chunks do not support",
          "The knowledge base links each part of the answer to its source chunk (the citations) and returns it to Lambda"
        ],
        "options": {"title": "Models you can choose", "items": [
          ["Amazon Nova (Micro, Lite, Pro)", "Amazon's own text models: low cost and fast. Lite is a sensible start for short policy answers."],
          ["Anthropic Claude (Haiku, Sonnet, Opus)", "Strongest at reasoning and following detailed instructions; Haiku is the fast, low-cost one."],
          ["Meta Llama, Mistral AI and others", "Open-weight models. Each model card in the Bedrock docs says whether it works with knowledge bases."],
          ["Inference profile", "Pass a profile ARN instead of a model ARN to spread requests across Regions (cross-Region inference)."],
          ["Custom or SageMaker AI model", "Your own fine-tuned model also works; you must supply the knowledge base prompt templates yourself."]
        ]},
        "code": {"title": "where the model is chosen", "src": "# Part of Lambda's retrieve_and_generate call\n\"knowledgeBaseConfiguration\": {\n    \"knowledgeBaseId\": KB_ID,\n    # The model is only an ARN: change it to switch models\n    \"modelArn\": \"arn:aws:bedrock:us-east-1::foundation-model/amazon.nova-lite-v1:0\",\n    \"generationConfiguration\": {\n        \"inferenceConfig\": {\n            \"textInferenceConfig\": {\"temperature\": 0, \"maxTokens\": 400}\n        },\n        \"promptTemplate\": {\n            \"textPromptTemplate\": (\n                \"Answer the shopper only from these search results. \"\n                \"If they do not contain the answer, say so.\\n\"\n                \"$search_results$\"\n            )\n        },\n    },\n},"},
        "fit": [
          "Shoppers want a short answer in plain words, not three pasted policy pages",
          "On-demand pricing per token: no model server to host or scale"
        ],
        "instead": [
          "You only need the matching passages: call `Retrieve` and skip the model, which is cheaper",
          "The few facts you need fit in a prompt: call the model directly with `Converse`, no knowledge base",
          "You need a tone or format a prompt cannot get: fine-tune a model, then use it here as a custom model"
        ]},
      {"id": "embed", "label": "Embedding model", "sub": "Titan Text Embeddings V2", "shape": "globe", "tone": "d3", "at": [17.5, 9.2], "icon": "bedrock", "service": "embeddings",
        "here": "Turns a piece of text into a list of 1,024 numbers (a vector), so texts with similar meaning get similar numbers. It is used twice: on every chunk of the documents when they sync, and on every shopper question. That is how \"Can I send back a chain?\" finds the chunk titled \"Returns\" though no word matches.",
        "steps": [
          "During a sync, the knowledge base splits each document into chunks of about 300 tokens (the default)",
          "Each chunk goes to the embedding model; its vector and text are stored in the S3 Vectors index",
          "At question time, the question goes to the same model and comes back as a vector",
          "S3 Vectors returns the chunks whose vectors are closest to the question's vector",
          "The model is fixed when the knowledge base is created: changing it means embedding every document again"
        ],
        "options": {"title": "Embedding models you can choose", "items": [
          ["Amazon Titan Text Embeddings V2", "This project. Text, 256, 512 or 1,024 dimensions: smaller vectors cost less to store but match less precisely."],
          ["Cohere Embed English / Multilingual", "1,024 dimensions; Multilingual when documents and questions come in many languages."],
          ["Amazon Nova Multimodal Embeddings", "Text, images, video and audio in one vector space, for documents full of pictures."]
        ]},
        "code": {"title": "what happens to each chunk and question", "src": "import json\nimport boto3\n\nruntime = boto3.client(\"bedrock-runtime\")\n\nresp = runtime.invoke_model(\n    modelId=\"amazon.titan-embed-text-v2:0\",\n    body=json.dumps({\n        \"inputText\": \"Can I return a used chain?\",\n        \"dimensions\": 1024,  # must match the S3 Vectors index\n        \"normalize\": True,\n    }),\n)\nvector = json.loads(resp[\"body\"].read())[\"embedding\"]\nprint(len(vector))  # 1024 numbers\n\n# The knowledge base makes this call for you"},
        "fit": [
          "Shoppers rarely use the manual's exact words: search by meaning still finds the right policy",
          "The knowledge base calls it during sync and at question time: no code of your own"
        ],
        "instead": [
          "Lookups by exact order number or part number: keyword search or a database query",
          "Documents that are mostly photos or diagrams: a multimodal embedding model"
        ]},
      {"id": "vectors", "label": "S3 Vectors", "sub": "policy-index", "shape": "cylinder", "tone": "d3", "at": [13.5, 6], "service": "s3-vectors", "here": "The `policy-index` holds one vector per chunk, with the chunk's text and source. The knowledge base writes to it during ingestion and searches it for every question."},
      {"id": "docs", "label": "Docs bucket", "sub": "manuals, policies", "shape": "stack", "tone": "muted", "at": [22, 10.4], "service": "kb-sync", "icon": "s3-bucket", "here": "The knowledge base's data source: the shop's manuals and return, warranty and fit policies. After a policy changes, a sync processes only the added, modified or deleted files."},
      {"id": "cw", "label": "CloudWatch", "sub": "logs + AWS/Bedrock", "shape": "disc", "tone": "d1", "at": [3, 9], "service": "bedrock-cloudwatch-metrics", "here": "Keeps ask-handler's logs and the `AWS/Bedrock` runtime metrics such as Invocations and InvocationLatency. Model invocation logging can also store each prompt and response in CloudWatch Logs or S3."}
    ],
    "flows": [
      {"id": "ingest", "kind": "ingest", "path": ["docs", "embed", "vectors"]},
      {"id": "ask", "kind": "request", "path": ["users", "apigw", "lambda"]},
      {"id": "private", "kind": "private", "path": ["lambda", "vpce", "kb"]},
      {"id": "retrieve", "kind": "retrieval", "path": ["kb", "embed", "vectors"]},
      {"id": "generate", "kind": "private", "path": ["kb", "guard", "fm"]},
      {"id": "answer", "kind": "response", "path": ["lambda", "apigw", "users"]},
      {"id": "logs", "kind": "logs", "path": ["lambda", "cw"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "A support queue full of policy questions",
        "caption": "The bike-parts shop gets about 2,000 support chats a week, and most ask the same things: can I return this chain, does this cassette fit my hub? Agents dig through 300 pages of manuals and policies for each answer. The shop wants an assistant that answers in seconds from its own documents, shows which policy it used, never repeats a customer's phone number, and keeps all traffic off the public internet.",
        "show": ["users", "docs"],
        "focus": ["users"],
        "flows": [],
        "callout": {"node": "users", "side": "right", "title": "Requirements", "lines": ["Answers come from the shop's own documents", "Every answer cites its source", "Personal data is masked", "No public internet path to the model"]}
      },
      {
        "kind": "what",
        "title": "Retrieve, then generate",
        "caption": "Retrieval-augmented generation (RAG) answers from documents the model never saw in training. At question time, an Amazon Bedrock knowledge base finds the passages closest in meaning to the question and gives them to a foundation model together with the question. The model writes the answer from those passages, and the response cites them. When a policy changes, you sync the document; nothing is retrained.",
        "show": ["users", "lambda", "kb", "embed", "vectors", "fm", "docs"],
        "focus": ["kb"],
        "flows": ["retrieve"],
        "callout": {"node": "kb", "side": "top", "title": "Two ways to query", "lines": ["`RetrieveAndGenerate`: retrieval and the answer in one call", "`Retrieve`: passages only; you build the prompt"]}
      },
      {
        "kind": "how",
        "title": "Ingest once, ask many times",
        "caption": "Ingestion comes first: the knowledge base reads the docs bucket, splits each document into chunks, turns each chunk into a vector with the embedding model (Amazon Titan Text Embeddings V2) and stores the vectors in an S3 Vectors index. A sync later picks up only what changed. At question time, the shopper's request goes through API Gateway to a Lambda function in a private subnet. Lambda calls the knowledge base through an interface VPC endpoint, and the knowledge base embeds the question with the same model and searches the index.",
        "show": "all",
        "focus": [],
        "flows": ["ingest", "ask", "private", "retrieve"],
        "callout": {"node": "docs", "side": "left", "title": "Ingestion", "lines": ["Parse, chunk, embed, store", "Sync again when a policy changes"]}
      },
      {
        "kind": "action",
        "title": "One question, end to end",
        "caption": "A shopper asks: \"Can I return a used chain after 20 days?\" Lambda calls `RetrieveAndGenerate` with the question. The knowledge base retrieves the return-policy chunks, the guardrail checks the request and the answer, and the model replies that chains can be returned within 30 days with the receipt, citing returns.pdf. The response carries a `sessionId`; Lambda sends it with the follow-up (\"And without a receipt?\") so the conversation keeps its context.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "private", "retrieve", "generate", "answer"],
        "callout": {"node": "lambda", "side": "top", "title": "ask-handler", "lines": ["In: question + `sessionId`", "Out: answer + citations", "API Gateway waits up to 29 s by default"]}
      },
      {
        "kind": "features",
        "title": "What keeps it safe and grounded",
        "caption": "Three controls make it safe to put in front of customers. The guardrail masks personal data such as phone numbers, and its contextual grounding check blocks answers the retrieved passages do not support. The interface VPC endpoint keeps Lambda's calls to Bedrock on the AWS network with no NAT or internet gateway, and an endpoint policy can limit what passes through it. The execution role grants only the Bedrock actions the function calls, and the knowledge base's own service role reads only the docs prefix it needs.",
        "show": "all",
        "focus": ["guard", "vpce", "role"],
        "flows": ["generate", "private"],
        "notes": {"vpce":"Private path: Lambda reaches Bedrock without NAT or an internet gateway, and an endpoint policy can limit the actions that pass through.","role":"Least privilege: ask-handler may call only the Bedrock actions it uses and write its own logs. The knowledge base's service role reads only the docs prefix."},
        "callout": {"node": "guard", "side": "top", "title": "Guardrail", "lines": ["Masks PII in requests and answers", "Grounding check against the passages", "Denied topics, such as legal advice"]}
      },
      {
        "kind": "when",
        "title": "When RAG is the right tool",
        "caption": "Choose RAG when the answer lives in documents that change and must be cited. If the facts fit in the prompt, a prompt is enough. If you need a style or a skill rather than new facts, consider fine-tuning. If the assistant must act, such as checking an order or starting a refund, it needs an agent with tools, and the knowledge base can be one of those tools.",
        "show": "all",
        "focus": ["kb"],
        "flows": [],
        "cards": [
          {"title": "Prompt only", "text": "A few facts that rarely change fit in the system prompt. Cheapest, but it cannot cite a document library."},
          {"title": "RAG (this project)", "text": "Answers from your own changing documents, with citations. Update by syncing documents."},
          {"title": "Fine-tuning", "text": "Teaches a tone, format or task. Facts baked into a model go stale, and changing them means training again."},
          {"title": "Agent with tools", "text": "Takes actions such as looking up an order. Amazon Bedrock AgentCore hosts it; the knowledge base becomes one tool."}
        ]
      },
      {
        "kind": "recap",
        "title": "The support assistant in one picture",
        "caption": "Shoppers call API Gateway, which invokes Lambda in a private subnet. Lambda reaches the knowledge base through an interface VPC endpoint. The knowledge base embeds the question, retrieves the closest chunks from S3 Vectors, the guardrail screens the request and answer, and the foundation model writes a cited reply that travels back the same way. CloudWatch keeps Lambda's logs and the `AWS/Bedrock` runtime metrics; model invocation logging can add every prompt and response.",
        "show": "all",
        "focus": [],
        "flows": ["ingest", "ask", "private", "retrieve", "generate", "answer", "logs"]
      }
    ],
    "cheat": [
      ["What", "RAG assistant that answers from your docs"],
      ["Model", "managed: Bedrock KB + serverless API"],
      ["Use for", "policy, manual and FAQ answers with citations"],
      ["Avoid", "facts that fit a prompt; actions (agent)"],
      ["AI models", "Titan Text Embeddings V2 + a text model"],
      ["Pairs", "Guardrails, PrivateLink, S3 Vectors"],
      ["Price", "tokens, embeddings, vectors, requests"]
    ],
    "links": [
      {"to": "rag", "kind": "needs", "why": "Chunking, retrieval and evaluation step by step."},
      {"to": "embeddings", "kind": "needs", "why": "How passages become vectors and how the store is chosen."},
      {"to": "guardrails-action", "kind": "next", "why": "Each guardrail policy and what it catches."},
      {"to": "least-privilege", "kind": "next", "why": "Execution roles, endpoint policies and private networking."},
      {"to": "genai-observability", "kind": "next", "why": "The metrics and logs to watch once it is live."},
      {"to": "genai-cost", "kind": "next", "why": "What each question costs and how to cut it."},
      {"to": "fm-customization", "kind": "vs", "why": "When fine-tuning fits better than RAG."},
      {"to": "agents-tools", "kind": "vs", "why": "When the assistant must act, not only answer."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-supported.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html",
      "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_GenerationConfiguration.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-permissions.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
      "https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html",
      "https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html"
    ]
  }
]);
