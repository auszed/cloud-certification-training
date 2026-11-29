/* Observability explainer, section 1: which layer publishes which metrics, and reading model latency with OTPS. */
App.obsLayers = {
  agent: { short: 'AGENT', name: 'AgentCore Runtime', ns: 'AWS/Bedrock-AgentCore',
    metrics: ['Invocations', 'Latency', 'OverheadLatency', 'SessionCount', 'ActiveSessionCount', 'SystemErrors', 'UserErrors', 'Throttles', 'CPUUsed-vCPUHours', 'MemoryUsed-GBHours'] },
  tools: { short: 'TOOLS', name: 'AgentCore Gateway', ns: 'AWS/Bedrock-AgentCore',
    metrics: ['Invocations', 'Latency', 'Duration', 'TargetExecutionTime', 'TargetType', 'SystemErrors', 'UserErrors', 'Throttles'] },
  kb: { short: 'KB', name: 'Bedrock Managed Knowledge Base', ns: 'AWS/Bedrock/KnowledgeBases',
    metrics: ['Invocations', 'ClientErrors', 'ServerErrors', 'Throttles', 'TotalIterationCount', 'RawDataSize'] },
  guard: { short: 'GUARD', name: 'Amazon Bedrock Guardrails', ns: 'AWS/Bedrock/Guardrails',
    metrics: ['Invocations', 'InvocationLatency', 'InvocationsIntervened', 'TextUnitCount', 'InvocationClientErrors', 'InvocationServerErrors', 'InvocationThrottles'] },
  model: { short: 'MODEL', name: 'Amazon Bedrock runtime', ns: 'AWS/Bedrock',
    metrics: ['Invocations', 'InvocationLatency', 'TimeToFirstToken', 'InputTokenCount', 'OutputTokenCount', 'InvocationThrottles', 'EstimatedTPMQuotaUsage', 'CacheReadInputTokenCount', 'OutputImageCount'] },
};

App.widgets['obs-model'] = function (stageEl, controlsEl) {
  const L = App.obsLayers, BASE = { ttft: 400, out: 300, otps: 60 };

  const views = {
    layers(S, k) {
      const keys = Object.keys(L), sel = L[k.ui.layer];
      S.text('YOUR APP', 2, 2, 'muted');
      keys.forEach((key, i) => {
        const y = 12 + i * 17, on = key === k.ui.layer;
        k.labelBox(S, 2, y, 46, L[key].short, on ? 'accent' : 'line', on ? 'surface2' : 'surface');
        if (i < keys.length - 1) S.rect(24, y + 13, 1, 4, 'line');
        for (let x = 50; x < 104; x += on ? 1 : 3) S.px(x, y + 6, on ? 'accent' : 'border');
      });
      S.box(106, 30, 52, 40, 'surface2', 'line');
      S.text('CLOUD', 117, 40, 'text');
      S.text('WATCH', 117, 50, 'text');
      return {
        label: `${sel.name} publishes ${sel.metrics.length} metrics to the ${sel.ns} namespace in CloudWatch.`,
        readout: [k.p(`${sel.name}: namespace \`${sel.ns}\`.`), k.p(sel.metrics.map(m => `\`${m}\``).join(', '))],
      };
    },

    otps(S, k) {
      const now = { ttft: BASE.ttft, out: k.ui.out, otps: k.ui.otps };
      const lat = r => Math.round(r.ttft + (r.out / r.otps) * 1000), max = Math.max(lat(BASE), lat(now));
      const row = (y, title, r) => {
        S.text(title, 2, y, 'muted');
        const w1 = k.bar(S, 2, y + 9, 156, 7, r.ttft, max, 'd3');
        k.bar(S, 2 + w1, y + 9, 156 - w1, 7, lat(r) - r.ttft, max, 'accent');
        S.text(`${(lat(r) / 1000).toFixed(1)} S`, 2, y + 19, 'text');
        k.right(S, `${Math.round(r.otps)} OTPS`, y + 19, r.otps < BASE.otps ? 'bad' : 'text');
      };
      row(2, 'LAST WEEK', BASE);
      row(36, 'NOW', now);
      S.rect(2, 90, 6, 5, 'd3'); S.text('FIRST TOKEN', 11, 89, 'muted');
      S.rect(90, 90, 6, 5, 'accent'); S.text('DECODE', 99, 89, 'muted');
      const longer = now.out > BASE.out, slower = now.otps < BASE.otps;
      const verdict = slower ? 'OTPS dropped: the model generates more slowly (a service-side throughput change). Alarm on OTPS.'
        : longer ? 'OTPS is steady: latency rose only because responses got longer (a workload change), so no alarm is needed.'
          : 'Same throughput and length as last week.';
      return {
        label: `InvocationLatency ${lat(now)} ms against ${lat(BASE)} ms last week. ${verdict}`,
        readout: [k.p(`\`InvocationLatency\` = \`TimeToFirstToken\` + \`OutputTokenCount\` / OTPS x 1000. Now: ${lat(now)} ms, last week ${lat(BASE)} ms (illustrative).`), k.p(verdict)],
      };
    },
  };

  const tools = {
    layers: k => [k.seg('Layer', 'layer', Object.entries(L).map(([key, l]) => [key, l.name.replace('Amazon ', '')]))],
    otps: k => [k.slider('Output tokens', 'out', 100, 1000, 50), k.slider('Output tokens per second', 'otps', 20, 120, 5)],
  };

  return App.xpWidget(stageEl, controlsEl, { defaults: { view: 'layers', layer: 'model', out: 300, otps: 60 }, views, tools });
};
