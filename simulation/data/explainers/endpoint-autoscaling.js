addExplainers([
  {
    "id": "endpoint-autoscaling",
    "domain": 3,
    "skills": ["3.2.6", "3.2.10"],
    "title": "Auto scaling endpoints",
    "subtitle": "Target tracking, the right metric for GPU and LLM endpoints, cooldowns, schedules and scaling to zero.",
    "minutes": 14,
    "sprite": "deploy",
    "intro": [
      "The bike-parts shop's fraud model runs on a SageMaker AI real-time endpoint. Traffic is quiet at night, peaks at lunch, and spikes when a newsletter goes out. A fixed fleet sized for the spike wastes money all night, and a fleet sized for the night falls over at lunch.",
      "Application Auto Scaling adds and removes instances for you. You register the endpoint variant as a scalable target with a minimum and a maximum, and attach a policy. Target tracking keeps one CloudWatch metric near a value you choose. Step scaling and scheduled actions cover the cases target tracking cannot.",
      "The hard part is choosing that metric. A metric that counts requests per minute works for millisecond models. It misleads on a GPU endpoint that streams 20-second answers from a large language model."
    ],
    "sections": [
      {
        "heading": "1. Target tracking",
        "widget": "scale-sim",
        "steps": [
          {
            "title": "Keep a metric near a target",
            "text": "Here each instance handles about 100 invocations per minute. The policy tracks `InvocationsPerInstance` at 70, so the fleet keeps 30% headroom. Auto scaling creates the CloudWatch alarms and works out how many instances to add or remove. The blue line is capacity, and the red bars are times when traffic exceeded it.",
            "state": {"view": "track", "target": 70, "cool": 4}
          },
          {
            "title": "A greedy target",
            "text": "Raise the target to 120. It is cheaper, but each instance is asked to do more than it can, so every peak overloads the fleet. Load-test the model first (SageMaker Inference Recommender helps) to learn what one instance can sustain, then set the target below it.",
            "state": {"view": "track", "target": 120, "cool": 4}
          },
          {
            "title": "Cooldown periods",
            "text": "After each scaling activity a cooldown slows the next one, so the fleet does not flap. The default is 300 seconds for both scale-out and scale-in. If instances come and go too often during spiky traffic, increase it. If capacity arrives too late, decrease it. Compare a short and a long scale-in cooldown on the same day.",
            "state": {"view": "track", "target": 70, "cool": 1}
          }
        ]
      },
      {
        "heading": "2. The right metric for GPUs and LLMs",
        "widget": "scale-sim",
        "steps": [
          {
            "title": "Invocations per minute misleads",
            "text": "The shop's support model streams answers that take 20 seconds each on a GPU instance. A burst of customers arrives. `InvocationsPerInstance` reports once a minute and counts each long request only once, so it looks calm while requests queue up. The policy reacts late, or never.",
            "state": {"view": "metric", "metric": "inv"}
          },
          {
            "title": "Concurrent requests, every 10 seconds",
            "text": "The high-resolution metrics `ConcurrentRequestsPerModel` (per model) and `ConcurrentRequestsPerCopy` (per inference component copy) report every 10 seconds. They count requests being processed and requests queued inside the container, and a streamed response counts until its last token. Target tracking on them sees the burst first: use the predefined metric types `SageMakerVariantConcurrentRequestsPerModelHighResolution` or `SageMakerInferenceComponentConcurrentRequestsPerCopyHighResolution`.",
            "state": {"view": "metric", "metric": "conc"}
          },
          {
            "title": "GPU utilization",
            "text": "`GPUUtilization` and `GPUMemoryUtilization` in the `/aws/sagemaker/Endpoints` namespace show how busy the accelerators are, from 0 to 100 per GPU (0 to 400 on four GPUs). You can track them with a custom metric policy. They are useful for sizing, but a fully busy GPU looks the same whether 2 or 20 requests wait behind it. With inference components, the normalized versions range from 0 to 100.",
            "state": {"view": "metric", "metric": "gpu"}
          }
        ]
      },
      {
        "heading": "3. Schedules and zero instances",
        "widget": "scale-sim",
        "steps": [
          {
            "title": "Known peaks: scheduled actions",
            "text": "The shop knows the newsletter goes out at 9 AM. A scheduled action raises the minimum capacity at 8 AM and lowers it at 6 PM, one time or on a recurring schedule. Target tracking keeps deciding in between. Scaling triggered by a metric always lags behind the first requests, and a schedule does not.",
            "state": {"view": "zero", "mode": "schedule"}
          },
          {
            "title": "Nights at zero",
            "text": "An internal endpoint is idle all night. If it hosts inference components, it can scale in to zero instances: set `MinInstanceCount` to 0 in the variant's managed instance scaling, and the components' minimum copy count to 0. Coming back needs a step scaling policy and a CloudWatch alarm on `NoCapacityInvocationFailures`. Provisioning takes several minutes, and requests fail until it finishes. Without inference components, the minimum capacity is at least 1.",
            "state": {"view": "zero", "mode": "zero"}
          }
        ]
      }
    ],
    "workflow": {
      "title": "Setting up endpoint auto scaling",
      "nodes": [
        {"id": "target", "label": "Scalable target", "sub": "variant or inference component", "section": 1},
        {"id": "limits", "label": "Min and max capacity", "sub": "min 1, or 0 with components", "section": 1},
        {"id": "metric", "label": "Pick the metric", "sub": "invocations, concurrency, GPU", "section": 2},
        {"id": "policy", "label": "Target tracking policy", "sub": "target value, cooldowns", "section": 1},
        {"id": "schedule", "label": "Scheduled actions", "sub": "known peaks", "section": 3},
        {"id": "zero", "label": "Step scaling from zero", "sub": "NoCapacityInvocationFailures alarm", "section": 3},
        {"id": "test", "label": "Load test", "sub": "Inference Recommender", "section": 1}
      ]
    },
    "services": [
      {"id": "endpoint-auto-scaling", "role": "Application Auto Scaling policies, limits and scheduled actions for the endpoint."},
      {"id": "sagemaker-realtime", "role": "The endpoint whose instances or inference component copies are scaled."},
      {"id": "inference-recommender", "role": "Load-tests the model so the target value matches what one instance sustains."},
      {"id": "sagemaker-serverless", "role": "The alternative when traffic is intermittent and you would rather not manage scaling."},
      {"id": "sagemaker-async", "role": "Asynchronous endpoints scale on their queue backlog and can also go to zero."}
    ],
    "links": [
      {"to": "inference-options", "kind": "needs", "why": "Which endpoint type you are scaling, and when serverless fits better."},
      {"to": "deploy-guardrails", "kind": "next", "why": "Roll out a new model version on the scaled fleet."},
      {"to": "genai-observability", "kind": "vs", "why": "Amazon Bedrock scales for you; there you watch throttles and quotas instead."}
    ],
    "metrics": [
      {"name": "`InvocationsPerInstance`", "measures": "Requests per instance per minute, the predefined `SageMakerVariantInvocationsPerInstance`.", "where": "CloudWatch `AWS/SageMaker`", "watch": "Fine for fast models. For long or streamed requests it understates load."},
      {"name": "`ConcurrentRequestsPerModel`, `ConcurrentRequestsPerCopy`", "measures": "Requests in process or queued in the container, every 10 seconds.", "where": "CloudWatch `AWS/SageMaker`", "watch": "The better target for LLM and other long-running GPU requests."},
      {"name": "`GPUUtilization`, `GPUMemoryUtilization`", "measures": "Accelerator use, 0 to 100 per GPU; normalized versions for inference components.", "where": "CloudWatch `/aws/sagemaker/Endpoints`", "watch": "Pinned at the maximum: the instance is saturated, but the queue length is unknown."},
      {"name": "`CPUUtilization`, `MemoryUtilization`", "measures": "Instance CPU and memory use, usable in a custom metric policy.", "where": "CloudWatch `/aws/sagemaker/Endpoints`", "watch": "High CPU with low invocations: preprocessing in the container is heavy."},
      {"name": "`NoCapacityInvocationFailures`", "measures": "Requests that arrived while the endpoint had no instances.", "where": "CloudWatch `AWS/SageMaker`", "watch": "The alarm that starts scale-out from zero."},
      {"name": "`ModelLatency`", "measures": "Time the model container takes to respond.", "where": "CloudWatch `AWS/SageMaker`", "watch": "Rising during peaks: scaling is too slow or the target too high."}
    ],
    "examLens": [
      "Most endpoints: a target tracking policy on `SageMakerVariantInvocationsPerInstance`. Auto scaling creates and manages the alarms.",
      "LLM or long-running GPU requests that scale too late: target tracking on the high-resolution concurrency metrics (`ConcurrentRequestsPerModel`, or `ConcurrentRequestsPerCopy` for inference components), reported every 10 seconds.",
      "Scale on a resource metric such as CPU or GPU utilization: a target tracking policy with a custom metric from `/aws/sagemaker/Endpoints`.",
      "Instances flap in and out during spiky traffic: increase the cooldown (default 300 seconds). Capacity arrives too late: decrease it.",
      "Known daily peaks: scheduled actions that raise the minimum capacity in advance, combined with target tracking.",
      "Scale a real-time endpoint to zero: it must host inference components, with `MinInstanceCount` 0. Scaling out from zero needs a step scaling policy and an alarm on `NoCapacityInvocationFailures`.",
      "Minimum capacity is at least 1 for a variant without inference components; there is no enforced maximum.",
      "Manual scale-out: raise the minimum. Manual scale-in: lower the maximum."
    ],
    "library": ["endpoint-auto-scaling", "sagemaker-realtime", "inference-recommender", "sagemaker-serverless", "sagemaker-async"],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-policy.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-add-code-define.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-zero-instances.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html"
    ]
  }
]);
