addQuestions([
 {
  "id": "clf-q-4.1.1-01",
  "skill": "4.1.1",
  "type": "single",
  "question": "A team runs nightly batch jobs that can be stopped and restarted without harm. Which EC2 purchasing option usually costs the least?",
  "options": [
   "On-Demand Instances",
   "Spot Instances",
   "Dedicated Hosts",
   "Capacity Reservations"
  ],
  "answer": [
   1
  ],
  "hint": "Interruptible work can use spare capacity.",
  "explanation": "Spot Instances use spare EC2 capacity at steep discounts. They suit flexible work, such as batch jobs, that can be interrupted.",
  "optionNotes": [
   "Wrong: On-Demand has no discount.",
   "Correct: Spot fits interruptible batch work.",
   "Wrong: Dedicated Hosts are for licensing or compliance needs.",
   "Wrong: Capacity Reservations hold capacity; they are not a discount."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html"
  ],
  "visual": {
   "use": "purchase-options",
   "map": [
    "ondemand",
    "spot",
    "dedhost",
    "cr"
   ]
  }
 },
 {
  "id": "clf-q-4.1.1-02",
  "skill": "4.1.1",
  "type": "single",
  "question": "A company launches a new app and has no idea how much traffic it will get. It does not want any commitment. Which option fits?",
  "options": [
   "On-Demand Instances",
   "A three-year Standard Reserved Instance",
   "A three-year Savings Plan",
   "Dedicated Hosts"
  ],
  "answer": [
   0
  ],
  "hint": "No commitment, unknown use.",
  "explanation": "On-Demand Instances are billed by the second with no commitment, which suits new or unpredictable workloads.",
  "optionNotes": [
   "Correct: On-Demand needs no commitment.",
   "Wrong: an RI is a 1- or 3-year commitment.",
   "Wrong: a Savings Plan is a 1- or 3-year commitment.",
   "Wrong: Dedicated Hosts are for license or compliance needs."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html"
  ],
  "visual": {
   "use": "purchase-options",
   "map": [
    "ondemand",
    "ri",
    "sp",
    "dedhost"
   ]
  }
 },
 {
  "id": "clf-q-4.1.1-03",
  "skill": "4.1.1",
  "type": "single",
  "question": "A company has a steady compute baseline but expects to change instance families and Regions over the next three years. Which option lowers cost while keeping that flexibility?",
  "options": [
   "Spot Instances",
   "Zonal Standard Reserved Instances",
   "Compute Savings Plans",
   "On-Demand Capacity Reservations"
  ],
  "answer": [
   2
  ],
  "hint": "Commit to spend per hour, not to a configuration.",
  "explanation": "Compute Savings Plans lower prices for a USD-per-hour commitment, regardless of instance family, size, OS, tenancy or Region, and also apply to Fargate and Lambda.",
  "optionNotes": [
   "Wrong: Spot can be interrupted.",
   "Wrong: zonal RIs are tied to one configuration and AZ.",
   "Correct: Compute Savings Plans keep this flexibility.",
   "Wrong: Capacity Reservations do not give the discount."
  ],
  "refs": [
   "https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html"
  ],
  "visual": {
   "use": "purchase-options",
   "map": [
    "spot",
    "ri",
    "sp",
    "cr"
   ]
  }
 },
 {
  "id": "clf-q-4.1.1-04",
  "skill": "4.1.1",
  "type": "single",
  "question": "A company must use its existing per-core software licenses and needs a physical server fully dedicated to its instances. Which option fits?",
  "options": [
   "Dedicated Hosts",
   "Spot Instances",
   "Savings Plans",
   "On-Demand Instances on shared hardware"
  ],
  "answer": [
   0
  ],
  "hint": "A whole physical server.",
  "explanation": "Dedicated Hosts give you a physical host fully dedicated to your instances, so you can bring per-socket, per-core or per-VM licenses.",
  "optionNotes": [
   "Correct: Dedicated Hosts fit license needs.",
   "Wrong: Spot is interruptible shared capacity.",
   "Wrong: Savings Plans are a pricing commitment.",
   "Wrong: shared hardware does not meet the need."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html"
  ],
  "visual": {
   "use": "purchase-options",
   "map": [
    "dedhost",
    "spot",
    "sp",
    "ondemand"
   ]
  }
 },
 {
  "id": "clf-q-4.1.2-01",
  "skill": "4.1.2",
  "type": "single",
  "question": "A company may need to change the instance family of its reserved capacity during the term. Which Reserved Instance offering class allows exchanges?",
  "options": [
   "Standard Reserved Instance",
   "Convertible Reserved Instance",
   "Zonal Spot Instance",
   "Dedicated Instance"
  ],
  "answer": [
   1
  ],
  "hint": "Which class can be exchanged?",
  "explanation": "Convertible RIs can be exchanged during the term for another Convertible RI with a different family, OS or tenancy. Standard RIs cannot be exchanged.",
  "optionNotes": [
   "Wrong: Standard RIs cannot be exchanged.",
   "Correct: Convertible RIs can be exchanged.",
   "Wrong: Spot is not a Reserved Instance.",
   "Wrong: Dedicated Instances are a tenancy option."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-types.html",
   "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-convertible-exchange.html"
  ],
  "visual": {
   "use": "ri-options",
   "map": [
    "standard",
    "convertible",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.1.2-02",
  "skill": "4.1.2",
  "type": "single",
  "question": "Which statement about Standard and Convertible Reserved Instances is true?",
  "options": [
   "Convertible RIs give a bigger discount than Standard RIs.",
   "Standard RIs give a bigger discount but cannot be exchanged.",
   "Both can be sold in the Reserved Instance Marketplace.",
   "Neither can be modified after purchase."
  ],
  "answer": [
   1
  ],
  "hint": "Flexibility costs some discount.",
  "explanation": "Standard RIs give a more significant discount but cannot be exchanged. Only Standard RIs can be sold in the RI Marketplace, and both allow some modifications.",
  "optionNotes": [
   "Wrong: Standard RIs give the bigger discount.",
   "Correct: this is correct.",
   "Wrong: Convertible RIs cannot be sold there.",
   "Wrong: some attributes can be modified."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-types.html"
  ],
  "visual": {
   "use": "ri-options",
   "map": [
    "convertible",
    "standard",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.1.2-03",
  "skill": "4.1.2",
  "type": "single",
  "question": "A company buys a regional Reserved Instance for a Linux instance size in one family. Later it runs two smaller instances of the same family in another Availability Zone of that Region. What happens?",
  "options": [
   "The discount can apply to them, because regional RIs have AZ and instance size flexibility.",
   "No discount applies, because the RI only covers the exact size in the original AZ.",
   "AWS refunds the Reserved Instance because the instance sizes and the Availability Zone changed.",
   "The two instances are stopped until they match the size and zone of the RI."
  ],
  "answer": [
   0
  ],
  "hint": "Regional RIs are flexible.",
  "explanation": "Regional RIs apply to usage in any AZ of the Region and, with instance size flexibility, across sizes in the same family.",
  "optionNotes": [
   "Correct: regional RIs are size- and AZ-flexible.",
   "Wrong: that describes a zonal RI.",
   "Wrong: RIs are not refunded for this.",
   "Wrong: RIs are billing discounts; they do not stop instances."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/apply_ri.html"
  ],
  "visual": {
   "use": "ri-options",
   "map": [
    "regional",
    "zonal",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.1.2-04",
  "skill": "4.1.2",
  "type": "single",
  "question": "What is a Reserved Instance?",
  "options": [
   "A billing discount applied to matching running instances",
   "A separate physical server shipped to the customer",
   "A backup copy of an instance",
   "A spare instance that starts automatically when another one fails"
  ],
  "answer": [
   0
  ],
  "hint": "It is about price, not hardware.",
  "explanation": "Reserved Instances are not physical instances. They are a billing discount applied to running On-Demand Instances that match their attributes.",
  "optionNotes": [
   "Correct: an RI is a billing discount.",
   "Wrong: RIs are not hardware.",
   "Wrong: RIs are not backups.",
   "Wrong: RIs are not standby instances."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/apply_ri.html"
  ],
  "visual": {
   "use": "ri-options",
   "map": [
    "regional",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.1.3-01",
  "skill": "4.1.3",
  "type": "single",
  "question": "A company with several accounts in AWS Organizations bought Reserved Instances in one account. How can other accounts benefit?",
  "options": [
   "RI discounts can be shared across accounts in the organization through consolidated billing.",
   "Each account must buy its own RIs; discounts never move between accounts.",
   "The Reserved Instances are physically moved into the other accounts by AWS each month.",
   "Only the root user of each member account can apply the Reserved Instances to its instances."
  ],
  "answer": [
   0
  ],
  "hint": "Combined usage.",
  "explanation": "Consolidated billing combines usage across accounts and shares Reserved Instance and Savings Plans discounts.",
  "optionNotes": [
   "Correct: discounts can be shared in the organization.",
   "Wrong: sharing is possible.",
   "Wrong: RIs are discounts, not machines.",
   "Wrong: the root user is not involved."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html",
   "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ri-turn-off.html"
  ],
  "visual": {
   "use": "ri-options",
   "map": [
    "standard",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.1.3-02",
  "skill": "4.1.3",
  "type": "single",
  "question": "Who controls Reserved Instance and Savings Plans discount sharing for the accounts in an organization?",
  "options": [
   "Each member account's IAM users",
   "The management account",
   "AWS Support",
   "The account that uses the least compute"
  ],
  "answer": [
   1
  ],
  "hint": "The paying account.",
  "explanation": "The management account of an organization can control RI and Savings Plans discount sharing for accounts in the organization.",
  "optionNotes": [
   "Wrong: member users do not control sharing.",
   "Correct: the management account controls sharing.",
   "Wrong: AWS Support does not set sharing.",
   "Wrong: usage does not decide control."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ri-turn-off.html"
  ],
  "visual": {
   "use": "ri-options",
   "map": [
    null,
    "regional",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.1.3-03",
  "skill": "4.1.3",
  "type": "single",
  "question": "When sharing is on, which account gets a Reserved Instance discount first?",
  "options": [
   "The account with the largest bill",
   "The account that owns the commitment",
   "A random member account",
   "The newest account in the organization"
  ],
  "answer": [
   1
  ],
  "hint": "Owners come first.",
  "explanation": "Commitments apply first to the account that owns them. Unused discount can then apply to other eligible accounts.",
  "optionNotes": [
   "Wrong: size of bill is not the rule.",
   "Correct: the owning account benefits first.",
   "Wrong: it is not random.",
   "Wrong: age is not the rule."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ri-turn-off.html"
  ],
  "visual": {
   "use": "ri-options",
   "map": [
    null,
    "zonal",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.1.3-04",
  "skill": "4.1.3",
  "type": "multi",
  "question": "Which TWO are benefits of consolidated billing in AWS Organizations? (Select TWO.)",
  "options": [
   "One bill for multiple accounts",
   "Combined usage that shares volume, RI and Savings Plans discounts",
   "Free EC2 instances for member accounts",
   "Automatic rightsizing of every instance",
   "No charges for data transfer"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Billing benefits only.",
  "explanation": "Consolidated billing gives one bill, easy tracking and combined usage that shares discounts, at no extra fee.",
  "optionNotes": [
   "Correct: one bill.",
   "Correct: combined discounts.",
   "Wrong: instances are still charged.",
   "Wrong: that is Compute Optimizer advice.",
   "Wrong: data transfer is still charged."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html"
  ],
  "visual": {
   "use": "cost-tools",
   "map": [
    "cb",
    "cb",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.1.4-01",
  "skill": "4.1.4",
  "type": "single",
  "question": "A company uploads 10 TB of data from its office to Amazon S3 over the internet. What does AWS charge for this data transfer?",
  "options": [
   "Nothing for data transfer into AWS from the internet",
   "A charge per GB coming in",
   "A fixed fee per upload",
   "A charge for each Availability Zone the data passes"
  ],
  "answer": [
   0
  ],
  "hint": "Inbound from the internet.",
  "explanation": "There is no charge for data transfer from the internet into AWS. Storage and requests are charged separately.",
  "optionNotes": [
   "Correct: inbound transfer from the internet is free.",
   "Wrong: inbound from the internet is not charged.",
   "Wrong: there is no per-upload transfer fee.",
   "Wrong: this is not how transfer is charged."
  ],
  "refs": [
   "https://docs.aws.amazon.com/cur/latest/userguide/cur-data-transfers-charges.html"
  ],
  "visual": {
   "use": "data-transfer",
   "map": [
    "in",
    "out",
    null,
    "az"
   ]
  }
 },
 {
  "id": "clf-q-4.1.4-02",
  "skill": "4.1.4",
  "type": "single",
  "question": "Which data transfer is charged?",
  "options": [
   "Data from the internet into an EC2 instance",
   "Data from an EC2 instance out to the internet",
   "Data coming into a destination Region from another Region",
   "Uploads into Amazon S3 from a browser"
  ],
  "answer": [
   1
  ],
  "hint": "Out is charged.",
  "explanation": "Data transfer from AWS out to the internet is charged. Data coming in from the internet, and data arriving in a destination Region, are not.",
  "optionNotes": [
   "Wrong: inbound is free.",
   "Correct: outbound to the internet is charged.",
   "Wrong: the charge is on the source Region's outbound data.",
   "Wrong: inbound uploads are free."
  ],
  "refs": [
   "https://docs.aws.amazon.com/cur/latest/userguide/cur-data-transfers-charges.html"
  ],
  "visual": {
   "use": "data-transfer",
   "map": [
    "in",
    "out",
    "region",
    "in"
   ]
  }
 },
 {
  "id": "clf-q-4.1.4-03",
  "skill": "4.1.4",
  "type": "single",
  "question": "Data is copied from an S3 bucket in one Region to a bucket in another Region. How is the transfer charged?",
  "options": [
   "Only the data coming into the destination Region is charged.",
   "The data going out of the source Region is charged.",
   "Transfers between Regions are always free.",
   "Both Regions charge the full amount twice."
  ],
  "answer": [
   1
  ],
  "hint": "Look at the source Region.",
  "explanation": "For transfers between Regions, there is no charge for the data coming into the destination Region; the charge is for data going out of the source Region.",
  "optionNotes": [
   "Wrong: inbound to the destination is free.",
   "Correct: the source Region's outbound data is charged.",
   "Wrong: they are not free.",
   "Wrong: only the outbound side is charged."
  ],
  "refs": [
   "https://docs.aws.amazon.com/cur/latest/userguide/cur-data-transfers-charges.html"
  ],
  "visual": {
   "use": "data-transfer",
   "map": [
    "region",
    "region",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.1.4-04",
  "skill": "4.1.4",
  "type": "multi",
  "question": "Which TWO design choices can lower data transfer costs? (Select TWO.)",
  "options": [
   "Keep components that talk a lot in the same Region",
   "Use Amazon CloudFront to cache content close to users",
   "Spread chatty components across many Regions",
   "Send all traffic through a different Region first",
   "Turn off S3 default encryption"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Fewer and shorter trips for data.",
  "explanation": "Keeping chatty components together avoids cross-Region charges, and caching with CloudFront reduces repeated transfers from the origin.",
  "optionNotes": [
   "Correct: avoids cross-Region transfer.",
   "Correct: caching reduces repeated transfers.",
   "Wrong: cross-Region traffic is charged.",
   "Wrong: extra hops add transfer.",
   "Wrong: encryption does not affect transfer charges."
  ],
  "refs": [
   "https://docs.aws.amazon.com/cur/latest/userguide/cur-data-transfers-charges.html"
  ],
  "visual": {
   "use": "data-transfer",
   "map": [
    "region",
    "out",
    "region",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.1.5-01",
  "skill": "4.1.5",
  "type": "single",
  "question": "Which storage class requires a minimum storage duration and charges retrieval fees, which makes it best for rarely accessed data?",
  "options": [
   "S3 Standard",
   "S3 Glacier Flexible Retrieval",
   "An EBS volume",
   "Instance store"
  ],
  "answer": [
   1
  ],
  "hint": "Archive classes have these rules.",
  "explanation": "The S3 Glacier storage classes require minimum storage durations and retrieval fees, which makes them most effective for rarely accessed data.",
  "optionNotes": [
   "Wrong: Standard is for frequent access.",
   "Correct: Glacier classes have minimum durations and retrieval fees.",
   "Wrong: EBS is block storage priced differently.",
   "Wrong: instance store comes with the instance."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html"
  ],
  "visual": {
   "use": "s3-classes",
   "map": [
    "standard",
    "glacierfr",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.1.5-02",
  "skill": "4.1.5",
  "type": "single",
  "question": "A team stores small files of 10 KB in S3 Standard-IA. What should it know about the cost?",
  "options": [
   "Objects smaller than 128 KB are charged as 128 KB in Standard-IA.",
   "Small files are stored for free in every infrequent access class.",
   "Standard-IA has no minimum storage duration for any object.",
   "Standard-IA charges only for the data transferred into S3."
  ],
  "answer": [
   0
  ],
  "hint": "IA classes have minimums.",
  "explanation": "Standard-IA and One Zone-IA suit objects larger than 128 KB stored for at least 30 days. Smaller objects are charged as 128 KB, and early deletion has a charge.",
  "optionNotes": [
   "Correct: small objects are charged as 128 KB.",
   "Wrong: storage is charged.",
   "Wrong: there is a 30-day minimum.",
   "Wrong: inbound transfer is free."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html"
  ],
  "visual": {
   "use": "s3-classes",
   "map": [
    "ia",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.1.5-03",
  "skill": "4.1.5",
  "type": "single",
  "question": "Which factors affect the cost of storing data in Amazon S3?",
  "options": [
   "Amount stored, storage class, requests and data transfer out",
   "Only the number of buckets that the account has created",
   "Only the time zone of the Region where the bucket lives",
   "The number of IAM users in the account"
  ],
  "answer": [
   0
  ],
  "hint": "Several factors add up.",
  "explanation": "S3 cost depends on how much is stored and in which class, on requests and retrievals, and on data transfer out.",
  "optionNotes": [
   "Correct: these factors drive S3 cost.",
   "Wrong: bucket count is not the main factor.",
   "Wrong: time zones do not matter.",
   "Wrong: IAM users are not a storage cost."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html",
   "https://docs.aws.amazon.com/cur/latest/userguide/cur-data-transfers-charges.html"
  ],
  "visual": {
   "use": "s3-classes",
   "map": [
    "standard",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.1.5-04",
  "skill": "4.1.5",
  "type": "multi",
  "question": "A company wants old objects to cost less over time without doing anything manually. Which TWO options help? (Select TWO.)",
  "options": [
   "An S3 Lifecycle rule that transitions objects to cheaper classes",
   "S3 Intelligent-Tiering",
   "Moving the objects to instance store",
   "Buying a larger EBS volume",
   "Creating more IAM users"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Rules or automatic tiering.",
  "explanation": "Lifecycle rules move objects to cheaper classes on a schedule, and Intelligent-Tiering moves objects automatically based on access.",
  "optionNotes": [
   "Correct: lifecycle transitions lower cost.",
   "Correct: automatic tiering lowers cost.",
   "Wrong: instance store is temporary.",
   "Wrong: EBS is block storage.",
   "Wrong: IAM users do not affect storage."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html",
   "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html"
  ],
  "visual": {
   "use": "s3-classes",
   "map": [
    "ia",
    "it",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.2.1-01",
  "skill": "4.2.1",
  "type": "single",
  "question": "A finance team wants an email when forecasted monthly spend will pass 2,000 USD. Which service fits?",
  "options": [
   "AWS Budgets",
   "AWS Cost Explorer",
   "AWS Pricing Calculator",
   "AWS Artifact"
  ],
  "answer": [
   0
  ],
  "hint": "Alerts on actual or forecasted spend.",
  "explanation": "AWS Budgets tracks cost and usage and can alert on actual or forecasted spend, by email or Amazon SNS, and even apply actions.",
  "optionNotes": [
   "Correct: Budgets sends alerts.",
   "Wrong: Cost Explorer analyzes costs; it does not set budget alerts.",
   "Wrong: the calculator estimates before you build.",
   "Wrong: Artifact provides compliance reports."
  ],
  "refs": [
   "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html"
  ],
  "visual": {
   "use": "cost-tools",
   "map": [
    "budgets",
    "ce",
    "calc",
    null
   ]
  }
 },
 {
  "id": "clf-q-4.2.1-02",
  "skill": "4.2.1",
  "type": "single",
  "question": "A manager wants to see which services drove cost increases over the last six months, with graphs and a forecast. Which tool fits?",
  "options": [
   "AWS Budgets",
   "AWS Cost Explorer",
   "AWS Pricing Calculator",
   "AWS Trusted Advisor"
  ],
  "answer": [
   1
  ],
  "hint": "View and analyze past costs.",
  "explanation": "AWS Cost Explorer lets you view and analyze costs and usage, including past months and a forecast.",
  "optionNotes": [
   "Wrong: Budgets alerts against targets.",
   "Correct: Cost Explorer analyzes cost trends.",
   "Wrong: the calculator estimates planned costs.",
   "Wrong: Trusted Advisor gives best-practice checks."
  ],
  "refs": [
   "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html"
  ],
  "visual": {
   "use": "cost-tools",
   "map": [
    "budgets",
    "ce",
    "calc",
    null
   ]
  }
 },
 {
  "id": "clf-q-4.2.1-03",
  "skill": "4.2.1",
  "type": "single",
  "question": "Where can a company see recommendations for how much Savings Plans commitment to buy, based on its usage?",
  "options": [
   "AWS Cost Explorer",
   "AWS Artifact",
   "Amazon CloudWatch Logs",
   "AWS Config"
  ],
  "answer": [
   0
  ],
  "hint": "Savings Plans are managed from a cost tool.",
  "explanation": "Cost Explorer shows recommended Savings Plans commitments and lets you purchase and manage plans.",
  "optionNotes": [
   "Correct: Cost Explorer gives Savings Plans recommendations.",
   "Wrong: Artifact holds reports.",
   "Wrong: Logs store log data.",
   "Wrong: Config records configurations."
  ],
  "refs": [
   "https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html",
   "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html"
  ],
  "visual": {
   "use": "cost-tools",
   "map": [
    "ce",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.2.1-04",
  "skill": "4.2.1",
  "type": "multi",
  "question": "Which TWO can AWS Budgets do? (Select TWO.)",
  "options": [
   "Alert when actual or forecasted cost passes a threshold",
   "Track Reserved Instance or Savings Plans utilization",
   "Lower the price of every service automatically",
   "Estimate the cost of an architecture before it is built",
   "Download SOC reports"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Budgets track and alert.",
  "explanation": "AWS Budgets tracks costs and usage, alerts on actual or forecasted spend, and monitors RI and Savings Plans utilization and coverage.",
  "optionNotes": [
   "Correct: cost alerts.",
   "Correct: utilization and coverage tracking.",
   "Wrong: it does not change prices.",
   "Wrong: that is the Pricing Calculator.",
   "Wrong: that is AWS Artifact."
  ],
  "refs": [
   "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html"
  ],
  "visual": {
   "use": "cost-tools",
   "map": [
    "budgets",
    "budgets",
    null,
    "calc",
    null
   ]
  }
 },
 {
  "id": "clf-q-4.2.2-01",
  "skill": "4.2.2",
  "type": "single",
  "question": "Before building anything, a startup wants to estimate the monthly cost of a web app on AWS. Which tool fits?",
  "options": [
   "AWS Pricing Calculator",
   "AWS Cost Explorer",
   "AWS Budgets",
   "AWS Cost and Usage Reports"
  ],
  "answer": [
   0
  ],
  "hint": "Planning before building.",
  "explanation": "AWS Pricing Calculator is a free web tool to create cost estimates and model solutions before building them.",
  "optionNotes": [
   "Correct: the calculator estimates planned costs.",
   "Wrong: Cost Explorer needs past usage.",
   "Wrong: Budgets tracks spend against targets.",
   "Wrong: CUR reports actual usage."
  ],
  "refs": [
   "https://docs.aws.amazon.com/pricing-calculator/latest/userguide/what-is-pricing-calculator.html"
  ],
  "visual": {
   "use": "cost-tools",
   "map": [
    "calc",
    "ce",
    "budgets",
    "cur"
   ]
  }
 },
 {
  "id": "clf-q-4.2.2-02",
  "skill": "4.2.2",
  "type": "single",
  "question": "Which statement about AWS Pricing Calculator is true?",
  "options": [
   "It is free and shows the calculations behind each estimate.",
   "It charges a small fee for each estimate that is saved or shared.",
   "It only works after resources are deployed and running.",
   "It sends budget alerts by email."
  ],
  "answer": [
   0
  ],
  "hint": "A free planning tool.",
  "explanation": "AWS Pricing Calculator is free, and you can review the calculations behind your estimates.",
  "optionNotes": [
   "Correct: it is free and transparent.",
   "Wrong: it is free.",
   "Wrong: it works before you build.",
   "Wrong: that is AWS Budgets."
  ],
  "refs": [
   "https://docs.aws.amazon.com/pricing-calculator/latest/userguide/what-is-pricing-calculator.html"
  ],
  "visual": {
   "use": "cost-tools",
   "map": [
    "calc",
    null,
    null,
    "budgets"
   ]
  }
 },
 {
  "id": "clf-q-4.2.2-03",
  "skill": "4.2.2",
  "type": "single",
  "question": "A company compares two designs: EC2 with RDS, or Lambda with DynamoDB. How can it compare their expected costs?",
  "options": [
   "Create two estimates in AWS Pricing Calculator",
   "Wait for the first bill of each design",
   "Look at Cost Explorer for services not used yet",
   "Ask for an AWS Artifact report"
  ],
  "answer": [
   0
  ],
  "hint": "Model before building.",
  "explanation": "The Pricing Calculator lets you model solutions and explore price points before building them, so designs can be compared.",
  "optionNotes": [
   "Correct: estimates compare designs.",
   "Wrong: waiting for bills is slow and costly.",
   "Wrong: Cost Explorer shows only actual usage.",
   "Wrong: Artifact holds compliance reports."
  ],
  "refs": [
   "https://docs.aws.amazon.com/pricing-calculator/latest/userguide/what-is-pricing-calculator.html"
  ],
  "visual": {
   "use": "cost-tools",
   "map": [
    "calc",
    null,
    "ce",
    null
   ]
  }
 },
 {
  "id": "clf-q-4.2.2-04",
  "skill": "4.2.2",
  "type": "multi",
  "question": "Which TWO are use cases of AWS Pricing Calculator? (Select TWO.)",
  "options": [
   "Model a solution before building it",
   "Find cost saving opportunities in a planned design",
   "Track actual spend against a monthly target",
   "Analyze last month's bill by service",
   "Download the detailed line items of the bill"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Planning use cases.",
  "explanation": "The calculator models solutions, explores prices, plans spend and finds saving opportunities. Tracking spend is Budgets; analysis is Cost Explorer; line items are CUR.",
  "optionNotes": [
   "Correct: a calculator use case.",
   "Correct: a calculator use case.",
   "Wrong: that is AWS Budgets.",
   "Wrong: that is Cost Explorer.",
   "Wrong: that is the Cost and Usage Report."
  ],
  "refs": [
   "https://docs.aws.amazon.com/pricing-calculator/latest/userguide/what-is-pricing-calculator.html"
  ],
  "visual": {
   "use": "cost-tools",
   "map": [
    "calc",
    "calc",
    "budgets",
    "ce",
    "cur"
   ]
  }
 },
 {
  "id": "clf-q-4.2.3-01",
  "skill": "4.2.3",
  "type": "single",
  "question": "In AWS Organizations, which account pays the charges of all member accounts?",
  "options": [
   "The management account",
   "Each member account separately",
   "The account with the most users",
   "AWS Support"
  ],
  "answer": [
   0
  ],
  "hint": "One payer.",
  "explanation": "Every organization has a management account that pays the charges of all member accounts.",
  "optionNotes": [
   "Correct: the management account pays.",
   "Wrong: consolidated billing gives one payer.",
   "Wrong: users do not decide this.",
   "Wrong: AWS Support does not pay."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html"
  ],
  "visual": {
   "use": "cost-tools",
   "map": [
    "cb",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.2.3-02",
  "skill": "4.2.3",
  "type": "single",
  "question": "What does consolidated billing cost?",
  "options": [
   "Nothing; it is offered at no additional cost",
   "A fee per member account",
   "A percentage of the total bill",
   "A one-time setup fee"
  ],
  "answer": [
   0
  ],
  "hint": "No extra fee.",
  "explanation": "Consolidated billing is offered at no additional cost.",
  "optionNotes": [
   "Correct: it has no extra fee.",
   "Wrong: there is no per-account fee.",
   "Wrong: there is no percentage fee.",
   "Wrong: there is no setup fee."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html"
  ],
  "visual": {
   "use": "cost-tools",
   "map": [
    "cb",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.2.3-03",
  "skill": "4.2.3",
  "type": "single",
  "question": "Two accounts each use a small amount of S3. Why might their combined bill be lower in one organization?",
  "options": [
   "Combined usage can reach lower volume pricing tiers.",
   "S3 is free for organizations.",
   "Member accounts never pay for any storage they use in S3.",
   "Organizations remove all data transfer charges for member accounts."
  ],
  "answer": [
   0
  ],
  "hint": "Usage is added together.",
  "explanation": "Consolidated billing combines usage across accounts, which shares volume pricing discounts.",
  "optionNotes": [
   "Correct: combined usage reaches volume tiers.",
   "Wrong: S3 is not free.",
   "Wrong: the management account pays for storage.",
   "Wrong: transfer is still charged."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html"
  ],
  "visual": {
   "use": "cost-tools",
   "map": [
    "cb",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.2.3-04",
  "skill": "4.2.3",
  "type": "multi",
  "question": "Which TWO help a company allocate costs to teams when it uses many accounts? (Select TWO.)",
  "options": [
   "A separate member account for each team, with consolidated billing",
   "Cost allocation tags on resources",
   "One shared root user for all teams",
   "Turning off all billing alerts",
   "Using only On-Demand Instances"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Accounts and tags both group costs.",
  "explanation": "Separate accounts and cost allocation tags let costs be tracked by team, while consolidated billing keeps one bill.",
  "optionNotes": [
   "Correct: accounts group costs by team.",
   "Correct: tags group costs.",
   "Wrong: a shared root user is unsafe and not a cost tool.",
   "Wrong: alerts help control costs.",
   "Wrong: purchase options do not allocate costs."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html",
   "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html"
  ],
  "visual": {
   "use": "cost-tools",
   "map": [
    "cb",
    "tags",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.2.4-01",
  "skill": "4.2.4",
  "type": "multi",
  "question": "Which TWO types of cost allocation tags does AWS provide? (Select TWO.)",
  "options": [
   "AWS-generated tags",
   "User-defined tags",
   "Region tags",
   "Password tags",
   "Encryption tags"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "One set from AWS, one from you.",
  "explanation": "AWS provides AWS-generated tags and user-defined tags. Both must be activated before they appear in Cost Explorer or cost allocation reports.",
  "optionNotes": [
   "Correct: a type of cost allocation tag.",
   "Correct: a type of cost allocation tag.",
   "Wrong: not a tag type.",
   "Wrong: not a tag type.",
   "Wrong: not a tag type."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html"
  ],
  "visual": {
   "use": "cost-tools",
   "map": [
    "tags",
    "tags",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.2.4-02",
  "skill": "4.2.4",
  "type": "single",
  "question": "A team added the tag Project=Apollo to its resources, but the tag does not show up in Cost Explorer. What is missing?",
  "options": [
   "The tag must be activated as a cost allocation tag.",
   "Tags only work for resources in the us-east-1 Region.",
   "The root user must delete and re-create the tagged resources.",
   "Tags cannot be used for costs."
  ],
  "answer": [
   0
  ],
  "hint": "Tags must be turned on for billing.",
  "explanation": "Both AWS-generated and user-defined tags must be activated before they appear in Cost Explorer or a cost allocation report.",
  "optionNotes": [
   "Correct: activation is required.",
   "Wrong: tags work in all Regions.",
   "Wrong: resources do not need re-creating.",
   "Wrong: tags are used for cost allocation."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html"
  ],
  "visual": {
   "use": "cost-tools",
   "map": [
    "tags",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.2.4-03",
  "skill": "4.2.4",
  "type": "single",
  "question": "A finance team needs the most detailed cost and usage data, line by line, delivered to an S3 bucket for its own analysis tools. Which feature fits?",
  "options": [
   "AWS Cost and Usage Reports (CUR)",
   "AWS Budgets alerts",
   "AWS Pricing Calculator",
   "The AWS Health Dashboard"
  ],
  "answer": [
   0
  ],
  "hint": "Most comprehensive data.",
  "explanation": "AWS Cost and Usage Reports contain the most comprehensive cost and usage data and are delivered to an S3 bucket you own.",
  "optionNotes": [
   "Correct: CUR is the most detailed report.",
   "Wrong: Budgets alerts on thresholds.",
   "Wrong: the calculator estimates.",
   "Wrong: Health shows service events."
  ],
  "refs": [
   "https://docs.aws.amazon.com/cur/latest/userguide/what-is-cur.html"
  ],
  "visual": {
   "use": "cost-tools",
   "map": [
    "cur",
    "budgets",
    "calc",
    null
   ]
  }
 },
 {
  "id": "clf-q-4.2.4-04",
  "skill": "4.2.4",
  "type": "single",
  "question": "How do cost allocation tags relate to billing reports?",
  "options": [
   "Activated tags can be used to group costs in Cost Explorer and cost allocation reports.",
   "Tags replace the monthly bill with a separate invoice for each tag value that is in use.",
   "Tags make resources free.",
   "Tags are only shown in AWS Artifact reports for auditors."
  ],
  "answer": [
   0
  ],
  "hint": "Tags organize costs.",
  "explanation": "After activation, cost allocation tags help organize and track costs in Cost Explorer and cost allocation reports, such as by project.",
  "optionNotes": [
   "Correct: activated tags group costs in reports.",
   "Wrong: the bill still exists.",
   "Wrong: tags do not change prices.",
   "Wrong: Artifact holds compliance reports."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html",
   "https://docs.aws.amazon.com/cur/latest/userguide/what-is-cur.html"
  ],
  "visual": {
   "use": "cost-tools",
   "map": [
    "tags",
    null,
    null,
    null
   ]
  }
 }
]);
