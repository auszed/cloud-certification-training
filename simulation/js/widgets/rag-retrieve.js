/* RAG explainer, section 2 widget: a question finds its nearest chunks on the meaning map; hybrid search and reranking change the order. */
App.widgets['rag-retrieve'] = function (stageEl, controlsEl) {
  const h = App.h, C = App.ragCorpus, f = App.pixelFont;
  const CANDIDATES = 6, ROW = 13;
  const DEFAULTS = { view: 'map', q: 0, k: 3, hybrid: false, rerank: false, pos: null, filter: null, split: false };
  const ui = { ...DEFAULTS };
  const readout = h('div', { class: 'xp-readout' }), tools = h('div', { class: 'xp-tools' });
  controlsEl.append(tools, readout);
  let S = null, moved = 1, stopAnim = () => {};

  const question = () => C.questions[ui.q];
  const custom = () => ui.pos !== null;
  const qpos = () => ui.pos || question().pos;
  const clamp = v => Math.min(1, Math.max(0, v));
  const toArt = ([u, v]) => [Math.round(4 + u * 152), Math.round(13 + v * 82)];
  const fromArt = ({ x, y }) => [clamp((x - 4) / 152), clamp((y - 13) / 82)];
  const mapView = () => ['map', 'hybrid', 'filter'].includes(ui.view);
  const passes = c => !ui.filter || c.doc.id === ui.filter;

  /** Ranked chunks that pass the metadata filter; with reranking, the top candidates reordered by relevance. */
  function results() {
    const q = custom() ? { terms: [], rerank: {} } : question();
    const ranked = C.rank(qpos(), q, ui.hybrid).filter(r => passes(r.c));
    const pool = ranked.slice(0, CANDIDATES);
    const top = ui.rerank ? [...pool].sort((a, b) => b.relevance - a.relevance) : pool;
    return { pool, top: top.slice(0, ui.k), order: top };
  }

  const dotted = (x0, y0, x1, y1, c) => {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let i = 0; i <= n; i += 2) S.px(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
  };
  const right = (text, y, c) => S.text(text, 158 - f.width(text), y, c);
  const marker = (x, y) => { S.rect(x - 3, y, 7, 1, 'text'); S.rect(x, y - 3, 1, 7, 'text'); S.rect(x - 1, y - 1, 3, 3, 'accent'); };
  const names = list => list.map(r => r.c.title).join(', ');

  const VIEWS = {
    map() {
      const { top } = results(), [qx, qy] = toArt(qpos());
      marker(5, 5);
      S.text('QUESTION', 11, 2, 'muted');
      right(ui.view === 'filter' ? (ui.filter ? `TOPIC=${ui.filter}` : 'NO FILTER') : `${ui.hybrid ? 'HYBRID' : 'SEMANTIC'} TOP ${ui.k}`, 2, 'text');
      S.outline(1, 10, 158, 89, 'border');
      top.forEach(r => { const [x, y] = toArt(r.c.pos); dotted(qx, qy, x, y, 'muted'); });
      C.sectionChunks().forEach(c => {
        const [x, y] = toArt(c.pos);
        if (passes(c)) S.rect(x - 1, y - 1, 3, 3, c.doc.color);
        else S.outline(x - 1, y - 1, 3, 3, 'border');
      });
      top.forEach((r, i) => {
        const [x, y] = toArt(r.c.pos);
        S.outline(x - 3, y - 3, 7, 7, 'text');
        S.text(String(i + 1), x + 5, y - 3, 'text');
      });
      marker(qx, qy);
      const filterNote = ui.filter ? ` Filter topic = ${ui.filter}: chunks from other files are skipped.` : '';
      return {
        label: `Meaning map with 16 chunks.${filterNote} ${custom() ? 'Your point' : `"${question().text}"`} retrieves, in order: ${names(top)}.`,
        intro: custom()
          ? `Your point has no question text, so only meaning counts.${filterNote} Nearest chunks:`
          : `"${question().text}"${filterNote} ${ui.hybrid ? 'Hybrid score: 0.7 x semantic + 0.3 for an exact term (simplified).' : 'Nearest chunks by similarity (simplified):'}`,
        rows: top.map(r => [r.c, r.score, r.keyword && ui.hybrid && !custom() ? `exact match: ${question().terms[0]}` : '']),
      };
    },

    rerank() {
      const { pool, order } = results(), y0 = 14, t = moved;
      S.text('SEARCH', 2, 2, 'muted');
      right(ui.rerank ? 'RERANKED' : 'RERANKER OFF', 2, ui.rerank ? 'text' : 'muted');
      const bar = (x, y, r, value, i, c) => {
        S.text(String(i + 1), x, y + 1, c === 'accent' ? 'text' : 'muted');
        S.rect(x + 7, y + 1, 5, 5, r.c.doc.color);
        S.rect(x + 14, y + 2, Math.max(1, Math.round(value * 40)), 3, c);
      };
      pool.forEach((r, i) => bar(2, y0 + i * ROW, r, r.score, i, ui.rerank ? 'muted' : i < ui.k ? 'accent' : 'muted'));
      if (!ui.rerank) {
        for (let x = 2; x < 58; x += 4) S.rect(x, y0 + ui.k * ROW - 3, 2, 1, 'accent');
      } else {
        order.forEach((r, j) => {
          const i = pool.indexOf(r), y = Math.round(y0 + (i + (j - i) * t) * ROW);
          if (t === 1) S.line(58, y0 + i * ROW + 3, 99, y + 3, j < ui.k ? 'text' : 'border');
          bar(102, y, r, r.relevance, j, j < ui.k ? 'accent' : 'muted');
        });
        for (let x = 102; x < 158; x += 4) S.rect(x, y0 + ui.k * ROW - 3, 2, 1, 'accent');
      }
      const top = order.slice(0, ui.k);
      return {
        label: `${ui.rerank ? 'Reranker on' : 'Reranker off'}: "${question().text}" keeps ${names(top)}.`,
        intro: ui.rerank
          ? `The reranker scored the ${CANDIDATES} candidates against "${question().text}" and kept the top ${ui.k}:`
          : `Vector search alone keeps the top ${ui.k} of ${CANDIDATES} candidates for "${question().text}":`,
        rows: top.map(r => [r.c, ui.rerank ? r.relevance : r.score, '']),
      };
    },

    /** One blended query vector, or one sub-query per part of the question with its own top chunks. */
    decompose() {
      const parts = C.compound.parts.map(i => C.questions[i]);
      S.outline(1, 10, 158, 89, 'border');
      right(ui.split ? '2 SUB-QUERIES' : 'ONE QUERY', 2, 'text');
      S.text('QUESTION', 11, 2, 'muted');
      marker(5, 5);
      let rows;
      if (ui.split) {
        rows = parts.flatMap((q, i) => C.retrieved(q, 2).map(c => [c, `sub-query ${'AB'[i]}`]));
        parts.forEach((q, i) => {
          const [qx, qy] = toArt(q.pos);
          C.retrieved(q, 2).forEach(c => { const [x, y] = toArt(c.pos); dotted(qx, qy, x, y, 'muted'); });
          S.text('AB'[i], qx - 10, qy - 9, 'accent');
        });
      } else {
        const mid = [0, 1].map(k => (parts[0].pos[k] + parts[1].pos[k]) / 2);
        rows = C.rank(mid, { terms: [], rerank: {} }, false).slice(0, 4).map(r => [r.c, '']);
        const [qx, qy] = toArt(mid);
        rows.forEach(([c]) => { const [x, y] = toArt(c.pos); dotted(qx, qy, x, y, 'muted'); });
      }
      C.sectionChunks().forEach(c => { const [x, y] = toArt(c.pos); S.rect(x - 1, y - 1, 3, 3, c.doc.color); });
      rows.forEach(([c], i) => { const [x, y] = toArt(c.pos); S.outline(x - 3, y - 3, 7, 7, 'text'); S.text(String(i + 1), x + 5, y - 3, 'text'); });
      if (ui.split) parts.forEach(q => marker(...toArt(q.pos)));
      else marker(...toArt([0, 1].map(k => (parts[0].pos[k] + parts[1].pos[k]) / 2)));
      const found = rows.map(([c]) => c.title).join(', ');
      return {
        label: `"${C.compound.text}" ${ui.split ? 'split into two sub-queries' : 'as one query'} retrieves: ${found}.`,
        intro: ui.split
          ? `Query decomposition: A "${parts[0].text}" and B "${parts[1].text}" each retrieve their own chunks.`
          : `"${C.compound.text}" as one vector lands between the two topics. Its 4 nearest chunks miss the RX-200 warranty:`,
        rows: rows.map(([c, note]) => [c, null, note]),
      };
    },
  };
  VIEWS.hybrid = VIEWS.map;
  VIEWS.filter = VIEWS.map;

  const seg = (label, key, options) => h('div', { class: 'xp-seg', role: 'group', 'aria-label': label },
    h('span', { class: 'xp-label' }, label),
    options.map(([v, text]) => {
      const on = ui[key] === v && !(key === 'q' && custom());
      return h('button', {
        class: `btn small${on ? ' primary' : ''}`, 'aria-pressed': String(on), 'data-k': key, 'data-v': String(v),
        onclick: () => { ui[key] = v; if (key === 'q') ui.pos = null; refresh(true); tools.querySelector(`[data-k="${key}"][data-v="${v}"]`).focus(); },
      }, text);
    }));
  const slider = (label, key, min, max) => {
    const out = h('output', null, String(ui[key]));
    return h('label', { class: 'xp-slider' }, h('span', { class: 'xp-label' }, label),
      h('input', { type: 'range', min, max, step: 1, value: ui[key], oninput: e => { ui[key] = Number(e.target.value); out.textContent = e.target.value; st.redraw(); } }),
      out);
  };
  const questions = () => seg('Question', 'q', C.questions.map((q, i) => [i, q.label]));
  const TOOLS = {
    map: () => [questions(), slider('Max results', 'k', 1, 8)],
    hybrid: () => [questions(), seg('Search', 'hybrid', [[false, 'Semantic'], [true, 'Hybrid']]), slider('Max results', 'k', 1, 8)],
    rerank: () => [questions(), seg('Reranker', 'rerank', [[false, 'Off'], [true, 'On']]), slider('Keep top', 'k', 1, CANDIDATES)],
    filter: () => [questions(), seg('Filter', 'filter', [[null, 'None'], ['warranty', 'topic = warranty'], ['returns', 'topic = returns']]), slider('Max results', 'k', 1, 8)],
    decompose: () => [seg('Query decomposition', 'split', [[false, 'Off'], [true, 'On']])],
  };

  function draw(s) {
    S = s;
    S.clear('surface');
    const out = VIEWS[ui.view]();
    S.canvas.setAttribute('aria-label', out.label);
    App.fill(readout, h('p', null, out.intro), App.chunkList(out.rows.map(([c, score, note]) => [c, score?.toFixed(2), note])));
  }
  /** Rebuild the controls and redraw; animate the reorder when the reranker is on. */
  function refresh(animate) {
    stopAnim();
    tools.replaceChildren(...TOOLS[ui.view]());
    st.canvas.classList.toggle('xp-drag', mapView());
    st.canvas.tabIndex = mapView() ? 0 : -1;
    moved = 1;
    if (animate && ui.view === 'rerank' && ui.rerank) stopAnim = App.pixel.animate(8, i => { moved = i / 7; st.redraw(); });
    else st.redraw();
  }
  /** Click or tap to place the question point; drag with a mouse; arrow keys nudge it. */
  const place = e => { ui.pos = fromArt(st.toArt(e)); refresh(false); };
  const onDown = e => { if (mapView()) place(e); };
  const onMove = e => { if (mapView() && e.pointerType === 'mouse' && e.buttons === 1) place(e); };
  const onKey = e => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!d || !mapView()) return;
    e.preventDefault();
    const [u, v] = qpos();
    ui.pos = [clamp(u + d[0] * 0.03), clamp(v + d[1] * 0.03)];
    refresh(false);
  };

  const st = App.pixel.stage(stageEl, 160, 100, draw);
  st.canvas.addEventListener('pointerdown', onDown);
  st.canvas.addEventListener('pointermove', onMove);
  st.canvas.addEventListener('keydown', onKey);
  return {
    show(state) {
      Object.assign(ui, DEFAULTS, state);
      refresh(true);
    },
    destroy() {
      stopAnim();
      st.destroy();
    },
  };
};
