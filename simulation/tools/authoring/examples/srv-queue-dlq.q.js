addQuestions([
 {
  "id": "srv-q-1.1.3-01",
  "skill": "1.1.3",
  "type": "single",
  "question": "An EventBridge rule shows as many FailedInvocations as Invocations. Its target is an SQS queue with an empty access policy, and the target has no execution role. What fixes it?",
  "options": [
   "Attach an IAM user policy with sqs:SendMessage to the event bus.",
   "Let events.amazonaws.com send messages in the queue policy.",
   "Add a dead-letter queue with a longer retention period to the queue.",
   "Remove the detail type from the event pattern of the rule."
  ],
  "answer": [
   1
  ],
  "optionNotes": [
   "Wrong: event buses don't use IAM user policies to reach a queue.",
   "Correct: without an execution role, the queue's resource-based policy must allow the rule.",
   "Wrong: that handles messages that can't be processed, and none has arrived.",
   "Wrong: the pattern already matches, because the rule is being invoked."
  ],
  "hint": "The events match, but they are refused at the door.",
  "explanation": "When a target has no execution role, EventBridge uses the resource-based policy of the queue. Allow sqs:SendMessage for events.amazonaws.com and limit it to the rule with aws:SourceArn.",
  "visual": {
   "use": "srv-srv-queue-dlq",
   "map": [
    null,
    "queue",
    "dlq",
    "rule"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-use-resource-based.html"
  ]
 },
 {
  "id": "srv-q-1.1.3-02",
  "skill": "1.1.3",
  "type": "single",
  "question": "A Lambda function reads an SQS queue in batches of 10. When one message fails, the other nine are processed again. The function already returns the failed message IDs in `batchItemFailures`. What is missing?",
  "options": [
   "A longer retention period on the queue",
   "A larger memory size and a longer timeout for the function",
   "`ReportBatchItemFailures` in the event source mapping",
   "A maximum receive count of 1 in the redrive policy"
  ],
  "answer": [
   2
  ],
  "optionNotes": [
   "Wrong: retention decides when unread messages expire, not what returns after an error.",
   "Wrong: memory doesn't change which messages go back.",
   "Correct: Lambda reads the list of failed messages only when this response type is turned on.",
   "Wrong: then good messages in a failed batch would also move to the dead-letter queue."
  ],
  "hint": "The function answers, but nobody listens.",
  "explanation": "A partial batch response needs both parts: the function returns the failed IDs, and the event source mapping has ReportBatchItemFailures in its function response types.",
  "visual": {
   "use": "srv-srv-queue-dlq",
   "map": [
    "queue",
    null,
    "map",
    "dlq"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html"
  ]
 },
 {
  "id": "srv-q-1.1.3-03",
  "skill": "1.1.3",
  "type": "multi",
  "question": "A function with a timeout of 60 seconds reads a standard queue through an event source mapping without a batch window. Which TWO settings follow the AWS recommendations for the queue? (Select TWO.)",
  "options": [
   "A visibility timeout of 360 seconds",
   "A visibility timeout of 60 seconds",
   "A maximum receive count of 5",
   "A maximum receive count of 1",
   "A delivery delay of 360 seconds"
  ],
  "answer": [
   0,
   2
  ],
  "optionNotes": [
   "Correct: that is six times the function timeout.",
   "Wrong: there would be no room for retries when the function is throttled.",
   "Correct: at least 5 gives Lambda a few chances before a message is set aside.",
   "Wrong: a single throttled attempt could send a good message to the dead-letter queue.",
   "Wrong: a delay only makes every message wait before its first attempt."
  ],
  "hint": "One number depends on the function timeout, the other one doesn't.",
  "explanation": "AWS recommends a visibility timeout of at least six times the function timeout, and a maxReceiveCount of at least 5 for queues that Lambda reads.",
  "visual": {
   "use": "srv-srv-queue-dlq",
   "map": [
    "queue",
    "queue",
    "dlq",
    "dlq",
    null
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html"
  ]
 },
 {
  "id": "srv-q-1.1.3-04",
  "skill": "1.1.3",
  "type": "single",
  "question": "Messages moved to a dead-letter queue disappear after about a day, although its retention period is 4 days. The standard source queue also keeps messages for 4 days. Why?",
  "options": [
   "Lambda deletes them from the dead-letter queue.",
   "Their age counts from the first send.",
   "The visibility timeout of the source queue is too short.",
   "EventBridge removes events after 24 hours."
  ],
  "answer": [
   1
  ],
  "optionNotes": [
   "Wrong: the function reads only the source queue.",
   "Correct: in standard queues the original send time stays with the message.",
   "Wrong: that only affects how soon a message can be received again.",
   "Wrong: the events already left EventBridge when they reached the queue."
  ],
  "hint": "How old were the messages when they moved?",
  "explanation": "For standard queues, expiration is based on the original enqueue time, also after the move. Give the dead-letter queue a longer retention period than the source queue.",
  "visual": {
   "use": "srv-srv-queue-dlq",
   "map": [
    "map",
    "dlq",
    "queue",
    "rule"
   ]
  },
  "refs": [
   "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html"
  ]
 }
]);
