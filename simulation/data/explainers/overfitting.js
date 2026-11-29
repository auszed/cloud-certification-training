addExplainers([
  {
    "id": "overfitting",
    "domain": 2,
    "skills": ["2.2.5", "2.2.4", "2.3.5"],
    "title": "Overfitting and training curves",
    "subtitle": "Read loss curves to spot underfitting, overfitting and bad learning rates, stop early, scale out, and avoid forgetting.",
    "minutes": 16,
    "sprite": "model",
    "intro": [
      "Every training run of the bike-parts shop's demand model writes two numbers per epoch: the loss on the training data and the loss on validation data the model never trains on. Plotted together, these curves are the fastest diagnosis in machine learning.",
      "Their shape tells you what to do. If both losses stay high, the model is too simple. If they split apart, it memorizes. If the training loss jumps around, the learning rate is wrong. Fixes like regularization, early stopping and a different learning rate follow from the picture, not from guesswork.",
      "The same curves tell you when to stop paying for training, and fine-tuning has a failure of its own: forgetting what the model already knew."
    ],
    "sections": [
      {
        "heading": "1. Under, over, just right",
        "widget": "curve-lab",
        "steps": [
          {
            "title": "Overfitting",
            "text": "Training loss keeps falling while validation loss bottoms out around epoch 10 and climbs. The model is learning the training rows, not the pattern, and it will do worse on new orders than its training score suggests. Validation data must be data the model never trained on.",
            "state": {"view": "fit", "fit": "over"}
          },
          {
            "title": "Underfitting",
            "text": "Both losses stay high and close together. More epochs will not help much: the model cannot represent the pattern. Give it more capacity (deeper trees, more layers), better features, or less regularization.",
            "state": {"view": "fit", "fit": "under"}
          },
          {
            "title": "Regularized",
            "text": "Lowering `max_depth`, sampling 80% of rows per tree (`subsample`) and raising the L2 term `lambda` (or L1 `alpha`) makes XGBoost more conservative. For neural networks, dropout and weight decay do the same job. More data and data augmentation help too. The gap shrinks and validation loss levels off.",
            "state": {"view": "fit", "fit": "good"}
          }
        ]
      },
      {
        "heading": "2. When training does not converge",
        "widget": "curve-lab",
        "steps": [
          {
            "title": "Learning rate too high",
            "text": "The training loss jumps around and drifts upward instead of settling. Each update overshoots. Lower the learning rate, add a warmup period, or clip gradients. A loss that turns into NaN is the extreme case. This shows in the training curve alone: it is a convergence problem, not overfitting.",
            "state": {"view": "lr", "lr": "high"}
          },
          {
            "title": "Too low, and just right",
            "text": "A learning rate that is too low makes the loss creep down so slowly that training never finishes in budget. A good one falls fast and then settles. Learning rates are best searched on a log scale, which automatic model tuning supports. Log both curves, for example to MLflow, so you can compare runs.",
            "state": {"view": "lr", "lr": "low"}
          }
        ]
      },
      {
        "heading": "3. Train less, finish sooner",
        "widget": "curve-lab",
        "steps": [
          {
            "title": "Early stopping",
            "text": "Stop when validation loss has not improved for a number of epochs (the patience) and keep the best model. With a patience of 5, training stops at epoch 15 instead of 40. That saves over half the compute and prevents overfitting at the same time. XGBoost has `early_stopping_rounds`. In a tuning job, early stopping `Auto` ends whole training jobs that are not improving the objective.",
            "state": {"view": "early", "patience": 5}
          },
          {
            "title": "Distributed training and spot",
            "text": "When one GPU takes 16 hours, data parallelism splits each batch across replicas. Eight GPUs finish in about 2.6 hours here, losing a little efficiency to communication. The global batch grows with the number of replicas. Model parallelism is for models too large for one GPU's memory. Managed spot training cuts cost by up to 90% for jobs that save checkpoints to S3 and can resume.",
            "state": {"view": "scale", "gpus": 8}
          }
        ]
      },
      {
        "heading": "4. Catastrophic forgetting",
        "widget": "curve-lab",
        "steps": [
          {
            "title": "Fine-tuning that forgets",
            "text": "The shop fine-tunes a foundation model on support chats only. The support task improves, but general skills such as summarizing or answering in Spanish fade with every epoch. Narrow data, many epochs and a high learning rate move the weights far from where they started.",
            "state": {"view": "forget", "epochs": 6, "mix": "none"}
          },
          {
            "title": "Keep the old skills",
            "text": "Mix general examples into the fine-tuning data, use fewer epochs or a lower learning rate, or use parameter-efficient fine-tuning such as LoRA, which trains a small set of added weights. Evaluate the old tasks on held-out data as well as the new one. Try each mitigation.",
            "state": {"view": "forget", "epochs": 6, "mix": "lora"}
          }
        ]
      }
    ],
    "workflow": {
      "title": "Reading a training run",
      "nodes": [
        {"id": "log", "label": "Log both losses", "sub": "train and validation", "section": 1},
        {"id": "shape", "label": "Read the shape", "sub": "gap, level, noise", "section": 1},
        {"id": "reg", "label": "Overfit: regularize", "sub": "L1/L2, dropout, data", "section": 1},
        {"id": "cap", "label": "Underfit: add capacity", "sub": "features, depth", "section": 1},
        {"id": "lr", "label": "Unstable: learning rate", "sub": "lower, warmup, clipping", "section": 2},
        {"id": "stop", "label": "Early stopping", "sub": "patience, best model", "section": 3},
        {"id": "scale", "label": "Scale out", "sub": "data parallel, spot", "section": 3},
        {"id": "forget", "label": "Fine-tune safely", "sub": "mix data, LoRA", "section": 4}
      ]
    },
    "services": [
      {"id": "training-curves", "role": "The diagnosis: what each curve shape means and what to change."},
      {"id": "xgboost", "role": "`max_depth`, `subsample`, `lambda`, `alpha` and `early_stopping_rounds`."},
      {"id": "automatic-model-tuning", "role": "Searches the learning rate and regularization, and stops weak jobs early."},
      {"id": "distributed-training", "role": "Data and model parallelism to cut training time."},
      {"id": "managed-spot-training", "role": "Up to 90% cheaper training, resumed from checkpoints."},
      {"id": "catastrophic-forgetting", "role": "Why fine-tuning loses old skills, and how to keep them."},
      {"id": "mlflow", "role": "Logs both loss curves per run for comparison."}
    ],
    "links": [
      {"to": "hpo-search", "kind": "next", "why": "Search the regularization and learning rate systematically."},
      {"to": "fm-customization", "kind": "next", "why": "Choose a fine-tuning method that forgets less."},
      {"to": "precision-recall", "kind": "vs", "why": "Loss curves judge training; precision and recall judge the decisions."},
      {"to": "drift-detection", "kind": "vs", "why": "A model that was fine at launch but degrades later is drift, not overfitting."}
    ],
    "metrics": [
      {"name": "Training loss", "measures": "Error on the data the model trains on, per epoch.", "where": "Training job logs, CloudWatch, MLflow", "watch": "Jumping or rising: the learning rate is too high."},
      {"name": "Validation loss", "measures": "Error on held-out data, per epoch.", "where": "Training job logs, MLflow", "watch": "Rising while training loss falls: overfitting."},
      {"name": "Generalization gap", "measures": "Validation loss minus training loss.", "where": "Computed from both curves", "watch": "Growing: regularize or stop earlier."},
      {"name": "Best epoch", "measures": "The epoch with the lowest validation loss.", "where": "Early stopping output", "watch": "Far before the last epoch: you paid for wasted epochs."},
      {"name": "Old-task score", "measures": "Performance on general tasks after fine-tuning.", "where": "Held-out evaluation set", "watch": "Dropping: catastrophic forgetting."}
    ],
    "examLens": [
      "Validation loss rises while training loss falls: overfitting. Regularize (L1/L2, dropout, simpler model), add data, or use early stopping.",
      "Both losses high: underfitting. Add capacity or features, or reduce regularization.",
      "Loss oscillates or diverges: lower the learning rate, add warmup, or clip gradients.",
      "Cut training time and avoid overfitting at once: early stopping (`early_stopping_rounds` in XGBoost; `Auto` early stopping in tuning jobs).",
      "Training takes too long and the model fits on one GPU: data parallelism. The model does not fit: model parallelism.",
      "Cheaper training that can be interrupted: managed spot training with checkpoints in S3.",
      "Fine-tuned model loses general skills: catastrophic forgetting. Mix in general data, fewer epochs, lower learning rate, or LoRA.",
      "SageMaker Debugger is closed to new customers: diagnose convergence by reading the logged loss curves."
    ],
    "library": ["training-curves", "xgboost", "automatic-model-tuning", "distributed-training", "managed-spot-training", "catastrophic-forgetting"],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost_hyperparameters.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-early-stopping.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html"
    ]
  }
]);
