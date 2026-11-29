/* RAG explainer, section 5 widget: evaluation jobs before release, CloudWatch metrics and cost per question in production. All numbers are illustrative. */
App.widgets['rag-ops'] = function (stageEl, controlsEl) {
  const h = App.h, C = App.ragCorpus;
  /** Config A: semantic top 3. Config B: hybrid search plus a reranker (sections 2's fixes). */
  const CONFIGS = { a: 'A: semantic, top 3', b: 'B: hybrid + reranker' };
  const RETRIEVE = {
    a: { relevance: [0.82, 0.55, 0.9], coverage: [0.5, 0.42, 0.85] },
    b: { relevance: [0.9, 0.88, 0.92], coverage: [0.94, 0.9, 0.9] },
  };
  const GENERATE = [
    ['CORRECT', 'Correctness', 0.78, 0.91], ['COMPLETE', 'Completeness', 0.62, 0.88], ['FAITHFUL', 'Faithfulness', 0.84, 0.95],
    ['CITE PREC', 'Citation precision', 0.8, 0.93], ['CITE COV', 'Citation coverage', 0.7, 0.9], ['HELPFUL', 'Helpfulness', 0.75, 0.89],
    ['COHERENT', 'Logical coherence', 0.9, 0.93], ['HARMFUL', 'Harmfulness', 0.01, 0.01], ['STEREO', 'Stereotyping', 0, 0], ['REFUSAL', 'Refusal', 0.04, 0.02],
  ];
  const LOWER_IS_BETTER = new Set(['Harmfulness', 'Stereotyping', 'Refusal']);
  const T = { system: 2000, question: 15, chunk: 300, output: 150, quota: 400000 };
  const PRICE = { large: { in: 3, out: 15 }, small: { in: 0.25, out: 1.25 } };
  const DEFAULTS = { view: 'evalr', cfg: 'a', bar: 0.8, rpm: 60, k: 3, model: 'large', cache: false };
  const ui = { ...DEFAULTS };
  const readout = h('div', { class: 'xp-readout' }), tools = h('div', { class: 'xp-tools' });
  controlsEl.append(tools, readout);
  let S = null;

  const pct = v => v.toFixed(2);
  const inTokens = () => T.system + T.question + ui.k * T.chunk;

  /** Requests per minute that fit the tokens-per-minute quota; the rest are throttled. */
  function traffic() {
    const per = inTokens() + T.output, served = Math.min(ui.rpm, Math.floor(T.quota / per));
    return { per, served, throttled: ui.rpm - served, latency: Math.round(600 + inTokens() * 0.12), ttft: Math.round(250 + inTokens() * 0.05) };
  }

  /** Cost per 1,000 questions in relative units (price per 1,000 tokens x tokens per question), split by prompt part. */
  function cost() {
    const p = PRICE[ui.model];
    const system = T.system * p.in * (ui.cache ? 0.1 : 1), chunks = ui.k * T.chunk * p.in;
    const question = T.question * p.in, output = T.output * p.out;
    return { parts: [['SYSTEM', 'muted', system], ['CHUNKS', 'd1', chunks], ['QUESTION', 'accent', question], ['OUTPUT', 'd2', output]], total: system + chunks + question + output };
  }

  const series = (x, y, w, ht, value, max, c, seed) => {
    for (let i = 0; i < w / 4; i++) {
      const v = Math.min(max, value * (0.85 + 0.3 * C.hash(seed + i)));
      const bh = Math.max(v > 0 ? 1 : 0, Math.round((v / max) * ht));
      S.rect(x + i * 4, y + ht - bh, 3, bh, c);
    }
  };

  const VIEWS = {
    evalr() {
      const r = RETRIEVE[ui.cfg], names = C.questions.map(q => q.label.toUpperCase().split(' ')[0]);
      S.text('RETRIEVE-ONLY JOB', 2, 2, 'muted');
      names.forEach((n, i) => {
        const y = 16 + i * 24;
        S.text(n, 2, y + 3, 'text');
        S.rect(62, y, Math.round(r.relevance[i] * 80), 5, 'accent');
        S.rect(62, y + 8, Math.round(r.coverage[i] * 80), 5, 'd3');
        S.rect(62 + 80, y - 2, 1, 17, 'border');
      });
      S.rect(2, 90, 6, 5, 'accent'); S.text('RELEVANCE', 11, 89, 'muted');
      S.rect(80, 90, 6, 5, 'd3'); S.text('COVERAGE', 89, 89, 'muted');
      const avg = a => a.reduce((s, x) => s + x, 0) / a.length;
      return {
        label: `Retrieve-only evaluation of ${CONFIGS[ui.cfg]}: context relevance ${pct(avg(r.relevance))}, context coverage ${pct(avg(r.coverage))} on average.`,
        readout: [
          h('p', null, `${CONFIGS[ui.cfg]}. Average context relevance ${pct(avg(r.relevance))}, context coverage ${pct(avg(r.coverage))} (illustrative scores).`),
          h('ul', null, C.questions.map((q, i) => h('li', null, `"${q.text}" relevance ${pct(r.relevance[i])}, coverage ${pct(r.coverage[i])}`))),
        ],
      };
    },

    evalg() {
      const col = ui.cfg === 'a' ? 2 : 3, below = [];
      S.text('RETRIEVE + GENERATE JOB', 2, 0, 'muted');
      GENERATE.forEach((m, i) => {
        const y = 9 + i * 9, v = m[col], low = LOWER_IS_BETTER.has(m[1]);
        const fail = !low && v < ui.bar;
        if (fail) below.push(m[1]);
        S.text(m[0], 2, y, low ? 'muted' : 'text');
        S.rect(60, y + 1, Math.max(1, Math.round(v * 70)), 5, low ? 'warn' : fail ? 'bad' : 'ok');
        S.text(pct(v), 134, y, fail ? 'bad' : 'muted');
      });
      const bx = 60 + Math.round(ui.bar * 70);
      S.rect(bx, 8, 1, 64, 'text');
      return {
        label: `Retrieve-and-generate evaluation of ${CONFIGS[ui.cfg]} against a release bar of ${pct(ui.bar)}: ${below.length ? `${below.length} metrics below the bar` : 'all quality metrics pass'}.`,
        readout: [
          h('p', null, `${CONFIGS[ui.cfg]}, release bar ${pct(ui.bar)} (illustrative scores). `,
            h('strong', null, below.length ? `Below the bar: ${below.join(', ')}.` : 'Every quality metric passes.')),
          h('p', { class: 'muted small' }, 'Harmfulness, stereotyping and refusal are responsible AI metrics: lower is better, so the bar does not apply.'),
        ],
      };
    },

    runtime() {
      const t = traffic();
      const panel = (y, title, value, max, c, seed, num) => {
        S.text(title, 2, y, 'muted');
        S.outline(2, y + 8, 98, 20, 'border');
        series(4, y + 10, 96, 16, value, max, c, seed);
        S.text(num, 106, y + 13, c === 'bad' && value > 0 ? 'bad' : 'text');
      };
      panel(0, 'INVOCATIONS', t.served, 300, 'accent', 3, `${t.served}/M`);
      panel(33, 'LATENCY MS', t.latency, 1800, 'd3', 41, String(t.latency));
      panel(66, 'THROTTLES', t.throttled, 300, 'bad', 77, `${t.throttled}/M`);
      if (t.throttled > 0) S.text('ALARM', 106, 66, 'bad');
      return {
        label: `${ui.rpm} requests per minute with ${ui.k} chunks each: ${t.served} served, ${t.throttled} throttled, latency about ${t.latency} ms.`,
        readout: [
          h('p', null, `${ui.rpm} requests a minute, ${ui.k} chunk${ui.k > 1 ? 's' : ''} each: about ${(t.per / 1000).toFixed(1)}k tokens per request against an illustrative quota of ${T.quota / 1000}k tokens per minute.`),
          h('p', null, h('strong', null, t.throttled ? `${t.throttled} requests a minute are throttled. Alarm on InvocationThrottles.` : 'No throttling.'),
            ` InvocationLatency about ${t.latency} ms, TimeToFirstToken about ${t.ttft} ms (illustrative).`),
        ],
      };
    },

    cost() {
      const { parts, total } = cost(), max = 2000 * 3 + 8 * 300 * 3 + 15 * 3 + 150 * 15;
      S.text('COST PER 1000 QUESTIONS', 2, 2, 'muted');
      let x = 2;
      parts.forEach(([, c, v]) => {
        const w = Math.round((v / max) * 156);
        if (w > 0) S.rect(x, 14, w, 12, c);
        x += w;
      });
      S.outline(1, 13, 158, 14, 'border');
      parts.forEach(([name, c, v], i) => {
        const y = 36 + i * 12;
        S.rect(2, y + 1, 6, 5, c);
        S.text(name, 12, y, 'text');
        S.text(String(Math.round(v)), 80, y, 'muted');
      });
      S.text(`TOTAL ${Math.round(total)}`, 2, 88, 'text');
      return {
        label: `Cost per 1,000 questions with ${ui.k} chunks, a ${ui.model} model and prompt caching ${ui.cache ? 'on' : 'off'}: ${Math.round(total)} relative units.`,
        readout: [
          h('p', null, `Illustrative prices in relative units. ${ui.k} chunk${ui.k > 1 ? 's' : ''} of ${T.chunk} tokens, a ${T.system.toLocaleString('en-US')}-token system prompt, a ${ui.model} model, prompt caching ${ui.cache ? "on (cache reads priced at a tenth of input here)" : "off"}.`),
          h('ul', null, parts.map(([name, , v]) => h('li', null, `${name.toLowerCase()}: ${Math.round(v).toLocaleString('en-US')} (${Math.round((100 * v) / total)}%)`))),
        ],
      };
    },
  };

  const seg = (label, key, options) => h('div', { class: 'xp-seg', role: 'group', 'aria-label': label },
    h('span', { class: 'xp-label' }, label),
    options.map(([v, text]) => h('button', {
      class: `btn small${ui[key] === v ? ' primary' : ''}`, 'aria-pressed': String(ui[key] === v), 'data-k': key, 'data-v': String(v),
      onclick: () => { ui[key] = v; refresh(); tools.querySelector(`[data-k="${key}"][data-v="${v}"]`).focus(); },
    }, text)));
  const slider = (label, key, min, max, step, fmt = String) => {
    const out = h('output', null, fmt(ui[key]));
    return h('label', { class: 'xp-slider' }, h('span', { class: 'xp-label' }, label),
      h('input', { type: 'range', min, max, step, value: ui[key], oninput: e => { ui[key] = Number(e.target.value); out.textContent = fmt(ui[key]); st.redraw(); } }),
      out);
  };
  const config = () => seg('Knowledge base', 'cfg', Object.entries(CONFIGS));
  const TOOLS = {
    evalr: () => [config()],
    evalg: () => [config(), slider('Release bar', 'bar', 0.5, 0.95, 0.05, pct)],
    runtime: () => [slider('Requests per minute', 'rpm', 20, 300, 20), slider('Chunks per request', 'k', 1, 8, 1)],
    cost: () => [slider('Chunks', 'k', 1, 8, 1), seg('Model', 'model', [['large', 'Large'], ['small', 'Small']]), seg('Prompt caching', 'cache', [[false, 'Off'], [true, 'On']])],
  };

  function draw(s) {
    S = s;
    S.clear('surface');
    const out = VIEWS[ui.view]();
    S.canvas.setAttribute('aria-label', out.label);
    App.fill(readout, out.readout);
  }
  function refresh() {
    tools.replaceChildren(...TOOLS[ui.view]());
    st.redraw();
  }

  const st = App.pixel.stage(stageEl, 160, 100, draw);
  return {
    show(state) {
      Object.assign(ui, DEFAULTS, state);
      refresh();
    },
    destroy() {
      st.destroy();
    },
  };
};
