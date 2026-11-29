/* Precision-recall explainer: a confusion matrix under a moving threshold, PR and ROC curves, and the threshold that minimizes business cost. Data is synthetic. */
App.widgets['threshold-lab'] = function (stageEl, controlsEl) {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const score = (mean, spread) => Math.max(0, Math.min(0.999, mean + (rnd() + rnd() + rnd() - 1.5) * spread));
  const ORDERS = [...Array.from({ length: 20 }, () => [score(0.72, 0.35), 1]), ...Array.from({ length: 980 }, () => [score(0.22, 0.32), 0])];
  const COST = { fn: 300, fp: 8 };

  /** Confusion counts and metrics at threshold t. */
  function evalAt(t) {
    let tp = 0, fp = 0, fn = 0, tn = 0;
    for (const [s, y] of ORDERS) { const p = s >= t; if (p && y) tp++; else if (p) fp++; else if (y) fn++; else tn++; }
    const precision = tp + fp ? tp / (tp + fp) : 1, recall = tp / (tp + fn);
    return { tp, fp, fn, tn, precision, recall, f1: precision + recall ? (2 * precision * recall) / (precision + recall) : 0, accuracy: (tp + tn) / ORDERS.length, fpr: fp / (fp + tn), cost: fn * COST.fn + fp * COST.fp };
  }
  const GRID = Array.from({ length: 101 }, (_, i) => evalAt(i / 100));
  const pct = v => `${Math.round(v * 100)}%`;

  const views = {
    confusion(S, k) {
      const m = evalAt(k.ui.t / 100);
      S.text(`THRESHOLD ${(k.ui.t / 100).toFixed(2)}`, 2, 2, 'muted');
      S.text('FRAUD', 46, 12, 'muted'); S.text('OK', 112, 12, 'muted');
      [[m.tp, 'TP', 'ok', 46, 22], [m.fp, 'FP', 'warn', 104, 22], [m.fn, 'FN', 'bad', 46, 44], [m.tn, 'TN', 'd1', 104, 44]].forEach(([v, n, c, x, y]) => {
        S.box(x - 6, y - 2, 54, 20, 'surface2', c); S.text(`${n} ${v}`, x, y + 5, 'text');
      });
      S.text('FLAG', 2, 27, 'muted'); S.text('PASS', 2, 49, 'muted');
      S.text(`PRECISION ${pct(m.precision)}`, 2, 70, 'text'); S.text(`RECALL ${pct(m.recall)}`, 94, 70, 'text');
      S.text(`ACCURACY ${pct(m.accuracy)}`, 2, 82, 'muted'); S.text(`F1 ${m.f1.toFixed(2)}`, 94, 82, 'muted');
      return {
        label: `Threshold ${(k.ui.t / 100).toFixed(2)}: ${m.tp} frauds caught, ${m.fn} missed, ${m.fp} false alarms; precision ${pct(m.precision)}, recall ${pct(m.recall)}, accuracy ${pct(m.accuracy)}.`,
        readout: [
          k.p(`${m.tp} of 20 frauds caught, ${m.fn} missed, ${m.fp} good orders flagged. Precision ${pct(m.precision)} = TP / (TP + FP): how many flags are right. Recall ${pct(m.recall)} = TP / (TP + FN): how many frauds are caught.`),
          k.p(m.tp === 0 ? 'Flagging nothing still scores 98% accuracy, because 98% of orders are fine. Accuracy hides a model that catches no fraud at all.' : `F1 ${m.f1.toFixed(2)} is the harmonic mean of precision and recall, so it stays low unless both are decent.`),
        ],
      };
    },

    curve(S, k) {
      const roc = k.ui.curve === 'roc', m = evalAt(k.ui.t / 100), X0 = 20, Y0 = 84, W = 120, H = 72;
      const pt = e => roc ? [X0 + Math.round(e.fpr * W), Y0 - Math.round(e.recall * H)] : [X0 + Math.round(e.recall * W), Y0 - Math.round(e.precision * H)];
      S.rect(X0, Y0 - H, 1, H + 1, 'line'); S.rect(X0, Y0, W + 1, 1, 'line');
      GRID.forEach(e => { const [x, y] = pt(e); S.rect(x, y, 2, 2, 'd1'); });
      if (roc) for (let i = 0; i <= W; i += 3) S.px(X0 + i, Y0 - Math.round((i / W) * H), 'border');
      else S.rect(X0, Y0 - Math.round(0.02 * H), W, 1, 'border');
      const [x, y] = pt(m); S.circle(x, y, 3, 'accent');
      S.text(roc ? 'TPR' : 'PREC', 2, 12, 'muted'); S.text(roc ? 'FPR' : 'RECALL', 110, 88, 'muted');
      let auc = 0;
      for (let i = 1; i < GRID.length; i++) {
        const a = GRID[i - 1], b = GRID[i];
        auc += roc ? Math.abs(a.fpr - b.fpr) * (a.recall + b.recall) / 2 : Math.abs(a.recall - b.recall) * (a.precision + b.precision) / 2;
      }
      return {
        label: `${roc ? 'ROC' : 'Precision-recall'} curve, area ${auc.toFixed(2)}; the dot is threshold ${(k.ui.t / 100).toFixed(2)}.`,
        readout: [
          k.p(`${roc ? 'ROC' : 'Precision-recall'} curve: every threshold from 0 to 1 is one point, and the dot is the current one. Area under the curve: ${auc.toFixed(2)} (synthetic data).`),
          k.p(roc ? 'ROC AUC looks flattering here: with 980 good orders, even many false alarms are a small false positive rate. The dotted diagonal is a random guess.' : 'The PR curve ignores true negatives, so it shows the rare class honestly. A random guess scores the fraud rate, 0.02 (the flat line). Prefer PR AUC on imbalanced data.'),
        ],
      };
    },

    cost(S, k) {
      const best = GRID.reduce((b, e, i) => (e.cost < GRID[b].cost ? i : b), 0), max = Math.max(...GRID.map(e => e.cost));
      S.text('COST PER 1000 ORDERS', 2, 2, 'muted');
      GRID.forEach((e, i) => { if (i % 2 === 0) { const ht = Math.round((e.cost / max) * 60); S.rect(4 + i * 1.5 | 0, 72 - ht, 2, ht, i === k.ui.t ? 'accent' : 'd2'); } });
      S.rect(4 + Math.round(best * 1.5), 10, 1, 62, 'ok');
      S.rect(2, 73, 156, 1, 'line');
      const m = evalAt(k.ui.t / 100);
      S.text(`AT ${(k.ui.t / 100).toFixed(2)}: ${m.cost}`, 2, 80, 'text');
      S.text(`BEST ${(best / 100).toFixed(2)}: ${GRID[best].cost}`, 2, 90, 'ok');
      return {
        label: `Cost at threshold ${(k.ui.t / 100).toFixed(2)} is ${m.cost}; the cheapest threshold is ${(best / 100).toFixed(2)} at ${GRID[best].cost}.`,
        readout: [k.p(`A missed fraud costs ${COST.fn} (a chargeback), a false alarm ${COST.fp} (a manual review). Cost at ${(k.ui.t / 100).toFixed(2)}: ${m.cost}; the cheapest threshold is ${(best / 100).toFixed(2)} with ${GRID[best].cost} (illustrative).`),
          k.p('Because misses cost far more than reviews, the cheapest threshold catches every fraud and accepts many reviews. Pick the threshold from the costs, not from the default of 0.5.')],
      };
    },
  };

  const tools = {
    confusion: k => [k.slider('Threshold x 100', 't', 0, 100, 1)],
    curve: k => [k.seg('Curve', 'curve', [['pr', 'Precision-recall'], ['roc', 'ROC']]), k.slider('Threshold x 100', 't', 0, 100, 1)],
    cost: k => [k.slider('Threshold x 100', 't', 0, 100, 1)],
  };

  return App.xpWidget(stageEl, controlsEl, { defaults: { view: 'confusion', t: 50, curve: 'pr' }, views, tools });
};
