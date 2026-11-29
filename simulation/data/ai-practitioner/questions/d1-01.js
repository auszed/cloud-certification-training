addQuestions([
 {
  "id": "aif-q-1.1.1-01",
  "skill": "1.1.1",
  "type": "single",
  "question": "What is the difference between training and inferencing?",
  "options": [
   "Training teaches a model patterns from data; inferencing uses the trained model to predict on new data",
   "Training and inferencing are two names for the same step in the machine learning lifecycle",
   "Inferencing builds the dataset; training labels it",
   "Training always runs only on GPUs, and inferencing always runs only on CPU instances"
  ],
  "answer": [
   0
  ],
  "hint": "Learn first, then predict.",
  "explanation": "Training is when a model learns from data. Inferencing is when the trained model makes predictions on data it has not seen.",
  "optionNotes": [
   "Correct: this is the difference.",
   "Wrong: they are separate steps.",
   "Wrong: neither step describes building or labeling data.",
   "Wrong: both can run on many kinds of hardware."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/machine-learning/"
  ],
  "visual": {
   "use": "inference-types",
   "map": [
    null,
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.1.1-02",
  "skill": "1.1.1",
  "type": "single",
  "question": "In machine learning, what is the difference between an algorithm and a model?",
  "options": [
   "The algorithm is the method that learns from data; the model is what training produces and uses to predict",
   "The model is the learning method, and the algorithm is the trained result that predicts",
   "They mean the same thing",
   "An algorithm is a labeled dataset, and a model is a dashboard that shows the results to users"
  ],
  "answer": [
   0
  ],
  "hint": "Recipe versus result.",
  "explanation": "An algorithm is the learning procedure. Running it on training data produces a model, which is then used for predictions.",
  "optionNotes": [
   "Correct: the algorithm learns; the model predicts.",
   "Wrong: this reverses the two.",
   "Wrong: they are different things.",
   "Wrong: neither is a dataset or a dashboard."
  ],
  "refs": [
   "https://docs.aws.amazon.com/machine-learning/latest/dg/machine-learning-concepts.html"
  ],
  "visual": {
   "use": "ai-layers",
   "map": [
    "ml",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.1.1-03",
  "skill": "1.1.1",
  "type": "single",
  "question": "A model scores very well on its training data but poorly on new data. What is this called?",
  "options": [
   "Overfitting",
   "Underfitting",
   "Inferencing",
   "Labeling"
  ],
  "answer": [
   0
  ],
  "hint": "It memorized the training data.",
  "explanation": "Overfitting happens when a model learns the training data too closely, including noise, and does not generalize to new data.",
  "optionNotes": [
   "Correct: the model fits training data too closely.",
   "Wrong: underfitting is poor on both training and new data.",
   "Wrong: inferencing is making predictions.",
   "Wrong: labeling adds answers to data."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/overfitting/"
  ],
  "visual": {
   "use": "learning-types",
   "map": [
    null,
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.1.1-04",
  "skill": "1.1.1",
  "type": "multi",
  "question": "Which TWO are examples of natural language processing (NLP)? (Select TWO.)",
  "options": [
   "Detecting the sentiment of customer reviews",
   "Translating support articles into other languages",
   "Detecting objects in security camera images",
   "Forecasting next month's sales from past sales",
   "Grouping customers by buying habits"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "NLP works with human language.",
  "explanation": "NLP lets computers understand and produce human language, such as sentiment analysis and translation. Object detection is computer vision.",
  "optionNotes": [
   "Correct: sentiment is NLP.",
   "Correct: translation is NLP.",
   "Wrong: this is computer vision.",
   "Wrong: this is forecasting.",
   "Wrong: this is clustering."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/nlp/"
  ],
  "visual": {
   "use": "aws-ai-services",
   "map": [
    "comprehend",
    "translate",
    "rekognition",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.1.2-01",
  "skill": "1.1.2",
  "type": "single",
  "question": "Which statement describes how AI, machine learning and deep learning relate?",
  "options": [
   "Deep learning is part of machine learning, which is part of AI",
   "AI is part of deep learning, which is part of machine learning",
   "Machine learning and deep learning are unrelated to AI",
   "Deep learning is a type of database that stores AI models"
  ],
  "answer": [
   0
  ],
  "hint": "Nested circles.",
  "explanation": "Machine learning is a subset of AI, and deep learning is a subset of machine learning that uses many-layered neural networks.",
  "optionNotes": [
   "Correct: each is a subset of the one before.",
   "Wrong: this reverses the order.",
   "Wrong: both are parts of AI.",
   "Wrong: deep learning is not a database."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/deep-learning/"
  ],
  "visual": {
   "use": "ai-layers",
   "map": [
    "dl",
    "ai",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.1.2-02",
  "skill": "1.1.2",
  "type": "single",
  "question": "What makes generative AI different from a traditional ML model that predicts a label?",
  "options": [
   "It creates new content such as text or images",
   "It never needs any training data to work",
   "It only works with tabular data in rows and columns",
   "It cannot run on AWS"
  ],
  "answer": [
   0
  ],
  "hint": "Create versus predict.",
  "explanation": "Generative AI uses large foundation models to create new content. A traditional classifier only picks a label or predicts a number.",
  "optionNotes": [
   "Correct: GenAI generates content.",
   "Wrong: foundation models are trained on huge datasets.",
   "Wrong: GenAI works well with text, images and more.",
   "Wrong: AWS offers many GenAI services."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/generative-ai/"
  ],
  "visual": {
   "use": "ai-layers",
   "map": [
    "genai",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.1.2-03",
  "skill": "1.1.2",
  "type": "single",
  "question": "A chatbot only answers questions. A newer system plans steps, calls tools and APIs, and completes a task on its own. What is the newer system?",
  "options": [
   "Agentic AI",
   "A rules-based expert system",
   "Unsupervised clustering",
   "A batch inference job"
  ],
  "answer": [
   0
  ],
  "hint": "It acts toward a goal.",
  "explanation": "Agentic AI uses AI agents that reason, plan and take actions with tools to reach a goal with little human input.",
  "optionNotes": [
   "Correct: agents plan and act.",
   "Wrong: expert systems follow fixed rules.",
   "Wrong: clustering groups data.",
   "Wrong: batch jobs score datasets."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/agentic-ai/"
  ],
  "visual": {
   "use": "ai-layers",
   "map": [
    "agentic",
    "ai",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.1.2-04",
  "skill": "1.1.2",
  "type": "multi",
  "question": "Which TWO statements about deep learning are true? (Select TWO.)",
  "options": [
   "It uses neural networks with many layers",
   "It works well on unstructured data such as images, audio and text",
   "It needs no training data",
   "It is always easier to explain than a simple linear model",
   "It is not part of machine learning"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Layers of neurons.",
  "explanation": "Deep learning uses many-layered neural networks and is strong on unstructured data. It needs lots of data and is often harder to explain.",
  "optionNotes": [
   "Correct: neural networks with many layers.",
   "Correct: strong on unstructured data.",
   "Wrong: it needs a lot of data.",
   "Wrong: deep models are usually harder to explain.",
   "Wrong: it is a part of ML."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/deep-learning/",
   "https://aws.amazon.com/what-is/neural-network/"
  ],
  "visual": {
   "use": "ai-layers",
   "map": [
    "dl",
    "dl",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.1.3-01",
  "skill": "1.1.3",
  "type": "single",
  "question": "An online store must score each payment for fraud in milliseconds while the customer waits at checkout. Which inference type fits?",
  "options": [
   "Real-time inference",
   "Batch inference",
   "Asynchronous inference",
   "Monthly retraining"
  ],
  "answer": [
   0
  ],
  "hint": "Someone is waiting.",
  "explanation": "Real-time inference uses a persistent endpoint for interactive, low-latency predictions.",
  "optionNotes": [
   "Correct: real-time fits low latency.",
   "Wrong: batch scores whole datasets later.",
   "Wrong: asynchronous queues requests for later.",
   "Wrong: retraining does not serve predictions."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html"
  ],
  "visual": {
   "use": "inference-types",
   "map": [
    "realtime",
    "batch",
    "async",
    null
   ]
  }
 },
 {
  "id": "aif-q-1.1.3-02",
  "skill": "1.1.3",
  "type": "single",
  "question": "A bank scores 10 million accounts every night for churn risk. No one waits for the answers. Which inference type fits?",
  "options": [
   "Batch inference",
   "Real-time inference",
   "Serverless inference with cold starts",
   "Manual review"
  ],
  "answer": [
   0
  ],
  "hint": "A whole dataset at once.",
  "explanation": "Batch inference runs predictions on a full dataset at once and is cost-effective when results are not needed immediately.",
  "optionNotes": [
   "Correct: batch fits large offline scoring.",
   "Wrong: real-time endpoints are for interactive requests.",
   "Wrong: serverless is for spiky request traffic.",
   "Wrong: manual review does not scale."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html"
  ],
  "visual": {
   "use": "inference-types",
   "map": [
    "batch",
    "realtime",
    "serverless",
    null
   ]
  }
 },
 {
  "id": "aif-q-1.1.3-03",
  "skill": "1.1.3",
  "type": "single",
  "question": "Each request sends a video file of about 800 MB that takes 20 minutes to process. Results can arrive later. Which inference type fits?",
  "options": [
   "Asynchronous inference",
   "Real-time inference",
   "Serverless inference",
   "Client-side inference"
  ],
  "answer": [
   0
  ],
  "hint": "Big payloads, long processing.",
  "explanation": "Asynchronous inference queues requests and handles large payloads (up to 1 GB) and long processing (up to one hour).",
  "optionNotes": [
   "Correct: asynchronous fits large and slow requests.",
   "Wrong: real-time is for quick responses.",
   "Wrong: serverless suits small, spiky requests.",
   "Wrong: the browser cannot run this."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html"
  ],
  "visual": {
   "use": "inference-types",
   "map": [
    "async",
    "realtime",
    "serverless",
    null
   ]
  }
 },
 {
  "id": "aif-q-1.1.3-04",
  "skill": "1.1.3",
  "type": "single",
  "question": "An internal tool calls a model a few times a day with long idle periods. The team wants no servers to manage and can accept occasional cold starts. Which inference type fits?",
  "options": [
   "Serverless inference",
   "Real-time inference on a large always-on instance",
   "Batch inference",
   "Asynchronous inference"
  ],
  "answer": [
   0
  ],
  "hint": "Idle periods, no infrastructure.",
  "explanation": "Serverless inference needs no infrastructure management and fits traffic with idle periods that can tolerate cold starts.",
  "optionNotes": [
   "Correct: serverless fits spiky, idle traffic.",
   "Wrong: an always-on instance wastes money when idle.",
   "Wrong: batch is for datasets, not requests.",
   "Wrong: asynchronous is for large or slow requests."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html"
  ],
  "visual": {
   "use": "inference-types",
   "map": [
    "serverless",
    "realtime",
    "batch",
    "async"
   ]
  }
 },
 {
  "id": "aif-q-1.1.4-01",
  "skill": "1.1.4",
  "type": "single",
  "question": "A company has customer photos and the text of support emails. What kind of data is this?",
  "options": [
   "Unstructured data",
   "Structured tabular data",
   "Time-series data",
   "Labeled data by default"
  ],
  "answer": [
   0
  ],
  "hint": "No fixed rows and columns.",
  "explanation": "Images and free text do not fit a fixed schema, so they are unstructured data.",
  "optionNotes": [
   "Correct: images and text are unstructured.",
   "Wrong: tabular data has rows and columns.",
   "Wrong: time-series data is ordered by time.",
   "Wrong: data is labeled only if answers are attached."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/structured-data/"
  ],
  "visual": {
   "use": "data-kinds",
   "map": [
    "image",
    "tabular",
    "timeseries",
    "labeled"
   ]
  }
 },
 {
  "id": "aif-q-1.1.4-02",
  "skill": "1.1.4",
  "type": "single",
  "question": "A sensor records the temperature of a machine every minute. What kind of data is this?",
  "options": [
   "Time-series data",
   "Image data",
   "Unlabeled text",
   "Graph data"
  ],
  "answer": [
   0
  ],
  "hint": "Values in time order.",
  "explanation": "Time-series data is a sequence of values recorded over time, such as sensor readings.",
  "optionNotes": [
   "Correct: values in time order.",
   "Wrong: images are pixels.",
   "Wrong: these are numbers, not text.",
   "Wrong: graph data stores relationships."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/time-series-database/"
  ],
  "visual": {
   "use": "data-kinds",
   "map": [
    "timeseries",
    "image",
    "text",
    null
   ]
  }
 },
 {
  "id": "aif-q-1.1.4-03",
  "skill": "1.1.4",
  "type": "single",
  "question": "Each email in a dataset is marked as spam or not spam. What makes this dataset useful for supervised learning?",
  "options": [
   "It is labeled",
   "It is unstructured",
   "It is time-series",
   "It is encrypted"
  ],
  "answer": [
   0
  ],
  "hint": "The answers are included.",
  "explanation": "Supervised learning needs labeled data: each example includes the correct answer the model should learn.",
  "optionNotes": [
   "Correct: labels make supervised learning possible.",
   "Wrong: unstructured does not mean labeled.",
   "Wrong: the emails are not ordered by time.",
   "Wrong: encryption does not help learning."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/data-labeling/"
  ],
  "visual": {
   "use": "data-kinds",
   "map": [
    "labeled",
    "text",
    "timeseries",
    null
   ]
  }
 },
 {
  "id": "aif-q-1.1.4-04",
  "skill": "1.1.4",
  "type": "multi",
  "question": "Which TWO are examples of structured data? (Select TWO.)",
  "options": [
   "A table of orders with columns for date, product and price",
   "A CSV file of sensor readings with timestamp and value columns",
   "Recorded customer phone calls",
   "Scanned handwritten letters",
   "Product photos from a catalog"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Rows and columns.",
  "explanation": "Structured data follows a fixed schema, such as tables and CSV files. Audio, scans and photos are unstructured.",
  "optionNotes": [
   "Correct: a table is structured.",
   "Correct: a CSV with columns is structured.",
   "Wrong: audio is unstructured.",
   "Wrong: scans are unstructured images.",
   "Wrong: photos are unstructured."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/structured-data/"
  ],
  "visual": {
   "use": "data-kinds",
   "map": [
    "tabular",
    "timeseries",
    null,
    "image",
    "image"
   ]
  }
 },
 {
  "id": "aif-q-1.1.5-01",
  "skill": "1.1.5",
  "type": "single",
  "question": "A lender trains a model on past loans, each marked as repaid or defaulted, to predict new defaults. Which type of learning is this?",
  "options": [
   "Supervised learning",
   "Unsupervised learning",
   "Reinforcement learning",
   "Transfer of rules"
  ],
  "answer": [
   0
  ],
  "hint": "Labeled past outcomes.",
  "explanation": "Supervised learning trains on labeled examples to predict the label for new data.",
  "optionNotes": [
   "Correct: labeled examples mean supervised.",
   "Wrong: unsupervised has no labels.",
   "Wrong: reinforcement uses rewards from actions.",
   "Wrong: this is not a learning type."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/machine-learning/"
  ],
  "visual": {
   "use": "learning-types",
   "map": [
    "supervised",
    "unsupervised",
    "reinforcement",
    null
   ]
  }
 },
 {
  "id": "aif-q-1.1.5-02",
  "skill": "1.1.5",
  "type": "single",
  "question": "A marketing team wants to find natural groups of customers. The data has no labels. Which type of learning fits?",
  "options": [
   "Unsupervised learning",
   "Supervised learning",
   "Reinforcement learning",
   "Semi-supervised labeling"
  ],
  "answer": [
   0
  ],
  "hint": "No labels.",
  "explanation": "Unsupervised learning finds patterns and groups in unlabeled data, for example with clustering.",
  "optionNotes": [
   "Correct: no labels means unsupervised.",
   "Wrong: supervised needs labels.",
   "Wrong: reinforcement needs rewards from actions.",
   "Wrong: there are no labels to start from."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/machine-learning/"
  ],
  "visual": {
   "use": "learning-types",
   "map": [
    "unsupervised",
    "supervised",
    "reinforcement",
    "semi"
   ]
  }
 },
 {
  "id": "aif-q-1.1.5-03",
  "skill": "1.1.5",
  "type": "single",
  "question": "A warehouse robot learns to move faster by trying actions and getting points for good results. Which type of learning is this?",
  "options": [
   "Reinforcement learning",
   "Supervised learning",
   "Unsupervised learning",
   "Batch inference"
  ],
  "answer": [
   0
  ],
  "hint": "Trial, error and rewards.",
  "explanation": "In reinforcement learning, an agent learns by acting in an environment and maximizing rewards.",
  "optionNotes": [
   "Correct: rewards mean reinforcement learning.",
   "Wrong: there are no labeled examples.",
   "Wrong: it is not finding groups.",
   "Wrong: batch inference is not learning."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/reinforcement-learning/"
  ],
  "visual": {
   "use": "learning-types",
   "map": [
    "reinforcement",
    "supervised",
    "unsupervised",
    null
   ]
  }
 },
 {
  "id": "aif-q-1.1.5-04",
  "skill": "1.1.5",
  "type": "multi",
  "question": "Which TWO tasks are usually solved with supervised learning? (Select TWO.)",
  "options": [
   "Classifying emails as spam using labeled examples",
   "Predicting house prices from past sales with known prices",
   "Grouping articles by topic with no labels",
   "Finding unusual network traffic with no labeled attacks",
   "Teaching a game agent through rewards"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Known answers in training data.",
  "explanation": "Both tasks train on examples with known answers. Grouping and unlabeled anomaly detection are unsupervised; rewards mean reinforcement learning.",
  "optionNotes": [
   "Correct: labeled classification.",
   "Correct: labeled regression.",
   "Wrong: unsupervised clustering.",
   "Wrong: unsupervised anomaly detection.",
   "Wrong: reinforcement learning."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/machine-learning/"
  ],
  "visual": {
   "use": "learning-types",
   "map": [
    "supervised",
    "supervised",
    "unsupervised",
    "unsupervised",
    "reinforcement"
   ]
  }
 },
 {
  "id": "aif-q-1.2.1-01",
  "skill": "1.2.1",
  "type": "single",
  "question": "A bank's analysts review thousands of transactions a day. A model flags the riskiest ones for them to check first. What value does AI add here?",
  "options": [
   "It assists human decision making",
   "It removes the need for any analysts",
   "It makes every decision correct",
   "It replaces the bank's database"
  ],
  "answer": [
   0
  ],
  "hint": "Humans still decide.",
  "explanation": "AI can help people decide faster by ranking or flagging cases, while people keep the final decision.",
  "optionNotes": [
   "Correct: AI supports the analysts.",
   "Wrong: analysts still review the flagged cases.",
   "Wrong: models make mistakes.",
   "Wrong: a model does not replace a database."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/artificial-intelligence/"
  ],
  "visual": {
   "use": "ml-techniques",
   "map": [
    "classification",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.2.1-02",
  "skill": "1.2.1",
  "type": "single",
  "question": "A support center gets sudden spikes of simple questions at night. An AI assistant answers them at any hour without adding staff. Which benefit is this?",
  "options": [
   "Scalability",
   "Perfect accuracy",
   "No need for data",
   "Lower security needs"
  ],
  "answer": [
   0
  ],
  "hint": "It handles more volume.",
  "explanation": "AI solutions can scale to handle more requests at any hour, which helps with spikes in demand.",
  "optionNotes": [
   "Correct: AI scales with demand.",
   "Wrong: AI can still be wrong.",
   "Wrong: AI needs data to work.",
   "Wrong: security still matters."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/artificial-intelligence/"
  ],
  "visual": {
   "use": "ai-layers",
   "map": [
    "genai",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.2.1-03",
  "skill": "1.2.1",
  "type": "single",
  "question": "An insurance company receives thousands of claim forms. Which use of AI adds the most value?",
  "options": [
   "Automating data extraction so staff focus on complex claims",
   "Letting the model pay every claim without checks",
   "Replacing the claim rules with random choices to speed up approval",
   "Deleting old claims to save storage"
  ],
  "answer": [
   0
  ],
  "hint": "Automate the repetitive part.",
  "explanation": "Automation of repetitive work, such as reading forms, frees people for work that needs judgment.",
  "optionNotes": [
   "Correct: automation of repetitive tasks.",
   "Wrong: high-risk decisions still need controls.",
   "Wrong: random choices add no value.",
   "Wrong: deleting data is not an AI benefit."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/artificial-intelligence/"
  ],
  "visual": {
   "use": "aws-ai-services",
   "map": [
    "textract",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.2.1-04",
  "skill": "1.2.1",
  "type": "multi",
  "question": "Which TWO are ways AI and ML add value to a business? (Select TWO.)",
  "options": [
   "Helping people make decisions with predictions",
   "Automating repetitive tasks at scale",
   "Guaranteeing results that are always correct",
   "Removing the need for any data",
   "Replacing every legal review"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Support and automation.",
  "explanation": "AI helps people decide and automates repetitive work at scale. It cannot guarantee correct results and needs data.",
  "optionNotes": [
   "Correct: decision support.",
   "Correct: automation and scale.",
   "Wrong: models can be wrong.",
   "Wrong: ML needs data.",
   "Wrong: humans still review important decisions."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/artificial-intelligence/"
  ],
  "visual": {
   "use": "ai-layers",
   "map": [
    "ml",
    "ai",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.2.2-01",
  "skill": "1.2.2",
  "type": "single",
  "question": "A payroll system must calculate tax exactly as the law defines it, with the same result every time. What fits best?",
  "options": [
   "A rules-based calculation",
   "A generative AI model",
   "A clustering model",
   "Reinforcement learning"
  ],
  "answer": [
   0
  ],
  "hint": "An exact outcome, not a prediction.",
  "explanation": "When a specific, known outcome is required, fixed rules are better than a model that predicts.",
  "optionNotes": [
   "Correct: rules give the exact result.",
   "Wrong: GenAI may give different answers.",
   "Wrong: clustering finds groups.",
   "Wrong: reinforcement learning learns by trial."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/machine-learning/"
  ],
  "visual": {
   "use": "ml-techniques",
   "map": [
    "rules",
    null,
    "clustering",
    null
   ]
  }
 },
 {
  "id": "aif-q-1.2.2-02",
  "skill": "1.2.2",
  "type": "single",
  "question": "A model would cost 200,000 USD a year to build and run but save only 20,000 USD. What should the company do?",
  "options": [
   "Skip the ML solution because the cost is higher than the benefit",
   "Build it anyway because AI is always worth it",
   "Build it and hide the cost in another budget",
   "Double the budget so the model becomes more accurate and pays off"
  ],
  "answer": [
   0
  ],
  "hint": "Cost-benefit analysis.",
  "explanation": "A cost-benefit analysis can show that ML is not worth it when costs exceed the expected value.",
  "optionNotes": [
   "Correct: the cost is higher than the benefit.",
   "Wrong: AI is not always worth the cost.",
   "Wrong: hiding costs is not an answer.",
   "Wrong: more spend does not fix a bad business case."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/machine-learning/"
  ],
  "visual": {
   "use": "ml-techniques",
   "map": [
    "rules",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.2.2-03",
  "skill": "1.2.2",
  "type": "single",
  "question": "In which situation is ML the WRONG tool?",
  "options": [
   "Sorting orders by order number",
   "Predicting which customers may cancel",
   "Finding unusual card payments",
   "Recommending products"
  ],
  "answer": [
   0
  ],
  "hint": "A simple fixed rule works.",
  "explanation": "Sorting by a known field is an exact rule. ML adds value when patterns are complex and outcomes are predicted.",
  "optionNotes": [
   "Correct: a simple rule does this.",
   "Wrong: churn prediction suits ML.",
   "Wrong: fraud detection suits ML.",
   "Wrong: recommendations suit ML."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/machine-learning/"
  ],
  "visual": {
   "use": "ml-techniques",
   "map": [
    "rules",
    "classification",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.2.2-04",
  "skill": "1.2.2",
  "type": "multi",
  "question": "Which TWO are signs that an ML solution may not be appropriate? (Select TWO.)",
  "options": [
   "The task needs one exact outcome every time",
   "The costs are higher than the expected benefit",
   "There is a lot of historical data",
   "The patterns are too complex for hand-written rules",
   "The solution must scale to millions of requests"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Exactness and cost.",
  "explanation": "ML predicts, so it is a poor fit when an exact answer is required or when the cost is higher than the value.",
  "optionNotes": [
   "Correct: exact outcomes suit rules.",
   "Correct: a bad cost-benefit case.",
   "Wrong: data helps ML.",
   "Wrong: complex patterns suit ML.",
   "Wrong: ML can scale."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/machine-learning/"
  ],
  "visual": {
   "use": "ml-techniques",
   "map": [
    "rules",
    "rules",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.2.3-01",
  "skill": "1.2.3",
  "type": "single",
  "question": "A real estate company wants to predict the sale price of a house in dollars. Which technique fits?",
  "options": [
   "Regression",
   "Classification",
   "Clustering",
   "Translation"
  ],
  "answer": [
   0
  ],
  "hint": "The output is a number.",
  "explanation": "Regression predicts a continuous number, such as a price.",
  "optionNotes": [
   "Correct: regression predicts numbers.",
   "Wrong: classification predicts categories.",
   "Wrong: clustering finds groups.",
   "Wrong: translation changes languages."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/machine-learning/"
  ],
  "visual": {
   "use": "ml-techniques",
   "map": [
    "regression",
    "classification",
    "clustering",
    null
   ]
  }
 },
 {
  "id": "aif-q-1.2.3-02",
  "skill": "1.2.3",
  "type": "single",
  "question": "A bank wants to label each transaction as fraud or not fraud. Which technique fits?",
  "options": [
   "Classification",
   "Regression",
   "Clustering",
   "Speech recognition"
  ],
  "answer": [
   0
  ],
  "hint": "The output is a category.",
  "explanation": "Classification predicts a category. Fraud or not fraud is binary classification.",
  "optionNotes": [
   "Correct: classification predicts categories.",
   "Wrong: regression predicts numbers.",
   "Wrong: clustering has no labels.",
   "Wrong: there is no audio here."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/machine-learning/"
  ],
  "visual": {
   "use": "ml-techniques",
   "map": [
    "classification",
    "regression",
    "clustering",
    null
   ]
  }
 },
 {
  "id": "aif-q-1.2.3-03",
  "skill": "1.2.3",
  "type": "single",
  "question": "A news site wants to group thousands of articles by similar topics. The articles have no labels. Which technique fits?",
  "options": [
   "Clustering",
   "Classification",
   "Regression",
   "Forecasting"
  ],
  "answer": [
   0
  ],
  "hint": "Groups without labels.",
  "explanation": "Clustering groups similar items in unlabeled data.",
  "optionNotes": [
   "Correct: clustering groups unlabeled items.",
   "Wrong: classification needs labels.",
   "Wrong: regression predicts numbers.",
   "Wrong: forecasting predicts future values."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/machine-learning/"
  ],
  "visual": {
   "use": "ml-techniques",
   "map": [
    "clustering",
    "classification",
    "regression",
    null
   ]
  }
 },
 {
  "id": "aif-q-1.2.3-04",
  "skill": "1.2.3",
  "type": "multi",
  "question": "Which TWO are classification problems? (Select TWO.)",
  "options": [
   "Deciding if an email is spam",
   "Deciding if an X-ray shows a broken bone",
   "Predicting tomorrow's temperature",
   "Estimating next quarter's revenue",
   "Grouping shoppers with no labels"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Pick a category.",
  "explanation": "Spam or not and broken or not are categories. Temperature and revenue are numbers (regression); grouping without labels is clustering.",
  "optionNotes": [
   "Correct: a category.",
   "Correct: a category.",
   "Wrong: a number: regression.",
   "Wrong: a number: regression.",
   "Wrong: clustering."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/machine-learning/"
  ],
  "visual": {
   "use": "ml-techniques",
   "map": [
    "classification",
    "classification",
    "regression",
    "regression",
    "clustering"
   ]
  }
 },
 {
  "id": "aif-q-1.2.4-01",
  "skill": "1.2.4",
  "type": "single",
  "question": "A factory uses cameras to spot scratched parts on a production line. Which AI application is this?",
  "options": [
   "Computer vision",
   "Natural language processing",
   "Speech recognition",
   "Recommendation system"
  ],
  "answer": [
   0
  ],
  "hint": "Seeing images.",
  "explanation": "Computer vision lets computers find objects and defects in images and video.",
  "optionNotes": [
   "Correct: vision on images.",
   "Wrong: NLP is for text.",
   "Wrong: speech recognition is for audio.",
   "Wrong: recommendations suggest items."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/computer-vision/"
  ],
  "visual": {
   "use": "aws-ai-services",
   "map": [
    "rekognition",
    "comprehend",
    "transcribe",
    "personalize"
   ]
  }
 },
 {
  "id": "aif-q-1.2.4-02",
  "skill": "1.2.4",
  "type": "single",
  "question": "A streaming service suggests shows based on what each viewer watched. Which AI application is this?",
  "options": [
   "Recommendation system",
   "Computer vision",
   "Fraud detection",
   "Machine translation"
  ],
  "answer": [
   0
  ],
  "hint": "Suggestions per user.",
  "explanation": "Recommendation systems suggest items based on past behavior of a user and similar users.",
  "optionNotes": [
   "Correct: a recommendation system.",
   "Wrong: no images are analyzed.",
   "Wrong: no fraud is checked.",
   "Wrong: no text is translated."
  ],
  "refs": [
   "https://docs.aws.amazon.com/personalize/latest/dg/what-is-personalize.html"
  ],
  "visual": {
   "use": "aws-ai-services",
   "map": [
    "personalize",
    "rekognition",
    null,
    "translate"
   ]
  }
 },
 {
  "id": "aif-q-1.2.4-03",
  "skill": "1.2.4",
  "type": "single",
  "question": "Employees ask questions in plain language and get answers drawn from the company's own documents. Which AI application is this?",
  "options": [
   "A knowledge base assistant",
   "An image classifier",
   "A time-series forecast",
   "A clustering job"
  ],
  "answer": [
   0
  ],
  "hint": "Answers from company documents.",
  "explanation": "A knowledge base lets a generative AI assistant find and use company documents to answer questions.",
  "optionNotes": [
   "Correct: a knowledge base assistant.",
   "Wrong: no images are classified.",
   "Wrong: no future values are predicted.",
   "Wrong: no groups are formed."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/generative-ai/"
  ],
  "visual": {
   "use": "ai-layers",
   "map": [
    "genai",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.2.4-04",
  "skill": "1.2.4",
  "type": "multi",
  "question": "A retailer wants to predict demand for next month and flag unusual card payments. Which TWO AI applications fit? (Select TWO.)",
  "options": [
   "Forecasting",
   "Fraud detection",
   "Speech recognition",
   "Computer vision",
   "Machine translation"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Future demand and odd payments.",
  "explanation": "Forecasting predicts future values such as demand. Fraud detection flags unusual payments.",
  "optionNotes": [
   "Correct: forecasting predicts demand.",
   "Correct: fraud detection flags payments.",
   "Wrong: no audio is involved.",
   "Wrong: no images are involved.",
   "Wrong: no text is translated."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/machine-learning/"
  ],
  "visual": {
   "use": "ml-techniques",
   "map": [
    "regression",
    "classification",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.2.5-01",
  "skill": "1.2.5",
  "type": "single",
  "question": "A data science team wants to build, train and deploy its own custom churn model. Which AWS service fits?",
  "options": [
   "Amazon SageMaker AI",
   "Amazon Polly",
   "Amazon Translate",
   "Amazon Lex"
  ],
  "answer": [
   0
  ],
  "hint": "Build your own model.",
  "explanation": "SageMaker AI is the AWS service to build, train and deploy custom ML models.",
  "optionNotes": [
   "Correct: SageMaker AI builds custom models.",
   "Wrong: Polly turns text into speech.",
   "Wrong: Translate translates text.",
   "Wrong: Lex builds chatbots."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html"
  ],
  "visual": {
   "use": "aws-ai-services",
   "map": [
    "sagemaker",
    "polly",
    "translate",
    "lex"
   ]
  }
 },
 {
  "id": "aif-q-1.2.5-02",
  "skill": "1.2.5",
  "type": "single",
  "question": "A news app wants to read articles aloud in a natural-sounding voice. Which AWS service fits?",
  "options": [
   "Amazon Polly",
   "Amazon Transcribe",
   "Amazon Comprehend",
   "Amazon Rekognition"
  ],
  "answer": [
   0
  ],
  "hint": "Text to speech.",
  "explanation": "Amazon Polly converts text into lifelike speech.",
  "optionNotes": [
   "Correct: Polly is text to speech.",
   "Wrong: Transcribe is speech to text.",
   "Wrong: Comprehend analyzes text.",
   "Wrong: Rekognition analyzes images."
  ],
  "refs": [
   "https://docs.aws.amazon.com/polly/latest/dg/what-is.html"
  ],
  "visual": {
   "use": "aws-ai-services",
   "map": [
    "polly",
    "transcribe",
    "comprehend",
    "rekognition"
   ]
  }
 },
 {
  "id": "aif-q-1.2.5-03",
  "skill": "1.2.5",
  "type": "single",
  "question": "A company wants a chatbot that understands what customers want in voice or text and helps them check order status. Which AWS service fits?",
  "options": [
   "Amazon Lex",
   "Amazon Translate",
   "Amazon Textract",
   "Amazon Polly"
  ],
  "answer": [
   0
  ],
  "hint": "Conversational interfaces.",
  "explanation": "Amazon Lex builds voice and text chatbots with speech recognition and natural language understanding.",
  "optionNotes": [
   "Correct: Lex builds chatbots.",
   "Wrong: Translate changes languages.",
   "Wrong: Textract reads documents.",
   "Wrong: Polly only speaks text."
  ],
  "refs": [
   "https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html"
  ],
  "visual": {
   "use": "aws-ai-services",
   "map": [
    "lex",
    "translate",
    "textract",
    "polly"
   ]
  }
 },
 {
  "id": "aif-q-1.2.5-04",
  "skill": "1.2.5",
  "type": "multi",
  "question": "A call center records calls in Spanish and needs English text of each call. Which TWO AWS services together fit? (Select TWO.)",
  "options": [
   "Amazon Transcribe",
   "Amazon Translate",
   "Amazon Polly",
   "Amazon Comprehend",
   "Amazon Lex"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Speech to text, then change language.",
  "explanation": "Transcribe turns the speech into Spanish text, and Translate turns that text into English.",
  "optionNotes": [
   "Correct: speech to text.",
   "Correct: Spanish text to English.",
   "Wrong: Polly makes speech, not text.",
   "Wrong: Comprehend analyzes text but does not translate.",
   "Wrong: Lex builds chatbots."
  ],
  "refs": [
   "https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html",
   "https://docs.aws.amazon.com/translate/latest/dg/what-is.html"
  ],
  "visual": {
   "use": "aws-ai-services",
   "map": [
    "transcribe",
    "translate",
    "polly",
    "comprehend",
    "lex"
   ]
  }
 },
 {
  "id": "aif-q-1.2.6-01",
  "skill": "1.2.6",
  "type": "single",
  "question": "A bank must explain each credit decision to regulators with the factors behind it. The data is tabular. Which approach fits best?",
  "options": [
   "A traditional ML model with feature attributions",
   "A large foundation model that writes a reason for each decision",
   "A text-to-image model",
   "A speech model"
  ],
  "answer": [
   0
  ],
  "hint": "Explainability on tabular data.",
  "explanation": "Traditional ML models on structured data can give feature-level explanations, which helps meet regulatory needs. A generated reason is not a verifiable attribution.",
  "optionNotes": [
   "Correct: traditional ML fits explainable tabular decisions.",
   "Wrong: generated text is not a verifiable explanation.",
   "Wrong: images are not needed.",
   "Wrong: speech is not needed."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html"
  ],
  "visual": {
   "use": "build-approach",
   "map": [
    "custom",
    "fm-prompt",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.2.6-02",
  "skill": "1.2.6",
  "type": "single",
  "question": "A company wants to summarize long, open-ended customer emails in many languages without collecting labeled data. Which approach fits best?",
  "options": [
   "A foundation model with prompting",
   "A linear regression model",
   "A clustering model",
   "A rules-based list of keywords per language"
  ],
  "answer": [
   0
  ],
  "hint": "Open-ended language work.",
  "explanation": "Foundation models handle open-ended language tasks like summarization out of the box, guided by prompts.",
  "optionNotes": [
   "Correct: FMs fit open-ended language tasks.",
   "Wrong: regression predicts numbers.",
   "Wrong: clustering groups items.",
   "Wrong: keyword rules cannot summarize."
  ],
  "refs": [
   "https://aws.amazon.com/what-is/generative-ai/"
  ],
  "visual": {
   "use": "build-approach",
   "map": [
    "fm-prompt",
    "custom",
    null,
    null
   ]
  }
 },
 {
  "id": "aif-q-1.2.6-03",
  "skill": "1.2.6",
  "type": "single",
  "question": "An ad system must score millions of requests per second in a few milliseconds at very low cost, using structured data. Which approach fits best?",
  "options": [
   "A small traditional ML model",
   "A large foundation model for each request",
   "A human review queue",
   "A fine-tuned image generator"
  ],
  "answer": [
   0
  ],
  "hint": "Operational constraints.",
  "explanation": "Small traditional models on structured data give the lowest latency and cost per prediction. Large FMs are slower and priced per token.",
  "optionNotes": [
   "Correct: small models are fast and cheap.",
   "Wrong: large FMs add latency and cost.",
   "Wrong: humans cannot keep up.",
   "Wrong: images are not needed."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html"
  ],
  "visual": {
   "use": "build-approach",
   "map": [
    "custom",
    "fm-prompt",
    null,
    "fm-tune"
   ]
  }
 },
 {
  "id": "aif-q-1.2.6-04",
  "skill": "1.2.6",
  "type": "multi",
  "question": "Which TWO factors favor a traditional ML model over a foundation model? (Select TWO.)",
  "options": [
   "Regulators need feature-level explanations",
   "Tight latency and cost limits on structured data",
   "The task is open-ended text generation",
   "There is no labeled data and the team must start fast",
   "Users chat in many languages"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Explainability and operations.",
  "explanation": "Explainability needs and strict latency or cost limits favor traditional ML. Open-ended language and no labeled data favor FMs.",
  "optionNotes": [
   "Correct: explainability favors traditional ML.",
   "Correct: operational limits favor traditional ML.",
   "Wrong: text generation favors FMs.",
   "Wrong: FMs can start with prompts.",
   "Wrong: multilingual chat favors FMs."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
   "https://aws.amazon.com/what-is/generative-ai/"
  ],
  "visual": {
   "use": "build-approach",
   "map": [
    "custom",
    "custom",
    "fm-prompt",
    "fm-prompt",
    "fm-prompt"
   ]
  }
 }
]);
