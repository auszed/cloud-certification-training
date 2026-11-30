# AIF-C01 source review (topics only)

Read on 2026-11-29. Only titles and one-line scenarios were used to choose topics; all projects and questions are written from the exam guide and the AWS docs.

## Official sources

- Exam guide v1.2 (2026-10-29): https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html
  - 5 domains (20, 24, 28, 14, 14 percent), 14 tasks, 69 skills, written to `data/ai-practitioner/guide.js`.
  - 65 questions (50 scored), 90 minutes, pass mark 700 of 1,000.
  - 51 in-scope and 93 out-of-scope services.
- Exam prep plan: https://skillbuilder.aws/category/exam-prep/ai-practitioner-AIF-C01
  - Step 1: exam guide, official practice question set.
  - Step 2: AI Practitioner learning plan, official pretest.
  - Step 3: exam prep overview, domain 1-5 review and practice, SimuLearn domain 1 and 5 practice.
  - Step 4: official practice exam, exam prep summary.
- The exam in Italian and German was retired after 2026-10-15.

## SimuLearn topics and the projects they shaped

From the "AWS SimuLearn: AI Practitioner" learning plan (10 simulations).

| SimuLearn topic | Our project (planned) | Skills |
|---|---|---|
| Explore the Amazon Bedrock Playgrounds (pick a model for a support chat) | playground-compare | 2.2.1, 2.2.2, 3.1.1, 3.1.2 |
| Generate Code for a Webpage (marketing web hosting) | code-webpage | 1.3.4, 2.3.2 |
| Get Started with Generative AI (prompt engineering for developers) | prompt-lab, genai-basics | 2.1.x, 3.2.x |
| Secure Conversational AI with Guardrails (HR assistant) | guardrails-hr | 3.2.4, 4.1.1, 4.1.2 |
| Create an Enterprise Knowledge Assistant (sales data) | knowledge-assistant | 2.1.5, 3.1.3, 3.1.4 |
| Create an AI Smart Assistant (HR requests) | smart-assistant | 2.1.6, 3.1.6 |
| Use AI Services with Amazon SageMaker (multilingual documents) | ai-services-docs | 1.2.4, 1.2.5 |
| Build and Understand Code with Amazon Q (story generator) | code-webpage | 1.3.4 |
| Cloud Computing Essentials, Cloud First Steps | (covered by CLF-C02) | none |

## Skills with no SimuLearn topic (designed from the exam guide)

AI terms and learning types (1.1), techniques and when not to use AI (1.2.1-1.2.3), ML pipeline and MLOps (1.3), metrics (1.3.6, 2.2.4, 3.4), token pricing and cost tradeoffs (2.1.4, 2.3.4), customization and fine-tuning (3.1.5, 3.3), bias and datasets (4.1.5-4.1.7), explainability (4.2), security and governance (5.1, 5.2).

## Icons still needed

Icons for Amazon Translate, Polly, Lex, Personalize, Amazon Q and AWS Artifact were added to `assets/aws-icons/` on 2026-11-30 (ids `translate`, `polly`, `lex`, `personalize`, `amazon-q`, `artifact`).
