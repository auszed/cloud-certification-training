addQuestions([
 {
  "id": "aif-q-2.1.1-01",
  "skill": "2.1.1",
  "type": "single",
  "question": "What is a token in a large language model?",
  "options": [
   "A unit of text, such as a word or part of a word",
   "A secret password that users enter to sign in to the model console",
   "A full document stored in an Amazon S3 bucket for the model to read later",
   "A GPU that runs the model"
  ],
  "answer": [
   0
  ],
  "hint": "Models count text in small pieces.",
  "explanation": "A token is a sequence of characters the model treats as one unit, such as a word, part of a word or a punctuation mark.",
  "optionNotes": [
   "Correct: tokens are units of text.",
   "Wrong: tokens here are not credentials.",
   "Wrong: a document holds many tokens.",
   "Wrong: a GPU is hardware."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/key-definitions.html"
  ],
  "visual": {
   "use": "genai-concepts",
   "map": [
    "token",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.1.1-02",
  "skill": "2.1.1",
  "type": "single",
  "question": "What does an embedding do?",
  "options": [
   "Turns content into number vectors that capture meaning",
   "Encrypts the data at rest with a key from AWS KMS",
   "Compresses large files so they take less storage space in S3",
   "Translates text into another language"
  ],
  "answer": [
   0
  ],
  "hint": "Meaning as numbers.",
  "explanation": "An embedding model turns input into a vector of numbers so that similar meanings end up close together, which enables semantic search.",
  "optionNotes": [
   "Correct: embeddings are meaning vectors.",
   "Wrong: encryption is a security feature.",
   "Wrong: compression only saves space.",
   "Wrong: translation changes language."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/key-definitions.html",
   "https://aws.amazon.com/what-is/embeddings-in-machine-learning/"
  ],
  "visual": {
   "use": "genai-concepts",
   "map": [
    "embedding",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.1.1-03",
  "skill": "2.1.1",
  "type": "single",
  "question": "Before adding long manuals to a vector database, a team splits them into smaller pieces. What is this called?",
  "options": [
   "Chunking",
   "Fine-tuning",
   "Tokenizing the bill",
   "Pre-training"
  ],
  "answer": [
   0
  ],
  "hint": "Smaller pieces.",
  "explanation": "Chunking splits documents into smaller parts so they fit the context window and can be searched more precisely.",
  "optionNotes": [
   "Correct: chunking splits documents.",
   "Wrong: fine-tuning changes model weights.",
   "Wrong: this is not a real step.",
   "Wrong: pre-training builds the base model."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/key-definitions.html"
  ],
  "visual": {
   "use": "genai-concepts",
   "map": [
    "chunk",
    null,
    "token",
    null
   ]
  }
 },
 {
  "id": "aif-q-2.1.1-04",
  "skill": "2.1.1",
  "type": "multi",
  "question": "Which TWO statements about generative AI models are true? (Select TWO.)",
  "options": [
   "A multimodal model can work with more than one type of data, such as text and images",
   "A diffusion model creates images by removing noise step by step",
   "Transformer models can only process images",
   "Embeddings are a type of password",
   "Every token is always one whole word"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Kinds of models.",
  "explanation": "Multimodal models handle several data types, and diffusion models generate images from noise. Transformers power LLMs, and tokens can be parts of words.",
  "optionNotes": [
   "Correct: multimodal means several data types.",
   "Correct: diffusion removes noise to make images.",
   "Wrong: transformers power language models.",
   "Wrong: embeddings are vectors.",
   "Wrong: tokens can be parts of words."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/generative-ai/",
   "https://aws.amazon.com/what-is/transformers-in-artificial-intelligence/"
  ],
  "visual": {
   "use": "genai-concepts",
   "map": [
    "multimodal",
    "diffusion",
    "transformer",
    "embedding",
    "token"
   ]
  }
 },
 {
  "id": "aif-q-2.1.2-01",
  "skill": "2.1.2",
  "type": "single",
  "question": "A sales team spends hours reading long meeting transcripts. Which generative AI use case helps most?",
  "options": [
   "Summarization",
   "Image generation",
   "Clustering",
   "Speech synthesis"
  ],
  "answer": [
   0
  ],
  "hint": "Shorter versions of long text.",
  "explanation": "Summarization condenses long text into the key points.",
  "optionNotes": [
   "Correct: summaries save reading time.",
   "Wrong: no images are needed.",
   "Wrong: clustering groups items.",
   "Wrong: speech does not shorten text."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/generative-ai/"
  ],
  "visual": {
   "use": "genai-concepts",
   "map": [
    "transformer",
    "diffusion",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.1.2-02",
  "skill": "2.1.2",
  "type": "single",
  "question": "A design team wants to create concept images for an ad campaign from short text descriptions. Which use case is this?",
  "options": [
   "Image generation",
   "Translation",
   "Fraud detection",
   "Forecasting"
  ],
  "answer": [
   0
  ],
  "hint": "Text in, picture out.",
  "explanation": "Generative AI can create images from text prompts.",
  "optionNotes": [
   "Correct: text-to-image generation.",
   "Wrong: translation changes languages.",
   "Wrong: fraud detection flags payments.",
   "Wrong: forecasting predicts numbers."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/generative-ai/"
  ],
  "visual": {
   "use": "genai-concepts",
   "map": [
    "diffusion",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.1.2-03",
  "skill": "2.1.2",
  "type": "single",
  "question": "Developers want suggestions for functions and unit tests as they type. Which use case is this?",
  "options": [
   "Code generation",
   "Image classification",
   "Speech recognition",
   "Clustering"
  ],
  "answer": [
   0
  ],
  "hint": "AI that writes code.",
  "explanation": "Generative AI can generate and explain code, which speeds up development.",
  "optionNotes": [
   "Correct: code generation.",
   "Wrong: no images are classified.",
   "Wrong: no audio is involved.",
   "Wrong: no groups are formed."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/generative-ai/"
  ],
  "visual": {
   "use": "genai-concepts",
   "map": [
    "transformer",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.1.2-04",
  "skill": "2.1.2",
  "type": "multi",
  "question": "Which TWO are generative AI use cases? (Select TWO.)",
  "options": [
   "An assistant that answers customer questions in natural language",
   "Translating product pages into other languages",
   "Storing nightly backups",
   "Encrypting data at rest",
   "Routing network traffic between subnets"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Creating language output.",
  "explanation": "AI assistants and translation generate language. Backups, encryption and routing are infrastructure tasks.",
  "optionNotes": [
   "Correct: AI assistants are a GenAI use case.",
   "Correct: translation is a GenAI use case.",
   "Wrong: a storage task.",
   "Wrong: a security task.",
   "Wrong: a networking task."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/generative-ai/"
  ],
  "visual": {
   "use": "genai-concepts",
   "map": [
    "transformer",
    "multimodal",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.1.3-01",
  "skill": "2.1.3",
  "type": "single",
  "question": "In which step of the FM lifecycle does a model learn general patterns from huge amounts of unlabeled data?",
  "options": [
   "Pre-training",
   "Fine-tuning",
   "Deployment",
   "Feedback"
  ],
  "answer": [
   0
  ],
  "hint": "The expensive first training.",
  "explanation": "Pre-training trains the model on very large unlabeled datasets so it learns general language or image patterns.",
  "optionNotes": [
   "Correct: pre-training learns general patterns.",
   "Wrong: fine-tuning adapts with smaller labeled data.",
   "Wrong: deployment serves the model.",
   "Wrong: feedback comes from users later."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/foundation-models/"
  ],
  "visual": {
   "use": "fm-lifecycle",
   "map": [
    "pretrain",
    "finetune",
    "deploy",
    "feedback"
   ]
  }
 },
 {
  "id": "aif-q-2.1.3-02",
  "skill": "2.1.3",
  "type": "single",
  "question": "A company adapts a pre-trained model to its legal domain using a few thousand labeled examples. Which lifecycle step is this?",
  "options": [
   "Fine-tuning",
   "Pre-training",
   "Data selection",
   "Deployment"
  ],
  "answer": [
   0
  ],
  "hint": "Adapting with smaller labeled data.",
  "explanation": "Fine-tuning further trains a pre-trained model on a smaller, task-specific labeled dataset.",
  "optionNotes": [
   "Correct: fine-tuning adapts the model.",
   "Wrong: pre-training uses huge unlabeled data.",
   "Wrong: data selection gathers data.",
   "Wrong: deployment serves the model."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models.html"
  ],
  "visual": {
   "use": "fm-lifecycle",
   "map": [
    "finetune",
    "pretrain",
    "data",
    "deploy"
   ]
  }
 },
 {
  "id": "aif-q-2.1.3-03",
  "skill": "2.1.3",
  "type": "single",
  "question": "Which order matches the FM lifecycle?",
  "options": [
   "Data selection, model selection, pre-training, fine-tuning, evaluation, deployment, feedback",
   "Deployment, feedback, data selection, pre-training, evaluation, model selection, fine-tuning",
   "Fine-tuning, deployment, pre-training, data selection, feedback, model selection, evaluation",
   "Evaluation, fine-tuning, feedback, deployment, model selection, pre-training, data selection"
  ],
  "answer": [
   0
  ],
  "hint": "Data first, feedback last.",
  "explanation": "The lifecycle starts with data and model selection, trains and adapts the model, evaluates it, deploys it and uses feedback to improve.",
  "optionNotes": [
   "Correct: this is the lifecycle order.",
   "Wrong: deployment cannot come first.",
   "Wrong: fine-tuning needs a pre-trained model.",
   "Wrong: this is reversed."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/foundation-models/"
  ],
  "visual": {
   "use": "fm-lifecycle",
   "map": [
    "data",
    "deploy",
    "finetune",
    "eval"
   ]
  }
 },
 {
  "id": "aif-q-2.1.3-04",
  "skill": "2.1.3",
  "type": "multi",
  "question": "Which TWO lifecycle steps come before a model is deployed? (Select TWO.)",
  "options": [
   "Fine-tuning",
   "Evaluation",
   "Collecting feedback from production users",
   "Watching live traffic for drift",
   "Retiring the model"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Adapt and test before release.",
  "explanation": "Fine-tuning and evaluation happen before deployment. Feedback and live monitoring come after release.",
  "optionNotes": [
   "Correct: before deployment.",
   "Correct: before deployment.",
   "Wrong: after deployment.",
   "Wrong: after deployment.",
   "Wrong: at the end of life."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/foundation-models/"
  ],
  "visual": {
   "use": "fm-lifecycle",
   "map": [
    "finetune",
    "eval",
    "feedback",
    "feedback",
    null
   ]
  }
 },
 {
  "id": "aif-q-2.1.4-01",
  "skill": "2.1.4",
  "type": "single",
  "question": "How are on-demand calls to most text models in Amazon Bedrock priced?",
  "options": [
   "Per input token and per output token",
   "Per named user per month, like a seat license",
   "Per GB of model weights loaded into memory",
   "A flat fee per AWS account"
  ],
  "answer": [
   0
  ],
  "hint": "Tokens in and out.",
  "explanation": "On-demand Bedrock pricing for text models is based on the number of input tokens processed and output tokens generated.",
  "optionNotes": [
   "Correct: tokens in and out set the cost.",
   "Wrong: on-demand is not per user.",
   "Wrong: you do not pay for weight size.",
   "Wrong: there is no flat fee."
  ],
  "refs": [
   "https://aws.amazon.com/bedrock/pricing/"
  ],
  "visual": {
   "use": "token-pricing",
   "map": [
    "input",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.1.4-02",
  "skill": "2.1.4",
  "type": "single",
  "question": "A team adds a 20-page document to every prompt. What happens to cost and speed?",
  "options": [
   "Cost and latency rise because each request has many more input tokens",
   "Cost falls because the model has more context and needs fewer retries",
   "Nothing changes because only the output tokens of each response are ever billed",
   "Requests become free after 10 pages"
  ],
  "answer": [
   0
  ],
  "hint": "More input tokens.",
  "explanation": "Longer prompts mean more input tokens, which cost more and take longer to process.",
  "optionNotes": [
   "Correct: more tokens cost more and take longer.",
   "Wrong: more context does not lower cost.",
   "Wrong: input tokens are billed too.",
   "Wrong: there is no free tier like this."
  ],
  "refs": [
   "https://aws.amazon.com/bedrock/pricing/"
  ],
  "visual": {
   "use": "token-pricing",
   "map": [
    "input",
    null,
    "output",
    null
   ]
  }
 },
 {
  "id": "aif-q-2.1.4-03",
  "skill": "2.1.4",
  "type": "single",
  "question": "Which change lowers the token cost of each request?",
  "options": [
   "Cap the output length and trim unneeded prompt text",
   "Add the full chat history of every earlier session to every prompt",
   "Ask the model for longer, more detailed answers to every question",
   "Send each prompt twice to check answers"
  ],
  "answer": [
   0
  ],
  "hint": "Fewer tokens.",
  "explanation": "Fewer input and output tokens per request mean lower cost and faster responses.",
  "optionNotes": [
   "Correct: fewer tokens cost less.",
   "Wrong: more history adds input tokens.",
   "Wrong: longer answers add output tokens.",
   "Wrong: sending twice doubles cost."
  ],
  "refs": [
   "https://aws.amazon.com/bedrock/pricing/"
  ],
  "visual": {
   "use": "token-pricing",
   "map": [
    "output",
    "input",
    "output",
    null
   ]
  }
 },
 {
  "id": "aif-q-2.1.4-04",
  "skill": "2.1.4",
  "type": "multi",
  "question": "Which TWO increase the cost of a single on-demand request? (Select TWO.)",
  "options": [
   "A longer prompt",
   "A longer response",
   "Using an IAM role to call the model",
   "A smaller font in the chat window",
   "Storing the prompt template in Amazon S3"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Input and output tokens.",
  "explanation": "Cost grows with input and output tokens. IAM, fonts and template storage do not change token counts.",
  "optionNotes": [
   "Correct: more input tokens.",
   "Correct: more output tokens.",
   "Wrong: IAM does not add tokens.",
   "Wrong: fonts do not matter.",
   "Wrong: storage is not token cost."
  ],
  "refs": [
   "https://aws.amazon.com/bedrock/pricing/"
  ],
  "visual": {
   "use": "token-pricing",
   "map": [
    "input",
    "output",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.1.5-01",
  "skill": "2.1.5",
  "type": "single",
  "question": "What is context engineering in a foundation model application?",
  "options": [
   "Choosing what information the model sees in its context window",
   "Training a new model from scratch on the newest GPU hardware",
   "Encrypting every prompt and response with a customer managed key in AWS KMS",
   "Picking the AWS Region with the most GPUs"
  ],
  "answer": [
   0
  ],
  "hint": "What the model sees.",
  "explanation": "Context engineering treats the context window as a workspace and fills it with the right parts: system prompt, user query, profile, memory, tools and retrieved knowledge.",
  "optionNotes": [
   "Correct: this is context engineering.",
   "Wrong: this is pre-training.",
   "Wrong: encryption is a security control.",
   "Wrong: Region choice is not context."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-context.html"
  ],
  "visual": {
   "use": "context-window",
   "map": [
    "system",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.1.5-02",
  "skill": "2.1.5",
  "type": "single",
  "question": "An email summarizer gives generic summaries because it does not know the customer's subscription level or past tickets. What fixes this?",
  "options": [
   "Add the user profile and past tickets to the context",
   "Raise the temperature so the model writes more freely",
   "Remove the system prompt",
   "Use a smaller and cheaper model for every summary"
  ],
  "answer": [
   0
  ],
  "hint": "Give the model the missing facts.",
  "explanation": "Adding user profile data and memory of past interactions to the context makes responses more relevant.",
  "optionNotes": [
   "Correct: more relevant context.",
   "Wrong: temperature adds randomness, not facts.",
   "Wrong: the system prompt sets the task.",
   "Wrong: a smaller model does not add facts."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-context.html"
  ],
  "visual": {
   "use": "context-window",
   "map": [
    "profile",
    null,
    "system",
    null
   ]
  }
 },
 {
  "id": "aif-q-2.1.5-03",
  "skill": "2.1.5",
  "type": "single",
  "question": "How does context engineering differ from prompt engineering?",
  "options": [
   "Prompt engineering is about what to ask; context engineering is about what to show the model",
   "They are unrelated to FMs",
   "Context engineering only changes the model's weights during training",
   "Prompt engineering only applies to images"
  ],
  "answer": [
   0
  ],
  "hint": "Ask versus show.",
  "explanation": "Prompt engineering shapes the wording of the request. Context engineering assembles all the information the model sees.",
  "optionNotes": [
   "Correct: ask versus show.",
   "Wrong: both apply to FMs.",
   "Wrong: neither changes model weights.",
   "Wrong: prompts are used for text too."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-context.html"
  ],
  "visual": {
   "use": "context-window",
   "map": [
    "system",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.1.5-04",
  "skill": "2.1.5",
  "type": "multi",
  "question": "Which TWO can be part of a model's context window? (Select TWO.)",
  "options": [
   "Memory of the earlier conversation",
   "Documents retrieved from a knowledge base",
   "The model's weights",
   "The GPU type of the host",
   "The monthly AWS bill"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Information sent with the request.",
  "explanation": "Memory and retrieved documents are added to the context. Weights and hardware are not part of the context.",
  "optionNotes": [
   "Correct: memory is context.",
   "Correct: retrieved knowledge is context.",
   "Wrong: weights are the model itself.",
   "Wrong: hardware is not context.",
   "Wrong: the bill is not context."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-context.html"
  ],
  "visual": {
   "use": "context-window",
   "map": [
    "memory",
    "kb",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.1.6-01",
  "skill": "2.1.6",
  "type": "single",
  "question": "What is the role of the Model Context Protocol (MCP)?",
  "options": [
   "An open standard that connects agents to tools and data",
   "A pricing model that charges for input and output tokens",
   "A way to compress model weights so they fit on smaller GPUs",
   "An AWS compliance report"
  ],
  "answer": [
   0
  ],
  "hint": "A standard plug for tools.",
  "explanation": "MCP standardizes how agents discover and call external tools and data. AgentCore Gateway can turn APIs and Lambda functions into MCP tools.",
  "optionNotes": [
   "Correct: MCP connects agents to tools.",
   "Wrong: MCP is not about pricing.",
   "Wrong: MCP does not compress models.",
   "Wrong: Artifact holds compliance reports."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html"
  ],
  "visual": {
   "use": "agentic-concepts",
   "map": [
    "mcp",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.1.6-02",
  "skill": "2.1.6",
  "type": "single",
  "question": "A travel agent app should remember each user's preferred airline across sessions. Which capability is this?",
  "options": [
   "Long-term memory",
   "Chunking",
   "Batch inference",
   "Model distillation"
  ],
  "answer": [
   0
  ],
  "hint": "Remember across sessions.",
  "explanation": "Agent memory keeps short-term context in a conversation and long-term knowledge that persists across sessions, as in AgentCore Memory.",
  "optionNotes": [
   "Correct: long-term memory persists.",
   "Wrong: chunking splits documents.",
   "Wrong: batch inference scores datasets.",
   "Wrong: distillation makes smaller models."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html"
  ],
  "visual": {
   "use": "agentcore",
   "map": [
    "memory",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.1.6-03",
  "skill": "2.1.6",
  "type": "single",
  "question": "A supervisor agent sends research tasks to one agent and writing tasks to another, in a set order. Which pattern is this?",
  "options": [
   "Workflow agents with a central coordinator",
   "Unsupervised clustering",
   "Peer-to-peer collaboration with no coordinator",
   "A single rules engine"
  ],
  "answer": [
   0
  ],
  "hint": "A central coordinator.",
  "explanation": "In workflow agents, a central coordinator delegates tasks in a structured flow. Multi-agent collaboration uses peers that negotiate.",
  "optionNotes": [
   "Correct: central coordination.",
   "Wrong: clustering groups data.",
   "Wrong: peers have no central coordinator.",
   "Wrong: a rules engine is not an agent system."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-patterns/multi-agent-collaboration.html"
  ],
  "visual": {
   "use": "agentic-concepts",
   "map": [
    "workflow",
    null,
    "collab",
    null
   ]
  }
 },
 {
  "id": "aif-q-2.1.6-04",
  "skill": "2.1.6",
  "type": "multi",
  "question": "Which TWO are capabilities of AI agents? (Select TWO.)",
  "options": [
   "Calling tools and APIs to take actions",
   "Orchestrating the steps of a multi-step task",
   "Running without any permissions or access control",
   "Always giving the same answer to the same input",
   "Changing their own training data at will"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Act and coordinate.",
  "explanation": "Agents use tools and orchestrate workflows. They still need permissions, are not fully deterministic and do not rewrite their training data.",
  "optionNotes": [
   "Correct: tool use.",
   "Correct: workflow orchestration.",
   "Wrong: agents need access control.",
   "Wrong: FM output can vary.",
   "Wrong: agents do not retrain themselves this way."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/agentic-ai/",
   "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html"
  ],
  "visual": {
   "use": "agentic-concepts",
   "map": [
    "tools",
    "orchestration",
    null,
    null,
    null
   ]
  }
 }
]);
