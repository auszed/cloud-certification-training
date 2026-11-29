addQuestions([
 {
  "id": "clf-q-4.3.1-01",
  "skill": "4.3.1",
  "type": "single",
  "question": "Where should a developer look for the official user guide and API reference of an AWS service?",
  "options": [
   "AWS documentation at docs.aws.amazon.com",
   "AWS Artifact reports for the service",
   "The AWS Pricing Calculator estimate page",
   "A personal blog found through a search engine"
  ],
  "answer": [
   0
  ],
  "hint": "Official service guides.",
  "explanation": "AWS documentation holds user guides and API references for each service.",
  "optionNotes": [
   "Correct: the official docs site.",
   "Wrong: Artifact holds compliance reports.",
   "Wrong: the calculator estimates costs.",
   "Wrong: unofficial sources may be wrong or outdated."
  ],
  "refs": [
   "https://docs.aws.amazon.com/"
  ],
  "visual": {
   "use": "aws-resources",
   "map": [
    "docs",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.1-02",
  "skill": "4.3.1",
  "type": "single",
  "question": "A solutions architect wants an in-depth AWS paper about architecture best practices. Where can it be found?",
  "options": [
   "AWS whitepapers",
   "AWS Budgets",
   "AWS Service Quotas console",
   "Amazon CloudWatch dashboards"
  ],
  "answer": [
   0
  ],
  "hint": "Long-form official papers.",
  "explanation": "AWS whitepapers are in-depth papers on topics such as architecture, security and pricing.",
  "optionNotes": [
   "Correct: whitepapers are in-depth papers.",
   "Wrong: Budgets tracks spend.",
   "Wrong: Service Quotas shows limits.",
   "Wrong: CloudWatch shows metrics."
  ],
  "refs": [
   "https://aws.amazon.com/whitepapers/"
  ],
  "visual": {
   "use": "aws-resources",
   "map": [
    "wp",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.1-03",
  "skill": "4.3.1",
  "type": "single",
  "question": "A team wants to read announcements and how-to articles about new AWS features written by AWS. Which resource fits?",
  "options": [
   "AWS blogs",
   "AWS Cost and Usage Reports",
   "AWS Organizations",
   "AWS License Manager"
  ],
  "answer": [
   0
  ],
  "hint": "News and how-to articles.",
  "explanation": "AWS blogs publish articles about new features, best practices and how-tos.",
  "optionNotes": [
   "Correct: blogs carry these articles.",
   "Wrong: CUR is billing data.",
   "Wrong: Organizations manages accounts.",
   "Wrong: License Manager tracks licenses."
  ],
  "refs": [
   "https://aws.amazon.com/blogs/"
  ],
  "visual": {
   "use": "aws-resources",
   "map": [
    "blogs",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.1-04",
  "skill": "4.3.1",
  "type": "multi",
  "question": "Which TWO are official AWS sources of technical information? (Select TWO.)",
  "options": [
   "AWS whitepapers",
   "AWS documentation",
   "AWS Budgets alerts",
   "Amazon Inspector findings",
   "AWS Pricing Calculator estimates"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Information, not account tools.",
  "explanation": "Whitepapers and documentation are official technical resources. Budgets, Inspector and the calculator are tools for your own account or plans.",
  "optionNotes": [
   "Correct: official information.",
   "Correct: official information.",
   "Wrong: a cost tool.",
   "Wrong: security findings for your resources.",
   "Wrong: cost estimates."
  ],
  "refs": [
   "https://aws.amazon.com/whitepapers/",
   "https://docs.aws.amazon.com/"
  ],
  "visual": {
   "use": "aws-resources",
   "map": [
    "wp",
    "docs",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.2-01",
  "skill": "4.3.2",
  "type": "single",
  "question": "A company wants proven strategies, guides and patterns from AWS and AWS Partners to plan its migration. Which resource fits?",
  "options": [
   "AWS Prescriptive Guidance",
   "AWS Health Dashboard",
   "AWS Artifact",
   "AWS Budgets"
  ],
  "answer": [
   0
  ],
  "hint": "Strategies and patterns.",
  "explanation": "AWS Prescriptive Guidance offers resources from AWS and AWS Partners to help speed up cloud adoption and modernization.",
  "optionNotes": [
   "Correct: Prescriptive Guidance has strategies and patterns.",
   "Wrong: Health shows service events.",
   "Wrong: Artifact holds compliance reports.",
   "Wrong: Budgets tracks spend."
  ],
  "refs": [
   "https://aws.amazon.com/prescriptive-guidance/"
  ],
  "visual": {
   "use": "aws-resources",
   "map": [
    "pg",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.2-02",
  "skill": "4.3.2",
  "type": "single",
  "question": "A user wants to ask a question and get answers from the community and AWS experts. Which resource fits?",
  "options": [
   "AWS re:Post",
   "AWS Trusted Advisor",
   "AWS Cost Explorer",
   "AWS Config"
  ],
  "answer": [
   0
  ],
  "hint": "A question and answer community.",
  "explanation": "AWS re:Post is the community question and answer site, with answers from the community and AWS experts. Knowledge Center articles are on re:Post too.",
  "optionNotes": [
   "Correct: re:Post is the Q&A community.",
   "Wrong: Trusted Advisor checks your account.",
   "Wrong: Cost Explorer analyzes costs.",
   "Wrong: Config records configurations."
  ],
  "refs": [
   "https://aws.amazon.com/premiumsupport/knowledge-center/"
  ],
  "visual": {
   "use": "aws-resources",
   "map": [
    "repost",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.2-03",
  "skill": "4.3.2",
  "type": "single",
  "question": "Where can a user find AWS articles that answer the most common customer questions, such as how to fix a specific error?",
  "options": [
   "AWS Knowledge Center",
   "AWS Service Catalog",
   "Amazon CloudWatch Logs Insights",
   "AWS Control Tower"
  ],
  "answer": [
   0
  ],
  "hint": "Answers to common questions.",
  "explanation": "The AWS Knowledge Center has articles that answer frequent questions and problems.",
  "optionNotes": [
   "Correct: Knowledge Center answers common questions.",
   "Wrong: Service Catalog manages approved products.",
   "Wrong: Logs Insights queries logs.",
   "Wrong: Control Tower sets up accounts."
  ],
  "refs": [
   "https://aws.amazon.com/premiumsupport/knowledge-center/"
  ],
  "visual": {
   "use": "aws-resources",
   "map": [
    "kc",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.2-04",
  "skill": "4.3.2",
  "type": "multi",
  "question": "Which TWO resources help a customer solve technical questions on its own, without opening a support case? (Select TWO.)",
  "options": [
   "AWS Knowledge Center",
   "AWS re:Post",
   "A designated Technical Account Manager",
   "AWS Professional Services",
   "AWS Trust & Safety"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Self-service resources.",
  "explanation": "The Knowledge Center and re:Post are self-service resources. A TAM and Professional Services are paid help; Trust & Safety handles abuse reports.",
  "optionNotes": [
   "Correct: self-service articles.",
   "Correct: community Q&A.",
   "Wrong: part of top support plans.",
   "Wrong: a paid engagement.",
   "Wrong: handles abuse reports."
  ],
  "refs": [
   "https://aws.amazon.com/premiumsupport/knowledge-center/",
   "https://aws.amazon.com/premiumsupport/knowledge-center/"
  ],
  "visual": {
   "use": "aws-resources",
   "map": [
    "kc",
    "repost",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.3-01",
  "skill": "4.3.3",
  "type": "single",
  "question": "A company wants the AWS Support plan with a designated Technical Account Manager and strategic business reviews. Which plan fits at the lowest level that has both?",
  "options": [
   "Basic",
   "AWS Business Support+",
   "AWS Enterprise Support",
   "The support forums on re:Post"
  ],
  "answer": [
   2
  ],
  "hint": "TAM plus business reviews.",
  "explanation": "AWS Enterprise Support includes a designated TAM and strategic business reviews. Unified Operations also has a TAM, at a higher level.",
  "optionNotes": [
   "Wrong: Basic has no TAM.",
   "Wrong: Business Support+ has no designated TAM.",
   "Correct: Enterprise Support has both.",
   "Wrong: forums are community help."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html"
  ],
  "visual": {
   "use": "support-plans",
   "map": [
    "basic",
    "bsplus",
    "enterprise",
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.3-02",
  "skill": "4.3.3",
  "type": "single",
  "question": "Which support is available to all AWS customers 24x7 at no extra cost?",
  "options": [
   "Basic Support",
   "A designated TAM",
   "Cloud Support Engineers for technical cases",
   "Critical workload reviews"
  ],
  "answer": [
   0
  ],
  "hint": "Every customer has it.",
  "explanation": "All customers have 24x7 access to Basic Support: account and billing help, support forums, service health checks and documentation.",
  "optionNotes": [
   "Correct: Basic is included for everyone.",
   "Wrong: TAMs come with Enterprise and Unified Operations.",
   "Wrong: technical cases come with paid plans.",
   "Wrong: this comes with Unified Operations."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html"
  ],
  "visual": {
   "use": "support-plans",
   "map": [
    "basic",
    "enterprise",
    "bsplus",
    "unified"
   ]
  }
 },
 {
  "id": "clf-q-4.3.3-03",
  "skill": "4.3.3",
  "type": "single",
  "question": "A business has a production system that goes down at night. It needs phone access to Cloud Support Engineers at any hour, but not a TAM. Which plan fits?",
  "options": [
   "Basic Support",
   "AWS Business Support+",
   "AWS Unified Operations",
   "AWS Marketplace support listings"
  ],
  "answer": [
   1
  ],
  "hint": "24x7 engineers without a TAM.",
  "explanation": "AWS Business Support+ gives 24x7 phone, web and chat access to Cloud Support Engineers and fast engagement for business-critical cases.",
  "optionNotes": [
   "Wrong: Basic has no technical cases.",
   "Correct: Business Support+ fits.",
   "Wrong: Unified Operations is the highest level, with a TAM.",
   "Wrong: Marketplace sells software."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html"
  ],
  "visual": {
   "use": "support-plans",
   "map": [
    "basic",
    "bsplus",
    "unified",
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.3-04",
  "skill": "4.3.3",
  "type": "single",
  "question": "Which statement about AWS Support plans is true as of late 2026?",
  "options": [
   "Developer and Business support end on January 1, 2027.",
   "Basic Support costs a fixed monthly fee for every account, billed to the management account.",
   "Only Enterprise Support customers can see the AWS Health Dashboard.",
   "Every plan includes a designated Technical Account Manager."
  ],
  "answer": [
   0
  ],
  "hint": "AWS announced a change to the plan lineup.",
  "explanation": "AWS is discontinuing Developer, Business and Enterprise On-Ramp support on January 1, 2027. Business Support+ replaces Developer and Business; On-Ramp customers move to Enterprise.",
  "optionNotes": [
   "Correct: this matches the AWS notice.",
   "Wrong: Basic is free.",
   "Wrong: the Health Dashboard is for all customers.",
   "Wrong: only top plans include a TAM."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html"
  ],
  "visual": {
   "use": "support-plans",
   "map": [
    "bsplus",
    "basic",
    "health",
    "enterprise"
   ]
  }
 },
 {
  "id": "clf-q-4.3.4-01",
  "skill": "4.3.4",
  "type": "single",
  "question": "A company wants recommendations to find idle resources and save money, based on AWS best practices. Which service fits?",
  "options": [
   "AWS Trusted Advisor",
   "AWS Health Dashboard",
   "AWS Artifact",
   "AWS Trust & Safety"
  ],
  "answer": [
   0
  ],
  "hint": "Best-practice checks.",
  "explanation": "Trusted Advisor inspects your environment and recommends ways to save money, improve availability and performance, and close security gaps.",
  "optionNotes": [
   "Correct: Trusted Advisor gives cost recommendations.",
   "Wrong: Health shows events.",
   "Wrong: Artifact holds compliance reports.",
   "Wrong: Trust & Safety handles abuse."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html"
  ],
  "visual": {
   "use": "support-plans",
   "map": [
    "ta",
    "health",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.4-02",
  "skill": "4.3.4",
  "type": "single",
  "question": "An operations team wants to know whether an AWS service event is affecting its resources. Which tool shows this without any setup?",
  "options": [
   "AWS Health Dashboard",
   "AWS Pricing Calculator",
   "AWS License Manager",
   "AWS Cost and Usage Reports"
  ],
  "answer": [
   0
  ],
  "hint": "Service and resource events.",
  "explanation": "The AWS Health Dashboard, available to all customers with no setup, shows events about AWS services and how they affect your resources.",
  "optionNotes": [
   "Correct: Health shows events affecting you.",
   "Wrong: the calculator estimates cost.",
   "Wrong: License Manager tracks licenses.",
   "Wrong: CUR is billing data."
  ],
  "refs": [
   "https://docs.aws.amazon.com/health/latest/ug/what-is-aws-health.html"
  ],
  "visual": {
   "use": "support-plans",
   "map": [
    "health",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.4-03",
  "skill": "4.3.4",
  "type": "single",
  "question": "A company wants its own tools to receive AWS Health events programmatically. What does it need?",
  "options": [
   "The AWS Health API with a Business Support+, Enterprise or Unified Operations plan",
   "Only a Basic Support plan and an Artifact report",
   "A Trusted Advisor check that is included with the Basic Support plan for every account",
   "An AWS Marketplace subscription to a monitoring product"
  ],
  "answer": [
   0
  ],
  "hint": "The API needs a higher plan.",
  "explanation": "Using the AWS Health API requires an AWS Business Support+, Enterprise Support or Unified Operations plan.",
  "optionNotes": [
   "Correct: the Health API needs one of these plans.",
   "Wrong: Basic does not include the Health API.",
   "Wrong: Trusted Advisor is a different tool.",
   "Wrong: a Marketplace product is not required."
  ],
  "refs": [
   "https://docs.aws.amazon.com/health/latest/ug/health-api.html"
  ],
  "visual": {
   "use": "support-plans",
   "map": [
    "healthapi",
    "basic",
    "ta",
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.4-04",
  "skill": "4.3.4",
  "type": "multi",
  "question": "Which TWO tools help a company manage and monitor its AWS environment for cost optimization and service health? (Select TWO.)",
  "options": [
   "AWS Trusted Advisor",
   "AWS Health Dashboard",
   "AWS Artifact",
   "AWS Trust & Safety",
   "AWS whitepapers"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "One checks your account; one shows events.",
  "explanation": "Trusted Advisor gives cost and best-practice checks, and the Health Dashboard shows events affecting your services and resources.",
  "optionNotes": [
   "Correct: cost and best-practice checks.",
   "Correct: service and resource events.",
   "Wrong: compliance reports.",
   "Wrong: abuse reports.",
   "Wrong: information, not monitoring."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html",
   "https://docs.aws.amazon.com/health/latest/ug/what-is-aws-health.html"
  ],
  "visual": {
   "use": "support-plans",
   "map": [
    "ta",
    "health",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.5-01",
  "skill": "4.3.5",
  "type": "single",
  "question": "A person sees a phishing website hosted on AWS resources. Who should they report it to?",
  "options": [
   "AWS Trust & Safety",
   "AWS Professional Services",
   "The AWS Marketplace seller team",
   "AWS Billing"
  ],
  "answer": [
   0
  ],
  "hint": "Abuse of AWS resources.",
  "explanation": "Abuse of AWS resources, such as phishing, spam or attacks, is reported to the AWS Trust & Safety team, for example with the abuse report form.",
  "optionNotes": [
   "Correct: Trust & Safety handles abuse.",
   "Wrong: Professional Services helps customers with projects.",
   "Wrong: sellers list products.",
   "Wrong: Billing handles bills."
  ],
  "refs": [
   "https://aws.amazon.com/premiumsupport/knowledge-center/report-aws-abuse/"
  ],
  "visual": {
   "use": "partners",
   "map": [
    "ts",
    "ps",
    "mp",
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.5-02",
  "skill": "4.3.5",
  "type": "single",
  "question": "A company's server is attacked from an IP address that belongs to AWS. What should it do?",
  "options": [
   "Report the abuse to AWS Trust & Safety with logs, timestamps and the IP address",
   "Open a billing case to get a refund",
   "Buy a Marketplace firewall that blocks every AWS IP address range for the rest of the year",
   "Ask AWS Professional Services to shut down the account"
  ],
  "answer": [
   0
  ],
  "hint": "Report it with evidence.",
  "explanation": "Report suspected abuse from AWS resources to Trust & Safety and include evidence such as the source IP, timestamps and logs.",
  "optionNotes": [
   "Correct: report to Trust & Safety with evidence.",
   "Wrong: billing does not handle abuse.",
   "Wrong: blocking all AWS addresses is not the fix.",
   "Wrong: Professional Services does not handle abuse."
  ],
  "refs": [
   "https://aws.amazon.com/premiumsupport/knowledge-center/report-aws-abuse/"
  ],
  "visual": {
   "use": "partners",
   "map": [
    "ts",
    null,
    "mp",
    "ps"
   ]
  }
 },
 {
  "id": "clf-q-4.3.5-03",
  "skill": "4.3.5",
  "type": "single",
  "question": "Who can report suspected abuse of AWS resources to AWS Trust & Safety?",
  "options": [
   "Anyone, even without an AWS account",
   "Only AWS Enterprise Support customers",
   "Only the root user of the affected account",
   "Only AWS Partners"
  ],
  "answer": [
   0
  ],
  "hint": "Abuse can come from outside AWS customers.",
  "explanation": "Anyone who suspects AWS resources are used for abusive activity can report it; an AWS account is not required.",
  "optionNotes": [
   "Correct: anyone can report.",
   "Wrong: no plan is needed.",
   "Wrong: it is not limited to root users.",
   "Wrong: it is not limited to partners."
  ],
  "refs": [
   "https://aws.amazon.com/premiumsupport/knowledge-center/report-aws-abuse/"
  ],
  "visual": {
   "use": "partners",
   "map": [
    "ts",
    null,
    null,
    "apn"
   ]
  }
 },
 {
  "id": "clf-q-4.3.5-04",
  "skill": "4.3.5",
  "type": "multi",
  "question": "Which TWO are examples of abuse to report to AWS Trust & Safety? (Select TWO.)",
  "options": [
   "Spam or phishing coming from AWS resources",
   "A denial of service attack coming from AWS IP addresses",
   "A question about a monthly bill",
   "A request to raise an EC2 quota",
   "A design review for a new application"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Abuse versus normal requests.",
  "explanation": "Spam, phishing and attacks from AWS resources are abuse. Billing questions and quota increases go to AWS Support; design reviews go to solutions architects or partners.",
  "optionNotes": [
   "Correct: abuse.",
   "Correct: abuse.",
   "Wrong: a billing question for AWS Support.",
   "Wrong: a quota request through Service Quotas or Support.",
   "Wrong: a design question."
  ],
  "refs": [
   "https://aws.amazon.com/premiumsupport/knowledge-center/report-aws-abuse/"
  ],
  "visual": {
   "use": "partners",
   "map": [
    "ts",
    "ts",
    null,
    null,
    "sa"
   ]
  }
 },
 {
  "id": "clf-q-4.3.6-01",
  "skill": "4.3.6",
  "type": "single",
  "question": "A company wants an outside firm to plan and carry out its migration to AWS. Which kind of AWS Partner fits?",
  "options": [
   "A system integrator (consulting partner)",
   "An AWS Trust & Safety agent",
   "An AWS Health Dashboard event",
   "An AWS Budgets alert"
  ],
  "answer": [
   0
  ],
  "hint": "Partners who build and run solutions.",
  "explanation": "System integrators are AWS Partners that design, build and run solutions, such as migrations, for customers.",
  "optionNotes": [
   "Correct: system integrators deliver projects.",
   "Wrong: Trust & Safety handles abuse.",
   "Wrong: Health events report service issues.",
   "Wrong: Budgets alerts on spend."
  ],
  "refs": [
   "https://aws.amazon.com/partners/"
  ],
  "visual": {
   "use": "partners",
   "map": [
    "si",
    "ts",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.6-02",
  "skill": "4.3.6",
  "type": "single",
  "question": "What is an independent software vendor (ISV) in the AWS Partner Network?",
  "options": [
   "A company that builds software and offers it, for example through AWS Marketplace",
   "An AWS employee who reviews architecture designs for customers",
   "A team that handles abuse reports",
   "A free AWS support plan for small and new companies"
  ],
  "answer": [
   0
  ],
  "hint": "Software sellers.",
  "explanation": "ISVs build and sell software. Many list products in AWS Marketplace.",
  "optionNotes": [
   "Correct: ISVs build and sell software.",
   "Wrong: that is a solutions architect.",
   "Wrong: that is Trust & Safety.",
   "Wrong: that is Basic Support."
  ],
  "refs": [
   "https://aws.amazon.com/partners/",
   "https://docs.aws.amazon.com/marketplace/latest/buyerguide/what-is-marketplace.html"
  ],
  "visual": {
   "use": "partners",
   "map": [
    "isv",
    "sa",
    "ts",
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.6-03",
  "skill": "4.3.6",
  "type": "single",
  "question": "What is the AWS Partner Network (APN)?",
  "options": [
   "A global community of partners that use AWS programs and resources to build, market and sell offerings",
   "A private fiber network that connects the AWS Regions and edge locations around the world",
   "A support plan with a Technical Account Manager",
   "A catalog of AWS compliance reports"
  ],
  "answer": [
   0
  ],
  "hint": "A community of partners.",
  "explanation": "The AWS Partner Network is a global community of partners that use programs, expertise and resources to build, market and sell customer offerings.",
  "optionNotes": [
   "Correct: this describes the APN.",
   "Wrong: that is AWS's global network.",
   "Wrong: that is Enterprise Support.",
   "Wrong: that is AWS Artifact."
  ],
  "refs": [
   "https://aws.amazon.com/partners/"
  ],
  "visual": {
   "use": "partners",
   "map": [
    "apn",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.6-04",
  "skill": "4.3.6",
  "type": "multi",
  "question": "Which TWO are roles AWS Partners play for customers? (Select TWO.)",
  "options": [
   "Selling software through AWS Marketplace",
   "Designing and building solutions as system integrators",
   "Patching the AWS data center hosts",
   "Handling AWS abuse reports",
   "Issuing AWS compliance certifications"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Software and services.",
  "explanation": "Partners sell software (ISVs, often in Marketplace) and deliver services (system integrators). AWS runs its data centers, Trust & Safety handles abuse, and auditors certify AWS.",
  "optionNotes": [
   "Correct: ISVs sell software.",
   "Correct: system integrators build solutions.",
   "Wrong: AWS patches its hosts.",
   "Wrong: Trust & Safety handles abuse.",
   "Wrong: third-party auditors assess AWS."
  ],
  "refs": [
   "https://aws.amazon.com/partners/"
  ],
  "visual": {
   "use": "partners",
   "map": [
    "isv",
    "si",
    null,
    "ts",
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.7-01",
  "skill": "4.3.7",
  "type": "single",
  "question": "A consulting company wants AWS training and certification for its staff and to attend partner events. What should it do?",
  "options": [
   "Join the AWS Partner Network",
   "Buy a Dedicated Host",
   "Activate cost allocation tags",
   "Open an abuse report"
  ],
  "answer": [
   0
  ],
  "hint": "Partner benefits.",
  "explanation": "Joining the AWS Partner Network gives benefits such as partner training and certification and partner events.",
  "optionNotes": [
   "Correct: the APN offers these benefits.",
   "Wrong: Dedicated Hosts are compute.",
   "Wrong: tags allocate costs.",
   "Wrong: abuse reports are for abuse."
  ],
  "refs": [
   "https://aws.amazon.com/partners/"
  ],
  "visual": {
   "use": "partners",
   "map": [
    "apn",
    null,
    null,
    "ts"
   ]
  }
 },
 {
  "id": "clf-q-4.3.7-02",
  "skill": "4.3.7",
  "type": "single",
  "question": "Which is a benefit of being an AWS Partner?",
  "options": [
   "Partner training and certification",
   "Free AWS services for all customers of the partner",
   "Ownership of AWS Regions",
   "Access to the hypervisor of EC2 hosts"
  ],
  "answer": [
   0
  ],
  "hint": "Programs for partners.",
  "explanation": "Partner benefits include training and certification, partner events and partner volume discounts.",
  "optionNotes": [
   "Correct: a partner benefit.",
   "Wrong: services are not free for everyone.",
   "Wrong: partners do not own Regions.",
   "Wrong: no one gets hypervisor access."
  ],
  "refs": [
   "https://aws.amazon.com/partners/"
  ],
  "visual": {
   "use": "partners",
   "map": [
    "apn",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.7-03",
  "skill": "4.3.7",
  "type": "multi",
  "question": "Which TWO are benefits of being an AWS Partner listed in the CLF-C02 exam guide? (Select TWO.)",
  "options": [
   "Partner events",
   "Partner volume discounts",
   "A free Enterprise Support plan for every customer",
   "Unlimited service quotas",
   "Exemption from the shared responsibility model"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "The guide lists training, events and volume discounts.",
  "explanation": "The exam guide names partner training and certification, partner events and partner volume discounts as benefits.",
  "optionNotes": [
   "Correct: a listed benefit.",
   "Correct: a listed benefit.",
   "Wrong: not a partner benefit.",
   "Wrong: quotas still apply.",
   "Wrong: shared responsibility still applies."
  ],
  "refs": [
   "https://aws.amazon.com/partners/"
  ],
  "visual": {
   "use": "partners",
   "map": [
    "apn",
    "apn",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.7-04",
  "skill": "4.3.7",
  "type": "multi",
  "question": "A software company wants to reach more AWS customers and sell its product on their AWS bills. Which TWO steps fit? (Select TWO.)",
  "options": [
   "Join the AWS Partner Network",
   "List the product in AWS Marketplace",
   "Report the product to Trust & Safety",
   "Buy Reserved Instances for its customers",
   "Ask AWS Artifact to certify it"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Partner and Marketplace.",
  "explanation": "Joining the APN gives partner programs, and AWS Marketplace lets the company sell to AWS customers with charges on their AWS bills.",
  "optionNotes": [
   "Correct: partner programs.",
   "Correct: sell through Marketplace.",
   "Wrong: Trust & Safety handles abuse.",
   "Wrong: customers buy their own RIs.",
   "Wrong: Artifact holds AWS reports."
  ],
  "refs": [
   "https://aws.amazon.com/partners/",
   "https://docs.aws.amazon.com/marketplace/latest/buyerguide/what-is-marketplace.html"
  ],
  "visual": {
   "use": "partners",
   "map": [
    "apn",
    "mp",
    "ts",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.8-01",
  "skill": "4.3.8",
  "type": "single",
  "question": "A company wants its employees to buy only approved software from AWS Marketplace. Which feature fits?",
  "options": [
   "Private Marketplace",
   "AWS Trust & Safety",
   "AWS Health API",
   "AWS Budgets reports"
  ],
  "answer": [
   0
  ],
  "hint": "A curated catalog.",
  "explanation": "A Private Marketplace experience is a curated catalog of approved products that controls what users in your organization can buy from AWS Marketplace.",
  "optionNotes": [
   "Correct: Private Marketplace governs purchases.",
   "Wrong: Trust & Safety handles abuse.",
   "Wrong: the Health API gives events.",
   "Wrong: Budgets tracks spend."
  ],
  "refs": [
   "https://docs.aws.amazon.com/marketplace/latest/buyerguide/private-marketplace-concepts.html"
  ],
  "visual": {
   "use": "partners",
   "map": [
    "mp",
    "ts",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.8-02",
  "skill": "4.3.8",
  "type": "single",
  "question": "A company bought software licenses through AWS Marketplace and wants to distribute them to accounts in its organization. Which service tracks these granted licenses (entitlements)?",
  "options": [
   "AWS License Manager",
   "Amazon Inspector",
   "AWS Shield",
   "Amazon Route 53"
  ],
  "answer": [
   0
  ],
  "hint": "Licenses and entitlements.",
  "explanation": "License Manager shows granted licenses for products bought from AWS Marketplace, and administrators can distribute entitlements to accounts.",
  "optionNotes": [
   "Correct: License Manager tracks granted licenses.",
   "Wrong: Inspector scans for vulnerabilities.",
   "Wrong: Shield protects against DDoS.",
   "Wrong: Route 53 is DNS."
  ],
  "refs": [
   "https://docs.aws.amazon.com/license-manager/latest/userguide/granted-licenses.html"
  ],
  "visual": {
   "use": "partners",
   "map": [
    "mp",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.8-03",
  "skill": "4.3.8",
  "type": "single",
  "question": "How does buying software in AWS Marketplace help with cost management?",
  "options": [
   "Charges can appear on the AWS bill, with flexible pricing such as free trials, hourly, monthly or annual",
   "All Marketplace software is free",
   "Marketplace removes the need for AWS Budgets because software spend is capped automatically",
   "Marketplace purchases never appear on any bill"
  ],
  "answer": [
   0
  ],
  "hint": "One bill, flexible pricing.",
  "explanation": "Marketplace products offer flexible pricing options, and purchases are billed through AWS, which helps track software spend.",
  "optionNotes": [
   "Correct: flexible pricing on the AWS bill.",
   "Wrong: most products are paid.",
   "Wrong: Budgets can still track spend.",
   "Wrong: purchases are billed."
  ],
  "refs": [
   "https://docs.aws.amazon.com/marketplace/latest/buyerguide/what-is-marketplace.html"
  ],
  "visual": {
   "use": "partners",
   "map": [
    "mp",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.8-04",
  "skill": "4.3.8",
  "type": "multi",
  "question": "Which TWO capabilities does AWS Marketplace offer buyers? (Select TWO.)",
  "options": [
   "Governance with a curated private catalog",
   "Entitlements that can be shared across accounts",
   "Physical servers delivered to the office",
   "Free Enterprise Support",
   "AWS compliance certificates for the buyer's own apps"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Governance and entitlement.",
  "explanation": "AWS Marketplace offers governance (private marketplace) and entitlement management for purchased licenses, along with cost management.",
  "optionNotes": [
   "Correct: governance.",
   "Correct: entitlement management.",
   "Wrong: Marketplace is digital.",
   "Wrong: support plans are separate.",
   "Wrong: customers prove their own compliance."
  ],
  "refs": [
   "https://docs.aws.amazon.com/marketplace/latest/buyerguide/private-marketplace-concepts.html",
   "https://docs.aws.amazon.com/license-manager/latest/userguide/granted-licenses.html"
  ],
  "visual": {
   "use": "partners",
   "map": [
    "mp",
    "mp",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.9-01",
  "skill": "4.3.9",
  "type": "single",
  "question": "A large company wants AWS experts to work with it on a major cloud transformation to reach business outcomes. Which option fits?",
  "options": [
   "AWS Professional Services",
   "AWS Trust & Safety",
   "AWS Knowledge Center",
   "AWS Pricing Calculator"
  ],
  "answer": [
   0
  ],
  "hint": "AWS's own consulting.",
  "explanation": "AWS Professional Services helps customers achieve desired business outcomes with AWS.",
  "optionNotes": [
   "Correct: Professional Services works with customers.",
   "Wrong: Trust & Safety handles abuse.",
   "Wrong: Knowledge Center is self-service articles.",
   "Wrong: the calculator estimates cost."
  ],
  "refs": [
   "https://aws.amazon.com/professional-services/"
  ],
  "visual": {
   "use": "partners",
   "map": [
    "ps",
    "ts",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.9-02",
  "skill": "4.3.9",
  "type": "single",
  "question": "A startup wants technical guidance on the architecture of a new workload. Which AWS role provides architecture guidance?",
  "options": [
   "AWS solutions architects",
   "AWS Trust & Safety",
   "AWS Billing staff",
   "The AWS Health Dashboard"
  ],
  "answer": [
   0
  ],
  "hint": "Architecture experts.",
  "explanation": "AWS solutions architects are technical experts who guide customers on architecture and design.",
  "optionNotes": [
   "Correct: solutions architects guide design.",
   "Wrong: Trust & Safety handles abuse.",
   "Wrong: billing staff handle bills.",
   "Wrong: Health shows events."
  ],
  "refs": [
   "https://aws.amazon.com/professional-services/"
  ],
  "visual": {
   "use": "partners",
   "map": [
    "sa",
    "ts",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-4.3.9-03",
  "skill": "4.3.9",
  "type": "single",
  "question": "Which support plan includes a designated Technical Account Manager who knows the customer's environment?",
  "options": [
   "AWS Enterprise Support",
   "Basic Support",
   "AWS re:Post",
   "AWS Business Support+"
  ],
  "answer": [
   0
  ],
  "hint": "Designated TAM.",
  "explanation": "Enterprise Support includes a designated TAM; Unified Operations also includes one.",
  "optionNotes": [
   "Correct: Enterprise includes a TAM.",
   "Wrong: Basic has no TAM.",
   "Wrong: re:Post is a community site.",
   "Wrong: Business Support+ has no designated TAM."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html"
  ],
  "visual": {
   "use": "support-plans",
   "map": [
    "enterprise",
    "basic",
    null,
    "bsplus"
   ]
  }
 },
 {
  "id": "clf-q-4.3.9-04",
  "skill": "4.3.9",
  "type": "multi",
  "question": "Which TWO are technical assistance options available from AWS? (Select TWO.)",
  "options": [
   "AWS Professional Services",
   "AWS solutions architects",
   "AWS Trust & Safety",
   "AWS Artifact",
   "AWS Budgets"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "People who help with technical work.",
  "explanation": "Professional Services and solutions architects provide technical assistance. Trust & Safety handles abuse, Artifact holds reports and Budgets tracks spend.",
  "optionNotes": [
   "Correct: technical assistance.",
   "Correct: technical assistance.",
   "Wrong: abuse reports.",
   "Wrong: compliance reports.",
   "Wrong: cost tracking."
  ],
  "refs": [
   "https://aws.amazon.com/professional-services/"
  ],
  "visual": {
   "use": "partners",
   "map": [
    "ps",
    "sa",
    "ts",
    null,
    null
   ]
  }
 }
]);
