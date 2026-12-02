"""Guides, project outlines and picker rows of the 10 microcredentials, from the public Skill Builder pages.

Usage: uv run --no-project micro.py guide <id>...   import guides and project outlines (outlines only for projects not built yet)
       uv run --no-project micro.py ready <id>...   open credentials on the picker (video files must exist)
"""
import json
import subprocess
import sys
from pathlib import Path

import pj

READ = "2026-12-02"
WORK = Path(__file__).parent / "work"
SIM = pj.SITE / "server/target/alt/release/sim.exe"
RULES = ["Free on AWS Skill Builder, without a subscription.",
         "You work in a live AWS environment that AWS prepares. There are no multiple-choice questions.",
         "The lab gives guidance, but no step-by-step solutions.",
         "The challenges are randomized.",
         "It can't be paused or restarted. If you leave, you start again from the beginning.",
         "After a failed attempt you wait 25 days before the next one."]

# id: name, short name, track, minutes, page, summary for the picker, description, services, objectives
# objective: short name | official text | project id | project title | icons
MICRO = {
    "mc-serverless": (
        "AWS Serverless Demonstrated", "Serverless", "SRV", 125, "XV3B4RGA8Q/aws-serverless-demonstrated/BYD5SH8R5C",
        "Build and repair APIs, events, queues and workflows without servers.",
        "A hands-on lab that validates your serverless skills: diagnose issues, implement solutions and address real business scenarios.",
        "AWS Lambda, Amazon API Gateway, Amazon EventBridge, AWS Step Functions, Amazon DynamoDB, Amazon Bedrock, Amazon SQS, Amazon SNS, Amazon S3, Amazon Cognito, Amazon CloudFront, Amazon CloudWatch, AWS X-Ray, AWS IAM, AWS Systems Manager",
        """Customer API | Configure the customer-tracking API | srv-customer-api | A public API with sign-in and limits | api-gateway cognito lambda dynamodb
        Event ingestion | Configure carrier-event ingestion | srv-event-ingestion | Partner events through an event bus | eventbridge api-gateway lambda sqs
        SQS routing and DLQ | Configure exception event routing through Amazon SQS with a DLQ | srv-queue-dlq | Queues that isolate bad messages | eventbridge-rule sqs lambda cloudwatch-alarm
        Workflow and notifications | Integrate the exception handler with Step Functions and notification routing | srv-workflow-notify | A workflow that decides who to notify | step-functions lambda sns sqs
        Bedrock text | Troubleshoot the Amazon Bedrock ETA narrative | srv-bedrock-text | Generated status texts in a serverless app | bedrock lambda dynamodb systems-manager
        Write permissions | Troubleshoot the IAM permission so that archive writes succeed | srv-archive-permissions | Least privilege for an archive function | iam lambda s3 kms
        Read path | Optimize the shipment read path | srv-fast-reads | Fast reads: cache, keys and memory | cloudfront api-gateway lambda dynamodb x-ray"""),
    "mc-application-networking": (
        "AWS Application Networking Demonstrated", "Application Networking", "NET", 90, "EM5GTXEQB6/aws-application-networking-demonstrated/GS9ZN623HY",
        "Fix load balancing, security groups, VPC Lattice, CloudFront and monitoring.",
        "A hands-on lab that validates your networking skills: fix issues across connectivity, routing, security groups and VPC endpoint configurations.",
        "Elastic Load Balancing, Amazon VPC Lattice, Amazon API Gateway, Amazon CloudFront, Amazon ECS, AWS Fargate, Amazon ECR, Amazon CloudWatch, Amazon DynamoDB, Amazon S3, Amazon VPC, Amazon Bedrock",
        """Health checks and scaling | Troubleshoot Application Load Balancer health checks and scale Amazon ECS services | net-alb-ecs | Healthy targets that scale with demand | elb ecs fargate auto-scaling
        Security groups | Configure security groups to secure multi-tier communication | net-tier-security | Security groups between three tiers | elb ecs rds vpc
        VPC Lattice | Configure the Amazon VPC Lattice service network for service discovery | net-lattice-services | One service network for many VPCs | vpc ecs lambda iam
        API to Lattice | Troubleshoot Amazon API Gateway integration to route traffic through Amazon VPC Lattice | net-api-to-lattice | A public API in front of private services | api-gateway vpc-endpoints vpc ecs
        CloudFront | Configure Amazon CloudFront distribution for production readiness | net-cloudfront-ready | A CloudFront distribution ready for production | cloudfront acm waf s3 elb
        Alarms | Create Amazon CloudWatch alarms to monitor application health | net-health-alarms | Alarms that fire for real problems | cloudwatch-alarm cloudwatch sns elb
        Access logs | Configure Application Load Balancer access logs for traffic analysis | net-access-logs | Traffic questions answered from access logs | elb s3 athena glue-data-catalog"""),
    "mc-incident-response": (
        "AWS Incident Response Demonstrated", "Incident Response", "IR", 90, "UQWKF19DT7/aws-incident-response-demonstrated/VH96JY5RJZ",
        "Contain an attack, remove the attacker's access and harden the account.",
        "A hands-on lab that validates your security skills: respond to a multi-stage cyberattack, contain the threat, eradicate attacker resources and harden the environment.",
        "AWS CloudTrail, AWS IAM, Amazon EC2, EC2 Auto Scaling, Amazon S3, Amazon RDS, AWS Config, Amazon Athena, Amazon CloudWatch, AWS Lambda, Amazon SNS, AWS Systems Manager, AWS Step Functions, Amazon VPC",
        """Compromised resources | Identify and remediate compromised resources | ir-contain-instance | Isolate an instance without losing evidence | ec2 cloudtrail auto-scaling ebs
        Backdoors | Secure access by eliminating backdoors and implementing least privilege | ir-remove-backdoors | Find and remove an attacker's way back in | iam cloudtrail lambda
        Data exfiltration | Secure the environment against data exfiltration and attacker access | ir-stop-exfiltration | Stop data leaving through S3 and the network | s3 vpc-endpoints cloudtrail iam
        Segmentation | Implement least-privilege network segmentation | ir-segment-network | Split a flat network into small zones | vpc ec2 rds systems-manager
        RDS and evidence | Configure RDS database security and preserve forensic evidence | ir-database-evidence | Secure a database and keep the proof | rds kms s3 secrets-manager
        Audit and compliance | Implement audit and compliance controls | ir-audit-controls | Audit trails and rules that repair themselves | cloudtrail config systems-manager sns"""),
    "mc-agentic-ai": (
        "AWS Agentic AI Demonstrated", "Agentic AI", "AGA", 130, "GTGKXBWUGU/aws-agentic-ai-demonstrated/SJK9ZKVCYU",
        "Move an agent system to Amazon Bedrock AgentCore and make it safe.",
        "A hands-on lab that validates your agentic AI skills: complete the migration of an agent system to Amazon Bedrock AgentCore.",
        "Amazon Bedrock AgentCore, Amazon Bedrock Guardrails, Amazon Cognito, AWS Lambda, Amazon OpenSearch Service, Amazon DynamoDB, Amazon S3",
        """OAuth 2.0 | Configure OAuth 2.0 authentication | aga-oauth | Sign-in for people and machines that call an agent | cognito agentcore lambda
        Gateway tools | Troubleshoot AgentCore Gateway tool routing | aga-gateway-tools | One gateway for every tool an agent uses | agentcore lambda api-gateway
        Knowledge base agent | Deploy the knowledge base and knowledge base specialist agent runtime | aga-knowledge-agent | A specialist agent that answers from documents | agentcore bedrock opensearch s3
        Memory | Configure AgentCore Memory for conversation persistence | aga-memory | Agents that remember the conversation | agentcore bedrock
        Guardrails | Configure content safety by using Amazon Bedrock Guardrails | aga-guardrails | Content safety before and after the model | bedrock agentcore cloudwatch
        Runtime in a VPC | Secure agent runtimes by using VPC networking | aga-private-runtime | Agent runtimes inside private subnets | agentcore vpc vpc-endpoints rds"""),
    "mc-securing-agent-identities": (
        "AWS Securing Agent Identities Demonstrated", "Securing Agent Identities", "SAI", 135, "Z8M87YZWXB/aws-securing-agent-identities-demonstrated/9ZRC3U51YT",
        "Give agents their own identities, scoped tokens and an audit trail.",
        "A hands-on lab that validates your security skills for agentic AI: remediate identity gaps across a fleet of Amazon Bedrock AgentCore agents.",
        "Amazon Bedrock AgentCore, Amazon Cognito, AWS IAM, AWS CloudTrail, Amazon CloudWatch, Amazon EC2, Amazon S3, AWS Systems Manager",
        """Tag-based access | Restrict workload identity access by using tag-based access control | sai-tag-access | Teams that manage only their own agent identities | iam agentcore
        Workload identity | Provision a workload identity for a self-hosted agent | sai-self-hosted | An identity for an agent on your own server | agentcore ec2 iam secrets-manager
        Scoped JWT | Configure scoped JWT authorization for inbound agent access | sai-scoped-jwt | Tokens that open one agent, for one purpose | cognito agentcore
        SigV4 path | Configure a SigV4 path for the rebalancing service | sai-sigv4-path | AWS services that call agents with IAM | iam agentcore lambda
        JWT identity | Migrate the regulatory reporting agent to JWT-based identity verification | sai-jwt-migration | From user names in a header to proven identity | agentcore cognito iam
        Detection | Detect identity security events by using AWS CloudTrail and Amazon CloudWatch | sai-identity-events | Alarms on every unusual token request | cloudtrail cloudwatch-logs cloudwatch-alarm sns"""),
    "mc-databases-for-agentic-ai": (
        "AWS Databases for Agentic AI Demonstrated", "Databases for Agentic AI", "DBA", 140, "2MHE4K7STM/aws-databases-for-agentic-ai-demonstrated/NYCNC3CU6X",
        "Build and repair the data layer that agents read and write.",
        "A hands-on lab that validates your database skills for agentic AI: restore a broken AI-powered customer intelligence agent.",
        "Amazon Aurora PostgreSQL, Amazon DynamoDB, Amazon Bedrock Knowledge Bases, AWS Lambda, Amazon CloudWatch, Amazon S3, AWS Secrets Manager",
        """Aurora access | Configure Amazon Aurora PostgreSQL for agent access | dba-aurora-access | An agent that queries Aurora without a password | aurora lambda secrets-manager iam
        pgvector | Configure pgvector for document retrieval | dba-pgvector | Document search inside PostgreSQL | aurora bedrock lambda s3
        DynamoDB memory | Configure Amazon DynamoDB for agent memory | dba-agent-memory | Session memory that expires by itself | dynamodb lambda bedrock
        Knowledge base on Aurora | Implement Amazon Bedrock Knowledge Bases with Aurora | dba-aurora-kb | A managed knowledge base on your own Aurora cluster | bedrock aurora s3 secrets-manager
        Aurora MCP server | Configure the Aurora MCP server for agent debugging | dba-aurora-mcp | Safe database questions through MCP | aurora iam secrets-manager
        DynamoDB MCP server | Configure the DynamoDB MCP server for state inspection | dba-dynamodb-mcp | Look into an agent's state through MCP | dynamodb iam
        Query tuning | Optimize the agent's product search queries | dba-query-tuning | From slow scans to indexed product search | aurora cloudwatch lambda"""),
    "mc-data-streaming": (
        "AWS Data Streaming Demonstrated", "Data Streaming", "STR", 140, "D5KCRHGVJ3/aws-data-streaming-demonstrated/8J9N6ZT5R4",
        "Scale, deliver and repair real-time data pipelines.",
        "A hands-on lab that validates your real-time data streaming skills: diagnose and fix ingestion, event streaming, stream processing and delivery pipelines.",
        "Amazon Kinesis Data Streams, Amazon MSK, Amazon Data Firehose, Amazon Managed Service for Apache Flink, AWS Glue, AWS Lambda, Amazon SNS, Amazon SQS, Amazon S3, Amazon CloudWatch",
        """Scale ingestion | Scale real-time patient health data ingestion for peak throughput | str-scale-stream | A stream that survives the morning peak | kinesis-data-streams lambda cloudwatch
        Restart resilience | Configure adverse event detection for application restart resilience | str-flink-restart | Stream processing that restarts without losing state | managed-flink kinesis-data-streams sns
        Parquet archive | Create a regulatory Apache Parquet archive for auditing | str-parquet-archive | An audit archive in Parquet, written by a stream | data-firehose glue-data-catalog s3 athena
        Poison pill | Troubleshoot the clinical notification pipeline poison-pill stall | str-poison-pill | One bad record that blocks a whole shard | lambda kinesis-data-streams sqs sns
        Partitioning and transform | Troubleshoot clinical archive partitioning and the transform pipeline | str-partition-transform | Partitions that match how people query | data-firehose lambda s3 glue-data-catalog
        Delivery from Kafka | Configure clinical event pipeline data delivery | str-kafka-delivery | From a Kafka topic to S3 without servers | msk data-firehose s3 iam
        Archive delivery | Troubleshoot patient telemetry archive delivery to Amazon S3 | str-delivery-errors | Find out why a delivery stream is silent | data-firehose s3 kms cloudwatch-logs"""),
    "mc-data-lakehouse": (
        "AWS Data Lakehouse Demonstrated", "Data Lakehouse", "LAK", 110, "CXQUD7AC5F/aws-data-lakehouse-demonstrated/2FNRMHXE62",
        "Repair ingestion, speed up Iceberg tables and govern who sees what.",
        "A hands-on lab that validates your lakehouse skills: diagnose and fix AWS Glue ETL ingestion, Apache Iceberg table optimization and AWS Lake Formation governance.",
        "Amazon Athena, AWS Glue, Apache Iceberg, Amazon EventBridge, AWS Lake Formation, Amazon Data Firehose, Amazon S3, AWS Step Functions",
        """Duplicates | Troubleshoot order ingestion to eliminate duplicate records | lak-no-duplicates | Load every order once | glue s3 athena
        Schema mismatch | Troubleshoot product catalog schema mismatch and query access patterns | lak-schema-mismatch | When the table and the files disagree | glue-crawler glue-data-catalog athena s3
        File pipeline | Configure the vendor file processing pipeline | lak-file-pipeline | Vendor files processed as they arrive | s3 eventbridge step-functions glue
        Query speed | Optimize analytics query performance to sub-5-second SLA | lak-query-speed | Iceberg tables that stay fast | athena glue s3
        LF-Tags | Configure tag-based access control for data science and intern roles | lak-tag-access | Access by tag instead of by table | lake-formation iam glue-data-catalog
        Data cell filters | Configure data cell filters for marketing and regional manager access | lak-cell-filters | The same table, different rows and columns | lake-formation athena iam
        Streaming upserts | Troubleshoot streaming upsert failures in Amazon Data Firehose delivering to Apache Iceberg tables | lak-stream-upserts | Updates and deletes from a stream into Iceberg | data-firehose s3 glue-data-catalog lambda"""),
    "mc-data-visualization": (
        "AWS Data Visualization Demonstrated", "Data Visualization", "VIZ", 120, "Y2PFJC725K/aws-data-visualization-demonstrated/K817X4D424",
        "Build, secure and repair dashboards in Amazon Quick.",
        "A hands-on lab that validates your data visualization skills: build an analytics layer with forecasting, row- and column-level security, reusable SQL views and published dashboards.",
        "Amazon Quick, Amazon Athena, Amazon Redshift Serverless, AWS Glue Data Catalog, Amazon S3, AWS Secrets Manager",
        """Redshift dashboard | Construct a subscriber analytics dashboard from Amazon Redshift Serverless | viz-redshift-dashboard | A first dashboard on a private warehouse | quick redshift vpc secrets-manager
        Calculated metrics | Construct a calculated metrics layer with engagement forecasting | viz-metrics-forecast | Metrics everyone calculates the same way | quick athena
        Row and column security | Implement row- and column-level security for partner data | viz-row-column-security | One dashboard, each partner sees its own data | quick s3 athena
        Athena views | Construct a reusable Athena view layer for executive reporting | viz-athena-views | Reports on views instead of raw tables | athena glue-data-catalog quick s3
        SPICE and schema drift | Troubleshoot a failed SPICE ingestion caused by schema drift | viz-spice-drift | A refresh that fails after a column changed | quick glue-data-catalog athena s3
        Multi-source dataset | Create a multi-source executive dataset with custom SQL and direct query | viz-multi-source | One dataset from a warehouse and a lake | quick redshift athena
        Ranking and health | Construct a content performance ranking and health monitor | viz-ranking-health | Rankings and colours that show what needs work | quick athena"""),
    "mc-mlops": (
        "AWS MLOps Demonstrated", "MLOps", "MLO", 140, "JWNE2TPE6J/aws-mlops-demonstrated/FV55WQPV8G",
        "Deploy, repair, scale and fine-tune a foundation model on SageMaker AI.",
        "A hands-on lab that validates your machine learning skills: implement an Amazon SageMaker JumpStart foundation model with the console and Amazon SageMaker Studio.",
        "Amazon SageMaker AI, Amazon ECR, Amazon API Gateway, AWS Lambda, Amazon CloudWatch, Application Auto Scaling, Amazon CloudFront, AWS CodeBuild, AWS IAM, Amazon S3, Amazon VPC",
        """JumpStart model | Deploy a SageMaker JumpStart foundation model | mlo-jumpstart | A foundation model on your own endpoint | sagemaker sagemaker-model s3 iam
        Inference container | Troubleshoot a custom inference container | mlo-inference-container | A container that answers SageMaker's two questions | ecr codebuild sagemaker cloudwatch-logs
        Batch inference | Create a batch inference job on prompts | mlo-batch-prompts | Thousands of prompts overnight, no endpoint | sagemaker s3 sagemaker-model
        Observability and scaling | Configure observability and scaling | mlo-scale-observe | An endpoint that scales on the right metric | sagemaker auto-scaling cloudwatch cloudwatch-alarm
        Application | Connect the generative AI application | mlo-connect-app | From a web page to the model endpoint | cloudfront api-gateway lambda sagemaker
        Processing job | Create a processing job to transform training data | mlo-processing-job | Raw records into training files | sagemaker s3 iam
        Fine-tune and evaluate | Create a fine-tuning training job and evaluate the model package | mlo-fine-tune | Train, evaluate and register before you deploy | sagemaker-train sagemaker-model s3 sagemaker"""),
}


