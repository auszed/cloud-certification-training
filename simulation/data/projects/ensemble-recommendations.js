addProjects([
  {
    "id": "ensemble-recommendations",
    "tag": "ML 13",
    "track": "ML",
    "domain": 3,
    "skills": ["2.2.6", "3.1.2"],
    "area": "Ensembles and hosting",
    "title": "Ensemble recommendations",
    "subtitle": "Combine two models for better \"riders also bought\" suggestions: Factorization Machines finds candidates, an XGBoost re-ranker stacks on its score, and both run as one serial inference pipeline on a single endpoint.",
    "level": "Advanced",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Multi-container endpoint"},
      {"label": "Scaling", "value": "Endpoint instances"},
      {"label": "You pay for", "value": "Instance hours"},
      {"label": "You manage", "value": "Containers, order"}
    ],
    "zones": [
      {"id": "endpoint", "label": "ONE ENDPOINT, SERIAL", "from": [2.3, -1.2], "to": [11.7, 2.3], "tone": "d3", "labelAt": 0.3}
    ],
    "nodes": [
      {"id": "app", "label": "Product page", "sub": "shop backend", "shape": "cube", "tone": "d2", "at": [0, 3], "icon": "lambda",
        "info": "When a customer opens a product, the backend asks the endpoint for eight recommendations, sending the customer ID, the product and the basket. It needs an answer in under 100 ms.",
        "steps": [
          "One `InvokeEndpoint` call per product page view",
          "The pipeline runs all three containers on the same instance",
          "The answer is eight product IDs with scores"
        ],
        "code": {"title": "one call for the whole ensemble", "src": "import json, boto3\n\nsmr = boto3.client(\"sagemaker-runtime\")\n\nresp = smr.invoke_endpoint(\n    EndpointName=\"recs-ensemble\",\n    ContentType=\"application/json\",\n    Body=json.dumps({\"customer_id\": \"C-77120\", \"product_id\": \"P-29-WHEEL-02\",\n                     \"basket\": [\"P-TUBE-29\"]}),\n)\nprint(json.loads(resp[\"Body\"].read())[\"items\"][:8])"}},
      {"id": "prep", "label": "Features", "sub": "container 1", "shape": "cube", "tone": "d3", "at": [3.5, 1], "icon": "sagemaker",
        "info": "The first container turns the request into rows: one row per candidate product, with the customer's history, the product's category, price and stock. Its output becomes the next container's input.",
        "steps": [
          "Look up the 200 products most often bought with this product",
          "Build one row per (customer, candidate) pair",
          "Pass the rows to the Factorization Machines container"
        ],
        "code": {"title": "the pipeline model: three containers in order", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\nsm.create_model(\n    ModelName=\"recs-ensemble-v3\",\n    ExecutionRoleArn=ROLE_ARN,\n    Containers=[\n        {\"Image\": SKLEARN_IMAGE, \"ModelDataUrl\": PREP_TAR},     # 1 features\n        {\"Image\": FM_IMAGE,      \"ModelDataUrl\": FM_TAR},       # 2 candidates\n        {\"Image\": XGB_IMAGE,     \"ModelDataUrl\": RERANK_TAR},   # 3 re-rank\n    ],\n    InferenceExecutionConfig={\"Mode\": \"Serial\"},   # the default\n)"}},
      {"id": "fm", "label": "Factorization Machines", "sub": "container 2", "shape": "cube", "tone": "d3", "at": [7, 1], "icon": "sagemaker-model",
        "info": "The built-in Factorization Machines algorithm learns pairwise interactions between customers and products from sparse purchase data. It scores the 200 candidates, and its score becomes a feature for the next model.",
        "steps": [
          "Trained on one-hot customer and product IDs plus category, with `predictor_type` binary_classifier",
          "Scores how likely this customer is to buy each candidate",
          "Appends `fm_score` to each row and passes them on",
          "Good at sparse ID interactions, blind to price and stock"
        ],
        "code": {"title": "Factorization Machines hyperparameters", "src": "fm_hyperparameters = {\n    \"feature_dim\": \"412000\",      # one-hot customers + products + categories\n    \"num_factors\": \"64\",\n    \"predictor_type\": \"binary_classifier\",\n    \"epochs\": \"20\",\n    \"mini_batch_size\": \"1000\",\n}"}},
      {"id": "rerank", "label": "XGBoost re-ranker", "sub": "container 3", "shape": "cube", "tone": "accent", "at": [10.5, 1], "service": "xgboost", "icon": "sagemaker-model",
        "here": "The last container re-ranks the 200 candidates with XGBoost, using `fm_score` together with price, margin, stock and category. This is stacking: a second model learns how much to trust the first, and adds what it cannot see.",
        "steps": [
          "Features: `fm_score`, price ratio to the viewed product, stock, margin, category match",
          "Ranking objective: orders candidates by click-and-buy likelihood",
          "Drops out-of-stock items and returns the top 8",
          "Trained on out-of-fold FM scores, so it does not learn from leaked training scores"
        ],
        "code": {"title": "the re-ranker's training setup", "src": "rerank_hyperparameters = {\n    \"objective\": \"rank:pairwise\",\n    \"eval_metric\": \"ndcg@8\",\n    \"max_depth\": \"6\",\n    \"eta\": \"0.1\",\n    \"num_round\": \"400\",\n    \"early_stopping_rounds\": \"30\",\n}\n# Columns: label, fm_score, price_ratio, in_stock, margin, same_category, ...\n# Rows are grouped by page view (one query = one product page)"},
        "fit": [
          "The two models make different mistakes, so combining them beats either alone",
          "The cheap model narrows 40,000 products to 200; the richer model only ranks those"
        ],
        "instead": [
          "Two separate models chosen per request, not chained: Direct mode on a multi-container endpoint",
          "Many models with independent scaling: inference components"
        ]},
      {"id": "hist", "label": "Order history", "sub": "S3", "shape": "stack", "tone": "muted", "at": [3.5, 5.5], "icon": "s3-bucket",
        "info": "Two years of views, clicks and purchases. Both models train from it, but in two stages so the re-ranker never sees scores the first model produced on its own training rows.",
        "steps": [
          "Interactions for Factorization Machines",
          "Page-view groups with outcomes for the re-ranker",
          "Split by time: the last four weeks are the test set"
        ],
        "code": {"title": "split by time, not at random", "src": "cutoff = \"2026-10-31\"\ntrain = events[events[\"ts\"] < cutoff]\ntest = events[events[\"ts\"] >= cutoff]   # what happened after training"}},
      {"id": "stack", "label": "Stacking job", "sub": "out-of-fold scores", "shape": "cube", "tone": "d3", "at": [7, 5.5], "icon": "sagemaker-train",
        "info": "The pipeline trains Factorization Machines five times on different folds, scores each held-out fold, then trains the re-ranker on those out-of-fold scores. A final FM model on all data goes to production.",
        "steps": [
          "Split the training period into 5 folds",
          "Train FM on 4 folds, score the 5th; repeat for each fold",
          "Train XGBoost on the out-of-fold `fm_score` plus other features",
          "Retrain FM on all folds for serving"
        ],
        "options": {"title": "Ways to combine models", "items": [
          ["Stacking", "A meta-model learns from base models' predictions. This project."],
          ["Averaging / voting", "Simple mean of probabilities or majority vote; no extra training."],
          ["Cascade", "A cheap model handles easy cases; an expensive one only the rest, to cut cost."],
          ["Boosting / bagging", "Many weak learners in one algorithm, such as XGBoost or random forests."]
        ]},
        "code": {"title": "out-of-fold scores", "src": "import numpy as np\nfrom sklearn.model_selection import GroupKFold\n\noof = np.zeros(len(rows))\nfor tr, va in GroupKFold(n_splits=5).split(rows, groups=rows[\"customer_id\"]):\n    fm = train_fm(rows.iloc[tr])\n    oof[va] = fm.predict(rows.iloc[va])\nrows[\"fm_score\"] = oof            # what the re-ranker trains on"}}
    ],
    "flows": [
      {"id": "request", "kind": "request", "path": ["app", "prep", "fm", "rerank"]},
      {"id": "history", "kind": "ingest", "path": ["hist", "stack"]},
      {"id": "fmmodel", "kind": "private", "path": ["stack", "fm"]},
      {"id": "rrmodel", "kind": "private", "path": ["stack", "rerank"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Two models, two halves of the answer",
        "caption": "The \"riders also bought\" box on product pages uses a Factorization Machines model. It finds products that go together, but it happily recommends items that are out of stock or three times the price. A separate XGBoost model that knows price and stock cannot score 40,000 products per page view. The team wants the strengths of both in one answer, under 100 ms, without running two endpoints.",
        "show": ["app", "fm", "rerank"],
        "focus": ["fm", "rerank"],
        "flows": [],
        "callout": {"node": "app", "side": "right", "title": "Requirements", "lines": ["Better recommendations", "Respect price and stock", "Under 100 ms", "One endpoint to run"]}
      },
      {
        "kind": "what",
        "title": "Ensembles and multi-container endpoints",
        "caption": "An ensemble combines models that make different mistakes: averaging, voting, stacking a meta-model on their predictions, or a cascade where a cheap model narrows the work for an expensive one. A SageMaker multi-container endpoint hosts up to 15 containers on one endpoint. In Serial mode they form an inference pipeline, each container's output feeding the next; in Direct mode each container is invoked on its own.",
        "show": ["app", "prep", "fm", "rerank"],
        "focus": ["prep", "fm", "rerank"],
        "flows": ["request"],
        "callout": {"node": "fm", "side": "bottom", "title": "Serial pipeline", "lines": ["2 to 15 containers", "Output of one = input of next", "All on the same instance"]}
      },
      {
        "kind": "how",
        "title": "Candidates, then re-rank",
        "caption": "Container 1 builds rows for the 200 products most often bought together with the viewed one. Container 2, Factorization Machines, scores them and appends `fm_score`. Container 3, an XGBoost ranking model, re-ranks using that score plus price, stock and margin, and returns the top 8. Offline, a stacking job trains the re-ranker on out-of-fold FM scores so it never learns from leaked predictions.",
        "show": "all",
        "focus": [],
        "flows": ["request", "history", "fmmodel", "rrmodel"],
        "notes": {"stack": "5-fold out-of-fold FM scores train the re-ranker; a final FM on all data serves."}
      },
      {
        "kind": "action",
        "title": "One product page",
        "caption": "A customer views a 29-inch wheel with a tube already in the basket. Container 1 builds 200 candidate rows. Factorization Machines ranks a premium carbon wheel set highly, because similar customers bought it. The re-ranker sees it costs four times the viewed wheel and is out of stock, and moves tyres, rim tape and a valve tool to the top. Total latency: 38 ms. Over four test weeks, the ensemble's click-to-buy rate is 21% higher than FM alone.",
        "show": "all",
        "focus": [],
        "flows": ["request"],
        "notes": {"fm": "Top candidate: carbon wheel set (fm_score 0.91).", "rerank": "Carbon set dropped: out of stock, price ratio 4.1. Tyres, rim tape, valve tool on top."},
        "callout": {"node": "rerank", "side": "bottom", "title": "This request", "lines": ["200 candidates -> top 8", "38 ms end to end", "+21% click-to-buy vs FM"]}
      },
      {
        "kind": "features",
        "title": "Better, or cheaper",
        "caption": "Ensembles can raise accuracy, as here, or cut cost: a cascade lets a small model answer confident cases and calls a large one only for the rest. Serial pipelines keep containers on the same instance, so the hops add little latency. A pipeline model is immutable; to change a container, deploy a new pipeline model with UpdateEndpoint. Direct mode suits several independent models sharing one endpoint, invoked with `TargetContainerHostname`.",
        "show": "all",
        "focus": ["prep", "fm", "rerank"],
        "flows": ["request"],
        "cards": [
          {"title": "Stacking", "text": "Meta-model on base predictions; train it on out-of-fold scores."},
          {"title": "Cascade", "text": "Cheap model first; expensive model only when needed."},
          {"title": "Serial mode", "text": "Inference pipeline, 2 to 15 containers, one instance, one call."},
          {"title": "Direct mode", "text": "Up to 15 independent containers, chosen with TargetContainerHostname."}
        ]
      },
      {
        "kind": "when",
        "title": "Which hosting pattern",
        "caption": "Use a serial inference pipeline when steps must run in order on every request, such as features, then models. Use Direct mode on a multi-container endpoint for different frameworks or models invoked separately. Use inference components to host many models on shared instances with their own resources and scaling, down to zero copies. Use a multi-model endpoint for many similar models of the same framework loaded on demand. To orchestrate training and deployment steps, use SageMaker Pipelines.",
        "show": "all",
        "focus": ["prep", "fm", "rerank"],
        "flows": [],
        "cards": [
          {"title": "Serial inference pipeline", "text": "Containers chained per request; this project."},
          {"title": "Direct multi-container", "text": "Up to 15 different containers, each invoked by name."},
          {"title": "Inference components", "text": "Many models on shared instances, each scaled on its own."},
          {"title": "Multi-model endpoint", "text": "Thousands of same-framework models loaded on demand."}
        ]
      },
      {
        "kind": "recap",
        "title": "The ensemble in one picture",
        "caption": "A product page calls one endpoint. In a serial inference pipeline, container 1 builds candidate rows, Factorization Machines scores them, and an XGBoost re-ranker stacks on that score with price, stock and margin to return the top 8. Offline, a stacking job trains both models from order history using out-of-fold scores.",
        "show": "all",
        "focus": [],
        "flows": ["request", "history", "fmmodel", "rrmodel"]
      }
    ],
    "cheat": [
      ["Ensemble", "average, vote, stack, cascade"],
      ["Stacking", "train on out-of-fold scores"],
      ["Cut cost", "cheap model first, big one after"],
      ["Serial", "pipeline, 2-15 containers"],
      ["Direct", "TargetContainerHostname"],
      ["Many models", "inference components, MME"],
      ["Change it", "new pipeline model + UpdateEndpoint"]
    ],
    "links": [
      {"to": "inference-options", "kind": "needs", "why": "Real-time, serverless, async and batch hosting compared."},
      {"to": "endpoint-autoscaling", "kind": "next", "why": "Scaling the endpoint with page traffic."},
      {"to": "precision-recall", "kind": "vs", "why": "Ranking metrics differ from classification metrics."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/multi-container-endpoints.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/multi-container-create.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/multi-container-direct.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/inference-pipelines.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/fact-machines.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost_hyperparameters.html"
    ]
  }
]);
