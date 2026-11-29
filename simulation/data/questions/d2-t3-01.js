addQuestions([
{
 "id": "q-2.3.1-02", "skill": "2.3.1", "type": "multi",
 "question": "An auditor asks a bank to rebuild exactly the fraud model that was approved eight months ago. The training file in Amazon S3 has been overwritten several times since then, and the training code has changed. The bank wants every future training run to be reproducible. Which information must each run record? (Select TWO.)",
 "options": [
  "The Git commit of the training code and the URI of the container image.",
  "The S3 version ID of the training data and the random seed.",
  "The name of the notebook from which the run was started.",
  "The final accuracy, without the hyperparameters.",
  "The S3 key of the training file, so that the latest file can be read again."
 ],
 "answer": [0, 1],
 "hint": "To repeat a run you need the same code, the same environment, the same data, and the same randomness.",
 "explanation": "A run can be repeated when its code version, container image, data version, hyperparameters, and seed are logged, for example as parameters in a SageMaker AI MLflow App. With S3 Versioning, the version ID points to the exact file that was used, even after the file is overwritten.",
 "optionNotes": [
  "Correct: the exact code and the exact environment.",
  "Correct: the exact data, and the same random choices.",
  "Wrong: the notebook name does not fix the code or the data.",
  "Wrong: a result cannot be reproduced without its inputs.",
  "Wrong: the key returns the latest file, not the file that the run used."
 ],
 "visual": {"use": "experiment-record", "map": ["mlflow", "mlflow", null, null, null]},
 "library": ["mlflow"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow-track-experiments.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html"]
},
{
 "id": "q-2.3.1-03", "skill": "2.3.1", "type": "single",
 "question": "Data scientists track their experiments in a SageMaker AI MLflow App. When a run is good enough, its model must become a new version in SageMaker Model Registry, where the risk team approves it. Today a data scientist copies the model file by hand. Which approach removes the manual step?",
 "options": [
  "Add a tag named approved to the training job.",
  "Enable automatic model registration for the MLflow App, and register the run's model with mlflow.register_model().",
  "Copy model.tar.gz to an S3 prefix named approved.",
  "Create an Amazon CloudWatch dashboard that shows the best run."
 ],
 "answer": [1],
 "hint": "The MLflow App can keep SageMaker Model Registry in sync.",
 "explanation": "With automatic model registration enabled, a model registered in MLflow is also registered in SageMaker Model Registry: a model package group and a new version are created. The version then goes through the normal approval flow.",
 "optionNotes": [
  "Wrong: a tag does not create a model version or an approval record.",
  "Correct: registering in MLflow creates the version in Model Registry.",
  "Wrong: a folder has no versions, approval status, or history.",
  "Wrong: a dashboard shows metrics. It does not register a model."
 ],
 "visual": {"use": "experiment-record", "map": [null, "registry", null, null]},
 "library": ["mlflow", "model-registry"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow-track-experiments-model-registration.html"]
},
{
 "id": "q-2.3.1-04", "skill": "2.3.1", "type": "single",
 "question": "A team keeps the prompt for a support assistant as a string in application code. After a customer complaint, nobody can tell which wording produced a certain reply, and the team cannot go back to last month's prompt with confidence. Which approach makes the prompt experiments reproducible?",
 "options": [
  "Store the prompt in an environment variable of the AWS Lambda function.",
  "Keep editing the draft prompt in Amazon Bedrock Prompt Management, and call the draft from the application in every environment.",
  "Create a numbered version in Amazon Bedrock Prompt Management for each release, and call that version from the application.",
  "Register the prompt text as a model in SageMaker Model Registry."
 ],
 "answer": [2],
 "hint": "A production prompt should be an unchangeable snapshot with an identifier.",
 "explanation": "A version in Amazon Bedrock Prompt Management is an immutable snapshot of a prompt. The application calls a specific version, so every reply can be traced to one wording, and a rollback means pointing back to the previous version.",
 "optionNotes": [
  "Wrong: an environment variable has no history, and a change overwrites the old text.",
  "Wrong: the draft changes with every edit, so replies cannot be traced to a fixed wording.",
  "Correct: immutable, numbered versions give traceability and rollback.",
  "Wrong: Model Registry versions models, not prompts."
 ],
 "visual": {"use": "experiment-record", "map": [null, null, "prompts", "registry"]},
 "library": ["bedrock-prompt-management"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-deploy.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html"]
},
{
 "id": "q-2.3.2-01", "skill": "2.3.2", "type": "single",
 "question": "A model predicts the resale price of used bikes. The real resale price becomes known about three weeks after each prediction. The team wants a warning as early as possible when production data starts to differ from the data that the model was trained on. What should the team monitor?",
 "options": [
  "The model's error against the real resale prices, as soon as they are known.",
  "The latency of the endpoint.",
  "The distribution of each input feature, compared with the training data.",
  "The number of invocations per minute."
 ],
 "answer": [2],
 "hint": "Which signal needs no labels?",
 "explanation": "Data drift compares the distributions of current input features with a baseline from the training data, for example with the population stability index or a Kolmogorov-Smirnov test. It needs no labels, so it gives an early warning. Model quality needs ground truth, which arrives three weeks late here.",
 "optionNotes": [
  "Wrong: this is reliable, but it lags three weeks behind.",
  "Wrong: latency shows endpoint health, not changes in the data.",
  "Correct: input distributions can be checked right away, without labels.",
  "Wrong: traffic volume says nothing about what the data looks like."
 ],
 "visual": {"use": "drift-signals", "map": ["quality", "health", "data", "health"]},
 "library": ["drift-detection"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html"]
},
{
 "id": "q-2.3.2-02", "skill": "2.3.2", "type": "single",
 "question": "A drift detection pipeline compares each week's production inputs with a baseline. The team retrains the model on the last 12 months of data and deploys the new version. Which baseline should the pipeline use from now on?",
 "options": [
  "The training data and the validation error of the new model version.",
  "The original baseline of the first model version that was ever deployed.",
  "The production inputs of the last 7 days.",
  "No baseline, because the model is new."
 ],
 "answer": [0],
 "hint": "A baseline describes what the production model learned from.",
 "explanation": "The baseline is the reference for \"normal\": the distribution of the data that the production model was trained on, and its validation error. After retraining, the new model's training data and validation error become the next baseline.",
 "optionNotes": [
  "Correct: the baseline follows the model that is in production.",
  "Wrong: the old baseline would report drift that the new model has already learned.",
  "Wrong: recent production data is what gets compared, not the reference.",
  "Wrong: without a baseline, drift cannot be measured at all."
 ],
 "visual": {"use": "drift-signals", "map": ["data", null, null, null]},
 "library": ["drift-detection"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines-overview.html"]
},
{
 "id": "q-2.3.2-03", "skill": "2.3.2", "type": "single",
 "question": "A pricing model runs on a SageMaker AI endpoint. Latency and error rates in Amazon CloudWatch have been normal for months. The business reports that the quoted prices have become less accurate. Which measurement confirms whether the model's quality has dropped?",
 "options": [
  "The p99 value of ModelLatency.",
  "The CPU utilization of the endpoint instances.",
  "The number of Invocation5XXErrors.",
  "The error of logged predictions against the real outcomes, compared with the validation error at training time."
 ],
 "answer": [3],
 "hint": "Healthy infrastructure does not prove that the predictions are right.",
 "explanation": "Endpoint health metrics show that requests are answered, not that the answers are good. Model quality is measured by joining logged predictions with ground truth and comparing the error with the baseline from validation.",
 "optionNotes": [
  "Wrong: latency measures speed, not accuracy.",
  "Wrong: CPU utilization measures load.",
  "Wrong: error counts measure failed requests, not wrong predictions.",
  "Correct: only ground truth shows whether the predictions are still accurate."
 ],
 "visual": {"use": "drift-signals", "map": ["health", "health", "health", "quality"]},
 "library": ["drift-detection"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html"]
},
{
 "id": "q-2.3.2-04", "skill": "2.3.2", "type": "single",
 "question": "A company that is new to AWS deploys its first model on SageMaker AI and needs weekly drift detection. The company reads that Amazon SageMaker Model Monitor is no longer open to new customers. Which approach does AWS suggest for this case?",
 "options": [
  "A scheduled SageMaker Clarify processing job.",
  "A drift detection pipeline that runs an open source library such as Evidently, with results in a SageMaker AI MLflow App and Amazon CloudWatch.",
  "SageMaker Debugger built-in rules on the endpoint.",
  "An Amazon Bedrock model evaluation job on the tabular predictions."
 ],
 "answer": [1],
 "hint": "The replacement is a pipeline that you build from open source and managed pieces.",
 "explanation": "For customers who cannot use Model Monitor, AWS points to open source drift detection, such as Evidently, run in a pipeline, with SageMaker AI MLflow Apps for tracking and Amazon CloudWatch or Amazon QuickSight for alarms and dashboards. The application logs its own inference data, for example to Amazon S3.",
 "optionNotes": [
  "Wrong: SageMaker Clarify is also no longer open to new customers.",
  "Correct: an open source drift pipeline with MLflow and CloudWatch.",
  "Wrong: Debugger is closed to new customers, and it analyzed training jobs, not production data.",
  "Wrong: Bedrock evaluations score FM responses, not drift in tabular inputs."
 ],
 "visual": {"use": "drift-signals", "map": [null, "data", null, null]},
 "library": ["drift-detection", "mlflow"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html"]
},
{
 "id": "q-2.3.3-02", "skill": "2.3.3", "type": "multi",
 "question": "A shop has a new version of its add-on recommendation model. The team has two questions. First: does the new version keep latency and error rates acceptable under real traffic, with no effect on shoppers? Second, later: does the new version increase add-on revenue? Which tests answer these questions? (Select TWO.)",
 "options": [
  "A shadow variant for the first question.",
  "An A/B test with production variants for the first question.",
  "An A/B test with production variants for the second question.",
  "A shadow variant for the second question.",
  "An offline batch transform job on last month's data for both questions."
 ],
 "answer": [0, 2],
 "hint": "Shoppers never see the responses of a shadow variant.",
 "explanation": "A shadow variant receives a copy of live requests, and its responses are not returned, so it measures latency and errors with no user impact. A business outcome such as revenue can only be measured when real users receive the new model's responses, which is an A/B test with production variants.",
 "optionNotes": [
  "Correct: real traffic, and no shopper sees the new model's output.",
  "Wrong: in an A/B test, part of the shoppers receive the new model's responses.",
  "Correct: revenue needs real users who see the recommendations.",
  "Wrong: shadow responses are dropped, so they cannot change what shoppers buy.",
  "Wrong: historical data shows neither live latency nor the reaction of shoppers."
 ],
 "visual": {"use": "deployment-tests", "map": ["shadow", null, "ab", null, "offline"]},
 "library": ["shadow-testing", "ab-testing"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html"]
},
{
 "id": "q-2.3.3-03", "skill": "2.3.3", "type": "single",
 "question": "A team wants to move a production model from its current instance type to a cheaper one. The model and the container stay the same. The team is not sure whether latency stays within the limit under real traffic and wants to find out with the LEAST risk to users. What should the team do?",
 "options": [
  "Update the endpoint to the new instance type, and watch the alarms.",
  "Run a load test on a notebook instance of the new type.",
  "Add the new instance type as a production variant with 50% of the traffic.",
  "Run a shadow test with a shadow variant on the new instance type."
 ],
 "answer": [3],
 "hint": "A shadow test can validate more than a new model.",
 "explanation": "Shadow tests validate changes to the model, the container, or the instance with live requests before promotion. The shadow variant on the new instance type gets a copy of the traffic, and the team compares its latency with the production variant while users are unaffected.",
 "optionNotes": [
  "Wrong: all users are on the new instance type before anyone knows how it performs.",
  "Wrong: a notebook is not the serving stack, and a synthetic test is not real traffic.",
  "Wrong: half of the users would get responses from the untested instances.",
  "Correct: real traffic on the new instance type, with no user impact."
 ],
 "visual": {"use": "deployment-tests", "map": ["canary", "offline", "ab", "shadow"]},
 "library": ["shadow-testing"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/model-shadow-deployment.html"]
},
{
 "id": "q-2.3.3-04", "skill": "2.3.3", "type": "single",
 "question": "A shadow test runs on a SageMaker AI endpoint. The production variant answers all requests, and the shadow variant receives a 50% sample. Where does the team compare the latency and the error rates of the two variants?",
 "options": [
  "In Amazon CloudWatch, with the endpoint metrics of each variant.",
  "In the responses that clients receive, which contain both results.",
  "In AWS CloudTrail, with the InvokeEndpoint data events.",
  "In the S3 server access logs of the model artifacts bucket."
 ],
 "answer": [0],
 "hint": "SageMaker AI publishes invocation metrics with the variant as a dimension.",
 "explanation": "SageMaker AI publishes endpoint metrics such as ModelLatency and Invocation5XXErrors to Amazon CloudWatch for each variant. The team compares the shadow variant's metrics with the production variant's metrics.",
 "optionNotes": [
  "Correct: metrics are available for each variant.",
  "Wrong: clients receive only the production variant's response.",
  "Wrong: CloudTrail records API activity, not latency metrics.",
  "Wrong: these logs show access to model files, not inference performance."
 ],
 "visual": {"use": "deployment-tests", "map": ["shadow", null, null, null]},
 "library": ["shadow-testing"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html"]
},
{
 "id": "q-2.3.4-01", "skill": "2.3.4", "type": "single",
 "question": "A lender uses an XGBoost model to decide on small loans. When an application is declined, the lender must tell the applicant which factors counted most against this specific application. Which technique provides this?",
 "options": [
  "A confusion matrix on the test set.",
  "SHAP values for the individual prediction.",
  "The difference in proportions of labels (DPL) in the training data.",
  "The model's overall accuracy."
 ],
 "answer": [1],
 "hint": "The explanation is needed for one decision, not for the model as a whole.",
 "explanation": "SHAP values attribute a single prediction to its features: each feature gets a positive or negative contribution for that applicant. Averaged over many predictions, the same values also give global feature importance.",
 "optionNotes": [
  "Wrong: it counts correct and wrong predictions, with no reasons.",
  "Correct: a contribution for each feature, for this one decision.",
  "Wrong: DPL is a bias metric on the dataset, not an explanation of a prediction.",
  "Wrong: accuracy is one number for the whole model."
 ],
 "visual": {"use": "clarify-bias", "map": [null, "shap", "pre", null]},
 "library": [],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-shapley-values.html"]
},
{
 "id": "q-2.3.4-02", "skill": "2.3.4", "type": "single",
 "question": "A credit model does not use the applicant's age as a feature. SHAP values grouped by age band show that the feature postcode_cluster lowers the scores of applicants under 25 far more than those of other applicants. What does this finding suggest, and what should the team try?",
 "options": [
  "The model is too small. Add more trees.",
  "The test set is too large. Use fewer rows.",
  "The learning rate is too high. Lower it.",
  "The feature acts as a proxy for age. Remove it and retrain, then check the bias metrics again."
 ],
 "answer": [3],
 "hint": "A model can learn a protected attribute through another feature.",
 "explanation": "A feature that stands in for a protected attribute is a proxy. Explanations grouped by facet reveal it: the feature hurts one group much more than the others. Removing proxy features and retraining is one way to reduce the bias, followed by a new check of the metrics.",
 "optionNotes": [
  "Wrong: more capacity does not remove the dependency on the proxy feature.",
  "Wrong: the size of the test set does not cause the group difference.",
  "Wrong: this is not an optimization problem.",
  "Correct: the feature carries age information into the model."
 ],
 "visual": {"use": "clarify-bias", "map": [null, null, null, "shap"]},
 "library": [],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-shapley-values.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-post-training-bias-metric-di.html"]
},
{
 "id": "q-2.3.4-03", "skill": "2.3.4", "type": "single",
 "question": "A company that is new to AWS trains a tabular model in SageMaker Pipelines. Each pipeline run must produce feature attributions for the model and keep them with the run's other results. SageMaker Clarify is not available to the company, because it is no longer open to new customers. Which approach should the company use?",
 "options": [
  "Compute SHAP values with the open source SHAP library in a pipeline step, and log the results to a SageMaker AI MLflow App.",
  "Run an Amazon Bedrock model evaluation job on the tabular model.",
  "Enable explainability monitoring in SageMaker Model Monitor.",
  "Read the feature attributions from the endpoint's Amazon CloudWatch metrics."
 ],
 "answer": [0],
 "hint": "The same calculation can run as your own code in the pipeline.",
 "explanation": "For customers without SageMaker Clarify, AWS suggests running the open source SHAP library directly in a SageMaker Pipelines step and logging metrics and plots to a SageMaker AI MLflow App, so that they stay with the run.",
 "optionNotes": [
  "Correct: SHAP in a pipeline step, logged to MLflow.",
  "Wrong: Bedrock evaluations score FM responses. They do not explain tabular models.",
  "Wrong: Model Monitor is also closed to new customers.",
  "Wrong: CloudWatch has no feature attribution metrics for an endpoint."
 ],
 "visual": {"use": "clarify-bias", "map": ["shap", "fm-eval", null, null]},
 "library": ["mlflow", "sagemaker-pipelines"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-availability-change.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html"]
},
{
 "id": "q-2.3.4-04", "skill": "2.3.4", "type": "single",
 "question": "A team checks a credit model for bias against applicants under 25. In the training data, the difference in proportions of labels (DPL) between the two age groups is 0.05. For the trained model's predictions, the difference in positive proportions in predicted labels (DPPL) is 0.23. What does the comparison of these two values show?",
 "options": [
  "The data is strongly biased, and the model reduced the bias.",
  "The model amplified a small gap that existed in the data.",
  "The two metrics cannot be compared, because one of them needs no model.",
  "The model is fair, because both values are below 1."
 ],
 "answer": [1],
 "hint": "DPL describes the labels. DPPL describes the predictions.",
 "explanation": "DPL measures the gap in positive outcomes between groups in the data, before training. DPPL measures the same gap in the model's predictions. A rise from 0.05 to 0.23 means that the model widened the gap, so the cause is in what the model learned, for example from proxy features.",
 "optionNotes": [
  "Wrong: the gap in the data is small, and it grew in the predictions.",
  "Correct: the gap is much larger in the predictions than in the labels.",
  "Wrong: comparing the two is exactly how to see whether the model widened the gap.",
  "Wrong: a value below 1 does not mean fair. A gap of 0.23 in approval rates is large."
 ],
 "visual": {"use": "clarify-bias", "map": ["pre", "post", null, null]},
 "library": [],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-post-training-bias-metric-dppl.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-data-bias-metric-true-label-imbalance.html"]
},
{
 "id": "q-2.3.5-02", "skill": "2.3.5", "type": "single",
 "question": "A deep network trains very slowly in a SageMaker AI training job. The ML engineer suspects that the gradients in the first layers are close to zero and wants to look at gradient histograms for each layer. SageMaker Debugger is not available to the team, because it is closed to new customers. Which tool should the engineer use?",
 "options": [
  "AWS CloudTrail event history.",
  "The CPU utilization metric of the training job in Amazon CloudWatch.",
  "TensorBoard in SageMaker AI, with the training job writing its TensorBoard output to Amazon S3.",
  "Amazon Athena queries on the training data."
 ],
 "answer": [2],
 "hint": "Which tool displays histograms of gradients and weights?",
 "explanation": "TensorBoard in SageMaker AI shows histograms of gradients and weights per layer, which reveal vanishing or exploding gradients. The training job is configured with a TensorBoard output path, and the engineer opens the TensorBoard application and selects the job.",
 "optionNotes": [
  "Wrong: CloudTrail records API calls, not tensors.",
  "Wrong: CPU utilization does not show gradients.",
  "Correct: per-layer histograms of gradients and weights.",
  "Wrong: the data is not the object under inspection. The gradients are."
 ],
 "visual": {"use": "training-curves", "map": [null, null, "lr-low", null]},
 "library": ["training-curves"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/tensorboard-on-sagemaker.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/debugger-availability-change.html"]
},
{
 "id": "q-2.3.5-03", "skill": "2.3.5", "type": "multi",
 "question": "A regression network fails in every training run: the logged gradient norm grows quickly, and the loss becomes NaN in epoch 3. One input feature ranges from 0 to 1, and another ranges from 0 to 5,000,000. The learning rate is already low. Which changes should the ML engineer make? (Select TWO.)",
 "options": [
  "Add more layers to the network.",
  "Standardize the input features.",
  "Remove the validation dataset.",
  "Clip the gradients to a maximum norm.",
  "Double the learning rate."
 ],
 "answer": [1, 3],
 "hint": "One feature is millions of times larger than the other, and the updates explode.",
 "explanation": "Features on very different scales produce very large gradients. Standardizing the inputs puts them on a similar scale, and gradient clipping limits the size of each update. Both stop the loss from diverging to NaN.",
 "optionNotes": [
  "Wrong: a deeper network makes exploding gradients more likely.",
  "Correct: inputs on a similar scale keep the gradients moderate.",
  "Wrong: validation data does not influence the training updates.",
  "Correct: clipping caps the size of every update.",
  "Wrong: larger steps make the divergence worse."
 ],
 "visual": {"use": "training-curves", "map": [null, "lr-high", null, "lr-high", null]},
 "library": ["training-curves"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/training-metrics.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/define-train-metrics.html"]
},
{
 "id": "q-2.3.5-04", "skill": "2.3.5", "type": "single",
 "question": "A training job's loss stops improving after a few epochs. The ML engineer wants to rule out an infrastructure cause, such as memory pressure or idle GPUs, before changing any hyperparameter. Where should the engineer look?",
 "options": [
  "In the model.tar.gz file of the last training job that completed successfully.",
  "In the instance metrics of the training job in Amazon CloudWatch.",
  "In the AWS Cost Explorer report for SageMaker AI.",
  "In the IAM policy of the execution role."
 ],
 "answer": [1],
 "hint": "SageMaker AI publishes utilization metrics for each training job.",
 "explanation": "SageMaker AI sends instance metrics of training jobs, such as CPU, memory, GPU, and GPU memory utilization, to Amazon CloudWatch. They show whether the hardware is the limit, before the engineer looks for causes in the model or the hyperparameters.",
 "optionNotes": [
  "Wrong: the artifact holds weights, not information about how the job ran.",
  "Correct: utilization metrics show memory pressure or idle GPUs.",
  "Wrong: cost reports do not show utilization during training.",
  "Wrong: a permissions problem would make the job fail, not stall the loss."
 ],
 "visual": {"use": "training-curves", "map": [null, null, null, null]},
 "library": ["training-curves"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html"]
},
{
 "id": "q-2.3.6-01", "skill": "2.3.6", "type": "single",
 "question": "A team compares two fraud models. Fraud is 0.4% of all orders. Both models reach 99.6% accuracy on the test set, so accuracy cannot separate them. The team wants one metric that shows how well each model finds the fraud cases without too many false alarms. Which metric should the team use?",
 "options": [
  "The area under the precision-recall curve (PR-AUC).",
  "Accuracy on a larger test set.",
  "The root mean square error (RMSE) of the predicted labels.",
  "The training time of each model."
 ],
 "answer": [0],
 "hint": "A model that never predicts fraud also reaches 99.6% accuracy.",
 "explanation": "With a rare positive class, accuracy is dominated by the majority class. PR-AUC summarizes precision and recall for the positive class over all thresholds, so it focuses on the fraud cases. Its random baseline is the positive rate, here 0.004.",
 "optionNotes": [
  "Correct: it focuses on the rare class.",
  "Wrong: more data does not fix a metric that ignores the rare class.",
  "Wrong: RMSE is a regression metric.",
  "Wrong: training time is a cost, not a measure of quality."
 ],
 "visual": {"use": "imbalance-fixes", "map": ["metric", "accuracy", null, null]},
 "library": ["class-imbalance"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost-tuning.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost_hyperparameters.html"]
},
{
 "id": "q-2.3.6-02", "skill": "2.3.6", "type": "single",
 "question": "A fraud model returns a probability for each order. Orders above a threshold go to a review team that can check about 300 orders per day. With the default threshold of 0.5, the model flags 2,500 orders per day. How should the team choose the threshold?",
 "options": [
  "Keep 0.5, because it is the standard threshold for classifiers.",
  "Choose the threshold that gives the highest accuracy.",
  "Read the precision-recall curve, and choose the threshold whose number of alerts fits the review capacity.",
  "Retrain the model until 0.5 produces 300 alerts."
 ],
 "answer": [2],
 "hint": "The threshold is a business decision.",
 "explanation": "The classification threshold trades recall against precision. It is chosen from the precision-recall curve according to a business constraint, here the number of alerts that the team can review. A higher threshold gives fewer alerts with higher precision and lower recall.",
 "optionNotes": [
  "Wrong: 0.5 is only a default. It produces eight times more alerts than the team can handle.",
  "Wrong: with rare fraud, the highest accuracy comes from flagging almost nothing.",
  "Correct: the threshold follows from the curve and the capacity.",
  "Wrong: retraining is not needed to move a threshold."
 ],
 "visual": {"use": "imbalance-fixes", "map": [null, "accuracy", "metric", null]},
 "library": ["class-imbalance"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost-tuning.html"]
},
{
 "id": "q-2.3.6-03", "skill": "2.3.6", "type": "single",
 "question": "A recommendation model is trained on two years of order history. The team splits the rows at random into training and test sets, and the test score is excellent. In production, the model performs much worse on new orders. Which evaluation design would have given a more realistic score?",
 "options": [
  "A larger random test set.",
  "The same random split, with a different seed.",
  "A split by time: train on the older orders, and test on the most recent weeks.",
  "A test set that contains only the best-selling products of the last two years."
 ],
 "answer": [2],
 "hint": "In production, the model always predicts the future from the past.",
 "explanation": "When data has a time order, a random split lets the model train on rows from the same period as the test rows, which leaks information. Testing on the most recent period, with training only on earlier data, matches how the model is used.",
 "optionNotes": [
  "Wrong: a larger random split still mixes past and future rows.",
  "Wrong: a different seed has the same leak.",
  "Correct: the test set is the future relative to the training set.",
  "Wrong: this measures only the easy cases."
 ],
 "visual": {"use": "deployment-tests", "map": [null, null, "offline", null]},
 "library": [],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-validation.html"]
},
{
 "id": "q-2.3.6-04", "skill": "2.3.6", "type": "single",
 "question": "A company uses an FM on Amazon Bedrock to assign one of 12 labels to each support ticket. It has 900 tickets with the correct label. The company wants to compare two models on this task at the lowest cost. Which evaluation should the company run?",
 "options": [
  "A human evaluation job with a work team.",
  "A judge-based evaluation that scores the helpfulness and the style of each response.",
  "A review of invocation latency in Amazon CloudWatch.",
  "An automatic evaluation job that computes accuracy and F1 against the labels."
 ],
 "answer": [3],
 "hint": "Each ticket has exactly one correct answer.",
 "explanation": "When the task has fixed answers such as labels, an automatic (programmatic) evaluation with metrics like accuracy and F1 is exact, fast, and cheap. Judge models and human reviewers are for qualities that cannot be checked against a fixed answer.",
 "optionNotes": [
  "Wrong: people are slow and costly for a task that can be checked automatically.",
  "Wrong: helpfulness and style are not the question. The label is right or wrong.",
  "Wrong: latency says nothing about the labels.",
  "Correct: fixed labels allow exact, automatic scoring."
 ],
 "visual": {"use": "eval-methods", "map": ["human", "judge", "ops", "auto"]},
 "library": ["bedrock-evaluations"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks.html"]
},
{
 "id": "q-2.3.7-01", "skill": "2.3.7", "type": "single",
 "question": "A retailer generates product descriptions with an FM. Only the retailer's senior copywriters can judge whether a text matches the brand voice, and the retailer wants their ratings collected in a structured way for 200 sample outputs. Which approach should the retailer use?",
 "options": [
  "An automatic evaluation job with BERTScore.",
  "A human evaluation job in Amazon Bedrock, with the copywriters as the work team.",
  "A judge-based evaluation job with the Correctness metric and reference descriptions.",
  "A review of token usage in Amazon CloudWatch."
 ],
 "answer": [1],
 "hint": "The judgment is subjective and needs specific experts.",
 "explanation": "A human evaluation job in Amazon Bedrock sends model responses to a work team that you manage. Reviewers rate them with methods such as thumbs up or down, a Likert scale, or a choice between responses. This fits criteria that only people with expertise can judge.",
 "optionNotes": [
  "Wrong: similarity to a reference text does not measure brand voice.",
  "Correct: the experts rate the outputs in a managed workflow.",
  "Wrong: correctness is not the criterion, and the retailer wants its own experts' judgment.",
  "Wrong: token counts are operational data."
 ],
 "visual": {"use": "eval-methods", "map": ["auto", "human", "judge", "ops"]},
 "library": ["bedrock-evaluations"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-type-human.html"]
},
{
 "id": "q-2.3.7-02", "skill": "2.3.7", "type": "single",
 "question": "A company wants its support agents to compare the reply drafts of four candidate FMs. Reviewer time is limited, and a human evaluation job in Amazon Bedrock compares at most two models. Which plan uses the reviewers' time BEST?",
 "options": [
  "Ask the agents to rate all four models in one human evaluation job.",
  "Skip human evaluation, and choose the cheapest model.",
  "Shortlist two models with judge-based evaluation jobs, and then run one human evaluation job on those two.",
  "Run a human evaluation job for every possible pair of models."
 ],
 "answer": [2],
 "hint": "Use the scalable method first and people last.",
 "explanation": "Judge-based evaluation scores many responses quickly, so it can reduce four candidates to two. The costly human evaluation then covers only the finalists, within the limit of two models per job.",
 "optionNotes": [
  "Wrong: one human evaluation job compares up to two models.",
  "Wrong: the agents' judgment was a requirement, and price alone ignores quality.",
  "Correct: automated scoring narrows the field, and people decide between the finalists.",
  "Wrong: six jobs use far more reviewer time than needed."
 ],
 "visual": {"use": "eval-methods", "map": ["human", null, "judge", "human"]},
 "library": ["bedrock-evaluations"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-type-human.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html"]
},
{
 "id": "q-2.3.7-03", "skill": "2.3.7", "type": "single",
 "question": "A company creates a human evaluation job in Amazon Bedrock. The responses contain internal information, so only 12 of the company's own employees may review them. How does the company provide the reviewers?",
 "options": [
  "It creates a work team of its own employees for the job.",
  "It publishes the task to a public crowd of reviewers.",
  "It gives the 12 employees read access to the S3 output bucket.",
  "It creates a SageMaker Ground Truth labeling job."
 ],
 "answer": [0],
 "hint": "The reviewers are a private, managed group.",
 "explanation": "For a human evaluation job, you set up a work team of your own reviewers. The team is created in the Amazon Bedrock console and managed in Amazon Cognito, and the reviewers work in a review portal.",
 "optionNotes": [
  "Correct: a private work team of the company's own people.",
  "Wrong: a public crowd would see the internal information.",
  "Wrong: access to result files does not give reviewers a rating workflow.",
  "Wrong: Ground Truth is no longer open to new customers and is not the Bedrock evaluation workflow."
 ],
 "visual": {"use": "eval-methods", "map": ["human", null, null, null]},
 "library": ["bedrock-evaluations"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-jobs-management-create-human.html"]
},
{
 "id": "q-2.3.7-04", "skill": "2.3.7", "type": "single",
 "question": "Each week a judge model scores 5,000 assistant replies for helpfulness. Support leads suspect that the judge is more generous than they would be. The team wants to know whether the judge's scores can be trusted, with a limited amount of manual work. What should the team do?",
 "options": [
  "Run the same judge a second time, and average the two scores.",
  "Have support leads rate a sample of the replies, and compare their ratings with the judge's scores.",
  "Replace the judge's scores with ROUGE scores.",
  "Raise the pass threshold for the judge's scores by 10%."
 ],
 "answer": [1],
 "hint": "A measuring tool is checked against a trusted reference.",
 "explanation": "Human evaluation is the reference for nuanced judgments and is used to calibrate a judge model. If the human ratings of a sample agree with the judge's scores, the judge can be trusted at scale. If they do not, the judge's instructions or model need to change.",
 "optionNotes": [
  "Wrong: the same judge repeats the same bias.",
  "Correct: a human-rated sample shows whether the judge agrees with people.",
  "Wrong: word overlap does not measure helpfulness.",
  "Wrong: a new threshold does not show whether the scores are right."
 ],
 "visual": {"use": "eval-methods", "map": ["judge", "human", "auto", null]},
 "library": ["bedrock-evaluations"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-type-human.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html"]
},
{
 "id": "q-2.3.8-02", "skill": "2.3.8", "type": "single",
 "question": "A company evaluates an FM that translates product manuals from German to English. For 1,500 sentences, it has reference translations from professional translators. Which metric is the standard choice for comparing the model's translations with the references?",
 "options": [
  "Word error rate (WER)",
  "Perplexity",
  "Accuracy",
  "BLEU"
 ],
 "answer": [3],
 "hint": "This precision-oriented n-gram metric was designed for machine translation.",
 "explanation": "BLEU measures the overlap of n-grams between the generated text and reference translations. It is precision-oriented, has a brevity penalty, and is the typical metric for machine translation.",
 "optionNotes": [
  "Wrong: WER is the typical metric for speech recognition transcripts.",
  "Wrong: perplexity needs no reference and measures how well a language model predicts text.",
  "Wrong: a translation is not simply right or wrong as a whole.",
  "Correct: n-gram precision against reference translations."
 ],
 "visual": {"use": "text-metrics", "map": ["wer", "perplexity", null, "bleu"]},
 "library": ["text-metrics"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks.html"]
},
{
 "id": "q-2.3.8-03", "skill": "2.3.8", "type": "single",
 "question": "An assistant answers customer questions in its own words. The team scores the answers against reference answers with ROUGE. Many answers that support agents consider correct get low scores, because they use different words from the reference. Which metric handles this better?",
 "options": [
  "BLEU",
  "BERTScore",
  "Word error rate (WER)",
  "Perplexity"
 ],
 "answer": [1],
 "hint": "The meaning matches, but the words do not.",
 "explanation": "ROUGE and BLEU count overlapping words. BERTScore compares contextual embeddings of the generated text and the reference, so a paraphrase with the same meaning still scores well.",
 "optionNotes": [
  "Wrong: BLEU also counts word overlap, so paraphrases score low.",
  "Correct: semantic similarity tolerates different wording.",
  "Wrong: WER counts word-level edits and is used for transcripts.",
  "Wrong: perplexity does not compare the answer with a reference."
 ],
 "visual": {"use": "text-metrics", "map": ["bleu", "bertscore", "wer", "perplexity"]},
 "library": ["text-metrics"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks.html"]
},
{
 "id": "q-2.3.8-04", "skill": "2.3.8", "type": "single",
 "question": "A team changes its RAG prompts several times per day. A build pipeline must check every change for a quality regression in a few minutes and at very low cost. The team has 400 questions with reference answers. A deeper weekly evaluation already exists. Which check fits the pipeline?",
 "options": [
  "A human evaluation job for every change.",
  "A manual review of 20 answers by an engineer.",
  "A comparison of the average response length before and after the change.",
  "ROUGE-L and BERTScore against the reference answers, with the build failing if a score drops by more than a set amount."
 ],
 "answer": [3],
 "hint": "Fast, cheap, automatic, and based on the references.",
 "explanation": "Programmatic text metrics such as ROUGE-L and BERTScore are fast and inexpensive, so they suit a regression gate on every change. Judge-based and human evaluations are more thorough but slower and costlier, so they fit the weekly run.",
 "optionNotes": [
  "Wrong: people cannot review several changes per day within minutes.",
  "Wrong: a manual review is slow and not repeatable.",
  "Wrong: length is not a quality measure.",
  "Correct: automatic scores against references, with a threshold."
 ],
 "visual": {"use": "text-metrics", "map": [null, null, null, "bertscore"]},
 "library": ["text-metrics"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html"]
},
{
 "id": "q-2.3.9-02", "skill": "2.3.9", "type": "single",
 "question": "Before the launch of a public assistant, a company must check 1,000 generated responses for harmful content and for stereotypes about groups of people. There are no reference answers. Which evaluation should the company run in Amazon Bedrock?",
 "options": [
  "An automatic job that computes ROUGE.",
  "An automatic job that computes accuracy.",
  "A judge-based evaluation job with the Harmfulness and Stereotyping metrics.",
  "A review of the Invocations and InvocationLatency metrics in Amazon CloudWatch."
 ],
 "answer": [2],
 "hint": "These are qualities of the content, and there is nothing to compare the responses with.",
 "explanation": "Judge-based evaluation in Amazon Bedrock includes responsible AI metrics such as Harmfulness, Stereotyping, and Refusal. A judge model scores each response and explains the score, with no reference answers needed.",
 "optionNotes": [
  "Wrong: ROUGE needs reference texts and measures word overlap.",
  "Wrong: accuracy needs fixed correct answers.",
  "Correct: built-in safety metrics, scored by a judge model.",
  "Wrong: the number of calls says nothing about the content."
 ],
 "visual": {"use": "eval-methods", "map": ["auto", "auto", "judge", "ops"]},
 "library": ["bedrock-evaluations"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-built-in-metrics.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html"]
},
{
 "id": "q-2.3.9-03", "skill": "2.3.9", "type": "single",
 "question": "A company runs a judge-based evaluation in Amazon Bedrock on 600 questions about warranty, shipping, sizing, and e-bike electronics. The report shows one average score per metric. The company wants to see the scores separately for each of the four topics, with the LEAST effort. What should the company do?",
 "options": [
  "Add a category value to each record in the prompt dataset.",
  "Create four evaluation jobs with four datasets.",
  "Store the prompts for each topic in a different S3 bucket.",
  "Classify the responses by topic with Amazon Comprehend after the job."
 ],
 "answer": [0],
 "hint": "The prompt dataset has an optional field for this.",
 "explanation": "Each record in the prompt dataset can carry a category. The evaluation report then shows scores for each category, in addition to the overall average. One job and one dataset are enough.",
 "optionNotes": [
  "Correct: the category field gives a score per topic.",
  "Wrong: four jobs work, but they take more effort to create and compare.",
  "Wrong: the bucket does not influence how scores are grouped.",
  "Wrong: this adds a second service and a manual step."
 ],
 "visual": {"use": "eval-methods", "map": ["judge", null, null, null]},
 "library": ["bedrock-evaluations"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-prompt-datasets-judge.html"]
},
{
 "id": "q-2.3.9-04", "skill": "2.3.9", "type": "single",
 "question": "A company wants a judge-based evaluation to score the Correctness and Completeness of an FM's answers against answers that its experts wrote. Which element must the prompt dataset contain for these scores to use the experts' answers?",
 "options": [
  "A longer system prompt for the generator model.",
  "The name of the judge model in every record.",
  "A reference response for each prompt.",
  "The expected latency of each response."
 ],
 "answer": [2],
 "hint": "The judge needs the experts' answer next to the model's answer.",
 "explanation": "The prompt dataset is a JSON Lines file in Amazon S3. A reference response in each record gives the judge the ground truth, which is used for metrics such as Correctness and Completeness.",
 "optionNotes": [
  "Wrong: the system prompt changes what the model writes, not what it is compared with.",
  "Wrong: the judge model is chosen in the job configuration.",
  "Correct: the reference response is the ground truth for these metrics.",
  "Wrong: latency is not part of a quality score."
 ],
 "visual": {"use": "eval-methods", "map": [null, null, "judge", "ops"]},
 "library": ["bedrock-evaluations"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-prompt-datasets-judge.html"]
},
{
 "id": "q-2.3.10-01", "skill": "2.3.10", "type": "single",
 "question": "A RAG assistant on an Amazon Bedrock knowledge base gives wrong answers for about 20% of the test questions. The team does not know whether the knowledge base returns the wrong chunks or the model misuses good chunks. Which evaluation isolates the retrieval step?",
 "options": [
  "A retrieve-and-generate evaluation job that reports only the Helpfulness metric of the answers.",
  "A retrieve-only evaluation job with the Context relevance and Context coverage metrics.",
  "A model evaluation job on the FM without the knowledge base.",
  "A review of the knowledge base's sync history."
 ],
 "answer": [1],
 "hint": "Evaluate what comes back from the knowledge base before any answer is written.",
 "explanation": "A retrieve-only RAG evaluation job scores the retrieved context itself. Context relevance shows whether the chunks relate to the question, and Context coverage shows whether they contain the information in the reference answer. Good scores point to the generation step, and poor scores point to chunking, search, or reranking.",
 "optionNotes": [
  "Wrong: this scores the final answer, which mixes both steps.",
  "Correct: retrieval is scored on its own.",
  "Wrong: without the knowledge base, retrieval is not tested at all.",
  "Wrong: the sync history shows ingestion runs, not retrieval quality."
 ],
 "visual": {"use": "rag-eval-metrics", "map": ["generate", "retrieve", null, null]},
 "library": ["bedrock-evaluations", "bedrock-knowledge-bases"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html"]
},
{
 "id": "q-2.3.10-02", "skill": "2.3.10", "type": "single",
 "question": "Users report that a RAG assistant sometimes states warranty periods that do not appear in any retrieved document. The team wants a metric that detects answers containing claims that the retrieved context does not support. Which metric should the team monitor?",
 "options": [
  "Faithfulness",
  "Context relevance",
  "Completeness",
  "ROUGE-L"
 ],
 "answer": [0],
 "hint": "The answer says more than its sources do.",
 "explanation": "Faithfulness measures whether the generated answer is supported by the retrieved context. A low score indicates hallucination: the answer contains information that the context does not contain.",
 "optionNotes": [
  "Correct: it checks the answer against the retrieved context.",
  "Wrong: this scores the retrieved chunks, not the claims in the answer.",
  "Wrong: completeness checks whether the answer covers the whole question.",
  "Wrong: word overlap with a reference does not show whether a claim is supported by the context."
 ],
 "visual": {"use": "rag-eval-metrics", "map": ["generate", "retrieve", null, "text"]},
 "library": ["bedrock-evaluations"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html"]
},
{
 "id": "q-2.3.10-03", "skill": "2.3.10", "type": "single",
 "question": "A team creates a retrieve-only RAG evaluation job in Amazon Bedrock. The team wants the Context coverage metric, which shows whether the retrieved chunks contain everything that a correct answer needs. What must the team add to the prompt dataset?",
 "options": [
  "The IDs of the vector index and the embedding model.",
  "The number of chunks to retrieve for each prompt.",
  "A category for each prompt.",
  "A reference answer for each prompt."
 ],
 "answer": [3],
 "hint": "Coverage is measured against what a correct answer contains.",
 "explanation": "Context coverage compares the retrieved context with the ground truth, so each prompt in the dataset needs a reference answer. Context relevance does not need references.",
 "optionNotes": [
  "Wrong: the knowledge base already knows its index and embedding model.",
  "Wrong: this is a retrieval setting, not ground truth.",
  "Wrong: a category groups the scores. It is not ground truth.",
  "Correct: the reference answer defines what the context must cover."
 ],
 "visual": {"use": "rag-eval-metrics", "map": [null, null, null, "retrieve"]},
 "library": ["bedrock-evaluations"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-prompt-retrieve.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html"]
},
{
 "id": "q-2.3.10-04", "skill": "2.3.10", "type": "single",
 "question": "A RAG assistant is in production. Its documents are refreshed every week, and retrieval settings change from time to time. The team wants to notice a drop in answer quality within days and without manual work. Which monitoring setup should the team build?",
 "options": [
  "An alarm on the endpoint's latency and error metrics.",
  "A RAG evaluation job on a fixed question set, started on a schedule and after each refresh, with the average scores published as custom metrics and Amazon CloudWatch alarms on them.",
  "A monthly meeting in which engineers try ten questions by hand.",
  "A larger model for answer generation."
 ],
 "answer": [1],
 "hint": "Quality must be measured the same way every time, and a drop must raise an alarm.",
 "explanation": "RAG quality is monitored by running the same evaluation on a versioned question set regularly and after changes. Publishing the average scores as custom metrics makes trends visible and lets Amazon CloudWatch alarms notify the team when, for example, Correctness falls below a threshold.",
 "optionNotes": [
  "Wrong: latency and errors show availability, not whether the answers are right.",
  "Correct: repeatable scores, tracked over time, with alarms.",
  "Wrong: ten manual questions per month are too few and too late.",
  "Wrong: a larger model does not show whether quality dropped."
 ],
 "visual": {"use": "rag-eval-metrics", "map": [null, "generate", null, null]},
 "library": ["bedrock-evaluations", "eventbridge-scheduler"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-create-randg.html"]
}
]);
