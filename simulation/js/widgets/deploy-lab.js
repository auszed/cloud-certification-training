/* Deployment explainer: traffic shifting with baking and rollback, shadow tests versus A/B tests, and the approval gate. Timings are illustrative. */
App.widgets['deploy-lab'] = function (stageEl, controlsEl) {
  const FLEET = 4, T = 100;
  /** [time, share of traffic on the new fleet] steps per mode. */
  const PLANS = {
    all: [[10, 100]],
    canary: [[10, 10], [40, 100]],
    linear: [[10, 25], [28, 50], [46, 75], [64, 100]],
    rolling: [[10, 25], [28, 50], [46, 75], [64, 100]],
  };
  const NAMES = { all: 'all at once', canary: 'canary', linear: 'linear', rolling: 'rolling' };
  const VARIANTS = { shadow: [['LATENCY P90', 41, 38], ['5XX ERRORS', 2, 9], ['SAME ANSWER %', 100, 96]], ab: [['CONVERSION %', 31, 34], ['LATENCY P90', 41, 38], ['5XX ERRORS', 2, 3]] };
  const GATE = ['TRAINED', 'REGISTRY', 'EVENTBRIDGE', 'PIPELINE', 'ENDPOINT'];

  /** Share of traffic on the new fleet at time t, with an optional rollback. */
  function share(plan, t, fail) {
    let s = 0;
    for (const [at, v] of plan) if (t >= at) s = v;
    return fail !== null && t >= fail ? 0 : s;
  }

  const views = {
    shift(S, k) {
      const plan = PLANS[k.ui.mode], bad = k.ui.health === 'bad', fail = bad ? plan[0][0] + 9 : null;
      S.text('TRAFFIC ON THE NEW FLEET', 2, 2, 'muted');
      S.rect(2, 12, 1, 40, 'line'); S.rect(2, 52, 156, 1, 'line');
      for (let t = 0; t < T; t++) {
        const s = share(plan, t, fail), x = 3 + Math.round(t * 1.5), ht = Math.round(s * 0.4);
        if (ht) S.rect(x, 52 - ht, 2, ht, bad && t >= plan[0][0] ? 'bad' : 'accent');
      }
      plan.forEach(([at]) => { for (let y = 13; y < 52; y += 3) S.px(3 + Math.round(at * 1.5), y, 'warn'); });
      if (bad) S.text('ALARM: ROLL BACK', 34, 20, 'bad');
      const extra = k.ui.mode === 'rolling' ? 1 : FLEET, peak = FLEET + extra;
      S.text('PEAK INSTANCES', 2, 62, 'muted');
      for (let i = 0; i < peak; i++) S.rect(2 + i * 12, 72, 9, 9, i < FLEET ? 'd1' : 'd3');
      S.text(`${peak}`, 2 + peak * 12 + 2, 73, 'text');
      const exposed = bad ? plan[0][1] : 100;
      const note = {
        all: 'Blue/green, all at once: a full new (green) fleet takes all traffic, then bakes while the alarms watch it.',
        canary: 'Blue/green canary: a small part of the green fleet gets traffic first. If the alarms stay quiet through the baking period, the rest follows.',
        linear: 'Blue/green linear: traffic moves in equal steps, each with its own baking period.',
        rolling: 'Rolling: the existing fleet is updated in batches, so only one extra batch of instances is needed. Good for large GPU fleets.',
      }[k.ui.mode];
      return {
        label: `${NAMES[k.ui.mode]} deployment, ${bad ? `alarm trips and traffic rolls back after ${exposed}% was exposed` : 'healthy, finishes at 100%'}; peak ${peak} instances.`,
        readout: [
          k.p(`${note} Peak ${peak} instances for a fleet of ${FLEET}.`),
          k.p(bad ? `The new model returns errors. The CloudWatch alarm trips during baking and all traffic rolls back to the old fleet: ${exposed}% of traffic saw the bad model.` : 'The dotted lines mark each traffic shift; a baking period follows each one.'),
        ],
      };
    },

    shadow(S, k) {
      const sh = k.ui.test === 'shadow', rows = VARIANTS[k.ui.test];
      k.labelBox(S, 2, 10, 34, 'USERS');
      k.labelBox(S, 62, 4, 40, 'PROD', 'accent');
      k.labelBox(S, 62, 26, 40, sh ? 'SHADOW' : 'B 10%', sh ? 'border' : 'accent');
      S.rect(36, 16, 26, 1, 'accent');
      S.rect(48, 10, 1, 23, 'accent'); S.rect(48, 10, 14, 1, 'accent'); S.rect(48, 32, 14, 1, sh ? 'border' : 'accent');
      if (sh) { S.text('COPY', 106, 29, 'muted'); S.text('NO REPLY', 106, 38, 'muted'); } else S.text('REPLIES', 106, 29, 'muted');
      S.text('A', 106, 7, 'muted');
      S.text('METRIC', 2, 50, 'muted'); S.text('A', 104, 50, 'muted'); S.text(sh ? 'SHADOW' : 'B', 124, 50, 'muted');
      rows.forEach(([name, a, b], i) => {
        const y = 60 + i * 11;
        S.text(name, 2, y, 'text'); S.text(String(a), 104, y, 'text');
        S.text(String(b), 124, y, (name.includes('ERRORS') ? b > a * 2 : name.includes('LATENCY') ? b > a : b < a - 2) ? 'bad' : 'ok');
      });
      const notes = sh
        ? ['A shadow variant gets a copy of every request, but only the production variant answers users. Compare latency, errors and outputs with no user impact.',
          'Here the shadow is faster, but its 5XX errors are four times higher: do not promote it yet.']
        : ['An A/B test splits real traffic by variant weight (here 90/10), and users see both versions. Only an A/B test can measure business metrics such as conversion.',
          'Use the `TargetVariant` parameter to send chosen requests, such as internal testers, to one variant. CloudWatch reports each variant separately.'];
      return { label: `${sh ? 'Shadow test' : 'A/B test'}: ${notes[0]}`, readout: notes.map(n => k.p(n)) };
    },

    gate(S, k) {
      const reach = { PendingManualApproval: 2, Approved: 5, Rejected: 2 }[k.ui.status];
      GATE.forEach((g, i) => {
        const y = 6 + i * 17, on = i < reach;
        k.labelBox(S, 2, y, 80, g, on ? 'accent' : 'border', on ? 'surface2' : 'surface');
        if (i) S.rect(42, y - 4, 1, 4, on ? 'accent' : 'border');
      });
      S.text(k.ui.status === 'PendingManualApproval' ? 'WAITING' : k.ui.status.toUpperCase(), 90, 30, k.ui.status === 'Rejected' ? 'bad' : k.ui.status === 'Approved' ? 'ok' : 'warn');
      const text = {
        PendingManualApproval: 'The new version is registered in a model package group with status PendingManualApproval. Nothing deploys until a reviewer decides.',
        Approved: 'Approval emits a SageMaker Model Package State Change event. An EventBridge rule starts the deployment pipeline, which updates the endpoint with deployment guardrails.',
        Rejected: 'A rejected version stays in the registry for the audit trail but never reaches an endpoint.',
      }[k.ui.status];
      return { label: `Model status ${k.ui.status}: ${text}`, readout: [k.p(text), k.p('A pipeline condition step can register a model only when its evaluation metrics pass a threshold, so weak models never reach the approver.')] };
    },
  };

  const tools = {
    shift: k => [k.seg('Strategy', 'mode', Object.entries(NAMES).map(([key, n]) => [key, n[0].toUpperCase() + n.slice(1)])), k.seg('New model', 'health', [['good', 'Healthy'], ['bad', 'Errors']])],
    shadow: k => [k.seg('Test', 'test', [['shadow', 'Shadow test'], ['ab', 'A/B test']])],
    gate: k => [k.seg('Approval status', 'status', [['PendingManualApproval', 'Pending'], ['Approved', 'Approved'], ['Rejected', 'Rejected']])],
  };

  return App.xpWidget(stageEl, controlsEl, { defaults: { view: 'shift', mode: 'canary', health: 'good', test: 'shadow', status: 'PendingManualApproval' }, views, tools });
};
