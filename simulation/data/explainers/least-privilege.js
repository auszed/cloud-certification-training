addExplainers([
  {
    "id": "least-privilege",
    "domain": 4,
    "skills": ["4.3.2", "4.3.6", "3.2.4"],
    "title": "Least privilege and private networking",
    "subtitle": "Scope the execution role, enforce settings with IAM conditions, keep traffic private, and cut the container off the network.",
    "minutes": 15,
    "sprite": "shield",
    "intro": [
      "The bike-parts shop's training jobs read customer orders, and its endpoints return fraud scores. If one container is compromised, or a third-party model misbehaves, two things decide the damage: what that container may access, and where it can send data.",
      "Least privilege answers the first question. Give each job an execution role that reaches only its own data, and use IAM conditions so nobody can launch a job without the required settings. Private networking answers the second: VPC subnets and security groups, VPC endpoints instead of the internet, and network isolation for containers that should talk to no one.",
      "None of these settings changes the model. All of them change how much a single mistake can cost."
    ],
    "sections": [
      {
        "heading": "1. Least privilege",
        "widget": "secure-net",
        "steps": [
          {
            "title": "The wildcard role",
            "text": "The first training job got an execution role with `s3:*` on every resource, because it worked on the first try. Now that job, and anything running in its container, can read every bucket in the account, including HR and finance files.",
            "state": {"view": "role", "role": "wide"}
          },
          {
            "title": "Scope it to the job",
            "text": "The job needs to list and read its input, and write its output. Grant `s3:ListBucket` on the input bucket, `s3:GetObject` on the input prefix and `s3:PutObject` on the output path. Grant `kms:Decrypt` for encrypted input, and `kms:Encrypt` or `kms:CreateGrant` for the output and volume keys. Note that the managed `AmazonSageMakerFullAccess` policy allows S3 actions only on buckets whose names contain sagemaker or aws-glue.",
            "state": {"view": "role", "role": "scoped"}
          },
          {
            "title": "Enforce settings with condition keys",
            "text": "The security team wants every job to run in the approved subnets, isolated, with an encrypted volume. Rather than trust every notebook, add conditions to the data scientists' IAM policy: `sagemaker:VpcSubnets`, `sagemaker:NetworkIsolation` and `sagemaker:VolumeKmsKey`. A create request that does not match is denied. Try each request.",
            "state": {"view": "conditions", "req": "novpc"}
          }
        ]
      },
      {
        "heading": "2. A private network",
        "widget": "secure-net",
        "steps": [
          {
            "title": "Endpoints inside your VPC",
            "text": "Give the model a `VpcConfig` with private subnets in at least two Availability Zones and a security group. SageMaker AI places the endpoint's network interfaces there, so your security groups control what reaches it. The app calls `InvokeEndpoint` through an interface VPC endpoint (AWS PrivateLink) for the SageMaker AI Runtime. With private DNS on, the SDK code does not change.",
            "state": {"view": "vpc", "path": "invoke"}
          },
          {
            "title": "Reaching S3 without the internet",
            "text": "Private subnets have no internet route, so the container cannot reach its S3 artifacts until you add a VPC endpoint for S3. A gateway endpoint adds a route to the subnets' route tables. Gateway endpoints exist only for S3 and DynamoDB; other services use interface endpoints. A custom endpoint policy can restrict it to the shop's own buckets.",
            "state": {"view": "vpc", "path": "s3"}
          },
          {
            "title": "No way out",
            "text": "Without a NAT gateway, nothing in the private subnets reaches the internet. The same pattern protects Amazon Bedrock calls: interface endpoints exist for `bedrock-runtime`, `bedrock-agent-runtime` and the control plane, so prompts and responses stay on the AWS network.",
            "state": {"view": "vpc", "path": "out"}
          }
        ]
      },
      {
        "heading": "3. Lock the container",
        "widget": "secure-net",
        "steps": [
          {
            "title": "A third-party container",
            "text": "The shop buys a pretrained damage-detection model in a vendor's container. A VPC limits where traffic can go, but the container could still call anything the subnets allow.",
            "state": {"view": "isolation", "iso": false}
          },
          {
            "title": "Network isolation",
            "text": "Set `EnableNetworkIsolation` on the model or training job, and the container cannot make any outbound call, not even to S3. SageMaker AI still downloads the input and uploads the output for it, using the execution role. Then scan the image: Amazon ECR enhanced scanning uses Amazon Inspector and rescans when new CVEs appear. AWS Config checks settings continuously, and CloudTrail records who changed what.",
            "state": {"view": "isolation", "iso": true}
          }
        ]
      }
    ],
    "workflow": {
      "title": "Layers that limit the damage",
      "nodes": [
        {"id": "role", "label": "Execution role", "sub": "only its own data", "section": 1},
        {"id": "cond", "label": "IAM conditions", "sub": "VPC, isolation, KMS required", "section": 1},
        {"id": "vpc", "label": "VPC subnets", "sub": "two AZs, security groups", "section": 2},
        {"id": "pl", "label": "Interface endpoints", "sub": "PrivateLink to the APIs", "section": 2},
        {"id": "s3", "label": "S3 gateway endpoint", "sub": "with endpoint policy", "section": 2},
        {"id": "iso", "label": "Network isolation", "sub": "no outbound calls", "section": 3},
        {"id": "audit", "label": "Audit", "sub": "Config, CloudTrail, Inspector", "section": 3}
      ]
    },
    "services": [
      {"id": "sagemaker-execution-roles", "role": "Scoped to the job's input, output and keys."},
      {"id": "vpc-interface-endpoints", "role": "Private path to the SageMaker API and Runtime without the internet."},
      {"id": "network-isolation", "role": "Cuts the vendor container off from every network."},
      {"id": "aws-config", "role": "Flags endpoints and jobs that break the rules, such as a missing KMS key."},
      {"id": "cloudtrail", "role": "Records who created or changed each resource."},
      {"id": "amazon-inspector", "role": "Scans container images in Amazon ECR for vulnerabilities."},
      {"id": "macie", "role": "Finds sensitive data in the buckets the jobs read."},
      {"id": "bedrock-api-keys", "role": "Short-term keys for tools that can send only a bearer token."}
    ],
    "links": [
      {"to": "agents-tools", "kind": "needs", "why": "Agents and their tools need the same least-privilege treatment."},
      {"to": "inference-options", "kind": "needs", "why": "The endpoint types placed inside the VPC."},
      {"to": "guardrails-action", "kind": "vs", "why": "Guardrails protect what a model says; IAM and VPCs protect what it can reach."}
    ],
    "metrics": [
      {"name": "Config rule compliance", "measures": "Resources COMPLIANT or NON_COMPLIANT with rules such as `sagemaker-endpoint-configuration-kms-key-configured`.", "where": "AWS Config", "watch": "Any NON_COMPLIANT endpoint: fix it, then find out how it was created."},
      {"name": "`AccessDenied` events", "measures": "API calls refused by IAM.", "where": "AWS CloudTrail", "watch": "A burst from one role: misconfiguration, or someone probing."},
      {"name": "Image findings", "measures": "Known CVEs in training and inference images.", "where": "Amazon Inspector via Amazon ECR", "watch": "Critical findings on an image in use: rebuild and redeploy."},
      {"name": "Sensitive data findings", "measures": "Objects with PII or credentials.", "where": "Amazon Macie", "watch": "Findings in a training bucket: redact before training."},
      {"name": "Unused permissions", "measures": "Actions a role was granted but never used.", "where": "IAM last accessed information", "watch": "Remove them to shrink the role."}
    ],
    "examLens": [
      "Give a job access to its data: the SageMaker AI execution role, scoped to the input bucket, input prefix and output path. Never access keys in code.",
      "Force data scientists to use approved settings: IAM condition keys such as `sagemaker:VpcSubnets`, `sagemaker:NetworkIsolation` and `sagemaker:VolumeKmsKey`.",
      "Endpoint must reach resources in a private VPC: `VpcConfig` with subnets (at least two Availability Zones) and security groups.",
      "Call SageMaker or Bedrock from private subnets without internet access: interface VPC endpoints (AWS PrivateLink), private DNS on.",
      "A container in private subnets cannot read S3: add an S3 VPC endpoint; restrict it with an endpoint policy.",
      "Untrusted container code must not send data anywhere: network isolation (`EnableNetworkIsolation`). SageMaker still moves the S3 data.",
      "Continuous compliance checks on ML resources: AWS Config. Who made the change: AWS CloudTrail.",
      "Vulnerabilities in container images: Amazon Inspector through ECR enhanced scanning."
    ],
    "library": ["sagemaker-execution-roles", "vpc-interface-endpoints", "network-isolation", "aws-config", "cloudtrail", "amazon-inspector", "macie", "bedrock-api-keys"],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/security_iam_id-based-policy-examples.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/host-vpc.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/interface-vpc-endpoint.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/mkt-algo-model-internet-free.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html"
    ]
  }
]);
