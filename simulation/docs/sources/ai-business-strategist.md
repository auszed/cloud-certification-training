# AIB-C01 source review

Read on 2026-11-30. All questions and projects are written from the exam guide and the AWS docs.

## Official sources

- Exam guide AIB-C01 (AWS Certified AI Business Strategist): https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html
  - First version; the guide has no revisions page yet.
  - 4 domains (24, 28, 24, 24 percent), 13 tasks, 58 numbered skills, imported as the `ai-business-strategist` guide.
  - Standard exam: 130 minutes. Scaled score 100-1,000, pass mark 700, compensatory scoring.
  - Question types: multiple choice and multiple response. No penalty for guessing.
- Certification page: https://aws.amazon.com/certification/certified-ai-business-strategist/
  - Category: Business. The exam is in beta.
  - Beta exam: 85 questions in 170 minutes, 50 USD (standard price 100 USD). English and Japanese.
  - Pearson testing center or online proctored. The Official Practice Exam is not available during the beta.
  - The page says the exam assesses business judgment and does not assess AWS services knowledge.
- Launch blog (2026-09-01): https://aws.amazon.com/blogs/training-and-certification/introducing-aws-certified-ai-business-strategist-built-for-the-people-who-scale-ai/
  - Beta registration opened 2026-09-01; beta delivery began 2026-09-29.
  - Earn it by 2027-02-15 for an extra Early Adopter badge. More languages at general availability.
- The standard question count is not published yet. The simulator uses the beta form (85 questions, 170 minutes) and notes the 130-minute standard duration.

## Target candidate

- Business professionals who evaluate, champion or scale AI initiatives: product and program managers, sales, line-of-business managers, consultants, marketers, business analysts.
- Works alongside technical teams but doesn't build AI solutions. No coding or hands-on AWS experience required.
- Out of scope: building or coding models, data or feature engineering, tuning, pipelines, statistics, configuring AWS services, security implementation, running AI systems in production.

## In-scope services and frameworks (strategic level only)

- **Amazon Bedrock:** GenAI platform. Guardrails, Knowledge Bases, and four inference service tiers: Reserved, Priority, Standard and Flex. https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html
- **Amazon SageMaker AI:** custom ML; when to use managed or custom solutions. https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html
- **Amazon Quick:** the AWS docs now title it AWS Quick, an AI-powered service with Quick Sight (BI), Quick Flows, Quick Automate, Quick Index and Quick Research. https://docs.aws.amazon.com/quick/latest/userguide/what-is.html
- **AWS CAF:** six perspectives (business, people, governance, platform, security, operations) and the journey phases envision, align, launch and scale. https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/welcome.html
  - The separate AWS CAF for AI whitepaper is archived; its HTML link redirects to the Machine Learning Lens. Use the CAF overview and the Responsible AI Lens as refs.
  - The guide's phases for skill 4.4.1 are envision, experiment, launch and scale; questions keep the guide's wording.
- **Well-Architected Responsible AI Lens:** AWS responsible AI dimensions: controllability, privacy, security, safety, veracity, robustness, fairness, explainability, transparency, governance. https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html
- **AWS shared responsibility model** for AI workloads, at a governance level.
- **Pricing and cost:** consumption, instance and seat-based pricing; Savings Plans; AWS Pricing Calculator; AWS Cost Explorer; AWS Marketplace for build-buy-partner decisions.

## Out of scope (never a correct answer)

- Infrastructure and compute (EC2, Lambda), networking (VPC, CloudFront), databases and storage (RDS, S3), containers (ECS, EKS), developer tools (CodePipeline, CloudFormation), security configuration (IAM policy writing, KMS), IoT and media.
- Questions test decisions, not configuration. Technical steps are never the correct answer.

## Standards named in the guide

- ISO/IEC 23053 (framework for AI systems using ML) and ISO/IEC 42001 (AI management system). Questions state only what the guide says: they give a shared vocabulary and framework.

## Tracks for projects

- LIT: AI literacy (Domain 1)
- VAL: Strategy and value (Domain 2)
- GOV: Responsible AI and governance (Domain 3)
- ADO: Readiness and adoption (Domain 4)
