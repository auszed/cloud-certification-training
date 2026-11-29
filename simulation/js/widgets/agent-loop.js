/* Agents explainer: the agent loop, protocols and policies, memory across sessions, and versioned deployment. */
App.widgets['agent-loop'] = function (stageEl, controlsEl) {
  /** Calls per task: [label, kind]. */
  const TASKS = {
    chat: ['"What sizes do chains come in?"', [['MODEL', 'model']]],
    order: ['"Where is order 4411?"', [['MODEL', 'model'], ['GET ORDER', 'tool'], ['MODEL', 'model']]],
    refund: ['"Return my chain and refund me"', [['MODEL', 'model'], ['MEMORY', 'mem'], ['GET ORDER', 'tool'], ['MODEL', 'model'], ['POLICY KB', 'kb'], ['MODEL', 'model'], ['REFUND', 'tool'], ['MODEL', 'model']]],
  };
  const KIND = { model: 'accent', tool: 'd3', mem: 'd4', kb: 'd1' };
  const VERSIONS = {
    deploy: [3, 2, 'Updating the agent created version 3. DEFAULT follows the latest version automatically, so test traffic sees it; PROD is pinned to version 2, so customers do not.'],
    promote: [3, 3, 'Version 3 passed its tests, so PROD now points to version 3. No redeploy: only the endpoint pointer changed.'],
    rollback: [3, 2, 'Version 3 misbehaves in production. Point PROD back to version 2: the rollback is instant because versions are immutable.'],
  };

  const views = {
    loop(S, k) {
      const [q, calls] = TASKS[k.ui.task];
      S.text('CALLS FOR ONE ANSWER', 2, 2, 'muted');
      calls.forEach(([name, kind], i) => {
        const col = i % 2, row = Math.floor(i / 2), x = 2 + col * 80, y = 12 + row * 18;
        k.labelBox(S, x, y, 72, name, KIND[kind]);
        if (i) { const px = 2 + ((i - 1) % 2) * 80, py = 12 + Math.floor((i - 1) / 2) * 18; S.rect(col ? px + 72 : x + 36, col ? y + 6 : py + 13, col ? 8 : 1, col ? 1 : 5, 'line'); }
      });
      const models = calls.filter(c => c[1] === 'model').length;
      S.text(`${models} MODEL CALLS`, 2, 90, 'text');
      return {
        label: `${q}: ${calls.length} steps, ${models} model calls.`,
        readout: [
          k.p(`${q} takes ${calls.length} step${calls.length > 1 ? 's' : ''} and ${models} model call${models > 1 ? 's' : ''}. ${calls.length === 1 ? 'No tool is needed: an agent adds nothing here, so call the model directly.' : 'The model decides each next step from the results so far: that loop is what makes it an agent.'}`),
          k.p('Each model call resends the instructions and every earlier result, so long loops cost more and take longer.'),
        ],
      };
    },

    protocols(S, k) {
      const p = k.ui.proto;
      if (p === 'mcp') {
        k.labelBox(S, 2, 40, 40, 'AGENT', 'accent');
        k.labelBox(S, 60, 40, 44, 'GATEWAY');
        ['LAMBDA', 'OPENAPI', 'MCP SRV'].forEach((t, i) => { k.labelBox(S, 116, 18 + i * 22, 42, t, 'd3'); S.rect(104, 46, 6, 1, 'line'); S.rect(110, 24 + i * 22, 1, 1, 'line'); });
        S.rect(110, 24, 1, 45, 'line'); [24, 46, 68].forEach(y => S.rect(110, y, 6, 1, 'line'));
        S.rect(42, 46, 18, 1, 'accent');
        S.text('MCP', 44, 34, 'accent');
      } else if (p === 'a2a') {
        k.labelBox(S, 2, 40, 56, 'SUPPORT', 'accent');
        k.labelBox(S, 100, 20, 58, 'RETURNS', 'accent');
        k.labelBox(S, 100, 60, 58, 'BILLING', 'accent');
        S.rect(58, 46, 30, 1, 'accent'); S.rect(88, 26, 1, 41, 'accent'); S.rect(88, 26, 12, 1, 'accent'); S.rect(88, 66, 12, 1, 'accent');
        S.text('A2A', 64, 36, 'accent');
      } else {
        k.labelBox(S, 2, 40, 40, 'APP');
        k.labelBox(S, 60, 40, 44, 'GATEWAY');
        k.labelBox(S, 118, 40, 40, 'REFUND', 'd3');
        S.rect(42, 46, 18, 1, 'line'); S.rect(104, 46, 14, 1, k.ui.amount > 100 ? 'bad' : 'ok');
        S.text('POLICY', 64, 58, k.ui.amount > 100 ? 'bad' : 'ok');
        S.text(`AMOUNT ${k.ui.amount}`, 2, 76, 'text');
        S.text(k.ui.amount > 100 ? 'DENIED' : 'ALLOWED', 2, 86, k.ui.amount > 100 ? 'bad' : 'ok');
      }
      const notes = {
        mcp: ['Model Context Protocol (MCP) connects agents to tools. AgentCore Gateway turns Lambda functions, OpenAPI and Smithy APIs into MCP tools behind one endpoint, and can front existing MCP servers. Agents built with any framework discover and call the same tools.',
          'Gateway handles inbound authentication (which agents may call) and outbound authentication (the credentials each tool needs, kept by AgentCore Identity).'],
        a2a: ['Agent-to-Agent (A2A) connects agents to other agents. The support agent hands returns and billing to specialist agents, each deployed and versioned on its own.',
          'AgentCore Runtime serves agents over HTTP, MCP or A2A, so the same platform hosts a single agent, a tool server or a team of agents.'],
        policy: [`The agent asks to refund ${k.ui.amount}. A Cedar policy in AgentCore Policy, attached to the gateway, forbids refunds above 100 without a human. The check runs outside the agent's code, before the tool executes, so a prompt injection cannot talk past it.`,
          'Guardrails filter what the model says; Policy decides what the agent is allowed to do.'],
      }[p];
      return { label: notes[0], readout: notes.map(n => k.p(n)) };
    },

    memory(S, k) {
      const second = k.ui.session === 2;
      S.text(`SESSION ${k.ui.session}`, 2, 2, 'muted');
      S.box(2, 12, 74, 62, 'surface2', 'line'); S.text('SHORT-TERM', 6, 15, 'text');
      const events = second ? ['HI AGAIN'] : ['HI', 'CHAIN SIZE?', 'I RIDE 11S', 'THANKS'];
      events.forEach((e, i) => S.text(e, 6, 27 + i * 10, 'muted'));
      S.box(84, 12, 74, 62, 'surface2', second ? 'accent' : 'line'); S.text('LONG-TERM', 88, 15, 'text');
      if (k.ui.session === 1) S.text('EXTRACTING', 88, 32, 'warn');
      else { S.text('PREFERS 11S', 88, 27, 'accent'); S.text('ORDER 4411', 88, 37, 'accent'); S.text('LAST: SIZES', 88, 47, 'accent'); }
      S.rect(76, 40, 8, 1, 'accent');
      const notes = second
        ? ['A week later the customer is back in a new session. Short-term memory starts empty, but long-term memory recalls that they ride 11-speed and asked about sizes. The agent retrieves only these few records into the prompt, not the whole old transcript.',
          'Built-in strategies decide what to keep: semantic (facts), user preference, summary and episodic. A memory store can be shared by several agents.']
        : ['Each turn is stored as an event in short-term memory (`CreateEvent`), which keeps context within the session. In the background, long-term memory extracts insights from those events and consolidates them with what it already knows.',
          'The session itself runs in its own microVM on AgentCore Runtime, isolated from other users, for up to 8 hours.'];
      return { label: notes[0], readout: notes.map(n => k.p(n)) };
    },

    versions(S, k) {
      const [latest, prod, note] = VERSIONS[k.ui.act];
      [1, 2, 3].forEach(v => k.labelBox(S, 2 + (v - 1) * 54, 12, 48, `V${v}`, v <= latest ? 'accent' : 'border', v <= latest ? 'surface2' : 'surface'));
      k.labelBox(S, 110, 52, 48, 'DEFAULT');
      k.labelBox(S, 2 + (prod - 1) * 54, 52, 48, 'PROD', k.ui.act === 'rollback' ? 'warn' : 'ok');
      S.rect(134, 25, 1, 27, 'line');
      if (prod !== 3) S.rect(2 + (prod - 1) * 54 + 24, 25, 1, 27, k.ui.act === 'rollback' ? 'warn' : 'ok');
      S.text('ENDPOINTS', 2, 80, 'muted');
      return { label: note, readout: [k.p(note)] };
    },
  };

  const tools = {
    loop: k => [k.seg('Question', 'task', [['chat', 'Sizes'], ['order', 'Order status'], ['refund', 'Return and refund']])],
    protocols: k => [k.seg('Connection', 'proto', [['mcp', 'Agent to tools (MCP)'], ['a2a', 'Agent to agent (A2A)'], ['policy', 'Policy check']]),
      k.ui.proto === 'policy' && k.slider('Refund amount', 'amount', 20, 300, 20)].filter(Boolean),
    memory: k => [k.seg('Session', 'session', [[1, 'First visit'], [2, 'A week later']])],
    versions: k => [k.seg('Action', 'act', [['deploy', 'Deploy v3'], ['promote', 'Promote PROD'], ['rollback', 'Roll back']])],
  };

  return App.xpWidget(stageEl, controlsEl, { defaults: { view: 'loop', task: 'order', proto: 'mcp', amount: 60, session: 1, act: 'deploy' }, views, tools });
};
