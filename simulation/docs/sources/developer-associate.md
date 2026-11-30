# DVA-C03 source review

Read on 2026-11-30. All questions and projects are written from the exam guide and the AWS docs.

## Official sources

- Exam guide DVA-C03: https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html
  - 4 domains (30, 26, 22, 22 percent), 12 tasks, 72 skills (14 new), imported as the `developer-associate` guide.
  - 65 questions (50 scored), pass mark 720 of 1,000.
  - 56 in-scope and 19 out-of-scope services.
- Certification page: https://aws.amazon.com/certification/certified-developer-associate/
  - 130 minutes, 150 USD.
- Comparison of DVA-C02 and DVA-C03: https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/dva-03-comparison.html
  - DVA-C03 registration opened 2026-10-27.
  - The last day for DVA-C02 is 2026-11-30, and DVA-C03 is in use from 2026-12-01.
  - Because of this, we build DVA-C03, not DVA-C02.

## What changed from DVA-C02

- **New task 2.3:** AI service security, with 5 skills:
  - access to AI services
  - private connectivity, and data not used for training
  - input and output filtering
  - AI agent security
  - sensitive data in logs
- **New skills:** AI coding tools (1.1.9), managed AI services (1.1.10), presigned URLs (2.1.4), container images (3.1.2), container deployments (3.3.2), and AI tools for tests, CI/CD, troubleshooting and optimization (3.2.5, 3.3.9, 4.1.5, 4.3.6).
- **Consolidated skills:**
  - DynamoDB is one skill (1.3.4).
  - Encryption and sensitive data are one task (2.2).
  - Testing is one task (3.2).
  - Observability and optimization are merged.
- **In-scope services added:** Amazon Bedrock, Amazon Bedrock AgentCore, Amazon Quick, Kiro, AWS PrivateLink, ACM, AWS Private CA, AWS SAM, Amazon Data Firehose, S3 Glacier.
- **Out of scope:** Amazon SageMaker AI and Strands Agents are now on the out-of-scope list.
- **No longer listed in scope:** Amazon Q Developer and AWS AppSync.

## Service status (never a correct answer)

- **AWS Copilot CLI:** end of support on 2026-06-12. Skill 3.2.4 still names "Copilot environments" as an example, but questions use Lambda aliases, image tags, Amplify branches and API Gateway stages instead.
- **AWS Cloud9:** no longer available to new customers. Use AWS CloudShell or the IDE toolkits.
- **Amazon CodeGuru Reviewer:** no new repository associations since 2025-11-07. Code review questions use AI coding tools (Kiro) instead.
- **X-Ray SDKs and daemon:** in maintenance mode since 2026-02-25. Tracing questions use the AWS Distro for OpenTelemetry (ADOT) with X-Ray as the backend.
- **Amazon Q Developer:** IDE plugins end support on 2027-04-30, and AWS points to Kiro. The console chat is now the AWS assistant.
- **AWS CodeCommit:** is available, but it is not in the DVA-C03 service list. Repository questions use GitHub or other repositories connected to CodePipeline.

## Tracks for projects

- DEV: Develop and integrate (Domain 1)
- SEC: Security and AI safety (Domain 2)
- OPS: Deploy and operate (Domains 3 and 4)
