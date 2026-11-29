addQuestions([
 {
  "id": "aif-q-4.2.1-01",
  "skill": "4.2.1",
  "type": "single",
  "question": "Which model is the most transparent, meaning people can follow how inputs lead to the output?",
  "options": [
   "A small decision tree",
   "A large deep neural network",
   "A large language model with billions of parameters",
   "An ensemble of 500 deep networks"
  ],
  "answer": [
   0
  ],
  "hint": "You can follow the rules.",
  "explanation": "Simple models such as decision trees and linear models are transparent; their logic can be read directly.",
  "optionNotes": [
   "Correct: a decision tree is easy to follow.",
   "Wrong: deep networks are hard to interpret.",
   "Wrong: LLMs are opaque.",
   "Wrong: large ensembles are opaque."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "transparency",
   "map": [
    "transparent",
    "opaque",
    "opaque",
    "opaque"
   ]
  }
 },
 {
  "id": "aif-q-4.2.1-02",
  "skill": "4.2.1",
  "type": "single",
  "question": "Why is a large foundation model considered a black box?",
  "options": [
   "Its reasons are hard to see",
   "It cannot produce any text without a template",
   "Its outputs are always identical",
   "It has no parameters at all"
  ],
  "answer": [
   0
  ],
  "hint": "Hidden reasoning.",
  "explanation": "Large neural models have billions of parameters, so it is hard to explain exactly why they give an answer.",
  "optionNotes": [
   "Correct: its reasoning is hard to see.",
   "Wrong: FMs produce text.",
   "Wrong: outputs can vary.",
   "Wrong: FMs have billions of parameters."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "transparency",
   "map": [
    "opaque",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.2.1-03",
  "skill": "4.2.1",
  "type": "single",
  "question": "A regulator requires that every loan decision can be explained with the factors behind it. Which model type fits more easily?",
  "options": [
   "A transparent model such as a linear or tree model",
   "A large opaque model with no explanation tools",
   "A model chosen only for the highest benchmark score",
   "A model whose design is kept secret"
  ],
  "answer": [
   0
  ],
  "hint": "Explainable by design.",
  "explanation": "Transparent models make it easy to show the factors behind each decision.",
  "optionNotes": [
   "Correct: transparent models are easy to explain.",
   "Wrong: opaque models need extra tools.",
   "Wrong: a score does not explain decisions.",
   "Wrong: secrecy blocks explanation."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "transparency",
   "map": [
    "transparent",
    "opaque",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.2.1-04",
  "skill": "4.2.1",
  "type": "multi",
  "question": "Which TWO statements about transparent and explainable models are true? (Select TWO.)",
  "options": [
   "People can understand how a transparent model reaches its output",
   "Opaque models often need extra tools to explain their outputs",
   "Opaque models are always less accurate",
   "Transparent models cannot be used in production",
   "Explainability only matters for image models"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Understand versus explain afterward.",
  "explanation": "Transparent models can be understood directly; opaque models need tools such as feature attributions. Accuracy varies by task.",
  "optionNotes": [
   "Correct: correct.",
   "Correct: correct.",
   "Wrong: opaque models are often more accurate.",
   "Wrong: transparent models are widely used.",
   "Wrong: explainability matters for all models."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "transparency",
   "map": [
    "transparent",
    "opaque",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.2.2-01",
  "skill": "4.2.2",
  "type": "single",
  "question": "A company wants one place to record a model's intended use, risk rating, training details and evaluation results. Which tool fits?",
  "options": [
   "Amazon SageMaker Model Cards",
   "Amazon CloudFront distributions",
   "AWS Budgets",
   "Amazon Polly voices for reports"
  ],
  "answer": [
   0
  ],
  "hint": "Document the model.",
  "explanation": "SageMaker Model Cards document key details about a model for governance, audits and reporting.",
  "optionNotes": [
   "Correct: Model Cards document models.",
   "Wrong: CloudFront delivers content.",
   "Wrong: Budgets tracks spend.",
   "Wrong: Polly makes speech."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html"
  ],
  "visual": {
   "use": "transparency",
   "map": [
    "cards",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.2.2-02",
  "skill": "4.2.2",
  "type": "single",
  "question": "A team wants measured scores of how a Bedrock model performs on quality and safety so stakeholders can see its behavior. Which tool fits?",
  "options": [
   "Amazon Bedrock Evaluations",
   "AWS Artifact",
   "Amazon Inspector",
   "Amazon S3 Glacier"
  ],
  "answer": [
   0
  ],
  "hint": "Measure behavior.",
  "explanation": "Bedrock Evaluations produce scores and metrics that show how a model performs.",
  "optionNotes": [
   "Correct: Evaluations measure behavior.",
   "Wrong: Artifact holds AWS compliance reports.",
   "Wrong: Inspector scans for vulnerabilities.",
   "Wrong: Glacier archives data."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html"
  ],
  "visual": {
   "use": "transparency",
   "map": [
    "evals",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.2.2-03",
  "skill": "4.2.2",
  "type": "single",
  "question": "How do open source models help with transparency?",
  "options": [
   "Others can inspect weights, data and licenses",
   "They never need evaluation before they are used",
   "They are always the most accurate",
   "They hide how they were trained"
  ],
  "answer": [
   0
  ],
  "hint": "Others can look inside.",
  "explanation": "Open models, data and licenses let others inspect and audit them.",
  "optionNotes": [
   "Correct: openness allows inspection.",
   "Wrong: they still need evaluation.",
   "Wrong: accuracy varies.",
   "Wrong: openness is the opposite of hiding."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models.html"
  ],
  "visual": {
   "use": "transparency",
   "map": [
    "open",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.2.2-04",
  "skill": "4.2.2",
  "type": "multi",
  "question": "Which TWO help show stakeholders how a model works and performs? (Select TWO.)",
  "options": [
   "SageMaker Model Cards",
   "Amazon Bedrock Evaluations",
   "Amazon CloudFront",
   "AWS Budgets",
   "Amazon VPC"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Document and measure.",
  "explanation": "Model Cards document the model and Bedrock Evaluations measure its behavior.",
  "optionNotes": [
   "Correct: documentation.",
   "Correct: measurement.",
   "Wrong: content delivery.",
   "Wrong: cost tracking.",
   "Wrong: networking."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html",
   "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html"
  ],
  "visual": {
   "use": "transparency",
   "map": [
    "cards",
    "evals",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.2.3-01",
  "skill": "4.2.3",
  "type": "single",
  "question": "A simple, explainable model is less accurate than a complex model on the same task. What is this tradeoff?",
  "options": [
   "Interpretability versus performance",
   "Cost versus storage in Amazon S3",
   "Latency versus encryption at rest",
   "Tokens versus Regions"
  ],
  "answer": [
   0
  ],
  "hint": "Explain it or maximize accuracy.",
  "explanation": "More interpretable models can be easier to trust but may perform worse; teams measure both to choose.",
  "optionNotes": [
   "Correct: interpretability versus performance.",
   "Wrong: not this tradeoff.",
   "Wrong: not this tradeoff.",
   "Wrong: not this tradeoff."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "transparency",
   "map": [
    "transparent",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.2.3-02",
  "skill": "4.2.3",
  "type": "single",
  "question": "Publishing every detail of a safety filter could help attackers get around it. What tradeoff does this show?",
  "options": [
   "Transparency versus safety",
   "Accuracy versus recall",
   "Batch versus real-time",
   "Labels versus clusters"
  ],
  "answer": [
   0
  ],
  "hint": "Openness can help misuse.",
  "explanation": "Full openness helps audits but can expose details that help misuse, so teams balance transparency with safety.",
  "optionNotes": [
   "Correct: transparency versus safety.",
   "Wrong: metric tradeoff.",
   "Wrong: inference tradeoff.",
   "Wrong: learning type."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "transparency",
   "map": [
    "open",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.2.3-03",
  "skill": "4.2.3",
  "type": "single",
  "question": "How should a team decide between a more interpretable model and a more accurate one?",
  "options": [
   "Measure both against the use case",
   "Always pick the most accurate model, whatever the use case",
   "Always pick the simplest model",
   "Pick the model with the most parameters"
  ],
  "answer": [
   0
  ],
  "hint": "Measure, then decide.",
  "explanation": "The right balance depends on the use case: regulated decisions may need explanations, others may need accuracy.",
  "optionNotes": [
   "Correct: measure both.",
   "Wrong: accuracy alone ignores explanation needs.",
   "Wrong: simplicity alone may hurt results.",
   "Wrong: size is not the goal."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "transparency",
   "map": [
    "transparent",
    "opaque",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.2.3-04",
  "skill": "4.2.3",
  "type": "multi",
  "question": "Which TWO statements describe tradeoffs between model safety and transparency? (Select TWO.)",
  "options": [
   "More interpretable models can perform worse on complex tasks",
   "Sharing full details of safety controls can help people bypass them",
   "Transparency always makes models less safe",
   "Safety controls make models fully explainable",
   "Interpretability and performance never conflict"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Balances, not absolutes.",
  "explanation": "Interpretability can cost performance, and full openness can aid misuse. Absolute statements are wrong.",
  "optionNotes": [
   "Correct: correct.",
   "Correct: correct.",
   "Wrong: not always.",
   "Wrong: safety controls do not explain models.",
   "Wrong: they can conflict."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "transparency",
   "map": [
    "transparent",
    "open",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.2.4-01",
  "skill": "4.2.4",
  "type": "single",
  "question": "A bank's AI assistant labels its answers as AI-generated and shows the main reasons for each loan decision. Which principle is this?",
  "options": [
   "AI decision transparency",
   "Model distillation",
   "Data poisoning",
   "Prompt caching"
  ],
  "answer": [
   0
  ],
  "hint": "Users understand the AI.",
  "explanation": "Human-centered design tells users they are dealing with AI and explains its decisions.",
  "optionNotes": [
   "Correct: decision transparency.",
   "Wrong: distillation makes smaller models.",
   "Wrong: poisoning is an attack.",
   "Wrong: caching saves cost."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "human-centered",
   "map": [
    "why",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.2.4-02",
  "skill": "4.2.4",
  "type": "single",
  "question": "An app lets users rate answers and report problems, and the team reviews this input. Which principle is this?",
  "options": [
   "User feedback mechanisms",
   "Overfitting to user ratings",
   "Batch inference",
   "Chunking"
  ],
  "answer": [
   0
  ],
  "hint": "Users can respond.",
  "explanation": "Feedback mechanisms let users rate and report outputs so the system can improve.",
  "optionNotes": [
   "Correct: feedback mechanisms.",
   "Wrong: overfitting is a training issue.",
   "Wrong: batch makes predictions.",
   "Wrong: chunking splits documents."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "human-centered",
   "map": [
    "feedback",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.2.4-03",
  "skill": "4.2.4",
  "type": "single",
  "question": "A RAG assistant shows the source documents behind each answer. How does this help users?",
  "options": [
   "They can check the source",
   "It hides how the answer was made from users",
   "It removes the need for any review",
   "It lowers token prices"
  ],
  "answer": [
   0
  ],
  "hint": "Show your sources.",
  "explanation": "Citations let users verify answers, which builds trust and makes decisions more transparent.",
  "optionNotes": [
   "Correct: users can verify.",
   "Wrong: citations reveal, not hide.",
   "Wrong: review is still useful.",
   "Wrong: citations do not change pricing."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html"
  ],
  "visual": {
   "use": "human-centered",
   "map": [
    "why",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.2.4-04",
  "skill": "4.2.4",
  "type": "multi",
  "question": "Which TWO are principles of human-centered design for explainable AI? (Select TWO.)",
  "options": [
   "Let users give feedback on outputs",
   "Let a person review and override important AI decisions",
   "Hide that answers are AI-generated",
   "Remove all explanations to keep the screen clean",
   "Block users from reporting problems"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "People stay in control.",
  "explanation": "Feedback and human override keep people informed and in control. Hiding AI use or explanations does the opposite.",
  "optionNotes": [
   "Correct: a principle.",
   "Correct: a principle.",
   "Wrong: the opposite of transparency.",
   "Wrong: explanations build trust.",
   "Wrong: reports help improve the system."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "human-centered",
   "map": [
    "feedback",
    "override",
    "disclose",
    "why",
    null
   ]
  }
 }
]);
