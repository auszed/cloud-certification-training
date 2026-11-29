addExplainers([
  {
    "id": "genai-scoring",
    "domain": 2,
    "skills": ["2.3.8", "2.3.9"],
    "title": "Scoring generated text",
    "subtitle": "ROUGE, BLEU and semantic similarity, LLM-as-a-judge rubrics, human review, and evaluation jobs in Amazon Bedrock.",
    "minutes": 13,
    "sprite": "model",
    "intro": [
      "A fraud model is right or wrong. A support answer can be right in a hundred different wordings, and wrong in ways that look almost right. Scoring generated text needs other tools than precision and recall.",
      "There are three families. Overlap metrics (ROUGE, BLEU) and semantic similarity (BERTScore, embeddings) compare an answer with a reference. LLM-as-a-judge has an evaluator model score each answer against a rubric. Human evaluation asks people. Amazon Bedrock Evaluations runs all three as evaluation jobs.",
      "Each family is good at something and blind to something else. The bike-parts shop's return-policy answer shows both."
    ],
    "sections": [
      {
        "heading": "1. Overlap and similarity",
        "widget": "score-lab",
        "steps": [
          {
            "title": "A paraphrase scores low",
            "text": "The reference answer says the chain can be returned within 30 days with the receipt. The model says you may send it back for a month if you keep proof of purchase. That is correct, but it shares few words with the reference, so ROUGE and BLEU score it low. Semantic similarity compares meaning through embeddings and sees the match. BERTScore does this token by token.",
            "state": {"view": "overlap", "cand": "para"}
          },
          {
            "title": "A reversed meaning scores high",
            "text": "Change two words and the answer says the opposite: the chain cannot be returned. Almost every word still overlaps, so ROUGE stays above 0.9. Overlap metrics measure wording, not truth. Never use them alone for factual answers.",
            "state": {"view": "overlap", "cand": "wrong"}
          },
          {
            "title": "Recall versus precision",
            "text": "A three-word answer has high precision, since every word is in the reference, but low recall, since it leaves most of it out. ROUGE is recall-oriented and suits summaries, where missing content is the risk. BLEU is precision-oriented and suits translation. Amazon Bedrock's automatic evaluation uses BERTScore for summarization accuracy.",
            "state": {"view": "overlap", "cand": "short"}
          }
        ]
      },
      {
        "heading": "2. LLM as a judge",
        "widget": "score-lab",
        "steps": [
          {
            "title": "A rubric, scored by a model",
            "text": "With no reference answer, an evaluator model can still score each response, one prompt per metric, and explain each score. Answer A gets the policy right and stays faithful to the retrieved source. Built-in metrics include correctness, completeness, faithfulness, helpfulness, coherence, relevance, following instructions, professional style and tone, harmfulness, stereotyping and refusal. Custom metrics use your own rubric.",
            "state": {"view": "judge", "ans": "a"}
          },
          {
            "title": "Confident and wrong",
            "text": "Answer B invents a 60-day window. It reads fluently and scores fine on helpfulness, but correctness and faithfulness expose it. Bias checks work the same way: the stereotyping metric flags answers that treat groups differently. Judges can be wrong too, so calibrate them against a sample of human ratings before trusting them at scale.",
            "state": {"view": "judge", "ans": "b"}
          }
        ]
      },
      {
        "heading": "3. Choosing the method",
        "widget": "score-lab",
        "steps": [
          {
            "title": "References exist: automatic metrics",
            "text": "For summaries with reference texts, rerun on every prompt change, automatic metrics are fast, cheap and repeatable. Bedrock automatic evaluation covers general text generation, summarization, question answering and classification, with accuracy, robustness and toxicity metrics on built-in or your own datasets.",
            "state": {"view": "methods", "need": "refs"}
          },
          {
            "title": "Subjective at scale, or nuanced",
            "text": "For 5,000 support answers with no references, use an LLM judge. For 200 answers checked for brand voice, use a human evaluation job in Amazon Bedrock, with your own work team. Evaluation jobs read a prompt dataset from S3 and write reports to S3. You can also bring your own inference responses, so models outside Bedrock and RAG systems can be scored the same way. Compare the needs.",
            "state": {"view": "methods", "need": "subjective"}
          }
        ]
      }
    ],
    "workflow": {
      "title": "An evaluation job",
      "nodes": [
        {"id": "data", "label": "Prompt dataset", "sub": "JSONL in S3, references optional", "section": 3},
        {"id": "gen", "label": "Generator", "sub": "Bedrock model or your responses", "section": 3},
        {"id": "auto", "label": "Automatic metrics", "sub": "ROUGE, BLEU, BERTScore", "section": 1},
        {"id": "judge", "label": "LLM as a judge", "sub": "rubric per metric", "section": 2},
        {"id": "human", "label": "Human review", "sub": "work team", "section": 3},
        {"id": "report", "label": "Report", "sub": "scores and explanations in S3", "section": 2}
      ]
    },
    "services": [
      {"id": "bedrock-evaluations", "role": "Runs automatic, LLM-as-a-judge and human evaluation jobs."},
      {"id": "text-metrics", "role": "ROUGE, BLEU and BERTScore against reference answers."},
      {"id": "embeddings", "role": "Semantic similarity between answer and reference."},
      {"id": "bedrock-guardrails", "role": "Blocks harmful output in production; evaluation measures it beforehand."}
    ],
    "links": [
      {"to": "precision-recall", "kind": "vs", "why": "Classification metrics, where each answer is simply right or wrong."},
      {"to": "fm-customization", "kind": "needs", "why": "Score the base and customized models on the same test set."},
      {"to": "rag", "kind": "next", "why": "Retrieval and generation have their own evaluation metrics."},
      {"to": "embeddings", "kind": "needs", "why": "Semantic similarity is distance between embeddings."}
    ],
    "metrics": [
      {"name": "ROUGE", "measures": "Overlap of words and n-grams with the reference, recall-oriented.", "where": "Automatic evaluation", "watch": "Low on correct paraphrases; high on fluent wrong answers."},
      {"name": "BLEU", "measures": "N-gram precision against the reference, with a brevity penalty.", "where": "Automatic evaluation", "watch": "Built for translation; harsh on rewording."},
      {"name": "BERTScore", "measures": "Token-level semantic similarity using contextual embeddings.", "where": "Bedrock automatic evaluation (summarization accuracy)", "watch": "Tolerates paraphrase; still not a fact check."},
      {"name": "Correctness, faithfulness", "measures": "Judge scores for factual accuracy and support by the given context.", "where": "LLM-as-a-judge evaluation job", "watch": "Faithfulness low: the model invents beyond its sources."},
      {"name": "Harmfulness, stereotyping, refusal", "measures": "Judge scores for harmful content, bias toward groups, and refusals.", "where": "LLM-as-a-judge evaluation job", "watch": "Refusals high: guardrails or prompts are too strict."},
      {"name": "Human preference", "measures": "Ratings or rankings from reviewers.", "where": "Human evaluation job", "watch": "Use it to calibrate the judge."}
    ],
    "examLens": [
      "Summarization with references: ROUGE (recall-oriented). Translation: BLEU (precision-oriented).",
      "Paraphrases should count as correct: semantic similarity such as BERTScore or embedding cosine similarity.",
      "No reference answers, subjective criteria, thousands of responses: LLM-as-a-judge in Amazon Bedrock Evaluations.",
      "Brand voice or nuanced quality on a small sample: human evaluation with a work team.",
      "Check for bias toward groups in generated text: the stereotyping metric, or compare outputs for prompts that differ only in the group.",
      "Evaluate a model hosted outside Bedrock: bring your own inference responses to the evaluation job.",
      "Foundation model evaluation is Amazon Bedrock Evaluations; it replaced SageMaker Clarify's FMEval, which is closed to new customers with Clarify."
    ],
    "library": ["bedrock-evaluations", "text-metrics", "embeddings"],
    "refs": [
      "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html",
      "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-metrics.html"
    ]
  }
]);
