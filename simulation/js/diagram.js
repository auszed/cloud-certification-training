/* Diagrams (flow, decision, compare) with optional correct/wrong highlighting. */
App.diagram = {
  /** Resolve a visual: inline spec, or {use: id, ...overrides} pointing at a shared visual. */
  resolve(visual) {
    return visual.use ? { ...App.visuals[visual.use], ...visual } : visual;
  },

  /**
   * Render a spec. marks = {ok: Set of ids, bad: Set of ids, ghosts: [{label, note}]}.
   * Ghosts are wrong answers that are not part of the diagram; flows show them under the focus step.
   */
  render(spec, marks) {
    const m = { ok: new Set(), bad: new Set(), ghosts: [], ...marks };
    const h = App.h;
    const body = this[spec.kind](spec, m);
    const marked = m.ok.size + m.bad.size + m.ghosts.length > 0;
    return h('div', { class: 'dg' },
      spec.title && h('div', { class: 'dg-title' }, spec.title),
      body,
      spec.kind !== 'flow' && m.ghosts.length > 0 && h('div', { class: 'dg-ghosts' }, m.ghosts.map(g => this.ghost(g))),
      spec.caption && h('div', { class: 'muted small', style: 'margin-top:8px' }, App.rich(spec.caption)),
      marked && h('div', { class: 'dg-legend' },
        h('span', null, h('i', { style: 'background:var(--ok)' }), 'Correct answer'),
        h('span', null, h('i', { style: 'background:var(--bad)' }), 'Your answer'),
        spec.kind === 'flow' && h('span', null, h('i', { style: 'border:1.5px dashed var(--accent)' }), 'Step the question is about'),
        spec.kind === 'decision' && h('span', null, h('i', { style: 'background:var(--ok);height:3px' }), 'Path to the correct answer')));
  },

  stateClass(id, m) {
    if (m.ok.has(id)) return 'ok';
    if (m.bad.has(id)) return 'bad';
    return '';
  },

  flow(spec, m) {
    const h = App.h;
    const cols = [];
    spec.nodes.forEach((n, i) => {
      if (i) cols.push(h('div', { class: 'dg-arrow' }, App.icon('arrow')));
      const state = this.stateClass(n.id, m);
      const focus = n.id === spec.focus;
      cols.push(h('div', { class: 'dg-col' },
        state && h('span', { class: `dg-tag ${state}` }, state === 'ok' ? 'Correct' : 'Your answer'),
        h(n.href ? 'a' : 'div', { class: `dg-node ${state} ${focus && !state ? 'focus' : ''}`, href: n.href }, n.label,
          n.sub && h('div', { class: 'small muted', style: 'font-weight:400' }, n.sub)),
        focus && m.ghosts.map(g => this.ghost(g))));
    });
    return h('div', { class: 'dg-flow' }, cols);
  },

  /** A wrong answer that is not drawn in the diagram: shown in red with its note. */
  ghost(g) {
    const h = App.h;
    return h('div', { class: 'dg-ghost' },
      h('span', { class: 'dg-tag bad' }, 'Your answer'),
      h('div', { class: 'dg-node bad' }, g.label),
      g.note && h('div', null, g.note));
  },

  decision(spec, m) {
    const h = App.h;
    const onPath = node => (node.leaf ? m.ok.has(node.id) : this.branches(node).some(b => onPath(b.to)));
    const draw = node => {
      if (node.leaf) {
        const state = this.stateClass(node.id, m);
        return h('span', null,
          h('span', { class: `dg-leaf ${state}` }, node.leaf),
          state && h('span', { class: `dg-tag ${state}`, style: 'margin-left:8px' }, state === 'ok' ? 'Correct' : 'Your answer'),
          node.sub && h('div', { class: 'small muted', style: 'margin:2px 0 0 4px' }, node.sub));
      }
      return h('span', null, h('span', { class: 'dg-q' }, node.q),
        h('ul', null, this.branches(node).map(b => h('li', { class: onPath(b.to) ? 'on' : '' },
          h('span', { class: 'dg-branch' }, b.label), draw(b.to)))));
    };
    return h('div', { class: 'dg-tree' }, h('ul', null, h('li', null, draw(spec.root))));
  },

  branches(node) {
    return node.branches || [{ label: 'Yes', to: node.yes }, { label: 'No', to: node.no }];
  },

  compare(spec, m) {
    const h = App.h;
    const cls = spec.columns.map(c => {
      const s = this.stateClass(c.id, m);
      return s ? `col-${s}` : '';
    });
    return h('table', { class: 'dg-compare' },
      h('tr', null, h('th', null, ''), spec.columns.map((c, i) => h('th', { class: cls[i] }, c.label,
        cls[i] && h('div', { class: `dg-tag ${cls[i].slice(4)}` }, cls[i] === 'col-ok' ? 'Correct' : 'Your answer')))),
      spec.rows.map(r => h('tr', { class: r.key ? 'key' : '' },
        h('th', null, r.label), r.cells.map((c, i) => h('td', { class: cls[i] }, App.rich(c))))));
  },
};
