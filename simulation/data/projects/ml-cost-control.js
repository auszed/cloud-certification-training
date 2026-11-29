addProjects([
  {
    "id": "ml-cost-control",
    "tag": "ML 24",
    "track": "ML",
    "domain": 4,
    "skills": ["4.2.5", "4.2.6", "4.2.4"],
    "area": "Cost management",
    "title": "ML cost control",
    "subtitle": "ML spend doubled in a quarter and nobody knew why: tag everything, find the waste in Cost Explorer, cap each project with AWS Budgets, and pick the right purchasing option for each workload: Spot, Savings Plans, right-sizing or shutting down.",
    "level": "Intermediate",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Cost management tools"},
      {"label": "Scaling", "value": "Per account and tag"},
      {"label": "You pay for", "value": "Little: mostly free tools"},
      {"label": "You manage", "value": "Tags, budgets, choices"}
    ],
    "zones": [
      {"id": "act", "label": "WORKLOADS", "from": [9.3, -2.4], "to": [11.7, 5.4], "tone": "d3", "labelAt": 0}
    ],
    "nodes": [
      {"id": "teams", "label": "ML teams", "sub": "3 projects", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "Three teams share one AWS account: pricing, recommendations and forecasting. The monthly bill for SageMaker AI rose from 19,000 to 38,000 USD in one quarter, and each team believed the increase was someone else's.",
        "steps": [
          "Training jobs, endpoints and Studio apps from all teams in one account",
          "No consistent tags, so the bill shows only service totals",
          "Finance wants a limit per project and an early warning"
        ]},
      {"id": "studio", "label": "Studio apps", "sub": "idle shutdown", "shape": "cube", "tone": "d1", "at": [3.5, -0.5], "icon": "sagemaker",
        "info": "Notebooks on GPU instances were left running over weekends. SageMaker AI idle shutdown stops JupyterLab and Code Editor apps when they have been idle for a set time; it is configured for each app type.",
        "steps": [
          "Idle shutdown for JupyterLab and Code Editor, 60 minutes, set in the domain",
          "Default instance for notebooks: CPU; GPU only on request",
          "Saved about 2,900 USD in the first month"
        ]},
      {"id": "tags", "label": "Cost allocation tags", "sub": "project, team, env", "shape": "slab", "tone": "d2", "at": [3.5, 3],
        "info": "Every training job, endpoint, model and Studio space now carries `project`, `team` and `env` tags, enforced in the CI/CD templates. The tag keys are activated as user-defined cost allocation tags, so the bill can be split by them.",
        "steps": [
          "Tags set in CloudFormation templates and SDK calls, never by hand",
          "Activate the keys in Billing and Cost Management",
          "New tag keys can take up to 24 hours to appear, and up to 24 more to activate",
          "Only costs after activation are split by the tag"
        ],
        "code": {"title": "tags on every job and endpoint", "src": "tags = [{\"Key\": \"project\", \"Value\": \"trade-in-price\"},\n        {\"Key\": \"team\", \"Value\": \"pricing\"},\n        {\"Key\": \"env\", \"Value\": \"prod\"}]\n\nsm.create_training_job(..., Tags=tags)\nsm.create_endpoint(EndpointName=\"trade-in-price\",\n                   EndpointConfigName=\"trade-in-price-v9\", Tags=tags)"}},
      {"id": "ce", "label": "Cost Explorer", "sub": "group by project", "shape": "disc", "tone": "d1", "at": [7, 3], "service": "cost-explorer", "icon": "cost-explorer",
        "here": "Grouping SageMaker AI costs by the `project` and `env` tags and by usage type showed where the money went: idle development endpoints, on-demand training, an oversized production endpoint and steady production usage without a commitment.",
        "steps": [
          "Group by tag `project`, filter service SageMaker AI",
          "Then group by usage type: training, hosting, Studio",
          "Savings Plans recommendations from the last 30 days of usage",
          "Forecast of the next months for the budget"
        ],
        "code": {"title": "cost by project, last month", "src": "import boto3\n\nce = boto3.client(\"ce\")\nresp = ce.get_cost_and_usage(\n    TimePeriod={\"Start\": \"2026-10-01\", \"End\": \"2026-11-01\"},\n    Granularity=\"MONTHLY\", Metrics=[\"UnblendedCost\"],\n    Filter={\"Dimensions\": {\"Key\": \"SERVICE\", \"Values\": [\"Amazon SageMaker\"]}},\n    GroupBy=[{\"Type\": \"TAG\", \"Key\": \"project\"},\n             {\"Type\": \"TAG\", \"Key\": \"env\"}],\n)\nfor g in resp[\"ResultsByTime\"][0][\"Groups\"]:\n    print(g[\"Keys\"], g[\"Metrics\"][\"UnblendedCost\"][\"Amount\"])"}},
      {"id": "budgets", "label": "AWS Budgets", "sub": "per project", "shape": "disc", "tone": "d1", "at": [7, -0.5], "service": "aws-budgets", "icon": "budgets",
        "here": "Each project has a monthly cost budget filtered by its `project` tag. Alerts go out at 80% of forecasted spend, and at 100% of actual spend a budget action attaches a deny policy that stops the team's role from starting new training jobs until someone approves more.",
        "steps": [
          "Monthly cost budget per project tag, such as 9,000 USD for pricing",
          "Alert at 80% forecasted, by email and SNS",
          "Action at 100% actual: apply an IAM policy denying `sagemaker:CreateTrainingJob`",
          "Cost Anomaly Detection watches for unusual spend nobody set a limit for"
        ],
        "code": {"title": "a project budget with a forecast alert", "src": "import boto3\n\nboto3.client(\"budgets\").create_budget(\n    AccountId=\"111122223333\",\n    Budget={\"BudgetName\": \"pricing-ml-monthly\", \"BudgetType\": \"COST\",\n            \"TimeUnit\": \"MONTHLY\",\n            \"BudgetLimit\": {\"Amount\": \"9000\", \"Unit\": \"USD\"},\n            \"CostFilters\": {\"TagKeyValue\": [\"user:project$trade-in-price\"]}},\n    NotificationsWithSubscribers=[{\n        \"Notification\": {\"NotificationType\": \"FORECASTED\",\n                         \"ComparisonOperator\": \"GREATER_THAN\", \"Threshold\": 80},\n        \"Subscribers\": [{\"SubscriptionType\": \"SNS\", \"Address\": FINOPS_TOPIC_ARN}]}],\n)"}},
      {"id": "training", "label": "Training jobs", "sub": "Spot + checkpoints", "shape": "cube", "tone": "d3", "at": [10.5, 0.2], "service": "managed-spot-training", "icon": "sagemaker-train",
        "here": "Most training runs nightly and can wait. Managed Spot Training runs them on spare capacity at a lower price; checkpoints to S3 let interrupted jobs resume instead of starting over.",
        "steps": [
          "`EnableManagedSpotTraining` with `MaxWaitTimeInSeconds` above `MaxRuntimeInSeconds`",
          "Checkpoints every epoch to S3",
          "Urgent retrains keep on-demand capacity",
          "Training cost on these jobs fell 64%"
        ]},
      {"id": "endpoints", "label": "Production endpoints", "sub": "right-sized + Savings Plan", "shape": "cube", "tone": "accent", "at": [10.5, 4.2], "service": "sagemaker-savings-plans", "icon": "sagemaker",
        "here": "Production endpoints run all day, every day. First they were right-sized: one used 8% CPU on `ml.m5.4xlarge`, and a load test showed `ml.c6i.xlarge` met the latency target. Then a one-year SageMaker AI Savings Plan, sized from Cost Explorer's recommendation, covers the steady base.",
        "steps": [
          "Right-size first: CloudWatch CPU and an Inference Recommender load test",
          "Development endpoints: deleted at 19:00 by a schedule, or moved to Serverless Inference",
          "SageMaker AI Savings Plan, 1 year, no upfront, for the steady hourly base",
          "Compute Savings Plans do not cover SageMaker AI instances"
        ],
        "options": {"title": "Purchasing options", "items": [
          ["On-demand", "No commitment; spiky or short-lived work."],
          ["Managed Spot", "Interruptible training with checkpoints; much cheaper."],
          ["SageMaker AI Savings Plans", "1 or 3 years for steady usage; all, partial or no upfront."],
          ["Serverless / scale to zero", "Pay nothing while idle; cold starts."]
        ]}}
    ],
    "flows": [
      {"id": "tag", "kind": "logs", "path": ["teams", "tags"]},
      {"id": "analyse", "kind": "logs", "path": ["tags", "ce"]},
      {"id": "cap", "kind": "alert", "path": ["budgets", "teams"]},
      {"id": "spot", "kind": "response", "path": ["ce", "training"]},
      {"id": "commit", "kind": "response", "path": ["ce", "endpoints"]},
      {"id": "idle", "kind": "response", "path": ["tags", "studio"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "The bill doubled",
        "caption": "The SageMaker AI bill grew from 19,000 to 38,000 USD a month in one quarter. Three teams share the account, nothing is consistently tagged, and each team is sure the growth came from someone else. Finance wants to know where the money goes, a limit per project with early warnings, and lower costs without slowing the teams down.",
        "show": ["teams", "training", "endpoints"],
        "focus": ["teams"],
        "flows": [],
        "callout": {"node": "teams", "side": "right", "title": "Requirements", "lines": ["Cost per project", "Limits and warnings", "Cut waste", "Keep teams fast"]}
      },
      {
        "kind": "what",
        "title": "Cost management tools",
        "caption": "Cost allocation tags split the bill by your own keys, such as project, once activated. Cost Explorer shows costs over 13 months, grouped by service, usage type or tag, with forecasts and Savings Plans recommendations. AWS Budgets alerts on actual or forecasted spend and can run actions. Cost Anomaly Detection flags unusual spend. Purchasing options decide the price of each workload.",
        "show": ["teams", "tags", "ce", "budgets"],
        "focus": ["tags", "ce", "budgets"],
        "flows": ["tag", "analyse", "cap"],
        "cards": [
          {"title": "Tags", "text": "project, team, env; activate as cost allocation tags."},
          {"title": "Cost Explorer", "text": "Group by tag; forecasts; Savings Plans advice."},
          {"title": "Budgets", "text": "Forecast and actual alerts; IAM or SCP actions."},
          {"title": "Anomaly Detection", "text": "ML-based alerts on unusual spend."}
        ]
      },
      {
        "kind": "how",
        "title": "See, cap, then optimize",
        "caption": "CI/CD templates tag every job, endpoint and app with project, team and env, and the keys are activated for billing. Cost Explorer grouped by those tags shows the waste. Each project gets a budget with an 80% forecast alert and a deny action at 100%. Then each workload gets the right option: Spot for training, idle shutdown for Studio, right-sizing and a Savings Plan for production endpoints.",
        "show": "all",
        "focus": [],
        "flows": ["tag", "analyse", "cap", "spot", "commit", "idle"],
        "notes": {"ce": "Grouped by project and env: idle dev endpoints, on-demand training, one oversized endpoint.", "budgets": "80% forecast alert; deny CreateTrainingJob at 100% actual."}
      },
      {
        "kind": "action",
        "title": "From 38,000 to 21,500 USD",
        "caption": "Cost Explorer shows dev endpoints costing 7,400 USD a month while almost never invoked; a 19:00 schedule deletes them, saving 5,100. Spot with checkpoints cuts training by 64%, saving 4,800. Idle shutdown on Studio saves 2,900. Right-sizing one endpoint from `ml.m5.4xlarge` to `ml.c6i.xlarge` saves 1,900, and a one-year Savings Plan on the remaining steady base saves 1,800 more. Next month's bill: 21,500 USD.",
        "show": "all",
        "focus": [],
        "flows": ["spot", "commit", "idle"],
        "notes": {"endpoints": "Right-sizing -1,900; Savings Plan -1,800; dev endpoints off at night -5,100.", "training": "Managed Spot with checkpoints: -64%, -4,800 USD."},
        "callout": {"node": "teams", "side": "bottom", "title": "Monthly savings", "lines": ["Dev endpoints: -5,100", "Spot training: -4,800", "Studio idle: -2,900", "Right-size + SP: -3,700"]}
      },
      {
        "kind": "features",
        "title": "Choosing the purchasing option",
        "caption": "Optimize before you commit: delete idle resources and right-size first, or a Savings Plan locks in waste. Use Managed Spot for training that can be interrupted and resumed from checkpoints. Use a SageMaker AI Savings Plan for the steady hourly base of production; Compute Savings Plans don't cover SageMaker AI. Use serverless or scale to zero for traffic with idle gaps. Budgets filtered by tag keep each project within its limit.",
        "show": "all",
        "focus": ["training", "endpoints", "budgets"],
        "flows": ["spot", "commit", "cap"],
        "cards": [
          {"title": "Right-size first", "text": "Utilization plus a load test before committing."},
          {"title": "Spot", "text": "Training with checkpoints; set MaxWait > MaxRuntime."},
          {"title": "Savings Plans", "text": "SageMaker AI plan for the steady base, 1 or 3 years."},
          {"title": "Idle to zero", "text": "Schedules, idle shutdown, serverless."}
        ]
      },
      {
        "kind": "when",
        "title": "Which tool for which question",
        "caption": "Use Cost Explorer to find out where money goes and what to commit to. Use AWS Budgets to set limits and alert or act before they are exceeded. Use Cost Anomaly Detection to catch surprises nobody budgeted for. Use cost allocation tags so all of them can split costs by project. Use the purchasing options to lower the price of what remains.",
        "show": "all",
        "focus": ["ce", "budgets"],
        "flows": [],
        "cards": [
          {"title": "Cost Explorer", "text": "Analyze, forecast, Savings Plans advice."},
          {"title": "AWS Budgets", "text": "Limits, alerts, automatic actions."},
          {"title": "Anomaly Detection", "text": "Unexpected spend, by email or SNS."},
          {"title": "Tags", "text": "The key that splits every report by project."}
        ]
      },
      {
        "kind": "recap",
        "title": "Cost control in one picture",
        "caption": "Tags on every resource let Cost Explorer split the bill by project and show the waste. AWS Budgets caps each project with forecast alerts and a deny action. Spot training, idle shutdown, right-sized endpoints and a SageMaker AI Savings Plan brought the monthly bill from 38,000 to 21,500 USD.",
        "show": "all",
        "focus": [],
        "flows": ["tag", "analyse", "cap", "spot", "commit", "idle"]
      }
    ],
    "cheat": [
      ["Split the bill", "activated cost allocation tags"],
      ["Find waste", "Cost Explorer group by tag"],
      ["Limit + warn", "AWS Budgets, forecast alerts"],
      ["Enforce", "budget action: IAM policy / SCP"],
      ["Training", "Managed Spot + checkpoints"],
      ["Steady endpoints", "SageMaker AI Savings Plan"],
      ["Commit last", "right-size and delete idle first"]
    ],
    "links": [
      {"to": "genai-cost", "kind": "vs", "why": "Cost levers for foundation models instead of instances."},
      {"to": "endpoint-autoscaling", "kind": "needs", "why": "Paying for capacity only when traffic needs it."},
      {"to": "inference-options", "kind": "next", "why": "Serverless and async options that idle at no cost."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html",
      "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/activating-tags.html",
      "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html",
      "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html",
      "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-controls.html",
      "https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/studio-updated-idle-shutdown.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html"
    ]
  }
]);
