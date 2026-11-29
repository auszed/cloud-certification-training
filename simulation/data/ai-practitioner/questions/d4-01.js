addQuestions([
 {
  "id": "aif-q-4.1.1-01",
  "skill": "4.1.1",
  "type": "single",
  "question": "A loan model approves applicants from one group less often than others with the same risk. Which responsible AI dimension is at stake?",
  "options": [
   "Fairness",
   "Controllability",
   "Latency",
   "Cost"
  ],
  "answer": [
   0
  ],
  "hint": "Impact on groups of people.",
  "explanation": "Fairness considers how the system affects different groups of people.",
  "optionNotes": [
   "Correct: fairness.",
   "Wrong: controllability is about steering behavior.",
   "Wrong: latency is speed.",
   "Wrong: cost is not a responsible AI dimension."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "rai-dimensions",
   "map": [
    "fairness",
    "control",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.1-02",
  "skill": "4.1.1",
  "type": "single",
  "question": "A model must keep giving correct answers even when users send strange or deliberately tricky inputs. Which dimension is this?",
  "options": [
   "Veracity and robustness",
   "Transparency",
   "Fairness",
   "Explainability"
  ],
  "answer": [
   0
  ],
  "hint": "Correct under pressure.",
  "explanation": "Veracity and robustness mean correct outputs even with unexpected or adversarial inputs.",
  "optionNotes": [
   "Correct: veracity and robustness.",
   "Wrong: transparency is about informed choices.",
   "Wrong: fairness is about groups.",
   "Wrong: explainability is about reasons."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "rai-dimensions",
   "map": [
    "veracity",
    "transparency",
    "fairness",
    "explain"
   ]
  }
 },
 {
  "id": "aif-q-4.1.1-03",
  "skill": "4.1.1",
  "type": "single",
  "question": "A company adds ways to monitor its AI system and to change or stop its behavior quickly. Which dimension does this support?",
  "options": [
   "Controllability",
   "Fairness",
   "Inclusivity of data",
   "Transparency"
  ],
  "answer": [
   0
  ],
  "hint": "Monitor and steer.",
  "explanation": "Controllability means having mechanisms to monitor and steer the AI system's behavior.",
  "optionNotes": [
   "Correct: controllability.",
   "Wrong: fairness is about groups.",
   "Wrong: inclusive data supports fairness.",
   "Wrong: transparency informs users."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "rai-dimensions",
   "map": [
    "control",
    "fairness",
    null,
    "transparency"
   ]
  }
 },
 {
  "id": "aif-q-4.1.1-04",
  "skill": "4.1.1",
  "type": "multi",
  "question": "Which TWO are dimensions of responsible AI? (Select TWO.)",
  "options": [
   "Safety",
   "Transparency",
   "Largest possible model size",
   "Lowest possible latency",
   "Highest possible temperature"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Responsible, not fast or big.",
  "explanation": "Safety and transparency are responsible AI dimensions. Model size, latency and temperature are technical choices.",
  "optionNotes": [
   "Correct: a dimension.",
   "Correct: a dimension.",
   "Wrong: a technical choice.",
   "Wrong: a performance goal.",
   "Wrong: a model setting."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "rai-dimensions",
   "map": [
    "safety",
    "transparency",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.2-01",
  "skill": "4.1.2",
  "type": "single",
  "question": "A chat app must block hateful and violent content in both user inputs and model responses. Which tool fits?",
  "options": [
   "Content filters in Bedrock Guardrails",
   "Prompt caching for repeated system prompts",
   "Provisioned Throughput",
   "Cross-Region inference to other Regions"
  ],
  "answer": [
   0
  ],
  "hint": "Filter harmful content.",
  "explanation": "Bedrock Guardrails content filters detect and block harmful categories such as hate and violence in inputs and outputs.",
  "optionNotes": [
   "Correct: content filters.",
   "Wrong: caching saves cost.",
   "Wrong: this buys capacity.",
   "Wrong: this routes requests."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html"
  ],
  "visual": {
   "use": "guardrail-policies",
   "map": [
    "content",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.2-02",
  "skill": "4.1.2",
  "type": "single",
  "question": "An assistant must remove phone numbers and email addresses from its responses. Which Guardrails policy fits?",
  "options": [
   "Sensitive information filters",
   "Denied topics",
   "Word filters for profanity",
   "Contextual grounding check"
  ],
  "answer": [
   0
  ],
  "hint": "PII handling.",
  "explanation": "Sensitive information filters detect PII such as phone numbers and can block or mask it.",
  "optionNotes": [
   "Correct: PII filters.",
   "Wrong: denied topics block subjects.",
   "Wrong: word filters block listed words.",
   "Wrong: grounding checks sources."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html"
  ],
  "visual": {
   "use": "guardrail-policies",
   "map": [
    "pii",
    "topics",
    "words",
    "grounding"
   ]
  }
 },
 {
  "id": "aif-q-4.1.2-03",
  "skill": "4.1.2",
  "type": "single",
  "question": "A RAG app must flag answers that are not supported by the retrieved documents. Which Guardrails feature fits?",
  "options": [
   "Contextual grounding check",
   "Denied topics",
   "Word filters",
   "Content filters for violence"
  ],
  "answer": [
   0
  ],
  "hint": "Supported by the source.",
  "explanation": "The contextual grounding check detects responses that are not grounded in the source or not relevant to the query.",
  "optionNotes": [
   "Correct: grounding check.",
   "Wrong: denied topics block subjects.",
   "Wrong: word filters block listed words.",
   "Wrong: content filters block harmful content."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html"
  ],
  "visual": {
   "use": "guardrail-policies",
   "map": [
    "grounding",
    "topics",
    "words",
    "content"
   ]
  }
 },
 {
  "id": "aif-q-4.1.2-04",
  "skill": "4.1.2",
  "type": "multi",
  "question": "Which TWO are policies you can configure in Amazon Bedrock Guardrails? (Select TWO.)",
  "options": [
   "Denied topics",
   "Word filters",
   "Provisioned Throughput",
   "Prompt caching",
   "Cross-Region inference"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Safety rules.",
  "explanation": "Denied topics and word filters are Guardrails policies. The others are inference and cost options.",
  "optionNotes": [
   "Correct: a policy.",
   "Correct: a policy.",
   "Wrong: capacity option.",
   "Wrong: cost option.",
   "Wrong: routing option."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html"
  ],
  "visual": {
   "use": "guardrail-policies",
   "map": [
    "topics",
    "words",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.3-01",
  "skill": "4.1.3",
  "type": "single",
  "question": "Two models meet the quality bar. One is much smaller and uses less compute. Which choice is more sustainable?",
  "options": [
   "The smaller model",
   "The larger model",
   "Both at once for every request",
   "Neither; train a new model from scratch"
  ],
  "answer": [
   0
  ],
  "hint": "Right-size it.",
  "explanation": "Choosing the smallest model that meets requirements uses less energy and compute.",
  "optionNotes": [
   "Correct: smaller uses less energy.",
   "Wrong: larger uses more compute.",
   "Wrong: running both doubles use.",
   "Wrong: training from scratch uses the most energy."
  ],
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/sustainability-pillar/sustainability-pillar.html"
  ],
  "visual": {
   "use": "rai-dimensions",
   "map": [
    null,
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.3-02",
  "skill": "4.1.3",
  "type": "single",
  "question": "Why is starting from a pre-trained model more sustainable than training a new one from scratch?",
  "options": [
   "It avoids the energy of pre-training",
   "It always gives better answers than any new model",
   "It never needs evaluation",
   "It removes the need for data governance and reviews"
  ],
  "answer": [
   0
  ],
  "hint": "Reuse instead of rebuild.",
  "explanation": "Pre-training uses huge compute. Reusing and adapting an existing model saves that energy.",
  "optionNotes": [
   "Correct: it saves the energy of pre-training.",
   "Wrong: quality must still be tested.",
   "Wrong: it still needs evaluation.",
   "Wrong: governance still applies."
  ],
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/sustainability-pillar/sustainability-pillar.html",
   "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models.html"
  ],
  "visual": {
   "use": "fm-lifecycle",
   "map": [
    "pretrain",
    null,
    "eval",
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.3-03",
  "skill": "4.1.3",
  "type": "single",
  "question": "Which practice lowers the environmental impact of running a model in production?",
  "options": [
   "Remove idle endpoints; use efficient instances",
   "Keep extra endpoints running all the time just in case of a traffic spike",
   "Retrain from scratch every week",
   "Always use the largest instance type"
  ],
  "answer": [
   0
  ],
  "hint": "Use only what you need.",
  "explanation": "Removing idle resources and choosing efficient hardware reduces energy use.",
  "optionNotes": [
   "Correct: less waste.",
   "Wrong: idle resources waste energy.",
   "Wrong: frequent full retraining wastes energy.",
   "Wrong: oversized instances waste energy."
  ],
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/sustainability-pillar/sustainability-pillar.html"
  ],
  "visual": {
   "use": "inference-types",
   "map": [
    "serverless",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.3-04",
  "skill": "4.1.3",
  "type": "multi",
  "question": "Which TWO are responsible, sustainable practices when selecting a model? (Select TWO.)",
  "options": [
   "Choose the smallest model that meets requirements",
   "Adapt an existing model instead of pre-training a new one",
   "Always choose the largest model",
   "Retrain from scratch every week",
   "Keep idle endpoints running"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Less compute.",
  "explanation": "Right-sized models and reuse reduce energy use. The other options waste compute.",
  "optionNotes": [
   "Correct: sustainable.",
   "Correct: sustainable.",
   "Wrong: wastes compute.",
   "Wrong: wastes compute.",
   "Wrong: wastes compute."
  ],
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/sustainability-pillar/sustainability-pillar.html"
  ],
  "visual": {
   "use": "fm-lifecycle",
   "map": [
    null,
    "finetune",
    null,
    "pretrain",
    "deploy"
   ]
  }
 },
 {
  "id": "aif-q-4.1.4-01",
  "skill": "4.1.4",
  "type": "single",
  "question": "A generated logo looks very similar to a well-known protected design. Which legal risk is this?",
  "options": [
   "Intellectual property infringement",
   "Data drift in the training set",
   "Underfitting",
   "High latency of the image model"
  ],
  "answer": [
   0
  ],
  "hint": "Protected work.",
  "explanation": "Output that copies protected work can lead to intellectual property infringement claims.",
  "optionNotes": [
   "Correct: IP infringement.",
   "Wrong: drift is a data change.",
   "Wrong: underfitting is a training issue.",
   "Wrong: latency is speed."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/generative-ai/"
  ],
  "visual": {
   "use": "genai-legal-risks",
   "map": [
    "ip",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.4-02",
  "skill": "4.1.4",
  "type": "single",
  "question": "A chatbot invents a refund rule, and a customer loses money acting on it. Which risks does this show?",
  "options": [
   "Hallucination leading to end-user harm",
   "Overfitting on the chatbot's training data",
   "Low throughput",
   "A cold start on the endpoint"
  ],
  "answer": [
   0
  ],
  "hint": "Made-up answer, real harm.",
  "explanation": "Hallucinated answers can harm users who act on them and create liability for the company.",
  "optionNotes": [
   "Correct: hallucination and end-user risk.",
   "Wrong: overfitting is a training issue.",
   "Wrong: throughput is capacity.",
   "Wrong: a cold start is a delay."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/generative-ai/"
  ],
  "visual": {
   "use": "genai-legal-risks",
   "map": [
    "halluc",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.4-03",
  "skill": "4.1.4",
  "type": "single",
  "question": "A screening tool suggests fewer interviews for applicants from one group. Which risk is this?",
  "options": [
   "Biased model outputs",
   "Prompt caching",
   "Token-based pricing",
   "Data encryption"
  ],
  "answer": [
   0
  ],
  "hint": "Unfair results.",
  "explanation": "Biased outputs can cause unfair treatment and discrimination claims.",
  "optionNotes": [
   "Correct: biased outputs.",
   "Wrong: caching is a cost feature.",
   "Wrong: pricing is a cost model.",
   "Wrong: encryption protects data."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "genai-legal-risks",
   "map": [
    "bias",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.4-04",
  "skill": "4.1.4",
  "type": "multi",
  "question": "Which TWO are legal or business risks of generative AI? (Select TWO.)",
  "options": [
   "Loss of customer trust after an offensive answer",
   "Intellectual property infringement claims",
   "Lower GPU costs",
   "Faster responses",
   "Shorter prompts"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Risks, not benefits.",
  "explanation": "Offensive output can damage trust, and copied content can lead to IP claims. The others are not risks.",
  "optionNotes": [
   "Correct: a risk.",
   "Correct: a risk.",
   "Wrong: a benefit.",
   "Wrong: a benefit.",
   "Wrong: a cost saving."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/generative-ai/"
  ],
  "visual": {
   "use": "genai-legal-risks",
   "map": [
    "trust",
    "ip",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.5-01",
  "skill": "4.1.5",
  "type": "single",
  "question": "A face recognition dataset has photos mostly of people from one age group and skin tone. What is the problem?",
  "options": [
   "It is not inclusive or diverse",
   "The dataset is too balanced across groups",
   "The dataset is encrypted",
   "The dataset is too small to store in Amazon S3"
  ],
  "answer": [
   0
  ],
  "hint": "Who is in the data.",
  "explanation": "Datasets should include the groups the model will serve; otherwise the model performs worse for others.",
  "optionNotes": [
   "Correct: not inclusive or diverse.",
   "Wrong: it is unbalanced, not too balanced.",
   "Wrong: encryption is not the issue.",
   "Wrong: storage is not the issue."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "dataset-traits",
   "map": [
    "inclusive",
    "balanced",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.5-02",
  "skill": "4.1.5",
  "type": "single",
  "question": "In a training set, 98% of examples are \"not fraud\". What dataset characteristic is missing?",
  "options": [
   "Balance",
   "Encryption",
   "Compression",
   "Chunking"
  ],
  "answer": [
   0
  ],
  "hint": "One class dominates.",
  "explanation": "A balanced dataset keeps one class or group from far outnumbering the others.",
  "optionNotes": [
   "Correct: balance.",
   "Wrong: encryption protects data.",
   "Wrong: compression saves space.",
   "Wrong: chunking splits documents."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "dataset-traits",
   "map": [
    "balanced",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.5-03",
  "skill": "4.1.5",
  "type": "single",
  "question": "A team builds its dataset only from reviewed, licensed and trusted sources instead of scraping random websites. Which characteristic is this?",
  "options": [
   "Curated data sources",
   "Unlabeled data",
   "Data drift",
   "Time-series data"
  ],
  "answer": [
   0
  ],
  "hint": "Trusted origin.",
  "explanation": "Curated sources reduce errors, toxic content and licensing problems.",
  "optionNotes": [
   "Correct: curated sources.",
   "Wrong: labels are a separate topic.",
   "Wrong: drift is a data change.",
   "Wrong: time-series is a data type."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "dataset-traits",
   "map": [
    "curated",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.5-04",
  "skill": "4.1.5",
  "type": "multi",
  "question": "Which TWO are characteristics of a responsible training dataset? (Select TWO.)",
  "options": [
   "Inclusive and diverse",
   "Balanced across classes and groups",
   "Taken from only one demographic group",
   "Scraped without checking sources",
   "Full of duplicate records"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Fair data.",
  "explanation": "Responsible datasets are inclusive, diverse and balanced. The other options add bias and errors.",
  "optionNotes": [
   "Correct: a good trait.",
   "Correct: a good trait.",
   "Wrong: this adds bias.",
   "Wrong: this adds errors and risk.",
   "Wrong: duplicates skew training."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "dataset-traits",
   "map": [
    "inclusive",
    "balanced",
    null,
    "curated",
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.6-01",
  "skill": "4.1.6",
  "type": "single",
  "question": "A simple model performs poorly on both training data and new data. What is the likely problem?",
  "options": [
   "High bias (underfitting)",
   "High variance (overfitting)",
   "Too much training data",
   "A perfect fit"
  ],
  "answer": [
   0
  ],
  "hint": "Too simple.",
  "explanation": "High bias means the model is too simple to learn the patterns, so it underfits.",
  "optionNotes": [
   "Correct: underfitting.",
   "Wrong: overfitting is good on training data.",
   "Wrong: more data does not cause this.",
   "Wrong: a good fit performs well."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/overfitting/"
  ],
  "visual": {
   "use": "bias-variance",
   "map": [
    "highbias",
    "highvar",
    null,
    "goodfit"
   ]
  }
 },
 {
  "id": "aif-q-4.1.6-02",
  "skill": "4.1.6",
  "type": "single",
  "question": "A model is excellent on training data but poor on new data. What is the likely problem?",
  "options": [
   "High variance (overfitting)",
   "High bias (underfitting)",
   "Low latency at inference",
   "Balanced data"
  ],
  "answer": [
   0
  ],
  "hint": "It memorized.",
  "explanation": "High variance means the model learned the training data too closely and does not generalize.",
  "optionNotes": [
   "Correct: overfitting.",
   "Wrong: underfitting is poor on both.",
   "Wrong: latency is speed.",
   "Wrong: balance is a data trait."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/overfitting/"
  ],
  "visual": {
   "use": "bias-variance",
   "map": [
    "highvar",
    "highbias",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.6-03",
  "skill": "4.1.6",
  "type": "single",
  "question": "A model is 95% accurate overall but only 70% accurate for older customers. What does this show?",
  "options": [
   "Bias against one group",
   "A perfect model that needs no changes",
   "Low cost",
   "High throughput"
  ],
  "answer": [
   0
  ],
  "hint": "Averages hide gaps.",
  "explanation": "Overall accuracy can hide much worse results for a group, which is a form of bias.",
  "optionNotes": [
   "Correct: bias against a group.",
   "Wrong: a gap is not perfect.",
   "Wrong: cost is not shown.",
   "Wrong: throughput is not shown."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "bias-variance",
   "map": [
    "groupbias",
    "goodfit",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.6-04",
  "skill": "4.1.6",
  "type": "multi",
  "question": "Which TWO actions help reduce overfitting? (Select TWO.)",
  "options": [
   "Train on more, and more diverse, data",
   "Use a simpler model or regularization",
   "Train longer on the same small dataset",
   "Remove the validation set",
   "Test only on the training data"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Generalize better.",
  "explanation": "More diverse data and simpler models or regularization reduce overfitting. The other options make it worse or hide it.",
  "optionNotes": [
   "Correct: helps.",
   "Correct: helps.",
   "Wrong: worsens overfitting.",
   "Wrong: hides the problem.",
   "Wrong: hides the problem."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/overfitting/"
  ],
  "visual": {
   "use": "bias-variance",
   "map": [
    "highvar",
    "highvar",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.7-01",
  "skill": "4.1.7",
  "type": "single",
  "question": "A team compares a model's accuracy separately for each age group and region. What is this method?",
  "options": [
   "Subgroup analysis",
   "Prompt caching",
   "Chunking",
   "Batch inference"
  ],
  "answer": [
   0
  ],
  "hint": "Metrics per group.",
  "explanation": "Subgroup analysis compares metrics across groups to find bias.",
  "optionNotes": [
   "Correct: subgroup analysis.",
   "Wrong: caching saves cost.",
   "Wrong: chunking splits documents.",
   "Wrong: batch makes predictions."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "bias-detection",
   "map": [
    "subgroup",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.7-02",
  "skill": "4.1.7",
  "type": "single",
  "question": "Two labelers often disagree about the same examples, and some labels are wrong. What should the team analyze?",
  "options": [
   "Label quality",
   "Inference latency",
   "Token prices",
   "The context window"
  ],
  "answer": [
   0
  ],
  "hint": "Bad labels, biased model.",
  "explanation": "Analyzing label quality finds errors and inconsistent labels that can bias the model.",
  "optionNotes": [
   "Correct: label quality.",
   "Wrong: latency is speed.",
   "Wrong: prices are cost.",
   "Wrong: context is input size."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/data-labeling/"
  ],
  "visual": {
   "use": "bias-detection",
   "map": [
    "labels",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.7-03",
  "skill": "4.1.7",
  "type": "single",
  "question": "A company has people regularly review samples of model outputs for unfair or untrue content. What is this?",
  "options": [
   "A human audit",
   "Model distillation",
   "Cross-Region inference",
   "Prompt versioning"
  ],
  "answer": [
   0
  ],
  "hint": "People check outputs.",
  "explanation": "Human audits review outputs for bias, trustworthiness and truthfulness.",
  "optionNotes": [
   "Correct: a human audit.",
   "Wrong: distillation trains a model.",
   "Wrong: this routes requests.",
   "Wrong: versioning saves prompts."
  ],
  "refs": [
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "bias-detection",
   "map": [
    "audit",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-4.1.7-04",
  "skill": "4.1.7",
  "type": "multi",
  "question": "Which TWO help detect bias in an ML model? (Select TWO.)",
  "options": [
   "Standard bias metrics, such as disparate impact, per group",
   "Comparing results across subgroups",
   "Raising the temperature",
   "Adding Amazon CloudFront",
   "Setting up AWS Budgets"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Measure by group.",
  "explanation": "Standard bias metrics are formulas computed from labels and predictions for each group, and subgroup analysis compares results by group.",
  "optionNotes": [
   "Correct: bias metrics.",
   "Correct: subgroup analysis.",
   "Wrong: a model setting.",
   "Wrong: content delivery.",
   "Wrong: cost tracking."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-availability-change.html",
   "https://aws.amazon.com/ai/responsible-ai/"
  ],
  "visual": {
   "use": "bias-detection",
   "map": [
    "metrics",
    "subgroup",
    null,
    null,
    null
   ]
  }
 }
]);
