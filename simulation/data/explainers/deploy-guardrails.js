addExplainers([
  {
    "id": "deploy-guardrails",
    "domain": 3,
    "skills": ["3.3.1", "2.3.3"],
    "title": "Deployment guardrails and shadow tests",
    "subtitle": "Ship a new model version safely: shift traffic, bake, roll back, and test in the shadows first.",
    "minutes": 14,
    "sprite": "deploy",
    "intro": [
      "The bike-parts shop retrained its fraud model, and offline metrics look better. But offline data is not live traffic. A model that fails in production blocks real checkouts, and every minute it stays live costs orders.",
      "SageMaker AI gives you three tools. Shadow tests run a new version on a copy of live traffic, without users seeing its answers. A/B tests let real users see both versions. Deployment guardrails roll the winner out gradually, with CloudWatch alarms that roll it back automatically.",
      "In front of all of that sits a gate: SageMaker Model Registry, where only an approved version may start the deployment pipeline."
    ],
    "sections": [
      {
        "heading": "1. Test before users see it",
        "widget": "deploy-lab",
        "steps": [
          {
            "title": "A shadow variant",
            "text": "The new model is deployed as a shadow variant behind the production endpoint. Every request is copied to it, but only the production variant answers the customer. Compare latency, errors and outputs side by side. Here the shadow is faster but fails four times as often, so it is not ready. A shadow test can also check a container patch or a new instance type.",
            "state": {"view": "shadow", "test": "shadow"}
          },
          {
            "title": "An A/B test",
            "text": "A shadow test cannot show whether customers convert more, because nobody sees the new answers. For business metrics, run both versions as production variants with weights, here 90 and 10. Users see both, and CloudWatch reports each variant on its own. `TargetVariant` in `InvokeEndpoint` sends chosen requests, such as internal testers, to one variant.",
            "state": {"view": "shadow", "test": "ab"}
          }
        ]
      },
      {
        "heading": "2. Roll out with guardrails",
        "widget": "deploy-lab",
        "steps": [
          {
            "title": "Blue/green with a canary",
            "text": "A blue/green deployment builds a new (green) fleet next to the old (blue) one. With a canary, a small part of the green fleet takes traffic first, up to 50%. A baking period follows, during which CloudWatch alarms watch the green fleet. If they stay quiet, the rest of the traffic moves.",
            "state": {"view": "shift", "mode": "canary", "health": "good"}
          },
          {
            "title": "An alarm trips: automatic rollback",
            "text": "This time the new model throws 5XX errors. The alarm on `Invocation5XXErrors` trips during the canary's baking period, and all traffic moves back to the blue fleet. Only the canary's share of requests ever reached the bad model. Without an alarm, there is no automatic rollback.",
            "state": {"view": "shift", "mode": "canary", "health": "bad"}
          },
          {
            "title": "Linear and all at once",
            "text": "Linear shifting moves traffic in equal steps (10% to 50% each), each with its own baking period, so a problem can show up at any step. All at once moves everything in one step and relies on the baking period alone. Compare how much traffic each strategy exposes when the model is bad.",
            "state": {"view": "shift", "mode": "linear", "health": "bad"}
          },
          {
            "title": "Rolling: no second fleet",
            "text": "Blue/green needs a full second fleet during the update, which on large GPU instances may be costly or unavailable. A rolling deployment updates the existing fleet in batches of 5% to 50% of the instances, so only one extra batch is needed. Alarms and rollback work the same way.",
            "state": {"view": "shift", "mode": "rolling", "health": "good"}
          }
        ]
      },
      {
        "heading": "3. The approval gate",
        "widget": "deploy-lab",
        "steps": [
          {
            "title": "Registered, waiting",
            "text": "The training pipeline registers each new version in a model package group, with its metrics and lineage. Its status starts as `PendingManualApproval`. A condition step can register only versions whose evaluation metrics pass a threshold.",
            "state": {"view": "gate", "status": "PendingManualApproval"}
          },
          {
            "title": "Approved: deployment starts",
            "text": "A reviewer approves the version after reading the shadow test results. The status change emits a SageMaker Model Package State Change event in Amazon EventBridge. A rule starts the deployment pipeline, which updates the endpoint with a canary and rollback alarms. A rejected version never deploys, but it stays in the registry for the audit trail.",
            "state": {"view": "gate", "status": "Approved"}
          }
        ]
      }
    ],
    "workflow": {
      "title": "From a trained model to full traffic",
      "nodes": [
        {"id": "train", "label": "New version", "sub": "pipeline with condition step", "section": 3},
        {"id": "registry", "label": "Model Registry", "sub": "PendingManualApproval", "section": 3},
        {"id": "shadow", "label": "Shadow test", "sub": "copy of traffic", "section": 1},
        {"id": "ab", "label": "A/B test", "sub": "business metrics", "section": 1},
        {"id": "approve", "label": "Approve", "sub": "EventBridge event", "section": 3},
        {"id": "canary", "label": "Canary or linear", "sub": "blue/green", "section": 2},
        {"id": "bake", "label": "Baking period", "sub": "CloudWatch alarms", "section": 2},
        {"id": "full", "label": "Full traffic or rollback", "sub": "automatic", "section": 2}
      ]
    },
    "services": [
      {"id": "deployment-guardrails", "role": "Blue/green and rolling updates with baking periods and automatic rollback."},
      {"id": "shadow-testing", "role": "Runs the new version on a copy of live traffic with no user impact."},
      {"id": "ab-testing", "role": "Splits real traffic between production variants by weight."},
      {"id": "model-registry", "role": "Holds each version with its approval status, and gates deployment."},
      {"id": "sagemaker-realtime", "role": "The endpoint being updated."},
      {"id": "mlflow", "role": "Tracks the experiments behind each candidate version."}
    ],
    "links": [
      {"to": "inference-options", "kind": "needs", "why": "The endpoint types that these strategies update."},
      {"to": "endpoint-autoscaling", "kind": "vs", "why": "Auto scaling changes how many instances run; deployment changes what runs on them."},
      {"to": "drift-detection", "kind": "next", "why": "After rollout, watch whether live data drifts away from training data."}
    ],
    "metrics": [
      {"name": "`Invocation5XXErrors`", "measures": "Requests that failed in the model or the endpoint.", "where": "CloudWatch `AWS/SageMaker`, per variant", "watch": "The classic rollback alarm during baking."},
      {"name": "`ModelLatency`", "measures": "Time the model container takes, per variant.", "where": "CloudWatch `AWS/SageMaker`", "watch": "Shadow or green fleet slower than production: do not promote."},
      {"name": "`Invocation4XXErrors`", "measures": "Requests rejected because of their input, per variant.", "where": "CloudWatch `AWS/SageMaker`", "watch": "Up after a deployment: the new container expects a different input format."},
      {"name": "Output agreement", "measures": "How often the shadow's answer matches production's.", "where": "Captured shadow and production responses", "watch": "Large disagreement: find out which one is right before promoting."},
      {"name": "Business metric per variant", "measures": "Conversion, approvals or revenue by variant in an A/B test.", "where": "Your application's analytics", "watch": "The only measure of user impact; shadow tests cannot provide it."}
    ],
    "examLens": [
      "Validate a new model on live traffic with no user impact: a shadow test (a shadow variant gets a copy of requests; only production answers).",
      "Measure business impact of a new model on real users: an A/B test with production variants and weights. `TargetVariant` routes specific requests.",
      "Update an endpoint with automatic rollback: deployment guardrails with CloudWatch alarms watched during the baking period.",
      "Expose only a small share of traffic first: blue/green canary. Equal steps: linear. Everything at once with a bake: all at once.",
      "Large GPU fleet where a full second fleet is too costly or unavailable: a rolling deployment in batches.",
      "Only approved models may deploy: SageMaker Model Registry approval status, with the state change event in EventBridge starting CI/CD.",
      "Shadow = copy of traffic, users never see it. A/B = split of traffic, users see both versions."
    ],
    "library": ["deployment-guardrails", "shadow-testing", "ab-testing", "model-registry", "mlflow"],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-blue-green.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-rolling.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html"
    ]
  }
]);
