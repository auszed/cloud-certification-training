addExplainers([
  {
    "id": "precision-recall",
    "domain": 2,
    "skills": ["2.3.6", "1.3.5"],
    "title": "Precision, recall and the threshold",
    "subtitle": "Why accuracy lies on rare classes, what the threshold trades, PR versus ROC curves, and choosing by cost.",
    "minutes": 13,
    "sprite": "model",
    "intro": [
      "The bike-parts shop's fraud model gives each order a score between 0 and 1. Out of 1,000 orders, 20 are fraud. The model does not decide anything by itself. A threshold turns the score into a decision: flag every order above it.",
      "Every threshold trades two mistakes. A missed fraud is a false negative, and a good order flagged for review is a false positive. Precision and recall measure the two sides of that trade, and F1 combines them. The curves show every possible threshold at once.",
      "The numbers here come from 1,000 synthetic orders. Drag the threshold and watch every metric move together."
    ],
    "sections": [
      {
        "heading": "1. The accuracy trap",
        "widget": "threshold-lab",
        "steps": [
          {
            "title": "98% accurate, useless",
            "text": "Set the threshold to 1.0 and the model flags nothing. It is right about the 980 good orders and wrong about all 20 frauds, which gives 98% accuracy and 0% recall. On imbalanced data, accuracy rewards ignoring the rare class. Judge the model by the four cells of the confusion matrix instead.",
            "state": {"view": "confusion", "t": 100}
          },
          {
            "title": "The confusion matrix",
            "text": "At 0.5 the model catches 19 of 20 frauds (true positives) and misses 1 (false negative). It also flags 49 good orders (false positives). Precision = TP / (TP + FP), the share of flags that are right. Recall = TP / (TP + FN), the share of frauds caught. Both are about the rare class, which is what matters here.",
            "state": {"view": "confusion", "t": 50}
          }
        ]
      },
      {
        "heading": "2. The threshold trades precision for recall",
        "widget": "threshold-lab",
        "steps": [
          {
            "title": "A low threshold: catch everything",
            "text": "At 0.3 every fraud is caught, so recall is 100%. But 330 good orders are flagged, and precision falls below 6%. The review team drowns.",
            "state": {"view": "confusion", "t": 30}
          },
          {
            "title": "A high threshold: only sure cases",
            "text": "At 0.7 every flag is a real fraud, so precision is 100%, but 8 of 20 frauds slip through. No single threshold maximizes both. F1, the harmonic mean of precision and recall, is high only when both are. It is the usual single number for imbalanced classification.",
            "state": {"view": "confusion", "t": 70}
          }
        ]
      },
      {
        "heading": "3. Curves and costs",
        "widget": "threshold-lab",
        "steps": [
          {
            "title": "The precision-recall curve",
            "text": "Each threshold from 0 to 1 is one point. The area under the PR curve (PR AUC) summarizes the model across all thresholds. A random guess scores only the fraud rate, 0.02, so PR AUC is honest about rare classes. Use it to compare models before you pick a threshold.",
            "state": {"view": "curve", "curve": "pr", "t": 50}
          },
          {
            "title": "ROC flatters on imbalanced data",
            "text": "The ROC curve plots recall (true positive rate) against the false positive rate. With 980 negatives, even 49 false alarms is only a 5% false positive rate, so ROC AUC looks excellent. It is fine for balanced classes and for ranking. On rare classes, prefer PR AUC or F1. With SageMaker automatic model tuning on XGBoost, you can optimize objective metrics such as `validation:auc` or `validation:f1`.",
            "state": {"view": "curve", "curve": "roc", "t": 50}
          },
          {
            "title": "Pick the threshold by cost",
            "text": "A missed fraud costs a 300 chargeback, and a false alarm costs an 8 review. Multiply each error by its cost and sum across the 1,000 orders: the cheapest threshold catches every fraud and accepts many reviews. That is a business choice, not a modelling one. Set it after training, on validation data, and revisit it when costs change.",
            "state": {"view": "cost", "t": 50}
          }
        ]
      }
    ],
    "workflow": {
      "title": "From scores to a decision",
      "nodes": [
        {"id": "scores", "label": "Model scores", "sub": "0 to 1 per order", "section": 1},
        {"id": "matrix", "label": "Confusion matrix", "sub": "TP, FP, FN, TN", "section": 1},
        {"id": "pr", "label": "Precision and recall", "sub": "and F1", "section": 2},
        {"id": "curves", "label": "PR and ROC curves", "sub": "all thresholds", "section": 3},
        {"id": "cost", "label": "Business cost", "sub": "price each error", "section": 3},
        {"id": "threshold", "label": "Threshold", "sub": "chosen on validation data", "section": 3}
      ]
    },
    "services": [
      {"id": "class-imbalance", "role": "Why 20 frauds in 1,000 orders break accuracy, and how to rebalance."},
      {"id": "xgboost", "role": "The fraud model; `scale_pos_weight` raises the weight of the rare class."},
      {"id": "automatic-model-tuning", "role": "Tunes the model on an objective such as `validation:f1` or `validation:auc`."},
      {"id": "model-registry", "role": "Stores the version with its evaluation metrics for approval."},
      {"id": "clarify", "role": "Bias metrics compare these rates across customer groups."}
    ],
    "links": [
      {"to": "imbalance-bias", "kind": "needs", "why": "Where the imbalance comes from and how to fix it in the data."},
      {"to": "overfitting", "kind": "next", "why": "Validation metrics only mean something if the model generalizes."},
      {"to": "drift-detection", "kind": "next", "why": "Watch precision and recall after launch."},
      {"to": "genai-scoring", "kind": "vs", "why": "Scoring generated text needs different metrics."}
    ],
    "metrics": [
      {"name": "Precision", "measures": "TP / (TP + FP): the share of flagged orders that are fraud.", "where": "Evaluation on validation or test data", "watch": "Low: too many false alarms for the review team."},
      {"name": "Recall (true positive rate)", "measures": "TP / (TP + FN): the share of frauds caught.", "where": "Evaluation on validation or test data", "watch": "Low: frauds slip through."},
      {"name": "F1", "measures": "The harmonic mean of precision and recall.", "where": "Evaluation; `validation:f1` for tuning", "watch": "The single number for imbalanced classes."},
      {"name": "PR AUC", "measures": "Area under the precision-recall curve across thresholds.", "where": "Evaluation", "watch": "Compare models on rare classes; random equals the positive rate."},
      {"name": "ROC AUC", "measures": "Area under the true positive rate against false positive rate curve.", "where": "Evaluation; `validation:auc` for tuning", "watch": "Good for balanced data and ranking; optimistic on rare classes."},
      {"name": "Accuracy", "measures": "Share of all predictions that are right.", "where": "Evaluation", "watch": "Misleading when one class dominates."}
    ],
    "examLens": [
      "Imbalanced classes (fraud, defects, churn): do not use accuracy. Use precision, recall, F1 or PR AUC.",
      "Missing a positive is expensive (fraud, disease): optimize recall, and lower the threshold.",
      "False alarms are expensive (blocking good customers): optimize precision, and raise the threshold.",
      "One metric that balances both: F1.",
      "Compare models across all thresholds: AUC. On rare classes, PR AUC is more informative than ROC AUC.",
      "Choose the threshold from business costs on validation data, after training; it does not require retraining.",
      "XGBoost on imbalanced data: set `scale_pos_weight` to about negatives / positives, and tune on `validation:f1` or `validation:auc`."
    ],
    "library": ["class-imbalance", "xgboost", "automatic-model-tuning", "clarify"],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost-tuning.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost_hyperparameters.html",
      "https://docs.aws.amazon.com/machine-learning/latest/dg/binary-model-insights.html"
    ]
  }
]);
