# Writing code drills

A code drill is a short snippet of real code with one blank and 4 choices. The learner picks what goes in the blank, then reads what the component does and why the other choices are wrong. Read `examples/code-mla.js` first: it is the standard for length, tone and the notes.

All commands run in `simulation/tools/authoring/`. Write drills to `work/<cert>/code-<part>.js` (git-ignored) with the Write tool. The skills of a certification are in `../../data/offline/content-<cert>.js` (`guide.domains[].tasks[].skills[]`).

## Steps
1. Find the current API before writing. Look names up instead of remembering them:
   - `uv run codecheck.py --show sagemaker.train:ModelTrainer` lists the parameters and methods of a Python class or function.
   - `uv run codecheck.py --show api:sagemaker:CreateEndpointConfig` lists the request members of an AWS operation (boto3 and CLI).
   - `uv run codecheck.py --show "cfn:AWS::Lambda::Function"` lists the properties of a CloudFormation or SAM resource type; `"cfn:AWS::Lambda::Function(Environment)"` goes deeper.
   - `docs/` holds saved docs pages (`grep -l` them). Fetch more with `uv run --no-project refs.py <aws docs path>` or `uv run --no-project refs.py azure <learn path>`.
   - The SageMaker Python SDK is v3: `sagemaker.estimator`, `Estimator`, `Predictor` and `sagemaker.workflow` are removed. Use `sagemaker.train`, `sagemaker.serve` and `sagemaker.core`.
2. Write the file.
3. `uv run --no-project refs.py work/<cert>/code-<part>.js` (put `azure` before the file for Microsoft Learn refs) must report 0 broken. It also saves the ref pages that `doc:` checks read.
4. `uv run codecheck.py work/<cert>/code-<part>.js` must print `0 failed checks`.
5. After the import and export, `uv run codecheck.py --missing <cert>` lists the AWS operations that questions name but no drill shows. An answer shows the code of each method it names: the method must be in the filled-in code and in an `api:` or `iam:` entry of `verify`, so aim for 0.

## Format
```
addCodeDrills([{
  "id": "code-1.2-07",          unique; code-<task>-<nn>
  "skill": "1.2.4",             a skill id of the exam guide
  "kind": "boto3",              see Kinds
  "lang": "python",             python | bash | powershell | json | yaml | sql | kql | bicep | javascript | typescript | dockerfile | text
  "component": "...",           the thing the drill teaches, as a learner would name it
  "title": "...",               what the code does, 3-8 words
  "code": "...",                4-15 lines, exactly one ____ (four underscores)
  "type": "single",
  "options": ["a", "b", "c", "d"],
  "answer": [0],
  "optionNotes": ["Correct: ...", "Wrong: ...", "Wrong: ...", "Wrong: ..."],
  "explanation": "...",         what the component is, what the blank does, when to use it: 1-3 sentences
  "refs": ["https://docs.aws.amazon.com/..."],
  "verify": ["..."]             see below; at least one entry that proves the right answer
}]);
```
JSON inside the file: escape `"` as `\"` and new lines as `\n`. Inline code in texts goes in backticks. Python, JSON and YAML snippets must parse with the answer filled in (YAML may use `!Ref`, `!Sub` and other short forms).

## Kinds
- `sdk`: SageMaker Python SDK.
- `boto3`: boto3 calls of any AWS service.
- `azsdk`: Azure SDK for Python.
- `cli`: AWS CLI or Azure CLI commands, and JSON policies (IAM, bucket, key and resource policies, Azure Policy, RBAC role definitions).
- `iac`: CloudFormation, SAM, CDK, Bicep and ARM templates.
- `config`: service config files: buildspec, appspec, Step Functions (ASL), ECS task definitions, EventBridge event patterns, Dockerfiles, Kubernetes manifests.
- `query`: SQL (Athena, Redshift, Aurora), PartiQL, CloudWatch Logs Insights, KQL.
- `app`: application code that runs on the service: Lambda handlers, Powertools, Kinesis or Kafka clients, agent frameworks.
- `ml`: ML libraries (scikit-learn, XGBoost, PyTorch).

