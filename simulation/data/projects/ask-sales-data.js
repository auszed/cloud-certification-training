addProjects([
  {
    "id": "ask-sales-data",
    "tag": "GENAI 08",
    "track": "GENAI",
    "domain": 2,
    "skills": ["2.1.5"],
    "area": "RAG patterns",
    "title": "Ask the sales data",
    "subtitle": "Managers want answers like \"which brake pad brands grew fastest in Bavaria last quarter?\" Exported CSVs in a vector store gave confident wrong sums. Pick the right RAG pattern: a knowledge base on a structured data store that writes SQL for Amazon Redshift, next to the document knowledge base for policies.",
    "level": "Intermediate",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Managed text-to-SQL"},
      {"label": "Scaling", "value": "Redshift Serverless RPUs"},
      {"label": "You pay for", "value": "Tokens, query compute"},
      {"label": "You manage", "value": "Descriptions, examples, access"}
    ],
    "zones": [
      {"id": "engine", "label": "QUERY ENGINE", "from": [5.8, -1.7], "to": [11.7, 0.7], "tone": "d1", "labelAt": 0.5}
    ],
    "nodes": [
      {"id": "managers", "label": "Managers", "sub": "sales + purchasing", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "Regional and purchasing managers ask about numbers: revenue by brand, region and quarter, return rates, stock turns. They wait days for an analyst's report. A first chatbot over CSV exports in a vector store answered fluently and got the sums wrong.",
        "steps": [
          "Questions about totals, rankings, trends and comparisons",
          "Also policy questions: return windows, dealer discounts",
          "Answers must be exact and show where they came from"
        ]},
      {"id": "app", "label": "Sales assistant", "sub": "routes the question", "shape": "cube", "tone": "d3", "at": [3.5, 3], "service": "lambda", "icon": "lambda",
        "info": "The assistant routes each question by its nature: numbers go to the structured knowledge base, policy questions to the document knowledge base. A small classifier prompt makes the choice.",
        "steps": [
          "\"How many / how much / which grew\": structured KB",
          "\"What is our policy on\": document KB",
          "Shows the generated SQL on request"
        ],
        "code": {"title": "show the SQL before running it", "src": "import boto3\n\nrt = boto3.client(\"bedrock-agent-runtime\")\nsql = rt.generate_query(\n    queryGenerationInput={\"type\": \"TEXT\",\n        \"text\": \"Top 5 brake pad brands by revenue growth in Bavaria, Q3 vs Q3 last year\"},\n    transformationConfiguration={\"mode\": \"TEXT_TO_SQL\",\n        \"textToSqlConfiguration\": {\"type\": \"KNOWLEDGE_BASE\",\n            \"knowledgeBaseConfiguration\": {\"knowledgeBaseArn\": SALES_KB_ARN}}},\n)[\"queries\"][0]"}},
      {"id": "kb", "label": "Structured KB", "sub": "text-to-SQL", "shape": "cube", "tone": "accent", "at": [7, 3], "service": "kb-structured-data", "icon": "bedrock",
        "here": "A knowledge base connected to a structured data store turns the question into SQL using the schema it learned at sync time, runs it through Redshift and answers from the returned rows. Numbers come from the database, not from the model's guess.",
        "steps": [
          "Retrieve returns the query results; RetrieveAndGenerate writes an answer",
          "GenerateQuery returns only the SQL; questions must be in English",
          "Sync after every schema change to refresh the metadata",
          "Uses cross-Region inference within the geography"
        ],
        "code": {"title": "ask and answer", "src": "resp = rt.retrieve_and_generate(\n    input={\"text\": question},\n    retrieveAndGenerateConfiguration={\n        \"type\": \"KNOWLEDGE_BASE\",\n        \"knowledgeBaseConfiguration\": {\n            \"knowledgeBaseId\": SALES_KB_ID,\n            \"modelArn\": ANSWER_MODEL_ARN}},\n)\nprint(resp[\"output\"][\"text\"])"},
        "fit": ["Answers that need exact counts, sums, filters and joins over tables"],
        "instead": ["Answers in documents: a vector knowledge base", "Questions about connections between entities: GraphRAG"]},
      {"id": "config", "label": "Query generation context", "sub": "descriptions + examples", "shape": "slab", "tone": "d2", "at": [3.5, -0.5], "icon": "bedrock",
        "info": "Column names like `nr_eur` or `rg_cd` mean nothing to a model. The team adds table and column descriptions, limits SQL generation to the sales mart, and gives curated example questions with their correct SQL, such as how the fiscal quarter is defined.",
        "steps": [
          "Descriptions: \"net_revenue_eur excludes VAT and returns\"",
          "Inclusions: only the 6 sales-mart tables",
          "Curated queries: 25 question-and-SQL pairs",
          "Inclusions improve accuracy but aren't a security control"
        ]},
      {"id": "redshift", "label": "Redshift Serverless", "sub": "sales mart", "shape": "disc", "tone": "d1", "at": [7, -0.5], "icon": "redshift",
        "info": "Redshift is the query engine. The knowledge base connects to a Serverless workgroup with an IAM role mapped to a read-only database user, so the generated SQL can read the sales mart and nothing else. A timeout stops runaway queries.",
        "steps": [
          "Auth: IAM role, database user, or Secrets Manager secret",
          "Read-only grants on the sales schema only",
          "`executionTimeoutSeconds` up to 200",
          "Can also query tables in the default AWS Glue Data Catalog"
        ]},
      {"id": "catalog", "label": "Glue Data Catalog", "sub": "returns in S3", "shape": "disc", "tone": "d1", "at": [10.5, -0.5], "icon": "glue-data-catalog",
        "info": "Return records live as Parquet in S3 with tables in the Glue Data Catalog. Through Redshift, the knowledge base can join them with sales, so return rates need no data copy.",
        "steps": [
          "Returns by order and reason, partitioned by month",
          "Joined with sales for return rate per brand"
        ]},
      {"id": "docs", "label": "Document KB", "sub": "policies, contracts", "shape": "cube", "tone": "d3", "at": [10.5, 3], "service": "bedrock-knowledge-bases", "icon": "bedrock",
        "info": "Policy questions still go to the existing vector knowledge base over policy documents and dealer contracts. Each pattern handles the data it suits.",
        "steps": [
          "Chunks, embeddings and citations",
          "Return windows, discounts, warranty terms"
        ]}
    ],
    "flows": [
      {"id": "ask", "kind": "request", "path": ["managers", "app", "kb"]},
      {"id": "sql", "kind": "retrieval", "path": ["kb", "redshift", "catalog"]},
      {"id": "context", "kind": "ingest", "path": ["config", "kb"]},
      {"id": "policy", "kind": "retrieval", "path": ["app", "docs"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Fluent and wrong",
        "caption": "A first assistant embedded CSV exports of sales tables into a vector store. Asked for last quarter's top brake pad brands in Bavaria, it retrieved a few similar-looking rows and confidently summed them: off by 38%. Similarity search can't add up a million rows. Managers need exact numbers, and they still ask policy questions too.",
        "show": ["managers", "app", "docs"],
        "focus": ["managers"],
        "flows": ["policy"],
        "callout": {"node": "managers", "side": "right", "title": "Requirements", "lines": ["Exact totals and trends", "Plain-language questions", "Show the SQL", "Read-only access"]}
      },
      {
        "kind": "what",
        "title": "RAG over structured data",
        "caption": "A knowledge base can connect to a structured data store instead of a vector store. At sync it reads the schema; at query time it writes SQL from the question, runs it through Amazon Redshift, and answers from the result rows. Redshift can query its own tables and tables in the AWS Glue Data Catalog.",
        "show": ["managers", "app", "kb", "redshift", "catalog"],
        "focus": ["kb", "redshift"],
        "flows": ["ask", "sql"],
        "cards": [
          {"title": "Text-to-SQL", "text": "Question in, SQL generated."},
          {"title": "Query engine", "text": "Redshift Serverless or provisioned."},
          {"title": "Data", "text": "Redshift tables or Glue Data Catalog."},
          {"title": "APIs", "text": "Retrieve, RetrieveAndGenerate, GenerateQuery."}
        ]
      },
      {
        "kind": "how",
        "title": "Route by question type",
        "caption": "The assistant routes number questions to the structured knowledge base and policy questions to the document knowledge base. The structured KB uses descriptions, a table inclusion list and 25 curated question-and-SQL examples to write better SQL, runs it in Redshift Serverless as a read-only user with a timeout, and joins returns from the Glue Data Catalog when needed.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "sql", "context", "policy"],
        "notes": {"config": "Descriptions, inclusions and curated examples guide the SQL.", "redshift": "Read-only user; executionTimeoutSeconds 60."}
      },
      {
        "kind": "action",
        "title": "Brake pads in Bavaria",
        "caption": "The question goes to the structured KB. It writes SQL that filters region BY, product family brake pads and two fiscal quarters, defined as in a curated example, and groups by brand. Redshift returns five rows in 2.3 seconds; the answer lists brands with growth rates and shows the SQL. On 120 test questions with analyst-checked answers, 91% were exactly right, against 22% for the CSV-in-vector-store version.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "sql"],
        "notes": {"kb": "SQL: GROUP BY brand, two fiscal quarters, region BY.", "redshift": "5 rows in 2.3 s."},
        "callout": {"node": "config", "side": "left", "title": "Exact answers", "lines": ["CSV in vectors: 22%", "Structured KB: 84%", "+ curated queries: 91%"]}
      },
      {
        "kind": "features",
        "title": "Making text-to-SQL reliable and safe",
        "caption": "Describe tables and columns in business terms, and add curated example questions for tricky definitions such as fiscal quarters. Limit generation to the tables that matter with inclusions, but enforce security in the database: a read-only user with grants on one schema. Set a query timeout. Sync whenever the schema changes. Show the generated SQL so analysts can check important answers.",
        "show": "all",
        "focus": ["config", "redshift", "kb"],
        "flows": ["context", "sql"],
        "cards": [
          {"title": "Descriptions", "text": "Business meaning of each column."},
          {"title": "Curated queries", "text": "Question and correct SQL pairs."},
          {"title": "Least privilege", "text": "Read-only DB user; not inclusions."},
          {"title": "Sync", "text": "After every schema change."}
        ]
      },
      {
        "kind": "when",
        "title": "Choosing the RAG pattern",
        "caption": "Use a vector knowledge base when answers are in documents. Use a structured knowledge base when answers need calculations over tables. Use GraphRAG with Neptune Analytics when questions connect entities across many documents. Route between them when users ask both kinds. Write fixed SQL reports instead when the same question is asked every week and must never vary.",
        "show": "all",
        "focus": ["kb", "docs"],
        "flows": [],
        "cards": [
          {"title": "Vector RAG", "text": "Documents, passages, citations."},
          {"title": "Structured RAG", "text": "Tables: sums, filters, joins."},
          {"title": "GraphRAG", "text": "Relationships between entities."},
          {"title": "Fixed reports", "text": "Same question, reviewed SQL."}
        ]
      },
      {
        "kind": "recap",
        "title": "Sales questions in one picture",
        "caption": "The sales assistant routes number questions to a structured knowledge base and policy questions to the document knowledge base. Guided by descriptions and curated examples, the structured KB writes SQL that Redshift Serverless runs read-only over the sales mart and Glue Data Catalog tables. Managers get exact answers with the SQL to prove them.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "sql", "context", "policy"]
      }
    ],
    "cheat": [
      ["Numbers in tables", "structured KB, text-to-SQL"],
      ["Query engine", "Amazon Redshift"],
      ["Data reach", "Redshift + Glue Data Catalog"],
      ["SQL only", "GenerateQuery (English)"],
      ["Better SQL", "descriptions, curated queries"],
      ["Security", "read-only DB user, timeout"],
      ["Schema changed", "sync the knowledge base"]
    ],
    "links": [
      {"to": "rag", "kind": "vs", "why": "Vector RAG over documents, the other pattern."},
      {"to": "least-privilege", "kind": "needs", "why": "Keeping generated SQL read-only."},
      {"to": "agents-tools", "kind": "next", "why": "An agent that chooses between data sources."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-structured.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-structured-create.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-generate-query.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-structured-sync-ingest.html",
      "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_QueryGenerationConfiguration.html",
      "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_TextToSqlConfiguration.html"
    ]
  }
]);
