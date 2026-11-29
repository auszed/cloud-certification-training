setGuide({
 "exam": "AWS Certified Cloud Practitioner",
 "code": "CLF-C02",
 "tracks": {
  "CORE": "Core services",
  "SEC": "Security and governance",
  "COST": "Cost and support"
 },
 "description": "Validates overall knowledge of the AWS Cloud, independent of a specific job role.",
 "validates": [
  "Explain the value of the AWS Cloud.",
  "Understand and explain the AWS shared responsibility model.",
  "Understand the AWS Well-Architected Framework.",
  "Understand security best practices.",
  "Understand AWS Cloud costs, economics, and billing practices.",
  "Describe and position the core AWS services, including compute, network, database, and storage services.",
  "Identify AWS services for common use cases."
 ],
 "dates": [
  {
   "date": "2026-10-29",
   "event": "Exam guide version 1.3 published"
  },
  {
   "date": "2026-12-31",
   "event": "Last day for the exam in Italian and German"
  }
 ],
 "scale": {
  "min": 100,
  "max": 1000,
  "pass": 700
 },
 "formats": {
  "standard": {
   "label": "Standard",
   "simNote": "Same form as the real exam: 65 questions (50 scored + 15 unscored on the real exam) in 90 minutes. Here every question counts.",
   "questions": 65,
   "scored": 50,
   "unscored": 15,
   "minutes": 90
  }
 },
 "questionTypes": [
  {
   "type": "Multiple choice",
   "text": "One correct response and three incorrect responses (distractors)."
  },
  {
   "type": "Multiple response",
   "text": "Two or more correct responses out of five or more options."
  }
 ],
 "scoring": [
  "Unanswered questions are scored as incorrect. There is no penalty for guessing.",
  "50 questions affect your score; 15 unscored questions are mixed in and not identified.",
  "Results are a scaled score from 100 to 1,000. The minimum passing score is 700.",
  "Compensatory scoring: you do not need to pass each section, only the overall exam.",
  "The score report may classify your performance per section; use caution interpreting it."
 ],
 "targetCandidate": [
  "Up to 6 months of exposure to AWS Cloud design, implementation, or operations"
 ],
 "targetRoles": [
  "People early in an AWS Cloud career",
  "People who work with others in AWS Cloud roles"
 ],
 "itKnowledge": [
  "No specific IT background is required by the exam guide"
 ],
 "awsKnowledge": [
  "AWS Cloud concepts",
  "Security and compliance in the AWS Cloud",
  "Core AWS services",
  "Economics of the AWS Cloud"
 ],
 "outOfScopeTasks": [
  "Coding",
  "Designing cloud architecture",
  "Troubleshooting",
  "Implementation",
  "Load and performance testing"
 ],
 "shortNames": [
  [
   "ACM",
   "AWS Certificate Manager"
  ],
  [
   "AWS CLI",
   "AWS Command Line Interface"
  ],
  [
   "AWS CAF",
   "AWS Cloud Adoption Framework"
  ],
  [
   "AWS DMS",
   "AWS Database Migration Service"
  ],
  [
   "AWS KMS",
   "AWS Key Management Service"
  ],
  [
   "AWS RAM",
   "AWS Resource Access Manager"
  ],
  [
   "AWS SCT",
   "AWS Schema Conversion Tool"
  ],
  [
   "Amazon EBS",
   "Amazon Elastic Block Store"
  ],
  [
   "Amazon EC2",
   "Amazon Elastic Compute Cloud"
  ],
  [
   "Amazon ECR",
   "Amazon Elastic Container Registry"
  ],
  [
   "Amazon ECS",
   "Amazon Elastic Container Service"
  ],
  [
   "Amazon EFS",
   "Amazon Elastic File System"
  ],
  [
   "Amazon EKS",
   "Amazon Elastic Kubernetes Service"
  ],
  [
   "Amazon RDS",
   "Amazon Relational Database Service"
  ],
  [
   "Amazon S3",
   "Amazon Simple Storage Service"
  ],
  [
   "Amazon SES",
   "Amazon Simple Email Service"
  ],
  [
   "Amazon SNS",
   "Amazon Simple Notification Service"
  ],
  [
   "Amazon SQS",
   "Amazon Simple Queue Service"
  ],
  [
   "Amazon VPC",
   "Amazon Virtual Private Cloud"
  ],
  [
   "IAM",
   "AWS Identity and Access Management"
  ]
 ],
 "shortNamesNote": "Abbreviations as used in the exam guide. Out-of-scope services on the list will not appear on the exam.",
 "prepPlan": [
  {
   "step": "Get to know the exam",
   "items": [
    "Review the exam guide",
    "Take the AWS Certification Official Practice Question Set"
   ]
  },
  {
   "step": "Refresh your AWS knowledge and skills",
   "items": [
    "Take the AWS Certification Official Pretest",
    "Take the AWS Cloud Practitioner Essentials course"
   ]
  },
  {
   "step": "Review and practice",
   "items": [
    "Review each domain",
    "Practice each domain with exam-style questions and flashcards",
    "Keep practicing with AWS SimuLearn and AWS Escape Room"
   ]
  },
  {
   "step": "Assess your readiness",
   "items": [
    "Take the AWS Certification Official Practice Exam"
   ]
  }
 ],
 "sources": [
  "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html",
  "https://aws.amazon.com/certification/certified-cloud-practitioner/",
  "https://skillbuilder.aws/category/exam-prep/cloud-practitioner-foundational-CLF-C02"
 ],
 "domains": [
  {
   "id": 1,
   "name": "Cloud Concepts",
   "weight": 24,
   "tasks": [
    {
     "id": "1.1",
     "name": "Define the benefits of the AWS Cloud",
     "skills": [
      {
       "id": "1.1.1",
       "text": "Understanding the benefits of global infrastructure (for example, speed of deployment, global reach).",
       "short": "Global infrastructure benefits",
       "new": false
      },
      {
       "id": "1.1.2",
       "text": "Understanding the advantages of high availability, elasticity, and agility.",
       "short": "Availability, elasticity, agility",
       "new": false
      }
     ]
    },
    {
     "id": "1.2",
     "name": "Identify design principles of the AWS Cloud",
     "skills": [
      {
       "id": "1.2.1",
       "text": "Understanding the pillars of the Well-Architected Framework (for example, operational excellence, security, reliability, performance efficiency, cost optimization, sustainability).",
       "short": "Well-Architected pillars",
       "new": false
      },
      {
       "id": "1.2.2",
       "text": "Identifying differences between the pillars of the Well-Architected Framework.",
       "short": "Pillar differences",
       "new": false
      }
     ]
    },
    {
     "id": "1.3",
     "name": "Understand the benefits of and strategies for migration to the AWS Cloud",
     "skills": [
      {
       "id": "1.3.1",
       "text": "Understanding the components of the AWS Cloud Adoption Framework (AWS CAF) (for example, reduced business risk; improved environmental, social, and governance [ESG] performance; increased revenue; increased operational efficiency).",
       "short": "AWS CAF",
       "new": false
      },
      {
       "id": "1.3.2",
       "text": "Identifying appropriate migration strategies (for example, database replication).",
       "short": "Migration strategies",
       "new": false
      }
     ]
    },
    {
     "id": "1.4",
     "name": "Understand concepts of cloud economics",
     "skills": [
      {
       "id": "1.4.1",
       "text": "Understanding the role of fixed costs compared with variable costs.",
       "short": "Fixed vs variable costs",
       "new": false
      },
      {
       "id": "1.4.2",
       "text": "Understanding costs that are associated with on-premises environments.",
       "short": "On-premises costs",
       "new": false
      },
      {
       "id": "1.4.3",
       "text": "Understanding the differences between licensing strategies (for example, Bring Your Own License [BYOL] model compared with included licenses).",
       "short": "Licensing: BYOL vs included",
       "new": false
      },
      {
       "id": "1.4.4",
       "text": "Understanding the concept of rightsizing.",
       "short": "Rightsizing",
       "new": false
      },
      {
       "id": "1.4.5",
       "text": "Identifying benefits of automation.",
       "short": "Benefits of automation",
       "new": false
      },
      {
       "id": "1.4.6",
       "text": "Understanding the economies of scale (for example, cost savings).",
       "short": "Economies of scale",
       "new": false
      }
     ]
    }
   ]
  },
  {
   "id": 2,
   "name": "Security and Compliance",
   "weight": 30,
   "tasks": [
    {
     "id": "2.1",
     "name": "Understand the AWS shared responsibility model",
     "skills": [
      {
       "id": "2.1.1",
       "text": "Recognizing the components of the AWS shared responsibility model.",
       "short": "Shared responsibility parts",
       "new": false
      },
      {
       "id": "2.1.2",
       "text": "Describing the customer's responsibilities on AWS.",
       "short": "Customer responsibilities",
       "new": false
      },
      {
       "id": "2.1.3",
       "text": "Describing AWS responsibilities.",
       "short": "AWS responsibilities",
       "new": false
      },
      {
       "id": "2.1.4",
       "text": "Describing responsibilities that the customer and AWS share.",
       "short": "Shared controls",
       "new": false
      },
      {
       "id": "2.1.5",
       "text": "Describing how AWS responsibilities and customer responsibilities can shift, depending on the service used (for example, Amazon RDS, AWS Lambda, Amazon EC2).",
       "short": "Responsibility by service",
       "new": false
      }
     ]
    },
    {
     "id": "2.2",
     "name": "Understand AWS Cloud security, governance, and compliance concepts",
     "skills": [
      {
       "id": "2.2.1",
       "text": "Identifying where to find AWS compliance information (for example, AWS Artifact).",
       "short": "Compliance information",
       "new": false
      },
      {
       "id": "2.2.2",
       "text": "Understanding compliance needs among geographic locations or industries (for example, AWS compliance).",
       "short": "Compliance by region or industry",
       "new": false
      },
      {
       "id": "2.2.3",
       "text": "Describing how customers secure resources on AWS (for example, Amazon Inspector, AWS Security Hub, Amazon GuardDuty, AWS Shield).",
       "short": "Securing resources",
       "new": false
      },
      {
       "id": "2.2.4",
       "text": "Identifying encryption options (for example, encryption in transit, encryption at rest).",
       "short": "Encryption options",
       "new": false
      },
      {
       "id": "2.2.5",
       "text": "Recognizing services that aid in governance and compliance (for example, monitoring with Amazon CloudWatch; auditing with AWS CloudTrail and AWS Config; reporting with access reports).",
       "short": "Governance services",
       "new": false
      },
      {
       "id": "2.2.6",
       "text": "Recognizing compliance requirements that vary among AWS services.",
       "short": "Compliance varies by service",
       "new": false
      }
     ]
    },
    {
     "id": "2.3",
     "name": "Identify AWS access management capabilities",
     "skills": [
      {
       "id": "2.3.1",
       "text": "Understanding access keys, password policies, and credential storage (for example, AWS Secrets Manager, AWS Systems Manager).",
       "short": "Keys, passwords, secrets",
       "new": false
      },
      {
       "id": "2.3.2",
       "text": "Identifying authentication methods in AWS (for example, multi-factor authentication [MFA], IAM Identity Center, cross-account IAM roles).",
       "short": "Authentication methods",
       "new": false
      },
      {
       "id": "2.3.3",
       "text": "Defining groups, users, custom policies, and managed policies in compliance with the principle of least privilege.",
       "short": "Users, groups, policies",
       "new": false
      },
      {
       "id": "2.3.4",
       "text": "Identifying tasks that only the account root user can perform.",
       "short": "Root-only tasks",
       "new": false
      },
      {
       "id": "2.3.5",
       "text": "Understanding which methods can achieve root user protection.",
       "short": "Protecting the root user",
       "new": false
      },
      {
       "id": "2.3.6",
       "text": "Understanding the types of identity management (for example, federated).",
       "short": "Identity management types",
       "new": false
      }
     ]
    },
    {
     "id": "2.4",
     "name": "Identify components and resources for security",
     "skills": [
      {
       "id": "2.4.1",
       "text": "Describing AWS security features and services (for example, AWS WAF, AWS Firewall Manager, AWS Shield, Amazon GuardDuty).",
       "short": "Security services",
       "new": false
      },
      {
       "id": "2.4.2",
       "text": "Understanding that third-party security products are available from AWS Marketplace.",
       "short": "Marketplace security products",
       "new": false
      },
      {
       "id": "2.4.3",
       "text": "Identifying where AWS security information is available (for example, AWS Knowledge Center, AWS Security Center, AWS Security Blog).",
       "short": "Security information sources",
       "new": false
      },
      {
       "id": "2.4.4",
       "text": "Understanding the use of AWS services for identifying security issues (for example, AWS Trusted Advisor).",
       "short": "Finding security issues",
       "new": false
      }
     ]
    }
   ]
  },
  {
   "id": 3,
   "name": "Cloud Technology and Services",
   "weight": 34,
   "tasks": [
    {
     "id": "3.1",
     "name": "Define methods of deploying and operating in the AWS Cloud",
     "skills": [
      {
       "id": "3.1.1",
       "text": "Deciding between options such as programmatic access (for example, APIs, SDKs, CLI), the AWS Management Console, and infrastructure as code (IaC).",
       "short": "Console, API, CLI, IaC",
       "new": false
      },
      {
       "id": "3.1.2",
       "text": "Evaluating requirements to determine whether to use one-time operations or repeatable processes.",
       "short": "One-time vs repeatable",
       "new": false
      },
      {
       "id": "3.1.3",
       "text": "Identifying deployment models (for example, cloud, hybrid, on-premises).",
       "short": "Deployment models",
       "new": false
      }
     ]
    },
    {
     "id": "3.2",
     "name": "Define the AWS global infrastructure",
     "skills": [
      {
       "id": "3.2.1",
       "text": "Describing relationships among Regions, Availability Zones, and edge locations.",
       "short": "Regions, AZs, edge locations",
       "new": false
      },
      {
       "id": "3.2.2",
       "text": "Describing how to achieve high availability by using multiple Availability Zones.",
       "short": "High availability with AZs",
       "new": false
      },
      {
       "id": "3.2.3",
       "text": "Recognizing that Availability Zones do not share single points of failure.",
       "short": "AZ fault isolation",
       "new": false
      },
      {
       "id": "3.2.4",
       "text": "Describing when to use multiple Regions (for example, disaster recovery, business continuity, low latency for end users, data sovereignty).",
       "short": "When to use multiple Regions",
       "new": false
      }
     ]
    },
    {
     "id": "3.3",
     "name": "Identify AWS compute services",
     "skills": [
      {
       "id": "3.3.1",
       "text": "Recognizing the appropriate use of various EC2 instance types (for example, compute optimized, storage optimized).",
       "short": "EC2 instance types",
       "new": false
      },
      {
       "id": "3.3.2",
       "text": "Recognizing the appropriate use of various container options (for example, Amazon Elastic Container Service [Amazon ECS], Amazon Elastic Kubernetes Service [Amazon EKS]).",
       "short": "Container options",
       "new": false
      },
      {
       "id": "3.3.3",
       "text": "Recognizing the appropriate use of various serverless compute options (for example, AWS Fargate, Lambda).",
       "short": "Serverless compute",
       "new": false
      },
      {
       "id": "3.3.4",
       "text": "Recognizing that auto scaling provides elasticity.",
       "short": "Auto scaling",
       "new": false
      },
      {
       "id": "3.3.5",
       "text": "Identifying the purposes of load balancers.",
       "short": "Load balancers",
       "new": false
      }
     ]
    },
    {
     "id": "3.4",
     "name": "Identify AWS database services",
     "skills": [
      {
       "id": "3.4.1",
       "text": "Deciding when to use EC2 hosted databases or AWS managed databases.",
       "short": "Self-managed vs managed DB",
       "new": false
      },
      {
       "id": "3.4.2",
       "text": "Identifying relational databases (for example, Amazon RDS, Amazon Aurora).",
       "short": "Relational databases",
       "new": false
      },
      {
       "id": "3.4.3",
       "text": "Identifying NoSQL databases (for example, DynamoDB).",
       "short": "NoSQL databases",
       "new": false
      },
      {
       "id": "3.4.4",
       "text": "Identifying memory-based databases (for example, Amazon ElastiCache).",
       "short": "In-memory databases",
       "new": false
      },
      {
       "id": "3.4.5",
       "text": "Identifying database migration tools (for example, AWS Database Migration Service [AWS DMS], AWS Schema Conversion Tool [AWS SCT]).",
       "short": "Database migration tools",
       "new": false
      }
     ]
    },
    {
     "id": "3.5",
     "name": "Identify AWS network services",
     "skills": [
      {
       "id": "3.5.1",
       "text": "Identifying the components of a VPC (for example, subnets, gateways).",
       "short": "VPC components",
       "new": false
      },
      {
       "id": "3.5.2",
       "text": "Understanding security in a VPC (for example, network ACLs, security groups, Amazon Inspector).",
       "short": "VPC security",
       "new": false
      },
      {
       "id": "3.5.3",
       "text": "Understanding the purpose of Amazon Route 53.",
       "short": "Route 53",
       "new": false
      },
      {
       "id": "3.5.4",
       "text": "Identifying network connectivity options to AWS (for example, AWS VPN, AWS Direct Connect).",
       "short": "Connectivity to AWS",
       "new": false
      }
     ]
    },
    {
     "id": "3.6",
     "name": "Identify AWS storage services",
     "skills": [
      {
       "id": "3.6.1",
       "text": "Identifying the uses for object storage.",
       "short": "Object storage",
       "new": false
      },
      {
       "id": "3.6.2",
       "text": "Recognizing the differences in Amazon S3 storage classes.",
       "short": "S3 storage classes",
       "new": false
      },
      {
       "id": "3.6.3",
       "text": "Identifying block storage solutions (for example, Amazon Elastic Block Store [Amazon EBS], instance store).",
       "short": "Block storage",
       "new": false
      },
      {
       "id": "3.6.4",
       "text": "Identifying file services (for example, Amazon Elastic File System [Amazon EFS], Amazon FSx).",
       "short": "File services",
       "new": false
      },
      {
       "id": "3.6.5",
       "text": "Identifying cached file systems (for example, AWS Storage Gateway).",
       "short": "Cached file systems",
       "new": false
      },
      {
       "id": "3.6.6",
       "text": "Understanding use cases for lifecycle policies.",
       "short": "Lifecycle policies",
       "new": false
      },
      {
       "id": "3.6.7",
       "text": "Understanding use cases for AWS Backup.",
       "short": "AWS Backup",
       "new": false
      }
     ]
    },
    {
     "id": "3.7",
     "name": "Identify AWS artificial intelligence and machine learning (AI/ML) services and analytics services",
     "skills": [
      {
       "id": "3.7.1",
       "text": "Understanding AI/ML services and the tasks that they accomplish (for example, Amazon SageMaker AI, Amazon Lex).",
       "short": "AI/ML services",
       "new": false
      },
      {
       "id": "3.7.2",
       "text": "Identifying the services for data analytics (for example, Amazon Athena, Amazon Kinesis, AWS Glue, Amazon Quick).",
       "short": "Analytics services",
       "new": false
      }
     ]
    },
    {
     "id": "3.8",
     "name": "Identify services from other in-scope AWS service categories",
     "skills": [
      {
       "id": "3.8.1",
       "text": "Choosing the appropriate service to deliver messages and to send alerts and notifications.",
       "short": "Messaging and notifications",
       "new": false
      },
      {
       "id": "3.8.2",
       "text": "Choosing the appropriate service to meet business application needs.",
       "short": "Business applications",
       "new": false
      },
      {
       "id": "3.8.3",
       "text": "Choosing the appropriate option for business support assistance.",
       "short": "Business support options",
       "new": false
      },
      {
       "id": "3.8.4",
       "text": "Identifying the tools to develop, deploy, and troubleshoot applications.",
       "short": "Developer tools",
       "new": false
      },
      {
       "id": "3.8.5",
       "text": "Identifying the services that can present the output of virtual machines (VMs) on end-user machines.",
       "short": "End-user computing",
       "new": false
      },
      {
       "id": "3.8.6",
       "text": "Identifying the services that can create and deploy frontend and mobile services.",
       "short": "Frontend and mobile",
       "new": false
      },
      {
       "id": "3.8.7",
       "text": "Identifying the services that manage IoT devices.",
       "short": "IoT devices",
       "new": false
      }
     ]
    }
   ]
  },
  {
   "id": 4,
   "name": "Billing, Pricing, and Support",
   "weight": 12,
   "tasks": [
    {
     "id": "4.1",
     "name": "Compare AWS pricing models",
     "skills": [
      {
       "id": "4.1.1",
       "text": "Identifying when to use various compute purchasing options.",
       "short": "Compute purchasing options",
       "new": false
      },
      {
       "id": "4.1.2",
       "text": "Describing Reserved Instance flexibility.",
       "short": "Reserved Instance flexibility",
       "new": false
      },
      {
       "id": "4.1.3",
       "text": "Describing Reserved Instance behavior in AWS Organizations.",
       "short": "RIs in Organizations",
       "new": false
      },
      {
       "id": "4.1.4",
       "text": "Understanding incoming data transfer costs and outgoing data transfer costs (for example, from one Region to another Region, within the same Region).",
       "short": "Data transfer costs",
       "new": false
      },
      {
       "id": "4.1.5",
       "text": "Understanding pricing options for various storage options and tiers.",
       "short": "Storage pricing",
       "new": false
      }
     ]
    },
    {
     "id": "4.2",
     "name": "Understand resources for billing, budget, and cost management",
     "skills": [
      {
       "id": "4.2.1",
       "text": "Understanding the appropriate uses and capabilities of AWS Budgets and AWS Cost Explorer.",
       "short": "Budgets and Cost Explorer",
       "new": false
      },
      {
       "id": "4.2.2",
       "text": "Understanding the appropriate uses and capabilities of AWS Pricing Calculator.",
       "short": "Pricing Calculator",
       "new": false
      },
      {
       "id": "4.2.3",
       "text": "Understanding AWS Organizations consolidated billing and allocation of costs.",
       "short": "Consolidated billing",
       "new": false
      },
      {
       "id": "4.2.4",
       "text": "Understanding various types of cost allocation tags and their relation to billing reports (for example, AWS Cost and Usage Report).",
       "short": "Cost allocation tags",
       "new": false
      }
     ]
    },
    {
     "id": "4.3",
     "name": "Identify AWS technical resources and AWS Support options",
     "skills": [
      {
       "id": "4.3.1",
       "text": "Locating AWS whitepapers, blogs, and documentation on official AWS websites.",
       "short": "Whitepapers and docs",
       "new": false
      },
      {
       "id": "4.3.2",
       "text": "Identifying and locating AWS technical resources (for example, AWS Prescriptive Guidance, AWS Knowledge Center, AWS re:Post).",
       "short": "Technical resources",
       "new": false
      },
      {
       "id": "4.3.3",
       "text": "Identifying AWS Support options for AWS customers (for example, customer service and communities, Basic Support, AWS Business Support+, AWS Enterprise Support, AWS Unified Operations).",
       "short": "Support plans",
       "new": false
      },
      {
       "id": "4.3.4",
       "text": "Identifying the role of Trusted Advisor, AWS Health Dashboard, and the AWS Health API to help manage and monitor environments for cost optimization.",
       "short": "Trusted Advisor and Health",
       "new": false
      },
      {
       "id": "4.3.5",
       "text": "Identifying the role of the AWS Trust and Safety team to report abuse of AWS resources.",
       "short": "Trust and Safety team",
       "new": false
      },
      {
       "id": "4.3.6",
       "text": "Understanding the role of AWS Partners (for example, AWS Marketplace, independent software vendors, system integrators).",
       "short": "AWS Partners",
       "new": false
      },
      {
       "id": "4.3.7",
       "text": "Identifying the benefits of being an AWS Partner (for example, partner training and certification, partner events, partner volume discounts).",
       "short": "Partner benefits",
       "new": false
      },
      {
       "id": "4.3.8",
       "text": "Identifying the key services that AWS Marketplace offers (for example, cost management, governance and entitlement).",
       "short": "Marketplace services",
       "new": false
      },
      {
       "id": "4.3.9",
       "text": "Identifying technical assistance options available at AWS (for example, AWS Professional Services, AWS solutions architects).",
       "short": "Technical assistance",
       "new": false
      }
     ]
    }
   ]
  }
 ],
 "inScope": {
  "Analytics": [
   "Amazon Athena",
   "Amazon EMR",
   "AWS Glue",
   "Amazon Kinesis",
   "Amazon OpenSearch Service",
   "Amazon Quick",
   "Amazon Redshift"
  ],
  "Application Integration": [
   "Amazon EventBridge",
   "Amazon Simple Notification Service (Amazon SNS)",
   "Amazon Simple Queue Service (Amazon SQS)",
   "AWS Step Functions"
  ],
  "Business Applications": [
   "Amazon Connect",
   "Amazon Simple Email Service (Amazon SES)"
  ],
  "Cloud Financial Management": [
   "AWS Budgets",
   "AWS Cost and Usage Reports",
   "AWS Cost Explorer",
   "AWS Marketplace"
  ],
  "Compute": [
   "AWS Batch",
   "Amazon EC2",
   "AWS Elastic Beanstalk",
   "Amazon Lightsail",
   "AWS Outposts"
  ],
  "Containers": [
   "Amazon Elastic Container Registry (Amazon ECR)",
   "Amazon Elastic Container Service (Amazon ECS)",
   "Amazon Elastic Kubernetes Service (Amazon EKS)"
  ],
  "Customer Enablement": [
   "AWS Support"
  ],
  "Database": [
   "Amazon Aurora",
   "Amazon DocumentDB",
   "Amazon DynamoDB",
   "Amazon ElastiCache",
   "Amazon Neptune",
   "Amazon RDS"
  ],
  "Developer Tools": [
   "AWS CLI",
   "AWS CodeBuild",
   "AWS CodePipeline",
   "AWS X-Ray"
  ],
  "End User Computing": [
   "Amazon AppStream 2.0",
   "Amazon WorkSpaces",
   "Amazon WorkSpaces Secure Browser"
  ],
  "Frontend Web and Mobile": [
   "AWS Amplify"
  ],
  "Internet of Things (IoT)": [
   "AWS IoT Core"
  ],
  "Machine Learning": [
   "Amazon Comprehend",
   "Amazon Lex",
   "Amazon Polly",
   "Amazon Q",
   "Amazon Rekognition",
   "Amazon SageMaker AI",
   "Amazon Textract",
   "Amazon Transcribe",
   "Amazon Translate"
  ],
  "Management and Governance": [
   "AWS Auto Scaling",
   "AWS CloudFormation",
   "AWS CloudTrail",
   "Amazon CloudWatch",
   "AWS Compute Optimizer",
   "AWS Config",
   "AWS Control Tower",
   "AWS Health Dashboard",
   "AWS License Manager",
   "AWS Management Console",
   "AWS Organizations",
   "AWS Service Catalog",
   "Service Quotas",
   "AWS Systems Manager",
   "AWS Trusted Advisor",
   "AWS Well-Architected Tool"
  ],
  "Migration and Transfer": [
   "AWS Application Discovery Service",
   "AWS Application Migration Service",
   "AWS Database Migration Service (AWS DMS)",
   "Migration Evaluator",
   "AWS Migration Hub",
   "AWS Schema Conversion Tool (AWS SCT)"
  ],
  "Networking and Content Delivery": [
   "Amazon API Gateway",
   "Amazon CloudFront",
   "AWS Direct Connect",
   "AWS Global Accelerator",
   "AWS PrivateLink",
   "Amazon Route 53",
   "AWS Transit Gateway",
   "Amazon VPC",
   "AWS VPN",
   "AWS Site-to-Site VPN",
   "AWS Client VPN"
  ],
  "Security, Identity, and Compliance": [
   "AWS Artifact",
   "AWS Certificate Manager (ACM)",
   "AWS CloudHSM",
   "Amazon Cognito",
   "Amazon Detective",
   "AWS Directory Service",
   "AWS Firewall Manager",
   "Amazon GuardDuty",
   "AWS Identity and Access Management (IAM)",
   "AWS IAM Identity Center",
   "Amazon Inspector",
   "AWS Key Management Service (AWS KMS)",
   "Amazon Macie",
   "AWS Resource Access Manager (AWS RAM)",
   "AWS Secrets Manager",
   "AWS Security Hub",
   "AWS Shield",
   "AWS WAF"
  ],
  "Serverless": [
   "AWS Fargate",
   "AWS Lambda"
  ],
  "Storage": [
   "AWS Backup",
   "Amazon Elastic Block Store (Amazon EBS)",
   "Amazon Elastic File System (Amazon EFS)",
   "AWS Elastic Disaster Recovery",
   "Amazon FSx",
   "Amazon S3",
   "Amazon S3 Glacier",
   "AWS Storage Gateway"
  ]
 },
 "outOfScope": {
  "Analytics": [
   "Amazon AppFlow",
   "AWS Clean Rooms",
   "AWS Data Exchange",
   "Amazon DataZone",
   "Amazon Managed Streaming for Apache Kafka (Amazon MSK)"
  ],
  "Application Integration": [
   "AWS AppFabric",
   "Amazon Simple Workflow Service"
  ],
  "Compute": [
   "AWS Copilot",
   "AWS Wavelength"
  ],
  "Cost Management": [
   "AWS Application Cost Profiler",
   "Amazon DevPay"
  ],
  "Customer Enablement": [
   "AWS Activate",
   "AWS IQ",
   "Amazon Managed Services (AMS)"
  ],
  "Cloud Financial Management": [
   "AWS Billing Conductor"
  ],
  "Database": [
   "Amazon Keyspaces (for Apache Cassandra)",
   "Amazon MemoryDB for Redis OSS",
   "AWS AppConfig"
  ],
  "Developer Tools": [
   "AWS Application Composer",
   "AWS CodeArtifact",
   "AWS CodeDeploy",
   "Amazon CodeGuru",
   "AWS CloudShell",
   "AWS Device Farm"
  ],
  "Game Tech": [
   "Amazon GameLift"
  ],
  "Internet of Things (IoT)": [
   "AWS IoT Device Defender",
   "AWS IoT Greengrass"
  ],
  "Machine Learning": [
   "Amazon Fraud Detector",
   "Amazon Personalize"
  ],
  "Management and Governance": [
   "AWS Chatbot",
   "Amazon Data Lifecycle Manager",
   "AWS Launch Wizard"
  ],
  "Media Services": [
   "AWS Elemental Appliances and Software",
   "AWS Elemental MediaConnect",
   "AWS Elemental MediaConvert",
   "AWS Elemental MediaLive",
   "AWS Elemental MediaPackage",
   "AWS Elemental MediaTailor",
   "Amazon Interactive Video Service (Amazon IVS)"
  ],
  "Migration and Transfer": [
   "AWS Migration Hub Refactor Spaces",
   "AWS Transfer Family"
  ],
  "Networking and Content Delivery": [
   "AWS Cloud Map",
   "AWS Network Access Analyzer",
   "AWS Ground Station",
   "Amazon VPC Lattice"
  ],
  "Security, Identity, and Compliance": [
   "Amazon Cloud Directory",
   "AWS Network Firewall"
  ],
  "Storage": [
   "Amazon FSx for Lustre"
  ]
 }
});
