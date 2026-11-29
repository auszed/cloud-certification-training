addProjects([
  {
    "id": "open-weights-model",
    "tag": "GENAI 16",
    "track": "GENAI",
    "domain": 3,
    "skills": ["3.1.4", "3.1.5", "3.1.7"],
    "area": "FM deployment",
    "title": "Bring an open-weights model",
    "subtitle": "A partner agency fine-tuned Llama 3.1 8B outside AWS for the shop's multilingual bike-fit chat. Bring it into AWS: compare Amazon Bedrock Custom Model Import with a SageMaker AI endpoint on inference components, then deploy the option that fits spiky chat traffic.",
    "level": "Advanced",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Serverless import vs instances"},
      {"label": "Scaling", "value": "Model copies vs instance copies"},
      {"label": "You pay for", "value": "CMUs per 5 min vs instance hours"},
      {"label": "You manage", "value": "Weights, retries, allocation"}
    ],
    "zones": [
      {"id": "bedrock", "label": "AMAZON BEDROCK", "from": [2.3, -1.6], "to": [8.2, 0.6], "tone": "d1", "labelAt": 0.5}
    ],
    "nodes": [
      {"id": "riders", "label": "Riders", "sub": "4 languages", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "Riders ask the fit chat about frame sizes, saddle height and stem length in German, Dutch, Polish and Czech. Traffic follows the day: busy in the evening, close to nothing at night.",
        "steps": [
          "Evening peaks around 20:00",
          "Near zero between 01:00 and 06:00",
          "Answers must arrive within a few seconds"
        ]},
      {"id": "weights", "label": "Model files", "sub": "S3", "shape": "stack", "tone": "muted", "at": [0, -0.5], "icon": "s3-bucket",
        "info": "The agency trained the model on its own GPUs and delivered Hugging Face files: weights in safetensors format, config.json and the tokenizer files. They're copied into an S3 bucket in us-east-1, where Custom Model Import is available.",
        "steps": [
          "`*.safetensors`, `config.json`, `tokenizer.json`, `tokenizer_config.json`",
          "16 GB of weights: well under the 200 GB text-model limit",
          "Fine-tuned with transformers 4.51.3, as Bedrock expects",
          "License allows commercial hosting"
        ]},
      {"id": "importjob", "label": "Model import job", "sub": "one call", "shape": "slab", "tone": "d2", "at": [3.5, -0.5], "icon": "bedrock",
        "info": "A model import job reads the files from S3 and creates an imported model. Llama 3.1 is a supported architecture, and its context length is under the 128K limit.",
        "steps": [
          "Supported: Llama, Mistral, Mixtral, Qwen, GPT-OSS, Flan and others",
          "Optional KMS key and VPC for the job",
          "Each new fine-tune becomes a new imported model"
        ],
        "code": {"title": "import the fine-tuned model", "src": "import boto3\n\nbedrock = boto3.client(\"bedrock\", region_name=\"us-east-1\")\nbedrock.create_model_import_job(\n    jobName=\"fitchat-import-2026-11\",\n    importedModelName=\"fitchat-llama31-8b-v4\",\n    roleArn=IMPORT_ROLE_ARN,\n    modelDataSource={\"s3DataSource\": {\"s3Uri\": \"s3://shop-models/fitchat/v4/\"}},\n)"}},
      {"id": "imported", "label": "Imported model", "sub": "serverless", "shape": "cube", "tone": "accent", "at": [7, -0.5], "service": "custom-model-import", "icon": "bedrock",
        "here": "The imported model runs serverlessly: Bedrock adds model copies as traffic grows and removes the model when it's inactive. Billing counts running copies times Custom Model Units per copy, in 5-minute windows, so quiet nights cost almost nothing.",
        "steps": [
          "Call with Converse or InvokeModel using the model ARN",
          "Cost: copies x CMUs per copy x rate, per 5-minute window",
          "After idle time the first call can return `ModelNotReadyException`",
          "No batch inference for imported models"
        ],
        "code": {"title": "call it with retries for cold starts", "src": "from botocore.config import Config\n\nrt = boto3.client(\"bedrock-runtime\", region_name=\"us-east-1\",\n                  config=Config(retries={\"total_max_attempts\": 10,\n                                         \"mode\": \"standard\"}))\nresp = rt.converse(\n    modelId=FITCHAT_MODEL_ARN,\n    messages=[{\"role\": \"user\", \"content\": [{\"text\": question}]}],\n)"},
        "fit": ["Supported open-weight architectures with spiky or idle-heavy traffic"],
        "instead": ["Custom containers, unsupported architectures or steady high load: SageMaker AI endpoint"]},
      {"id": "chat", "label": "Fit chat", "sub": "Lambda", "shape": "cube", "tone": "d3", "at": [3.5, 3], "service": "lambda", "icon": "lambda",
        "info": "The chat backend sends each question to the model. Because imported models scale to zero, the client retries on `ModelNotReadyException`, and the first message of the morning shows a short \"warming up\" note.",
        "steps": [
          "Converse API: works for Llama imports",
          "Retries: up to 10 attempts, standard mode",
          "Same code path in the pilot for both options"
        ]},
      {"id": "sagemaker", "label": "SageMaker endpoint", "sub": "pilot option", "shape": "cube", "tone": "d3", "at": [7, 3], "service": "sagemaker-realtime", "icon": "sagemaker",
        "info": "The alternative ran for the same two weeks: a real-time endpoint on one ml.g6.2xlarge instance with the Large Model Inference container. An inference component sets exactly how many CPU cores, how much memory and how many GPUs the model gets, and how many copies run.",
        "steps": [
          "LMI container: tensor parallelism, continuous batching, quantization",
          "Inference component: CPU cores, memory, accelerators per copy",
          "`CopyCount` copies; can scale a component to zero copies",
          "Instance stays billed while the endpoint exists"
        ],
        "options": {"title": "Deployment options", "items": [
          ["Bedrock catalog model", "Check first: no hosting at all."],
          ["Custom Model Import", "Serverless, supported architectures."],
          ["SageMaker AI endpoint", "Any container, full instance control."]
        ]},
        "code": {"title": "allocate resources with an inference component", "src": "sm = boto3.client(\"sagemaker\")\nsm.create_inference_component(\n    InferenceComponentName=\"fitchat-v4\",\n    EndpointName=\"fitchat-pilot\",\n    VariantName=\"AllTraffic\",\n    Specification={\n        \"Container\": {\"Image\": LMI_IMAGE_URI,\n                      \"ArtifactUrl\": \"s3://shop-models/fitchat/v4.tar.gz\"},\n        \"ComputeResourceRequirements\": {\n            \"NumberOfAcceleratorDevicesRequired\": 1,\n            \"NumberOfCpuCoresRequired\": 4,\n            \"MinMemoryRequiredInMb\": 24576}},\n    RuntimeConfig={\"CopyCount\": 1},\n)"}},
      {"id": "metrics", "label": "Usage and cost", "sub": "CloudWatch", "shape": "disc", "tone": "d1", "at": [10.5, -0.5], "icon": "cloudwatch",
        "info": "The `ModelCopy` metric shows how many copies were running in each window. With the CMUs per copy from GetImportedModel and the CMU rate, the team estimates cost and compares it with the instance hours of the SageMaker endpoint.",
        "steps": [
          "`ModelCopy` per 5-minute window",
          "CMUs per copy from `GetImportedModel`",
          "Latency and errors per option"
        ]}
    ],
    "flows": [
      {"id": "import", "kind": "ingest", "path": ["weights", "importjob", "imported"]},
      {"id": "ask", "kind": "request", "path": ["riders", "chat", "imported"]},
      {"id": "pilot", "kind": "request", "path": ["chat", "sagemaker"]},
      {"id": "usage", "kind": "logs", "path": ["imported", "metrics"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "A model from outside AWS",
        "caption": "The agency fine-tuned Llama 3.1 8B Instruct on its own GPUs for the fit chat, and it beats every catalog model on bike-fit questions in four languages. Now it must run in the shop's AWS account. Traffic is spiky: busy evenings, near silence at night. The team wants low cost, little operations work and answers within a few seconds.",
        "show": ["riders", "weights", "chat"],
        "focus": ["weights"],
        "flows": [],
        "callout": {"node": "riders", "side": "bottom", "title": "Requirements", "lines": ["Run the fine-tuned model", "Cheap at quiet times", "Little to operate", "Answers in seconds"]}
      },
      {
        "kind": "what",
        "title": "Two ways to host it",
        "caption": "Amazon Bedrock Custom Model Import turns safetensors files in S3 into a serverless model behind the Bedrock API, for supported architectures. A SageMaker AI real-time endpoint runs any container on instances you choose, and inference components set how CPU, memory and GPUs are allocated per model copy. Before either, check whether a catalog model already fits.",
        "show": ["weights", "importjob", "imported", "sagemaker"],
        "focus": ["imported", "sagemaker"],
        "flows": ["import"],
        "cards": [
          {"title": "Custom Model Import", "text": "Serverless, pay per active window."},
          {"title": "SageMaker endpoint", "text": "Instances, any container."},
          {"title": "Inference components", "text": "Resources and copies per model."},
          {"title": "Catalog first", "text": "Maybe no hosting is needed."}
        ]
      },
      {
        "kind": "how",
        "title": "Pilot both, measure, choose",
        "caption": "The files go to S3 and a model import job creates the imported model. For two weeks the chat sends half of the conversations to the imported model and half to a SageMaker endpoint with an LMI container on one GPU instance. CloudWatch shows model copies, latency and errors, and the team compares estimated cost per week.",
        "show": "all",
        "focus": [],
        "flows": ["import", "ask", "pilot", "usage"],
        "notes": {"imported": "Copies follow traffic; zero at night.", "sagemaker": "One instance always on."}
      },
      {
        "kind": "action",
        "title": "What the pilot showed",
        "caption": "Both options answered in about 1.4 seconds at p50. The imported model ran up to three copies at the evening peak and none at night, and its estimated cost was 41% below the always-on instance. The catch: the first message after a quiet night waited for the model to load, so the chat retries and shows a short note. The team chooses Custom Model Import.",
        "show": "all",
        "focus": [],
        "flows": ["ask", "usage"],
        "notes": {"imported": "0 to 3 copies through the day.", "metrics": "Estimated cost 41% below the instance."},
        "callout": {"node": "weights", "side": "right", "title": "Two-week pilot", "lines": ["p50: 1.4 s for both", "Cost: -41% with import", "Cold start: first morning call"]}
      },
      {
        "kind": "features",
        "title": "Configuring the deployment",
        "caption": "For an import: supply safetensors, config and tokenizer files, stay under the size and context limits, use a supported architecture, and plan retries for ModelNotReadyException. Watch the ModelCopy metric to understand cost. For a SageMaker endpoint: pick the instance and container, and set CPU cores, memory, accelerators and copy count per model with an inference component.",
        "show": "all",
        "focus": ["importjob", "imported", "sagemaker"],
        "flows": ["import", "pilot"],
        "cards": [
          {"title": "Files", "text": "safetensors, config, tokenizer."},
          {"title": "Limits", "text": "200 GB text, context under 128K."},
          {"title": "Cold starts", "text": "Retry ModelNotReadyException."},
          {"title": "Allocation", "text": "Cores, memory, GPUs, copies."}
        ]
      },
      {
        "kind": "when",
        "title": "Choosing a deployment option",
        "caption": "Use a Bedrock catalog model when one meets the quality bar: no hosting at all. Use Custom Model Import for supported open-weight architectures with spiky or idle-heavy traffic. Use a SageMaker AI endpoint for unsupported architectures, custom containers or inference code, steady high load, or when you need batch transform and full control of instances.",
        "show": "all",
        "focus": ["imported", "sagemaker"],
        "flows": [],
        "cards": [
          {"title": "Catalog model", "text": "Good enough? Use it."},
          {"title": "Custom Model Import", "text": "Supported, spiky traffic."},
          {"title": "SageMaker endpoint", "text": "Custom code, steady load."},
          {"title": "Measure", "text": "Pilot cost and latency."}
        ]
      },
      {
        "kind": "recap",
        "title": "The imported model in one picture",
        "caption": "The agency's fine-tuned Llama files land in S3, and a model import job creates a serverless imported model in Amazon Bedrock. The fit chat calls it with Converse and retries cold starts. A two-week pilot against a SageMaker endpoint showed the same latency at 41% lower cost for this spiky traffic, tracked through the ModelCopy metric.",
        "show": "all",
        "focus": [],
        "flows": ["import", "ask", "usage"]
      }
    ],
    "cheat": [
      ["Model built elsewhere", "Custom Model Import or SageMaker"],
      ["Import files", "safetensors, config, tokenizer"],
      ["Import billing", "copies x CMUs, 5-min windows"],
      ["Idle model", "ModelNotReadyException, retry"],
      ["Not with import", "batch inference"],
      ["Custom container", "SageMaker AI endpoint"],
      ["Resource allocation", "inference components"]
    ],
    "links": [
      {"to": "inference-options", "kind": "needs", "why": "SageMaker hosting options compared."},
      {"to": "endpoint-autoscaling", "kind": "vs", "why": "Scaling instances instead of model copies."},
      {"to": "genai-cost", "kind": "next", "why": "Keeping hosting costs in check."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model-job.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/invoke-imported-model.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/import-model-calculate-cost.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html",
      "https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_InferenceComponentComputeResourceRequirements.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/large-model-inference-container-docs.html"
    ]
  }
]);
