addProjects([
  {
    "id": "safe-rollout",
    "tag": "ML 18",
    "track": "ML",
    "domain": 3,
    "skills": ["3.3.1", "2.3.3"],
    "area": "Safe deployment",
    "title": "Safe model rollout",
    "subtitle": "Ship trade-in price model v8 without risking v7's customers: a shadow test first, then a blue/green canary with a baking period, and CloudWatch alarms that roll back automatically.",
    "level": "Advanced",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Managed endpoint updates"},
      {"label": "Scaling", "value": "Blue + green fleets"},
      {"label": "You pay for", "value": "Both fleets while shifting"},
      {"label": "You manage", "value": "Alarms, shift policy"}
    ],
    "zones": [
      {"id": "bluegreen", "label": "BLUE / GREEN", "from": [5.8, -0.9], "to": [8.2, 6.9], "tone": "d3", "labelAt": 0}
    ],
    "nodes": [
      {"id": "client", "label": "Quote traffic", "sub": "trade-in form", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "The trade-in form from ML 14 asks the endpoint for about 20 quotes per second in the daytime. Customers must never see an error or a slow quote because a new model is being deployed.",
        "steps": [
          "Requests keep going to the same endpoint name during the whole rollout",
          "No client change is needed for any of the steps"
        ]},
      {"id": "ep", "label": "Endpoint", "sub": "trade-in-price", "shape": "slab", "tone": "d3", "at": [3.5, 3], "service": "deployment-guardrails", "icon": "sagemaker",
        "here": "Calling `UpdateEndpoint` with a new endpoint configuration and a `DeploymentConfig` turns on deployment guardrails. SageMaker AI builds a green fleet with v8 next to the blue fleet with v7, shifts traffic in the steps you choose, and watches your alarms.",
        "steps": [
          "New endpoint configuration with the same variant name, `AllTraffic`, and model v8",
          "`BlueGreenUpdatePolicy` with a `CANARY` traffic routing configuration",
          "`AutoRollbackConfiguration` lists the CloudWatch alarms to watch",
          "The execution role needs `cloudwatch:DescribeAlarms` on those alarms"
        ],
        "options": {"title": "Traffic shifting modes", "items": [
          ["All at once", "Shift all traffic to green in one step, then bake."],
          ["Canary", "A small part of green (at most 50%) gets traffic first, bakes, then the rest. This project."],
          ["Linear", "Shift in several equal steps, baking after each."],
          ["Rolling", "Replace capacity in batches of 5 to 50%, needing less extra capacity."]
        ]},
        "code": {"title": "a canary update with auto rollback", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\nsm.update_endpoint(\n    EndpointName=\"trade-in-price\",\n    EndpointConfigName=\"trade-in-price-v8\",       # same variant name, model v8\n    DeploymentConfig={\n        \"BlueGreenUpdatePolicy\": {\n            \"TrafficRoutingConfiguration\": {\n                \"Type\": \"CANARY\",\n                \"CanarySize\": {\"Type\": \"CAPACITY_PERCENT\", \"Value\": 25},\n                \"WaitIntervalInSeconds\": 600,           # baking period\n            },\n            \"TerminationWaitInSeconds\": 600,\n            \"MaximumExecutionTimeoutInSeconds\": 1800,\n        },\n        \"AutoRollbackConfiguration\": {\"Alarms\": [\n            {\"AlarmName\": \"v8-model-latency\"},\n            {\"AlarmName\": \"trade-in-5xx-errors\"},\n        ]},\n    },\n)"},
        "fit": [
          "A production endpoint that must stay up while the model changes",
          "Automatic rollback without someone watching dashboards"
        ],
        "instead": [
          "Comparing two models on live traffic for days, with both answering: production variants (A/B test)",
          "Marketplace containers or Inf1 instances: guardrails are not supported"
        ]},
      {"id": "shadow", "label": "Shadow variant", "sub": "v8, 50% copy", "shape": "cube", "tone": "d1", "at": [3.5, -1], "service": "shadow-testing", "icon": "sagemaker-model",
        "here": "Before any customer sees v8, a one-week shadow test copies half of the live requests to it. Only the production variant's answers are returned; v8's answers are discarded. The console dashboard compares the two variants' latency, errors and instance metrics side by side.",
        "steps": [
          "Production variant: v7, answers 100% of requests",
          "Shadow variant: v8 on its own instances, traffic sampling 50%",
          "Duration 7 days (the default; from 1 hour to 30 days)",
          "At the end the endpoint returns to how it was before the test"
        ],
        "code": {"title": "a shadow variant next to production (API form)", "src": "sm.create_endpoint_config(\n    EndpointConfigName=\"trade-in-price-shadow-v8\",\n    ProductionVariants=[{\n        \"VariantName\": \"AllTraffic\", \"ModelName\": \"trade-in-xgb-v7\",\n        \"InstanceType\": \"ml.c6i.xlarge\", \"InitialInstanceCount\": 2,\n        \"InitialVariantWeight\": 1}],\n    ShadowProductionVariants=[{\n        \"VariantName\": \"ShadowV8\", \"ModelName\": \"trade-in-xgb-v8\",\n        \"InstanceType\": \"ml.c6i.xlarge\", \"InitialInstanceCount\": 1,\n        \"InitialVariantWeight\": 1}],\n)\n# The console shadow test sets the traffic sampling percentage (50% here)\n# and the duration, and shows both variants on one dashboard."},
        "fit": [
          "Measuring a new model's latency and errors under real traffic with no customer impact"
        ],
        "instead": [
          "Measuring business outcomes such as conversions: an A/B test, because shadow answers are never shown"
        ]},
      {"id": "blue", "label": "Blue fleet", "sub": "model v7", "shape": "cube", "tone": "d3", "at": [7, 0.5], "icon": "sagemaker",
        "info": "The current fleet keeps serving most traffic during the canary and all of it if a rollback happens. SageMaker AI terminates it only after the green fleet has taken all traffic and the termination wait has passed.",
        "steps": [
          "Serves 75% of traffic during the canary bake",
          "Takes back 100% instantly on rollback",
          "Terminated 10 minutes after the final shift"
        ]},
      {"id": "green", "label": "Green fleet", "sub": "model v8", "shape": "cube", "tone": "accent", "at": [7, 5.5], "icon": "sagemaker",
        "info": "A full new fleet with v8. A 25% canary of its capacity receives traffic first; if the alarms stay quiet for the 10-minute bake, all traffic moves to it.",
        "steps": [
          "Provisioned at the same size as blue",
          "Canary: 25% of capacity gets traffic, then a 10-minute baking period",
          "Then the rest of the traffic shifts and a final bake runs",
          "Its metrics carry the `EndpointConfigName` dimension of the new configuration"
        ]},
      {"id": "alarms", "label": "Rollback alarms", "sub": "CloudWatch", "shape": "disc", "tone": "d1", "at": [10.5, 3], "icon": "cloudwatch-alarm",
        "info": "Two alarms decide whether v8 stays. One watches `ModelLatency` for the new endpoint configuration only; the other watches 5XX errors across the whole endpoint. If either goes into ALARM during a baking period, all traffic returns to blue.",
        "steps": [
          "`ModelLatency` p99 above 40 ms for 2 of 3 minutes, dimension `EndpointConfigName=trade-in-price-v8`",
          "`Invocation5XXErrors` above 5 per minute on the endpoint",
          "Alarms are active during baking periods",
          "A tripped alarm rolls back all traffic to the blue fleet"
        ],
        "code": {"title": "the latency alarm for the new fleet", "src": "import boto3\n\nboto3.client(\"cloudwatch\").put_metric_alarm(\n    AlarmName=\"v8-model-latency\",\n    Namespace=\"AWS/SageMaker\", MetricName=\"ModelLatency\",\n    Dimensions=[{\"Name\": \"EndpointName\", \"Value\": \"trade-in-price\"},\n                {\"Name\": \"VariantName\", \"Value\": \"AllTraffic\"},\n                {\"Name\": \"EndpointConfigName\", \"Value\": \"trade-in-price-v8\"}],\n    ExtendedStatistic=\"p99\", Period=60,\n    EvaluationPeriods=3, DatapointsToAlarm=2,\n    Threshold=40000,                      # microseconds = 40 ms\n    ComparisonOperator=\"GreaterThanThreshold\",\n    TreatMissingData=\"notBreaching\",\n)"}}
    ],
    "flows": [
      {"id": "live", "kind": "request", "path": ["client", "ep", "blue"]},
      {"id": "canary", "kind": "request", "path": ["ep", "green"]},
      {"id": "copy", "kind": "private", "path": ["ep", "shadow"]},
      {"id": "watch", "kind": "logs", "path": ["green", "alarms"]},
      {"id": "rollback", "kind": "alert", "path": ["alarms", "ep"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "A better model, a risky switch",
        "caption": "Trade-in price model v8 beats v7 offline: its mean error is 12% lower. But v8 adds new features, and the last time a model was swapped in place, a slow feature lookup made quotes time out for twenty minutes before anyone noticed. The team wants proof that v8 behaves under real traffic, a gradual switch, and an automatic way back.",
        "show": ["client", "ep", "blue"],
        "focus": ["ep"],
        "flows": ["live"],
        "callout": {"node": "client", "side": "right", "title": "Requirements", "lines": ["No customer impact", "Test on real traffic", "Gradual switch", "Automatic rollback"]}
      },
      {
        "kind": "what",
        "title": "Shadow tests and deployment guardrails",
        "caption": "A shadow variant receives a copy of a share of live requests, but its responses are never returned, so a new model can be measured on real traffic with no customer impact. Deployment guardrails update an endpoint blue/green: a new fleet is built, traffic shifts all at once, as a canary or linearly, each step bakes while CloudWatch alarms watch, and a tripped alarm sends all traffic back to the old fleet.",
        "show": ["client", "ep", "blue", "green", "shadow"],
        "focus": ["shadow", "green"],
        "flows": ["live", "copy", "canary"],
        "cards": [
          {"title": "Shadow variant", "text": "Copy of a share of requests; answers discarded."},
          {"title": "Blue/green", "text": "New fleet next to the old one; shift traffic between them."},
          {"title": "Baking period", "text": "Wait after each shift while alarms watch."},
          {"title": "Auto rollback", "text": "Any alarm in ALARM: all traffic back to blue."}
        ]
      },
      {
        "kind": "how",
        "title": "Shadow first, then canary",
        "caption": "Week one: a shadow variant with v8 gets 50% of requests copied, and the dashboard compares latency and errors with v7. Week two: `UpdateEndpoint` with a canary policy builds a green fleet, sends 25% of its capacity live traffic, and bakes for 10 minutes while two alarms watch v8's latency and the endpoint's errors. If they stay quiet, the rest shifts, bakes again, and blue is terminated after 10 minutes.",
        "show": "all",
        "focus": [],
        "flows": ["live", "copy", "canary", "watch", "rollback"],
        "notes": {"shadow": "7 days, 50% sampling; v8 answers discarded.", "alarms": "ModelLatency p99 > 40 ms on the v8 config; 5XX errors > 5/min."}
      },
      {
        "kind": "action",
        "title": "Rolled back, fixed, shipped",
        "caption": "The shadow week shows v8's p99 latency at 22 ms against v7's 18 ms, with no errors. The first canary starts on Tuesday at 10:00. Six minutes into the bake, a cache that was warm in the shadow test is cold on the new instances and p99 latency jumps to 65 ms: the latency alarm trips and all traffic is back on v7 within a minute. The team preloads the cache at container start and retries on Wednesday; both bakes pass and v8 takes all traffic at 10:31.",
        "show": "all",
        "focus": [],
        "flows": ["canary", "watch", "rollback"],
        "notes": {"alarms": "Tue 10:06: v8-model-latency in ALARM (p99 65 ms) -> rollback.", "green": "Wed: canary bake and final bake pass; 100% on v8 at 10:31."},
        "callout": {"node": "blue", "side": "right", "title": "Two attempts", "lines": ["Tue: alarm, rolled back", "Fix: warm the cache", "Wed: v8 at 100%"]}
      },
      {
        "kind": "features",
        "title": "Choosing the shift",
        "caption": "Canary sends a small slice first, at most 50% of the green fleet, which limits the impact of a bad model. Linear shifts in equal steps with a bake after each. All at once is simplest but exposes everyone. Rolling updates replace capacity in batches of 5 to 50%, so they need less spare capacity, but they don't support serverless or multi-variant endpoints. Alarms should watch the new fleet through its `EndpointConfigName` dimension.",
        "show": "all",
        "focus": ["ep", "alarms"],
        "flows": ["canary", "watch", "rollback"],
        "cards": [
          {"title": "Canary", "text": "Slice of up to 50% of green, bake, then the rest."},
          {"title": "Linear", "text": "Equal steps, such as 20% every 5 minutes."},
          {"title": "Rolling", "text": "Batches of 5-50% of capacity; less extra capacity."},
          {"title": "Alarms", "text": "Watch the new config's latency and endpoint errors."}
        ]
      },
      {
        "kind": "when",
        "title": "Which safety net",
        "caption": "Use a shadow test to measure a candidate's latency and errors on real traffic before any customer sees it. Use deployment guardrails with a canary or linear shift and auto rollback to replace a model in production. Use production variants for an A/B test when you need business results from both models, because both answer customers. Validate accuracy offline on held-out data first; none of these replaces that.",
        "show": "all",
        "focus": ["shadow", "ep"],
        "flows": [],
        "cards": [
          {"title": "Shadow test", "text": "Real traffic, no impact; operational metrics."},
          {"title": "Canary / linear", "text": "Gradual replacement with auto rollback."},
          {"title": "A/B variants", "text": "Both models answer; compare business outcomes."},
          {"title": "Offline evaluation", "text": "Held-out accuracy before any of the above."}
        ]
      },
      {
        "kind": "recap",
        "title": "Safe rollout in one picture",
        "caption": "Customers keep calling one endpoint. A shadow variant measured v8 on copied traffic for a week. Deployment guardrails then built a green fleet, sent it a 25% canary and baked while CloudWatch alarms watched latency and errors. The first attempt rolled back on its own; the fixed one shifted all traffic and retired the blue fleet.",
        "show": "all",
        "focus": [],
        "flows": ["live", "copy", "canary", "watch", "rollback"]
      }
    ],
    "cheat": [
      ["Shadow", "copy of traffic, answers dropped"],
      ["Shadow test", "1 hour to 30 days, default 7"],
      ["Blue/green", "UpdateEndpoint + DeploymentConfig"],
      ["Canary", "<= 50% of green, then bake"],
      ["Rollback", "AutoRollbackConfiguration alarms"],
      ["New fleet only", "EndpointConfigName dimension"],
      ["Rolling", "batches 5-50%, less capacity"]
    ],
    "links": [
      {"to": "deploy-guardrails", "kind": "needs", "why": "Canary, linear and rollback, interactively."},
      {"to": "endpoint-autoscaling", "kind": "vs", "why": "Capacity during a blue/green shift."},
      {"to": "drift-detection", "kind": "next", "why": "Watching the model after it is live."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-blue-green.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-blue-green-canary.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-blue-green-linear.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-rolling.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-configuration.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-exclusions.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/model-shadow-deployment.html"
    ]
  }
]);
