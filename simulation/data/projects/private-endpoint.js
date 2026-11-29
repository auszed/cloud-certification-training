addProjects([
  {
    "id": "private-endpoint",
    "tag": "ML 23",
    "track": "ML",
    "domain": 4,
    "skills": ["3.2.4", "4.3.6"],
    "area": "Network security",
    "title": "Private endpoint",
    "subtitle": "Host the partner credit-limit model so that no traffic touches the internet: the endpoint runs in private subnets of a VPC, callers reach it through an interface VPC endpoint, the container is network-isolated, and data at rest uses a customer managed KMS key.",
    "level": "Advanced",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Endpoint in your VPC"},
      {"label": "Scaling", "value": "Endpoint instances"},
      {"label": "You pay for", "value": "Instances, VPC endpoints"},
      {"label": "You manage", "value": "Subnets, SGs, policies, keys"}
    ],
    "zones": [
      {"id": "vpc", "label": "PRIVATE VPC, NO INTERNET", "from": [-1.2, -1.9], "to": [8.4, 4.4], "tone": "d2", "labelAt": 0}
    ],
    "nodes": [
      {"id": "caller", "label": "Credit service", "sub": "Lambda in the VPC", "shape": "cube", "tone": "d2", "at": [0, 2.5], "service": "lambda", "icon": "lambda",
        "here": "The finance team's function runs in two private subnets with no NAT gateway and no internet gateway. It calls the endpoint with the normal SDK code: because private DNS is enabled on the VPC endpoint, the usual runtime hostname resolves to private IP addresses inside the VPC.",
        "steps": [
          "Attached to private subnets in two Availability Zones",
          "Its security group `sg-credit-fn` allows outbound HTTPS only",
          "Execution role: `sagemaker:InvokeEndpoint` on this endpoint only",
          "No code change: private DNS makes `runtime.sagemaker` resolve to the VPC endpoint"
        ],
        "code": {"title": "the same call as anywhere", "src": "import json, boto3\n\nsmr = boto3.client(\"sagemaker-runtime\")   # resolves privately via the VPC endpoint\n\ndef handler(event, context):\n    \"\"\"Score a partner's credit limit without leaving the VPC.\"\"\"\n    resp = smr.invoke_endpoint(EndpointName=\"partner-credit\",\n                               ContentType=\"text/csv\", Body=event[\"row\"])\n    return {\"limit_eur\": float(resp[\"Body\"].read())}"}},
      {"id": "vpce", "label": "Runtime VPC endpoint", "sub": "interface endpoint", "shape": "slab", "tone": "d2", "at": [3.5, 2.5], "service": "vpc-interface-endpoints", "icon": "vpc-endpoints",
        "here": "An interface VPC endpoint (AWS PrivateLink) for the SageMaker AI Runtime puts network interfaces in the private subnets. Its security group accepts HTTPS only from the credit function, and its endpoint policy allows invoking only the `partner-credit` endpoint.",
        "steps": [
          "For the SageMaker AI Runtime (`runtime.sagemaker.eu-central-1.amazonaws.com`), private DNS on",
          "Enabled in every Availability Zone where callers run",
          "Security group `sg-vpce`: inbound 443 from `sg-credit-fn` only",
          "Endpoint policy: `sagemaker:InvokeEndpoint` on `partner-credit` only",
          "IAM condition `aws:SourceVpce` denies invocations that don't come through it"
        ],
        "options": {"title": "VPC endpoint types", "items": [
          ["Interface endpoint", "Private IPs in your subnets for an AWS API, such as SageMaker AI Runtime or KMS."],
          ["Gateway endpoint", "Route-table entry for S3 or DynamoDB only; no extra network interfaces."],
          ["NAT gateway", "General outbound internet from private subnets; not needed here."]
        ]},
        "code": {"title": "deny calls that bypass the VPC endpoint", "src": "{\n  \"Effect\": \"Deny\",\n  \"Action\": \"sagemaker:InvokeEndpoint\",\n  \"Resource\": \"arn:aws:sagemaker:eu-central-1:111122223333:endpoint/partner-credit\",\n  \"Condition\": {\"StringNotEquals\": {\"aws:SourceVpce\": \"vpce-0a1b2c3d4e5f67890\"}}\n}"},
        "fit": ["Callers inside a VPC that must reach SageMaker AI without the internet"],
        "instead": ["Callers on the internet: API Gateway in front, with authorization and throttling"]},
      {"id": "ep", "label": "Private endpoint", "sub": "VPC + isolation", "shape": "cube", "tone": "accent", "at": [7, 2.5], "service": "network-isolation", "icon": "sagemaker",
        "here": "The model is created with a `VpcConfig` of two private subnets in different Availability Zones and a security group, so the endpoint's network interfaces sit in the VPC. `EnableNetworkIsolation` blocks every outbound call from the container, including to S3; SageMaker AI itself downloads the artifact with the execution role.",
        "steps": [
          "`VpcConfig`: at least two subnets in different Availability Zones, even with one instance",
          "Security group `sg-endpoint`: inbound only from the VPC endpoint's group",
          "`EnableNetworkIsolation: true`: no outbound network, no AWS credentials in the container",
          "The execution role needs the `ec2:` network interface permissions to attach to the VPC"
        ],
        "code": {"title": "a model in the VPC, isolated", "src": "import boto3\n\nsm = boto3.client(\"sagemaker\")\n\nsm.create_model(\n    ModelName=\"partner-credit-v3\",\n    ExecutionRoleArn=ROLE_ARN,\n    PrimaryContainer={\"Image\": XGBOOST_IMAGE,\n                      \"ModelDataUrl\": \"s3://shop-finance-ml/credit/v3/model.tar.gz\"},\n    VpcConfig={\"Subnets\": [\"subnet-0aa1...\", \"subnet-0bb2...\"],   # two AZs\n               \"SecurityGroupIds\": [\"sg-endpoint\"]},\n    EnableNetworkIsolation=True,\n)\nsm.create_endpoint_config(\n    EndpointConfigName=\"partner-credit-v3\",\n    KmsKeyId=FINANCE_KEY_ARN,             # encrypts the instance storage volume\n    ProductionVariants=[{\"VariantName\": \"AllTraffic\", \"ModelName\": \"partner-credit-v3\",\n                         \"InstanceType\": \"ml.c6i.large\", \"InitialInstanceCount\": 2}],\n)"},
        "fit": [
          "Regulated data where traffic must stay private and the container must not call out"
        ],
        "instead": [
          "A container that must fetch data from S3 or call other services itself: VPC endpoints for those services, without network isolation"
        ]},
      {"id": "s3gw", "label": "S3 gateway endpoint", "sub": "artifact bucket", "shape": "slab", "tone": "muted", "at": [7, -1], "icon": "s3-bucket",
        "info": "The model artifacts live in a finance bucket encrypted with the customer managed key. A gateway VPC endpoint gives the VPC a private route to S3, and the bucket policy refuses requests that don't come through it.",
        "steps": [
          "Gateway endpoint for S3 added to the private route tables",
          "Bucket policy: deny unless `aws:SourceVpce` is the gateway endpoint",
          "Default encryption SSE-KMS with the finance key and S3 Bucket Keys"
        ],
        "code": {"title": "bucket policy: only through the VPC", "src": "{\n  \"Effect\": \"Deny\",\n  \"Principal\": \"*\",\n  \"Action\": \"s3:*\",\n  \"Resource\": [\"arn:aws:s3:::shop-finance-ml\", \"arn:aws:s3:::shop-finance-ml/*\"],\n  \"Condition\": {\"StringNotEquals\": {\"aws:SourceVpce\": \"vpce-0s3gw1234567890\"}}\n}"}},
      {"id": "kms", "label": "KMS key", "sub": "finance CMK", "shape": "disc", "tone": "d1", "at": [10.5, 2.5], "service": "kms", "icon": "kms",
        "here": "One customer managed key protects the model artifacts in S3 and the storage volume of each endpoint instance. Its key policy allows only the endpoint's execution role and the finance admins, so even an account administrator without that permission can't read the model.",
        "steps": [
          "`KmsKeyId` on the endpoint configuration encrypts the instance storage volume",
          "Not allowed with Nitro instances that have local instance storage, which hardware encrypts",
          "Key policy grants `kms:Decrypt` to the execution role",
          "Every use of the key is recorded in CloudTrail"
        ]}
    ],
    "flows": [
      {"id": "invoke", "kind": "private", "path": ["caller", "vpce", "ep"]},
      {"id": "artifact", "kind": "private", "path": ["s3gw", "ep"]},
      {"id": "decrypt", "kind": "private", "path": ["kms", "ep"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Finance data stays inside",
        "caption": "The shop extends credit to partner workshops, and a model suggests each partner's limit from their payment history. Auditors require that requests never cross the internet, that the model container can't send data anywhere, and that model files are encrypted with a key the finance team controls. Today the model runs on a public endpoint called over the internet.",
        "show": ["caller", "ep"],
        "focus": ["ep"],
        "flows": [],
        "callout": {"node": "caller", "side": "right", "title": "Requirements", "lines": ["No internet path", "Container can't call out", "Finance-owned key", "Only one caller"]}
      },
      {
        "kind": "what",
        "title": "Endpoints inside a VPC",
        "caption": "A SageMaker AI model can take a `VpcConfig` with subnets and security groups, so its endpoint attaches to your VPC. Callers in the VPC reach the SageMaker AI Runtime through an interface VPC endpoint (AWS PrivateLink). Network isolation blocks all outbound calls from the container. Security groups decide which components may talk to each other; endpoint and bucket policies decide what may be done through them.",
        "show": ["caller", "vpce", "ep"],
        "focus": ["vpce", "ep"],
        "flows": ["invoke"],
        "cards": [
          {"title": "VpcConfig", "text": "Two or more subnets in different AZs, plus security groups."},
          {"title": "Interface endpoint", "text": "Private IPs for SageMaker AI Runtime; private DNS."},
          {"title": "Network isolation", "text": "No outbound calls, no credentials in the container."},
          {"title": "Security groups", "text": "Only the caller may reach the VPC endpoint."}
        ]
      },
      {
        "kind": "how",
        "title": "Every hop is private",
        "caption": "The credit function runs in private subnets with no NAT or internet gateway. Its SDK call resolves through private DNS to the runtime interface endpoint, whose security group accepts only that function and whose policy allows only this endpoint. The endpoint runs in two subnets in two Availability Zones with network isolation on. Artifacts come from S3 through a gateway endpoint, encrypted with the finance KMS key, which also encrypts the instance volumes.",
        "show": "all",
        "focus": [],
        "flows": ["invoke", "artifact", "decrypt"],
        "notes": {"vpce": "SG: 443 from sg-credit-fn only. Policy: InvokeEndpoint on partner-credit.", "ep": "Two subnets, two AZs; EnableNetworkIsolation true."}
      },
      {
        "kind": "action",
        "title": "Two failures, then green",
        "caption": "First deploy: `CreateModel` fails because the execution role lacks `ec2:CreateNetworkInterface`; adding the documented `ec2:` permissions fixes it. Then the credit function times out: the VPC endpoint was enabled in only one Availability Zone and the function ran in the other. After enabling it in both, calls return in 18 ms. A test from a laptop with valid credentials is denied by the `aws:SourceVpce` condition, as intended.",
        "show": "all",
        "focus": [],
        "flows": ["invoke"],
        "notes": {"ep": "Fix 1: execution role gets ec2 network interface permissions.", "vpce": "Fix 2: endpoint enabled in both AZs. Laptop call denied by aws:SourceVpce."},
        "callout": {"node": "vpce", "side": "bottom", "title": "Troubleshooting", "lines": ["Role lacked ec2:CreateNetworkInterface", "Endpoint missing in one AZ", "Outside calls: AccessDenied"]}
      },
      {
        "kind": "features",
        "title": "Layers of isolation",
        "caption": "Subnets without internet routes keep traffic in the VPC. Security groups allow only the caller, the VPC endpoint and the endpoint to talk, on port 443. VPC endpoint policies and `aws:SourceVpce` conditions limit what can be done and from where. Network isolation stops the container from calling out even if its code is compromised. A customer managed key adds control over who can read the data at rest.",
        "show": "all",
        "focus": ["vpce", "ep", "kms"],
        "flows": ["invoke", "decrypt"],
        "cards": [
          {"title": "Private subnets", "text": "No internet or NAT gateway on the route tables."},
          {"title": "Security groups", "text": "Least-open rules between caller, VPC endpoint, endpoint."},
          {"title": "Policies", "text": "Endpoint policy plus aws:SourceVpce in IAM and buckets."},
          {"title": "Customer managed key", "text": "Artifacts and endpoint volumes; key policy decides."}
        ]
      },
      {
        "kind": "when",
        "title": "Which control for which risk",
        "caption": "Use a VPC configuration and interface endpoints when callers and data must stay off the internet. Use network isolation when the container itself must not reach anything, accepting that it then can't fetch data on its own. Use gateway endpoints for S3 and DynamoDB, interface endpoints for other AWS APIs, and a NAT gateway only when something truly needs the internet. Use customer managed keys when you must control and audit who decrypts.",
        "show": "all",
        "focus": ["vpce", "ep"],
        "flows": [],
        "cards": [
          {"title": "VPC + PrivateLink", "text": "Private path from caller to endpoint."},
          {"title": "Network isolation", "text": "Container can't call out, even to S3."},
          {"title": "Gateway endpoint", "text": "S3 and DynamoDB, via route tables."},
          {"title": "Customer managed key", "text": "Control and audit decryption."}
        ]
      },
      {
        "kind": "recap",
        "title": "The private endpoint in one picture",
        "caption": "Inside a VPC with no internet, the credit function calls the SageMaker AI Runtime through an interface VPC endpoint limited by security groups, an endpoint policy and `aws:SourceVpce`. The endpoint runs in two private subnets with network isolation. Artifacts arrive through an S3 gateway endpoint, and a finance-owned KMS key encrypts them and the instance volumes.",
        "show": "all",
        "focus": [],
        "flows": ["invoke", "artifact", "decrypt"]
      }
    ],
    "cheat": [
      ["Endpoint in VPC", "VpcConfig: 2+ subnets, 2 AZs"],
      ["Private calls", "runtime interface endpoint"],
      ["No code change", "private DNS on the endpoint"],
      ["Only via VPC", "aws:SourceVpce condition"],
      ["No outbound", "EnableNetworkIsolation"],
      ["S3 privately", "gateway endpoint + bucket policy"],
      ["Volume key", "KmsKeyId on endpoint config"]
    ],
    "links": [
      {"to": "least-privilege", "kind": "needs", "why": "Roles and policies that allow only what is needed."},
      {"to": "inference-options", "kind": "vs", "why": "Serverless endpoints don't support VPC configuration."},
      {"to": "guardrails-action", "kind": "next", "why": "Protecting what a model returns, not just how it is reached."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/host-vpc.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/interface-vpc-endpoint.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/mkt-algo-model-internet-free.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/security_iam_id-based-policy-examples.html",
      "https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateEndpointConfig.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html"
    ]
  }
]);
