addQuestions([
 {
  "id": "clf-q-3.6.1-01",
  "skill": "3.6.1",
  "type": "single",
  "question": "A company needs to store millions of photos and videos uploaded by users, with no limit on total size. Which storage fits best?",
  "options": [
   "Amazon S3 object storage",
   "An EBS volume on one instance",
   "Instance store on the web server",
   "An ElastiCache cluster"
  ],
  "answer": [
   0
  ],
  "hint": "Any amount of unstructured files.",
  "explanation": "Amazon S3 is object storage that can store any amount of data, which suits media, backups and data lakes.",
  "optionNotes": [
   "Correct: S3 fits large amounts of media.",
   "Wrong: an EBS volume has a set size and attaches to one instance.",
   "Wrong: instance store is temporary.",
   "Wrong: a cache is not permanent storage."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
  ],
  "visual": {
   "use": "storage-types",
   "map": [
    "s3",
    "ebs",
    "instancestore",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.1-02",
  "skill": "3.6.1",
  "type": "multi",
  "question": "Which TWO are common uses of Amazon S3? (Select TWO.)",
  "options": [
   "Hosting a data lake for analytics",
   "Storing backups and archives",
   "A boot volume for an EC2 instance",
   "Temporary scratch disk that is lost when an instance stops",
   "A shared POSIX file system mounted by Linux servers"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Object storage use cases.",
  "explanation": "S3 use cases include data lakes, websites, mobile apps, backup and restore, archives and analytics. Boot volumes use EBS; scratch disks use instance store; shared Linux file systems use EFS.",
  "optionNotes": [
   "Correct: a common S3 use.",
   "Correct: a common S3 use.",
   "Wrong: boot volumes use EBS.",
   "Wrong: that is instance store.",
   "Wrong: that is EFS."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
  ],
  "visual": {
   "use": "storage-types",
   "map": [
    "s3",
    "s3",
    "ebs",
    "instancestore",
    "efs"
   ]
  }
 },
 {
  "id": "clf-q-3.6.1-03",
  "skill": "3.6.1",
  "type": "single",
  "question": "How is data organized in Amazon S3?",
  "options": [
   "As objects stored in buckets",
   "As blocks on a volume attached to one instance",
   "As rows in relational tables",
   "As files on a Windows file server"
  ],
  "answer": [
   0
  ],
  "hint": "S3 is object storage.",
  "explanation": "Amazon S3 stores data as objects in buckets.",
  "optionNotes": [
   "Correct: S3 stores objects in buckets.",
   "Wrong: that is block storage such as EBS.",
   "Wrong: that is a relational database.",
   "Wrong: that is FSx for Windows File Server."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
  ],
  "visual": {
   "use": "storage-types",
   "map": [
    "s3",
    "ebs",
    null,
    "fsx"
   ]
  }
 },
 {
  "id": "clf-q-3.6.1-04",
  "skill": "3.6.1",
  "type": "single",
  "question": "Which storage type is best for static website files, such as images and HTML pages, that many users download?",
  "options": [
   "Object storage in Amazon S3",
   "Block storage on an instance store volume",
   "A memory cache on one server",
   "A tape library in the office"
  ],
  "answer": [
   0
  ],
  "hint": "Files served over the web.",
  "explanation": "Amazon S3 object storage suits website content and other files many users download. Websites are listed as an S3 use case.",
  "optionNotes": [
   "Correct: S3 suits website files.",
   "Wrong: instance store is temporary.",
   "Wrong: memory caches are not permanent stores.",
   "Wrong: tape is for archives."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
  ],
  "visual": {
   "use": "storage-types",
   "map": [
    "s3",
    "instancestore",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.2-01",
  "skill": "3.6.2",
  "type": "single",
  "question": "A company stores data whose access pattern is unknown and changes over time. It wants S3 to move objects to cheaper tiers automatically. Which storage class fits?",
  "options": [
   "S3 Standard",
   "S3 Intelligent-Tiering",
   "S3 One Zone-IA",
   "S3 Glacier Deep Archive"
  ],
  "answer": [
   1
  ],
  "hint": "Automatic tiering for unknown patterns.",
  "explanation": "S3 Intelligent-Tiering monitors access and moves objects to lower-cost tiers automatically, for a small monitoring fee, without performance impact.",
  "optionNotes": [
   "Wrong: Standard does not move objects.",
   "Correct: Intelligent-Tiering moves objects automatically.",
   "Wrong: One Zone-IA is for infrequent data you can re-create.",
   "Wrong: Deep Archive is for rarely accessed archives."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html"
  ],
  "visual": {
   "use": "s3-classes",
   "map": [
    "standard",
    "it",
    "onezone",
    "deep"
   ]
  }
 },
 {
  "id": "clf-q-3.6.2-02",
  "skill": "3.6.2",
  "type": "single",
  "question": "A company must keep tax records for ten years. They are almost never read, and waiting hours to get them back is fine. Which storage class costs the least?",
  "options": [
   "S3 Standard",
   "S3 Standard-IA",
   "S3 Glacier Instant Retrieval",
   "S3 Glacier Deep Archive"
  ],
  "answer": [
   3
  ],
  "hint": "Very rarely accessed archives.",
  "explanation": "S3 Glacier Deep Archive is for archiving data that rarely needs to be accessed. It is the lowest-cost class, and data is not available for real-time access.",
  "optionNotes": [
   "Wrong: Standard is for frequent access.",
   "Wrong: Standard-IA gives millisecond access at higher cost.",
   "Wrong: Instant Retrieval gives millisecond access at higher cost.",
   "Correct: Deep Archive fits rarely accessed archives."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html"
  ],
  "visual": {
   "use": "s3-classes",
   "map": [
    "standard",
    "ia",
    "glacierir",
    "deep"
   ]
  }
 },
 {
  "id": "clf-q-3.6.2-03",
  "skill": "3.6.2",
  "type": "single",
  "question": "A team keeps copies of thumbnails that it can re-create if needed. They are read rarely, and the team wants a lower price than S3 Standard-IA. Which class fits?",
  "options": [
   "S3 One Zone-IA",
   "S3 Standard",
   "S3 Intelligent-Tiering",
   "S3 Express One Zone"
  ],
  "answer": [
   0
  ],
  "hint": "Data that can be re-created, in one zone.",
  "explanation": "S3 One Zone-IA stores data in one Availability Zone, so it costs less than Standard-IA but is not resilient to the loss of that zone. Use it for data you can re-create.",
  "optionNotes": [
   "Correct: One Zone-IA fits re-creatable infrequent data.",
   "Wrong: Standard is for frequent access.",
   "Wrong: Intelligent-Tiering adds monitoring for unknown patterns.",
   "Wrong: Express One Zone is for latency-sensitive, frequent access."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html"
  ],
  "visual": {
   "use": "s3-classes",
   "map": [
    "onezone",
    "standard",
    "it",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.2-04",
  "skill": "3.6.2",
  "type": "single",
  "question": "Medical images are rarely viewed, but when a doctor opens one it must load in milliseconds. Which storage class fits best?",
  "options": [
   "S3 Glacier Flexible Retrieval",
   "S3 Glacier Deep Archive",
   "S3 Glacier Instant Retrieval",
   "S3 One Zone-IA with a restore step"
  ],
  "answer": [
   2
  ],
  "hint": "Rare access, but instant.",
  "explanation": "S3 Glacier Instant Retrieval is for long-term, rarely accessed data that needs millisecond retrieval.",
  "optionNotes": [
   "Wrong: Flexible Retrieval data is archived, not real-time.",
   "Wrong: Deep Archive is not real-time.",
   "Correct: Instant Retrieval gives millisecond access to rare data.",
   "Wrong: One Zone-IA does not need a restore, and it keeps data in only one zone."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html"
  ],
  "visual": {
   "use": "s3-classes",
   "map": [
    "glacierfr",
    "deep",
    "glacierir",
    "onezone"
   ]
  }
 },
 {
  "id": "clf-q-3.6.3-01",
  "skill": "3.6.3",
  "type": "single",
  "question": "An EC2 instance needs a persistent disk for its database that keeps data when the instance is stopped. Which storage fits?",
  "options": [
   "Amazon EBS volume",
   "Instance store volume",
   "Amazon S3 Glacier Deep Archive",
   "Amazon ElastiCache"
  ],
  "answer": [
   0
  ],
  "hint": "Persistent block storage for EC2.",
  "explanation": "Amazon EBS volumes attach to EC2 instances and work like a hard drive. Data persists independently of the instance's running state.",
  "optionNotes": [
   "Correct: EBS is persistent block storage.",
   "Wrong: instance store data is lost when the instance stops.",
   "Wrong: Deep Archive is for archives.",
   "Wrong: ElastiCache is an in-memory cache."
  ],
  "refs": [
   "https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html"
  ],
  "visual": {
   "use": "storage-types",
   "map": [
    "ebs",
    "instancestore",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.3-02",
  "skill": "3.6.3",
  "type": "single",
  "question": "What happens to data on an instance store volume when the EC2 instance is stopped?",
  "options": [
   "It is kept and moved to Amazon S3 automatically.",
   "It is lost.",
   "It is copied to an EBS snapshot by AWS.",
   "It stays on the volume until the instance starts again."
  ],
  "answer": [
   1
  ],
  "hint": "Instance store is temporary.",
  "explanation": "Data on instance store persists through a reboot, but not when the instance is stopped, hibernated or terminated.",
  "optionNotes": [
   "Wrong: AWS does not copy it.",
   "Correct: the data does not persist after a stop.",
   "Wrong: no snapshot is taken automatically.",
   "Wrong: it does not survive a stop."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-store-lifetime.html"
  ],
  "visual": {
   "use": "storage-types",
   "map": [
    null,
    "instancestore",
    "ebs",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.3-03",
  "skill": "3.6.3",
  "type": "single",
  "question": "Which is a good use for instance store?",
  "options": [
   "The only copy of customer orders",
   "Temporary buffers, caches and scratch data",
   "Long-term archives",
   "Backups of the database"
  ],
  "answer": [
   1
  ],
  "hint": "Data that changes often and can be lost.",
  "explanation": "Instance store is ideal for temporary information that changes often, such as buffers, caches and scratch data.",
  "optionNotes": [
   "Wrong: valuable data needs persistent storage.",
   "Correct: temporary data fits instance store.",
   "Wrong: archives belong in S3 Glacier classes.",
   "Wrong: backups need durable storage."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html"
  ],
  "visual": {
   "use": "storage-types",
   "map": [
    null,
    "instancestore",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.3-04",
  "skill": "3.6.3",
  "type": "single",
  "question": "How can a team back up an Amazon EBS volume and later create a new volume from that backup?",
  "options": [
   "With an EBS snapshot",
   "With an instance store copy",
   "With an S3 Lifecycle rule",
   "With an IAM policy"
  ],
  "answer": [
   0
  ],
  "hint": "Point-in-time backups of volumes.",
  "explanation": "EBS snapshots are point-in-time backups of EBS volumes. You can restore new volumes from them.",
  "optionNotes": [
   "Correct: snapshots back up volumes.",
   "Wrong: instance store is temporary.",
   "Wrong: lifecycle rules manage S3 objects.",
   "Wrong: IAM controls access."
  ],
  "refs": [
   "https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html"
  ],
  "visual": {
   "use": "data-protection",
   "map": [
    "snapshot",
    null,
    "lifecycle",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.4-01",
  "skill": "3.6.4",
  "type": "single",
  "question": "Many Linux EC2 instances must read and write the same files at the same time, with storage that grows automatically. Which service fits?",
  "options": [
   "Amazon EFS",
   "Amazon EBS",
   "Instance store",
   "Amazon S3 Glacier Flexible Retrieval"
  ],
  "answer": [
   0
  ],
  "hint": "A shared, elastic file system.",
  "explanation": "Amazon EFS is serverless, elastic file storage using NFS, shared across many compute instances, and it grows and shrinks automatically.",
  "optionNotes": [
   "Correct: EFS is a shared elastic file system.",
   "Wrong: an EBS volume usually attaches to one instance.",
   "Wrong: instance store is local and temporary.",
   "Wrong: Glacier is for archives."
  ],
  "refs": [
   "https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html"
  ],
  "visual": {
   "use": "storage-types",
   "map": [
    "efs",
    "ebs",
    "instancestore",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.4-02",
  "skill": "3.6.4",
  "type": "single",
  "question": "A company moves Windows applications that use SMB file shares and home directories to AWS. Which service fits?",
  "options": [
   "Amazon EFS",
   "Amazon FSx for Windows File Server",
   "Amazon S3",
   "AWS Storage Gateway Tape Gateway"
  ],
  "answer": [
   1
  ],
  "hint": "Native Windows file system.",
  "explanation": "Amazon FSx for Windows File Server provides fully managed Windows file servers with SMB support for workloads such as home directories.",
  "optionNotes": [
   "Wrong: EFS uses NFS for Linux workloads.",
   "Correct: FSx for Windows supports SMB.",
   "Wrong: S3 is object storage.",
   "Wrong: Tape Gateway is for backups to virtual tapes."
  ],
  "refs": [
   "https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html"
  ],
  "visual": {
   "use": "storage-types",
   "map": [
    "efs",
    "fsx",
    "s3",
    "sgw"
   ]
  }
 },
 {
  "id": "clf-q-3.6.4-03",
  "skill": "3.6.4",
  "type": "single",
  "question": "Which statement describes Amazon FSx?",
  "options": [
   "It provides fully managed file systems, such as Windows File Server.",
   "It is object storage that keeps data as objects in buckets.",
   "It is a temporary disk that is attached to the host computer.",
   "It is a DNS service that routes users to applications."
  ],
  "answer": [
   0
  ],
  "hint": "FSx is a family of managed file systems.",
  "explanation": "Amazon FSx provides fully managed file systems, for example FSx for Windows File Server with native Windows features and SMB.",
  "optionNotes": [
   "Correct: FSx provides managed file systems.",
   "Wrong: that is Amazon S3.",
   "Wrong: that is instance store.",
   "Wrong: that is Amazon Route 53."
  ],
  "refs": [
   "https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html"
  ],
  "visual": {
   "use": "storage-types",
   "map": [
    "fsx",
    "s3",
    "instancestore",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.4-04",
  "skill": "3.6.4",
  "type": "multi",
  "question": "Which TWO are file storage services on AWS? (Select TWO.)",
  "options": [
   "Amazon EFS",
   "Amazon FSx",
   "Amazon EBS",
   "Amazon DynamoDB",
   "Amazon ElastiCache"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Shared file systems.",
  "explanation": "Amazon EFS and Amazon FSx provide file systems. EBS is block storage, DynamoDB is a database and ElastiCache is a cache.",
  "optionNotes": [
   "Correct: file storage.",
   "Correct: file storage.",
   "Wrong: block storage.",
   "Wrong: a database.",
   "Wrong: a cache."
  ],
  "refs": [
   "https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html",
   "https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html"
  ],
  "visual": {
   "use": "storage-types",
   "map": [
    "efs",
    "fsx",
    "ebs",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.5-01",
  "skill": "3.6.5",
  "type": "single",
  "question": "On-premises applications need to keep using file shares, while the files are stored in Amazon S3 and recent files are cached locally. Which service fits?",
  "options": [
   "AWS Storage Gateway (S3 File Gateway)",
   "Amazon EFS mounted from the on-premises servers",
   "Amazon EBS",
   "AWS Direct Connect alone"
  ],
  "answer": [
   0
  ],
  "hint": "A local appliance with a cache, backed by AWS storage.",
  "explanation": "S3 File Gateway stores files in S3 through standard file protocols, and gives low-latency access through local caching.",
  "optionNotes": [
   "Correct: File Gateway caches locally and stores in S3.",
   "Wrong: EFS is used from AWS compute.",
   "Wrong: EBS attaches to EC2 instances.",
   "Wrong: Direct Connect is a network link, not storage."
  ],
  "refs": [
   "https://docs.aws.amazon.com/filegateway/latest/files3/what-is-file-s3.html",
   "https://docs.aws.amazon.com/storagegateway/latest/vgw/WhatIsStorageGateway.html"
  ],
  "visual": {
   "use": "storage-types",
   "map": [
    "sgw",
    "efs",
    "ebs",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.5-02",
  "skill": "3.6.5",
  "type": "single",
  "question": "Where can AWS Storage Gateway be deployed?",
  "options": [
   "On premises as a VM or hardware appliance, or in AWS as an EC2 instance",
   "Only inside AWS Lambda functions that run in the same Region",
   "Only in AWS edge locations close to the users",
   "Only on a user's laptop"
  ],
  "answer": [
   0
  ],
  "hint": "It connects on-premises environments to AWS storage.",
  "explanation": "Storage Gateway can run on premises as a VM appliance or hardware appliance, or in AWS as an EC2 instance.",
  "optionNotes": [
   "Correct: this matches the deployment options.",
   "Wrong: it does not run in Lambda.",
   "Wrong: it does not run in edge locations.",
   "Wrong: it is not a laptop app."
  ],
  "refs": [
   "https://docs.aws.amazon.com/storagegateway/latest/vgw/WhatIsStorageGateway.html"
  ],
  "visual": {
   "use": "storage-types",
   "map": [
    "sgw",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.5-03",
  "skill": "3.6.5",
  "type": "single",
  "question": "A company wants to replace physical backup tapes with virtual tapes stored in AWS, without changing its backup software. Which option fits?",
  "options": [
   "Tape Gateway",
   "S3 Intelligent-Tiering alone",
   "Amazon EFS",
   "Amazon ElastiCache"
  ],
  "answer": [
   0
  ],
  "hint": "Storage Gateway has a tape type.",
  "explanation": "AWS Storage Gateway offers file, volume and tape gateways. Tape Gateway presents virtual tapes to existing backup software.",
  "optionNotes": [
   "Correct: Tape Gateway replaces physical tapes.",
   "Wrong: a storage class does not act as a tape library.",
   "Wrong: EFS is a shared file system, not a tape library.",
   "Wrong: ElastiCache is a cache."
  ],
  "refs": [
   "https://docs.aws.amazon.com/storagegateway/latest/vgw/WhatIsStorageGateway.html"
  ],
  "visual": {
   "use": "storage-types",
   "map": [
    "sgw",
    "s3",
    "efs",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.5-04",
  "skill": "3.6.5",
  "type": "multi",
  "question": "Which TWO are types of AWS Storage Gateway? (Select TWO.)",
  "options": [
   "Volume Gateway",
   "Tape Gateway",
   "Internet gateway",
   "NAT gateway",
   "Transit gateway"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Storage, not networking.",
  "explanation": "Storage Gateway types are S3 File Gateway, FSx File Gateway, Volume Gateway and Tape Gateway. Internet, NAT and transit gateways are networking components.",
  "optionNotes": [
   "Correct: a Storage Gateway type.",
   "Correct: a Storage Gateway type.",
   "Wrong: a VPC networking component.",
   "Wrong: a VPC networking component.",
   "Wrong: a networking hub."
  ],
  "refs": [
   "https://docs.aws.amazon.com/storagegateway/latest/vgw/WhatIsStorageGateway.html"
  ],
  "visual": {
   "use": "storage-types",
   "map": [
    "sgw",
    "sgw",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.6-01",
  "skill": "3.6.6",
  "type": "single",
  "question": "Log files in S3 are read often for 30 days and then rarely. What helps lower storage cost automatically?",
  "options": [
   "An S3 Lifecycle rule that moves objects to S3 Standard-IA after 30 days",
   "An IAM policy that denies all reads of the logs after 30 days",
   "A security group rule that blocks access to the older log files",
   "Copying the logs to an instance store volume"
  ],
  "answer": [
   0
  ],
  "hint": "Transition actions.",
  "explanation": "S3 Lifecycle transition actions move objects to lower-cost storage classes at a set age, for example to Standard-IA after 30 days.",
  "optionNotes": [
   "Correct: lifecycle transitions lower cost.",
   "Wrong: denying reads does not lower storage cost.",
   "Wrong: security groups filter network traffic.",
   "Wrong: instance store is temporary."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html"
  ],
  "visual": {
   "use": "data-protection",
   "map": [
    "lifecycle",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.6-02",
  "skill": "3.6.6",
  "type": "single",
  "question": "A company must delete temporary upload files one week after they are created. What should it configure?",
  "options": [
   "An S3 Lifecycle expiration action",
   "An AWS Backup plan",
   "An Amazon EBS snapshot",
   "An AWS Storage Gateway"
  ],
  "answer": [
   0
  ],
  "hint": "Lifecycle can also delete.",
  "explanation": "S3 Lifecycle expiration actions delete objects on your behalf when they reach a set age.",
  "optionNotes": [
   "Correct: expiration deletes old objects.",
   "Wrong: a backup plan keeps copies.",
   "Wrong: snapshots back up volumes.",
   "Wrong: Storage Gateway connects on-premises apps."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html"
  ],
  "visual": {
   "use": "data-protection",
   "map": [
    "lifecycle",
    "backup",
    "snapshot",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.6-03",
  "skill": "3.6.6",
  "type": "multi",
  "question": "Which TWO actions can an S3 Lifecycle configuration perform? (Select TWO.)",
  "options": [
   "Transition objects to another storage class",
   "Expire (delete) objects",
   "Encrypt the EBS volumes of an instance",
   "Change the instance type of a server",
   "Rotate IAM access keys"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Transition and expiration.",
  "explanation": "S3 Lifecycle has transition actions, which move objects to another class, and expiration actions, which delete them.",
  "optionNotes": [
   "Correct: a transition action.",
   "Correct: an expiration action.",
   "Wrong: lifecycle works on S3 objects.",
   "Wrong: lifecycle does not change instances.",
   "Wrong: lifecycle does not manage keys."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html"
  ],
  "visual": {
   "use": "data-protection",
   "map": [
    "lifecycle",
    "lifecycle",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.6-04",
  "skill": "3.6.6",
  "type": "single",
  "question": "Which statement about S3 Lifecycle transitions is true?",
  "options": [
   "Transition requests have costs, so they should be planned.",
   "Transitions are only possible from Glacier to Standard.",
   "Lifecycle rules apply to EBS volumes.",
   "Transitions require stopping the bucket."
  ],
  "answer": [
   0
  ],
  "hint": "Lifecycle is not free of charge.",
  "explanation": "There are costs for lifecycle transition requests, so rules should fit the data's access pattern and size.",
  "optionNotes": [
   "Correct: transitions have request costs.",
   "Wrong: transitions move data to lower-cost classes.",
   "Wrong: lifecycle rules apply to S3 objects.",
   "Wrong: buckets do not stop."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html"
  ],
  "visual": {
   "use": "data-protection",
   "map": [
    "lifecycle",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.7-01",
  "skill": "3.6.7",
  "type": "single",
  "question": "A company wants one place to set backup schedules and retention for Amazon RDS, Amazon EBS, Amazon EFS and Amazon DynamoDB. Which service fits?",
  "options": [
   "AWS Backup",
   "S3 Lifecycle",
   "Amazon CloudWatch",
   "AWS Storage Gateway"
  ],
  "answer": [
   0
  ],
  "hint": "Central, automated data protection.",
  "explanation": "AWS Backup centralizes and automates data protection across AWS services with backup policies, and monitors activity in one place.",
  "optionNotes": [
   "Correct: AWS Backup centralizes backups.",
   "Wrong: lifecycle manages S3 object classes.",
   "Wrong: CloudWatch monitors metrics.",
   "Wrong: Storage Gateway connects on-premises apps."
  ],
  "refs": [
   "https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html"
  ],
  "visual": {
   "use": "data-protection",
   "map": [
    "backup",
    "lifecycle",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.7-02",
  "skill": "3.6.7",
  "type": "single",
  "question": "Which statement about AWS Backup is true?",
  "options": [
   "It can protect data in AWS services and on premises.",
   "It only backs up Amazon S3 buckets.",
   "It automatically governs backups taken outside AWS Backup.",
   "It replaces the need for IAM permissions."
  ],
  "answer": [
   0
  ],
  "hint": "What is in scope?",
  "explanation": "AWS Backup centralizes protection across AWS services, in the cloud and on premises. It does not govern backups made outside AWS Backup.",
  "optionNotes": [
   "Correct: AWS Backup covers AWS services and on premises.",
   "Wrong: it supports many services.",
   "Wrong: it does not govern backups taken outside it.",
   "Wrong: IAM is still needed."
  ],
  "refs": [
   "https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html"
  ],
  "visual": {
   "use": "data-protection",
   "map": [
    "backup",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.7-03",
  "skill": "3.6.7",
  "type": "single",
  "question": "An auditor asks a company to show that all critical databases are backed up daily and kept for 35 days. What helps most?",
  "options": [
   "A backup plan in AWS Backup with a daily schedule and 35-day retention",
   "An S3 Lifecycle rule that moves the website bucket's objects to Standard-IA",
   "A larger instance type for each of the critical databases",
   "An Amazon Route 53 health check"
  ],
  "answer": [
   0
  ],
  "hint": "Backup policies in one place.",
  "explanation": "AWS Backup lets you configure backup policies, such as schedule and retention, and monitor backup activity in one place.",
  "optionNotes": [
   "Correct: a backup plan sets schedule and retention.",
   "Wrong: lifecycle rules do not back up databases.",
   "Wrong: size does not create backups.",
   "Wrong: health checks do not back up data."
  ],
  "refs": [
   "https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html"
  ],
  "visual": {
   "use": "data-protection",
   "map": [
    "backup",
    "lifecycle",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.6.7-04",
  "skill": "3.6.7",
  "type": "multi",
  "question": "Which TWO are benefits of AWS Backup? (Select TWO.)",
  "options": [
   "Central backup policies across many services",
   "Automated backup schedules",
   "Lower EC2 prices",
   "Faster network connections",
   "Automatic rightsizing of instances"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Centralize and automate.",
  "explanation": "AWS Backup centralizes and automates data protection. It does not change prices, network speed or instance sizes.",
  "optionNotes": [
   "Correct: central policies.",
   "Correct: automation.",
   "Wrong: prices do not change.",
   "Wrong: networking is unrelated.",
   "Wrong: that is Compute Optimizer."
  ],
  "refs": [
   "https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html"
  ],
  "visual": {
   "use": "data-protection",
   "map": [
    "backup",
    "backup",
    null,
    null,
    null
   ]
  }
 }
]);
