addQuestions([
{
 "id": "q-1.3.1-02", "skill": "1.3.1", "type": "single",
 "question": "A team wants to add data quality rules to a new dataset, but it does not yet know the data: which columns have missing values, how many duplicate keys exist, and what the value ranges are. The team wants a report of these statistics without writing code. What should the team run first?",
 "options": [
  "A training job on the raw data, with a manual study of the model's errors on the validation set.",
  "An AWS Glue DataBrew profile job.",
  "An endpoint deployment of an untrained model.",
  "A lifecycle rule on the bucket."
 ],
 "answer": [1],
 "hint": "Profile first, then write rules.",
 "explanation": "A profile job in AWS Glue DataBrew computes statistics for a dataset, such as missing values, duplicates, distinct values, and distributions for each column, and writes them as a report. The team reads the report to decide which rules its quality gate should enforce.",
 "optionNotes": [
  "Wrong: training on unknown data wastes compute and tells little about the columns.",
  "Correct: column statistics, with no code.",
  "Wrong: an endpoint does not describe a dataset.",
  "Wrong: lifecycle rules move or delete objects."
 ],
 "visual": {"use": "data-prep-tools", "map": [null, "databrew", null, null]},
 "library": ["glue-databrew"],
 "refs": ["https://docs.aws.amazon.com/databrew/latest/dg/jobs.profile.html"]
},
{
 "id": "q-1.3.1-03", "skill": "1.3.1", "type": "single",
 "question": "An AWS Glue Data Quality ruleset must make sure that the column order_id never contains a missing value. Which rule in the Data Quality Definition Language (DQDL) expresses this?",
 "options": [
  "ColumnValues \"order_id\" between 0 and 5000",
  "RowCount > 1000",
  "IsComplete \"order_id\"",
  "ColumnLength \"order_id\" > 100"
 ],
 "answer": [2],
 "hint": "Complete means no nulls.",
 "explanation": "The IsComplete rule checks that a column has no missing values. IsUnique checks for duplicates, and ColumnValues checks the values against a condition such as a range.",
 "optionNotes": [
  "Wrong: this checks a value range, and a missing value is a different problem.",
  "Wrong: this checks the number of rows.",
  "Correct: no missing values in the column.",
  "Wrong: this checks the length of the values."
 ],
 "visual": {"use": "ml-tests", "map": [null, null, "data", null]},
 "library": ["glue-data-quality"],
 "refs": ["https://docs.aws.amazon.com/glue/latest/dg/dqdl.html"]
},
{
 "id": "q-1.3.1-04", "skill": "1.3.1", "type": "single",
 "question": "A team turns on anomaly detection in AWS Glue Data Quality for a nightly job. After the first night, the results show statistics but no anomaly evaluation. The team suspects a configuration error. What is the MOST likely explanation?",
 "options": [
  "Anomaly detection needs several earlier runs before it can judge a new value.",
  "Anomaly detection works only on data that is stored in the Apache Iceberg table format and partitioned by day.",
  "Anomaly detection must be purchased separately for each column.",
  "Anomaly detection runs only on the first day of each month."
 ],
 "answer": [0],
 "hint": "An anomaly is a deviation from history, and there is no history yet.",
 "explanation": "Anomaly detection in AWS Glue Data Quality learns from the statistics of past runs. It needs at least three data points before it can evaluate a new one, so the first runs only collect statistics.",
 "optionNotes": [
  "Correct: there is not enough history after one run.",
  "Wrong: the table format is not the reason.",
  "Wrong: there is no per-column purchase.",
  "Wrong: it evaluates each run once enough history exists."
 ],
 "visual": {"use": "ml-tests", "map": ["data", null, null, null]},
 "library": ["glue-data-quality"],
 "refs": ["https://docs.aws.amazon.com/glue/latest/dg/data-quality-anomaly-detection.html"]
},
{
 "id": "q-1.3.2-02", "skill": "1.3.2", "type": "single",
 "question": "A workshop has sorted 600 photos of returned parts into four S3 folders: ok, cracked_carbon, bent_rotor, and worn_chain. It wants to train an image classifier with Amazon Rekognition Custom Labels with as little labeling work as possible. How should the dataset get its labels?",
 "options": [
  "From the folder names, when the dataset is created.",
  "From a person who draws a bounding box around every part in every one of the 600 photos.",
  "From the file sizes of the photos.",
  "From the upload dates of the photos."
 ],
 "answer": [0],
 "hint": "The sorting work has already been done.",
 "explanation": "When a dataset is created from Amazon S3, Amazon Rekognition Custom Labels can label each image with the name of its folder. Photos that are already sorted into one folder per class need no further labeling for an image classifier.",
 "optionNotes": [
  "Correct: each image takes the label of its folder.",
  "Wrong: bounding boxes are for object detection, and they are much more work.",
  "Wrong: file size says nothing about the class.",
  "Wrong: the date says nothing about the class."
 ],
 "visual": {"use": "labeling-options", "map": ["custom-labels", "manual", null, null]},
 "library": ["rekognition-custom-labels"],
 "refs": ["https://docs.aws.amazon.com/rekognition/latest/customlabels-dg/what-is.html"]
},
{
 "id": "q-1.3.2-03", "skill": "1.3.2", "type": "single",
 "question": "A team labels photos of bike frames for Amazon Rekognition Custom Labels. The model must not only say that a frame has a crack, but also show where the crack is in the photo. Which kind of annotation does the training data need?",
 "options": [
  "An image-level label for each photo, such as cracked or ok, taken from the name of the folder.",
  "A text description of each photo.",
  "Bounding boxes around the cracks.",
  "A numeric quality score for each photo."
 ],
 "answer": [2],
 "hint": "The model must learn locations, so the labels must contain locations.",
 "explanation": "Image-level labels train a classifier, which assigns labels to a whole image. To find where an object or defect is, the model must be trained as an object detector, with bounding boxes drawn around the objects in the training images.",
 "optionNotes": [
  "Wrong: an image-level label does not say where the crack is.",
  "Wrong: free text is not a label that the service can train on.",
  "Correct: boxes teach the model locations.",
  "Wrong: a score has no location."
 ],
 "visual": {"use": "labeling-options", "map": [null, null, "custom-labels", null]},
 "library": ["rekognition-custom-labels"],
 "refs": ["https://docs.aws.amazon.com/rekognition/latest/customlabels-dg/what-is.html"]
},
{
 "id": "q-1.3.2-04", "skill": "1.3.2", "type": "single",
 "question": "A marketplace wants to tag 2 million listing photos with common labels such as bicycle, helmet, person, and outdoor, to improve search. No custom classes are needed, and the team has no labeled data. Which option needs the LEAST effort?",
 "options": [
  "Amazon Rekognition Custom Labels, with a dataset of 2 million photos that the team labels by hand first.",
  "A custom image model trained in SageMaker AI.",
  "A manual review of every photo by the support team.",
  "Amazon Rekognition label detection (DetectLabels)."
 ],
 "answer": [3],
 "hint": "Common objects are already known to a pre-trained service.",
 "explanation": "Amazon Rekognition DetectLabels returns labels for common objects, scenes, and concepts with no training and no labeled data. Custom Labels is for classes that are specific to a business.",
 "optionNotes": [
  "Wrong: labeling 2 million photos is the work that the team wants to avoid.",
  "Wrong: this needs labeled data, training, and hosting.",
  "Wrong: this does not scale.",
  "Correct: pre-trained labels for common objects."
 ],
 "visual": {"use": "labeling-options", "map": ["custom-labels", null, "manual", "rekognition"]},
 "library": ["rekognition"],
 "refs": ["https://docs.aws.amazon.com/rekognition/latest/dg/labels.html"]
},
{
 "id": "q-1.3.3-01", "skill": "1.3.3", "type": "single",
 "question": "In a credit dataset, 9% of the applicants are under 25. With a plain random split, the test set of one run contained almost no young applicants who had defaulted, so bias metrics for this group could not be measured. Which splitting technique prevents this?",
 "options": [
  "A split that sorts the applicants by age and uses the oldest 20% of them as the test set.",
  "A stratified split on the label and the age group.",
  "A split with a smaller test set.",
  "No test set at all."
 ],
 "answer": [1],
 "hint": "Each combination of group and outcome must appear in every split in its real share.",
 "explanation": "A stratified split keeps the proportions of chosen columns the same in every split. Stratifying on the label and the age group together guarantees that the training, validation, and test sets each contain young applicants with both outcomes.",
 "optionNotes": [
  "Wrong: the test set would contain no young applicants at all.",
  "Correct: every split keeps each group's share.",
  "Wrong: a smaller test set makes rare cases even rarer.",
  "Wrong: without a test set, nothing can be measured."
 ],
 "visual": {"use": "split-strategies", "map": ["ordered", "stratified", null, null]},
 "library": ["class-imbalance"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-bias-metric-class-imbalance.html"]
},
{
 "id": "q-1.3.3-02", "skill": "1.3.3", "type": "single",
 "question": "A dataset of loan applications is stored in the order in which regional offices uploaded it: first all rows of the north region, then south, east, and west. An engineer takes the first 80% of the rows for training and the last 20% for testing. The model performs poorly on the test set. What caused this, and what fixes it?",
 "options": [
  "The test set is too small. The engineer should use the last 50% of the rows for testing.",
  "The learning rate is too low. The engineer should raise it.",
  "The split follows the file order, so the test set contains a region that training never saw. The rows should be shuffled before the split.",
  "The file is too large. The engineer should delete the west region."
 ],
 "answer": [2],
 "hint": "Look at what the last 20% of the file contains.",
 "explanation": "When rows are grouped by a property such as region, a split by position puts whole groups into one set. The training data is then not representative of the test data. Shuffling before splitting, or stratifying on the group, makes each set a fair sample.",
 "optionNotes": [
  "Wrong: a larger slice from the end of the file is still not a fair sample.",
  "Wrong: this is a data problem, not an optimization problem.",
  "Correct: shuffling removes the ordering from the split.",
  "Wrong: deleting a region removes customers that the model must serve."
 ],
 "visual": {"use": "split-strategies", "map": [null, null, "random", null]},
 "library": [],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html"]
},
{
 "id": "q-1.3.3-03", "skill": "1.3.3", "type": "single",
 "question": "An image model that checks protective gear performs worse for people who wear a certain type of helmet, because only 2% of the training photos show it. Collecting many new photos will take months. Which technique can reduce the imbalance in the meantime?",
 "options": [
  "Augmentation of the existing photos of that helmet type, such as flips, crops, and changes in brightness.",
  "Removal of the photos of that helmet type from the test set, so that the measured accuracy rises.",
  "A higher image resolution for all photos.",
  "A longer training run on the same photos."
 ],
 "answer": [0],
 "hint": "More varied examples of the rare group can be made from the ones that exist.",
 "explanation": "Augmentation creates additional training examples by transforming existing ones in ways that keep their label. For images, flips, crops, rotations, and brightness changes increase the number and variety of examples of an under-represented group until more real data is collected.",
 "optionNotes": [
  "Correct: more and more varied examples of the rare group.",
  "Wrong: this hides the problem and leaves the model unchanged.",
  "Wrong: resolution does not change the share of the group.",
  "Wrong: more passes over 2% of the data do not balance it."
 ],
 "visual": {"use": "imbalance-fixes", "map": ["resample", null, null, null]},
 "library": ["class-imbalance"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-bias-metric-class-imbalance.html"]
},
{
 "id": "q-1.3.3-04", "skill": "1.3.3", "type": "single",
 "question": "A dataset has several orders for each customer. After a random split by row, the same customers appear in the training set and in the test set, and the test score is much higher than the score on new customers in production. Which split gives an honest estimate?",
 "options": [
  "A random split by row with a different seed, repeated until the test score matches production.",
  "A stratified split on the order value.",
  "A split with the test set taken from the training rows.",
  "A split by key, so that all orders of a customer are in the same set."
 ],
 "answer": [3],
 "hint": "The model must be tested on customers that it has never seen.",
 "explanation": "When several rows belong to the same entity, a row-level split leaks information about that entity into the test set. A split by key keeps all rows of one customer together, so the test set contains only customers that are new to the model.",
 "optionNotes": [
  "Wrong: every row-level split leaks customers, whatever the seed.",
  "Wrong: stratifying on order value does not separate customers.",
  "Wrong: this is the strongest leak possible.",
  "Correct: no customer is in both sets."
 ],
 "visual": {"use": "split-strategies", "map": ["random", "stratified", null, "key"]},
 "library": ["data-wrangler"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html"]
},
{
 "id": "q-1.3.4-02", "skill": "1.3.4", "type": "single",
 "question": "A team measures class imbalance (CI) for an age facet in a credit dataset. Of all applicants, 91% are 25 or older (group a) and 9% are under 25 (group d). CI is calculated as (na - nd) / (na + nd). What is the value of CI?",
 "options": [
  "0.09",
  "0.18",
  "0.82",
  "0.91"
 ],
 "answer": [2],
 "hint": "Insert the two shares into the formula.",
 "explanation": "CI = (0.91 - 0.09) / (0.91 + 0.09) = 0.82. The value ranges from -1 to 1. A value close to 1 means that the dataset contains far fewer members of group d, so the model sees few examples of that group.",
 "optionNotes": [
  "Wrong: this is the share of group d.",
  "Wrong: this is twice the share of group d.",
  "Correct: 0.82 divided by 1.",
  "Wrong: this is the share of group a."
 ],
 "visual": {"use": "clarify-bias", "map": [null, null, "pre", null]},
 "library": ["class-imbalance"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-bias-metric-class-imbalance.html"]
},
{
 "id": "q-1.3.4-03", "skill": "1.3.4", "type": "single",
 "question": "Before training a credit model, a team wants to know whether the historical data itself favors one age group: whether the share of applicants with the positive label, repaid, differs between the groups. Which pre-training bias metric measures this?",
 "options": [
  "Difference in proportions of labels (DPL).",
  "Difference in positive proportions in predicted labels (DPPL), computed on the model's predictions.",
  "Disparate impact (DI).",
  "The area under the ROC curve."
 ],
 "answer": [0],
 "hint": "The question is about labels in the data, before any model exists.",
 "explanation": "DPL is the difference between the proportions of positive labels in two groups of the dataset. It is a pre-training metric, because it needs only the data. DPPL and DI are post-training metrics, because they are calculated on a model's predictions.",
 "optionNotes": [
  "Correct: a gap in observed labels, measured on the data.",
  "Wrong: this needs predictions from a trained model.",
  "Wrong: this is also calculated on predictions.",
  "Wrong: this is an accuracy metric, not a bias metric."
 ],
 "visual": {"use": "clarify-bias", "map": ["pre", "post", "post", null]},
 "library": [],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-data-bias-metric-true-label-imbalance.html"]
},
{
 "id": "q-1.3.4-04", "skill": "1.3.4", "type": "single",
 "question": "A credit model approves 58% of applicants under 25 and 81% of the other applicants. A pipeline computes disparate impact (DI) as the approval rate of the younger group divided by the approval rate of the other group, and registers the model only if DI is at least 0.8. What happens?",
 "options": [
  "DI is 1.40, so the model is registered.",
  "DI is 0.23, so the model is not registered.",
  "DI is 0.81, so the model is registered.",
  "DI is 0.72, so the model is not registered."
 ],
 "answer": [3],
 "hint": "Divide the smaller rate by the larger rate.",
 "explanation": "DI = 0.58 / 0.81 = 0.72. A value of 1 means equal approval rates. Because 0.72 is below the gate of 0.8, the condition fails and the model is not registered. The difference of the two rates, 0.23, is a different metric, DPPL.",
 "optionNotes": [
  "Wrong: this divides the rates the wrong way round.",
  "Wrong: 0.23 is the difference of the rates, which is DPPL.",
  "Wrong: 0.81 is the approval rate of the other group.",
  "Correct: 0.58 / 0.81 is below the threshold."
 ],
 "visual": {"use": "clarify-bias", "map": [null, null, null, "post"]},
 "library": [],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-post-training-bias-metric-di.html"]
},
{
 "id": "q-1.3.5-02", "skill": "1.3.5", "type": "single",
 "question": "To handle a rare fraud class, an engineer oversamples the fraud rows in the whole dataset and then splits it into training, validation, and test sets. The validation scores are excellent, but production results are poor. What went wrong?",
 "options": [
  "Oversampling can never be used for fraud data, whatever the order of the steps is.",
  "The data should have been split first, with resampling applied to the training split only.",
  "The test set should have been oversampled twice.",
  "The engineer should have removed the fraud rows."
 ],
 "answer": [1],
 "hint": "Copies of the same fraud row ended up on both sides of the split.",
 "explanation": "Resampling before the split puts duplicates of the same rows into the training and evaluation sets, and it changes the class balance of the evaluation data. The data is split first, and only the training split is resampled. Validation and test sets keep the real fraud rate.",
 "optionNotes": [
  "Wrong: oversampling is a valid technique when it is applied to the training split.",
  "Correct: evaluation data stays untouched and realistic.",
  "Wrong: evaluation data must not be resampled at all.",
  "Wrong: the fraud rows are what the model must learn."
 ],
 "visual": {"use": "imbalance-fixes", "map": [null, "resample", null, null]},
 "library": ["class-imbalance"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html"]
},
{
 "id": "q-1.3.5-03", "skill": "1.3.5", "type": "single",
 "question": "A numeric dataset has 400 fraud rows and 100,000 normal rows. Duplicating the fraud rows made the model overfit to those exact rows. The team wants new, slightly different fraud examples that lie between real ones. Which technique does this?",
 "options": [
  "Random undersampling of the normal rows, which deletes most of the 100,000 rows.",
  "Random oversampling with more copies.",
  "SMOTE.",
  "A larger learning rate."
 ],
 "answer": [2],
 "hint": "The technique interpolates between neighbors of the minority class.",
 "explanation": "SMOTE creates synthetic minority examples by interpolating between a real minority row and its nearest minority neighbors. The new rows are similar to real ones but not identical, which reduces the overfitting that plain duplication causes. It works on numeric features.",
 "optionNotes": [
  "Wrong: this creates no new fraud examples.",
  "Wrong: more copies make the overfitting worse.",
  "Correct: synthetic rows between real neighbors.",
  "Wrong: this is not a resampling technique."
 ],
 "visual": {"use": "imbalance-fixes", "map": [null, null, "resample", null]},
 "library": ["class-imbalance"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html"]
},
{
 "id": "q-1.3.5-04", "skill": "1.3.5", "type": "single",
 "question": "A text classifier is trained on 50 million support messages, of which 2% are complaints. Training takes too long, and the team has far more non-complaint messages than the model needs. Which way of handling the imbalance also shortens training?",
 "options": [
  "Random undersampling of the non-complaint messages in the training split.",
  "Random oversampling of the complaints until both classes have 49 million messages each.",
  "Removal of the complaints from the validation set.",
  "Evaluation with accuracy only."
 ],
 "answer": [0],
 "hint": "One resampling direction makes the training set smaller.",
 "explanation": "Random undersampling drops rows of the majority class. The classes become more balanced and the training set shrinks, so training is faster. The tradeoff is that information in the dropped rows is lost, which is acceptable when the majority class is very large.",
 "optionNotes": [
  "Correct: better balance and a smaller training set.",
  "Wrong: this almost doubles the training set and the training time.",
  "Wrong: the validation set must keep the real class mix.",
  "Wrong: accuracy hides the rare class, and it does not shorten training."
 ],
 "visual": {"use": "imbalance-fixes", "map": ["resample", null, null, "accuracy"]},
 "library": ["class-imbalance"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html"]
},
{
 "id": "q-1.3.6-02", "skill": "1.3.6", "type": "multi",
 "question": "A script validates prompt-response records before they are used to fine-tune an FM in Amazon Bedrock. Which checks belong in this validation? (Select TWO.)",
 "options": [
  "Each record follows the required conversation schema, with a user turn first and an assistant turn last.",
  "Duplicate records and records over the token limit are removed.",
  "Each response is at least 5,000 words long.",
  "Each record contains the name of the engineer who exported it.",
  "The file is sorted by the length of the prompts."
 ],
 "answer": [0, 1],
 "hint": "The job needs well-formed records, and the model needs clean ones.",
 "explanation": "Training data for fine-tuning must match the required format: JSON Lines records in the conversation schema, with the turns in the expected order. Integrity checks also remove duplicates and records that exceed the token limit, and screen the content for harmful text and personal data.",
 "optionNotes": [
  "Correct: malformed records fail the job or teach the wrong structure.",
  "Correct: duplicates and overlong records harm training.",
  "Wrong: there is no such length requirement, and good responses are often short.",
  "Wrong: personal names do not belong in training records.",
  "Wrong: the order of records is not a validity check."
 ],
 "visual": {"use": "fm-customization", "map": ["sft", "sft", null, null, null]},
 "library": ["supervised-fine-tuning"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-prepare.html", "https://docs.aws.amazon.com/nova/latest/userguide/fine-tune-prepare-data-understanding.html"]
},
{
 "id": "q-1.3.6-03", "skill": "1.3.6", "type": "single",
 "question": "A retailer exports 9,000 product descriptions as responses for fine-tuning. About 5,000 of them were written before the current style guide and contradict it. The team argues about whether to keep them, to have more data. What should the team do?",
 "options": [
  "Keep all 9,000, because a larger dataset always gives a better model than a smaller one.",
  "Keep only the old descriptions, because there are more of them.",
  "Train on all 9,000, and correct the style with a longer prompt.",
  "Use only the descriptions that follow the current style guide."
 ],
 "answer": [3],
 "hint": "The model imitates what it is shown.",
 "explanation": "A fine-tuned model reproduces the patterns in its training responses. Examples that contradict the wanted behavior teach the wrong behavior. For fine-tuning, quality beats quantity: a smaller set of correct, current examples is better than a large mixed one.",
 "optionNotes": [
  "Wrong: more than half of the examples would teach the outdated style.",
  "Wrong: this teaches only the style that the team wants to leave.",
  "Wrong: the training would work against the prompt.",
  "Correct: every example shows the wanted behavior."
 ],
 "visual": {"use": "fm-customization", "map": [null, null, "prompt", "sft"]},
 "library": ["supervised-fine-tuning"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-prepare.html"]
},
{
 "id": "q-1.3.6-04", "skill": "1.3.6", "type": "single",
 "question": "A team collects prompt-response pairs from a public forum to fine-tune an assistant. A sample shows that some responses contain insults, and some contain users' email addresses. What should happen before the data is used?",
 "options": [
  "Nothing, because the fine-tuned model will learn to ignore the bad examples by itself.",
  "Each record is screened for harmful content and personal data, and failing records are removed or cleaned.",
  "The data is compressed to save storage.",
  "The records are shuffled."
 ],
 "answer": [1],
 "hint": "What is in the training data can come out of the model.",
 "explanation": "Content safety screening is part of validating training data. Each record can be checked, for example with the ApplyGuardrail API and a guardrail that has content filters and sensitive information filters. Records with harmful content or personal data are removed or cleaned before training.",
 "optionNotes": [
  "Wrong: a model learns from bad examples, too.",
  "Correct: unsafe and personal content is kept out of training.",
  "Wrong: compression does not change the content.",
  "Wrong: shuffled insults are still insults."
 ],
 "visual": {"use": "pii-tools", "map": [null, "guardrails", null, null]},
 "library": ["bedrock-guardrails", "supervised-fine-tuning"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-independent-api.html"]
},
{
 "id": "q-1.3.7-02", "skill": "1.3.7", "type": "single",
 "question": "An orders table contains rows that were loaded twice by a retry in the source system. Each order should appear once, identified by order_id. The team cleans the table with an AWS Glue DataBrew recipe. Which recipe step removes the extra rows?",
 "options": [
  "A step that fills missing values of order_id with the median of the column.",
  "A step that converts order_id to capital letters.",
  "A step that removes duplicates on the order_id column.",
  "A step that sorts the table by order_id."
 ],
 "answer": [2],
 "hint": "Rows with the same key should be reduced to one.",
 "explanation": "AWS Glue DataBrew has recipe actions for duplicates. Removing duplicates on a column keeps one row for each value of that column. Other actions delete rows that are identical in all columns, or only flag duplicates so that they can be reviewed.",
 "optionNotes": [
  "Wrong: the problem is repeated rows, not missing values.",
  "Wrong: letter case does not remove rows.",
  "Correct: one row for each order ID.",
  "Wrong: sorting puts the duplicates next to each other, but it removes nothing."
 ],
 "visual": {"use": "data-prep-tools", "map": [null, null, "databrew", null]},
 "library": ["glue-databrew", "data-cleaning"],
 "refs": ["https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.data-quality.html"]
},
{
 "id": "q-1.3.7-03", "skill": "1.3.7", "type": "single",
 "question": "A temperature sensor sends a reading every minute. About 1% of the readings are missing, in short gaps of one or two minutes. The temperature changes slowly. The rows must be kept, because other sensors' values in the same rows are valid. Which imputation is MOST suitable?",
 "options": [
  "Fill each gap with the last valid reading.",
  "Fill each gap with 0, which marks the reading as missing for the model.",
  "Remove every row that has a missing reading.",
  "Fill each gap with the mode of the whole column."
 ],
 "answer": [0],
 "hint": "The value one minute ago is a very good guess for a slow signal.",
 "explanation": "For time-ordered data that changes slowly, the last valid value is close to the true value in a short gap. AWS Glue DataBrew offers this as a fill action, next to fills with the median, the average, or the mode.",
 "optionNotes": [
  "Correct: the previous reading is a close estimate.",
  "Wrong: 0 degrees is a real and very different temperature.",
  "Wrong: this discards the valid values of the other sensors.",
  "Wrong: the most frequent value of the whole column ignores the current level."
 ],
 "visual": {"use": "cleaning-options", "map": [null, "zero", "drop", null]},
 "library": ["glue-databrew", "data-cleaning"],
 "refs": ["https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.data-quality.html"]
},
{
 "id": "q-1.3.7-04", "skill": "1.3.7", "type": "single",
 "question": "An orders table has a quantity column. A few rows contain impossible values such as 9,999, caused by a scanner fault. The other columns of these rows are valid, and the team wants to keep the rows. Which cleaning step fits?",
 "options": [
  "Removal of the quantity column from the table, because the column cannot be trusted any more.",
  "Detection of the outliers, and replacement of their values with the median.",
  "Multiplication of all quantities by 10.",
  "Replacement of every quantity with the mean, including the valid ones."
 ],
 "answer": [1],
 "hint": "Only the faulty values should change.",
 "explanation": "Outlier handling first detects extreme values, for example with a z-score or a modified z-score, and then treats only those values: it replaces them with the median or caps them at a bound. The rows and all valid values stay as they are. AWS Glue DataBrew has recipe actions for this.",
 "optionNotes": [
  "Wrong: a useful feature is lost because of a few bad values.",
  "Correct: only the impossible values are replaced.",
  "Wrong: this changes every value and fixes nothing.",
  "Wrong: this destroys the valid information in the column."
 ],
 "visual": {"use": "cleaning-options", "map": ["drop", "median-clip", null, "mean"]},
 "library": ["glue-databrew", "data-cleaning"],
 "refs": ["https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.outliers.html"]
}
]);
