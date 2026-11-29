addQuestions([
 {
  "id": "q-1.1.1-01", "skill": "1.1.1", "type": "single",
  "question": "A retail company stores 3 years of order history in an Amazon DynamoDB table that serves its production checkout application. An ML engineer needs a full copy of the table in Amazon S3 every week to train a demand model. The extraction must not consume the table's read capacity or affect checkout latency. Which solution meets these requirements with the LEAST operational overhead?",
  "options": [
   "Write an AWS Lambda function that runs a parallel Scan of the table each week and writes the items to Amazon S3.",
   "Enable point-in-time recovery (PITR) on the table and schedule a weekly DynamoDB export to Amazon S3.",
   "Enable DynamoDB Streams and use an AWS Lambda function to write each change record to Amazon S3.",
   "Create an AWS Glue crawler on the table and query the table directly from Amazon Athena each week."
  ],
  "answer": [1],
  "hint": "One DynamoDB feature copies a table to S3 without reading through the table's capacity.",
  "explanation": "DynamoDB export to S3 needs point-in-time recovery on the table. Exports do not consume read capacity units and do not affect table performance, so the weekly copy has no effect on checkout traffic.",
  "optionNotes": [
   "Wrong: a Scan reads every item through the table's read capacity and can throttle the application.",
   "Correct: managed export, no read capacity used, no code to maintain.",
   "Wrong: streams capture only changes from now on, so they do not give a full copy of 3 years of history.",
   "Wrong: querying the live table still reads through its capacity, and a crawler alone does not copy data to S3."
  ],
  "visual": {"kind": "flow", "title": "Copy a DynamoDB table to S3 for training", "nodes": [{"id": "ddb", "label": "DynamoDB table", "sub": "PITR enabled"}, {"id": "export", "label": "Export to S3", "sub": "no read capacity used"}, {"id": "s3", "label": "S3", "sub": "DynamoDB JSON or Ion"}, {"id": "train", "label": "Training data"}], "focus": "export", "map": [null, "export", null, null]},
  "library": ["dynamodb"],
  "refs": ["https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/S3DataExport.HowItWorks.html"]
 },
 {
  "id": "q-1.1.1-02", "skill": "1.1.1", "type": "single",
  "question": "A company keeps 5 years of customer transactions in an Amazon RDS for PostgreSQL database. Each month, the ML team needs the full tables in Amazon S3 in a columnar format for training. The database serves a busy web application, and the extraction must not slow it down. Which solution meets these requirements?",
  "options": [
   "Run pg_dump from an Amazon EC2 instance each month and upload the dump files to Amazon S3.",
   "Run an AWS Glue job with a JDBC connection that reads all tables at the start of each month.",
   "Export the latest automated DB snapshot to Amazon S3 each month.",
   "Query the tables from a SageMaker AI notebook and write the results to Amazon S3 as CSV files."
  ],
  "answer": [2],
  "hint": "Look for a method that reads a copy of the database rather than the running instance.",
  "explanation": "RDS snapshot export writes the data from a snapshot to S3 as compressed Apache Parquet. It runs in the background on the snapshot, so it does not affect the performance of the running database.",
  "optionNotes": [
   "Wrong: pg_dump reads from the live database and produces SQL text, not a columnar format.",
   "Wrong: a JDBC job reads every row from the live database, which adds load during the run.",
   "Correct: snapshot export produces Parquet in S3 without touching the running instance.",
   "Wrong: notebook queries load the live database, and CSV is a row format."
  ],
  "visual": {"kind": "flow", "title": "Extract RDS data without loading the database", "nodes": [{"id": "rds", "label": "RDS for PostgreSQL"}, {"id": "snap", "label": "Automated snapshot"}, {"id": "export", "label": "Snapshot export", "sub": "Parquet in S3"}, {"id": "s3", "label": "Training data in S3"}], "focus": "export", "map": [null, null, "export", null]},
  "library": ["rds", "columnar-formats"],
  "refs": ["https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ExportSnapshot.html"]
 },
 {
  "id": "q-1.1.1-03", "skill": "1.1.1", "type": "single",
  "question": "A research team stores 2 TB of medical images in an Amazon EFS file system that its SageMaker AI notebooks already use. The team wants SageMaker AI training jobs to read the same images without first copying them to Amazon S3. Which configuration meets this requirement?",
  "options": [
   "Set the training job's S3 input channel to the EFS mount path and use File mode.",
   "Use an EFS file system data source for the training channel, and run the training job in the VPC with a security group that allows NFS traffic to the file system.",
   "Attach the EFS file system to the training instance's Amazon EBS volume by using the VolumeSizeInGB parameter.",
   "Mount the file system from inside the training script with the AWS SDK for Python (Boto3) by passing the file system ID and the mount target IP address as hyperparameters."
  ],
  "answer": [1],
  "hint": "A file system data source needs network access from the training instances.",
  "explanation": "SageMaker AI training jobs can read data directly from Amazon EFS through a file system data source. The job must run in the VPC, with subnets and a security group that can reach the file system's mount targets over NFS.",
  "optionNotes": [
   "Wrong: S3 channels read S3 locations, not file system paths.",
   "Correct: an EFS data source plus VPC networking lets the job read the images in place.",
   "Wrong: VolumeSizeInGB sizes the instance's storage volume; it does not attach a file system.",
   "Wrong: the SDK does not mount file systems; the training job configuration does that."
  ],
  "visual": {"use": "training-data-sources", "map": ["s3file", "efs", null, null]},
  "library": ["training-input-modes"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/train-vpc.html"]
 },
 {
  "id": "q-1.1.1-04", "skill": "1.1.1", "type": "single",
  "question": "An ML engineer runs distributed training on 8 GPU instances several times a day. Each run reads the same 30 TB image dataset from Amazon S3 in File mode, and the GPUs wait on I/O for most of each epoch. The engineer needs the highest throughput and lowest latency to the data without changing where the source data is stored. Which solution meets these requirements?",
  "options": [
   "Switch the training channel to Pipe mode.",
   "Copy the dataset to an Amazon EFS file system that uses Max I/O performance mode.",
   "Create an Amazon FSx for Lustre file system with a data repository association to the S3 prefix, and use it as the training data source from a subnet in the file system's Availability Zone.",
   "Enable S3 Transfer Acceleration on the bucket that holds the dataset, and raise the training instance's VolumeSizeInGB so that each epoch caches the full dataset on local disk before reading."
  ],
  "answer": [2],
  "hint": "Which storage option is built for high-throughput, low-latency access from many training instances?",
  "explanation": "FSx for Lustre linked to an S3 bucket through a data repository association serves the bucket's objects as files with very high throughput and low latency. The S3 bucket remains the source of truth. The training job must run in a subnet in the file system's Availability Zone.",
  "optionNotes": [
   "Wrong: Pipe mode streams sequentially and is largely replaced by FastFile; it does not give the throughput of a parallel file system.",
   "Wrong: Max I/O has higher per-operation latency, and copying the data changes where it is stored.",
   "Correct: FSx for Lustre gives the highest throughput and lowest latency while S3 stays the source.",
   "Wrong: Transfer Acceleration speeds up long-distance transfers over the internet, and a bigger local volume still means downloading 30 TB for every run."
  ],
  "visual": {"use": "training-data-sources", "map": ["pipe", "efs", "fsx", null]},
  "library": ["fsx-lustre", "distributed-training"],
  "refs": ["https://docs.aws.amazon.com/fsx/latest/LustreGuide/create-dra-linked-data-repo.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html"]
 },
 {
  "id": "q-1.1.1-05", "skill": "1.1.1", "type": "single",
  "question": "A SageMaker AI training job reads a 4 TB dataset of individual image files from Amazon S3. With the default input mode, the job waits about 40 minutes before training starts. The training script opens files by path and reads them in random order. Which change reduces the start-up delay with the LEAST change to the script?",
  "options": [
   "Use FastFile input mode for the training channel.",
   "Use Pipe input mode and convert the dataset to RecordIO.",
   "Increase the training instance's VolumeSizeInGB.",
   "Compress the images into a single large archive file."
  ],
  "answer": [0],
  "hint": "Which mode keeps a normal file system view while streaming files on demand?",
  "explanation": "File mode downloads the whole dataset before training starts. FastFile mode lists the files at start and streams them on demand behind a POSIX file system view, so training starts almost immediately and the script can keep opening files by path, including random access.",
  "optionNotes": [
   "Correct: no full download, and file paths keep working.",
   "Wrong: Pipe mode is sequential streaming, so the script would have to change to read a stream.",
   "Wrong: a larger volume still waits for the full download.",
   "Wrong: one archive still has to be downloaded completely and then extracted."
  ],
  "visual": {"use": "training-data-sources", "map": ["fastfile", "pipe", "s3file", "s3file"]},
  "library": ["training-input-modes"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html"]
 },
 {
  "id": "q-1.1.1-06", "skill": "1.1.1", "type": "single",
  "question": "A data warehouse in Amazon Redshift holds 2 years of sales data. An ML engineer needs to extract a filtered subset to Amazon S3 in Apache Parquet format so that a SageMaker AI training job can use it. Which approach meets this requirement with the LEAST effort?",
  "options": [
   "Run the Redshift COPY command with the FORMAT AS PARQUET option.",
   "Run the Redshift UNLOAD command with a SELECT query and the FORMAT AS PARQUET option.",
   "Take a manual cluster snapshot and point the training job at the snapshot.",
   "Query the data in Amazon Redshift from a notebook and convert it to Parquet with pandas."
  ],
  "answer": [1],
  "hint": "One Redshift command loads data into the warehouse and another writes query results out.",
  "explanation": "UNLOAD writes the results of a SELECT query to Amazon S3, and it can write Parquet directly. The filtered subset lands in S3 ready for training, with no extra conversion step.",
  "optionNotes": [
   "Wrong: COPY loads data from S3 into Redshift, the opposite direction.",
   "Correct: UNLOAD writes a query's results to S3 as Parquet.",
   "Wrong: snapshots are backups for restoring clusters; training jobs cannot read them.",
   "Wrong: this works but moves the data through a notebook, which is more effort and does not scale as well."
  ],
  "visual": {"kind": "flow", "title": "Redshift to training data", "nodes": [{"id": "rs", "label": "Amazon Redshift"}, {"id": "unload", "label": "UNLOAD query", "sub": "FORMAT AS PARQUET"}, {"id": "s3", "label": "S3 Parquet files"}, {"id": "train", "label": "Training job"}], "focus": "unload", "map": [null, "unload", null, null]},
  "library": ["columnar-formats"],
  "refs": ["https://docs.aws.amazon.com/redshift/latest/dg/r_UNLOAD.html"]
 },
 {
  "id": "q-1.1.1-07", "skill": "1.1.1", "type": "single",
  "question": "A data scientist prepared 300 GB of training data on an Amazon EBS volume attached to an Amazon EC2 instance. The data scientist now wants to train on it with a SageMaker AI training job. What should the data scientist do?",
  "options": [
   "Pass the EBS volume ID as the training job's input data source.",
   "Create an EBS snapshot and specify the snapshot ID in the training channel.",
   "Copy the data to an Amazon S3 bucket and use the S3 location as the training channel.",
   "Detach the volume and attach it to the training instance with the VolumeKmsKeyId parameter."
  ],
  "answer": [2],
  "hint": "Check which data sources a training channel accepts.",
  "explanation": "Training jobs read input data from Amazon S3, Amazon EFS, or Amazon FSx for Lustre. EBS volumes and snapshots are not training data sources. Copying the data to S3 is the simplest path; the instance's own storage volume is managed by SageMaker AI.",
  "optionNotes": [
   "Wrong: training channels do not accept EBS volumes.",
   "Wrong: training channels do not accept EBS snapshots.",
   "Correct: S3 is the standard training data source.",
   "Wrong: VolumeKmsKeyId sets the key that encrypts the training volume; it does not attach volumes."
  ],
  "visual": {"use": "training-data-sources", "map": [null, null, "s3file", null]},
  "library": ["training-input-modes"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html"]
 },
 {
  "id": "q-1.1.1-08", "skill": "1.1.1", "type": "single",
  "question": "A company stores clickstream events in Amazon S3 as millions of CSV files that are cataloged in the AWS Glue Data Catalog. Data scientists want to select one year of events for a few product categories and save the result as a new training dataset in Parquet, without managing any servers. Which solution meets these requirements?",
  "options": [
   "Run an Amazon Athena CREATE TABLE AS SELECT (CTAS) query that filters the events and writes Parquet output to Amazon S3.",
   "Launch an Amazon EMR cluster and run a Spark job that filters the events.",
   "Download the files to a SageMaker AI notebook and filter them with pandas.",
   "Use S3 Select on each CSV object to filter the rows by category and date, then concatenate the filtered results into Parquet with a script on an EC2 instance."
  ],
  "answer": [0],
  "hint": "One serverless SQL service can write query results in a new format.",
  "explanation": "Athena runs serverless SQL over data in S3 using the Glue Data Catalog. A CTAS query writes the filtered result to S3 in a new format, such as Parquet, and can also partition it.",
  "optionNotes": [
   "Correct: serverless SQL with Parquet output in one query.",
   "Wrong: EMR works but means running and managing a cluster.",
   "Wrong: millions of files do not fit a single notebook well, and this is manual work.",
   "Wrong: S3 Select works on one object at a time, so this needs custom code across millions of files."
  ],
  "visual": {"use": "data-formats", "map": ["parquet", null, null, null]},
  "library": ["athena", "columnar-formats"],
  "refs": ["https://docs.aws.amazon.com/athena/latest/ug/ctas.html"]
 },
 {
  "id": "q-1.1.1-09", "skill": "1.1.1", "type": "single",
  "question": "An AWS Glue ETL job must join customer records from an Amazon RDS for MySQL database in a private subnet with clickstream data in Amazon S3. The job fails to connect to the database. Which configuration allows the job to read both sources while keeping the database private?",
  "options": [
   "Make the RDS instance publicly accessible and allow the Glue service IP range in its security group.",
   "Create a Glue JDBC connection in the database's VPC with a security group that has a self-referencing inbound rule for all TCP ports, and add an S3 VPC endpoint.",
   "Give the Glue job role the rds:Connect permission and the AmazonS3ReadOnlyAccess policy.",
   "Run a Glue crawler on the database first so that the job reads the cached copies of the tables from the AWS Glue Data Catalog instead of opening a connection to the database."
  ],
  "answer": [1],
  "hint": "Think about how a Glue job gets a network path into a VPC.",
  "explanation": "To read a JDBC database in a VPC, Glue needs a connection with the VPC's subnets and a security group that has a self-referencing inbound rule for all TCP ports. Because the job then runs inside the VPC, it also needs an S3 VPC endpoint to reach the clickstream data.",
  "optionNotes": [
   "Wrong: this exposes the database to the internet, which breaks the requirement to keep it private.",
   "Correct: the connection places the job in the VPC, and the S3 endpoint keeps S3 reachable.",
   "Wrong: IAM permissions do not create a network path into a private subnet.",
   "Wrong: a crawler stores table definitions, not data, and also needs the same network access."
  ],
  "visual": {"kind": "flow", "title": "Glue job reading a private database and S3", "nodes": [{"id": "rds", "label": "RDS in private subnet"}, {"id": "conn", "label": "Glue JDBC connection", "sub": "VPC subnets, self-referencing SG"}, {"id": "job", "label": "Glue Spark job"}, {"id": "vpce", "label": "S3 VPC endpoint"}, {"id": "s3", "label": "Clickstream in S3"}], "focus": "conn", "map": [null, "conn", null, null]},
  "library": ["glue-etl", "rds"],
  "refs": ["https://docs.aws.amazon.com/glue/latest/dg/setup-vpc-for-glue-access.html"]
 },
 {
  "id": "q-1.1.1-10", "skill": "1.1.1", "type": "multi",
  "question": "An ML engineer is configuring the input channels of a SageMaker AI training job. Which data sources can the training job read directly? (Select THREE.)",
  "options": [
   "Amazon S3",
   "Amazon EFS",
   "Amazon FSx for Lustre",
   "Amazon RDS",
   "Amazon DynamoDB",
   "An Amazon EBS snapshot"
  ],
  "answer": [0, 1, 2],
  "hint": "Training jobs read from object storage or from mounted file systems.",
  "explanation": "Training jobs support Amazon S3 (in File, FastFile, or Pipe mode), Amazon EFS, and Amazon FSx for Lustre as data sources. Databases and EBS snapshots must first be exported to one of these.",
  "optionNotes": [
   "Correct: the default training data source.",
   "Correct: supported as a file system data source when the job runs in the VPC.",
   "Correct: supported as a file system data source for high-throughput training.",
   "Wrong: export the data first, for example with a snapshot export to S3.",
   "Wrong: export the table to S3 first.",
   "Wrong: snapshots are not a training data source."
  ],
  "visual": {"use": "training-data-sources", "map": ["s3file", "efs", "fsx", null, null, null]},
  "library": ["training-input-modes", "fsx-lustre"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html"]
 },
 {
  "id": "q-1.1.1-11", "skill": "1.1.1", "type": "single",
  "question": "A fraud model is retrained every night on the items that changed in an Amazon DynamoDB table during the previous day. The table already has point-in-time recovery enabled, and a full export copies 4 TB that the job does not need. Which solution provides the daily changes in Amazon S3 with the LEAST operational overhead?",
  "options": [
   "Run a daily full export and compare it with the previous day's export.",
   "Run a daily incremental export to Amazon S3 that covers the previous 24 hours.",
   "Run a daily Scan with a filter expression on a last_updated attribute.",
   "Restore the table from a point-in-time backup each night and scan the restored table."
  ],
  "answer": [1],
  "hint": "DynamoDB exports come in two kinds.",
  "explanation": "Incremental exports copy only the data that changed in a chosen time period, and like full exports they do not consume read capacity. A daily incremental export gives exactly the previous day's changes.",
  "optionNotes": [
   "Wrong: it copies 4 TB every day and needs a custom comparison step.",
   "Correct: only the changed items, managed, and no read capacity used.",
   "Wrong: a Scan reads the whole table through its read capacity, even with a filter.",
   "Wrong: restoring and scanning a full table each night is slow and costly."
  ],
  "visual": {"kind": "flow", "title": "Daily changes for retraining", "nodes": [{"id": "ddb", "label": "DynamoDB table", "sub": "PITR enabled"}, {"id": "inc", "label": "Incremental export", "sub": "last 24 hours"}, {"id": "s3", "label": "S3"}, {"id": "train", "label": "Nightly retraining"}], "focus": "inc", "map": [null, "inc", null, null]},
  "library": ["dynamodb"],
  "refs": ["https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/S3DataExport.HowItWorks.html"]
 },
 {
  "id": "q-1.1.2-02", "skill": "1.1.2", "type": "single",
  "question": "A company stores raw training images in Amazon S3. Images are read heavily for 30 days while models are trained, and then only a few times a year during audits. Auditors need the images within milliseconds. Images must be deleted after 2 years. Which solution is the MOST cost-effective?",
  "options": [
   "Keep the images in S3 Standard and delete them manually after 2 years.",
   "Use a Lifecycle rule to move images to S3 Glacier Instant Retrieval after 30 days and expire them after 2 years.",
   "Use a Lifecycle rule to move images to S3 Glacier Deep Archive after 30 days and expire them after 2 years.",
   "Use a Lifecycle rule to move images to S3 Glacier Flexible Retrieval after 30 days and expire them after 2 years."
  ],
  "answer": [1],
  "hint": "Match the audit access time to the archive classes' first-byte latency.",
  "explanation": "S3 Glacier Instant Retrieval is for rarely accessed, long-lived data that still needs millisecond access. A Lifecycle rule handles both the transition after 30 days and the expiration after 2 years automatically.",
  "optionNotes": [
   "Wrong: S3 Standard costs more for data that is rarely read, and manual deletion is error-prone.",
   "Correct: millisecond access at archive pricing, fully automated.",
   "Wrong: Deep Archive needs a restore that takes hours.",
   "Wrong: Flexible Retrieval needs a restore that takes minutes to hours."
  ],
  "visual": {"use": "s3-classes", "map": ["standard", "gir", "gda", "gfr"]},
  "library": ["s3-storage-classes"],
  "refs": ["https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html", "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html"]
 },
 {
  "id": "q-1.1.2-03", "skill": "1.1.2", "type": "single",
  "question": "Several ML teams share a large bucket of feature datasets. Some datasets are read daily, others go untouched for months, and the access pattern changes as projects start and stop. Most objects are larger than 1 MB. The company wants to lower storage cost without analyzing access patterns or paying retrieval fees. Which storage class should the company use?",
  "options": [
   "S3 Standard-IA",
   "S3 One Zone-IA",
   "S3 Intelligent-Tiering",
   "S3 Glacier Instant Retrieval"
  ],
  "answer": [2],
  "hint": "Which class moves objects between tiers for you?",
  "explanation": "S3 Intelligent-Tiering monitors access and moves objects that are not accessed to lower-cost tiers automatically, for a small monitoring fee per object and with no retrieval fees. It suits unknown or changing access patterns.",
  "optionNotes": [
   "Wrong: Standard-IA charges per GB retrieved, which is costly for datasets read daily.",
   "Wrong: One Zone-IA also has retrieval fees and stores data in a single Availability Zone.",
   "Correct: automatic tiering for changing access patterns, with no retrieval fees.",
   "Wrong: Glacier Instant Retrieval has retrieval fees and suits data accessed about once a quarter."
  ],
  "visual": {"use": "s3-classes", "map": ["ia", null, "it", "gir"]},
  "library": ["s3-storage-classes"],
  "refs": ["https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html"]
 },
 {
  "id": "q-1.1.2-04", "skill": "1.1.2", "type": "single",
  "question": "A bank must keep every approved credit-risk model artifact and its training dataset unchanged for 7 years. Regulators require that nobody, including administrators and the root user, can delete or overwrite these objects during that time. Which solution meets this requirement?",
  "options": [
   "Enable S3 Object Lock in governance mode with a 7-year retention period.",
   "Enable S3 Object Lock in compliance mode with a 7-year retention period.",
   "Enable MFA delete on the bucket.",
   "Add a bucket policy that denies s3:DeleteObject and s3:PutObject on the artifact prefix for all principals, including the account's administrators."
  ],
  "answer": [1],
  "hint": "Which Object Lock mode cannot be bypassed by any user?",
  "explanation": "In compliance mode, nobody, including the root user, can delete a locked object version or shorten its retention period. Object Lock requires S3 Versioning and keeps working through Lifecycle transitions.",
  "optionNotes": [
   "Wrong: users with the s3:BypassGovernanceRetention permission can override governance mode.",
   "Correct: compliance mode cannot be overridden by anyone.",
   "Wrong: MFA delete adds a step for deletions but does not stop an administrator who has the MFA device.",
   "Wrong: an administrator can change or remove a bucket policy."
  ],
  "visual": {"use": "s3-retention", "map": ["governance", "compliance", "mfa", null]},
  "library": ["s3-object-lock"],
  "refs": ["https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html"]
 },
 {
  "id": "q-1.1.2-05", "skill": "1.1.2", "type": "single",
  "question": "An ML team trains models on millions of small image files. Each epoch makes a very high number of requests, and the team wants consistent single-digit millisecond access with storage placed in the same Availability Zone as the training instances. The images can be recreated from an upstream source if an Availability Zone fails. Which storage option meets these requirements?",
  "options": [
   "An S3 general purpose bucket that uses S3 Standard-IA",
   "An S3 directory bucket that uses S3 Express One Zone",
   "An S3 general purpose bucket with S3 Transfer Acceleration",
   "An S3 general purpose bucket that uses S3 Glacier Instant Retrieval"
  ],
  "answer": [1],
  "hint": "One storage class lets you choose the Availability Zone.",
  "explanation": "S3 Express One Zone is a high-performance storage class in directory buckets that delivers consistent single-digit millisecond access. You choose one Availability Zone, so storage can sit next to the compute. Data is not stored redundantly across zones, which is acceptable here because the images can be recreated. Training jobs accept directory buckets as input.",
  "optionNotes": [
   "Wrong: Standard-IA is for infrequent access and charges per GB retrieved.",
   "Correct: single-digit millisecond access, placed in the training Availability Zone.",
   "Wrong: Transfer Acceleration speeds up transfers over long distances, not access from compute in the Region.",
   "Wrong: Glacier Instant Retrieval suits rarely accessed data and adds retrieval fees."
  ],
  "visual": {"use": "s3-classes", "map": ["ia", "xoz", null, "gir"]},
  "library": ["s3-storage-classes", "training-input-modes"],
  "refs": ["https://docs.aws.amazon.com/AmazonS3/latest/userguide/directory-bucket-high-performance.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html"]
 },
 {
  "id": "q-1.1.2-06", "skill": "1.1.2", "type": "single",
  "question": "An analytics team stores 2 TB of tabular training data in Amazon S3 as uncompressed CSV files. Analysts query it daily with Amazon Athena, almost always filtering on an event_date column and selecting 6 of 80 columns. Query cost is growing. Which change will reduce query cost the MOST?",
  "options": [
   "Compress the CSV files with gzip.",
   "Convert the data to Apache Parquet and partition it by event_date.",
   "Convert the data to JSON Lines.",
   "Move the files to S3 Standard-IA."
  ],
  "answer": [1],
  "hint": "Athena charges for the data each query scans.",
  "explanation": "Parquet is columnar, so Athena reads only the 6 columns a query needs, and per-column compression and statistics shrink the data further. Partitioning by event_date limits which S3 prefixes each query reads. Together they cut the data scanned the most.",
  "optionNotes": [
   "Wrong: gzip reduces size but CSV is still row-based, and gzip files cannot be split for parallel reads.",
   "Correct: column pruning plus partition pruning gives the largest reduction.",
   "Wrong: JSON Lines is also row-based and repeats field names, so it scans more data.",
   "Wrong: the storage class does not change how much data a query scans, and frequent reads add retrieval fees."
  ],
  "visual": {"use": "data-formats", "map": ["csv", "parquet", "json", null]},
  "library": ["columnar-formats", "athena"],
  "refs": ["https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html", "https://docs.aws.amazon.com/athena/latest/ug/partitions.html"]
 },
 {
  "id": "q-1.1.2-07", "skill": "1.1.2", "type": "single",
  "question": "A recommendation model needs the latest values of 40 user features within milliseconds at inference time. Data scientists also need the full history of those features to build point-in-time correct training datasets. The company wants one managed service for both. Which solution meets these requirements?",
  "options": [
   "Store the features in Amazon RDS and export them to Amazon S3 nightly.",
   "Create a SageMaker Feature Store feature group with both the online store and the offline store enabled.",
   "Store the features in Amazon S3 and query them with Amazon Athena at inference time.",
   "Store the features in an Amazon ElastiCache cluster for low-latency lookups and copy a snapshot of the cluster to Amazon S3 every week for training."
  ],
  "answer": [1],
  "hint": "One service keeps the latest values and the history in two linked stores.",
  "explanation": "SageMaker Feature Store has an online store that serves the latest feature values with low latency and an offline store in S3 that keeps the full history for training. You can query the offline store with Athena to build training datasets.",
  "optionNotes": [
   "Wrong: this combines two systems and keeps no point-in-time feature history by default.",
   "Correct: low-latency online reads plus a historical offline store.",
   "Wrong: Athena queries take seconds, too slow for millisecond inference.",
   "Wrong: weekly copies lose history between copies, and this is not one managed feature service."
  ],
  "visual": {"kind": "flow", "title": "Feature Store online and offline stores", "nodes": [{"id": "ingest", "label": "PutRecord / batch ingestion"}, {"id": "fg", "label": "Feature group"}, {"id": "online", "label": "Online store", "sub": "latest values, low latency"}, {"id": "offline", "label": "Offline store in S3", "sub": "full history for training"}], "focus": "fg", "map": [null, "fg", null, null]},
  "library": ["feature-store"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html"]
 },
 {
  "id": "q-1.1.2-08", "skill": "1.1.2", "type": "single",
  "question": "A company must keep raw sensor logs that were used to train safety models for 10 years. The logs are almost never read, and when they are needed for an investigation, a wait of up to 48 hours is acceptable. Which storage class is the MOST cost-effective?",
  "options": [
   "S3 Glacier Instant Retrieval",
   "S3 Standard-IA",
   "S3 Glacier Deep Archive",
   "S3 Intelligent-Tiering with only the Frequent and Infrequent Access tiers"
  ],
  "answer": [2],
  "hint": "Pick the lowest storage price whose restore time fits the 48-hour window.",
  "explanation": "S3 Glacier Deep Archive has the lowest storage price, and standard restores complete within 12 hours, well inside the 48-hour window. Its 180-day minimum storage duration is no issue for 10-year retention.",
  "optionNotes": [
   "Wrong: millisecond access costs more than needed.",
   "Wrong: Standard-IA is for data read about once a month and costs more to store.",
   "Correct: the lowest price, with restores that fit the window.",
   "Wrong: without the archive tiers, the data never reaches archive pricing."
  ],
  "visual": {"use": "s3-classes", "map": ["gir", "ia", "gda", "it"]},
  "library": ["s3-storage-classes"],
  "refs": ["https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html"]
 },
 {
  "id": "q-1.1.2-09", "skill": "1.1.2", "type": "single",
  "question": "A team builds a RAG application over 2 billion vector embeddings of product manuals. Queries are infrequent, a few hundred per hour, and sub-second latency is acceptable. The team wants the lowest storage cost and no cluster to manage. Which vector store should the team use?",
  "options": [
   "Amazon OpenSearch Serverless vector collection",
   "Amazon S3 Vectors",
   "Amazon Aurora PostgreSQL with pgvector",
   "Amazon OpenSearch Service managed cluster"
  ],
  "answer": [1],
  "hint": "One option stores vectors at object-storage prices.",
  "explanation": "Amazon S3 Vectors stores and queries vectors in vector buckets at a low storage cost, with sub-second query latency and no infrastructure to manage. It fits very large, infrequently queried vector sets.",
  "optionNotes": [
   "Wrong: works without servers but costs more for billions of rarely queried vectors.",
   "Correct: lowest cost for large, infrequently queried vector sets.",
   "Wrong: needs a database cluster sized for 2 billion vectors.",
   "Wrong: a managed cluster has to be sized and paid for continuously."
  ],
  "visual": {"use": "vector-stores", "map": ["oss", "s3v", "pg", "osd"]},
  "library": ["s3-vectors", "opensearch-vector", "pgvector"],
  "refs": ["https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html"]
 },
 {
  "id": "q-1.1.2-10", "skill": "1.1.2", "type": "single",
  "question": "An ML team stores model training data in an S3 bucket in eu-central-1. Security policy requires encryption with a key the company controls, automatic yearly key rotation, and an audit record of every use of the key. Which solution meets these requirements?",
  "options": [
   "Use server-side encryption with Amazon S3 managed keys (SSE-S3).",
   "Use server-side encryption with an AWS KMS customer managed key (SSE-KMS) with automatic key rotation enabled.",
   "Encrypt the files with a self-generated AES-256 key on an administrator's laptop before upload, and store the key in the team's shared password manager for audits.",
   "Enable S3 Versioning and S3 Object Lock."
  ],
  "answer": [1],
  "hint": "Which option gives control over the key and logs each key use in CloudTrail?",
  "explanation": "With SSE-KMS and a customer managed key, the company controls the key policy, can turn on automatic rotation, and AWS CloudTrail records each use of the key.",
  "optionNotes": [
   "Wrong: S3 manages SSE-S3 keys, so the company does not control them.",
   "Correct: customer control, automatic rotation, and CloudTrail records of key use.",
   "Wrong: manual client-side keys give no automatic rotation or central audit trail.",
   "Wrong: versioning and Object Lock protect objects from deletion; they do not encrypt them."
  ],
  "visual": {"kind": "flow", "title": "Encrypting training data you control", "nodes": [{"id": "s3", "label": "S3 bucket", "sub": "default encryption"}, {"id": "kms", "label": "KMS customer managed key", "sub": "automatic rotation"}, {"id": "trail", "label": "CloudTrail", "sub": "every key use logged"}], "focus": "kms", "map": [null, "kms", null, null]},
  "library": ["kms", "cloudtrail"],
  "refs": ["https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html", "https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html"]
 },
 {
  "id": "q-1.1.2-11", "skill": "1.1.2", "type": "multi",
  "question": "A 500 TB bucket holds raw training images. Images older than 90 days are rarely read but must remain readable within milliseconds. Storage Lens also shows several terabytes of parts from multipart uploads that never completed. Which actions will reduce storage cost? (Select TWO.)",
  "options": [
   "Add a Lifecycle rule that transitions objects older than 90 days to S3 Glacier Instant Retrieval.",
   "Add a Lifecycle rule that aborts incomplete multipart uploads after 7 days.",
   "Enable S3 Versioning on the bucket.",
   "Add a Lifecycle rule that transitions objects older than 90 days to S3 Glacier Deep Archive.",
   "Enable S3 Cross-Region Replication to a second bucket."
  ],
  "answer": [0, 1],
  "hint": "One action lowers the price of old images; the other removes storage you are paying for but cannot use.",
  "explanation": "Glacier Instant Retrieval keeps millisecond access at a lower storage price for rarely read images. Parts of incomplete multipart uploads are billed until they are removed, and a Lifecycle rule can abort those uploads automatically.",
  "optionNotes": [
   "Correct: a cheaper class that keeps millisecond access.",
   "Correct: removes billed parts of uploads that never completed.",
   "Wrong: versioning keeps old versions and increases storage.",
   "Wrong: Deep Archive needs a restore that takes hours.",
   "Wrong: replication doubles storage cost."
  ],
  "visual": {"use": "s3-classes", "map": ["gir", null, null, "gda", null]},
  "library": ["s3-storage-classes"],
  "refs": ["https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html", "https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpu-abort-incomplete-mpu-lifecycle-config.html"]
 },
 {
  "id": "q-1.1.3-02", "skill": "1.1.3", "type": "single",
  "question": "IoT devices in 200 stores send events to an Amazon Kinesis data stream in provisioned mode with 20 shards, using store_id as the partition key. Producers receive ProvisionedThroughputExceededException errors, but CloudWatch shows that only one shard is near its limit. That shard receives events from the company's largest store. What should the ML engineer do FIRST?",
  "options": [
   "Increase the stream's data retention period from 24 hours to 7 days so that producers can retry failed writes later.",
   "Register the consumers for enhanced fan-out.",
   "Use a partition key with more distinct values, such as device_id, so that records spread across shards.",
   "Double the number of shards to 40."
  ],
  "answer": [2],
  "hint": "The stream as a whole has spare capacity. Why is one shard overloaded?",
  "explanation": "The partition key decides which shard receives each record. With store_id, every event from the largest store lands on one hot shard while the other shards have spare capacity. A key with more distinct values, such as device_id, spreads the writes evenly.",
  "optionNotes": [
   "Wrong: retention controls how long records are kept, not write throughput.",
   "Wrong: enhanced fan-out adds read throughput for consumers; the errors are on writes.",
   "Correct: fixes the hot shard at its cause.",
   "Wrong: the hot store's records would still hash to a single shard."
  ],
  "visual": {"use": "ingest-bottlenecks", "map": [null, null, "kds", "kds"]},
  "library": ["kinesis-data-streams"],
  "refs": ["https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html", "https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html"]
 },
 {
  "id": "q-1.1.3-03", "skill": "1.1.3", "type": "single",
  "question": "Five applications read from the same Amazon Kinesis data stream with the standard GetRecords API: a feature pipeline, an anomaly detector, and three archivers. As the applications were added, all of them started to fall behind, and ReadProvisionedThroughputExceeded rose. Writes are not throttled. Which change fixes the problem with the LEAST code change?",
  "options": [
   "Register the latency-sensitive consumers for enhanced fan-out.",
   "Change the partition key to spread writes across shards.",
   "Increase the data retention period to 7 days.",
   "Reduce the size of each record by compressing the payload in every producer before calling PutRecords."
  ],
  "answer": [0],
  "hint": "Standard consumers share each shard's read throughput.",
  "explanation": "Standard consumers share a shard's 2 MB per second read throughput, so each added application slows the others. Enhanced fan-out gives each registered consumer its own pipe of up to 2 MB per second per shard, independent of other consumers.",
  "optionNotes": [
   "Correct: dedicated read throughput for each registered consumer.",
   "Wrong: writes are not the bottleneck.",
   "Wrong: longer retention lets consumers catch up later but does not add read throughput.",
   "Wrong: smaller records do not change the shared read limit and need producer changes."
  ],
  "visual": {"use": "ingest-bottlenecks", "map": ["kds", null, null, null]},
  "library": ["kinesis-data-streams"],
  "refs": ["https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html"]
 },
 {
  "id": "q-1.1.3-04", "skill": "1.1.3", "type": "single",
  "question": "A preprocessing job runs 4,000 parallel workers that read image files from one S3 prefix, s3://images/raw/. The job intermittently fails with 503 Slow Down errors. Which change will MOST effectively reduce the errors?",
  "options": [
   "Enable S3 Transfer Acceleration on the bucket.",
   "Spread the objects across multiple prefixes, such as raw/0/ to raw/f/, and retry failed requests with exponential backoff.",
   "Move the images to S3 Standard-IA.",
   "Enable S3 Versioning on the bucket."
  ],
  "answer": [1],
  "hint": "S3 request limits apply per partitioned prefix.",
  "explanation": "S3 supports at least 3,500 write and 11,000 read requests per second per partitioned prefix and scales gradually, returning 503 Slow Down while it scales. Spreading the keys across more prefixes raises the total request rate, and retries with backoff absorb the scaling period.",
  "optionNotes": [
   "Wrong: Transfer Acceleration helps long-distance uploads and downloads, not request rates per prefix.",
   "Correct: more prefixes give more aggregate request capacity.",
   "Wrong: the storage class does not raise request limits and adds retrieval fees.",
   "Wrong: versioning does not change request limits."
  ],
  "visual": {"use": "ingest-bottlenecks", "map": [null, "s3prefix", null, null]},
  "library": ["s3-storage-classes"],
  "refs": ["https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html"]
 },
 {
  "id": "q-1.1.3-05", "skill": "1.1.3", "type": "single",
  "question": "A SageMaker AI training job uses File mode to read a 900 GB dataset from Amazon S3. The job fails during data download with the error \"No space left on device\". The training script reads files by path. Which solution fixes the failure without paying for a larger storage volume?",
  "options": [
   "Switch the training channel to FastFile mode.",
   "Use a training instance type with more GPU memory.",
   "Enable S3 Transfer Acceleration on the source bucket.",
   "Split the dataset into two S3 prefixes and use two channels in File mode."
  ],
  "answer": [0],
  "hint": "In File mode, where does the dataset go before training starts?",
  "explanation": "File mode downloads the whole dataset to the instance's storage volume, so the volume must hold 900 GB. FastFile mode streams files from S3 on demand behind a file system view, so the dataset never needs to fit on the volume and the script keeps using file paths.",
  "optionNotes": [
   "Correct: no full download, so the volume does not need to hold the dataset.",
   "Wrong: GPU memory is not where downloaded files are stored.",
   "Wrong: faster transfers do not create disk space.",
   "Wrong: two File mode channels still download all 900 GB to the same volume."
  ],
  "visual": {"use": "ingest-bottlenecks", "map": ["ebs", null, null, "ebs"]},
  "library": ["training-input-modes"],
  "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html"]
 },
 {
  "id": "q-1.1.3-06", "skill": "1.1.3", "type": "single",
  "question": "An AWS Glue Spark job joins two large datasets to build training features. It runs on 10 G.1X workers and fails with out-of-memory errors during the join stage. Which change is the MOST direct fix?",
  "options": [
   "Switch the job to the Flex execution class.",
   "Change the worker type to G.2X.",
   "Enable job bookmarks.",
   "Reduce the job timeout."
  ],
  "answer": [1],
  "hint": "Compare the memory of each worker type.",
  "explanation": "Each G.1X worker maps to 1 DPU (4 vCPUs, 16 GB of memory), while each G.2X worker maps to 2 DPUs (8 vCPUs, 32 GB of memory). Doubling the memory per worker addresses out-of-memory errors in memory-heavy stages such as large joins.",
  "optionNotes": [
   "Wrong: Flex lowers cost for non-urgent jobs; it does not add memory.",
   "Correct: twice the memory per worker.",
   "Wrong: bookmarks skip data already processed in earlier runs; they do not change memory.",
   "Wrong: a shorter timeout makes the job fail sooner."
  ],
  "visual": {"use": "ingest-bottlenecks", "map": [null, "glue", null, null]},
  "library": ["glue-etl"],
  "refs": ["https://docs.aws.amazon.com/glue/latest/dg/add-job.html"]
 },
 {
  "id": "q-1.1.3-07", "skill": "1.1.3", "type": "single",
  "question": "A nightly batch job writes computed features to an Amazon DynamoDB table in provisioned capacity mode. Write volume varies widely from night to night, and on busy nights many writes are throttled and the job runs past its window. During the day, the table is almost idle. Which change resolves the throttling with the LEAST operational overhead?",
  "options": [
   "Switch the table to on-demand capacity mode.",
   "Add a global secondary index with its own provisioned write capacity so that writes are spread over two copies of the data.",
   "Enable DynamoDB Streams.",
   "Enable point-in-time recovery."
  ],
  "answer": [0],
  "hint": "Which capacity mode adapts to unpredictable traffic without planning?",
  "explanation": "On-demand mode serves the requests a table receives without capacity planning and charges per request. It suits spiky, unpredictable workloads such as a variable nightly batch with an idle day.",
  "optionNotes": [
   "Correct: no capacity to plan for spiky, unpredictable writes.",
   "Wrong: an index adds write work instead of removing throttling.",
   "Wrong: streams capture changes; they do not add write capacity.",
   "Wrong: point-in-time recovery is for backups."
  ],
  "visual": {"use": "ingest-bottlenecks", "map": ["ddb", null, null, null]},
  "library": ["dynamodb"],
  "refs": ["https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/capacity-mode.html"]
 },
 {
  "id": "q-1.1.3-08", "skill": "1.1.3", "type": "single",
  "question": "Amazon Data Firehose delivers clickstream events to Amazon S3. Athena queries over the delivered data have become slow because each hour produces thousands of very small objects. Which change will MOST reduce the number of objects?",
  "options": [
   "Increase the Firehose buffering size and buffering interval.",
   "Increase the number of Kinesis shards in front of Firehose.",
   "Switch the S3 bucket to S3 Intelligent-Tiering.",
   "Enable S3 Event Notifications on the bucket so that a Lambda function merges each new object into the previous one."
  ],
  "answer": [0],
  "hint": "What decides when Firehose writes an object?",
  "explanation": "Firehose buffers incoming records and writes an object when either the buffering size or the buffering interval is reached. Larger buffering hints mean fewer, larger objects, which Athena reads more efficiently.",
  "optionNotes": [
   "Correct: fewer, larger objects per delivery.",
   "Wrong: more shards upstream do not change how Firehose buffers its output.",
   "Wrong: the storage class does not change object counts.",
   "Wrong: custom merge code on every new object is fragile and costly; larger Firehose buffers avoid the small objects in the first place."
  ],
  "visual": {"kind": "flow", "title": "Firehose buffering decides object size", "nodes": [{"id": "src", "label": "Clickstream events"}, {"id": "buffer", "label": "Firehose buffer", "sub": "size or interval, whichever first"}, {"id": "s3", "label": "S3 objects"}, {"id": "athena", "label": "Athena queries"}], "focus": "buffer", "map": ["buffer", null, null, null]},
  "library": ["athena"],
  "refs": ["https://docs.aws.amazon.com/firehose/latest/dev/create-configure-backup.html"]
 },
 {
  "id": "q-1.1.3-09", "skill": "1.1.3", "type": "single",
  "question": "An AWS Lambda function processes records from a 4-shard Kinesis data stream and writes features to an online store. Traffic doubled, and the GetRecords.IteratorAgeMilliseconds metric keeps rising. The function is not throttled and each invocation finishes quickly. Which change increases processing throughput without resharding the stream?",
  "options": [
   "Increase the ParallelizationFactor of the event source mapping.",
   "Increase the function's timeout and memory so that each invocation can process a larger batch of records.",
   "Decrease the stream's retention period.",
   "Enable enhanced fan-out on the producers."
  ],
  "answer": [0],
  "hint": "By default, Lambda processes one batch per shard at a time.",
  "explanation": "IteratorAge rising means records wait longer before they are processed. The ParallelizationFactor setting lets Lambda process one shard with several concurrent batches, while still keeping order for each partition key.",
  "optionNotes": [
   "Correct: more concurrent batches per shard.",
   "Wrong: invocations already finish quickly, so a longer timeout changes nothing.",
   "Wrong: shorter retention risks losing unprocessed records.",
   "Wrong: enhanced fan-out is a consumer feature, not a producer feature, and the bottleneck is processing concurrency."
  ],
  "visual": {"use": "ingest-bottlenecks", "map": ["kds", null, null, null]},
  "library": ["lambda", "kinesis-data-streams"],
  "refs": ["https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html"]
 },
 {
  "id": "q-1.1.3-10", "skill": "1.1.3", "type": "single",
  "question": "A data lake holds 50 million small JSON files of telemetry in Amazon S3. Athena queries that build daily training datasets now take 40 minutes and sometimes time out, even though the total data is only 600 GB. What should the ML engineer do to improve query performance?",
  "options": [
   "Compact the files into fewer, larger Apache Parquet files partitioned by date, for example with an Athena CTAS query or a Glue job.",
   "Move the files to S3 Glacier Instant Retrieval.",
   "Increase the Athena workgroup's data scanned limit.",
   "Enable S3 Versioning to speed up listing."
  ],
  "answer": [0],
  "hint": "The problem is the number of files, not the amount of data.",
  "explanation": "Millions of small files add overhead for listing, opening, and reading each object. Compacting them into fewer, larger, columnar files partitioned by date cuts that overhead and the data scanned.",
  "optionNotes": [
   "Correct: fewer objects, columnar reads, partition pruning.",
   "Wrong: an archive class adds retrieval fees and does not reduce the file count.",
   "Wrong: a higher limit lets queries scan more; it does not make them faster.",
   "Wrong: versioning adds object versions; it does not speed up listing."
  ],
  "visual": {"use": "data-formats", "map": ["parquet", null, null, null]},
  "library": ["athena", "columnar-formats"],
  "refs": ["https://docs.aws.amazon.com/athena/latest/ug/performance-tuning.html"]
 },
 {
  "id": "q-1.1.3-11", "skill": "1.1.3", "type": "multi",
  "question": "An ML engineer wants CloudWatch alarms that show when an Amazon Kinesis data stream in provisioned mode is throttling producers or consumers. Which metrics should the engineer use? (Select TWO.)",
  "options": [
   "WriteProvisionedThroughputExceeded",
   "ReadProvisionedThroughputExceeded",
   "IncomingRecords",
   "IncomingBytes",
   "GetRecords.Bytes"
  ],
  "answer": [0, 1],
  "hint": "Look for the metrics that count rejected requests.",
  "explanation": "WriteProvisionedThroughputExceeded counts PutRecord and PutRecords calls throttled on the stream, and ReadProvisionedThroughputExceeded counts GetRecords calls throttled. Volume metrics show traffic but not throttling.",
  "optionNotes": [
   "Correct: throttled writes.",
   "Correct: throttled reads.",
   "Wrong: counts records written, not rejected ones.",
   "Wrong: counts bytes written, not rejected requests.",
   "Wrong: counts bytes read, not throttled reads."
  ],
  "visual": {"use": "ingest-bottlenecks", "map": ["kds", "kds", null, null, null]},
  "library": ["kinesis-data-streams"],
  "refs": ["https://docs.aws.amazon.com/streams/latest/dev/monitoring-with-cloudwatch.html"]
 }
]);
