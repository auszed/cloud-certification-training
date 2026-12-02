addVisuals([
 {
  "id": "srv-srv-queue-dlq",
  "kind": "compare",
  "title": "From an event to a queue that sets bad messages aside",
  "caption": "The rule needs permission from the queue's own policy, or an execution role on the target. The alarm watches how many messages are visible in the dead-letter queue.",
  "columns": [
   {
    "id": "rule",
    "label": "EventBridge rule"
   },
   {
    "id": "queue",
    "label": "Source queue"
   },
   {
    "id": "map",
    "label": "Lambda event source mapping"
   },
   {
    "id": "dlq",
    "label": "Dead-letter queue"
   }
  ],
  "rows": [
   {
    "label": "Does",
    "key": true,
    "cells": [
     "Picks events by exact values and sends them to the queue",
     "Holds messages until the function has deleted them",
     "Reads batches and deletes what succeeded",
     "Keeps messages that failed too often"
    ]
   },
   {
    "label": "Watch for",
    "cells": [
     "A wrong letter or wrong case means no match and no error",
     "Visibility timeout at least 6 times the function timeout",
     "Without batch item failures, one error returns the whole batch",
     "Same account and Region, longer retention than the source queue"
    ]
   }
  ]
 }
]);
