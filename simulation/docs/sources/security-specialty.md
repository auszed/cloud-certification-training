# SCS-C03 source review

Read on 2026-12-01. All questions and projects are written from the exam guide and the AWS docs.

## Official sources

- Exam guide SCS-C03 (AWS Certified Security - Specialty), version 1.0 (2026-03-26): https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html
  - 6 domains (16, 14, 18, 20, 18, 14 percent), 16 tasks, 70 numbered skills (13, 9, 16, 8, 12, 12).
  - 65 questions (50 scored, 15 unscored). Response types: multiple choice, multiple response, ordering and matching. Scaled score 100-1,000, pass mark 750.
  - Target candidate: the equivalent of 3-5 years securing cloud solutions.
  - Out of scope for the candidate: designing cryptographic algorithms, packet-level traffic analysis, architecting overall cloud deployments, managing end-user compute, training ML models.
  - Out-of-scope services: Amazon MWAA, AWS Payment Cryptography.
  - The in-scope list notes that security affects all services: the security settings of a service are in scope even when the service itself is not.
- Certification page: https://aws.amazon.com/certification/certified-security-specialty/
  - 170 minutes, 300 USD. English, Japanese, Korean, Portuguese (Brazil), Simplified Chinese and Spanish (Latin America); the Simplified Chinese, Spanish (Latin America) and Portuguese (Brazil) versions retire after 2026-12-31.
- Dates (AWS Training and Certification blog "AWS expands AI certification portfolio and updates security certification", published 2025-10-14, and the guide's comparison appendix):
  - 2025-10-14: registration for SCS-C03 opens.
  - 2025-12-01: last day for SCS-C02.
  - 2025-12-02: SCS-C03 in use.

## Domains

1. Detection (16 percent): monitoring and alerting for an account or organization, logging solutions, troubleshooting monitoring and logging.
2. Incident Response (14 percent): designing and testing a response plan, responding to security events.
3. Infrastructure Security (18 percent): edge controls, compute workload controls (including GenAI guardrails), network controls.
4. Identity and Access Management (20 percent): authentication, authorization.
5. Data Protection (18 percent): data in transit, data at rest, secrets and key material.
6. Security Foundations and Governance (14 percent): multi-account strategy, secure consistent deployment, compliance evaluation.

New in SCS-C03 (appendix): 2.2.3 validating findings, 3.1.4 OCSF and third-party WAF rules, 3.2.7 GenAI guardrails (OWASP Top 10 for LLM applications), 5.1.3 inter-node encryption, 5.3.3 imported compared with AWS-generated key material, 5.3.4 data masking, 5.3.5 multi-Region keys and certificates.

## Service status (checked in the AWS docs)

- **Never a correct answer:**
  - Amazon CodeGuru Security: support ended 2025-11-20 (skill 3.2.6). Pipeline code scanning uses Amazon Inspector Code Security (SAST, dependencies, IaC) and Amazon Q Developer.
  - AWS Audit Manager: maintenance mode, no setup in new accounts from 2026-04-30 (skill 6.3.2). AWS points to AWS Config conformance packs; AWS Artifact stays the source of AWS compliance reports.
  - AWS CloudTrail Lake: closed to new customers from 2026-05-31. Log queries use a trail to S3 with Athena, CloudWatch Logs Insights or Security Lake.
  - Amazon Q Business: no longer open to new customers (AWS points to Amazon Quick).
  - S3 Glacier Vault Lock on standalone Glacier vaults: standalone vaults are closed to new customers (skill 5.2.2). Integrity answers use S3 Object Lock and versioning.
  - Systems Manager Incident Manager and Change Manager: no longer open to new customers. Response runbooks use Systems Manager Automation and OpsCenter.
  - Amazon Q Developer IDE plugins end support on 2027-04-30; IDE answers prefer Kiro (Q Developer CLI and console features are fine).
  - SageMaker Studio Classic: no new onboarding.
  - Amazon SNS message data protection: not available to new customers from 2026-04-30 (skill 5.3.4). AWS recommends a Lambda flow with Bedrock Guardrails; logs use CloudWatch Logs data protection policies.
  - SSE-C on new S3 general purpose buckets: disabled by default since April 2026 (skill 5.2.1).
  - AWS Well-Architected Agent: preview (skill 6.3.3).
- **Available:** GuardDuty (including Runtime Monitoring), Security Hub (the current Security Hub and the legacy Security Hub CSPM standards checks), Security Lake (OCSF), Macie, Inspector, Detective, Config, CloudTrail, CloudWatch (Logs Insights, Logs data protection), Systems Manager (Session Manager, Patch Manager, State Manager, Automation, OpsCenter), EC2 Image Builder, EC2 Instance Connect, Fault Injection Service, Resilience Hub, Application Recovery Controller, Shield Advanced, WAF, Firewall Manager, Network Firewall, Route 53 Resolver DNS Firewall, Verified Access, Verified Permissions, Network Access Analyzer, IAM Access Analyzer, IAM Identity Center, IAM Roles Anywhere, Cognito, Directory Service, KMS (including external key stores and multi-Region keys), CloudHSM, Private CA, ACM, Secrets Manager, Backup, Data Lifecycle Manager, DataSync, Organizations (SCPs, RCPs, declarative policies, AI services opt-out policies), Control Tower, Service Catalog, RAM, CloudFormation Guard, Bedrock Guardrails, Managed Grafana, User Notifications.
- Automated Forensics Orchestrator for Amazon EC2 and EKS is an AWS Guidance (CDK deployment, Security Hub custom actions, Step Functions), not a managed service.

## Tracks for projects

- DET: Detection and logging (Domain 1)
- IR: Incident response (Domain 2)
- INFRA: Edge, compute and network security (Domain 3)
- IAM: Identity and access (Domain 4)
- DATA: Data protection and keys (Domain 5)
- GOV: Foundations and governance (Domain 6)
