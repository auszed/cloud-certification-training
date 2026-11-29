addProjects([
  {
    "id": "audit-access",
    "tag": "ML 25",
    "track": "ML",
    "domain": 4,
    "skills": ["4.3.2", "4.3.3", "4.3.4", "4.3.5"],
    "area": "Access and audit",
    "title": "Audit and access",
    "subtitle": "Tighten who can do what with ML artifacts after a security review: least-privilege execution roles, guardrail conditions, tag-based access to models, CloudTrail for who did it, AWS Config for what is out of policy, and a methodical way to fix AccessDenied.",
    "level": "Advanced",
    "minutes": 13,
    "chips": [
      {"label": "Service model", "value": "IAM + audit services"},
      {"label": "Scaling", "value": "Account-wide"},
      {"label": "You pay for", "value": "Trails, data events, rules"},
      {"label": "You manage", "value": "Policies, rules, reviews"}
    ],
    "zones": [
      {"id": "audit", "label": "AUDIT", "from": [5.8, -2.1], "to": [11.7, 0.4], "tone": "d1", "labelAt": 1}
    ],
    "nodes": [
      {"id": "people", "label": "ML people", "sub": "3 personas", "shape": "users", "tone": "d4", "at": [0, 3],
        "info": "Data scientists experiment and train, MLOps engineers deploy, and auditors only read. Until the review, all of them used one role with `AmazonSageMakerFullAccess` and `s3:*`, so anyone could read any team's models or delete an endpoint.",
        "steps": [
          "Data scientists: notebooks, training jobs, their project's data",
          "MLOps engineers: models, endpoints, pipelines",
          "Auditors: read-only access to logs and configuration"
        ]},
      {"id": "roles", "label": "Execution roles", "sub": "one per job type", "shape": "slab", "tone": "d2", "at": [3.5, 3], "service": "sagemaker-execution-roles", "icon": "iam",
        "here": "Each job type gets its own execution role with only the actions and resources it needs, such as one role for pricing training jobs and another for endpoints. People can pass only the roles meant for them, and only to SageMaker AI. The first drafts came from IAM Access Analyzer, which generates a policy from the actions a role really used in CloudTrail.",
        "steps": [
          "Training role: read `s3://shop-ml/pricing/data/*`, write `.../models/*`, decrypt with the pricing key",
          "`iam:PassRole` only on `role/sm-pricing-*`, with `iam:PassedToService` = `sagemaker.amazonaws.com`",
          "Access Analyzer policy generation from 90 days of CloudTrail activity, then reviewed",
          "SageMaker Role Manager is no longer open to new customers, so roles are written as code"
        ],
        "code": {"title": "who may pass which role", "src": "{\n  \"Sid\": \"PassOnlyPricingRolesToSageMaker\",\n  \"Effect\": \"Allow\",\n  \"Action\": \"iam:PassRole\",\n  \"Resource\": \"arn:aws:iam::111122223333:role/sm-pricing-*\",\n  \"Condition\": {\"StringEquals\": {\"iam:PassedToService\": \"sagemaker.amazonaws.com\"}}\n}"},
        "fit": ["Each job can touch only its own data, keys and outputs"],
        "instead": ["Broad managed policies such as AmazonSageMakerFullAccess: fine to start, too wide for production"]},
      {"id": "guard", "label": "Guardrail conditions", "sub": "deny unsafe jobs", "shape": "slab", "tone": "d2", "at": [3.5, -1], "icon": "iam",
        "info": "Deny statements with SageMaker condition keys refuse jobs and models that skip the security settings, whatever other permissions a person has. A job without a VPC, a KMS volume key or network isolation can't even be created.",
        "steps": [
          "Deny `CreateTrainingJob` and `CreateModel` if `sagemaker:VpcSubnets` is missing",
          "Deny if `sagemaker:VolumeKmsKey` is missing",
          "Deny `CreateModel` unless `sagemaker:NetworkIsolation` is true for finance models",
          "Limit `sagemaker:InstanceTypes` to approved families"
        ],
        "code": {"title": "no training job without a volume key", "src": "{\n  \"Sid\": \"DenyTrainingWithoutVolumeKey\",\n  \"Effect\": \"Deny\",\n  \"Action\": [\"sagemaker:CreateTrainingJob\", \"sagemaker:CreateHyperParameterTuningJob\"],\n  \"Resource\": \"*\",\n  \"Condition\": {\"Null\": {\"sagemaker:VolumeKmsKey\": \"true\"}}\n}"}},
      {"id": "artifacts", "label": "Model artifacts", "sub": "tagged by project", "shape": "stack", "tone": "muted", "at": [7, 3], "icon": "s3-bucket",
        "info": "Models, model packages and endpoints carry a `project` tag. Policies compare it with the caller's own `project` tag, so the pricing team can describe, update or delete only pricing resources. Artifact buckets allow access only to the matching roles.",
        "steps": [
          "Tag-based access: `sagemaker:ResourceTag/project` must equal `aws:PrincipalTag/project`",
          "Bucket policies name the exact roles that may read each prefix",
          "Each project's KMS key policy lists only that project's roles",
          "Auditors get read-only `Describe*` and `List*` actions"
        ],
        "code": {"title": "touch only your project's resources", "src": "{\n  \"Effect\": \"Allow\",\n  \"Action\": [\"sagemaker:UpdateEndpoint\", \"sagemaker:DeleteEndpoint\",\n             \"sagemaker:DescribeModelPackage\"],\n  \"Resource\": \"*\",\n  \"Condition\": {\"StringEquals\": {\n    \"sagemaker:ResourceTag/project\": \"${aws:PrincipalTag/project}\"}}\n}"}},
      {"id": "trail", "label": "CloudTrail", "sub": "who did what", "shape": "disc", "tone": "d1", "at": [7, -1], "service": "cloudtrail", "icon": "cloudtrail",
        "here": "CloudTrail records every SageMaker AI API call with who made it. Event history keeps 90 days of management events; an organization trail keeps them in a locked S3 bucket for years. Invocations of endpoints are data events, logged only when you turn them on, at extra cost.",
        "steps": [
          "Management events such as `CreateModel` and `DeleteEndpoint`: logged by default",
          "Trail to S3 with Object Lock for long-term retention",
          "Data events for `AWS::SageMaker::Endpoint` record `InvokeEndpoint` calls, without request bodies",
          "Every access denied attempt is recorded with its error code"
        ],
        "code": {"title": "who deleted the endpoint?", "src": "import boto3\n\nct = boto3.client(\"cloudtrail\")\nevents = ct.lookup_events(LookupAttributes=[\n    {\"AttributeKey\": \"EventName\", \"AttributeValue\": \"DeleteEndpoint\"}],\n    MaxResults=10)\nfor e in events[\"Events\"]:\n    print(e[\"EventTime\"], e[\"Username\"], e[\"Resources\"])"}},
      {"id": "config", "label": "AWS Config", "sub": "compliance rules", "shape": "disc", "tone": "d1", "at": [10.5, -1], "service": "aws-config", "icon": "config",
        "here": "AWS Config records how ML resources are configured and evaluates managed rules against them. Any model without network isolation or a VPC, or any endpoint configuration without a KMS key, shows as NON_COMPLIANT and raises an alert.",
        "steps": [
          "`sagemaker-model-isolation-enabled`: network isolation on",
          "`sagemaker-model-in-vpc`: `VpcConfig` present",
          "`sagemaker-endpoint-configuration-kms-key-configured`: `KmsKeyId` set",
          "Config shows what changed and whether it complies; CloudTrail shows who changed it"
        ]}
    ],
    "flows": [
      {"id": "assume", "kind": "request", "path": ["people", "roles"]},
      {"id": "use", "kind": "private", "path": ["roles", "artifacts"]},
      {"id": "check", "kind": "private", "path": ["guard", "roles"]},
      {"id": "record", "kind": "logs", "path": ["roles", "trail"]},
      {"id": "evaluate", "kind": "logs", "path": ["artifacts", "config"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "One role for everything",
        "caption": "A security review of the ML platform found one shared role with `AmazonSageMakerFullAccess` and `s3:*` used by every data scientist, engineer and pipeline. Anyone could read any team's model artifacts, and last month an endpoint was deleted and nobody could say by whom. The team must move to least privilege, block insecure jobs, keep an audit trail and prove compliance continuously.",
        "show": ["people", "roles", "artifacts"],
        "focus": ["roles"],
        "flows": ["assume", "use"],
        "callout": {"node": "people", "side": "right", "title": "Findings", "lines": ["One over-wide role", "Cross-team model access", "Unknown deleter", "No compliance view"]}
      },
      {
        "kind": "what",
        "title": "Least privilege and audit",
        "caption": "Least privilege means each person and each job can do only what its task needs, on only its own resources. IAM policies with SageMaker condition keys enforce settings such as VPCs, KMS keys and network isolation. Tags let one policy limit each team to its own models. CloudTrail records who called which API. AWS Config records configurations and evaluates them against rules.",
        "show": "all",
        "focus": ["roles", "guard", "trail", "config"],
        "flows": ["assume", "check", "record", "evaluate"],
        "cards": [
          {"title": "Execution roles", "text": "One per job type, scoped to its data and keys."},
          {"title": "Condition keys", "text": "VpcSubnets, VolumeKmsKey, NetworkIsolation, InstanceTypes."},
          {"title": "CloudTrail", "text": "Who did what; data events for InvokeEndpoint."},
          {"title": "AWS Config", "text": "What is configured and whether it complies."}
        ]
      },
      {
        "kind": "how",
        "title": "Scope, block, record, check",
        "caption": "Access Analyzer drafts each execution role from 90 days of CloudTrail activity, and the team trims it further. People may pass only their roles, and only to SageMaker AI. Deny statements reject jobs without a VPC or KMS volume key. Tags limit each team to its own models and endpoints. An organization trail keeps every call, and AWS Config rules flag any model or endpoint configuration that drifts out of policy.",
        "show": "all",
        "focus": [],
        "flows": ["assume", "use", "check", "record", "evaluate"],
        "notes": {"guard": "Null condition on sagemaker:VolumeKmsKey denies unencrypted training.", "config": "Three managed rules for isolation, VPC and endpoint KMS keys."}
      },
      {
        "kind": "action",
        "title": "Debugging an AccessDenied",
        "caption": "After the change, a pricing training job fails: `AccessDenied ... is not authorized to perform: kms:Decrypt`. The message names the principal, so it's the execution role, not the person. CloudTrail shows the denied `Decrypt` on the pricing key. The role policy allows it, but the key policy did not list the new role: an implicit deny. Adding the role to the key policy fixes it. Separately, CloudTrail shows the endpoint deletion came from an old CI user, which is then removed.",
        "show": "all",
        "focus": [],
        "flows": ["use", "record"],
        "notes": {"trail": "Denied kms:Decrypt by role sm-pricing-train; DeleteEndpoint by old user ci-legacy.", "roles": "Role policy allowed Decrypt; the key policy did not list the role."},
        "callout": {"node": "people", "side": "bottom", "title": "Root cause", "lines": ["Principal: execution role", "Action: kms:Decrypt", "Key policy missing role"]}
      },
      {
        "kind": "features",
        "title": "A method for AccessDenied",
        "caption": "Read the message: it names the principal, action, resource and often the policy type. With an explicit deny, find that statement in an SCP, permissions boundary, identity, resource or session policy. Without one, something didn't allow it: check identity policy, resource policies such as key and bucket policies, conditions, and `iam:PassRole`. If a VPC endpoint policy denies it, the event may not appear in your own CloudTrail. Fix the narrowest policy, never by widening to `*`.",
        "show": "all",
        "focus": ["roles", "trail"],
        "flows": ["record"],
        "cards": [
          {"title": "Read the message", "text": "Principal, action, resource, policy type."},
          {"title": "Explicit deny?", "text": "SCP, boundary, identity, resource or session policy."},
          {"title": "Implicit deny?", "text": "Missing allow: key policy, bucket policy, PassRole."},
          {"title": "Check conditions", "text": "Tags, VPC endpoint, KMS encryption context."}
        ]
      },
      {
        "kind": "when",
        "title": "Which tool answers which question",
        "caption": "Who did it and when: CloudTrail. Is the resource configured as required: AWS Config. What does this role really need: IAM Access Analyzer policy generation. Can this team touch that model: tag-based IAM conditions and resource policies. Can anyone create an unencrypted job: deny statements with SageMaker condition keys.",
        "show": "all",
        "focus": ["trail", "config", "guard"],
        "flows": [],
        "cards": [
          {"title": "CloudTrail", "text": "Who, what, when, from where."},
          {"title": "AWS Config", "text": "Configuration history and compliance rules."},
          {"title": "Access Analyzer", "text": "Policies generated from real activity."},
          {"title": "Condition keys", "text": "Block jobs that skip security settings."}
        ]
      },
      {
        "kind": "recap",
        "title": "Access and audit in one picture",
        "caption": "People assume narrow roles and may pass only their own execution roles to SageMaker AI. Deny conditions block insecure jobs and models, and tags keep each team to its own artifacts. CloudTrail records every call, including endpoint invocations as data events, and AWS Config rules flag anything out of policy. AccessDenied errors are fixed by reading the message and correcting the narrowest policy.",
        "show": "all",
        "focus": [],
        "flows": ["assume", "use", "check", "record", "evaluate"]
      }
    ],
    "cheat": [
      ["Least privilege", "one execution role per job type"],
      ["Pass a role", "iam:PassRole + PassedToService"],
      ["Block insecure", "Deny + sagemaker:VolumeKmsKey"],
      ["Team isolation", "ResourceTag = PrincipalTag"],
      ["Who did it", "CloudTrail (90 days, or a trail)"],
      ["Invocations", "data events, off by default"],
      ["Compliance", "AWS Config managed rules"]
    ],
    "links": [
      {"to": "least-privilege", "kind": "needs", "why": "Scoping policies to actions and resources, interactively."},
      {"to": "genai-observability", "kind": "vs", "why": "Logging for generative AI calls instead of API audit."},
      {"to": "guardrails-action", "kind": "next", "why": "Controlling model output as well as access."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/security_iam_id-based-policy-examples.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/security_iam_service-with-iam.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/role-manager.html",
      "https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-policy-generation.html",
      "https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_access-denied.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/logging-using-cloudtrail.html",
      "https://docs.aws.amazon.com/config/latest/developerguide/sagemaker-model-isolation-enabled.html",
      "https://docs.aws.amazon.com/config/latest/developerguide/sagemaker-model-in-vpc.html",
      "https://docs.aws.amazon.com/config/latest/developerguide/sagemaker-endpoint-configuration-kms-key-configured.html"
    ]
  }
]);
