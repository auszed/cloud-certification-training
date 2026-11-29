addQuestions([
{
 "id": "q-2.2.1-02", "skill": "2.2.1", "type": "single",
 "question": "An ML engineer trains the SageMaker AI built-in XGBoost algorithm to detect fraud. Only 0.4% of the training rows are fraud, so there are 249 normal rows for every fraud row. The engineer wants the algorithm to pay more attention to the fraud rows without copying or deleting any data. Which hyperparameter setting should the engineer use?",
 "options": [
  "Set scale_pos_weight to 249.",
  "Set eval_metric to error.",
  "Set positive_example_weight_mult to balanced.",
  "Set num_round to 249."
 ],
 "answer": [0],
 "hint": "One XGBoost hyperparameter weights the positive class, and its usual value is a ratio of the two classes.",
 "explanation": "In XGBoost, scale_pos_weight weights the positive class. A common value is the sum of negative examples divided by the sum of positive examples, which is 249 here. No rows are duplicated or dropped.",
 "optionNotes": [
  "Correct: negatives divided by positives, applied as a class weight.",
  "Wrong: error measures the share of wrong predictions, which hides the rare class. It does not rebalance training.",
  "Wrong: this is a Linear Learner hyperparameter, not an XGBoost one.",
  "Wrong: more boosting rounds do not change how the classes are weighted."
 ],
 "visual": {"use": "imbalance-fixes", "map": ["weight", "accuracy", null, null]},
 "library": ["xgboost", "class-imbalance"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost_hyperparameters.html"]
},
{
 "id": "q-2.2.1-03", "skill": "2.2.1", "type": "single",
 "question": "A data scientist exports a training table to CSV for the SageMaker AI built-in XGBoost algorithm. The file has a header row, and the target column is_fraud is the last column. The model trains, but its predictions make no sense. What should the data scientist change in the file?",
 "options": [
  "Keep the header row, and rename the target column to label.",
  "Remove the header row, and keep the target in the last column.",
  "Remove the header row, and move the target to the first column.",
  "Keep the file as it is, and add a second channel that holds only the labels."
 ],
 "answer": [2],
 "hint": "The built-in algorithms expect a fixed CSV layout.",
 "explanation": "For CSV training data, the SageMaker AI built-in algorithms expect a file without a header row and with the target variable in the first column. With the target in the last column, the algorithm treats the first feature as the target.",
 "optionNotes": [
  "Wrong: the algorithm does not read column names, and a header row is not expected.",
  "Wrong: the header is gone, but the algorithm still reads the first column as the target.",
  "Correct: no header, target in the first column.",
  "Wrong: the labels must be in the first column of the training file."
 ],
 "visual": {"use": "data-formats", "map": [null, null, "csv", null]},
 "library": ["xgboost"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-training.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost.html"]
},
{
 "id": "q-2.2.1-04", "skill": "2.2.1", "type": "single",
 "question": "A team trains the SageMaker AI Linear Learner algorithm as a binary classifier for fraud. The review team says the model must catch at least 80% of the fraud cases. Among the models that reach this, the team wants the one with the fewest false alarms. Which configuration should the team use?",
 "options": [
  "Set binary_classifier_model_selection_criteria to accuracy.",
  "Set binary_classifier_model_selection_criteria to precision_at_target_recall, with target_recall set to 0.8.",
  "Set predictor_type to regressor, and choose a threshold later.",
  "Set positive_example_weight_mult to balanced, and keep the default model selection criteria of the algorithm."
 ],
 "answer": [1],
 "hint": "\"Catch at least 80%\" is a recall target. \"Fewest false alarms\" is precision.",
 "explanation": "Linear Learner can select the model and threshold by a criterion. With precision_at_target_recall and target_recall 0.8, it holds recall at 80% and maximizes precision, which matches the requirement.",
 "optionNotes": [
  "Wrong: with rare fraud, accuracy is high even for a model that misses most fraud.",
  "Correct: recall is fixed at the target, and precision is maximized.",
  "Wrong: a regressor does not optimize the classification tradeoff that the team asked for.",
  "Wrong: balanced weights help with the imbalance, but they do not enforce the 80% recall target."
 ],
 "visual": {"use": "imbalance-fixes", "map": ["accuracy", "metric", null, "weight"]},
 "library": ["class-imbalance"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/ll_hyperparameters.html"]
},
{
 "id": "q-2.2.2-01", "skill": "2.2.2", "type": "single",
 "question": "A data scientist has a PyTorch training script that runs on a laptop. The data scientist wants to run the same script as a SageMaker AI training job on a GPU instance, with the LEAST additional work. The script needs only PyTorch and common Python libraries. What should the data scientist do?",
 "options": [
  "Build a custom container image that contains the script and its libraries, and push it to Amazon ECR.",
  "Rewrite the model with a SageMaker AI built-in algorithm.",
  "Use script mode: pass the script as the entry point to the AWS PyTorch framework container.",
  "Start a notebook instance with a GPU, and run the script in a terminal."
 ],
 "answer": [2],
 "hint": "AWS already maintains containers for the common frameworks.",
 "explanation": "In script mode you provide your training script, and SageMaker AI runs it in an AWS framework container, such as the PyTorch container. You do not build or patch a container, and the same script still runs locally.",
 "optionNotes": [
  "Wrong: building and maintaining an image is extra work that this script does not need.",
  "Wrong: rewriting a working custom model is more work, and a built-in algorithm may not fit it.",
  "Correct: your script, an AWS-managed framework container, and no image to build.",
  "Wrong: this is not a training job. Nothing is recorded, and the instance is billed while it is idle."
 ],
 "visual": {"use": "training-code-options", "map": ["byoc", "builtin", "script", null]},
 "library": [],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/pytorch.html"]
},
{
 "id": "q-2.2.2-02", "skill": "2.2.2", "type": "single",
 "question": "A training script runs in SageMaker AI script mode and finishes without errors. However, the job's output location in Amazon S3 contains a model.tar.gz file with no model weights in it. Where must the script save the final model so that SageMaker AI uploads it?",
 "options": [
  "In the directory given by the SM_MODEL_DIR environment variable.",
  "In /opt/ml/checkpoints.",
  "In the directory given by the SM_CHANNEL_TRAINING environment variable.",
  "In the current working directory of the script."
 ],
 "answer": [0],
 "hint": "SageMaker AI packs one specific directory into model.tar.gz when the job ends.",
 "explanation": "SageMaker AI uploads the contents of the model directory as model.tar.gz when the job ends. The path is given to the script in the SM_MODEL_DIR environment variable.",
 "optionNotes": [
  "Correct: this directory becomes model.tar.gz.",
  "Wrong: this path is for checkpoints, which are synced to a separate S3 location.",
  "Wrong: this is the input path of the training data channel.",
  "Wrong: files in the working directory are not uploaded as the model."
 ],
 "visual": {"use": "training-code-options", "map": ["script", null, null, null]},
 "library": [],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-train-storage.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/pytorch.html"]
},
{
 "id": "q-2.2.2-03", "skill": "2.2.2", "type": "multi",
 "question": "An ML engineer moves a training script to SageMaker AI script mode. The job is configured with a channel named training and with the hyperparameters epochs and batch-size. The script must not contain values that are specific to one job. How should the script get its inputs? (Select TWO.)",
 "options": [
  "Read the hyperparameters as command-line arguments.",
  "Read the training files from the path in the SM_CHANNEL_TRAINING environment variable.",
  "Download the training files from a hard-coded S3 URI at the start of each epoch.",
  "Read the hyperparameters from a JSON file that the script downloads from Amazon S3.",
  "Read the training files from the path in the SM_MODEL_DIR environment variable."
 ],
 "answer": [0, 1],
 "hint": "SageMaker AI passes both kinds of input to the script when it starts the container.",
 "explanation": "In script mode, hyperparameters arrive as command-line arguments, for example --epochs 30 --batch-size 512. Each input channel is available at a local path, which is given in an environment variable such as SM_CHANNEL_TRAINING.",
 "optionNotes": [
  "Correct: SageMaker AI passes hyperparameters as arguments.",
  "Correct: the channel is available at this local path.",
  "Wrong: a hard-coded URI ties the script to one job, and downloading every epoch is slow.",
  "Wrong: this adds code and a file to maintain for something SageMaker AI already passes in.",
  "Wrong: SM_MODEL_DIR is the output path for the trained model."
 ],
 "visual": {"use": "training-code-options", "map": ["script", "script", null, null, null]},
 "library": [],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/pytorch.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/model-train-storage.html"]
},
{
 "id": "q-2.2.2-04", "skill": "2.2.2", "type": "single",
 "question": "A script mode training job reads 300 GB of Parquet files from Amazon S3 in File mode. The job spends a long time downloading before the first epoch starts, and the script reads only a few columns. The script opens the files with normal file paths, and the team does not want to change it. Which change makes training start soonest?",
 "options": [
  "Use Pipe mode for the channel.",
  "Use a larger training volume.",
  "Copy the files to the notebook's home directory first.",
  "Use FastFile mode for the channel."
 ],
 "answer": [3],
 "hint": "Which input mode keeps file paths but does not download everything first?",
 "explanation": "FastFile mode streams files from Amazon S3 on demand behind normal file paths, so training starts right away and the script needs no change. File mode downloads the whole channel before training starts.",
 "optionNotes": [
  "Wrong: Pipe mode streams data sequentially, and the script would have to read a stream instead of files.",
  "Wrong: a larger volume holds the data, but the job still downloads all of it first.",
  "Wrong: this adds a copy step and does not change how the training job gets its data.",
  "Correct: files stream on demand, with the same file paths."
 ],
 "visual": {"use": "training-data-sources", "map": ["pipe", "s3file", null, "fastfile"]},
 "library": ["training-input-modes"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html"]
},
{
 "id": "q-2.2.3-02", "skill": "2.2.3", "type": "single",
 "question": "An ML engineer runs SageMaker AI automatic model tuning for a custom training script. The script prints a line such as val_wape=0.151 after every epoch. The tuning job must minimize this value. How does the engineer make the value available as the objective metric?",
 "options": [
  "Write the value to a file in the model directory at the end of training.",
  "Return the value as the exit code of the training script.",
  "Define a metric with a regular expression that matches the log line.",
  "No action is needed, because all printed values become metrics."
 ],
 "answer": [2],
 "hint": "SageMaker AI reads the job's log output.",
 "explanation": "For a custom script, you define metrics with a name and a regular expression. SageMaker AI applies the expression to the job's stdout and stderr logs and publishes the matches as metrics. One of these metrics is the tuning objective.",
 "optionNotes": [
  "Wrong: the tuning job does not read metrics from model artifacts.",
  "Wrong: the exit code only shows whether the job succeeded or failed.",
  "Correct: a regular expression turns log lines into metric values.",
  "Wrong: only built-in algorithms define their metrics for you."
 ],
 "visual": {"use": "hpo-strategies", "map": [null, null, null, null]},
 "library": ["automatic-model-tuning"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-define-metrics-variables.html"]
},
{
 "id": "q-2.2.3-03", "skill": "2.2.3", "type": "single",
 "question": "A tuning job searches the learning rate of a neural network in the range from 0.0001 to 0.1. With the current settings, almost all sampled values are between 0.01 and 0.1, and small learning rates are hardly ever tried. Which change makes the search cover the small values as well as the large ones?",
 "options": [
  "Use logarithmic scaling for the range.",
  "Use linear scaling for the range.",
  "Narrow the range to 0.09 through 0.1.",
  "Make the learning rate a static hyperparameter."
 ],
 "answer": [0],
 "hint": "The range spans several orders of magnitude.",
 "explanation": "With linear scaling, values are sampled evenly over the range, so 90% of them fall between 0.01 and 0.1. Logarithmic scaling samples evenly across orders of magnitude, which suits hyperparameters such as the learning rate.",
 "optionNotes": [
  "Correct: each order of magnitude gets a similar number of trials.",
  "Wrong: linear scaling is what crowds the samples into the top of the range.",
  "Wrong: this removes the small values from the search completely.",
  "Wrong: a static hyperparameter is not tuned at all."
 ],
 "visual": {"use": "hpo-strategies", "map": [null, null, null, null]},
 "library": ["automatic-model-tuning"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-define-ranges.html"]
},
{
 "id": "q-2.2.3-04", "skill": "2.2.3", "type": "single",
 "question": "An ML engineer creates a SageMaker AI tuning job with the Hyperband strategy for a model that trains for up to 30 epochs. Which setting is correct for the tuning job's own early stopping of training jobs?",
 "options": [
  "Set it to Auto, so that two mechanisms stop weak jobs.",
  "Set it to Off, because Hyperband stops weak jobs itself.",
  "Set it to Auto, and also add a warm start configuration.",
  "Remove the maximum number of epochs, so that jobs can run longer."
 ],
 "answer": [1],
 "hint": "Hyperband has its own built-in way to stop jobs.",
 "explanation": "Hyperband uses its own internal mechanism to stop underperforming training jobs. The separate training job early stopping type must be Off when the strategy is Hyperband.",
 "optionNotes": [
  "Wrong: the separate early stopping feature is not used together with Hyperband.",
  "Correct: Hyperband does the early stopping on its own.",
  "Wrong: warm start is a different feature and does not change this requirement.",
  "Wrong: Hyperband needs the maximum resource per job, here 30 epochs, to plan its rounds."
 ],
 "visual": {"use": "hpo-strategies", "map": [null, "hyperband", null, null]},
 "library": ["automatic-model-tuning"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_HyperParameterTuningJobConfig.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-early-stopping.html"]
},
{
 "id": "q-2.2.4-02", "skill": "2.2.4", "type": "single",
 "question": "A team trains an image model on 16 GPUs with data parallel training. The dataset is 1.2 million small JPEG files in Amazon S3, and every epoch reads all of them. Amazon CloudWatch shows low GPU utilization and low CPU utilization during training. Which change is MOST likely to reduce the training time?",
 "options": [
  "Add more GPU instances to the cluster.",
  "Mount an Amazon FSx for Lustre file system that is linked to the S3 bucket.",
  "Increase the number of data loader worker processes on every training instance.",
  "Switch to model parallel training."
 ],
 "answer": [1],
 "hint": "Neither the GPUs nor the CPUs are busy, so both are waiting for something.",
 "explanation": "Low GPU and low CPU utilization together mean that the job waits for data. Amazon FSx for Lustre gives many GPUs fast, repeated access to the same large dataset: after the first epoch, files are read from the file system and not from Amazon S3.",
 "optionNotes": [
  "Wrong: more GPUs would also wait for data.",
  "Correct: a high-throughput file system removes the data loading bottleneck.",
  "Wrong: more workers help when CPU preprocessing is the limit, but CPU utilization is low here.",
  "Wrong: model parallel training is for models that do not fit in one GPU's memory."
 ],
 "visual": {"use": "distributed-training", "map": ["dp", null, "cpu", "mp"]},
 "library": ["fsx-lustre", "distributed-training"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html"]
},
{
 "id": "q-2.2.4-03", "skill": "2.2.4", "type": "multi",
 "question": "A training job decodes and augments large images on the CPU before each batch goes to the GPUs. Amazon CloudWatch shows CPU utilization near 100% and GPU utilization around 30%. The data is already on a fast file system. Which changes can reduce the training time? (Select TWO.)",
 "options": [
  "Lower the learning rate.",
  "Add more GPUs to each instance.",
  "Increase the number of data loader worker processes, if CPU cores are free.",
  "Use a heterogeneous cluster that adds CPU instances for preprocessing.",
  "Move the dataset to a different S3 bucket."
 ],
 "answer": [2, 3],
 "hint": "The GPUs wait for the CPUs.",
 "explanation": "Low GPU utilization with high CPU utilization means that preprocessing is the bottleneck. More data loader workers use more CPU cores for it, and a heterogeneous cluster adds CPU instances so that the GPU instances are fed fast enough.",
 "optionNotes": [
  "Wrong: the learning rate does not change how fast batches are prepared.",
  "Wrong: more GPUs would wait for the same slow preprocessing.",
  "Correct: more parallel preprocessing on the CPUs.",
  "Correct: extra CPU instances take over the preprocessing work.",
  "Wrong: storage is not the bottleneck here."
 ],
 "visual": {"use": "distributed-training", "map": [null, "dp", "cpu", "cpu", null]},
 "library": ["distributed-training"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/train-heterogeneous-cluster.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html"]
},
{
 "id": "q-2.2.4-04", "skill": "2.2.4", "type": "single",
 "question": "A research team wants to train a language model whose parameters do not fit in the memory of a single GPU, even with a batch size of 1. The team has a cluster of instances with 8 GPUs each. Which distributed training approach does the team need?",
 "options": [
  "Data parallel training, with a full copy of the model on each GPU.",
  "Managed Spot Training with checkpoints.",
  "Model parallel training, which splits the model across GPUs.",
  "A single CPU instance with more system memory."
 ],
 "answer": [2],
 "hint": "The problem is the size of the model, not the amount of data.",
 "explanation": "Model parallel (sharded) training splits a model's parameters across several GPUs, for models that are too large for one GPU's memory. Data parallel training needs the full model on every GPU, so it does not solve a memory problem.",
 "optionNotes": [
  "Wrong: every GPU would need to hold the full model, which does not fit.",
  "Wrong: Spot lowers cost. It does not make the model fit in GPU memory.",
  "Correct: the model is split, so no single GPU holds all of it.",
  "Wrong: CPU training of a large language model is far too slow."
 ],
 "visual": {"use": "distributed-training", "map": ["dp", "spot", "mp", "cpu"]},
 "library": ["distributed-training"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training.html"]
},
{
 "id": "q-2.2.5-02", "skill": "2.2.5", "type": "single",
 "question": "An ML engineer trains a neural network for 60 epochs. The training loss falls during the whole run. The validation loss falls until epoch 18 and then rises steadily. Which actions address this problem?",
 "options": [
  "Train for more epochs, and remove the validation set.",
  "Add more layers, and remove weight decay.",
  "Raise the learning rate, and increase the batch size.",
  "Add dropout or weight decay, and stop training when the validation loss stops improving."
 ],
 "answer": [3],
 "hint": "The model keeps getting better on the training data and worse on new data.",
 "explanation": "A falling training loss with a rising validation loss is overfitting. Regularization such as dropout and weight decay, and early stopping at the best validation loss, are the standard remedies. More or augmented data and a simpler model also help.",
 "optionNotes": [
  "Wrong: more epochs make overfitting worse, and without validation data it can no longer be seen.",
  "Wrong: more capacity and less regularization are remedies for underfitting.",
  "Wrong: these change the optimization speed. They do not regularize the model.",
  "Correct: regularization plus early stopping."
 ],
 "visual": {"use": "training-curves", "map": [null, "underfit", null, "overfit"]},
 "library": ["training-curves"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/training-metrics.html"]
},
{
 "id": "q-2.2.5-03", "skill": "2.2.5", "type": "single",
 "question": "A team trains a small model with strong weight decay to predict delivery times. After 40 epochs, the training loss and the validation loss are both high and almost equal, and neither has improved for many epochs. Which change should the team try FIRST?",
 "options": [
  "Add dropout to every layer.",
  "Increase the model's capacity or add more informative features, and reduce the weight decay.",
  "Stop training earlier, at epoch 10.",
  "Collect more training rows with the same features."
 ],
 "answer": [1],
 "hint": "The model is not even fitting the training data.",
 "explanation": "High training and validation losses that stay close together show underfitting: the model is too simple or too constrained to learn the pattern. More capacity, better features, longer training, or less regularization address it.",
 "optionNotes": [
  "Wrong: dropout is more regularization, which makes underfitting worse.",
  "Correct: more capacity and less regularization let the model fit the data.",
  "Wrong: early stopping is a remedy for overfitting.",
  "Wrong: more rows of the same kind do not help a model that cannot fit the rows it already has."
 ],
 "visual": {"use": "training-curves", "map": ["overfit", "underfit", null, null]},
 "library": ["training-curves"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/training-metrics.html"]
},
{
 "id": "q-2.2.5-04", "skill": "2.2.5", "type": "multi",
 "question": "A company runs continued pre-training of an FM on its own technical documents. Afterwards the model handles the company's jargon well, but it has become worse at general tasks that the base model handled correctly. The company will repeat the training. Which changes limit this effect? (Select TWO.)",
 "options": [
  "Use a lower learning rate.",
  "Train for more epochs on the technical documents only.",
  "Blend general-purpose data into the training data.",
  "Use a higher learning rate with no warmup.",
  "Evaluate only on the domain test set."
 ],
 "answer": [0, 2],
 "hint": "The model overwrote general knowledge. Smaller updates and a reminder of the old data both help.",
 "explanation": "Losing earlier abilities during customization is catastrophic forgetting. A lower learning rate makes smaller updates to existing knowledge, and mixing general data into the training set keeps the model exposed to what it should retain. Evaluating on a general test set as well shows whether forgetting occurs.",
 "optionNotes": [
  "Correct: smaller updates overwrite less of what the model already knows.",
  "Wrong: more training on domain data alone increases forgetting.",
  "Correct: general data in the mix helps the model keep its general abilities.",
  "Wrong: large updates overwrite existing knowledge faster.",
  "Wrong: without a general test set, the forgetting would go unnoticed."
 ],
 "visual": {"use": "fm-customization", "map": ["cpt", null, "cpt", null, null]},
 "library": ["catastrophic-forgetting", "continued-pretraining"],
 "refs": ["https://docs.aws.amazon.com/nova/latest/nova2-userguide/nova-cpt-2.html", "https://docs.aws.amazon.com/nova/latest/nova2-userguide/nova-forge.html"]
},
{
 "id": "q-2.2.6-01", "skill": "2.2.6", "type": "single",
 "question": "A team builds a recommender from two models. A factorization machines model scores candidate products, and an XGBoost model uses that score with other features to rank the candidates. The XGBoost model looks excellent in training but performs poorly in production. The team finds that it was trained on scores that the first model produced for its own training rows. How should the team train the second model?",
 "options": [
  "On scores that the first model produced for the test set.",
  "On the same scores, with stronger regularization.",
  "On out-of-fold scores: each row is scored by a first model that did not train on that row.",
  "Without the first model's score as a feature."
 ],
 "answer": [2],
 "hint": "The second model must see scores of the same quality that it will see in production.",
 "explanation": "In stacking, the meta-model must be trained on predictions for rows that the base model has not seen. With k folds, the base model is trained on k-1 folds and scores the remaining fold, for every fold. Scores on the base model's own training rows are too good and leak information.",
 "optionNotes": [
  "Wrong: using the test set for training leaves no honest data for the final evaluation.",
  "Wrong: regularization does not remove the leak in the feature.",
  "Correct: out-of-fold scores match what the model sees on new data.",
  "Wrong: this removes the ensemble and the benefit of combining the models."
 ],
 "visual": {"use": "ensemble-methods", "map": [null, null, "stack", null]},
 "library": ["xgboost"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/fact-machines.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost_hyperparameters.html"]
},
{
 "id": "q-2.2.6-02", "skill": "2.2.6", "type": "single",
 "question": "A company classifies support tickets with a large, accurate model that is expensive to run. A small model gives the same answer as the large model for about 90% of the tickets, and it reports low confidence for most of the others. The company wants to reduce inference cost and keep accuracy close to the large model. Which way of combining the models should the company use?",
 "options": [
  "A cascade: the small model answers first, and only low-confidence tickets go to the large model.",
  "Averaging: both models score every ticket, and the mean is used.",
  "Stacking: a third model learns from the outputs of both models, which both run for every ticket.",
  "Voting: both models score every ticket, and the large model breaks ties."
 ],
 "answer": [0],
 "hint": "Which design avoids calling the expensive model for the easy tickets?",
 "explanation": "In a cascade, a cheap model handles the easy cases, and the expensive model sees only the rest. Here the large model would run for roughly 10% of the tickets. The other designs call both models for every ticket, which raises cost.",
 "optionNotes": [
  "Correct: the expensive model runs only when the cheap one is unsure.",
  "Wrong: both models run for every ticket, so cost goes up.",
  "Wrong: both models plus a third run for every ticket.",
  "Wrong: the large model still scores every ticket."
 ],
 "visual": {"use": "ensemble-methods", "map": ["cascade", "average", "stack", "average"]},
 "library": [],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/inference-pipelines.html"]
},
{
 "id": "q-2.2.6-03", "skill": "2.2.6", "type": "single",
 "question": "A team has three trained classifiers for the same task. Each outputs a probability, and the models make different mistakes. The team wants a quick accuracy gain with no additional training job and no new labeled data. Which technique should the team use?",
 "options": [
  "Stacking with a meta-model.",
  "Averaging the three probabilities.",
  "Boosting the three models into one.",
  "Distilling the three models into a student model."
 ],
 "answer": [1],
 "hint": "One of these needs no training at all.",
 "explanation": "Averaging probabilities, or majority voting, combines existing models without any extra training. When the models make different mistakes, the average is usually more accurate than each model alone.",
 "optionNotes": [
  "Wrong: the meta-model must be trained on labeled out-of-fold predictions.",
  "Correct: a simple mean, with no training.",
  "Wrong: boosting trains many weak learners in sequence inside one algorithm. It does not merge finished models.",
  "Wrong: distillation is another training job."
 ],
 "visual": {"use": "ensemble-methods", "map": ["stack", "average", "boost", null]},
 "library": [],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html"]
},
{
 "id": "q-2.2.6-04", "skill": "2.2.6", "type": "single",
 "question": "A product page needs recommendations from a chain of three containers: feature lookup, a candidate scoring model, and a re-ranking model. Each container's output is the next container's input. The page must make one request and get the final list, and the containers should run on the same instances to avoid network hops. Which SageMaker AI hosting option should the team use?",
 "options": [
  "Three real-time endpoints that the page calls one after another.",
  "A multi-model endpoint that holds the three models.",
  "A multi-container endpoint with direct invocation.",
  "An inference pipeline on one real-time endpoint."
 ],
 "answer": [3],
 "hint": "The containers must run in sequence for every request.",
 "explanation": "An inference pipeline is a model made of 2 to 15 containers that run in sequence on one endpoint. One InvokeEndpoint call sends the request through all the containers, which run on the same instance.",
 "optionNotes": [
  "Wrong: this is three requests, with network hops and more latency between them.",
  "Wrong: a multi-model endpoint serves one chosen model per request. It does not chain models.",
  "Wrong: direct invocation calls one chosen container per request, not all of them in sequence.",
  "Correct: one call, containers in sequence, same instance."
 ],
 "visual": {"use": "multi-model-hosting", "map": ["single", "mme", null, "mce"]},
 "library": ["multi-model-endpoints"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/inference-pipelines.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/multi-container-direct.html"]
},
{
 "id": "q-2.2.7-01", "skill": "2.2.7", "type": "single",
 "question": "A team moves a training job from 1 GPU with a batch size of 128 to 16 GPUs with data parallel training. Each GPU keeps a batch size of 128, so the global batch size becomes 2,048. With unchanged hyperparameters, the model now reaches a lower accuracy in the same number of epochs. Which adjustment is usually needed?",
 "options": [
  "A higher learning rate, with a warmup period.",
  "A learning rate that is 16 times lower than before.",
  "A per-GPU batch size of 2,048.",
  "Fewer epochs."
 ],
 "answer": [0],
 "hint": "With a larger batch, there are fewer weight updates per epoch.",
 "explanation": "A larger global batch means fewer and more stable updates per epoch. To keep learning at the same pace, the learning rate is usually raised, with a warmup so that the first steps do not diverge.",
 "optionNotes": [
  "Correct: larger batches usually need a higher learning rate, introduced with a warmup.",
  "Wrong: fewer updates that are also much smaller slow learning even more.",
  "Wrong: this makes the global batch 16 times larger again and can exceed GPU memory.",
  "Wrong: fewer epochs give the model even fewer updates."
 ],
 "visual": {"use": "distributed-training", "map": ["dp", null, null, null]},
 "library": ["distributed-training"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/data-parallel-modify-sdp-pt.html"]
},
{
 "id": "q-2.2.7-02", "skill": "2.2.7", "type": "single",
 "question": "During the first epoch of a training job, the training loss jumps up and down by large amounts and then becomes NaN. The input features are already standardized. Which hyperparameter change should the ML engineer try FIRST?",
 "options": [
  "Increase the number of epochs.",
  "Add dropout.",
  "Lower the learning rate.",
  "Increase the model size."
 ],
 "answer": [2],
 "hint": "The updates are so large that the loss explodes.",
 "explanation": "A loss that spikes and turns into NaN shows that training diverges, most often because the learning rate is too high. A lower learning rate, and gradient clipping, make the updates small enough to converge.",
 "optionNotes": [
  "Wrong: more epochs do not help a run that diverges in the first epoch.",
  "Wrong: dropout addresses overfitting, not diverging updates.",
  "Correct: smaller steps stop the loss from exploding.",
  "Wrong: a larger model does not fix unstable updates."
 ],
 "visual": {"use": "training-curves", "map": [null, "overfit", "lr-high", "underfit"]},
 "library": ["training-curves"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/training-metrics.html"]
},
{
 "id": "q-2.2.7-03", "skill": "2.2.7", "type": "single",
 "question": "A training job runs for 30 epochs. The training loss and the validation loss stay close together and both go down smoothly, but very slowly. At the end of the job, both are still falling. The team wants a better model in a similar training time. Which change should the team try?",
 "options": [
  "Add weight decay.",
  "Use a smaller model.",
  "Reduce the number of epochs to 10.",
  "Raise the learning rate."
 ],
 "answer": [3],
 "hint": "Nothing is wrong with the direction of training, only with its speed.",
 "explanation": "Smooth but very slow progress, with both losses still falling, points to a learning rate that is too low. A higher learning rate makes larger steps, so the model gets further in the same number of epochs.",
 "optionNotes": [
  "Wrong: regularization addresses overfitting, and the two losses are still close together.",
  "Wrong: less capacity does not speed up convergence toward a good model.",
  "Wrong: stopping earlier leaves the model even further from converged.",
  "Correct: larger steps reach a lower loss in the same time."
 ],
 "visual": {"use": "training-curves", "map": ["overfit", null, null, "lr-low"]},
 "library": ["training-curves"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/training-metrics.html"]
},
{
 "id": "q-2.2.7-04", "skill": "2.2.7", "type": "single",
 "question": "A training set has 100,000 examples. A training job uses a batch size of 500 and runs for 30 epochs. The learning rate schedule needs the total number of training steps, where one step is one batch. How many steps does the job run?",
 "options": [
  "200",
  "3,000",
  "6,000",
  "15,000"
 ],
 "answer": [2],
 "hint": "First find the number of batches in one epoch.",
 "explanation": "One epoch is one pass over the data: 100,000 / 500 = 200 steps. With 30 epochs, the job runs 200 x 30 = 6,000 steps. A larger batch size means fewer steps per epoch.",
 "optionNotes": [
  "Wrong: 200 is the number of steps in a single epoch.",
  "Wrong: this would be 15 epochs.",
  "Correct: 200 steps per epoch times 30 epochs.",
  "Wrong: this multiplies the batch size by the epochs, which has no meaning here."
 ],
 "visual": {"use": "training-curves", "map": [null, null, null, null]},
 "library": [],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/training-metrics.html"]
},
{
 "id": "q-2.2.8-02", "skill": "2.2.8", "type": "single",
 "question": "A workshop wants an FM to produce repair quotes as JSON. A quote is acceptable if the JSON is valid, every labor code exists in the price list, and the hours are close to the hours that were really billed. Many different quotes can be acceptable for the same job, so there is no single correct output. The workshop has 300 past jobs with billed hours. Which customization technique fits BEST?",
 "options": [
  "Supervised fine-tuning on one fixed answer per job.",
  "Reinforcement fine-tuning with an AWS Lambda function that scores each quote.",
  "Continued pre-training on the price list.",
  "A longer prompt with the complete price list."
 ],
 "answer": [1],
 "hint": "The output can be checked by rules, and several outputs can be right.",
 "explanation": "Reinforcement fine-tuning trains the model with reward scores instead of fixed answers. An AWS Lambda grader can check verifiable rules, such as valid JSON, existing codes, and hours within a tolerance, and return a score. This suits tasks with checkable results and many valid forms.",
 "optionNotes": [
  "Wrong: one fixed answer per job penalizes other quotes that are just as valid.",
  "Correct: a code-based grader rewards every quote that passes the checks.",
  "Wrong: continued pre-training teaches vocabulary from raw text, not the task.",
  "Wrong: the price list in the prompt gives the codes, but it does not train the model to estimate hours."
 ],
 "visual": {"use": "fm-customization", "map": ["sft", "rft", "cpt", "prompt"]},
 "library": ["reinforcement-fine-tuning"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/reinforcement-fine-tuning.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/reward-functions.html"]
},
{
 "id": "q-2.2.8-03", "skill": "2.2.8", "type": "single",
 "question": "A team starts a reinforcement fine-tuning job in Amazon Bedrock. Before training, the base model's outputs score close to 0 with the team's grader: the model almost never produces the required structure. The rewards do not improve during training. What should the team do FIRST?",
 "options": [
  "Increase the number of candidate responses per prompt.",
  "Replace the grader with a model that acts as a judge.",
  "Run supervised fine-tuning to teach the basic task, and then apply reinforcement fine-tuning.",
  "Run continued pre-training on the grader's source code."
 ],
 "answer": [2],
 "hint": "The model gets almost no reward to learn from.",
 "explanation": "Reinforcement fine-tuning improves a model that can already do the task to some degree. When the baseline reward is near 0, there is little signal to learn from. Supervised fine-tuning on labeled examples first builds the basic skill, and reinforcement fine-tuning then refines it.",
 "optionNotes": [
  "Wrong: more candidates that all score 0 give no better signal.",
  "Wrong: the grader is not the problem. The model cannot yet produce the structure.",
  "Correct: labeled examples build the basic skill first.",
  "Wrong: this does not teach the model the task."
 ],
 "visual": {"use": "fm-customization", "map": ["rft", null, "sft", "cpt"]},
 "library": ["reinforcement-fine-tuning", "supervised-fine-tuning"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/reinforcement-fine-tuning.html"]
},
{
 "id": "q-2.2.8-04", "skill": "2.2.8", "type": "single",
 "question": "A company uses reinforcement fine-tuning in Amazon Bedrock to improve the replies of a support assistant. Good replies are empathetic and clear, which the company cannot express as rules in code. Which kind of reward function should the company use?",
 "options": [
  "An AWS Lambda function that checks the reply against a JSON schema.",
  "An AWS Lambda function that counts the words in the reply.",
  "A reward that is the same for every reply.",
  "A model that acts as a judge and scores each reply."
 ],
 "answer": [3],
 "hint": "The quality is subjective.",
 "explanation": "Reinforcement fine-tuning supports two kinds of rewards. Custom code in AWS Lambda suits objective, verifiable rules. For subjective qualities such as empathy and clarity, a model acts as a judge and scores each response.",
 "optionNotes": [
  "Wrong: a schema check verifies structure, not empathy or clarity.",
  "Wrong: length is not a measure of quality.",
  "Wrong: a constant reward gives the model nothing to learn from.",
  "Correct: a judge model can score subjective quality."
 ],
 "visual": {"use": "fm-customization", "map": [null, null, null, "rft"]},
 "library": ["reinforcement-fine-tuning"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/reward-functions.html"]
},
{
 "id": "q-2.2.9-02", "skill": "2.2.9", "type": "single",
 "question": "A team changes several retrieval settings of an Amazon Bedrock knowledge base at the same time: chunk size, search type, and number of results. Some users say that answers improved, and others say that they got worse. The team wants to know which change helps. What should the team do?",
 "options": [
  "Ask more users for their opinion after each release.",
  "Build a fixed set of real questions with the expected source for each, and measure the hit rate in the top results after one change at a time.",
  "Compare the average response latency before and after each change.",
  "Switch to the largest available embedding model."
 ],
 "answer": [1],
 "hint": "A change can only be judged against the same questions and the same measure.",
 "explanation": "Retrieval is tuned with a fixed test set: real questions with the expected document or page for each. A metric such as hit rate in the top k results is measured after each single change, so that the effect of that change is clear.",
 "optionNotes": [
  "Wrong: opinions vary and cannot show which of several changes caused an effect.",
  "Correct: one change at a time, measured on the same test set.",
  "Wrong: latency does not show whether the right chunks were retrieved.",
  "Wrong: this is one more untested change."
 ],
 "visual": {"use": "retrieval-levers", "map": [null, null, null, null]},
 "library": ["bedrock-knowledge-bases"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html"]
},
{
 "id": "q-2.2.9-03", "skill": "2.2.9", "type": "single",
 "question": "A knowledge base retrieves 5 chunks for each question and passes them to the model. In tests, the chunk with the answer is often at position 8 to 20 in the search results, so the model does not see it. Passing 30 chunks to the model would raise cost and latency too much. Which change should the team make?",
 "options": [
  "Retrieve about 30 candidates, and use a reranker model to keep the best 5.",
  "Reduce the number of retrieved chunks to 3.",
  "Raise the model's temperature.",
  "Add a metadata filter on the document language."
 ],
 "answer": [0],
 "hint": "The right chunk is found, but it is ranked too low.",
 "explanation": "A reranker model reorders retrieved candidates by their relevance to the question. Retrieving a wide set first and reranking it to a few results brings the right chunk into the top positions, while the model still receives only 5 chunks.",
 "optionNotes": [
  "Correct: wide recall first, then a precise reorder to the top 5.",
  "Wrong: fewer chunks make it even less likely that the right one is included.",
  "Wrong: temperature changes how the model writes, not what it receives.",
  "Wrong: a filter narrows the candidates, but nothing shows that language is the problem."
 ],
 "visual": {"use": "retrieval-levers", "map": ["rerank", null, null, "filter"]},
 "library": ["reranking"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html"]
},
{
 "id": "q-2.2.9-04", "skill": "2.2.9", "type": "single",
 "question": "Users of a knowledge base often ask questions with two parts, such as \"What is the difference in torque between hub A and hub B?\". The retrieved chunks usually cover only one of the two products, so the answer is incomplete. Which retrieval feature addresses this?",
 "options": [
  "Hybrid search.",
  "A smaller chunk size.",
  "Query decomposition.",
  "A reranker model."
 ],
 "answer": [2],
 "hint": "One question hides two separate lookups.",
 "explanation": "Query decomposition splits a complex question into sub-questions, retrieves for each of them, and combines the results. Each product in a comparison gets its own retrieval, so chunks for both reach the model.",
 "optionNotes": [
  "Wrong: hybrid search adds keyword matching, but it is still one search for the whole question.",
  "Wrong: chunk size does not make one search cover two products.",
  "Correct: each part of the question gets its own retrieval.",
  "Wrong: a reranker reorders what was retrieved. It cannot add chunks for the missing product."
 ],
 "visual": {"use": "retrieval-levers", "map": ["hybrid", null, "decompose", "rerank"]},
 "library": ["hybrid-search", "reranking"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html"]
}
]);
