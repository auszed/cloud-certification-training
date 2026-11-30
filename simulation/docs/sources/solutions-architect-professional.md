# SAP-C03 source review

Read on 2026-11-30. All questions and projects are written from the exam guide and the AWS docs.

## Official sources

- Exam guide SAP-C03 (AWS Certified Solutions Architect - Professional): https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03.html
  - 5 domains (25, 25, 15, 15, 20 percent), 21 tasks, 115 numbered skills (34, 24, 19, 17, 21), imported as the `solutions-architect-professional` guide.
  - 75 questions (65 scored, 10 unscored), scaled score 100-1,000, pass mark 750.
  - Target candidate: 2 or more years designing and implementing AWS solutions, including serverless and AI-integrated architectures in multi-account environments.
  - Out of scope for the candidate: in-depth operating system knowledge, ML model training and fine-tuning, security incident forensics, application code development and debugging.
- Certification page: https://aws.amazon.com/certification/certified-solutions-architect-professional/
  - 180 minutes, 300 USD.
- Comparison page: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/sap-03-comparison.html
  - SAP-C02 was in use until 2026-11-16; SAP-C03 is in use from 2026-11-17. Registration opened 2026-10-27. There was no beta.

## Domains

1. Architecture Design and Implementation Built for the Cloud (25 percent): cloud-native design, AI and ML integration, hybrid integration, networks, data and storage.
2. Security, Compliance, and Governance (25 percent): identity, encryption, multi-account governance, compliance, responsible AI controls.
3. Cost-Optimized Architecture Design (15 percent): pricing models, data transfer, cost allocation, storage and database costs.
4. Resilience, Migration, and Business Continuity (15 percent): migration, disaster recovery, business continuity.
5. Operational Excellence and Automation (20 percent): IaC, CI/CD and DevSecOps, observability, operational automation.

## What changed from SAP-C02

- **New content:**
  - Durable workflows with Step Functions and Lambda durable functions.
  - Service mesh with VPC Lattice and ECS Service Connect; ECR scans and lifecycle policies.
  - WebSocket APIs; multi-tenant isolation.
  - Generative AI, agents (Bedrock AgentCore), SageMaker AI inference and RAG with Bedrock Knowledge Bases.
  - Hybrid compute: EKS Anywhere, ECS Anywhere, Outposts, Local Zones. IPv6 dual-stack.
  - Lakehouse (Iceberg), MSK, AppFlow, Clean Rooms.
  - Cognito and EKS Pod Identity; IAM Roles Anywhere; post-quantum cryptography.
  - Data residency, AWS Artifact, threat modeling; Bedrock Guardrails, AgentCore Identity, human approval steps.
  - AI cost tiers and batching, cross-Region inference, cost-effective observability.
  - Multi-cluster container DR; pipeline scanning and signing; Bedrock Evaluations.
  - Container Insights, AI workload metrics, CloudWatch Synthetics and RUM; circuit breakers, bulkheads and backoff; automated runbooks.
- **Removed:** application upgrade path, delegating to AWS, migration-tool security.
- **In-scope services added (among others):** AWS CDK, Clean Rooms, Cloud WAN, CodeCommit, Cost Categories, Data Transfer Terminal, AWS Distro for OpenTelemetry, Fault Injection Service, Local Zones, Resilience Hub, AWS Transform, Verified Access, Reserved Instances.
- **In-scope services removed:** all IoT services, AppStream 2.0, WorkSpaces, Elastic Transcoder, Kinesis Video Streams, single-purpose AI services (now covered by Bedrock and SageMaker AI), CodeGuru, Lightsail, Pinpoint, SES, Amplify, App Runner, AWS Batch, CodeArtifact, Data Exchange, Health Dashboard, License Manager, Proton, Service Catalog, Wavelength.

## Newer services and names (checked in the AWS docs)

- **Lambda durable functions:** multi-step workflows that run for up to one year. Checkpoints and replay recover from failures; waits suspend without compute charges (human-in-the-loop, polling). https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html
- **AWS Transform MGN:** the new name for AWS Application Migration Service. Continuous block-level replication with cutovers of minutes, into Regions, Local Zones or Outposts. https://docs.aws.amazon.com/mgn/latest/ug/what-is-mgn.html
- **AWS KMS post-quantum:**
  - ML-DSA key specs create asymmetric signing keys. https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-choose-key-spec.html
  - Hybrid post-quantum TLS (ECDH with ML-KEM) protects connections to the KMS, ACM and Secrets Manager endpoints. https://docs.aws.amazon.com/kms/latest/developerguide/pqtls.html
- **Amazon Bedrock AgentCore Identity:** workload identities and credential providers for agents. Agents act on behalf of users, with an inbound JWT authorizer. https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity.html
- **Amazon Quick:** QuickSight became Amazon Quick, and its BI feature is Quick Sight. The guide still says Amazon QuickSight; questions use the guide name and mention both.
- **Route 53 Resolver:** the docs now say Route 53 VPC Resolver. Questions keep the guide name.
- **Security Hub CSPM:** the guide names both AWS Security Hub and Security Hub CSPM. Standards checks use Security Hub CSPM.
- **Amazon MemoryDB:** compatible with Valkey and Redis OSS.

## Service status

- **AWS CodeCommit:** available. The docs carry no notice of closure, and it is in scope for 5.2.1.
- **AWS SCT:** available and in scope. DMS Schema Conversion is the managed option for schema conversion in the console.
- **Amazon Timestream for LiveAnalytics:** the docs point new workloads to Timestream for InfluxDB. Time-series answers use Timestream for InfluxDB.
- **Never a correct answer:**
  - AWS Application Discovery Service and AWS Migration Hub are no longer open to new customers. Discovery and wave planning use AWS Transform.
  - Snowball Edge (Snow Family) is no longer available to new customers. Physical transfers use AWS Data Transfer Terminal; online transfers use DataSync.
  - Amazon Kendra is closed to new customers; use Bedrock Knowledge Bases.
  - CloudTrail Lake has been closed to new customers since 2026-05-31. Use organization trails with Athena or Security Lake.
  - AWS Proton, AWS Data Pipeline and Kinesis Data Analytics for SQL.
- **Out of scope (not used as answers):** IoT services, WorkSpaces, AppStream 2.0, Lightsail, Amplify, App Runner, AWS Batch, Service Catalog, License Manager, Wavelength, SES, Pinpoint, CodeGuru, CodeArtifact, RDS Custom for Oracle, GameLift, Braket, Ground Station, media services.

## Tracks for projects

- CLD: Cloud-native, AI, hybrid, network and data architecture (Domain 1)
- SEC: Security, compliance and governance (Domain 2)
- CST: Cost optimization (Domain 3)
- RES: Resilience, migration and continuity (Domain 4)
- OPS: Operational excellence and automation (Domain 5)
