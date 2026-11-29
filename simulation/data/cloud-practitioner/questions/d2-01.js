addQuestions([
 {
  "id": "clf-q-2.1.1-01",
  "skill": "2.1.1",
  "type": "single",
  "question": "Under the AWS shared responsibility model, what is AWS responsible for?",
  "options": [
   "Security of the cloud: the hardware, software, networking and facilities that run AWS services.",
   "Security in the cloud: each customer's data, identities and the settings of every resource the customer creates.",
   "Both the infrastructure and every customer's application code and the data stored in AWS services.",
   "Only the physical buildings; everything inside the data centers, including the servers, belongs to the customers."
  ],
  "answer": [
   0
  ],
  "hint": "AWS protects the cloud itself; customers protect what they put in it.",
  "explanation": "AWS is responsible for security OF the cloud: the infrastructure of hardware, software, networking and facilities that runs AWS services. Customers are responsible for security IN the cloud.",
  "optionNotes": [
   "Correct: this is AWS's part: security of the cloud.",
   "Wrong: this is the customer's part: security in the cloud.",
   "Wrong: customer code and data stay the customer's responsibility.",
   "Wrong: AWS also runs the servers and networks, not only buildings."
  ],
  "visual": {
   "use": "shared-responsibility",
   "map": [
    "aws",
    "customer",
    null,
    null
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html",
   "https://aws.amazon.com/compliance/shared-responsibility-model/"
  ]
 },
 {
  "id": "clf-q-2.1.1-02",
  "skill": "2.1.1",
  "type": "single",
  "question": "Which task is part of security IN the cloud, the customer's side of the shared responsibility model?",
  "options": [
   "Managing who can access data in an Amazon S3 bucket.",
   "Providing physical security for the AWS data centers in every Region.",
   "Maintaining the network hardware that connects AWS Regions and Availability Zones.",
   "Replacing failed disks in the physical servers that host Amazon EC2 instances."
  ],
  "answer": [
   0
  ],
  "hint": "Which task is about what the customer puts in AWS?",
  "explanation": "Access to customer data is always the customer's responsibility. Physical security, network hardware and server hardware are AWS's responsibility.",
  "optionNotes": [
   "Correct: access to its data is the customer's job.",
   "Wrong: physical security is AWS's job.",
   "Wrong: the global network is AWS's job.",
   "Wrong: hardware is AWS's job."
  ],
  "visual": {
   "use": "shared-responsibility",
   "map": [
    "customer",
    "aws",
    "aws",
    "aws"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html"
  ]
 },
 {
  "id": "clf-q-2.1.1-03",
  "skill": "2.1.1",
  "type": "single",
  "question": "Which control does a customer fully inherit from AWS?",
  "options": [
   "Patch management of the operating systems and applications it runs",
   "Physical and environmental controls",
   "Configuration management of its guest operating systems and databases",
   "Security awareness and training of the customer's own employees"
  ],
  "answer": [
   1
  ],
  "hint": "Inherited means the customer does nothing for it.",
  "explanation": "Physical and environmental controls are inherited controls: AWS handles them completely. Patch management, configuration management and awareness training are shared controls.",
  "optionNotes": [
   "Wrong: patching is a shared control.",
   "Correct: physical and environmental controls are fully inherited.",
   "Wrong: configuration is a shared control.",
   "Wrong: training is a shared control."
  ],
  "visual": {
   "use": "shared-responsibility",
   "map": [
    "shared",
    "aws",
    "shared",
    "shared"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html"
  ]
 },
 {
  "id": "clf-q-2.1.1-04",
  "skill": "2.1.1",
  "type": "multi",
  "question": "Which THREE are shared controls in the AWS shared responsibility model? (Select THREE.)",
  "options": [
   "Patch management",
   "Configuration management",
   "Awareness and training",
   "Physical and environmental controls",
   "Routing customer data within specific security zones",
   "Physical access to the AWS data centers"
  ],
  "answer": [
   0,
   1,
   2
  ],
  "hint": "Shared controls apply to both AWS and the customer, each in its own layer.",
  "explanation": "AWS lists patch management, configuration management, and awareness and training as shared controls. Physical controls are inherited from AWS; zone security of customer data is customer specific.",
  "optionNotes": [
   "Correct: shared: AWS patches the infrastructure, the customer its guest OS and apps.",
   "Correct: shared: each configures its own layer.",
   "Correct: shared: each trains its own employees.",
   "Wrong: inherited from AWS.",
   "Wrong: customer specific.",
   "Wrong: AWS's responsibility."
  ],
  "visual": {
   "use": "shared-responsibility",
   "map": [
    "shared",
    "shared",
    "shared",
    "aws",
    "customer",
    "aws"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html"
  ]
 },
 {
  "id": "clf-q-2.1.2-01",
  "skill": "2.1.2",
  "type": "multi",
  "question": "A company runs a web server on an Amazon EC2 instance. Which TWO tasks are the company's responsibility? (Select TWO.)",
  "options": [
   "Applying security patches to the guest operating system",
   "Configuring the security group rules of the instance",
   "Replacing faulty hardware in the host server",
   "Patching the hypervisor that runs the instance",
   "Securing the data center building"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "EC2 is infrastructure: the customer manages everything above the hypervisor.",
  "explanation": "For EC2, the customer manages the guest operating system including security patches, the software it installs and the security group configuration. AWS manages the hardware, hypervisor and facilities.",
  "optionNotes": [
   "Correct: the guest OS is the customer's.",
   "Correct: security groups are configured by the customer.",
   "Wrong: hardware is AWS's.",
   "Wrong: the hypervisor is AWS's.",
   "Wrong: facilities are AWS's."
  ],
  "visual": {
   "use": "responsibility-by-service",
   "map": [
    "ec2",
    "ec2",
    null,
    null,
    null
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html"
  ]
 },
 {
  "id": "clf-q-2.1.2-02",
  "skill": "2.1.2",
  "type": "single",
  "question": "A company wants sensitive files in Amazon S3 encrypted with a key it controls in AWS KMS. Who is responsible for setting this up?",
  "options": [
   "The customer, who chooses the encryption settings and the key.",
   "AWS, which decides on its own which customer key each bucket must use for its objects.",
   "The external auditor who reviews the company's compliance once each year.",
   "Nobody, because data in Amazon S3 cannot be encrypted with a key that the customer controls."
  ],
  "answer": [
   0
  ],
  "hint": "Encryption settings are part of security in the cloud.",
  "explanation": "Choosing how data is encrypted, and with which key, is the customer's responsibility. AWS provides the tools, such as AWS KMS and S3 encryption options.",
  "optionNotes": [
   "Correct: encryption choices belong to the customer.",
   "Wrong: AWS does not choose customer keys.",
   "Wrong: auditors review controls; they do not configure them.",
   "Wrong: S3 supports encryption with AWS KMS keys (SSE-KMS)."
  ],
  "visual": {
   "use": "shared-responsibility",
   "map": [
    "customer",
    "aws",
    null,
    null
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html",
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryption.html"
  ]
 },
 {
  "id": "clf-q-2.1.2-03",
  "skill": "2.1.2",
  "type": "single",
  "question": "Which responsibility always stays with the customer, whatever AWS service it uses?",
  "options": [
   "Its data and who is allowed to access it.",
   "Patching the operating system of the hosts that run managed databases.",
   "Maintaining the physical servers and the network cabling inside the Regions.",
   "Updating the runtime of Lambda functions that use a managed runtime."
  ],
  "answer": [
   0
  ],
  "hint": "Even for fully managed services, one thing never moves to AWS.",
  "explanation": "The customer's share changes by service, but the customer is always responsible for its data and for managing access to it.",
  "optionNotes": [
   "Correct: data and access always stay with the customer.",
   "Wrong: AWS patches managed database hosts.",
   "Wrong: physical infrastructure is AWS's.",
   "Wrong: Lambda updates managed runtimes automatically by default."
  ],
  "visual": {
   "use": "shared-responsibility",
   "map": [
    "customer",
    "aws",
    "aws",
    "aws"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html",
   "https://docs.aws.amazon.com/lambda/latest/dg/lambda-security.html"
  ]
 },
 {
  "id": "clf-q-2.1.2-04",
  "skill": "2.1.2",
  "type": "single",
  "question": "A company stores customer records in Amazon DynamoDB. Which task remains the company's job?",
  "options": [
   "Granting least-privilege IAM permissions to the table.",
   "Patching the servers and operating systems that run the DynamoDB service itself.",
   "Adding disks to the storage hardware under the table when the data grows.",
   "Guarding the data centers where the table's data is physically stored."
  ],
  "answer": [
   0
  ],
  "hint": "For abstracted services, AWS runs everything below the endpoint.",
  "explanation": "For abstracted services such as DynamoDB, AWS operates the infrastructure, operating system and platform. The customer still controls access, for example with IAM permissions.",
  "optionNotes": [
   "Correct: access control stays with the customer.",
   "Wrong: AWS runs DynamoDB's servers.",
   "Wrong: AWS manages DynamoDB storage.",
   "Wrong: physical security is AWS's."
  ],
  "visual": {
   "use": "shared-responsibility",
   "map": [
    "customer",
    "aws",
    "aws",
    "aws"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html"
  ]
 },
 {
  "id": "clf-q-2.1.3-01",
  "skill": "2.1.3",
  "type": "single",
  "question": "Which of these is AWS's responsibility?",
  "options": [
   "Rotating the access keys that belong to the customer's IAM users.",
   "Choosing the inbound rules in the customer's security groups.",
   "Physical security of the data centers.",
   "Classifying the customer's data as public, internal or confidential."
  ],
  "answer": [
   2
  ],
  "hint": "AWS protects the infrastructure.",
  "explanation": "Physical security of facilities is part of security of the cloud, which AWS owns. Keys, security group rules and data classification are customer tasks.",
  "optionNotes": [
   "Wrong: the customer manages its users' keys.",
   "Wrong: the customer configures security groups.",
   "Correct: AWS secures its facilities.",
   "Wrong: the customer classifies its data."
  ],
  "visual": {
   "use": "shared-responsibility",
   "map": [
    "customer",
    "customer",
    "aws",
    "customer"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html"
  ]
 },
 {
  "id": "clf-q-2.1.3-02",
  "skill": "2.1.3",
  "type": "single",
  "question": "Who patches the host operating system and the virtualization layer that run Amazon EC2 instances?",
  "options": [
   "The customer, using AWS Systems Manager on each instance",
   "AWS",
   "The customer's internet service provider",
   "An AWS Partner chosen by the customer"
  ],
  "answer": [
   1
  ],
  "hint": "Where does AWS's responsibility end for EC2?",
  "explanation": "AWS operates, manages and controls the components from the host operating system and virtualization layer down to the physical facilities. The customer patches the guest operating system.",
  "optionNotes": [
   "Wrong: the customer patches the guest OS, not the host.",
   "Correct: AWS owns the host OS and virtualization layer.",
   "Wrong: an ISP has no access to AWS hosts.",
   "Wrong: partners do not patch AWS hosts."
  ],
  "visual": {
   "use": "shared-responsibility",
   "map": [
    "customer",
    "aws",
    null,
    null
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html"
  ]
 },
 {
  "id": "clf-q-2.1.3-03",
  "skill": "2.1.3",
  "type": "single",
  "question": "For abstracted services such as Amazon S3 and Amazon DynamoDB, which layers does AWS operate?",
  "options": [
   "Only the physical facilities; the customer manages the operating system of the storage servers.",
   "The customer's data classification and the access policies on each bucket and table.",
   "Nothing; these services are run by the customer once they are created.",
   "The infrastructure layer, the operating system and the platform."
  ],
  "answer": [
   3
  ],
  "hint": "The customer only uses the endpoints to store and get data.",
  "explanation": "For abstracted services, AWS operates the infrastructure layer, the operating system and platforms; customers access the endpoints to store and retrieve data and manage access to it.",
  "optionNotes": [
   "Wrong: AWS also runs the operating system.",
   "Wrong: data classification and access policies are customer tasks.",
   "Wrong: AWS runs these services.",
   "Correct: AWS runs everything below the endpoint."
  ],
  "visual": {
   "use": "shared-responsibility",
   "map": [
    null,
    "customer",
    null,
    "aws"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html"
  ]
 },
 {
  "id": "clf-q-2.1.3-04",
  "skill": "2.1.3",
  "type": "single",
  "question": "A company wants evidence that AWS operates its security controls well. What does AWS provide?",
  "options": [
   "Independent audit reports, such as SOC reports, available in AWS Artifact.",
   "Visits for every customer to walk through any AWS data center whenever they want.",
   "Direct access to the hypervisor so that the customer can inspect it with its own tools.",
   "A console message confirming that every customer setting is secure by default."
  ],
  "answer": [
   0
  ],
  "hint": "Third parties test AWS, and the results are shared.",
  "explanation": "Third-party auditors regularly test and verify AWS security as part of AWS compliance programs. Customers can download the reports from AWS Artifact.",
  "optionNotes": [
   "Correct: audit reports from third parties are the evidence.",
   "Wrong: AWS does not offer data center tours to customers.",
   "Wrong: customers have no access to the hypervisor.",
   "Wrong: customer settings are the customer's responsibility."
  ],
  "visual": {
   "use": "governance-tools",
   "map": [
    "artifact",
    null,
    null,
    null
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html",
   "https://docs.aws.amazon.com/lambda/latest/dg/lambda-security.html"
  ]
 },
 {
  "id": "clf-q-2.1.4-01",
  "skill": "2.1.4",
  "type": "single",
  "question": "How is patch management shared for workloads on Amazon EC2?",
  "options": [
   "AWS patches the infrastructure; the customer patches the guest OS and applications.",
   "AWS patches everything, including the applications the customer installs on the instance.",
   "The customer patches everything, including the hypervisor and the host server's firmware.",
   "Neither patches, because EC2 instances do not need updates once they are launched."
  ],
  "answer": [
   0
  ],
  "hint": "Each side patches its own layer.",
  "explanation": "Patch management is a shared control: AWS patches and fixes flaws in the infrastructure, and customers patch their guest operating systems and applications.",
  "optionNotes": [
   "Correct: each side patches its own layer.",
   "Wrong: AWS does not patch customer applications.",
   "Wrong: customers cannot reach the hypervisor or host.",
   "Wrong: instances need regular patches."
  ],
  "visual": {
   "use": "shared-responsibility",
   "map": [
    "shared",
    "aws",
    "customer",
    null
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html"
  ]
 },
 {
  "id": "clf-q-2.1.4-02",
  "skill": "2.1.4",
  "type": "single",
  "question": "In configuration management, which part does the customer configure?",
  "options": [
   "The configuration of the AWS network devices in the Region it uses.",
   "Its own guest operating systems, databases and applications.",
   "The settings of the physical servers inside the AWS data centers.",
   "The firmware of the storage arrays in the AWS facilities."
  ],
  "answer": [
   1
  ],
  "hint": "AWS configures its devices; what does the customer configure?",
  "explanation": "Configuration management is shared: AWS maintains the configuration of its infrastructure devices, and customers configure their own guest operating systems, databases and applications.",
  "optionNotes": [
   "Wrong: AWS configures its network devices.",
   "Correct: the customer configures its own software.",
   "Wrong: AWS configures its servers.",
   "Wrong: AWS manages its storage firmware."
  ],
  "visual": {
   "use": "shared-responsibility",
   "map": [
    "aws",
    "shared",
    "aws",
    "aws"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html"
  ]
 },
 {
  "id": "clf-q-2.1.4-03",
  "skill": "2.1.4",
  "type": "single",
  "question": "Awareness and training is a shared control. What does this mean?",
  "options": [
   "AWS trains all of the customer's staff on security at no extra charge.",
   "The customer must train the AWS employees who work on its account.",
   "AWS trains its own employees, and the customer must train its own employees.",
   "Training is no longer needed once the workloads run in the cloud."
  ],
  "answer": [
   2
  ],
  "hint": "Each side trains its own people.",
  "explanation": "AWS trains AWS employees, and customers must train their own employees.",
  "optionNotes": [
   "Wrong: AWS does not train customer staff as part of the model.",
   "Wrong: customers do not train AWS staff.",
   "Correct: each side trains its own people.",
   "Wrong: training is still needed."
  ],
  "visual": {
   "use": "shared-responsibility",
   "map": [
    null,
    null,
    "shared",
    null
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html"
  ]
 },
 {
  "id": "clf-q-2.1.4-04",
  "skill": "2.1.4",
  "type": "single",
  "question": "For Amazon RDS, a managed service on single-tenant infrastructure, how is patch management shared?",
  "options": [
   "AWS develops and releases patches; the customer selects maintenance windows or applies updates within the time AWS gives.",
   "The customer downloads database engine patches from the vendor and installs them directly on the host server itself.",
   "AWS applies every patch the moment it is released, and the customer has no way to choose when it happens.",
   "Neither side patches, because managed databases do not receive security patches after they are created."
  ],
  "answer": [
   0
  ],
  "hint": "AWS prepares the patch; the customer helps choose when it is applied.",
  "explanation": "For single-tenant managed services such as Amazon RDS, AWS identifies vulnerabilities and releases patches, and the customer reviews updates and selects maintenance windows or applies them in the time communicated by AWS.",
  "optionNotes": [
   "Correct: this matches the shared patching model for RDS.",
   "Wrong: customers have no access to RDS hosts.",
   "Wrong: the customer chooses a maintenance window.",
   "Wrong: RDS receives patches."
  ],
  "visual": {
   "use": "responsibility-by-service",
   "map": [
    "rds",
    null,
    null,
    null
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html",
   "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.html"
  ]
 },
 {
  "id": "clf-q-2.1.5-01",
  "skill": "2.1.5",
  "type": "single",
  "question": "Which AWS service requires the customer to perform the most security configuration and management tasks?",
  "options": [
   "AWS Lambda",
   "Amazon S3",
   "Amazon DynamoDB",
   "Amazon EC2"
  ],
  "answer": [
   3
  ],
  "hint": "Infrastructure as a service leaves the most to the customer.",
  "explanation": "Amazon EC2 is infrastructure as a service, so the customer manages the guest OS, installed software and security groups. Lambda, S3 and DynamoDB are managed or abstracted, so AWS does more.",
  "optionNotes": [
   "Wrong: Lambda leaves the OS and runtime to AWS.",
   "Wrong: S3 is abstracted.",
   "Wrong: DynamoDB is abstracted.",
   "Correct: EC2 leaves the most to the customer."
  ],
  "visual": {
   "use": "responsibility-by-service",
   "map": [
    "lambda",
    null,
    null,
    "ec2"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html"
  ]
 },
 {
  "id": "clf-q-2.1.5-02",
  "skill": "2.1.5",
  "type": "single",
  "question": "A team moves its MySQL database from an Amazon EC2 instance to Amazon RDS for MySQL. Which task moves from the team to AWS?",
  "options": [
   "Controlling which users can log in to the database.",
   "Choosing which IP addresses the database security group allows.",
   "Deciding whether the stored data must be encrypted.",
   "Patching the operating system of the database host."
  ],
  "answer": [
   3
  ],
  "hint": "What does a managed service take away?",
  "explanation": "With Amazon RDS, AWS manages the host operating system and patching. The team still controls database users, security groups and encryption choices.",
  "optionNotes": [
   "Wrong: database users stay with the customer.",
   "Wrong: security groups stay with the customer.",
   "Wrong: encryption choices stay with the customer.",
   "Correct: AWS takes over host OS patching."
  ],
  "visual": {
   "use": "responsibility-by-service",
   "map": [
    null,
    null,
    null,
    "rds"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.html",
   "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html"
  ]
 },
 {
  "id": "clf-q-2.1.5-03",
  "skill": "2.1.5",
  "type": "single",
  "question": "A Lambda function uses a Lambda-managed runtime with default settings. Who applies security updates to the runtime?",
  "options": [
   "The developer, who must rebuild and upload the runtime each month.",
   "The customer's operations team, which patches the underlying servers.",
   "Nobody, because Lambda runtimes are never updated after release.",
   "AWS Lambda, automatically."
  ],
  "answer": [
   3
  ],
  "hint": "With managed runtimes, Lambda takes on this burden.",
  "explanation": "By default, Lambda applies runtime updates automatically for functions that use managed runtimes, so AWS takes on the operational burden of patching.",
  "optionNotes": [
   "Wrong: the developer does not rebuild managed runtimes.",
   "Wrong: customers do not see Lambda's servers.",
   "Wrong: Lambda updates runtimes regularly.",
   "Correct: Lambda applies them automatically."
  ],
  "visual": {
   "use": "responsibility-by-service",
   "map": [
    null,
    "ec2",
    null,
    "lambda"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html"
  ]
 },
 {
  "id": "clf-q-2.1.5-04",
  "skill": "2.1.5",
  "type": "multi",
  "question": "Which TWO tasks stay with the customer for both Amazon EC2 and AWS Lambda? (Select TWO.)",
  "options": [
   "Managing IAM permissions",
   "Protecting the data the application handles",
   "Patching the guest operating system",
   "Managing the hypervisor",
   "Scaling the servers that run the functions"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Which tasks never move to AWS?",
  "explanation": "Identity and access and the application's data stay with the customer for every service. The guest OS is a customer task on EC2 but not on Lambda; the hypervisor and Lambda's servers belong to AWS.",
  "optionNotes": [
   "Correct: always the customer's.",
   "Correct: always the customer's.",
   "Wrong: on Lambda, AWS manages the OS.",
   "Wrong: AWS manages it for both.",
   "Wrong: AWS runs Lambda's servers."
  ],
  "visual": {
   "use": "responsibility-by-service",
   "map": [
    null,
    null,
    "ec2",
    null,
    null
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html",
   "https://docs.aws.amazon.com/lambda/latest/dg/lambda-security.html"
  ]
 },
 {
  "id": "clf-q-2.2.1-01",
  "skill": "2.2.1",
  "type": "single",
  "question": "An auditor asks a company for AWS's SOC reports. Where can the company download them?",
  "options": [
   "AWS Config",
   "AWS CloudTrail",
   "AWS Artifact",
   "AWS Trusted Advisor"
  ],
  "answer": [
   2
  ],
  "hint": "One service is the portal for AWS's compliance documents.",
  "explanation": "AWS Artifact provides on-demand downloads of AWS security and compliance documents, such as SOC, ISO and PCI reports.",
  "optionNotes": [
   "Wrong: Config records resource configurations.",
   "Wrong: CloudTrail records API activity.",
   "Correct: Artifact holds AWS compliance reports.",
   "Wrong: Trusted Advisor gives best-practice checks."
  ],
  "visual": {
   "use": "governance-tools",
   "map": [
    "config",
    "cloudtrail",
    "artifact",
    null
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html"
  ]
 },
 {
  "id": "clf-q-2.2.1-02",
  "skill": "2.2.1",
  "type": "single",
  "question": "Which statement about AWS Artifact is true?",
  "options": [
   "It scans the customer's resources and automatically makes them compliant with standards.",
   "It certifies the customer's own applications for PCI DSS after a short online review.",
   "It records every API call in the account so auditors can review the activity.",
   "It provides AWS security and compliance documents and agreements at no charge."
  ],
  "answer": [
   3
  ],
  "hint": "Artifact is a document portal.",
  "explanation": "AWS Artifact gives on-demand access to AWS compliance reports and agreements, free of charge. It does not scan or certify customer resources.",
  "optionNotes": [
   "Wrong: Artifact does not change resources.",
   "Wrong: Artifact does not certify customer applications.",
   "Wrong: that is CloudTrail.",
   "Correct: this describes Artifact."
  ],
  "visual": {
   "use": "governance-tools",
   "map": [
    null,
    null,
    "cloudtrail",
    "artifact"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html"
  ]
 },
 {
  "id": "clf-q-2.2.1-03",
  "skill": "2.2.1",
  "type": "single",
  "question": "A company must review and accept an agreement with AWS for its accounts, and track its status. Which service supports this?",
  "options": [
   "AWS Organizations",
   "AWS Artifact",
   "AWS Support Center",
   "AWS Marketplace"
  ],
  "answer": [
   1
  ],
  "hint": "The same service that holds compliance reports also handles agreements.",
  "explanation": "With AWS Artifact you can review, accept and track agreements with AWS for one account or for the accounts in your organization.",
  "optionNotes": [
   "Wrong: Organizations manages accounts, not agreements with AWS.",
   "Correct: Artifact manages agreements.",
   "Wrong: Support Center is for support cases.",
   "Wrong: Marketplace is for third-party software."
  ],
  "visual": {
   "use": "governance-tools",
   "map": [
    null,
    "artifact",
    null,
    null
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html"
  ]
 },
 {
  "id": "clf-q-2.2.1-04",
  "skill": "2.2.1",
  "type": "single",
  "question": "A company downloads the AWS PCI DSS report from AWS Artifact. What is still the company's own job?",
  "options": [
   "Nothing, because the AWS report covers the company's whole environment and applications.",
   "Asking AWS to audit the company's applications as part of the same report.",
   "Showing that its own applications and configurations meet PCI DSS requirements.",
   "Republishing AWS's report with the company's name as its own certificate."
  ],
  "answer": [
   2
  ],
  "hint": "AWS's report covers AWS's part only.",
  "explanation": "AWS reports show the compliance of AWS infrastructure and services. Customers are responsible for documents that show the compliance of their own systems.",
  "optionNotes": [
   "Wrong: the report covers AWS, not the customer's applications.",
   "Wrong: AWS does not audit customer applications in its report.",
   "Correct: the customer must show its own compliance.",
   "Wrong: the report cannot be reused as the customer's certificate."
  ],
  "visual": {
   "use": "shared-responsibility",
   "map": [
    "aws",
    null,
    "customer",
    null
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html",
   "https://aws.amazon.com/compliance/shared-responsibility-model/"
  ]
 },
 {
  "id": "clf-q-2.2.2-01",
  "skill": "2.2.2",
  "type": "single",
  "question": "A healthcare company in the United States must check whether an AWS service is covered by a HIPAA program. Where should it look?",
  "options": [
   "AWS services in scope by compliance program",
   "AWS Pricing Calculator",
   "AWS Health Dashboard",
   "Service Quotas"
  ],
  "answer": [
   0
  ],
  "hint": "AWS publishes which services each program covers.",
  "explanation": "AWS keeps a list of services in scope for each compliance program, such as HIPAA, PCI DSS, SOC and FedRAMP.",
  "optionNotes": [
   "Correct: this list shows which services each program covers.",
   "Wrong: the calculator estimates cost.",
   "Wrong: the Health Dashboard shows service events.",
   "Wrong: Service Quotas shows limits."
  ],
  "visual": {
   "use": "governance-tools",
   "map": [
    null,
    null,
    null,
    null
   ]
  },
  "refs": [
   "https://aws.amazon.com/compliance/services-in-scope/",
   "https://docs.aws.amazon.com/lambda/latest/dg/security-compliance.html"
  ]
 },
 {
  "id": "clf-q-2.2.2-02",
  "skill": "2.2.2",
  "type": "single",
  "question": "A company in Germany must keep personal data inside the European Union. What helps it meet this rule on AWS?",
  "options": [
   "Store the data in an AWS Region in the EU, because the customer chooses the Region where its content is stored.",
   "Use any Region, because AWS automatically copies data back to the customer's home country each night.",
   "Use only edge locations in Germany, because they store all data for the services in the account.",
   "Ask AWS Support to keep the data in the EU, because Regions cannot be chosen by customers."
  ],
  "answer": [
   0
  ],
  "hint": "Who decides where the data lives?",
  "explanation": "Customers choose the AWS Regions where their content is stored, which helps them meet data residency requirements.",
  "optionNotes": [
   "Correct: the customer picks the Region.",
   "Wrong: AWS does not move content between Regions on its own.",
   "Wrong: edge locations cache content; they are not the main store.",
   "Wrong: customers choose Regions themselves."
  ],
  "visual": {
   "use": "governance-tools",
   "map": [
    null,
    null,
    null,
    null
   ]
  },
  "refs": [
   "https://aws.amazon.com/compliance/data-privacy-faq/"
  ]
 },
 {
  "id": "clf-q-2.2.2-03",
  "skill": "2.2.2",
  "type": "multi",
  "question": "Which TWO are compliance programs that third-party auditors assess AWS services against? (Select TWO.)",
  "options": [
   "SOC",
   "PCI DSS",
   "AWS Well-Architected Framework",
   "AWS Cloud Adoption Framework",
   "The 7 Rs of migration"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Two are audit programs; three are AWS guidance frameworks.",
  "explanation": "AWS services are assessed in compliance programs such as SOC, PCI, FedRAMP and HIPAA. Well-Architected, CAF and the 7 Rs are guidance, not compliance programs.",
  "optionNotes": [
   "Correct: SOC is an audit program.",
   "Correct: PCI DSS is for payment card data.",
   "Wrong: a design framework, not a compliance program.",
   "Wrong: an adoption framework.",
   "Wrong: migration strategies."
  ],
  "visual": {
   "use": "governance-tools",
   "map": [
    null,
    null,
    null,
    null,
    null
   ]
  },
  "refs": [
   "https://aws.amazon.com/compliance/programs/",
   "https://docs.aws.amazon.com/lambda/latest/dg/security-compliance.html"
  ]
 },
 {
  "id": "clf-q-2.2.2-04",
  "skill": "2.2.2",
  "type": "single",
  "question": "A payment company stores credit card data. Which compliance program applies to its industry?",
  "options": [
   "FedRAMP",
   "PCI DSS",
   "HIPAA",
   "ISO 9001"
  ],
  "answer": [
   1
  ],
  "hint": "Card data has its own standard.",
  "explanation": "PCI DSS is the standard for organizations that store, process or transmit payment card data. FedRAMP is for US government, HIPAA for US health data.",
  "optionNotes": [
   "Wrong: FedRAMP is for US government use.",
   "Correct: PCI DSS covers card data.",
   "Wrong: HIPAA covers US health information.",
   "Wrong: ISO 9001 is about quality management."
  ],
  "visual": {
   "use": "governance-tools",
   "map": [
    null,
    null,
    null,
    null
   ]
  },
  "refs": [
   "https://aws.amazon.com/compliance/programs/"
  ]
 },
 {
  "id": "clf-q-2.2.3-01",
  "skill": "2.2.3",
  "type": "single",
  "question": "Which service automatically discovers workloads such as EC2 instances and container images and scans them for software vulnerabilities?",
  "options": [
   "Amazon GuardDuty",
   "AWS Shield",
   "Amazon Inspector",
   "AWS Security Hub"
  ],
  "answer": [
   2
  ],
  "hint": "Vulnerability management.",
  "explanation": "Amazon Inspector is a vulnerability management service that discovers workloads and continually scans them for software vulnerabilities and unintended network exposure.",
  "optionNotes": [
   "Wrong: GuardDuty detects threats from activity.",
   "Wrong: Shield protects against DDoS.",
   "Correct: Inspector scans for vulnerabilities.",
   "Wrong: Security Hub collects findings."
  ],
  "visual": {
   "use": "security-services",
   "map": [
    "guardduty",
    "shield",
    "inspector",
    "securityhub"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html"
  ]
 },
 {
  "id": "clf-q-2.2.3-02",
  "skill": "2.2.3",
  "type": "single",
  "question": "Which service uses threat intelligence and machine learning on logs to detect compromised credentials and cryptomining in an account?",
  "options": [
   "Amazon GuardDuty",
   "Amazon Inspector",
   "AWS WAF",
   "AWS Security Hub"
  ],
  "answer": [
   0
  ],
  "hint": "Threat detection from activity.",
  "explanation": "Amazon GuardDuty continuously monitors data sources and logs, using threat intelligence and ML to detect issues such as compromised credentials and unauthorized cryptomining.",
  "optionNotes": [
   "Correct: GuardDuty detects threats.",
   "Wrong: Inspector scans for vulnerabilities.",
   "Wrong: WAF filters web requests.",
   "Wrong: Security Hub aggregates findings."
  ],
  "visual": {
   "use": "security-services",
   "map": [
    "guardduty",
    "inspector",
    "waf",
    "securityhub"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html"
  ]
 },
 {
  "id": "clf-q-2.2.3-03",
  "skill": "2.2.3",
  "type": "single",
  "question": "A security team wants one view of findings from Amazon GuardDuty, Amazon Inspector and Amazon Macie, checked against best-practice standards. Which service fits?",
  "options": [
   "AWS Shield",
   "AWS Security Hub",
   "AWS WAF",
   "Amazon Inspector"
  ],
  "answer": [
   1
  ],
  "hint": "One pane of glass for findings.",
  "explanation": "AWS Security Hub collects findings from services such as GuardDuty, Inspector and Macie and checks the environment against standards such as AWS Foundational Security Best Practices.",
  "optionNotes": [
   "Wrong: Shield protects against DDoS.",
   "Correct: Security Hub aggregates and scores findings.",
   "Wrong: WAF filters web requests.",
   "Wrong: Inspector is one source of findings."
  ],
  "visual": {
   "use": "security-services",
   "map": [
    "shield",
    "securityhub",
    "waf",
    "inspector"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html"
  ]
 },
 {
  "id": "clf-q-2.2.3-04",
  "skill": "2.2.3",
  "type": "single",
  "question": "A public website needs protection against distributed denial of service (DDoS) attacks. Which service provides this, with a basic level included at no additional cost?",
  "options": [
   "Amazon Inspector",
   "AWS Security Hub",
   "AWS Config",
   "AWS Shield"
  ],
  "answer": [
   3
  ],
  "hint": "DDoS protection has its own service.",
  "explanation": "AWS Shield protects internet-facing applications against DDoS attacks. Protections are provided at no additional cost, and Shield Advanced adds paid, managed protection.",
  "optionNotes": [
   "Wrong: Inspector scans for vulnerabilities.",
   "Wrong: Security Hub collects findings.",
   "Wrong: Config records configurations.",
   "Correct: Shield protects against DDoS."
  ],
  "visual": {
   "use": "security-services",
   "map": [
    "inspector",
    "securityhub",
    null,
    "shield"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/waf/latest/developerguide/shield-chapter.html"
  ]
 },
 {
  "id": "clf-q-2.2.4-01",
  "skill": "2.2.4",
  "type": "single",
  "question": "Which option protects data while it travels between users' browsers and a web application?",
  "options": [
   "Encryption at rest with an AWS KMS key on the database volumes",
   "Encryption in transit with TLS",
   "Default encryption of new objects in Amazon S3 with SSE-S3",
   "Encryption of the EBS volumes attached to the web servers"
  ],
  "answer": [
   1
  ],
  "hint": "The data is moving, not stored.",
  "explanation": "Encryption in transit, such as TLS (HTTPS), protects data moving over a network. The other options protect stored data.",
  "optionNotes": [
   "Wrong: that protects stored data.",
   "Correct: TLS protects data in transit.",
   "Wrong: that protects stored objects.",
   "Wrong: that protects stored data on volumes."
  ],
  "visual": {
   "use": "encryption-options",
   "map": [
    "rest",
    "transit",
    "rest",
    "rest"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  ]
 },
 {
  "id": "clf-q-2.2.4-02",
  "skill": "2.2.4",
  "type": "single",
  "question": "Which AWS service lets a company create and control the keys used to encrypt its data?",
  "options": [
   "AWS Certificate Manager (ACM)",
   "AWS Secrets Manager",
   "AWS Key Management Service (AWS KMS)",
   "Amazon Macie"
  ],
  "answer": [
   2
  ],
  "hint": "The service is named after keys.",
  "explanation": "AWS KMS is a managed service to create and control keys that encrypt and sign data. Its keys are protected by validated hardware security modules.",
  "optionNotes": [
   "Wrong: ACM manages SSL/TLS certificates.",
   "Wrong: Secrets Manager stores secrets such as passwords.",
   "Correct: KMS creates and controls encryption keys.",
   "Wrong: Macie finds sensitive data."
  ],
  "visual": {
   "use": "encryption-options",
   "map": [
    null,
    null,
    "rest",
    null
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/kms/latest/developerguide/overview.html"
  ]
 },
 {
  "id": "clf-q-2.2.4-03",
  "skill": "2.2.4",
  "type": "single",
  "question": "Which service creates, stores and renews SSL/TLS certificates that protect websites?",
  "options": [
   "AWS Key Management Service (AWS KMS)",
   "AWS CloudHSM",
   "AWS Identity and Access Management (IAM)",
   "AWS Certificate Manager (ACM)"
  ],
  "answer": [
   3
  ],
  "hint": "Certificates for HTTPS.",
  "explanation": "AWS Certificate Manager handles creating, storing and renewing public and private SSL/TLS certificates for AWS websites and applications.",
  "optionNotes": [
   "Wrong: KMS manages encryption keys.",
   "Wrong: CloudHSM provides dedicated hardware security modules.",
   "Wrong: IAM manages access.",
   "Correct: ACM manages certificates."
  ],
  "visual": {
   "use": "encryption-options",
   "map": [
    null,
    null,
    null,
    "transit"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  ]
 },
 {
  "id": "clf-q-2.2.4-04",
  "skill": "2.2.4",
  "type": "single",
  "question": "What is true about new objects uploaded to Amazon S3?",
  "options": [
   "They are stored unencrypted until the customer turns on encryption for the bucket.",
   "They are encrypted at rest by default with Amazon S3 managed keys (SSE-S3).",
   "Only objects larger than 5 GB are encrypted, to save processing time.",
   "Encryption at rest is charged as an extra fee for each object."
  ],
  "answer": [
   1
  ],
  "hint": "S3 changed its default in 2023.",
  "explanation": "All S3 buckets have encryption configured by default, and all new objects are automatically encrypted at rest with SSE-S3 at no additional cost. You can choose SSE-KMS or other options instead.",
  "optionNotes": [
   "Wrong: S3 encrypts new objects by default.",
   "Correct: this is the default behavior.",
   "Wrong: size does not matter.",
   "Wrong: default encryption has no extra cost."
  ],
  "visual": {
   "use": "encryption-options",
   "map": [
    null,
    "rest",
    null,
    null
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryption.html"
  ]
 },
 {
  "id": "clf-q-2.2.5-01",
  "skill": "2.2.5",
  "type": "single",
  "question": "A security team must find out which user deleted a resource and when it happened. Which service records this?",
  "options": [
   "Amazon CloudWatch",
   "AWS Config",
   "AWS CloudTrail",
   "AWS Artifact"
  ],
  "answer": [
   2
  ],
  "hint": "Who did what, and when.",
  "explanation": "AWS CloudTrail records actions taken by users, roles and AWS services as events, so you can audit who made which API call and when.",
  "optionNotes": [
   "Wrong: CloudWatch is for metrics, logs and alarms.",
   "Wrong: Config records configuration state and changes.",
   "Correct: CloudTrail records API activity.",
   "Wrong: Artifact provides AWS compliance reports."
  ],
  "visual": {
   "use": "governance-tools",
   "map": [
    "cloudwatch",
    "config",
    "cloudtrail",
    "artifact"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html"
  ]
 },
 {
  "id": "clf-q-2.2.5-02",
  "skill": "2.2.5",
  "type": "single",
  "question": "An auditor asks how a security group was configured last month and how it changed since. Which service shows this history?",
  "options": [
   "AWS Config",
   "Amazon CloudWatch",
   "AWS Artifact",
   "Amazon Inspector"
  ],
  "answer": [
   0
  ],
  "hint": "Configuration over time.",
  "explanation": "AWS Config gives a detailed view of resource configurations, how they relate and how they were configured in the past, so you can see changes over time.",
  "optionNotes": [
   "Correct: Config records configuration history.",
   "Wrong: CloudWatch monitors performance.",
   "Wrong: Artifact provides AWS reports.",
   "Wrong: Inspector scans for vulnerabilities."
  ],
  "visual": {
   "use": "governance-tools",
   "map": [
    "config",
    "cloudwatch",
    "artifact",
    null
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html"
  ]
 },
 {
  "id": "clf-q-2.2.5-03",
  "skill": "2.2.5",
  "type": "single",
  "question": "An operations team wants an alarm when the CPU use of an instance stays above 80%. Which service provides this?",
  "options": [
   "AWS CloudTrail",
   "AWS Config",
   "AWS Artifact",
   "Amazon CloudWatch"
  ],
  "answer": [
   3
  ],
  "hint": "Metrics and alarms.",
  "explanation": "Amazon CloudWatch collects metrics and logs and can raise alarms when a metric crosses a threshold.",
  "optionNotes": [
   "Wrong: CloudTrail records API activity.",
   "Wrong: Config records configurations.",
   "Wrong: Artifact provides compliance reports.",
   "Correct: CloudWatch monitors metrics and alarms."
  ],
  "visual": {
   "use": "governance-tools",
   "map": [
    "cloudtrail",
    "config",
    "artifact",
    "cloudwatch"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html"
  ]
 },
 {
  "id": "clf-q-2.2.5-04",
  "skill": "2.2.5",
  "type": "multi",
  "question": "Which TWO IAM features give reports that help a company remove unused credentials and permissions? (Select TWO.)",
  "options": [
   "The IAM credential report",
   "IAM last accessed information",
   "AWS Artifact compliance reports",
   "The AWS Pricing Calculator estimate",
   "Amazon Inspector vulnerability findings"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Access reports come from IAM itself.",
  "explanation": "The IAM credential report lists users and the status of their passwords, access keys and MFA devices. Last accessed information shows unused permissions so you can remove them.",
  "optionNotes": [
   "Correct: lists users and their credential status.",
   "Correct: shows which permissions are unused.",
   "Wrong: AWS's own reports, not access reports.",
   "Wrong: estimates cost.",
   "Wrong: software vulnerabilities, not access."
  ],
  "visual": {
   "use": "governance-tools",
   "map": [
    null,
    null,
    "artifact",
    null,
    null
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_getting-report.html",
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_last-accessed.html"
  ]
 },
 {
  "id": "clf-q-2.2.6-01",
  "skill": "2.2.6",
  "type": "single",
  "question": "A company assumes that every AWS service is in scope for HIPAA. What is correct?",
  "options": [
   "All services are in scope for every compliance program in every Region.",
   "A service becomes compliant as soon as the customer turns on AWS CloudTrail.",
   "Each service is in scope for different programs, so the company must check the services in scope list.",
   "Compliance depends only on the instance size that the customer chooses."
  ],
  "answer": [
   2
  ],
  "hint": "AWS lists which services each program covers.",
  "explanation": "Compliance programs cover different sets of AWS services. Customers check the services in scope by compliance program list before using a service for regulated data.",
  "optionNotes": [
   "Wrong: services differ by program.",
   "Wrong: logging does not make a service in scope.",
   "Correct: the scope list shows which services each program covers.",
   "Wrong: instance size is not a compliance factor."
  ],
  "visual": {
   "use": "governance-tools",
   "map": [
    null,
    "cloudtrail",
    null,
    null
   ]
  },
  "refs": [
   "https://aws.amazon.com/compliance/services-in-scope/"
  ]
 },
 {
  "id": "clf-q-2.2.6-02",
  "skill": "2.2.6",
  "type": "single",
  "question": "Where in a service's documentation can a customer find which compliance programs assess that service?",
  "options": [
   "In its Compliance validation page, which links to the services in scope list and AWS Artifact.",
   "In the service's pricing page, next to the price for each Region where it runs today.",
   "In the Service Quotas console, together with the default limits for the account.",
   "In the AWS Health Dashboard, as a scheduled event for the account each year."
  ],
  "answer": [
   0
  ],
  "hint": "Each service's security chapter has a compliance section.",
  "explanation": "Each service's security documentation has a compliance validation section that names the programs and points to the services in scope list and to AWS Artifact reports.",
  "optionNotes": [
   "Correct: the compliance validation page names the programs.",
   "Wrong: pricing pages show prices.",
   "Wrong: Service Quotas shows limits.",
   "Wrong: the Health Dashboard shows service events."
  ],
  "visual": {
   "use": "governance-tools",
   "map": [
    "artifact",
    null,
    null,
    null
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/lambda/latest/dg/security-compliance.html"
  ]
 },
 {
  "id": "clf-q-2.2.6-03",
  "skill": "2.2.6",
  "type": "single",
  "question": "AWS launches a new service. A company wants to use it for payment card data. What should the company do first?",
  "options": [
   "Use it right away, because new services are in scope for every program from launch.",
   "Turn on default encryption, because encryption alone makes a service PCI compliant.",
   "Confirm that the service is listed in scope for PCI DSS before storing card data in it.",
   "Ask the card issuer to approve the AWS service through AWS Support."
  ],
  "answer": [
   2
  ],
  "hint": "Scope is not automatic.",
  "explanation": "Each compliance program lists the services it covers. A service must be in scope for PCI DSS before it is used for card data.",
  "optionNotes": [
   "Wrong: new services are not automatically in scope.",
   "Wrong: encryption is one control, not compliance.",
   "Correct: check the scope list first.",
   "Wrong: card issuers do not approve AWS services."
  ],
  "visual": {
   "use": "governance-tools",
   "map": [
    null,
    null,
    null,
    null
   ]
  },
  "refs": [
   "https://aws.amazon.com/compliance/services-in-scope/"
  ]
 },
 {
  "id": "clf-q-2.2.6-04",
  "skill": "2.2.6",
  "type": "single",
  "question": "Which statement about compliance on AWS is true?",
  "options": [
   "If AWS is certified for a program, every customer workload on AWS is certified too.",
   "Using a service that is in scope for a program does not by itself make the customer's workload compliant.",
   "Compliance on AWS is AWS's job alone, under the shared responsibility model.",
   "Only AWS Regions in the United States are covered by AWS compliance programs."
  ],
  "answer": [
   1
  ],
  "hint": "Compliance is also shared.",
  "explanation": "AWS's certifications cover AWS's part. The customer must still configure and operate its workload to meet the program's requirements.",
  "optionNotes": [
   "Wrong: AWS's certification covers AWS, not each workload.",
   "Correct: in-scope services are needed, but the customer must still comply.",
   "Wrong: compliance is shared.",
   "Wrong: programs cover Regions worldwide."
  ],
  "visual": {
   "use": "shared-responsibility",
   "map": [
    "aws",
    "customer",
    "aws",
    null
   ]
  },
  "refs": [
   "https://aws.amazon.com/compliance/shared-responsibility-model/",
   "https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html"
  ]
 }
]);
