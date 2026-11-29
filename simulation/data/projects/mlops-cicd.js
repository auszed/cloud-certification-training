addProjects([
  {
    "id": "mlops-cicd",
    "tag": "ML 20",
    "track": "ML",
    "domain": 3,
    "skills": ["3.3.2", "3.3.4", "4.3.1", "3.2.2"],
    "area": "MLOps CI/CD",
    "title": "MLOps CI/CD",
    "subtitle": "Every merge to main tests the code, builds and scans the inference image, retrains with a quality gate, deploys to staging with CloudFormation, smoke-tests it, and waits for approval before production.",
    "level": "Advanced",
    "minutes": 13,
    "chips": [
      {"label": "Service model", "value": "Managed CI/CD + ML pipeline"},
      {"label": "Scaling", "value": "Per execution"},
      {"label": "You pay for", "value": "Pipelines, builds, jobs"},
      {"label": "You manage", "value": "Tests, templates, gates"}
    ],
    "zones": [
      {"id": "ci", "label": "BUILD AND SCAN", "from": [5.0, -2.0], "to": [11.2, 0.6], "tone": "d2", "labelAt": 0.45}
    ],
    "nodes": [
      {"id": "dev", "label": "ML engineers", "sub": "pull requests", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "The team keeps everything in one GitHub repository: feature code, training script, inference container, SageMaker pipeline definition and CloudFormation templates. Nothing reaches production except through the pipeline.",
        "steps": [
          "Feature branches and pull requests into `main`",
          "A merge to `main` starts a release",
          "Changes to `docs/` only do not start the pipeline"
        ]},
      {"id": "repo", "label": "GitHub repo", "sub": "via CodeConnections", "shape": "slab", "tone": "d2", "at": [3, 3], "service": "codeconnections",
        "here": "A CodeConnections connection lets CodePipeline read the GitHub repository and react to pushes. It was created with CloudFormation, so it stayed PENDING until an admin completed the GitHub handshake once in the console.",
        "steps": [
          "Connection to the GitHub organization; one connection covers all its repositories",
          "Status must be AVAILABLE before the pipeline can use it",
          "The pipeline role needs `codeconnections:UseConnection`",
          "Source action `CodeStarSourceConnection` with `ConnectionArn`, `FullRepositoryId` and `BranchName`"
        ],
        "code": {"title": "the source action", "src": "{\n  \"name\": \"Source\",\n  \"actionTypeId\": {\"category\": \"Source\", \"owner\": \"AWS\",\n                   \"provider\": \"CodeStarSourceConnection\", \"version\": \"1\"},\n  \"configuration\": {\n    \"ConnectionArn\": \"arn:aws:codeconnections:eu-central-1:111122223333:connection/7d2f...\",\n    \"FullRepositoryId\": \"shop-ml/trade-in-price\",\n    \"BranchName\": \"main\"\n  },\n  \"outputArtifacts\": [{\"name\": \"src\"}]\n}"},
        "fit": ["Code lives in GitHub, GitLab or Bitbucket Cloud"],
        "instead": ["Code in CodeCommit: the CodeCommit source action needs no connection"]},
      {"id": "cp", "label": "CodePipeline", "sub": "V2 release pipeline", "shape": "cube", "tone": "d2", "at": [6, 3], "service": "codepipeline", "icon": "codepipeline",
        "here": "A V2 pipeline with a push trigger on `main` that ignores `docs/**`. Its stages run in order: source, build and scan, retrain, deploy to staging and smoke test, manual approval, deploy to production. Any failing stage stops the release.",
        "steps": [
          "Source: GitHub through CodeConnections",
          "Build: CodeBuild runs tests, builds and scans the image",
          "Train: starts the SageMaker pipeline and waits for it",
          "Staging: CloudFormation deploy, then a CodeBuild smoke test",
          "Approval: notifies the team through SNS; rejected if nobody answers in seven days",
          "Production: the same template with production parameters"
        ],
        "options": {"title": "Kinds of automated tests", "items": [
          ["Unit tests", "Feature functions and pre-processing give known outputs for known inputs."],
          ["Data tests", "Schema, ranges and missing values of the training data."],
          ["Model quality gate", "Evaluation metric must beat a threshold before registration."],
          ["Smoke / integration tests", "The deployed staging endpoint answers correctly and fast enough."]
        ]},
        "code": {"title": "trigger with a file-path filter", "src": "\"triggers\": [{\n  \"providerType\": \"CodeStarSourceConnection\",\n  \"gitConfiguration\": {\n    \"sourceActionName\": \"Source\",\n    \"push\": [{\n      \"branches\": {\"includes\": [\"main\"]},\n      \"filePaths\": {\"excludes\": [\"docs/**\"]}\n    }]\n  }\n}]"},
        "fit": ["Releases that combine code, containers, models and infrastructure"],
        "instead": ["The ML steps themselves (processing, training, evaluation): SageMaker Pipelines, started from a stage"]},
      {"id": "cb", "label": "CodeBuild", "sub": "test, build, scan", "shape": "cube", "tone": "d2", "at": [6, -0.8], "service": "codebuild", "icon": "codebuild",
        "here": "The build stage runs the unit and data tests, builds the inference image, generates its SBOM with the Amazon Inspector SBOM Generator and sends it to the Inspector Scan API. A critical or high finding fails the build before the image is ever pushed.",
        "steps": [
          "`pre_build`: `pytest` for feature code, results as JUnit XML test reports",
          "`build`: `docker build` of the inference image",
          "`post_build`: `inspector-sbomgen` then `aws inspector-scan scan-sbom`",
          "Fail on critical or high CVEs; otherwise push to ECR with an immutable tag"
        ],
        "code": {"title": "buildspec.yml", "src": "version: 0.2\nphases:\n  pre_build:\n    commands:\n      - pip install -r requirements-dev.txt\n      - pytest tests/ --junitxml=reports/unit.xml\n  build:\n    commands:\n      - docker build -t trade-in-price:$CODEBUILD_RESOLVED_SOURCE_VERSION .\n  post_build:\n    commands:\n      - inspector-sbomgen container --image trade-in-price:$CODEBUILD_RESOLVED_SOURCE_VERSION -o sbom.json\n      - aws inspector-scan scan-sbom --sbom file://sbom.json --output-format CYCLONE_DX_1_5 > scan.json\n      - python ci/fail_on_findings.py scan.json --max-severity medium\n      - docker push $ECR_URI:$CODEBUILD_RESOLVED_SOURCE_VERSION\nreports:\n  unit-tests:\n    files: [reports/unit.xml]\n    file-format: JUNITXML"},
        "fit": ["Tests and image scans that must pass before anything is deployed"],
        "instead": ["Code review for security issues in the repository: Amazon Inspector Code Security (CodeGuru Reviewer no longer accepts new repositories)"]},
      {"id": "ecr", "label": "ECR", "sub": "scanned images", "shape": "stack", "tone": "muted", "at": [10, -0.8], "service": "ecr", "icon": "ecr",
        "here": "Images that pass the build scan are pushed with the commit ID as an immutable tag. Enhanced scanning with Amazon Inspector keeps rescanning them, so a CVE published after release still raises a finding.",
        "steps": [
          "Tag immutability on: a tag can never point to a different image",
          "Enhanced scanning: on push and continuous, OS and language packages",
          "Inspector findings go to EventBridge and alert the team"
        ],
        "code": {"title": "repository settings", "src": "import boto3\n\necr = boto3.client(\"ecr\")\necr.create_repository(repositoryName=\"trade-in-price\",\n                      imageTagMutability=\"IMMUTABLE\")\necr.put_registry_scanning_configuration(\n    scanType=\"ENHANCED\",\n    rules=[{\"scanFrequency\": \"CONTINUOUS_SCAN\",\n            \"repositoryFilters\": [{\"filter\": \"trade-in-*\", \"filterType\": \"WILDCARD\"}]}],\n)"}},
      {"id": "smp", "label": "SageMaker Pipelines", "sub": "train + gate", "shape": "cube", "tone": "accent", "at": [9.5, 3], "service": "sagemaker-pipelines", "icon": "sagemaker",
        "here": "The train stage starts the SageMaker pipeline: process the latest data, train, evaluate on a held-out month, and register the model only if its error beats the current production model. Otherwise a fail step ends the run and the release stops.",
        "steps": [
          "Processing, training and evaluation steps",
          "Condition: MAE at least 2% better than production",
          "Register the model version as PendingManualApproval",
          "Step caching skips unchanged processing on reruns"
        ],
        "code": {"title": "the quality gate", "src": "from sagemaker.mlops.workflow.condition_step import ConditionStep\nfrom sagemaker.mlops.workflow.fail_step import FailStep\nfrom sagemaker.core.workflow.conditions import ConditionLessThanOrEqualTo\n\ngate = ConditionStep(\n    name=\"BeatsProduction\",\n    conditions=[ConditionLessThanOrEqualTo(left=eval_mae, right=prod_mae * 0.98)],\n    if_steps=[register_step],\n    else_steps=[FailStep(name=\"NotBetter\", error_message=\"MAE not 2% better\")],\n)"}},
      {"id": "cfn", "label": "CloudFormation", "sub": "staging, then prod", "shape": "slab", "tone": "d3", "at": [9.5, 6.5], "icon": "sagemaker",
        "info": "One template describes the model, endpoint configuration and endpoint; parameters choose the image tag, the model package and the environment. Staging and production are two stacks of the same template, so what was tested is what ships.",
        "steps": [
          "`AWS::SageMaker::Model`, `AWS::SageMaker::EndpointConfig`, `AWS::SageMaker::Endpoint`",
          "Parameters: `ImageTag`, `ModelPackageArn`, `Env`, `InstanceCount`",
          "Staging deploy, then a CodeBuild smoke test sends 200 sample quotes",
          "After approval, the production stack updates the same way"
        ],
        "code": {"title": "smoke test after the staging deploy", "src": "import json, time, boto3\n\nsmr = boto3.client(\"sagemaker-runtime\")\nfor row in sample_rows(200):\n    t0 = time.perf_counter()\n    out = smr.invoke_endpoint(EndpointName=\"trade-in-price-staging\",\n                              ContentType=\"text/csv\", Body=row)\n    value = float(out[\"Body\"].read())\n    assert 50 <= value <= 8000, value\n    assert time.perf_counter() - t0 < 0.3"}}
    ],
    "flows": [
      {"id": "push", "kind": "request", "path": ["dev", "repo", "cp"]},
      {"id": "build", "kind": "private", "path": ["cp", "cb"]},
      {"id": "image", "kind": "ingest", "path": ["cb", "ecr"]},
      {"id": "train", "kind": "private", "path": ["cp", "smp"]},
      {"id": "deploy", "kind": "response", "path": ["smp", "cfn"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Releases by hand",
        "caption": "The trade-in price model is released by an engineer running notebooks: retrain, build an image on a laptop, deploy, hope. Last month an image with a known critical vulnerability went to production, and a model that was worse than the previous one was deployed because nobody compared them. The team wants every release tested, scanned, gated on quality and approved, from a GitHub merge.",
        "show": ["dev", "repo", "smp"],
        "focus": ["dev"],
        "flows": [],
        "callout": {"node": "dev", "side": "right", "title": "Requirements", "lines": ["Start from GitHub", "Test and scan everything", "Only better models", "Approval before prod"]}
      },
      {
        "kind": "what",
        "title": "CI/CD for ML",
        "caption": "CodePipeline models a release as stages. CodeConnections links it to GitHub, GitLab or Bitbucket. CodeBuild runs tests and builds images from a buildspec. Amazon Inspector scans images, in the build through its SBOM Generator and Scan API, and in ECR continuously. SageMaker Pipelines runs the ML steps with a quality gate. CloudFormation deploys the same template to staging and production.",
        "show": "all",
        "focus": ["cp", "cb", "smp"],
        "flows": ["push", "build", "train"],
        "cards": [
          {"title": "CodePipeline", "text": "Stages, triggers, approvals; stops on failure."},
          {"title": "CodeBuild", "text": "Buildspec phases; test reports; image builds."},
          {"title": "Inspector", "text": "SBOM scan in the build; continuous scans in ECR."},
          {"title": "SageMaker Pipelines", "text": "Process, train, evaluate, gate, register."}
        ]
      },
      {
        "kind": "how",
        "title": "Six stages",
        "caption": "A merge to main triggers the pipeline through CodeConnections. CodeBuild runs pytest, builds the image, scans its SBOM with Inspector and pushes it to ECR only if no critical or high CVE is found. The SageMaker pipeline retrains and registers the model only if it beats production. CloudFormation deploys to staging, a smoke test checks 200 quotes, an approver says yes, and production updates.",
        "show": "all",
        "focus": [],
        "flows": ["push", "build", "image", "train", "deploy"],
        "notes": {"cb": "Fails the build on critical or high CVEs; JUnit test reports.", "smp": "Registers only if MAE is 2% better than production."}
      },
      {
        "kind": "action",
        "title": "Three releases this week",
        "caption": "Monday: the build fails because the base image has a critical OpenSSL CVE; the team bumps the base image and the rerun passes. Wednesday: the pipeline retrains, but the new model's MAE is only 0.5% better, so the fail step stops the release with nothing deployed. Friday: a feature fix improves MAE by 4%, the staging smoke test passes, the approver is notified through SNS, approves at 11:20, and production updates by 11:34.",
        "show": "all",
        "focus": [],
        "flows": ["build", "image", "train", "deploy"],
        "notes": {"cb": "Mon: failed, critical CVE in the base image. Fixed and passed.", "smp": "Wed: stopped, MAE only 0.5% better. Fri: passed, 4% better."},
        "callout": {"node": "cfn", "side": "left", "title": "This week", "lines": ["Mon: blocked by CVE", "Wed: blocked by quality gate", "Fri: in production"]}
      },
      {
        "kind": "features",
        "title": "When the pipeline breaks",
        "caption": "If the source stage fails right away, check the connection: one created by CloudFormation stays PENDING until completed in the console, and the pipeline role needs `codeconnections:UseConnection`. A failed build shows which phase and command failed, plus test reports. Image pushes fail with ImageTagAlreadyExistsException when tag immutability is on and a tag is reused. An approval with no answer for seven days fails the stage.",
        "show": "all",
        "focus": ["repo", "cb", "ecr"],
        "flows": ["push", "build", "image"],
        "cards": [
          {"title": "PENDING connection", "text": "Finish the handshake in the console."},
          {"title": "AccessDenied at Source", "text": "Pipeline role lacks codeconnections:UseConnection."},
          {"title": "Build failed", "text": "Phase logs and JUnit test reports show the cause."},
          {"title": "Tag already exists", "text": "Immutable tags: use the commit ID as the tag."}
        ]
      },
      {
        "kind": "when",
        "title": "Who does what",
        "caption": "Use CodePipeline for the release flow across code, images, models and infrastructure. Use CodeBuild for tests and builds. Use SageMaker Pipelines for the ML steps and quality gates, and the Model Registry for versions and approval. Use Amazon Inspector for image and code scanning, since CodeGuru Reviewer no longer accepts new repositories. Use CloudFormation so staging and production come from one template.",
        "show": "all",
        "focus": ["cp", "smp", "cfn"],
        "flows": [],
        "cards": [
          {"title": "CodePipeline", "text": "The release: stages, triggers, approval."},
          {"title": "SageMaker Pipelines", "text": "The ML workflow and its quality gate."},
          {"title": "Amazon Inspector", "text": "Image CVEs in builds and ECR; code security."},
          {"title": "CloudFormation", "text": "Same template for staging and production."}
        ]
      },
      {
        "kind": "recap",
        "title": "MLOps CI/CD in one picture",
        "caption": "A merge in GitHub reaches CodePipeline through CodeConnections. CodeBuild tests the code and builds an image that Inspector scans before it reaches ECR. SageMaker Pipelines retrains and registers the model only if it is better. CloudFormation deploys to staging, a smoke test and an approval follow, and the same template updates production.",
        "show": "all",
        "focus": [],
        "flows": ["push", "build", "image", "train", "deploy"]
      }
    ],
    "cheat": [
      ["GitHub source", "CodeConnections, UseConnection"],
      ["PENDING", "complete it in the console"],
      ["Tests", "CodeBuild buildspec + reports"],
      ["Image CVEs", "Inspector SBOM scan, ECR enhanced"],
      ["Quality gate", "Pipelines ConditionStep"],
      ["Approval", "manual action, 7 days, SNS"],
      ["Code review", "Inspector Code Security"]
    ],
    "links": [
      {"to": "deploy-guardrails", "kind": "next", "why": "Make the production deploy a canary with rollback."},
      {"to": "least-privilege", "kind": "needs", "why": "Pipeline, build and execution roles with only what they need."},
      {"to": "drift-detection", "kind": "vs", "why": "Retraining triggered by drift instead of by a merge."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/dtconsole/latest/userguide/welcome-connections.html",
      "https://docs.aws.amazon.com/dtconsole/latest/userguide/connections-update.html",
      "https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-CodestarConnectionSource.html",
      "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines-filter.html",
      "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html",
      "https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html",
      "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html",
      "https://docs.aws.amazon.com/inspector/latest/user/scanning-cicd.html",
      "https://docs.aws.amazon.com/cli/latest/reference/inspector-scan/scan-sbom.html",
      "https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html",
      "https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html",
      "https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/codeguru-reviewer-availability-change.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines-overview.html"
    ]
  }
]);
