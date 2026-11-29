/* RAG explainer, section 3 widget: build the prompt, cite sources, check grounding, and sync after a document changes. */
App.widgets['rag-answer'] = function (stageEl, controlsEl) {
  const h = App.h, C = App.ragCorpus;
  const INSTRUCTION_TOKENS = 60, QUESTION_TOKENS = 12, STAGES = ['PARSE', 'CHUNK', 'EMBED', 'STORE'];
  const SCORES = { grounded: { grounding: 0.92, relevance: 0.89 }, madeUp: { grounding: 0.38, relevance: 0.86 } };
  const DEFAULTS = { view: 'prompt', q: 0, k: 3, madeUp: false, threshold: 0.7, synced: false, api: 'rag' };
  const ui = { ...DEFAULTS };
  const readout = h('div', { class: 'xp-readout' }), tools = h('div', { class: 'xp-tools' });
  controlsEl.append(tools, readout);
  let S = null, stage = -1, stopAnim = () => {};

  const question = () => C.questions[ui.q];
  const sum = a => a.reduce((s, x) => s + x, 0);
  const chunkTokens = c => C.HEADING_TOKENS + sum(c.tokens);
  const dotted = (x0, y0, x1, y1, c) => {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let i = 0; i <= n; i += 2) S.px(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
  };
  /** A retrieved chunk as a small numbered card. */
  const card = (x, y, c, n) => {
    S.box(x, y, 32, 14, 'surface', 'line');
    S.rect(x + 1, y + 1, 30, 2, c.doc.color);
    S.text(String(n), x + 3, y + 5, 'text');
    S.rect(x + 10, y + 6, 18, 1, 'muted');
    S.rect(x + 10, y + 9, 13, 1, 'muted');
  };
  /** Answer sentences as text lines, each led by a citation box; the made-up sentence has no source. Returns each box's center. */
  const sentences = (list, y0, pitch, cites) => list.map((s, i) => {
    const y = y0 + i * pitch, bad = s.cite === null, c = bad ? 'bad' : 'text';
    S.outline(54, y, 9, 9, bad ? 'bad' : 'accent');
    S.text(bad ? '?' : String(cites(s.cite)), 56, y + 1, c);
    S.rect(66, y + 2, 86, 1, c);
    S.rect(66, y + 6, Math.min(86, 20 + s.text.length), 1, c);
    return [53, y + 4];
  });
  const answerText = (list, cites) => h('p', { class: 'xp-answer' }, list.map(s => s.cite === null
    ? [h('span', { class: 'xp-unsupported' }, s.text), ' ']
    : [s.text, h('sup', null, `[${cites(s.cite)}]`), ' ']));

  const dashedBox = (x, y, w, ht, c) => {
    for (let i = 0; i < w; i += 4) { S.rect(x + i, y, 2, 1, c); S.rect(x + i, y + ht - 1, 2, 1, c); }
    for (let j = 0; j < ht; j += 4) { S.rect(x, y + j, 1, 2, c); S.rect(x + w - 1, y + j, 1, 2, c); }
  };
  const labelBox = (x, y, w, text, c = 'line') => { S.box(x, y, w, 13, 'surface2', c); S.text(text, x + Math.floor((w - App.pixelFont.width(text)) / 2), y + 3, 'text'); };

  const VIEWS = {
    /** One managed call, or retrieval only with your own prompt and model call. */
    apis() {
      const managed = ui.api === 'rag';
      /** Result path: down from a box, left to the app column, down to y2 with an arrowhead. */
      const back = (x, y2, c) => {
        S.rect(x, 31, 1, 10, c); S.rect(16, 40, x - 15, 1, c); S.rect(16, 40, 1, y2 - 40, c);
        S.line(13, y2 - 3, 16, y2, c); S.line(19, y2 - 3, 16, y2, c);
      };
      labelBox(2, 18, 30, 'APP', 'accent');
      S.arrow(32, 24, 50);
      if (managed) {
        S.text('ONE CALL', 50, 2, 'muted');
        dashedBox(46, 10, 112, 38, 'accent');
        labelBox(52, 18, 42, 'SEARCH');
        S.arrow(94, 24, 108);
        labelBox(110, 18, 42, 'FM');
        back(131, 56, 'text');
        S.text('ANSWER', 2, 60, 'text');
        S.text('CITATIONS', 2, 72, 'text');
        S.text('SESSION ID', 2, 84, 'ok');
      } else {
        S.text('RETRIEVE', 50, 2, 'muted');
        dashedBox(46, 10, 56, 38, 'accent');
        labelBox(52, 18, 42, 'SEARCH');
        back(73, 61, 'text');
        S.text('CHUNKS', 22, 43, 'muted');
        S.text('YOUR CODE', 106, 52, 'muted');
        labelBox(2, 62, 42, 'PROMPT', 'accent');
        S.arrow(44, 68, 58);
        labelBox(60, 62, 42, 'ANY FM');
        S.arrow(102, 68, 116);
        S.text('ANSWER', 118, 65, 'text');
      }
      return managed ? {
        label: 'RetrieveAndGenerate: one call searches the knowledge base, calls the FM and returns the answer with citations and a session ID.',
        readout: h('p', null, App.rich('`RetrieveAndGenerate` searches the knowledge base, fills the prompt template, calls the FM you chose and returns the answer with citations, all in one call. The response includes a `sessionId`: send it with the next question to keep the conversation context.')),
      } : {
        label: 'Retrieve: the knowledge base returns chunks only; your code builds the prompt and calls any model.',
        readout: h('p', null, App.rich('`Retrieve` returns only the ranked chunks, with their scores, source locations and metadata. Your code builds the prompt and calls the model, for example with the Converse API. Choose it for your own prompt logic, another orchestration framework, or when you need the chunks alone.')),
      };
    },

    prompt() {
      const q = question(), chunks = C.retrieved(q, ui.k);
      const parts = [['muted', INSTRUCTION_TOKENS], ...chunks.map(c => [c.doc.color, chunkTokens(c)]), ['accent', QUESTION_TOKENS]];
      const total = sum(parts.map(p => p[1]));
      S.text('CHUNKS', 2, 2, 'muted');
      chunks.forEach((c, i) => card(2, 12 + i * 17, c, i + 1));
      S.arrow(37, 52, 49);
      S.text('PROMPT', 52, 2, 'muted');
      S.box(51, 10, 58, 88, 'surface', 'line');
      let y = 13;
      parts.forEach(([color, t]) => {
        const n = Math.max(1, Math.round((t / total) * 25));
        for (let i = 0; i < n && y < 94; i++, y += 3) S.rect(54, y, i === n - 1 ? 30 : 52, 1, color);
        y += 1;
      });
      S.arrow(111, 52, 121);
      S.text('FM', 135, 2, 'muted');
      S.sprite('mascot', 124, 36, null, 2);
      return {
        label: `Prompt for "${q.text}": instructions, ${ui.k} retrieved chunks and the question, about ${total} tokens, sent to the FM.`,
        readout: [
          h('p', null, `"${q.text}" The prompt holds about ${total} tokens: instructions ${INSTRUCTION_TOKENS}, ${ui.k} chunk${ui.k > 1 ? 's' : ''} ${total - INSTRUCTION_TOKENS - QUESTION_TOKENS}, question ${QUESTION_TOKENS} (illustrative counts).`),
          App.chunkList(chunks.map(c => [c, `${chunkTokens(c)} tokens`])),
        ],
      };
    },

    answer() {
      const q = question(), chunks = C.retrieved(q, 3);
      const cites = id => chunks.findIndex(c => c.id === id) + 1;
      S.text('SOURCES', 2, 2, 'muted');
      chunks.forEach((c, i) => card(2, 14 + i * 26, c, i + 1));
      S.text('ANSWER', 52, 2, 'muted');
      S.box(51, 10, 107, 88, 'surface', 'line');
      const marks = sentences(q.answer, 18, 26, cites);
      q.answer.forEach((s, i) => dotted(35, 21 + (cites(s.cite) - 1) * 26, marks[i][0], marks[i][1], 'muted'));
      return {
        label: `Answer to "${q.text}" in ${q.answer.length} sentences, each linked to the source chunk it cites.`,
        readout: [h('p', null, `"${q.text}"`), answerText(q.answer, cites), App.chunkList(chunks.map((c, i) => [c, `[${i + 1}]`]))],
      };
    },

    ground() {
      const q = question(), chunks = C.retrieved(q, 3), cites = id => chunks.findIndex(c => c.id === id) + 1;
      const list = ui.madeUp ? [...q.answer, { text: q.madeUp, cite: null }] : q.answer;
      const { grounding, relevance } = SCORES[ui.madeUp ? 'madeUp' : 'grounded'];
      const failed = [grounding < ui.threshold && 'grounding', relevance < ui.threshold && 'relevance'].filter(Boolean);
      const pass = failed.length === 0;
      S.text('RESPONSE', 52, 2, 'muted');
      S.box(51, 10, 107, 52, 'surface', pass ? 'line' : 'bad');
      sentences(list, 13, 16, cites);
      const gauge = (label, y, score) => {
        S.text(label, 2, y, 'text');
        S.box(62, y, 72, 7, 'surface2', 'border');
        S.rect(63, y + 1, Math.round(score * 70), 5, score < ui.threshold ? 'bad' : 'ok');
        S.rect(63 + Math.round(ui.threshold * 70), y - 2, 1, 11, 'text');
        S.text(score.toFixed(2), 138, y, 'text');
      };
      S.text('SOURCES', 2, 2, 'muted');
      chunks.forEach((c, i) => card(2, 12 + i * 17, c, i + 1));
      gauge('GROUNDING', 68, grounding);
      gauge('RELEVANCE', 80, relevance);
      S.text(pass ? 'RESPONSE RETURNED' : 'RESPONSE BLOCKED', 2, 92, pass ? 'ok' : 'bad');
      const verdict = pass ? 'Both scores pass, so the response is returned.'
        : `${failed.join(' and ').replace(/^./, ch => ch.toUpperCase())} ${failed.length > 1 ? 'are' : 'is'} below the threshold, so the guardrail blocks the response.`;
      return {
        label: `Grounding ${grounding.toFixed(2)}, relevance ${relevance.toFixed(2)}, threshold ${ui.threshold.toFixed(2)}. ${verdict}`,
        readout: [
          answerText(list, cites),
          h('p', null, `Grounding ${grounding.toFixed(2)} and relevance ${relevance.toFixed(2)} against a threshold of ${ui.threshold.toFixed(2)}. `, h('strong', null, verdict)),
        ],
      };
    },

    sync() {
      const fresh = ui.synced, days = fresh ? 60 : 30;
      S.text('S3', 2, 2, 'muted');
      for (let x = 2; x < 42; x += 4) { S.rect(x, 10, 2, 1, 'muted'); S.rect(x, 59, 2, 1, 'muted'); }
      for (let y = 10; y < 60; y += 4) { S.rect(2, y, 1, 2, 'muted'); S.rect(41, y, 1, 2, 'muted'); }
      S.box(8, 18, 12, 15, 'surface', 'line');
      S.rect(9, 19, 10, 2, 'd1');
      [23, 26, 29].forEach(y => S.rect(10, y, 8, 1, 'muted'));
      S.text('V2', 23, 22, fresh ? 'ok' : 'warn');
      S.text('EDITED', 6, 42, 'muted');
      S.arrow(43, 35, 49);
      S.text('SYNC', 62, 2, 'muted');
      STAGES.forEach((name, i) => {
        const on = fresh || i <= stage, c = fresh ? 'ok' : on ? 'accent' : 'border';
        S.box(51, 11 + i * 12, 46, 10, on ? 'surface2' : 'surface', c);
        S.text(name, 60, 12 + i * 12, on ? 'text' : 'muted');
      });
      S.arrow(99, 35, 107);
      S.text('VECTORS', 112, 2, 'muted');
      S.box(109, 10, 49, 50, 'surface', 'line');
      [0, 1, 3].forEach(i => { S.rect(112, 14 + i * 11, 5, 5, 'd1'); S.rect(119, 15 + i * 11, 30, 3, 'muted'); });
      S.rect(112, 36, 5, 5, 'd1');
      S.text(fresh ? 'V2' : 'V1', 120, 35, fresh ? 'ok' : 'warn');
      if (!fresh) S.dither(119, 44, 30, 3, 'warn');
      S.text('ANSWER', 2, 70, 'muted');
      S.text(`UNUSED CHAIN: ${days} DAYS`, 2, 82, fresh ? 'ok' : 'warn');
      return {
        label: fresh ? 'The data source is synced: the vector store holds version 2 of returns.pdf and the answer says 60 days.'
          : 'returns.pdf was edited in S3 but not synced: the vector store still holds version 1 and the answer says 30 days.',
        readout: [
          h('p', null, '"How long can I return an unused chain?" ', h('strong', null, `Within ${days} days.`)),
          h('p', null, fresh
            ? 'The sync found 1 modified file and processed only that file: parse, chunk, embed, store. Answers now match the document.'
            : 'returns.pdf in S3 now says 60 days for chains and cassettes, but the vector store still holds the old chunk. Until the data source syncs, answers say 30 days.'),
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
  const slider = (label, key, min, max, step, fmt) => {
    const out = h('output', null, fmt(ui[key]));
    return h('label', { class: 'xp-slider' }, h('span', { class: 'xp-label' }, label),
      h('input', { type: 'range', min, max, step, value: ui[key], oninput: e => { ui[key] = Number(e.target.value); out.textContent = fmt(ui[key]); st.redraw(); } }),
      out);
  };
  const questions = () => seg('Question', 'q', C.questions.map((q, i) => [i, q.label]));
  /** Run the ingestion job one stage at a time; the last frame marks the data source as synced. */
  const sync = () => {
    stopAnim();
    stopAnim = App.pixel.animate(STAGES.length * 3 + 1, i => {
      stage = Math.floor(i / 3);
      if (i === STAGES.length * 3) { ui.synced = true; refresh(); } else st.redraw();
    });
  };
  const TOOLS = {
    apis: () => [seg('API', 'api', [['rag', 'RetrieveAndGenerate'], ['retrieve', 'Retrieve']])],
    prompt:() => [questions(), slider('Chunks', 'k', 1, 5, 1, String)],
    answer: () => [questions()],
    ground: () => [questions(), seg('Response', 'madeUp', [[false, 'Grounded'], [true, 'With a made-up sentence']]), slider('Threshold', 'threshold', 0, 0.99, 0.01, v => v.toFixed(2))],
    sync: () => [h('div', { class: 'row' },
      h('button', { class: 'btn small primary', disabled: ui.synced, onclick: sync }, 'Sync now'),
      h('button', { class: 'btn small', disabled: !ui.synced, onclick: () => { stage = -1; ui.synced = false; refresh(); } }, 'Edit the file again'))],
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
      stopAnim();
      stage = -1;
      Object.assign(ui, DEFAULTS, state);
      refresh();
    },
    destroy() {
      stopAnim();
      st.destroy();
    },
  };
};
