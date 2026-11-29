addQuestions([
{
 "id": "q-4.1.1-02", "skill": "4.1.1", "type": "single",
 "question": "Users of an assistant on Amazon Bedrock complain about vague answers. The team's dashboard shows only request counts and latency. To investigate, the team must be able to read the actual prompts and responses of past requests. What should the team turn on?",
 "options": [
  "AWS CloudTrail management events for Amazon Bedrock in every Region of the account.",
  "Model invocation logging, with Amazon CloudWatch Logs or Amazon S3 as the destination.",
  "A CloudWatch alarm on the Invocations metric.",
  "AWS Config recording for Amazon Bedrock resources."
 ],
 "answer": [1],
 "hint": "Metrics count requests. Something else must store their content.",
 "explanation": "Model invocation logging records the input and output of model calls, with metadata such as the model ID, the caller identity, and token counts. Logs go to CloudWatch Logs, Amazon S3, or both.",
 "optionNotes": [
  "Wrong: CloudTrail records who called which API. It does not store prompts and responses.",
  "Correct: the content of each call is stored.",
  "Wrong: an alarm watches a number. It stores no content.",
  "Wrong: AWS Config records resource configurations."
 ],
 "visual": {"use": "bedrock-observability", "map": ["cloudtrail", "invlog", "metrics", null]},
 "library": ["model-invocation-logging"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html"]
},
{
 "id": "q-4.1.1-03", "skill": "4.1.1", "type": "single",
 "question": "A team enables Amazon Bedrock model invocation logging to Amazon CloudWatch Logs. Requests with long documents or images appear in the logs without their full content. The team needs the complete inputs and outputs for these requests. What should the team configure?",
 "options": [
  "A longer retention period for the log group, so that the missing content arrives later.",
  "A second log group in another Region.",
  "A CloudWatch metric filter on the log group.",
  "An Amazon S3 destination for the invocation logs."
 ],
 "answer": [3],
 "hint": "Large bodies and binary content need object storage.",
 "explanation": "CloudWatch Logs holds small log events. Large request and response bodies, and binary data such as images, are delivered to Amazon S3. With an S3 destination configured, the full content is stored there.",
 "optionNotes": [
  "Wrong: retention controls how long events are kept, not how large they can be.",
  "Wrong: another log group has the same size limit.",
  "Wrong: a metric filter counts patterns in events that already exist.",
  "Correct: S3 stores the large and binary content."
 ],
 "visual": {"use": "bedrock-observability", "map": [null, null, "metrics", "invlog"]},
 "library": ["model-invocation-logging"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html", "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_LoggingConfig.html"]
},
{
 "id": "q-4.1.1-04", "skill": "4.1.1", "type": "single",
 "question": "An assistant has been in production for months. The team wants a weekly quality score for the answers that real users received, with no reference answers available. Invocation logs with prompts and responses are stored in Amazon S3. Which approach should the team use?",
 "options": [
  "A weekly Amazon Bedrock evaluation job with a judge model, with a sample of the logged prompts and responses supplied as the responses to score.",
  "A weekly load test that sends synthetic prompts and measures the latency of the model.",
  "A weekly count of the rows in the invocation logs.",
  "A weekly review of the IAM policies of the application."
 ],
 "answer": [0],
 "hint": "The answers already exist. They only need to be scored.",
 "explanation": "An Amazon Bedrock evaluation job can score responses that you bring, instead of generating new ones. A sample from the invocation logs is supplied as the model responses, and a judge model scores metrics such as helpfulness and completeness. The scores can be published as custom metrics and tracked over time.",
 "optionNotes": [
  "Correct: real production answers are scored by a judge model.",
  "Wrong: a load test measures speed on synthetic prompts, not the quality of real answers.",
  "Wrong: a row count is a volume number.",
  "Wrong: permissions do not measure answer quality."
 ],
 "visual": {"use": "eval-methods", "map": ["judge", "ops", "ops", null]},
 "library": ["bedrock-evaluations", "model-invocation-logging"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-prompt-datasets-judge.html"]
},
{
 "id": "q-4.1.2-01", "skill": "4.1.2", "type": "single",
 "question": "A nightly AWS Glue job loads orders for model training and evaluates an AWS Glue Data Quality ruleset. One night an upstream export delivers only half of the usual rows. Every row is valid, so the static rules pass, and the model is trained on incomplete data. Which kind of check would have caught this?",
 "options": [
  "A static rule that checks that the order ID is unique.",
  "A static rule that checks that prices are between 0 and 5,000 for every single row in the batch.",
  "A dynamic rule that compares tonight's row count with the previous runs.",
  "A larger number of workers for the job."
 ],
 "answer": [2],
 "hint": "Nothing is wrong with any row. The amount is wrong compared with history.",
 "explanation": "Dynamic rules in the Data Quality Definition Language compare a statistic with earlier runs, for example a row count against the minimum of the last seven runs. Anomaly detection does the same with learned patterns. Both catch a batch that is valid row by row but unusual as a whole.",
 "optionNotes": [
  "Wrong: half a batch of unique IDs still passes.",
  "Wrong: half a batch of valid prices still passes.",
  "Correct: the row count is compared with past runs.",
  "Wrong: capacity does not check data."
 ],
 "visual": {"use": "ml-tests", "map": [null, null, "data", null]},
 "library": ["glue-data-quality"],
 "refs": ["https://docs.aws.amazon.com/glue/latest/dg/dqdl.html", "https://docs.aws.amazon.com/glue/latest/dg/data-quality-anomaly-detection.html"]
},
{
 "id": "q-4.1.2-02", "skill": "4.1.2", "type": "single",
 "question": "A data quality gate with AWS Glue Data Quality runs every night. When the evaluation fails, the data team should get an email within minutes. The team does not want to write code that polls for results. Which solution should the team use?",
 "options": [
  "An Amazon EventBridge rule that matches failed data quality results and sends them to an Amazon SNS topic.",
  "A person who opens the AWS Glue console every morning and reads the results of the last run.",
  "An AWS Lambda function that queries the results every minute.",
  "A larger quarantine bucket."
 ],
 "answer": [0],
 "hint": "Each evaluation run already produces an event.",
 "explanation": "AWS Glue Data Quality publishes an event to Amazon EventBridge for each evaluation run, with the job, ruleset, score, and outcome. A rule that matches failed results sends them to an Amazon SNS topic, which emails its subscribers. No polling code is needed.",
 "optionNotes": [
  "Correct: the failure event becomes an alert.",
  "Wrong: this is manual and hours late.",
  "Wrong: this is the polling code that the team wants to avoid.",
  "Wrong: storage does not alert anyone."
 ],
 "visual": {"use": "orchestrators", "map": ["rule", null, null, null]},
 "library": ["glue-data-quality", "eventbridge", "sns"],
 "refs": ["https://docs.aws.amazon.com/glue/latest/dg/data-quality-alerts.html"]
},
{
 "id": "q-4.1.2-03", "skill": "4.1.2", "type": "multi",
 "question": "A Step Functions workflow runs a processing job and a batch transform job every night. Last week the transform job failed because of a short capacity problem, the workflow stopped, and nobody noticed until the campaign team asked for the scores. Which changes make failures recoverable and visible? (Select TWO.)",
 "options": [
  "A Retry on the task states for transient errors.",
  "A Catch on the task states that publishes to an on-call Amazon SNS topic.",
  "A longer timeout on every state, with no other change.",
  "A second copy of the workflow that runs at the same time.",
  "A dashboard that nobody is assigned to watch."
 ],
 "answer": [0, 1],
 "hint": "First try again. If that fails, tell someone.",
 "explanation": "Task states in Step Functions can retry on errors, which handles transient problems. A catcher handles errors that remain after the retries and can send the failed state and the cause to an Amazon SNS topic, so the on-call person is alerted.",
 "optionNotes": [
  "Correct: transient failures are retried automatically.",
  "Correct: remaining failures alert a person.",
  "Wrong: a failed job fails long before any timeout.",
  "Wrong: two copies double the cost and can both fail.",
  "Wrong: an unwatched dashboard alerts nobody."
 ],
 "visual": {"use": "orchestrators", "map": ["sfn", "sfn", null, null, null]},
 "library": ["step-functions", "sns"],
 "refs": ["https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html"]
},
{
 "id": "q-4.1.2-04", "skill": "4.1.2", "type": "single",
 "question": "A nightly batch of 200,000 order rows contains about 300 rows with broken values. Today the whole batch is rejected, so training data arrives a day late. The team wants the good rows to continue and the bad rows to be kept for analysis. How should the AWS Glue Data Quality step be set up?",
 "options": [
  "It should delete the broken rows silently, and continue with the rest of the batch.",
  "It should use row-level results to write passed rows to the curated zone and failed rows to a quarantine location.",
  "It should accept all rows, and rely on the model to ignore the broken values during training.",
  "It should stop checking the columns that often fail."
 ],
 "answer": [1],
 "hint": "The result of a check can be attached to each row.",
 "explanation": "With row-level results, AWS Glue Data Quality marks each row as passed or failed and records which rules failed. The job writes passed rows onward and failed rows to a quarantine location, where the team can query them to find the cause and replay them later.",
 "optionNotes": [
  "Wrong: dropped rows leave no evidence of what went wrong.",
  "Correct: good rows arrive on time, and bad rows are kept.",
  "Wrong: broken values reach training.",
  "Wrong: removing checks hides the problem."
 ],
 "visual": {"use": "ml-tests", "map": [null, "data", null, null]},
 "library": ["glue-data-quality", "data-cleaning"],
 "refs": ["https://docs.aws.amazon.com/glue/latest/dg/data-quality-gs-studio-notebooks.html", "https://docs.aws.amazon.com/glue/latest/dg/dqdl.html"]
},
{
 "id": "q-4.1.3-02", "skill": "4.1.3", "type": "single",
 "question": "A drift detection job compares last week's values of a numeric feature, the order value, with the values in the training data. Which kind of statistic is suited to measure how far the two distributions are apart?",
 "options": [
  "The population stability index (PSI) or a Kolmogorov-Smirnov test.",
  "The number of rows in last week's data, compared with the number of rows in the training data.",
  "The model's training time.",
  "The size of the model artifact."
 ],
 "answer": [0],
 "hint": "The statistic must compare two distributions.",
 "explanation": "Data drift on a feature is measured with a distance between two distributions. The population stability index compares the shares of values in bins, and the Kolmogorov-Smirnov test compares the cumulative distributions. Both need no labels.",
 "optionNotes": [
  "Correct: both compare the baseline distribution with the current one.",
  "Wrong: the same number of rows can have very different values.",
  "Wrong: training time is unrelated to production data.",
  "Wrong: artifact size is unrelated to production data."
 ],
 "visual": {"use": "drift-signals", "map": ["data", null, null, null]},
 "library": ["drift-detection"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html"]
},
{
 "id": "q-4.1.3-03", "skill": "4.1.3", "type": "single",
 "question": "A credit model approved about 60% of applications for a year. Within one month, the share of approvals rises to 85%. Labels will not be available for 90 days. No single input feature shows strong drift. Which monitoring signal does this change belong to?",
 "options": [
  "Endpoint health.",
  "Model quality against ground truth.",
  "Prediction drift.",
  "Infrastructure cost."
 ],
 "answer": [2],
 "hint": "The distribution that moved is the model's output.",
 "explanation": "Prediction drift is a change in the distribution of the model's outputs compared with the baseline. Like data drift, it needs no labels, so it warns early. It can appear even when each input feature looks stable on its own, because combinations of features change.",
 "optionNotes": [
  "Wrong: latency and errors are unaffected.",
  "Wrong: this needs the labels, which arrive in 90 days.",
  "Correct: the output distribution has shifted.",
  "Wrong: cost is not a model signal."
 ],
 "visual": {"use": "drift-signals", "map": ["health", "quality", "prediction", null]},
 "library": ["drift-detection"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html"]
},
{
 "id": "q-4.1.3-04", "skill": "4.1.3", "type": "single",
 "question": "A support assistant was built for questions about bike parts. The team suspects that users have started to ask about topics that the knowledge base does not cover, such as e-bike insurance. There are no labels. How can the team detect this change in the incoming questions?",
 "options": [
  "By comparing the average number of words per question with last month's average number of words.",
  "By watching the endpoint's 5XX error count.",
  "By counting the documents in the knowledge base.",
  "By embedding the questions and measuring their distance to the baseline topics, published as a metric."
 ],
 "answer": [3],
 "hint": "Text has no columns to compare. Its meaning must be turned into numbers first.",
 "explanation": "For text inputs, drift is measured on embeddings. Each new question is embedded and compared with a baseline of known topics. The share of questions that are far from every baseline topic is published as a custom metric, and an alarm fires when it rises.",
 "optionNotes": [
  "Wrong: question length says little about the topic.",
  "Wrong: off-topic questions do not cause server errors.",
  "Wrong: the number of documents does not describe what users ask.",
  "Correct: embedding distance shows that the questions moved away from the known topics."
 ],
 "visual": {"use": "drift-signals", "map": [null, "health", null, "data"]},
 "library": ["embeddings", "drift-detection"],
 "refs": ["https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html"]
},
{
 "id": "q-4.1.4-02", "skill": "4.1.4", "type": "single",
 "question": "A SageMaker AI endpoint has two production variants for an A/B test. VariantA has a weight of 9, and VariantB has a weight of 1. No request names a target variant. Which share of the requests does VariantB receive?",
 "options": [
  "1%",
  "9%",
  "10%",
  "50%"
 ],
 "answer": [2],
 "hint": "A variant's share is its weight divided by the sum of all weights.",
 "explanation": "SageMaker AI distributes requests in proportion to the variant weights. VariantB gets 1 / (9 + 1) = 10% of the requests, and VariantA gets 90%.",
 "optionNotes": [
  "Wrong: the weight is not a percentage.",
  "Wrong: 9 is the weight of the other variant.",
  "Correct: 1 divided by 10.",
  "Wrong: equal shares would need equal weights."
 ],
 "visual": {"use": "deployment-tests", "map": [null, null, "ab", null]},
 "library": ["ab-testing"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html"]
},
{
 "id": "q-4.1.4-03", "skill": "4.1.4", "type": "single",
 "question": "An A/B test on a SageMaker AI endpoint sends 10% of the traffic to the new variant. After a week without problems, the team wants to raise the share to 50%. The endpoint must not be redeployed. What should the team do?",
 "options": [
  "Create a second endpoint for the new variant, and split the traffic in the application code.",
  "Call UpdateEndpointWeightsAndCapacities with new variant weights.",
  "Delete the old variant, and deploy it again later.",
  "Ask half of the client teams to pass a target variant in every request."
 ],
 "answer": [1],
 "hint": "Weights can be changed on a running endpoint.",
 "explanation": "UpdateEndpointWeightsAndCapacities changes the weights, and the instance counts, of the variants of an endpoint that is in service. No new endpoint configuration and no redeployment are needed.",
 "optionNotes": [
  "Wrong: this adds an endpoint and moves the routing into application code.",
  "Correct: the split changes without a redeployment.",
  "Wrong: this ends the comparison.",
  "Wrong: this pushes routing to the clients and is hard to control."
 ],
 "visual": {"use": "deployment-tests", "map": [null, "ab", null, null]},
 "library": ["ab-testing"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html"]
},
{
 "id": "q-4.1.4-04", "skill": "4.1.4", "type": "single",
 "question": "An A/B test compares two recommendation models by add-on conversion. Before the test, the team fixed a minimum sample of 8,000 orders for each variant. After one day, the new variant shows a higher conversion rate on 400 orders, and a manager wants to end the test and switch. What should the team do?",
 "options": [
  "Switch now, because the new variant is ahead after the first day of the test.",
  "Keep the test running until the planned sample is reached, and then test whether the difference is statistically significant.",
  "Stop the test, and keep the old model without looking at more data.",
  "Change the metric to the one that shows the largest difference."
 ],
 "answer": [1],
 "hint": "Small samples produce large differences by chance.",
 "explanation": "The sample size is fixed before a test so that a real difference can be told apart from chance. A difference on 400 orders can easily reverse. The team waits for the planned sample and then applies a significance test, for example a two-proportion z-test, to the business metric of each variant.",
 "optionNotes": [
  "Wrong: 400 orders are far too few to trust the difference.",
  "Correct: the planned sample and a significance test decide.",
  "Wrong: this throws the test away without an answer.",
  "Wrong: choosing the metric after seeing the data invites a false result."
 ],
 "visual": {"use": "deployment-tests", "map": [null, "ab", null, null]},
 "library": ["ab-testing"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/model-validation.html"]
},
{
 "id": "q-4.1.5-02", "skill": "4.1.5", "type": "single",
 "question": "After a prompt change, an agent on AgentCore Runtime sometimes calls the same tool again and again within one turn, which makes sessions slow and expensive. The team wants to be alerted automatically when this happens. What should the team do?",
 "options": [
  "Raise the maximum session length of the runtime, so that looping sessions have time to finish.",
  "Publish the number of tool calls per turn as a custom metric, and set an Amazon CloudWatch alarm on a high percentile.",
  "Add a sentence to the prompt that asks the agent to be efficient.",
  "Turn off tracing to reduce overhead."
 ],
 "answer": [1],
 "hint": "A loop is visible as an unusually high count.",
 "explanation": "Coordination problems such as tool loops are detected with a metric that counts tool calls per turn. Published as a custom metric, it can have an alarm on a high percentile, for example the p95 above a normal upper bound.",
 "optionNotes": [
  "Wrong: longer sessions let the loops run longer.",
  "Correct: a metric and an alarm detect loops automatically.",
  "Wrong: a prompt sentence neither prevents nor detects loops reliably.",
  "Wrong: less visibility makes detection harder."
 ],
 "visual": {"use": "agentcore", "map": ["runtime", "observability", null, null]},
 "library": ["agentcore-observability"],
 "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability.html", "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-telemetry.html"]
},
{
 "id": "q-4.1.5-03", "skill": "4.1.5", "type": "single",
 "question": "An agent uses six tools through AgentCore Gateway. Users report that some answers are incomplete. The team suspects that one of the tools fails more often than the others. Where should the team look first?",
 "options": [
  "In the gateway metrics for each target, such as errors and execution time.",
  "In the total number of sessions per day, compared with the number of sessions in the previous month.",
  "In the size of the agent's container image.",
  "In the list of IAM users of the account."
 ],
 "answer": [0],
 "hint": "Each tool is a target behind the gateway.",
 "explanation": "AgentCore Gateway publishes metrics for each target, such as execution time, system errors, and user errors. Comparing the targets shows which tool fails or is slow, and an alarm on the error rate of a target detects it in the future.",
 "optionNotes": [
  "Correct: per-target metrics point to the failing tool.",
  "Wrong: session counts do not show which tool fails.",
  "Wrong: image size is unrelated.",
  "Wrong: the user list is unrelated."
 ],
 "visual": {"use": "agentcore", "map": ["gateway", null, null, null]},
 "library": ["agentcore-gateway", "agentcore-observability"],
 "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-gateway-metrics.html"]
},
{
 "id": "q-4.1.5-04", "skill": "4.1.5", "type": "single",
 "question": "A team releases new versions of an agent on AgentCore Runtime several times per week. If an agent alarm fires within 15 minutes of a release, the PROD endpoint should return to the previous version automatically, and the on-call engineer should be paged. Which design does this?",
 "options": [
  "A weekly meeting in which the alarms of the past week are reviewed and rollbacks are decided.",
  "A dashboard widget that turns red when an alarm fires.",
  "An Amazon EventBridge rule on the alarm state change that starts an AWS Lambda function, which updates the endpoint to the previous version and notifies the engineer.",
  "A larger memory setting for the agent."
 ],
 "answer": [2],
 "hint": "An alarm state change is an event that can start code.",
 "explanation": "When a CloudWatch alarm changes state, an EventBridge rule can start a Lambda function. The function checks how recent the last release was, points the PROD endpoint at the previous runtime version, and pages the engineer. Rollback takes seconds, because old versions still exist.",
 "optionNotes": [
  "Wrong: a weekly review is days too late.",
  "Wrong: a red widget does nothing unless someone is looking.",
  "Correct: the alarm triggers an automatic rollback and a page.",
  "Wrong: memory does not undo a faulty release."
 ],
 "visual": {"use": "orchestrators", "map": [null, null, "rule", null]},
 "library": ["agentcore-runtime", "eventbridge"],
 "refs": ["https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-and-eventbridge.html", "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agent-runtime-versioning.html"]
},
{
 "id": "q-4.1.6-02", "skill": "4.1.6", "type": "single",
 "question": "A company chose an FM for its support assistant after an evaluation on 300 test prompts. Model versions and user questions change over time. The company wants to know every month whether the chosen model still performs as well, and to check any new model version before switching to it. What should the company do?",
 "options": [
  "Trust the original evaluation, because the model was the best when it was chosen.",
  "Compare the monthly Amazon Bedrock bill with the previous month.",
  "Wait for users to report that answers have become worse.",
  "Run the same Amazon Bedrock evaluation job on a schedule, and again for each new model version, and track the scores over time."
 ],
 "answer": [3],
 "hint": "An evaluation is a measurement that can be repeated.",
 "explanation": "Evaluation is not a one-time step. Running the same evaluation job on the same dataset on a schedule shows the trend of each score, per category. Running it for a new model version before a switch shows whether the version is at least as good.",
 "optionNotes": [
  "Wrong: models and questions change after the first evaluation.",
  "Wrong: cost does not measure quality.",
  "Wrong: users become the monitoring system.",
  "Correct: the same measurement, repeated over time and for new versions."
 ],
 "visual": {"use": "eval-methods", "map": [null, "ops", null, "judge"]},
 "library": ["bedrock-evaluations", "eventbridge-scheduler"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html"]
},
{
 "id": "q-4.1.6-03", "skill": "4.1.6", "type": "single",
 "question": "An alarm watches the average invocation latency of an FM in Amazon Bedrock. The average stays at 1.2 seconds, but some users wait more than 8 seconds and complain. Which change makes the alarm reflect what these users experience?",
 "options": [
  "An alarm on the P99 latency instead of the average.",
  "An alarm on the minimum latency of all requests in each period.",
  "An alarm on the number of invocations.",
  "A longer evaluation period for the same average."
 ],
 "answer": [0],
 "hint": "A few very slow requests hardly move an average.",
 "explanation": "An average hides the slow tail. A high percentile such as P99 is the latency that 99% of requests stay under, so it rises when a small share of users waits very long. Alarms on user experience should use P90 or P99.",
 "optionNotes": [
  "Correct: the percentile shows the slow tail.",
  "Wrong: the minimum shows the fastest request.",
  "Wrong: the request count does not measure waiting time.",
  "Wrong: a longer period smooths the average even more."
 ],
 "visual": {"use": "bedrock-observability", "map": ["metrics", null, null, null]},
 "library": ["bedrock-cloudwatch-metrics"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html"]
},
{
 "id": "q-4.1.6-04", "skill": "4.1.6", "type": "single",
 "question": "An application on Amazon Bedrock is throttled during peaks because it reaches its tokens-per-minute quota. The team wants a warning before throttling starts, so that it can request a quota increase in time. Which metric should the team alarm on?",
 "options": [
  "The number of IAM roles that call the model, compared with the number of roles last month.",
  "The estimated tokens-per-minute quota usage, at about 80% of the quota.",
  "The size of the invocation logs in Amazon S3.",
  "The number of prompts in Prompt Management."
 ],
 "answer": [1],
 "hint": "Watch how close usage is to the quota.",
 "explanation": "Amazon Bedrock publishes the estimated tokens-per-minute quota usage. An alarm at about 80% of the quota warns before requests are throttled. InvocationThrottles shows throttling only after it has started.",
 "optionNotes": [
  "Wrong: the number of roles does not show token usage.",
  "Correct: the alarm fires before the quota is reached.",
  "Wrong: log size grows slowly and is not a rate.",
  "Wrong: the number of prompts is unrelated to throughput."
 ],
 "visual": {"use": "bedrock-observability", "map": [null, "metrics", "invlog", null]},
 "library": ["bedrock-cloudwatch-metrics"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html"]
}
]);
