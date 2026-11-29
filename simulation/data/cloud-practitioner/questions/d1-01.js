addQuestions([
 {
  "id": "clf-q-1.1.1-01",
  "skill": "1.1.1",
  "type": "single",
  "question": "A startup based in Brazil wants to offer its app to customers in Japan next month. It does not want to build or rent a data center in Japan. Which advantage of cloud computing does this use?",
  "options": [
   "Go global in minutes by deploying the app in an AWS Region close to the new customers.",
   "Benefit from massive economies of scale because AWS pools usage from many customers.",
   "Trade fixed expense for variable expense by paying only for what it uses each month.",
   "Stop guessing capacity by scaling the number of servers up and down as the demand of its users changes."
  ],
  "answer": [
   0
  ],
  "hint": "The need is about reaching a new geography quickly.",
  "explanation": "AWS Regions around the world let a company deploy close to new users in a few clicks, which lowers latency without building a data center. The other answers are real advantages, but they do not describe reaching a new country.",
  "optionNotes": [
   "Correct: deploying in a nearby Region is how AWS lets you go global quickly.",
   "Wrong: true advantage, but it is about price, not reach.",
   "Wrong: true advantage, but it is about how you pay.",
   "Wrong: true advantage, but it is about capacity, not location."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html",
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/global-infrastructure.html"
  ],
  "visual": {
   "use": "cloud-advantages",
   "map": [
    "global",
    "scale",
    "fixed2var",
    "capacity"
   ]
  }
 },
 {
  "id": "clf-q-1.1.1-02",
  "skill": "1.1.1",
  "type": "single",
  "question": "In its own data center, a team waits about eight weeks for new servers. After moving to AWS, what changes about getting new compute capacity?",
  "options": [
   "AWS ships physical servers to the team's office within one week of the order.",
   "The team can create the resources itself in minutes and start working the same day.",
   "The team must still request capacity eight weeks ahead, but through AWS Support instead.",
   "Faster delivery is only possible after the team signs a three-year hardware contract."
  ],
  "answer": [
   1
  ],
  "hint": "Think about who provisions resources in the cloud and how long it takes.",
  "explanation": "In the cloud, new IT resources are a click or an API call away, so the time to get them drops from weeks to minutes. This speed is part of the agility advantage of cloud computing.",
  "optionNotes": [
   "Wrong: AWS does not ship servers to customer offices for normal cloud use.",
   "Correct: self-service provisioning takes minutes.",
   "Wrong: no advance request is needed for ordinary capacity.",
   "Wrong: no contract is needed to launch resources on demand."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  ],
  "visual": {
   "use": "cloud-advantages",
   "map": [
    null,
    "agility",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-1.1.1-03",
  "skill": "1.1.1",
  "type": "single",
  "question": "A media company has viewers on three continents and wants low latency for all of them. Which use of the AWS global infrastructure fits best?",
  "options": [
   "Run every server in one Availability Zone so that the whole system is in a single place.",
   "Use one larger EC2 instance type in a single Region to answer requests faster.",
   "Deploy the application in several AWS Regions, each one close to a group of viewers.",
   "Move the database back to an on-premises data center in the company's home country."
  ],
  "answer": [
   2
  ],
  "hint": "Latency depends mostly on the distance between users and the application.",
  "explanation": "Each AWS Region is a separate geographic area. Deploying in Regions near each group of users shortens the network distance and gives everyone lower latency.",
  "optionNotes": [
   "Wrong: one Availability Zone is in one place, far from most viewers.",
   "Wrong: a bigger instance does not shorten the distance to users.",
   "Correct: Regions close to users reduce latency.",
   "Wrong: an on-premises database is far from viewers on other continents."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/global-infrastructure.html",
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  ],
  "visual": {
   "use": "cloud-advantages",
   "map": [
    null,
    null,
    "global",
    null
   ]
  }
 },
 {
  "id": "clf-q-1.1.1-04",
  "skill": "1.1.1",
  "type": "multi",
  "question": "Which TWO are benefits of the AWS global infrastructure for a growing company? (Select TWO.)",
  "options": [
   "It can deploy applications in Regions close to its customers to reduce latency.",
   "It can launch in a new country in minutes without building a data center there.",
   "All Regions share one power grid, which lowers the price of every service.",
   "Availability Zones remove the need for the company to keep any backups.",
   "Every edge location runs the full set of AWS services for local processing."
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Look for reach and speed; check the other options for claims that are too strong.",
  "explanation": "The global infrastructure gives reach (Regions near customers) and speed (no data center to build). Regions are independent, not on one power grid; Availability Zones improve availability but do not replace backups; edge locations run a limited set of services such as content delivery.",
  "optionNotes": [
   "Correct: Regions near users lower latency.",
   "Correct: you deploy in an existing Region instead of building.",
   "Wrong: Regions are isolated from each other, not on a shared grid.",
   "Wrong: you still need backups to recover from deletion or corruption.",
   "Wrong: edge locations offer a limited set of services, not all of them."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/global-infrastructure.html",
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  ],
  "visual": {
   "use": "cloud-advantages",
   "map": [
    "global",
    "agility",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-1.1.2-01",
  "skill": "1.1.2",
  "type": "single",
  "question": "An online store's traffic triples during a holiday sale and returns to normal a week later. Which cloud characteristic lets the store match capacity to demand and stop paying for the extra capacity afterward?",
  "options": [
   "High availability",
   "Elasticity",
   "Agility",
   "Durability"
  ],
  "answer": [
   1
  ],
  "hint": "Which word means capacity grows and shrinks with demand?",
  "explanation": "Elasticity is the ability to add resources when demand rises and remove them when it falls, so you pay only for what you use at each moment.",
  "optionNotes": [
   "Wrong: high availability is about surviving failures, not following demand.",
   "Correct: elasticity follows demand up and down.",
   "Wrong: agility is about how fast teams can try and change things.",
   "Wrong: durability is about not losing stored data."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  ],
  "visual": {
   "use": "cloud-traits",
   "map": [
    "ha",
    "elastic",
    "agile",
    null
   ]
  }
 },
 {
  "id": "clf-q-1.1.2-02",
  "skill": "1.1.2",
  "type": "single",
  "question": "A clinic's booking application must keep working if one data center has a power failure. Which design provides high availability?",
  "options": [
   "Run one larger instance with more memory in a single Availability Zone.",
   "Take a snapshot of the instance every night and restore it by hand in another zone after a failure.",
   "Run copies of the application in two or more Availability Zones behind a load balancer.",
   "Increase the instance size so that it can handle more users at the same time."
  ],
  "answer": [
   2
  ],
  "hint": "The failure is a whole data center. Where must the second copy run?",
  "explanation": "Availability Zones are physically separate, with independent power and networking. Running copies in at least two of them, with a load balancer in front, keeps the application up when one zone has a problem.",
  "optionNotes": [
   "Wrong: one instance in one zone fails with that zone.",
   "Wrong: a manual restore means downtime, so it is not highly available.",
   "Correct: copies in separate Availability Zones survive the loss of one.",
   "Wrong: a bigger instance is still a single point of failure."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html"
  ],
  "visual": {
   "use": "cloud-traits",
   "map": [
    null,
    null,
    "ha",
    null
   ]
  }
 },
 {
  "id": "clf-q-1.1.2-03",
  "skill": "1.1.2",
  "type": "single",
  "question": "Which example best describes agility in the AWS Cloud?",
  "options": [
   "The application keeps running when one Availability Zone has an outage.",
   "Developers try a new idea on resources they create in minutes and delete when the test ends.",
   "The number of servers grows automatically when the number of visitors rises.",
   "Stored files are copied automatically to several devices so that they are not lost if one disk fails."
  ],
  "answer": [
   1
  ],
  "hint": "Agility is about the speed of the people and the business.",
  "explanation": "Agility means teams can get resources quickly, experiment at low cost and throw away what does not work. The other options describe high availability, elasticity and durability.",
  "optionNotes": [
   "Wrong: that is high availability.",
   "Correct: fast, cheap experiments are agility.",
   "Wrong: that is elasticity.",
   "Wrong: that is durability."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  ],
  "visual": {
   "use": "cloud-traits",
   "map": [
    "ha",
    "agile",
    "elastic",
    null
   ]
  }
 },
 {
  "id": "clf-q-1.1.2-04",
  "skill": "1.1.2",
  "type": "multi",
  "question": "A company replaces a fixed fleet of servers, sized for its yearly peak, with an Auto Scaling group on AWS. Which TWO advantages does it gain? (Select TWO.)",
  "options": [
   "Capacity follows demand: instances are added at peaks and removed when traffic is low.",
   "The company stops paying for idle servers that were sized for the busiest day of the year.",
   "AWS takes over writing and testing the company's application code.",
   "The instances no longer need operating system security patches.",
   "All data on the instances is encrypted with customer managed keys automatically."
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Auto scaling changes how much capacity runs at a time, and therefore what you pay.",
  "explanation": "Auto scaling gives elasticity: capacity follows demand, so the company no longer pays for peak-sized servers all year. It does not change who writes the code, who patches EC2 operating systems (the customer) or how data is encrypted.",
  "optionNotes": [
   "Correct: that is elasticity.",
   "Correct: you stop paying for capacity you do not use.",
   "Wrong: the application stays the customer's responsibility.",
   "Wrong: patching the guest operating system on EC2 stays the customer's job.",
   "Wrong: auto scaling does not configure encryption."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  ],
  "visual": {
   "use": "cloud-traits",
   "map": [
    "elastic",
    "elastic",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-1.2.1-01",
  "skill": "1.2.1",
  "type": "single",
  "question": "Which pillar of the AWS Well-Architected Framework focuses on running systems that deliver business value at the lowest price point?",
  "options": [
   "Cost optimization",
   "Performance efficiency",
   "Operational excellence",
   "Sustainability"
  ],
  "answer": [
   0
  ],
  "hint": "Look for the pillar defined by price.",
  "explanation": "Cost optimization is the ability to run systems that deliver business value at the lowest price point.",
  "optionNotes": [
   "Correct: its definition is about the lowest price point.",
   "Wrong: this pillar is about using resources efficiently to meet requirements.",
   "Wrong: this pillar is about running workloads and improving processes.",
   "Wrong: this pillar is about reducing energy and resource use."
  ],
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html"
  ],
  "visual": {
   "use": "wa-pillars",
   "map": [
    "cost",
    "perf",
    "opex",
    "sustain"
   ]
  }
 },
 {
  "id": "clf-q-1.2.1-02",
  "skill": "1.2.1",
  "type": "single",
  "question": "A company wants to reduce the energy its workloads use and the total amount of resources it provisions. Which Well-Architected pillar covers this goal?",
  "options": [
   "Reliability",
   "Sustainability",
   "Cost optimization",
   "Security"
  ],
  "answer": [
   1
  ],
  "hint": "Energy and environmental impact have their own pillar.",
  "explanation": "The sustainability pillar is about continually improving sustainability impacts by reducing energy consumption and increasing efficiency, using fewer resources for the same work.",
  "optionNotes": [
   "Wrong: reliability is about working correctly and recovering from failures.",
   "Correct: sustainability targets energy and resource use.",
   "Wrong: cost may fall too, but energy impact is the sustainability pillar.",
   "Wrong: security protects data, systems and assets."
  ],
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html"
  ],
  "visual": {
   "use": "wa-pillars",
   "map": [
    "reliability",
    "sustain",
    "cost",
    "security"
   ]
  }
 },
 {
  "id": "clf-q-1.2.1-03",
  "skill": "1.2.1",
  "type": "multi",
  "question": "Which THREE are pillars of the AWS Well-Architected Framework? (Select THREE.)",
  "options": [
   "Reliability",
   "Sustainability",
   "Operational excellence",
   "Scalability",
   "Elasticity",
   "Availability"
  ],
  "answer": [
   0,
   1,
   2
  ],
  "hint": "There are six pillars. Three of these words are qualities, not pillar names.",
  "explanation": "The six pillars are operational excellence, security, reliability, performance efficiency, cost optimization and sustainability. Scalability, elasticity and availability are qualities discussed inside the pillars, not pillars themselves.",
  "optionNotes": [
   "Correct: a pillar.",
   "Correct: a pillar.",
   "Correct: a pillar.",
   "Wrong: a quality, not a pillar name.",
   "Wrong: a quality, not a pillar name.",
   "Wrong: part of reliability, not a pillar name."
  ],
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html"
  ],
  "visual": {
   "use": "wa-pillars",
   "map": [
    "reliability",
    "sustain",
    "opex",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-1.2.1-04",
  "skill": "1.2.1",
  "type": "single",
  "question": "Which Well-Architected pillar covers the ability of a workload to perform its function correctly and consistently when expected, including recovering from failures?",
  "options": [
   "Performance efficiency",
   "Operational excellence",
   "Reliability",
   "Security"
  ],
  "answer": [
   2
  ],
  "hint": "Correct and consistent function over the whole lifecycle.",
  "explanation": "The reliability pillar covers a workload doing its intended function correctly and consistently, and the ability to operate and test it through its lifecycle, including recovery from failures.",
  "optionNotes": [
   "Wrong: this pillar is about efficient use of resources.",
   "Wrong: this pillar is about running and improving operations.",
   "Correct: reliability is about consistent, correct function and recovery.",
   "Wrong: security is about protecting data and systems."
  ],
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html"
  ],
  "visual": {
   "use": "wa-pillars",
   "map": [
    "perf",
    "opex",
    "reliability",
    "security"
   ]
  }
 },
 {
  "id": "clf-q-1.2.2-01",
  "skill": "1.2.2",
  "type": "single",
  "question": "A team keeps response times under 100 ms as traffic grows by choosing the resource types that best fit the load and reviewing them as new options appear. Which pillar does this practice belong to?",
  "options": [
   "Cost optimization",
   "Performance efficiency",
   "Reliability",
   "Sustainability"
  ],
  "answer": [
   1
  ],
  "hint": "Meeting requirements efficiently as demand and technology change.",
  "explanation": "Performance efficiency is the ability to use computing resources efficiently to meet system requirements and to keep that efficiency as demand changes and technologies evolve.",
  "optionNotes": [
   "Wrong: cost optimization is about the lowest price point, not response time.",
   "Correct: efficient resources that keep meeting requirements is performance efficiency.",
   "Wrong: reliability is about correct function and recovery.",
   "Wrong: sustainability is about energy and resource use."
  ],
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html"
  ],
  "visual": {
   "use": "wa-pillars",
   "map": [
    "cost",
    "perf",
    "reliability",
    "sustain"
   ]
  }
 },
 {
  "id": "clf-q-1.2.2-02",
  "skill": "1.2.2",
  "type": "single",
  "question": "Which activity belongs to the operational excellence pillar rather than the security pillar?",
  "options": [
   "Making small, frequent, reversible changes and learning from operational events.",
   "Granting each user only the permissions needed for the job.",
   "Encrypting data at rest with keys managed in AWS KMS.",
   "Detecting suspicious API activity in the account."
  ],
  "answer": [
   0
  ],
  "hint": "Three options protect data and access. One improves how the team runs the workload.",
  "explanation": "Operational excellence is about running workloads well and continuously improving processes, for example small reversible changes and learning from events. Least privilege, encryption and threat detection are security practices.",
  "optionNotes": [
   "Correct: running and improving operations is operational excellence.",
   "Wrong: least privilege is security.",
   "Wrong: encryption is security.",
   "Wrong: threat detection is security."
  ],
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html"
  ],
  "visual": {
   "use": "wa-pillars",
   "map": [
    "opex",
    "security",
    "security",
    "security"
   ]
  }
 },
 {
  "id": "clf-q-1.2.2-03",
  "skill": "1.2.2",
  "type": "single",
  "question": "A design review finds that a production database runs in a single Availability Zone with no standby. Under which pillar should this finding be recorded?",
  "options": [
   "Reliability",
   "Cost optimization",
   "Operational excellence",
   "Sustainability"
  ],
  "answer": [
   0
  ],
  "hint": "What happens to the workload if that zone fails?",
  "explanation": "A single-zone database with no standby cannot keep working when the zone fails, so the finding belongs to reliability.",
  "optionNotes": [
   "Correct: the risk is losing the workload's function in a failure.",
   "Wrong: the finding is about failure, not price.",
   "Wrong: it is about the design's ability to survive failure, not operating processes.",
   "Wrong: it is not about energy use."
  ],
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html"
  ],
  "visual": {
   "use": "wa-pillars",
   "map": [
    "reliability",
    "cost",
    "opex",
    "sustain"
   ]
  }
 },
 {
  "id": "clf-q-1.2.2-04",
  "skill": "1.2.2",
  "type": "single",
  "question": "Which statement about trade-offs between Well-Architected pillars matches AWS guidance?",
  "options": [
   "Every pillar must always get exactly equal weight in every design, whatever the business needs or the environment.",
   "Trade-offs depend on the business context, but security and operational excellence are generally not traded off.",
   "Cost optimization always wins, so the cheapest design is the best design.",
   "Sustainability is optional and is never weighed against the other pillars."
  ],
  "answer": [
   1
  ],
  "hint": "AWS says the business context drives trade-offs, with two exceptions.",
  "explanation": "AWS says you make trade-offs between pillars based on business context, for example lower cost and reliability in development, or higher reliability at higher cost for critical systems. Security and operational excellence are generally not traded off.",
  "optionNotes": [
   "Wrong: AWS describes trade-offs based on business context.",
   "Correct: this matches the framework's guidance.",
   "Wrong: the cheapest design can fail reliability or security needs.",
   "Wrong: sustainability is a pillar weighed like the others."
  ],
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html"
  ],
  "visual": {
   "use": "wa-pillars",
   "map": [
    null,
    "security",
    "cost",
    "sustain"
   ]
  }
 },
 {
  "id": "clf-q-1.3.1-01",
  "skill": "1.3.1",
  "type": "single",
  "question": "Which AWS Cloud Adoption Framework (AWS CAF) perspective helps ensure that cloud investments accelerate business outcomes, with the CEO and CFO as common stakeholders?",
  "options": [
   "Platform",
   "Operations",
   "Business",
   "People"
  ],
  "answer": [
   2
  ],
  "hint": "The stakeholders are business leaders.",
  "explanation": "The Business perspective helps ensure cloud investments accelerate digital transformation and business outcomes. Its common stakeholders include the CEO, CFO, COO and CIO.",
  "optionNotes": [
   "Wrong: Platform is for the CTO, architects and engineers.",
   "Wrong: Operations is for infrastructure and operations leaders.",
   "Correct: the Business perspective links cloud spending to outcomes.",
   "Wrong: People is about culture, skills and organization."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html"
  ],
  "visual": {
   "use": "caf-perspectives",
   "map": [
    "platform",
    "operations",
    "business",
    "people"
   ]
  }
 },
 {
  "id": "clf-q-1.3.1-02",
  "skill": "1.3.1",
  "type": "single",
  "question": "A company's cloud program needs new training, a change in culture and new team structures. Which AWS CAF perspective addresses these needs?",
  "options": [
   "Governance",
   "People",
   "Security",
   "Platform"
  ],
  "answer": [
   1
  ],
  "hint": "Culture, skills and organization.",
  "explanation": "The People perspective bridges technology and business, focusing on culture, organizational structure, leadership and workforce skills.",
  "optionNotes": [
   "Wrong: Governance orchestrates initiatives and manages risk.",
   "Correct: People covers culture, skills and structure.",
   "Wrong: Security covers confidentiality, integrity and availability.",
   "Wrong: Platform covers the technical platform."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html"
  ],
  "visual": {
   "use": "caf-perspectives",
   "map": [
    "governance",
    "people",
    "security",
    "platform"
   ]
  }
 },
 {
  "id": "clf-q-1.3.1-03",
  "skill": "1.3.1",
  "type": "multi",
  "question": "Which TWO are business outcomes that AWS CAF says cloud adoption can improve? (Select TWO.)",
  "options": [
   "Reduced business risk",
   "Increased revenue",
   "Larger on-premises data centers",
   "Longer hardware refresh cycles",
   "More manual change approvals"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "AWS CAF names four outcomes: risk, ESG, revenue and operational efficiency.",
  "explanation": "AWS CAF names four business outcomes: reduced business risk, improved environmental, social and governance (ESG) performance, increased revenue and increased operational efficiency.",
  "optionNotes": [
   "Correct: one of the four outcomes.",
   "Correct: one of the four outcomes.",
   "Wrong: not an outcome; the cloud reduces data center needs.",
   "Wrong: not an outcome named by AWS CAF.",
   "Wrong: more manual work is the opposite of operational efficiency."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-caf-governance-perspective/benefits-management.html"
  ],
  "visual": {
   "use": "caf-perspectives",
   "map": [
    null,
    null,
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-1.3.1-04",
  "skill": "1.3.1",
  "type": "single",
  "question": "A retailer plans to use insights from its cloud data to improve sustainability and make its corporate reporting more transparent. Which AWS CAF business outcome is this?",
  "options": [
   "Increased revenue",
   "Reduced business risk",
   "Improved environmental, social, and governance (ESG) performance",
   "Increased operational efficiency"
  ],
  "answer": [
   2
  ],
  "hint": "Sustainability and transparency.",
  "explanation": "AWS CAF describes improved ESG performance as using insights to improve sustainability and corporate transparency.",
  "optionNotes": [
   "Wrong: revenue is about new income.",
   "Wrong: risk is about reliability, continuity and security.",
   "Correct: sustainability and transparency are the ESG outcome.",
   "Wrong: efficiency is about lower operating cost and effort."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-caf-governance-perspective/benefits-management.html"
  ],
  "visual": {
   "use": "caf-perspectives",
   "map": [
    null,
    null,
    "business",
    null
   ]
  }
 },
 {
  "id": "clf-q-1.3.2-01",
  "skill": "1.3.2",
  "type": "single",
  "question": "A company must leave its data center within three months. It wants to move its virtual machines to Amazon EC2 without changing the applications. Which migration strategy is this?",
  "options": [
   "Refactor",
   "Rehost",
   "Repurchase",
   "Retire"
  ],
  "answer": [
   1
  ],
  "hint": "No changes to the applications: lift and shift.",
  "explanation": "Rehost (lift and shift) moves applications to AWS without changes. It is fast, which suits a deadline.",
  "optionNotes": [
   "Wrong: refactor redesigns the application, which takes longest.",
   "Correct: rehost moves the application as it is.",
   "Wrong: repurchase replaces it with another product.",
   "Wrong: retire shuts it down."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html"
  ],
  "visual": {
   "use": "migration-7rs",
   "map": [
    "refactor",
    "rehost",
    "repurchase",
    "retire"
   ]
  }
 },
 {
  "id": "clf-q-1.3.2-02",
  "skill": "1.3.2",
  "type": "single",
  "question": "A team moves a Microsoft SQL Server database to Amazon RDS for SQL Server so that AWS handles backups and patching. The application code stays the same. Which migration strategy is this?",
  "options": [
   "Relocate",
   "Retain",
   "Replatform",
   "Rehost"
  ],
  "answer": [
   2
  ],
  "hint": "The database engine is the same, but it now runs on a managed service.",
  "explanation": "Replatform moves an application with some optimization, such as moving a SQL Server database to Amazon RDS for SQL Server so that AWS manages routine tasks.",
  "optionNotes": [
   "Wrong: relocate moves servers to the cloud version of the same platform without changes.",
   "Wrong: retain keeps it where it is.",
   "Correct: moving to a managed service with small changes is replatform.",
   "Wrong: rehost would move the server unchanged to EC2."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html"
  ],
  "visual": {
   "use": "migration-7rs",
   "map": [
    "relocate",
    "retain",
    "replatform",
    "rehost"
   ]
  }
 },
 {
  "id": "clf-q-1.3.2-03",
  "skill": "1.3.2",
  "type": "single",
  "question": "During a database migration, a company wants the source and the target to stay in sync so that the final cut-over takes only minutes. Which approach supports this?",
  "options": [
   "Use the AWS Schema Conversion Tool alone to copy the rows to the target.",
   "Use AWS DMS with ongoing replication of changes from the source to the target.",
   "Store a full export of the database in Amazon S3 Glacier and restore it on the cut-over day.",
   "Stop the source database for the whole duration of the migration project."
  ],
  "answer": [
   1
  ],
  "hint": "You need a service that keeps copying changes, not a one-time copy.",
  "explanation": "AWS DMS can do a one-time migration or replicate ongoing changes to keep the source and target in sync, so downtime at cut-over is short. The AWS Schema Conversion Tool converts schemas; it does not keep data in sync.",
  "optionNotes": [
   "Wrong: the AWS SCT converts schemas between engines; it does not replicate data.",
   "Correct: ongoing replication keeps both sides in sync.",
   "Wrong: a cold archive restore takes long and misses recent changes.",
   "Wrong: stopping the source for weeks means long downtime."
  ],
  "refs": [
   "https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html"
  ],
  "visual": {
   "use": "migration-7rs",
   "map": [
    null,
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-1.3.2-04",
  "skill": "1.3.2",
  "type": "single",
  "question": "During a portfolio review, a company finds an application with no inbound connections in the last 90 days and very low CPU use. Which migration strategy fits best?",
  "options": [
   "Retain",
   "Rehost",
   "Repurchase",
   "Retire"
  ],
  "answer": [
   3
  ],
  "hint": "Nobody uses it.",
  "explanation": "AWS guidance suggests retiring applications that have no business value, for example no inbound connections for 90 days or very low utilization. Retiring removes their hosting and maintenance cost.",
  "optionNotes": [
   "Wrong: retain keeps it running in the source environment.",
   "Wrong: moving an unused application only moves its cost.",
   "Wrong: buying a replacement for an unused application wastes money.",
   "Correct: an unused application can be decommissioned."
  ],
  "refs": [
   "https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html"
  ],
  "visual": {
   "use": "migration-7rs",
   "map": [
    "retain",
    "rehost",
    "repurchase",
    "retire"
   ]
  }
 },
 {
  "id": "clf-q-1.4.1-01",
  "skill": "1.4.1",
  "type": "single",
  "question": "Which statement describes trading fixed expense for variable expense in the cloud?",
  "options": [
   "Signing a multi-year hardware lease to lock in a lower monthly price.",
   "Buying servers sized for the expected yearly peak in advance and depreciating their full cost over five years of use.",
   "Paying only for the computing resources consumed, instead of buying servers before knowing how they will be used.",
   "Paying one fixed monthly fee for an unlimited amount of compute capacity."
  ],
  "answer": [
   2
  ],
  "hint": "Variable means the bill moves with usage.",
  "explanation": "Instead of investing in data centers and servers before knowing how they will be used, you pay only when you consume resources and only for how much you consume.",
  "optionNotes": [
   "Wrong: a lease is still a fixed cost.",
   "Wrong: buying for the peak is a fixed, upfront cost.",
   "Correct: pay-as-you-go is variable expense.",
   "Wrong: a flat fee is fixed, whatever you use."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  ],
  "visual": {
   "use": "cost-models",
   "map": [
    "onprem",
    "onprem",
    "cloud",
    null
   ]
  }
 },
 {
  "id": "clf-q-1.4.1-02",
  "skill": "1.4.1",
  "type": "single",
  "question": "A company replaces a planned 500,000 USD hardware purchase with monthly AWS bills that rise and fall with usage. How does its cost type change?",
  "options": [
   "From a fixed, upfront (capital) expense to a variable expense.",
   "From a variable expense to a fixed, upfront (capital) expense.",
   "From a monthly operating expense to a large capital expense.",
   "It does not change, because both are fixed costs."
  ],
  "answer": [
   0
  ],
  "hint": "Which one depends on usage?",
  "explanation": "Buying hardware is a fixed, upfront capital expense. Paying monthly for what you use is a variable expense.",
  "optionNotes": [
   "Correct: the hardware purchase was fixed; usage-based bills are variable.",
   "Wrong: this is the reverse.",
   "Wrong: this is also the reverse.",
   "Wrong: usage-based bills are variable."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  ],
  "visual": {
   "use": "cost-models",
   "map": [
    "cloud",
    "onprem",
    "onprem",
    null
   ]
  }
 },
 {
  "id": "clf-q-1.4.1-03",
  "skill": "1.4.1",
  "type": "single",
  "question": "Which cost is variable for a workload that runs on Amazon EC2 On-Demand Instances?",
  "options": [
   "A data center lease that is paid whether or not any server is running.",
   "Server hardware bought at the start of a five-year plan.",
   "Compute charges that grow and shrink with the time the instances run.",
   "Cooling equipment installed to handle the expected peak load."
  ],
  "answer": [
   2
  ],
  "hint": "Which charge stops when the instances stop?",
  "explanation": "With On-Demand Instances you pay for compute while instances run, so the charge varies with usage. Leases, hardware and cooling equipment are fixed costs of running your own data center.",
  "optionNotes": [
   "Wrong: a lease is fixed.",
   "Wrong: hardware bought upfront is fixed.",
   "Correct: pay-per-use compute is variable.",
   "Wrong: equipment bought for the peak is fixed."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  ],
  "visual": {
   "use": "cost-models",
   "map": [
    "onprem",
    "onprem",
    "cloud",
    "onprem"
   ]
  }
 },
 {
  "id": "clf-q-1.4.1-04",
  "skill": "1.4.1",
  "type": "multi",
  "question": "A company launches a new product with uncertain demand. Which TWO are benefits of variable costs in the cloud for this launch? (Select TWO.)",
  "options": [
   "No large investment is needed before the company knows the demand.",
   "If the product fails, the company stops paying once it shuts the resources down.",
   "The monthly bill is the same every month, whatever the usage.",
   "AWS pays for any capacity that the company does not use.",
   "Prices for each service are fixed for ten years."
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Variable cost lowers the risk of a launch.",
  "explanation": "Paying only for what you use means no big upfront purchase and no stranded hardware if the product fails. The bill changes with usage, and AWS does not pay for your unused resources.",
  "optionNotes": [
   "Correct: pay-as-you-go needs no upfront purchase.",
   "Correct: you stop paying when you stop using.",
   "Wrong: a variable bill changes with usage.",
   "Wrong: you pay for what you run, used or not.",
   "Wrong: prices are not fixed for ten years."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  ],
  "visual": {
   "use": "cost-models",
   "map": [
    "cloud",
    "cloud",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-1.4.2-01",
  "skill": "1.4.2",
  "type": "multi",
  "question": "A company moves its servers to AWS and shuts down its server room. Which THREE costs does it no longer pay for those servers? (Select THREE.)",
  "options": [
   "Power and cooling for the servers",
   "Racking, stacking and replacing hardware",
   "Floor space in the server room",
   "Licenses for software it still runs on AWS",
   "Staff who design the application",
   "Writing and testing application code"
  ],
  "answer": [
   0,
   1,
   2
  ],
  "hint": "Which costs come from owning the physical data center?",
  "explanation": "Running your own data center means paying for power, cooling, space and the work of racking, stacking and maintaining hardware. Software licenses still in use, application design and code remain the company's costs on AWS.",
  "optionNotes": [
   "Correct: power and cooling belong to the data center.",
   "Correct: hardware work moves to AWS.",
   "Correct: space is no longer needed.",
   "Wrong: software still in use still needs licenses.",
   "Wrong: application design stays with the company.",
   "Wrong: code stays with the company."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  ],
  "visual": {
   "use": "cost-models",
   "map": [
    "onprem",
    "onprem",
    "onprem",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-1.4.2-02",
  "skill": "1.4.2",
  "type": "single",
  "question": "Why does an on-premises environment often pay for capacity that sits idle?",
  "options": [
   "Servers must be bought for the expected peak, so most of the time they are underused.",
   "On-premises servers cannot be turned off once they are installed.",
   "Hardware vendors charge an extra support fee for every hour that one of their servers is idle.",
   "Idle servers use more electricity than servers that are busy."
  ],
  "answer": [
   0
  ],
  "hint": "When you buy hardware, how do you decide how much to buy?",
  "explanation": "On premises, capacity must be bought ahead of time for the expected peak, so you often sit on expensive idle resources. In the cloud you stop guessing capacity and scale to demand.",
  "optionNotes": [
   "Correct: buying for the peak leaves capacity idle most of the time.",
   "Wrong: servers can be turned off; the cost is already paid.",
   "Wrong: vendors do not charge for idle hours.",
   "Wrong: busy servers use more power, not less."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  ],
  "visual": {
   "use": "cost-models",
   "map": [
    "onprem",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-1.4.2-03",
  "skill": "1.4.2",
  "type": "single",
  "question": "A company compares the total cost of ownership of its data center with AWS. Which on-premises cost is often left out of the comparison?",
  "options": [
   "Staff time to maintain hardware, patch hosts and replace failed disks.",
   "The hourly price of Amazon EC2 instances.",
   "Data transfer charges on the AWS bill.",
   "The monthly fee of an AWS Support plan."
  ],
  "answer": [
   0
  ],
  "hint": "Three options are AWS charges. One is a hidden cost of owning hardware.",
  "explanation": "Total cost of ownership must include indirect on-premises costs such as the staff who maintain hardware, not only the purchase price of servers.",
  "optionNotes": [
   "Correct: hardware upkeep is an often-missed on-premises cost.",
   "Wrong: this is an AWS cost.",
   "Wrong: this is an AWS cost.",
   "Wrong: this is an AWS cost."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  ],
  "visual": {
   "use": "cost-models",
   "map": [
    "onprem",
    "cloud",
    "cloud",
    "cloud"
   ]
  }
 },
 {
  "id": "clf-q-1.4.2-04",
  "skill": "1.4.2",
  "type": "single",
  "question": "Which advantage of cloud computing lets a company spend on projects that set it apart instead of on racking, stacking and powering servers?",
  "options": [
   "Increase speed and agility",
   "Stop spending money running and maintaining data centers",
   "Go global in minutes",
   "Benefit from massive economies of scale"
  ],
  "answer": [
   1
  ],
  "hint": "The question names the physical work of a data center.",
  "explanation": "AWS describes this advantage as focusing on projects that differentiate the business, not on the heavy lifting of racking, stacking and powering servers.",
  "optionNotes": [
   "Wrong: agility is about fast access to resources.",
   "Correct: this is the advantage about data center work.",
   "Wrong: this is about deploying worldwide.",
   "Wrong: this is about lower prices."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  ],
  "visual": {
   "use": "cloud-advantages",
   "map": [
    "agility",
    "datacenter",
    "global",
    "scale"
   ]
  }
 },
 {
  "id": "clf-q-1.4.3-01",
  "skill": "1.4.3",
  "type": "single",
  "question": "A company already owns Microsoft licenses and wants to use them for servers on AWS to avoid paying for licenses twice. Which licensing model fits?",
  "options": [
   "License included",
   "Bring Your Own License (BYOL)",
   "Spot licensing",
   "AWS Free Tier"
  ],
  "answer": [
   1
  ],
  "hint": "It already owns the licenses.",
  "explanation": "Bring Your Own License (BYOL) lets you reuse eligible licenses you already own with your cloud resources, which can save cost. Always check the vendor's terms.",
  "optionNotes": [
   "Wrong: license included charges for a license in the hourly price.",
   "Correct: BYOL reuses licenses you already own.",
   "Wrong: there is no such licensing model.",
   "Wrong: the Free Tier is not about third-party licenses."
  ],
  "refs": [
   "https://docs.aws.amazon.com/license-manager/latest/userguide/license-manager.html"
  ],
  "visual": {
   "use": "license-models",
   "map": [
    "included",
    "byol",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-1.4.3-02",
  "skill": "1.4.3",
  "type": "single",
  "question": "A team does not want to buy or track software licenses. It prefers to pay for the license only while the instance runs, as part of its price. Which model fits?",
  "options": [
   "Bring Your Own License (BYOL)",
   "A perpetual license bought from the vendor",
   "License included",
   "A volume license agreement"
  ],
  "answer": [
   2
  ],
  "hint": "The license cost is built into the hourly price.",
  "explanation": "With license-included instances, the license cost is part of the instance price, so there is nothing to buy or track and you pay only while the instance runs.",
  "optionNotes": [
   "Wrong: BYOL needs licenses you own and track.",
   "Wrong: a perpetual license is an upfront purchase.",
   "Correct: license included puts the license in the instance price.",
   "Wrong: a volume agreement is a purchase from the vendor."
  ],
  "refs": [
   "https://docs.aws.amazon.com/license-manager/latest/userguide/license-manager.html"
  ],
  "visual": {
   "use": "license-models",
   "map": [
    "byol",
    null,
    "included",
    null
   ]
  }
 },
 {
  "id": "clf-q-1.4.3-03",
  "skill": "1.4.3",
  "type": "single",
  "question": "Which AWS service helps a company track the software licenses it brings to AWS and set limits on how many are used across accounts?",
  "options": [
   "AWS Artifact",
   "AWS License Manager",
   "AWS Config",
   "AWS Budgets"
  ],
  "answer": [
   1
  ],
  "hint": "The service is named after what it manages.",
  "explanation": "AWS License Manager tracks license usage across accounts and Regions, with rules that set hard or soft limits, which helps with BYOL compliance and vendor audits.",
  "optionNotes": [
   "Wrong: AWS Artifact provides AWS compliance reports.",
   "Correct: License Manager tracks and limits license use.",
   "Wrong: AWS Config records resource configurations.",
   "Wrong: AWS Budgets tracks spending against a budget."
  ],
  "refs": [
   "https://docs.aws.amazon.com/license-manager/latest/userguide/license-manager.html"
  ],
  "visual": {
   "use": "license-models",
   "map": [
    null,
    "byol",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-1.4.3-04",
  "skill": "1.4.3",
  "type": "single",
  "question": "Which situation is a good reason to choose license-included instances instead of BYOL?",
  "options": [
   "The company wants to reuse licenses it bought last year.",
   "The company has no licenses and needs the software only for a two-month project.",
   "The company must keep tracking its own license inventory itself for an upcoming vendor audit.",
   "The company has a cheaper volume agreement directly with the vendor."
  ],
  "answer": [
   1
  ],
  "hint": "Who already owns licenses, and for how long is the software needed?",
  "explanation": "License included suits companies without licenses or with short-term needs: they pay only while instances run. Owning licenses or having a better vendor deal points to BYOL.",
  "optionNotes": [
   "Wrong: owning licenses points to BYOL.",
   "Correct: no licenses and a short need fit license included.",
   "Wrong: tracking its own inventory is the BYOL case.",
   "Wrong: a cheaper vendor agreement points to BYOL."
  ],
  "refs": [
   "https://docs.aws.amazon.com/license-manager/latest/userguide/license-manager.html"
  ],
  "visual": {
   "use": "license-models",
   "map": [
    "byol",
    "included",
    "byol",
    "byol"
   ]
  }
 },
 {
  "id": "clf-q-1.4.4-01",
  "skill": "1.4.4",
  "type": "single",
  "question": "What does rightsizing mean on AWS?",
  "options": [
   "Always choosing the largest instance in a family so that the application never slows down at peak times.",
   "Buying Reserved Instances for every server the company runs.",
   "Selecting the resource type, size and number that meet the requirements at the lowest cost.",
   "Moving every workload into a single Region to simplify billing."
  ],
  "answer": [
   2
  ],
  "hint": "Right size: not too big, not too small.",
  "explanation": "Rightsizing is selecting the best resource type, size and number of resources to meet technical requirements with the lowest-cost resources.",
  "optionNotes": [
   "Wrong: the largest instance usually wastes money.",
   "Wrong: that is a purchasing choice, not sizing.",
   "Correct: this is the definition of rightsizing.",
   "Wrong: Region choice is not sizing."
  ],
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/select-the-correct-resource-type-size-and-number.html"
  ],
  "visual": {
   "use": "cost-levers",
   "map": [
    null,
    "commit",
    "rightsize",
    null
   ]
  }
 },
 {
  "id": "clf-q-1.4.4-02",
  "skill": "1.4.4",
  "type": "single",
  "question": "Which AWS service analyzes the utilization of resources such as EC2 instances and recommends a better size?",
  "options": [
   "AWS Artifact",
   "AWS CloudTrail",
   "AWS Compute Optimizer",
   "AWS Config"
  ],
  "answer": [
   2
  ],
  "hint": "The service name says what it optimizes.",
  "explanation": "AWS Compute Optimizer analyzes configuration and utilization metrics and gives rightsizing recommendations, and it also finds idle resources.",
  "optionNotes": [
   "Wrong: Artifact provides compliance reports.",
   "Wrong: CloudTrail records API activity.",
   "Correct: Compute Optimizer gives rightsizing recommendations.",
   "Wrong: Config records configuration changes."
  ],
  "refs": [
   "https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html"
  ],
  "visual": {
   "use": "cost-levers",
   "map": [
    null,
    null,
    "rightsize",
    null
   ]
  }
 },
 {
  "id": "clf-q-1.4.4-03",
  "skill": "1.4.4",
  "type": "single",
  "question": "An EC2 instance has averaged 5% CPU use for six months. Memory use is also low. What is the best first step to lower its cost?",
  "options": [
   "Move the workload to a smaller instance size that still meets its needs.",
   "Buy a three-year Reserved Instance for the same instance size to get a lower hourly rate.",
   "Add a second instance of the same size behind a load balancer.",
   "Move the instance to a Region that is closer to the users."
  ],
  "answer": [
   0
  ],
  "hint": "The instance is far bigger than the load.",
  "explanation": "Low, steady utilization shows the instance is oversized. Rightsizing it to a smaller size cuts cost while meeting the need. Committing to the current size would lock in the waste.",
  "optionNotes": [
   "Correct: a smaller size matches the measured load.",
   "Wrong: a commitment locks in an oversized instance.",
   "Wrong: another instance doubles the waste.",
   "Wrong: moving Regions does not fix oversizing."
  ],
  "refs": [
   "https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html",
   "https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/select-the-correct-resource-type-size-and-number.html"
  ],
  "visual": {
   "use": "cost-levers",
   "map": [
    "rightsize",
    "commit",
    "scale",
    null
   ]
  }
 },
 {
  "id": "clf-q-1.4.4-04",
  "skill": "1.4.4",
  "type": "single",
  "question": "What should drive a rightsizing decision?",
  "options": [
   "The instance size that was used in the old data center.",
   "Measured utilization data, such as CPU and memory use over time.",
   "The largest instance in the family, to leave plenty of room for future growth.",
   "The instance size that a teammate prefers for all projects."
  ],
  "answer": [
   1
  ],
  "hint": "AWS best practice: select based on data.",
  "explanation": "The Well-Architected cost guidance says to select resource type, size and number based on data, for example utilization metrics, and even automatically based on metrics.",
  "optionNotes": [
   "Wrong: old sizes were often bought for the peak.",
   "Correct: decisions should be based on measured data.",
   "Wrong: the largest size usually wastes money.",
   "Wrong: preference is not data."
  ],
  "refs": [
   "https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/select-the-correct-resource-type-size-and-number.html",
   "https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html"
  ],
  "visual": {
   "use": "cost-levers",
   "map": [
    null,
    "rightsize",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-1.4.5-01",
  "skill": "1.4.5",
  "type": "single",
  "question": "Which is a benefit of creating infrastructure from AWS CloudFormation templates instead of by hand?",
  "options": [
   "The resources in a template are free of charge.",
   "Environments are created the same way every time, with fewer manual errors.",
   "Resources that are created from templates run faster than resources created in the console.",
   "Templates encrypt data without any keys."
  ],
  "answer": [
   1
  ],
  "hint": "Think about repeatability.",
  "explanation": "CloudFormation provisions resources from a template, so you can create and update stacks in a consistent, repeatable way, which reduces manual mistakes.",
  "optionNotes": [
   "Wrong: you pay for the resources a template creates.",
   "Correct: templates give consistent, repeatable environments.",
   "Wrong: templates do not change performance.",
   "Wrong: templates do not provide encryption by themselves."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html"
  ],
  "visual": {
   "use": "cost-levers",
   "map": [
    null,
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-1.4.5-02",
  "skill": "1.4.5",
  "type": "single",
  "question": "A team rebuilds its test environment by hand every week, and each rebuild ends up slightly different. What should the team do?",
  "options": [
   "Write longer step-by-step instructions for the manual rebuild.",
   "Move the test environment to larger instances so that each rebuild has more capacity to work with.",
   "Describe the environment as code in a template and deploy it from the template.",
   "Ask AWS Support to rebuild the environment each week."
  ],
  "answer": [
   2
  ],
  "hint": "How do you make a rebuild identical every time?",
  "explanation": "Infrastructure as code describes the environment in a template, so every deployment is the same and can be repeated quickly.",
  "optionNotes": [
   "Wrong: manual steps still drift.",
   "Wrong: size does not fix inconsistent builds.",
   "Correct: a template gives identical, repeatable builds.",
   "Wrong: AWS Support does not build customer environments."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html"
  ],
  "visual": {
   "use": "cost-levers",
   "map": [
    null,
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-1.4.5-03",
  "skill": "1.4.5",
  "type": "multi",
  "question": "Which TWO are benefits of automating routine cloud operations? (Select TWO.)",
  "options": [
   "Faster, repeatable deployments",
   "Fewer human errors in routine tasks",
   "No need to monitor the workloads",
   "Lower AWS prices for each resource",
   "Unlimited service quotas"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Automation changes how work is done, not what AWS charges.",
  "explanation": "Automation makes tasks repeatable and fast and removes manual errors. It does not remove the need to monitor, change AWS prices or raise service quotas.",
  "optionNotes": [
   "Correct: automated steps run the same way quickly.",
   "Correct: machines repeat steps without slips.",
   "Wrong: you still need monitoring.",
   "Wrong: prices do not change.",
   "Wrong: quotas are not changed by automation."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html"
  ],
  "visual": {
   "use": "cost-levers",
   "map": [
    null,
    null,
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-1.4.5-04",
  "skill": "1.4.5",
  "type": "single",
  "question": "A company wants its development instances to stop every evening and start every morning without anyone doing it by hand. Which idea does this use to save cost?",
  "options": [
   "Automation that stops idle resources on a schedule",
   "Rightsizing",
   "Economies of scale",
   "High availability"
  ],
  "answer": [
   0
  ],
  "hint": "Nobody needs to remember to switch them off.",
  "explanation": "Automating start and stop on a schedule means unused resources do not run overnight, which cuts cost without manual effort.",
  "optionNotes": [
   "Correct: a schedule stops idle resources automatically.",
   "Wrong: rightsizing changes size, not running hours.",
   "Wrong: economies of scale explain AWS prices.",
   "Wrong: high availability adds copies, not savings."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  ],
  "visual": {
   "use": "cost-levers",
   "map": [
    "schedule",
    "rightsize",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-1.4.6-01",
  "skill": "1.4.6",
  "type": "single",
  "question": "Why can AWS offer a lower variable cost than most companies can achieve in their own data centers?",
  "options": [
   "AWS uses older hardware that costs less to buy.",
   "Usage from many customers is pooled, so AWS runs at very large scale and passes the savings on as lower prices.",
   "AWS does not pay for the electricity its data centers use.",
   "Customers share a single instance with many other accounts, so each customer pays only a small part of its hourly price."
  ],
  "answer": [
   1
  ],
  "hint": "Scale lowers the cost of each unit.",
  "explanation": "Because usage from many customers is aggregated, AWS achieves higher economies of scale, which translate into lower pay-as-you-go prices.",
  "optionNotes": [
   "Wrong: the reason is scale, not old hardware.",
   "Correct: pooled usage at scale lowers prices.",
   "Wrong: AWS pays for its power.",
   "Wrong: instances are not shared that way."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  ],
  "visual": {
   "use": "cloud-advantages",
   "map": [
    null,
    "scale",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-1.4.6-02",
  "skill": "1.4.6",
  "type": "single",
  "question": "Which advantage of cloud computing is described by the phrase: \"a lower variable cost than you can get on your own\"?",
  "options": [
   "Stop guessing capacity",
   "Increase speed and agility",
   "Benefit from massive economies of scale",
   "Trade fixed expense for variable expense"
  ],
  "answer": [
   2
  ],
  "hint": "\"Lower than on your own\" comes from size.",
  "explanation": "Economies of scale: because AWS aggregates usage from many customers, it can offer a lower variable cost than a single company can reach.",
  "optionNotes": [
   "Wrong: this is about capacity planning.",
   "Wrong: this is about speed.",
   "Correct: this is the economies of scale advantage.",
   "Wrong: this is about how you pay, not how much."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  ],
  "visual": {
   "use": "cloud-advantages",
   "map": [
    "capacity",
    "agility",
    "scale",
    "fixed2var"
   ]
  }
 },
 {
  "id": "clf-q-1.4.6-03",
  "skill": "1.4.6",
  "type": "single",
  "question": "A five-person startup pays the same low hourly price for an EC2 instance as a large enterprise does. Which concept makes this low price possible?",
  "options": [
   "Elasticity",
   "Economies of scale",
   "Agility",
   "High availability"
  ],
  "answer": [
   1
  ],
  "hint": "The price comes from the provider's size, not the customer's.",
  "explanation": "The startup benefits from AWS's economies of scale: pooled demand from many customers lowers costs for everyone.",
  "optionNotes": [
   "Wrong: elasticity is about following demand.",
   "Correct: the provider's scale lowers the price.",
   "Wrong: agility is about speed.",
   "Wrong: high availability is about surviving failures."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  ],
  "visual": {
   "use": "cloud-advantages",
   "map": [
    null,
    "scale",
    "agility",
    null
   ]
  }
 },
 {
  "id": "clf-q-1.4.6-04",
  "skill": "1.4.6",
  "type": "multi",
  "question": "Which TWO statements describe economies of scale on AWS? (Select TWO.)",
  "options": [
   "Aggregated usage from many customers lowers AWS's cost per unit.",
   "Customers benefit through lower pay-as-you-go prices.",
   "Each customer must buy hardware in bulk to get a discount.",
   "Prices are fixed for ten years once an account is created.",
   "Only customers with a large commitment get the benefit."
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Who has the scale, and who gets the benefit?",
  "explanation": "AWS has the scale (pooled usage), and customers get the benefit as lower variable prices, without buying hardware or making large commitments.",
  "optionNotes": [
   "Correct: pooled usage is the source of the scale.",
   "Correct: customers see it as lower prices.",
   "Wrong: customers do not buy hardware.",
   "Wrong: prices are not fixed.",
   "Wrong: every customer benefits."
  ],
  "refs": [
   "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  ],
  "visual": {
   "use": "cloud-advantages",
   "map": [
    "scale",
    "scale",
    null,
    null,
    null
   ]
  }
 }
]);
