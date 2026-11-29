addQuestions([
{
 "id": "q-3.2.1-02", "skill": "3.2.1", "type": "single",
 "question": "A checkout assistant calls an FM in Amazon Bedrock with on-demand inference in one EU Region. During sales peaks at 09:00 and 18:00, many requests are throttled. Traffic is low for the rest of the day. Customer data must stay in the EU. Which option handles the peaks at the LOWEST cost?",
 "options": [
  "Provisioned Throughput with a 6-month commitment, sized for the peak hour.",
  "A geographic (EU) cross-Region inference profile.",
  "A global cross-Region inference profile, because it has the lowest price per token.",
  "Batch inference jobs that are submitted at 09:00 and at 18:00 every day."
 ],
 "answer": [1],
 "hint": "Bursty traffic, and a residency rule.",
 "explanation": "A geographic cross-Region inference profile routes requests to Regions within one geography, here the EU, which gives more throughput for bursts with no reserved capacity to pay for. The global profile is cheaper, but requests can leave the EU.",
 "optionNotes": [
  "Wrong: capacity sized for two peak hours is paid for all day.",
  "Correct: more throughput for bursts, and the data stays in the EU.",
  "Wrong: a global profile can route requests outside the EU.",
  "Wrong: customers at checkout wait for an answer, so batch jobs do not fit."
 ],
 "visual": {"use": "bedrock-inference-options", "map": ["pt", "cris", null, "batch"]},
 "library": ["cross-region-inference"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/geographic-cross-region-inference.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html"]
},
{
 "id": "q-3.2.1-03", "skill": "3.2.1", "type": "single",
 "question": "A company serves a fine-tuned custom model in Amazon Bedrock to an internal tool. The token volume is high and almost constant, 24 hours a day, and the company expects this for at least the next 6 months. The company wants guaranteed throughput at the lowest hourly price. Which option fits BEST?",
 "options": [
  "On-demand inference, with retries in the application for throttled requests.",
  "A cross-Region inference profile that spreads the requests over several Regions.",
  "Batch inference jobs that run every hour on the collected prompts.",
  "Provisioned Throughput with a 6-month commitment."
 ],
 "answer": [3],
 "hint": "Steady volume for a known period.",
 "explanation": "Provisioned Throughput buys a fixed throughput level in model units at an hourly price. A 1-month or 6-month commitment lowers that price. It fits steady, predictable volume, and it is the way to get dedicated capacity for a custom model.",
 "optionNotes": [
  "Wrong: on-demand has no reserved capacity, and requests can be throttled.",
  "Wrong: this adds throughput for bursts, but capacity is not reserved.",
  "Wrong: an interactive tool needs answers while users wait.",
  "Correct: reserved capacity, with the lowest hourly price for a long commitment."
 ],
 "visual": {"use": "bedrock-inference-options", "map": ["ondemand", "cris", "batch", "pt"]},
 "library": ["provisioned-throughput"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html"]
},
{
 "id": "q-3.2.1-04", "skill": "3.2.1", "type": "single",
 "question": "A team bought Amazon Bedrock Provisioned Throughput with no commitment for a two-week pilot. The pilot ended a month ago, and nobody has called the model since. The bill still shows the hourly charge. What should the team do?",
 "options": [
  "Delete the Provisioned Throughput.",
  "Nothing, because the charge stops after 30 days without requests.",
  "Lower the maximum tokens in the application.",
  "Switch the application to a cross-Region inference profile."
 ],
 "answer": [0],
 "hint": "The charge is for reserved capacity, not for requests.",
 "explanation": "Provisioned Throughput is billed for every hour that it exists, whether or not it receives requests. Without a commitment it can be deleted at any time, and the charge stops only then.",
 "optionNotes": [
  "Correct: the hourly charge ends when the Provisioned Throughput is deleted.",
  "Wrong: an idle Provisioned Throughput is billed for as long as it exists.",
  "Wrong: token settings do not change an hourly capacity charge.",
  "Wrong: the application sends no requests. The reserved capacity is the cost."
 ],
 "visual": {"use": "bedrock-inference-options", "map": ["pt", null, null, "cris"]},
 "library": ["provisioned-throughput"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html"]
},
{
 "id": "q-3.2.2-01", "skill": "3.2.2", "type": "single",
 "question": "A team creates its SageMaker AI model, endpoint configuration, and endpoint by hand in the console, once for staging and once for production. The two environments drift apart, and production sometimes has settings that were never tested. Which approach makes the two environments consistent?",
 "options": [
  "A written checklist that engineers follow for each environment.",
  "One AWS CloudFormation template with parameters, deployed by the pipeline to staging and then to production.",
  "A screenshot of the staging console pages, attached to each release ticket.",
  "Two separate templates that are edited independently for staging and production."
 ],
 "answer": [1],
 "hint": "The same definition, with only the values that differ passed in.",
 "explanation": "Infrastructure as code describes the resources in a template. One template with parameters, such as the environment name, image tag, and instance count, is deployed to staging and then to production by the pipeline, so both come from the same tested definition.",
 "optionNotes": [
  "Wrong: manual steps are how the drift started.",
  "Correct: one definition, and parameters for the differences.",
  "Wrong: a picture cannot be deployed or compared.",
  "Wrong: two templates can drift apart just as two consoles do."
 ],
 "visual": {"use": "endpoint-objects", "map": [null, null, null, null]},
 "library": ["codepipeline"],
 "refs": ["https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html"]
},
{
 "id": "q-3.2.2-02", "skill": "3.2.2", "type": "single",
 "question": "A platform team owns an AWS CloudFormation stack that creates a VPC and private subnets. An ML team's stack creates a SageMaker AI endpoint that must use those subnets. Subnet IDs must not be copied by hand between the stacks. How should the stacks share the values?",
 "options": [
  "The ML stack reads the subnet IDs from a wiki page.",
  "The ML stack creates its own VPC with the same CIDR range.",
  "The network stack exports the subnet IDs as outputs, and the ML stack imports them.",
  "Both teams merge all of their resources into one large stack that neither team owns."
 ],
 "answer": [2],
 "hint": "CloudFormation has a built-in way for one stack to use another stack's outputs.",
 "explanation": "A stack can export output values, and another stack in the same account and Region can import them with a cross-stack reference. The ML stack always gets the current subnet IDs from the network stack, with no manual copying.",
 "optionNotes": [
  "Wrong: this is manual copying, with stale values waiting to happen.",
  "Wrong: a second VPC is not the platform team's network and can conflict with it.",
  "Correct: exported outputs and imports connect the stacks.",
  "Wrong: one shared stack removes the separation of ownership."
 ],
 "visual": {"use": "endpoint-objects", "map": [null, null, null, null]},
 "library": [],
 "refs": ["https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html"]
},
{
 "id": "q-3.2.2-03", "skill": "3.2.2", "type": "single",
 "question": "A risk team approves model versions in SageMaker Model Registry. After each approval, an engineer starts the deployment pipeline by hand, sometimes days later. The company wants the deployment to start automatically when a version is approved. Which solution should the company use?",
 "options": [
  "A weekly schedule that deploys the latest version.",
  "An Amazon EventBridge rule that matches the model package state change to Approved and starts the pipeline.",
  "An Amazon CloudWatch dashboard that shows approved versions.",
  "An email to the engineer for every approval."
 ],
 "answer": [1],
 "hint": "The approval itself is an event.",
 "explanation": "SageMaker AI sends an event to Amazon EventBridge when the state of a model package changes. A rule that matches the Approved status for the model package group can start the deployment pipeline as its target.",
 "optionNotes": [
  "Wrong: a schedule can deploy late, or deploy a version that nobody approved.",
  "Correct: the approval event starts the deployment.",
  "Wrong: a dashboard shows information. It starts nothing.",
  "Wrong: a person is still the trigger."
 ],
 "visual": {"use": "orchestrators", "map": ["scheduler", "rule", null, null]},
 "library": ["eventbridge", "model-registry"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/automating-sagemaker-with-eventbridge.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-approve.html"]
},
{
 "id": "q-3.2.2-04", "skill": "3.2.2", "type": "single",
 "question": "A release pipeline in AWS CodePipeline must retrain a model before deployment. The training workflow is a SageMaker Pipelines pipeline that takes about two hours. The deploy stage must not begin until training has finished successfully. How should the release pipeline be built?",
 "options": [
  "A stage starts the SageMaker pipeline and waits for it to complete before the next stage runs.",
  "A stage starts the SageMaker pipeline, and the deploy stage begins at once, without waiting for it.",
  "The deploy stage begins after a fixed wait of three hours.",
  "An engineer watches the training and releases the deploy stage by hand."
 ],
 "answer": [0],
 "hint": "The stages must be connected, not only started.",
 "explanation": "Orchestration services communicate through job status. The release pipeline starts the training pipeline and waits for its result. The next stage runs only if training succeeded, and the release stops if it failed.",
 "optionNotes": [
  "Correct: the next stage depends on the result of the training pipeline.",
  "Wrong: deployment would use the old model, or a model that does not exist yet.",
  "Wrong: a fixed wait is too long on good days and too short on slow ones, and it ignores failures.",
  "Wrong: this is manual, and the goal is automation."
 ],
 "visual": {"use": "orchestrators", "map": ["pipelines", null, null, null]},
 "library": ["codepipeline", "sagemaker-pipelines"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines-overview.html", "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html"]
},
{
 "id": "q-3.2.3-01", "skill": "3.2.3", "type": "multi",
 "question": "An engineer builds a custom inference container for a SageMaker AI real-time endpoint. Which requirements must the web server in the container meet? (Select TWO.)",
 "options": [
  "It listens on port 8080.",
  "It answers health checks on /ping and inference requests on /invocations.",
  "It listens on port 22 for SSH connections.",
  "It downloads the model from Amazon S3 on every request.",
  "It writes each prediction to Amazon DynamoDB."
 ],
 "answer": [0, 1],
 "hint": "SageMaker AI calls two fixed paths on one fixed port.",
 "explanation": "A SageMaker AI hosting container runs a web server on port 8080. SageMaker AI sends health checks to /ping and inference requests to /invocations. The model artifact is extracted to /opt/ml/model before the container starts.",
 "optionNotes": [
  "Correct: the port that SageMaker AI calls.",
  "Correct: the two paths of the hosting contract.",
  "Wrong: SageMaker AI does not use SSH to reach the container.",
  "Wrong: the model is already available in /opt/ml/model.",
  "Wrong: storing predictions is not part of the container contract."
 ],
 "visual": {"use": "training-code-options", "map": ["byoc", "byoc", null, null, null]},
 "library": ["ecr"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-inference-code.html"]
},
{
 "id": "q-3.2.3-02", "skill": "3.2.3", "type": "single",
 "question": "A new SageMaker AI endpoint fails during creation. The container logs show that the server starts, then spends 12 minutes loading a very large model, and only then would answer /ping with 200. What is the cause of the failure?",
 "options": [
  "The endpoint name is too long.",
  "The container did not pass the health check within the time that SageMaker AI allows after startup.",
  "The model was trained outside SageMaker AI.",
  "The execution role has too many permissions."
 ],
 "answer": [1],
 "hint": "The container is healthy too late.",
 "explanation": "After a container starts, it must pass the /ping health check within a limited time, or endpoint creation fails. The fix is a faster startup, for example a smaller or uncompressed model artifact, or faster loading code.",
 "optionNotes": [
  "Wrong: a naming problem would be rejected at once, not after the container starts.",
  "Correct: the health check must succeed within the startup time limit.",
  "Wrong: where the model was trained does not matter for hosting.",
  "Wrong: broad permissions are a security risk, but they do not fail a health check."
 ],
 "visual": {"use": "endpoint-objects", "map": [null, "endpoint", null, null]},
 "library": ["sagemaker-realtime"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-inference-code.html"]
},
{
 "id": "q-3.2.3-03", "skill": "3.2.3", "type": "single",
 "question": "A team serves a PyTorch model with the AWS prebuilt PyTorch inference container. The inference code now needs one additional Python package. The team wants to keep AWS's maintained base image and do the LEAST work. What should the team do?",
 "options": [
  "Write a new image from an empty base, and install PyTorch and the serving stack by hand.",
  "Install the package by hand on each endpoint instance after every deployment.",
  "Extend the prebuilt image, or list the package in a requirements.txt file.",
  "Copy the package's source code into the model artifact and into every script."
 ],
 "answer": [2],
 "hint": "Start from what AWS already maintains.",
 "explanation": "A prebuilt container can be extended: a short Dockerfile starts from the AWS image and adds the package, or the package is listed in a requirements.txt file that the framework container installs. The serving stack stays the one that AWS maintains.",
 "optionNotes": [
  "Wrong: the team would have to build and patch the whole serving stack.",
  "Wrong: instances are replaced on scaling and patching, so manual installs are lost.",
  "Correct: the prebuilt image plus one package.",
  "Wrong: vendoring source code by hand is error-prone and skips dependency handling."
 ],
 "visual": {"use": "training-code-options", "map": ["byoc", null, "script", null]},
 "library": ["ecr"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/docker-containers-prebuilt.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/docker-containers.html"]
},
{
 "id": "q-3.2.3-04", "skill": "3.2.3", "type": "single",
 "question": "A pipeline pushes inference images to Amazon ECR with tags such as v41. After an incident, the team finds that a later build pushed a different image under the same tag, so the endpoint and the audit record point to different code. Which ECR setting prevents this?",
 "options": [
  "Tag immutability.",
  "A lifecycle policy that deletes old images.",
  "Cross-Region replication.",
  "A larger repository quota."
 ],
 "answer": [0],
 "hint": "A tag should never move to another image.",
 "explanation": "With tag immutability turned on, a push that reuses an existing tag is rejected. Each tag then identifies exactly one image, which keeps deployments and audits repeatable.",
 "optionNotes": [
  "Correct: an existing tag cannot be overwritten.",
  "Wrong: lifecycle policies clean up images. They do not protect tags.",
  "Wrong: replication copies images to other Regions.",
  "Wrong: quotas limit the amount, not what a tag points to."
 ],
 "visual": {"use": "endpoint-objects", "map": ["model", null, null, null]},
 "library": ["ecr"],
 "refs": ["https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html"]
},
{
 "id": "q-3.2.4-02", "skill": "3.2.4", "type": "single",
 "question": "An AWS Lambda function runs in private subnets with no NAT gateway and no internet access. It must call InvokeEndpoint on a SageMaker AI endpoint. The function's code must not change. What should the team add?",
 "options": [
  "A gateway VPC endpoint for the SageMaker AI Runtime in the route tables of the subnets.",
  "An interface VPC endpoint for the SageMaker AI Runtime, with private DNS enabled.",
  "A public IP address for the Lambda function.",
  "An internet gateway that is attached to the private subnets."
 ],
 "answer": [1],
 "hint": "The runtime API must be reachable on private IP addresses, under its normal name.",
 "explanation": "An interface VPC endpoint (AWS PrivateLink) for the SageMaker AI Runtime places private IP addresses for the API in the subnets. With private DNS, the standard runtime hostname resolves to those addresses, so the code works unchanged.",
 "optionNotes": [
  "Wrong: gateway endpoints exist only for Amazon S3 and DynamoDB.",
  "Correct: private access to the runtime API, with no code change.",
  "Wrong: a function in a VPC does not get a public IP address.",
  "Wrong: this would make the subnets public, which the design avoids."
 ],
 "visual": {"use": "vpc-endpoint-types", "map": ["gateway", "interface", null, null]},
 "library": ["vpc-interface-endpoints"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/interface-vpc-endpoint.html"]
},
{
 "id": "q-3.2.4-03", "skill": "3.2.4", "type": "single",
 "question": "A SageMaker AI endpoint is called through an interface VPC endpoint. A security review finds that a role with sagemaker:InvokeEndpoint permission can still call the endpoint from outside the VPC, over the public API. How does the team allow invocations only through the VPC endpoint?",
 "options": [
  "It adds a security group to the IAM role.",
  "It turns on encryption of the endpoint's storage volume.",
  "It adds an IAM policy condition on aws:SourceVpce that denies requests that do not come through the VPC endpoint.",
  "It renames the endpoint so that outside callers cannot guess it."
 ],
 "answer": [2],
 "hint": "The request context shows which VPC endpoint a call came through.",
 "explanation": "The aws:SourceVpce condition key identifies the VPC endpoint that a request passed through. A policy that denies InvokeEndpoint unless this key matches the team's endpoint blocks calls from anywhere else, even with valid credentials.",
 "optionNotes": [
  "Wrong: security groups attach to network interfaces, not to roles.",
  "Wrong: encryption protects data at rest. It does not restrict the network path.",
  "Correct: only requests through the named VPC endpoint are allowed.",
  "Wrong: a hidden name is not an access control."
 ],
 "visual": {"use": "vpc-endpoint-types", "map": [null, null, "interface", null]},
 "library": ["vpc-interface-endpoints"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/interface-vpc-endpoint.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/security_iam_id-based-policy-examples.html"]
},
{
 "id": "q-3.2.4-04", "skill": "3.2.4", "type": "single",
 "question": "A team attaches a SageMaker AI endpoint to its VPC so that the model container can reach a private database. The endpoint has one instance. Which VPC configuration should the team provide for the hosted model?",
 "options": [
  "One subnet, because there is only one instance.",
  "A NAT gateway instead of subnets.",
  "Only security groups, with no subnets.",
  "At least two subnets in different Availability Zones, and security groups."
 ],
 "answer": [3],
 "hint": "The requirement is the same for one instance and for many.",
 "explanation": "The VPC configuration of a hosted model lists subnets and security groups. It needs at least two subnets in different Availability Zones, even when the endpoint has one instance. The execution role also needs permissions to create network interfaces.",
 "optionNotes": [
  "Wrong: at least two subnets in different Availability Zones are needed.",
  "Wrong: a NAT gateway gives outbound internet access. It does not place the endpoint in the VPC.",
  "Wrong: security groups apply to network interfaces that live in subnets.",
  "Correct: two subnets in two Availability Zones, plus security groups."
 ],
 "visual": {"use": "vpc-endpoint-types", "map": [null, "nat", null, null]},
 "library": ["network-isolation"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/host-vpc.html"]
},
{
 "id": "q-3.2.5-01", "skill": "3.2.5", "type": "single",
 "question": "An ML engineer deploys a model to a new real-time endpoint with Boto3. Which sequence of API calls is correct?",
 "options": [
  "create_endpoint, create_endpoint_config, create_model",
  "create_endpoint_config, create_model, create_endpoint",
  "create_model, create_endpoint_config, create_endpoint",
  "create_model, create_endpoint, create_endpoint_config"
 ],
 "answer": [2],
 "hint": "Each object refers to the one that was created before it.",
 "explanation": "A SageMaker AI model names the container image, the model artifact, and the execution role. An endpoint configuration names the model and the instances. The endpoint is then created from the endpoint configuration.",
 "optionNotes": [
  "Wrong: an endpoint cannot be created before its configuration exists.",
  "Wrong: the configuration refers to a model that does not exist yet.",
  "Correct: model, then configuration, then endpoint.",
  "Wrong: the endpoint needs the configuration first."
 ],
 "visual": {"use": "endpoint-objects", "map": [null, null, "endpoint", null]},
 "library": ["sagemaker-realtime"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html"]
},
{
 "id": "q-3.2.5-02", "skill": "3.2.5", "type": "single",
 "question": "A real-time endpoint serves model version 7. A script must switch the endpoint to version 8 with no downtime and with the same endpoint name, so that clients do not change. Which calls should the script make?",
 "options": [
  "delete_endpoint, and then create_endpoint with the same name.",
  "A new model and a new endpoint configuration, and then update_endpoint.",
  "create_endpoint with a new name, and a message to all client teams to switch.",
  "A new file in the old model's S3 location, with no API call."
 ],
 "answer": [1],
 "hint": "An endpoint can be pointed at a new configuration.",
 "explanation": "update_endpoint switches an endpoint to a new endpoint configuration. SageMaker AI provisions the new capacity and shifts traffic before it removes the old capacity, so the endpoint name stays the same and stays available.",
 "optionNotes": [
  "Wrong: the endpoint does not exist between the two calls.",
  "Correct: the same endpoint, updated in place.",
  "Wrong: every client would have to change.",
  "Wrong: a running endpoint does not reload a changed artifact."
 ],
 "visual": {"use": "endpoint-objects", "map": [null, "config", "endpoint", "model"]},
 "library": ["sagemaker-realtime"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html"]
},
{
 "id": "q-3.2.5-03", "skill": "3.2.5", "type": "multi",
 "question": "A deployment script creates a SageMaker AI model from an artifact in an S3 bucket that uses SSE-KMS with a customer managed key. Endpoint creation fails with an access denied error when SageMaker AI tries to download the artifact. Which permissions does the execution role need? (Select TWO.)",
 "options": [
  "s3:GetObject on the model artifact.",
  "s3:DeleteBucket on the bucket.",
  "kms:Decrypt on the key.",
  "iam:CreateUser in the account.",
  "sagemaker:DeleteEndpoint on the endpoint."
 ],
 "answer": [0, 2],
 "hint": "The role must read the object, and the object is encrypted.",
 "explanation": "SageMaker AI assumes the execution role to download the model artifact. The role needs s3:GetObject on the object, and kms:Decrypt on the KMS key that encrypts it. The key policy must also allow the role to use the key.",
 "optionNotes": [
  "Correct: read access to the artifact.",
  "Wrong: deleting buckets has nothing to do with reading a model.",
  "Correct: the object cannot be read without decrypting it.",
  "Wrong: the role does not manage IAM users.",
  "Wrong: this is a destructive permission that the download does not need."
 ],
 "visual": {"use": "endpoint-objects", "map": ["model", null, "model", null, null]},
 "library": ["sagemaker-execution-roles", "kms"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html"]
},
{
 "id": "q-3.2.5-04", "skill": "3.2.5", "type": "single",
 "question": "An inference container applies a decision threshold of 0.35. The business changes this value from time to time. The team wants to change it at deployment time with the SDK, without building a new image or a new model artifact. Where should the threshold be set?",
 "options": [
  "In the environment variables of the SageMaker AI model.",
  "In the tag of the container image.",
  "In the name of the endpoint.",
  "In the instance type of the endpoint configuration's variant."
 ],
 "answer": [0],
 "hint": "A SageMaker AI model can pass settings to its container.",
 "explanation": "A SageMaker AI model definition can include environment variables for the container. The inference code reads the threshold from a variable, so a new value needs only a new model and endpoint configuration, not a new image.",
 "optionNotes": [
  "Correct: settings are passed to the container as environment variables.",
  "Wrong: a tag identifies an image. It passes no value to the code.",
  "Wrong: a name does not configure the container.",
  "Wrong: the instance type defines hardware."
 ],
 "visual": {"use": "endpoint-objects", "map": ["model", null, "endpoint", "config"]},
 "library": ["sagemaker-realtime"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html"]
},
{
 "id": "q-3.2.6-02", "skill": "3.2.6", "type": "single",
 "question": "A real-time endpoint serves a small tabular model. Every request is short and takes about the same time, and traffic follows a smooth daily curve. The team adds target tracking auto scaling. Which metric is the usual choice for this workload?",
 "options": [
  "DiskUtilization of the instances.",
  "The number of models in the model registry.",
  "ApproximateBacklogSizePerInstance.",
  "SageMakerVariantInvocationsPerInstance."
 ],
 "answer": [3],
 "hint": "Similar requests mean that the load per instance is proportional to the request rate.",
 "explanation": "SageMakerVariantInvocationsPerInstance is the average number of requests per minute per instance. For short, similar requests it tracks load well, and it is the predefined metric for target tracking on real-time endpoints.",
 "optionNotes": [
  "Wrong: disk usage does not follow request load.",
  "Wrong: this is not a load metric.",
  "Wrong: the backlog metric belongs to Asynchronous Inference.",
  "Correct: requests per instance, for short and similar requests."
 ],
 "visual": {"use": "scaling-metrics", "map": [null, null, "backlog", "invocations"]},
 "library": ["endpoint-auto-scaling"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-add-code-define.html"]
},
{
 "id": "q-3.2.6-03", "skill": "3.2.6", "type": "single",
 "question": "A SageMaker AI Asynchronous Inference endpoint processes uploaded videos. Requests wait in a queue, and each one takes minutes. The team wants auto scaling that adds instances when the queue grows. Which metric should the target tracking policy use?",
 "options": [
  "SageMakerVariantInvocationsPerInstance.",
  "ApproximateBacklogSizePerInstance.",
  "ModelLatency.",
  "CPUUtilization of one instance."
 ],
 "answer": [1],
 "hint": "The signal is the work that is waiting.",
 "explanation": "For Asynchronous Inference, ApproximateBacklogSizePerInstance is the number of queued requests divided by the number of instances. Target tracking on it adds instances when the queue grows and removes them when it empties.",
 "optionNotes": [
  "Wrong: this counts requests that arrive, not requests that wait in the queue.",
  "Correct: the queue length per instance.",
  "Wrong: latency per request stays the same while the queue grows.",
  "Wrong: a busy instance does not show how much work is waiting."
 ],
 "visual": {"use": "scaling-metrics", "map": ["invocations", "backlog", null, "cpu"]},
 "library": ["sagemaker-async", "endpoint-auto-scaling"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference-autoscale.html"]
},
{
 "id": "q-3.2.6-04", "skill": "3.2.6", "type": "single",
 "question": "A real-time endpoint uses target tracking on invocations per instance. During the day, the endpoint adds an instance, removes it a few minutes later, and then adds it again, many times per hour. Latency suffers during each change. Which setting should the team adjust?",
 "options": [
  "A lower minimum instance count.",
  "A shorter scale-out cooldown.",
  "A longer scale-in cooldown.",
  "A smaller instance type."
 ],
 "answer": [2],
 "hint": "The endpoint removes capacity too eagerly.",
 "explanation": "The scale-in cooldown is the time that must pass after a scale-in activity before another one can start. A longer value keeps capacity through short dips in traffic, which stops the repeated adding and removing of instances.",
 "optionNotes": [
  "Wrong: a lower minimum allows even more scale-in.",
  "Wrong: this makes scale-out react faster, but the early scale-in remains.",
  "Correct: capacity is removed less eagerly.",
  "Wrong: smaller instances change capacity per instance, not the flapping."
 ],
 "visual": {"use": "scaling-metrics", "map": [null, null, "invocations", null]},
 "library": ["endpoint-auto-scaling"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-add-code-define.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-prerequisites.html"]
},
{
 "id": "q-3.2.7-02", "skill": "3.2.7", "type": "single",
 "question": "A company ingests workshop manuals into an Amazon Bedrock knowledge base with the default parser. The manuals contain torque tables and scanned diagrams. Answers about table values are often wrong, because the tables arrive in the index as scrambled text. What should the company change?",
 "options": [
  "The number of retrieved results.",
  "The embedding model's dimensions.",
  "The name of the data source.",
  "The parsing strategy, to an FM parser or Amazon Bedrock Data Automation."
 ],
 "answer": [3],
 "hint": "The problem happens before chunking and embedding.",
 "explanation": "The default parser extracts text only. An FM parser or Amazon Bedrock Data Automation handles multimodal content such as tables and figures. The FM parser also accepts a custom parsing prompt, and it is priced per token.",
 "optionNotes": [
  "Wrong: more results return more scrambled chunks.",
  "Wrong: embeddings of scrambled text are still wrong.",
  "Wrong: a name changes nothing.",
  "Correct: a multimodal parser keeps tables and figures intact."
 ],
 "visual": {"use": "rag-pipeline", "map": ["retrieve", "embed", null, "source"]},
 "library": ["kb-parsing"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-advanced-parsing.html"]
},
{
 "id": "q-3.2.7-03", "skill": "3.2.7", "type": "single",
 "question": "A knowledge base has an S3 data source with one PDF manual per product. The application wants to filter retrieval by brand and model year. How does the team attach these attributes to each document?",
 "options": [
  "With a metadata file next to each document, named after the document with the suffix .metadata.json.",
  "With the brand and year typed into the first page of each PDF.",
  "With S3 object tags on the bucket itself.",
  "With a separate knowledge base for every brand and year."
 ],
 "answer": [0],
 "hint": "The S3 connector looks for a companion file.",
 "explanation": "For an S3 data source, metadata for a document is supplied in a file in the same location with the document's name plus .metadata.json. The attributes are stored with the chunks and can be used in metadata filters.",
 "optionNotes": [
  "Correct: a companion metadata file for each document.",
  "Wrong: text in the document is embedded, but it is not a filterable attribute.",
  "Wrong: bucket tags do not describe single documents to the knowledge base.",
  "Wrong: hundreds of knowledge bases are costly and hard to query together."
 ],
 "visual": {"use": "rag-pipeline", "map": ["source", null, null, null]},
 "library": ["bedrock-knowledge-bases"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/s3-data-source-connector.html"]
},
{
 "id": "q-3.2.7-04", "skill": "3.2.7", "type": "single",
 "question": "A team has its own logic for splitting contracts into clauses, and none of the built-in chunking strategies of Amazon Bedrock Knowledge Bases reproduces it. How should the team configure ingestion?",
 "options": [
  "Fixed-size chunking with a very small chunk size and a large overlap between chunks.",
  "No chunking, with an AWS Lambda function as a custom transformation.",
  "Semantic chunking with the default settings.",
  "Hierarchical chunking with large parent chunks."
 ],
 "answer": [1],
 "hint": "The team wants to run its own code during ingestion.",
 "explanation": "A knowledge base can call an AWS Lambda function as a custom transformation during ingestion. With the chunking strategy set to no chunking, the function applies the team's own split logic and returns the chunks.",
 "optionNotes": [
  "Wrong: small fixed chunks cut clauses at arbitrary points.",
  "Correct: the team's own logic runs in a Lambda function.",
  "Wrong: semantic chunking follows topic shifts, not the team's clause rules.",
  "Wrong: hierarchical chunking uses token limits, not clause boundaries."
 ],
 "visual": {"use": "rag-pipeline", "map": [null, "chunk", null, null]},
 "library": ["chunking"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-custom-transformation.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html"]
},
{
 "id": "q-3.2.8-01", "skill": "3.2.8", "type": "single",
 "question": "An application has its own prompt template and calls its own model. From an Amazon Bedrock knowledge base it needs only the most relevant chunks, with their source locations. Which API should the application call?",
 "options": [
  "Retrieve",
  "RetrieveAndGenerate",
  "StartIngestionJob",
  "InvokeModel"
 ],
 "answer": [0],
 "hint": "The application writes the answer itself.",
 "explanation": "Retrieve queries the knowledge base and returns the matching chunks with their metadata and locations. The application then builds its own prompt. RetrieveAndGenerate also generates the answer with a model.",
 "optionNotes": [
  "Correct: chunks only, for an application that generates the answer itself.",
  "Wrong: this also generates an answer, which the application does not want.",
  "Wrong: this syncs a data source. It does not query.",
  "Wrong: this calls a model and retrieves nothing."
 ],
 "visual": {"use": "rag-pipeline", "map": ["retrieve", "generate", "source", null]},
 "library": ["bedrock-knowledge-bases"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html"]
},
{
 "id": "q-3.2.8-02", "skill": "3.2.8", "type": "single",
 "question": "A small team wants a question-answering feature over its policy documents. Each answer must include citations to the source passages. The team wants the LEAST application code. Which API should the feature call on the Amazon Bedrock knowledge base?",
 "options": [
  "Retrieve, followed by a prompt that the team writes and a separate model call.",
  "GetKnowledgeBase, to read the knowledge base's settings.",
  "RetrieveAndGenerate.",
  "ListDataSources, to find the documents."
 ],
 "answer": [2],
 "hint": "One call can do retrieval and answer writing.",
 "explanation": "RetrieveAndGenerate queries the knowledge base, passes the retrieved chunks to a model, and returns the generated answer together with citations to the sources. No prompt assembly is needed in the application.",
 "optionNotes": [
  "Wrong: this works, but the team must write and maintain the prompt and the citation handling.",
  "Wrong: this returns configuration, not answers.",
  "Correct: one call returns the answer and its citations.",
  "Wrong: this lists data sources. It does not answer questions."
 ],
 "visual": {"use": "rag-pipeline", "map": ["retrieve", null, "generate", "source"]},
 "library": ["bedrock-knowledge-bases"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html"]
},
{
 "id": "q-3.2.8-03", "skill": "3.2.8", "type": "single",
 "question": "A team designs a retrieval pipeline with hybrid search, a metadata filter, a reranker, and an answer model. The answer model should receive 5 chunks. In which order should the steps run?",
 "options": [
  "Rerank all chunks in the index, then search, then generate.",
  "Generate the answer, then search for chunks that support it.",
  "Search for 5 chunks, generate the answer, and then rerank the sentences of the answer.",
  "Filtered hybrid search for about 30 candidates, rerank to the best 5, then generate."
 ],
 "answer": [3],
 "hint": "Wide and cheap first, then precise, then generation.",
 "explanation": "The search step applies the filter and returns a wide set of candidates. The reranker scores those candidates against the question and keeps the best few. Only these go to the answer model, which keeps input tokens low.",
 "optionNotes": [
  "Wrong: a reranker works on a small candidate set, not on a whole index.",
  "Wrong: the answer must be grounded in retrieved text, so retrieval comes first.",
  "Wrong: reranking orders chunks. With only 5 retrieved, there is nothing to choose from.",
  "Correct: wide recall, precise reordering, then generation."
 ],
 "visual": {"use": "retrieval-levers", "map": [null, null, null, "rerank"]},
 "library": ["reranking", "hybrid-search"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html"]
},
{
 "id": "q-3.2.8-04", "skill": "3.2.8", "type": "single",
 "question": "A microservice only fetches chunks from one Amazon Bedrock knowledge base and never generates answers through the knowledge base. The security team wants least privilege for the service's role. Which permission should the role have?",
 "options": [
  "bedrock:* on all resources.",
  "bedrock:Retrieve on the ARN of that knowledge base.",
  "bedrock:RetrieveAndGenerate on the ARN of that knowledge base.",
  "AmazonS3FullAccess on the document bucket."
 ],
 "answer": [1],
 "hint": "One action, on one resource.",
 "explanation": "The Retrieve action can be scoped to a specific knowledge base ARN, which is exactly what the service needs. The RetrieveAndGenerate action has no resource type and is granted on all resources, and the service does not use it.",
 "optionNotes": [
  "Wrong: this allows every Amazon Bedrock action on everything.",
  "Correct: the one action that the service uses, on the one knowledge base.",
  "Wrong: the service does not use this action, and it cannot be scoped to a knowledge base ARN.",
  "Wrong: the service queries the knowledge base. It does not read the bucket."
 ],
 "visual": {"use": "rag-pipeline", "map": [null, "retrieve", "generate", "source"]},
 "library": ["bedrock-knowledge-bases"],
 "refs": ["https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonbedrock.html"]
},
{
 "id": "q-3.2.9-02", "skill": "3.2.9", "type": "single",
 "question": "An advice agent on AgentCore Runtime must keep the turns of the current conversation, so that a rider can say \"the second one\" and the agent knows what was listed before. Which AgentCore Memory feature stores this?",
 "options": [
  "Long-term memory records that a summary strategy extracts after each session.",
  "A knowledge base with the product catalog.",
  "Short-term memory: an event for each turn, grouped by actor and session.",
  "A larger context window of the model."
 ],
 "answer": [2],
 "hint": "The scope is one session.",
 "explanation": "Short-term memory in AgentCore Memory stores the raw events of a conversation, one for each user and assistant turn, grouped by actor ID and session ID. The agent reads the recent events to keep context within the session.",
 "optionNotes": [
  "Wrong: long-term records hold extracted insights across sessions, not the exact recent turns.",
  "Wrong: a knowledge base holds shared documents, not one user's conversation.",
  "Correct: the turns of the session are stored as events.",
  "Wrong: a context window stores nothing between requests."
 ],
 "visual": {"use": "agentcore", "map": [null, null, "memory", null]},
 "library": ["agentcore-memory"],
 "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-types.html", "https://docs.aws.amazon.com/bedrock-agentcore/latest/APIReference/API_CreateEvent.html"]
},
{
 "id": "q-3.2.9-03", "skill": "3.2.9", "type": "single",
 "question": "A rider tells an agent in March that they prefer one component brand and have a budget of about 200 euros. In May, in a new session, the agent should know this without asking again. The team does not want to build its own extraction pipeline. What should the team configure in AgentCore Memory?",
 "options": [
  "A longer expiry for short-term events only.",
  "A larger topK value for retrieval.",
  "A session ID that is reused for every conversation of every rider.",
  "Long-term memory with the built-in user preference strategy."
 ],
 "answer": [3],
 "hint": "Something must extract the preference from the conversation and keep it.",
 "explanation": "Long-term memory strategies extract insights from events in the background and store them as records that persist across sessions. The built-in user preference strategy captures preferences such as brands and budgets, with no pipeline to build.",
 "optionNotes": [
  "Wrong: raw events of an old session are not what the agent retrieves as preferences.",
  "Wrong: topK returns more records, but nothing has extracted the preference yet.",
  "Wrong: this mixes all riders' conversations together.",
  "Correct: a managed strategy extracts and keeps preferences across sessions."
 ],
 "visual": {"use": "agentcore", "map": [null, null, null, "memory"]},
 "library": ["agentcore-memory"],
 "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/built-in-strategies.html", "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-strategies.html"]
},
{
 "id": "q-3.2.9-04", "skill": "3.2.9", "type": "single",
 "question": "An agent stores long-term memories for thousands of customers in AgentCore Memory. A reviewer worries that one customer's memories could be returned to another customer. How should the team organize and retrieve the memories?",
 "options": [
  "In namespaces that contain the actor ID, with the actor ID taken from the sign-in token.",
  "In one shared namespace for all customers, with the customer's name in the search query.",
  "In the system prompt, as a list of all customers.",
  "In a namespace that the customer types into the chat."
 ],
 "answer": [0],
 "hint": "Separate by user, and do not let the user choose the identity.",
 "explanation": "Long-term memory records are organized in namespaces. A namespace that includes the actor ID keeps each customer's records separate, and the agent retrieves only from the namespace of the authenticated actor, whose ID comes from the sign-in token.",
 "optionNotes": [
  "Correct: one namespace per actor, chosen by the authenticated identity.",
  "Wrong: a search query is not an isolation boundary.",
  "Wrong: this exposes everything to every request.",
  "Wrong: a user could type another customer's namespace."
 ],
 "visual": {"use": "agentcore", "map": ["memory", null, null, null]},
 "library": ["agentcore-memory", "agentcore-identity"],
 "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-terminology.html", "https://docs.aws.amazon.com/bedrock-agentcore/latest/APIReference/API_RetrieveMemoryRecords.html"]
},
{
 "id": "q-3.2.10-01", "skill": "3.2.10", "type": "single",
 "question": "A team trains a model every night on two large GPU instances. On many nights the training job cannot start, because that instance type has no free capacity. The nightly schedule is fixed for the next three months. Which SageMaker AI feature addresses this?",
 "options": [
  "Managed Spot Training.",
  "A larger training volume.",
  "SageMaker AI training plans, which reserve the GPU capacity for the scheduled times.",
  "A warm pool that is kept after each job."
 ],
 "answer": [2],
 "hint": "The team needs the capacity to be there at known times.",
 "explanation": "SageMaker AI training plans reserve accelerated compute capacity for a chosen time window. Training jobs that name the plan run on the reserved instances, so the nightly run does not depend on free capacity.",
 "optionNotes": [
  "Wrong: Spot capacity is the least certain, and jobs can be interrupted.",
  "Wrong: storage does not provide GPUs.",
  "Correct: reserved GPU capacity for planned jobs.",
  "Wrong: a warm pool keeps instances for a short time between jobs, not from one night to the next."
 ],
 "visual": {"use": "distributed-training", "map": ["spot", null, null, null]},
 "library": ["distributed-training"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/reserve-capacity-with-training-plans.html"]
},
{
 "id": "q-3.2.10-02", "skill": "3.2.10", "type": "single",
 "question": "An ML engineer looks at a training job on one instance with 8 GPUs. Amazon CloudWatch shows a GPUUtilization value of 640%. How should the engineer read this value?",
 "options": [
  "The metric is broken, because a utilization value can never exceed 100%.",
  "Each GPU is overloaded at 640%.",
  "Only 6.4 GPUs are installed.",
  "The values of the 8 GPUs are added, so the average GPU is at about 80%."
 ],
 "answer": [3],
 "hint": "The scale depends on the number of GPUs.",
 "explanation": "For training jobs, GPU utilization is reported as the sum over the GPUs of an instance. With 8 GPUs the range is 0% to 800%, so 640% means an average of about 80% per GPU.",
 "optionNotes": [
  "Wrong: the range goes up to 100% times the number of GPUs.",
  "Wrong: a single GPU cannot exceed 100%.",
  "Wrong: the value is utilization, not a GPU count.",
  "Correct: 640% divided by 8 GPUs is about 80%."
 ],
 "visual": {"use": "distributed-training", "map": [null, null, null, "dp"]},
 "library": ["distributed-training"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html"]
},
{
 "id": "q-3.2.10-03", "skill": "3.2.10", "type": "multi",
 "question": "A GPU model for video analysis runs on a SageMaker AI Asynchronous Inference endpoint. On many days no video arrives, but one GPU instance runs all the time. The team wants the endpoint to use zero instances when the queue is empty and to start an instance when a request arrives. Which settings does the team need? (Select TWO.)",
 "options": [
  "A minimum capacity of 0, with target tracking on the backlog per instance.",
  "A minimum capacity of 1, with a larger instance type.",
  "A step scaling policy on the HasBacklogWithoutCapacity metric.",
  "A scheduled action that deletes the endpoint every evening.",
  "Provisioned Concurrency on the endpoint."
 ],
 "answer": [0, 2],
 "hint": "One setting allows zero. The other wakes the endpoint up from zero.",
 "explanation": "An Asynchronous Inference endpoint can scale to zero with a minimum capacity of 0 and target tracking on ApproximateBacklogSizePerInstance. At zero instances that metric cannot trigger a scale-out, so a step scaling policy on HasBacklogWithoutCapacity starts an instance when a request arrives.",
 "optionNotes": [
  "Correct: allows the endpoint to scale in to zero instances.",
  "Wrong: one instance always runs, which is the current problem.",
  "Correct: starts the first instance when the queue has work and no capacity.",
  "Wrong: without an endpoint, requests during the night are lost.",
  "Wrong: Provisioned Concurrency belongs to Serverless Inference."
 ],
 "visual": {"use": "scaling-metrics", "map": ["backlog", null, "backlog", null, null]},
 "library": ["sagemaker-async", "endpoint-auto-scaling"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference-autoscale.html"]
},
{
 "id": "q-3.2.10-04", "skill": "3.2.10", "type": "single",
 "question": "An Asynchronous Inference endpoint runs a video model on instances with one GPU. When many requests are queued, each instance starts so many requests at once that the GPU runs out of memory and requests fail. Which setting limits this?",
 "options": [
  "MaxConcurrentInvocationsPerInstance in the async inference configuration.",
  "The scale-in cooldown of the scaling policy.",
  "The S3 output path of the endpoint.",
  "The success topic in Amazon SNS."
 ],
 "answer": [0],
 "hint": "The limit is per instance.",
 "explanation": "MaxConcurrentInvocationsPerInstance sets how many requests SageMaker AI sends to one instance at the same time. A low value, such as 1 or 2, keeps one GPU from being overloaded, and the other requests wait in the queue.",
 "optionNotes": [
  "Correct: it caps the concurrent requests on each instance.",
  "Wrong: a cooldown changes when capacity is removed, not the concurrency on an instance.",
  "Wrong: the output path only says where results are stored.",
  "Wrong: notifications do not control load."
 ],
 "visual": {"use": "scaling-metrics", "map": ["concurrency", null, null, null]},
 "library": ["sagemaker-async"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference-create-endpoint-create-endpoint-config.html"]
},
{
 "id": "q-3.2.11-02", "skill": "3.2.11", "type": "single",
 "question": "A company will run a customer-facing agent that executes code and keeps files during a conversation. The security team requires that nothing from one customer's session can be seen by another customer's session. Which property of Amazon Bedrock AgentCore Runtime meets this requirement?",
 "options": [
  "All sessions share one container, to keep it warm.",
  "Each session runs in its own dedicated microVM.",
  "Sessions are separated by a prefix in the prompt.",
  "Sessions are separated by different log groups."
 ],
 "answer": [1],
 "hint": "The isolation is at the compute level.",
 "explanation": "AgentCore Runtime runs each session in a dedicated microVM with its own compute, memory, and file system. When the session ends, the microVM is terminated, so no state leaks between sessions.",
 "optionNotes": [
  "Wrong: a shared container is exactly what could leak state between customers.",
  "Correct: one isolated microVM for each session.",
  "Wrong: a prompt prefix is not a security boundary.",
  "Wrong: log groups organize logs. They do not isolate execution."
 ],
 "visual": {"use": "agentcore", "map": [null, "runtime", null, "observability"]},
 "library": ["agentcore-runtime"],
 "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-how-it-works.html"]
},
{
 "id": "q-3.2.11-03", "skill": "3.2.11", "type": "single",
 "question": "A company has AWS Lambda functions for order lookup and a carrier's REST API with an OpenAPI specification. Several agents should use these as tools, without each agent team writing its own integration code. Which component should the company deploy?",
 "options": [
  "AgentCore Memory, with one record per API.",
  "A shared prompt that lists the API URLs.",
  "AgentCore Gateway, with Lambda and OpenAPI targets.",
  "A knowledge base that contains the API documentation."
 ],
 "answer": [2],
 "hint": "Existing functions and APIs must become tools that any agent can discover.",
 "explanation": "AgentCore Gateway turns Lambda functions and existing APIs, described with OpenAPI or Smithy, into MCP tools. Agents discover and call the tools through the gateway, which also handles inbound and outbound authentication.",
 "optionNotes": [
  "Wrong: memory stores conversation context, not tool integrations.",
  "Wrong: URLs in a prompt give the model nothing that it can call safely.",
  "Correct: one place that exposes functions and APIs as tools.",
  "Wrong: documents can be read, but they are not callable tools."
 ],
 "visual": {"use": "agentcore", "map": ["memory", null, "gateway", null]},
 "library": ["agentcore-gateway"],
 "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html"]
},
{
 "id": "q-3.2.11-04", "skill": "3.2.11", "type": "single",
 "question": "An agent on AgentCore Runtime calls a carrier's API that requires OAuth client credentials. The team does not want the client secret in the agent's code, in its prompt, or in an environment variable. Where should the credentials be kept?",
 "options": [
  "In the agent's system prompt, marked as confidential.",
  "In a public S3 object that the agent downloads.",
  "In the source repository, in a file named secrets.",
  "In the AgentCore Identity token vault, used for the gateway's outbound authentication."
 ],
 "answer": [3],
 "hint": "A managed vault fetches and refreshes the tokens.",
 "explanation": "AgentCore Identity stores credentials for outbound calls in a token vault. The gateway uses them, for example in an OAuth client credentials flow, and the service fetches and refreshes the tokens. The agent's code and prompt never contain the secret.",
 "optionNotes": [
  "Wrong: a prompt can be leaked through the model's output.",
  "Wrong: a public object exposes the secret to everyone.",
  "Wrong: secrets in a repository are visible to everyone with read access and stay in the history.",
  "Correct: the secret lives in a managed vault and is used by the gateway."
 ],
 "visual": {"use": "agentcore", "map": [null, null, null, "identity"]},
 "library": ["agentcore-identity", "agentcore-gateway"],
 "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-outbound-auth.html"]
}
]);
