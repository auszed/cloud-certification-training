addQuestions([
 {
  "id": "clf-q-3.4.1-01",
  "skill": "3.4.1",
  "type": "single",
  "question": "A team wants a PostgreSQL database but does not want to handle backups, software patching or failure recovery. What should it use?",
  "options": [
   "PostgreSQL installed on an EC2 instance",
   "Amazon RDS for PostgreSQL",
   "PostgreSQL on a laptop in the office",
   "PostgreSQL on an EC2 instance store volume"
  ],
  "answer": [
   1
  ],
  "hint": "Which option moves database administration to AWS?",
  "explanation": "Amazon RDS manages backups, software patching, automatic failure detection and recovery. On EC2, the customer does those tasks.",
  "optionNotes": [
   "Wrong: on EC2 the team does these tasks itself.",
   "Correct: RDS manages backups, patching and recovery.",
   "Wrong: a laptop is not a reliable database host.",
   "Wrong: instance store data is lost when the instance stops."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html"
  ],
  "visual": {
   "use": "db-hosting",
   "map": [
    "ec2db",
    "managed",
    null,
    "ec2db"
   ]
  }
 },
 {
  "id": "clf-q-3.4.1-02",
  "skill": "3.4.1",
  "type": "single",
  "question": "When might a company choose to run a database on Amazon EC2 instead of a managed service?",
  "options": [
   "When it wants AWS to patch the database software",
   "When it needs full control of the OS and database settings",
   "When it wants automatic failure detection",
   "When it wants backups done for it"
  ],
  "answer": [
   1
  ],
  "hint": "What does EC2 give that a managed service does not?",
  "explanation": "Running a database on EC2 gives full control over the OS and database software, but the customer then manages patching, backups and high availability.",
  "optionNotes": [
   "Wrong: that is what a managed service does.",
   "Correct: full control is the reason to use EC2.",
   "Wrong: that is a managed service feature.",
   "Wrong: that is a managed service feature."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html"
  ],
  "visual": {
   "use": "db-hosting",
   "map": [
    "managed",
    "ec2db",
    "managed",
    "managed"
   ]
  }
 },
 {
  "id": "clf-q-3.4.1-03",
  "skill": "3.4.1",
  "type": "single",
  "question": "For Amazon RDS, which task stays with the customer?",
  "options": [
   "Patching the database software",
   "Taking automated backups",
   "Optimizing the application's queries",
   "Detecting hardware failures"
  ],
  "answer": [
   2
  ],
  "hint": "AWS runs the database; the customer runs the app.",
  "explanation": "With RDS, AWS manages patching, backups and failure detection. Application optimization, such as query tuning, stays with the customer.",
  "optionNotes": [
   "Wrong: AWS patches the database software.",
   "Wrong: RDS handles automated backups.",
   "Correct: query optimization stays with the customer.",
   "Wrong: RDS detects failures."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html"
  ],
  "visual": {
   "use": "db-hosting",
   "map": [
    "managed",
    "managed",
    "managed",
    "managed"
   ]
  }
 },
 {
  "id": "clf-q-3.4.1-04",
  "skill": "3.4.1",
  "type": "multi",
  "question": "Which TWO tasks does AWS take over when a database moves from EC2 to Amazon RDS? (Select TWO.)",
  "options": [
   "Database software patching",
   "Database backups",
   "Designing the table schema",
   "Writing the application's SQL queries",
   "Deciding who can read the data"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Routine administration moves; design and access stay.",
  "explanation": "RDS takes over routine tasks such as patching and backups. Schema design, queries and access decisions stay with the customer.",
  "optionNotes": [
   "Correct: AWS patches RDS databases.",
   "Correct: RDS manages backups.",
   "Wrong: schema design is the customer's.",
   "Wrong: queries are the customer's.",
   "Wrong: access is the customer's."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html"
  ],
  "visual": {
   "use": "db-hosting",
   "map": [
    "managed",
    "managed",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.4.2-01",
  "skill": "3.4.2",
  "type": "single",
  "question": "Which AWS service is a fully managed relational database engine compatible with MySQL and PostgreSQL, with storage that grows automatically?",
  "options": [
   "Amazon DynamoDB",
   "Amazon ElastiCache",
   "Amazon Aurora",
   "Amazon Neptune graph database"
  ],
  "answer": [
   2
  ],
  "hint": "Relational, MySQL- and PostgreSQL-compatible.",
  "explanation": "Amazon Aurora is a fully managed relational engine compatible with MySQL and PostgreSQL. Its storage grows automatically as needed.",
  "optionNotes": [
   "Wrong: DynamoDB is NoSQL.",
   "Wrong: ElastiCache is an in-memory cache.",
   "Correct: Aurora is MySQL- and PostgreSQL-compatible.",
   "Wrong: Neptune is a graph database."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"
  ],
  "visual": {
   "use": "db-types",
   "map": [
    "dynamodb",
    "elasticache",
    "aurora",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.4.2-02",
  "skill": "3.4.2",
  "type": "single",
  "question": "A company runs an application on Microsoft SQL Server and wants a managed relational service with the same engine. Which service fits?",
  "options": [
   "Amazon RDS",
   "Amazon DynamoDB",
   "Amazon S3 Glacier",
   "Amazon ElastiCache"
  ],
  "answer": [
   0
  ],
  "hint": "Which managed service supports familiar SQL engines?",
  "explanation": "Amazon RDS supports engines such as IBM Db2, MariaDB, Microsoft SQL Server, MySQL, Oracle and PostgreSQL.",
  "optionNotes": [
   "Correct: RDS supports SQL Server.",
   "Wrong: DynamoDB is NoSQL.",
   "Wrong: Glacier is archive storage.",
   "Wrong: ElastiCache is a cache."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html"
  ],
  "visual": {
   "use": "db-types",
   "map": [
    "rds",
    "dynamodb",
    null,
    "elasticache"
   ]
  }
 },
 {
  "id": "clf-q-3.4.2-03",
  "skill": "3.4.2",
  "type": "single",
  "question": "Which kind of data fits a relational database best?",
  "options": [
   "Data in tables with fixed columns and relationships, queried with SQL",
   "Video files stored as objects",
   "Temporary session data that must be read in microseconds",
   "Simple key lookups at massive scale without joins"
  ],
  "answer": [
   0
  ],
  "hint": "Tables, relationships and SQL.",
  "explanation": "Relational databases store data in tables with relationships and are queried with SQL, which suits orders, customers and invoices.",
  "optionNotes": [
   "Correct: this is relational data.",
   "Wrong: objects belong in object storage.",
   "Wrong: that is a cache use case.",
   "Wrong: that fits a NoSQL key-value store."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html"
  ],
  "visual": {
   "use": "db-types",
   "map": [
    "rds",
    null,
    "elasticache",
    "dynamodb"
   ]
  }
 },
 {
  "id": "clf-q-3.4.2-04",
  "skill": "3.4.2",
  "type": "multi",
  "question": "Which TWO are relational database services on AWS? (Select TWO.)",
  "options": [
   "Amazon RDS",
   "Amazon Aurora",
   "Amazon DynamoDB",
   "Amazon ElastiCache",
   "Amazon S3"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Which support SQL tables and relationships?",
  "explanation": "Amazon RDS and Amazon Aurora are relational. DynamoDB is NoSQL, ElastiCache is in-memory, and S3 is object storage.",
  "optionNotes": [
   "Correct: relational.",
   "Correct: relational.",
   "Wrong: NoSQL.",
   "Wrong: in-memory.",
   "Wrong: object storage."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html",
   "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"
  ],
  "visual": {
   "use": "db-types",
   "map": [
    "rds",
    "aurora",
    "dynamodb",
    "elasticache",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.4.3-01",
  "skill": "3.4.3",
  "type": "single",
  "question": "A gaming app needs a database with single-digit millisecond responses for millions of players, and no servers to manage. Which service fits?",
  "options": [
   "Amazon RDS for MySQL",
   "Amazon DynamoDB",
   "Amazon Aurora",
   "A database on Amazon EC2"
  ],
  "answer": [
   1
  ],
  "hint": "Serverless NoSQL at any scale.",
  "explanation": "Amazon DynamoDB is a serverless, fully managed NoSQL database with single-digit millisecond performance at any scale.",
  "optionNotes": [
   "Wrong: RDS is relational with instances to size.",
   "Correct: DynamoDB fits this need.",
   "Wrong: Aurora is relational.",
   "Wrong: EC2 means managing servers."
  ],
  "refs": [
   "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html"
  ],
  "visual": {
   "use": "db-types",
   "map": [
    "rds",
    "dynamodb",
    "aurora",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.4.3-02",
  "skill": "3.4.3",
  "type": "single",
  "question": "Which statement about Amazon DynamoDB is true?",
  "options": [
   "It is a relational database that requires SQL joins.",
   "It is a serverless NoSQL database.",
   "It only runs on EC2 instances you manage.",
   "It is an archive storage class for S3."
  ],
  "answer": [
   1
  ],
  "hint": "What type of database is it?",
  "explanation": "DynamoDB is a serverless, fully managed, distributed NoSQL database.",
  "optionNotes": [
   "Wrong: DynamoDB is NoSQL.",
   "Correct: this describes DynamoDB.",
   "Wrong: DynamoDB is serverless.",
   "Wrong: it is a database, not storage class."
  ],
  "refs": [
   "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html"
  ],
  "visual": {
   "use": "db-types",
   "map": [
    "rds",
    "dynamodb",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.4.3-03",
  "skill": "3.4.3",
  "type": "single",
  "question": "A shopping cart service stores items by user ID and needs to scale for big sale days without capacity planning. Which database fits best?",
  "options": [
   "Amazon DynamoDB",
   "Amazon RDS for Oracle",
   "Amazon Redshift",
   "AWS Schema Conversion Tool"
  ],
  "answer": [
   0
  ],
  "hint": "Key lookups at changing scale.",
  "explanation": "DynamoDB suits key-based access patterns such as carts and sessions, and scales to support tables of virtually any size.",
  "optionNotes": [
   "Correct: DynamoDB fits key lookups at scale.",
   "Wrong: a relational instance needs sizing.",
   "Wrong: Redshift is a data warehouse for analytics.",
   "Wrong: SCT converts schemas; it is not a database."
  ],
  "refs": [
   "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html"
  ],
  "visual": {
   "use": "db-types",
   "map": [
    "dynamodb",
    "rds",
    null,
    "dms"
   ]
  }
 },
 {
  "id": "clf-q-3.4.3-04",
  "skill": "3.4.3",
  "type": "multi",
  "question": "Which TWO are features of Amazon DynamoDB? (Select TWO.)",
  "options": [
   "Serverless, with no servers to manage",
   "Consistent single-digit millisecond performance",
   "Requires choosing an Oracle or SQL Server license",
   "Stores data only in memory and loses it on restart",
   "Runs only in one Availability Zone"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Think serverless and fast.",
  "explanation": "DynamoDB is serverless and gives consistent single-digit millisecond performance with high availability.",
  "optionNotes": [
   "Correct: DynamoDB is serverless.",
   "Correct: fast at any scale.",
   "Wrong: DynamoDB has no engine licenses.",
   "Wrong: DynamoDB stores data durably.",
   "Wrong: DynamoDB provides high availability."
  ],
  "refs": [
   "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html"
  ],
  "visual": {
   "use": "db-types",
   "map": [
    "dynamodb",
    "dynamodb",
    "rds",
    "elasticache",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.4.4-01",
  "skill": "3.4.4",
  "type": "single",
  "question": "An application reads the same product data again and again, which slows the database. Which service can cache the data in memory?",
  "options": [
   "Amazon ElastiCache",
   "Amazon S3 Glacier Deep Archive",
   "AWS Backup",
   "Amazon EBS snapshots"
  ],
  "answer": [
   0
  ],
  "hint": "In-memory caching.",
  "explanation": "Amazon ElastiCache is a distributed in-memory data store or cache that takes repeated reads off the database.",
  "optionNotes": [
   "Correct: ElastiCache caches data in memory.",
   "Wrong: Deep Archive is for rarely used archives.",
   "Wrong: AWS Backup manages backups.",
   "Wrong: snapshots are backups of volumes."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html"
  ],
  "visual": {
   "use": "db-types",
   "map": [
    "elasticache",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.4.4-02",
  "skill": "3.4.4",
  "type": "single",
  "question": "What is the main benefit of an in-memory cache in front of a database?",
  "options": [
   "Faster reads and less load on the database",
   "Permanent archiving of old data",
   "Encrypting data in transit",
   "Replacing the need for any database"
  ],
  "answer": [
   0
  ],
  "hint": "Memory is much faster than disk.",
  "explanation": "Serving repeated reads from memory is very fast and reduces load on the main database.",
  "optionNotes": [
   "Correct: the cache speeds reads and offloads the database.",
   "Wrong: archives belong in archive storage.",
   "Wrong: TLS encrypts data in transit.",
   "Wrong: the database is still the source of truth."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html"
  ],
  "visual": {
   "use": "db-types",
   "map": [
    "elasticache",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.4.4-03",
  "skill": "3.4.4",
  "type": "single",
  "question": "In which formats can Amazon ElastiCache run?",
  "options": [
   "As a serverless cache or as a node-based cluster",
   "Only on a customer's own servers",
   "Only as part of Amazon S3",
   "Only inside AWS Lambda functions"
  ],
  "answer": [
   0
  ],
  "hint": "Two ways to start.",
  "explanation": "ElastiCache can run as a serverless cache or as a node-based cluster.",
  "optionNotes": [
   "Correct: ElastiCache offers both formats.",
   "Wrong: ElastiCache is an AWS service.",
   "Wrong: it is not part of S3.",
   "Wrong: it is not inside Lambda."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html"
  ],
  "visual": {
   "use": "db-types",
   "map": [
    "elasticache",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.4.4-04",
  "skill": "3.4.4",
  "type": "single",
  "question": "Which database type should a team choose to store user session data that must be read in microseconds?",
  "options": [
   "An in-memory data store such as Amazon ElastiCache",
   "An archive storage class in Amazon S3 for rarely used data",
   "A data warehouse built for analytics queries",
   "Tape storage"
  ],
  "answer": [
   0
  ],
  "hint": "Speed of memory.",
  "explanation": "In-memory data stores such as ElastiCache serve data very quickly, which suits sessions and caching.",
  "optionNotes": [
   "Correct: in-memory stores are the fastest.",
   "Wrong: archives are slow to retrieve.",
   "Wrong: a warehouse is for analytics.",
   "Wrong: tape is for long-term archives."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html"
  ],
  "visual": {
   "use": "db-types",
   "map": [
    "elasticache",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.4.5-01",
  "skill": "3.4.5",
  "type": "single",
  "question": "A company wants to move an Oracle database to Amazon Aurora PostgreSQL. Which tool converts the database schema to the new engine?",
  "options": [
   "AWS Schema Conversion Tool (AWS SCT)",
   "Amazon ElastiCache",
   "AWS Artifact",
   "Amazon Route 53"
  ],
  "answer": [
   0
  ],
  "hint": "The tool's name says what it converts.",
  "explanation": "AWS SCT converts an existing database schema from one engine to another, such as Oracle to PostgreSQL.",
  "optionNotes": [
   "Correct: SCT converts schemas.",
   "Wrong: ElastiCache is a cache.",
   "Wrong: Artifact provides compliance reports.",
   "Wrong: Route 53 is DNS."
  ],
  "refs": [
   "https://docs.aws.amazon.com/SchemaConversionTool/latest/userguide/CHAP_Welcome.html"
  ],
  "visual": {
   "use": "db-types",
   "map": [
    "dms",
    "elasticache",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.4.5-02",
  "skill": "3.4.5",
  "type": "single",
  "question": "Which service moves data from a source database to a target database, as a one-time migration or with ongoing replication?",
  "options": [
   "AWS Database Migration Service (AWS DMS)",
   "AWS Backup with cross-Region copy jobs",
   "Amazon CloudFront",
   "AWS Config"
  ],
  "answer": [
   0
  ],
  "hint": "Migration of data.",
  "explanation": "AWS DMS migrates data between databases, either once or with ongoing replication to keep source and target in sync.",
  "optionNotes": [
   "Correct: DMS migrates and replicates data.",
   "Wrong: Backup protects data; it does not migrate engines.",
   "Wrong: CloudFront delivers content.",
   "Wrong: Config records configurations."
  ],
  "refs": [
   "https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html"
  ],
  "visual": {
   "use": "db-types",
   "map": [
    "dms",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.4.5-03",
  "skill": "3.4.5",
  "type": "single",
  "question": "For a migration between two different engines, how do AWS SCT and AWS DMS work together?",
  "options": [
   "SCT converts the schema, and DMS moves the data.",
   "DMS converts the schema, and SCT moves the data.",
   "Both tools only copy files to Amazon S3.",
   "Neither is needed for different engines."
  ],
  "answer": [
   0
  ],
  "hint": "One converts structure; the other moves rows.",
  "explanation": "AWS SCT converts the schema to the target engine, and AWS DMS migrates the data.",
  "optionNotes": [
   "Correct: SCT converts, DMS moves.",
   "Wrong: the roles are reversed.",
   "Wrong: they work with databases, not only files.",
   "Wrong: different engines need schema conversion."
  ],
  "refs": [
   "https://docs.aws.amazon.com/SchemaConversionTool/latest/userguide/CHAP_Welcome.html",
   "https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html"
  ],
  "visual": {
   "use": "db-types",
   "map": [
    "dms",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.4.5-04",
  "skill": "3.4.5",
  "type": "multi",
  "question": "Which TWO are AWS tools for database migration? (Select TWO.)",
  "options": [
   "AWS Database Migration Service (AWS DMS)",
   "AWS Schema Conversion Tool (AWS SCT)",
   "Amazon Inspector",
   "AWS WAF",
   "Amazon Lex"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Both names mention migration or conversion.",
  "explanation": "AWS DMS and AWS SCT are the database migration tools. Inspector scans for vulnerabilities, WAF filters web requests and Lex builds chatbots.",
  "optionNotes": [
   "Correct: migration tool.",
   "Correct: schema conversion tool.",
   "Wrong: vulnerability scanner.",
   "Wrong: web firewall.",
   "Wrong: chatbot service."
  ],
  "refs": [
   "https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html",
   "https://docs.aws.amazon.com/SchemaConversionTool/latest/userguide/CHAP_Welcome.html"
  ],
  "visual": {
   "use": "db-types",
   "map": [
    "dms",
    "dms",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.5.1-01",
  "skill": "3.5.1",
  "type": "single",
  "question": "What is a subnet in Amazon VPC?",
  "options": [
   "A range of IP addresses in a VPC that is in one Availability Zone",
   "A copy of a VPC that AWS keeps in another Region for disaster recovery",
   "A firewall that blocks all traffic coming into a Region",
   "A DNS name for a VPC"
  ],
  "answer": [
   0
  ],
  "hint": "A slice of the VPC's address range.",
  "explanation": "A subnet is a range of IP addresses in your VPC, and it must reside in a single Availability Zone.",
  "optionNotes": [
   "Correct: this defines a subnet.",
   "Wrong: subnets are inside one VPC.",
   "Wrong: that is not a subnet.",
   "Wrong: that is DNS."
  ],
  "refs": [
   "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html"
  ],
  "visual": {
   "use": "vpc-parts",
   "map": [
    "subnet",
    "vpc",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.5.1-02",
  "skill": "3.5.1",
  "type": "single",
  "question": "Which VPC component lets resources in a public subnet communicate with the internet?",
  "options": [
   "An internet gateway",
   "A NAT gateway in a private subnet only",
   "A network ACL",
   "An Amazon EBS volume"
  ],
  "answer": [
   0
  ],
  "hint": "The gateway named after the internet.",
  "explanation": "An internet gateway connects a VPC to the internet.",
  "optionNotes": [
   "Correct: the internet gateway connects to the internet.",
   "Wrong: a NAT gateway lets private instances go out, not receive connections.",
   "Wrong: a network ACL filters traffic.",
   "Wrong: EBS is storage."
  ],
  "refs": [
   "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html"
  ],
  "visual": {
   "use": "vpc-parts",
   "map": [
    "igw",
    "nat",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.5.1-03",
  "skill": "3.5.1",
  "type": "single",
  "question": "Instances in a private subnet must download updates from the internet, but nobody on the internet should be able to start a connection to them. What should be used?",
  "options": [
   "An internet gateway attached directly to each instance",
   "A NAT gateway",
   "A public IP address on each instance",
   "A second VPC in the same Region"
  ],
  "answer": [
   1
  ],
  "hint": "Outbound only.",
  "explanation": "A NAT gateway lets instances in a private subnet connect to services outside the VPC, while external services cannot start connections to them.",
  "optionNotes": [
   "Wrong: that would expose the instances.",
   "Correct: a NAT gateway allows outbound only.",
   "Wrong: public IPs make instances reachable.",
   "Wrong: a second VPC does not provide internet access."
  ],
  "refs": [
   "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html"
  ],
  "visual": {
   "use": "vpc-parts",
   "map": [
    "igw",
    "nat",
    null,
    "vpc"
   ]
  }
 },
 {
  "id": "clf-q-3.5.1-04",
  "skill": "3.5.1",
  "type": "multi",
  "question": "Which TWO are components of a VPC? (Select TWO.)",
  "options": [
   "Subnets",
   "Route tables",
   "Amazon S3 storage classes",
   "AWS Regions",
   "IAM user groups"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Networking parts inside the VPC.",
  "explanation": "Subnets and route tables are VPC components. S3 storage classes, Regions and IAM groups are not.",
  "optionNotes": [
   "Correct: a VPC component.",
   "Correct: a VPC component.",
   "Wrong: a storage feature.",
   "Wrong: Regions contain VPCs.",
   "Wrong: an IAM feature."
  ],
  "refs": [
   "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html"
  ],
  "visual": {
   "use": "vpc-parts",
   "map": [
    "subnet",
    "rt",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.5.2-01",
  "skill": "3.5.2",
  "type": "single",
  "question": "Which statement about security groups is true?",
  "options": [
   "They work at the subnet level and allow deny rules.",
   "They work at the instance level and are stateful.",
   "They must allow return traffic explicitly.",
   "They are evaluated in number order."
  ],
  "answer": [
   1
  ],
  "hint": "Instance level, stateful, allow only.",
  "explanation": "Security groups work at the instance level, have allow rules only, and automatically allow return traffic (stateful).",
  "optionNotes": [
   "Wrong: that describes network ACLs.",
   "Correct: this describes security groups.",
   "Wrong: return traffic is automatic.",
   "Wrong: all rules are evaluated."
  ],
  "refs": [
   "https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html"
  ],
  "visual": {
   "use": "network-security",
   "map": [
    "nacl",
    "sg",
    "nacl",
    "nacl"
   ]
  }
 },
 {
  "id": "clf-q-3.5.2-02",
  "skill": "3.5.2",
  "type": "single",
  "question": "A security team must block one specific IP address from reaching every instance in a subnet. Which feature can do this with a deny rule?",
  "options": [
   "A security group",
   "A network ACL",
   "An internet gateway",
   "A route table"
  ],
  "answer": [
   1
  ],
  "hint": "Which one supports deny rules?",
  "explanation": "Network ACLs work at the subnet level and support both allow and deny rules. Security groups have allow rules only.",
  "optionNotes": [
   "Wrong: security groups cannot deny.",
   "Correct: network ACLs support deny rules.",
   "Wrong: a gateway does not filter by rule.",
   "Wrong: route tables direct traffic; they do not block an IP."
  ],
  "refs": [
   "https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html"
  ],
  "visual": {
   "use": "network-security",
   "map": [
    "sg",
    "nacl",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.5.2-03",
  "skill": "3.5.2",
  "type": "single",
  "question": "Which service can find EC2 instances that are reachable from the internet in ways that were not intended?",
  "options": [
   "Amazon Inspector",
   "Amazon Route 53",
   "AWS Direct Connect",
   "Amazon ElastiCache"
  ],
  "answer": [
   0
  ],
  "hint": "It scans for vulnerabilities and network exposure.",
  "explanation": "Amazon Inspector scans workloads for software vulnerabilities and unintended network exposure.",
  "optionNotes": [
   "Correct: Inspector finds network exposure.",
   "Wrong: Route 53 is DNS.",
   "Wrong: Direct Connect is a private connection.",
   "Wrong: ElastiCache is a cache."
  ],
  "refs": [
   "https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html"
  ],
  "visual": {
   "use": "network-security",
   "map": [
    null,
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.5.2-04",
  "skill": "3.5.2",
  "type": "multi",
  "question": "Which TWO statements about network ACLs are true? (Select TWO.)",
  "options": [
   "They apply to all instances in the associated subnets",
   "They are stateless, so return traffic must be allowed",
   "They support allow rules only",
   "They are attached to each instance",
   "They replace the need for security groups"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Subnet level and stateless.",
  "explanation": "Network ACLs apply at the subnet level and are stateless. They support allow and deny rules, and AWS recommends security groups as the main control.",
  "optionNotes": [
   "Correct: subnet level.",
   "Correct: stateless.",
   "Wrong: they also support deny rules.",
   "Wrong: security groups attach to instances.",
   "Wrong: security groups are the primary control."
  ],
  "refs": [
   "https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html"
  ],
  "visual": {
   "use": "network-security",
   "map": [
    "nacl",
    "nacl",
    "sg",
    "sg",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.5.3-01",
  "skill": "3.5.3",
  "type": "single",
  "question": "Which AWS service registers domain names and routes users to websites with DNS?",
  "options": [
   "Amazon Route 53",
   "Amazon CloudFront",
   "AWS Direct Connect",
   "Amazon VPC"
  ],
  "answer": [
   0
  ],
  "hint": "The DNS service.",
  "explanation": "Amazon Route 53 is a DNS web service for domain registration, DNS routing and health checking.",
  "optionNotes": [
   "Correct: Route 53 is DNS.",
   "Wrong: CloudFront delivers content.",
   "Wrong: Direct Connect is a private line.",
   "Wrong: VPC is a virtual network."
  ],
  "refs": [
   "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/Welcome.html"
  ],
  "visual": {
   "use": "connectivity",
   "map": [
    "route53",
    null,
    "dx",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.5.3-02",
  "skill": "3.5.3",
  "type": "single",
  "question": "An application runs in two Regions. The company wants users sent to the Region that gives them the lowest latency. Which Route 53 routing policy fits?",
  "options": [
   "Simple routing",
   "Latency routing",
   "Weighted routing",
   "Multivalue answer routing"
  ],
  "answer": [
   1
  ],
  "hint": "The policy's name says it.",
  "explanation": "Latency routing sends users to the Region with the best latency when resources run in several Regions.",
  "optionNotes": [
   "Wrong: simple routing is for one resource.",
   "Correct: latency routing fits.",
   "Wrong: weighted splits traffic by proportions.",
   "Wrong: multivalue returns several healthy records."
  ],
  "refs": [
   "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
  ],
  "visual": {
   "use": "connectivity",
   "map": [
    null,
    "route53",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.5.3-03",
  "skill": "3.5.3",
  "type": "single",
  "question": "A company wants Route 53 to send traffic to a standby site automatically if the main site becomes unhealthy. Which routing policy fits?",
  "options": [
   "Failover routing",
   "Geolocation routing",
   "Simple routing",
   "Weighted routing"
  ],
  "answer": [
   0
  ],
  "hint": "Active-passive.",
  "explanation": "Failover routing configures active-passive failover using health checks.",
  "optionNotes": [
   "Correct: failover routing fits.",
   "Wrong: geolocation routes by user location.",
   "Wrong: simple routing has no failover.",
   "Wrong: weighted splits traffic by proportions."
  ],
  "refs": [
   "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
  ],
  "visual": {
   "use": "connectivity",
   "map": [
    "route53",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.5.3-04",
  "skill": "3.5.3",
  "type": "multi",
  "question": "Which TWO are main functions of Amazon Route 53? (Select TWO.)",
  "options": [
   "Domain registration",
   "Health checking",
   "Caching video at edge locations",
   "Encrypting S3 objects",
   "Running containers"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Route 53 has three main functions.",
  "explanation": "Route 53's three main functions are domain registration, DNS routing and health checking.",
  "optionNotes": [
   "Correct: a Route 53 function.",
   "Correct: a Route 53 function.",
   "Wrong: that is CloudFront.",
   "Wrong: that is S3 encryption.",
   "Wrong: that is ECS or EKS."
  ],
  "refs": [
   "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/Welcome.html"
  ],
  "visual": {
   "use": "connectivity",
   "map": [
    "route53",
    "route53",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.5.4-01",
  "skill": "3.5.4",
  "type": "single",
  "question": "A company needs a secure connection between its office network and a VPC within a day, over the existing internet link. Which option fits?",
  "options": [
   "AWS Direct Connect",
   "AWS Site-to-Site VPN",
   "Amazon Route 53",
   "An internet gateway alone"
  ],
  "answer": [
   1
  ],
  "hint": "Fast to set up, over the internet, encrypted.",
  "explanation": "AWS Site-to-Site VPN creates encrypted IPsec tunnels between your network and your VPC over the internet.",
  "optionNotes": [
   "Wrong: Direct Connect needs a physical connection.",
   "Correct: Site-to-Site VPN fits.",
   "Wrong: Route 53 is DNS.",
   "Wrong: an internet gateway alone is not a private encrypted link."
  ],
  "refs": [
   "https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html"
  ],
  "visual": {
   "use": "connectivity",
   "map": [
    "dx",
    "s2svpn",
    "route53",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.5.4-02",
  "skill": "3.5.4",
  "type": "single",
  "question": "A company needs a dedicated, private network connection to AWS with consistent performance that does not go through internet providers. Which service fits?",
  "options": [
   "AWS Site-to-Site VPN",
   "AWS Client VPN",
   "AWS Direct Connect",
   "Amazon CloudFront"
  ],
  "answer": [
   2
  ],
  "hint": "A dedicated line.",
  "explanation": "AWS Direct Connect links your network to a Direct Connect location over fiber, bypassing internet service providers in the network path.",
  "optionNotes": [
   "Wrong: VPN runs over the internet.",
   "Wrong: Client VPN is for individual users.",
   "Correct: Direct Connect is a dedicated private link.",
   "Wrong: CloudFront delivers content."
  ],
  "refs": [
   "https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html"
  ],
  "visual": {
   "use": "connectivity",
   "map": [
    "s2svpn",
    "clientvpn",
    "dx",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.5.4-03",
  "skill": "3.5.4",
  "type": "single",
  "question": "Employees working from home need secure access to private resources in a VPC from their laptops. Which service fits?",
  "options": [
   "AWS Client VPN",
   "AWS Direct Connect",
   "An internet gateway",
   "Amazon Route 53"
  ],
  "answer": [
   0
  ],
  "hint": "Individual users from anywhere.",
  "explanation": "AWS Client VPN is a managed client-based VPN that lets users securely access AWS and on-premises resources from any location.",
  "optionNotes": [
   "Correct: Client VPN fits individual users.",
   "Wrong: Direct Connect is for a network site.",
   "Wrong: an internet gateway exposes resources publicly.",
   "Wrong: Route 53 is DNS."
  ],
  "refs": [
   "https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/what-is.html"
  ],
  "visual": {
   "use": "connectivity",
   "map": [
    "clientvpn",
    "dx",
    null,
    "route53"
   ]
  }
 },
 {
  "id": "clf-q-3.5.4-04",
  "skill": "3.5.4",
  "type": "multi",
  "question": "Which TWO options connect an on-premises network to AWS? (Select TWO.)",
  "options": [
   "AWS Site-to-Site VPN",
   "AWS Direct Connect",
   "Amazon ElastiCache",
   "AWS Artifact",
   "Amazon DynamoDB"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Network connections.",
  "explanation": "Site-to-Site VPN and Direct Connect connect on-premises networks to AWS. The others are a cache, a report portal and a database.",
  "optionNotes": [
   "Correct: a network connection.",
   "Correct: a network connection.",
   "Wrong: a cache.",
   "Wrong: a report portal.",
   "Wrong: a database."
  ],
  "refs": [
   "https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html",
   "https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html"
  ],
  "visual": {
   "use": "connectivity",
   "map": [
    "s2svpn",
    "dx",
    null,
    null,
    null
   ]
  }
 }
]);
