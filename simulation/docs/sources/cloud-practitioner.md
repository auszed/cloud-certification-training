# CLF-C02 source review (topics only)

Read on 2026-11-29. Only titles and one-line scenarios were used to choose topics; all projects and questions are written from the exam guide and the AWS docs. The Skill Builder account is on the free tier, so course contents behind the subscription were not read.

## Official sources

- Exam guide v1.3 (2026-10-29): https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html
  - 4 domains (24, 30, 34, 12 percent), 19 tasks, 88 skills, written to `data/cloud-practitioner/guide.js`.
  - 65 questions (50 scored), 90 minutes, pass mark 700 of 1,000, 100 USD.
- Exam prep plan: https://skillbuilder.aws/category/exam-prep/cloud-practitioner-foundational-CLF-C02
  - Step 1: exam guide, official practice question set.
  - Step 2: official pretest, AWS Cloud Practitioner Essentials course.
  - Step 3: exam prep overview, domain 1-4 review and practice, SimuLearn domain 1-3 practice, Escape Room.
  - Step 4: official practice exam, exam prep summary.

## SimuLearn topics and the projects they shaped

| SimuLearn topic | Our project (planned) | Skills |
|---|---|---|
| Cloud Computing Essentials (reliable web page) | cloud-value | 1.1.1, 1.1.2, 1.4.x |
| Cloud First Steps (reliable, available system) | highly-available-web | 3.2.2, 3.2.3, 3.3.4, 3.3.5 |
| Computing Solutions (more power for an EC2 app) | pick-compute, rightsize-automate | 3.3.1-3.3.3, 1.4.4 |
| First NoSQL Database (viewer behavior data) | choose-database | 3.4.3 |
| Networking Concepts (bank network and internet) | build-network | 3.5.1, 3.5.2 |
| Cloud Economics (cost estimate for a store) | estimate-costs | 4.1.4, 4.1.5, 4.2.1, 4.2.2 |
| File Systems in the Cloud (files across offices) | share-files-backup | 3.6.4, 3.6.5 |
| Databases in Practice | choose-database | 3.4.1, 3.4.2 |
| Core Security Concepts | lock-down-account, shared-responsibility | 2.1.x, 2.3.x |
| Auto-Healing and Scaling Applications | highly-available-web | 3.3.4, 3.3.5 |
| Highly Available Web Applications | highly-available-web, multi-region | 3.2.x |
| Connecting VPCs | build-network | 3.5.4 |
| Exploring Amazon S3 (exam prep, domain 1) | store-objects | 3.6.1, 3.6.2, 3.6.6 |
| Exploring AWS Lambda and Amazon EventBridge (domain 2) | event-driven-orders | 3.8.1, 3.8.4 |
| Exploring Amazon EC2 (domain 3) | pick-compute | 3.3.1 |

## Skills with no SimuLearn topic (designed from the exam guide)

Well-Architected (1.2), migration and CAF (1.3), compliance and governance (2.2), encryption (2.2.4), edge security (2.4), deployment methods (3.1), AI and analytics (3.7), business apps (3.8.2, 3.8.5-3.8.7), purchasing options (4.1.1-4.1.3), Organizations billing and tags (4.2.3, 4.2.4), support and partners (4.3).

## Icons still needed

The stubs use existing icons. Built projects will need official AWS icons that are not in `assets/aws-icons/` yet, for example Route 53, CloudFront, Elastic Load Balancing, Auto Scaling, EBS, EFS, Organizations, Trusted Advisor, Shield, WAF, GuardDuty, Artifact, Direct Connect, IAM Identity Center.
