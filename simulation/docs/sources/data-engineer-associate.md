# DEA-C01 source review

Read on 2026-11-30. All questions and projects are written from the exam guide and the AWS docs.

## Official sources

- Exam guide DEA-C01 (AWS Certified Data Engineer - Associate): https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01.html
  - Guide version 1.1, published 2025-12-12. Version 1.1 merged the separate knowledge and skills lists into one numbered skill list per task.
  - 4 domains (34, 26, 22, 18 percent), 17 tasks, 120 numbered skills, imported as the `data-engineer-associate` guide.
  - 65 questions (50 scored, 15 unscored), scaled score 100-1,000, pass mark 720.
- Certification page: https://aws.amazon.com/certification/certified-data-engineer-associate/
  - 130 minutes, 150 USD. Offered in English, Japanese, Korean and Simplified Chinese.
  - The exam uses short service names; the list is available through the Help button during the exam.
- Launch: https://aws.amazon.com/blogs/training-and-certification/registration-open-for-aws-certified-data-engineer-associate-beta-exam/
  - The beta ran from 2023-11-27 to 2024-01-12. The standard exam has been available since April 2024.
  - AWS Certified Data Analytics - Specialty retired on 2024-04-09.
- No DEA-C02 had been announced as of 2026-11-30.

## What changed in version 1.1

- **New skills:**
  - 1.2.10: LLMs for data processing.
  - 2.1.7: open table formats such as Apache Iceberg.
  - 2.1.8: vector index types (HNSW, IVF).
  - 2.2.6: business data catalogs with Amazon SageMaker Catalog.
  - 2.4.6: vectorization concepts (Bedrock knowledge bases).
  - 4.1.7: domains, domain units and projects in SageMaker Unified Studio.
  - 4.5.6: data access through SageMaker Catalog projects.
  - 4.5.7: governance frameworks and data sharing patterns.
- **Reworded skills:**
  - 1.4.8: IaC with CloudFormation and the CDK.
  - 2.1.3: HNSW with Aurora PostgreSQL, and MemoryDB for fast key/value access.
  - 2.4.4: lineage with SageMaker Catalog.
  - 3.1.6: data preparation with SageMaker Unified Studio.
  - 3.2.3: SQL in Redshift as well as Athena.
  - 4.2.5 and 4.2.6: role, tag and attribute-based access, and least privilege.
  - 4.3.4: encryption before transit.
  - 4.5.5: data sovereignty.
- **In-scope services added:** Amazon Aurora, Amazon Q, Amazon Bedrock, Amazon Kendra, AWS Data Exchange, Amazon S3 Tables.
- **In-scope services removed:** AWS Cloud9, AWS CodeCommit, AWS SCT.

## Newer services and names (checked in the AWS docs)

- **Amazon SageMaker Unified Studio:** part of the next generation of SageMaker. Administrators set up domains; users work in projects. https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/what-is-sagemaker-unified-studio.html
- **Amazon SageMaker Catalog:** a business catalog for project inventory assets. It supports business names, glossary terms and metadata forms, publishing, and subscriptions. https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/working-with-business-catalog.html
- **Amazon S3 Tables:** table buckets optimized for tabular data in Apache Iceberg. https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables.html
- **Amazon Data Firehose:** the current name for Kinesis Data Firehose. It delivers to S3, Redshift, OpenSearch, Splunk, Iceberg tables and HTTP endpoints. https://docs.aws.amazon.com/firehose/latest/dev/what-is-this-service.html
- **Amazon MemoryDB:** durable in-memory database, compatible with Valkey and Redis OSS. The guide's older name is "MemoryDB for Redis".
- **Amazon Quick:** QuickSight became Amazon Quick. Its BI feature is Quick Sight, with docs at quick/latest/userguide/.
- **Athena for Apache Spark:** PySpark engine version 3 runs in-console notebooks. Spark 3.5 runs from SageMaker Unified Studio notebooks or Spark Connect clients. https://docs.aws.amazon.com/athena/latest/ug/notebooks-spark.html
- **EMR Notebooks:** now EMR Studio Workspaces in the console.

## Service status (never a correct answer)

- **Amazon Kendra:** no longer open to new customers; use Bedrock Knowledge Bases instead. Kendra is on the in-scope list but is never a correct answer.
- **AWS Application Discovery Service:** no longer open to new customers (AWS Transform replaces it).
- **AWS Snowball Edge (Snow Family):** no longer available to new customers. Use DataSync for online transfers and AWS Data Transfer Terminal for physical transfers.
- **AWS Data Pipeline:** no longer available to new customers.
- **Kinesis Data Analytics for SQL applications:** discontinued; applications were deleted from 2026-01-27. Use Managed Service for Apache Flink.
- **AWS SCT:** removed from the in-scope list. DMS Schema Conversion is the correct answer for schema conversion.
- **SageMaker Studio Classic:** no new onboarding. Lineage questions use SageMaker ML Lineage Tracking and SageMaker Catalog.
- **AWS CloudTrail Lake:** no longer open to new customers from 2026-05-31. Audit SQL questions use a trail to S3 with Athena. https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake.html
- **CloudWatch Logs Infrequent Access:** renamed the Essentials log class; it costs less to ingest and has fewer features (no metric filters or subscription filters); storage costs the same.
- **Out of scope (not used as answers):** X-Ray, Fault Injection Service, Elastic Beanstalk, App Runner, Lightsail, Amplify, AppSync, SES, Migration Hub, FinSpace, DevOps Guru, EC2 Image Builder.

## Tracks for projects

- ING: Ingestion and transformation (Domain 1)
- STO: Data stores and modeling (Domain 2)
- OPS: Data operations and quality (Domain 3)
- GOV: Security and governance (Domain 4)
