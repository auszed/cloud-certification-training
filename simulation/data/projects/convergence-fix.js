addProjects([
  {
    "id": "convergence-fix",
    "tag": "ML 12",
    "track": "ML",
    "domain": 2,
    "skills": ["2.3.5", "2.2.5"],
    "area": "Training diagnostics",
    "title": "Fixing a model that won't learn",
    "subtitle": "Debug a delivery-time model step by step: read the loss curves in CloudWatch, MLflow and TensorBoard, fix a diverging run, then an overfitting one, and fine-tune for a new country without forgetting the old ones.",
    "level": "Advanced",
    "minutes": 12,
    "chips": [
      {"label": "Service model", "value": "Your metrics, managed views"},
      {"label": "Scaling", "value": "Per training job"},
      {"label": "You pay for", "value": "Training jobs"},
      {"label": "You manage", "value": "What the script logs"}
    ],
    "zones": [
      {"id": "observe", "label": "OBSERVABILITY", "from": [2.3, -1.6], "to": [8.2, 6.8], "tone": "d1", "labelAt": 0.5}
    ],
    "nodes": [
      {"id": "job", "label": "Training job", "sub": "delivery-time model", "shape": "cube", "tone": "d3", "at": [0, 3], "icon": "sagemaker-train",
        "info": "A PyTorch network that predicts delivery days from distance, carrier, weight, warehouse and weekday. The script prints its losses every epoch, writes TensorBoard summaries and logs to MLflow, which is everything the diagnosis needs.",
        "steps": [
          "Prints `train_loss=... val_loss=... grad_norm=...` every epoch",
          "Writes gradient and weight histograms for TensorBoard",
          "Logs parameters and metrics to MLflow",
          "Clips gradients and stops early once the fixes are in"
        ],
        "code": {"title": "the training loop, after the fixes", "src": "import mlflow, torch\nfrom torch.utils.tensorboard import SummaryWriter\n\ntb = SummaryWriter(\"/opt/ml/output/tensorboard\")\nbest, patience = float(\"inf\"), 0\nfor epoch in range(args.epochs):\n    train_loss, grad_norm = train_one_epoch(model, opt, clip=1.0)  # clip_grad_norm_\n    val_loss = evaluate(model, val_loader)\n    print(f\"train_loss={train_loss:.4f}; val_loss={val_loss:.4f}; grad_norm={grad_norm:.2f};\")\n    tb.add_scalar(\"loss/val\", val_loss, epoch)\n    for name, p in model.named_parameters():\n        tb.add_histogram(f\"grad/{name}\", p.grad, epoch)\n    mlflow.log_metrics({\"train_loss\": train_loss, \"val_loss\": val_loss}, step=epoch)\n    if val_loss < best:\n        best, patience = val_loss, 0\n        torch.save(model.state_dict(), f\"{MODEL_DIR}/model.pt\")\n    else:\n        patience += 1\n        if patience == 5:          # early stopping\n            break"}},
      {"id": "cw", "label": "CloudWatch", "sub": "metrics + logs", "shape": "disc", "tone": "d1", "at": [3.5, -0.5], "icon": "cloudwatch",
        "info": "Metric definitions turn the printed losses into CloudWatch metrics while the job runs, next to CPU, GPU and memory utilization. The first run's graph showed the loss jumping and then turning into NaN.",
        "steps": [
          "`MetricDefinitions` with regexes for `train_loss`, `val_loss` and `grad_norm`",
          "Graphs update during training, so a bad run can be stopped early",
          "Job logs show the exact epoch where NaN appeared",
          "System metrics rule out hardware problems such as memory pressure"
        ],
        "code": {"title": "metric definitions on the job", "src": "metric_definitions = [\n    {\"Name\": \"train:loss\", \"Regex\": \"train_loss=(.*?);\"},\n    {\"Name\": \"validation:loss\", \"Regex\": \"val_loss=(.*?);\"},\n    {\"Name\": \"train:grad_norm\", \"Regex\": \"grad_norm=(.*?);\"},\n]\n# AlgorithmSpecification={..., \"MetricDefinitions\": metric_definitions}\n\nimport boto3\njob = boto3.client(\"sagemaker\").describe_training_job(TrainingJobName=JOB)\nprint(job[\"FinalMetricDataList\"])"}},
      {"id": "tb", "label": "TensorBoard", "sub": "gradients, weights", "shape": "disc", "tone": "d1", "at": [7, 5.6], "icon": "sagemaker",
        "info": "SageMaker AI with TensorBoard shows the summaries the job wrote to `/opt/ml/output/tensorboard`, copied to S3 by `TensorBoardOutputConfig`. The gradient histograms explain why the loss exploded: gradients in the first layer were in the thousands.",
        "steps": [
          "`TensorBoardOutputConfig` sets the local path and the S3 output path",
          "Open the TensorBoard app in SageMaker AI and pick the job",
          "Histograms show exploding or vanishing gradients per layer",
          "It replaces Debugger's tensor analysis, which is closed to new customers"
        ],
        "code": {"title": "sending TensorBoard data to S3", "src": "tensorboard_config = {\n    \"LocalPath\": \"/opt/ml/output/tensorboard\",\n    \"S3OutputPath\": \"s3://shop-ml/delivery/tensorboard/\",\n}\n# create_training_job(..., TensorBoardOutputConfig=tensorboard_config)"}},
      {"id": "mlflow", "label": "MLflow App", "sub": "compare runs", "shape": "disc", "tone": "d1", "at": [7, 2.5], "service": "mlflow", "icon": "sagemaker",
        "info": "Each attempt is an MLflow run. Plotting train and validation loss of all runs together shows the story: run 1 diverged, run 2 overfitted after epoch 12, run 3 converged.",
        "steps": [
          "Overlay `val_loss` of runs 1 to 3 in the MLflow UI",
          "Compare their learning rate, scaling, dropout and weight decay",
          "Keep the run with the lowest validation loss",
          "Debugger's metric logging is replaced by MLflow and TensorBoard"
        ],
        "code": {"title": "the three attempts side by side", "src": "import mlflow\n\nruns = mlflow.search_runs(experiment_names=[\"delivery-time\"],\n                          order_by=[\"start_time ASC\"])\nprint(runs[[\"tags.mlflow.runName\", \"params.learning_rate\",\n            \"params.weight_decay\", \"metrics.val_loss\"]])"}},
      {"id": "fixed", "label": "Converged model", "sub": "MAE 0.42 days", "shape": "cube", "tone": "accent", "at": [10.5, 2.5], "icon": "sagemaker-model",
        "info": "Run 3 converges smoothly: training and validation loss fall together and flatten, and early stopping keeps the best epoch. Mean absolute error is 0.42 days, against 1.3 days for the current rule of thumb.",
        "steps": [
          "Standardized inputs and a learning rate of 1e-3 with warmup",
          "Gradient clipping at norm 1.0",
          "Dropout 0.2 and weight decay 1e-4 against overfitting",
          "Early stopping after 5 epochs without improvement"
        ],
        "code": {"title": "the settings that fixed it", "src": "fixes = {\n    \"feature_scaling\": \"standard\",     # run 1: distance in metres vs weight in kg\n    \"learning_rate\": 1e-3,              # run 1 used 0.1\n    \"warmup_epochs\": 2,\n    \"clip_grad_norm\": 1.0,\n    \"dropout\": 0.2,                     # run 2 overfitted\n    \"weight_decay\": 1e-4,\n    \"early_stopping_patience\": 5,\n}"}}
    ],
    "flows": [
      {"id": "metrics", "kind": "logs", "path": ["job", "cw"]},
      {"id": "tensors", "kind": "logs", "path": ["job", "tb"]},
      {"id": "runs", "kind": "logs", "path": ["job", "mlflow"]},
      {"id": "keep", "kind": "response", "path": ["mlflow", "fixed"]}
    ],
    "scenes": [
      {
        "kind": "scenario",
        "title": "Loss goes to NaN",
        "caption": "The shop wants a delivery-time model to replace the \"3 to 5 days\" message at checkout. The first training run's loss jumped around and became NaN after four epochs. Without SageMaker Debugger, which is no longer open to new customers, the team needs another way to see inside training, fix the run, and make sure the model also works on next month's orders.",
        "show": ["job", "fixed"],
        "focus": ["job"],
        "flows": [],
        "callout": {"node": "job", "side": "right", "title": "Requirements", "lines": ["See losses while training", "Find why it diverges", "Avoid overfitting", "No Debugger"]}
      },
      {
        "kind": "what",
        "title": "Read the curves",
        "caption": "Training and validation loss curves tell you what is wrong. A loss that spikes or becomes NaN points to a learning rate that is too high, unscaled inputs or exploding gradients. Validation loss rising while training loss keeps falling is overfitting. Both losses high and flat is underfitting. AWS's replacements for Debugger are MLflow and TensorBoard for metrics and tensors, and CloudWatch for system metrics and alarms.",
        "show": "all",
        "focus": ["cw", "tb", "mlflow"],
        "flows": ["metrics", "tensors", "runs"],
        "cards": [
          {"title": "Spiky, NaN", "text": "Lower the learning rate, scale inputs, clip gradients, add warmup."},
          {"title": "Gap grows", "text": "Overfitting: dropout, weight decay, early stopping, more data."},
          {"title": "Both high", "text": "Underfitting: more capacity, better features, train longer."},
          {"title": "Flat from start", "text": "Vanishing gradients or a learning rate far too low."}
        ]
      },
      {
        "kind": "how",
        "title": "Three views of one job",
        "caption": "The script prints losses and the gradient norm each epoch; metric definitions turn them into CloudWatch metrics during the run. It writes histograms to `/opt/ml/output/tensorboard`, which `TensorBoardOutputConfig` copies to S3 for the TensorBoard app. It logs every run to the MLflow App so attempts can be overlaid. Together they replace Debugger's metric logging, tensor analysis and profiling.",
        "show": "all",
        "focus": [],
        "flows": ["metrics", "tensors", "runs"],
        "notes": {"cw": "Regex train_loss=(.*?); turns log lines into metrics during the run.", "tb": "Gradient histograms per layer: exploding in run 1."}
      },
      {
        "kind": "action",
        "title": "Run 1, run 2, run 3",
        "caption": "Run 1: TensorBoard shows first-layer gradients in the thousands; distance is in metres while weight is in kilograms, and the learning rate is 0.1. Run 2 standardizes inputs, uses 1e-3 with warmup and clips gradients: loss falls smoothly, but after epoch 12 validation loss rises while training loss keeps falling. Run 3 adds dropout 0.2, weight decay 1e-4 and early stopping. It stops at epoch 19 with MAE 0.42 days.",
        "show": "all",
        "focus": [],
        "flows": ["runs", "keep"],
        "notes": {"mlflow": "Run 1 diverged (NaN at epoch 4). Run 2 overfitted after epoch 12. Run 3 converged.", "fixed": "Early stop at epoch 19; validation MAE 0.42 days."},
        "callout": {"node": "mlflow", "side": "bottom", "title": "val_loss by run", "lines": ["Run 1: NaN at epoch 4", "Run 2: rises after epoch 12", "Run 3: best at epoch 14"]}
      },
      {
        "kind": "features",
        "title": "Fine-tuning without forgetting",
        "caption": "Next, the shop opens in Spain. Fine-tuning the model only on Spanish orders made it worse on Germany and France: catastrophic forgetting. Mixing 30% of the original orders into the fine-tuning data, a ten times lower learning rate, freezing the first layers and fewer epochs kept the old countries' error unchanged. Always evaluate old and new tasks on held-out data after fine-tuning.",
        "show": "all",
        "focus": ["job", "fixed"],
        "flows": ["runs"],
        "cards": [
          {"title": "Mix old data", "text": "Keep a share of the original examples in the new training set."},
          {"title": "Lower learning rate", "text": "Small steps keep the weights near what already works."},
          {"title": "Freeze or adapt", "text": "Freeze early layers, or train small adapters (such as LoRA) instead."},
          {"title": "Test both", "text": "Measure old and new tasks on held-out data after every fine-tune."}
        ]
      },
      {
        "kind": "when",
        "title": "Which view for which question",
        "caption": "Use CloudWatch for live training metrics, system utilization and alarms. Use TensorBoard to look inside the network: gradients, weights and activations. Use MLflow to compare runs and keep the history. SageMaker Debugger did all three, but it is no longer open to new customers, so these are the answers now.",
        "show": "all",
        "focus": ["cw", "tb", "mlflow"],
        "flows": [],
        "cards": [
          {"title": "CloudWatch", "text": "Live metrics from logs, CPU/GPU/memory, alarms on thresholds."},
          {"title": "TensorBoard", "text": "Gradient and weight histograms for PyTorch and TensorFlow."},
          {"title": "MLflow", "text": "Parameters and metrics of every run, compared side by side."},
          {"title": "Debugger", "text": "Closed to new customers; replaced by the three above."}
        ]
      },
      {
        "kind": "recap",
        "title": "Debugging training in one picture",
        "caption": "The training script prints its losses and gradient norm, writes TensorBoard summaries and logs to MLflow. CloudWatch shows the metrics live, TensorBoard reveals exploding gradients, and MLflow compares the attempts. Scaling inputs, a lower learning rate, clipping, dropout, weight decay and early stopping turn a diverging run into a converged model.",
        "show": "all",
        "focus": [],
        "flows": ["metrics", "tensors", "runs", "keep"]
      }
    ],
    "cheat": [
      ["NaN / spikes", "lower LR, scale inputs, clip"],
      ["Gap grows", "overfit: dropout, decay, early stop"],
      ["Both high", "underfit: capacity, features"],
      ["Live metrics", "MetricDefinitions -> CloudWatch"],
      ["Gradients", "TensorBoard on SageMaker AI"],
      ["Compare runs", "MLflow App"],
      ["Forgetting", "mix old data, low LR, freeze"]
    ],
    "links": [
      {"to": "overfitting", "kind": "needs", "why": "Overfitting and underfitting curves, interactively."},
      {"to": "hpo-search", "kind": "next", "why": "Tuning learning rate, dropout and weight decay automatically."},
      {"to": "fm-customization", "kind": "vs", "why": "Catastrophic forgetting when fine-tuning foundation models."}
    ],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/debugger-availability-change.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/define-train-metrics.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/training-metrics.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/tensorboard-on-sagemaker.html",
      "https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_TensorBoardOutputConfig.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html"
    ]
  }
]);
