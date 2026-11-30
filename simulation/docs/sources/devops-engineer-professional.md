# DOP-C02 source review

Read on 2026-12-01. All questions and projects are written from the exam guide and the AWS docs.

## Official sources

- Exam guide DOP-C02 (AWS Certified DevOps Engineer - Professional): https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html
  - 6 domains (22, 17, 15, 15, 14, 17 percent), 19 tasks, 81 skills (17, 12, 13, 20, 7, 12). The guide lists skills without numbers; they are numbered in list order, as for CLF-C02 and SAA-C03.
  - 75 questions (65 scored, 10 unscored), scaled score 100-1,000, pass mark 750.
  - Target candidate: 2 or more years provisioning, operating and managing AWS environments, with SDLC and scripting experience.
  - Out of scope for the candidate: advanced networking, deep security recommendations for developers, database design and tuning, full-stack application code.
- Certification page: https://aws.amazon.com/certification/certified-devops-engineer-professional/
  - 180 minutes, 300 USD, English, Japanese, Korean and Simplified Chinese.
  - The Korean exam retires after 2026-12-31.
  - The page still links the DOP-C02 guide. No DOP-C03 or beta was announced as of 2026-12-01.

## Domains

1. SDLC Automation (22 percent): CI/CD pipelines, automated testing, artifacts, deployment strategies.
2. Configuration Management and IaC (17 percent): IaC and reusable components, multi-account automation, large-scale automation.
3. Resilient Cloud Solutions (15 percent): high availability, scalability, automated recovery.
4. Monitoring and Logging (15 percent): collecting logs and metrics, analysis, automated monitoring and events.
5. Incident and Event Response (14 percent): event sources, configuration changes in response to events, troubleshooting.
6. Security and Compliance (17 percent): IAM at scale, automated security controls, security monitoring and auditing.

## Newer names (checked in the AWS docs)

- Amazon Kinesis Data Firehose is now Amazon Data Firehose.
- AWS Fault Injection Simulator is now AWS Fault Injection Service.
- The guide already says Amazon Quick Sight (the BI feature of Amazon Quick).
- Security Hub standards checks use the name Security Hub CSPM.
- X-Ray SDKs are in maintenance mode; instrumentation answers use AWS Distro for OpenTelemetry.

## Service status

- **Never a correct answer:**
  - AWS OpsWorks (end of life in 2024; its docs are gone). Configuration management answers use Systems Manager State Manager, AWS Config and AppConfig.
  - AWS CodeStar (discontinued in 2024; its docs are gone).
  - AWS Copilot CLI (end of support 2026-06-12).
  - AWS Proton (end of support 2026-10-07).
  - AWS App Runner: no longer open to new customers.
  - AWS App2Container: no longer open to new customers (sign-up closed 2025-11-07).
  - Amazon S3 Glacier standalone vaults: no longer open to new customers. S3 Glacier storage classes are fine.
  - Amazon CodeGuru Reviewer (closed, see the DVA-C03 notes). CodeGuru Profiler is still documented.
  - Systems Manager Incident Manager and SageMaker Model Monitor: no longer open to new customers (found in the SAP-C03 pass).
- **Available:** CodeCommit, CodeArtifact, Elastic Beanstalk, Serverless Application Repository, License Manager, Managed Grafana, Managed Service for Prometheus, Detective, Systems Manager OpsCenter and State Manager.

## Tracks for projects

- PIPE: SDLC automation (Domain 1)
- IAC: Configuration management and IaC (Domain 2)
- RES: Resilient cloud solutions (Domain 3)
- OBS: Monitoring and logging (Domain 4)
- INC: Incident and event response (Domain 5)
- SEC: Security and compliance (Domain 6)
