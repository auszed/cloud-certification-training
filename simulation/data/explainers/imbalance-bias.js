addExplainers([
  {
    "id": "imbalance-bias",
    "domain": 1,
    "skills": ["1.3.5", "1.3.4"],
    "title": "Imbalanced data and bias metrics",
    "subtitle": "Rebalance a rare class, measure bias between groups before and after training, and handle text and image data.",
    "minutes": 14,
    "sprite": "data",
    "intro": [
      "The bike-parts shop's fraud data has two kinds of imbalance. Fraud is rare, 20 orders in 1,000, so a model can ignore it and still look accurate. New customers are also rare, and their orders are flagged more often, so the model may treat them unfairly.",
      "The first problem is class imbalance in the label, fixed by resampling or weighting. The second is bias between groups, called facets, measured with standard metrics. Some need only the data (pre-training). Others need the model's predictions (post-training).",
      "SageMaker Clarify used to compute these metrics, and it is no longer open to new customers. The formulas are standard arithmetic. AWS now recommends computing them with pandas and scikit-learn in a SageMaker Pipelines step and logging them to a SageMaker AI MLflow App."
    ],
    "sections": [
      {
        "heading": "1. A rare class",
        "widget": "bias-lab",
        "steps": [
          {
            "title": "49 to 1",
            "text": "With 980 good orders and 20 frauds, a model that always says \"good\" is 98% accurate. Training sees too few frauds to learn their pattern, and accuracy hides it.",
            "state": {"view": "fix", "fix": "none"}
          },
          {
            "title": "Resample the training data",
            "text": "Oversampling repeats frauds, or creates synthetic ones with SMOTE, until the classes match. Undersampling drops good orders instead, which is fast but wastes data. Data Wrangler, now part of SageMaker Canvas, has a balance data transform for both. Resample only the training split. Validation and test data keep the real class ratio, or the scores mean nothing.",
            "state": {"view": "fix", "fix": "over"}
          },
          {
            "title": "Or weight the loss",
            "text": "Class weights leave the rows alone and make each fraud count more in training. For XGBoost, set `scale_pos_weight` to about negatives / positives, 49 here. It is often the simplest fix for tabular data. Then judge the model with precision, recall or F1.",
            "state": {"view": "fix", "fix": "weight"}
          }
        ]
      },
      {
        "heading": "2. Bias before training",
        "widget": "bias-lab",
        "steps": [
          {
            "title": "Class imbalance between facets (CI)",
            "text": "Split the data by a facet: returning customers (a) and new customers (d). CI = (na - nd) / (na + nd) ranges from -1 to 1. With 100 new customers among 1,000 rows, CI is 0.80: the model will see little of facet d and may fit it poorly. Move the slider.",
            "state": {"view": "pre", "nd": 100, "qd": 8}
          },
          {
            "title": "Different label rates (DPL)",
            "text": "Difference in proportions of labels: DPL = qa - qd, the gap in positive-label rates between the facets. If 20% of new customers' orders are labeled fraud against 8% of returning ones, DPL is -0.12. Maybe new accounts really are riskier, or the old review process flagged them more. Either way, a model trained on these labels will copy the gap.",
            "state": {"view": "pre", "nd": 100, "qd": 20}
          }
        ]
      },
      {
        "heading": "3. Bias after training",
        "widget": "bias-lab",
        "steps": [
          {
            "title": "DPPL and disparate impact",
            "text": "After training, compare the model's predictions per facet. DPPL = q'a - q'd is the gap in predicted positive rates, and disparate impact DI = q'd / q'a is the same comparison as a ratio, where 1 means parity. If DPPL is larger than DPL, the model amplified the bias in the labels. Raise the share of new customers flagged.",
            "state": {"view": "post", "pd": 18}
          },
          {
            "title": "Images and text",
            "text": "Photos and reviews have no column for the group, so add one as metadata, such as bike type or review language, and compute the same metrics on it. Then augment the small groups: flips and crops for images, paraphrases or translations for text. Or collect more data. Switch between images and text.",
            "state": {"view": "media", "media": "image"}
          }
        ]
      }
    ],
    "workflow": {
      "title": "Checking data for imbalance and bias",
      "nodes": [
        {"id": "label", "label": "Label balance", "sub": "rare positive class", "section": 1},
        {"id": "fix", "label": "Resample or weight", "sub": "training split only", "section": 1},
        {"id": "facet", "label": "Pick facets", "sub": "groups to compare", "section": 2},
        {"id": "pre", "label": "Pre-training metrics", "sub": "CI, DPL", "section": 2},
        {"id": "train", "label": "Train", "sub": "", "section": 3},
        {"id": "post", "label": "Post-training metrics", "sub": "DPPL, DI", "section": 3},
        {"id": "log", "label": "Log and gate", "sub": "Pipelines step, MLflow", "section": 3}
      ]
    },
    "services": [
      {"id": "class-imbalance", "role": "The rare fraud class and the ways to rebalance it."},
      {"id": "clarify", "role": "The bias metric formulas; Clarify itself is closed to new customers."},
      {"id": "data-wrangler", "role": "Balance data transform (random over- and undersampling, SMOTE), now in SageMaker Canvas."},
      {"id": "xgboost", "role": "`scale_pos_weight` weights the rare class in the loss."},
      {"id": "mlflow", "role": "Keeps the bias metrics of each run for comparison and audit."}
    ],
    "links": [
      {"to": "precision-recall", "kind": "next", "why": "How to judge a model trained on a rare class."},
      {"to": "drift-detection", "kind": "next", "why": "Bias can grow after launch; measure it per segment over time."},
      {"to": "guardrails-action", "kind": "vs", "why": "Content safety for GenAI, not fairness between groups."}
    ],
    "metrics": [
      {"name": "Class imbalance (CI)", "measures": "(na - nd) / (na + nd): how under-represented facet d is.", "where": "Pre-training check on the dataset", "watch": "Near 1 or -1: one facet dominates; collect or augment the other."},
      {"name": "Difference in proportions of labels (DPL)", "measures": "qa - qd: the gap in positive-label rates.", "where": "Pre-training check on the dataset", "watch": "Large: labels may encode past bias."},
      {"name": "DPPL", "measures": "q'a - q'd: the gap in predicted positive rates.", "where": "Post-training check on predictions", "watch": "Larger than DPL: the model amplified the bias."},
      {"name": "Disparate impact (DI)", "measures": "q'd / q'a: the ratio of predicted positive rates.", "where": "Post-training check on predictions", "watch": "Far from 1: unequal treatment between facets."},
      {"name": "Per-group recall and precision", "measures": "Quality metrics computed per facet.", "where": "Evaluation, logged to MLflow", "watch": "A group with much lower recall is served worse."}
    ],
    "examLens": [
      "Rare positive class: oversample (or SMOTE), undersample, or weight the loss (`scale_pos_weight` for XGBoost). Resample the training split only.",
      "Measure whether a group is under-represented before training: Class Imbalance (CI). Different label rates per group: DPL. Neither needs a model.",
      "Measure whether the model treats groups differently: post-training metrics such as DPPL and disparate impact (DI).",
      "Bias for images or text: compute it on a metadata column that identifies the group, then augment the minority group.",
      "SageMaker Clarify is no longer open to new customers: compute bias metrics in a SageMaker Pipelines processing step (pandas, scikit-learn, SHAP) and log them to MLflow.",
      "Balance data in a visual tool: Data Wrangler's balance data transform, now in SageMaker Canvas.",
      "Bias metrics measure fairness between groups; data quality checks (AWS Glue Data Quality) measure completeness and ranges."
    ],
    "library": ["class-imbalance", "clarify", "data-wrangler", "xgboost", "mlflow"],
    "refs": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-availability-change.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-bias-metric-class-imbalance.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-data-bias-metric-true-label-imbalance.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-post-training-bias-metric-dppl.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-post-training-bias-metric-di.html",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html"
    ]
  }
]);