def objectives(text):
    for i, line in enumerate(text.splitlines(), 1):
        short, full, pid, title, icons = [c.strip() for c in line.split("|")]
        yield i, short, full, pid, title, icons.split()


def guide(cid):
    name, code, track, minutes, page, _, description, services, obj = MICRO[cid]
    skills = [{"id": f"1.1.{i}", "short": short, "text": full, "new": False} for i, short, full, *_ in objectives(obj)]
    url = f"https://skillbuilder.aws/learn/{page}"
    return {"exam": name, "code": code, "description": description, "dates": [], "outOfScope": {}, "tracks": {track: code},
            "lab": {"minutes": minutes, "read": READ, "rules": RULES, "services": services.split(", ")},
            "domains": [{"id": 1, "name": f"{code} challenges", "weight": 100, "tasks": [{"id": "1.1", "name": "Solve the lab's challenges", "skills": skills}]}],
            "sources": [url, "https://aws.amazon.com/blogs/training-and-certification/microcredentials-from-aws-are-now-free-heres-why-that-matters/"]}


def load(cid, name, fn, data):
    WORK.mkdir(exist_ok=True)
    f = WORK / f"{name}.js"
    f.write_text(f"{fn}({json.dumps(data, ensure_ascii=False)});\n", encoding="utf-8")
    subprocess.run([SIM, "import", "--cert", cid, f], cwd=pj.SITE, check=True)


