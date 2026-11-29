/* Cost explainer widget: where a GenAI bill comes from, the levers that cut it, and embedding and vector costs. Prices are illustrative relative units. */
App.widgets['cost-lab'] = function (stageEl, controlsEl) {
  const PRICE = { large: { in: 3, out: 15 }, small: { in: 0.3, out: 1.5 } };
  const REQ = { system: 1500, history: 800, chunks: 1200, question: 30, output: 250 };
  const PARTS = [['SYSTEM', 'system', 'muted'], ['HISTORY', 'history', 'd4'], ['CHUNKS', 'chunks', 'd1'], ['QUESTION', 'question', 'accent'], ['OUTPUT', 'output', 'd2']];
  const WORKLOADS = {
    chat: ['Customer chat, must feel instant', 'PRIORITY', 'The Priority tier gives the fastest responses for a premium over Standard, with no reservation.'],
    daily: ['Everyday internal assistant', 'STANDARD', 'Standard is the default tier: requests without `service_tier` go here.'],
    wait: ['Evaluations and agent work that can wait', 'FLEX', 'The Flex tier trades longer processing for a price discount.'],
    bulk: ['Summarize 2 million files overnight', 'BATCH', 'Batch inference reads prompts from S3 and writes results back to S3 when the job ends. Nobody waits for each answer.'],
    steady: ['Steady high volume, all day, every day', 'PROVISIONED', 'Provisioned Throughput buys model units by the hour, cheaper with 1- or 6-month commitments. The Reserved tier reserves tokens-per-minute capacity through your account team.'],
  };
  const TEAMS = [['SUPPORT', 'd1', 5200], ['MARKETING', 'd2', 2100], ['SEARCH', 'd3', 3400]];

  /** Cost of one request in relative units: tokens x price per 1,000 tokens / 1,000. */
  const cost = (r, model, cache) => {
    const p = PRICE[model], parts = {};
    for (const [, key] of PARTS) parts[key] = (r[key] * (key === 'output' ? p.out : p.in)) / 1000;
    if (cache) parts.system *= 0.1;
    return parts;
  };
  const sum = o => Object.values(o).reduce((a, b) => a + b, 0);

  const views = {
    bill(S, k) {
      const parts = cost(REQ, k.ui.model, false), total = sum(parts), max = sum(cost(REQ, 'large', false));
      S.text('ONE REQUEST', 2, 2, 'muted');
      let x = 2;
      PARTS.forEach(([, key, c]) => { x += k.bar(S, x, 12, 156, 12, parts[key], max, c); });
      PARTS.forEach(([name, key, c], i) => {
        const y = 32 + i * 12;
        S.rect(2, y + 1, 6, 5, c);
        S.text(name, 12, y, 'text');
        S.text(String(REQ[key]), 74, y, 'muted');
        k.right(S, `${Math.round((100 * parts[key]) / total)}%`, y, 'text');
      });
      return {
        label: `One request on a ${k.ui.model} model costs ${total.toFixed(1)} units; output is ${Math.round((100 * parts.output) / total)}% of it.`,
        readout: [k.p(`Tokens per part are listed in the picture. Output tokens cost 5 times input tokens here, which is a common pattern; the prices are illustrative. Total ${total.toFixed(2)} units per request on the ${k.ui.model} model.`)],
      };
    },

    agent(S, k) {
      const steps = k.ui.steps, calls = [];
      for (let i = 0; i < steps; i++) calls.push(REQ.system + REQ.question + i * 600);
      const total = calls.reduce((a, b) => a + b, 0), max = 6 * (REQ.system + REQ.question) + 600 * 15;
      S.text('INPUT TOKENS PER MODEL CALL', 2, 2, 'muted');
      calls.forEach((t, i) => { const ht = Math.round((t / 4600) * 60); S.rect(4 + i * 25, 76 - ht, 18, ht, 'accent'); S.text(String(i + 1), 10 + i * 25, 80, 'muted'); });
      S.text(`TOTAL ${total}`, 2, 92, 'text');
      return {
        label: `An agent answer with ${steps} model calls sends ${total} input tokens in all.`,
        readout: [k.p(`${steps} model call${steps > 1 ? 's' : ''}: each call resends the instructions plus every earlier tool result, so input tokens grow with each step (${total} in total, ${Math.round((100 * total) / max)}% of a 6-step answer). Watch tokens per answer, not per call.`)],
      };
    },

    levers(S, k) {
      const req = { ...REQ, chunks: k.ui.fewer ? 400 : REQ.chunks };
      const base = sum(cost(REQ, 'large', false));
      const big = sum(cost(req, 'large', k.ui.cache)), small = sum(cost(req, 'small', k.ui.cache));
      const share = k.ui.route / 100, now = big * (1 - share) + small * share;
      S.text('COST PER REQUEST', 2, 2, 'muted');
      S.text('BEFORE', 2, 16, 'text'); k.bar(S, 2, 26, 156, 10, base, base, 'border');
      S.text('AFTER', 2, 44, 'text'); k.bar(S, 2, 54, 156, 10, now, base, 'ok');
      S.text(`-${Math.round(100 - (100 * now) / base)}%`, 2, 74, 'ok');
      return {
        label: `With the chosen levers a request costs ${Math.round((100 * now) / base)}% of before.`,
        readout: [
          k.p(`Saving: ${Math.round(100 - (100 * now) / base)}% (illustrative). Prompt caching ${k.ui.cache ? 'on' : 'off'}: cache reads are priced at a tenth of input here. ${k.ui.route}% of requests routed to the small model. ${k.ui.fewer ? 'Fewer, reranked chunks.' : ''}`),
          k.p('Caching needs a static prefix at the start of the prompt, longer than the model\'s minimum tokens per checkpoint. Intelligent prompt routing picks between models of one family per request.'),
        ],
      };
    },

    tiers(S, k) {
      const [name, pick, note] = WORKLOADS[k.ui.load], opts = ['PRIORITY', 'STANDARD', 'FLEX', 'BATCH', 'PROVISIONED'];
      S.text('BEST FIT', 2, 2, 'muted');
      opts.forEach((o, i) => k.labelBox(S, 2, 12 + i * 17, 90, o, o === pick ? 'accent' : 'border', o === pick ? 'surface2' : 'surface'));
      S.text('ON-DEMAND', 98, 30, 'muted'); S.text('TIERS', 98, 40, 'muted');
      return { label: `${name}: ${pick.toLowerCase()} fits best. ${note}`, readout: [k.p(`${name}: `, h('strong', null, pick.toLowerCase()), '. ', note)] };
    },

    vectors(S, k) {
      const n = k.ui.docs * 1e6 * 20, bytes = n * k.ui.dims * 4, gb = bytes / 1e9;
      const embedTokens = k.ui.docs * 1e6 * 20 * 300;
      S.text('VECTOR STORAGE', 2, 2, 'muted');
      k.bar(S, 2, 12, 156, 10, gb, 2 * 1e6 * 20 * 1024 * 4 / 1e9 * 1, 'd1');
      S.text(`${gb.toFixed(0)} GB`, 2, 26, 'text');
      S.text('EMBEDDING TOKENS AT SYNC', 2, 46, 'muted');
      k.bar(S, 2, 56, 156, 10, embedTokens, 2 * 1e6 * 20 * 300, 'd2');
      S.text(`${(embedTokens / 1e9).toFixed(1)} BILLION`, 2, 70, 'text');
      return {
        label: `${k.ui.docs} million documents, 20 chunks each, ${k.ui.dims} dimensions: about ${gb.toFixed(0)} GB of float32 vectors and ${(embedTokens / 1e9).toFixed(1)} billion embedding tokens.`,
        readout: [
          k.p(`${k.ui.docs} million documents x 20 chunks x ${k.ui.dims} dimensions x 4 bytes = about ${gb.toFixed(0)} GB of float32 vectors, before index overhead.`),
          k.p('Embedding is paid once per chunk at sync, and again for every chunk if you switch embedding models. Fewer dimensions shrink storage; S3 Vectors charges per use for rarely queried sets.'),
        ],
      };
    },

    tags(S, k) {
      const max = 6000;
      S.text('COST BY TAG', 2, 2, 'muted');
      TEAMS.forEach(([name, c, v], i) => {
        const y = 16 + i * 22, on = k.ui.team === name;
        S.text(name, 2, y, on ? 'text' : 'muted');
        k.bar(S, 2, y + 9, 120, 7, v, max, on ? c : 'border');
        S.text(String(v), 126, y + 8, 'muted');
      });
      return {
        label: `Model cost split by team through application inference profiles; ${k.ui.team.toLowerCase()} selected.`,
        readout: [k.p(`Each team calls the same model through its own application inference profile, tagged \`team=${k.ui.team.toLowerCase()}\`. Activate the tag as a cost allocation tag, and AWS cost tools group the bill by team (illustrative amounts).`)],
      };
    },
  };
  const h = App.h;

  const tools = {
    bill: k => [k.seg('Model', 'model', [['large', 'Large'], ['small', 'Small']])],
    agent: k => [k.slider('Model calls per answer', 'steps', 1, 6, 1)],
    levers: k => [k.seg('Prompt caching', 'cache', [[false, 'Off'], [true, 'On']]), k.seg('Chunks', 'fewer', [[false, '4 chunks'], [true, 'Rerank to 1']]), k.slider('Routed to small model %', 'route', 0, 80, 10)],
    tiers: k => [k.seg('Workload', 'load', Object.entries(WORKLOADS).map(([key, w]) => [key, w[0]]))],
    vectors: k => [k.slider('Documents, millions', 'docs', 0.5, 2, 0.5), k.seg('Dimensions', 'dims', [[256, '256'], [512, '512'], [1024, '1,024']])],
    tags: k => [k.seg('Team', 'team', TEAMS.map(([n]) => [n, n[0] + n.slice(1).toLowerCase()]))],
  };

  return App.xpWidget(stageEl, controlsEl, {
    defaults: { view: 'bill', model: 'large', steps: 1, cache: false, fewer: false, route: 0, load: 'chat', docs: 1, dims: 1024, team: 'SUPPORT' },
    views, tools,
  });
};
