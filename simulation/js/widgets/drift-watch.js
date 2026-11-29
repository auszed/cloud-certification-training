/* Drift explainer: a baseline against production with PSI, data drift versus concept drift, and the drift pipeline on AWS. Data is illustrative. */
App.widgets['drift-watch'] = function (stageEl, controlsEl) {
  const BINS = 10, BASE = [4, 8, 13, 17, 18, 15, 11, 7, 4, 3];
  /** Production histogram after w weeks: mass shifts toward higher order values. */
  const prod = w => {
    const raw = BASE.map((_, i) => Math.max(0.5, BASE[Math.max(0, Math.min(BINS - 1, Math.round(i - w * 0.35)))] + (i >= 7 ? w * 0.6 : 0)));
    const sum = raw.reduce((a, b) => a + b, 0);
    return raw.map(v => (100 * v) / sum);
  };
  const psi = (a, b) => a.reduce((s, ai, i) => { const p = ai / 100, q = b[i] / 100; return s + (q - p) * Math.log(q / p); }, 0);
  const STAGES = {
    data: ['DATA DRIFT', ['ENDPOINT', 'CAPTURE S3', 'EVIDENTLY', 'MLFLOW APP', 'SNS ALERT']],
    quality: ['MODEL QUALITY', ['LABELS S3', 'JOIN', 'F1 CHECK', 'MLFLOW APP', 'SNS ALERT']],
    retrain: ['RETRAIN', ['ALARM', 'EVENTBRIDGE', 'PIPELINE', 'REGISTRY', 'DEPLOY']],
  };

  const views = {
    dist(S, k) {
      const p = prod(k.ui.weeks), score = psi(BASE, p), level = score < 0.1 ? ['STABLE', 'ok'] : score < 0.25 ? ['WATCH', 'warn'] : ['DRIFT', 'bad'];
      S.text('ORDER VALUE', 2, 2, 'muted');
      BASE.forEach((b, i) => {
        const x = 4 + i * 15, hb = Math.round(b * 2.2), hp = Math.round(p[i] * 2.2);
        S.rect(x, 66 - hb, 6, hb, 'border');
        S.rect(x + 6, 66 - hp, 6, hp, level[1] === 'ok' ? 'd1' : level[1]);
      });
      S.rect(2, 67, 154, 1, 'line');
      S.rect(4, 74, 6, 5, 'border'); S.text('TRAINING', 13, 73, 'muted');
      S.rect(74, 74, 6, 5, 'd1'); S.text(`WEEK ${k.ui.weeks}`, 83, 73, 'muted');
      S.text(`PSI ${score.toFixed(2)}`, 2, 88, 'text'); k.right(S, level[0], 88, level[1]);
      return {
        label: `Week ${k.ui.weeks}: population stability index ${score.toFixed(2)}, ${level[0].toLowerCase()}.`,
        readout: [k.p(`Week ${k.ui.weeks}: PSI ${score.toFixed(2)} for order value (illustrative). A common rule of thumb reads PSI under 0.1 as stable, 0.1 to 0.25 as worth watching, and above 0.25 as significant drift.`),
          k.p('Grey bars are the baseline, computed once from the training data. Each check compares the latest window of production inputs against it, feature by feature.')],
      };
    },

    kinds(S, k) {
      const concept = k.ui.kind === 'concept';
      S.text('INPUTS', 2, 2, 'muted'); S.text('ACCURACY', 84, 2, 'muted');
      for (let w = 0; w < 12; w++) {
        const shift = concept ? 0 : Math.round(w * 1.5), acc = concept ? (w < 5 ? 90 : 90 - (w - 4) * 5) : 90 - Math.round(w * 0.8);
        S.rect(4 + w * 6, 50 - 10 - shift, 4, 10 + shift, concept ? 'd1' : w > 6 ? 'warn' : 'd1');
        S.rect(84 + w * 6, 50 - Math.round((acc - 40) * 0.7), 4, 2, acc < 75 ? 'bad' : 'ok');
      }
      S.rect(2, 51, 74, 1, 'line'); S.rect(82, 51, 76, 1, 'line');
      S.text(concept ? 'INPUTS STABLE' : 'INPUTS MOVE', 2, 62, concept ? 'ok' : 'warn');
      S.text(concept ? 'QUALITY DROPS' : 'QUALITY HOLDS', 84, 62, concept ? 'bad' : 'ok');
      S.text(concept ? 'NEEDS LABELS' : 'NO LABELS NEEDED', 2, 80, 'text');
      const notes = concept
        ? ['Concept drift: fraudsters change tactics, so the same-looking orders now mean something else. Input distributions stay put, and data drift checks see nothing. Only model quality monitoring, which compares predictions with ground truth labels as they arrive, catches it.',
          'Fraud labels arrive weeks late (chargebacks), so quality checks lag. Run both kinds of check.']
        : ['Data drift: after a sale on premium bikes, order values move up. Data drift checks compare inputs with the baseline and need no labels, so they warn early, even before accuracy drops.',
          'Drift is a warning, not proof of a worse model. Confirm with model quality metrics once labels arrive, then decide whether to retrain.'];
      return { label: notes[0], readout: notes.map(n => k.p(n)) };
    },

    pipeline(S, k) {
      const [title, boxes] = STAGES[k.ui.stage];
      S.text(title, 2, 2, 'muted');
      boxes.forEach((b, i) => { k.labelBox(S, 2 + (i % 2) * 80, 12 + Math.floor(i / 2) * 26, 76, b, i === boxes.length - 1 ? 'accent' : 'line'); });
      [[78, 18, 4, 1], [40, 25, 1, 13], [78, 44, 4, 1], [40, 51, 1, 13]].forEach(([x, y, w, h]) => S.rect(x, y, w, h, 'accent'));
      const text = {
        data: ['The endpoint captures requests to S3. Each new capture file triggers a Lambda function (or a scheduled SageMaker Pipeline for batch jobs) that runs an Evidently data drift report against the training baseline. Reports and metrics are logged to a SageMaker AI MLflow App, and Amazon SNS alerts the team when drift is detected.',
          'This open-source pattern from AWS replaces SageMaker Model Monitor, which is no longer open to new customers.'],
        quality: ['Ground truth labels land in S3 later. A second function joins them with the captured predictions and computes F1, accuracy and ROC AUC. When a metric falls below its threshold, SNS alerts. Amazon QuickSight dashboards can show drift and performance trends, including delayed ground truth.',
          'The baseline for quality is the model\'s score on the test set when it was approved.'],
        retrain: ['An alert, through Amazon EventBridge, starts the training pipeline on fresh data. The new version is registered for approval and rolled out with deployment guardrails. Amazon CloudWatch keeps watching latency, errors and anomaly detection alarms at the system level.',
          'Automate the trigger, but keep the approval: a model retrained on drifted or poisoned data can be worse.'],
      }[k.ui.stage];
      return { label: text[0], readout: text.map(t => k.p(t)) };
    },
  };

  const tools = {
    dist: k => [k.slider('Weeks after launch', 'weeks', 0, 12, 1)],
    kinds: k => [k.seg('Kind of drift', 'kind', [['data', 'Data drift'], ['concept', 'Concept drift']])],
    pipeline: k => [k.seg('Check', 'stage', [['data', 'Data drift'], ['quality', 'Model quality'], ['retrain', 'Retrain']])],
  };

  return App.xpWidget(stageEl, controlsEl, { defaults: { view: 'dist', weeks: 0, kind: 'data', stage: 'data' }, views, tools });
};
