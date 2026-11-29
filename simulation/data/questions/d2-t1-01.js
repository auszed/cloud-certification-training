addQuestions([
{
 "id": "q-2.1.1-02", "skill": "2.1.1", "type": "single",
 "question": "A bike shop's support team wants an FM on Amazon Bedrock to draft replies to customers. Each request contains the customer's message and one or two photos of the returned part. Drafts must be ready in under 3 seconds, and the shop wants the lowest cost that meets these requirements. Which model should the team shortlist?",
 "options": [
  "Amazon Nova Micro, because it has the lowest latency and the lowest cost in the family.",
  "Amazon Nova Lite, because it accepts text and images and is fast and low cost.",
  "Amazon Nova Premier, because it is the most capable model in the family.",
  "Amazon Nova Canvas, because the requests contain photos."
 ],
 "answer": [1],
 "hint": "Check what each model accepts as input before you compare price.",
 "explanation": "Shortlisting starts with modality: the model must accept text and images and return text. Nova Micro is text only, so it is out. Nova Lite is multimodal, fast, and low cost, which fits the latency and cost goals. Nova Premier would work but costs more than this task needs.",
 "optionNotes": [
  "Wrong: Nova Micro accepts text only, so it cannot read the photos.",
  "Correct: multimodal input with low latency and low cost.",
  "Wrong: it meets the modality requirement, but it is built for the most complex tasks and is not the lowest-cost fit.",
  "Wrong: Nova Canvas generates images. It does not write replies about photos."
 ],
 "visual": {"use": "nova-models", "map": ["micro", null, "premier", "canvas"]},
 "library": ["amazon-nova"],
 "refs": ["https://docs.aws.amazon.com/nova/latest/userguide/what-is-nova.html"]
},
{
 "id": "q-2.1.1-03", "skill": "2.1.1", "type": "single",
 "question": "A company must choose between three FMs on Amazon Bedrock for drafting support replies. It has 800 real customer questions. There is no single correct wording for a reply, and the company wants each candidate scored on correctness, completeness, and helpfulness, with a short explanation for every score. Which approach gives a fair comparison with the LEAST manual effort?",
 "options": [
  "Run an automatic model evaluation job that reports accuracy and F1 against fixed labels.",
  "Run a model evaluation job that uses a judge model, with the same prompt dataset for every candidate.",
  "Run a human evaluation job in which support agents rate all three models in one job.",
  "Send the questions to each model, and compare the latency and the token counts of the three models in Amazon CloudWatch."
 ],
 "answer": [1],
 "hint": "The replies are free text, and the scores need explanations.",
 "explanation": "An Amazon Bedrock evaluation job with a judge model scores free-text responses on quality metrics such as correctness, completeness, and helpfulness, and explains each score. Using the same prompt dataset for every candidate makes the scores comparable.",
 "optionNotes": [
  "Wrong: accuracy and F1 suit tasks with fixed answers such as labels, not free-text replies.",
  "Correct: scores many free-text responses quickly on the requested qualities, with explanations.",
  "Wrong: a human evaluation job compares up to two models, and it takes much more reviewer time.",
  "Wrong: latency and token counts say nothing about the quality of the replies."
 ],
 "visual": {"use": "eval-methods", "map": ["auto", "judge", "human", "ops"]},
 "library": ["bedrock-evaluations"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-type-human.html"]
},
{
 "id": "q-2.1.1-04", "skill": "2.1.1", "type": "single",
 "question": "A law firm wants an FM on Amazon Bedrock to review merger agreements. Each agreement is about 450,000 tokens and must be sent in a single request, because clauses in different sections refer to each other. The task needs complex reasoning over text and scanned exhibits. Which model fits these requirements?",
 "options": [
  "Amazon Nova Pro",
  "Amazon Nova Micro",
  "Amazon Nova Sonic",
  "Amazon Nova Premier"
 ],
 "answer": [3],
 "hint": "Compare the size of one request with each model's context window.",
 "explanation": "The request must fit in the model's context window. Nova Premier has a context window of 1 million tokens and is the most capable model for complex tasks. Nova Pro has 300K tokens and Nova Micro has 128K tokens, so a 450,000-token agreement does not fit in either.",
 "optionNotes": [
  "Wrong: its 300K context window is smaller than one agreement.",
  "Wrong: it is text only, and its 128K context window is far too small.",
  "Wrong: Nova Sonic is a speech model for voice conversations.",
  "Correct: a 1M-token context window and the strongest reasoning in the family."
 ],
 "visual": {"use": "nova-models", "map": [null, "micro", "sonic", "premier"]},
 "library": ["amazon-nova"],
 "refs": ["https://docs.aws.amazon.com/nova/latest/userguide/what-is-nova.html"]
},
{
 "id": "q-2.1.2-02", "skill": "2.1.2", "type": "single",
 "question": "A retailer wants an FM to write product descriptions in its brand voice with a fixed structure: a hook, three benefits, and fit notes. The retailer has 3,000 approved pairs of spec sheet and published description. Few-shot prompts produce the right structure only some of the time. Which customization strategy should the retailer use?",
 "options": [
  "Continued pre-training on the published descriptions.",
  "A knowledge base that retrieves similar descriptions for each request.",
  "Supervised fine-tuning on the approved pairs.",
  "Model distillation with the current model as the teacher."
 ],
 "answer": [2],
 "hint": "The retailer has labeled input-output pairs and wants consistent style and format.",
 "explanation": "Supervised fine-tuning trains the model on labeled prompt-response pairs, which teaches behavior, style, and format that prompting cannot hold reliably. The 3,000 approved pairs are exactly this kind of data.",
 "optionNotes": [
  "Wrong: continued pre-training learns vocabulary from unlabeled text. It does not teach an input-to-output format.",
  "Wrong: retrieval adds facts to the prompt. The problem here is consistent style and structure, not missing facts.",
  "Correct: labeled pairs teach the model the brand voice and the fixed structure.",
  "Wrong: the teacher would be the model that already fails to hold the structure."
 ],
 "visual": {"use": "fm-customization", "map": ["cpt", "rag", "sft", "distill"]},
 "library": ["supervised-fine-tuning"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/custom-model-fine-tuning.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html"]
},
{
 "id": "q-2.1.2-03", "skill": "2.1.2", "type": "single",
 "question": "A parts distributor runs an assistant on an FM in Amazon Bedrock. Prices and stock levels change every day, and the assistant often quotes old values. An engineer proposes to fine-tune the model every week on the latest price list. Which approach meets the requirement for current answers with the LEAST ongoing effort?",
 "options": [
  "Use Retrieval Augmented Generation (RAG) so the model answers from the current price and stock data.",
  "Run supervised fine-tuning every night instead of every week.",
  "Run continued pre-training on all historical price lists.",
  "Use reinforcement fine-tuning with a grader that rewards correct prices."
 ],
 "answer": [0],
 "hint": "Facts that change often do not belong in model weights.",
 "explanation": "Fine-tuning teaches behavior and style. For new or changing facts, RAG is the right pattern: the application retrieves current data at request time and the model answers from it. No retraining is needed when prices change.",
 "optionNotes": [
  "Correct: the answer is grounded in data retrieved at request time, so it is always current.",
  "Wrong: nightly training jobs cost more, and the model is still out of date between runs.",
  "Wrong: continued pre-training teaches domain language. Old price lists make the answers less current.",
  "Wrong: a reward function does not give the model tomorrow's prices."
 ],
 "visual": {"use": "fm-customization", "map": ["rag", "sft", "cpt", "rft"]},
 "library": ["bedrock-knowledge-bases", "supervised-fine-tuning"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html"]
},
{
 "id": "q-2.1.2-04", "skill": "2.1.2", "type": "single",
 "question": "A company uses a large FM in Amazon Bedrock to turn shoppers' free-text questions into a JSON search query. The large model is accurate but too slow at peak load and too expensive at this volume. Model invocation logging has stored thousands of the large model's prompts and responses for this task in Amazon S3. There are no human-labeled examples. Which strategy gives a faster, cheaper model for this task?",
 "options": [
  "Continued pre-training of a smaller model on the logged prompts.",
  "Supervised fine-tuning of the large model on its own logged responses.",
  "Reinforcement fine-tuning of the large model with a reward function that is based on response latency.",
  "Model distillation with the large model as the teacher and a smaller model as the student."
 ],
 "answer": [3],
 "hint": "Which method moves a large model's skill on one task into a smaller model?",
 "explanation": "Model distillation trains a smaller student model on a larger teacher model's responses for one use case. Amazon Bedrock can take the prompt-response pairs from invocation logs, so no human labels are needed. The student is faster and costs less per request.",
 "optionNotes": [
  "Wrong: continued pre-training learns language from raw text. It does not teach the prompt-to-JSON task.",
  "Wrong: the large model stays just as slow and expensive after it is fine-tuned.",
  "Wrong: customization does not make a large model faster, and the task has no reward function.",
  "Correct: the student learns the narrow task from the teacher's logged answers."
 ],
 "visual": {"use": "fm-customization", "map": ["cpt", "sft", "rft", "distill"]},
 "library": ["model-distillation", "model-invocation-logging"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/distillation-data-prep-option-2.html"]
},
{
 "id": "q-2.1.3-01", "skill": "2.1.3", "type": "single",
 "question": "A payments company trains a binary fraud classifier on labeled tabular data with SageMaker AI built-in algorithms. A regulator requires that investigators can read directly from the model how much each feature pushed an order toward the fraud decision, without a separate explanation tool. Which algorithm should the company choose?",
 "options": [
  "Linear Learner",
  "AutoGluon-Tabular",
  "Random Cut Forest",
  "XGBoost"
 ],
 "answer": [0],
 "hint": "Which model's parameters are themselves the explanation?",
 "explanation": "A linear model is interpretable by design: its weights show how each feature moves the prediction. XGBoost is usually more accurate on tabular data but must be explained afterwards with a tool such as SHAP. The requirement for direct interpretability decides the choice.",
 "optionNotes": [
  "Correct: the learned weights are the explanation.",
  "Wrong: it trains and stacks several models, which is harder to interpret than any single one.",
  "Wrong: it is unsupervised and returns an anomaly score, not a classifier trained on the labels.",
  "Wrong: hundreds of trees need a separate explanation step such as SHAP values."
 ],
 "visual": {"use": "builtin-algorithms", "map": ["xgb", null, "rcf", null]},
 "library": ["xgboost"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/ll_hyperparameters.html"]
},
{
 "id": "q-2.1.3-02", "skill": "2.1.3", "type": "single",
 "question": "A new marketplace wants to flag suspicious transactions. It has millions of transaction records with numeric features, but no transaction has been labeled as fraud yet. The team needs a score for each record that shows how unusual it is. Which SageMaker AI built-in algorithm should the team use?",
 "options": [
  "XGBoost",
  "Random Cut Forest",
  "K-means",
  "DeepAR"
 ],
 "answer": [1],
 "hint": "There are no labels, and the output is a score per record.",
 "explanation": "Random Cut Forest is an unsupervised algorithm that assigns an anomaly score to each data point. It needs no labels. When labels arrive later, a supervised algorithm such as XGBoost becomes an option.",
 "optionNotes": [
  "Wrong: XGBoost is supervised and needs a labeled target.",
  "Correct: unsupervised anomaly scores, one per record.",
  "Wrong: K-means groups records into clusters. It does not return an anomaly score.",
  "Wrong: DeepAR forecasts future values of time series."
 ],
 "visual": {"use": "builtin-algorithms", "map": ["xgb", "rcf", "kmeans", "deepar"]},
 "library": ["random-cut-forest"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/randomcutforest.html"]
},
{
 "id": "q-2.1.3-03", "skill": "2.1.3", "type": "single",
 "question": "A retailer needs weekly demand forecasts for 20,000 related products. Many products have short sales histories. Planners need a range for each forecast, for example the 10th and 90th percentiles, to set safety stock. Which SageMaker AI built-in algorithm fits BEST?",
 "options": [
  "K-means, with one cluster for each family of products.",
  "Linear Learner, with one model per product.",
  "DeepAR, with one model trained across all products.",
  "Random Cut Forest, with one score per week."
 ],
 "answer": [2],
 "hint": "The target is a future value of many related time series, with a range around it.",
 "explanation": "DeepAR trains one model across many related time series and produces probabilistic forecasts, so planners get quantiles and not only a single value. Learning across products also helps the ones with short histories.",
 "optionNotes": [
  "Wrong: clustering groups products. It does not forecast demand.",
  "Wrong: 20,000 separate models are costly to run, give one value without a range, and learn nothing from related products.",
  "Correct: one model for many related series, with probabilistic outputs.",
  "Wrong: it detects anomalies in past data. It does not forecast."
 ],
 "visual": {"use": "builtin-algorithms", "map": ["kmeans", null, "deepar", "rcf"]},
 "library": [],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/deepar.html"]
},
{
 "id": "q-2.1.3-04", "skill": "2.1.3", "type": "single",
 "question": "An online shop scores every order for fraud at checkout. The labeled training data is tabular. Fraud depends on combinations of features, such as a small first order shipped far away at night. The score must return in a few milliseconds, and accuracy matters most. Explanations can be produced later for the orders that investigators review. Which approach should the shop choose?",
 "options": [
  "Linear Learner, because its weights are easy to read.",
  "An FM in Amazon Bedrock that receives each order as a prompt.",
  "Random Cut Forest, because fraud is rare.",
  "XGBoost, with SHAP values computed for reviewed orders."
 ],
 "answer": [3],
 "hint": "Feature interactions matter, the data is tabular and labeled, and latency is tight.",
 "explanation": "XGBoost is usually the most accurate choice for labeled tabular data with non-linear feature interactions, and it scores quickly. Because explanations are only needed afterwards for reviewed orders, SHAP values cover that requirement.",
 "optionNotes": [
  "Wrong: a linear model is weaker on interactions between features, and accuracy matters most here.",
  "Wrong: an FM call is slower and costs more per order than a small tabular model.",
  "Wrong: it ignores the labels that the shop already has.",
  "Correct: strong on tabular interactions, fast to score, and explainable afterwards."
 ],
 "visual": {"use": "builtin-algorithms", "map": [null, null, "rcf", "xgb"]},
 "library": ["xgboost"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html"]
},
{
 "id": "q-2.1.4-02", "skill": "2.1.4", "type": "single",
 "question": "A finance team keys in 4,000 supplier invoices per month. The invoices come from hundreds of suppliers, each with its own layout. The team needs the vendor name, invoice number, total, and line items, with a confidence score for each field. The company has no ML engineers. Which solution has the LEAST development and operational effort?",
 "options": [
  "Train a custom document model in SageMaker AI on labeled invoices.",
  "Fine-tune an FM in Amazon Bedrock on pairs of invoice image and JSON output.",
  "Use Amazon Textract expense analysis.",
  "Build one extraction template for each supplier layout."
 ],
 "answer": [2],
 "hint": "Is there a pre-trained service made for exactly this document type?",
 "explanation": "Amazon Textract expense analysis is pre-trained for invoices and receipts. It returns summary fields such as vendor name, invoice ID, and total, plus line items, each with a confidence score, and it needs no training and no templates.",
 "optionNotes": [
  "Wrong: this needs labeled data, training, and hosting, which the company cannot staff.",
  "Wrong: fine-tuning needs a prepared dataset and evaluation, for a task that a managed service already solves.",
  "Correct: a pre-trained service for invoices, with no training and no templates.",
  "Wrong: hundreds of templates must be built and maintained whenever a layout changes."
 ],
 "visual": {"use": "build-approach", "map": ["custom", "fm-tune", "ai", null]},
 "library": ["textract"],
 "refs": ["https://docs.aws.amazon.com/textract/latest/dg/invoices-receipts.html"]
},
{
 "id": "q-2.1.4-03", "skill": "2.1.4", "type": "single",
 "question": "A bike workshop wants to sort photos of returned parts into four classes that are specific to its business: ok, cracked carbon, bent rotor, and worn chain. It has about 150 labeled photos for each class. The workshop has no ML team and does not want to write training code. Which solution should it use?",
 "options": [
  "Amazon Rekognition Custom Labels, trained on the labeled photos.",
  "Amazon Rekognition label detection (DetectLabels).",
  "A custom image model that is trained in a SageMaker AI training job.",
  "Amazon Textract, with the class names as queries."
 ],
 "answer": [0],
 "hint": "The classes are the workshop's own, and the labeled set is small.",
 "explanation": "Amazon Rekognition Custom Labels trains a model for your own image classes from hundreds of labeled images instead of thousands, with no ML code. It sits between a pre-trained service and a fully custom model.",
 "optionNotes": [
  "Correct: your own classes, a small labeled set, and no training code.",
  "Wrong: DetectLabels returns common objects and scenes. It does not know the workshop's defect classes.",
  "Wrong: this gives full control, but it needs ML skills and code that the workshop does not have.",
  "Wrong: Textract extracts text and form data from documents."
 ],
 "visual": {"use": "build-approach", "map": ["ai", null, "custom", null]},
 "library": ["rekognition-custom-labels", "rekognition"],
 "refs": ["https://docs.aws.amazon.com/rekognition/latest/customlabels-dg/what-is.html"]
},
{
 "id": "q-2.1.4-04", "skill": "2.1.4", "type": "single",
 "question": "A support manager wants a short written summary of each long customer conversation. The instructions change often, for example \"focus on the refund request\" or \"list open actions for the next agent\". There is no labeled training data. Which solution fits BEST?",
 "options": [
  "An Amazon Comprehend custom classifier.",
  "An FM in Amazon Bedrock with a prompt for each instruction.",
  "A sequence-to-sequence model trained from scratch in SageMaker AI.",
  "Amazon Comprehend key phrase extraction."
 ],
 "answer": [1],
 "hint": "The task is open-ended text generation, and the instructions keep changing.",
 "explanation": "Open-ended tasks such as free-form summaries with changing instructions suit an FM with prompting. No training data is needed, and a new instruction is only a new prompt.",
 "optionNotes": [
  "Wrong: a classifier assigns one of a fixed set of classes. It does not write summaries.",
  "Correct: flexible free-text output, steered by the prompt, with no training.",
  "Wrong: this needs a large labeled dataset and long training, and a new instruction would mean new training.",
  "Wrong: a list of key phrases is not a summary that follows an instruction."
 ],
 "visual": {"use": "build-approach", "map": ["ai", "fm-prompt", "custom", null]},
 "library": ["comprehend", "prompt-engineering"],
 "refs": ["https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html"]
},
{
 "id": "q-2.1.5-02", "skill": "2.1.5", "type": "single",
 "question": "Sales managers want to ask questions in plain English, such as \"Which brand grew the most last quarter?\" and \"What was net revenue per region in March?\". The data is in tables in Amazon Redshift. Answers must be exact totals. Which RAG pattern should the company use?",
 "options": [
  "Export the tables to PDF files and index them in a vector knowledge base.",
  "A knowledge base with GraphRAG on Amazon Neptune Analytics.",
  "A vector knowledge base with hierarchical chunking of CSV exports.",
  "A knowledge base for structured data that turns each question into SQL."
 ],
 "answer": [3],
 "hint": "The answers need counts, sums, filters, and joins over tables.",
 "explanation": "An Amazon Bedrock knowledge base for structured data converts a natural language question into SQL, runs it on the query engine (Amazon Redshift), and returns the result. Exact totals come from the database, not from text chunks.",
 "optionNotes": [
  "Wrong: similarity search over chunks of table text cannot add up rows reliably.",
  "Wrong: GraphRAG connects entities across documents. It does not compute totals over tables.",
  "Wrong: a different chunking strategy still retrieves text. It does not run aggregations.",
  "Correct: text-to-SQL returns exact results from the tables."
 ],
 "visual": {"use": "rag-patterns", "map": ["vector", "graph", null, "structured"]},
 "library": ["kb-structured-data"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-structured.html"]
},
{
 "id": "q-2.1.5-03", "skill": "2.1.5", "type": "single",
 "question": "Mechanics ask an assistant whether parts from different brands work together. The answer depends on facts that sit in different documents: a compatibility chart from one brand, a manual from another, and service bulletins that override older statements. A vector knowledge base often retrieves only one of the needed documents. Which RAG pattern should improve these answers?",
 "options": [
  "A knowledge base for structured data that converts each question into SQL for a query engine.",
  "The same vector knowledge base with a smaller chunk size.",
  "A knowledge base with GraphRAG, which follows links between entities to related chunks.",
  "The same vector knowledge base with a longer system prompt."
 ],
 "answer": [2],
 "hint": "The question connects entities across several documents.",
 "explanation": "GraphRAG in Amazon Bedrock Knowledge Bases builds a graph of entities in Amazon Neptune Analytics. At query time it runs a vector search, finds the graph nodes linked to the retrieved chunks, and traverses to related chunks in other documents. That suits questions that connect entities across documents.",
 "optionNotes": [
  "Wrong: the facts are in documents, not in database tables.",
  "Wrong: smaller chunks do not link a chart, a manual, and a bulletin to each other.",
  "Correct: graph traversal brings in related chunks from the other documents.",
  "Wrong: the prompt cannot add documents that retrieval did not return."
 ],
 "visual": {"use": "rag-patterns", "map": ["structured", "vector", "graph", null]},
 "library": ["graphrag-neptune"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-graphs.html"]
},
{
 "id": "q-2.1.5-04", "skill": "2.1.5", "type": "multi",
 "question": "A company connects an Amazon Bedrock knowledge base for structured data to Amazon Redshift so that managers can ask questions about sales. The generated SQL is sometimes wrong because column names are unclear. The security team also requires that the knowledge base can never read HR tables in the same database. Which actions meet these requirements? (Select TWO.)",
 "options": [
  "Add table and column descriptions and curated example queries to the query generation context.",
  "List only the sales tables as inclusions, and rely on that list to block the HR tables.",
  "Give the knowledge base a database user with read-only grants on the sales schema only.",
  "Stop syncing the knowledge base after schema changes, so that the metadata stays stable.",
  "Convert the HR tables to a different file format."
 ],
 "answer": [0, 2],
 "hint": "One action improves SQL quality. The other is a real access control in the database.",
 "explanation": "Descriptions and curated queries give the model the context to write correct SQL. Access must be enforced in the database: a user or role with read-only grants on the sales schema cannot read HR tables. Inclusions and exclusions improve accuracy but are not a security control.",
 "optionNotes": [
  "Correct: descriptions and example queries improve the generated SQL.",
  "Wrong: inclusions guide query generation. They are not a security control.",
  "Correct: database permissions decide what the knowledge base can read.",
  "Wrong: the knowledge base must be synced after schema changes to refresh its metadata.",
  "Wrong: the file format does not control who can query a table."
 ],
 "visual": {"use": "rag-patterns", "map": ["structured", null, "structured", null, null]},
 "library": ["kb-structured-data"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-structured-create.html", "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_QueryGenerationConfiguration.html"]
},
{
 "id": "q-2.1.6-01", "skill": "2.1.6", "type": "single",
 "question": "An ML engineer tunes a neural network forecaster with SageMaker AI automatic model tuning. Each training job runs up to 30 epochs and reports the validation metric after every epoch. Most configurations are clearly weak after a few epochs, but they still run to the end. The engineer wants to cut tuning time and cost without lowering the quality of the best model. Which tuning strategy should the engineer use?",
 "options": [
  "Grid search over all hyperparameter ranges.",
  "Bayesian optimization with more parallel jobs.",
  "Random search with a larger job budget.",
  "Hyperband."
 ],
 "answer": [3],
 "hint": "Which strategy stops weak configurations before they finish?",
 "explanation": "Hyperband is made for iterative training that reports a metric per epoch. It compares jobs at the same point and stops the weak ones early, so compute goes to promising configurations. Stopped jobs are billed only for the epochs they ran.",
 "optionNotes": [
  "Wrong: grid search runs every combination to the end, and it supports categorical values only.",
  "Wrong: more parallel jobs finish sooner, but every job still runs all 30 epochs.",
  "Wrong: a larger budget raises the cost. Weak jobs still run to the end.",
  "Correct: weak configurations are stopped after a few epochs."
 ],
 "visual": {"use": "hpo-strategies", "map": ["grid", "bayesian", "random", "hyperband"]},
 "library": ["automatic-model-tuning"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-how-it-works.html"]
},
{
 "id": "q-2.1.6-02", "skill": "2.1.6", "type": "multi",
 "question": "A team must deliver a tuned model by tomorrow morning. Each training job takes 3 hours. The account quota allows 40 training instances at the same time, and the budget covers 40 jobs. Finishing on time matters more than finding the very best hyperparameters. Which choices meet the deadline? (Select TWO.)",
 "options": [
  "Use the random search strategy.",
  "Use Bayesian optimization with one job at a time.",
  "Set the maximum number of parallel training jobs to 40.",
  "Use grid search over the continuous learning rate range.",
  "Use warm start with last year's tuning job for a different model."
 ],
 "answer": [0, 2],
 "hint": "Which strategy does not need the results of earlier jobs?",
 "explanation": "Random search chooses each configuration independently, so all jobs can run at the same time without hurting the search. Running the 40 jobs in parallel finishes in about 3 hours. The tradeoff is that the search does not learn from earlier results.",
 "optionNotes": [
  "Correct: independent choices, so it runs the most jobs in parallel.",
  "Wrong: 40 jobs in sequence take about 120 hours.",
  "Correct: all jobs run at once and finish within the deadline.",
  "Wrong: grid search works with categorical values only.",
  "Wrong: warm start needs parent jobs with the same objective and hyperparameters."
 ],
 "visual": {"use": "hpo-strategies", "map": ["random", "bayesian", null, "grid", null]},
 "library": ["automatic-model-tuning"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-how-it-works.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-considerations.html"]
},
{
 "id": "q-2.1.6-03", "skill": "2.1.6", "type": "single",
 "question": "A SageMaker AI training job trains an XGBoost model for a fixed 5,000 rounds. The logs show that the validation metric stops improving after about 600 rounds. The team wants to reduce training time and cost and keep the same model quality. What should the team do?",
 "options": [
  "Set early_stopping_rounds and keep the validation channel.",
  "Move the job to a larger instance type.",
  "Set max_depth to 1.",
  "Remove the validation channel, so that each boosting round runs faster."
 ],
 "answer": [0],
 "hint": "Most of the 5,000 rounds add cost and nothing else.",
 "explanation": "With early_stopping_rounds, XGBoost stops when the validation metric has not improved for the given number of rounds, and the best model is used. The job ends soon after round 600 instead of running all 5,000 rounds.",
 "optionNotes": [
  "Correct: training stops when validation stops improving, and the best model is kept.",
  "Wrong: the job finishes sooner but costs more per hour, and it still runs 4,400 useless rounds.",
  "Wrong: very shallow trees train faster but underfit, so quality drops.",
  "Wrong: without validation data the job cannot tell when to stop."
 ],
 "visual": {"use": "training-curves", "map": ["good", null, "underfit", null]},
 "library": ["xgboost", "training-curves"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost_hyperparameters.html"]
},
{
 "id": "q-2.1.6-04", "skill": "2.1.6", "type": "single",
 "question": "A team runs SageMaker AI automatic model tuning with Bayesian optimization and a budget of 60 training jobs. To finish quickly, the team starts all 60 jobs at the same time. The best model is no better than the one from an earlier random search. The team can accept a longer tuning time. Which change is MOST likely to produce a better model with the same budget?",
 "options": [
  "Switch to grid search with the same 60 jobs.",
  "Lower the number of parallel jobs, for example to 6.",
  "Raise the budget to 600 jobs, and start all of them in parallel.",
  "Choose a different objective metric."
 ],
 "answer": [1],
 "hint": "How does Bayesian optimization choose the next hyperparameter values?",
 "explanation": "Bayesian optimization learns from finished jobs to choose the next values. If all jobs start together, no job can learn from another, and the search behaves like random search. Fewer parallel jobs take longer but let later jobs use earlier results.",
 "optionNotes": [
  "Wrong: grid search supports categorical values only and does not learn from results.",
  "Correct: later jobs are chosen with knowledge of earlier results.",
  "Wrong: this costs ten times more, and the jobs still cannot learn from each other.",
  "Wrong: the metric defines what \"better\" means. It does not make the search smarter."
 ],
 "visual": {"use": "hpo-strategies", "map": ["grid", "bayesian", null, null]},
 "library": ["automatic-model-tuning"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-considerations.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-how-it-works.html"]
},
{
 "id": "q-2.1.7-01", "skill": "2.1.7", "type": "single",
 "question": "A part-finder feature turns shoppers' questions into a JSON query. The team measured three options on the same test set. Amazon Nova Pro: 95% exact match, p90 latency 2.8 seconds. Base Amazon Nova Micro: 81%, 0.9 seconds. Nova Micro distilled from Nova Pro: 93%, 0.9 seconds. The product owner accepts an accuracy loss of up to 3 points, and results must appear in under 1 second. Which option should the team deploy?",
 "options": [
  "Nova Pro, because it has the highest accuracy.",
  "Base Nova Micro, because it needs no customization job and has the lowest price.",
  "Distilled Nova Micro, with Nova Pro kept as a fallback for unclear queries.",
  "Nova Pro with shorter prompts."
 ],
 "answer": [2],
 "hint": "Apply both rules: the latency limit and the accepted accuracy loss.",
 "explanation": "Only the distilled model meets both rules: 0.9 seconds is under the limit, and 93% is 2 points below Nova Pro. Distillation gives a small model most of a large model's accuracy on one narrow task, at lower latency and cost.",
 "optionNotes": [
  "Wrong: 2.8 seconds breaks the 1-second requirement.",
  "Wrong: 81% is 14 points below Nova Pro, far more than the accepted loss.",
  "Correct: within 3 points of the teacher and under 1 second.",
  "Wrong: shorter prompts help a little, but nothing shows that they close a gap from 2.8 seconds to under 1 second."
 ],
 "visual": {"use": "fm-cost-levers", "map": [null, null, "distill", null]},
 "library": ["model-distillation"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html"]
},
{
 "id": "q-2.1.7-02", "skill": "2.1.7", "type": "single",
 "question": "A company classifies 5 million short text messages per day into 6 intents with an FM on Amazon Bedrock. In a test on labeled messages, every Amazon Nova text model reached the required accuracy. The company wants the lowest latency and the lowest cost per message. Which model should the company use?",
 "options": [
  "Amazon Nova Premier",
  "Amazon Nova Pro",
  "Amazon Nova Sonic",
  "Amazon Nova Micro"
 ],
 "answer": [3],
 "hint": "All candidates are accurate enough, so the other two criteria decide.",
 "explanation": "When several models meet the quality bar, choose the smallest one. Nova Micro is text only and has the lowest latency and cost in the family, which fits a short text classification task at high volume.",
 "optionNotes": [
  "Wrong: the most capable model also has the highest cost and latency, with no benefit here.",
  "Wrong: it balances accuracy, speed, and cost, but it costs more than this task needs.",
  "Wrong: Nova Sonic is a speech model.",
  "Correct: it meets the accuracy bar at the lowest latency and cost."
 ],
 "visual": {"use": "nova-models", "map": ["premier", null, "sonic", "micro"]},
 "library": ["amazon-nova"],
 "refs": ["https://docs.aws.amazon.com/nova/latest/userguide/what-is-nova.html"]
},
{
 "id": "q-2.1.7-03", "skill": "2.1.7", "type": "single",
 "question": "Every night a company summarizes about 200,000 documents with an FM on Amazon Bedrock. The summaries are read the next morning, so no user waits for a response. The company wants to lower the inference cost and keep the same model. Which option should the company choose?",
 "options": [
  "Batch inference with the documents in Amazon S3.",
  "On-demand requests sent in parallel from many AWS Lambda functions.",
  "Intelligent prompt routing between two models.",
  "A larger model, so that fewer retries are needed."
 ],
 "answer": [0],
 "hint": "Nobody waits for the answers.",
 "explanation": "Batch inference processes a large set of prompts asynchronously from files in Amazon S3. It suits offline workloads where no user is waiting, and it costs less than request-by-request inference. The tradeoff is that results arrive only when the job completes.",
 "optionNotes": [
  "Correct: an asynchronous job for a large offline workload, at lower cost.",
  "Wrong: this is still on-demand pricing, and the parallel calls can run into quotas.",
  "Wrong: routing changes the model for some requests, and the company wants to keep the same model.",
  "Wrong: a larger model raises the cost of every summary."
 ],
 "visual": {"use": "fm-cost-levers", "map": ["batch", null, "routing", null]},
 "library": ["bedrock-batch-inference"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html"]
},
{
 "id": "q-2.1.7-04", "skill": "2.1.7", "type": "single",
 "question": "An assistant on Amazon Bedrock answers customer questions in English. About 70% are simple, such as opening hours, and a small model answers them well. The rest are complex and need a larger model from the same family. The team wants to lower cost and keep quality on the complex questions, without building its own classifier. Which option should the team use?",
 "options": [
  "Prompt caching for the system prompt.",
  "Intelligent prompt routing.",
  "Model distillation of the larger model.",
  "The larger model for every request, with a lower maximum output length."
 ],
 "answer": [1],
 "hint": "Easy and hard requests are mixed, and each should go to the model that fits it.",
 "explanation": "Intelligent prompt routing sends each request to a model in the same family, based on the predicted response quality: simple requests go to the smaller model and complex ones to the larger model. It fits mixed traffic in English and needs no custom classifier.",
 "optionNotes": [
  "Wrong: caching lowers the cost of a repeated prompt prefix. The simple questions would still go to the large model.",
  "Correct: each request goes to the smaller or larger model, based on predicted quality.",
  "Wrong: distillation targets one narrow task and needs a job and an evaluation. The traffic here is mixed.",
  "Wrong: the simple questions are still answered at the large model's price."
 ],
 "visual": {"use": "fm-cost-levers", "map": ["cache", "routing", "distill", null]},
 "library": ["intelligent-prompt-routing"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html"]
},
{
 "id": "q-2.1.8-02", "skill": "2.1.8", "type": "single",
 "question": "A support center stores a stereo recording of each call in Amazon S3, with one channel per speaker. Managers want a transcript, the sentiment of the customer and of the agent in each part of the call, a flag when the word \"refund\" is mentioned or the required disclaimer is missing, and personal data removed from the transcript. Which solution meets these requirements with the LEAST development effort?",
 "options": [
  "Amazon Comprehend sentiment analysis on the audio files.",
  "Amazon Transcribe Call Analytics.",
  "Amazon Rekognition video analysis of the recordings.",
  "A custom speech model trained in SageMaker AI."
 ],
 "answer": [1],
 "hint": "One service starts from the audio and covers all four outputs.",
 "explanation": "Amazon Transcribe Call Analytics transcribes the recording and adds sentiment per speaker and per part of the call, categories that flag calls by rules such as mentioned or missing phrases, and PII redaction.",
 "optionNotes": [
  "Wrong: Amazon Comprehend analyzes text. It cannot read audio files.",
  "Correct: transcript, speaker sentiment, categories, and redaction from one job.",
  "Wrong: Amazon Rekognition analyzes images and video, not speech.",
  "Wrong: this is far more effort than a managed service that already has these features."
 ],
 "visual": {"use": "ai-services", "map": ["comprehend", "transcribe", "rekognition", null]},
 "library": ["transcribe", "comprehend"],
 "refs": ["https://docs.aws.amazon.com/transcribe/latest/dg/call-analytics.html"]
},
{
 "id": "q-2.1.8-03", "skill": "2.1.8", "type": "single",
 "question": "A company has transcripts of its support calls as text files. Each transcript must be sent to exactly one of six internal teams. The company has 4,000 past transcripts with the correct team as a label, and it does not want to write ML code. Which solution should the company use?",
 "options": [
  "Amazon Comprehend sentiment analysis.",
  "Amazon Translate with a custom terminology for the team names.",
  "Amazon Textract queries.",
  "An Amazon Comprehend custom classifier in multi-class mode."
 ],
 "answer": [3],
 "hint": "The classes are the company's own, and each document gets exactly one.",
 "explanation": "Amazon Comprehend custom classification trains a classifier on your labeled documents without ML code. Multi-class mode assigns exactly one class to each document, and an asynchronous job can classify each day's transcripts.",
 "optionNotes": [
  "Wrong: sentiment says whether text is positive or negative. It does not pick a team.",
  "Wrong: Amazon Translate changes the language of text.",
  "Wrong: Amazon Textract extracts data from scanned documents and images.",
  "Correct: your own labels, one class per document, and no ML code."
 ],
 "visual": {"use": "ai-services", "map": [null, "translate", "textract", "comprehend"]},
 "library": ["comprehend"],
 "refs": ["https://docs.aws.amazon.com/comprehend/latest/dg/how-document-classification.html"]
},
{
 "id": "q-2.1.8-04", "skill": "2.1.8", "type": "multi",
 "question": "A company receives supplier invoices as PDF files of one to five pages in Amazon S3. It uses Amazon Textract to extract the total and the line items for its ERP system. Wrong totals must not reach the ERP system without a check. Which actions should the company take? (Select TWO.)",
 "options": [
  "Call the synchronous AnalyzeExpense operation for every five-page PDF.",
  "Start an asynchronous expense analysis job for each multipage PDF.",
  "Use Amazon Rekognition text detection to read the totals.",
  "Send a total to a person when its confidence score is below a threshold.",
  "Create one template per supplier before the first invoice is processed."
 ],
 "answer": [1, 3],
 "hint": "One action handles documents with several pages. The other uses the score that comes with each field.",
 "explanation": "Multipage PDF files need the asynchronous StartExpenseAnalysis operation. The synchronous AnalyzeExpense operation is for single pages. Each extracted field has a confidence score, so totals below a threshold can go to a person before they reach the ERP system.",
 "optionNotes": [
  "Wrong: the synchronous operation processes single-page documents.",
  "Correct: the asynchronous operation handles multipage PDF files.",
  "Wrong: Rekognition text detection is for text in photos of scenes or products, not for invoice fields.",
  "Correct: low-confidence fields get a human check.",
  "Wrong: expense analysis needs no templates."
 ],
 "visual": {"use": "ai-services", "map": [null, "textract", "rekognition", "textract", null]},
 "library": ["textract"],
 "refs": ["https://docs.aws.amazon.com/textract/latest/dg/invoices-receipts.html"]
}
]);
