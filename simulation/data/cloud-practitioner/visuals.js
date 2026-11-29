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
 }
]);
