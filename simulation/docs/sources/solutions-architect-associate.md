# SAA-C03 source review

Read on 2026-11-30. All questions and projects are written from the exam guide and the AWS docs.

## Official sources

- Exam guide SAA-C03: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html
  - Guide version 1.1, published 2026-10-29 (1.0 on 2026-08-28). No newer exam version is announced.
  - 4 domains (30, 26, 24, 20 percent), 15 tasks, 82 skills, imported as the `solutions-architect-associate` guide.
  - 65 questions (50 scored), pass mark 720 of 1,000.
- Certification page: https://aws.amazon.com/certification/certified-solutions-architect-associate/
  - 130 minutes, 150 USD.
- Revisions: Amazon Elastic Transcoder was removed from the in-scope list in version 1.1.

## Skills

- The guide lists "Knowledge of" and "Skills in" items per task, without numbers.
- We number the "Skills in" items in order (1.1.1, 1.1.2, ...), as for CLF-C02.
- Some skills repeat across tasks (for example, "Using purpose-built AWS services for workloads" in 2.1 and 2.2, and database engine choice in 3.3 and 4.3). Questions for each copy follow the angle of its task: resilience, performance or cost.

## Service status (never a correct answer)

These services are on the in-scope list but closed, ending or no longer sold by AWS:

- **AWS Data Pipeline:** no longer available to new customers, in maintenance mode. Use AWS Glue, Step Functions or Amazon MWAA style orchestration instead (MWAA itself is out of scope).
- **AWS Proton:** end of support on 2026-10-07.
- **AWS Snow Family:** Snowball Edge is no longer available to new customers. Offline transfer questions use AWS Data Transfer Terminal; online transfers use AWS DataSync, Direct Connect or Transfer Family.
- **Amazon Glacier (standalone vault service):** no longer accepting new customers. The S3 Glacier storage classes (Instant Retrieval, Flexible Retrieval, Deep Archive) remain the correct choices for archives.
- **AWS Application Discovery Service and AWS Migration Hub:** no longer open to new customers; AWS points to AWS Transform.
- **Amazon FSx File Gateway:** no longer available to new customers. Amazon S3 File Gateway, Tape Gateway and Volume Gateway remain.
- **VMware Cloud on AWS:** sold by Broadcom, with no AWS documentation page; not used as a correct answer.
- **AWS X-Ray SDKs:** in maintenance mode; the X-Ray service itself is fine.

## Tracks for projects

- SEC: Secure architectures (Domain 1)
- RES: Resilient architectures (Domain 2)
- PERF: High-performing architectures (Domain 3)
- COST: Cost-optimized architectures (Domain 4)
