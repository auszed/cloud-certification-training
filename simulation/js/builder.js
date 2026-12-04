/* Architecture Builder (#/builder): drop products of any cloud on a board and connect the ones that can work together. */
(function () {
  const KEY = 'archBuilder';
  const STARTER = {
    cloud: 'aws', sel: null, seq: 10,
    nodes: [['users', 1, 7], ['cloudfront', 1, 4], ['elb', 3, 6], ['ec2', 4, 4], ['ec2', 6, 6], ['s3', 3, 1], ['elasticache', 6, 2], ['rds', 7, 4], ['sqs', 8, 7]]
      .map(([pid, c, r], i) => ({ id: `n${i + 1}`, pid, c, r })),
    edges: [[1, 2], [1, 3], [2, 6], [3, 4], [3, 5], [4, 7], [4, 8], [5, 8], [5, 9]].map(([a, b]) => [`n${a}`, `n${b}`]),
  };
  const HELP = [
    'Choose a cloud, open a product line and select a product to drop it on the board.',
    'Press and hold a piece, drag it, and release it on the cell you want.',
    'Select a piece to read what it does. Every piece it can connect to gets a dashed ring: select one, or use a "Connect to" button.',
    'To delete the selected piece, press Delete (Supr) or use "Remove piece".',
  ];

  App.views.builder = function (el) {
    const h = App.h, B = App.builder;
    const state = JSON.parse(localStorage.getItem(KEY)) || structuredClone(STARTER);
    let query = '';
    const status = h('div', { class: 'alert', role: 'status' }, 'Select a piece to see what it does, or press and hold it to drag it to another cell.');
    const palette = h('div', { class: 'bld-list' }), panel = h('div', { class: 'card stack' }), counts = h('p', { class: 'muted small', style: 'margin:0' });

    const node = id => state.nodes.find(n => n.id === id);
    const prod = id => B.product(node(id).pid);
    const linked = (a, b) => state.edges.some(e => (e[0] === a && e[1] === b) || (e[0] === b && e[1] === a));
    const partners = kind => B.partners(kind).join(', ');

    function update(message) {
      if (message) status.textContent = message;
      localStorage.setItem(KEY, JSON.stringify(state));
      board.draw();
      drawPanel();
    }

    function add(pid) {
      const mid = (board.size - 1) / 2, free = [];
      for (let c = 0; c < board.size; c++) for (let r = 0; r < board.size; r++) if (!state.nodes.some(n => n.c === c && n.r === r)) free.push({ c, r });
      if (!free.length) return update('The board is full. Remove a piece first.');
      const dist = p => Math.abs(p.c - mid) + Math.abs(p.r - mid);
      const cell = free.reduce((a, b) => (dist(b) < dist(a) ? b : a));
      const id = `n${state.seq++}`, p = B.product(pid);
      state.nodes.push({ id, pid, ...cell });
      state.sel = id;
      update(`${p.name} added. Drag it where you want it. It can connect to: ${partners(p.kind)}.`);
    }

    function pick(id) {
      if (!state.sel) { state.sel = id; return update(`${prod(id).name} selected. It can connect to: ${partners(prod(id).kind)}.`); }
      if (state.sel === id) { state.sel = null; return update('Selection cleared.'); }
      const from = prod(state.sel), to = prod(id);
      if (linked(state.sel, id)) return update(`${from.name} and ${to.name} are already connected.`);
      if (!B.can(from.kind, to.kind)) {
        return update(`Not possible: ${from.name} (${B.label(from.kind)}) cannot connect to ${to.name} (${B.label(to.kind)}). It connects to: ${partners(from.kind)}.`);
      }
      const forward = B.RULES[from.kind].includes(to.kind) || !B.RULES[to.kind].includes(from.kind);
      state.edges.push(forward ? [state.sel, id] : [id, state.sel]);
      update(`Connected ${from.name} to ${to.name}.`);
    }

    function remove() {
      if (!state.sel) return;
      const id = state.sel, name = prod(id).name;
      state.nodes = state.nodes.filter(n => n.id !== id);
      state.edges = state.edges.filter(e => !e.includes(id));
      state.sel = null;
      update(`${name} removed with its connections.`);
    }

    function reset(next, message) {
      Object.assign(state, structuredClone(next), { cloud: state.cloud });
      update(message);
    }

    const board = App.builderBoard(state, {
      pick,
      remove,
      move: (id, c, r) => { Object.assign(node(id), { c, r }); update(`${prod(id).name} moved.`); },
      back: id => update(`${prod(id).name} was put back. Drop it on a free cell of the board.`),
    });

    function item(p) {
      const tile = p.id !== 'users' && App.cloudById(p.cloud).iconTile;
      return h('button', { class: 'bld-item', style: `border-left-color:${p.color}`, onclick: () => add(p.id) },
        p.id !== 'users' && h('img', { src: App.iconUrl(p.id), alt: '', width: 28, height: 28, class: tile ? 'tile' : null }),
        h('span', null, h('strong', null, p.name), h('span', { class: 'muted small' }, p.desc)));
    }

    function drawPalette() {
      const q = query.trim().toLowerCase(), found = B.products(state.cloud).filter(p => !q || p.name.toLowerCase().includes(q));
      palette.replaceChildren(item(B.product('users')), ...B.LINE_ORDER.map(line => {
        const list = found.filter(p => p.line === line);
        return list.length ? h('details', { class: 'bld-line', open: !!q || line === 'Compute' },
          h('summary', null, line, h('span', { class: 'muted small' }, ` ${list.length}`)), list.map(item)) : null;
      }).filter(Boolean));
    }

    function drawPanel() {
      const sel = state.sel && prod(state.sel);
      const loose = state.nodes.filter(n => !state.edges.some(e => e.includes(n.id))).length;
      counts.textContent = `${state.nodes.length} pieces, ${state.edges.length} connections, ${loose} not connected.`;
      if (!sel) return panel.replaceChildren(h('h3', null, 'How it works'), h('ol', { class: 'clean' }, HELP.map(t => h('li', null, t))));
      const others = state.nodes.filter(n => n.id !== state.sel);
      const targets = others.filter(n => !linked(state.sel, n.id) && B.can(sel.kind, B.product(n.pid).kind));
      const links = state.edges.filter(e => e.includes(state.sel));
      const cloud = App.cloudById(sel.cloud)?.name || 'Any cloud';
      panel.replaceChildren(
        h('div', null, h('h3', { style: 'margin:0' }, sel.name), h('span', { class: 'kicker' }, `${B.label(sel.kind)} / ${cloud}`)),
        h('p', { style: 'margin:0' }, sel.desc),
        h('p', { class: 'small', style: 'margin:0' }, h('strong', null, 'Can connect to: '), partners(sel.kind)),
        h('div', { class: 'row' },
          targets.map(n => h('button', { class: 'btn small primary', onclick: () => pick(n.id) }, `Connect to ${B.product(n.pid).short}`)),
          links.map(e => {
            const other = e[0] === state.sel ? e[1] : e[0];
            return h('button', { class: 'btn small', onclick: () => { state.edges = state.edges.filter(x => x !== e); update('Connection removed.'); } }, `Disconnect ${prod(other).short}`);
          }),
          h('button', { class: 'btn small danger', onclick: remove }, 'Remove piece'),
          h('button', { class: 'btn small ghost', onclick: () => { state.sel = null; update('Selection cleared.'); } }, 'Done')));
    }

    const cloudSelect = h('select', { id: 'bld-cloud', onchange: e => { state.cloud = e.target.value; query = search.value = ''; drawPalette(); update(); } },
      App.clouds.map(c => h('option', { value: c.id, selected: c.id === state.cloud }, c.name)));
    const search = h('input', { type: 'search', id: 'bld-find', placeholder: 'Type a product name', oninput: e => { query = e.target.value; drawPalette(); } });

    el.classList.add('wide');
    App.cleanup = () => el.classList.remove('wide');
    App.append(el,
      h('section', { class: 'dialog stack' },
        h('span', { class: 'tab' }, 'Sandbox'),
        h('span', { class: 'kicker' }, 'Architecture Builder'),
        h('h1', { style: 'margin:0' }, 'Build your own system'),
        h('p', { class: 'muted', style: 'margin:0' }, 'Pick a cloud, drop its products on the board and wire them together. Only connections that work in a real architecture are allowed. Your board is saved in this browser.'),
        h('div', { class: 'row' },
          h('button', { class: 'btn', onclick: () => reset(STARTER, 'Starter system loaded.') }, 'Load starter'),
          h('button', { class: 'btn', onclick: () => reset({ nodes: [], edges: [], sel: null }, 'Board cleared. Select a product on the left to drop it on the board.') }, 'Clear board'),
          h('a', { class: 'btn ghost', href: '#/' }, 'Back to clouds'))),
      h('div', { class: 'bld' },
        h('aside', { class: 'card stack' },
          h('label', { class: 'kicker', for: 'bld-cloud' }, 'Cloud'), cloudSelect,
          h('label', { class: 'kicker', for: 'bld-find' }, 'Find a product'), search,
          palette),
        h('div', { class: 'stack' },
          h('div', { class: 'card bld-board' }, board.el,
            h('p', { class: 'muted small', style: 'margin:8px 0 0' }, 'Block color: cloud (AWS orange, Azure blue, Google Cloud green, Databricks red). Outline color: product line. Dashed ring: can connect.')),
          status, counts, panel)));
    drawPalette();
    drawPanel();
  };

  /** Card of the cloud menu that opens the builder. */
  App.builderCard = () => App.h('a', { class: 'card link accent stack cloud-card', 'data-cloud': 'builder', href: '#/builder' },
    App.sprite('gear', 80),
    App.h('h2', { style: 'margin:0' }, 'Architecture Builder'),
    App.h('p', { class: 'small', style: 'margin:0' }, 'Build your own system: drop products of any cloud on a board and connect the ones that work together.'),
    App.h('p', { class: 'muted small', style: 'margin:0' }, `${Object.keys(App.builderDesc).length} products in 4 clouds`),
    App.h('span', { class: 'btn primary' }, 'Open builder'));
})();
