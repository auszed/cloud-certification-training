addQuestions([
{
 "id": "q-1.2.1-02", "skill": "1.2.1", "type": "single",
 "question": "A business analyst must clean a sales table every week: remove duplicate orders, fill missing prices with the median, and standardize country names. The analyst does not write code and wants to build the steps once in a visual tool and run them on a schedule. Which service fits BEST?",
 "options": [
  "Spark on Amazon EMR, with a cluster that the analyst configures and a job that the analyst writes in Scala.",
  "AWS Glue DataBrew, with a recipe and a scheduled recipe job.",
  "Amazon Athena, with a view for each cleaning step.",
  "AWS Lambda, with one function for each column."
 ],
 "answer": [1],
 "hint": "No code, built-in cleaning transforms, and a schedule.",
 "explanation": "AWS Glue DataBrew is a visual data preparation tool. The analyst builds a recipe from built-in transforms, such as removing duplicates and filling missing values, and a recipe job applies it to the full dataset on a schedule.",
 "optionNotes": [
  "Wrong: clusters and Scala code are far from a no-code tool.",
  "Correct: a visual recipe, run as a scheduled job.",
  "Wrong: views need SQL, and Athena is a query engine, not a preparation tool.",
  "Wrong: this is custom code for a standard task."
 ],
 "visual": {"use": "data-prep-tools", "map": ["emr", "databrew", null, null]},
 "library": ["glue-databrew"],
 "refs": ["https://docs.aws.amazon.com/databrew/latest/dg/what-is.html"]
},
{
 "id": "q-1.2.1-03", "skill": "1.2.1", "type": "single",
 "question": "A data engineering team has PySpark scripts that join and reshape 4 TB of order and clickstream data every hour for model training. The team wants to keep its Spark code but does not want to create or manage clusters. Which service should the team use?",
 "options": [
  "AWS Glue DataBrew recipes, rebuilt by hand from the logic of the PySpark scripts.",
  "SageMaker Data Wrangler in SageMaker Canvas.",
  "AWS Glue ETL jobs.",
  "A single large Amazon EC2 instance with pandas."
 ],
 "answer": [2],
 "hint": "Spark code, serverless.",
 "explanation": "AWS Glue ETL runs Spark jobs, including PySpark scripts, on serverless capacity. The team keeps its code, and AWS Glue provides and scales the workers for each run.",
 "optionNotes": [
  "Wrong: the team would have to rebuild its code as visual recipes.",
  "Wrong: Data Wrangler is a visual tool for ML feature preparation, not a host for existing Spark scripts.",
  "Correct: the existing PySpark code runs with no cluster to manage.",
  "Wrong: pandas on one instance does not scale to 4 TB every hour."
 ],
 "visual": {"use": "data-prep-tools", "map": ["databrew", "dw", "glue", null]},
 "library": ["glue-etl"],
 "refs": ["https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html"]
},
{
 "id": "q-1.2.1-04", "skill": "1.2.1", "type": "single",
 "question": "A team processes petabytes of logs with Spark. It needs specific Spark versions, custom native libraries on every node, and fine control over instance types and cluster settings. Which option gives this level of control?",
 "options": [
  "AWS Glue DataBrew.",
  "SageMaker Data Wrangler, with a custom pandas transform that loads the native libraries at run time.",
  "Amazon Athena.",
  "Spark on Amazon EMR."
 ],
 "answer": [3],
 "hint": "The team wants to configure the cluster itself.",
 "explanation": "Amazon EMR runs Spark on clusters that you configure: release versions, instance types, bootstrap actions for custom libraries, and Spark settings. It is the choice when a workload needs that control, at the cost of more to manage.",
 "optionNotes": [
  "Wrong: DataBrew is a no-code tool with built-in transforms.",
  "Wrong: Data Wrangler is not a platform for custom Spark clusters.",
  "Wrong: Athena is a serverless SQL query service.",
  "Correct: full control over the Spark cluster and its software."
 ],
 "visual": {"use": "data-prep-tools", "map": ["databrew", "dw", null, "emr"]},
 "library": [],
 "refs": ["https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-what-is-emr.html"]
},
{
 "id": "q-1.2.2-01", "skill": "1.2.2", "type": "multi",
 "question": "A recommender needs the latest session features within milliseconds at inference time. The training pipeline needs every historical value of the same features. The team wants one place where features are defined once and used by both. Which parts of SageMaker Feature Store serve these two needs? (Select TWO.)",
 "options": [
  "The online store, for low-latency reads of the latest record.",
  "The offline store, for the full history in Amazon S3.",
  "A notebook's local disk, for copies of the features.",
  "The model registry, for feature versions.",
  "An Amazon SQS queue, for the latest record."
 ],
 "answer": [0, 1],
 "hint": "One store answers fast. The other keeps everything.",
 "explanation": "A feature group can have an online store and an offline store. The online store keeps the latest record for each identifier and returns it with low latency. The offline store keeps all records over time in Amazon S3, for training and analysis. Both are filled by the same writes.",
 "optionNotes": [
  "Correct: the latest values for inference.",
  "Correct: the history for training.",
  "Wrong: local copies are not shared and go stale.",
  "Wrong: the model registry versions models.",
  "Wrong: a queue is not a feature lookup."
 ],
 "visual": {"use": "feature-store-stores", "map": ["online", "offline", null, null, null]},
 "library": ["feature-store"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-concepts.html"]
},
{
 "id": "q-1.2.2-02", "skill": "1.2.2", "type": "single",
 "question": "A team builds a training set by joining orders with customer features from the offline store of SageMaker Feature Store. The model looks excellent offline and poor in production. The team finds that each order was joined with the customer's newest feature values, including values from after the order. How should the join be done?",
 "options": [
  "For each order, with the latest feature record whose event time is before the order time.",
  "For each order, with the average of all feature records of the customer, including records from after the order.",
  "For each order, with a random feature record of the customer.",
  "For each order, with the newest record in the online store."
 ],
 "answer": [0],
 "hint": "At prediction time, the future is not known.",
 "explanation": "A training example may only use information that existed at the time of the event. A point-in-time correct join takes, for each order, the most recent feature record with an event time before the order. The offline store keeps the event time of every record for this purpose.",
 "optionNotes": [
  "Correct: only values that were known at order time are used.",
  "Wrong: an average over all records still includes future values.",
  "Wrong: a random record can come from the future, too.",
  "Wrong: the online store holds only today's values."
 ],
 "visual": {"use": "feature-store-stores", "map": ["offline", null, null, "online"]},
 "library": ["feature-store", "athena"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-concepts.html"]
},
{
 "id": "q-1.2.2-03", "skill": "1.2.2", "type": "single",
 "question": "A feature group holds 40 features for each customer. A streaming job updates only one of them, the number of views in the last 10 minutes, several times per minute. Writing the whole record each time is wasteful. Which online store type supports updating single features of a record?",
 "options": [
  "The Standard tier, with a larger number of PutRecord calls for each update of the record.",
  "The Standard_V2 tier, with UpdateRecord.",
  "The offline store, with the Apache Iceberg table format.",
  "No tier. A record can only be replaced as a whole."
 ],
 "answer": [1],
 "hint": "One tier adds partial writes.",
 "explanation": "The Standard_V2 online store tier supports partial writes: UpdateRecord changes individual features of an existing record without rewriting the others. The Standard tier replaces the whole record with each PutRecord.",
 "optionNotes": [
  "Wrong: PutRecord in the Standard tier writes the whole record every time.",
  "Correct: single features are updated in place.",
  "Wrong: the offline store is not used for low-latency updates.",
  "Wrong: partial writes exist in the Standard_V2 tier."
 ],
 "visual": {"use": "feature-store-stores", "map": ["online", "standardv2", "offline", null]},
 "library": ["feature-store"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-concepts.html", "https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-ingest-data.html"]
},
{
 "id": "q-1.2.2-04", "skill": "1.2.2", "type": "single",
 "question": "A feature group has an online store and an offline store. Because of a network delay, a record for a customer arrives with an event time that is older than the event time of the record that is already in the online store. What happens to the late record?",
 "options": [
  "It replaces the newer record in the online store, because it arrived last and the store keeps the last write.",
  "It is rejected, and it is not stored anywhere.",
  "It is written to the offline store as history, and the online store keeps the newer record.",
  "It is merged with the newer record, feature by feature."
 ],
 "answer": [2],
 "hint": "The online store keeps the record with the latest event time, not the latest arrival.",
 "explanation": "The online store keeps the record with the most recent event time for each identifier. A record with an older event time does not replace it. The record is still part of the history, so it is written to the offline store.",
 "optionNotes": [
  "Wrong: arrival order does not decide. The event time does.",
  "Wrong: the record is kept as history.",
  "Correct: history goes offline, and the latest value stays online.",
  "Wrong: records are not merged."
 ],
 "visual": {"use": "feature-store-stores", "map": ["online", null, "offline", null]},
 "library": ["feature-store"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-ingest-data.html"]
},
{
 "id": "q-1.2.3-01", "skill": "1.2.3", "type": "single",
 "question": "Click events flow through Amazon Kinesis Data Streams. For each session, a team needs the number of product views in the last 10 minutes, recalculated every minute, and available within seconds. Which service is built for this kind of transformation?",
 "options": [
  "Amazon Managed Service for Apache Flink.",
  "Amazon Data Firehose, with delivery to Amazon S3 every 15 minutes and a query on the delivered files.",
  "An AWS Glue crawler.",
  "Amazon S3 Lifecycle rules."
 ],
 "answer": [0],
 "hint": "Windows over time, with state for each session.",
 "explanation": "Amazon Managed Service for Apache Flink runs stateful stream processing. A hopping window of 10 minutes that slides every minute, grouped by session, gives exactly this aggregate, and results are written within seconds.",
 "optionNotes": [
  "Correct: stateful, windowed aggregation on a stream.",
  "Wrong: Firehose delivers data to destinations. It does not compute sliding windows within seconds.",
  "Wrong: a crawler discovers schemas.",
  "Wrong: lifecycle rules move or delete objects."
 ],
 "visual": {"use": "streaming-options", "map": ["flink", "firehose", null, null]},
 "library": ["managed-flink", "kinesis-data-streams"],
 "refs": ["https://docs.aws.amazon.com/managed-flink/latest/java/what-is.html"]
},
{
 "id": "q-1.2.3-02", "skill": "1.2.3", "type": "single",
 "question": "Events are delivered to Amazon S3 through Amazon Data Firehose. Before delivery, each record needs a simple change: an IP address must be removed, and a timestamp must be converted to ISO format. No aggregation across records is needed. Which approach has the LEAST operational effort?",
 "options": [
  "An Apache Flink application with a keyed state for every record and a cluster of several task managers.",
  "A nightly Spark job on Amazon EMR that rewrites all delivered files.",
  "A data transformation AWS Lambda function on the Firehose stream.",
  "A manual edit of the files in Amazon S3."
 ],
 "answer": [2],
 "hint": "A small, stateless change for each record, inside the delivery stream.",
 "explanation": "Amazon Data Firehose can invoke an AWS Lambda function to transform records before delivery. A stateless, per-record change such as dropping a field or reformatting a value fits this well, with no cluster or stream processing application to operate.",
 "optionNotes": [
  "Wrong: stateful stream processing is more than a per-record change needs.",
  "Wrong: the raw IP addresses would sit in S3 until the nightly job runs.",
  "Correct: a per-record transform in the delivery path.",
  "Wrong: this is not a process."
 ],
 "visual": {"use": "streaming-options", "map": ["flink", null, "lambda", null]},
 "library": ["lambda"],
 "refs": ["https://docs.aws.amazon.com/firehose/latest/dev/data-transformation.html"]
},
{
 "id": "q-1.2.3-03", "skill": "1.2.3", "type": "single",
 "question": "A Flink job counts clicks in 10-minute windows. Mobile clients sometimes send events a few seconds late. With the current setup, late events are counted in the wrong window, because the job uses the time at which each event is processed. What should the team change?",
 "options": [
  "The job should use the processing time with a larger window of 20 minutes, so that late events still fall inside.",
  "The job should use the event time from each record, with a watermark that allows a few seconds of lateness.",
  "The job should drop all events from mobile clients.",
  "The stream should have more shards."
 ],
 "answer": [1],
 "hint": "The event knows when it happened.",
 "explanation": "Event-time processing assigns each event to a window by the timestamp in the record, not by its arrival. A watermark tells the job how long to wait for late events before it closes a window, so events that arrive a few seconds late still land in the right window.",
 "optionNotes": [
  "Wrong: a larger window still assigns events by arrival, and it changes the feature.",
  "Correct: event time with a watermark handles late events.",
  "Wrong: this throws away real data.",
  "Wrong: shards add throughput, not correct time handling."
 ],
 "visual": {"use": "streaming-options", "map": [null, "flink", null, "kds"]},
 "library": ["managed-flink"],
 "refs": ["https://docs.aws.amazon.com/managed-flink/latest/java/how-fault.html", "https://docs.aws.amazon.com/managed-flink/latest/java/what-is.html"]
},
{
 "id": "q-1.2.3-04", "skill": "1.2.3", "type": "single",
 "question": "A streaming job in Amazon Managed Service for Apache Flink keeps running counts for each session in memory. After a node failure, the team wants the job to continue with the counts that it had, without losing or double counting events. Which Flink feature provides this?",
 "options": [
  "A larger retention period of the source stream alone.",
  "A second copy of the job that runs in another account and writes the same counts.",
  "A CloudWatch dashboard of the counts.",
  "Checkpoints of the application state."
 ],
 "answer": [3],
 "hint": "The state must be saved regularly and restored.",
 "explanation": "Flink takes periodic checkpoints of an application's state, such as the contents of open windows, together with the positions in the source. After a failure, the job restores the last checkpoint and continues from there, so the counts are not lost.",
 "optionNotes": [
  "Wrong: retention keeps the raw events, but the in-memory counts are still lost.",
  "Wrong: two jobs would write the features twice.",
  "Wrong: a dashboard shows numbers. It restores nothing.",
  "Correct: saved state is restored after a failure."
 ],
 "visual": {"use": "streaming-options", "map": ["kds", null, null, "flink"]},
 "library": ["managed-flink"],
 "refs": ["https://docs.aws.amazon.com/managed-flink/latest/java/how-fault.html"]
},
{
 "id": "q-1.2.4-02", "skill": "1.2.4", "type": "single",
 "question": "A numeric feature, the delivery distance, contains a few extreme values from data entry errors that cannot all be removed. With a standard scaler, these values distort the mean and the standard deviation, and most scaled values end up in a narrow band. Which scaler in SageMaker Data Wrangler is designed for this situation?",
 "options": [
  "The Robust Scaler.",
  "The Min Max Scaler, which maps the smallest value to 0 and the largest value to 1.",
  "The Max Absolute Scaler.",
  "No scaler. The feature should be one-hot encoded."
 ],
 "answer": [0],
 "hint": "One scaler uses statistics that outliers hardly move.",
 "explanation": "The Robust Scaler uses statistics that resist outliers, such as the median and a range between quantiles, where the standard scaler uses the mean and the standard deviation. A few extreme values then have little effect on the scaling of the rest.",
 "optionNotes": [
  "Correct: its statistics are not pulled by outliers.",
  "Wrong: one extreme value sets the maximum and squeezes all other values together.",
  "Wrong: the largest absolute value sets the scale, so outliers dominate.",
  "Wrong: one-hot encoding is for categories, not for a continuous distance."
 ],
 "visual": {"use": "feature-transforms", "map": [null, "minmax", null, "onehot"]},
 "library": ["data-wrangler", "feature-transforms"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html"]
},
{
 "id": "q-1.2.4-03", "skill": "1.2.4", "type": "single",
 "question": "A linear model must use the feature country, which has 12 possible text values with no natural order. Which transformation should the ML engineer apply?",
 "options": [
  "A log transformation.",
  "Standardization of the country names by alphabetical position, so that the values have a mean of 0.",
  "One-hot encoding.",
  "Min-max scaling."
 ],
 "answer": [2],
 "hint": "The values are categories, and no category is larger than another.",
 "explanation": "One-hot encoding turns each category into its own 0/1 column. A linear model can then learn a separate weight for each country. Numbering the countries would suggest an order and distances that do not exist.",
 "optionNotes": [
  "Wrong: a log transformation needs numbers.",
  "Wrong: alphabetical positions invent an order between countries.",
  "Correct: one 0/1 column for each category.",
  "Wrong: scaling needs numbers and keeps a false order."
 ],
 "visual": {"use": "feature-transforms", "map": ["log", "standard", "onehot", "minmax"]},
 "library": ["feature-transforms"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html"]
},
{
 "id": "q-1.2.4-04", "skill": "1.2.4", "type": "single",
 "question": "A linear model predicts the return rate of orders. Customer age has a clear effect, but not a straight-line one: the rate is high for young and for old customers and low in between. Which feature engineering step lets a linear model capture this pattern?",
 "options": [
  "Min-max scaling of the age to the range from 0 to 1, so that the weight of the feature is easier to learn.",
  "Binning the age into bands, with one feature for each band.",
  "Removing the age feature.",
  "Standardization of the age."
 ],
 "answer": [1],
 "hint": "A linear model can give each range its own weight if the ranges are separate features.",
 "explanation": "Binning groups a numeric value into ranges. With one indicator for each age band, a linear model learns a separate weight for each band and can represent a relation that goes up, down, and up again. Scaling only changes the units and keeps the relation a straight line.",
 "optionNotes": [
  "Wrong: a scaled age still has a single weight and a straight-line effect.",
  "Correct: each band gets its own weight.",
  "Wrong: this throws away a useful signal.",
  "Wrong: standardization keeps the straight-line effect, too."
 ],
 "visual": {"use": "feature-transforms", "map": ["minmax", "binning", null, "standard"]},
 "library": ["feature-transforms"],
 "refs": ["https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html"]
},
{
 "id": "q-1.2.5-02", "skill": "1.2.5", "type": "single",
 "question": "A shop builds a search in which customers upload a photo of a part and get matching product photos. The team embeds its catalog photos with Amazon Nova Multimodal Embeddings and stores the vectors. Which embedding purpose should the team set for the stored catalog photos?",
 "options": [
  "IMAGE_RETRIEVAL, the same purpose as for the customers' query photos.",
  "CLASSIFICATION.",
  "CLUSTERING.",
  "GENERIC_INDEX."
 ],
 "answer": [3],
 "hint": "Stored items and queries use different purposes.",
 "explanation": "With Amazon Nova Multimodal Embeddings, content that is stored and searched is embedded with the purpose GENERIC_INDEX. Queries use a retrieval purpose that matches the index, such as IMAGE_RETRIEVAL for an index of images.",
 "optionNotes": [
  "Wrong: the retrieval purposes are for the query side.",
  "Wrong: this purpose tunes vectors for classification tasks.",
  "Wrong: this purpose tunes vectors for clustering tasks.",
  "Correct: the purpose for content in the index."
 ],
 "visual": {"use": "rag-pipeline", "map": ["retrieve", null, null, "embed"]},
 "library": ["nova-multimodal-embeddings"],
 "refs": ["https://docs.aws.amazon.com/nova/latest/userguide/embeddings-schema.html", "https://docs.aws.amazon.com/nova/latest/userguide/nova-embeddings.html"]
},
{
 "id": "q-1.2.5-03", "skill": "1.2.5", "type": "single",
 "question": "A team wants to make its 20-minute installation videos searchable by text, so that a search can jump to the right part of a video. A single embedding of Amazon Nova Multimodal Embeddings covers at most 30 seconds of video. How should the team embed the videos?",
 "options": [
  "With one synchronous call for each whole video, which the model shortens to its first 30 seconds automatically.",
  "With the asynchronous API and segmented embedding, which returns one vector for each segment.",
  "With a text embedding of each video's file name only.",
  "With one embedding of each video's thumbnail image."
 ],
 "answer": [1],
 "hint": "Long media must be cut into parts, and each part needs its own vector.",
 "explanation": "Long video and audio are embedded with the asynchronous API, which segments the media, for example into 15-second parts, and returns an embedding for each segment. Storing each vector with its start time lets a search return the right moment in the video.",
 "optionNotes": [
  "Wrong: only the beginning of each video would be searchable.",
  "Correct: one vector per segment, with a position in the video.",
  "Wrong: a file name says little about the content.",
  "Wrong: one image cannot represent 20 minutes."
 ],
 "visual": {"use": "rag-pipeline", "map": [null, "embed", null, null]},
 "library": ["nova-multimodal-embeddings"],
 "refs": ["https://docs.aws.amazon.com/nova/latest/userguide/nova-embeddings.html"]
},
{
 "id": "q-1.2.5-04", "skill": "1.2.5", "type": "single",
 "question": "A team builds a search over 80,000 text-only policy documents. There are no images, audio, or video, and none are planned. Storage cost matters. Which kind of embedding model should the team choose?",
 "options": [
  "A text embedding model, with an output size that the team validates on its own test questions.",
  "A multimodal embedding model at its largest output size, in case images are added one day.",
  "An image generation model.",
  "A speech-to-speech model."
 ],
 "answer": [0],
 "hint": "Choose the model for the data that exists.",
 "explanation": "For text-only content, a text embedding model is the fitting choice. Models such as Amazon Titan Text Embeddings V2 offer several output sizes, and a smaller size lowers storage cost when retrieval quality on the team's own test questions stays acceptable.",
 "optionNotes": [
  "Correct: a text model, sized by measurement.",
  "Wrong: multimodal capability and the largest vectors cost more with no benefit for text-only data.",
  "Wrong: this generates images. It does not embed text.",
  "Wrong: this is for voice conversations."
 ],
 "visual": {"use": "rag-pipeline", "map": ["embed", null, null, null]},
 "library": ["embeddings"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-titan-embed-text.html"]
},
{
 "id": "q-1.2.6-01", "skill": "1.2.6", "type": "single",
 "question": "A team prepares text for continued pre-training of an FM whose maximum sequence length is 8,192 tokens. The team cuts the text into pieces of 30,000 characters, and many pieces are truncated during training. What should the team do?",
 "options": [
  "Count tokens with the model's tokenizer, and pack whole samples up to the token limit.",
  "Cut the text into pieces of 60,000 characters, so that fewer pieces are needed for the same corpus.",
  "Remove all spaces from the text.",
  "Convert the text to capital letters."
 ],
 "answer": [0],
 "hint": "The limit is in tokens, and tokens are not characters.",
 "explanation": "Models read tokens, and the number of tokens for a text depends on the tokenizer and the language. Text preparation counts tokens with the model's tokenizer and packs complete samples into sequences that stay within the limit, so nothing is cut off in the middle.",
 "optionNotes": [
  "Correct: the limit is respected in the unit that the model uses.",
  "Wrong: longer pieces are truncated even more.",
  "Wrong: this destroys the text and does not control the token count.",
  "Wrong: letter case does not solve a length problem."
 ],
 "visual": {"use": "fm-customization", "map": ["cpt", null, null, null]},
 "library": ["continued-pretraining"],
 "refs": ["https://docs.aws.amazon.com/nova/latest/nova2-userguide/nova-data-prep-cpt-2.html"]
},
{
 "id": "q-1.2.6-02", "skill": "1.2.6", "type": "single",
 "question": "A team trains an FM on 2 million catalog records that are written as text, always with the same fields in the same order. After training, the model completes records well only when the fields appear in exactly that order. Which domain-specific augmentation of the training text addresses this?",
 "options": [
  "Training for more epochs on the same records, so that the model sees the field order more often.",
  "Shuffling the order of the fields, and leaving out some fields at random, in the training records.",
  "Sorting the records by product name.",
  "Removing all field names from the records."
 ],
 "answer": [1],
 "hint": "The model learned the layout instead of the content.",
 "explanation": "Augmentation varies the training text in ways that keep its meaning. For structured records, shuffling the field order and dropping some fields at random stops the model from memorizing one fixed layout, so it learns the relations between the values.",
 "optionNotes": [
  "Wrong: more passes over the same layout strengthen the memorization.",
  "Correct: varied layouts force the model to learn the content.",
  "Wrong: the order of records does not change the layout inside a record.",
  "Wrong: without field names, the values lose their meaning."
 ],
 "visual": {"use": "fm-customization", "map": [null, "cpt", null, null]},
 "library": ["continued-pretraining"],
 "refs": ["https://docs.aws.amazon.com/nova/latest/nova2-userguide/nova-data-prep-cpt-2.html"]
},
{
 "id": "q-1.2.6-03", "skill": "1.2.6", "type": "single",
 "question": "A text corpus for model customization was collected from several internal systems. The same service manual appears in 300 nearly identical copies, with small differences in headers. What should the team do before training, and why?",
 "options": [
  "Keep all copies, because more data always improves a model, whatever the content of the data is.",
  "Translate each copy into a different language.",
  "Remove near-duplicates, so that the model does not overweight and memorize that one document.",
  "Move the copies to the validation set."
 ],
 "answer": [2],
 "hint": "The same text 300 times is 300 times the weight.",
 "explanation": "Duplicate and near-duplicate texts make a model see the same content many times, which wastes training and pushes the model to memorize it. Removing near-duplicates is a standard cleaning step in text preparation, together with cleaning markup and normalizing units.",
 "optionNotes": [
  "Wrong: repeated copies add weight, not information.",
  "Wrong: this multiplies the same content.",
  "Correct: each document counts once.",
  "Wrong: a validation set full of copies of training text gives a misleading loss."
 ],
 "visual": {"use": "fm-customization", "map": [null, null, "cpt", null]},
 "library": ["continued-pretraining", "data-cleaning"],
 "refs": ["https://docs.aws.amazon.com/nova/latest/nova2-userguide/nova-data-prep-cpt-2.html"]
},
{
 "id": "q-1.2.6-04", "skill": "1.2.6", "type": "single",
 "question": "A team prepares forum posts and manuals as training text. The raw files contain HTML tags, navigation menus, and measurements in mixed forms, such as \"5 Nm\", \"5nm\", and \"5 N·m\". Which pre-processing should the team apply?",
 "options": [
  "No pre-processing, because modern models ignore everything that is not real content.",
  "Encryption of the text with a KMS key before tokenization.",
  "Replacement of every number with the word NUMBER.",
  "Removal of the markup, and normalization of the units to one form."
 ],
 "answer": [3],
 "hint": "Noise and inconsistent spellings of the same thing both hurt.",
 "explanation": "Text pre-processing removes content that is not language to learn from, such as tags and menus, and normalizes equivalent spellings to one form. The model then spends its capacity on the domain content and sees each unit consistently.",
 "optionNotes": [
  "Wrong: the model learns from whatever it is given, including menus and tags.",
  "Wrong: encrypted text cannot be learned from.",
  "Wrong: torque values and sizes are the knowledge that the model should learn.",
  "Correct: clean text, with one form for each unit."
 ],
 "visual": {"use": "fm-customization", "map": [null, null, null, "cpt"]},
 "library": ["continued-pretraining", "data-cleaning"],
 "refs": ["https://docs.aws.amazon.com/nova/latest/nova2-userguide/nova-data-prep-cpt-2.html"]
},
{
 "id": "q-1.2.7-02", "skill": "1.2.7", "type": "single",
 "question": "A company's help center has 2,000 short FAQ entries. Each entry is a question and a complete answer of a few sentences, in its own file. The company loads them into an Amazon Bedrock knowledge base. Which chunking approach is sufficient?",
 "options": [
  "Hierarchical chunking with large parent chunks, so that each answer is returned with the entries around it.",
  "Default or fixed-size chunking.",
  "A custom AWS Lambda function that splits each entry into single words.",
  "Semantic chunking with a low breakpoint threshold."
 ],
 "answer": [1],
 "hint": "Each entry already fits into one chunk and stands on its own.",
 "explanation": "Short, self-contained documents need no elaborate strategy: with default or fixed-size chunking, each FAQ entry becomes one chunk that contains the whole answer. Hierarchical and semantic chunking help with long documents, where context is spread out or topics shift.",
 "optionNotes": [
  "Wrong: the entries are separate files with complete answers, so parent context adds nothing.",
  "Correct: one entry, one chunk.",
  "Wrong: single words carry no answer.",
  "Wrong: there are no topic shifts inside a short entry."
 ],
 "visual": {"use": "chunking-strategies", "map": ["hierarchical", "fixed", "custom", "semantic"]},
 "library": ["chunking"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html"]
},
{
 "id": "q-1.2.7-03", "skill": "1.2.7", "type": "single",
 "question": "A knowledge base contains long reports. Within one report, the subject changes several times, for example from safety rules to maintenance intervals to warranty terms, without clear headings. Fixed-size chunks often mix two subjects, and retrieval returns half-relevant text. Which chunking strategy addresses this?",
 "options": [
  "Semantic chunking.",
  "Fixed-size chunking with a larger chunk size, so that each chunk holds more of the report.",
  "No chunking, with each report as one chunk.",
  "Fixed-size chunking with no overlap."
 ],
 "answer": [0],
 "hint": "The boundaries should follow the meaning.",
 "explanation": "Semantic chunking splits text where the meaning changes, by comparing the similarity of neighboring sentences. Chunks then tend to cover one subject each, which suits documents with topic shifts and no reliable structure.",
 "optionNotes": [
  "Correct: boundaries follow topic shifts.",
  "Wrong: larger chunks mix even more subjects.",
  "Wrong: a whole report as one chunk mixes everything and can exceed model limits.",
  "Wrong: the boundaries are still arbitrary."
 ],
 "visual": {"use": "chunking-strategies", "map": ["semantic", "fixed", null, "fixed"]},
 "library": ["chunking"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html"]
},
{
 "id": "q-1.2.7-04", "skill": "1.2.7", "type": "single",
 "question": "A team adds metadata files to the documents of an Amazon Bedrock knowledge base, with attributes such as brand and model year. The attributes must be usable in retrieval filters, but their text should not influence the embeddings of the chunks. How should the team define the attributes?",
 "options": [
  "By typing the attributes into the first sentence of every document.",
  "By adding the attributes to the system prompt of the model, with one line for each document.",
  "By marking the attributes in the metadata file as not included for embedding.",
  "By storing the attributes in S3 object tags."
 ],
 "answer": [2],
 "hint": "The metadata file can say how each attribute is used.",
 "explanation": "In a document's metadata file, an attribute can be excluded from the text that is embedded. It is still stored with the chunks and can be used in metadata filters, but it does not change the vectors.",
 "optionNotes": [
  "Wrong: text in the document is embedded and is not a filterable attribute.",
  "Wrong: the prompt is not where retrieval filters work.",
  "Correct: filterable, and kept out of the embedding.",
  "Wrong: the knowledge base does not read object tags as filter attributes."
 ],
 "visual": {"use": "rag-pipeline", "map": [null, null, "source", null]},
 "library": ["bedrock-knowledge-bases", "chunking"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/s3-data-source-connector.html"]
},
{
 "id": "q-1.2.8-02", "skill": "1.2.8", "type": "single",
 "question": "An AWS Glue ETL job prepares an orders table for training. The email column must not be readable by data scientists, but it must still be possible to join orders of the same customer. Names and IP addresses are not needed at all. How should the job treat these columns?",
 "options": [
  "It should replace the emails with their SHA-256 hash, and redact the names and IP addresses.",
  "It should redact all three columns with asterisks, including the emails, and join the orders by row number.",
  "It should leave the columns unchanged, and rename them.",
  "It should move the columns to the end of the table."
 ],
 "answer": [0],
 "hint": "The same input must give the same output, without being readable.",
 "explanation": "The Detect PII transform of AWS Glue can apply an action to each detected type. A SHA-256 hash replaces a value with a fixed code: the same email always gives the same hash, so joins still work, but the email cannot be read. Redaction replaces values that are not needed.",
 "optionNotes": [
  "Correct: hashed emails stay joinable, and the rest is removed.",
  "Wrong: redacted emails all look the same, so the join key is lost.",
  "Wrong: renamed columns are still readable.",
  "Wrong: the position of a column protects nothing."
 ],
 "visual": {"use": "pii-tools", "map": ["glue", null, null, null]},
 "library": ["glue-etl"],
 "refs": ["https://docs.aws.amazon.com/glue/latest/dg/detect-PII.html"]
},
{
 "id": "q-1.2.8-03", "skill": "1.2.8", "type": "single",
 "question": "A company redacts personal data from support tickets with an Amazon Comprehend PII redaction job before using them as training text. With the current settings, every entity is replaced by asterisks, and sentences such as \"***** called ***** about *****\" are hard for a model to learn from. Which mask mode keeps more context?",
 "options": [
  "MASK, with a longer mask character sequence for every entity that is found.",
  "REPLACE_WITH_PII_ENTITY_TYPE.",
  "No redaction for names.",
  "Deletion of every sentence that contains an entity."
 ],
 "answer": [1],
 "hint": "The model can learn from knowing what kind of thing was there.",
 "explanation": "With the mask mode REPLACE_WITH_PII_ENTITY_TYPE, each entity is replaced by its type, for example [NAME], [EMAIL], or [PHONE]. The personal data is gone, but the sentence keeps its structure and meaning.",
 "optionNotes": [
  "Wrong: longer masks keep even less of the sentence readable.",
  "Correct: the entity type keeps the context.",
  "Wrong: names are personal data.",
  "Wrong: this removes most of the training text."
 ],
 "visual": {"use": "pii-tools", "map": [null, "comprehend", null, null]},
 "library": ["comprehend-pii"],
 "refs": ["https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html"]
},
{
 "id": "q-1.2.8-04", "skill": "1.2.8", "type": "single",
 "question": "A team schedules an Amazon Macie sensitive data discovery job on its raw data bucket and assumes that the personal data in the files is now removed. A later review finds the personal data still in place. What explains this?",
 "options": [
  "Macie redacts data only in buckets that have S3 Versioning turned on for every object.",
  "Macie needs a week before redaction starts.",
  "Macie redacts only CSV files.",
  "Macie reports where sensitive data is. It does not change or redact objects."
 ],
 "answer": [3],
 "hint": "Finding and fixing are two different jobs.",
 "explanation": "Amazon Macie discovers sensitive data in Amazon S3 and produces findings. It never modifies objects. Removing or masking the data is done by other tools, such as the Detect PII transform in AWS Glue for tables or an Amazon Comprehend redaction job for free text.",
 "optionNotes": [
  "Wrong: Macie does not redact under any setting.",
  "Wrong: there is no delayed redaction.",
  "Wrong: the file format is not the reason.",
  "Correct: Macie detects and reports only."
 ],
 "visual": {"use": "pii-tools", "map": [null, null, null, "macie"]},
 "library": ["macie"],
 "refs": ["https://docs.aws.amazon.com/macie/latest/user/discovery-jobs.html"]
},
{
 "id": "q-1.2.9-02", "skill": "1.2.9", "type": "single",
 "question": "A team wants to distill a large FM into a smaller one in Amazon Bedrock for one task, the part finder. Model invocation logging to Amazon S3 is on, and the logs contain calls from many applications. Each part-finder call was sent with request metadata that names the task. How should the team prepare the training data?",
 "options": [
  "It should copy all logs of all applications into the job, so that the student model learns every task.",
  "It should let the distillation job read the invocation logs, with a request metadata filter for the part-finder task.",
  "It should write 20 examples by hand.",
  "It should use the logs of the student model instead."
 ],
 "answer": [1],
 "hint": "The logs can be filtered by the metadata that each call carried.",
 "explanation": "A distillation job in Amazon Bedrock can take its prompt-response pairs from invocation logs. Request metadata filters select only the calls of one task, and the logged responses of the teacher model are used as training targets. At least 100 pairs from the teacher model are needed.",
 "optionNotes": [
  "Wrong: other tasks would dilute the training data for this one.",
  "Correct: the right calls are selected by their metadata.",
  "Wrong: 20 examples are below the minimum and too few to learn from.",
  "Wrong: the student is the model that must learn. The teacher's answers are the targets."
 ],
 "visual": {"use": "fm-customization", "map": [null, "distill", null, null]},
 "library": ["model-distillation", "model-invocation-logging"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/distillation-data-prep-option-2.html"]
},
{
 "id": "q-1.2.9-03", "skill": "1.2.9", "type": "multi",
 "question": "A team prepares 3,000 pairs of spec sheet and product description for supervised fine-tuning of an FM in Amazon Bedrock. Which preparation steps should the team take? (Select TWO.)",
 "options": [
  "Use the same system prompt in the training records that the application will send at inference.",
  "Hold out part of the records as a validation set.",
  "Put all pairs into one very long record.",
  "Add as many near-duplicate pairs as possible, to reach 30,000 records.",
  "Mix in pairs written before the current style guide, to increase variety."
 ],
 "answer": [0, 1],
 "hint": "Train the model the way it will be used, and keep data to check it.",
 "explanation": "Training records should look like real requests, including the same system prompt, so that the tuned behavior appears at inference. A validation set, for example 10% of the records, shows the validation loss during training and reveals overfitting. Quality matters more than quantity.",
 "optionNotes": [
  "Correct: training matches inference.",
  "Correct: validation data shows overfitting.",
  "Wrong: each example must be its own record.",
  "Wrong: duplicates add weight, not information.",
  "Wrong: outdated examples teach the style that the team wants to leave behind."
 ],
 "visual": {"use": "fm-customization", "map": ["sft", "sft", null, null, null]},
 "library": ["supervised-fine-tuning"],
 "refs": ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-prepare.html", "https://docs.aws.amazon.com/nova/latest/userguide/fine-tune-prepare-data-understanding.html"]
},
{
 "id": "q-1.2.9-04", "skill": "1.2.9", "type": "single",
 "question": "A team has two datasets: 40 GB of raw service manuals with no labels, and 4,000 reviewed question-answer pairs. It plans continued pre-training followed by supervised fine-tuning. Which dataset belongs to which step?",
 "options": [
  "The question-answer pairs for continued pre-training, and the raw manuals for supervised fine-tuning.",
  "Both datasets for continued pre-training, merged into one file with the pairs written as plain text.",
  "Both datasets for supervised fine-tuning.",
  "The raw manuals for continued pre-training, and the question-answer pairs for supervised fine-tuning."
 ],
 "answer": [3],
 "hint": "One step learns from unlabeled text. The other needs input-output examples.",
 "explanation": "Continued pre-training uses large amounts of unlabeled domain text, prepared as records with a single text field, to teach vocabulary and knowledge. Supervised fine-tuning uses labeled prompt-response pairs to teach a task. The order is usually continued pre-training first.",
 "optionNotes": [
  "Wrong: this assigns each dataset to the step that cannot use it.",
  "Wrong: the pairs would lose their role as task examples.",
  "Wrong: raw manuals have no prompt-response structure.",
  "Correct: unlabeled text first, labeled pairs second."
 ],
 "visual": {"use": "fm-customization", "map": [null, null, null, "cpt"]},
 "library": ["continued-pretraining", "supervised-fine-tuning"],
 "refs": ["https://docs.aws.amazon.com/nova/latest/nova2-userguide/nova-cpt-2.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html"]
}
]);
