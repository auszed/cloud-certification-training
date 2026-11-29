addQuestions([
{
 "id": "q-4.2.1-02", "skill": "4.2.1", "type": "single",
 "question": "A gradient-boosted tree model answers each request in about 8 ms on a CPU. In a load test, a GPU instance was slightly faster but several times more expensive for each request, and the latency target was met on every instance type. Which instance family should the team choose for the real-time endpoint?",
 "options": [
  "A GPU family, because GPUs are always the best choice for machine learning inference.",
  "A compute-optimized CPU family.",
  "A storage-optimized family with large local disks.",
  "The largest memory-optimized instance that is available."
 ],
 "answer": [1],
 "hint": "The target is met everywhere, so cost decides.",
 "explanation": "Small models such as gradient-boosted trees run fast on CPUs. A compute-optimized CPU family meets the latency target at the lowest cost for each request, and a GPU would mostly sit idle.",
 "optionNotes": [
  "Wrong: a small tree model does not use a GPU well, so the extra cost buys nothing.",
  "Correct: fast enough, at the lowest cost.",
  "Wrong: inference for this model is not limited by disk.",
  "Wrong: a small model does not need that much memory."
 ],
 "visual": {"use": "instance-families", "map": ["gpu", "cpu", null, null]},
 "library": ["inference-recommender", "sagemaker-realtime"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/inference-recommender.html"]
},
{
 "id": "q-4.2.1-03", "skill": "4.2.1", "type": "single",
 "question": "To reduce cost, a team moves a real-time endpoint from x86 CPU instances to AWS Graviton instances. The endpoint fails to start with the existing custom inference image. What is the MOST likely cause?",
 "options": [
  "Graviton instances cannot be used for inference in any Region of any AWS account.",
  "Graviton instances need a GPU driver in the image.",
  "The image was built for x86, and Graviton instances need an image that is built for arm64.",
  "The model artifact must be converted to a different file name."
 ],
 "answer": [2],
 "hint": "The processor architecture changed.",
 "explanation": "AWS Graviton processors use the Arm architecture. A container image that was built for x86 does not run on them. The image, including its compiled libraries, must be built for arm64.",
 "optionNotes": [
  "Wrong: Graviton instance types are available for SageMaker AI inference.",
  "Wrong: Graviton instances are CPU instances.",
  "Correct: the image architecture must match the processor.",
  "Wrong: a file name does not affect whether the container starts."
 ],
 "visual": {"use": "instance-families", "map": [null, "gpu", "graviton", null]},
 "library": ["sagemaker-realtime", "ecr"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/inference-recommender.html", "https://docs.aws.amazon.com/ec2/latest/instancetypes/ac.html"]
},
{
 "id": "q-4.2.1-04", "skill": "4.2.1", "type": "single",
 "question": "A team deploys a large transformer model for image and text understanding. On CPU instances a single request takes 6 seconds, and the target is under 500 ms at 50 requests per second. Which instance family should the team evaluate first?",
 "options": [
  "A burstable general-purpose family with CPU credits, sized for the average load of the day.",
  "A compute-optimized CPU family with more vCPUs.",
  "A storage-optimized family.",
  "A GPU family."
 ],
 "answer": [3],
 "hint": "The model is a large neural network.",
 "explanation": "Deep learning models, especially large transformers, run their matrix operations far faster on accelerators. A GPU family is the first candidate when CPUs miss the latency target by a wide margin. A load test then confirms the instance size.",
 "optionNotes": [
  "Wrong: burstable instances are for light, uneven CPU load.",
  "Wrong: more vCPUs do not close a twelvefold latency gap for a large neural network.",
  "Wrong: storage is not the limit.",
  "Correct: accelerators suit large deep learning models."
 ],
 "visual": {"use": "instance-families", "map": [null, "cpu", null, "gpu"]},
 "library": ["sagemaker-realtime"],
 "refs": ["https://docs.aws.amazon.com/ec2/latest/instancetypes/ac.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/inference-recommender.html"]
},
{
 "id": "q-4.2.2-01", "skill": "4.2.2", "type": "single",
 "question": "An agent on AgentCore Runtime sometimes takes 40 seconds to answer. Each turn includes model calls and several tool calls. The team wants to see, for one slow session, how much time each step took. Which tool gives this view?",
 "options": [
  "Traces with spans for each step, in AgentCore Observability.",
  "The monthly AWS bill, split by service and by usage type for the whole account.",
  "The IAM policy simulator.",
  "The Amazon ECR image scan results."
 ],
 "answer": [0],
 "hint": "One request, broken down into timed steps.",
 "explanation": "A trace follows one request through the agent. Its spans show each model call and each tool call with start time and duration. AgentCore Observability collects these traces, so the slow step of a slow session is visible at once.",
 "optionNotes": [
  "Correct: spans show the duration of each step.",
  "Wrong: a bill does not show the timing of one session.",
  "Wrong: the simulator tests permissions.",
  "Wrong: scans find vulnerabilities."
 ],
 "visual": {"use": "agentcore", "map": ["observability", null, null, null]},
 "library": ["agentcore-observability"],
 "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability.html"]
},
{
 "id": "q-4.2.2-02", "skill": "4.2.2", "type": "multi",
 "question": "A team deploys an agent, built with an open source framework, to AgentCore Runtime. Metrics appear in Amazon CloudWatch, but no traces of the agent's steps can be found. Which steps are needed to get traces? (Select TWO.)",
 "options": [
  "Enable CloudWatch Transaction Search in the account.",
  "Add the AWS Distro for OpenTelemetry (ADOT) to the agent's image.",
  "Raise the log retention period to 10 years.",
  "Give every developer administrator access.",
  "Move the agent to a larger microVM size."
 ],
 "answer": [0, 1],
 "hint": "The account must accept traces, and the agent must send them.",
 "explanation": "Traces need two things. CloudWatch Transaction Search is enabled once for the account, so that spans are stored and searchable. The agent's code is instrumented with the AWS Distro for OpenTelemetry, which captures the framework's spans and sends them.",
 "optionNotes": [
  "Correct: the account stores and indexes spans.",
  "Correct: the agent emits the spans.",
  "Wrong: retention does not create traces.",
  "Wrong: broad access is a risk and does not produce telemetry.",
  "Wrong: compute size does not affect tracing."
 ],
 "visual": {"use": "agentcore", "map": ["observability", "observability", null, null, null]},
 "library": ["agentcore-observability"],
 "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-configure.html"]
},
{
 "id": "q-4.2.2-03", "skill": "4.2.2", "type": "single",
 "question": "A SageMaker AI real-time endpoint returns HTTP 500 for some requests. The client sees only a generic error message. Where does the ML engineer find the stack trace that the inference container printed?",
 "options": [
  "In the AWS CloudTrail event history for the InvokeEndpoint operation of the last 90 days.",
  "In the endpoint's log group in Amazon CloudWatch Logs.",
  "In the model artifact in Amazon S3.",
  "In AWS Cost Explorer."
 ],
 "answer": [1],
 "hint": "Whatever the container writes to standard output and standard error is collected.",
 "explanation": "SageMaker AI sends the output of the inference container to Amazon CloudWatch Logs, in a log group for the endpoint. Stack traces and the container's own messages are there. CloudWatch metrics show how many errors occur, and the logs show why.",
 "optionNotes": [
  "Wrong: CloudTrail records API activity, not what the container printed.",
  "Correct: the container's output is in the endpoint's log group.",
  "Wrong: the artifact holds the model, not runtime output.",
  "Wrong: cost reports hold no logs."
 ],
 "visual": {"use": "endpoint-objects", "map": [null, "endpoint", "model", null]},
 "library": ["sagemaker-realtime"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/logging-cloudwatch.html"]
},
{
 "id": "q-4.2.2-04", "skill": "4.2.2", "type": "single",
 "question": "During a sale, an application that calls an FM in Amazon Bedrock receives many HTTP 429 ThrottlingException responses. What does this error mean, and what should the team do?",
 "options": [
  "The request exceeded a quota. The application should retry with exponential backoff, and the team should check its quota usage and request an increase.",
  "The model was deleted from the account. The team should create a new model with the same name.",
  "The IAM role has no permission. The team should attach an administrator policy.",
  "The prompt contains invalid JSON. The team should fix the request body."
 ],
 "answer": [0],
 "hint": "429 is about rate, not about permissions or syntax.",
 "explanation": "A 429 ThrottlingException means that the account exceeded a quota, such as requests or tokens per minute. Retries with exponential backoff and jitter handle short bursts. For lasting demand, the team checks the throttle and quota usage metrics and requests a quota increase, or spreads the load with cross-Region inference.",
 "optionNotes": [
  "Correct: back off, and raise or spread the capacity.",
  "Wrong: a missing model would give a different error.",
  "Wrong: missing permission returns an access denied error, and administrator access is never the fix.",
  "Wrong: a malformed request returns a validation error."
 ],
 "visual": {"use": "bedrock-inference-options", "map": ["ondemand", null, null, null]},
 "library": ["bedrock-cloudwatch-metrics", "cross-region-inference"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-runtime.html"]
},
{
 "id": "q-4.2.3-01", "skill": "4.2.3", "type": "single",
 "question": "A team wants a ready-made view of its Amazon Bedrock usage: invocations, input and output tokens, latency percentiles, errors, and throttles for each model. The team does not want to build the widgets itself. What should the team use?",
 "options": [
  "A spreadsheet that is filled in by hand from the monthly bill at the end of each month.",
  "An AWS Config dashboard of resource compliance.",
  "The Model Invocations dashboard of Amazon CloudWatch generative AI observability.",
  "The AWS Health Dashboard."
 ],
 "answer": [2],
 "hint": "CloudWatch has a prebuilt view for generative AI workloads.",
 "explanation": "CloudWatch generative AI observability includes a Model Invocations dashboard for Amazon Bedrock models. It shows invocation counts, token usage, latency including P90 and P99, errors, and throttles, without any widgets to build.",
 "optionNotes": [
  "Wrong: this is manual, late, and has no latency or errors.",
  "Wrong: AWS Config shows configuration compliance, not usage metrics.",
  "Correct: a prebuilt view of model usage and performance.",
  "Wrong: this shows AWS service events, not your workload's metrics."
 ],
 "visual": {"use": "bedrock-observability", "map": [null, null, "genai", null]},
 "library": ["cloudwatch-genai-observability"],
 "refs": ["https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/GenAI-observability.html"]
},
{
 "id": "q-4.2.3-02", "skill": "4.2.3", "type": "single",
 "question": "A team built a CloudWatch dashboard for its ML endpoints by clicking in the console of the development account. The same dashboard is needed in the staging and production accounts, and future changes must be reviewed like code. What should the team do?",
 "options": [
  "Define the dashboard as code, and deploy it to each account with the pipeline.",
  "Take screenshots of the dashboard, and send them to the staging and production teams every week.",
  "Rebuild the dashboard by hand in each account.",
  "Give all users access to the development account only."
 ],
 "answer": [0],
 "hint": "A dashboard has a JSON definition.",
 "explanation": "A CloudWatch dashboard is defined by a JSON body. It can be created with the PutDashboard API or as a resource in AWS CloudFormation, kept in the repository, reviewed, and deployed to every account by the pipeline.",
 "optionNotes": [
  "Correct: one reviewed definition for all accounts.",
  "Wrong: a screenshot is not a dashboard and shows another account's data.",
  "Wrong: hand-built copies drift apart.",
  "Wrong: the development account does not hold the production metrics."
 ],
 "visual": {"use": "bedrock-observability", "map": ["metrics", null, null, null]},
 "library": [],
 "refs": ["https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/create_dashboard.html"]
},
{
 "id": "q-4.2.3-03", "skill": "4.2.3", "type": "single",
 "question": "A team's dashboard shows latency and throttles for its assistant. The team also collects a thumbs-up or thumbs-down from users for each answer and wants the thumbs-down rate on the same dashboard, with an alarm. How should the team add it?",
 "options": [
  "It cannot be added, because CloudWatch shows only metrics that AWS services publish.",
  "The application publishes the rate as a custom metric with PutMetricData, and the team adds a widget and an alarm for it.",
  "The team writes the rate into the dashboard's title once a day.",
  "The team stores the feedback in the model artifact."
 ],
 "answer": [1],
 "hint": "Your own numbers can become CloudWatch metrics.",
 "explanation": "Applications can publish their own values to CloudWatch as custom metrics. A custom metric behaves like any other metric: it can be graphed in a dashboard widget and used in an alarm, next to the metrics that AWS services publish.",
 "optionNotes": [
  "Wrong: CloudWatch accepts custom metrics.",
  "Correct: a custom metric can be graphed and alarmed on.",
  "Wrong: a title is not a metric and cannot have an alarm.",
  "Wrong: a model artifact is not a metrics store."
 ],
 "visual": {"use": "bedrock-observability", "map": [null, "metrics", null, null]},
 "library": [],
 "refs": ["https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html", "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/create_dashboard.html"]
},
{
 "id": "q-4.2.3-04", "skill": "4.2.3", "type": "single",
 "question": "A company runs several agents on Amazon Bedrock AgentCore. The operations team wants a dashboard that shows sessions, tool use, and memory activity for the agents, and not only model invocations. Which view should the team use?",
 "options": [
  "The Model Invocations dashboard only, because agents are a special kind of model invocation.",
  "The AWS Billing dashboard.",
  "The Amazon S3 Storage Lens dashboard.",
  "The AgentCore view of CloudWatch generative AI observability."
 ],
 "answer": [3],
 "hint": "Agents have more moving parts than a single model call.",
 "explanation": "CloudWatch generative AI observability has a view for Amazon Bedrock AgentCore. It adds agent-level information, such as sessions, tools, and memory, to the model-level metrics. The Model Invocations dashboard covers applications that call models without agents.",
 "optionNotes": [
  "Wrong: it shows model calls but not sessions, tools, or memory.",
  "Wrong: billing shows cost, not agent behavior.",
  "Wrong: this is about object storage.",
  "Correct: the agent view adds sessions, tools, and memory."
 ],
 "visual": {"use": "bedrock-observability", "map": [null, null, null, "genai"]},
 "library": ["cloudwatch-genai-observability", "agentcore-observability"],
 "refs": ["https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/GenAI-observability.html"]
},
{
 "id": "q-4.2.4-01", "skill": "4.2.4", "type": "single",
 "question": "A multi-model endpoint serves 300 store models from two instances. Memory on both instances is almost full of loaded models. When one instance was replaced last month, many requests failed for several minutes. Which change improves reliability?",
 "options": [
  "Run one instance instead of two, and use the largest instance type that is available.",
  "Overwrite the model files in Amazon S3 more often.",
  "Keep spare memory on the instances, so that models from a failed instance can be loaded on the others.",
  "Turn off auto scaling."
 ],
 "answer": [2],
 "hint": "The models of a lost instance must fit somewhere else.",
 "explanation": "On a multi-model endpoint, instance memory is the model cache. If the instances are full, the models of a failed instance cannot be loaded on the remaining ones without evicting others. Spare memory, or one more instance, lets the endpoint absorb a failure.",
 "optionNotes": [
  "Wrong: one instance is a single point of failure.",
  "Wrong: overwriting files does not add capacity.",
  "Correct: headroom lets the remaining instances take over.",
  "Wrong: this removes the endpoint's ability to add capacity."
 ],
 "visual": {"use": "multi-model-hosting", "map": ["single", null, "mme", null]},
 "library": ["multi-model-endpoints"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoint-instance.html"]
},
{
 "id": "q-4.2.4-02", "skill": "4.2.4", "type": "single",
 "question": "An application calls an FM in Amazon Bedrock with the maximum output tokens set to 4,096, although its answers are never longer than about 500 tokens. The application reaches its tokens-per-minute quota at a lower request rate than the team expects from the tokens that are actually used. Which change helps?",
 "options": [
  "Raise the maximum output tokens to 8,192, so that the quota is calculated on larger answers.",
  "Lower the maximum output tokens to a value close to the real answer length.",
  "Send each request twice.",
  "Add more text to the system prompt."
 ],
 "answer": [1],
 "hint": "The quota is charged before the answer is known.",
 "explanation": "When a request starts, Amazon Bedrock counts the requested maximum output tokens against the tokens-per-minute quota. A value far above the real answer length uses up quota that is never needed. A realistic value lets more requests fit into the same quota.",
 "optionNotes": [
  "Wrong: a higher value reserves even more quota for each request.",
  "Correct: less quota is reserved for each request.",
  "Wrong: this doubles the usage.",
  "Wrong: more input tokens use more quota."
 ],
 "visual": {"use": "bedrock-inference-options", "map": [null, "ondemand", null, null]},
 "library": ["bedrock-cloudwatch-metrics"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html"]
},
{
 "id": "q-4.2.4-03", "skill": "4.2.4", "type": "multi",
 "question": "A team has six development endpoints on SageMaker AI that are used only during office hours. They run on instances 24 hours a day. The team wants to stop paying for the idle hours. Which options achieve this? (Select TWO.)",
 "options": [
  "Delete the development endpoints in the evening with a schedule, and create them again in the morning.",
  "Move the development models to Serverless Inference, where cold starts are acceptable.",
  "Buy a 3-year Savings Plan for the development endpoints.",
  "Double the instance count for higher availability.",
  "Move the endpoints to larger instances."
 ],
 "answer": [0, 1],
 "hint": "The cheapest idle hour is one with no instance.",
 "explanation": "A real-time endpoint is billed while it exists. Development endpoints can be deleted outside office hours by a schedule, or moved to Serverless Inference, which scales to zero and is billed per use. Both remove the charge for idle hours.",
 "optionNotes": [
  "Correct: no endpoint, no charge.",
  "Correct: pay per use, and nothing while idle.",
  "Wrong: a commitment pays for the idle hours instead of removing them.",
  "Wrong: this doubles the cost.",
  "Wrong: this raises the cost."
 ],
 "visual": {"use": "purchasing-options", "map": [null, "serverless", "sp", null, null]},
 "library": ["sagemaker-serverless", "eventbridge-scheduler"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints.html"]
},
{
 "id": "q-4.2.4-04", "skill": "4.2.4", "type": "single",
 "question": "A production endpoint runs 8 instances all day. CPU utilization never exceeds 15%. Finance proposes a 1-year SageMaker AI Savings Plan for all 8 instances. What should the ML engineer do FIRST?",
 "options": [
  "Buy the Savings Plan for 8 instances at once, because a commitment always lowers the bill.",
  "Buy a 3-year plan instead, for a larger discount.",
  "Add 4 more instances, to be safe.",
  "Right-size the endpoint with a load test, and commit only to the capacity that is really needed."
 ],
 "answer": [3],
 "hint": "A commitment on waste makes the waste permanent.",
 "explanation": "Cost optimization starts with removing idle capacity: the instance type and count are chosen from utilization data and a load test, for example with Inference Recommender. A Savings Plan is then sized to the steady base that remains. Committing first would lock in payment for unused capacity.",
 "optionNotes": [
  "Wrong: the company would pay for a year for capacity that it does not use.",
  "Wrong: a longer commitment locks in even more waste.",
  "Wrong: the endpoint is already far oversized.",
  "Correct: right-size first, commit last."
 ],
 "visual": {"use": "purchasing-options", "map": ["sp", "sp", null, null]},
 "library": ["sagemaker-savings-plans", "inference-recommender"],
 "refs": ["https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/inference-recommender.html"]
},
{
 "id": "q-4.2.5-02", "skill": "4.2.5", "type": "single",
 "question": "A project has a monthly budget of 9,000 USD for SageMaker AI. Email alerts at 80% have been ignored twice, and the project overspent. The company wants new training jobs for the project to be blocked automatically when actual cost reaches 100% of the budget. What should the company configure?",
 "options": [
  "A second email alert at 90%, sent to more people in the project team and to the finance department.",
  "A Cost Explorer report that is saved every month.",
  "An AWS Budgets action that applies an IAM policy denying the creation of training jobs.",
  "A larger budget."
 ],
 "answer": [2],
 "hint": "A budget can do more than send messages.",
 "explanation": "AWS Budgets can run an action when a threshold is reached. The action can apply an IAM policy or a service control policy, for example one that denies sagemaker:CreateTrainingJob for the project's role, so that the limit is enforced and not only reported.",
 "optionNotes": [
  "Wrong: more emails can be ignored as well.",
  "Wrong: a report looks back. It blocks nothing.",
  "Correct: the budget enforces the limit.",
  "Wrong: this moves the limit instead of enforcing it."
 ],
 "visual": {"use": "purchasing-options", "map": [null, null, null, null]},
 "library": ["aws-budgets"],
 "refs": ["https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-controls.html"]
},
{
 "id": "q-4.2.5-03", "skill": "4.2.5", "type": "single",
 "question": "All SageMaker AI resources in an account carry a tag named project. In Cost Explorer, the team cannot group the SageMaker AI cost by this tag: the tag does not appear in the list. What must be done?",
 "options": [
  "The resources must be deleted and created again with the tag in capital letters.",
  "The tag key must be activated as a cost allocation tag in Billing and Cost Management.",
  "The team must wait for the next calendar year.",
  "The tag must be renamed to cost."
 ],
 "answer": [1],
 "hint": "Tagging a resource and using the tag in billing are two steps.",
 "explanation": "A tag is available in cost reports only after its key is activated as a cost allocation tag. Activation can take up to a day, and only costs from after the activation are split by the tag.",
 "optionNotes": [
  "Wrong: the letters of the tag are not the problem.",
  "Correct: activation makes the tag available for cost reports.",
  "Wrong: waiting does not activate a tag.",
  "Wrong: the name of the key does not matter."
 ],
 "visual": {"use": "purchasing-options", "map": [null, null, null, null]},
 "library": ["cost-explorer"],
 "refs": ["https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/activating-tags.html", "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html"]
},
{
 "id": "q-4.2.5-04", "skill": "4.2.5", "type": "single",
 "question": "A data scientist starts a hyperparameter tuning job with 200 GPU training jobs by mistake. No budget exists for that kind of spend, and the cost is noticed three weeks later on the bill. Which service would have flagged the unusual spend within about a day, without a limit set in advance?",
 "options": [
  "AWS Cost Anomaly Detection.",
  "AWS CloudTrail Lake, with a query that an engineer runs at the end of every quarter.",
  "Amazon Macie.",
  "AWS Config."
 ],
 "answer": [0],
 "hint": "Something must learn what normal spend looks like.",
 "explanation": "AWS Cost Anomaly Detection uses machine learning to learn the usual spending pattern and alerts when spend deviates from it. It needs no predefined limit, so it catches the kind of spend that nobody planned for.",
 "optionNotes": [
  "Correct: unusual spend is detected without a preset limit.",
  "Wrong: a quarterly query is months too late.",
  "Wrong: Macie finds sensitive data in Amazon S3.",
  "Wrong: AWS Config records resource configurations, not spend."
 ],
 "visual": {"use": "purchasing-options", "map": [null, null, null, null]},
 "library": ["aws-budgets", "cost-explorer"],
 "refs": ["https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html"]
},
{
 "id": "q-4.2.6-02", "skill": "4.2.6", "type": "single",
 "question": "A company has a Compute Savings Plan that covers its Amazon EC2 and AWS Lambda usage. It adds three SageMaker AI endpoints that run all day and expects the plan to lower their cost. The bill shows the endpoints at the on-demand price. Why?",
 "options": [
  "Savings Plans apply only to usage in the first Region of an account and never to other Regions.",
  "The endpoints must run for 12 months before any discount applies.",
  "Compute Savings Plans do not cover SageMaker AI instances. A SageMaker AI Savings Plan is needed.",
  "Savings Plans apply only to training jobs, not to endpoints."
 ],
 "answer": [2],
 "hint": "There is more than one kind of Savings Plan.",
 "explanation": "SageMaker AI usage is covered by SageMaker AI Savings Plans, which apply across instance families, sizes, components such as training and inference, and Regions. A Compute Savings Plan covers EC2, Fargate, and Lambda, and does not apply to SageMaker AI instances.",
 "optionNotes": [
  "Wrong: Savings Plans are not limited to one Region like this.",
  "Wrong: a plan applies from the time it is bought.",
  "Correct: SageMaker AI needs its own type of plan.",
  "Wrong: a SageMaker AI Savings Plan covers inference as well as training."
 ],
 "visual": {"use": "purchasing-options", "map": [null, null, "sp", null]},
 "library": ["sagemaker-savings-plans"],
 "refs": ["https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html"]
},
{
 "id": "q-4.2.6-03", "skill": "4.2.6", "type": "single",
 "question": "A demand forecast is retrained every night. Buyers need the new forecast at 06:00, and a late forecast means wrong orders for the day. The job takes 3 hours and checkpoints every epoch. Which purchasing option should the team use for this job?",
 "options": [
  "Managed Spot Training, because it always gives the lowest cost for every training job.",
  "On-demand instances.",
  "A warm pool with Spot instances.",
  "A Savings Plan that is bought for one night."
 ],
 "answer": [1],
 "hint": "Spot is cheap, but it gives no guarantee about when the job finishes.",
 "explanation": "Managed Spot Training can be interrupted and can wait for capacity, so it fits jobs with flexible timing. A job with a hard deadline should run on on-demand instances. If no Spot capacity appears before the maximum wait time, the job stops and does not fall back to on-demand capacity.",
 "optionNotes": [
  "Wrong: an interruption or a wait for capacity can make the forecast late.",
  "Correct: capacity without interruption, for a job with a deadline.",
  "Wrong: warm pools cannot be combined with Managed Spot Training.",
  "Wrong: Savings Plans are commitments of one or three years."
 ],
 "visual": {"use": "purchasing-options", "map": ["spot", "ondemand", null, "sp"]},
 "library": ["managed-spot-training"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html"]
},
{
 "id": "q-4.2.6-04", "skill": "4.2.6", "type": "single",
 "question": "A research group runs GPU training jobs for about five hours per week, at irregular times. The jobs checkpoint regularly, and nothing depends on when they finish. A colleague suggests a 1-year SageMaker AI Savings Plan for one GPU instance. Which option costs LEAST?",
 "options": [
  "The 1-year Savings Plan for one GPU instance, paid for every hour of the year.",
  "On-demand instances with a warm pool that is kept all week.",
  "Managed Spot Training for the jobs.",
  "A real-time endpoint that the jobs call."
 ],
 "answer": [2],
 "hint": "Five hours a week is about 3% of the time.",
 "explanation": "A Savings Plan is a commitment for every hour, so it pays off only for steady usage. For a few interruptible hours per week, Managed Spot Training gives a large discount on exactly the hours that are used.",
 "optionNotes": [
  "Wrong: the commitment is paid for about 163 idle hours every week.",
  "Wrong: a warm pool that is kept all week bills idle instances.",
  "Correct: a discount on the few hours that are used, for jobs that tolerate interruption.",
  "Wrong: an endpoint is for inference and is billed all the time."
 ],
 "visual": {"use": "purchasing-options", "map": ["sp", "ondemand", "spot", null]},
 "library": ["managed-spot-training", "sagemaker-savings-plans"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html", "https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html"]
},
{
 "id": "q-4.2.7-02", "skill": "4.2.7", "type": "single",
 "question": "A team runs weekly quality evaluations that send thousands of requests to an FM in Amazon Bedrock with the normal runtime API. Nobody waits for the responses, and a slower response is fine. The team wants a lower price for these requests. Which service tier should the requests use?",
 "options": [
  "The Priority tier.",
  "The Standard tier, with a higher maximum number of output tokens for each request.",
  "The Flex tier.",
  "The Reserved tier."
 ],
 "answer": [2],
 "hint": "The work can wait.",
 "explanation": "Amazon Bedrock service tiers trade price against speed. The Flex tier costs less than the Standard tier and suits workloads that can tolerate longer processing times, such as evaluations. The Priority tier costs more for the fastest responses.",
 "optionNotes": [
  "Wrong: Priority costs more, for speed that nobody needs here.",
  "Wrong: more output tokens raise the cost.",
  "Correct: a lower price for work that can wait.",
  "Wrong: Reserved is dedicated capacity for steady, critical traffic."
 ],
 "visual": {"use": "service-tiers", "map": ["priority", "standard", "flex", "reserved"]},
 "library": ["bedrock-service-tiers"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html"]
},
{
 "id": "q-4.2.7-03", "skill": "4.2.7", "type": "single",
 "question": "A checkout assistant on Amazon Bedrock must answer as fast as possible during sales peaks, because slow answers cost orders. The company accepts a higher price for each request for this application only. Which service tier fits?",
 "options": [
  "The Flex tier.",
  "Batch inference with files in Amazon S3, submitted once at the start of every sale.",
  "The Standard tier with prompt caching turned off.",
  "The Priority tier."
 ],
 "answer": [3],
 "hint": "Speed matters more than price here.",
 "explanation": "The Priority tier gives requests preferential processing for faster responses, at a higher price than the Standard tier. It suits latency-critical, customer-facing traffic. The tier is chosen for each request, so other applications can stay on cheaper tiers.",
 "optionNotes": [
  "Wrong: Flex is cheaper and slower.",
  "Wrong: a batch job answers hours later.",
  "Wrong: turning off caching makes requests neither faster nor cheaper.",
  "Correct: faster responses, at a higher price."
 ],
 "visual": {"use": "service-tiers", "map": ["flex", null, "standard", "priority"]},
 "library": ["bedrock-service-tiers"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html"]
},
{
 "id": "q-4.2.7-04", "skill": "4.2.7", "type": "single",
 "question": "A team adds prompt caching to an assistant with a 6,000-token system prompt and expects lower input cost. After a week, the bill has not changed. Which metric shows whether requests really read from the cache?",
 "options": [
  "CacheReadInputTokenCount.",
  "InvocationLatency, compared with the latency of the week before caching was added.",
  "The number of prompts in Prompt Management.",
  "The instance count of the endpoint."
 ],
 "answer": [0],
 "hint": "There is a token metric for cache hits.",
 "explanation": "Amazon Bedrock reports the input tokens that were read from the cache in CacheReadInputTokenCount, and the tokens that were written in CacheWriteInputTokenCount. If the read count stays at zero, the cache is not being hit, for example because the prefix changes or the cache expires between requests.",
 "optionNotes": [
  "Correct: it counts the input tokens that were served from the cache.",
  "Wrong: latency can change for many reasons.",
  "Wrong: the number of prompts is unrelated.",
  "Wrong: on-demand Bedrock inference has no instances."
 ],
 "visual": {"use": "fm-cost-levers", "map": ["cache", null, null, null]},
 "library": ["prompt-caching", "bedrock-cloudwatch-metrics"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html"]
},
{
 "id": "q-4.2.8-01", "skill": "4.2.8", "type": "single",
 "question": "A finance partner asks how much compute the agents on AgentCore Runtime consume, to compare releases. Which metrics describe the resource consumption of an agent runtime?",
 "options": [
  "The number of IAM policies and the number of roles in the account that hosts the agents.",
  "CPU used in vCPU-hours and memory used in GB-hours.",
  "The number of objects in the artifact bucket.",
  "The number of Regions that are enabled."
 ],
 "answer": [1],
 "hint": "Compute is measured in processor time and memory time.",
 "explanation": "AgentCore Observability reports resource usage for agent runtimes: CPU used in vCPU-hours and memory used in GB-hours. Tracked for each version or normalized per 1,000 sessions, they show whether a release made the agent more expensive to run.",
 "optionNotes": [
  "Wrong: counts of policies and roles are not consumption.",
  "Correct: processor time and memory time.",
  "Wrong: object counts are storage, not agent compute.",
  "Wrong: the number of Regions is not usage."
 ],
 "visual": {"use": "agentcore", "map": [null, "observability", null, null]},
 "library": ["agentcore-observability"],
 "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-runtime-metrics.html"]
},
{
 "id": "q-4.2.8-02", "skill": "4.2.8", "type": "single",
 "question": "An agent on AgentCore Runtime spends most of each session waiting for responses from an FM and from external APIs. A team member assumes that the company pays for a reserved virtual machine for the whole length of every session. How is the runtime's compute billed?",
 "options": [
  "By a fixed fee for each agent, whatever the usage.",
  "By the largest instance type in the Region, for every hour of the month in which a session existed.",
  "By the number of words in the agent's prompt.",
  "By the resources that are actually consumed."
 ],
 "answer": [3],
 "hint": "Waiting uses very little CPU.",
 "explanation": "AgentCore Runtime charges for the resources that sessions actually consume, not for capacity that is reserved in advance. This matters for agents, which spend much of their time waiting on model and tool responses.",
 "optionNotes": [
  "Wrong: the charge depends on consumption.",
  "Wrong: no instance is reserved for the account.",
  "Wrong: prompt length drives model token cost, not runtime compute.",
  "Correct: consumption-based pricing."
 ],
 "visual": {"use": "agentcore", "map": [null, null, null, "runtime"]},
 "library": ["agentcore-runtime"],
 "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html"]
},
{
 "id": "q-4.2.8-03", "skill": "4.2.8", "type": "single",
 "question": "After a release, the monthly compute cost of an agent rises by 30%, although the number of sessions is unchanged. The team wants to detect such a change within a day in the future. What should the team monitor?",
 "options": [
  "The total number of sessions, with an alarm when the number of sessions falls.",
  "The number of commits in the repository.",
  "The vCPU-hours per 1,000 sessions, with an alarm on an increase.",
  "The size of the team."
 ],
 "answer": [2],
 "hint": "The cost for each unit of work changed, not the amount of work.",
 "explanation": "A consumption pattern is visible when resource use is normalized by workload. The vCPU-hours for each 1,000 sessions stay flat when the agent behaves the same and rise when a release makes each session heavier, for example through extra tool calls or loops.",
 "optionNotes": [
  "Wrong: sessions did not change, so this metric would stay quiet.",
  "Wrong: commits are not consumption.",
  "Correct: consumption for each unit of work reveals the drift.",
  "Wrong: this is unrelated."
 ],
 "visual": {"use": "agentcore", "map": [null, null, "observability", null]},
 "library": ["agentcore-observability"],
 "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-runtime-metrics.html"]
},
{
 "id": "q-4.2.8-04", "skill": "4.2.8", "type": "single",
 "question": "A company wants to understand the daily usage pattern of an agent: how many conversations are open at the same time in the morning, at noon, and at night. Which runtime metric shows this?",
 "options": [
  "The active session count.",
  "The number of model versions in the registry, compared with the number in the previous week.",
  "The number of S3 buckets.",
  "The CloudTrail event count."
 ],
 "answer": [0],
 "hint": "Each open conversation is a session.",
 "explanation": "AgentCore Runtime publishes the number of active sessions, together with invocations, latency, throttles, and errors. Plotted over the day, the active session count shows the concurrency pattern of the agent.",
 "optionNotes": [
  "Correct: concurrent conversations over time.",
  "Wrong: registry versions are not usage.",
  "Wrong: buckets are not usage of the agent.",
  "Wrong: API events do not equal open conversations."
 ],
 "visual": {"use": "agentcore", "map": ["observability", null, null, null]},
 "library": ["agentcore-observability"],
 "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-runtime-metrics.html"]
},
{
 "id": "q-4.2.9-02", "skill": "4.2.9", "type": "single",
 "question": "A team enables prompt caching, but the cache is never hit. The prompt begins with the current time and the user's name, followed by a 5,000-token instruction block that is the same for every request. How should the team change the prompt?",
 "options": [
  "Remove the instruction block, and send only the current time and the user's name with each request.",
  "Put the static instruction block first, then the cache point, and then the changing parts.",
  "Add a random number at the start of the prompt.",
  "Send the prompt in capital letters."
 ],
 "answer": [1],
 "hint": "The cache matches the beginning of the prompt.",
 "explanation": "Prompt caching reuses a prefix. Everything before the cache point must be identical between requests. With the time and the user's name at the start, the prefix is different every time. Static content goes first, and dynamic content after the cache point.",
 "optionNotes": [
  "Wrong: the instructions are needed, and they are the part worth caching.",
  "Correct: an identical prefix can be reused.",
  "Wrong: this makes every prefix unique.",
  "Wrong: letter case does not create a stable prefix."
 ],
 "visual": {"use": "fm-cost-levers", "map": [null, "cache", null, null]},
 "library": ["prompt-caching"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html"]
},
{
 "id": "q-4.2.9-03", "skill": "4.2.9", "type": "single",
 "question": "An internal tool sends a long, identical context with every request to an FM in Amazon Bedrock. Each user asks one question about every 30 minutes, and the model's cache has a time to live of 5 minutes. The team turned on prompt caching and sees almost no savings. Why?",
 "options": [
  "Prompt caching works only for images and never for text.",
  "The cache is shared with other AWS accounts, which use up its capacity before the tool's requests arrive.",
  "Prompt caching needs Provisioned Throughput.",
  "The cached prefix expires between requests, so most requests write the cache again and do not read it."
 ],
 "answer": [3],
 "hint": "Compare the time between requests with the lifetime of the cache.",
 "explanation": "A cached prefix is kept for a limited time and is refreshed by each hit. With 30 minutes between requests and a 5-minute time to live, the entry has expired when the next request arrives. Caching pays off when the same prefix is reused within the cache lifetime, as in a running conversation.",
 "optionNotes": [
  "Wrong: caching applies to text prompts.",
  "Wrong: a cache is not shared between accounts.",
  "Wrong: caching works with on-demand inference.",
  "Correct: the requests are too far apart for the cache to be reused."
 ],
 "visual": {"use": "fm-cost-levers", "map": [null, null, null, "cache"]},
 "library": ["prompt-caching"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html"]
},
{
 "id": "q-4.2.9-04", "skill": "4.2.9", "type": "single",
 "question": "A chat assistant sends the complete conversation history with every turn. In long conversations, the input tokens for each request grow to tens of thousands, and cost rises sharply. Answers rarely depend on details from early turns. Which change reduces the usage MOST directly?",
 "options": [
  "Send only the recent turns and a few relevant memories, instead of the full history.",
  "Raise the maximum output tokens for each request, so that every answer can also repeat the history.",
  "Switch every request to the largest model.",
  "Send each request twice, and keep the better answer."
 ],
 "answer": [0],
 "hint": "Input tokens are billed for everything that is sent, every time.",
 "explanation": "Every token in the prompt is billed on every request. Keeping only the recent turns, plus a short summary or a few retrieved memories, keeps the input size roughly constant as a conversation grows. A memory service can store the history outside the prompt.",
 "optionNotes": [
  "Correct: the prompt stops growing with the conversation.",
  "Wrong: this raises output cost and does not shrink the input.",
  "Wrong: a larger model costs more for each token.",
  "Wrong: this doubles the cost."
 ],
 "visual": {"use": "fm-cost-levers", "map": [null, null, null, null]},
 "library": ["agentcore-memory"],
 "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html"]
},
{
 "id": "q-4.2.10-01", "skill": "4.2.10", "type": "single",
 "question": "A team stores 5 million product embeddings with 1,024 dimensions. On its test questions, recall at 5 is 0.94 with 1,024 dimensions and 0.93 with 512 dimensions. Vector storage and memory are the largest cost items. What should the team do?",
 "options": [
  "Keep 1,024 dimensions, because more dimensions are always better.",
  "Use 512 dimensions, and embed the items again once.",
  "Use 4,096 dimensions, so that fewer vectors are needed for the same number of products.",
  "Store each vector twice for safety."
 ],
 "answer": [1],
 "hint": "Half the dimensions means about half the size of each vector.",
 "explanation": "An embedding model that supports several output sizes lets you trade a little accuracy for cost. Here recall drops by only 0.01, while each vector needs about half the storage and memory. The measured recall on the team's own questions justifies the smaller size.",
 "optionNotes": [
  "Wrong: the measured gain is tiny, and the cost is double.",
  "Correct: almost the same recall at about half the storage.",
  "Wrong: more dimensions make every vector larger, and the number of vectors stays the same.",
  "Wrong: this doubles the cost."
 ],
 "visual": {"use": "vector-stores", "map": [null, null, null, null]},
 "library": ["embeddings"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-titan-embed-text.html"]
},
{
 "id": "q-4.2.10-02", "skill": "4.2.10", "type": "single",
 "question": "A nightly job deletes a knowledge base's vector index and embeds all 400,000 documents again, although only about 300 documents change per day. The embedding cost is high. Which change lowers it?",
 "options": [
  "Embed all documents twice a day, to keep the index fresh.",
  "Use an embedding model with more dimensions.",
  "Run an incremental sync, so that only added and changed documents are embedded.",
  "Move the documents to a different bucket every night."
 ],
 "answer": [2],
 "hint": "Embedding is billed for every token that is embedded.",
 "explanation": "Embedding cost follows the number of tokens that are processed. A knowledge base sync is incremental: it processes only documents that were added, changed, or deleted since the last sync. A full re-embedding is needed only after a change of the embedding model or its dimensions.",
 "optionNotes": [
  "Wrong: this doubles the cost.",
  "Wrong: larger vectors raise storage cost and do not reduce embedding work.",
  "Correct: only about 300 documents are embedded each night.",
  "Wrong: moved documents look new and would all be embedded again."
 ],
 "visual": {"use": "rag-pipeline", "map": [null, null, "embed", null]},
 "library": ["kb-sync", "embeddings"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html"]
},
{
 "id": "q-4.2.10-03", "skill": "4.2.10", "type": "single",
 "question": "A company keeps 800 million embeddings of archived support cases. They are queried a few hundred times per day, and a response time of a second is acceptable. Storage cost matters most. Which vector store fits BEST?",
 "options": [
  "Amazon OpenSearch Serverless, with a high minimum capacity that is provisioned around the clock.",
  "Amazon Aurora PostgreSQL with pgvector on large instances.",
  "An in-memory store on GPU instances.",
  "Amazon S3 Vectors."
 ],
 "answer": [3],
 "hint": "Huge, quiet, and cost-sensitive.",
 "explanation": "Amazon S3 Vectors is built for large vector sets that are queried infrequently, where cost matters more than millisecond latency. An index holds up to 2 billion vectors. Stores that keep capacity provisioned suit high query rates with consistently low latency.",
 "optionNotes": [
  "Wrong: capacity that is always provisioned is paid for while the data sits idle.",
  "Wrong: large database instances run all day for a few hundred queries.",
  "Wrong: this is the most expensive option for data that is rarely used.",
  "Correct: low-cost storage for large, rarely queried vector sets."
 ],
 "visual": {"use": "vector-stores", "map": ["oss", "pg", null, "s3v"]},
 "library": ["s3-vectors"],
 "refs": ["https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html", "https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-limitations.html"]
},
{
 "id": "q-4.2.10-04", "skill": "4.2.10", "type": "single",
 "question": "A vector collection in Amazon OpenSearch Serverless scales up during a catalog import, and the month's cost is far above plan. The team wants a ceiling on what the collection can cost, and accepts slower indexing when the ceiling is reached. Which setting provides this?",
 "options": [
  "The maximum capacity in OpenSearch Compute Units (OCUs).",
  "The minimum capacity in OpenSearch Compute Units (OCUs), raised to the level of the import.",
  "The number of dimensions of the query vector.",
  "The name of the collection."
 ],
 "answer": [0],
 "hint": "Scaling needs an upper bound.",
 "explanation": "OpenSearch Serverless scales capacity in OpenSearch Compute Units. The maximum capacity setting is the ceiling for scaling, and therefore for cost. The minimum capacity is what is always provisioned, which avoids cold starts but is paid for while idle.",
 "optionNotes": [
  "Correct: the upper bound on capacity caps the spend.",
  "Wrong: a higher minimum raises the cost of every idle hour.",
  "Wrong: a query's dimensions must match the index and are not a cost limit.",
  "Wrong: a name has no effect on cost."
 ],
 "visual": {"use": "vector-stores", "map": ["oss", null, null, null]},
 "library": ["opensearch-vector"],
 "refs": ["https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-scaling.html"]
}
]);
