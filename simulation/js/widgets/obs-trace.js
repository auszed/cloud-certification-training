/* Observability explainer, section 4: one request as a trace of spans, and the CloudWatch generative AI observability dashboards. Timings are illustrative. */
App.widgets['obs-trace'] = function (stageEl, controlsEl) {
  /** [label, start ms, end ms, failed] per span; the first span is the whole request. */
  const CASES = {
    normal: [['AGENT', 0, 2600], ['MEMORY', 50, 170], ['KB', 180, 420], ['MODEL', 430, 1700], ['TOOL', 1720, 1950], ['MODEL', 1960, 2550]],
    tool: [['AGENT', 0, 5450], ['MEMORY', 50, 170], ['KB', 180, 420], ['MODEL', 430, 1700], ['TOOL', 1720, 4800], ['MODEL', 4810, 5400]],
    throttle: [['AGENT', 0, 3200], ['MEMORY', 50, 170], ['KB', 180, 420], ['MODEL', 430, 470, true], ['MODEL', 1000, 2270], ['TOOL', 2290, 2520], ['MODEL', 2530, 3150]],
  };
  const NOTES = {
    normal: 'Most of the time is in the two model calls, as expected.',
    tool: 'The tool span takes over 3 seconds: the Gateway target is the bottleneck, not the model.',
    throttle: 'The first model call failed fast with a throttle and was retried after a backoff, adding about half a second.',
  };
  const TILES = {
    models: [['INVOCATIONS', 'accent', 3], ['TOKENS', 'd1', 11], ['LATENCY P99', 'd3', 19], ['THROTTLES', 'bad', 27]],
    agents: [['SESSIONS', 'accent', 5], ['MEMORY', 'd1', 13], ['TOOLS', 'd3', 21], ['ERRORS', 'bad', 29]],
  };

  const views = {
    trace(S, k) {
      const spans = CASES[k.ui.trace], end = Math.max(...spans.map(s => s[2])), x0 = 46, w = 112;
      const px = ms => x0 + Math.round((ms / Math.max(end, 5450)) * w);
      S.text('ONE REQUEST', 2, 2, 'muted');
      spans.forEach(([name, a, b, failed], i) => {
        const y = 12 + i * 12;
        S.text(name, 2 + (i ? 6 : 0), y, i ? 'text' : 'muted');
        const slow = k.ui.trace === 'tool' && name === 'TOOL';
        S.rect(px(a), y + 1, Math.max(2, px(b) - px(a)), 6, failed ? 'bad' : i === 0 ? 'border' : slow ? 'warn' : 'accent');
      });
      S.text(`${(end / 1000).toFixed(1)} S`, 2, 92, 'text');
      return {
        label: `Trace of one request, ${end} ms in ${spans.length - 1} spans. ${NOTES[k.ui.trace]}`,
        readout: [
          k.p(`${NOTES[k.ui.trace]} (illustrative timings)`),
          k.p('Spans need a one-time CloudWatch Transaction Search setup, and memory and agent spans must be enabled. Instrument your own code with the AWS Distro for OpenTelemetry (ADOT) to add custom spans, and view the traces in CloudWatch or AWS X-Ray.'),
        ],
      };
    },

    dashboard(S, k) {
      const tiles = TILES[k.ui.tab];
      S.text(k.ui.tab === 'models' ? 'MODEL INVOCATIONS' : 'AGENTCORE AGENTS', 2, 2, 'muted');
      tiles.forEach(([name, c, seed], i) => {
        const x = 2 + (i % 2) * 79, y = 12 + Math.floor(i / 2) * 44;
        S.box(x, y, 77, 42, 'surface', 'border');
        S.text(name, x + 4, y + 4, 'text');
        for (let j = 0; j < 17; j++) {
          const v = Math.round(6 + 16 * App.ragCorpus.hash(seed + j));
          S.rect(x + 4 + j * 4, y + 38 - v, 3, v, c);
        }
      });
      const text = k.ui.tab === 'models'
        ? ['The Model Invocations view shows invocation count, latency, token counts by model, requests grouped into 6 input-token ranges, throttles and errors, for any model you use in Amazon Bedrock.',
          'Turn on model invocation logging to see the invocation table, with the input and output of each request ID.']
        : ['The AgentCore view covers agents, memory, built-in tools, gateways and identity: invocations, token usage, latency (average, P90, P99), errors and throttles.',
          'Cost can be attributed by application, user role or user. Every graph can start a CloudWatch alarm.'];
      return { label: `CloudWatch generative AI observability, ${k.ui.tab === 'models' ? 'Model Invocations' : 'AgentCore'} view. ${text[0]}`, readout: text.map(t => k.p(t)) };
    },
  };

  const tools = {
    trace: k => [k.seg('Case', 'trace', [['normal', 'Normal'], ['tool', 'Slow tool'], ['throttle', 'Throttled model']])],
    dashboard: k => [k.seg('View', 'tab', [['models', 'Model Invocations'], ['agents', 'AgentCore']])],
  };

  return App.xpWidget(stageEl, controlsEl, { defaults: { view: 'trace', trace: 'normal', tab: 'models' }, views, tools });
};
