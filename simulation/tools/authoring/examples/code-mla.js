addCodeDrills([
  {
    "id": "code-1.2-01",
    "skill": "1.2.4",
    "kind": "ml",
    "lang": "python",
    "component": "scikit-learn StandardScaler",
    "title": "Scale the test set with the training statistics",
    "code": "from sklearn.preprocessing import StandardScaler\n\nscaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.____(X_test)",
    "type": "single",
    "options": ["transform", "fit_transform", "fit", "inverse_transform"],
    "answer": [0],
    "optionNotes": [
      "Correct: `transform` applies the mean and standard deviation learned from the training data, so the test set is scaled the same way.",
      "Wrong: `fit_transform` would learn new statistics from the test set. That leaks test data into preprocessing and makes the evaluation too optimistic.",
      "Wrong: `fit` only learns statistics and returns the scaler, not scaled data. It would also refit on the test set.",
      "Wrong: `inverse_transform` turns scaled values back into the original units. The test data here is still unscaled."
    ],
    "explanation": "`StandardScaler` rescales each feature to mean 0 and standard deviation 1. Fit it on the training data only, then call `transform` on validation, test and production data, so every set uses the same training statistics and no test information leaks into the model.",
    "refs": ["https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.StandardScaler.html"],
    "verify": ["py:sklearn.preprocessing:StandardScaler.transform"]
  },
  {
    "id": "code-1.1-01",
    "skill": "1.1.9",
    "kind": "boto3",
    "lang": "python",
    "component": "SageMaker Feature Store runtime",
    "title": "Write one record to an online feature group",
    "code": "import boto3\n\nfs = boto3.client(\"sagemaker-featurestore-runtime\")\nfs.____(\n    FeatureGroupName=\"customers\",\n    Record=[\n        {\"FeatureName\": \"customer_id\", \"ValueAsString\": \"c-1001\"},\n        {\"FeatureName\": \"event_time\", \"ValueAsString\": \"2026-12-15T10:00:00Z\"},\n        {\"FeatureName\": \"orders_30d\", \"ValueAsString\": \"7\"},\n    ],\n)",
    "type": "single",
    "options": ["put_record", "put_item", "put_records", "batch_get_record"],
    "answer": [0],
    "optionNotes": [
      "Correct: `put_record` writes one record to a feature group. Feature Store keeps it in the online store and copies it to the offline store when that is enabled.",
      "Wrong: `put_item` belongs to the Amazon DynamoDB client, not to the Feature Store runtime client.",
      "Wrong: `put_records` is the batch write of the Amazon Kinesis Data Streams client. The Feature Store runtime writes one record per call.",
      "Wrong: `batch_get_record` reads the latest records of several identifiers from the online store. It does not write."
    ],
    "explanation": "The `sagemaker-featurestore-runtime` client reads and writes feature records. `put_record` ingests one record, given as a list of feature names with string values, including the record identifier and the event time feature that the feature group defines. Use it for streaming or per-event ingestion.",
    "refs": ["https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_feature_store_PutRecord.html"],
    "verify": ["api:sagemaker-featurestore-runtime:PutRecord(Record.ValueAsString)"]
  }
]);
