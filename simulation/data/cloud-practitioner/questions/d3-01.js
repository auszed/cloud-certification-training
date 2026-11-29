addQuestions([
 {
  "id": "clf-q-3.1.1-01",
  "skill": "3.1.1",
  "type": "single",
  "question": "A new employee wants to explore AWS services and look at the account's bill using a web browser. Which option fits best?",
  "options": [
   "The AWS Management Console",
   "The AWS CLI in a shell script",
   "An AWS CloudFormation template",
   "An AWS SDK inside an application"
  ],
  "answer": [
   0
  ],
  "hint": "A graphical web interface.",
  "explanation": "The AWS Management Console is the web interface for AWS, well suited to exploring services and one-time tasks.",
  "optionNotes": [
   "Correct: the console is the browser interface.",
   "Wrong: the CLI is for commands and scripts.",
   "Wrong: templates are for repeatable infrastructure.",
   "Wrong: SDKs are for application code."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awsconsolehelpdocs/latest/gsg/what-is.html"
  ],
  "visual": {
   "use": "deploy-methods",
   "map": [
    "console",
    "cli",
    "iac",
    "sdk"
   ]
  }
 },
 {
  "id": "clf-q-3.1.1-02",
  "skill": "3.1.1",
  "type": "single",
  "question": "An application written in Python must save files to Amazon S3. How should the code call AWS?",
  "options": [
   "Through the AWS Management Console",
   "Through an AWS SDK for Python",
   "By emailing AWS Support",
   "Through AWS Artifact"
  ],
  "answer": [
   1
  ],
  "hint": "Programmatic access from code.",
  "explanation": "AWS SDKs let applications call AWS service APIs from their own programming language.",
  "optionNotes": [
   "Wrong: the console is for people, not code.",
   "Correct: an SDK calls AWS APIs from code.",
   "Wrong: Support does not run application calls.",
   "Wrong: Artifact provides compliance reports."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sdkref/latest/guide/overview.html"
  ],
  "visual": {
   "use": "deploy-methods",
   "map": [
    "console",
    "sdk",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.1.1-03",
  "skill": "3.1.1",
  "type": "single",
  "question": "An administrator wants to run AWS commands from a terminal and combine them into shell scripts. Which tool is designed for this?",
  "options": [
   "AWS Artifact",
   "AWS Command Line Interface (AWS CLI)",
   "AWS Marketplace",
   "AWS Trusted Advisor"
  ],
  "answer": [
   1
  ],
  "hint": "Commands in a shell.",
  "explanation": "The AWS CLI is an open source tool to interact with AWS services using commands in a command-line shell, so commands can be scripted.",
  "optionNotes": [
   "Wrong: Artifact provides compliance reports.",
   "Correct: the CLI runs AWS commands in a shell.",
   "Wrong: Marketplace sells software.",
   "Wrong: Trusted Advisor checks your account."
  ],
  "refs": [
   "https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-welcome.html"
  ],
  "visual": {
   "use": "deploy-methods",
   "map": [
    null,
    "cli",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.1.1-04",
  "skill": "3.1.1",
  "type": "multi",
  "question": "Which TWO are ways to access AWS programmatically? (Select TWO.)",
  "options": [
   "The AWS CLI",
   "AWS SDKs",
   "The AWS Management Console",
   "An AWS Support case",
   "An AWS Artifact report"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Programmatic means from commands or code.",
  "explanation": "The AWS CLI and the AWS SDKs both call AWS APIs programmatically. The console is the graphical interface.",
  "optionNotes": [
   "Correct: CLI commands call the APIs.",
   "Correct: SDKs call the APIs from code.",
   "Wrong: the console is graphical.",
   "Wrong: a Support case is not access to services.",
   "Wrong: a report is a document."
  ],
  "refs": [
   "https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-welcome.html",
   "https://docs.aws.amazon.com/sdkref/latest/guide/overview.html"
  ],
  "visual": {
   "use": "deploy-methods",
   "map": [
    "cli",
    "sdk",
    "console",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.1.2-01",
  "skill": "3.1.2",
  "type": "single",
  "question": "A team needs to create the same network, servers and database in development, test and production. Which approach fits best?",
  "options": [
   "Click through the console separately for each environment.",
   "Write an AWS CloudFormation template and deploy it to each environment.",
   "Ask a different engineer to build each environment from memory, following the team's notes.",
   "Copy screenshots of the first environment and follow them by hand."
  ],
  "answer": [
   1
  ],
  "hint": "Repeatable work belongs in code.",
  "explanation": "Infrastructure as code with CloudFormation creates the same resources every time from one template, which suits repeatable processes.",
  "optionNotes": [
   "Wrong: manual clicks drift between environments.",
   "Correct: a template gives identical environments.",
   "Wrong: memory is not repeatable.",
   "Wrong: screenshots are still manual."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html"
  ],
  "visual": {
   "use": "deploy-methods",
   "map": [
    "console",
    "iac",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.1.2-02",
  "skill": "3.1.2",
  "type": "single",
  "question": "An engineer needs to check one setting on one resource, one time. Which approach fits best?",
  "options": [
   "Write and test a full CloudFormation template first.",
   "Build an SDK application for the task.",
   "Look at the setting in the AWS Management Console.",
   "Create a CI/CD pipeline for the check."
  ],
  "answer": [
   2
  ],
  "hint": "No need to automate a one-time look.",
  "explanation": "For a one-time task, the console is quick and simple. Automation pays off for work that repeats.",
  "optionNotes": [
   "Wrong: a template is overkill for one look.",
   "Wrong: an app is overkill.",
   "Correct: the console suits one-time tasks.",
   "Wrong: a pipeline is for repeated deployments."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awsconsolehelpdocs/latest/gsg/what-is.html"
  ],
  "visual": {
   "use": "deploy-methods",
   "map": [
    "iac",
    "sdk",
    "console",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.1.2-03",
  "skill": "3.1.2",
  "type": "single",
  "question": "A task runs every night: copy new log files to Amazon S3. How should it be done?",
  "options": [
   "An engineer copies the files by hand in the console every night.",
   "A scheduled script that uses the AWS CLI or an SDK.",
   "A support case opened every night.",
   "A new AWS account for each night."
  ],
  "answer": [
   1
  ],
  "hint": "It repeats, so automate it.",
  "explanation": "A repeated task should be automated, for example with a scheduled script that uses the CLI or an SDK, which avoids manual errors.",
  "optionNotes": [
   "Wrong: manual nightly work is error-prone.",
   "Correct: a scheduled script repeats reliably.",
   "Wrong: Support does not run customer tasks.",
   "Wrong: accounts are not needed per run."
  ],
  "refs": [
   "https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-welcome.html"
  ],
  "visual": {
   "use": "deploy-methods",
   "map": [
    "console",
    "cli",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.1.2-04",
  "skill": "3.1.2",
  "type": "multi",
  "question": "Which TWO are signs that a task should become a repeatable, automated process? (Select TWO.)",
  "options": [
   "The task is done many times",
   "Mistakes from manual steps have caused problems",
   "The task will be done once and never again",
   "Only one person in the company understands the console",
   "The task takes ten seconds and happens once a year"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Repetition and errors.",
  "explanation": "Tasks that repeat often, or where manual steps cause errors, benefit from automation. One-time or very rare tasks may not be worth automating.",
  "optionNotes": [
   "Correct: frequency makes automation pay off.",
   "Correct: automation removes manual errors.",
   "Wrong: one-time tasks rarely need automation.",
   "Wrong: that is a knowledge problem, not a reason by itself.",
   "Wrong: too rare to be worth automating."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html"
  ],
  "visual": {
   "use": "deploy-methods",
   "map": [
    "iac",
    "iac",
    "console",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.1.3-01",
  "skill": "3.1.3",
  "type": "single",
  "question": "A company runs its website on AWS, but the site reads customer data from a database that stays in the company's own data center. Which deployment model is this?",
  "options": [
   "Cloud",
   "Hybrid",
   "On-premises",
   "Multi-Region"
  ],
  "answer": [
   1
  ],
  "hint": "Cloud resources connected to resources outside the cloud.",
  "explanation": "A hybrid deployment connects cloud resources with existing resources that are not in the cloud, most often an on-premises data center.",
  "optionNotes": [
   "Wrong: not all parts run in the cloud.",
   "Correct: this connects cloud and on-premises.",
   "Wrong: part of it runs on AWS.",
   "Wrong: multi-Region is not a deployment model."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html"
  ],
  "visual": {
   "use": "deployment-models",
   "map": [
    "cloud",
    "hybrid",
    "onprem",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.1.3-02",
  "skill": "3.1.3",
  "type": "single",
  "question": "A startup builds a new app where every part runs on AWS services. Which deployment model is this?",
  "options": [
   "Cloud",
   "Hybrid",
   "On-premises",
   "Private cloud"
  ],
  "answer": [
   0
  ],
  "hint": "All parts in the cloud.",
  "explanation": "A cloud deployment runs all parts of the application in the cloud.",
  "optionNotes": [
   "Correct: everything runs in the cloud.",
   "Wrong: hybrid connects to outside resources.",
   "Wrong: on-premises runs in your own data center.",
   "Wrong: private cloud is on-premises."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html"
  ],
  "visual": {
   "use": "deployment-models",
   "map": [
    "cloud",
    "hybrid",
    "onprem",
    "onprem"
   ]
  }
 },
 {
  "id": "clf-q-3.1.3-03",
  "skill": "3.1.3",
  "type": "single",
  "question": "What is an on-premises deployment, sometimes called a private cloud?",
  "options": [
   "Resources in an AWS Region that only one company may use",
   "Resources in the company's own data center, managed with virtualization and resource management tools",
   "Resources in AWS edge locations",
   "A website hosted on Amazon S3"
  ],
  "answer": [
   1
  ],
  "hint": "Where does it run?",
  "explanation": "On-premises deployment uses virtualization and resource management tools in your own data center. It does not give many of the cloud's benefits but may be chosen for dedicated resources.",
  "optionNotes": [
   "Wrong: AWS Regions are not on-premises.",
   "Correct: this is on-premises.",
   "Wrong: edge locations are part of AWS.",
   "Wrong: S3 is an AWS service."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html"
  ],
  "visual": {
   "use": "deployment-models",
   "map": [
    null,
    "onprem",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.1.3-04",
  "skill": "3.1.3",
  "type": "single",
  "question": "A bank must keep some systems in its own data center for now, but wants to use AWS for new analytics. Which deployment model fits?",
  "options": [
   "Cloud",
   "On-premises",
   "Hybrid",
   "Edge-only"
  ],
  "answer": [
   2
  ],
  "hint": "Some here, some there, connected.",
  "explanation": "Keeping some systems on premises while using AWS for others, connected together, is a hybrid deployment.",
  "optionNotes": [
   "Wrong: not everything moves to the cloud.",
   "Wrong: new work goes to AWS.",
   "Correct: hybrid combines both.",
   "Wrong: edge-only is not a deployment model."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html"
  ],
  "visual": {
   "use": "deployment-models",
   "map": [
    "cloud",
    "onprem",
    "hybrid",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.2.1-01",
  "skill": "3.2.1",
  "type": "single",
  "question": "Which statement describes the relationship between AWS Regions and Availability Zones?",
  "options": [
   "Each Availability Zone contains several Regions, spread across one continent for redundancy.",
   "Each Region contains multiple Availability Zones that are physically separate.",
   "Regions and Availability Zones are two names for the same thing.",
   "Each Region has exactly one Availability Zone."
  ],
  "answer": [
   1
  ],
  "hint": "Which one is bigger?",
  "explanation": "A Region is a geographic area made of multiple independent and physically separate Availability Zones. Public Regions have at least three.",
  "optionNotes": [
   "Wrong: the reverse is true.",
   "Correct: Regions contain several Availability Zones.",
   "Wrong: they are different levels.",
   "Wrong: public Regions have at least three."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/regions.html"
  ],
  "visual": {
   "use": "global-infra",
   "map": [
    null,
    "region",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.2.1-02",
  "skill": "3.2.1",
  "type": "single",
  "question": "What is an Availability Zone?",
  "options": [
   "A cache site that stores copies of web content close to users",
   "One or more discrete data centers with redundant power, networking and connectivity in a Region",
   "A group of AWS Regions on the same continent that share one billing and support contract",
   "A separate AWS account used for testing"
  ],
  "answer": [
   1
  ],
  "hint": "Data centers inside a Region.",
  "explanation": "An Availability Zone is one or more discrete data centers with independent and redundant power, networking and connectivity in a Region.",
  "optionNotes": [
   "Wrong: that is an edge location.",
   "Correct: this defines an Availability Zone.",
   "Wrong: Regions are not grouped into zones.",
   "Wrong: accounts are not zones."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html"
  ],
  "visual": {
   "use": "global-infra",
   "map": [
    "edge",
    "az",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.2.1-03",
  "skill": "3.2.1",
  "type": "single",
  "question": "Which part of the AWS global infrastructure does Amazon CloudFront use to deliver content to users with low latency?",
  "options": [
   "Availability Zones",
   "Edge locations",
   "Local data centers owned by each customer",
   "AWS Outposts racks"
  ],
  "answer": [
   1
  ],
  "hint": "Content delivery happens close to users.",
  "explanation": "CloudFront delivers content through a worldwide network of data centers called edge locations, routing each request to the one with the lowest latency.",
  "optionNotes": [
   "Wrong: zones host workloads, not the CDN cache network.",
   "Correct: CloudFront uses edge locations.",
   "Wrong: customers do not provide CloudFront sites.",
   "Wrong: Outposts bring AWS into your own site."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html"
  ],
  "visual": {
   "use": "global-infra",
   "map": [
    "az",
    "edge",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.2.1-04",
  "skill": "3.2.1",
  "type": "single",
  "question": "What is the minimum number of Availability Zones in a public AWS Region?",
  "options": [
   "One",
   "Two",
   "Three",
   "Ten"
  ],
  "answer": [
   2
  ],
  "hint": "AWS states a minimum for public Regions.",
  "explanation": "Public AWS Regions are built with at least three Availability Zones.",
  "optionNotes": [
   "Wrong: at least three.",
   "Wrong: at least three.",
   "Correct: this is the minimum.",
   "Wrong: there is no rule of ten."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/regions.html"
  ],
  "visual": {
   "use": "global-infra",
   "map": [
    null,
    null,
    "region",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.2.2-01",
  "skill": "3.2.2",
  "type": "single",
  "question": "How can a company make a web application highly available within one AWS Region?",
  "options": [
   "Run instances in at least two Availability Zones behind a load balancer.",
   "Run one very large instance in one Availability Zone.",
   "Place all instances in the same subnet in one zone.",
   "Turn off health checks to avoid false alarms."
  ],
  "answer": [
   0
  ],
  "hint": "Spread across separate zones.",
  "explanation": "Running instances in multiple Availability Zones, with a load balancer that sends traffic only to healthy targets, keeps the app running if one zone has a problem.",
  "optionNotes": [
   "Correct: multiple zones plus a load balancer give high availability.",
   "Wrong: one instance is a single point of failure.",
   "Wrong: one zone fails as a unit.",
   "Wrong: health checks are how failures are detected."
  ],
  "refs": [
   "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html",
   "https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html"
  ],
  "visual": {
   "use": "global-infra",
   "map": [
    "az",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.2.2-02",
  "skill": "3.2.2",
  "type": "single",
  "question": "What does Elastic Load Balancing do when one of its targets fails a health check?",
  "options": [
   "It stops the whole application.",
   "It sends traffic only to the healthy targets.",
   "It deletes the Availability Zone.",
   "It sends all traffic to the failed target until it recovers."
  ],
  "answer": [
   1
  ],
  "hint": "Load balancers watch target health.",
  "explanation": "Elastic Load Balancing monitors the health of its targets and routes traffic only to healthy ones.",
  "optionNotes": [
   "Wrong: the app keeps running on healthy targets.",
   "Correct: traffic goes only to healthy targets.",
   "Wrong: zones are not deleted.",
   "Wrong: failed targets get no traffic."
  ],
  "refs": [
   "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html"
  ],
  "visual": {
   "use": "elb-types",
   "map": [
    null,
    "alb",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.2.2-03",
  "skill": "3.2.2",
  "type": "single",
  "question": "A database must keep working if one Availability Zone fails. Which design helps?",
  "options": [
   "One database instance with a larger disk",
   "A standby copy of the database in a second Availability Zone",
   "A daily export saved on the same instance",
   "A second database instance in the same Availability Zone as the first one"
  ],
  "answer": [
   1
  ],
  "hint": "The copy must survive the zone failure.",
  "explanation": "A standby in another Availability Zone can take over if the first zone fails. Copies in the same zone fail with it.",
  "optionNotes": [
   "Wrong: size does not survive a zone failure.",
   "Correct: a standby in another zone survives.",
   "Wrong: an export on the same instance is lost with it.",
   "Wrong: the same zone fails together."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html"
  ],
  "visual": {
   "use": "global-infra",
   "map": [
    null,
    "az",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.2.2-04",
  "skill": "3.2.2",
  "type": "multi",
  "question": "Which TWO help a workload stay available when one Availability Zone has an outage? (Select TWO.)",
  "options": [
   "Instances in two or more Availability Zones",
   "A load balancer that routes only to healthy targets",
   "Putting every resource in one subnet",
   "Using the largest instance size",
   "Turning off monitoring"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Spread out, and route around failure.",
  "explanation": "Spreading instances across zones and routing only to healthy targets keeps the workload running when one zone fails.",
  "optionNotes": [
   "Correct: spreading across zones removes the single point of failure.",
   "Correct: the load balancer routes around failed targets.",
   "Wrong: one subnet is in one zone.",
   "Wrong: size does not protect against a zone outage.",
   "Wrong: monitoring helps detect failures."
  ],
  "refs": [
   "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html",
   "https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html"
  ],
  "visual": {
   "use": "global-infra",
   "map": [
    "az",
    "az",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.2.3-01",
  "skill": "3.2.3",
  "type": "single",
  "question": "Why are Availability Zones in a Region unlikely to fail at the same time?",
  "options": [
   "They share one power supply that AWS keeps very reliable.",
   "Each has independent power, networking and connectivity, and they are physically separated.",
   "They are all in the same building, protected with extra guards and a stronger backup generator.",
   "AWS turns off all but one zone at night."
  ],
  "answer": [
   1
  ],
  "hint": "Independence.",
  "explanation": "Availability Zones have independent and redundant power, networking and connectivity, and are physically separate, so they do not share single points of failure.",
  "optionNotes": [
   "Wrong: they do not share a power supply.",
   "Correct: independence prevents shared failures.",
   "Wrong: they are in separate locations.",
   "Wrong: zones run all the time."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html"
  ],
  "visual": {
   "use": "global-infra",
   "map": [
    null,
    "az",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.2.3-02",
  "skill": "3.2.3",
  "type": "single",
  "question": "How are Availability Zones in the same Region connected to each other?",
  "options": [
   "Over the public internet without encryption",
   "With high-bandwidth, low-latency networking over redundant metro fiber",
   "Only by satellite links",
   "They are not connected"
  ],
  "answer": [
   1
  ],
  "hint": "Fast, private and redundant.",
  "explanation": "Zones in a Region are interconnected with high-bandwidth, low-latency networking over fully redundant, dedicated metro fiber.",
  "optionNotes": [
   "Wrong: the links are dedicated fiber.",
   "Correct: this describes the links.",
   "Wrong: they use fiber, not satellites.",
   "Wrong: they are connected."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html"
  ],
  "visual": {
   "use": "global-infra",
   "map": [
    null,
    "az",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.2.3-03",
  "skill": "3.2.3",
  "type": "single",
  "question": "A team says, \"If the power fails in one Availability Zone, every zone in the Region goes down.\" What is wrong with this statement?",
  "options": [
   "Nothing; all zones in a Region share power.",
   "Zones have independent power, so a power failure in one zone does not take down the others.",
   "Zones never lose power because AWS data centers are built so that power outages cannot happen at all.",
   "Only edge locations can lose power."
  ],
  "answer": [
   1
  ],
  "hint": "Zones are designed to be independent.",
  "explanation": "Availability Zones have independent and redundant power, so a problem in one zone should not take down the others. AWS calls this Availability Zone Independence.",
  "optionNotes": [
   "Wrong: zones do not share power.",
   "Correct: independent power isolates failures.",
   "Wrong: outages can happen; isolation limits them.",
   "Wrong: any site can lose power."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html"
  ],
  "visual": {
   "use": "global-infra",
   "map": [
    null,
    "az",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.2.3-04",
  "skill": "3.2.3",
  "type": "single",
  "question": "What design goal does Availability Zone independence support?",
  "options": [
   "Running every resource in one zone to save cost",
   "Building workloads that keep running when one zone fails",
   "Making all Regions share one network",
   "Removing the need for backups"
  ],
  "answer": [
   1
  ],
  "hint": "Isolation lets you survive a zone failure.",
  "explanation": "Because zones are isolated from each other, a workload spread over several zones can keep running if one fails. Backups are still needed.",
  "optionNotes": [
   "Wrong: one zone is a single point of failure.",
   "Correct: isolation enables multi-AZ designs.",
   "Wrong: Regions are isolated from each other.",
   "Wrong: backups protect against deletion and corruption."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html"
  ],
  "visual": {
   "use": "global-infra",
   "map": [
    null,
    "az",
    "region",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.2.4-01",
  "skill": "3.2.4",
  "type": "single",
  "question": "A law requires a company to keep its customers' data in their own country. How does choosing an AWS Region help?",
  "options": [
   "The customer chooses the Region, so data can stay in a Region inside that country.",
   "Data is spread over all Regions automatically so that no single country holds the whole copy.",
   "AWS moves data to the cheapest Region each month.",
   "Regions do not affect where data is stored."
  ],
  "answer": [
   0
  ],
  "hint": "Data sovereignty.",
  "explanation": "Customers choose the Regions where their data is stored, which helps meet data sovereignty and residency rules.",
  "optionNotes": [
   "Correct: the chosen Region keeps data in the country.",
   "Wrong: AWS does not spread your data to other Regions.",
   "Wrong: AWS does not move your data on its own.",
   "Wrong: the Region decides where data is stored."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/global-infrastructure.html"
  ],
  "visual": {
   "use": "global-infra",
   "map": [
    "region",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.2.4-02",
  "skill": "3.2.4",
  "type": "single",
  "question": "A company wants its application to keep running even if a disaster affects an entire AWS Region. What should it do?",
  "options": [
   "Add more Availability Zones in the same Region.",
   "Deploy a copy of the workload in a second Region.",
   "Use a bigger instance type.",
   "Store backups on the same instances."
  ],
  "answer": [
   1
  ],
  "hint": "The protection must be outside the affected Region.",
  "explanation": "Disaster recovery and business continuity across a Region failure need resources in another Region.",
  "optionNotes": [
   "Wrong: zones are inside the same Region.",
   "Correct: a second Region survives a Region-wide disaster.",
   "Wrong: size does not protect against disasters.",
   "Wrong: backups on the same instances are lost with them."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/regions.html"
  ],
  "visual": {
   "use": "global-infra",
   "map": [
    "az",
    "region",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.2.4-03",
  "skill": "3.2.4",
  "type": "multi",
  "question": "Which TWO are good reasons to use more than one AWS Region? (Select TWO.)",
  "options": [
   "Lower latency for users in different parts of the world",
   "Disaster recovery if one Region has a major problem",
   "To get high availability against a single data center failure, which needs a second Region",
   "Because each Region has only one data center",
   "To avoid using Availability Zones"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Multiple Regions solve distance and Region-wide failure.",
  "explanation": "Multiple Regions help with latency for distant users, disaster recovery, business continuity and data sovereignty. Multiple Availability Zones already protect against a single data center failure.",
  "optionNotes": [
   "Correct: Regions near users reduce latency.",
   "Correct: a second Region helps recovery.",
   "Wrong: multiple zones in one Region handle this.",
   "Wrong: Regions have several zones.",
   "Wrong: multi-Region designs still use zones."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/regions.html",
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/global-infrastructure.html"
  ],
  "visual": {
   "use": "global-infra",
   "map": [
    "region",
    "region",
    "az",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.2.4-04",
  "skill": "3.2.4",
  "type": "single",
  "question": "A game company has many players in Asia and Europe. Its servers are only in one US Region. What should it do to reduce lag?",
  "options": [
   "Move the game servers to a larger, faster instance type in the same US Region.",
   "Deploy game servers in Regions in Asia and Europe close to the players.",
   "Add a second Availability Zone in the US Region.",
   "Turn on default encryption in Amazon S3."
  ],
  "answer": [
   1
  ],
  "hint": "Distance drives latency.",
  "explanation": "Deploying in Regions close to users lowers latency.",
  "optionNotes": [
   "Wrong: size does not shorten the distance.",
   "Correct: nearby Regions lower latency.",
   "Wrong: a zone in the US is still far away.",
   "Wrong: encryption does not change latency."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/global-infrastructure.html"
  ],
  "visual": {
   "use": "global-infra",
   "map": [
    null,
    "region",
    "az",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.3.1-01",
  "skill": "3.3.1",
  "type": "single",
  "question": "A company runs batch jobs and media transcoding that need high-performance processors. Which EC2 instance family fits best?",
  "options": [
   "Compute optimized",
   "Memory optimized",
   "Storage optimized",
   "General purpose"
  ],
  "answer": [
   0
  ],
  "hint": "Compute intensive work.",
  "explanation": "Compute optimized instances have high-performance processors and are ideal for batch processing, media transcoding and HPC.",
  "optionNotes": [
   "Correct: compute optimized fits CPU-heavy work.",
   "Wrong: memory optimized is for large in-memory data.",
   "Wrong: storage optimized is for fast local storage.",
   "Wrong: general purpose is balanced."
  ],
  "refs": [
   "https://docs.aws.amazon.com/ec2/latest/instancetypes/co.html"
  ],
  "visual": {
   "use": "instance-families",
   "map": [
    "co",
    "mo",
    "so",
    "gp"
   ]
  }
 },
 {
  "id": "clf-q-3.3.1-02",
  "skill": "3.3.1",
  "type": "single",
  "question": "A workload processes very large data sets in memory. Which instance family fits best?",
  "options": [
   "Compute optimized",
   "Memory optimized",
   "Storage optimized",
   "Accelerated computing"
  ],
  "answer": [
   1
  ],
  "hint": "The name says what it has most of.",
  "explanation": "Memory optimized instances are designed for workloads that process large data sets in memory.",
  "optionNotes": [
   "Wrong: compute optimized is for CPU.",
   "Correct: memory optimized fits in-memory work.",
   "Wrong: storage optimized is for local disk I/O.",
   "Wrong: accelerated computing has GPUs and other accelerators."
  ],
  "refs": [
   "https://docs.aws.amazon.com/ec2/latest/instancetypes/mo.html"
  ],
  "visual": {
   "use": "instance-families",
   "map": [
    "co",
    "mo",
    "so",
    "ac"
   ]
  }
 },
 {
  "id": "clf-q-3.3.1-03",
  "skill": "3.3.1",
  "type": "single",
  "question": "A database needs very high, low-latency random I/O on local disks. Which instance family fits best?",
  "options": [
   "General purpose",
   "Compute optimized",
   "Storage optimized",
   "Memory optimized"
  ],
  "answer": [
   2
  ],
  "hint": "Local storage performance.",
  "explanation": "Storage optimized instances deliver high sequential and random I/O on local storage for large data sets.",
  "optionNotes": [
   "Wrong: general purpose is balanced.",
   "Wrong: compute optimized is for CPU.",
   "Correct: storage optimized fits high local I/O.",
   "Wrong: memory optimized is for in-memory work."
  ],
  "refs": [
   "https://docs.aws.amazon.com/ec2/latest/instancetypes/so.html"
  ],
  "visual": {
   "use": "instance-families",
   "map": [
    "gp",
    "co",
    "so",
    "mo"
   ]
  }
 },
 {
  "id": "clf-q-3.3.1-04",
  "skill": "3.3.1",
  "type": "single",
  "question": "A small web server and a code repository use compute, memory and network in about equal amounts. Which family fits best?",
  "options": [
   "Accelerated computing",
   "Storage optimized",
   "Memory optimized",
   "General purpose"
  ],
  "answer": [
   3
  ],
  "hint": "Balanced needs.",
  "explanation": "General purpose instances balance compute, memory and networking, and suit web servers and code repositories.",
  "optionNotes": [
   "Wrong: accelerators are for ML and graphics.",
   "Wrong: storage optimized is for high local I/O.",
   "Wrong: memory optimized is for in-memory data.",
   "Correct: general purpose is balanced."
  ],
  "refs": [
   "https://docs.aws.amazon.com/ec2/latest/instancetypes/gp.html"
  ],
  "visual": {
   "use": "instance-families",
   "map": [
    "ac",
    "so",
    "mo",
    "gp"
   ]
  }
 },
 {
  "id": "clf-q-3.3.2-01",
  "skill": "3.3.2",
  "type": "single",
  "question": "A company already runs Kubernetes on premises and wants a managed Kubernetes service on AWS. Which service fits?",
  "options": [
   "Amazon ECS",
   "Amazon EKS",
   "AWS Lambda",
   "Amazon Lightsail"
  ],
  "answer": [
   1
  ],
  "hint": "Kubernetes.",
  "explanation": "Amazon EKS is a fully managed Kubernetes service.",
  "optionNotes": [
   "Wrong: ECS is AWS's own orchestrator, not Kubernetes.",
   "Correct: EKS is managed Kubernetes.",
   "Wrong: Lambda runs functions.",
   "Wrong: Lightsail offers simple virtual servers."
  ],
  "refs": [
   "https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html"
  ],
  "visual": {
   "use": "compute-options",
   "map": [
    "ecs",
    "eks",
    "lambda",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.3.2-02",
  "skill": "3.3.2",
  "type": "single",
  "question": "A team wants a fully managed container orchestration service built by AWS, with AWS best practices built in. Which service fits?",
  "options": [
   "Amazon ECS",
   "Amazon EKS",
   "Amazon EC2 Auto Scaling",
   "AWS Batch"
  ],
  "answer": [
   0
  ],
  "hint": "AWS's own orchestrator.",
  "explanation": "Amazon ECS is a fully managed container orchestration service to deploy, manage and scale containerized applications.",
  "optionNotes": [
   "Correct: ECS is AWS's managed orchestrator.",
   "Wrong: EKS is for Kubernetes.",
   "Wrong: Auto Scaling adjusts instance numbers.",
   "Wrong: Batch runs batch jobs."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html"
  ],
  "visual": {
   "use": "compute-options",
   "map": [
    "ecs",
    "eks",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.3.2-03",
  "skill": "3.3.2",
  "type": "single",
  "question": "What is a container?",
  "options": [
   "Code packaged with its dependencies so it runs the same way anywhere",
   "A physical server that AWS ships to a customer's office to run its applications locally",
   "A storage class in Amazon S3",
   "A type of IAM policy"
  ],
  "answer": [
   0
  ],
  "hint": "Packaging code and what it needs.",
  "explanation": "A container packages code and its dependencies so the application runs consistently. Services such as ECS and EKS run and manage containers.",
  "optionNotes": [
   "Correct: this describes a container.",
   "Wrong: that is not a container.",
   "Wrong: S3 storage classes are not containers.",
   "Wrong: policies set permissions."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html"
  ],
  "visual": {
   "use": "compute-options",
   "map": [
    "ecs",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.3.2-04",
  "skill": "3.3.2",
  "type": "multi",
  "question": "Which TWO AWS services orchestrate containers? (Select TWO.)",
  "options": [
   "Amazon ECS",
   "Amazon EKS",
   "Amazon RDS",
   "Amazon S3",
   "AWS Artifact"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Orchestration means running and scaling containers.",
  "explanation": "Amazon ECS and Amazon EKS orchestrate containers. RDS is a database, S3 is storage and Artifact is a report portal.",
  "optionNotes": [
   "Correct: ECS orchestrates containers.",
   "Correct: EKS orchestrates containers with Kubernetes.",
   "Wrong: RDS is a database.",
   "Wrong: S3 is storage.",
   "Wrong: Artifact provides reports."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html",
   "https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html"
  ],
  "visual": {
   "use": "compute-options",
   "map": [
    "ecs",
    "eks",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.3.3-01",
  "skill": "3.3.3",
  "type": "single",
  "question": "A team wants to run code when a file is uploaded to Amazon S3, without managing any servers. Which service fits?",
  "options": [
   "AWS Lambda",
   "Amazon EC2",
   "Amazon EKS on EC2 nodes",
   "Amazon Lightsail"
  ],
  "answer": [
   0
  ],
  "hint": "Event-driven code, no servers.",
  "explanation": "AWS Lambda runs code in response to events, such as an S3 upload, without provisioning or managing servers.",
  "optionNotes": [
   "Correct: Lambda runs event-driven code.",
   "Wrong: EC2 servers must be managed.",
   "Wrong: EKS on EC2 nodes still means managing nodes.",
   "Wrong: Lightsail gives servers to manage."
  ],
  "refs": [
   "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html"
  ],
  "visual": {
   "use": "compute-options",
   "map": [
    "lambda",
    "ec2",
    "eks",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.3.3-02",
  "skill": "3.3.3",
  "type": "single",
  "question": "A team wants to run containers with Amazon ECS but does not want to manage EC2 instances or clusters of servers. What should it use?",
  "options": [
   "AWS Fargate",
   "Amazon EC2 Dedicated Hosts",
   "Amazon EBS",
   "AWS Outposts"
  ],
  "answer": [
   0
  ],
  "hint": "Serverless compute for containers.",
  "explanation": "AWS Fargate runs containers without managing servers or clusters of EC2 instances.",
  "optionNotes": [
   "Correct: Fargate removes server management for containers.",
   "Wrong: Dedicated Hosts are physical servers you use.",
   "Wrong: EBS is block storage.",
   "Wrong: Outposts runs AWS in your data center."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html"
  ],
  "visual": {
   "use": "compute-options",
   "map": [
    "fargate",
    "ec2",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.3.3-03",
  "skill": "3.3.3",
  "type": "single",
  "question": "Which tasks does AWS Lambda handle for the customer?",
  "options": [
   "Writing the function code",
   "Server maintenance, capacity provisioning, scaling and patching",
   "Deciding which IAM permissions the function needs",
   "Choosing what data the function stores"
  ],
  "answer": [
   1
  ],
  "hint": "Lambda manages the infrastructure.",
  "explanation": "Lambda manages the underlying infrastructure, including maintenance, capacity, scaling and patching. Code, permissions and data stay with the customer.",
  "optionNotes": [
   "Wrong: code is the customer's.",
   "Correct: Lambda handles the infrastructure.",
   "Wrong: permissions are the customer's.",
   "Wrong: data is the customer's."
  ],
  "refs": [
   "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html"
  ],
  "visual": {
   "use": "compute-options",
   "map": [
    null,
    "lambda",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.3.3-04",
  "skill": "3.3.3",
  "type": "multi",
  "question": "Which TWO are serverless compute options on AWS? (Select TWO.)",
  "options": [
   "AWS Lambda",
   "AWS Fargate",
   "Amazon EC2 On-Demand Instances",
   "Amazon EC2 Dedicated Instances",
   "Self-managed servers in a data center"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "No servers to manage.",
  "explanation": "Lambda and Fargate are serverless: AWS manages the servers. EC2 instances and data center servers are managed by the customer.",
  "optionNotes": [
   "Correct: Lambda is serverless.",
   "Correct: Fargate is serverless for containers.",
   "Wrong: EC2 instances are managed by you.",
   "Wrong: Dedicated Instances are still EC2.",
   "Wrong: servers you run yourself."
  ],
  "refs": [
   "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html",
   "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html"
  ],
  "visual": {
   "use": "compute-options",
   "map": [
    "lambda",
    "fargate",
    "ec2",
    "ec2",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.3.4-01",
  "skill": "3.3.4",
  "type": "single",
  "question": "An Auto Scaling group has a minimum of 2, a desired capacity of 4 and a maximum of 10 instances. Traffic rises sharply. What can happen?",
  "options": [
   "The group adds instances, up to 10.",
   "The group adds instances without any limit.",
   "The group removes all instances.",
   "Nothing; the group always keeps exactly 4."
  ],
  "answer": [
   0
  ],
  "hint": "Scaling stays between minimum and maximum.",
  "explanation": "Scaling policies adjust the number of instances within the minimum and maximum, so the group can grow to 10.",
  "optionNotes": [
   "Correct: it scales up to the maximum.",
   "Wrong: the maximum is a limit.",
   "Wrong: it keeps at least the minimum.",
   "Wrong: desired capacity changes with scaling."
  ],
  "refs": [
   "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html"
  ],
  "visual": {
   "use": "elb-types",
   "map": [
    "asg",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.3.4-02",
  "skill": "3.3.4",
  "type": "single",
  "question": "Which cloud characteristic does EC2 Auto Scaling provide?",
  "options": [
   "Elasticity",
   "Data sovereignty",
   "Encryption at rest",
   "Compliance"
  ],
  "answer": [
   0
  ],
  "hint": "Capacity that follows demand.",
  "explanation": "Auto Scaling adds instances when demand rises and removes them when it falls, which is elasticity.",
  "optionNotes": [
   "Correct: auto scaling gives elasticity.",
   "Wrong: sovereignty is about data location.",
   "Wrong: encryption protects data.",
   "Wrong: compliance is about rules."
  ],
  "refs": [
   "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html"
  ],
  "visual": {
   "use": "elb-types",
   "map": [
    "asg",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.3.4-03",
  "skill": "3.3.4",
  "type": "single",
  "question": "Traffic to an application drops at night. What does an Auto Scaling group do, if scaling policies are set?",
  "options": [
   "Removes instances down to the minimum, which lowers cost.",
   "Adds more instances during the night to be ready for the morning peak.",
   "Deletes the load balancer.",
   "Changes the Region."
  ],
  "answer": [
   0
  ],
  "hint": "Scale in when demand falls.",
  "explanation": "When demand falls, scaling policies remove instances, but not below the minimum, so you pay for less capacity.",
  "optionNotes": [
   "Correct: scaling in lowers cost.",
   "Wrong: it scales in, not out, when demand drops.",
   "Wrong: the load balancer stays.",
   "Wrong: scaling does not move Regions."
  ],
  "refs": [
   "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html"
  ],
  "visual": {
   "use": "elb-types",
   "map": [
    "asg",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.3.4-04",
  "skill": "3.3.4",
  "type": "multi",
  "question": "Which TWO are benefits of EC2 Auto Scaling? (Select TWO.)",
  "options": [
   "The right number of instances for the current load",
   "Replacing unhealthy instances to keep the group at its size",
   "Lower prices per instance-hour",
   "Automatic encryption of all data",
   "No need for a minimum size"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Capacity and health.",
  "explanation": "Auto Scaling keeps the correct number of instances for the load and can replace unhealthy ones. It does not change prices or encryption.",
  "optionNotes": [
   "Correct: it matches capacity to load.",
   "Correct: it keeps the group healthy and at size.",
   "Wrong: prices do not change.",
   "Wrong: it does not encrypt data.",
   "Wrong: groups have a minimum size."
  ],
  "refs": [
   "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html"
  ],
  "visual": {
   "use": "elb-types",
   "map": [
    "asg",
    "asg",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.3.5-01",
  "skill": "3.3.5",
  "type": "single",
  "question": "What is the main purpose of a load balancer?",
  "options": [
   "To spread incoming traffic across healthy targets",
   "To store backups of EC2 instances in a second Availability Zone",
   "To encrypt data at rest on EBS volumes",
   "To create IAM users automatically"
  ],
  "answer": [
   0
  ],
  "hint": "Distribution of traffic.",
  "explanation": "Elastic Load Balancing distributes incoming traffic across targets such as EC2 instances and containers, in one or more zones, and routes only to healthy targets.",
  "optionNotes": [
   "Correct: this is the load balancer's purpose.",
   "Wrong: that is a backup service.",
   "Wrong: that is encryption.",
   "Wrong: that is IAM."
  ],
  "refs": [
   "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html"
  ],
  "visual": {
   "use": "elb-types",
   "map": [
    "alb",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.3.5-02",
  "skill": "3.3.5",
  "type": "single",
  "question": "A web application must send requests for /images to one group of servers and /api to another. Which load balancer fits?",
  "options": [
   "Application Load Balancer",
   "Network Load Balancer",
   "Gateway Load Balancer",
   "Classic Load Balancer"
  ],
  "answer": [
   0
  ],
  "hint": "HTTP routing by path.",
  "explanation": "Application Load Balancers work with HTTP and HTTPS and can route requests by path.",
  "optionNotes": [
   "Correct: ALB routes HTTP requests by path.",
   "Wrong: NLB is for TCP/UDP at high scale.",
   "Wrong: GWLB sends traffic through appliances.",
   "Wrong: the previous-generation balancer is not the best fit."
  ],
  "refs": [
   "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html"
  ],
  "visual": {
   "use": "elb-types",
   "map": [
    "alb",
    "nlb",
    "gwlb",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.3.5-03",
  "skill": "3.3.5",
  "type": "single",
  "question": "A company must send network traffic through third-party firewall appliances before it reaches its applications. Which load balancer is built for this?",
  "options": [
   "Application Load Balancer",
   "Network Load Balancer",
   "Gateway Load Balancer",
   "An Auto Scaling group"
  ],
  "answer": [
   2
  ],
  "hint": "Appliances in the traffic path.",
  "explanation": "Gateway Load Balancers help you deploy and scale third-party virtual appliances, such as firewalls, in the traffic path.",
  "optionNotes": [
   "Wrong: ALB routes HTTP.",
   "Wrong: NLB handles TCP/UDP.",
   "Correct: GWLB works with virtual appliances.",
   "Wrong: Auto Scaling is not a load balancer."
  ],
  "refs": [
   "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html"
  ],
  "visual": {
   "use": "elb-types",
   "map": [
    "alb",
    "nlb",
    "gwlb",
    "asg"
   ]
  }
 },
 {
  "id": "clf-q-3.3.5-04",
  "skill": "3.3.5",
  "type": "single",
  "question": "How does a load balancer increase the availability of an application?",
  "options": [
   "It sends traffic to several targets, and away from targets that fail health checks.",
   "It makes each instance larger.",
   "It keeps a copy of all data.",
   "It removes the need to run the application in more than one Availability Zone at all."
  ],
  "answer": [
   0
  ],
  "hint": "Spreading and health checks.",
  "explanation": "Distributing work across resources and routing only to healthy ones increases availability and fault tolerance.",
  "optionNotes": [
   "Correct: spreading and health checks increase availability.",
   "Wrong: it does not resize instances.",
   "Wrong: it does not store data.",
   "Wrong: it works best with multiple zones."
  ],
  "refs": [
   "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html"
  ],
  "visual": {
   "use": "elb-types",
   "map": [
    "alb",
    null,
    null,
    null
   ]
  }
 }
]);
