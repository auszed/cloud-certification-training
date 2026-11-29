addQuestions([
 {
  "id": "aif-q-3.1.1-01",
  "skill": "3.1.1",
  "type": "single",
  "question": "A travel site serves customers in Japanese, Spanish and German. Which FM selection criterion matters most?",
  "options": [
   "Multilingual support",
   "The model's release year",
   "The number of model providers",
   "Image generation quality"
  ],
  "answer": [
   0
  ],
  "hint": "Languages the model handles well.",
  "explanation": "The model must perform well in every language the users speak.",
  "optionNotes": [
   "Correct: multilingual support is key.",
   "Wrong: age does not show language skill.",
   "Wrong: provider count is not a model trait.",
   "Wrong: no images are needed."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html"
  ],
  "visual": {
   "use": "model-selection",
   "map": [
    "perf",
    null,
    null,
    "modality"
   ]
  }
 },
 {
  "id": "aif-q-3.1.1-02",
  "skill": "3.1.1",
  "type": "single",
  "question": "Every request repeats the same long system prompt and reference document. Which model feature can cut cost and latency?",
  "options": [
   "Prompt caching",
   "A higher temperature",
   "A longer maximum output",
   "Image input support"
  ],
  "answer": [
   0
  ],
  "hint": "Reuse the repeated prefix.",
  "explanation": "Prompt caching reuses a repeated prompt prefix, so cached input tokens cost less and responses start sooner.",
  "optionNotes": [
   "Correct: caching reuses the repeated part.",
   "Wrong: temperature changes randomness.",
   "Wrong: longer output costs more.",
   "Wrong: images are not involved."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html"
  ],
  "visual": {
   "use": "fm-cost-levers",
   "map": [
    "cache",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.1.1-03",
  "skill": "3.1.1",
  "type": "single",
  "question": "A legal team wants to send 300-page contracts to a model in a single request. Which criterion must the model meet?",
  "options": [
   "A large enough input length (context window)",
   "Text-to-speech support for reading answers aloud",
   "The lowest price on the list",
   "Support for image output"
  ],
  "answer": [
   0
  ],
  "hint": "How much it can read at once.",
  "explanation": "The context window limits how many tokens a model can take in one request.",
  "optionNotes": [
   "Correct: the context window must fit the contract.",
   "Wrong: speech is not needed.",
   "Wrong: price alone ignores the limit.",
   "Wrong: no images are needed."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html"
  ],
  "visual": {
   "use": "model-selection",
   "map": [
    "constraints",
    null,
    "cost",
    "modality"
   ]
  }
 },
 {
  "id": "aif-q-3.1.1-04",
  "skill": "3.1.1",
  "type": "multi",
  "question": "Which TWO are valid criteria when choosing a foundation model? (Select TWO.)",
  "options": [
   "Whether the model can be customized, for example fine-tuned",
   "Model size, which affects latency and cost",
   "The color of the console",
   "The number of AWS accounts the company has",
   "The city where the developers work"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Model traits that affect the solution.",
  "explanation": "Customization options and model size are real selection criteria. The other options do not change model fit.",
  "optionNotes": [
   "Correct: customization is a criterion.",
   "Correct: size affects speed and cost.",
   "Wrong: console color is irrelevant.",
   "Wrong: account count is irrelevant.",
   "Wrong: developer location is irrelevant."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
   "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html"
  ],
  "visual": {
   "use": "model-selection",
   "map": [
    "perf",
    "complexity",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.1.2-01",
  "skill": "3.1.2",
  "type": "single",
  "question": "A bank's assistant must give consistent, factual answers to the same question. How should the team set temperature?",
  "options": [
   "Low",
   "High",
   "Exactly 1.0 with the highest Top P",
   "It has no effect on answers"
  ],
  "answer": [
   0
  ],
  "hint": "Less randomness.",
  "explanation": "A lower temperature makes output more deterministic and focused.",
  "optionNotes": [
   "Correct: low temperature is consistent.",
   "Wrong: high temperature adds variety.",
   "Wrong: this setting allows the most variety.",
   "Wrong: temperature changes randomness."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html"
  ],
  "visual": {
   "use": "inference-params",
   "map": [
    "temperature",
    "temperature",
    "topp",
    null
   ]
  }
 },
 {
  "id": "aif-q-3.1.2-02",
  "skill": "3.1.2",
  "type": "single",
  "question": "A marketing team wants many different, creative slogan ideas from the same prompt. Which change helps?",
  "options": [
   "Raise the temperature",
   "Lower the temperature to zero",
   "Add a stop sequence after the first word",
   "Shorten the maximum length to five tokens"
  ],
  "answer": [
   0
  ],
  "hint": "More variety.",
  "explanation": "A higher temperature makes the model more likely to choose less probable tokens, which gives more varied output.",
  "optionNotes": [
   "Correct: higher temperature means more variety.",
   "Wrong: zero gives the most consistent output.",
   "Wrong: stopping early cuts the slogan.",
   "Wrong: five tokens is too short."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html"
  ],
  "visual": {
   "use": "inference-params",
   "map": [
    "temperature",
    "temperature",
    "stop",
    "maxlen"
   ]
  }
 },
 {
  "id": "aif-q-3.1.2-03",
  "skill": "3.1.2",
  "type": "single",
  "question": "Responses are much longer than needed and token costs are high. Which parameter should the team set?",
  "options": [
   "Maximum length (maximum output tokens)",
   "Top K",
   "Temperature",
   "Top P"
  ],
  "answer": [
   0
  ],
  "hint": "Cap the size of the answer.",
  "explanation": "Setting a maximum length limits the number of output tokens, which controls cost and response time.",
  "optionNotes": [
   "Correct: maximum length caps output tokens.",
   "Wrong: Top K changes word choice.",
   "Wrong: temperature changes randomness.",
   "Wrong: Top P changes word choice."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html"
  ],
  "visual": {
   "use": "inference-params",
   "map": [
    "maxlen",
    "topk",
    "temperature",
    "topp"
   ]
  }
 },
 {
  "id": "aif-q-3.1.2-04",
  "skill": "3.1.2",
  "type": "multi",
  "question": "Which TWO inference parameters affect the randomness and diversity of a model's output? (Select TWO.)",
  "options": [
   "Temperature",
   "Top P",
   "Maximum length",
   "The IAM role",
   "The AWS Region"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "How the next token is sampled.",
  "explanation": "Temperature and Top P (and Top K) control randomness and diversity. Maximum length controls size; IAM and Region are not inference parameters.",
  "optionNotes": [
   "Correct: randomness.",
   "Correct: diversity.",
   "Wrong: this controls length.",
   "Wrong: IAM controls access.",
   "Wrong: Region is not a parameter."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html"
  ],
  "visual": {
   "use": "inference-params",
   "map": [
    "temperature",
    "topp",
    "maxlen",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.1.3-01",
  "skill": "3.1.3",
  "type": "single",
  "question": "What is Retrieval Augmented Generation (RAG)?",
  "options": [
   "Adding retrieved data to the prompt to ground the answer",
   "Training a new model from scratch on all of the company's internal data",
   "Compressing a large model into a smaller one",
   "Turning text into speech"
  ],
  "answer": [
   0
  ],
  "hint": "Retrieve, then generate.",
  "explanation": "RAG uses information from data sources to improve the relevance and accuracy of generated responses.",
  "optionNotes": [
   "Correct: this is RAG.",
   "Wrong: this is pre-training.",
   "Wrong: this is distillation.",
   "Wrong: this is text to speech."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
   "https://aws.amazon.com/what-is/retrieval-augmented-generation/"
  ],
  "visual": {
   "use": "rag-pipeline",
   "map": [
    "retrieve",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.1.3-02",
  "skill": "3.1.3",
  "type": "single",
  "question": "An HR assistant must answer from policy documents that change every week and show which document each answer came from. Which approach fits?",
  "options": [
   "RAG with Amazon Bedrock Knowledge Bases",
   "Fine-tuning the model again every week",
   "Raising the temperature",
   "Pre-training a new model on all policy documents"
  ],
  "answer": [
   0
  ],
  "hint": "Changing data with citations.",
  "explanation": "Bedrock Knowledge Bases retrieves current documents for each query and can include citations to the source.",
  "optionNotes": [
   "Correct: RAG keeps answers current with citations.",
   "Wrong: weekly retraining is slow and costly.",
   "Wrong: temperature adds randomness.",
   "Wrong: pre-training is the most costly option."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html"
  ],
  "visual": {
   "use": "rag-pipeline",
   "map": [
    "generate",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.1.3-03",
  "skill": "3.1.3",
  "type": "single",
  "question": "Why is RAG often better than fine-tuning for knowledge that changes often?",
  "options": [
   "You update the data, not the model",
   "RAG changes the model's weights each time documents change",
   "RAG removes the need for any data",
   "Fine-tuning always costs nothing"
  ],
  "answer": [
   0
  ],
  "hint": "Update the data, not the model.",
  "explanation": "With RAG, you re-sync the data source to keep answers current. Fine-tuning needs retraining to learn new facts.",
  "optionNotes": [
   "Correct: no retraining is needed.",
   "Wrong: RAG does not change weights.",
   "Wrong: RAG needs documents.",
   "Wrong: fine-tuning has training costs."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html"
  ],
  "visual": {
   "use": "fm-customization",
   "map": [
    "rag",
    null,
    null,
    "sft"
   ]
  }
 },
 {
  "id": "aif-q-3.1.3-04",
  "skill": "3.1.3",
  "type": "multi",
  "question": "Which TWO are business applications of RAG? (Select TWO.)",
  "options": [
   "A support bot that answers from product manuals and cites them",
   "An employee assistant that answers from current HR policies",
   "Generating images from random noise",
   "Reducing the number of GPUs used for pre-training",
   "Labeling photos of cats and dogs"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Answers from company knowledge.",
  "explanation": "RAG grounds answers in company documents. Image generation, GPU counts and photo labeling are other tasks.",
  "optionNotes": [
   "Correct: grounded support answers.",
   "Correct: grounded HR answers.",
   "Wrong: this is a diffusion model.",
   "Wrong: this is a training concern.",
   "Wrong: this is image classification."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
   "https://aws.amazon.com/what-is/retrieval-augmented-generation/"
  ],
  "visual": {
   "use": "rag-pipeline",
   "map": [
    "generate",
    "generate",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.1.4-01",
  "skill": "3.1.4",
  "type": "single",
  "question": "A company already runs Amazon Aurora PostgreSQL and wants to store embeddings next to its relational data. What fits?",
  "options": [
   "The pgvector extension in Aurora",
   "Amazon Polly",
   "AWS Budgets with cost allocation tags",
   "Amazon Translate"
  ],
  "answer": [
   0
  ],
  "hint": "Vectors in PostgreSQL.",
  "explanation": "Aurora PostgreSQL supports the pgvector extension to store and search embeddings.",
  "optionNotes": [
   "Correct: pgvector stores embeddings in Aurora.",
   "Wrong: Polly makes speech.",
   "Wrong: Budgets tracks spend.",
   "Wrong: Translate changes languages."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.VectorDB.html"
  ],
  "visual": {
   "use": "aws-vector-dbs",
   "map": [
    "aurora",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.1.4-02",
  "skill": "3.1.4",
  "type": "single",
  "question": "A team needs fast vector search at scale, combined with keyword search, for a knowledge base. Which service fits?",
  "options": [
   "Amazon OpenSearch Service",
   "Amazon Textract",
   "AWS Artifact",
   "Amazon Rekognition"
  ],
  "answer": [
   0
  ],
  "hint": "Search engine with k-NN.",
  "explanation": "OpenSearch Service supports k-NN vector search together with full-text search.",
  "optionNotes": [
   "Correct: OpenSearch does vector and keyword search.",
   "Wrong: Textract reads documents.",
   "Wrong: Artifact holds reports.",
   "Wrong: Rekognition analyzes images."
  ],
  "refs": [
   "https://docs.aws.amazon.com/opensearch-service/latest/developerguide/knn.html"
  ],
  "visual": {
   "use": "aws-vector-dbs",
   "map": [
    "opensearch",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.1.4-03",
  "skill": "3.1.4",
  "type": "single",
  "question": "A knowledge base must use the relationships between products, parts and suppliers as well as vector similarity. Which service fits?",
  "options": [
   "Amazon Neptune",
   "Amazon S3 Glacier",
   "AWS Glue DataBrew",
   "Amazon Lex"
  ],
  "answer": [
   0
  ],
  "hint": "Graphs plus vectors.",
  "explanation": "Amazon Neptune stores graph relationships, and Neptune Analytics graphs can have a vector index.",
  "optionNotes": [
   "Correct: Neptune handles graphs and vectors.",
   "Wrong: Glacier archives data.",
   "Wrong: DataBrew prepares data.",
   "Wrong: Lex builds chatbots."
  ],
  "refs": [
   "https://docs.aws.amazon.com/neptune-analytics/latest/userguide/vector-index.html"
  ],
  "visual": {
   "use": "aws-vector-dbs",
   "map": [
    "neptune",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.1.4-04",
  "skill": "3.1.4",
  "type": "multi",
  "question": "Which TWO AWS services can store embeddings for vector search? (Select TWO.)",
  "options": [
   "Amazon OpenSearch Service",
   "Amazon RDS for PostgreSQL",
   "Amazon Polly",
   "AWS Budgets",
   "AWS Artifact"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Vector-capable data stores.",
  "explanation": "OpenSearch Service (k-NN) and RDS for PostgreSQL (pgvector) can store and search vectors.",
  "optionNotes": [
   "Correct: vector search.",
   "Correct: pgvector.",
   "Wrong: Polly makes speech.",
   "Wrong: Budgets tracks spend.",
   "Wrong: Artifact holds reports."
  ],
  "refs": [
   "https://docs.aws.amazon.com/opensearch-service/latest/developerguide/knn.html",
   "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.VectorDB.html"
  ],
  "visual": {
   "use": "aws-vector-dbs",
   "map": [
    "opensearch",
    "rdspg",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.1.5-01",
  "skill": "3.1.5",
  "type": "single",
  "question": "A team wants to change the format and tone of answers at the lowest cost and effort. Which approach fits?",
  "options": [
   "In-context learning in the prompt",
   "Pre-training a new model",
   "Continued pre-training",
   "Fine-tuning on 50,000 examples"
  ],
  "answer": [
   0
  ],
  "hint": "No training.",
  "explanation": "In-context learning (prompt engineering) changes behavior without training, so it is the cheapest option.",
  "optionNotes": [
   "Correct: prompting costs the least.",
   "Wrong: pre-training costs the most.",
   "Wrong: continued pre-training needs large data and training.",
   "Wrong: fine-tuning adds training and hosting costs."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/prompt-engineering/"
  ],
  "visual": {
   "use": "fm-customization",
   "map": [
    "prompt",
    null,
    "cpt",
    "sft"
   ]
  }
 },
 {
  "id": "aif-q-3.1.5-02",
  "skill": "3.1.5",
  "type": "single",
  "question": "Which approach to getting a foundation model has the highest cost?",
  "options": [
   "Pre-training a model from scratch",
   "Few-shot prompting",
   "RAG with a knowledge base",
   "Zero-shot prompting"
  ],
  "answer": [
   0
  ],
  "hint": "Huge data, long training.",
  "explanation": "Pre-training needs massive data and compute, so it costs far more than prompting or RAG.",
  "optionNotes": [
   "Correct: pre-training costs the most.",
   "Wrong: prompting has no training cost.",
   "Wrong: RAG avoids training.",
   "Wrong: prompting has no training cost."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html"
  ],
  "visual": {
   "use": "fm-customization",
   "map": [
    "cpt",
    "prompt",
    "rag",
    "prompt"
   ]
  }
 },
 {
  "id": "aif-q-3.1.5-03",
  "skill": "3.1.5",
  "type": "single",
  "question": "A company wants a smaller, cheaper model that answers nearly as well as a large model for one narrow task. Which approach fits?",
  "options": [
   "Model distillation",
   "Raising the temperature",
   "Pre-training a larger model",
   "Adding more documents to each prompt"
  ],
  "answer": [
   0
  ],
  "hint": "Teacher and student.",
  "explanation": "Distillation trains a smaller student model on a larger teacher model's responses, for faster and cheaper inference.",
  "optionNotes": [
   "Correct: distillation makes a smaller model.",
   "Wrong: temperature changes randomness.",
   "Wrong: a larger model costs more.",
   "Wrong: more documents add tokens."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html"
  ],
  "visual": {
   "use": "fm-customization",
   "map": [
    "distill",
    null,
    "cpt",
    "rag"
   ]
  }
 },
 {
  "id": "aif-q-3.1.5-04",
  "skill": "3.1.5",
  "type": "multi",
  "question": "Which TWO customization approaches do NOT change the model's weights? (Select TWO.)",
  "options": [
   "RAG",
   "In-context learning",
   "Fine-tuning",
   "Continued pre-training",
   "Model distillation"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "No training run.",
  "explanation": "RAG and in-context learning change only what the model sees. Fine-tuning, continued pre-training and distillation train weights.",
  "optionNotes": [
   "Correct: no weight changes.",
   "Correct: no weight changes.",
   "Wrong: changes weights.",
   "Wrong: changes weights.",
   "Wrong: trains a student model."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html"
  ],
  "visual": {
   "use": "fm-customization",
   "map": [
    "rag",
    "prompt",
    "sft",
    "cpt",
    "distill"
   ]
  }
 },
 {
  "id": "aif-q-3.1.6-01",
  "skill": "3.1.6",
  "type": "single",
  "question": "What is the role of an AI agent?",
  "options": [
   "To plan steps and call tools to finish a task",
   "To store embeddings in a vector database for search",
   "To compress training data",
   "To replace the need for IAM"
  ],
  "answer": [
   0
  ],
  "hint": "Reason and act.",
  "explanation": "AI agents use a model to reason and plan, then take actions with tools to reach a goal.",
  "optionNotes": [
   "Correct: agents plan and act.",
   "Wrong: this is a vector store.",
   "Wrong: this is data compression.",
   "Wrong: agents still need access control."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/ai-agents/"
  ],
  "visual": {
   "use": "agentic-concepts",
   "map": [
    "tools",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.1.6-02",
  "skill": "3.1.6",
  "type": "single",
  "question": "A retailer wants software that checks stock, places a supplier order and emails a confirmation when stock is low. Which AI approach fits?",
  "options": [
   "An AI agent that calls the needed tools",
   "A sentiment model that reads supplier reviews",
   "A diffusion model",
   "A clustering model that groups products"
  ],
  "answer": [
   0
  ],
  "hint": "Multi-step work with tools.",
  "explanation": "Agents automate multi-step workflows by calling tools and making decisions along the way.",
  "optionNotes": [
   "Correct: an agent automates the workflow.",
   "Wrong: sentiment reads opinions.",
   "Wrong: diffusion makes images.",
   "Wrong: clustering groups data."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/ai-agents/",
   "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html"
  ],
  "visual": {
   "use": "agent-uses",
   "map": [
    "claims",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.1.6-03",
  "skill": "3.1.6",
  "type": "single",
  "question": "How does a customer service AI agent differ from a simple FAQ chatbot?",
  "options": [
   "It can look up orders and process returns",
   "It never uses a foundation model to understand requests",
   "It only answers from a fixed list",
   "It cannot hold a conversation"
  ],
  "answer": [
   0
  ],
  "hint": "It acts, not only answers.",
  "explanation": "An agent uses tools to take actions such as looking up orders and starting returns.",
  "optionNotes": [
   "Correct: agents take actions.",
   "Wrong: agents use FMs to reason.",
   "Wrong: a fixed list is the FAQ bot.",
   "Wrong: agents can converse."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/ai-agents/"
  ],
  "visual": {
   "use": "agent-uses",
   "map": [
    "support",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.1.6-04",
  "skill": "3.1.6",
  "type": "multi",
  "question": "Which TWO tasks are good fits for AI agents? (Select TWO.)",
  "options": [
   "Handling IT tickets by checking systems and resetting access",
   "Planning a trip by searching flights and booking them",
   "Storing nightly backups",
   "Encrypting an S3 bucket",
   "Calculating payroll tax with a fixed legal formula"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Multi-step tasks with tools.",
  "explanation": "Agents fit multi-step tasks that need tools and decisions. Backups and encryption are settings; a fixed formula needs rules.",
  "optionNotes": [
   "Correct: an agent task.",
   "Correct: an agent task.",
   "Wrong: a storage setting.",
   "Wrong: a security setting.",
   "Wrong: rules give the exact answer."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/ai-agents/"
  ],
  "visual": {
   "use": "agent-uses",
   "map": [
    "itops",
    "travel",
    null,
    null,
    null
   ]
  }
 }
]);
