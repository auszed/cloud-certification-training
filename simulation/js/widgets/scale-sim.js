/* Auto scaling explainer: target tracking over a day, choosing the scaling metric for GPU and LLM endpoints, and scheduled or zero-instance scaling. Traffic is illustrative. */
App.widgets['scale-sim'] = function (stageEl, controlsEl) {
  const CAP = 100, X0 = 2, W = 156, TOP = 12, H = 52;
  const DAY = Array.from({ length: 48 }, (_, i) => Math.round(60 + 300 * Math.exp(-((i - 22) ** 2) / 40) + (i === 30 ? 260 : 0) + ((i * 37) % 11) * 4));
  const METRICS = {
    inv: ['InvocationsPerInstance', 60, 'Counts requests per minute, once a minute. A 20-second streamed answer is one invocation, so the load looks small while GPUs are busy.'],
    conc: ['ConcurrentRequestsPerModel', 10, 'High resolution: every 10 seconds, and it counts requests queued inside the container and streams until their last token. It sees the burst first.'],
    gpu: ['GPUUtilization', 60, 'Shows how busy the GPUs are, from 0 to 100 per GPU (400% on four GPUs). It saturates at the top and cannot show the queue that builds behind it.'],
  };

  /** Simulate instances: scale out one step after the metric crosses the target, scale in only after the cooldown. */
  function simulate(target, cooldown) {
    let n = 1, calm = 0;
    return DAY.map(t => {
      const want = Math.max(1, Math.ceil(t / target));
      if (want > n) { n = want; calm = 0; } else if (want < n && ++calm >= cooldown) { n = want; calm = 0; }
      return n;
    });
  }
  const y = (v, max) => TOP + H - Math.round((Math.min(v, max) / max) * H);

  const views = {
    track(S, k) {
      const inst = simulate(k.ui.target, k.ui.cool), max = 700;
      const prev = [0, ...inst.slice(0, -1)].map((v, i) => (i ? v : inst[0]));
      let over = 0;
      S.text('TRAFFIC AND CAPACITY', 2, 2, 'muted');
      DAY.forEach((t, i) => {
        const x = X0 + i * 3 + 9, cap = prev[i] * CAP, bad = t > cap;
        if (bad) over++;
        S.rect(x, y(t, max), 2, TOP + H - y(t, max), bad ? 'bad' : 'd1');
        S.rect(x, y(cap, max), 3, 1, 'accent');
      });
      S.rect(X0 + 9, TOP + H, 144, 1, 'line');
      const peak = Math.max(...inst), hours = inst.reduce((a, b) => a + b, 0) / 2;
      S.text(`PEAK ${peak} INSTANCES`, 2, 72, 'text');
      S.text(`${hours} INSTANCE-HOURS`, 2, 82, 'muted');
      S.text(`${over} OVERLOADED`, 2, 92, over ? 'bad' : 'ok');
      return {
        label: `Target ${k.ui.target} invocations per instance, cooldown ${k.ui.cool} steps: peak ${peak} instances, ${hours} instance-hours, ${over} overloaded half-hours.`,
        readout: [
          k.p(`Target tracking keeps \`InvocationsPerInstance\` near ${k.ui.target} (each instance handles ${CAP} here). Peak ${peak} instances, ${hours} instance-hours, ${over} overloaded half-hours (red), illustrative.`),
          k.p(k.ui.target > CAP ? 'A target above what one instance can handle leaves the fleet overloaded at every peak.' : over ? 'Capacity lags one step behind each rise, so the sudden spike still overloads. Lower the target to keep headroom.' : 'Headroom absorbs the rises. A lower target costs more instance-hours.'),
        ],
      };
    },

    metric(S, k) {
      const [name, every, note] = METRICS[k.ui.metric];
      const burst = s => (s < 20 ? 2 : s < 140 ? 14 : 3), load = [];
      for (let s = 0; s < 180; s += 2) load.push(burst(s));
      const sample = s => {
        if (k.ui.metric === 'inv') return Math.round(burst(s - 30) / 2);
        if (k.ui.metric === 'gpu') return Math.min(8, burst(s - 10));
        return burst(s - 5);
      };
      S.text('A BURST OF LONG REQUESTS', 2, 2, 'muted');
      load.forEach((v, i) => S.rect(2 + i, 60 - v * 3, 1, v * 3, 'd4'));
      let fire = null, last = 0;
      for (let s = every; s < 180; s += every) {
        const v = sample(s), x = 2 + Math.round(s / 2);
        S.rect(2 + Math.round((s - every) / 2), 60 - v * 3, Math.round(every / 2), 1, 'accent');
        if (v * 3 - last * 3) S.rect(2 + Math.round((s - every) / 2), Math.min(60 - v * 3, 60 - last * 3), 1, Math.abs(v - last) * 3 + 1, 'accent');
        last = v;
        if (fire === null && v >= 8) { fire = s; S.rect(x, 14, 1, 48, 'ok'); }
      }
      S.rect(2, 36, 90, 1, 'warn');
      S.rect(2, 61, 90, 1, 'line');
      S.text(fire === null ? 'NEVER SCALES OUT' : `SCALES OUT AT ${fire} S`, 2, 70, fire === null ? 'bad' : 'ok');
      S.text(`EVERY ${every} S`, 2, 80, 'muted');
      return {
        label: `${name} reported every ${every} seconds: ${fire === null ? 'never reaches the target' : `crosses the target at ${fire} seconds`}.`,
        readout: [k.p(`\`${name}\`, reported every ${every} s: ${fire === null ? 'it never reaches the target during the burst' : `it crosses the target at ${fire} s`} (illustrative). ${note}`)],
      };
    },

    zero(S, k) {
      const sched = k.ui.mode === 'schedule';
      const hours = Array.from({ length: 24 }, (_, i) => (i >= 9 && i < 18 ? (i === 9 ? 6 : 4) : sched ? 1 : i === 22 ? 1 : 0));
      S.text(sched ? 'SCHEDULED MINIMUM' : 'SCALE TO ZERO', 2, 2, 'muted');
      hours.forEach((n, i) => {
        S.rect(4 + i * 6, 62 - n * 8, 5, n * 8, n ? 'accent' : 'surface2');
        if (!n) S.rect(4 + i * 6, 61, 5, 1, 'border');
      });
      if (sched) { S.rect(52, 12, 1, 52, 'ok'); S.text('8 AM', 40, 66, 'ok'); }
      else { S.rect(136, 12, 1, 52, 'warn'); S.text('COLD', 120, 66, 'warn'); }
      S.rect(4, 63, 144, 1, 'line');
      S.text(sched ? 'MIN 6 BEFORE THE PEAK' : '0 INSTANCES AT NIGHT', 2, 80, 'text');
      const notes = sched
        ? ['A scheduled action raises the minimum capacity at 8 AM, before the morning rush, and lowers it again at 6 PM. Target tracking keeps working between those times.',
          'Use it when peaks are known in advance: scale-out triggered by a metric always lags behind the first requests.']
        : ['An endpoint that hosts inference components can scale in to zero instances: set the variant\'s `MinInstanceCount` to 0 and each component\'s minimum copies to 0.',
          'To scale out from zero you need a step scaling policy and a CloudWatch alarm on `NoCapacityInvocationFailures`. Provisioning takes several minutes, and requests fail until then.'];
      return { label: notes[0], readout: notes.map(n => k.p(n)) };
    },
  };

  const tools = {
    track: k => [k.slider('Target invocations per instance', 'target', 40, 140, 10), k.seg('Scale-in cooldown', 'cool', [[1, 'Short'], [4, 'Long']])],
    metric: k => [k.seg('Scaling metric', 'metric', [['inv', 'InvocationsPerInstance'], ['conc', 'ConcurrentRequestsPerModel'], ['gpu', 'GPUUtilization']])],
    zero: k => [k.seg('Mode', 'mode', [['schedule', 'Scheduled action'], ['zero', 'Scale to zero']])],
  };

  return App.xpWidget(stageEl, controlsEl, { defaults: { view: 'track', target: 70, cool: 4, metric: 'inv', mode: 'schedule' }, views, tools });
};