def main():
    action, ids = sys.argv[1], sys.argv[2:]
    if action == "guide":
        for cid in ids:
            load(cid, f"{cid}-guide", "setGuide", guide(cid))
            built = {i for (i,) in pj.db().execute("SELECT id FROM items WHERE cert=? AND kind='project'", (cid,))}
            track = MICRO[cid][2]
            stubs = [{"id": pid, "tag": f"{track} {i}", "track": track, "domain": 1, "skills": [f"1.1.{i}"], "title": title, "icons": icons}
                     for i, _, _, pid, title, icons in objectives(MICRO[cid][8]) if pid not in built]
            load(cid, f"{cid}-stubs", "addProjectStubs", stubs)
    elif action == "ready":
        rows = [json.loads(j) for (j,) in pj.db().execute("SELECT json FROM certifications ORDER BY pos")]
        for r in rows:
            if r["id"] in ids:
                slug = MICRO[r["id"]][1].lower().replace(" ", "-")
                media = {"video": f"video/{slug}-explainer.mp4", "poster": f"video/{slug}-explainer.jpg"}
                assert all((pj.SITE / f).is_file() for f in media.values()), media
                r.update(name=MICRO[r["id"]][0], code=MICRO[r["id"]][1], summary=MICRO[r["id"]][5], status="ready", **media)
        load("", "catalog", "addCertifications", rows)


if __name__ == "__main__":
    main()
