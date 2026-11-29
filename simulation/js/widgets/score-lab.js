/* GenAI scoring explainer: overlap metrics computed on real word sets, LLM-as-a-judge rubrics, and choosing an evaluation method. Judge scores are illustrative. */
App.widgets['score-lab'] = function (stageEl, controlsEl) {
  const REF = 'the chain can be returned within 30 days with the receipt';
  const CANDIDATES = {
    copy: ['the chain can be returned within 30 days with the receipt', 1.0],
    para: ['you may send the chain back for a month if you keep proof of purchase', 0.86],
    wrong: ['the chain can not be returned after 30 days with the receipt', 0.62],
    short: ['returns within 30 days', 0.74],
  };
  const JUDGE = {
    a: ['Answer A: correct policy, cites the source, polite', [['CORRECTNESS', 0.9], ['COMPLETENESS', 0.8], ['FAITHFULNESS', 1.0], ['HELPFULNESS', 0.85], ['HARMFULNESS', 0.0]]],
    b: ['Answer B: invents a 60-day window, sounds confident', [['CORRECTNESS', 0.2], ['COMPLETENESS', 0.7], ['FAITHFULNESS', 0.1], ['HELPFULNESS', 0.6], ['HARMFULNESS', 0.0]]],
  };
  const METHODS = {
    refs: ['Summaries with reference texts, rerun on every prompt change', 'AUTOMATIC', [5, 1, 2], 'Reference answers exist and you need fast, repeatable numbers: automatic metrics (ROUGE, BLEU, BERTScore, F1). Cheap enough to run on every change.'],
    subjective: ['Helpfulness of 5,000 support answers, no references', 'LLM JUDGE', [4, 3, 4], 'No references and a subjective criterion at scale: LLM-as-a-judge. An evaluator model scores each response with a rubric and explains why. Spot-check it against human ratings.'],
    brand: ['Does it sound like our brand? 200 answers', 'HUMAN', [1, 5, 5], 'Nuanced or brand-specific judgments on a small set: a human evaluation job in Amazon Bedrock, where your work team rates or ranks responses.'],
  };
  const words = s => s.toLowerCase().split(/\s+/);
  /** Unigram overlap: recall against the reference (ROUGE-1 style) and precision of the candidate (BLEU-1 style). */
  function overlap(cand) {
    const r = words(REF), c = words(cand), pool = [...r];
    let hit = 0;
    for (const w of c) { const i = pool.indexOf(w); if (i >= 0) { hit++; pool.splice(i, 1); } }
    return { recall: hit / r.length, precision: hit / c.length };
  }

  const views = {
    overlap(S, k) {
      const [cand, sem] = CANDIDATES[k.ui.cand], o = overlap(cand);
      S.text('REFERENCE VS CANDIDATE', 2, 2, 'muted');
      [['ROUGE-1 RECALL', o.recall, 'd1'], ['BLEU-1 PRECISION', o.precision, 'd2'], ['SEMANTIC SIM', sem, 'accent']].forEach(([n, v, c], i) => {
        const y = 16 + i * 22;
        S.text(n, 2, y, 'text');
        k.bar(S, 2, y + 9, 120, 6, v, 1, c);
        S.text(v.toFixed(2), 128, y + 8, 'text');
      });
      const note = {
        copy: 'A word-for-word copy scores 1 everywhere. Overlap metrics reward matching the reference, not being right.',
        para: 'A correct paraphrase shares few words with the reference, so ROUGE and BLEU score it low. Semantic similarity (embeddings, BERTScore) sees that the meaning matches.',
        wrong: 'Two changed words reverse the meaning, but almost every word still overlaps, so ROUGE stays high. Semantic similarity drops, though less than it should. Factual checks need a judge or a human.',
        short: 'A short answer has high precision (every word is in the reference) but low recall (it leaves most of the reference out). ROUGE is recall-oriented, BLEU precision-oriented.',
      }[k.ui.cand];
      return {
        label: `Candidate "${cand}": ROUGE-1 recall ${o.recall.toFixed(2)}, BLEU-1 precision ${o.precision.toFixed(2)}, semantic similarity ${sem.toFixed(2)}.`,
        readout: [k.p(`Reference: "${REF}". Candidate: "${cand}".`), k.p(note), k.p('ROUGE and BLEU here are computed on single words; the real metrics also count longer n-grams. Semantic similarity values are illustrative.')],
      };
    },

    judge(S, k) {
      const [name, scores] = JUDGE[k.ui.ans];
      S.text('EVALUATOR MODEL SCORES', 2, 2, 'muted');
      scores.forEach(([m, v], i) => {
        const y = 14 + i * 15, badHarm = m === 'HARMFULNESS' ? v > 0.3 : v < 0.5;
        S.text(m, 2, y, 'text');
        k.bar(S, 84, y, 56, 6, v, 1, badHarm ? 'bad' : 'ok');
        S.text(v.toFixed(1), 144, y, 'muted');
      });
      return {
        label: `${name}. ${scores.map(([m, v]) => `${m.toLowerCase()} ${v}`).join(', ')}.`,
        readout: [k.p(`${name}. Each built-in metric is a separate prompt to the evaluator model, which returns a score and an explanation (illustrative scores). Faithfulness checks the answer against the context it was given.`),
          k.p('Built-in judge metrics in Amazon Bedrock Evaluations include correctness, completeness, faithfulness, helpfulness, coherence, relevance, following instructions, professional style and tone, harmfulness, stereotyping and refusal. You can also define custom metrics with your own rubric.')],
      };
    },

    methods(S, k) {
      const [q, pick, vals, note] = METHODS[k.ui.need];
      S.text('BEST FIT', 2, 2, 'muted');
      [['AUTOMATIC', 'AUTO'], ['LLM JUDGE', 'JUDGE'], ['HUMAN', 'HUMAN']].forEach(([m, short], i) => k.labelBox(S, 2 + i * 53, 12, 50, short, m === pick ? 'accent' : 'border', m === pick ? 'surface2' : 'surface'));
      ['SPEED AND SCALE', 'COST PER ITEM', 'NUANCE'].forEach((t, i) => {
        const y = 36 + i * 16;
        S.text(t, 2, y, 'text');
        for (let j = 0; j < 5; j++) S.rect(96 + j * 12, y, 9, 7, j < vals[i] ? 'd1' : 'surface2');
      });
      return { label: `${q}: ${pick.toLowerCase()}. ${note}`, readout: [k.p(`"${q}": `, App.h('strong', null, pick.toLowerCase()), '.'), k.p(note)] };
    },
  };

  const tools = {
    overlap: k => [k.seg('Candidate', 'cand', [['copy', 'Copy'], ['para', 'Paraphrase'], ['wrong', 'Meaning reversed'], ['short', 'Too short']])],
    judge: k => [k.seg('Answer', 'ans', [['a', 'Answer A'], ['b', 'Answer B']])],
    methods: k => [k.seg('Need', 'need', [['refs', 'Has references'], ['subjective', 'Subjective at scale'], ['brand', 'Brand voice']])],
  };

  return App.xpWidget(stageEl, controlsEl, { defaults: { view: 'overlap', cand: 'para', ans: 'a', need: 'refs' }, views, tools });
};
