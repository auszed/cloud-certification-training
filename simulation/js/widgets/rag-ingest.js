/* RAG explainer, section 1 widget: parse, chunk and embed the running example on a 160 x 100 pixel canvas. */
App.widgets['rag-ingest'] = function (stageEl, controlsEl) {
  const h = App.h, C = App.ragCorpus, doc = C.docs[0];
  const CHUNK = ['accent', 'muted'];
  const PARSERS = {
    default: { short: 'DEFAULT', name: 'Amazon Bedrock default parser', note: 'It extracts text only and has no usage charge. The table loses its rows and columns, and the picture is dropped.' },
    bda: { short: 'BDA', name: 'Amazon Bedrock Data Automation', note: 'It extracts tables, figures and images without any prompting. Priced per page or image.' },
    fm: { short: 'FM PARSER', name: 'A foundation model as the parser', note: 'It extracts tables, figures and images with a prompt you can customize. Priced per input and output token.' },
  };
  const STORES = [
    { id: 'cost', name: ['S3', 'VECTORS'], full: 'Amazon S3 Vectors', hybrid: false, binary: false, sql: false,
      note: 'Pay per use for storage, requests and queries, with no infrastructure to run. Sub-second queries, best when queries are infrequent. Semantic search only, and float32 vectors only.' },
    { id: 'qps', name: ['OPEN', 'SEARCH'], full: 'Amazon OpenSearch Serverless', hybrid: true, binary: true, sql: false,
      note: 'No cluster to manage: compute scales in OpenSearch Compute Units (OCUs), billed with storage. Low latency at high query rates. Hybrid search works when the index has a filterable text field, and binary vectors are supported.' },
    { id: 'sql', name: ['AURORA', 'PG'], full: 'Amazon Aurora PostgreSQL with pgvector', hybrid: true, binary: false, sql: true,
      note: 'Vectors live next to the relational data the application already stores, so SQL joins and transactions work with similarity search. You pay for database capacity and storage. Hybrid search is supported, float32 vectors only.' },
  ];
  const DEFAULTS = { view: 'docs', parser: 'default', strategy: 'fixed', size: 300, overlap: 20, threshold: 85, parent: 600, child: 150, dims: 1024, vtype: 'float', need: 'cost' };
  const ui = { ...DEFAULTS };
  const readout = h('p', { class: 'xp-readout' }), tools = h('div', { class: 'xp-tools' });
  controlsEl.append(tools, readout);
  let S = null, shown = Infinity, stopAnim = () => {};

  /* Drawing primitives on the current stage */
  const dashed = (x, y, w, ht, c) => {
    for (let i = 0; i < w; i += 4) { S.rect(x + i, y, 2, 1, c); S.rect(x + i, y + ht - 1, 2, 1, c); }
    for (let j = 0; j < ht; j += 4) { S.rect(x, y + j, 1, 2, c); S.rect(x + w - 1, y + j, 1, 2, c); }
  };
  const textLines = (x, y, widths) => widths.forEach((w, i) => S.rect(x, y + i * 3, w, 1, 'muted'));
  const page = (x, y, color) => { S.box(x, y, 10, 13, 'surface', 'line'); S.rect(x + 1, y + 1, 8, 2, color); [5, 7, 9].forEach(dy => S.rect(x + 2, y + dy, 6, 1, 'muted')); };
  const table = (x, y) => {
    S.box(x, y, 55, 21, 'surface', 'line');
    S.rect(x + 1, y + 1, 53, 4, 'surface2');
    [5, 10, 15].forEach(dy => S.rect(x, y + dy, 55, 1, 'line'));
    [18, 36].forEach(dx => S.rect(x + dx, y, 1, 21, 'line'));
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) S.rect(x + 3 + c * 18, y + 2 + r * 5, 8 + ((r + c) % 3) * 2, 1, r ? 'muted' : 'text');
  };
  const picture = (x, y) => {
    S.box(x, y, 30, 20, 'surface2', 'line');
    S.circle(x + 23, y + 6, 2, 'warn', true);
    S.line(x + 3, y + 17, x + 11, y + 7, 'd3'); S.line(x + 11, y + 7, x + 19, y + 17, 'd3');
    S.line(x + 15, y + 13, x + 19, y + 9, 'd3'); S.line(x + 19, y + 9, x + 26, y + 17, 'd3');
  };

  /** Token cells of every unit: rows of 60 tokens, 3 px apart, each heading on its own row. */
  const lines = (() => {
    const out = [];
    let col = 0, row = 0;
    C.units(doc).forEach(u => {
      if (u.heading && col > 0) { row += 1; col = 0; }
      const runs = [];
      for (let left = u.tokens; left > 0;) {
        if (col >= 60) { row += 1; col = 0; }
        const n = Math.min(left, 60 - col);
        runs.push([4 + col, 13 + row * 3, n]);
        col += n;
        left -= n;
      }
      if (u.heading) { row += 1; col = 0; } else col += 1;
      out.push(runs);
    });
    return out;
  })();

  const allChunks = () => C.docs.flatMap(d => C.chunk(d, ui).map(c => ({ doc: d, c, pos: C.pos(d, c) })));
  const bytes = b => (b < 1024 ? `${b} bytes` : `${(b / 1024).toFixed(b < 10240 ? 1 : 0)} KB`);

  const VIEWS = {
    docs() {
      S.sprite('mascot', 14, 50, null, 2);
      S.box(8, 14, 44, 26, 'surface', 'line');
      S.rect(27, 40, 4, 2, 'line');
      S.rect(28, 42, 2, 2, 'line');
      S.text('?', 28, 24, 'bad');
      dashed(76, 10, 80, 82, 'muted');
      S.text('S3 BUCKET', 81, 14, 'muted');
      C.docs.forEach((d, i) => { page(82, 30 + i * 20, d.color); S.text(d.id, 96, 33 + i * 20, 'text'); });
      for (let x = 54; x < 74; x += 4) S.rect(x, 62, 2, 1, 'muted');
      S.text('X', 61, 54, 'bad');
      return {
        label: 'A foundation model with a question mark, cut off from three policy files in an S3 bucket.',
        readout: 'Question: "Can I return a used chain after 20 days?" The model has never read returns.pdf, warranty.pdf or shipping.pdf.',
      };
    },

    parse() {
      const p = PARSERS[ui.parser], rich = ui.parser !== 'default';
      S.text('RETURNS.PDF', 4, 3, 'muted');
      S.box(4, 12, 66, 84, 'surface', 'line');
      S.rect(8, 16, 28, 2, 'text');
      textLines(8, 21, [56, 52, 58]);
      table(8, 32);
      picture(8, 56);
      textLines(8, 81, [54, 58, 40]);
      S.arrow(72, 54, 85);
      S.text(p.short, 88, 3, 'muted');
      S.box(88, 12, 68, 84, 'surface', 'border');
      S.rect(92, 16, 28, 2, 'text');
      textLines(92, 21, [56, 52, 58]);
      if (rich) {
        table(92, 32);
        S.box(92, 58, 9, 7, 'surface2', 'accent');
        S.line(94, 63, 96, 61, 'accent'); S.line(96, 61, 98, 63, 'accent');
        S.rect(104, 59, 44, 1, 'text'); S.rect(104, 62, 34, 1, 'text');
      } else {
        S.rect(90, 34, 1, 8, 'bad');
        [[92, 35, [8, 6, 9, 7, 8, 9]], [92, 39, [6, 9, 7, 8, 6]]].forEach(([x0, y, ws]) => {
          let x = x0;
          ws.forEach(w => { S.rect(x, y, w, 1, 'muted'); x += w + 1; });
        });
        dashed(92, 56, 30, 20, 'bad');
        S.line(103, 62, 111, 70, 'bad'); S.line(111, 62, 103, 70, 'bad');
      }
      textLines(92, 81, [54, 58, 40]);
      return {
        label: `${p.name}: the page text is extracted; the table ${rich ? 'keeps its rows and columns' : 'loses its rows and columns'} and the picture is ${rich ? 'described in text' : 'dropped'}.`,
        readout: `${p.name}. ${p.note}`,
      };
    },

    chunk() {
      const cs = C.chunk(doc, ui), u = C.units(doc), total = C.tokens(doc, { from: 0, to: u.length });
      const owners = u.map((_, i) => cs.map((c, k) => (i >= c.from && i < c.to ? k : -1)).filter(k => k >= 0));
      S.text('RETURNS.PDF', 4, 3, 'muted');
      const parentBar = (x, y, ht, p) => p !== undefined && S.rect(x, y, 2, ht, p % 2 ? 'muted' : 'text');
      lines.forEach((runs, i) => runs.forEach(([x, y, n]) => {
        const k = owners[i];
        parentBar(1, y, 3, cs[k[0]].parent);
        if (u[i].heading) return S.rect(x, y, n * 2, 2, 'text');
        S.rect(x, y, n, 2, CHUNK[k[0] % 2]);
        if (k.length > 1) S.dither(x, y, n, 2, CHUNK[k[1] % 2]);
      }));
      const sizes = cs.map(c => C.tokens(doc, c));
      const scale = Math.max(600, ...sizes) / 76;
      const pitch = Math.min(5, Math.floor(82 / cs.length)), bh = Math.max(1, pitch - 2);
      S.text(ui.strategy === 'hierarchical' ? `${cs.length} CHILDREN` : `${cs.length} CHUNK${cs.length > 1 ? 'S' : ''}`, 80, 3, 'text');
      cs.forEach((c, k) => {
        const y = 13 + k * pitch, prev = cs[k - 1];
        S.rect(80, y, Math.max(1, Math.round(sizes[k] / scale)), bh, CHUNK[k % 2]);
        const shared = prev && c.from < prev.to ? C.tokens(doc, { from: c.from, to: prev.to }) : 0;
        if (shared) S.dither(80, y, Math.round(shared / scale), bh, CHUNK[(k + 1) % 2]);
        parentBar(76, y, pitch, c.parent);
      });
      const avg = Math.round(sizes.reduce((a, b) => a + b, 0) / cs.length);
      const parents = new Set(cs.map(c => c.parent)).size;
      const repeated = Math.round((100 * (sizes.reduce((a, b) => a + b, 0) - total)) / total);
      const readout = {
        fixed: `${cs.length} chunks, ${avg} tokens on average, none above ${ui.size}. Overlap repeats ${repeated}% of the text, shown as dithered pixels.`,
        hierarchical: `${parents} parent chunks of up to ${ui.parent} tokens hold ${cs.length} child chunks of up to ${ui.child} tokens. Search matches a child; the FM receives its parent.`,
        semantic: `${cs.length} chunks, cut where the topic changes most (threshold ${ui.threshold}%), each up to ${ui.size} tokens.`,
        none: `1 chunk: the whole file (${total} tokens). Citations cannot show page numbers.`,
      }[ui.strategy];
      return { label: `returns.pdf split into chunks. ${readout}`, readout };
    },

    embed() {
      const items = allChunks(), n = Math.min(shown, items.length), cur = n - 1;
      const pitch = Math.max(2, Math.min(6, Math.floor(80 / items.length)));
      S.text('CHUNKS', 4, 3, 'muted');
      items.forEach((it, i) => {
        S.rect(4, 13 + i * pitch, 16, Math.max(1, pitch - 2), it.doc.color);
        if (i === cur) S.outline(2, 12 + i * pitch, 20, pitch, 'text');
      });
      S.text(ui.vtype === 'binary' ? 'BITS' : 'VECTOR', 42, 3, 'muted');
      for (let k = 0; k < ui.dims / 64; k++) {
        const v = C.hash(cur * 97 + k + 1) * 2 - 1, y = 13 + k * 5;
        if (ui.vtype === 'binary') {
          if (v > 0) S.rect(46, y, 8, 4, 'text');
          else S.outline(46, y, 8, 4, 'border');
        } else {
          S.rect(46, y, 8, 4, Math.abs(v) < 0.35 ? 'surface2' : v > 0 ? 'accent' : 'd2');
          if (Math.abs(v) < 0.35) S.dither(46, y, 8, 4, v > 0 ? 'accent' : 'd2');
        }
      }
      const yc = 13 + cur * pitch + 1, vh = (ui.dims / 64) * 5, ay = Math.min(yc, 13 + vh - 3);
      S.rect(22, yc, 8, 1, 'text');
      S.rect(30, ay, 1, yc - ay + 1, 'text');
      S.arrow(30, ay, 44);
      S.arrow(56, 13 + Math.min(vh, 40) / 2, 78);
      S.text('2D MAP', 82, 3, 'muted');
      S.outline(80, 10, 76, 86, 'border');
      items.slice(0, n).forEach((x, i) => {
        const px = Math.round(82 + x.pos[0] * 72), py = Math.round(12 + x.pos[1] * 82);
        S.rect(px - 1, py - 1, 3, 3, x.doc.color);
        if (i === cur) S.outline(px - 3, py - 3, 7, 7, 'text');
      });
      const per = ui.vtype === 'binary' ? ui.dims / 8 : ui.dims * 4;
      return {
        label: `${items.length} chunks embedded as points on a map; chunks from the same file cluster together.`,
        readout: [
          `${items.length} chunks become ${items.length} vectors of ${ui.dims.toLocaleString('en-US')} numbers. ${ui.vtype === 'binary' ? 'Binary: 1 bit' : 'Float32: 32 bits'} per number = ${bytes(per)} per vector, ${bytes(per * items.length)} in total.`,
          h('span', { class: 'xp-keys' }, C.docs.map(d => h('span', { class: 'xp-key', style: `--key: var(--${d.color})` }, d.file))),
        ],
      };
    },

    stores() {
      const tick = (x, y, yes) => {
        if (yes) { S.line(x, y + 2, x + 2, y + 4, 'ok'); S.line(x + 2, y + 4, x + 6, y, 'ok'); }
        else { S.line(x, y, x + 4, y + 4, 'bad'); S.line(x + 4, y, x, y + 4, 'bad'); }
      };
      const best = STORES.find(s => s.id === ui.need);
      STORES.forEach((s, i) => {
        const x = 4 + i * 53, on = s === best;
        S.box(x, 6, 47, 88, 'surface', on ? 'accent' : 'border');
        if (on) S.outline(x - 1, 5, 49, 90, 'accent');
        s.name.forEach((t, j) => S.text(t, x + 4, 10 + j * 8, on ? 'text' : 'muted'));
        S.box(x + 15, 28, 17, 14, on ? 'accent' : 'surface2', 'line');
        [32, 36].forEach(y => S.rect(x + 16, y, 15, 1, 'line'));
        [['HYBRID', s.hybrid], ['BINARY', s.binary], ['SQL', s.sql]].forEach(([t, yes], j) => {
          S.text(t, x + 4, 48 + j * 9, 'muted');
          tick(x + 39, 49 + j * 9, yes);
        });
        if (on) { S.rect(x + 1, 80, 45, 13, 'accent'); S.text('BEST FIT', x + 2, 83, 'on-fill'); }
      });
      return {
        label: `Three vector stores compared on hybrid search, binary vectors and SQL. Best fit: ${best.full}.`,
        readout: `${best.full}. ${best.note}`,
      };
    },
  };

  const seg = (label, key, options) => h('div', { class: 'xp-seg', role: 'group', 'aria-label': label },
    h('span', { class: 'xp-label' }, label),
    options.map(([v, text]) => h('button', {
      class: `btn small${ui[key] === v ? ' primary' : ''}`, 'aria-pressed': String(ui[key] === v), 'data-k': key, 'data-v': v,
      onclick: () => { ui[key] = v; refresh(); tools.querySelector(`[data-k="${key}"][data-v="${v}"]`).focus(); },
    }, text)));
  const slider = (label, key, min, max, step) => {
    const out = h('output', null, String(ui[key]));
    return h('label', { class: 'xp-slider' }, h('span', { class: 'xp-label' }, label),
      h('input', { type: 'range', min, max, step, value: ui[key], oninput: e => { ui[key] = Number(e.target.value); out.textContent = e.target.value; st.redraw(); } }),
      out);
  };
  const SLIDERS = {
    fixed: () => [slider('Max tokens', 'size', 100, 600, 25), slider('Overlap %', 'overlap', 0, 30, 5)],
    semantic: () => [slider('Max tokens', 'size', 100, 600, 25), slider('Breakpoint threshold %', 'threshold', 50, 99, 1)],
    hierarchical: () => [slider('Parent tokens', 'parent', 300, 900, 50), slider('Child tokens', 'child', 50, 300, 25)],
    none: () => [],
  };
  const TOOLS = {
    docs: () => [],
    parse: () => [seg('Parser', 'parser', [['default', 'Default'], ['bda', 'Data Automation'], ['fm', 'Foundation model']])],
    chunk: () => [seg('Strategy', 'strategy', [['fixed', 'Fixed'], ['hierarchical', 'Hierarchical'], ['semantic', 'Semantic'], ['none', 'None']]), ...SLIDERS[ui.strategy]()],
    stores: () => [seg('Need', 'need', [['cost', 'Lowest cost'], ['qps', 'High query rate'], ['sql', 'Next to SQL data']])],
    embed: () => [seg('Dimensions', 'dims', [[256, '256'], [512, '512'], [1024, '1,024']]), seg('Vector', 'vtype', [['float', 'Float32'], ['binary', 'Binary']])],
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
      Object.assign(ui, DEFAULTS, state);
      shown = Infinity;
      refresh();
      if (ui.view === 'embed') stopAnim = App.pixel.animate(allChunks().length, i => { shown = i + 1; st.redraw(); });
    },
    destroy() {
      stopAnim();
      st.destroy();
    },
  };
};
