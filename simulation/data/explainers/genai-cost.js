addExplainers([
  {
    "id": "genai-cost",
    "domain": 4,
    "skills": ["4.2.7", "4.2.9", "4.2.10"],
    "title": "What a GenAI request costs",
    "subtitle": "Tokens in, tokens out, agent loops, embeddings and vectors, and the levers that shrink the bill.",
    "minutes": 18,
    "sprite": "deploy",
    "intro": [
      "The bike-parts shop's support assistant works, and the first monthly bill arrives. Nobody can say which part of it comes from the long system prompt, the retrieved chunks, the agent's tool loops or the vector store.",
      "On demand, Amazon Bedrock charges text models by the tokens you send and the tokens you get back. Everything else follows from that: how long the prompt is, how many model calls one answer takes, which model answers, and which pricing option serves the call.",
      "This essay takes one request apart, then pulls each lever in turn. Prices in the pictures are relative units, made up for teaching: real prices depend on the model and the Region."
    ],
    "sections": [
      {
        "heading": "1. Where the money goes",
        "widget": "cost-lab",
        "steps": [
          {
            "title": "Take one request apart",
            "text": "One support answer sends a 1,500-token system prompt, 800 tokens of conversation history, four retrieved chunks and a 30-token question, and gets back 250 tokens. Output tokens usually cost several times more than input tokens, yet here the input still dominates because there is so much of it. The question itself is almost free.",
            "state": {"view": "bill", "model": "large"}
          },
          {
            "title": "A smaller model",
            "text": "The same request on a smaller model of the same family costs a tenth. Whether it is good enough is a quality question, so measure it with an evaluation job before you switch. Model choice is usually the biggest single lever.",
            "state": {"view": "bill", "model": "small"}
          },
          {
            "title": "Agents multiply calls",
            "text": "An agent that plans, calls the order tool, reads the result and answers makes several model calls per answer. Each call resends the instructions and every earlier tool result, so input tokens grow step by step. Count tokens per answer, not per call, and cap the number of steps.",
            "state": {"view": "agent", "steps": 4}
          }
        ]
      },
      {
        "heading": "2. Levers that cut the bill",
        "widget": "cost-lab",
        "steps": [
          {
            "title": "Cache the static prefix",
            "text": "The 1,500-token system prompt is the same in every request. With prompt caching, a cache checkpoint marks the end of that prefix. Later requests read it from the cache at a reduced rate and with lower latency. Put static content first and the question last, or the prefix will not match. `CacheReadInputTokenCount` in CloudWatch shows whether the cache is hit.",
            "state": {"view": "levers", "cache": true, "fewer": false, "route": 0}
          },
          {
            "title": "Send fewer chunks, route easy questions",
            "text": "A reranker lets one strong chunk replace four weak ones, which cuts input tokens. Intelligent prompt routing sends each request to the model in a family that is predicted to answer well enough, so simple questions go to the small model. You choose a fallback model and the quality difference that justifies switching. Combine the levers and watch the saving add up.",
            "state": {"view": "levers", "cache": true, "fewer": true, "route": 50}
          },
          {
            "title": "Match the pricing option to the workload",
            "text": "Service tiers are set per request with `service_tier`: Priority for the fastest answers at a premium, Standard by default, and Flex at a discount for work that can wait. Batch inference processes large sets of prompts from S3 with no one waiting. Provisioned Throughput buys model units by the hour for steady, heavy traffic. Pick each workload in turn.",
            "state": {"view": "tiers", "load": "chat"}
          },
          {
            "title": "The nightly summaries",
            "text": "Two million warranty files are summarized every night. No user waits, the inputs already sit in S3, and the results go back to S3: that is a batch inference job, not a loop of on-demand calls. Note that batch inference does not run on provisioned models.",
            "state": {"view": "tiers", "load": "bulk"}
          }
        ]
      },
      {
        "heading": "3. Embeddings, vectors and who pays",
        "widget": "cost-lab",
        "steps": [
          {
            "title": "Embedding and storage costs",
            "text": "Every chunk is embedded once when the knowledge base syncs, and again if you change embedding models, because old and new vectors cannot be mixed. Storage grows with chunks times dimensions. Titan Text Embeddings V2 can output 1,024, 512 or 256 dimensions, so smaller vectors cut storage. Try 256 dimensions. For large sets that are rarely queried, Amazon S3 Vectors is the pay-per-use option.",
            "state": {"view": "vectors", "docs": 1, "dims": 1024}
          },
          {
            "title": "Split the bill by team",
            "text": "Support, marketing and search all call the same model. Give each team its own application inference profile, tag it, activate the tag as a cost allocation tag, and invoke the model through the profile. AWS cost tools can then group the bill by team. The profile can also be based on a cross-Region profile, which adds no routing charge.",
            "state": {"view": "tags", "team": "SUPPORT"}
          }
        ]
      }
    ],
    "workflow": {
      "title": "Where a GenAI bill comes from, and the lever for each part",
      "nodes": [
        {"id": "prompt", "label": "Prompt tokens", "sub": "system, history, chunks", "section": 1},
        {"id": "loops", "label": "Model calls per answer", "sub": "agent steps", "section": 1},
        {"id": "model", "label": "Model choice", "sub": "large or small", "section": 1},
        {"id": "cache", "label": "Prompt caching", "sub": "static prefix", "section": 2},
        {"id": "route", "label": "Routing and reranking", "sub": "fewer, cheaper tokens", "section": 2},
        {"id": "tier", "label": "Pricing option", "sub": "tiers, batch, provisioned", "section": 2},
        {"id": "vectors", "label": "Embeddings and vectors", "sub": "sync and storage", "section": 3},
        {"id": "tags", "label": "Cost per team", "sub": "inference profiles and tags", "section": 3}
      ]
    },
    "services": [
      {"id": "prompt-caching", "role": "Reuses the static system prompt across requests at a reduced input rate."},
      {"id": "intelligent-prompt-routing", "role": "Sends simple questions to the smaller model of the family."},
      {"id": "reranking", "role": "Lets fewer, better chunks reach the model, which cuts input tokens."},
      {"id": "bedrock-service-tiers", "role": "Priority, Standard, Flex or Reserved per request, to trade speed for price."},
      {"id": "bedrock-batch-inference", "role": "Runs the nightly summaries from S3 to S3 with no one waiting."},
      {"id": "provisioned-throughput", "role": "Model units by the hour for steady, heavy traffic."},
      {"id": "model-distillation", "role": "Trains a cheaper student model on the large model's answers."},
      {"id": "application-inference-profiles", "role": "One tagged profile per team, so the bill splits by team."},
      {"id": "cross-region-inference", "role": "Spreads bursts across Regions with no extra routing charge."},
      {"id": "embeddings", "role": "Titan Text Embeddings V2 with 1,024, 512 or 256 dimensions."},
      {"id": "s3-vectors", "role": "Pay-per-use vector storage for large sets that are rarely queried."},
      {"id": "bedrock-cloudwatch-metrics", "role": "Token, cache and image counts that turn into the bill."}
    ],
    "links": [
      {"to": "genai-observability", "kind": "needs", "why": "The token and cache metrics come from there."},
      {"to": "inference-options", "kind": "needs", "why": "Real-time, batch and provisioned options, seen from the deployment side."},
      {"to": "rag", "kind": "needs", "why": "The chunks, reranker and vector store being priced here."},
      {"to": "fm-customization", "kind": "next", "why": "Distill a cheaper model when routing is not enough."},
      {"to": "agents-tools", "kind": "next", "why": "Design agent loops with fewer model calls."}
    ],
    "metrics": [
      {"name": "`InputTokenCount`, `OutputTokenCount`", "measures": "Tokens sent and received per model call.", "where": "CloudWatch `AWS/Bedrock`", "watch": "Input per request rising: prompts, history or chunks are growing."},
      {"name": "`CacheReadInputTokenCount`, `CacheWriteInputTokenCount`", "measures": "Input tokens read from and written to the prompt cache.", "where": "CloudWatch `AWS/Bedrock`", "watch": "Many writes and few reads: the prefix changes between requests."},
      {"name": "Model calls per answer", "measures": "How many model calls one agent answer takes.", "where": "Traces (AgentCore observability)", "watch": "A rising count: the agent loops more, so cap its steps."},
      {"name": "`EstimatedTPMQuotaUsage`", "measures": "Estimated share of the tokens-per-minute quota.", "where": "CloudWatch `AWS/Bedrock`", "watch": "Near the limit with steady traffic: consider Provisioned Throughput or the Reserved tier."},
      {"name": "`OutputImageCount`", "measures": "Images returned by image models.", "where": "CloudWatch `AWS/Bedrock`", "watch": "Image volume per model and size, the basis for image cost."},
      {"name": "Embedding tokens at sync", "measures": "Tokens embedded when the knowledge base syncs.", "where": "Ingestion job statistics and the bill", "watch": "Full re-embeds after every sync: only changed files should be processed."},
      {"name": "Cost by cost allocation tag", "measures": "Model spend grouped by tagged inference profile.", "where": "AWS cost tools", "watch": "An untagged share growing: callers bypass their profiles."}
    ],
    "examLens": [
      "Cut cost when every request repeats a long system prompt or document: prompt caching, with static content first.",
      "Cut cost when traffic mixes easy and hard questions within one model family: intelligent prompt routing, with a smaller fallback model.",
      "Large offline jobs with inputs and outputs in S3, nobody waiting: batch inference. Batch inference does not support provisioned models.",
      "Steady, high-volume traffic that on-demand quotas throttle: Provisioned Throughput (model units, hourly, cheaper with 1- or 6-month terms).",
      "Fastest responses without a reservation: the Priority tier. Work that can wait, at a discount: the Flex tier. No `service_tier`: Standard.",
      "Chargeback per team or application on a shared model: application inference profiles with cost allocation tags.",
      "Cross-Region inference raises throughput with no extra routing cost; you pay the price of the Region you call from.",
      "Lower vector storage: fewer embedding dimensions (Titan Text Embeddings V2 supports 1,024, 512 or 256), or S3 Vectors for rarely queried sets.",
      "A large model is accurate but too expensive per request on a narrow task: Model Distillation into a smaller student model.",
      "Agent cost grows with each step because every call resends earlier context: count tokens per answer and limit steps."
    ],
    "library": ["prompt-caching", "intelligent-prompt-routing", "bedrock-service-tiers", "bedrock-batch-inference", "provisioned-throughput", "application-inference-profiles", "cross-region-inference", "model-distillation", "embeddings", "s3-vectors"],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html",
      "https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html"
    ]
  }
]);
