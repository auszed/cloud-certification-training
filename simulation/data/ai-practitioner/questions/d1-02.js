addQuestions([
 {
  "id": "aif-q-1.3.1-01",
  "skill": "1.3.1",
  "type": "single",
  "question": "In which phase of the ML lifecycle does a team clean raw data and create features from it?",
  "options": [
   "Data processing",
   "Business goal identification",
   "Model deployment",
   "Model monitoring"
  ],
  "answer": [
   0
  ],
  "hint": "Before training.",
  "explanation": "Data processing covers collecting, cleaning and preparing data, including feature engineering.",
  "optionNotes": [
   "Correct: data processing prepares data and features.",
   "Wrong: this phase defines the problem and value.",
   "Wrong: deployment serves predictions.",
   "Wrong: monitoring watches the model after release."
  ],
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/machine-learning-lifecycle.html"
  ],
  "visual": {
   "use": "ml-pipeline",
   "map": [
    "data",
    "goal",
    "deploy",
    "monitor"
   ]
  }
 },
 {
  "id": "aif-q-1.3.1-02",
  "skill": "1.3.1",
  "type": "single",
  "question": "A team agrees that the model will predict whether a customer cancels within 30 days, and that recall is the key metric. Which phase is this?",
  "options": [
   "ML problem framing",
   "Data processing",
   "Model deployment",
   "Model monitoring"
  ],
  "answer": [
   0
  ],
  "hint": "What to predict and how to measure it.",
  "explanation": "ML problem framing turns the business problem into an ML problem: the label to predict and the metric to optimize.",
  "optionNotes": [
   "Correct: framing picks the label and metric.",
   "Wrong: data processing prepares data.",
   "Wrong: deployment serves the model.",
   "Wrong: monitoring comes after release."
  ],
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/machine-learning-lifecycle.html"
  ],
  "visual": {
   "use": "ml-pipeline",
   "map": [
    "frame",
    "data",
    "deploy",
    "monitor"
   ]
  }
 },
 {
  "id": "aif-q-1.3.1-03",
  "skill": "1.3.1",
  "type": "single",
  "question": "Which order matches the ML lifecycle?",
  "options": [
   "Business goal, problem framing, data processing, model development, deployment, monitoring",
   "Deployment, data processing, business goal, monitoring, problem framing, model development",
   "Model development, business goal, deployment, data processing, monitoring, problem framing",
   "Monitoring, deployment, model development, data processing, problem framing, business goal"
  ],
  "answer": [
   0
  ],
  "hint": "Start with why, end with watching.",
  "explanation": "The lifecycle starts with the business goal and framing, then data, model development, deployment and monitoring, with feedback loops.",
  "optionNotes": [
   "Correct: this is the lifecycle order.",
   "Wrong: deployment cannot come first.",
   "Wrong: a model cannot be built before the goal is known.",
   "Wrong: this is the order reversed."
  ],
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/machine-learning-lifecycle.html"
  ],
  "visual": {
   "use": "ml-pipeline",
   "map": [
    "goal",
    "deploy",
    "develop",
    "monitor"
   ]
  }
 },
 {
  "id": "aif-q-1.3.1-04",
  "skill": "1.3.1",
  "type": "multi",
  "question": "Which TWO activities belong to the model development phase? (Select TWO.)",
  "options": [
   "Training the model",
   "Tuning and evaluating the model",
   "Defining the business value",
   "Collecting raw data from source systems",
   "Watching for drift in production"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Build, train, tune, evaluate.",
  "explanation": "Model development covers building, training, tuning and evaluating models.",
  "optionNotes": [
   "Correct: training is development.",
   "Correct: tuning and evaluation are development.",
   "Wrong: this is the business goal phase.",
   "Wrong: this is data processing.",
   "Wrong: this is monitoring."
  ],
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/machine-learning-lifecycle.html"
  ],
  "visual": {
   "use": "ml-pipeline",
   "map": [
    "develop",
    "develop",
    "goal",
    "data",
    "monitor"
   ]
  }
 },
 {
  "id": "aif-q-1.3.2-01",
  "skill": "1.3.2",
  "type": "single",
  "question": "A startup wants a ready, open source pre-trained model that it can deploy and fine-tune in its own AWS account. Which option fits?",
  "options": [
   "Amazon SageMaker JumpStart",
   "AWS Artifact",
   "Amazon Inspector",
   "AWS Budgets"
  ],
  "answer": [
   0
  ],
  "hint": "A hub of pre-trained models.",
  "explanation": "SageMaker JumpStart offers publicly available and proprietary pre-trained foundation models to deploy and customize.",
  "optionNotes": [
   "Correct: JumpStart offers pre-trained models.",
   "Wrong: Artifact holds compliance reports.",
   "Wrong: Inspector scans for vulnerabilities.",
   "Wrong: Budgets tracks spend."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models.html"
  ],
  "visual": {
   "use": "model-sources",
   "map": [
    "jumpstart",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.3.2-02",
  "skill": "1.3.2",
  "type": "single",
  "question": "A company has a unique task and a very large private dataset, and needs full control over the model's design. Which source fits, at the highest cost and effort?",
  "options": [
   "Train a custom model from scratch",
   "Use a managed AI service as is",
   "Use a public model without changes",
   "Copy a model from a blog post"
  ],
  "answer": [
   0
  ],
  "hint": "Full control costs the most.",
  "explanation": "Training a custom model gives full control but needs the most data, time and money.",
  "optionNotes": [
   "Correct: custom training gives full control.",
   "Wrong: a managed service cannot be redesigned.",
   "Wrong: an unchanged public model gives little control.",
   "Wrong: copying is not a reliable source."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html"
  ],
  "visual": {
   "use": "model-sources",
   "map": [
    "custom",
    "managed",
    "jumpstart",
    null
   ]
  }
 },
 {
  "id": "aif-q-1.3.2-03",
  "skill": "1.3.2",
  "type": "single",
  "question": "What is the main advantage of starting from a pre-trained model instead of training one from scratch?",
  "options": [
   "It needs less data, time and cost",
   "It never makes mistakes",
   "It needs no testing before use",
   "It is always free to use"
  ],
  "answer": [
   0
  ],
  "hint": "Someone already did the heavy training.",
  "explanation": "A pre-trained model has already learned from large datasets, so you can start faster and adapt it with less data.",
  "optionNotes": [
   "Correct: less data, time and cost.",
   "Wrong: pre-trained models can be wrong.",
   "Wrong: you still test it.",
   "Wrong: pre-trained models often have costs or licenses."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models.html"
  ],
  "visual": {
   "use": "model-sources",
   "map": [
    "jumpstart",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.3.2-04",
  "skill": "1.3.2",
  "type": "multi",
  "question": "Which TWO are sources of foundation models on AWS? (Select TWO.)",
  "options": [
   "Open source pre-trained models in Amazon SageMaker JumpStart",
   "Models from Amazon and other providers in Amazon Bedrock",
   "Findings in Amazon Inspector",
   "Reports in AWS Artifact",
   "Logs in AWS CloudTrail"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Model catalogs.",
  "explanation": "SageMaker JumpStart and Amazon Bedrock both provide foundation models. The other services handle security, compliance and logging.",
  "optionNotes": [
   "Correct: JumpStart has pre-trained models.",
   "Correct: Bedrock offers models from many providers.",
   "Wrong: Inspector scans for vulnerabilities.",
   "Wrong: Artifact holds compliance reports.",
   "Wrong: CloudTrail records API calls."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models.html",
   "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html"
  ],
  "visual": {
   "use": "model-sources",
   "map": [
    "jumpstart",
    "managed",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.3.3-01",
  "skill": "1.3.3",
  "type": "single",
  "question": "A team wants to use a foundation model through an API, with no servers or instances to manage. Which approach fits?",
  "options": [
   "A managed API service such as Amazon Bedrock",
   "A self-hosted model on EC2 instances",
   "Training a new model from scratch",
   "Running the model on a laptop"
  ],
  "answer": [
   0
  ],
  "hint": "No servers.",
  "explanation": "Amazon Bedrock is a fully managed service that offers foundation models through an API, so there is no infrastructure to manage.",
  "optionNotes": [
   "Correct: a managed API needs no servers.",
   "Wrong: self-hosting means managing instances.",
   "Wrong: training from scratch is not needed.",
   "Wrong: a laptop is not a production service."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html"
  ],
  "visual": {
   "use": "model-sources",
   "map": [
    "managed",
    "selfhost",
    "custom",
    null
   ]
  }
 },
 {
  "id": "aif-q-1.3.3-02",
  "skill": "1.3.3",
  "type": "single",
  "question": "A team needs full control over the instance type, the model container and the network of its model endpoint. Which approach fits?",
  "options": [
   "Self-host the model on an Amazon SageMaker AI endpoint",
   "Use a managed AI service with default settings",
   "Use only the Amazon Bedrock playground in the console for every user",
   "Email the model to users"
  ],
  "answer": [
   0
  ],
  "hint": "Control over hosting.",
  "explanation": "A self-hosted endpoint on SageMaker AI lets you choose the instances, container and network settings.",
  "optionNotes": [
   "Correct: self-hosting gives control.",
   "Wrong: managed services hide hosting choices.",
   "Wrong: the playground is for testing.",
   "Wrong: this is not a way to serve a model."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html"
  ],
  "visual": {
   "use": "model-sources",
   "map": [
    "selfhost",
    "managed",
    "managed",
    null
   ]
  }
 },
 {
  "id": "aif-q-1.3.3-03",
  "skill": "1.3.3",
  "type": "single",
  "question": "What is a tradeoff of self-hosting a model instead of using a managed API?",
  "options": [
   "More control, but you choose, pay for and scale the instances",
   "Less control over hosting, and no costs for the instances",
   "No need to monitor the endpoint",
   "The model can never be changed or updated after the first release"
  ],
  "answer": [
   0
  ],
  "hint": "Control comes with work.",
  "explanation": "Self-hosting gives more control over hosting, but you size, pay for and scale the instances.",
  "optionNotes": [
   "Correct: control comes with more work.",
   "Wrong: self-hosting gives more control and has costs.",
   "Wrong: endpoints still need monitoring.",
   "Wrong: self-hosted models can be updated."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html"
  ],
  "visual": {
   "use": "model-sources",
   "map": [
    "selfhost",
    "managed",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.3.3-04",
  "skill": "1.3.3",
  "type": "multi",
  "question": "Which TWO are benefits of using a model through a managed API service? (Select TWO.)",
  "options": [
   "No infrastructure to manage",
   "Pay for what you use",
   "Full control over the hardware",
   "Direct access to change the provider's model weights",
   "No need for any access control"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Less to run.",
  "explanation": "Managed APIs remove infrastructure work and charge for usage. You give up hardware control, and access control still applies.",
  "optionNotes": [
   "Correct: no servers to run.",
   "Correct: pay per use.",
   "Wrong: this is a self-hosting benefit.",
   "Wrong: provider models are not edited directly.",
   "Wrong: IAM still controls access."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html"
  ],
  "visual": {
   "use": "model-sources",
   "map": [
    "managed",
    "managed",
    "selfhost",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.3.4-01",
  "skill": "1.3.4",
  "type": "single",
  "question": "Business analysts want to ask questions about company data in natural language and build dashboards, without ML expertise. Which AWS service fits?",
  "options": [
   "Amazon Quick",
   "Amazon SageMaker AI",
   "Kiro",
   "AWS Glue"
  ],
  "answer": [
   0
  ],
  "hint": "AI for business users.",
  "explanation": "Amazon Quick lets users chat with AI agents, analyze data and build dashboards (Quick Sight) with no ML expertise.",
  "optionNotes": [
   "Correct: Quick fits business users.",
   "Wrong: SageMaker AI is for building models.",
   "Wrong: Kiro is for coding.",
   "Wrong: Glue prepares data."
  ],
  "refs": [
   "https://docs.aws.amazon.com/quick/latest/userguide/what-is.html"
  ],
  "visual": {
   "use": "aws-ai-tools",
   "map": [
    "quick",
    "sagemaker",
    "kiro",
    null
   ]
  }
 },
 {
  "id": "aif-q-1.3.4-02",
  "skill": "1.3.4",
  "type": "single",
  "question": "A developer wants an AI tool that turns a prompt into a spec, then into code, docs and tests. Which AWS offering fits?",
  "options": [
   "Kiro",
   "Amazon Quick",
   "Amazon Polly",
   "AWS Glue DataBrew"
  ],
  "answer": [
   0
  ],
  "hint": "Agentic coding.",
  "explanation": "Kiro is an agentic coding service that turns prompts into detailed specs and then into working code, docs and tests.",
  "optionNotes": [
   "Correct: Kiro is for spec-driven coding.",
   "Wrong: Quick is for business users.",
   "Wrong: Polly makes speech.",
   "Wrong: DataBrew prepares data."
  ],
  "refs": [
   "https://aws.amazon.com/documentation-overview/kiro/"
  ],
  "visual": {
   "use": "aws-ai-tools",
   "map": [
    "kiro",
    "quick",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.3.4-03",
  "skill": "1.3.4",
  "type": "single",
  "question": "A team wants to build a generative AI app that can use foundation models from several providers through one API. Which service fits?",
  "options": [
   "Amazon Bedrock",
   "Amazon Textract",
   "AWS Glue",
   "Amazon Quick Sight dashboards"
  ],
  "answer": [
   0
  ],
  "hint": "Many FMs, one API.",
  "explanation": "Amazon Bedrock offers foundation models from Amazon and other providers through a single API.",
  "optionNotes": [
   "Correct: Bedrock offers many FMs.",
   "Wrong: Textract reads documents.",
   "Wrong: Glue prepares data.",
   "Wrong: dashboards do not host FMs for apps."
  ],
  "refs": [
   "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html"
  ],
  "visual": {
   "use": "aws-ai-tools",
   "map": [
    "bedrock",
    null,
    null,
    "quick"
   ]
  }
 },
 {
  "id": "aif-q-1.3.4-04",
  "skill": "1.3.4",
  "type": "multi",
  "question": "A team must prepare raw data and then train and deploy a custom model. Which TWO services fit these stages? (Select TWO.)",
  "options": [
   "AWS Glue",
   "Amazon SageMaker AI",
   "Amazon Polly",
   "AWS Artifact",
   "AWS Budgets"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Data prep, then model.",
  "explanation": "AWS Glue prepares and transforms data. SageMaker AI trains and deploys the model.",
  "optionNotes": [
   "Correct: Glue prepares data.",
   "Correct: SageMaker AI trains and deploys.",
   "Wrong: Polly makes speech.",
   "Wrong: Artifact holds reports.",
   "Wrong: Budgets tracks spend."
  ],
  "refs": [
   "https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html",
   "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html"
  ],
  "visual": {
   "use": "ml-pipeline",
   "map": [
    "data",
    "develop",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.3.5-01",
  "skill": "1.3.5",
  "type": "single",
  "question": "A model was accurate at launch, but customer behavior changed and its quality slowly dropped. Which MLOps practices address this?",
  "options": [
   "Model monitoring and re-training",
   "Turning off logging to save cost",
   "Training once and never touching the model again",
   "Adding more dashboards for executives"
  ],
  "answer": [
   0
  ],
  "hint": "Watch, then refresh.",
  "explanation": "Model monitoring detects drift and quality drops; re-training on fresh data restores quality.",
  "optionNotes": [
   "Correct: monitoring and re-training fix drift.",
   "Wrong: logging is needed to detect drift.",
   "Wrong: models degrade over time.",
   "Wrong: dashboards alone do not fix the model."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html",
   "https://aws.amazon.com/what-is/mlops/"
  ],
  "visual": {
   "use": "mlops-concepts",
   "map": [
    "monitor",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.3.5-02",
  "skill": "1.3.5",
  "type": "single",
  "question": "A team cannot reproduce last month's best model because no one recorded the data, code and settings used. Which MLOps practice was missing?",
  "options": [
   "Tracking experiments",
   "Scaling the endpoint",
   "Buying more storage",
   "Removing the model registry"
  ],
  "answer": [
   0
  ],
  "hint": "Record every run.",
  "explanation": "Experimentation in MLOps tracks the data, code, parameters and results of each run so results can be reproduced.",
  "optionNotes": [
   "Correct: experiment tracking makes results reproducible.",
   "Wrong: scaling is about traffic.",
   "Wrong: storage alone does not record runs.",
   "Wrong: a registry helps; removing it hurts."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/mlops/"
  ],
  "visual": {
   "use": "mlops-concepts",
   "map": [
    "experiment",
    "scale",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.3.5-03",
  "skill": "1.3.5",
  "type": "single",
  "question": "A company's models depend on manual notebook steps that only one person understands. Which MLOps concern does this describe?",
  "options": [
   "Technical debt",
   "Reinforcement learning",
   "Data labeling",
   "Model distillation"
  ],
  "answer": [
   0
  ],
  "hint": "Hidden future cost.",
  "explanation": "Manual, undocumented work builds technical debt. MLOps reduces it with automated, repeatable pipelines.",
  "optionNotes": [
   "Correct: this is technical debt.",
   "Wrong: this is a learning type.",
   "Wrong: labeling adds answers to data.",
   "Wrong: distillation makes smaller models."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/mlops/"
  ],
  "visual": {
   "use": "mlops-concepts",
   "map": [
    "debt",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.3.5-04",
  "skill": "1.3.5",
  "type": "multi",
  "question": "Which TWO are MLOps practices? (Select TWO.)",
  "options": [
   "Automated, repeatable pipelines for training and deployment",
   "Monitoring models in production and re-training when needed",
   "Training a model once and never updating it",
   "Keeping data and code without versions",
   "Deploying straight from a personal laptop"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Automate and watch.",
  "explanation": "MLOps uses repeatable pipelines and production monitoring with re-training. The other options create risk and technical debt.",
  "optionNotes": [
   "Correct: repeatable pipelines.",
   "Correct: monitoring and re-training.",
   "Wrong: models need updates.",
   "Wrong: versions are needed to reproduce results.",
   "Wrong: deployments should be controlled."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/mlops/"
  ],
  "visual": {
   "use": "mlops-concepts",
   "map": [
    "repeat",
    "monitor",
    null,
    "debt",
    "ready"
   ]
  }
 },
 {
  "id": "aif-q-1.3.6-01",
  "skill": "1.3.6",
  "type": "single",
  "question": "A fraud model must catch as many real fraud cases as possible, because each missed case is expensive. Which metric matters most?",
  "options": [
   "Recall",
   "Precision",
   "Training time",
   "Number of features"
  ],
  "answer": [
   0
  ],
  "hint": "Do not miss positives.",
  "explanation": "Recall measures how many of the real positives the model finds, so it matters most when missing a positive is costly.",
  "optionNotes": [
   "Correct: recall counts found positives.",
   "Wrong: precision is about false alarms.",
   "Wrong: training time is not a quality metric.",
   "Wrong: feature count is not a metric."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html"
  ],
  "visual": {
   "use": "model-metrics",
   "map": [
    "recall",
    "precision",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.3.6-02",
  "skill": "1.3.6",
  "type": "single",
  "question": "A spam filter annoys users when real emails are marked as spam. Which metric should the team improve?",
  "options": [
   "Precision",
   "Recall",
   "Cost per user",
   "Throughput"
  ],
  "answer": [
   0
  ],
  "hint": "Avoid false alarms.",
  "explanation": "Precision measures how many flagged items are really positive, so it matters when false positives are costly.",
  "optionNotes": [
   "Correct: precision reduces false alarms.",
   "Wrong: recall is about missed spam.",
   "Wrong: this is a business metric.",
   "Wrong: throughput is a speed metric."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html"
  ],
  "visual": {
   "use": "model-metrics",
   "map": [
    "precision",
    "recall",
    "business",
    null
   ]
  }
 },
 {
  "id": "aif-q-1.3.6-03",
  "skill": "1.3.6",
  "type": "single",
  "question": "Only 1% of transactions are fraud. A model that marks everything as normal gets 99% accuracy. Which metric gives a more useful single score?",
  "options": [
   "F1 score",
   "Accuracy",
   "Number of predictions",
   "Model size"
  ],
  "answer": [
   0
  ],
  "hint": "Balance precision and recall.",
  "explanation": "Accuracy misleads on imbalanced data. F1 combines precision and recall into one score.",
  "optionNotes": [
   "Correct: F1 balances precision and recall.",
   "Wrong: accuracy hides the missed fraud.",
   "Wrong: a count is not quality.",
   "Wrong: size is not quality."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html"
  ],
  "visual": {
   "use": "model-metrics",
   "map": [
    "f1",
    "accuracy",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.3.6-04",
  "skill": "1.3.6",
  "type": "multi",
  "question": "Which TWO are business metrics for judging an ML model? (Select TWO.)",
  "options": [
   "Return on investment (ROI)",
   "Cost per user",
   "Precision",
   "Recall",
   "F1 score"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Value to the business.",
  "explanation": "ROI and cost per user measure business value. Precision, recall and F1 measure model performance.",
  "optionNotes": [
   "Correct: a business metric.",
   "Correct: a business metric.",
   "Wrong: a model metric.",
   "Wrong: a model metric.",
   "Wrong: a model metric."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html",
   "https://aws.amazon.com/what-is/machine-learning/"
  ],
  "visual": {
   "use": "model-metrics",
   "map": [
    "business",
    "business",
    "precision",
    "recall",
    "f1"
   ]
  }
 }
]);
