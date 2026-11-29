addQuestions([
 {
  "id": "aif-q-2.2.1-01",
  "skill": "2.2.1",
  "type": "single",
  "question": "One GenAI assistant drafts emails, summarizes reports and answers policy questions, guided only by different prompts. Which advantage is this?",
  "options": [
   "Adaptability",
   "Nondeterminism",
   "Interpretability",
   "Hallucination"
  ],
  "answer": [
   0
  ],
  "hint": "Many tasks, one model.",
  "explanation": "Foundation models adapt to many tasks through prompts, without a separate model for each task.",
  "optionNotes": [
   "Correct: one model handles many tasks.",
   "Wrong: varying output is a weakness.",
   "Wrong: explainability is a weakness of GenAI.",
   "Wrong: made-up answers are a weakness."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/generative-ai/"
  ],
  "visual": {
   "use": "genai-tradeoffs",
   "map": [
    "adapt",
    "nondet",
    "interp",
    "halluc"
   ]
  }
 },
 {
  "id": "aif-q-2.2.1-02",
  "skill": "2.2.1",
  "type": "single",
  "question": "Customers type questions in plain language and the assistant asks follow-up questions to clarify. Which advantage is this?",
  "options": [
   "Conversational capability",
   "Batch processing of stored chats",
   "Deterministic output for every prompt",
   "Feature engineering"
  ],
  "answer": [
   0
  ],
  "hint": "Natural dialogue.",
  "explanation": "GenAI models hold natural, multi-turn conversations in plain language.",
  "optionNotes": [
   "Correct: conversation is a strength.",
   "Wrong: batch is not conversational.",
   "Wrong: GenAI output is not deterministic.",
   "Wrong: feature engineering is an ML step."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/generative-ai/"
  ],
  "visual": {
   "use": "genai-tradeoffs",
   "map": [
    "converse",
    null,
    "nondet",
    null
   ]
  }
 },
 {
  "id": "aif-q-2.2.1-03",
  "skill": "2.2.1",
  "type": "single",
  "question": "A help desk wants instant first replies to employee questions at any hour. Which GenAI advantage matters most?",
  "options": [
   "Responsiveness",
   "Interpretability",
   "Low data needs for pre-training",
   "Perfect accuracy"
  ],
  "answer": [
   0
  ],
  "hint": "Fast answers, any time.",
  "explanation": "GenAI applications respond in seconds and are available around the clock.",
  "optionNotes": [
   "Correct: fast replies at any hour.",
   "Wrong: interpretability is a known weakness.",
   "Wrong: pre-training needs huge data.",
   "Wrong: GenAI can be wrong."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/generative-ai/"
  ],
  "visual": {
   "use": "genai-tradeoffs",
   "map": [
    "respond",
    "interp",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.2.1-04",
  "skill": "2.2.1",
  "type": "multi",
  "question": "Which TWO are advantages of generative AI? (Select TWO.)",
  "options": [
   "It creates new content such as drafts, images and code",
   "It adapts to many tasks through prompts",
   "Its answers are always factually correct",
   "Its reasoning is always fully explainable",
   "It returns the same output every time"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Create and adapt.",
  "explanation": "GenAI generates new content and adapts to many tasks. It can be wrong, is hard to explain and can vary its output.",
  "optionNotes": [
   "Correct: content generation.",
   "Correct: adaptability.",
   "Wrong: hallucinations happen.",
   "Wrong: interpretability is limited.",
   "Wrong: output can vary."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/generative-ai/"
  ],
  "visual": {
   "use": "genai-tradeoffs",
   "map": [
    "generate",
    "adapt",
    "halluc",
    "interp",
    "nondet"
   ]
  }
 },
 {
  "id": "aif-q-2.2.2-01",
  "skill": "2.2.2",
  "type": "single",
  "question": "An assistant confidently quotes a refund policy that the company never wrote. What is this?",
  "options": [
   "A hallucination",
   "Overfitting during inference",
   "A cold start",
   "Data drift"
  ],
  "answer": [
   0
  ],
  "hint": "Confident but made up.",
  "explanation": "A hallucination is output that sounds right but is false or invented.",
  "optionNotes": [
   "Correct: made-up content is a hallucination.",
   "Wrong: overfitting is a training issue.",
   "Wrong: a cold start is a delay.",
   "Wrong: drift is a change in input data."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/generative-ai/"
  ],
  "visual": {
   "use": "genai-tradeoffs",
   "map": [
    "halluc",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.2.2-02",
  "skill": "2.2.2",
  "type": "single",
  "question": "Testers send the same prompt five times and get five different answers. Which limitation is this?",
  "options": [
   "Nondeterminism",
   "Adaptability",
   "Responsiveness",
   "Low cost"
  ],
  "answer": [
   0
  ],
  "hint": "Same input, different output.",
  "explanation": "FM output is nondeterministic: the same prompt can produce different responses, especially at higher temperature.",
  "optionNotes": [
   "Correct: varying output is nondeterminism.",
   "Wrong: adaptability is a strength.",
   "Wrong: responsiveness is a strength.",
   "Wrong: cost is not the issue."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html"
  ],
  "visual": {
   "use": "genai-tradeoffs",
   "map": [
    "nondet",
    "adapt",
    "respond",
    null
   ]
  }
 },
 {
  "id": "aif-q-2.2.2-03",
  "skill": "2.2.2",
  "type": "single",
  "question": "A regulator asks a bank to show exactly why its GenAI tool rejected an application. The team cannot trace the reason. Which limitation is this?",
  "options": [
   "Interpretability",
   "Content generation",
   "Conversational capability",
   "Scalability"
  ],
  "answer": [
   0
  ],
  "hint": "Hard to explain.",
  "explanation": "Large FMs are hard to interpret: it is difficult to show exactly why they produced a given output.",
  "optionNotes": [
   "Correct: limited interpretability.",
   "Wrong: generation is a strength.",
   "Wrong: conversation is a strength.",
   "Wrong: scaling is not the issue."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/generative-ai/"
  ],
  "visual": {
   "use": "genai-tradeoffs",
   "map": [
    "interp",
    "generate",
    "converse",
    null
   ]
  }
 },
 {
  "id": "aif-q-2.2.2-04",
  "skill": "2.2.2",
  "type": "multi",
  "question": "Which TWO are disadvantages of generative AI solutions? (Select TWO.)",
  "options": [
   "Hallucinations",
   "Inaccurate answers on specialized facts",
   "Unable to produce any text",
   "Needs no data at all",
   "Cannot hold a conversation"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Known risks.",
  "explanation": "GenAI can hallucinate and give inaccurate answers. It does produce text, needs data and can converse.",
  "optionNotes": [
   "Correct: a known risk.",
   "Correct: a known risk.",
   "Wrong: GenAI generates text.",
   "Wrong: FMs are trained on data.",
   "Wrong: conversation is a strength."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/generative-ai/"
  ],
  "visual": {
   "use": "genai-tradeoffs",
   "map": [
    "halluc",
    "halluc",
    "generate",
    null,
    "converse"
   ]
  }
 },
 {
  "id": "aif-q-2.2.3-01",
  "skill": "2.2.3",
  "type": "single",
  "question": "An insurer wants a model that reads both photos of car damage and the written claim. Which selection factor matters first?",
  "options": [
   "Model modality",
   "The model's logo",
   "The number of IAM users",
   "The console theme"
  ],
  "answer": [
   0
  ],
  "hint": "What input types it handles.",
  "explanation": "The model must support the needed modalities, here images and text together (a multimodal model).",
  "optionNotes": [
   "Correct: modality decides if it can read both.",
   "Wrong: branding does not matter.",
   "Wrong: IAM users do not affect model fit.",
   "Wrong: the console look does not matter."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html"
  ],
  "visual": {
   "use": "model-selection",
   "map": [
    "modality",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.2.3-02",
  "skill": "2.2.3",
  "type": "single",
  "question": "A voice assistant must reply in under a second. Which choice fits best?",
  "options": [
   "A smaller, faster model that meets the quality bar",
   "The largest model available, regardless of speed or cost per request",
   "A batch job that runs nightly",
   "A model with the longest output limit"
  ],
  "answer": [
   0
  ],
  "hint": "Latency first.",
  "explanation": "Strict latency needs favor smaller, faster models that still meet quality requirements.",
  "optionNotes": [
   "Correct: small and fast meets latency.",
   "Wrong: large models are slower.",
   "Wrong: batch is not interactive.",
   "Wrong: long outputs take longer."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html"
  ],
  "visual": {
   "use": "model-selection",
   "map": [
    "latency",
    "complexity",
    null,
    "constraints"
   ]
  }
 },
 {
  "id": "aif-q-2.2.3-03",
  "skill": "2.2.3",
  "type": "single",
  "question": "A hospital must keep data in its country and follow health regulations. What should it check when selecting a model?",
  "options": [
   "Compliance: Region availability and fit with its rules",
   "Only the price per token at the expected monthly volume",
   "Only how creative and fluent the model's answers are",
   "The color of the response"
  ],
  "answer": [
   0
  ],
  "hint": "Rules and location.",
  "explanation": "Compliance factors include where the model runs, data residency and whether the service meets required standards.",
  "optionNotes": [
   "Correct: compliance and Region availability.",
   "Wrong: price alone ignores the rules.",
   "Wrong: creativity does not meet regulations.",
   "Wrong: color is not a factor."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
   "https://aws.amazon.com/bedrock/faqs/"
  ],
  "visual": {
   "use": "model-selection",
   "map": [
    "compliance",
    "cost",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.2.3-04",
  "skill": "2.2.3",
  "type": "multi",
  "question": "Which TWO factors should a team compare when selecting a GenAI model? (Select TWO.)",
  "options": [
   "Cost per token at the expected volume",
   "Maximum input and output length",
   "The brand of the developers' laptops",
   "The number of tabs open in the console",
   "The color scheme of the playground"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Cost and constraints.",
  "explanation": "Cost and limits such as context length are real selection factors. The other options do not affect the model.",
  "optionNotes": [
   "Correct: cost is a factor.",
   "Correct: input and output length are constraints.",
   "Wrong: laptops do not matter.",
   "Wrong: tabs do not matter.",
   "Wrong: colors do not matter."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html"
  ],
  "visual": {
   "use": "model-selection",
   "map": [
    "cost",
    "constraints",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.2.4-01",
  "skill": "2.2.4",
  "type": "single",
  "question": "An online store adds a GenAI shopping assistant. Which metric shows if more chat visitors complete a purchase?",
  "options": [
   "Conversion rate",
   "Token count",
   "Temperature",
   "Embedding size"
  ],
  "answer": [
   0
  ],
  "hint": "Visitors who buy.",
  "explanation": "Conversion rate is the share of visitors who complete a goal such as a purchase.",
  "optionNotes": [
   "Correct: conversion rate tracks purchases.",
   "Wrong: tokens are a cost measure.",
   "Wrong: temperature is a model setting.",
   "Wrong: embedding size is technical."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html"
  ],
  "visual": {
   "use": "genai-business-metrics",
   "map": [
    "conversion",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.2.4-02",
  "skill": "2.2.4",
  "type": "single",
  "question": "After adding personalized GenAI recommendations, revenue per customer rises. Which metric shows this?",
  "options": [
   "Average revenue per user",
   "Precision",
   "Latency",
   "Chunk size"
  ],
  "answer": [
   0
  ],
  "hint": "Revenue divided by users.",
  "explanation": "Average revenue per user (ARPU) measures revenue per customer.",
  "optionNotes": [
   "Correct: ARPU shows revenue per customer.",
   "Wrong: precision is a model metric.",
   "Wrong: latency is a speed metric.",
   "Wrong: chunk size is technical."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html"
  ],
  "visual": {
   "use": "genai-business-metrics",
   "map": [
    "arpu",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.2.4-03",
  "skill": "2.2.4",
  "type": "single",
  "question": "A support team handles 40% more tickets per agent after adding a GenAI drafting tool. Which business value does this show?",
  "options": [
   "Efficiency",
   "Nondeterminism",
   "Hallucination rate",
   "Model size"
  ],
  "answer": [
   0
  ],
  "hint": "More work per person.",
  "explanation": "Efficiency measures how much work gets done per person or per hour.",
  "optionNotes": [
   "Correct: more output per agent.",
   "Wrong: this is a model weakness.",
   "Wrong: this is a quality risk.",
   "Wrong: size is technical."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html"
  ],
  "visual": {
   "use": "genai-business-metrics",
   "map": [
    "efficiency",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.2.4-04",
  "skill": "2.2.4",
  "type": "multi",
  "question": "Which TWO are business metrics for a GenAI application? (Select TWO.)",
  "options": [
   "Customer lifetime value",
   "Return on investment",
   "Number of GPUs",
   "Tokens per prompt",
   "Temperature setting"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Value to the business.",
  "explanation": "Customer lifetime value and ROI measure business value. GPUs, tokens and temperature are technical details.",
  "optionNotes": [
   "Correct: a business metric.",
   "Correct: a business metric.",
   "Wrong: infrastructure detail.",
   "Wrong: a technical measure.",
   "Wrong: a model setting."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html"
  ],
  "visual": {
   "use": "genai-business-metrics",
   "map": [
    "clv",
    "roi",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.3.1-01",
  "skill": "2.3.1",
  "type": "single",
  "question": "A team has built agents and needs a secure runtime, memory, identity and observability to run them in production. Which service fits?",
  "options": [
   "Amazon Bedrock AgentCore",
   "Amazon Polly",
   "AWS Glue DataBrew",
   "Amazon Quick Sight dashboards"
  ],
  "answer": [
   0
  ],
  "hint": "Run agents at scale.",
  "explanation": "Bedrock AgentCore provides modular services such as Runtime, Memory, Identity, Gateway and Observability to deploy and operate agents.",
  "optionNotes": [
   "Correct: AgentCore runs agents in production.",
   "Wrong: Polly makes speech.",
   "Wrong: DataBrew prepares data.",
   "Wrong: Quick Sight builds dashboards."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html"
  ],
  "visual": {
   "use": "genai-services",
   "map": [
    "agentcore",
    null,
    null,
    "quick"
   ]
  }
 },
 {
  "id": "aif-q-2.3.1-02",
  "skill": "2.3.1",
  "type": "single",
  "question": "A developer wants an open source SDK to write AI agents in code, with a model-driven approach and MCP support. Which option fits?",
  "options": [
   "Strands Agents",
   "AWS Artifact",
   "Amazon Translate",
   "AWS Budgets"
  ],
  "answer": [
   0
  ],
  "hint": "An agent SDK.",
  "explanation": "Strands Agents is an open source SDK for building agents with a model-driven approach, with MCP integration and Bedrock support.",
  "optionNotes": [
   "Correct: Strands is an agent SDK.",
   "Wrong: Artifact holds reports.",
   "Wrong: Translate changes languages.",
   "Wrong: Budgets tracks spend."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-frameworks/strands-agents.html"
  ],
  "visual": {
   "use": "genai-services",
   "map": [
    "strands",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.3.1-03",
  "skill": "2.3.1",
  "type": "single",
  "question": "A company wants serverless access to foundation models from several providers through one API. Which service fits?",
  "options": [
   "Amazon Bedrock",
   "Amazon EC2 Dedicated Hosts",
   "Amazon Textract",
   "AWS Config"
  ],
  "answer": [
   0
  ],
  "hint": "Managed FMs.",
  "explanation": "Amazon Bedrock is a fully managed service that offers FMs from Amazon and other providers through a single API.",
  "optionNotes": [
   "Correct: Bedrock offers managed FMs.",
   "Wrong: Dedicated Hosts are servers to manage.",
   "Wrong: Textract reads documents.",
   "Wrong: Config records settings."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html"
  ],
  "visual": {
   "use": "genai-services",
   "map": [
    "bedrock",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.3.1-04",
  "skill": "2.3.1",
  "type": "multi",
  "question": "Data scientists want to pick an open source pre-trained model, fine-tune it and host it on their own endpoint. Which TWO fit? (Select TWO.)",
  "options": [
   "Amazon SageMaker JumpStart",
   "Amazon SageMaker AI",
   "Amazon Quick",
   "Amazon Polly",
   "AWS Artifact"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Pick, tune, host.",
  "explanation": "JumpStart provides the pre-trained model, and SageMaker AI fine-tunes and hosts it on an endpoint.",
  "optionNotes": [
   "Correct: JumpStart provides the model.",
   "Correct: SageMaker AI tunes and hosts it.",
   "Wrong: Quick is for business users.",
   "Wrong: Polly makes speech.",
   "Wrong: Artifact holds reports."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models.html",
   "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html"
  ],
  "visual": {
   "use": "genai-services",
   "map": [
    "jumpstart",
    "sagemaker",
    "quick",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.3.2-01",
  "skill": "2.3.2",
  "type": "single",
  "question": "A small company with no ML team builds a GenAI app by calling a managed FM API. Which advantage of AWS GenAI services is this?",
  "options": [
   "Lower barrier to entry",
   "Full control over the model weights",
   "Guaranteed correct output",
   "No need for any security settings"
  ],
  "answer": [
   0
  ],
  "hint": "No ML team needed.",
  "explanation": "Managed services let teams build GenAI apps without training models or managing infrastructure.",
  "optionNotes": [
   "Correct: a lower barrier to entry.",
   "Wrong: managed APIs do not expose weights.",
   "Wrong: outputs still need checks.",
   "Wrong: security is still the customer's job."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html"
  ],
  "visual": {
   "use": "aws-genai-benefits",
   "map": [
    "barrier",
    null,
    null,
    "shared"
   ]
  }
 },
 {
  "id": "aif-q-2.3.2-02",
  "skill": "2.3.2",
  "type": "single",
  "question": "A team launches a GenAI feature in three weeks instead of six months by using managed services. Which advantage is this?",
  "options": [
   "Speed to market",
   "Interpretability",
   "Nondeterminism",
   "Model drift"
  ],
  "answer": [
   0
  ],
  "hint": "Faster launch.",
  "explanation": "Managed GenAI services shorten the time from idea to production.",
  "optionNotes": [
   "Correct: speed to market.",
   "Wrong: interpretability is about explanations.",
   "Wrong: this is a model weakness.",
   "Wrong: drift is a model change."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html"
  ],
  "visual": {
   "use": "aws-genai-benefits",
   "map": [
    "speed",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.3.2-03",
  "skill": "2.3.2",
  "type": "single",
  "question": "A startup pays only for the tokens it uses instead of buying GPU servers. Which advantage is this?",
  "options": [
   "Cost-effectiveness",
   "Data residency",
   "Higher latency",
   "Model transparency"
  ],
  "answer": [
   0
  ],
  "hint": "Pay per use.",
  "explanation": "Pay-per-use pricing avoids upfront hardware costs.",
  "optionNotes": [
   "Correct: pay-per-use saves money.",
   "Wrong: residency is about location.",
   "Wrong: higher latency is not an advantage.",
   "Wrong: transparency is about explanations."
  ],
  "refs": [
   "https://aws.amazon.com/bedrock/pricing/"
  ],
  "visual": {
   "use": "aws-genai-benefits",
   "map": [
    "costeff",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.3.2-04",
  "skill": "2.3.2",
  "type": "multi",
  "question": "Which TWO are advantages of using AWS managed GenAI services? (Select TWO.)",
  "options": [
   "Access to many models without ML expertise",
   "No infrastructure to provision for the models",
   "No need to configure access control",
   "Outputs that never need review",
   "Unlimited free usage"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Accessible and efficient.",
  "explanation": "Managed services are accessible and remove infrastructure work. Access control, review and costs still apply.",
  "optionNotes": [
   "Correct: accessibility.",
   "Correct: efficiency.",
   "Wrong: IAM is still needed.",
   "Wrong: outputs can be wrong.",
   "Wrong: usage is billed."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html"
  ],
  "visual": {
   "use": "aws-genai-benefits",
   "map": [
    "access",
    "barrier",
    "shared",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.3.3-01",
  "skill": "2.3.3",
  "type": "single",
  "question": "A legal firm worries that its prompts could be used to train a public model. What does Amazon Bedrock state?",
  "options": [
   "Your content is not used to improve base models or shared with providers",
   "All prompts are shared with the model providers so they can improve future versions of their models",
   "Prompts are published to a public dataset",
   "Only prompts written in English are protected from being used for training"
  ],
  "answer": [
   0
  ],
  "hint": "Your data stays yours.",
  "explanation": "With Amazon Bedrock, your content is not used to improve the base models and is not shared with any model providers.",
  "optionNotes": [
   "Correct: this is the Bedrock statement.",
   "Wrong: prompts are not shared with providers.",
   "Wrong: prompts are not published.",
   "Wrong: protection does not depend on language."
  ],
  "refs": [
   "https://aws.amazon.com/bedrock/faqs/"
  ],
  "visual": {
   "use": "aws-genai-benefits",
   "map": [
    "security",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.3.3-02",
  "skill": "2.3.3",
  "type": "single",
  "question": "Under the shared responsibility model for Amazon Bedrock, who decides which users can call a model?",
  "options": [
   "The customer, with IAM permissions",
   "AWS, for every customer account by default",
   "The model provider that built the model",
   "No one; access is open"
  ],
  "answer": [
   0
  ],
  "hint": "Security in the cloud.",
  "explanation": "AWS secures the infrastructure; the customer controls access to its resources with IAM.",
  "optionNotes": [
   "Correct: the customer manages IAM access.",
   "Wrong: AWS does not choose your users.",
   "Wrong: providers have no access to your account.",
   "Wrong: access must be granted."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html"
  ],
  "visual": {
   "use": "aws-genai-benefits",
   "map": [
    "shared",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.3.3-03",
  "skill": "2.3.3",
  "type": "single",
  "question": "A company in a regulated industry must confirm that its GenAI service meets standards such as SOC and ISO. What helps?",
  "options": [
   "Bedrock is in scope for programs such as SOC and ISO",
   "Bedrock is exempt from all audits because it is a managed service",
   "Compliance is handled by the model provider only",
   "Turning off encryption"
  ],
  "answer": [
   0
  ],
  "hint": "Compliance programs.",
  "explanation": "Amazon Bedrock is in scope for common compliance standards such as SOC and ISO; reports are available in AWS Artifact.",
  "optionNotes": [
   "Correct: Bedrock is in scope for these programs.",
   "Wrong: it is audited, not exempt.",
   "Wrong: AWS and the customer share compliance.",
   "Wrong: encryption supports compliance."
  ],
  "refs": [
   "https://aws.amazon.com/bedrock/faqs/"
  ],
  "visual": {
   "use": "aws-genai-benefits",
   "map": [
    "compliance",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.3.3-04",
  "skill": "2.3.3",
  "type": "multi",
  "question": "Which TWO AWS features help make a GenAI application safer and more secure? (Select TWO.)",
  "options": [
   "Amazon Bedrock Guardrails to filter harmful content",
   "Encryption of data in transit and at rest",
   "Letting model providers read all prompts",
   "Turning off CloudTrail logging",
   "Storing prompts in a public S3 bucket"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Safety and security controls.",
  "explanation": "Guardrails filter harmful content and encryption protects data. The other options weaken security.",
  "optionNotes": [
   "Correct: safety control.",
   "Correct: security control.",
   "Wrong: providers do not get access.",
   "Wrong: logging should stay on.",
   "Wrong: public buckets expose data."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
   "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html"
  ],
  "visual": {
   "use": "aws-genai-benefits",
   "map": [
    "safety",
    "security",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.3.4-01",
  "skill": "2.3.4",
  "type": "single",
  "question": "A chat app has steady, predictable, high-volume traffic on one model. Which Amazon Bedrock option can fit this pattern?",
  "options": [
   "Provisioned Throughput",
   "Batch inference",
   "The Flex service tier",
   "A free trial"
  ],
  "answer": [
   0
  ],
  "hint": "Steady volume, reserved capacity.",
  "explanation": "Provisioned Throughput buys a fixed level of throughput for a model, which suits steady, high-volume traffic.",
  "optionNotes": [
   "Correct: fixed throughput for steady traffic.",
   "Wrong: batch is for offline jobs.",
   "Wrong: Flex may take longer to process.",
   "Wrong: trials are not a production option."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html"
  ],
  "visual": {
   "use": "bedrock-inference-options",
   "map": [
    "pt",
    "batch",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.3.4-02",
  "skill": "2.3.4",
  "type": "single",
  "question": "An app has sudden traffic bursts and needs higher throughput and availability without any commitment. Which Bedrock option fits?",
  "options": [
   "Cross-Region inference",
   "Provisioned Throughput with a 6-month term",
   "Batch inference",
   "A self-hosted GPU cluster"
  ],
  "answer": [
   0
  ],
  "hint": "Route across Regions.",
  "explanation": "Cross-Region inference routes requests to other Regions in a geography for more throughput, with no commitment.",
  "optionNotes": [
   "Correct: cross-Region inference absorbs bursts.",
   "Wrong: a 6-month term is a commitment.",
   "Wrong: batch is for offline work.",
   "Wrong: self-hosting adds management and cost."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html"
  ],
  "visual": {
   "use": "bedrock-inference-options",
   "map": [
    "cris",
    "pt",
    "batch",
    null
   ]
  }
 },
 {
  "id": "aif-q-2.3.4-03",
  "skill": "2.3.4",
  "type": "single",
  "question": "A team runs nightly evaluations where no user waits for results. How can it lower cost?",
  "options": [
   "Use the Flex tier or batch inference",
   "Use the Priority tier for every job",
   "Raise the maximum output length",
   "Add more examples to every prompt it sends"
  ],
  "answer": [
   0
  ],
  "hint": "Cheaper for work that can wait.",
  "explanation": "The Flex tier and batch inference have lower prices for work that can wait.",
  "optionNotes": [
   "Correct: Flex and batch cost less.",
   "Wrong: Priority costs more.",
   "Wrong: longer output costs more.",
   "Wrong: more examples add input tokens."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html",
   "https://aws.amazon.com/bedrock/pricing/"
  ],
  "visual": {
   "use": "service-tiers",
   "map": [
    "flex",
    "priority",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-2.3.4-04",
  "skill": "2.3.4",
  "type": "multi",
  "question": "Which TWO choices usually INCREASE the cost of a GenAI workload on Amazon Bedrock? (Select TWO.)",
  "options": [
   "Choosing the Priority tier for preferential processing",
   "Training and hosting a custom fine-tuned model",
   "Moving background jobs to batch inference",
   "Using the Flex tier for work that can wait",
   "Shortening prompts"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Speed and customization cost more.",
  "explanation": "Priority processing has a higher price, and custom models add training and hosting costs. Batch, Flex and shorter prompts lower cost.",
  "optionNotes": [
   "Correct: Priority costs more.",
   "Correct: custom models add cost.",
   "Wrong: batch lowers cost.",
   "Wrong: Flex lowers cost.",
   "Wrong: fewer tokens lower cost."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html",
   "https://aws.amazon.com/bedrock/pricing/"
  ],
  "visual": {
   "use": "service-tiers",
   "map": [
    "priority",
    null,
    null,
    "flex",
    null
   ]
  }
 }
]);
