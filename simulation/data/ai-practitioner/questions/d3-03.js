addQuestions([
 {
  "id": "aif-q-3.3.1-01",
  "skill": "3.3.1",
  "type": "single",
  "question": "A bank wants a pre-trained model to learn financial vocabulary from a large set of unlabeled internal reports. Which training approach fits?",
  "options": [
   "Continued pre-training",
   "Few-shot prompting",
   "Model distillation",
   "Raising the temperature"
  ],
  "answer": [
   0
  ],
  "hint": "More unlabeled domain text.",
  "explanation": "Continued pre-training keeps training a pre-trained model on large unlabeled domain text so it absorbs that knowledge.",
  "optionNotes": [
   "Correct: continued pre-training uses unlabeled domain text.",
   "Wrong: prompting does not train.",
   "Wrong: distillation makes a smaller model.",
   "Wrong: temperature is a setting."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html"
  ],
  "visual": {
   "use": "fm-customization",
   "map": [
    "cpt",
    "prompt",
    "distill",
    null
   ]
  }
 },
 {
  "id": "aif-q-3.3.1-02",
  "skill": "3.3.1",
  "type": "single",
  "question": "A team has 5,000 labeled prompt-and-response pairs and wants the model to follow its exact output style. Which approach fits?",
  "options": [
   "Fine-tuning",
   "Pre-training from scratch",
   "Zero-shot prompting",
   "Chunking"
  ],
  "answer": [
   0
  ],
  "hint": "Labeled examples for a task.",
  "explanation": "Fine-tuning trains a pre-trained model on labeled examples so it learns task-specific behavior and style.",
  "optionNotes": [
   "Correct: fine-tuning uses labeled pairs.",
   "Wrong: pre-training needs huge data.",
   "Wrong: zero-shot has no examples.",
   "Wrong: chunking splits documents."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html"
  ],
  "visual": {
   "use": "fm-customization",
   "map": [
    "sft",
    "cpt",
    "prompt",
    null
   ]
  }
 },
 {
  "id": "aif-q-3.3.1-03",
  "skill": "3.3.1",
  "type": "single",
  "question": "What is the main difference between pre-training and fine-tuning?",
  "options": [
   "Pre-training is broad; fine-tuning adapts it",
   "They are the same process with two different names",
   "Fine-tuning always uses more data than pre-training",
   "Pre-training needs labels for every example"
  ],
  "answer": [
   0
  ],
  "hint": "Broad first, specific second.",
  "explanation": "Pre-training builds general knowledge from massive unlabeled data. Fine-tuning starts from that model and adapts it with less labeled data.",
  "optionNotes": [
   "Correct: this is the difference.",
   "Wrong: they are different steps.",
   "Wrong: fine-tuning uses far less data.",
   "Wrong: pre-training mostly uses unlabeled data."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/foundation-models/"
  ],
  "visual": {
   "use": "fm-lifecycle",
   "map": [
    "pretrain",
    null,
    "finetune",
    null
   ]
  }
 },
 {
  "id": "aif-q-3.3.1-04",
  "skill": "3.3.1",
  "type": "multi",
  "question": "Which TWO statements about training foundation models are true? (Select TWO.)",
  "options": [
   "Distillation trains a smaller student model from a larger teacher model",
   "Continued pre-training uses unlabeled domain data",
   "Fine-tuning needs no data",
   "Pre-training is the cheapest way to get a model",
   "Distillation makes the model larger"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Teacher and student; more domain text.",
  "explanation": "Distillation creates a smaller student model, and continued pre-training uses unlabeled domain text. Fine-tuning needs data, and pre-training costs the most.",
  "optionNotes": [
   "Correct: correct.",
   "Correct: correct.",
   "Wrong: fine-tuning needs examples.",
   "Wrong: pre-training costs the most.",
   "Wrong: the student is smaller."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html",
   "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html"
  ],
  "visual": {
   "use": "fm-customization",
   "map": [
    "distill",
    "cpt",
    "sft",
    null,
    "distill"
   ]
  }
 },
 {
  "id": "aif-q-3.3.2-01",
  "skill": "3.3.2",
  "type": "single",
  "question": "A team trains a model on examples of requests and ideal answers so it follows instructions better. What is this method called?",
  "options": [
   "Instruction tuning",
   "Transfer of embeddings",
   "Chunking",
   "Negative prompting"
  ],
  "answer": [
   0
  ],
  "hint": "Learn to follow instructions.",
  "explanation": "Instruction tuning fine-tunes a model on instruction and response examples.",
  "optionNotes": [
   "Correct: instruction tuning.",
   "Wrong: this is not a fine-tuning method.",
   "Wrong: chunking splits documents.",
   "Wrong: negative prompts say what to avoid."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-fine-tuning.html"
  ],
  "visual": {
   "use": "finetune-methods",
   "map": [
    "instruction",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.3.2-02",
  "skill": "3.3.2",
  "type": "single",
  "question": "A hospital wants a model that uses medical terms correctly. Which fine-tuning method fits?",
  "options": [
   "Domain adaptation",
   "Zero-shot prompting",
   "Lowering the maximum length",
   "Prompt caching"
  ],
  "answer": [
   0
  ],
  "hint": "Specialize in a field.",
  "explanation": "Domain adaptation fine-tunes a model on data from one field so it learns its terms and style.",
  "optionNotes": [
   "Correct: domain adaptation specializes the model.",
   "Wrong: prompting does not train.",
   "Wrong: length does not teach terms.",
   "Wrong: caching saves cost."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-fine-tuning.html"
  ],
  "visual": {
   "use": "finetune-methods",
   "map": [
    "domain",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.3.2-03",
  "skill": "3.3.2",
  "type": "single",
  "question": "A team reuses a model trained on general images to build a defect detector with only a few hundred labeled photos. What is this?",
  "options": [
   "Transfer learning",
   "Reinforcement learning",
   "Pre-training from scratch",
   "Clustering"
  ],
  "answer": [
   0
  ],
  "hint": "Reuse what was learned.",
  "explanation": "Transfer learning reuses knowledge from one task to learn a related task with less data.",
  "optionNotes": [
   "Correct: transfer learning.",
   "Wrong: reinforcement learning uses rewards.",
   "Wrong: from scratch needs far more data.",
   "Wrong: clustering has no labels."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/transfer-learning/"
  ],
  "visual": {
   "use": "finetune-methods",
   "map": [
    "transfer",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.3.2-04",
  "skill": "3.3.2",
  "type": "multi",
  "question": "Which TWO methods change the model's weights to specialize it? (Select TWO.)",
  "options": [
   "Instruction tuning",
   "Domain adaptation",
   "Few-shot prompting",
   "RAG",
   "Raising the temperature"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Training methods.",
  "explanation": "Instruction tuning and domain adaptation are fine-tuning methods. Prompting, RAG and temperature do not change weights.",
  "optionNotes": [
   "Correct: fine-tuning.",
   "Correct: fine-tuning.",
   "Wrong: only changes the prompt.",
   "Wrong: only adds context.",
   "Wrong: a setting."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-fine-tuning.html"
  ],
  "visual": {
   "use": "finetune-methods",
   "map": [
    "instruction",
    "domain",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.3.3-01",
  "skill": "3.3.3",
  "type": "single",
  "question": "A fine-tuning dataset has examples only from customers in one country, but the model will serve customers worldwide. What is the problem?",
  "options": [
   "The data is not representative",
   "The data is too clean",
   "The data has too few duplicates",
   "The data is encrypted"
  ],
  "answer": [
   0
  ],
  "hint": "Who the data covers.",
  "explanation": "Training data should represent all the users and cases the model will serve.",
  "optionNotes": [
   "Correct: the data does not cover all users.",
   "Wrong: clean data is good.",
   "Wrong: duplicates should be removed.",
   "Wrong: encryption does not affect coverage."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-fine-tuning.html"
  ],
  "visual": {
   "use": "finetune-data",
   "map": [
    "represent",
    "curation",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.3.3-02",
  "skill": "3.3.3",
  "type": "single",
  "question": "Before fine-tuning, a team removes duplicate, wrong and low-quality examples. What is this step?",
  "options": [
   "Data curation",
   "Data poisoning",
   "Inference",
   "Prompt caching"
  ],
  "answer": [
   0
  ],
  "hint": "Clean the set.",
  "explanation": "Data curation keeps only accurate, high-quality examples.",
  "optionNotes": [
   "Correct: curation cleans data.",
   "Wrong: poisoning adds bad data.",
   "Wrong: inference uses a model.",
   "Wrong: caching reuses prompts."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-fine-tuning.html"
  ],
  "visual": {
   "use": "finetune-data",
   "map": [
    "curation",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.3.3-03",
  "skill": "3.3.3",
  "type": "single",
  "question": "People rank several model responses from best to worst, and the rankings are used to train the model further. What is this?",
  "options": [
   "Reinforcement learning from human feedback (RLHF)",
   "Unsupervised clustering of the responses",
   "Batch inference",
   "Zero-shot prompting with a judge model"
  ],
  "answer": [
   0
  ],
  "hint": "Human preferences.",
  "explanation": "RLHF uses human rankings of outputs to train the model toward responses people prefer.",
  "optionNotes": [
   "Correct: this is RLHF.",
   "Wrong: clustering has no feedback.",
   "Wrong: batch inference makes predictions.",
   "Wrong: prompting does not train."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/reinforcement-learning-from-human-feedback/"
  ],
  "visual": {
   "use": "finetune-data",
   "map": [
    "rlhf",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.3.3-04",
  "skill": "3.3.3",
  "type": "multi",
  "question": "Which TWO practices help prepare good fine-tuning data? (Select TWO.)",
  "options": [
   "Label examples accurately and consistently",
   "Track data sources, rights and sensitive data (governance)",
   "Use as much data as possible regardless of quality",
   "Include customer personal data without consent",
   "Skip any review of the labels"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Quality and governance.",
  "explanation": "Accurate labels and governance make fine-tuning data trustworthy. Low-quality data, missing consent and no review cause problems.",
  "optionNotes": [
   "Correct: good labels.",
   "Correct: governance.",
   "Wrong: quality beats quantity.",
   "Wrong: consent is required.",
   "Wrong: labels need review."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/data-labeling/",
   "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-fine-tuning.html"
  ],
  "visual": {
   "use": "finetune-data",
   "map": [
    "labeling",
    "governance",
    "size",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.4.1-01",
  "skill": "3.4.1",
  "type": "single",
  "question": "A company must judge whether answers match its brand voice, which no metric captures well. Which evaluation approach fits?",
  "options": [
   "Human evaluation",
   "Counting output tokens",
   "Measuring latency only",
   "Checking the model's file size"
  ],
  "answer": [
   0
  ],
  "hint": "People judge nuance.",
  "explanation": "Human evaluation uses people, such as employees or subject-matter experts, to rate responses on criteria like brand voice.",
  "optionNotes": [
   "Correct: people judge brand voice.",
   "Wrong: token count is not quality.",
   "Wrong: latency is speed.",
   "Wrong: size is not quality."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-human.html"
  ],
  "visual": {
   "use": "eval-methods",
   "map": [
    "human",
    null,
    "ops",
    null
   ]
  }
 },
 {
  "id": "aif-q-3.4.1-02",
  "skill": "3.4.1",
  "type": "single",
  "question": "A team wants to compare several models on standard public tasks with known answers. What should it use?",
  "options": [
   "Benchmark datasets",
   "Prompt caching",
   "Provisioned Throughput",
   "Negative prompts"
  ],
  "answer": [
   0
  ],
  "hint": "Standard test sets.",
  "explanation": "Benchmark datasets give a common set of tasks and answers to compare models.",
  "optionNotes": [
   "Correct: benchmarks compare models.",
   "Wrong: caching saves cost.",
   "Wrong: this buys capacity.",
   "Wrong: negative prompts steer output."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-automatic.html"
  ],
  "visual": {
   "use": "eval-methods",
   "map": [
    "auto",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.4.1-03",
  "skill": "3.4.1",
  "type": "single",
  "question": "Which AWS feature runs automatic, human or judge-model evaluations of Amazon Bedrock models?",
  "options": [
   "Amazon Bedrock Evaluations",
   "AWS Artifact",
   "Amazon Inspector",
   "AWS Budgets"
  ],
  "answer": [
   0
  ],
  "hint": "Built into Bedrock.",
  "explanation": "Bedrock Evaluations supports programmatic metrics, human workers and LLM-as-a-judge evaluation jobs.",
  "optionNotes": [
   "Correct: Bedrock Evaluations does this.",
   "Wrong: Artifact holds compliance reports.",
   "Wrong: Inspector scans for vulnerabilities.",
   "Wrong: Budgets tracks spend."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html"
  ],
  "visual": {
   "use": "eval-methods",
   "map": [
    "judge",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.4.1-04",
  "skill": "3.4.1",
  "type": "multi",
  "question": "Which TWO are valid ways to evaluate a foundation model? (Select TWO.)",
  "options": [
   "Run it on benchmark datasets",
   "Have subject-matter experts rate its answers",
   "Count the GPU hours used to train it",
   "Check the model's release date",
   "Measure the size of its download"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Test quality.",
  "explanation": "Benchmarks and human review measure quality. Training hours, release date and download size do not.",
  "optionNotes": [
   "Correct: benchmarks.",
   "Correct: human evaluation.",
   "Wrong: not a quality measure.",
   "Wrong: not a quality measure.",
   "Wrong: not a quality measure."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html"
  ],
  "visual": {
   "use": "eval-methods",
   "map": [
    "auto",
    "human",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.4.2-01",
  "skill": "3.4.2",
  "type": "single",
  "question": "A team compares generated summaries with reference summaries by counting overlapping words and phrases. Which metric fits best?",
  "options": [
   "ROUGE",
   "Word error rate",
   "Cost per interaction",
   "Perplexity"
  ],
  "answer": [
   0
  ],
  "hint": "Recall-oriented overlap.",
  "explanation": "ROUGE measures overlap with reference text and is a common metric for summarization.",
  "optionNotes": [
   "Correct: ROUGE fits summaries.",
   "Wrong: WER is for speech recognition.",
   "Wrong: this is a business metric.",
   "Wrong: perplexity needs no reference."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-automatic.html"
  ],
  "visual": {
   "use": "text-metrics",
   "map": [
    "rouge",
    "wer",
    null,
    "perplexity"
   ]
  }
 },
 {
  "id": "aif-q-3.4.2-02",
  "skill": "3.4.2",
  "type": "single",
  "question": "Answers are often correct but worded differently from the references, so word-overlap scores are low. Which metric handles paraphrases better?",
  "options": [
   "BERTScore",
   "BLEU",
   "ROUGE",
   "Word count"
  ],
  "answer": [
   0
  ],
  "hint": "Meaning, not exact words.",
  "explanation": "BERTScore compares meaning using embeddings, so paraphrases still score well.",
  "optionNotes": [
   "Correct: BERTScore compares meaning.",
   "Wrong: BLEU counts word overlap.",
   "Wrong: ROUGE counts word overlap.",
   "Wrong: word count is not quality."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-automatic.html"
  ],
  "visual": {
   "use": "text-metrics",
   "map": [
    "bertscore",
    "bleu",
    "rouge",
    null
   ]
  }
 },
 {
  "id": "aif-q-3.4.2-03",
  "skill": "3.4.2",
  "type": "single",
  "question": "A team uses a second model to score each answer for helpfulness and correctness and explain each score, without reference answers. What is this?",
  "options": [
   "LLM-as-a-judge",
   "BLEU",
   "Top K sampling",
   "Chunking"
  ],
  "answer": [
   0
  ],
  "hint": "A model grades a model.",
  "explanation": "In LLM-as-a-judge, a second LLM scores responses and gives an explanation for each.",
  "optionNotes": [
   "Correct: LLM-as-a-judge.",
   "Wrong: BLEU needs references.",
   "Wrong: Top K is a parameter.",
   "Wrong: chunking splits documents."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html"
  ],
  "visual": {
   "use": "eval-methods",
   "map": [
    "judge",
    "auto",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.4.2-04",
  "skill": "3.4.2",
  "type": "multi",
  "question": "Which TWO metrics compare generated text with reference text? (Select TWO.)",
  "options": [
   "ROUGE",
   "BLEU",
   "Latency",
   "Temperature",
   "Cost per interaction"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Overlap with references.",
  "explanation": "ROUGE (common for summaries) and BLEU (common for translation) compare output with references.",
  "optionNotes": [
   "Correct: reference-based.",
   "Correct: reference-based.",
   "Wrong: a speed metric.",
   "Wrong: a parameter.",
   "Wrong: a business metric."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-automatic.html"
  ],
  "visual": {
   "use": "text-metrics",
   "map": [
    "rouge",
    "bleu",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.4.3-01",
  "skill": "3.4.3",
  "type": "single",
  "question": "A proposal assistant cuts drafting time from four hours to one hour per proposal. Which business objective does this show?",
  "options": [
   "Productivity",
   "Perplexity",
   "Nondeterminism",
   "Model size"
  ],
  "answer": [
   0
  ],
  "hint": "Time saved.",
  "explanation": "Saving time per task shows a productivity gain.",
  "optionNotes": [
   "Correct: productivity.",
   "Wrong: a language model metric.",
   "Wrong: a model weakness.",
   "Wrong: a technical trait."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html"
  ],
  "visual": {
   "use": "alignment-metrics",
   "map": [
    "productivity",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.4.3-02",
  "skill": "3.4.3",
  "type": "single",
  "question": "After launch, more employees use a GenAI tool every day and for longer sessions. Which objective does this show?",
  "options": [
   "User engagement",
   "Lower recall",
   "Higher temperature",
   "Data drift"
  ],
  "answer": [
   0
  ],
  "hint": "People keep using it.",
  "explanation": "User engagement measures how often and how long people use the application.",
  "optionNotes": [
   "Correct: engagement.",
   "Wrong: recall is a model metric.",
   "Wrong: temperature is a setting.",
   "Wrong: drift is a data change."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html"
  ],
  "visual": {
   "use": "alignment-metrics",
   "map": [
    "engagement",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.4.3-03",
  "skill": "3.4.3",
  "type": "single",
  "question": "A team splits a claims process into tasks and checks whether the model completes each task to the required standard. What does this check?",
  "options": [
   "Whether it meets the business objective",
   "The model's training cost",
   "The size of the model's context window in tokens",
   "The model's release date"
  ],
  "answer": [
   0
  ],
  "hint": "Measure against the real tasks.",
  "explanation": "Defining the business tasks and checking the model against them shows whether it meets the objective.",
  "optionNotes": [
   "Correct: fit to the business objective.",
   "Wrong: training cost is separate.",
   "Wrong: context size is a limit, not a result.",
   "Wrong: release date does not matter."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html"
  ],
  "visual": {
   "use": "alignment-metrics",
   "map": [
    "completion",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.4.3-04",
  "skill": "3.4.3",
  "type": "multi",
  "question": "Which TWO results show that a GenAI app meets its business objectives? (Select TWO.)",
  "options": [
   "Employees finish tasks faster",
   "More users return to the app each week",
   "The model ranks first on a public benchmark",
   "Responses use more tokens",
   "The model is larger than before"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Business outcomes.",
  "explanation": "Productivity and engagement are business outcomes. A benchmark rank, more tokens or a bigger model do not prove business value.",
  "optionNotes": [
   "Correct: productivity.",
   "Correct: engagement.",
   "Wrong: a benchmark rank is not business value.",
   "Wrong: more tokens cost more.",
   "Wrong: size is not value."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html"
  ],
  "visual": {
   "use": "alignment-metrics",
   "map": [
    "productivity",
    "engagement",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.4.4-01",
  "skill": "3.4.4",
  "type": "single",
  "question": "A RAG assistant gives poor answers. The team wants to know if the knowledge base retrieves the right content. What should it evaluate?",
  "options": [
   "Context relevance in a RAG evaluation",
   "The model's temperature",
   "The number of IAM users in the account",
   "The GPU type"
  ],
  "answer": [
   0
  ],
  "hint": "Check retrieval first.",
  "explanation": "Bedrock RAG evaluations measure retrieval quality, such as context relevance, and generation quality.",
  "optionNotes": [
   "Correct: context relevance checks retrieval.",
   "Wrong: temperature is a setting.",
   "Wrong: IAM users do not affect retrieval.",
   "Wrong: hardware does not explain retrieval."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html"
  ],
  "visual": {
   "use": "rag-eval-metrics",
   "map": [
    "retrieve",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.4.4-02",
  "skill": "3.4.4",
  "type": "single",
  "question": "A team wants automated scores for how well its agent completes tasks and calls the right tools. Which AWS feature fits?",
  "options": [
   "Amazon Bedrock AgentCore Evaluations",
   "AWS Artifact",
   "Amazon Translate",
   "AWS Budgets"
  ],
  "answer": [
   0
  ],
  "hint": "Evaluate agents.",
  "explanation": "AgentCore Evaluations measures how well agents and tools perform tasks, handle edge cases and stay consistent.",
  "optionNotes": [
   "Correct: AgentCore Evaluations scores agents.",
   "Wrong: Artifact holds reports.",
   "Wrong: Translate changes languages.",
   "Wrong: Budgets tracks spend."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html"
  ],
  "visual": {
   "use": "app-eval",
   "map": [
    "agent",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.4.4-03",
  "skill": "3.4.4",
  "type": "single",
  "question": "A RAG answer must be supported by the retrieved documents and not add invented facts. Which quality does this check?",
  "options": [
   "Faithfulness to the sources",
   "Latency of each answer in seconds",
   "Token price",
   "Model size"
  ],
  "answer": [
   0
  ],
  "hint": "Supported by context.",
  "explanation": "Faithfulness checks that the answer is supported by the retrieved context.",
  "optionNotes": [
   "Correct: faithfulness.",
   "Wrong: speed.",
   "Wrong: cost.",
   "Wrong: a technical trait."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html"
  ],
  "visual": {
   "use": "rag-eval-metrics",
   "map": [
    "generate",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.4.4-04",
  "skill": "3.4.4",
  "type": "multi",
  "question": "Which TWO should be evaluated for a RAG application? (Select TWO.)",
  "options": [
   "Whether retrieved context is relevant",
   "Whether answers are correct and faithful to the context",
   "The number of GPUs in the Region",
   "The model's release year",
   "The temperature value alone"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Retrieval and generation.",
  "explanation": "Evaluate both retrieval (context relevance) and generation (correctness and faithfulness).",
  "optionNotes": [
   "Correct: retrieval quality.",
   "Correct: answer quality.",
   "Wrong: not app quality.",
   "Wrong: not app quality.",
   "Wrong: a setting, not a result."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html"
  ],
  "visual": {
   "use": "app-eval",
   "map": [
    "rag",
    "rag",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.4.5-01",
  "skill": "3.4.5",
  "type": "single",
  "question": "Which metric shows the share of customer requests that an AI assistant fully resolves without a human?",
  "options": [
   "Task completion rate",
   "BLEU",
   "Perplexity",
   "Top P"
  ],
  "answer": [
   0
  ],
  "hint": "Resolved requests.",
  "explanation": "Task completion rate measures how many requests are fully resolved.",
  "optionNotes": [
   "Correct: task completion rate.",
   "Wrong: BLEU compares text.",
   "Wrong: perplexity is a language model metric.",
   "Wrong: Top P is a parameter."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html"
  ],
  "visual": {
   "use": "alignment-metrics",
   "map": [
    "completion",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.4.5-02",
  "skill": "3.4.5",
  "type": "single",
  "question": "After each chat, users rate the assistant from 1 to 5. Which metric is this?",
  "options": [
   "User satisfaction",
   "ROUGE",
   "Recall",
   "Latency"
  ],
  "answer": [
   0
  ],
  "hint": "Ratings from users.",
  "explanation": "User satisfaction measures how happy users are, often with ratings or surveys.",
  "optionNotes": [
   "Correct: user satisfaction.",
   "Wrong: ROUGE compares text.",
   "Wrong: recall is a model metric.",
   "Wrong: latency is speed."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html"
  ],
  "visual": {
   "use": "alignment-metrics",
   "map": [
    "satisfaction",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.4.5-03",
  "skill": "3.4.5",
  "type": "single",
  "question": "A team divides the monthly cost of its assistant by the number of conversations it handled. Which metric is this?",
  "options": [
   "Cost per interaction",
   "F1 score",
   "BERTScore against references",
   "Temperature"
  ],
  "answer": [
   0
  ],
  "hint": "Cost divided by use.",
  "explanation": "Cost per interaction shows the cost of each conversation.",
  "optionNotes": [
   "Correct: cost per interaction.",
   "Wrong: F1 is a model metric.",
   "Wrong: BERTScore compares text.",
   "Wrong: temperature is a setting."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html"
  ],
  "visual": {
   "use": "alignment-metrics",
   "map": [
    "cpi",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-3.4.5-04",
  "skill": "3.4.5",
  "type": "multi",
  "question": "Which TWO metrics show whether an AI application is aligned with business objectives? (Select TWO.)",
  "options": [
   "Task completion rate",
   "Cost per interaction",
   "ROUGE",
   "BLEU",
   "Perplexity"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Business, not text quality.",
  "explanation": "Task completion and cost per interaction track business goals. ROUGE, BLEU and perplexity measure text quality.",
  "optionNotes": [
   "Correct: business metric.",
   "Correct: business metric.",
   "Wrong: text metric.",
   "Wrong: text metric.",
   "Wrong: language model metric."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html"
  ],
  "visual": {
   "use": "alignment-metrics",
   "map": [
    "completion",
    "cpi",
    null,
    null,
    null
   ]
  }
 }
]);
