/* Observability explainer, section 2: AgentCore Runtime latency and sessions, Gateway tool time, and resource usage. Numbers are illustrative. */
App.widgets['obs-agent'] = function (stageEl, controlsEl) {
  const OVERHEAD = 120, NEW = [3, 5, 4, 8, 6, 9, 7, 5, 4, 6, 8, 5], LIFE = 4;
  const TARGET = { fast: 150, slow: 2400 }, GATEWAY_FIRST = 40;
  const PER_SESSION = { cpu: 0.02, mem: 0.05 };

  const views = {
    runtime(S, k) {
      const total = OVERHEAD + k.ui.agentMs, max = OVERHEAD + 3000;
      S.text('ONE REQUEST', 2, 2, 'muted');
      const w = k.bar(S, 2, 12, 156, 8, OVERHEAD, max, 'warn');
      k.bar(S, 2 + w, 12, 156 - w, 8, k.ui.agentMs, max, 'accent');
      S.text(`LATENCY ${total} MS`, 2, 24, 'text');
      S.text('SESSIONS PER MINUTE', 2, 40, 'muted');
      const active = NEW.map((_, i) => NEW.slice(Math.max(0, i - LIFE + 1), i + 1).reduce((a, b) => a + b, 0));
      NEW.forEach((n, i) => S.rect(4 + i * 12, 86 - n * 3, 6, n * 3, 'd3'));
      active.forEach((a, i) => { S.rect(3 + i * 12, 86 - a, 8, 1, 'accent'); if (i) S.rect(3 + i * 12, Math.min(86 - a, 86 - active[i - 1]), 1, Math.abs(a - active[i - 1]) + 1, 'accent'); });
      S.rect(2, 87, 146, 1, 'line');
      S.rect(2, 92, 6, 5, 'd3'); S.text('NEW', 11, 91, 'muted');
      S.rect(40, 94, 8, 1, 'accent'); S.text('ACTIVE', 51, 91, 'muted');
      return {
        label: `Latency ${total} ms: ${OVERHEAD} ms of AgentCore Runtime overhead and ${k.ui.agentMs} ms in your agent. New sessions per minute against the active-session gauge.`,
        readout: [
          k.p(`\`Latency\` ${total} ms, \`OverheadLatency\` ${OVERHEAD} ms: ${Math.round((100 * k.ui.agentMs) / total)}% of the time is your agent's own work, so optimize the agent code, not the platform (illustrative).`),
          k.p('`SessionCount` counts new sessions once at creation. `ActiveSessionCount` is a gauge of the sessions running right now.'),
        ],
      };
    },

    gateway(S, k) {
      const target = TARGET[k.ui.target], duration = GATEWAY_FIRST + target + 60, max = GATEWAY_FIRST + TARGET.slow + 60;
      const row = (y, name, v, c) => { S.text(name, 2, y, 'text'); k.bar(S, 2, y + 9, 120, 6, v, max, c); S.text(`${v}`, 126, y + 8, 'muted'); };
      S.text('ONE TOOL CALL', 2, 2, 'muted');
      row(14, 'LATENCY', GATEWAY_FIRST, 'd3');
      row(38, 'TARGET TIME', target, k.ui.target === 'slow' ? 'bad' : 'accent');
      row(62, 'DURATION', duration, 'text');
      S.text('MS', 146, 2, 'muted');
      return {
        label: `Gateway tool call: Duration ${duration} ms, of which TargetExecutionTime ${target} ms.`,
        readout: [
          k.p(`\`Duration\` ${duration} ms end to end, \`TargetExecutionTime\` ${target} ms in the Lambda target (illustrative). ${k.ui.target === 'slow' ? 'The target causes the delay: fix or scale the Lambda function, not the gateway.' : 'The target is fast.'}`),
          k.p('`TargetType` counts requests per target type (MCP, Lambda, OpenAPI). `UserErrors` are 4xx responses, `SystemErrors` 5xx, `Throttles` 429.'),
        ],
      };
    },

    usage(S, k) {
      const cpu = k.ui.sessions * PER_SESSION.cpu, mem = k.ui.sessions * PER_SESSION.mem;
      S.text('PER DAY', 2, 2, 'muted');
      S.text('VCPU-HOURS', 2, 18, 'text'); k.bar(S, 2, 28, 120, 8, cpu, 200, 'accent'); S.text(cpu.toFixed(0), 126, 28, 'text');
      S.text('GB-HOURS', 2, 48, 'text'); k.bar(S, 2, 58, 120, 8, mem, 500, 'd3'); S.text(mem.toFixed(0), 126, 58, 'text');
      S.text(`${k.ui.sessions} SESSIONS`, 2, 82, 'muted');
      return {
        label: `${k.ui.sessions} sessions a day use about ${cpu.toFixed(0)} vCPU-hours and ${mem.toFixed(0)} GB-hours.`,
        readout: [
          k.p(`${k.ui.sessions} sessions a day: \`CPUUsed-vCPUHours\` about ${cpu.toFixed(0)}, \`MemoryUsed-GBHours\` about ${mem.toFixed(0)} (illustrative per-session usage).`),
          k.p('Usage logs (`USAGE_LOGS`) record usage per session, so you can attribute consumption to agents and sessions.'),
        ],
      };
    },
  };

  const tools = {
    runtime: k => [k.slider('Agent processing ms', 'agentMs', 200, 3000, 100)],
    gateway: k => [k.seg('Lambda target', 'target', [['fast', 'Fast'], ['slow', 'Slow']])],
    usage: k => [k.slider('Sessions per day', 'sessions', 500, 8000, 500)],
  };

  return App.xpWidget(stageEl, controlsEl, { defaults: { view: 'runtime', agentMs: 1400, target: 'fast', sessions: 2000 }, views, tools });
};