Use the kinds that fit the certification's skills, spread over the batch.

## verify
Each drill proves its right answer against the libraries, APIs and docs of today:
- `py:<module>:<Name.attr>`: the attribute exists, for example `py:sklearn.preprocessing:StandardScaler.transform`.
- `py:<module>:<Callable>(<param>)`: the callable takes that parameter, for example `py:sagemaker.train:ModelTrainer(compute)`. Name the class that declares the parameter. `XGBClassifier` hides its parameters in `**kwargs`, so use `py:xgboost:XGBModel(early_stopping_rounds)`.
- `api:<service>:<Operation>` or `api:<service>:<Operation>(<A.B>)`: a boto3 or CLI operation, and a member of its request, nested through lists. Use the botocore service name (`sagemaker`, `lambda`, `dynamodb`, `s3`, `glue`, `events`, `stepfunctions` ...) and the operation in PascalCase. A CLI flag such as `--instance-type` maps to its request member (`InstanceType`).
- `iam:<service>:<Action>`: an IAM action that matches an API operation or that a saved ref page names, for example `iam:sagemaker:CreateTrainingJob`.
- `cfn:<Type>` or `cfn:<Type>(<A.B>)`: a CloudFormation resource type and a property, nested through objects and lists, for example `cfn:AWS::S3::Bucket(VersioningConfiguration.Status)`. SAM types (`AWS::Serverless::*`) check top-level properties only.
- `doc:<text>`: the exact text appears in the saved page of one of the drill's refs. Use it where no API proves the answer: SQL functions, KQL operators, buildspec and appspec keys, ASL fields, Azure CLI flags, Bicep properties. The text must be specific (`--sku`, `ResultSelector`, `APPROX_COUNT_DISTINCT`), not a common word.

Prefer `py:`, `api:` and `cfn:` when they fit; they prove more than `doc:`.

Databricks drills: run `codecheck.py` with the packages named in its usage text. The optional list `names` holds the functions and statements that the code shows, for example `["MERGE INTO"]`. An answer that names one of them shows this drill.

## The blank
- It is the name the component is known by: a method, class, parameter, CLI flag, template property, JSON or YAML key, IAM action, SQL function, or a value whose choice is the lesson (an instance type, a content type, a storage class). Never a variable name, a string you made up, or punctuation.
- The 4 options are real names of the same library or service, or of a neighbouring one that a learner could confuse (DynamoDB `put_item` next to Feature Store `put_record`). Never invented names. Each must be plausible in the blank's place.
- Vary the position of the right option: over a domain's drills, each index holds the answer 20-30% of the time. Size task files by their skills, not to fit this rule.
- Don't let length give the answer away: counting ties, the right option may be the longest in at most a third of the drills. Make the wrong options as specific as the right one.

## Notes and explanation
- Each wrong note names what that option really is or does, and why it fails here, in one or two sentences.
- The explanation teaches the component, not only the word: what it is for, what the blank controls, and the rule to remember.
- Plain, concrete English in short sentences. No em dashes, emojis or marketing words.

## Rules
- Original code only. Never copy a docs example: write your own small situation with your own names.
- Current APIs only. Never write a parameter, limit or default from memory: `--show`, the saved docs or a fetched page must confirm it, and `verify` must prove the answer.
- Refs: the docs page of the component (docs.aws.amazon.com or learn.microsoft.com). For ML libraries, the library's own docs page (scikit-learn.org, xgboost.readthedocs.io, docs.pytorch.org).
- Spread a batch over all skills of its tasks and over the kinds that fit. A skill about concepts (for example cost tradeoffs, shared responsibility) still gets code when a real API, policy, template or query expresses it.
- Don't touch content.db, git, the dev server or port 8000, or files outside your folder.
