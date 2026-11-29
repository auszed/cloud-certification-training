addLessons([
  {
    "id": "l-3.1-inference-options",
    "domain": 3,
    "skills": ["3.1.3", "3.2.6"],
    "title": "Choose a SageMaker AI inference option",
    "notes": [
      "Real-time inference: a persistent endpoint for low-latency, interactive traffic, including GPU models. Payloads up to 25 MB and a response within 60 seconds.",
      "Serverless Inference: no instances to manage, you pay for compute time used, and capacity scales to zero. Good for intermittent traffic that tolerates cold starts. Limits: 4 MB payload, 60 seconds, 1-6 GB of memory, no GPUs.",
      "Asynchronous Inference: requests wait in a queue. Payloads up to 1 GB and processing up to 1 hour. Results go to an S3 output path, with optional Amazon SNS success and error notifications. The endpoint can scale to zero instances when the queue is empty.",
      "Batch transform: no persistent endpoint. A job scores a whole dataset from S3, writes the results to S3, and stops.",
      "Auto scaling: real-time endpoints commonly use target tracking on `SageMakerVariantInvocationsPerInstance`. Asynchronous endpoints scale on `ApproximateBacklogSizePerInstance` (queue backlog divided by instance count)."
    ],
    "visual": "sm-inference",
    "exercises": [
      {
        "type": "sort",
        "prompt": "Sort each requirement into the inference option that fits it best.",
        "buckets": ["Real-time", "Serverless", "Asynchronous", "Batch transform"],
        "items": [
          {"text": "Fraud score for a checkout page in under 100 ms, steady traffic all day", "bucket": "Real-time"},
          {"text": "GPU model behind a chat app with constant traffic", "bucket": "Real-time"},
          {"text": "Internal tool used a few times per hour; cold starts are fine", "bucket": "Serverless"},
          {"text": "Pay only while requests run, with no instances to manage", "bucket": "Serverless"},
          {"text": "500 MB video files that take about 20 minutes each to process", "bucket": "Asynchronous"},
          {"text": "Queue requests and notify the caller through Amazon SNS when done", "bucket": "Asynchronous"},
          {"text": "Score 80 million customer records in S3 every night", "bucket": "Batch transform"},
          {"text": "No persistent endpoint; the job stops when the dataset is scored", "bucket": "Batch transform"}
        ],
        "explanation": "Real-time serves low-latency interactive traffic and supports GPUs. Serverless fits small, CPU-only, idle-heavy workloads. Asynchronous handles large payloads and long processing through a queue. Batch transform scores whole datasets offline without an endpoint."
      },
      {
        "type": "blanks",
        "prompt": "Fill in the limits.",
        "text": "Serverless Inference accepts payloads up to {{1}} and does not support {{2}}. Asynchronous Inference accepts payloads up to {{3}} with processing times up to {{4}}.",
        "blanks": [
          {"answer": "4 MB", "options": ["4 MB", "25 MB", "1 GB"]},
          {"answer": "GPUs", "options": ["GPUs", "Provisioned Concurrency", "container images"]},
          {"answer": "1 GB", "options": ["1 GB", "25 MB", "4 MB"]},
          {"answer": "1 hour", "options": ["1 hour", "60 seconds", "15 minutes"]}
        ],
        "explanation": "Serverless Inference: 4 MB payloads, 60 seconds, CPU only (it does support Provisioned Concurrency and your own container images). Asynchronous Inference: payloads up to 1 GB and up to 1 hour of processing per request."
      },
      {
        "type": "trace",
        "prompt": "Trace an asynchronous inference request.",
        "scenario": "A mobile app submits a 300 MB audio file to a custom speech model hosted on a SageMaker AI asynchronous endpoint. Click the steps in the order the request flows.",
        "nodes": [
          "Upload the payload to Amazon S3",
          "Call InvokeEndpointAsync with the S3 location",
          "Request waits in the endpoint queue",
          "Model container runs inference",
          "Result written to the S3 output path",
          "SNS success notification"
        ],
        "distractors": ["Kinesis Data Streams shard", "Result returned in the API response"],
        "explanation": "The caller passes an S3 pointer to the payload in InvokeEndpointAsync. SageMaker AI queues the request and immediately returns an inference ID and the output location. After processing, the result lands in the S3 output path, and SNS can announce success or failure. The result is never in the API response."
      },
      {
        "type": "build",
        "prompt": "Build a weekly batch scoring pipeline for a 500 GB dataset.",
        "slots": [
          {"label": "Raw data", "answer": "Amazon S3 (raw data)"},
          {"label": "Prepare features", "answer": "SageMaker Processing job"},
          {"label": "Score", "answer": "Batch transform job"},
          {"label": "Results", "answer": "Amazon S3 (predictions)"}
        ],
        "pool": ["Amazon S3 (raw data)", "SageMaker Processing job", "Batch transform job", "Amazon S3 (predictions)", "Real-time endpoint", "Serverless endpoint", "Kinesis Data Streams"],
        "explanation": "A Processing job prepares features and a batch transform job scores the whole dataset. Both read from and write to S3, and both stop when they finish, so nothing runs between weekly runs. A real-time or serverless endpoint is built for request-by-request traffic, not a 500 GB offline job."
      },
      {
        "type": "flaw",
        "prompt": "A team plans to deploy a computer vision model that needs a GPU. Find the flaw in the plan.",
        "steps": [
          "Store the model artifacts (model.tar.gz) in Amazon S3.",
          "Create a SageMaker AI model that points to the inference container image and the artifacts.",
          "Create a serverless endpoint configuration with 6 GB of memory so that the model runs on a GPU.",
          "Create the endpoint and send image payloads smaller than 4 MB."
        ],
        "flawIndex": 2,
        "explanation": "Serverless Inference does not support GPUs. A larger memory size also gets proportionally more compute, but never a GPU. A GPU model needs a real-time endpoint on a GPU instance, or Asynchronous Inference on a GPU instance for large payloads or long processing."
      },
      {
        "type": "order",
        "prompt": "Put the steps to deploy a real-time endpoint with the AWS SDK for Python (Boto3) in order.",
        "steps": [
          "Upload model.tar.gz to Amazon S3",
          "CreateModel (container image and model artifacts)",
          "CreateEndpointConfig (instance type and count)",
          "CreateEndpoint and wait for InService",
          "InvokeEndpoint from the application"
        ],
        "explanation": "The model points to the container and the artifacts in S3. The endpoint configuration defines the production variant (instance type and count). The endpoint deploys that configuration, and only an InService endpoint accepts InvokeEndpoint calls."
      },
      {
        "type": "complete",
        "prompt": "Complete the scaling loop for an asynchronous endpoint.",
        "nodes": ["Requests wait in the queue", "?", "Application Auto Scaling adds instances"],
        "options": ["ApproximateBacklogSizePerInstance", "CPUUtilization", "ModelLatency", "Invocation4XXErrors"],
        "answer": "ApproximateBacklogSizePerInstance",
        "explanation": "For asynchronous endpoints, target tracking on ApproximateBacklogSizePerInstance (backlog divided by instance count) measures waiting work directly. It is the metric the SageMaker AI documentation uses for asynchronous auto scaling. At zero instances, the endpoint scales out once the backlog exceeds the target value, or sooner with an extra step scaling policy on HasBacklogWithoutCapacity."
      },
      {
        "type": "pick",
        "prompt": "Pick the inference options.",
        "requirement": "Which SageMaker AI inference options deliver results by writing them to Amazon S3 instead of returning them in the response to the caller?",
        "options": ["Asynchronous Inference", "Batch transform", "Real-time inference", "Serverless Inference", "Multi-model endpoint"],
        "answer": [0, 1],
        "explanation": "Asynchronous Inference writes each result to the S3 output path (the API response only gives the output location). Batch transform writes all results to an S3 output prefix. Real-time, serverless, and multi-model endpoints return the prediction in the InvokeEndpoint response."
      }
    ]
  }
]);
