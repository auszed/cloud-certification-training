addProjects([
  {
    "id": "bias-shap-pipeline",
    "tag": "ML 07",
    "track": "ML",
    "domain": 2,
    "skills": ["1.3.3", "1.3.4", "2.3.4"],
    "area": "Responsible ML",
    "title": "Bias and explanations in a pipeline",
    "subtitle": "Check an instalment-approval model for unfair outcomes: standard bias metrics computed with pandas, SHAP explanations, a SageMaker pipeline that refuses to register a biased model, and every result logged to MLflow.",
    "level": "Advanced",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Your code, managed steps"},
      {"label": "Scaling", "value": "Pipeline jobs"},
      {"label": "You pay for", "value": "Step instance time"},
      {"label": "You manage", "value": "Metrics, thresholds"}
    ],
    "zones": [
      {"id": "pipe", "label": "SAGEMAKER PIPELINE", "from": [2.3, -0.8], "to": [11.7, 5.8], "tone": "d3", "labelAt": 0.55}
    ],
    "nodes": [
      {"id": "data", "label": "Applications", "sub": "label: repaid", "shape": "stack", "tone": "d4", "at": [0, 2.5], "icon": "s3-bucket",
        "info": "Two years of \"pay in 3 instalments\" applications for bikes over 800 euros, labeled with whether all instalments were repaid. Age is kept only to measure fairness, never as a model feature.",
        "steps": [
          "Features: order value, account age, past orders, returns, payment history, postcode cluster",
          "Label: `repaid` (1 or 0)",
          "Facet column `age_band`, kept aside for the bias metrics",
          "Applicants under 25 are facet d (the group checked); everyone else is facet a"
        ],
        "code": {"title": "the facet is kept, not trained on", "src": "import pandas as pd\n\ndf = pd.read_parquet(\"s3://shop-ml/instalments/applications/\")\nfacet = (df[\"age_band\"] == \"<25\").map({True: \"d\", False: \"a\"})\nX = df.drop(columns=[\"repaid\", \"age_band\"])   # age is not a feature\ny = df[\"repaid\"]"}},
      {"id": "pre", "label": "Pre-training bias", "sub": "CI, DPL", "shape": "disc", "tone": "d3", "at": [3.5, 0.5], "service": "clarify", "icon": "sagemaker",
        "here": "A pipeline step that computes the standard pre-training metrics with pandas, before any model exists. Class imbalance (CI) says how under-represented the young applicants are; difference in proportions of labels (DPL) says whether their repayment rate already differs in the data.",
        "steps": [
          "CI = (na - nd) / (na + nd): 0.82, because only 9% of applicants are under 25",
          "DPL = qa - qd, the gap in positive labels: 0.93 - 0.88 = 0.05",
          "A high CI means the model sees few young applicants: collect more, or weight them",
          "Results are logged to MLflow with the dataset version"
        ],
        "options": {"title": "Ways to reduce bias in the data", "items": [
          ["Collect or augment", "More examples of the under-represented group; augmentation for images and text."],
          ["Reweight", "Sample weights so each group carries comparable weight in the loss."],
          ["Stratified, shuffled splits", "Keep each group's share equal in train, validation and test, so every group is measured."],
          ["Remove proxies", "Drop features that stand in for the protected attribute, such as some location codes."]
        ]},
        "code": {"title": "pre-training metrics, plain pandas", "src": "def pre_training_bias(y, facet):\n    \"\"\"Class imbalance (CI) and difference in proportions of labels (DPL).\"\"\"\n    na, nd = (facet == \"a\").sum(), (facet == \"d\").sum()\n    qa, qd = y[facet == \"a\"].mean(), y[facet == \"d\"].mean()\n    return {\"CI\": (na - nd) / (na + nd), \"DPL\": qa - qd}\n\nprint(pre_training_bias(y, facet))   # {'CI': 0.82, 'DPL': 0.05}"},
        "fit": [
          "The formulas are standard arithmetic on label counts; no extra service needed",
          "Cheap to run on every new dataset version"
        ],
        "instead": [
          "SageMaker Clarify computed these, but it is no longer open to new customers"
        ]},
      {"id": "train", "label": "Train", "sub": "XGBoost step", "shape": "cube", "tone": "d3", "at": [3.5, 4.5], "service": "xgboost", "icon": "sagemaker-train",
        "here": "The training step fits an XGBoost model on a stratified, shuffled split. Age is not a feature, but that alone does not make the model fair: other features can act as a proxy for age.",
        "steps": [
          "Stratify the split on `repaid` and `age_band` together, so young applicants are in every split",
          "Shuffle so no single month dominates one split",
          "Train XGBoost with early stopping on the validation split",
          "Pass the model and the test predictions to the next step"
        ],
        "code": {"title": "a split that keeps both groups", "src": "from sklearn.model_selection import train_test_split\n\nstrata = y.astype(str) + \"_\" + facet\nX_tr, X_te, y_tr, y_te, f_tr, f_te = train_test_split(\n    X, y, facet, test_size=0.2, stratify=strata, shuffle=True, random_state=3\n)"},
        "fit": [
          "Strong tabular model; SHAP explains trees exactly and quickly"
        ],
        "instead": [
          "Each decision must be explained by fixed weights: a linear model"
        ]},
      {"id": "post", "label": "Post-training bias", "sub": "DPPL, DI + SHAP", "shape": "disc", "tone": "d3", "at": [7, 2.5], "service": "clarify", "icon": "sagemaker",
        "here": "The step compares the model's approvals between the groups and explains its predictions with SHAP, the library Clarify itself was built on. DPPL is the gap in approval rates; disparate impact (DI) is their ratio. SHAP shows which features drive the gap.",
        "steps": [
          "DPPL = q'a - q'd: 0.81 - 0.58 = 0.23 (approval rates predicted for each group)",
          "DI = q'd / q'a: 0.58 / 0.81 = 0.72",
          "SHAP global importance: `account_age_days` and `postcode_cluster` lead",
          "SHAP by group: `postcode_cluster` lowers young applicants' scores far more, a proxy for age",
          "Metrics and SHAP plots are logged to MLflow"
        ],
        "code": {"title": "post-training metrics and SHAP", "src": "import shap\n\ndef post_training_bias(pred, facet):\n    \"\"\"DPPL and disparate impact (DI) on predicted labels.\"\"\"\n    qa, qd = pred[facet == \"a\"].mean(), pred[facet == \"d\"].mean()\n    return {\"DPPL\": qa - qd, \"DI\": qd / qa}\n\npred = (model.predict_proba(X_te)[:, 1] >= 0.5).astype(int)\nbias = post_training_bias(pred, f_te.to_numpy())   # DPPL 0.23, DI 0.72\n\nexplainer = shap.TreeExplainer(model)\nshap_values = explainer.shap_values(X_te)\nshap.summary_plot(shap_values, X_te, show=False)   # global importance"},
        "fit": [
          "Comparing DPL (data) with DPPL (model) shows whether the model widened the gap: 0.05 became 0.23",
          "SHAP gives both global importance and a reason for each single decision"
        ],
        "instead": [
          "Foundation models and generative AI: Amazon Bedrock Evaluations, not these tabular metrics"
        ]},
      {"id": "gate", "label": "Fairness gate", "sub": "ConditionStep", "shape": "slab", "tone": "bad", "at": [10.5, 2.5], "icon": "sagemaker",
        "info": "A condition step reads the post-training metrics. The shop's policy requires DI of at least 0.8; below that the pipeline fails with a message, and nothing is registered.",
        "steps": [
          "The evaluate step returns `{\"DI\": ..., \"DPPL\": ..., \"auc\": ...}`",
          "Condition: DI >= 0.8 and AUC >= 0.75",
          "True: register the model in Model Registry",
          "False: a Fail step stops the pipeline with the reason"
        ],
        "code": {"title": "the gate in SageMaker Pipelines", "src": "from sagemaker.mlops.workflow.function_step import step\nfrom sagemaker.mlops.workflow.condition_step import ConditionStep\nfrom sagemaker.mlops.workflow.fail_step import FailStep\nfrom sagemaker.mlops.workflow.pipeline import Pipeline\nfrom sagemaker.core.workflow.conditions import ConditionGreaterThanOrEqualTo\n\n@step(name=\"evaluate\")\ndef evaluate(model_uri):\n    ...   # post_training_bias() + SHAP + mlflow logging\n    return {\"DI\": di, \"DPPL\": dppl, \"auc\": auc}\n\nresult = evaluate(train_result)\ngate = ConditionStep(\n    name=\"fairness-gate\",\n    conditions=[\n        ConditionGreaterThanOrEqualTo(left=result[\"DI\"], right=0.8),\n        ConditionGreaterThanOrEqualTo(left=result[\"auc\"], right=0.75),\n    ],\n    if_steps=[register(train_result)],\n    else_steps=[FailStep(name=\"biased\", error_message=\"DI below 0.8\")],\n)\npipeline = Pipeline(name=\"instalments-train\", steps=[gate])"}},
      {"id": "mlflow", "label": "MLflow App", "sub": "metrics + SHAP plots", "shape": "disc", "tone": "d1", "at": [4.5, 8.5], "service": "mlflow", "icon": "sagemaker",
        "info": "Every run logs its parameters, the pre- and post-training bias metrics and the SHAP plots to a SageMaker AI MLflow App, so the risk team can compare runs and see why one model was rejected and the next approved.",
        "steps": [
          "Each pipeline step connects with the MLflow ARN (the `sagemaker-mlflow` plugin signs the calls)",
          "Bias metrics are logged as metrics, SHAP plots as artifacts",
          "Runs are compared side by side in the MLflow UI"
        ],
        "code": {"title": "logging the fairness results", "src": "import mlflow\n\nmlflow.set_tracking_uri(MLFLOW_ARN)   # pip install sagemaker-mlflow\nmlflow.set_experiment(\"instalments-fairness\")\n\nwith mlflow.start_run(run_name=\"no-postcode\"):\n    mlflow.log_metrics({\"CI\": 0.82, \"DPL\": 0.05,\n                        \"DPPL\": bias[\"DPPL\"], \"DI\": bias[\"DI\"]})\n    mlflow.log_figure(shap_fig, \"shap_summary.png\")"}},
      {"id": "registry", "label": "Model Registry", "sub": "only fair models", "shape": "cube", "tone": "accent", "at": [14, 2.5], "service": "model-registry", "icon": "sagemaker-model",
        "here": "Only a model that passed the fairness gate gets a version here, with its bias metrics attached. Its status starts as PendingManualApproval, and the risk team approves it.",
        "steps": [
          "The register step creates a new model package version",
          "Bias and accuracy metrics are attached to the version",
          "The risk team reviews the MLflow run and approves",
          "Approval can start the deployment pipeline"
        ],
        "code": {"title": "approving the version", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\nsm.update_model_package(\n    ModelPackageArn=PACKAGE_ARN,\n    ModelApprovalStatus=\"Approved\",\n    ApprovalDescription=\"DI 0.86, DPPL 0.09; postcode_cluster removed\",\n)"},
        "fit": [
          "A biased model cannot be deployed by accident: it never gets a version"
        ],
        "instead": [
          "Experiment history only, with no approval: MLflow tracking alone"
        ]}
    ],
    "flows": [
      {"id": "check", "kind": "retrieval", "path": ["data", "pre"]},
      {"id": "fit", "kind": "ingest", "path": ["data", "train"]},
      {"id": "evaluate", "kind": "ingest", "path": ["train", "post"]},
      {"id": "decide", "kind": "request", "path": ["post", "gate"]},
      {"id": "register", "kind": "response", "path": ["gate", "registry"]},
      {"id": "logpre", "kind": "logs", "path": ["pre", "mlflow"]},
      {"id": "logpost", "kind": "logs", "path": ["post", "mlflow"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Is the instalment model fair?",
        "caption": "The shop offers \"pay in 3 instalments\" on expensive bikes, and a model decides who qualifies. Customers under 25 complained that they are refused far more often. The risk team needs to know whether the data or the model is the cause, why individual applicants were refused, and a guarantee that no model with an unfair gap is ever deployed. SageMaker Clarify is no longer open to new customers, so the checks must be built another way.",
        "show": ["data", "registry"],
        "focus": ["data"],
        "flows": [],
        "callout": {"node": "data", "side": "right", "title": "Requirements", "lines": ["Measure bias in data and model", "Explain each decision", "Block unfair models", "Keep an audit trail"]}
      },
      {
        "kind": "what",
        "title": "Standard metrics, your own code",
        "caption": "Bias metrics are published formulas on counts. Pre-training metrics need only the data: class imbalance (CI) and difference in proportions of labels (DPL). Post-training metrics need predictions: difference in positive proportions in predicted labels (DPPL) and disparate impact (DI). AWS's guidance after Clarify is to compute them with pandas and scikit-learn, run SHAP directly, and do it inside SageMaker Pipelines with results in a SageMaker AI MLflow App.",
        "show": ["data", "pre", "train", "post"],
        "focus": ["pre", "post"],
        "flows": ["check", "fit", "evaluate"],
        "notes": {"pre": "CI = (na - nd) / (na + nd). DPL = qa - qd. No model needed.", "post": "DPPL = q'a - q'd. DI = q'd / q'a. Needs predictions."}
      },
      {
        "kind": "how",
        "title": "Measure, explain, gate",
        "caption": "The pipeline computes CI and DPL on the data, trains XGBoost on a split stratified by label and age group, then computes DPPL, DI and SHAP values on the test split. A condition step allows registration only when DI is at least 0.8 and AUC at least 0.75; otherwise a Fail step stops the run. Every number and plot goes to the MLflow App.",
        "show": "all",
        "focus": [],
        "flows": ["check", "fit", "evaluate", "decide", "register", "logpre", "logpost"],
        "callout": {"node": "gate", "side": "bottom", "title": "Policy", "lines": ["DI >= 0.8", "AUC >= 0.75", "Else: FailStep"]}
      },
      {
        "kind": "action",
        "title": "The postcode proxy",
        "caption": "The first run: CI 0.82 and DPL 0.05 in the data, but the model approves 81% of older applicants and only 58% of younger ones, so DPPL is 0.23 and DI is 0.72. The gate fails the run. SHAP by group shows `postcode_cluster` pulling young applicants down, because students cluster in a few areas. The team drops the feature and adds sample weights for the under-25 group. The next run reaches DI 0.86 with AUC 0.78 and is registered.",
        "show": "all",
        "focus": [],
        "flows": ["evaluate", "decide", "logpost"],
        "notes": {"post": "Run 1: DPPL 0.23, DI 0.72. SHAP: postcode_cluster is the main driver of the gap.", "gate": "Run 1 fails (DI 0.72 < 0.8). Run 2 passes with DI 0.86."},
        "callout": {"node": "post", "side": "bottom", "title": "Run 1 vs run 2", "lines": ["DI 0.72 -> 0.86", "DPPL 0.23 -> 0.09", "AUC 0.79 -> 0.78"]}
      },
      {
        "kind": "features",
        "title": "Text and images too",
        "caption": "The same metrics work for any data type once each record has a facet column. For product photos, compare label shares across metadata such as camera type or background; for reviews, across language. Fix under-represented groups with more data or augmentation. SHAP explains text and image models too: it attributes predictions to words or image regions, which is slower than TreeExplainer on trees.",
        "show": "all",
        "focus": ["pre", "post"],
        "flows": ["check", "evaluate"],
        "cards": [
          {"title": "Tabular", "text": "Facet = a column such as age band; CI, DPL, DPPL, DI on counts."},
          {"title": "Text", "text": "Facet from metadata such as language; augment rare groups with paraphrases."},
          {"title": "Images", "text": "Facet from metadata such as camera or setting; augment with flips, crops, lighting."},
          {"title": "SHAP", "text": "TreeExplainer for trees; other explainers for text and image models, more slowly."}
        ]
      },
      {
        "kind": "when",
        "title": "Which tool for which check",
        "caption": "For tabular bias and explanations, compute the metrics and SHAP in your pipeline and log them to MLflow. For foundation models, use Amazon Bedrock Evaluations. For blocking harmful content at run time in generative AI, use Amazon Bedrock Guardrails. For data correctness rather than fairness, use Glue Data Quality.",
        "show": "all",
        "focus": ["post", "gate"],
        "flows": [],
        "cards": [
          {"title": "pandas + SHAP in Pipelines", "text": "Tabular bias metrics and explanations, gated and logged to MLflow."},
          {"title": "Bedrock Evaluations", "text": "Evaluate foundation models: accuracy, robustness, toxicity, human review."},
          {"title": "Bedrock Guardrails", "text": "Runtime safety filters for prompts and responses."},
          {"title": "SageMaker Clarify", "text": "Did all of this, but is no longer open to new customers."}
        ]
      },
      {
        "kind": "recap",
        "title": "Fairness checks in one picture",
        "caption": "The pipeline computes CI and DPL on the applications, trains XGBoost on a split stratified by label and age group, then computes DPPL, DI and SHAP on the test split. A condition step blocks any model with DI below 0.8; models that pass are registered for the risk team's approval. Every metric and plot is logged to an MLflow App for the audit trail.",
        "show": "all",
        "focus": [],
        "flows": ["check", "fit", "evaluate", "decide", "register", "logpre", "logpost"]
      }
    ],
    "cheat": [
      ["Pre", "CI, DPL: data only"],
      ["Post", "DPPL, DI: needs predictions"],
      ["Explain", "SHAP: global + per decision"],
      ["Gate", "ConditionStep + FailStep"],
      ["Log", "SageMaker AI MLflow App"],
      ["Fix", "more data, reweight, drop proxies"],
      ["Clarify", "closed to new customers"]
    ],
    "links": [
      {"to": "imbalance-bias", "kind": "needs", "why": "Class imbalance and bias metrics, step by step."},
      {"to": "drift-detection", "kind": "next", "why": "Watching for bias and drift after deployment."},
      {"to": "least-privilege", "kind": "next", "why": "Who may approve a model version in the registry."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-availability-change.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-bias-metric-class-imbalance.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-data-bias-metric-true-label-imbalance.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-post-training-bias-metric-dppl.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-post-training-bias-metric-di.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-shapley-values.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines-step-decorator-create-pipeline.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-steps-types.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow-track-experiments.html"
    ]
  }
]);
