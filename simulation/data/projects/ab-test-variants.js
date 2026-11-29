addProjects([
  {
    "id": "ab-test-variants",
    "tag": "ML 19",
    "track": "ML",
    "domain": 4,
    "skills": ["4.1.4", "2.3.3"],
    "area": "A/B testing",
    "title": "A/B test two models",
    "subtitle": "Find out whether a new checkout add-on model really sells more: two production variants behind one endpoint, a 90/10 traffic split, outcomes joined to the variant that answered, and weights shifted without redeploying.",
    "level": "Intermediate",
    "minutes": 11,
    "chips": [
      {"label": "Service model", "value": "Multi-variant endpoint"},
      {"label": "Scaling", "value": "Per variant"},
      {"label": "You pay for", "value": "Both variants' instances"},
      {"label": "You manage", "value": "Weights, the analysis"}
    ],
    "zones": [
      {"id": "endpoint", "label": "ONE ENDPOINT", "from": [5.8, 0.1], "to": [11.7, 6.1], "tone": "d3", "labelAt": 0.3}
    ],
    "nodes": [
      {"id": "shoppers", "label": "Shoppers", "sub": "checkout page", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "At checkout, the shop suggests three add-ons for the basket, such as a bottle cage for a new frame or brake pads for a wheel set. About 9,000 orders a day see the suggestions.",
        "steps": [
          "Each checkout asks the endpoint for three add-ons",
          "The shopper adds one, several or none",
          "The outcome is known when the order is placed"
        ]},
      {"id": "app", "label": "Checkout service", "sub": "Lambda", "shape": "cube", "tone": "d2", "at": [3.5, 3], "service": "lambda", "icon": "lambda",
        "here": "The checkout function calls the endpoint and records which variant answered, taken from the `InvokedProductionVariant` field of the response. When the order is placed, it logs the variant together with the add-ons bought.",
        "steps": [
          "`InvokeEndpoint` without a target: the weights decide the variant",
          "Staff accounts send `TargetVariant` B to try the new model before the test",
          "Log `order_id`, `variant`, `addons_shown`, `addons_bought`, `addon_revenue`"
        ],
        "code": {"title": "call, then record the variant", "src": "import json, boto3\n\nsmr = boto3.client(\"sagemaker-runtime\")\n\ndef suggest(basket, staff=False):\n    \"\"\"Ask for add-ons and remember which model answered.\"\"\"\n    extra = {\"TargetVariant\": \"VariantB\"} if staff else {}\n    resp = smr.invoke_endpoint(EndpointName=\"checkout-addons\",\n                               ContentType=\"application/json\",\n                               Body=json.dumps(basket), **extra)\n    variant = resp[\"InvokedProductionVariant\"]\n    return json.loads(resp[\"Body\"].read()), variant"}},
      {"id": "ep", "label": "Endpoint", "sub": "2 production variants", "shape": "slab", "tone": "d3", "at": [7, 3], "service": "ab-testing", "icon": "sagemaker",
        "here": "One endpoint configuration holds two production variants with their own model, instance type and count. Each request goes to exactly one variant, chosen by weight, and that variant's answer is returned. CloudWatch reports invocations, latency and errors per variant.",
        "steps": [
          "VariantA: model v1, weight 9; VariantB: model v2, weight 1",
          "A variant's share is its weight divided by the sum of weights: 90% and 10%",
          "`UpdateEndpointWeightsAndCapacities` changes the split without a new deployment",
          "`TargetVariant` on a request overrides the weights for that request"
        ],
        "options": {"title": "Ways to compare models live", "items": [
          ["Production variants (A/B)", "Both models answer real users; compare business results. This project."],
          ["Shadow variant", "The new model gets a copy of traffic; its answers are never shown."],
          ["Canary deployment", "Replaces the old model gradually, with rollback alarms; not a comparison."]
        ]},
        "code": {"title": "two variants, 90/10", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\nsm.create_endpoint_config(\n    EndpointConfigName=\"checkout-addons-ab\",\n    ProductionVariants=[\n        {\"VariantName\": \"VariantA\", \"ModelName\": \"addons-xgb-v1\",\n         \"InstanceType\": \"ml.c6i.xlarge\", \"InitialInstanceCount\": 3,\n         \"InitialVariantWeight\": 9},\n        {\"VariantName\": \"VariantB\", \"ModelName\": \"addons-ranker-v2\",\n         \"InstanceType\": \"ml.c6i.xlarge\", \"InitialInstanceCount\": 1,\n         \"InitialVariantWeight\": 1},\n    ],\n)"},
        "fit": [
          "The question is a business outcome, such as add-on revenue, that only real users reveal",
          "Changing the split quickly as evidence comes in"
        ],
        "instead": [
          "Only latency and errors matter and users must not see the new model: a shadow test",
          "The new model is already approved and should simply replace the old one: a canary deployment"
        ]},
      {"id": "va", "label": "Variant A", "sub": "model v1 - 90%", "shape": "cube", "tone": "d3", "at": [10.5, 1], "icon": "sagemaker-model",
        "info": "The current model, a gradient-boosted classifier that scores each candidate add-on separately. It gets 90% of checkouts, so a weak new model can do little harm while the test runs.",
        "steps": [
          "3 instances for 90% of the traffic",
          "Baseline add-on conversion: 11.8% of orders"
        ]},
      {"id": "vb", "label": "Variant B", "sub": "model v2 - 10%", "shape": "cube", "tone": "accent", "at": [10.5, 5], "icon": "sagemaker-model",
        "info": "The new model ranks the add-ons for the whole basket together, so it avoids suggesting three similar items. It starts with 10% of checkouts and one instance.",
        "steps": [
          "1 instance for 10% of the traffic",
          "Same input and output format as v1, so the checkout code doesn't change"
        ]},
      {"id": "outcomes", "label": "Outcome log", "sub": "S3", "shape": "stack", "tone": "muted", "at": [3.5, -0.5], "icon": "s3-bucket",
        "info": "Every order writes one line: the variant that answered and what the shopper bought. This is the only place where the business result and the model are joined.",
        "steps": [
          "Partitioned by day, in Parquet",
          "About 9,000 rows a day",
          "Kept for 90 days for later analysis"
        ],
        "code": {"title": "one outcome row", "src": "{\"order_id\": \"O-883104\", \"variant\": \"VariantB\",\n \"addons_shown\": 3, \"addons_bought\": 1, \"addon_revenue_eur\": 24.90}"}},
      {"id": "athena", "label": "Athena", "sub": "compare variants", "shape": "disc", "tone": "d1", "at": [6, -4], "service": "athena", "icon": "athena",
        "here": "A daily SQL query compares the variants' conversion and add-on revenue per order. The team decided before the test how many orders each variant needs and uses a two-proportion test, so they don't stop at the first lucky day.",
        "steps": [
          "Conversion: share of orders with at least one add-on bought",
          "Revenue per order from add-ons",
          "Minimum sample fixed in advance: 8,000 orders per variant",
          "Two-proportion z-test at 95% confidence"
        ],
        "code": {"title": "the daily comparison", "src": "SELECT variant,\n       count(*)                                    AS orders,\n       avg(CASE WHEN addons_bought > 0 THEN 1.0 ELSE 0 END) AS conversion,\n       avg(addon_revenue_eur)                      AS revenue_per_order\nFROM checkout_outcomes\nWHERE dt >= date '2026-11-02'\nGROUP BY variant;"}}
    ],
    "flows": [
      {"id": "toA", "kind": "request", "path": ["shoppers", "app", "ep", "va"]},
      {"id": "toB", "kind": "request", "path": ["ep", "vb"]},
      {"id": "log", "kind": "ingest", "path": ["app", "outcomes"]},
      {"id": "analyse", "kind": "retrieval", "path": ["outcomes", "athena"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Better offline, better for sales?",
        "caption": "A new checkout add-on model ranks suggestions for the whole basket. Offline, its ranking metrics beat the current model, but offline metrics have fooled the team before: a model that looked better on historical data sold less. Before switching, they want to see real add-on sales from real shoppers, while limiting how many shoppers get the unproven model.",
        "show": ["shoppers", "va", "vb"],
        "focus": ["va", "vb"],
        "flows": [],
        "callout": {"node": "shoppers", "side": "right", "title": "Requirements", "lines": ["Measure real sales", "Limit exposure to v2", "Switch without redeploy", "Staff can try v2"]}
      },
      {
        "kind": "what",
        "title": "Production variants",
        "caption": "An endpoint can hold several production variants, each with its own model and instances. Weights in the endpoint configuration set each variant's share of requests; each request goes to one variant, which answers. `TargetVariant` sends a request to a chosen variant instead. CloudWatch reports invocations, latency and errors per variant, and `UpdateEndpointWeightsAndCapacities` changes the split while the endpoint keeps running.",
        "show": ["shoppers", "app", "ep", "va", "vb"],
        "focus": ["ep"],
        "flows": ["toA", "toB"],
        "callout": {"node": "vb", "side": "left", "title": "Weights 9 : 1", "lines": ["90% to Variant A", "10% to Variant B", "One answer per request"]}
      },
      {
        "kind": "how",
        "title": "Join the answer to the outcome",
        "caption": "The checkout service calls the endpoint and reads `InvokedProductionVariant` from the response. When the order is placed, it logs the variant with the add-ons bought to S3. A daily Athena query compares conversion and add-on revenue per variant. CloudWatch per-variant metrics show that v2 is not slower or failing more.",
        "show": "all",
        "focus": [],
        "flows": ["toA", "toB", "log", "analyse"],
        "notes": {"app": "Logs variant + add-ons bought for every order.", "athena": "Daily conversion and revenue per variant; decide only after 8,000 orders each."}
      },
      {
        "kind": "action",
        "title": "Three weeks of evidence",
        "caption": "Week 1 at 90/10: v2 reaches 6,300 orders with similar latency in CloudWatch. The team shifts to 50/50 with `UpdateEndpointWeightsAndCapacities`, raising B to three instances. By the end of week 2 each variant has over 30,000 orders: v1 converts 11.8% of orders, v2 13.6%, a difference well past the 95% threshold. In week 3 the weights become 0 and 1, and VariantA is removed from the next configuration.",
        "show": "all",
        "focus": [],
        "flows": ["toA", "toB", "analyse"],
        "notes": {"va": "Conversion 11.8%; weight 9 -> 1 -> 0.", "vb": "Conversion 13.6%, +EUR 0.41 add-on revenue per order."},
        "callout": {"node": "athena", "side": "right", "title": "After two weeks", "lines": ["A: 11.8% conversion", "B: 13.6% conversion", "Significant at 95%"]}
      },
      {
        "kind": "features",
        "title": "Running a fair test",
        "caption": "Decide the metric, the minimum sample and the significance test before starting, and don't stop when one day looks good. Start with a small share for the new model and raise it as confidence grows; weights and instance counts change without redeploying. Use `TargetVariant` for staff or specific segments, and keep those requests out of the analysis. Check both variants' latency and errors in CloudWatch: a faster page alone can change sales.",
        "show": "all",
        "focus": ["ep", "athena"],
        "flows": ["toA", "toB", "analyse"],
        "cards": [
          {"title": "Plan first", "text": "Metric, sample size and test fixed before the start."},
          {"title": "Shift weights", "text": "UpdateEndpointWeightsAndCapacities; no redeploy."},
          {"title": "TargetVariant", "text": "Route chosen users; exclude them from the analysis."},
          {"title": "Per-variant metrics", "text": "Invocations, latency, errors by VariantName."}
        ]
      },
      {
        "kind": "when",
        "title": "A/B test, shadow or canary",
        "caption": "Use production variants when you need business results from real users and both models may answer. Use a shadow test when users must not see the new model and only latency and errors matter. Use a canary deployment with rollback alarms to replace a model that is already approved. Offline evaluation on held-out data comes before all three.",
        "show": "all",
        "focus": ["ep"],
        "flows": [],
        "cards": [
          {"title": "A/B variants", "text": "Both answer; compare sales, clicks, revenue."},
          {"title": "Shadow test", "text": "Copy of traffic; answers discarded; no user impact."},
          {"title": "Canary", "text": "Gradual replacement, alarms, automatic rollback."},
          {"title": "Offline first", "text": "Held-out metrics decide what reaches users at all."}
        ]
      },
      {
        "kind": "recap",
        "title": "The A/B test in one picture",
        "caption": "Shoppers' checkouts reach one endpoint with two production variants, split by weight. The checkout service records which variant answered and logs it with the order's add-ons to S3, where Athena compares conversion and revenue. When v2 proved better, the weights moved from 90/10 to 50/50 to 0/100 without redeploying.",
        "show": "all",
        "focus": [],
        "flows": ["toA", "toB", "log", "analyse"]
      }
    ],
    "cheat": [
      ["A/B test", "production variants + weights"],
      ["Share", "weight / sum of weights"],
      ["Force a variant", "TargetVariant"],
      ["Who answered", "InvokedProductionVariant"],
      ["Change split", "UpdateEndpointWeightsAndCapacities"],
      ["Per variant", "CloudWatch VariantName"],
      ["No user impact", "shadow test instead"]
    ],
    "links": [
      {"to": "deploy-guardrails", "kind": "vs", "why": "Canary replacement compared with an A/B comparison."},
      {"to": "precision-recall", "kind": "needs", "why": "Offline metrics before any live test."},
      {"to": "drift-detection", "kind": "next", "why": "Keeping the winner healthy after the test."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/model-validation.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html",
      "https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ProductionVariant.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-test-endpoints.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html"
    ]
  }
]);
