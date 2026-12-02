addLabs([
 {
  "id": "srv-queue-dlq",
  "skill": "1.1.3",
  "title": "Cold-room alarms that never arrive",
  "minutes": 20,
  "story": "A bakery wholesaler keeps frozen dough in 40 cold rooms. Every sensor publishes to the event bus `cold-chain`. Events of the type `TemperatureException` should go through the queue `alarm-queue` to the function `alarm-handler`, which opens a repair ticket. Since the move to EventBridge no ticket has been opened. When the team puts test messages into the queue by hand, one damaged message makes the whole batch repeat for hours. Make the events arrive, and make bad messages step aside.",
  "evidence": [
   {
    "title": "Event on the bus (CloudWatch Logs archive rule)",
    "text": "{\n  \"source\": \"coldchain.sensors\",\n  \"detail-type\": \"TemperatureException\",\n  \"detail\": { \"room\": \"R-17\", \"celsius\": -9.5, \"limit\": -18 }\n}"
   },
   {
    "title": "EventBridge metrics of the rule, last 3 hours",
    "text": "MatchedEvents        0\nInvocations          0\nFailedInvocations    0\n\nAfter a colleague tried a looser pattern for 5 minutes:\nMatchedEvents       12\nInvocations         12\nFailedInvocations   12"
   },
   {
    "title": "Log of alarm-handler during the hand-made test (batch of 10)",
    "text": "09:00:04  m-01 ticket opened\n09:00:11  m-02 ticket opened\n09:00:12  m-03 ERROR KeyError: 'room'\n09:00:12  Returning {\"batchItemFailures\": [{\"itemIdentifier\": \"m-03\"}]}\n09:00:34  m-01 ticket opened    <- second ticket for the same alarm\n09:00:41  m-02 ticket opened    <- second ticket for the same alarm\n09:00:42  m-03 ERROR KeyError: 'room'\n... repeats until the messages are 4 days old"
   }
  ],
  "resources": [
   {
    "id": "rule",
    "name": "temperature-exceptions",
    "kind": "EventBridge rule on the Classic bus cold-chain",
    "settings": [
     {
      "id": "pattern",
      "label": "Event pattern",
      "options": [
       "{ \"source\": [\"coldchain.sensor\"],\n  \"detail-type\": [\"TemperatureException\"] }",
       "{ \"source\": [\"coldchain.sensors\"],\n  \"detail-type\": [\"TemperatureException\"] }",
       "{ \"source\": [\"coldchain.sensors\"],\n  \"detail-type\": [\"temperatureexception\"] }"
      ],
      "value": [
       0
      ],
      "want": [
       1
      ]
     },
     {
      "id": "target",
      "label": "Target (no execution role is configured)",
      "options": [
       "SQS queue alarm-queue",
       "SQS queue alarm-dlq",
       "Lambda function alarm-handler"
      ],
      "value": [
       0
      ],
      "want": [
       0
      ]
     }
    ],
    "icon": "eventbridge-rule"
   },
   {
    "id": "queue",
    "name": "alarm-queue",
    "kind": "SQS standard queue",
    "settings": [
     {
      "id": "policy",
      "label": "Access policy: who may send messages",
      "options": [
       "\"Principal\": { \"Service\": \"sns.amazonaws.com\" },\n\"Action\": \"sqs:SendMessage\",\n\"Condition\": { \"ArnEquals\": { \"aws:SourceArn\": \"arn:aws:sns:eu-west-1:111122223333:cold-chain\" } }",
       "\"Principal\": \"*\",\n\"Action\": \"sqs:*\"",
       "\"Principal\": { \"Service\": \"events.amazonaws.com\" },\n\"Action\": \"sqs:SendMessage\",\n\"Condition\": { \"ArnEquals\": { \"aws:SourceArn\": \"arn:aws:events:eu-west-1:111122223333:rule/cold-chain/temperature-exceptions\" } }"
      ],
      "value": [
       0
      ],
      "want": [
       2
      ]
     },
     {
      "id": "visibility",
      "label": "Visibility timeout (alarm-handler has a timeout of 30 seconds)",
      "options": [
       "30 seconds",
       "60 seconds",
       "180 seconds"
      ],
      "value": [
       0
      ],
      "want": [
       2
      ]
     },
     {
      "id": "redrive",
      "label": "Dead-letter queue",
      "options": [
       "None",
       "alarm-dlq",
       "alarm-queue"
      ],
      "value": [
       0
      ],
      "want": [
       1
      ]
     },
     {
      "id": "receives",
      "label": "Maximum receives before a message moves to the dead-letter queue",
      "options": [
       "1",
       "5",
       "1000"
      ],
      "value": [
       0
      ],
      "want": [
       1
      ]
     }
    ],
    "icon": "sqs"
   },
   {
    "id": "dlq",
    "name": "alarm-dlq",
    "kind": "SQS standard queue",
    "settings": [
     {
      "id": "retention",
      "label": "Message retention period (alarm-queue keeps messages for 4 days)",
      "options": [
       "4 days",
       "1 day",
       "14 days"
      ],
      "value": [
       0
      ],
      "want": [
       2
      ]
     }
    ],
    "icon": "sqs"
   },
   {
    "id": "fn",
    "name": "alarm-handler",
    "kind": "Lambda function",
    "settings": [
     {
      "id": "batch",
      "label": "Event source mapping: batch size",
      "options": [
       "1",
       "10"
      ],
      "value": [
       1
      ],
      "want": [
       1
      ]
     },
     {
      "id": "partial",
      "label": "Event source mapping: report batch item failures",
      "options": [
       "Off",
       "On"
      ],
      "value": [
       0
      ],
      "want": [
       1
      ]
     }
    ],
    "icon": "lambda"
   },
   {
    "id": "alarm",
    "name": "alarm-dlq-not-empty",
    "kind": "CloudWatch alarm, sends to the on-call team",
    "settings": [
     {
      "id": "metric",
      "label": "Metric of alarm-dlq",
      "options": [
       "NumberOfMessagesSent",
       "ApproximateNumberOfMessagesVisible",
       "NumberOfMessagesDeleted"
      ],
      "value": [
       0
      ],
      "want": [
       1
      ]
     },
     {
      "id": "threshold",
      "label": "Alarm when the value is",
      "options": [
       "1 or more",
       "100 or more"
      ],
      "value": [
       0
      ],
      "want": [
       0
      ]
     }
    ],
    "icon": "cloudwatch-alarm"
   }
  ],
  "tasks": [
   {
    "text": "Make the rule match the sensors' events.",
    "fix": [
     "rule.pattern",
     "rule.target"
    ],
    "ok": "MatchedEvents rises to 12 in five minutes.",
    "bad": "MatchedEvents stays at 0. The sensors are sending, but the rule doesn't recognise their events.",
    "hint": "Compare the pattern with the event on the bus, letter by letter.",
    "why": "A value in an event pattern must match exactly, including upper and lower case. The sensors send `coldchain.sensors`, and the pattern had `coldchain.sensor`."
   },
   {
    "text": "Let the rule deliver to the queue, and let nobody else send.",
    "fix": [
     "queue.policy"
    ],
    "ok": "Invocations 12, FailedInvocations 0. The queue receives the events.",
    "bad": "FailedInvocations is as high as Invocations, or the queue accepts messages from anyone.",
    "hint": "Without an execution role on the target, the queue's own policy decides. Which service sends, and from which rule?",
    "why": "The target has no execution role, so EventBridge uses the queue's own policy and needs `sqs:SendMessage` there. The condition on `aws:SourceArn` limits it to this one rule. A policy for `*` would also work, but then anyone could send."
   },
   {
    "text": "Stop good messages from being processed twice when one message in the batch fails.",
    "fix": [
     "fn.partial",
     "queue.visibility"
    ],
    "ok": "m-03 comes back alone. m-01 and m-02 are deleted after their first run.",
    "bad": "Tickets are still opened twice: the whole batch returns to the queue, or it returns while the function is still working.",
    "hint": "The function already returns the failed message ID. Does Lambda read that answer? And how long is a batch hidden while it's being worked on?",
    "why": "With `ReportBatchItemFailures` on, Lambda returns only the failed messages to the queue. AWS recommends a visibility timeout of at least six times the function timeout: 6 x 30 = 180 seconds."
   },
   {
    "text": "Move a message out of the way after five failed attempts and keep it long enough to study it.",
    "fix": [
     "queue.redrive",
     "queue.receives",
     "dlq.retention"
    ],
    "ok": "After the fifth receive m-03 is in alarm-dlq, and it stays there for 14 days counted from its first day in alarm-queue.",
    "bad": "The damaged message is retried until it expires, moves away after a single hiccup, or expires in the dead-letter queue before anyone looks.",
    "hint": "A standard queue doesn't restart a message's age when it moves. What does that mean for two queues with the same retention?",
    "why": "AWS recommends at least 5 receives for a queue that Lambda reads. In standard queues the age counts from the first send, so the dead-letter queue needs a longer retention than the source queue."
   },
   {
    "text": "Tell the on-call team as soon as one message is set aside.",
    "fix": [
     "alarm.metric",
     "alarm.threshold"
    ],
    "ok": "The alarm goes to ALARM soon after m-03 reaches alarm-dlq.",
    "bad": "There is a message in alarm-dlq and the alarm is still OK.",
    "hint": "Messages that SQS moves by itself are not counted as sent.",
    "why": "`NumberOfMessagesSent` ignores messages that SQS moves to a dead-letter queue. `ApproximateNumberOfMessagesVisible` shows how many are waiting there."
   }
  ],
  "real": {
   "cost": "EventBridge, SQS and Lambda cost close to nothing for a few test messages. The CloudWatch alarm is billed while it exists, so delete it at the end.",
   "steps": [
    "In SQS, create the standard queue `alarm-dlq` with a retention period of 14 days.",
    "Create the standard queue `alarm-queue` with a visibility timeout of 180 seconds. Turn on the dead-letter queue, choose `alarm-dlq` and set the maximum receives to 5.",
    "In EventBridge, create the event bus `cold-chain`. Choose the type that works with rules, which the console calls Custom Event Bus - Classic. Add a rule on it with the event pattern from this lab. Choose `alarm-queue` as the target.",
    "Open the access policy of `alarm-queue` and read the statement that lets `events.amazonaws.com` send. If it's missing, add it with your rule's ARN in the condition.",
    "In Lambda, create the Python function `alarm-handler` with a timeout of 30 seconds. Let it raise an error when `room` is missing, catch it per message and return the failed IDs in `batchItemFailures`.",
    "Give the function's role `sqs:ReceiveMessage`, `sqs:DeleteMessage` and `sqs:GetQueueAttributes` on `alarm-queue`. Then add the queue as a trigger with batch size 10 and report batch item failures turned on.",
    "In CloudWatch, create an alarm on `ApproximateNumberOfMessagesVisible` of `alarm-dlq` for 1 or more."
   ],
   "verify": [
    "Send a good event with \"Send events\" on the bus `cold-chain`. The function's log shows one ticket.",
    "Send an event without `room`. After five attempts the message is in `alarm-dlq` and the alarm is in the state ALARM.",
    "Change the source in a test event to `coldchain.sensor`. Nothing arrives, because the pattern doesn't match."
   ],
   "cleanup": [
    "Delete the rule, then the event bus `cold-chain`.",
    "Delete the function, its log group and its role.",
    "Delete both queues and the CloudWatch alarm."
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-patterns.html",
   "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-use-resource-based.html",
   "https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html",
   "https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html",
   "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html",
   "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-available-cloudwatch-metrics.html"
  ]
 }
]);
