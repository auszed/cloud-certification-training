addExplainers([
  {
    "id": "hpo-search",
    "domain": 2,
    "skills": ["2.2.3"],
    "title": "Hyperparameter search strategies",
    "subtitle": "Grid, random, Bayesian and Hyperband search in SageMaker AI automatic model tuning, plus parallelism, scaling and warm starts.",
    "minutes": 12,
    "sprite": "model",
    "intro": [
      "The bike-parts shop's demand model has two hyperparameters that matter most: the learning rate and the tree depth. Each combination costs one training job. The good combinations sit in a small region that nobody can see in advance.",
      "SageMaker AI automatic model tuning (AMT) runs the training jobs for you and keeps the one with the best objective metric, such as `validation:rmse`. It offers four strategies for choosing what to try next: grid, random, Bayesian and Hyperband.",
      "The map below is a made-up score surface over the two hyperparameters, with lighter areas scoring better. Each dot is one training job. Watch where each strategy spends its budget."
    ],
    "sections": [
      {
        "heading": "1. Four ways to search",
        "widget": "hpo-lab",
        "steps": [
          {
            "title": "Grid search",
            "text": "Grid search tries every combination of the values you list. It is exhaustive and reproducible, but the cost multiplies: 4 values for each of 2 hyperparameters is 16 jobs, and a third hyperparameter makes it 64. In AMT, grid search supports only categorical hyperparameters, and the number of jobs follows from the grid.",
            "state": {"view": "search", "strategy": "grid", "jobs": 16}
          },
          {
            "title": "Random search",
            "text": "Random search draws each job's values independently. It often finds a good region faster than a grid, because it does not waste jobs repeating the same value of an unimportant hyperparameter. Since no job depends on another, it can run the largest number of jobs in parallel.",
            "state": {"view": "search", "strategy": "random", "jobs": 16}
          },
          {
            "title": "Bayesian optimization",
            "text": "The default strategy treats tuning as a regression problem. It fits a model of the score to the finished jobs and chooses the next values where improvement looks likely, mixing exploration with refinement around the best so far. The dots cluster around the good region. Because it learns between rounds, running many jobs in parallel reduces its advantage: raise the parallel jobs and compare.",
            "state": {"view": "search", "strategy": "bayes", "jobs": 16, "parallel": 2}
          },
          {
            "title": "Hyperband",
            "text": "Hyperband starts many configurations with a small budget and uses their intermediate results, epoch by epoch, to stop the weak ones (grey) and give their resources to the strong ones. It fits iterative algorithms that report a metric per epoch, such as neural networks, and scales to many parallel jobs.",
            "state": {"view": "search", "strategy": "hyperband", "jobs": 32}
          }
        ]
      },
      {
        "heading": "2. Ranges, scaling and reuse",
        "widget": "hpo-lab",
        "steps": [
          {
            "title": "Linear scaling wastes the search",
            "text": "A learning rate range of 0.0001 to 1 searched linearly puts almost every job above 0.1, while good learning rates are usually far smaller. Each order of magnitude deserves the same attention.",
            "state": {"view": "scale", "scaling": "linear"}
          },
          {
            "title": "Logarithmic scaling",
            "text": "With `Logarithmic` scaling, values spread evenly across orders of magnitude. Use it for learning rates and regularization weights. `ReverseLogarithmic` concentrates on values close to 1, such as momentum, and `Auto` lets AMT choose. To reuse earlier tuning, start a warm start job. `IDENTICAL_DATA_AND_ALGORITHM` uses the same data and image, and `TRANSFER_LEARNING` allows new data or a new algorithm version. Early stopping `Auto` ends jobs that are not improving.",
            "state": {"view": "scale", "scaling": "log"}
          }
        ]
      }
    ],
    "workflow": {
      "title": "Setting up a tuning job",
      "nodes": [
        {"id": "metric", "label": "Objective metric", "sub": "validation:rmse, validation:f1", "section": 1},
        {"id": "ranges", "label": "Ranges and scaling", "sub": "log for learning rates", "section": 2},
        {"id": "strategy", "label": "Strategy", "sub": "grid, random, Bayesian, Hyperband", "section": 1},
        {"id": "budget", "label": "Jobs and parallelism", "sub": "max jobs, parallel jobs", "section": 1},
        {"id": "stop", "label": "Early stopping", "sub": "Auto", "section": 2},
        {"id": "warm", "label": "Warm start", "sub": "reuse earlier tuning", "section": 2},
        {"id": "best", "label": "Best training job", "sub": "register the model", "section": 1}
      ]
    },
    "services": [
      {"id": "automatic-model-tuning", "role": "Runs the training jobs and keeps the best by the objective metric."},
      {"id": "xgboost", "role": "The tuned algorithm: `eta`, `max_depth`, `subsample`, `lambda`."},
      {"id": "managed-spot-training", "role": "Makes each tuning job's training runs cheaper."},
      {"id": "mlflow", "role": "Compares all tuning runs side by side."},
      {"id": "model-registry", "role": "Receives the best model for approval."}
    ],
    "links": [
      {"to": "overfitting", "kind": "needs", "why": "The validation curves that define the objective."},
      {"to": "precision-recall", "kind": "needs", "why": "Pick an objective metric that fits imbalanced data."},
      {"to": "fm-customization", "kind": "next", "why": "Epochs and learning rate matter for fine-tuning too."}
    ],
    "metrics": [
      {"name": "Objective metric", "measures": "The validation metric the tuning job maximizes or minimizes.", "where": "Training job logs, regex metric definitions", "watch": "Choose one that matches the business goal (F1 for rare classes, RMSE for forecasts)."},
      {"name": "Best training job", "measures": "The job with the best objective value.", "where": "Tuning job results", "watch": "Best values at the edge of a range: widen the range."},
      {"name": "Jobs stopped early", "measures": "Training jobs ended because they were not improving.", "where": "Tuning job results", "watch": "Most jobs stopped: ranges may be far from good values."},
      {"name": "Training job count and duration", "measures": "Compute spent by the tuning job.", "where": "Tuning job results and the bill", "watch": "Large grids grow exponentially; switch strategy."}
    ],
    "examLens": [
      "Default and most efficient for limited budgets: Bayesian optimization, which learns from completed jobs.",
      "Run as many jobs in parallel as possible: random search.",
      "Cut compute on iterative training (epochs) by stopping weak configurations early: Hyperband.",
      "Exhaustive and reproducible over a few categorical choices: grid search (categorical hyperparameters only).",
      "Learning rate or regularization ranges spanning orders of magnitude: `Logarithmic` scaling.",
      "Reuse a previous tuning job: warm start, `IDENTICAL_DATA_AND_ALGORITHM` or `TRANSFER_LEARNING`.",
      "Stop training jobs that are not improving: early stopping set to `Auto`.",
      "Very high parallelism reduces the benefit of Bayesian optimization."
    ],
    "library": ["automatic-model-tuning", "xgboost", "managed-spot-training"],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-how-it-works.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-define-ranges.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-considerations.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-warm-start.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-early-stopping.html"
    ]
  }
]);
