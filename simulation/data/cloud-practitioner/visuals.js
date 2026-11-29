addVisuals([
 {
  "id": "cloud-advantages",
  "kind": "compare",
  "title": "Six advantages of cloud computing",
  "columns": [
   {
    "id": "fixed2var",
    "label": "Fixed to variable expense"
   },
   {
    "id": "scale",
    "label": "Economies of scale"
   },
   {
    "id": "capacity",
    "label": "Stop guessing capacity"
   },
   {
    "id": "agility",
    "label": "Speed and agility"
   },
   {
    "id": "datacenter",
    "label": "No data centers to run"
   },
   {
    "id": "global",
    "label": "Go global in minutes"
   }
  ],
  "rows": [
   {
    "label": "What changes",
    "cells": [
     "Pay only for what you use, when you use it",
     "Lower prices from usage pooled across many customers",
     "Scale up or down to demand instead of buying for the peak",
     "New resources in minutes, not weeks",
     "No racking, stacking or powering servers",
     "Deploy in Regions around the world in a few clicks"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "No server purchase before a product launch",
     "A small startup pays the same low hourly rate",
     "A store adds servers for a sale and removes them after",
     "A developer tests an idea the same afternoon",
     "Staff work on the product, not the hardware",
     "Lower latency for users on another continent"
    ]
   }
  ],
  "caption": "From the AWS overview whitepaper: these six benefits are the usual answer to 'why the cloud'."
 },
 {
  "id": "cloud-traits",
  "kind": "compare",
  "title": "High availability, elasticity and agility",
  "columns": [
   {
    "id": "ha",
    "label": "High availability"
   },
   {
    "id": "elastic",
    "label": "Elasticity"
   },
   {
    "id": "agile",
    "label": "Agility"
   }
  ],
  "rows": [
   {
    "label": "Means",
    "cells": [
     "The system keeps working when a part fails",
     "Capacity grows and shrinks with demand",
     "Teams try and change things quickly"
    ],
    "key": true
   },
   {
    "label": "How on AWS",
    "cells": [
     "Copies in two or more Availability Zones",
     "Auto scaling adds and removes resources",
     "Create resources in minutes, delete after the test"
    ]
   },
   {
    "label": "Not the same as",
    "cells": [
     "Durability (data is not lost)",
     "A bigger fixed server",
     "Elasticity (agility is about the team)"
    ]
   }
  ],
  "caption": "Ask: is it about surviving failure, following demand, or moving fast?"
 },
 {
  "id": "wa-pillars",
  "kind": "compare",
  "title": "The six pillars of the AWS Well-Architected Framework",
  "columns": [
   {
    "id": "opex",
    "label": "Operational excellence"
   },
   {
    "id": "security",
    "label": "Security"
   },
   {
    "id": "reliability",
    "label": "Reliability"
   },
   {
    "id": "perf",
    "label": "Performance efficiency"
   },
   {
    "id": "cost",
    "label": "Cost optimization"
   },
   {
    "id": "sustain",
    "label": "Sustainability"
   }
  ],
  "rows": [
   {
    "label": "Focus",
    "cells": [
     "Run and monitor workloads, improve processes",
     "Protect data, systems and assets",
     "Work correctly and consistently, recover from failure",
     "Use computing resources efficiently as demand changes",
     "Deliver business value at the lowest price point",
     "Reduce energy use and the resources needed"
    ],
    "key": true
   },
   {
    "label": "Typical finding",
    "cells": [
     "Changes are made by hand with no runbook",
     "Users share one admin login",
     "The database runs in one Availability Zone",
     "The instance type no longer fits the load",
     "Idle resources run all weekend",
     "More servers are provisioned than the load needs"
    ]
   }
  ],
  "caption": "Trade-offs between pillars depend on the business; security and operational excellence are generally not traded off."
 },
 {
  "id": "caf-perspectives",
  "kind": "compare",
  "title": "AWS CAF: six perspectives",
  "columns": [
   {
    "id": "business",
    "label": "Business"
   },
   {
    "id": "people",
    "label": "People"
   },
   {
    "id": "governance",
    "label": "Governance"
   },
   {
    "id": "platform",
    "label": "Platform"
   },
   {
    "id": "security",
    "label": "Security"
   },
   {
    "id": "operations",
    "label": "Operations"
   }
  ],
  "rows": [
   {
    "label": "Helps with",
    "cells": [
     "Cloud investments that drive business outcomes",
     "Culture, skills, leadership, team structure",
     "Orchestrating initiatives, maximizing benefits, managing risk",
     "Scalable hybrid platform, modernizing workloads",
     "Confidentiality, integrity and availability of data",
     "Services delivered at the level the business needs"
    ],
    "key": true
   },
   {
    "label": "Common stakeholders",
    "cells": [
     "CEO, CFO, COO, CIO",
     "HR, leadership, change managers",
     "CFO, CIO, chief risk officer",
     "CTO, architects, engineers",
     "CISO, compliance, auditors",
     "Infrastructure and operations leaders, SREs"
    ]
   }
  ],
  "caption": "Business outcomes AWS CAF names: reduced business risk, improved ESG performance, increased revenue, increased operational efficiency."
 },
 {
  "id": "migration-7rs",
  "kind": "compare",
  "title": "The 7 Rs of migration",
  "columns": [
   {
    "id": "retire",
    "label": "Retire"
   },
   {
    "id": "retain",
    "label": "Retain"
   },
   {
    "id": "rehost",
    "label": "Rehost"
   },
   {
    "id": "relocate",
    "label": "Relocate"
   },
   {
    "id": "repurchase",
    "label": "Repurchase"
   },
   {
    "id": "replatform",
    "label": "Replatform"
   },
   {
    "id": "refactor",
    "label": "Refactor"
   }
  ],
  "rows": [
   {
    "label": "What happens",
    "cells": [
     "Decommission or archive",
     "Keep it where it is for now",
     "Move as is (lift and shift)",
     "Move to the cloud version of the same platform",
     "Replace with another product, often SaaS",
     "Move and optimize a little",
     "Redesign with cloud-native features"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "No users in 90 days",
     "Data residency rule or recent upgrade",
     "VM to Amazon EC2 unchanged",
     "Many servers to the cloud version of their platform, or instances to another VPC, Region or account",
     "Old CRM to a SaaS CRM",
     "SQL Server to Amazon RDS for SQL Server",
     "Monolith to serverless services"
    ]
   }
  ],
  "caption": "Refactor is the most complex; large migrations usually rehost, replatform, relocate or retire."
 },
 {
  "id": "cost-models",
  "kind": "compare",
  "title": "On-premises compared with the AWS Cloud",
  "columns": [
   {
    "id": "onprem",
    "label": "Own data center"
   },
   {
    "id": "cloud",
    "label": "AWS Cloud"
   }
  ],
  "rows": [
   {
    "label": "Spending",
    "cells": [
     "Large upfront purchase (fixed, capital expense)",
     "Pay as you go (variable expense)"
    ],
    "key": true
   },
   {
    "label": "Capacity",
    "cells": [
     "Bought for the expected peak; idle the rest of the time",
     "Follows demand; stop paying when resources stop"
    ]
   },
   {
    "label": "You also pay for",
    "cells": [
     "Power, cooling, floor space, hardware staff",
     "Only the services you use"
    ]
   }
  ],
  "caption": "Compare total cost of ownership, not only the server price."
 },
 {
  "id": "license-models",
  "kind": "compare",
  "title": "Software licenses on AWS",
  "columns": [
   {
    "id": "byol",
    "label": "Bring Your Own License (BYOL)"
   },
   {
    "id": "included",
    "label": "License included"
   }
  ],
  "rows": [
   {
    "label": "You pay",
    "cells": [
     "The vendor, for licenses you already own",
     "AWS, inside the hourly price"
    ],
    "key": true
   },
   {
    "label": "Good when",
    "cells": [
     "You already own eligible licenses",
     "You have no licenses or need them only for a while"
    ]
   },
   {
    "label": "Tracking",
    "cells": [
     "You track usage (AWS License Manager helps)",
     "Nothing to track"
    ]
   }
  ],
  "caption": "Check the vendor's license terms before bringing a license to the cloud."
 },
 {
  "id": "cost-levers",
  "kind": "compare",
  "title": "Ways to lower compute cost",
  "columns": [
   {
    "id": "rightsize",
    "label": "Rightsize"
   },
   {
    "id": "schedule",
    "label": "Stop when idle"
   },
   {
    "id": "scale",
    "label": "Auto scaling"
   },
   {
    "id": "commit",
    "label": "Commit (Savings Plans, RIs)"
   }
  ],
  "rows": [
   {
    "label": "What you do",
    "cells": [
     "Pick the type and size that fit the measured load",
     "Turn off resources nobody uses at night or on weekends",
     "Add and remove capacity with demand",
     "Promise steady usage for 1 or 3 years for a lower rate"
    ],
    "key": true
   },
   {
    "label": "Driven by",
    "cells": [
     "Utilization data (AWS Compute Optimizer)",
     "A schedule or automation",
     "Metrics such as CPU or requests",
     "Your steady baseline usage"
    ]
   }
  ],
  "caption": "Decide from data: measure first, then size, schedule, scale and commit."
 },
 {
  "id": "shared-responsibility",
  "kind": "compare",
  "title": "Shared responsibility model",
  "columns": [
   {
    "id": "aws",
    "label": "AWS: security OF the cloud"
   },
   {
    "id": "customer",
    "label": "Customer: security IN the cloud"
   },
   {
    "id": "shared",
    "label": "Shared controls"
   }
  ],
  "rows": [
   {
    "label": "Covers",
    "cells": [
     "Hardware, software, networking and facilities that run AWS services; physical security",
     "Data, identities and access, guest OS and apps on EC2, security group and encryption settings",
     "Patch management, configuration management, awareness and training"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "Guards and power in the data centers",
     "Who can read the S3 bucket",
     "AWS patches the host; you patch the guest OS"
    ]
   }
  ],
  "caption": "The customer's share depends on the service: most for EC2, less for RDS, least for Lambda, S3 and DynamoDB."
 },
 {
  "id": "responsibility-by-service",
  "kind": "compare",
  "title": "Who does what: EC2, RDS, Lambda",
  "columns": [
   {
    "id": "ec2",
    "label": "Amazon EC2"
   },
   {
    "id": "rds",
    "label": "Amazon RDS"
   },
   {
    "id": "lambda",
    "label": "AWS Lambda"
   }
  ],
  "rows": [
   {
    "label": "Operating system patches",
    "cells": [
     "Customer patches the guest OS",
     "AWS patches; customer picks the maintenance window",
     "AWS (managed runtimes are updated automatically)"
    ],
    "key": true
   },
   {
    "label": "Customer still owns",
    "cells": [
     "Apps, security groups, data, IAM",
     "Database users, security groups, encryption settings, data",
     "Function code, IAM permissions, data"
    ]
   },
   {
    "label": "Service type",
    "cells": [
     "Infrastructure (IaaS)",
     "Managed service",
     "Serverless"
    ]
   }
  ],
  "caption": "The more AWS manages, the less the customer configures; data and access always stay with the customer."
 },
 {
  "id": "security-services",
  "kind": "compare",
  "title": "Security services that find and block problems",
  "columns": [
   {
    "id": "inspector",
    "label": "Amazon Inspector"
   },
   {
    "id": "guardduty",
    "label": "Amazon GuardDuty"
   },
   {
    "id": "securityhub",
    "label": "AWS Security Hub"
   },
   {
    "id": "shield",
    "label": "AWS Shield"
   },
   {
    "id": "waf",
    "label": "AWS WAF"
   }
  ],
  "rows": [
   {
    "label": "Does",
    "cells": [
     "Scans workloads for software vulnerabilities and network exposure",
     "Detects threats from logs, such as stolen credentials or cryptomining",
     "One view of security findings, checked against standards",
     "Protects against DDoS attacks",
     "Filters web requests with rules"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "An EC2 instance runs a library with a known CVE",
     "Calls from a known malicious IP address",
     "A score against AWS Foundational Security Best Practices",
     "A flood of traffic to a public site",
     "Block SQL injection attempts"
    ]
   }
  ],
  "caption": "Inspector finds weaknesses, GuardDuty finds threats, Security Hub collects findings, Shield and WAF protect the front door."
 },
 {
  "id": "governance-tools",
  "kind": "compare",
  "title": "Monitor, audit, record and report",
  "columns": [
   {
    "id": "cloudwatch",
    "label": "Amazon CloudWatch"
   },
   {
    "id": "cloudtrail",
    "label": "AWS CloudTrail"
   },
   {
    "id": "config",
    "label": "AWS Config"
   },
   {
    "id": "artifact",
    "label": "AWS Artifact"
   }
  ],
  "rows": [
   {
    "label": "Answers",
    "cells": [
     "How is the resource performing? (metrics, logs, alarms)",
     "Who did what, and when? (API activity)",
     "How is the resource configured, and how did it change?",
     "Where are the AWS compliance reports?"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "CPU above 80% raises an alarm",
     "Which user deleted the bucket",
     "A security group was opened to the internet last week",
     "Download the SOC 2 or PCI report for an auditor"
    ]
   }
  ],
  "caption": "Monitoring is CloudWatch, auditing is CloudTrail and Config, AWS's own reports are in Artifact."
 },
 {
  "id": "encryption-options",
  "kind": "compare",
  "title": "Encryption at rest and in transit",
  "columns": [
   {
    "id": "rest",
    "label": "At rest"
   },
   {
    "id": "transit",
    "label": "In transit"
   }
  ],
  "rows": [
   {
    "label": "Protects",
    "cells": [
     "Stored data: disks, databases, objects, backups",
     "Data moving over a network"
    ],
    "key": true
   },
   {
    "label": "On AWS",
    "cells": [
     "AWS KMS keys; S3 encrypts new objects by default (SSE-S3); RDS and EBS encryption",
     "TLS connections; certificates from AWS Certificate Manager (ACM)"
    ]
   }
  ],
  "caption": "Both are customer choices to configure; AWS provides the tools."
 },
 {
  "id": "iam-identities",
  "kind": "compare",
  "title": "IAM building blocks",
  "columns": [
   {
    "id": "user",
    "label": "IAM user"
   },
   {
    "id": "group",
    "label": "User group"
   },
   {
    "id": "role",
    "label": "IAM role"
   },
   {
    "id": "policy",
    "label": "Policy"
   }
  ],
  "rows": [
   {
    "label": "What it is",
    "cells": [
     "One person or app with long-term credentials",
     "A set of users that share permissions",
     "An identity anyone trusted can assume, with temporary credentials",
     "A JSON document that allows or denies actions"
    ],
    "key": true
   },
   {
    "label": "Use it for",
    "cells": [
     "Specific cases only; prefer federation for people",
     "Give the same permissions to a team (groups cannot be nested)",
     "Apps on AWS, cross-account access, federated users",
     "AWS managed, customer managed or inline permissions"
    ]
   }
  ],
  "caption": "Least privilege: grant only the permissions needed for the task."
 },
 {
  "id": "access-methods",
  "kind": "compare",
  "title": "Ways to sign in and get access",
  "columns": [
   {
    "id": "mfa",
    "label": "MFA"
   },
   {
    "id": "identitycenter",
    "label": "IAM Identity Center"
   },
   {
    "id": "federation",
    "label": "Federation"
   },
   {
    "id": "crossaccount",
    "label": "Cross-account role"
   }
  ],
  "rows": [
   {
    "label": "What it does",
    "cells": [
     "Asks for a second factor after the password",
     "One place to give workforce users access to many accounts and apps",
     "Users sign in with an external identity provider (SAML 2.0, OIDC)",
     "A user in one account assumes a role in another"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "A security key or authenticator app code",
     "Staff pick an account from one portal",
     "Employees use the company directory login",
     "Auditors read logs in the production account"
    ]
   }
  ],
  "caption": "Prefer temporary credentials (roles, federation) over long-term access keys."
 },
 {
  "id": "root-user",
  "kind": "compare",
  "title": "The account root user",
  "columns": [
   {
    "id": "only",
    "label": "Only the root user can"
   },
   {
    "id": "protect",
    "label": "Protect it by"
   },
   {
    "id": "avoid",
    "label": "Do not"
   }
  ],
  "rows": [
   {
    "label": "Examples",
    "cells": [
     "Change settings and close a standalone account, activate IAM access to billing, configure S3 MFA delete, register as a Reserved Instance Marketplace seller",
     "A strong password, MFA, a group email address, restricted recovery options, monitoring its use",
     "Use it for daily tasks or create access keys for it"
    ],
    "key": true
   }
  ],
  "caption": "Create an administrative user or Identity Center user for daily work; keep the root user for the few tasks that need it."
 },
 {
  "id": "security-info",
  "kind": "compare",
  "title": "Where to find security help",
  "columns": [
   {
    "id": "marketplace",
    "label": "AWS Marketplace"
   },
   {
    "id": "kc",
    "label": "AWS Knowledge Center"
   },
   {
    "id": "center",
    "label": "AWS Security Center"
   },
   {
    "id": "blog",
    "label": "AWS Security Blog"
   },
   {
    "id": "ta",
    "label": "AWS Trusted Advisor"
   }
  ],
  "rows": [
   {
    "label": "Gives",
    "cells": [
     "Third-party security software to buy and deploy",
     "Answers to common questions and problems",
     "AWS security resources, compliance and bulletins",
     "Articles on new features and best practices",
     "Checks of your account, including security checks"
    ],
    "key": true
   }
  ],
  "caption": "Trusted Advisor looks at your own account; the others are information or products."
 },
 {
  "id": "credentials",
  "kind": "compare",
  "title": "Storing and controlling credentials",
  "columns": [
   {
    "id": "secrets",
    "label": "AWS Secrets Manager"
   },
   {
    "id": "params",
    "label": "Systems Manager Parameter Store"
   },
   {
    "id": "pwpolicy",
    "label": "IAM password policy"
   },
   {
    "id": "keys",
    "label": "Access keys"
   }
  ],
  "rows": [
   {
    "label": "What it is",
    "cells": [
     "Stores, retrieves and rotates secrets such as database passwords and API keys",
     "Central store of named configuration values, such as AMI IDs or license keys",
     "Account rule for IAM user password length, complexity and rotation",
     "Long-term ID and secret for programmatic calls"
    ],
    "key": true
   },
   {
    "label": "Remember",
    "cells": [
     "Automatic rotation; no hard-coded credentials",
     "No hard-coded configuration values",
     "The default AWS policy applies if none is set",
     "Prefer temporary credentials (roles); never for the root user"
    ]
   }
  ],
  "caption": "Keep secrets out of code; rotate them; prefer temporary credentials."
 },
 {
  "id": "deploy-methods",
  "kind": "compare",
  "title": "Ways to work with AWS",
  "columns": [
   {
    "id": "console",
    "label": "AWS Management Console"
   },
   {
    "id": "cli",
    "label": "AWS CLI"
   },
   {
    "id": "sdk",
    "label": "AWS SDKs and APIs"
   },
   {
    "id": "iac",
    "label": "Infrastructure as code"
   }
  ],
  "rows": [
   {
    "label": "Best for",
    "cells": [
     "Learning, exploring, one-time tasks",
     "Scripts and quick commands from a shell",
     "Calling AWS from application code",
     "Repeatable environments from templates"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "Look at a bill or try a new service",
     "A nightly script that copies files to S3",
     "An app that writes orders to DynamoDB",
     "The same VPC and servers in dev, test and prod (CloudFormation)"
    ]
   }
  ],
  "caption": "One-time task: console. Repeatable process: scripts, SDKs or infrastructure as code."
 },
 {
  "id": "deployment-models",
  "kind": "compare",
  "title": "Cloud deployment models",
  "columns": [
   {
    "id": "cloud",
    "label": "Cloud"
   },
   {
    "id": "hybrid",
    "label": "Hybrid"
   },
   {
    "id": "onprem",
    "label": "On-premises (private cloud)"
   }
  ],
  "rows": [
   {
    "label": "Where it runs",
    "cells": [
     "All parts of the application run in the cloud",
     "Cloud resources connected to existing resources outside the cloud",
     "Your own data center with virtualization tools"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "A new app built only on AWS services",
     "A web front end on AWS that reads an on-premises database",
     "Servers kept in the company's own building"
    ]
   }
  ],
  "caption": "Hybrid most often connects AWS with an existing on-premises data center."
 },
 {
  "id": "global-infra",
  "kind": "compare",
  "title": "Regions, Availability Zones and edge locations",
  "columns": [
   {
    "id": "region",
    "label": "Region"
   },
   {
    "id": "az",
    "label": "Availability Zone"
   },
   {
    "id": "edge",
    "label": "Edge location"
   }
  ],
  "rows": [
   {
    "label": "What it is",
    "cells": [
     "A geographic area with at least three Availability Zones",
     "One or more data centers with independent power, networking and connectivity",
     "A site that caches and delivers content close to users"
    ],
    "key": true
   },
   {
    "label": "Use it for",
    "cells": [
     "Being close to users, data residency, disaster recovery",
     "High availability: run copies in two or more zones",
     "Faster content delivery with Amazon CloudFront"
    ]
   }
  ],
  "caption": "Regions contain Availability Zones; edge locations are separate, many more, and closer to users."
 },
 {
  "id": "instance-families",
  "kind": "compare",
  "title": "EC2 instance families",
  "columns": [
   {
    "id": "gp",
    "label": "General purpose"
   },
   {
    "id": "co",
    "label": "Compute optimized"
   },
   {
    "id": "mo",
    "label": "Memory optimized"
   },
   {
    "id": "so",
    "label": "Storage optimized"
   },
   {
    "id": "ac",
    "label": "Accelerated computing"
   }
  ],
  "rows": [
   {
    "label": "Strength",
    "cells": [
     "Balance of compute, memory and networking",
     "High-performance processors",
     "Large amounts of memory",
     "Very fast local storage with high I/O",
     "Hardware accelerators such as GPUs"
    ],
    "key": true
   },
   {
    "label": "Good for",
    "cells": [
     "Web servers, code repositories",
     "Batch processing, media transcoding, HPC, game servers",
     "In-memory databases, large data sets processed in memory",
     "Data warehouses, large databases on local disks",
     "Machine learning, graphics"
    ]
   }
  ],
  "caption": "Match the family to the resource the workload needs most."
 },
 {
  "id": "compute-options",
  "kind": "compare",
  "title": "Containers and serverless compute",
  "columns": [
   {
    "id": "ecs",
    "label": "Amazon ECS"
   },
   {
    "id": "eks",
    "label": "Amazon EKS"
   },
   {
    "id": "fargate",
    "label": "AWS Fargate"
   },
   {
    "id": "lambda",
    "label": "AWS Lambda"
   },
   {
    "id": "ec2",
    "label": "Amazon EC2"
   }
  ],
  "rows": [
   {
    "label": "What it is",
    "cells": [
     "AWS's managed container orchestration",
     "Managed Kubernetes",
     "Runs containers without managing servers or clusters",
     "Runs code in response to events without servers",
     "Virtual servers you manage"
    ],
    "key": true
   },
   {
    "label": "Pick it when",
    "cells": [
     "You want containers with AWS-native tools",
     "You already use Kubernetes",
     "You want containers and no servers to manage",
     "Short, event-driven tasks",
     "You need full control of the OS"
    ]
   }
  ],
  "caption": "Fargate works with ECS and EKS; Lambda runs functions, not containers you orchestrate."
 },
 {
  "id": "elb-types",
  "kind": "compare",
  "title": "Load balancers and auto scaling",
  "columns": [
   {
    "id": "alb",
    "label": "Application Load Balancer"
   },
   {
    "id": "nlb",
    "label": "Network Load Balancer"
   },
   {
    "id": "gwlb",
    "label": "Gateway Load Balancer"
   },
   {
    "id": "asg",
    "label": "EC2 Auto Scaling"
   }
  ],
  "rows": [
   {
    "label": "Does",
    "cells": [
     "Routes HTTP and HTTPS requests, for example by path",
     "Handles TCP and UDP traffic at very high scale",
     "Sends traffic through third-party virtual appliances such as firewalls",
     "Adds and removes instances between a minimum and maximum"
    ],
    "key": true
   },
   {
    "label": "Why",
    "cells": [
     "Spread web traffic over healthy targets",
     "Very high performance for network traffic",
     "Inspect traffic with appliances",
     "Elasticity: capacity follows demand"
    ]
   }
  ],
  "caption": "Load balancers send traffic only to healthy targets in one or more Availability Zones."
 },
 {
  "id": "db-hosting",
  "kind": "compare",
  "title": "Database on EC2 compared with a managed database",
  "columns": [
   {
    "id": "ec2db",
    "label": "Database on Amazon EC2"
   },
   {
    "id": "managed",
    "label": "Managed database (Amazon RDS)"
   }
  ],
  "rows": [
   {
    "label": "You manage",
    "cells": [
     "OS, database software, patching, backups, scaling, high availability",
     "Schema, queries, users and access, application optimization"
    ],
    "key": true
   },
   {
    "label": "AWS manages",
    "cells": [
     "Hardware and host only",
     "Backups, software patching, failure detection and recovery, scaling, high availability"
    ]
   },
   {
    "label": "Pick it when",
    "cells": [
     "You need full control or an engine or setting RDS does not offer",
     "You want less admin work with a supported engine"
    ]
   }
  ],
  "caption": "Managed databases move routine database administration to AWS."
 },
 {
  "id": "db-types",
  "kind": "compare",
  "title": "Database types on AWS",
  "columns": [
   {
    "id": "rds",
    "label": "Amazon RDS"
   },
   {
    "id": "aurora",
    "label": "Amazon Aurora"
   },
   {
    "id": "dynamodb",
    "label": "Amazon DynamoDB"
   },
   {
    "id": "elasticache",
    "label": "Amazon ElastiCache"
   },
   {
    "id": "dms",
    "label": "AWS DMS and AWS SCT"
   }
  ],
  "rows": [
   {
    "label": "Type",
    "cells": [
     "Relational (SQL)",
     "Relational, MySQL- and PostgreSQL-compatible",
     "NoSQL key-value and document, serverless",
     "In-memory cache and data store",
     "Migration tools"
    ],
    "key": true
   },
   {
    "label": "Good for",
    "cells": [
     "Db2, MariaDB, SQL Server, MySQL, Oracle, PostgreSQL apps",
     "High-performance relational apps; storage grows automatically",
     "Single-digit millisecond performance at any scale",
     "Microsecond-speed caching to take load off a database",
     "DMS moves data (one-time or ongoing); SCT converts schemas between engines"
    ]
   }
  ],
  "caption": "Tables with relationships: relational. Huge scale with simple keys: DynamoDB. Repeated reads: cache."
 },
 {
  "id": "vpc-parts",
  "kind": "compare",
  "title": "Parts of a VPC",
  "columns": [
   {
    "id": "vpc",
    "label": "VPC"
   },
   {
    "id": "subnet",
    "label": "Subnet"
   },
   {
    "id": "igw",
    "label": "Internet gateway"
   },
   {
    "id": "nat",
    "label": "NAT gateway"
   },
   {
    "id": "rt",
    "label": "Route table"
   }
  ],
  "rows": [
   {
    "label": "What it is",
    "cells": [
     "A logically isolated virtual network you define",
     "A range of IP addresses in one Availability Zone",
     "Connects the VPC to the internet",
     "Lets private instances reach out without being reachable from outside",
     "Rules that decide where network traffic goes"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "A separate network for each workload",
     "Public subnet for web servers, private subnet for the database",
     "Users reach a public web server",
     "A private server downloads software updates",
     "Send internet traffic to the internet gateway"
    ]
   }
  ],
  "caption": "Public subnets route to an internet gateway; private subnets do not."
 },
 {
  "id": "network-security",
  "kind": "compare",
  "title": "Security groups and network ACLs",
  "columns": [
   {
    "id": "sg",
    "label": "Security group"
   },
   {
    "id": "nacl",
    "label": "Network ACL"
   }
  ],
  "rows": [
   {
    "label": "Works at",
    "cells": [
     "Instance level",
     "Subnet level"
    ],
    "key": true
   },
   {
    "label": "Rules",
    "cells": [
     "Allow rules only",
     "Allow and deny rules, checked in number order"
    ]
   },
   {
    "label": "Return traffic",
    "cells": [
     "Allowed automatically (stateful)",
     "Must be allowed explicitly (stateless)"
    ]
   }
  ],
  "caption": "Security groups are the main control; network ACLs add coarse, stateless control for a subnet."
 },
 {
  "id": "connectivity",
  "kind": "compare",
  "title": "DNS and connections to AWS",
  "columns": [
   {
    "id": "route53",
    "label": "Amazon Route 53"
   },
   {
    "id": "s2svpn",
    "label": "AWS Site-to-Site VPN"
   },
   {
    "id": "clientvpn",
    "label": "AWS Client VPN"
   },
   {
    "id": "dx",
    "label": "AWS Direct Connect"
   }
  ],
  "rows": [
   {
    "label": "What it does",
    "cells": [
     "DNS: register domains, route users, check health",
     "Encrypted IPsec tunnels between your network and a VPC over the internet",
     "Lets individual users connect securely from anywhere",
     "A private fiber connection from your network to AWS"
    ],
    "key": true
   },
   {
    "label": "Pick it when",
    "cells": [
     "Point example.com at your app, fail over, route by latency or location",
     "Quick, low-cost secure link to an office",
     "Remote staff need access to private resources",
     "Consistent performance that bypasses internet providers"
    ]
   }
  ],
  "caption": "VPN is fast to set up over the internet; Direct Connect is a dedicated private line."
 },
 {
  "id": "storage-types",
  "kind": "compare",
  "title": "Object, block, file and hybrid storage",
  "columns": [
   {
    "id": "s3",
    "label": "Amazon S3 (object)"
   },
   {
    "id": "ebs",
    "label": "Amazon EBS (block)"
   },
   {
    "id": "instancestore",
    "label": "Instance store (block)"
   },
   {
    "id": "efs",
    "label": "Amazon EFS (file)"
   },
   {
    "id": "fsx",
    "label": "Amazon FSx (file)"
   },
   {
    "id": "sgw",
    "label": "AWS Storage Gateway (hybrid)"
   }
  ],
  "rows": [
   {
    "label": "What it is",
    "cells": [
     "Objects in buckets, any amount of data",
     "Volumes attached to one EC2 instance, like a hard drive; snapshots for backup",
     "Temporary disks physically on the host",
     "Serverless, elastic shared file system (NFS)",
     "Managed file systems such as Windows File Server (SMB)",
     "Connects on-premises apps to AWS storage with a local cache"
    ],
    "key": true
   },
   {
    "label": "Use it for",
    "cells": [
     "Data lakes, websites, backups, archives, media",
     "Boot and data volumes, databases on EC2",
     "Buffers, caches, scratch data (lost when the instance stops)",
     "Many Linux instances sharing the same files",
     "Windows apps, file shares and home directories",
     "Low-latency local access to cloud-backed files, volumes or tapes"
    ]
   }
  ],
  "caption": "Objects: S3. One instance's disk: EBS. Shared files: EFS or FSx. On-premises access to cloud storage: Storage Gateway."
 },
 {
  "id": "s3-classes",
  "kind": "compare",
  "title": "Amazon S3 storage classes",
  "columns": [
   {
    "id": "standard",
    "label": "S3 Standard"
   },
   {
    "id": "it",
    "label": "S3 Intelligent-Tiering"
   },
   {
    "id": "ia",
    "label": "S3 Standard-IA"
   },
   {
    "id": "onezone",
    "label": "S3 One Zone-IA"
   },
   {
    "id": "glacierir",
    "label": "S3 Glacier Instant Retrieval"
   },
   {
    "id": "glacierfr",
    "label": "S3 Glacier Flexible Retrieval"
   },
   {
    "id": "deep",
    "label": "S3 Glacier Deep Archive"
   }
  ],
  "rows": [
   {
    "label": "Best for",
    "cells": [
     "Frequently accessed data (the default)",
     "Changing or unknown access patterns; moves objects automatically",
     "Long-lived, infrequently accessed data that cannot be re-created",
     "Infrequent data you can re-create; stored in one Availability Zone",
     "Rarely accessed data that needs millisecond retrieval",
     "Archives where some data may be needed in minutes",
     "Archives that are very rarely accessed"
    ],
    "key": true
   },
   {
    "label": "Access",
    "cells": [
     "Milliseconds",
     "Milliseconds (optional archive tiers need a restore)",
     "Milliseconds",
     "Milliseconds",
     "Milliseconds",
     "Archived, not real-time",
     "Archived, not real-time"
    ]
   }
  ],
  "caption": "Cooler classes cost less to store but can have minimum durations and retrieval fees."
 },
 {
  "id": "data-protection",
  "kind": "compare",
  "title": "Lifecycle policies and AWS Backup",
  "columns": [
   {
    "id": "lifecycle",
    "label": "S3 Lifecycle"
   },
   {
    "id": "backup",
    "label": "AWS Backup"
   },
   {
    "id": "snapshot",
    "label": "EBS snapshots"
   }
  ],
  "rows": [
   {
    "label": "What it does",
    "cells": [
     "Moves objects to cheaper classes over time, or deletes expired ones",
     "Central, automated backup policies across AWS services and on premises",
     "Point-in-time backup of one EBS volume"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "Move logs to Standard-IA after 30 days and delete them after a year",
     "One backup plan for RDS, EBS, EFS and DynamoDB with retention rules",
     "Back up a volume before an upgrade and restore a new volume from it"
    ]
   }
  ],
  "caption": "Lifecycle controls cost of S3 data; AWS Backup centralizes protection across services."
 },
 {
  "id": "ai-services",
  "kind": "compare",
  "title": "AI and ML services",
  "columns": [
   {
    "id": "sagemaker",
    "label": "Amazon SageMaker AI"
   },
   {
    "id": "lex",
    "label": "Amazon Lex"
   },
   {
    "id": "polly",
    "label": "Amazon Polly"
   },
   {
    "id": "transcribe",
    "label": "Amazon Transcribe"
   },
   {
    "id": "translate",
    "label": "Amazon Translate"
   },
   {
    "id": "comprehend",
    "label": "Amazon Comprehend"
   },
   {
    "id": "rekognition",
    "label": "Amazon Rekognition"
   },
   {
    "id": "textract",
    "label": "Amazon Textract"
   }
  ],
  "rows": [
   {
    "label": "Does",
    "cells": [
     "Build, train and deploy your own ML models",
     "Chatbots and voice or text conversations",
     "Text to lifelike speech",
     "Speech to text",
     "Translate text between languages",
     "Find entities, key phrases and sentiment in text",
     "Analyze images and videos",
     "Extract text and data from documents"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "Train a demand forecasting model",
     "A booking bot on a website",
     "Read articles aloud",
     "Turn call recordings into transcripts",
     "Show a product page in Spanish",
     "Spot angry customer reviews",
     "Detect objects in photos",
     "Pull fields from scanned invoices"
    ]
   }
  ],
  "caption": "SageMaker AI is for building your own models; the others are ready-made AI services you call with an API."
 },
 {
  "id": "analytics-services",
  "kind": "compare",
  "title": "Analytics services",
  "columns": [
   {
    "id": "athena",
    "label": "Amazon Athena"
   },
   {
    "id": "kinesis",
    "label": "Amazon Kinesis"
   },
   {
    "id": "glue",
    "label": "AWS Glue"
   },
   {
    "id": "quick",
    "label": "Amazon Quick (Quick Sight)"
   },
   {
    "id": "redshift",
    "label": "Amazon Redshift"
   },
   {
    "id": "emr",
    "label": "Amazon EMR"
   },
   {
    "id": "opensearch",
    "label": "Amazon OpenSearch Service"
   }
  ],
  "rows": [
   {
    "label": "Does",
    "cells": [
     "SQL queries directly on data in S3",
     "Collects and processes data streams in real time",
     "Serverless data integration: catalog and ETL",
     "Dashboards and business intelligence",
     "Petabyte-scale data warehouse",
     "Managed big data frameworks such as Hadoop and Spark",
     "Search and log analytics clusters"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "Query log files without loading them anywhere",
     "Clickstream events from a website",
     "Clean and move data into a data lake",
     "A sales dashboard for managers",
     "Reports across years of sales data",
     "Process huge data sets with Spark",
     "Search application logs"
    ]
   }
  ],
  "caption": "Query S3: Athena. Real-time streams: Kinesis. Prepare data: Glue. Visualize: Quick. Warehouse: Redshift."
 },
 {
  "id": "messaging",
  "kind": "compare",
  "title": "Messages, notifications and workflows",
  "columns": [
   {
    "id": "sns",
    "label": "Amazon SNS"
   },
   {
    "id": "sqs",
    "label": "Amazon SQS"
   },
   {
    "id": "eventbridge",
    "label": "Amazon EventBridge"
   },
   {
    "id": "stepfunctions",
    "label": "AWS Step Functions"
   },
   {
    "id": "ses",
    "label": "Amazon SES"
   }
  ],
  "rows": [
   {
    "label": "Does",
    "cells": [
     "Publish once, deliver to many subscribers",
     "A queue that decouples senders and workers",
     "Routes events to targets with rules",
     "Workflows (state machines) that coordinate steps",
     "Send and receive email"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "Alert the operations team by email and SMS",
     "Orders wait in a queue until a worker processes them",
     "Run a function when an order event happens",
     "Order: check stock, charge card, ship",
     "Order confirmation emails to customers"
    ]
   }
  ],
  "caption": "Push to many: SNS. Hold work: SQS. React to events: EventBridge. Coordinate steps: Step Functions."
 },
 {
  "id": "other-services",
  "kind": "compare",
  "title": "Business, developer, end user, frontend and IoT services",
  "columns": [
   {
    "id": "connect",
    "label": "Amazon Connect"
   },
   {
    "id": "support",
    "label": "AWS Support"
   },
   {
    "id": "codebuild",
    "label": "AWS CodeBuild"
   },
   {
    "id": "codepipeline",
    "label": "AWS CodePipeline"
   },
   {
    "id": "xray",
    "label": "AWS X-Ray"
   },
   {
    "id": "workspaces",
    "label": "Amazon WorkSpaces"
   },
   {
    "id": "apps",
    "label": "Amazon WorkSpaces Applications (AppStream 2.0)"
   },
   {
    "id": "amplify",
    "label": "AWS Amplify"
   },
   {
    "id": "iot",
    "label": "AWS IoT Core"
   }
  ],
  "rows": [
   {
    "label": "Does",
    "cells": [
     "Cloud contact center",
     "Help from AWS: Basic for everyone, paid plans add engineers and a TAM",
     "Compiles code and runs tests",
     "Automates the release steps",
     "Traces requests to find problems",
     "Virtual cloud desktops",
     "Streams desktop applications to users",
     "Hosts full-stack web apps with Git-based deployment",
     "Connects IoT devices to AWS"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "Customer service phone lines",
     "24x7 engineers for a production problem",
     "Build on every commit",
     "Source, build, test, deploy",
     "Find the slow service in a request",
     "Windows desktop for remote staff",
     "A design app in the browser",
     "Deploy a React site from Git",
     "Factory sensors sending readings"
    ]
   }
  ],
  "caption": "Match the need to the category: customers, help, build and release, desktops, web apps or devices."
 },
 {
  "id": "purchase-options",
  "kind": "compare",
  "title": "EC2 purchasing options",
  "columns": [
   {
    "id": "ondemand",
    "label": "On-Demand"
   },
   {
    "id": "sp",
    "label": "Savings Plans"
   },
   {
    "id": "ri",
    "label": "Reserved Instances"
   },
   {
    "id": "spot",
    "label": "Spot Instances"
   },
   {
    "id": "dedhost",
    "label": "Dedicated Hosts"
   },
   {
    "id": "dedinst",
    "label": "Dedicated Instances"
   },
   {
    "id": "cr",
    "label": "Capacity Reservations"
   }
  ],
  "rows": [
   {
    "label": "What you get",
    "cells": [
     "Pay by the second, no commitment",
     "Lower prices for a USD-per-hour commitment for 1 or 3 years",
     "Lower prices for a set instance configuration for 1 or 3 years",
     "Spare capacity at steep discounts; can be interrupted with a 2-minute warning",
     "A whole physical server for you; bring per-socket or per-core licenses",
     "Instances on single-tenant hardware",
     "Capacity held in one Availability Zone"
    ],
    "key": true
   },
   {
    "label": "Good for",
    "cells": [
     "Short, unpredictable or new workloads",
     "Steady use that may change family, size or Region (Compute Savings Plans)",
     "Steady use of the same instance type",
     "Batch jobs, data analysis, flexible or interruptible work",
     "License or compliance needs tied to physical servers",
     "Hardware isolation from other customers",
     "Making sure capacity is there for an event"
    ]
   }
  ],
  "caption": "Commit for steady use, Spot for interruptible work, On-Demand for everything unpredictable."
 },
 {
  "id": "ri-options",
  "kind": "compare",
  "title": "Reserved Instance flexibility",
  "columns": [
   {
    "id": "standard",
    "label": "Standard RI"
   },
   {
    "id": "convertible",
    "label": "Convertible RI"
   },
   {
    "id": "regional",
    "label": "Regional RI"
   },
   {
    "id": "zonal",
    "label": "Zonal RI"
   }
  ],
  "rows": [
   {
    "label": "Key point",
    "cells": [
     "Bigger discount; can be modified but not exchanged; can be sold in the RI Marketplace",
     "Smaller discount; can be exchanged for a different family, OS or tenancy",
     "Discount applies in any AZ of the Region and across sizes in the family",
     "Reserves capacity in one AZ; must match the instance exactly"
    ],
    "key": true
   },
   {
    "label": "In AWS Organizations",
    "cells": [
     "Discounts can be shared across accounts",
     "Discounts can be shared across accounts",
     "The management account controls sharing",
     "Commitments apply first to the account that owns them"
    ]
   }
  ],
  "caption": "RIs are a billing discount on matching running instances, not separate machines."
 },
 {
  "id": "data-transfer",
  "kind": "compare",
  "title": "Data transfer charges",
  "columns": [
   {
    "id": "in",
    "label": "Into AWS from the internet"
   },
   {
    "id": "out",
    "label": "Out to the internet"
   },
   {
    "id": "region",
    "label": "Between Regions"
   },
   {
    "id": "az",
    "label": "Between AZs in a Region"
   }
  ],
  "rows": [
   {
    "label": "Charged?",
    "cells": [
     "No charge",
     "Charged per GB out",
     "Charged on the data sent out of the source Region; no charge for data coming in",
     "Charged in both directions for each resource"
    ],
    "key": true
   },
   {
    "label": "Tip",
    "cells": [
     "Uploading data costs nothing in transfer fees",
     "Use caching (CloudFront) to reduce repeated transfers",
     "Keep chatty components in the same Region",
     "Keep chatty components in the same AZ when availability allows"
    ]
   }
  ],
  "caption": "Inbound is free; outbound and cross-location traffic is where transfer costs come from."
 },
 {
  "id": "cost-tools",
  "kind": "compare",
  "title": "Billing and cost management tools",
  "columns": [
   {
    "id": "budgets",
    "label": "AWS Budgets"
   },
   {
    "id": "ce",
    "label": "AWS Cost Explorer"
   },
   {
    "id": "calc",
    "label": "AWS Pricing Calculator"
   },
   {
    "id": "cur",
    "label": "AWS Cost and Usage Reports"
   },
   {
    "id": "tags",
    "label": "Cost allocation tags"
   },
   {
    "id": "cb",
    "label": "Consolidated billing"
   }
  ],
  "rows": [
   {
    "label": "Use it to",
    "cells": [
     "Set cost or usage budgets and get alerts or actions when actual or forecast spend crosses them",
     "View and analyze past costs and usage, see forecasts and Savings Plans recommendations",
     "Estimate the cost of a solution before building it",
     "Get the most detailed line-item data, delivered to an S3 bucket",
     "Label resources (AWS-generated or user-defined) and group costs by project or team",
     "One bill for many accounts in AWS Organizations, with combined volume discounts"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "Email me when the forecast passes 1,000 USD",
     "Which service grew most last quarter?",
     "What would this new web app cost per month?",
     "Hourly costs per resource for a finance tool",
     "Costs per cost center",
     "The management account pays for all member accounts"
    ]
   }
  ],
  "caption": "Plan with the calculator, control with Budgets, analyze with Cost Explorer, detail with CUR, group with tags."
 },
 {
  "id": "aws-resources",
  "kind": "compare",
  "title": "Where to find AWS technical information",
  "columns": [
   {
    "id": "docs",
    "label": "AWS documentation"
   },
   {
    "id": "wp",
    "label": "AWS whitepapers"
   },
   {
    "id": "blogs",
    "label": "AWS blogs"
   },
   {
    "id": "pg",
    "label": "AWS Prescriptive Guidance"
   },
   {
    "id": "kc",
    "label": "AWS Knowledge Center"
   },
   {
    "id": "repost",
    "label": "AWS re:Post"
   }
  ],
  "rows": [
   {
    "label": "Gives",
    "cells": [
     "User guides and API references for each service",
     "In-depth papers on architecture, security and pricing",
     "Articles on new features and how-tos",
     "Strategies, guides and patterns from AWS and AWS Partners to speed up adoption and modernization",
     "Answers to the most common questions and problems",
     "Community questions and answers, with AWS experts"
    ],
    "key": true
   },
   {
    "label": "Where",
    "cells": [
     "docs.aws.amazon.com",
     "aws.amazon.com/whitepapers",
     "aws.amazon.com/blogs",
     "aws.amazon.com/prescriptive-guidance",
     "Knowledge Center articles on re:Post",
     "repost.aws"
    ]
   }
  ],
  "caption": "All official resources live on AWS websites; re:Post is the community site run by AWS."
 },
 {
  "id": "support-plans",
  "kind": "compare",
  "title": "AWS Support plans and health tools",
  "columns": [
   {
    "id": "basic",
    "label": "Basic"
   },
   {
    "id": "bsplus",
    "label": "Business Support+"
   },
   {
    "id": "enterprise",
    "label": "Enterprise Support"
   },
   {
    "id": "unified",
    "label": "Unified Operations"
   },
   {
    "id": "ta",
    "label": "Trusted Advisor"
   },
   {
    "id": "health",
    "label": "AWS Health Dashboard"
   },
   {
    "id": "healthapi",
    "label": "AWS Health API"
   }
  ],
  "rows": [
   {
    "label": "What you get",
    "cells": [
     "Account and billing help, forums, service health checks, documentation",
     "24x7 Cloud Support Engineers, 500+ Trusted Advisor checks, third-party software help",
     "Everything in Business Support+, a designated TAM, business reviews",
     "A designated TAM and Domain Specialist Engineer, critical workload reviews",
     "Checks for cost, security, fault tolerance, performance and limits",
     "Events about AWS services and your resources, for all customers, no setup",
     "Programmatic access to AWS Health events"
    ],
    "key": true
   },
   {
    "label": "Note",
    "cells": [
     "Included for every customer",
     "Paid plan",
     "Paid plan",
     "Highest level",
     "Basic gets limit checks and some security and fault tolerance checks",
     "Ready to use in the console",
     "Needs Business Support+, Enterprise or Unified Operations"
    ]
   }
  ],
  "caption": "Developer, Business and Enterprise On-Ramp support end on January 1, 2027."
 },
 {
  "id": "partners",
  "kind": "compare",
  "title": "Partners, Marketplace and AWS help",
  "columns": [
   {
    "id": "apn",
    "label": "AWS Partner Network"
   },
   {
    "id": "isv",
    "label": "ISV"
   },
   {
    "id": "si",
    "label": "System integrator"
   },
   {
    "id": "mp",
    "label": "AWS Marketplace"
   },
   {
    "id": "ps",
    "label": "AWS Professional Services"
   },
   {
    "id": "sa",
    "label": "AWS solutions architects"
   },
   {
    "id": "ts",
    "label": "AWS Trust & Safety"
   }
  ],
  "rows": [
   {
    "label": "Role",
    "cells": [
     "Global community of partners that build, market and sell offerings; partners get training, events and benefits",
     "Independent software vendor that builds and sells software",
     "Partner that designs, builds and runs solutions for customers",
     "Catalog to find, buy and deploy third-party software, data and services; private marketplace governs what users can buy",
     "AWS experts who help customers reach business outcomes",
     "Technical experts who guide architecture and design",
     "Team that handles reports of abuse from AWS resources"
    ],
    "key": true
   },
   {
    "label": "Example",
    "cells": [
     "A consulting firm joins to get AWS training and certification",
     "A security vendor lists its firewall",
     "A partner migrates a company's data center",
     "Buy a SaaS tool on the AWS bill; licenses tracked as entitlements",
     "A large migration program",
     "Review a design for a new workload",
     "Report a phishing site hosted on AWS"
    ]
   }
  ],
  "caption": "Abuse goes to Trust & Safety, not AWS Support."
 }
]);
