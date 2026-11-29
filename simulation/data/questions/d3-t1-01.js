addQuestions([
{
 "id": "q-3.1.1-01", "skill": "3.1.1", "type": "single",
 "question": "A company wants to host a vision model that needs a GPU. Callers wait for each prediction, and traffic is steady during the day. An engineer proposes SageMaker AI Serverless Inference to avoid managing instances. Which deployment target should the company choose?",
 "options": [
  "Serverless Inference with the maximum memory size, because more memory compensates for the missing GPU.",
  "A real-time endpoint on GPU instances.",
  "Serverless Inference with Provisioned Concurrency, because warm capacity includes GPU acceleration.",
  "A batch transform job that is started for each request and stopped afterwards."
 ],
 "answer": [1],
 "hint": "Check which options can run on GPUs.",
 "explanation": "Serverless Inference does not support GPUs. A model that needs a GPU and must answer while the caller waits belongs on a real-time endpoint with GPU instances.",
 "optionNotes": [
  "Wrong: serverless endpoints have no GPUs, whatever the memory size.",
  "Correct: persistent GPU instances with low latency.",
  "Wrong: Provisioned Concurrency removes cold starts. It does not add GPUs.",
  "Wrong: a batch job takes minutes to start and is not made for single requests."
 ],
 "visual": {"use": "sm-inference", "map": ["serverless", "realtime", null, "batch"]},
 "library": ["sagemaker-realtime", "sagemaker-serverless"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html"]
},
{
 "id": "q-3.1.1-02", "skill": "3.1.1", "type": "single",
 "question": "A shop's frame-size advisor is a small CPU model. It gets a few requests per hour on weekdays and none at night. Customers wait for the answer, and an occasional delay of a few seconds on the first request is acceptable. The shop wants to pay nothing while the model is idle. Which deployment option fits BEST?",
 "options": [
  "A real-time endpoint with two instances that run all day for high availability.",
  "A batch transform job that is scheduled to run once every hour.",
  "A real-time endpoint on the smallest GPU instance type that is available.",
  "Serverless Inference."
 ],
 "answer": [3],
 "hint": "Intermittent traffic, idle periods, and tolerance for cold starts.",
 "explanation": "Serverless Inference scales with requests and down to zero, so there is no charge while the endpoint is idle. The tradeoff is a cold start after idle periods, which the shop accepts.",
 "optionNotes": [
  "Wrong: the instances are billed around the clock, including the idle hours.",
  "Wrong: customers wait for an answer, so hourly batches are too slow.",
  "Wrong: a GPU costs more and is not needed for a small CPU model.",
  "Correct: pay per use, scale to zero, cold starts accepted."
 ],
 "visual": {"use": "sm-inference", "map": ["realtime", "batch", "realtime", "serverless"]},
 "library": ["sagemaker-serverless"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html"]
},
{
 "id": "q-3.1.1-03", "skill": "3.1.1", "type": "multi",
 "question": "A trade-in app lets customers upload a video of their bike, up to 600 MB. A model needs several minutes to produce a damage report. Uploads come in bursts, and on some days there are none. The app must be told when a report is ready, without polling. Which choices meet these requirements? (Select TWO.)",
 "options": [
  "A SageMaker AI Asynchronous Inference endpoint that reads each video from Amazon S3.",
  "A real-time endpoint that receives the video in the request body.",
  "Amazon SNS topics for success and error notifications in the endpoint configuration.",
  "A Serverless Inference endpoint with the maximum memory size.",
  "A client that lists the S3 output prefix every 10 seconds."
 ],
 "answer": [0, 2],
 "hint": "Large payload, long processing, and a notification at the end.",
 "explanation": "Asynchronous Inference queues requests, accepts payloads up to 1 GB from Amazon S3, and allows up to one hour of processing per request. Its configuration can name Amazon SNS topics for success and error, so the app is notified. The endpoint can also scale to zero between bursts.",
 "optionNotes": [
  "Correct: built for large payloads and long processing.",
  "Wrong: a real-time request is limited to 25 MB and 60 seconds.",
  "Correct: the app gets a message when the result is ready or the request failed.",
  "Wrong: serverless endpoints have small payload and time limits, and no GPU.",
  "Wrong: this is polling, which the requirement excludes."
 ],
 "visual": {"use": "sm-inference", "map": ["async", "realtime", "async", "serverless", null]},
 "library": ["sagemaker-async", "sns"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference-check-predictions.html"]
},
{
 "id": "q-3.1.1-04", "skill": "3.1.1", "type": "single",
 "question": "A model runs on a SageMaker AI Serverless Inference endpoint. On weekdays the traffic is light, and cold starts do not matter. Every Saturday from 09:00 to 12:00 there is a predictable rush, and during it the cold starts cause complaints. The team wants to stay serverless. What should the team do?",
 "options": [
  "Add Provisioned Concurrency for the Saturday rush.",
  "Raise MaxConcurrency to 200 for the whole week.",
  "Raise the memory size of the endpoint to 6 GB for the whole week.",
  "Move to Asynchronous Inference with a queue."
 ],
 "answer": [0],
 "hint": "Which serverless setting keeps capacity warm?",
 "explanation": "Provisioned Concurrency keeps serverless capacity initialized, so requests do not wait for a cold start. It suits predictable bursts and can be scheduled or scaled for the rush hours.",
 "optionNotes": [
  "Correct: warm capacity for a predictable burst.",
  "Wrong: this allows more concurrent requests, but new capacity still starts cold.",
  "Wrong: more memory gives more compute per request. Cold starts remain.",
  "Wrong: customers wait for the answer, so a queued response does not fit."
 ],
 "visual": {"use": "sm-inference", "map": ["serverless", null, null, "async"]},
 "library": ["sagemaker-serverless"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints-autoscale.html"]
},
{
 "id": "q-3.1.2-02", "skill": "3.1.2", "type": "single",
 "question": "An application uses three models: one in PyTorch, one in XGBoost, and one in TensorFlow. For each request, the application decides which single model to call. Each model has low traffic. The team wants one endpoint instead of three, to lower cost. Which hosting option should the team use?",
 "options": [
  "A multi-model endpoint with all three artifacts under one S3 prefix.",
  "An inference pipeline with the three containers in sequence.",
  "A multi-container endpoint with direct invocation.",
  "Three serverless endpoints behind one Amazon API Gateway API."
 ],
 "answer": [2],
 "hint": "Different frameworks, and one chosen container per request.",
 "explanation": "A multi-container endpoint hosts up to 15 different containers on one endpoint. With direct invocation, each request names the container to call. A multi-model endpoint needs models that share one serving container.",
 "optionNotes": [
  "Wrong: the models of a multi-model endpoint share one container and framework.",
  "Wrong: a pipeline runs every container in sequence for each request.",
  "Correct: different frameworks on one endpoint, one container per request.",
  "Wrong: this is still three endpoints to operate."
 ],
 "visual": {"use": "multi-model-hosting", "map": ["mme", null, "mce", "single"]},
 "library": ["multi-model-endpoints"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/multi-container-endpoints.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/multi-container-direct.html"]
},
{
 "id": "q-3.1.2-03", "skill": "3.1.2", "type": "single",
 "question": "A multi-model endpoint serves one forecasting model per store. After weekly retraining, a job overwrites store-0187.tar.gz in Amazon S3 with the new model. For hours afterwards, the endpoint still returns predictions from the old model for that store. How should the team publish new model versions?",
 "options": [
  "Restart the endpoint after every retraining run.",
  "Upload each version under a new, unique file name, and call that name in TargetModel.",
  "Overwrite the file twice, so that the cache notices the change.",
  "Increase the instance count, so that a new instance loads the new file from Amazon S3."
 ],
 "answer": [1],
 "hint": "The endpoint keeps loaded models in memory.",
 "explanation": "A multi-model endpoint loads a model from Amazon S3 on first use and then caches it. A file that may still be cached must not be overwritten. A new version gets a new unique name, and callers pass that name in TargetModel.",
 "optionNotes": [
  "Wrong: this causes downtime every week for all stores.",
  "Correct: a new name is loaded fresh, and the old one can be deleted later.",
  "Wrong: the cached copy in memory does not watch the S3 object.",
  "Wrong: old instances keep serving the cached model."
 ],
 "visual": {"use": "multi-model-hosting", "map": [null, "mme", null, null]},
 "library": ["multi-model-endpoints"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/add-models-to-endpoint.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/invoke-multi-model-endpoint.html"]
},
{
 "id": "q-3.1.2-04", "skill": "3.1.2", "type": "single",
 "question": "Every night a workflow must run a SageMaker AI processing job, wait for it, run a batch transform job, call an AWS Lambda function that writes results to a campaign table, and send an Amazon SNS message if any step fails after one retry. Which orchestrator fits BEST?",
 "options": [
  "An Amazon EventBridge rule that starts one Lambda function.",
  "A cron job on a notebook instance.",
  "A chain of S3 event notifications.",
  "AWS Step Functions."
 ],
 "answer": [3],
 "hint": "Several services in sequence, long waits, retries, and error handling.",
 "explanation": "AWS Step Functions orchestrates any AWS services in one workflow. It can start SageMaker AI jobs and wait for them to finish, retry failed steps, catch errors, and keep a visible history of every run. SageMaker Pipelines fits when every step is a SageMaker AI job.",
 "optionNotes": [
  "Wrong: one rule and one function keep no state between steps and cannot wait for long jobs.",
  "Wrong: this has no retries, no history, and depends on one instance.",
  "Wrong: events can chain steps, but retries and error handling would be scattered and hard to follow.",
  "Correct: a state machine with waits, retries, and error handling."
 ],
 "visual": {"use": "orchestrators", "map": ["rule", null, null, "sfn"]},
 "library": ["step-functions"],
 "refs": ["https://docs.aws.amazon.com/step-functions/latest/dg/connect-sagemaker.html", "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html"]
},
{
 "id": "q-3.1.3-03", "skill": "3.1.3", "type": "single",
 "question": "A marketing team needs a churn score for all 1.2 million customers every night. The scores are used the next morning, and nobody waits for a single prediction. No inference infrastructure should run during the day. Which inference strategy should the team use?",
 "options": [
  "A batch transform job that is started every night.",
  "A real-time endpoint that is called once per customer.",
  "A Serverless Inference endpoint that is called once per customer.",
  "An Asynchronous Inference endpoint with one request per customer."
 ],
 "answer": [0],
 "hint": "The whole dataset is known in advance.",
 "explanation": "Batch transform scores a whole dataset from Amazon S3 without an endpoint. The instances exist only while the job runs, so nothing is billed during the day.",
 "optionNotes": [
  "Correct: offline scoring of a full dataset, with no endpoint.",
  "Wrong: the endpoint would run all day for work that happens once a night.",
  "Wrong: 1.2 million single requests are slower and more complex than one job.",
  "Wrong: async inference is for single large requests on demand, not for a known dataset."
 ],
 "visual": {"use": "sm-inference", "map": ["batch", "realtime", "serverless", "async"]},
 "library": ["sagemaker-batch"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html"]
},
{
 "id": "q-3.1.3-04", "skill": "3.1.3", "type": "single",
 "question": "A web form asks a model for a price quote. The answer must appear in under 300 ms. Traffic is steady from morning to evening, at 20 to 40 requests per second. The team tested Serverless Inference, but cold starts after short gaps broke the latency limit. Which inference option should the team use?",
 "options": [
  "Batch transform with small input files.",
  "Asynchronous Inference with an SNS notification.",
  "A real-time endpoint with auto scaling.",
  "Serverless Inference with a larger memory size."
 ],
 "answer": [2],
 "hint": "Steady traffic and a strict latency limit.",
 "explanation": "A real-time endpoint keeps instances running, so it gives consistent low latency for steady interactive traffic. Auto scaling adjusts the number of instances to the daily pattern.",
 "optionNotes": [
  "Wrong: a batch job cannot answer a web form within 300 ms.",
  "Wrong: async inference queues requests and answers later.",
  "Correct: persistent instances with millisecond latency.",
  "Wrong: more memory does not remove cold starts."
 ],
 "visual": {"use": "sm-inference", "map": ["batch", "async", "realtime", "serverless"]},
 "library": ["sagemaker-realtime"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html"]
},
{
 "id": "q-3.1.4-01", "skill": "3.1.4", "type": "single",
 "question": "A company fine-tuned an open-weights Llama model outside AWS. It wants to serve the model to a chat feature with evening peaks and almost no traffic at night. The company does not want to manage instances, and it wants to call the model with the same API as other Amazon Bedrock models. Which deployment option fits BEST?",
 "options": [
  "A SageMaker AI real-time endpoint on GPU instances.",
  "Amazon Bedrock Custom Model Import.",
  "Amazon EC2 GPU instances in an Auto Scaling group.",
  "Amazon Bedrock Provisioned Throughput for a base model."
 ],
 "answer": [1],
 "hint": "A supported open-weights architecture, idle-heavy traffic, and no servers.",
 "explanation": "Amazon Bedrock Custom Model Import brings a model with a supported architecture into Amazon Bedrock. It is serverless: you call it with InvokeModel or Converse and the model's ARN, and you pay for active model copies, not for idle instances.",
 "optionNotes": [
  "Wrong: the instances are billed during the quiet hours, and the company must manage them.",
  "Correct: serverless hosting of an imported model behind the Bedrock APIs.",
  "Wrong: this is the most infrastructure to manage.",
  "Wrong: Provisioned Throughput for a base model does not serve the company's own weights."
 ],
 "visual": {"use": "fm-deployment", "map": ["sagemaker", "import", null, null]},
 "library": ["custom-model-import"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model.html"]
},
{
 "id": "q-3.1.4-02", "skill": "3.1.4", "type": "single",
 "question": "A research team built an FM with an architecture that Amazon Bedrock Custom Model Import does not support. Serving it needs a custom inference container, and traffic is high and steady all day. Which deployment option should the team choose?",
 "options": [
  "Amazon Bedrock Custom Model Import, with the weights renamed to a supported format.",
  "An Amazon Bedrock on-demand base model with a long system prompt.",
  "AWS Lambda functions with the weights in a layer.",
  "A SageMaker AI real-time endpoint."
 ],
 "answer": [3],
 "hint": "Which option accepts any container?",
 "explanation": "A SageMaker AI endpoint runs any container and gives full control over instances and scaling. It fits custom containers, architectures that Custom Model Import does not support, and steady high load.",
 "optionNotes": [
  "Wrong: the file format does not make an unsupported architecture supported.",
  "Wrong: a base model is a different model, not the team's own.",
  "Wrong: Lambda has no GPUs and is far too small for an FM.",
  "Correct: any container, with instance control for steady load."
 ],
 "visual": {"use": "fm-deployment", "map": ["import", "catalog", null, "sagemaker"]},
 "library": ["sagemaker-realtime", "custom-model-import"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model.html"]
},
{
 "id": "q-3.1.4-03", "skill": "3.1.4", "type": "single",
 "question": "A team needs an FM to summarize support tickets. An engineer plans to host an open-weights model on GPU instances. In an evaluation on the team's test set, a model from the Amazon Bedrock catalog meets the quality, latency, and cost targets. Which option should the team choose?",
 "options": [
  "Host the open-weights model on a SageMaker AI endpoint for full control over the stack.",
  "Use the catalog model with on-demand inference.",
  "Import the open-weights model with Custom Model Import, and compare again in six months.",
  "Fine-tune the open-weights model first, and then decide where to host it."
 ],
 "answer": [1],
 "hint": "The option with no hosting at all already meets every target.",
 "explanation": "A model from the Amazon Bedrock catalog needs no hosting, no import, and no capacity planning. It is the first option to check. Self-hosting or importing a model is justified only when no catalog model meets the requirements.",
 "optionNotes": [
  "Wrong: this adds instances to run and pay for, with no stated benefit.",
  "Correct: it meets the targets with the least to operate.",
  "Wrong: an import adds work for a model that is not needed.",
  "Wrong: fine-tuning is extra effort when a catalog model already passes."
 ],
 "visual": {"use": "fm-deployment", "map": ["sagemaker", "catalog", "import", null]},
 "library": ["custom-model-import"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model.html"]
},
{
 "id": "q-3.1.4-04", "skill": "3.1.4", "type": "single",
 "question": "A company must choose where to deploy its own fine-tuned open-weights model. The main workload is a nightly job that sends 400,000 prompts from files in Amazon S3 and collects the results. No user waits for a response. Which fact matters MOST for the choice between Amazon Bedrock Custom Model Import and SageMaker AI?",
 "options": [
  "Imported models cannot be called with the Converse API.",
  "SageMaker AI cannot host open-weights models.",
  "Imported models do not support batch inference.",
  "SageMaker AI endpoints cannot read from Amazon S3."
 ],
 "answer": [2],
 "hint": "The workload is an offline job over files.",
 "explanation": "Batch inference is not available for models that are imported with Custom Model Import. For a workload that is mostly offline batch jobs, SageMaker AI, for example with batch transform, is the fitting target.",
 "optionNotes": [
  "Wrong: imported models are called with InvokeModel or Converse.",
  "Wrong: SageMaker AI can host any model in a container.",
  "Correct: this rules out the import option for a batch workload.",
  "Wrong: batch transform and async inference both read their input from Amazon S3."
 ],
 "visual": {"use": "fm-deployment", "map": [null, null, "import", null]},
 "library": ["custom-model-import", "sagemaker-batch"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html"]
},
{
 "id": "q-3.1.5-01", "skill": "3.1.5", "type": "multi",
 "question": "A team fine-tuned an open-weights text model on its own hardware and wants to import it with Amazon Bedrock Custom Model Import. Which items must the team upload to Amazon S3 for the import job? (Select TWO.)",
 "options": [
  "The model weights in Safetensors format, with the model's config.json file.",
  "The tokenizer files of the model.",
  "A Docker image with the inference server.",
  "The complete training dataset.",
  "The shell history of the training machine."
 ],
 "answer": [0, 1],
 "hint": "The import needs the model itself, not the way it was trained or served.",
 "explanation": "A Custom Model Import job reads the model files from Amazon S3: the weights in Safetensors format, the configuration file, and the tokenizer files. Amazon Bedrock serves the model, so no container image is needed.",
 "optionNotes": [
  "Correct: the weights and the model configuration.",
  "Correct: the tokenizer that belongs to the model.",
  "Wrong: Amazon Bedrock hosts the model. You do not supply a container.",
  "Wrong: the training data is not part of the model.",
  "Wrong: this has nothing to do with the import."
 ],
 "visual": {"use": "fm-deployment", "map": ["import", "import", "sagemaker", null, null]},
 "library": ["custom-model-import"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model-job.html"]
},
{
 "id": "q-3.1.5-02", "skill": "3.1.5", "type": "single",
 "question": "An application calls a model that was imported with Amazon Bedrock Custom Model Import. After the model has not been used for a while, the first request fails with ModelNotReadyException, and later requests succeed. What should the application do?",
 "options": [
  "Run the import job again before each request.",
  "Open a support case, because the model is corrupted.",
  "Switch the call from Converse to InvokeModel.",
  "Retry the request with backoff."
 ],
 "answer": [3],
 "hint": "The model is being made ready again after idle time.",
 "explanation": "After a period without traffic, an imported model may need to be loaded again, and the first call can return ModelNotReadyException. The application should retry, for example with the AWS SDK's standard retry mode and enough attempts.",
 "optionNotes": [
  "Wrong: the model is already imported. It only needs time to become ready.",
  "Wrong: later requests succeed, so the model is intact.",
  "Wrong: both operations behave the same way while the model is loading.",
  "Correct: a retry succeeds once the model is ready."
 ],
 "visual": {"use": "fm-deployment", "map": [null, null, null, "import"]},
 "library": ["custom-model-import"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/invoke-imported-model.html"]
},
{
 "id": "q-3.1.5-03", "skill": "3.1.5", "type": "single",
 "question": "A data scientist trained an XGBoost model on a laptop. The company wants to serve it from a SageMaker AI real-time endpoint with the LEAST effort. The model uses only standard XGBoost features. What should the company do?",
 "options": [
  "Train the model again in a SageMaker AI training job, because endpoints accept only models that were trained in SageMaker AI.",
  "Package the model file as model.tar.gz, upload it to Amazon S3, and create a model with the prebuilt XGBoost container.",
  "Build a custom inference container from scratch, with its own web server.",
  "Import the model with Amazon Bedrock Custom Model Import."
 ],
 "answer": [1],
 "hint": "The prebuilt framework containers can serve a model that was trained anywhere.",
 "explanation": "A model that was trained outside AWS can be hosted on SageMaker AI as it is. The model file is packed into model.tar.gz and uploaded to Amazon S3. A SageMaker AI model then combines the artifact with a prebuilt framework container, and an endpoint serves it.",
 "optionNotes": [
  "Wrong: an endpoint only needs a model artifact and a container, wherever the model was trained.",
  "Correct: the existing model file with a prebuilt container.",
  "Wrong: a custom container is extra work when a prebuilt one supports the model.",
  "Wrong: Custom Model Import is for open-weights FMs with supported architectures."
 ],
 "visual": {"use": "training-code-options", "map": [null, "script", "byoc", null]},
 "library": ["xgboost", "sagemaker-realtime"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/docker-containers-prebuilt.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html"]
},
{
 "id": "q-3.1.5-04", "skill": "3.1.5", "type": "single",
 "question": "A finance manager asks how a model that was imported with Amazon Bedrock Custom Model Import is billed. Which statement is correct?",
 "options": [
  "By active model copies and their size in custom model units, in 5-minute windows.",
  "By input and output tokens, at the price of the closest base model.",
  "By instance hours of an endpoint that runs all the time.",
  "By a fixed monthly fee for each imported model, whether the model is used or not."
 ],
 "answer": [0],
 "hint": "The unit is neither tokens nor instances.",
 "explanation": "An imported model is billed for the model copies that are active, multiplied by the custom model units (CMUs) that each copy needs, in 5-minute windows. When the model is idle, no copies are active.",
 "optionNotes": [
  "Correct: active copies times CMUs, per 5-minute window.",
  "Wrong: imported models are not billed per token.",
  "Wrong: there is no always-on endpoint for an imported model.",
  "Wrong: the inference charge depends on active copies, not on a flat fee."
 ],
 "visual": {"use": "fm-deployment", "map": ["import", "catalog", "sagemaker", null]},
 "library": ["custom-model-import"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/import-model-calculate-cost.html"]
},
{
 "id": "q-3.1.6-02", "skill": "3.1.6", "type": "multi",
 "question": "A company builds a bike-configuration assistant from several agents on Amazon Bedrock AgentCore Runtime. A coordinator agent delegates work to a fit agent and a stock agent, which belong to different teams. The stock agent must call the inventory and pricing APIs. Which protocols fit these two kinds of communication? (Select TWO.)",
 "options": [
  "The Agent2Agent (A2A) protocol between the coordinator and the specialist agents.",
  "The Model Context Protocol (MCP) between the stock agent and its tools.",
  "Direct database connections between the agents.",
  "The Agent2Agent (A2A) protocol between the stock agent and the inventory API.",
  "Shared files in Amazon S3 that every agent polls."
 ],
 "answer": [0, 1],
 "hint": "One protocol is for agents talking to agents. The other is for agents using tools.",
 "explanation": "A2A is the protocol for communication between agents: a coordinator sends messages to specialist agents. MCP is the protocol through which an agent discovers and calls tools, such as APIs exposed by AgentCore Gateway.",
 "optionNotes": [
  "Correct: agent-to-agent communication.",
  "Correct: agent-to-tool communication.",
  "Wrong: this couples the agents to each other's storage and is not an agent protocol.",
  "Wrong: an API is a tool, not an agent.",
  "Wrong: polling files is slow and has no standard contract."
 ],
 "visual": {"use": "agentcore", "map": ["runtime", "gateway", null, null, null]},
 "library": ["agentcore-runtime", "agentcore-gateway"],
 "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-a2a.html", "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html"]
},
{
 "id": "q-3.1.6-03", "skill": "3.1.6", "type": "single",
 "question": "A coordinator agent works with specialist agents over the A2A protocol. New specialist agents are added by other teams every few weeks. How does the coordinator learn what a specialist agent can do?",
 "options": [
  "From comments in the specialist agent's source code.",
  "From the specialist agent's Amazon CloudWatch logs.",
  "From the agent card that the specialist agent serves at a well-known path.",
  "From an environment variable that is set in the coordinator agent's container."
 ],
 "answer": [2],
 "hint": "A2A defines a standard document for discovery.",
 "explanation": "In A2A, each agent publishes an agent card at a well-known path. The card describes the agent: its name, description, skills, and input and output modes. A coordinator reads the cards to decide which agent to ask.",
 "optionNotes": [
  "Wrong: other agents do not read source code.",
  "Wrong: logs record what happened. They do not describe capabilities.",
  "Correct: the agent card is the discovery document.",
  "Wrong: this would need a redeployment of the coordinator for every new agent."
 ],
 "visual": {"use": "agentcore", "map": [null, "observability", "runtime", null]},
 "library": ["agentcore-runtime"],
 "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-a2a-protocol-contract.html"]
},
{
 "id": "q-3.1.6-04", "skill": "3.1.6", "type": "single",
 "question": "An order-status agent runs on AgentCore Runtime. Customers sign in with the shop's identity provider, and each request carries a JSON Web Token (JWT). A tester finds that typing \"show order 5512 of customer 9001\" returns another customer's order. How should the team fix this?",
 "options": [
  "Add a sentence to the system prompt that forbids questions about other customers.",
  "Lower the model's temperature.",
  "Ask customers to type their customer ID twice.",
  "Take the customer ID from the validated token, and pass it to the tools in code."
 ],
 "answer": [3],
 "hint": "Identity must come from authentication, not from what the user types.",
 "explanation": "The runtime validates the inbound JWT. The customer ID must come from that token and be passed to the tools by code, so that the model cannot be talked into another identity. A prompt instruction is not an access control.",
 "optionNotes": [
  "Wrong: instructions in a prompt can be bypassed.",
  "Wrong: temperature changes wording, not authorization.",
  "Wrong: an attacker can type any ID twice.",
  "Correct: the identity comes from the authenticated token."
 ],
 "visual": {"use": "agentcore", "map": [null, null, null, "identity"]},
 "library": ["agentcore-identity", "agentcore-runtime"],
 "refs": ["https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-how-it-works.html", "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-inbound-auth.html"]
},
{
 "id": "q-3.1.7-01", "skill": "3.1.7", "type": "single",
 "question": "A company hosts two FMs on one SageMaker AI real-time endpoint with large GPU instances. Each model needs a fixed number of accelerators and its own amount of memory. The models must scale independently, and the second model should scale to zero copies when it is unused. Which feature should the company use?",
 "options": [
  "Inference components.",
  "A multi-model endpoint.",
  "An inference pipeline.",
  "Two production variants with equal weights."
 ],
 "answer": [0],
 "hint": "Each model gets its own resources and its own number of copies.",
 "explanation": "With inference components, each model on an endpoint is assigned its own CPU cores, memory, and accelerators per copy, and its own copy count. Components scale independently, and a component can scale to zero copies.",
 "optionNotes": [
  "Correct: per-model resources and independent scaling.",
  "Wrong: its models share one container and are loaded on demand, without resources reserved per model.",
  "Wrong: a pipeline runs containers in sequence for every request.",
  "Wrong: variants split traffic between fleets. They do not share instances between models."
 ],
 "visual": {"use": "multi-model-hosting", "map": [null, "mme", "mce", "single"]},
 "library": ["sagemaker-realtime"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html", "https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_InferenceComponentComputeResourceRequirements.html"]
},
{
 "id": "q-3.1.7-02", "skill": "3.1.7", "type": "single",
 "question": "A team serves an open-weights LLM on a SageMaker AI endpoint with instances that have four GPUs. Requests are handled one at a time, and throughput is low. The team wants to serve many concurrent requests efficiently and use all four GPUs for the model. Which approach should the team take?",
 "options": [
  "Add more instances of the same type, and keep the current server.",
  "Move the model to a CPU instance with more memory.",
  "Use the Large Model Inference (LMI) container with continuous batching and tensor parallelism.",
  "Send the requests through an Amazon SQS queue, one at a time."
 ],
 "answer": [2],
 "hint": "The serving software decides how requests and GPUs are used.",
 "explanation": "The Large Model Inference (LMI) container is built for serving LLMs on SageMaker AI. Continuous batching processes many requests together as they arrive, and tensor parallelism spreads the model across the GPUs of an instance.",
 "optionNotes": [
  "Wrong: each instance would still serve one request at a time, at a much higher cost.",
  "Wrong: an LLM on CPUs is far slower.",
  "Correct: batching for concurrency, and all GPUs used for the model.",
  "Wrong: a queue orders the requests. It does not raise throughput."
 ],
 "visual": {"use": "fm-deployment", "map": [null, null, "sagemaker", null]},
 "library": ["sagemaker-realtime"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/large-model-inference-container-docs.html"]
},
{
 "id": "q-3.1.7-03", "skill": "3.1.7", "type": "single",
 "question": "An ML engineer adds a model to a SageMaker AI endpoint as an inference component. Each copy of the model needs 2 GPUs and 24 GB of memory, and 3 copies are needed at peak. Where does the engineer set these values?",
 "options": [
  "In the IAM execution role of the endpoint.",
  "In the compute resource requirements and the copy count of the inference component.",
  "In environment variables of the container.",
  "In the tags of the endpoint configuration."
 ],
 "answer": [1],
 "hint": "The resources belong to the component, not to the role or the tags.",
 "explanation": "An inference component specification includes compute resource requirements for each copy, such as the number of accelerators, CPU cores, and minimum memory, and a runtime configuration with the copy count. SageMaker AI places the copies on the endpoint's instances.",
 "optionNotes": [
  "Wrong: a role grants permissions. It does not allocate hardware.",
  "Correct: resources per copy, and the number of copies.",
  "Wrong: environment variables pass settings to the server. They do not reserve GPUs.",
  "Wrong: tags are labels."
 ],
 "visual": {"use": "multi-model-hosting", "map": [null, null, null, null]},
 "library": ["sagemaker-realtime"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_InferenceComponentComputeResourceRequirements.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html"]
},
{
 "id": "q-3.1.7-04", "skill": "3.1.7", "type": "single",
 "question": "A team hosts an FM on a SageMaker AI endpoint with inference components. Every night a policy scales the component to zero copies. The monthly bill still shows GPU instance hours for the nights. What explains the charge?",
 "options": [
  "Inference components are billed per token, and this charge continues when they are idle.",
  "Amazon CloudWatch charges for the GPU metrics of the endpoint.",
  "The model artifact in Amazon S3 is billed as GPU storage.",
  "The endpoint's instances keep running and are billed while the endpoint exists."
 ],
 "answer": [3],
 "hint": "Copies and instances are two different things.",
 "explanation": "Scaling a component to zero copies frees its resources on the instances, but the instances of the endpoint stay provisioned and are billed for as long as the endpoint exists. For idle-heavy traffic, a serverless option such as Custom Model Import avoids paying for idle instances.",
 "optionNotes": [
  "Wrong: SageMaker AI endpoints are billed by instance time, not by tokens.",
  "Wrong: metric charges are small and are not instance hours.",
  "Wrong: S3 storage is billed as storage.",
  "Correct: the instances are still there, with or without copies on them."
 ],
 "visual": {"use": "fm-deployment", "map": [null, null, null, "sagemaker"]},
 "library": ["sagemaker-realtime", "custom-model-import"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/import-model-calculate-cost.html"]
},
{
 "id": "q-3.1.8-02", "skill": "3.1.8", "type": "single",
 "question": "Mechanics search workshop manuals through an Amazon Bedrock knowledge base on Amazon OpenSearch Serverless. Questions that contain an exact part number, such as \"torque for FH-M8110\", often return chunks about similar parts. Purely descriptive questions work well. Which retrieval configuration should the team change?",
 "options": [
  "Set the search type to hybrid, so that keyword matching is combined with semantic search.",
  "Increase the model's maximum output tokens.",
  "Reduce the number of retrieved results to 1.",
  "Switch the embedding model to one with fewer dimensions."
 ],
 "answer": [0],
 "hint": "Embeddings blur exact codes. Something must match the exact term.",
 "explanation": "Hybrid search combines semantic search with keyword search. Exact terms such as part numbers match on the keyword side, and descriptive questions still match by meaning. It is set with the search type override in the retrieval configuration.",
 "optionNotes": [
  "Correct: exact terms plus meaning.",
  "Wrong: output length does not change what is retrieved.",
  "Wrong: one result makes it more likely that the right chunk is missed.",
  "Wrong: fewer dimensions do not help with exact codes."
 ],
 "visual": {"use": "retrieval-levers", "map": ["hybrid", null, null, null]},
 "library": ["hybrid-search"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html", "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_KnowledgeBaseVectorSearchConfiguration.html"]
},
{
 "id": "q-3.1.8-03", "skill": "3.1.8", "type": "single",
 "question": "A knowledge base holds manuals from 40 brands. A mechanic scans a part, so the application knows the brand and the part category before the question is asked. Answers still often cite a manual from the wrong brand. Which retrieval configuration fixes this?",
 "options": [
  "A reranker model on the retrieved chunks.",
  "A higher number of retrieved results.",
  "A metadata filter on brand and part category in the retrieval request.",
  "A larger chunk size at ingestion."
 ],
 "answer": [2],
 "hint": "The application already knows which documents are allowed.",
 "explanation": "A metadata filter limits the search to chunks whose metadata matches, here the scanned brand and part category. Chunks from other brands cannot be returned, however similar their text is.",
 "optionNotes": [
  "Wrong: a reranker reorders candidates, but a wrong-brand chunk with similar text can still rank high.",
  "Wrong: more results add more chunks from the wrong brands.",
  "Correct: only chunks with the right brand and category are searched.",
  "Wrong: chunk size does not restrict the brand."
 ],
 "visual": {"use": "retrieval-levers", "map": ["rerank", null, "filter", null]},
 "library": ["bedrock-knowledge-bases"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html"]
},
{
 "id": "q-3.1.8-04", "skill": "3.1.8", "type": "single",
 "question": "A team sets the search type of its Amazon Bedrock knowledge base to hybrid, but the retrieved chunks do not change at all. The knowledge base uses a vector store that is not among the stores that support hybrid search. What happens, and what should the team do?",
 "options": [
  "Hybrid search is active, but it needs a week of traffic to learn the keywords.",
  "The knowledge base falls back to semantic search. The team should use a store that supports hybrid search, such as Amazon OpenSearch Serverless with a text field.",
  "The request fails silently. The team should raise the number of results.",
  "Hybrid search works only with a reranker. The team should add one."
 ],
 "answer": [1],
 "hint": "Hybrid search needs support from the vector store.",
 "explanation": "Hybrid search is available only on vector stores that support it and that have a filterable text field, such as Amazon OpenSearch Serverless. On other stores, the knowledge base uses semantic search. Managed knowledge bases always use hybrid search.",
 "optionNotes": [
  "Wrong: hybrid search does not learn from traffic.",
  "Correct: without store support, the search stays semantic.",
  "Wrong: more results do not add keyword matching.",
  "Wrong: hybrid search and reranking are independent features."
 ],
 "visual": {"use": "retrieval-levers", "map": [null, "hybrid", null, "rerank"]},
 "library": ["hybrid-search", "opensearch-vector"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-supported.html"]
}
]);
