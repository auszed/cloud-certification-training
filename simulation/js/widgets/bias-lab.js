/* Imbalance and bias explainer: fixing a rare class, pre-training bias metrics (CI, DPL), post-training ones (DPPL, DI), and multimodal facets. Data is illustrative. */
App.widgets['bias-lab'] = function (stageEl, controlsEl) {
  const FIXES = {
    none: [980, 20, 'No fix: the model sees 49 good orders for every fraud and learns that predicting "good" is almost always right.'],
    over: [980, 980, 'Oversampling copies (or, with SMOTE, synthesizes) fraud examples until the classes match. Apply it to the training split only, never to validation or test data, or the scores lie.'],
    under: [20, 20, 'Undersampling drops good orders until the classes match. Training is fast, but 960 real examples are thrown away.'],
    weight: [980, 20, 'Class weights keep the data as is and make each fraud count more in the loss. For XGBoost, set `scale_pos_weight` to about negatives / positives, here 49.'],
  };
  const MEDIA = {
    image: ['PHOTOS BY BIKE TYPE', [['ROAD', 620], ['MOUNTAIN', 330], ['KIDS', 50]], 'Images have no "bike type" column, so the bias check runs on a metadata column that labels each image. Kids\' bikes are 5% of the photos: augment them (flips, crops, lighting) or collect more.'],
    text: ['REVIEWS BY LANGUAGE', [['ENGLISH', 880], ['SPANISH', 90], ['GERMAN', 30]], 'For text, the facet is again a metadata column, such as the review language. Paraphrase or translate to augment the small groups, and check results per language, not just overall.'],
  };

  const views = {
    fix(S, k) {
      const [good, fraud, note] = FIXES[k.ui.fix], max = 980;
      S.text('TRAINING ROWS', 2, 2, 'muted');
      S.text('GOOD', 2, 18, 'text'); k.bar(S, 46, 18, 100, 8, good, max, 'd1'); S.text(String(good), 46, 29, 'muted');
      S.text('FRAUD', 2, 44, 'text'); k.bar(S, 46, 44, 100, 8, fraud, max, k.ui.fix === 'weight' ? 'warn' : 'bad'); S.text(k.ui.fix === 'weight' ? `${fraud} X 49` : String(fraud), 46, 55, 'muted');
      S.text(k.ui.fix === 'none' ? 'RATIO 49 TO 1' : 'BALANCED', 2, 76, k.ui.fix === 'none' ? 'bad' : 'ok');
      return { label: note, readout: [k.p(note), k.p('Whatever the fix, judge the result with precision, recall or F1 on untouched test data, not accuracy.')] };
    },

    pre(S, k) {
      const nd = k.ui.nd, na = 1000 - nd, qa = 0.08, qd = k.ui.qd / 100;
      const ci = (na - nd) / (na + nd), dpl = qa - qd;
      S.text('NEW VS RETURNING CUSTOMERS', 2, 2, 'muted');
      S.text('RETURNING', 2, 16, 'text'); k.bar(S, 66, 16, 90, 7, na, 1000, 'd1');
      S.text('NEW', 2, 30, 'text'); k.bar(S, 66, 30, 90, 7, nd, 1000, 'd2');
      S.text(`CI ${ci.toFixed(2)}`, 2, 46, Math.abs(ci) > 0.5 ? 'warn' : 'ok');
      S.text('FRAUD LABEL RATE', 2, 62, 'muted');
      S.text(`${Math.round(qa * 100)}%`, 2, 72, 'text'); S.text(`${Math.round(qd * 100)}%`, 66, 72, 'text');
      S.text(`DPL ${dpl.toFixed(2)}`, 2, 86, Math.abs(dpl) > 0.05 ? 'warn' : 'ok');
      return {
        label: `Class imbalance CI ${ci.toFixed(2)}, difference in proportions of labels DPL ${dpl.toFixed(2)}.`,
        readout: [
          k.p(`CI = (na - nd) / (na + nd) = ${ci.toFixed(2)}: new customers (facet d) are ${nd} of 1,000 rows. Near 0 is balanced; near 1 means facet d is barely represented, so the model fits it poorly.`),
          k.p(`DPL = qa - qd = ${dpl.toFixed(2)}: ${Math.round(qa * 100)}% of returning orders are labeled fraud against ${Math.round(qd * 100)}% of new ones. Both metrics need only the data, not a model.`),
        ],
      };
    },

    post(S, k) {
      const pa = 0.06, pd = k.ui.pd / 100, dppl = pa - pd, di = pd / pa;
      S.text('ORDERS FLAGGED BY THE MODEL', 2, 2, 'muted');
      S.text('RETURNING', 2, 16, 'text'); k.bar(S, 66, 16, 90, 7, pa, 0.3, 'd1'); S.text(`${Math.round(pa * 100)}%`, 66, 26, 'muted');
      S.text('NEW', 2, 38, 'text'); k.bar(S, 66, 38, 90, 7, pd, 0.3, di > 2 ? 'bad' : 'd2'); S.text(`${Math.round(pd * 100)}%`, 66, 48, 'muted');
      S.text(`DPPL ${dppl.toFixed(2)}`, 2, 66, 'text');
      S.text(`DI ${di.toFixed(2)}`, 2, 78, di > 1.25 || di < 0.8 ? 'warn' : 'ok');
      return {
        label: `Post-training: DPPL ${dppl.toFixed(2)}, disparate impact ${di.toFixed(2)}.`,
        readout: [
          k.p(`DPPL = q'a - q'd = ${dppl.toFixed(2)} compares the share of predicted positives per group. DI = q'd / q'a = ${di.toFixed(2)} is the same comparison as a ratio; 1 means parity.`),
          k.p('If DPPL is larger than DPL in the training labels, the model amplified the bias in the data. Rebalance the facet, add features that explain the difference, or set group-aware thresholds, then measure again.'),
        ],
      };
    },

    media(S, k) {
      const [title, groups, note] = MEDIA[k.ui.media], max = groups[0][1];
      S.text(title, 2, 2, 'muted');
      groups.forEach(([name, n], i) => {
        const y = 16 + i * 22;
        S.text(name, 2, y, 'text');
        k.bar(S, 70, y, 86, 8, n, max, i === 2 ? 'warn' : 'd1');
        S.text(String(n), 70, y + 10, 'muted');
      });
      const ci = (groups[0][1] - groups[2][1]) / (groups[0][1] + groups[2][1]);
      S.text(`CI ${ci.toFixed(2)}`, 2, 86, 'warn');
      return { label: `${title.toLowerCase()}: the smallest group is ${groups[2][1]} items, CI ${ci.toFixed(2)}.`, readout: [k.p(note)] };
    },
  };

  const tools = {
    fix: k => [k.seg('Fix', 'fix', [['none', 'None'], ['over', 'Oversample'], ['under', 'Undersample'], ['weight', 'Class weight']])],
    pre: k => [k.slider('New-customer rows', 'nd', 50, 500, 50), k.slider('New-customer fraud label %', 'qd', 2, 30, 2)],
    post: k => [k.slider('New customers flagged %', 'pd', 2, 30, 1)],
    media: k => [k.seg('Data', 'media', [['image', 'Images'], ['text', 'Text']])],
  };

  return App.xpWidget(stageEl, controlsEl, { defaults: { view: 'fix', fix: 'none', nd: 100, qd: 8, pd: 6, media: 'image' }, views, tools });
};
