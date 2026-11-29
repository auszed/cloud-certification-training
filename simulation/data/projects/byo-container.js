addProjects([
  {
    "id": "byo-container",
    "tag": "ML 21",
    "track": "ML",
    "domain": 3,
    "skills": ["3.2.3", "3.1.5", "3.2.5"],
    "area": "Custom containers",
    "title": "Bring your own container and model",
    "subtitle": "Host a warranty-risk model that a supplier trained on-premises with a compiled feature library: package the artifacts, build a container that meets SageMaker AI's serving contract, push it to ECR and deploy it with Boto3.",
    "level": "Advanced",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Your container, managed hosting"},
      {"label": "Scaling", "value": "Endpoint instances"},
      {"label": "You pay for", "value": "Instance hours, ECR storage"},
      {"label": "You manage", "value": "Image, server, patches"}
    ],
    "zones": [
      {"id": "package", "label": "PACKAGE", "from": [2.3, -1.7], "to": [4.7, 5.2], "tone": "d1", "labelAt": 1}
    ],
    "nodes": [
      {"id": "supplier", "label": "Supplier team", "sub": "trained on-premises", "shape": "users", "tone": "d4", "at": [0, 2],
        "info": "A frame supplier trained a LightGBM model on its own servers that predicts the chance of a warranty claim for each frame batch. Its features come from a compiled Rust library that turns factory sensor curves into numbers. The shop must host it on AWS without retraining.",
        "steps": [
          "Delivered: `model.txt` (LightGBM), `encoders.json` and the `curvefeat` wheel for Linux x86_64",
          "No SageMaker AI prebuilt container has that compiled library",
          "The shop owns hosting, security patches and monitoring from now on"
        ]},
      {"id": "artifact", "label": "model.tar.gz", "sub": "S3", "shape": "stack", "tone": "muted", "at": [3.5, -0.5], "icon": "s3-bucket",
        "info": "A model trained outside SageMaker AI must be packed into a single compressed tar file in S3. When an endpoint starts, SageMaker AI copies it to the instance and extracts it into `/opt/ml/model`, where the container reads it.",
        "steps": [
          "Pack `model.txt` and `encoders.json` at the root of the archive",
          "Upload to `s3://shop-ml/warranty/v1/model.tar.gz`",
          "Encrypt the bucket with a KMS key the execution role may use",
          "Very large models can be deployed uncompressed instead"
        ],
        "code": {"title": "package the supplier's files", "src": "import tarfile, boto3\n\nwith tarfile.open(\"model.tar.gz\", \"w:gz\") as tar:\n    tar.add(\"model.txt\", arcname=\"model.txt\")\n    tar.add(\"encoders.json\", arcname=\"encoders.json\")\n\nboto3.client(\"s3\").upload_file(\"model.tar.gz\", \"shop-ml\",\n                               \"warranty/v1/model.tar.gz\")"}},
      {"id": "ecr", "label": "Custom image", "sub": "ECR", "shape": "stack", "tone": "d2", "at": [3.5, 4], "service": "ecr", "icon": "ecr",
        "here": "The container runs a small web server that follows SageMaker AI's hosting contract: it listens on port 8080, answers `GET /ping` and `POST /invocations`, and starts when SageMaker AI runs the image with the `serve` argument. CodeBuild builds it and pushes it to ECR in the same Region.",
        "steps": [
          "Base image with Python 3.12; install LightGBM, FastAPI, uvicorn and the `curvefeat` wheel",
          "`ENTRYPOINT` in exec form so the server receives SIGTERM; `serve` is passed as an argument",
          "Load the model from `/opt/ml/model` at start; `/ping` returns 200 only once it is loaded",
          "Test locally with `docker run -p 8080:8080 -v $PWD/model:/opt/ml/model image serve`"
        ],
        "options": {"title": "Container choices", "items": [
          ["Prebuilt container", "Framework image as is, such as XGBoost, PyTorch or scikit-learn."],
          ["Extend a prebuilt image", "Add packages to a prebuilt image, or use its requirements.txt support."],
          ["Bring your own container", "Custom framework or compiled code with no prebuilt image. This project."],
          ["Bedrock Custom Model Import", "Open-weights LLMs in supported architectures, served by Bedrock."]
        ]},
        "code": {"title": "Dockerfile and serve.py", "src": "# Dockerfile\nFROM public.ecr.aws/docker/library/python:3.12-slim\nCOPY wheels/ /wheels/\nRUN pip install --no-cache-dir lightgbm fastapi uvicorn /wheels/curvefeat-*.whl\nCOPY serve.py /opt/program/serve.py\nWORKDIR /opt/program\nENTRYPOINT [\"python\", \"serve.py\"]\n\n# serve.py\nimport json, sys, lightgbm as lgb, uvicorn, curvefeat\nfrom fastapi import FastAPI, Request, Response\n\napp = FastAPI()\nmodel = lgb.Booster(model_file=\"/opt/ml/model/model.txt\")\n\n@app.get(\"/ping\")\ndef ping():\n    return Response(status_code=200 if model else 503)\n\n@app.post(\"/invocations\")\nasync def invocations(request: Request):\n    rows = curvefeat.transform(json.loads(await request.body()))\n    return {\"claim_risk\": model.predict(rows).tolist()}\n\nif __name__ == \"__main__\" and sys.argv[-1] == \"serve\":\n    uvicorn.run(app, host=\"0.0.0.0\", port=8080)"},
        "fit": [
          "Custom or compiled dependencies that no prebuilt image contains",
          "Full control of the serving stack"
        ],
        "instead": [
          "A framework with a prebuilt image and only extra pip packages: extend the prebuilt image",
          "An open-weights LLM in a supported architecture: Bedrock Custom Model Import"
        ]},
      {"id": "model", "label": "SageMaker model", "sub": "image + artifacts", "shape": "cube", "tone": "d3", "at": [7, 2], "icon": "sagemaker-model",
        "info": "A SageMaker AI model ties together the ECR image, the S3 artifact and the execution role. The role must be able to read the artifact, decrypt it and pull the image.",
        "steps": [
          "`create_model` with `Image`, `ModelDataUrl` and `ExecutionRoleArn`",
          "Execution role: `s3:GetObject` on the artifact, `kms:Decrypt`, ECR pull actions",
          "Environment variables pass settings such as the decision threshold"
        ],
        "code": {"title": "deploy with Boto3", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\nsm.create_model(\n    ModelName=\"warranty-risk-v1\",\n    ExecutionRoleArn=ROLE_ARN,\n    PrimaryContainer={\n        \"Image\": \"111122223333.dkr.ecr.eu-central-1.amazonaws.com/warranty-risk:3f9c2e1\",\n        \"ModelDataUrl\": \"s3://shop-ml/warranty/v1/model.tar.gz\",\n        \"Environment\": {\"RISK_THRESHOLD\": \"0.35\"},\n    },\n)\nsm.create_endpoint_config(\n    EndpointConfigName=\"warranty-risk-v1\",\n    ProductionVariants=[{\"VariantName\": \"AllTraffic\", \"ModelName\": \"warranty-risk-v1\",\n                         \"InstanceType\": \"ml.c6i.large\", \"InitialInstanceCount\": 2}],\n)\nsm.create_endpoint(EndpointName=\"warranty-risk\", EndpointConfigName=\"warranty-risk-v1\")\nsm.get_waiter(\"endpoint_in_service\").wait(EndpointName=\"warranty-risk\")"}},
      {"id": "ep", "label": "Endpoint", "sub": "2 x ml.c6i.large", "shape": "cube", "tone": "accent", "at": [10.5, 2], "service": "sagemaker-realtime", "icon": "sagemaker",
        "here": "SageMaker AI starts the custom container on each instance and calls `/ping` until it answers 200. Then requests to `InvokeEndpoint` are forwarded to `/invocations`. Everything else, such as instances, scaling and patching the host, is managed.",
        "steps": [
          "The container must pass health checks within 8 minutes of starting, or the endpoint fails",
          "It must accept socket connections within 250 ms and answer within 60 seconds",
          "Containers restart on updates, security patching and instance replacement",
          "Container logs go to CloudWatch Logs under `/aws/sagemaker/Endpoints/warranty-risk`"
        ]},
      {"id": "claims", "label": "Warranty app", "sub": "Lambda", "shape": "cube", "tone": "d2", "at": [10.5, -1.5], "service": "lambda", "icon": "lambda",
        "here": "The warranty team's app sends the sensor curves of each new frame batch and flags batches above the risk threshold for extra inspection.",
        "steps": [
          "One call per batch, about 300 a day",
          "Batches above 0.35 get a manual inspection before shipping"
        ],
        "code": {"title": "score a frame batch", "src": "import json, boto3\n\nsmr = boto3.client(\"sagemaker-runtime\")\nresp = smr.invoke_endpoint(EndpointName=\"warranty-risk\",\n                           ContentType=\"application/json\",\n                           Body=json.dumps(batch_curves))\nprint(json.loads(resp[\"Body\"].read())[\"claim_risk\"])"}}
    ],
    "flows": [
      {"id": "weights", "kind": "ingest", "path": ["supplier", "artifact"]},
      {"id": "build", "kind": "ingest", "path": ["supplier", "ecr"]},
      {"id": "files", "kind": "private", "path": ["artifact", "model"]},
      {"id": "pull", "kind": "private", "path": ["ecr", "model"]},
      {"id": "host", "kind": "private", "path": ["model", "ep"]},
      {"id": "score", "kind": "request", "path": ["claims", "ep"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "A model from outside",
        "caption": "A frame supplier trained a warranty-risk model on its own servers and handed the shop the files: a LightGBM model, its encoders and a compiled Rust library that computes the features. The shop wants to score every new frame batch from its warranty app, on AWS, without retraining the model or rewriting the library.",
        "show": ["supplier", "ep", "claims"],
        "focus": ["supplier"],
        "flows": [],
        "callout": {"node": "supplier", "side": "right", "title": "Requirements", "lines": ["Host as delivered", "Compiled library inside", "Deploy with code", "No retraining"]}
      },
      {
        "kind": "what",
        "title": "Containers on SageMaker AI",
        "caption": "SageMaker AI always runs models in containers. Use a prebuilt image when your framework has one, extend a prebuilt image when you only need extra packages, and build your own container when you need a custom framework or compiled code. A model trained elsewhere is packed as a single compressed tar file in S3, which SageMaker AI extracts into `/opt/ml/model`.",
        "show": ["supplier", "artifact", "ecr", "model"],
        "focus": ["artifact", "ecr"],
        "flows": ["weights", "build", "files", "pull"],
        "cards": [
          {"title": "Prebuilt", "text": "Built-in algorithms and framework images."},
          {"title": "Extend", "text": "Add packages to a prebuilt image."},
          {"title": "Bring your own", "text": "Any framework, if it follows the serving contract."},
          {"title": "Artifacts", "text": "model.tar.gz in S3, extracted to /opt/ml/model."}
        ]
      },
      {
        "kind": "how",
        "title": "Image, artifact, model, endpoint",
        "caption": "The container runs a web server on port 8080 with `/ping` and `/invocations`, started by the `serve` argument through an exec-form ENTRYPOINT. CodeBuild pushes it to ECR. The supplier's files go into `model.tar.gz` in S3. Boto3 creates the SageMaker model from the image and the artifact, then an endpoint configuration and the endpoint.",
        "show": "all",
        "focus": [],
        "flows": ["weights", "build", "files", "pull", "host", "score"],
        "notes": {"ecr": "Port 8080, GET /ping, POST /invocations; ENTRYPOINT in exec form.", "model": "Image + ModelDataUrl + execution role."}
      },
      {
        "kind": "action",
        "title": "First deploy fails, second works",
        "caption": "The first endpoint stays in Creating and then fails: CloudWatch Logs show `serve.py` crashing because the wheel was built for arm64 while the instances are x86_64, so `/ping` never answered within 8 minutes. The team rebuilds the wheel for x86_64, tests the image locally with `docker run ... serve`, pushes tag `3f9c2e1`, and the endpoint is InService in 6 minutes. Scores match the supplier's own results to six decimals.",
        "show": "all",
        "focus": [],
        "flows": ["pull", "host", "score"],
        "notes": {"ep": "Try 1: health checks failed for 8 minutes -> endpoint Failed. Try 2: InService.", "ecr": "Wheel rebuilt for x86_64; image tag 3f9c2e1."},
        "callout": {"node": "ecr", "side": "bottom", "title": "Deploy log", "lines": ["Try 1: /ping never 200", "Cause: arm64 wheel", "Try 2: InService, 6 min"]}
      },
      {
        "kind": "features",
        "title": "The serving contract",
        "caption": "SageMaker AI runs the image as `docker run image serve`, so the ENTRYPOINT must handle the `serve` argument and should use the exec form to receive stop signals; `tini` can't be the entry point. The server listens on 8080, accepts connections within 250 ms and answers `/invocations` within 60 seconds. `/ping` should report real readiness: if it does not return 200 within 8 minutes of start, the deployment fails.",
        "show": "all",
        "focus": ["ecr", "ep"],
        "flows": ["pull", "host"],
        "cards": [
          {"title": "serve argument", "text": "docker run image serve; exec-form ENTRYPOINT."},
          {"title": "Port 8080", "text": "GET /ping and POST /invocations."},
          {"title": "Timing", "text": "Connect in 250 ms, answer in 60 s, healthy in 8 min."},
          {"title": "Readiness", "text": "/ping returns 200 only when the model is loaded."}
        ]
      },
      {
        "kind": "when",
        "title": "Choosing how to host it",
        "caption": "Use a prebuilt container when the framework has one, which means less to patch. Extend a prebuilt image for extra packages. Build your own container for custom frameworks or compiled code, and accept that you maintain it. For open-weights LLMs in supported architectures such as Llama or Mistral, Bedrock Custom Model Import serves them without containers. ECR is the default image source for SageMaker AI hosting.",
        "show": "all",
        "focus": ["ecr", "model"],
        "flows": [],
        "cards": [
          {"title": "Prebuilt", "text": "Least work; AWS maintains the image."},
          {"title": "Extend", "text": "Prebuilt base plus your packages."},
          {"title": "Bring your own", "text": "Anything that follows the contract; you patch it."},
          {"title": "Custom Model Import", "text": "Open-weights LLMs served by Bedrock."}
        ]
      },
      {
        "kind": "recap",
        "title": "Bring your own in one picture",
        "caption": "The supplier's model files are packed into `model.tar.gz` in S3, and a custom image that serves them on port 8080 is pushed to ECR. Boto3 creates a SageMaker model from both, an endpoint configuration and an endpoint. SageMaker AI extracts the artifacts to `/opt/ml/model`, waits for `/ping`, and the warranty app scores each frame batch.",
        "show": "all",
        "focus": [],
        "flows": ["weights", "build", "files", "pull", "host", "score"]
      }
    ],
    "cheat": [
      ["Outside model", "model.tar.gz in S3"],
      ["Extracted to", "/opt/ml/model"],
      ["Server", "port 8080, /ping, /invocations"],
      ["Start", "docker run image serve"],
      ["Healthy within", "8 minutes, or deploy fails"],
      ["Extra packages", "extend a prebuilt image"],
      ["Open LLM", "Bedrock Custom Model Import"]
    ],
    "links": [
      {"to": "inference-options", "kind": "needs", "why": "Where the custom container can run."},
      {"to": "least-privilege", "kind": "needs", "why": "An execution role that reads only this artifact and image."},
      {"to": "deploy-guardrails", "kind": "next", "why": "Rolling out the next image version safely."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/docker-containers.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/docker-containers-adapt-your-own.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-inference-code.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/docker-containers-prebuilt.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/logging-cloudwatch.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-containers-inference-private.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model.html"
    ]
  }
]);
