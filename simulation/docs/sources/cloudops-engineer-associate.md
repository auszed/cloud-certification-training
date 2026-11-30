# SOA-C03 source review

Read on 2026-11-30. All questions and projects are written from the exam guide and the AWS docs.

## Official sources

- Exam guide SOA-C03 (AWS Certified CloudOps Engineer - Associate): https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html
  - The guide URL still says "sysops-administrator"; the exam was renamed CloudOps Engineer with SOA-C03.
  - Guide version 1.2, published 2026-10-29 (1.0 on 2025-09-30, 1.1 on 2026-06-01).
  - 5 domains (22, 22, 22, 16, 18 percent), 13 tasks, 53 numbered skills, imported as the `cloudops-engineer-associate` guide.
  - 65 questions (50 scored), pass mark 720 of 1,000.
- Certification page: https://aws.amazon.com/certification/certified-cloudops-engineer-associate/
  - 130 minutes, 150 USD.
  - The exam in Simplified Chinese and Korean is retired after 2026-11-19.
- SOA-C02 was in use until 2025-09-29; SOA-C03 since 2025-09-30.

## What changed

- **From SOA-C02:** the Cost and Performance Optimization domain is gone; its tasks moved to Task 1.3. New content: the CloudWatch agent for EC2, ECS and EKS (1.1.2), CloudFormation and the CDK (3.1.2), compliance enforcement (4.1.5) and CloudWatch network monitoring (5.3.5). S3 static website hosting was removed. VPNs moved to Task 5.1.
- **Version 1.1 skill changes:** monitoring for serverless, compute and AI workloads (1.1.1); Kiro and AWS DevOps Agent for remediation (1.2.1); Amazon S3 Files for shared storage (1.3.4); DR strategies named (2.3.4); EventBridge and DevOps Agent for event-driven automation (3.2.2); Organizations, SCPs and IAM Identity Center (4.1.3); Config conformance packs (4.1.5); AWS Security Agent for findings (4.2.5); VPC endpoints, PrivateLink and peering (5.1.2).
- **In-scope services added in 1.1:** Amazon Bedrock, AWS DevOps Agent, AWS Health Dashboard, Kiro, AWS Security Agent.

## Newer services (checked in the AWS docs)

- **AWS DevOps Agent:** an AI agent that investigates incidents, proposes mitigations and reviews code changes for production risk. https://docs.aws.amazon.com/devopsagent/latest/userguide/about-aws-devops-agent.html
- **AWS Security Agent (now part of AWS Continuum):** security reviews, threat models and on-demand penetration tests. https://docs.aws.amazon.com/securityagent/latest/userguide/what-is.html
- **Amazon S3 Files:** a shared file system, built on Amazon EFS, that gives file access to data in S3 buckets. https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-files.html
- **Kiro:** AI development tool. https://aws.amazon.com/documentation-overview/kiro/
- **CloudWatch network monitoring:** Network Flow Monitor, Internet Monitor and Network Synthetic Monitor. https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Network-Monitoring-Sections.html

## Service status (never a correct answer)

- **X-Ray SDKs and daemon:** in maintenance mode; tracing questions use ADOT with X-Ray.
- **Amazon FSx File Gateway:** no longer available to new customers. S3 File Gateway, Tape Gateway and Volume Gateway remain.
- **Legacy Cost and Usage Reports:** still available, but CUR 2.0 through Data Exports is the current form.
- **Amazon Q Developer, AppSync, WorkDocs, Kendra and others:** removed from the out-of-scope list in 1.1, but not in scope either; not used.
- Out of scope (not used as answers): EMR, MSK, Transfer Family, Application Migration Service, Cloud WAN, CloudHSM, Security Lake, FSx for OpenZFS, Neptune, Timestream, Lightsail.

## Tracks for projects

- MON: Monitoring and performance (Domain 1)
- REL: Reliability and continuity (Domain 2)
- DEP: Deployment and automation (Domain 3)
- SEC: Security and compliance (Domain 4)
- NET: Networking and content delivery (Domain 5)
