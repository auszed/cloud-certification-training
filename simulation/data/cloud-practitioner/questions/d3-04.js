addQuestions([
 {
  "id": "clf-q-3.7.1-01",
  "skill": "3.7.1",
  "type": "single",
  "question": "A company wants to add a chatbot to its website that understands what customers type or say. Which service fits?",
  "options": [
   "Amazon Lex",
   "Amazon Polly",
   "Amazon Rekognition",
   "Amazon Textract"
  ],
  "answer": [
   0
  ],
  "hint": "Conversational interfaces.",
  "explanation": "Amazon Lex builds conversational interfaces using voice and text, such as chatbots.",
  "optionNotes": [
   "Correct: Lex builds chatbots.",
   "Wrong: Polly turns text into speech.",
   "Wrong: Rekognition analyzes images and video.",
   "Wrong: Textract extracts text from documents."
  ],
  "refs": [
   "https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html"
  ],
  "visual": {
   "use": "ai-services",
   "map": [
    "lex",
    "polly",
    "rekognition",
    "textract"
   ]
  }
 },
 {
  "id": "clf-q-3.7.1-02",
  "skill": "3.7.1",
  "type": "single",
  "question": "A data science team wants to build, train and deploy its own machine learning models on a fully managed service. Which service fits?",
  "options": [
   "Amazon Comprehend",
   "Amazon SageMaker AI",
   "Amazon Translate",
   "Amazon Transcribe"
  ],
  "answer": [
   1
  ],
  "hint": "Building your own models.",
  "explanation": "Amazon SageMaker AI is a fully managed ML service to build, train and deploy models.",
  "optionNotes": [
   "Wrong: Comprehend is a ready-made NLP service.",
   "Correct: SageMaker AI is for your own models.",
   "Wrong: Translate translates text.",
   "Wrong: Transcribe turns speech into text."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html"
  ],
  "visual": {
   "use": "ai-services",
   "map": [
    "comprehend",
    "sagemaker",
    "translate",
    "transcribe"
   ]
  }
 },
 {
  "id": "clf-q-3.7.1-03",
  "skill": "3.7.1",
  "type": "single",
  "question": "A company receives thousands of scanned invoices and wants to extract the text and form fields automatically. Which service fits?",
  "options": [
   "Amazon Polly",
   "Amazon Lex",
   "Amazon Textract",
   "Amazon Translate"
  ],
  "answer": [
   2
  ],
  "hint": "Documents.",
  "explanation": "Amazon Textract detects and analyzes text in documents, including forms.",
  "optionNotes": [
   "Wrong: Polly speaks text aloud.",
   "Wrong: Lex builds chatbots.",
   "Correct: Textract extracts text and data from documents.",
   "Wrong: Translate translates text."
  ],
  "refs": [
   "https://docs.aws.amazon.com/textract/latest/dg/what-is.html"
  ],
  "visual": {
   "use": "ai-services",
   "map": [
    "polly",
    "lex",
    "textract",
    "translate"
   ]
  }
 },
 {
  "id": "clf-q-3.7.1-04",
  "skill": "3.7.1",
  "type": "multi",
  "question": "A call center wants to turn recorded calls into text and then find the sentiment of each call. Which TWO services fit? (Select TWO.)",
  "options": [
   "Amazon Transcribe",
   "Amazon Comprehend",
   "Amazon Polly",
   "Amazon Rekognition",
   "Amazon Lex"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Speech to text, then text analysis.",
  "explanation": "Amazon Transcribe converts audio to text, and Amazon Comprehend finds insights such as sentiment in the text.",
  "optionNotes": [
   "Correct: speech to text.",
   "Correct: sentiment from text.",
   "Wrong: text to speech, the opposite.",
   "Wrong: images and video.",
   "Wrong: chatbots."
  ],
  "refs": [
   "https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html",
   "https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html"
  ],
  "visual": {
   "use": "ai-services",
   "map": [
    "transcribe",
    "comprehend",
    "polly",
    "rekognition",
    "lex"
   ]
  }
 },
 {
  "id": "clf-q-3.7.2-01",
  "skill": "3.7.2",
  "type": "single",
  "question": "A team wants to run SQL queries directly on log files stored in Amazon S3, without loading them into a database. Which service fits?",
  "options": [
   "Amazon Athena",
   "Amazon Kinesis",
   "AWS Glue",
   "Amazon Redshift"
  ],
  "answer": [
   0
  ],
  "hint": "Query in place.",
  "explanation": "Amazon Athena is an interactive query service to analyze data directly in Amazon S3 using standard SQL.",
  "optionNotes": [
   "Correct: Athena queries S3 with SQL.",
   "Wrong: Kinesis processes streams.",
   "Wrong: Glue prepares and moves data.",
   "Wrong: Redshift is a data warehouse that holds loaded data."
  ],
  "refs": [
   "https://docs.aws.amazon.com/athena/latest/ug/what-is.html"
  ],
  "visual": {
   "use": "analytics-services",
   "map": [
    "athena",
    "kinesis",
    "glue",
    "redshift"
   ]
  }
 },
 {
  "id": "clf-q-3.7.2-02",
  "skill": "3.7.2",
  "type": "single",
  "question": "A website wants to collect click events and process them in real time. Which service fits?",
  "options": [
   "Amazon Athena",
   "Amazon Kinesis Data Streams",
   "Amazon Quick",
   "AWS Glue Data Catalog"
  ],
  "answer": [
   1
  ],
  "hint": "Real-time streams.",
  "explanation": "Amazon Kinesis Data Streams collects and processes large streams of data records in real time.",
  "optionNotes": [
   "Wrong: Athena queries stored data.",
   "Correct: Kinesis processes real-time streams.",
   "Wrong: Quick builds dashboards.",
   "Wrong: the catalog stores metadata."
  ],
  "refs": [
   "https://docs.aws.amazon.com/streams/latest/dev/introduction.html"
  ],
  "visual": {
   "use": "analytics-services",
   "map": [
    "athena",
    "kinesis",
    "quick",
    "glue"
   ]
  }
 },
 {
  "id": "clf-q-3.7.2-03",
  "skill": "3.7.2",
  "type": "single",
  "question": "A company needs to discover, clean and move data from many sources into its data lake with ETL jobs, without managing servers. Which service fits?",
  "options": [
   "AWS Glue",
   "Amazon Kinesis",
   "Amazon Athena",
   "Amazon Quick"
  ],
  "answer": [
   0
  ],
  "hint": "Serverless data integration.",
  "explanation": "AWS Glue is a serverless data integration service with a data catalog and ETL pipelines.",
  "optionNotes": [
   "Correct: Glue does serverless ETL.",
   "Wrong: Kinesis handles streams.",
   "Wrong: Athena runs queries.",
   "Wrong: Quick is for dashboards."
  ],
  "refs": [
   "https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html"
  ],
  "visual": {
   "use": "analytics-services",
   "map": [
    "glue",
    "kinesis",
    "athena",
    "quick"
   ]
  }
 },
 {
  "id": "clf-q-3.7.2-04",
  "skill": "3.7.2",
  "type": "multi",
  "question": "Managers want interactive dashboards of sales data. Which TWO services could the data team use together? (Select TWO.)",
  "options": [
   "Amazon Redshift as the data warehouse",
   "Amazon Quick for dashboards",
   "Amazon Polly to read the numbers aloud",
   "AWS CodeBuild to compile the reports",
   "Amazon Lex to store the data"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Store, then visualize.",
  "explanation": "Amazon Redshift is a petabyte-scale data warehouse, and Amazon Quick (through Quick Sight) builds dashboards and business intelligence.",
  "optionNotes": [
   "Correct: a data warehouse.",
   "Correct: dashboards and BI.",
   "Wrong: Polly speaks text.",
   "Wrong: CodeBuild builds code.",
   "Wrong: Lex builds chatbots."
  ],
  "refs": [
   "https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html",
   "https://docs.aws.amazon.com/quick/latest/userguide/what-is.html"
  ],
  "visual": {
   "use": "analytics-services",
   "map": [
    "redshift",
    "quick",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.8.1-01",
  "skill": "3.8.1",
  "type": "single",
  "question": "An operations team wants one message to go out to many subscribers at once, by email and SMS, when an alarm fires. Which service fits?",
  "options": [
   "Amazon SNS",
   "Amazon SQS",
   "AWS Step Functions",
   "Amazon SES"
  ],
  "answer": [
   0
  ],
  "hint": "Publish and subscribe.",
  "explanation": "Amazon SNS delivers messages from publishers to many subscribers, such as email and SMS endpoints.",
  "optionNotes": [
   "Correct: SNS fans out to many subscribers.",
   "Wrong: SQS holds messages for workers.",
   "Wrong: Step Functions runs workflows.",
   "Wrong: SES sends email only, not SMS fan-out."
  ],
  "refs": [
   "https://docs.aws.amazon.com/sns/latest/dg/welcome.html"
  ],
  "visual": {
   "use": "messaging",
   "map": [
    "sns",
    "sqs",
    "stepfunctions",
    "ses"
   ]
  }
 },
 {
  "id": "clf-q-3.8.1-02",
  "skill": "3.8.1",
  "type": "single",
  "question": "An order system must keep orders safe in a buffer until a worker can process them, so the website and workers are decoupled. Which service fits?",
  "options": [
   "Amazon SNS",
   "Amazon SQS",
   "Amazon EventBridge",
   "Amazon SES"
  ],
  "answer": [
   1
  ],
  "hint": "A queue.",
  "explanation": "Amazon SQS is a hosted queue that decouples distributed components. Messages wait until a consumer processes them.",
  "optionNotes": [
   "Wrong: SNS pushes to subscribers; it does not hold work.",
   "Correct: SQS queues the orders.",
   "Wrong: EventBridge routes events.",
   "Wrong: SES sends email."
  ],
  "refs": [
   "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html"
  ],
  "visual": {
   "use": "messaging",
   "map": [
    "sns",
    "sqs",
    "eventbridge",
    "ses"
   ]
  }
 },
 {
  "id": "clf-q-3.8.1-03",
  "skill": "3.8.1",
  "type": "single",
  "question": "A company wants to send order confirmation emails to customers from its own domain. Which service fits?",
  "options": [
   "Amazon SES",
   "Amazon SQS",
   "AWS Step Functions",
   "Amazon Kinesis"
  ],
  "answer": [
   0
  ],
  "hint": "Email.",
  "explanation": "Amazon SES is an email platform to send and receive email using your own addresses and domains.",
  "optionNotes": [
   "Correct: SES sends email.",
   "Wrong: SQS is a queue.",
   "Wrong: Step Functions runs workflows.",
   "Wrong: Kinesis processes streams."
  ],
  "refs": [
   "https://docs.aws.amazon.com/ses/latest/dg/Welcome.html"
  ],
  "visual": {
   "use": "messaging",
   "map": [
    "ses",
    "sqs",
    "stepfunctions",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.8.1-04",
  "skill": "3.8.1",
  "type": "multi",
  "question": "Which TWO services help connect application components in an event-driven or workflow design? (Select TWO.)",
  "options": [
   "Amazon EventBridge",
   "AWS Step Functions",
   "Amazon EBS",
   "Amazon Rekognition",
   "AWS Artifact"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Events and workflows.",
  "explanation": "EventBridge uses events to connect components, and Step Functions coordinates steps as workflows.",
  "optionNotes": [
   "Correct: routes events.",
   "Correct: orchestrates workflows.",
   "Wrong: block storage.",
   "Wrong: image analysis.",
   "Wrong: compliance reports."
  ],
  "refs": [
   "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html",
   "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html"
  ],
  "visual": {
   "use": "messaging",
   "map": [
    "eventbridge",
    "stepfunctions",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.8.2-01",
  "skill": "3.8.2",
  "type": "single",
  "question": "A company wants a cloud contact center for customer phone calls and chats. Which service fits?",
  "options": [
   "Amazon Connect",
   "Amazon SES",
   "Amazon WorkSpaces",
   "AWS IoT Core"
  ],
  "answer": [
   0
  ],
  "hint": "Contact center.",
  "explanation": "Amazon Connect provides a cloud contact center for customer service across channels.",
  "optionNotes": [
   "Correct: Connect is a contact center.",
   "Wrong: SES sends email.",
   "Wrong: WorkSpaces gives virtual desktops.",
   "Wrong: IoT Core connects devices."
  ],
  "refs": [
   "https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    "connect",
    null,
    "workspaces",
    "iot"
   ]
  }
 },
 {
  "id": "clf-q-3.8.2-02",
  "skill": "3.8.2",
  "type": "single",
  "question": "A marketing team needs to send newsletters and special offers by email to thousands of customers. Which service fits?",
  "options": [
   "Amazon Connect",
   "Amazon SES",
   "Amazon Lex",
   "Amazon SQS"
  ],
  "answer": [
   1
  ],
  "hint": "Bulk email.",
  "explanation": "Amazon SES sends marketing, transactional and newsletter email.",
  "optionNotes": [
   "Wrong: Connect is a contact center.",
   "Correct: SES sends email at scale.",
   "Wrong: Lex builds chatbots.",
   "Wrong: SQS queues messages."
  ],
  "refs": [
   "https://docs.aws.amazon.com/ses/latest/dg/Welcome.html"
  ],
  "visual": {
   "use": "messaging",
   "map": [
    null,
    "ses",
    null,
    "sqs"
   ]
  }
 },
 {
  "id": "clf-q-3.8.2-03",
  "skill": "3.8.2",
  "type": "single",
  "question": "Which AWS service category do Amazon Connect and Amazon SES belong to in the CLF-C02 exam guide?",
  "options": [
   "Business applications",
   "Developer tools",
   "Internet of Things",
   "Storage"
  ],
  "answer": [
   0
  ],
  "hint": "They help a business talk to its customers.",
  "explanation": "The exam guide lists Amazon Connect and Amazon SES under business applications.",
  "optionNotes": [
   "Correct: both are business applications.",
   "Wrong: developer tools include CodeBuild and CodePipeline.",
   "Wrong: IoT includes IoT Core.",
   "Wrong: storage includes S3 and EBS."
  ],
  "refs": [
   "https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html",
   "https://docs.aws.amazon.com/ses/latest/dg/Welcome.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    "connect",
    "codebuild",
    "iot",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.8.2-04",
  "skill": "3.8.2",
  "type": "multi",
  "question": "A support center wants customers who call in to talk to an automated assistant first. Which TWO services could work together? (Select TWO.)",
  "options": [
   "Amazon Connect for the contact center",
   "Amazon Lex for the conversation",
   "Amazon EBS for the calls",
   "AWS CodePipeline for the call routing",
   "Amazon Athena for the voice"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Contact center plus chatbot.",
  "explanation": "Amazon Connect runs the contact center, and Amazon Lex provides the voice and text conversation.",
  "optionNotes": [
   "Correct: the contact center.",
   "Correct: the conversational assistant.",
   "Wrong: block storage.",
   "Wrong: a release pipeline.",
   "Wrong: SQL on S3."
  ],
  "refs": [
   "https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html",
   "https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    "connect",
    null,
    null,
    "codepipeline",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.8.3-01",
  "skill": "3.8.3",
  "type": "single",
  "question": "Which support is included for every AWS customer at no extra cost?",
  "options": [
   "Basic Support: account and billing help, forums, health checks and documentation",
   "A designated Technical Account Manager",
   "24x7 phone access to Cloud Support Engineers for technical cases",
   "Critical workload reviews and runbooks"
  ],
  "answer": [
   0
  ],
  "hint": "Everyone gets the basic plan.",
  "explanation": "All AWS customers have Basic Support: one-on-one responses to account and billing questions, forums, service health checks and documentation.",
  "optionNotes": [
   "Correct: Basic is included for everyone.",
   "Wrong: a TAM comes with Enterprise or Unified Operations.",
   "Wrong: this comes with paid plans such as Business Support+.",
   "Wrong: this comes with Unified Operations."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    null,
    "support",
    "support",
    "support"
   ]
  }
 },
 {
  "id": "clf-q-3.8.3-02",
  "skill": "3.8.3",
  "type": "single",
  "question": "A company wants a designated Technical Account Manager (TAM) and strategic business reviews with AWS experts. Which support plan provides these?",
  "options": [
   "Basic",
   "AWS Business Support+",
   "AWS Enterprise Support",
   "AWS re:Post forums"
  ],
  "answer": [
   2
  ],
  "hint": "The TAM comes with the top plans.",
  "explanation": "AWS Enterprise Support includes a designated TAM and strategic business reviews, on top of the Business Support+ benefits.",
  "optionNotes": [
   "Wrong: Basic has no TAM.",
   "Wrong: Business Support+ has no designated TAM.",
   "Correct: Enterprise includes a TAM.",
   "Wrong: forums are community help."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    null,
    null,
    "support",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.8.3-03",
  "skill": "3.8.3",
  "type": "single",
  "question": "A small company needs 24x7 phone, web and chat access to Cloud Support Engineers and help with third-party software on EC2, without a TAM. Which plan fits?",
  "options": [
   "Basic",
   "AWS Business Support+",
   "AWS Unified Operations",
   "AWS Marketplace"
  ],
  "answer": [
   1
  ],
  "hint": "Engineers around the clock, no TAM.",
  "explanation": "AWS Business Support+ includes 24x7 access to Cloud Support Engineers and third-party software support. A TAM comes with Enterprise Support.",
  "optionNotes": [
   "Wrong: Basic covers account and billing questions.",
   "Correct: Business Support+ fits.",
   "Wrong: Unified Operations adds a TAM and more, at a higher level.",
   "Wrong: Marketplace sells software."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    null,
    "support",
    "support",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.8.3-04",
  "skill": "3.8.3",
  "type": "multi",
  "question": "Which TWO are part of Basic Support? (Select TWO.)",
  "options": [
   "One-on-one responses to account and billing questions",
   "Service health checks",
   "A designated Technical Account Manager",
   "Unlimited technical support cases with Cloud Support Engineers",
   "Strategic business reviews"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "What does every account get?",
  "explanation": "Basic Support includes account and billing help, support forums, service health checks and documentation. TAMs, technical cases and business reviews come with paid plans.",
  "optionNotes": [
   "Correct: part of Basic.",
   "Correct: part of Basic.",
   "Wrong: an Enterprise feature.",
   "Wrong: a paid plan feature.",
   "Wrong: an Enterprise feature."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    null,
    null,
    "support",
    "support",
    "support"
   ]
  }
 },
 {
  "id": "clf-q-3.8.4-01",
  "skill": "3.8.4",
  "type": "single",
  "question": "A team wants a fully managed service that compiles source code, runs unit tests and produces artifacts ready to deploy. Which service fits?",
  "options": [
   "AWS CodeBuild",
   "AWS CodePipeline",
   "AWS X-Ray",
   "Amazon Connect"
  ],
  "answer": [
   0
  ],
  "hint": "Build.",
  "explanation": "AWS CodeBuild is a fully managed build service that compiles code, runs tests and produces artifacts.",
  "optionNotes": [
   "Correct: CodeBuild builds and tests code.",
   "Wrong: CodePipeline automates release stages.",
   "Wrong: X-Ray traces requests.",
   "Wrong: Connect is a contact center."
  ],
  "refs": [
   "https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    "codebuild",
    "codepipeline",
    "xray",
    "connect"
   ]
  }
 },
 {
  "id": "clf-q-3.8.4-02",
  "skill": "3.8.4",
  "type": "single",
  "question": "A team wants to automate the steps of its software release: source, build, test and deploy. Which service fits?",
  "options": [
   "AWS X-Ray",
   "AWS CodePipeline",
   "Amazon SQS",
   "Amazon WorkSpaces"
  ],
  "answer": [
   1
  ],
  "hint": "Continuous delivery.",
  "explanation": "AWS CodePipeline is a continuous delivery service to model, visualize and automate the stages of a release.",
  "optionNotes": [
   "Wrong: X-Ray traces requests.",
   "Correct: CodePipeline automates releases.",
   "Wrong: SQS queues messages.",
   "Wrong: WorkSpaces gives desktops."
  ],
  "refs": [
   "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    "xray",
    "codepipeline",
    null,
    "workspaces"
   ]
  }
 },
 {
  "id": "clf-q-3.8.4-03",
  "skill": "3.8.4",
  "type": "single",
  "question": "Users report that some requests to a distributed application are slow. Which service helps trace requests to find where the delay happens?",
  "options": [
   "AWS CodeBuild",
   "AWS X-Ray",
   "AWS CodePipeline",
   "Amazon SES"
  ],
  "answer": [
   1
  ],
  "hint": "Tracing.",
  "explanation": "AWS X-Ray collects data about the requests an application serves and helps find issues and optimization opportunities.",
  "optionNotes": [
   "Wrong: CodeBuild builds code.",
   "Correct: X-Ray traces requests.",
   "Wrong: CodePipeline releases code.",
   "Wrong: SES sends email."
  ],
  "refs": [
   "https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    "codebuild",
    "xray",
    "codepipeline",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.8.4-04",
  "skill": "3.8.4",
  "type": "multi",
  "question": "Which TWO are AWS tools for developing and deploying applications? (Select TWO.)",
  "options": [
   "AWS CodeBuild",
   "AWS CLI",
   "Amazon Rekognition",
   "Amazon WorkSpaces",
   "AWS IoT Core"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Developer tools in the exam guide.",
  "explanation": "The exam guide lists the AWS CLI, CodeBuild, CodePipeline and X-Ray as developer tools.",
  "optionNotes": [
   "Correct: a developer tool.",
   "Correct: a developer tool.",
   "Wrong: image analysis.",
   "Wrong: virtual desktops.",
   "Wrong: IoT devices."
  ],
  "refs": [
   "https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html",
   "https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-welcome.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    "codebuild",
    null,
    null,
    "workspaces",
    "iot"
   ]
  }
 },
 {
  "id": "clf-q-3.8.5-01",
  "skill": "3.8.5",
  "type": "single",
  "question": "A company wants remote staff to use secure cloud-based Windows desktops from any device. Which service fits?",
  "options": [
   "Amazon WorkSpaces",
   "AWS Amplify",
   "Amazon EC2 Auto Scaling",
   "Amazon Connect"
  ],
  "answer": [
   0
  ],
  "hint": "Virtual desktops.",
  "explanation": "Amazon WorkSpaces provisions virtual, cloud-based desktops running Windows or Linux.",
  "optionNotes": [
   "Correct: WorkSpaces provides cloud desktops.",
   "Wrong: Amplify hosts web apps.",
   "Wrong: Auto Scaling adjusts instance counts.",
   "Wrong: Connect is a contact center."
  ],
  "refs": [
   "https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    "workspaces",
    "amplify",
    null,
    "connect"
   ]
  }
 },
 {
  "id": "clf-q-3.8.5-02",
  "skill": "3.8.5",
  "type": "single",
  "question": "A design school wants students to run one desktop application from a browser without installing it, while the app runs on AWS. Which service fits?",
  "options": [
   "Amazon WorkSpaces Applications (formerly Amazon AppStream 2.0)",
   "AWS IoT Core with a device fleet for each classroom",
   "Amazon SES with links to an installer",
   "AWS CodeBuild"
  ],
  "answer": [
   0
  ],
  "hint": "Stream applications, not whole desktops.",
  "explanation": "Amazon WorkSpaces Applications, the new name of AppStream 2.0, is a fully managed application streaming service that gives users instant access to desktop applications from anywhere.",
  "optionNotes": [
   "Correct: it streams applications to users.",
   "Wrong: IoT Core connects devices.",
   "Wrong: SES sends email.",
   "Wrong: CodeBuild builds code."
  ],
  "refs": [
   "https://docs.aws.amazon.com/appstream2/latest/developerguide/what-is-appstream.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    "apps",
    "iot",
    null,
    "codebuild"
   ]
  }
 },
 {
  "id": "clf-q-3.8.5-03",
  "skill": "3.8.5",
  "type": "single",
  "question": "What is the difference between Amazon WorkSpaces and Amazon WorkSpaces Applications (formerly AppStream 2.0)?",
  "options": [
   "WorkSpaces gives full virtual desktops; WorkSpaces Applications streams individual applications.",
   "WorkSpaces stores objects; WorkSpaces Applications runs databases.",
   "They are the same service, sold under two names in different Regions around the world.",
   "WorkSpaces Applications only runs on premises, on the customer's own hardware."
  ],
  "answer": [
   0
  ],
  "hint": "Whole desktop compared with single apps.",
  "explanation": "WorkSpaces provides complete cloud desktops, while WorkSpaces Applications streams desktop applications to users.",
  "optionNotes": [
   "Correct: this is the difference.",
   "Wrong: neither is storage or a database.",
   "Wrong: they are different services.",
   "Wrong: both are AWS managed services."
  ],
  "refs": [
   "https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces.html",
   "https://docs.aws.amazon.com/appstream2/latest/developerguide/what-is-appstream.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    "workspaces",
    null,
    null,
    "apps"
   ]
  }
 },
 {
  "id": "clf-q-3.8.5-04",
  "skill": "3.8.5",
  "type": "multi",
  "question": "Which TWO services present the output of virtual machines on end-user devices? (Select TWO.)",
  "options": [
   "Amazon WorkSpaces",
   "Amazon WorkSpaces Applications (formerly AppStream 2.0)",
   "Amazon S3",
   "AWS Glue",
   "Amazon SNS"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "End user computing.",
  "explanation": "WorkSpaces delivers desktops and WorkSpaces Applications streams applications to end users. S3, Glue and SNS are storage, data integration and messaging.",
  "optionNotes": [
   "Correct: end user computing.",
   "Correct: end user computing.",
   "Wrong: storage.",
   "Wrong: data integration.",
   "Wrong: messaging."
  ],
  "refs": [
   "https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces.html",
   "https://docs.aws.amazon.com/appstream2/latest/developerguide/what-is-appstream.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    "workspaces",
    "apps",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.8.6-01",
  "skill": "3.8.6",
  "type": "single",
  "question": "A developer wants to host a full-stack web app with Git-based continuous deployment and a global CDN, with little setup. Which service fits?",
  "options": [
   "AWS Amplify",
   "AWS IoT Core",
   "Amazon WorkSpaces",
   "Amazon EMR"
  ],
  "answer": [
   0
  ],
  "hint": "Frontend hosting.",
  "explanation": "AWS Amplify Hosting provides a Git-based workflow to host full-stack serverless web apps with continuous deployment to a global CDN.",
  "optionNotes": [
   "Correct: Amplify hosts web apps.",
   "Wrong: IoT Core connects devices.",
   "Wrong: WorkSpaces gives desktops.",
   "Wrong: EMR runs big data frameworks."
  ],
  "refs": [
   "https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    "amplify",
    "iot",
    "workspaces",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.8.6-02",
  "skill": "3.8.6",
  "type": "single",
  "question": "Which frameworks can AWS Amplify Hosting deploy?",
  "options": [
   "Single-page apps, server-side rendered frameworks and static site generators",
   "Only mainframe COBOL programs moved from an on-premises data center",
   "Only Windows desktop applications installed on EC2",
   "Only database schemas"
  ],
  "answer": [
   0
  ],
  "hint": "Web frameworks.",
  "explanation": "Amplify Hosting supports common SSR frameworks, single-page application frameworks and static site generators.",
  "optionNotes": [
   "Correct: Amplify supports these web frameworks.",
   "Wrong: it is for web apps.",
   "Wrong: desktop apps are streamed with other services.",
   "Wrong: schemas are converted with AWS SCT."
  ],
  "refs": [
   "https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    "amplify",
    null,
    "apps",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.8.6-03",
  "skill": "3.8.6",
  "type": "single",
  "question": "A startup pushes code to Git and wants every push to update its website automatically. Which feature of AWS Amplify helps?",
  "options": [
   "Continuous deployment from the Git repository",
   "Default encryption of S3 objects",
   "A designated TAM",
   "Instance store volumes"
  ],
  "answer": [
   0
  ],
  "hint": "Git-based workflow.",
  "explanation": "Amplify Hosting has a Git-based workflow with continuous deployment, so each push updates the app.",
  "optionNotes": [
   "Correct: continuous deployment from Git.",
   "Wrong: encryption is unrelated.",
   "Wrong: a TAM is a support feature.",
   "Wrong: instance store is EC2 storage."
  ],
  "refs": [
   "https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    "amplify",
    null,
    "support",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.8.6-04",
  "skill": "3.8.6",
  "type": "single",
  "question": "Which service in the exam guide's frontend web and mobile category helps teams build and host web apps?",
  "options": [
   "AWS Amplify",
   "AWS CodeBuild",
   "Amazon Kinesis",
   "AWS Step Functions"
  ],
  "answer": [
   0
  ],
  "hint": "Frontend web and mobile.",
  "explanation": "AWS Amplify is the frontend web and mobile service listed in the exam guide.",
  "optionNotes": [
   "Correct: Amplify is the frontend service.",
   "Wrong: CodeBuild is a developer tool.",
   "Wrong: Kinesis is analytics.",
   "Wrong: Step Functions is application integration."
  ],
  "refs": [
   "https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    "amplify",
    "codebuild",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.8.7-01",
  "skill": "3.8.7",
  "type": "single",
  "question": "A factory wants thousands of sensors to send readings securely to AWS. Which service connects IoT devices to AWS?",
  "options": [
   "AWS IoT Core",
   "Amazon WorkSpaces",
   "AWS Amplify",
   "Amazon SES"
  ],
  "answer": [
   0
  ],
  "hint": "Internet of Things.",
  "explanation": "AWS IoT provides cloud services that connect IoT devices to other devices and AWS cloud services.",
  "optionNotes": [
   "Correct: IoT Core connects devices.",
   "Wrong: WorkSpaces gives desktops.",
   "Wrong: Amplify hosts web apps.",
   "Wrong: SES sends email."
  ],
  "refs": [
   "https://docs.aws.amazon.com/iot/latest/developerguide/what-is-aws-iot.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    "iot",
    "workspaces",
    "amplify",
    null
   ]
  }
 },
 {
  "id": "clf-q-3.8.7-02",
  "skill": "3.8.7",
  "type": "single",
  "question": "Which kind of workload is AWS IoT Core designed for?",
  "options": [
   "Connecting devices such as sensors to the cloud",
   "Hosting virtual desktops for remote employees",
   "Sending marketing emails to thousands of customers",
   "Converting database schemas between engines"
  ],
  "answer": [
   0
  ],
  "hint": "Devices.",
  "explanation": "AWS IoT services connect IoT devices to AWS so their data can be used by other services.",
  "optionNotes": [
   "Correct: IoT Core connects devices.",
   "Wrong: that is WorkSpaces.",
   "Wrong: that is SES.",
   "Wrong: that is AWS SCT."
  ],
  "refs": [
   "https://docs.aws.amazon.com/iot/latest/developerguide/what-is-aws-iot.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    "iot",
    "workspaces",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-3.8.7-03",
  "skill": "3.8.7",
  "type": "single",
  "question": "Smart thermostats send temperature readings to AWS for analysis. Which service should receive the device messages first?",
  "options": [
   "AWS IoT Core",
   "AWS CodePipeline",
   "Amazon WorkSpaces",
   "AWS Support"
  ],
  "answer": [
   0
  ],
  "hint": "The entry point for device data.",
  "explanation": "AWS IoT Core connects the devices to AWS, and other services can then process the data.",
  "optionNotes": [
   "Correct: IoT Core receives device messages.",
   "Wrong: CodePipeline releases software.",
   "Wrong: WorkSpaces gives desktops.",
   "Wrong: Support provides help."
  ],
  "refs": [
   "https://docs.aws.amazon.com/iot/latest/developerguide/what-is-aws-iot.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    "iot",
    "codepipeline",
    "workspaces",
    "support"
   ]
  }
 },
 {
  "id": "clf-q-3.8.7-04",
  "skill": "3.8.7",
  "type": "multi",
  "question": "A company wants device readings to be analyzed in real time after they reach AWS. Which TWO services could work together? (Select TWO.)",
  "options": [
   "AWS IoT Core to connect the devices",
   "Amazon Kinesis Data Streams to process the stream",
   "Amazon WorkSpaces to store the readings",
   "AWS CodeBuild to compile the readings",
   "Amazon Polly to read them aloud"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Connect, then stream.",
  "explanation": "IoT Core connects devices to AWS, and Kinesis Data Streams processes data streams in real time.",
  "optionNotes": [
   "Correct: connects devices.",
   "Correct: processes streams in real time.",
   "Wrong: WorkSpaces is not storage.",
   "Wrong: CodeBuild builds code.",
   "Wrong: Polly speaks text."
  ],
  "refs": [
   "https://docs.aws.amazon.com/iot/latest/developerguide/what-is-aws-iot.html",
   "https://docs.aws.amazon.com/streams/latest/dev/introduction.html"
  ],
  "visual": {
   "use": "other-services",
   "map": [
    "iot",
    null,
    "workspaces",
    "codebuild",
    null
   ]
  }
 }
]);
