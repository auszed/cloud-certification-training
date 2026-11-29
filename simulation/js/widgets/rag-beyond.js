/* RAG explainer, section 4 widget: a structured-data knowledge base writes SQL for Redshift; GraphRAG follows entity links to more chunks. */
App.widgets['rag-beyond'] = function (stageEl, controlsEl) {
  const h = App.h, C = App.ragCorpus, T = C.returnsTable, G = C.graph, f = App.pixelFont;
  const DEFAULTS = { view: 'sql', q: 0, graph: false };
  const ui = { ...DEFAULTS };
  const readout = h('div', { class: 'xp-readout' }), tools = h('div', { class: 'xp-tools' });
  controlsEl.append(tools, readout);
  let S = null;

  const chunk = id => C.sectionChunks().find(c => c.id === id);
  const labelBox = (x, y, w, text, c = 'line', fill = 'surface2') => {
    S.box(x, y, w, 13, fill, c);
    S.text(text, x + Math.floor((w - f.width(text)) / 2), y + 3, 'text');
  };
  const dotted = (x0, y0, x1, y1, c) => {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let i = 0; i <= n; i += 2) S.px(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
  };

  const VIEWS = {
    /** Question, generated SQL, Redshift, rows as bars, answer. */
    sql() {
      const q = T.questions[ui.q], max = Math.max(...T.rows.map(r => r[1]));
      S.text('QUESTION', 2, 2, 'muted');
      labelBox(2, 12, 30, 'ASK', 'accent');
      S.arrow(32, 18, 40);
      labelBox(42, 12, 40, 'TO SQL');
      S.arrow(82, 18, 90);
      labelBox(92, 12, 66, 'REDSHIFT');
      S.text('ROWS: RETURNS LAST MONTH', 2, 34, 'muted');
      T.rows.forEach(([part, n], i) => {
        const y = 45 + i * 12, on = q.pick.includes(i);
        S.text(part.split(' ')[0].toUpperCase(), 2, y, on ? 'text' : 'muted');
        S.rect(54, y + 1, Math.round((n / max) * 84), 5, on ? 'accent' : 'border');
        S.text(String(n), 144, y, on ? 'text' : 'muted');
      });
      return {
        label: `"${q.text}" becomes SQL, Amazon Redshift runs it, and the rows give the answer: ${q.answer}`,
        readout: [
          h('p', null, `"${q.text}"`),
          h('pre', { class: 'xp-code' }, h('code', null, q.sql)),
          h('p', null, h('strong', null, q.answer)),
        ],
      };
    },

    /** Chunks on the left, entities on the right; GraphRAG walks the entity chain to a chunk vector search missed. */
    graph() {
      const ids = ['warranty:1', 'warranty:0', 'warranty:3'], names = ['RX-200', 'COVERAGE', 'CLAIMS'];
      const cy = i => 14 + i * 28, ey = i => 14 + i * 28;
      S.text('CHUNKS', 2, 2, 'muted');
      { const t = ui.graph ? 'GRAPHRAG' : 'VECTOR ONLY'; S.text(t, 158 - App.pixelFont.width(t), 2, ui.graph ? 'text' : 'muted'); }
      G.entities.forEach((e, i) => e.chunks.forEach(cid => dotted(62, cy(ids.indexOf(cid)) + 6, 104, ey(i) + 6, 'border')));
      G.entities.forEach((e, i) => {
        if (e.to) {
          const on = ui.graph;
          S.rect(124, ey(i) + 13, on ? 2 : 1, 15, on ? 'accent' : 'line');
          S.line(121, ey(i + 1) - 3, 124, ey(i + 1), on ? 'accent' : 'line');
          S.line(127, ey(i + 1) - 3, 124, ey(i + 1), on ? 'accent' : 'line');
        }
        labelBox(104, ey(i), 44, e.id, ui.graph ? 'accent' : 'line');
      });
      ids.forEach((id, i) => {
        const hit = G.vector.includes(id), added = ui.graph && id === G.expanded;
        labelBox(2, cy(i), 60, names[i], hit ? 'accent' : added ? 'ok' : 'border', hit || added ? 'surface2' : 'surface');
        if (added) S.text('+', 64, cy(i) + 3, 'ok');
      });
      const got = [...G.vector, ...(ui.graph ? [G.expanded] : [])].map(chunk);
      S.text(ui.graph ? 'CLAIM STEPS FOUND' : 'CLAIM STEPS MISSING', 2, 90, ui.graph ? 'ok' : 'bad');
      return {
        label: `"${G.question}" ${ui.graph ? 'GraphRAG follows RX-200 to frame to claim and adds the Claims chunk.' : 'Vector search finds Frame RX-200 and Coverage, but not the Claims chunk.'}`,
        readout: [
          h('p', null, `"${G.question}" `, ui.graph
            ? 'After the vector search, GraphRAG follows the links RX-200, frame, claim and adds the chunk that explains how to file a claim.'
            : 'The claim steps never mention RX-200, so vector search ranks them too low.'),
          App.chunkList(got.map(c => [c, null, c.id === G.expanded ? 'added by the graph' : 'vector search'])),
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
  const TOOLS = {
    sql: () => [seg('Question', 'q', T.questions.map((q, i) => [i, q.label]))],
    graph: () => [seg('Retrieval', 'graph', [[false, 'Vector only'], [true, 'GraphRAG']])],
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
