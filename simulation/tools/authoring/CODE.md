# Writing code drills

A code drill is a short snippet of real code with one blank and 4 choices. The learner picks what goes in the blank, then reads what the component does and why the other choices are wrong. Read `examples/code-mla.js` first: it is the standard for length, tone and the notes.

All commands run in `simulation/tools/authoring/`. Write drills to `work/<cert>/code-<part>.js` (git-ignored) with the Write tool.

## Steps
1. Find the current API before writing. The SageMaker Python SDK is v3: `sagemaker.estimator`, `Estimator`, `Predictor` and `sagemaker.workflow` are removed. Look names up instead of remembering them:
   - `uv run codecheck.py --show sagemaker.train:ModelTrainer` lists the parameters and methods of a class or function.
   - `uv run codecheck.py --show api:sagemaker:CreateEndpointConfig` lists the request members of an AWS operation (boto3 and CLI).
   - `docs/` holds saved AWS docs pages (`grep -l` them). Fetch more with `uv run --no-project refs.py <docs path>`.
2. Write the file.
3. `uv run codecheck.py work/<cert>/code-<part>.js` must print `0 failed checks`.
4. `uv run --no-project refs.py work/<cert>/code-<part>.js` must report 0 broken.

## Format
```
addCodeDrills([{
  "id": "code-1.2-07",          unique; code-<task>-<nn>
  "skill": "1.2.4",             a skill id of the exam guide
  "kind": "sdk",                sdk (SageMaker Python SDK) | boto3 | cli (AWS CLI, IAM and other JSON) | ml (scikit-learn, XGBoost, PyTorch)
  "lang": "python",             python | bash | json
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
JSON inside the file: escape `"` as `\"` and new lines as `\n`. Inline code in texts goes in backticks.

## verify
Each drill proves its right answer against the libraries and AWS APIs of today:
- `py:<module>:<Name.attr>`: the attribute exists, for example `py:sklearn.preprocessing:StandardScaler.transform`.
- `py:<module>:<Callable>(<param>)`: the callable takes that parameter, for example `py:sagemaker.train:ModelTrainer(compute)`. Name the class that declares the parameter. `XGBClassifier` hides its parameters in `**kwargs`, so use `py:xgboost:XGBModel(early_stopping_rounds)`.
- `api:<service>:<Operation>` or `api:<service>:<Operation>(<A.B>)`: a boto3 or CLI operation, and a member of its request, nested through lists. Use the botocore service name (`sagemaker`, `sagemaker-runtime`, `bedrock-runtime`, `sagemaker-featurestore-runtime`, `s3`, `glue`) and the operation in PascalCase. A CLI flag such as `--instance-type` maps to its request member (`InstanceType`).
- `iam:<service>:<Action>`: an IAM action that matches an API operation, for example `iam:sagemaker:CreateTrainingJob`.

## The blank
- It is the name the component is known by: a method, class, parameter, CLI flag, JSON key, IAM action, or a value whose choice is the lesson (an instance type, a content type, a metric name). Never a variable name, a string you made up, or punctuation.
- The 4 options are real names of the same library or service, or of a neighbouring one that a learner could confuse (DynamoDB `put_item` next to Feature Store `put_record`). Never invented names. Each must be plausible in the blank's place.
- Vary the position of the right option: in a file, each index holds the answer 20-30% of the time.

## Notes and explanation
- Each wrong note names what that option really is or does, and why it fails here, in one or two sentences.
- The explanation teaches the component, not only the word: what it is for, what the blank controls, and the rule to remember (for example, fit on training data only).
- Plain, concrete English in short sentences. No em dashes, emojis or marketing words.

## Rules
- Original code only. Never copy a docs example: write your own small situation with your own names.
- Current APIs only. Never write a parameter, limit or default from memory: `--show`, the saved docs or a fetched page must confirm it, and `verify` must prove the answer.
- Refs: the AWS docs page of the component. For ML libraries, the library's own docs page (scikit-learn.org, xgboost.readthedocs.io, docs.pytorch.org).
- Spread a batch over all skills of its tasks and over the 4 kinds where they fit. A skill about concepts (for example bias, cost tradeoffs) still gets code when a real API, metric or config expresses it.
- Don't touch content.db, git, the dev server or port 8000, or files outside your folder.
