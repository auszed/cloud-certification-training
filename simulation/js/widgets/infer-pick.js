/* Inference options explainer: fit a request to real-time, serverless, async or batch, fit the traffic, and host many models. Costs are illustrative. */
App.widgets['infer-pick'] = function (stageEl, controlsEl) {
  const MB = [0.1, 1, 4, 25, 100, 500, 1000], SEC = [1, 10, 60, 480, 1200, 3600, 7200];
  const OPTIONS = [
    ['REAL-TIME', 'Real-time endpoint', 25, 60, ['sync', 'queue']],
    ['SERVERLESS', 'Serverless Inference', 4, 60, ['sync', 'queue']],
    ['ASYNC', 'Asynchronous Inference', 1000, 3600, ['queue']],
    ['BATCH', 'Batch Transform', Infinity, Infinity, ['dataset']],
  ];
  const CALLERS = { sync: 'The caller waits for the answer', queue: 'The caller can collect the result later', dataset: 'A whole dataset, scored on a schedule' };
  const PATTERNS = {
    steady: Array.from({ length: 24 }, (_, i) => 70 + ((i * 7) % 5) * 4),
    office: Array.from({ length: 24 }, (_, i) => (i >= 8 && i < 18 ? 80 + ((i * 5) % 4) * 5 : 4)),
    rare: Array.from({ length: 24 }, (_, i) => ([3, 11, 19].includes(i) ? 30 : 0)),
  };
  const CASES = {
    many: ['800 per-customer models, one framework, little traffic each', 'MULTI-MODEL'],
    mixed: ['A preprocessor and a model in different containers', 'MULTI-CONTAINER'],
    hot: ['One model with heavy, steady traffic', 'DEDICATED'],
  };
  const log = (v, max) => Math.log10(v * 10) / Math.log10(max * 10);
  const fmtMB = i => (MB[i] < 1 ? `${MB[i]} MB` : MB[i] >= 1000 ? '1 GB' : `${MB[i]} MB`);
  const fmtSec = i => (SEC[i] < 60 ? `${SEC[i]} s` : SEC[i] < 3600 ? `${SEC[i] / 60} min` : `${SEC[i] / 3600} h`);

  const views = {
    limits(S, k) {
      const mb = MB[k.ui.mb], sec = SEC[k.ui.sec], fits = [];
      S.text(`${fmtMB(k.ui.mb).toUpperCase()}  ${fmtSec(k.ui.sec).toUpperCase()}`, 2, 2, 'muted');
      OPTIONS.forEach(([short, name, maxMb, maxSec, callers], i) => {
        const y = 14 + i * 21, ok = callers.includes(k.ui.caller) && mb <= maxMb && sec <= maxSec;
        if (ok) fits.push(name);
        k.labelBox(S, 2, y, 64, short, ok ? 'ok' : 'border', ok ? 'surface2' : 'surface');
        if (maxMb !== Infinity) {
          k.bar(S, 72, y + 1, 60, 4, log(maxMb, 1000), 1, 'border');
          k.bar(S, 72, y + 8, 60, 4, log(maxSec, 7200), 1, 'border');
          S.rect(72 + Math.round(log(mb, 1000) * 59), y, 1, 6, 'accent');
          S.rect(72 + Math.round(log(sec, 7200) * 59), y + 7, 1, 6, 'accent');
        }
        k.right(S, ok ? 'FITS' : 'NO', y + 3, ok ? 'ok' : 'muted');
      });
      S.text('SIZE', 72, 92, 'muted'); S.text('TIME', 104, 92, 'muted');
      const best = fits[0] || 'None of the four';
      return {
        label: `${CALLERS[k.ui.caller]}, ${fmtMB(k.ui.mb)} payload, ${fmtSec(k.ui.sec)} processing: ${fits.length ? fits.join(' or ') : 'no option'} fits.`,
        readout: [
          k.p(`${CALLERS[k.ui.caller]}; payload ${fmtMB(k.ui.mb)}, processing ${fmtSec(k.ui.sec)}. Fits: `, App.h('strong', null, fits.length ? fits.join(', ') : 'none'), '.'),
          k.p(best === 'None of the four' ? 'Split the work into smaller requests, or move it to a dataset job.' : 'Limits: real-time 25 MB and 60 s (8 min with response streaming), serverless 4 MB and 60 s, async 1 GB and 1 hour. The bars show each limit, the line your request.'),
        ],
      };
    },

    traffic(S, k) {
      const hours = PATTERNS[k.ui.pattern], peak = Math.max(...hours), total = hours.reduce((a, b) => a + b, 0);
      const instances = Math.max(1, Math.ceil(peak / 50)), realtime = instances * 24 * 10, serverless = Math.round(total * 1.6);
      S.text('REQUESTS PER HOUR', 2, 2, 'muted');
      hours.forEach((v, i) => { const ht = Math.round((v / 100) * 34); S.rect(2 + i * 6, 46 - ht, 5, ht, 'd1'); });
      S.rect(2, 47, 144, 1, 'line');
      S.text('ALWAYS ON', 2, 56, 'text'); k.bar(S, 2, 65, 110, 6, realtime, 1000, 'warn'); S.text(String(realtime), 118, 64, 'muted');
      S.text('PAY PER USE', 2, 76, 'text'); k.bar(S, 2, 85, 110, 6, serverless, 1000, 'ok'); S.text(String(serverless), 118, 84, 'muted');
      const cheaper = serverless < realtime ? 'Serverless Inference' : 'a real-time endpoint';
      const note = {
        steady: 'Steady traffic keeps the instances busy, so an always-on real-time endpoint costs less and never has cold starts. A SageMaker AI Savings Plan lowers the hourly price further.',
        office: 'Traffic stops at night. A real-time endpoint pays for idle hours; Serverless Inference scales to zero and back, with an occasional cold start. Provisioned Concurrency keeps capacity warm before known peaks.',
        rare: 'A few bursts a day: Serverless Inference costs a fraction, if the client accepts a cold start. Asynchronous Inference can also scale to zero when callers do not wait.',
      }[k.ui.pattern];
      return {
        label: `Daily traffic pattern ${k.ui.pattern}: always on costs ${realtime} units, pay per use ${serverless}; ${cheaper} is cheaper.`,
        readout: [k.p(`Always-on instances sized for the peak: ${realtime} units a day. Pay per use: ${serverless} (illustrative).`), k.p(note)],
      };
    },

    multi(S, k) {
      const [name, pick] = CASES[k.ui.case];
      S.box(2, 12, 92, 70, 'surface2', 'line');
      S.text('ENDPOINT', 6, 15, 'muted');
      if (k.ui.case === 'many') {
        S.box(118, 12, 40, 70, 'surface', 'line'); S.text('S3', 132, 15, 'muted');
        for (let i = 0; i < 40; i++) S.rect(122 + (i % 8) * 4, 26 + Math.floor(i / 8) * 6, 3, 4, 'd2');
        for (let i = 0; i < 6; i++) S.rect(10 + i * 14, 34, 10, 10, i < 4 ? 'accent' : 'border');
        S.rect(94, 50, 24, 1, 'accent');
        S.text('LOADED', 10, 52, 'text'); S.text('ON FIRST CALL', 10, 62, 'muted');
      } else if (k.ui.case === 'mixed') {
        ['PREP', 'MODEL', 'POST'].forEach((t, i) => { k.labelBox(S, 8, 28 + i * 17, 80, t, i === 1 ? 'accent' : 'line'); });
        S.text('UP TO 15', 98, 36, 'text'); S.text('CONTAINERS', 98, 46, 'muted');
      } else {
        for (let i = 0; i < 4; i++) S.box(8 + i * 21, 30, 17, 30, 'surface', 'accent');
        S.text('ONE MODEL', 8, 66, 'text');
        S.text('AUTO', 98, 36, 'muted'); S.text('SCALING', 98, 46, 'muted');
      }
      S.text(pick, 2, 90, 'accent');
      const notes = {
        many: 'A multi-model endpoint shares one container and fleet across many same-framework models. Each model loads from S3 on its first call and stays cached, so rarely used models can start cold. It is the cheapest way to host hundreds or thousands of small models.',
        mixed: 'A multi-container endpoint hosts up to 15 different containers on one endpoint. Call one directly, or chain them as a serial inference pipeline: preprocess, predict, postprocess.',
        hot: 'One busy model earns its own real-time endpoint with auto scaling, so its latency never depends on other models being loaded.',
      };
      return { label: `${name}: ${pick.toLowerCase()} endpoint. ${notes[k.ui.case]}`, readout: [k.p(`${name}: `, App.h('strong', null, pick.toLowerCase()), '.'), k.p(notes[k.ui.case])] };
    },
  };

  const tools = {
    limits: k => [
      k.seg('Caller', 'caller', [['sync', 'Waits'], ['queue', 'Collects later'], ['dataset', 'Whole dataset']]),
      k.slider('Payload size', 'mb', 0, MB.length - 1, 1, fmtMB),
      k.slider('Processing time', 'sec', 0, SEC.length - 1, 1, fmtSec),
    ],
    traffic: k => [k.seg('Traffic', 'pattern', [['steady', 'Steady'], ['office', 'Office hours'], ['rare', 'Rare bursts']])],
    multi: k => [k.seg('Models', 'case', Object.entries(CASES).map(([key, c]) => [key, c[1][0] + c[1].slice(1).toLowerCase()]))],
  };

  return App.xpWidget(stageEl, controlsEl, { defaults: { view: 'limits', caller: 'sync', mb: 1, sec: 0, pattern: 'steady', case: 'many' }, views, tools });
};
