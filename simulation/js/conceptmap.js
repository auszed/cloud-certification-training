/* Concept map: every explainer as a node (written or planned), one lane per domain, edges from `links`. */
const MAP = { lane: 240, node: 208, nodeH: 60, row: 80, head: 34, pad: 16 };
const LINK_KINDS = {
  needs: { label: 'Read first', color: 'var(--accent)' },
  vs: { label: 'Compare with', color: 'var(--warn)' },
  next: { label: 'Read next', color: 'var(--ok)' },
};

/** Written explainers and placeholders in one list; placeholders carry planned: true. */
App.allConcepts = () => [...App.explainers, ...App.explainerStubs.map(s => ({ ...s, planned: true }))];

/** Edges touching one concept, seen from it. An incoming `needs` reads as `next`, and the reverse. */
App.conceptLinks = function (id) {
  const flip = { needs: 'next', next: 'needs', vs: 'vs' };
  const all = App.allConcepts();
  const out = (all.find(c => c.id === id).links || []).map(l => ({ ...l }));
  const incoming = all.flatMap(c => (c.links || []).filter(l => l.to === id).map(l => ({ to: c.id, kind: flip[l.kind], why: l.why })));
  return [...out, ...incoming];
};

/** Node positions: lane = domain, row = order inside the domain (written ones first). */
function mapLayout(concepts) {
  const pos = {}, rows = { 1: 0, 2: 0, 3: 0, 4: 0 };
  concepts.forEach(c => {
    const r = rows[c.domain]++;
    pos[c.id] = { x: MAP.pad + (c.domain - 1) * MAP.lane, y: MAP.head + r * MAP.row };
  });
  return { pos, height: MAP.head + Math.max(...Object.values(rows)) * MAP.row };
}

/**
 * A stepped line between two nodes. Each edge gets its own track (t) so lines in one gutter stay apart.
 * Same lane: out and back through the right gutter. Other lanes: down the source gutter, across the
 * gap above the target row, down the target gutter.
 */
function mapEdge(a, b, t) {
  const midY = y => y + MAP.nodeH / 2, off = 5 + (t % 6) * 4;
  if (a.x === b.x) {
    const gx = a.x + MAP.node + off;
    return `M${a.x + MAP.node} ${midY(a.y)}H${gx}V${midY(b.y)}H${b.x + MAP.node + 2}`;
  }
  const right = b.x > a.x;
  const sx = right ? a.x + MAP.node : a.x, tx = right ? b.x : b.x + MAP.node;
  const g1 = right ? sx + off : sx - off, g2 = right ? tx - off : tx + off;
  const gapY = b.y - 6 - (t % 3) * 4;
  return `M${sx} ${midY(a.y)}H${g1}V${gapY}H${g2}V${midY(b.y)}H${right ? tx - 2 : tx + 2}`;
}

/** Arrowheads, one per link kind. */
function mapMarkers(ns) {
  const defs = document.createElementNS(ns, 'defs');
  for (const [k, v] of Object.entries(LINK_KINDS)) {
    const m = document.createElementNS(ns, 'marker');
    for (const [a, val] of Object.entries({ id: `cm-arrow-${k}`, viewBox: '0 0 6 6', refX: 5, refY: 3, markerWidth: 9, markerHeight: 9, markerUnits: 'userSpaceOnUse', orient: 'auto' })) m.setAttribute(a, val);
    m.innerHTML = `<path d="M0 0L6 3L0 6z" style="fill:${v.color}"/>`;
    defs.append(m);
  }
  return defs;
}

/** Hovering or focusing a node highlights its own edges and fades the rest. */
function mapFocus(canvas) {
  const set = id => {
    canvas.classList.toggle('focus', !!id);
    canvas.querySelectorAll('.cm-edge').forEach(p => p.classList.toggle('on', p.dataset.a === id || p.dataset.b === id));
  };
  canvas.querySelectorAll('.cm-node').forEach(n => {
    for (const ev of ['mouseenter', 'focus']) n.addEventListener(ev, () => set(n.dataset.id));
    for (const ev of ['mouseleave', 'blur']) n.addEventListener(ev, () => set(null));
  });
}

function mapNode(c, p) {
  const h = App.h, style = `left:${p.x}px;top:${p.y}px;width:${MAP.node}px;height:${MAP.nodeH}px;--dc:var(--d${c.domain})`;
  if (c.planned) {
    return h('div', { class: 'cm-node planned', style, title: `Planned: ${c.title}`, 'data-id': c.id },
      h('span', { class: 'cm-title' }, c.title), h('span', { class: 'cm-status' }, 'Planned'));
  }
  return h('a', { class: 'cm-node', style, href: `#/explain/${c.id}`, 'data-id': c.id },
    App.sprite(c.sprite, 24, c.domain),
    h('span', null, h('span', { class: 'cm-title' }, c.title), h('span', { class: 'cm-status' }, App.explainStatus(c))));
}

/** The map: lane headers, edges drawn first, nodes on top, and a legend. */
App.conceptMap = function () {
  const h = App.h, ns = 'http://www.w3.org/2000/svg';
  const concepts = App.allConcepts().sort((a, b) => a.domain - b.domain || !!a.planned - !!b.planned);
  const { pos, height } = mapLayout(concepts);
  const width = MAP.pad * 2 + 4 * MAP.lane - (MAP.lane - MAP.node);
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', width);
  svg.setAttribute('height', height);
  svg.setAttribute('aria-hidden', 'true');
  svg.append(mapMarkers(ns));
  let t = 0;
  const seen = new Set();
  concepts.forEach(c => (c.links || []).forEach(l => {
    const pair = [c.id, l.to].sort().join('|');
    if (seen.has(pair)) return;
    seen.add(pair);
    const path = document.createElementNS(ns, 'path');
    const [from, to] = l.kind === 'needs' ? [l.to, c.id] : [c.id, l.to];
    path.setAttribute('d', mapEdge(pos[from], pos[to], t++));
    path.setAttribute('class', `cm-edge ${l.kind}`);
    if (l.kind !== 'vs') path.setAttribute('marker-end', `url(#cm-arrow-${l.kind})`);
    path.dataset.a = c.id;
    path.dataset.b = l.to;
    svg.append(path);
  }));
  const canvas = h('div', { class: 'cm-canvas', style: `width:${width}px;height:${height}px` },
    svg,
    App.guide.domains.map(d => h('div', { class: 'cm-lane', style: `left:${MAP.pad + (d.id - 1) * MAP.lane}px;width:${MAP.node}px` },
      h('span', { class: `badge d${d.id}` }, `Domain ${d.id}`))),
    concepts.map(c => mapNode(c, pos[c.id])));
  mapFocus(canvas);
  return h('div', { class: 'card cm' },
    h('div', { class: 'cm-scroll' }, canvas),
    h('p', { class: 'muted small' }, 'Arrows show reading order. Dashed lines join concepts the exam asks you to compare. Hover a node to trace its links.'),
    h('div', { class: 'dg-legend' },
      Object.entries(LINK_KINDS).map(([k, v]) => h('span', null, h('i', { style: `background:${v.color};height:3px` }), v.label)),
      h('span', null, h('i', { style: 'border:2px dashed var(--muted)' }), 'Planned')));
};

/** Chips for the concepts around one explainer, grouped by how they relate. */
App.conceptStrip = function (e) {
  const h = App.h, all = App.allConcepts(), links = App.conceptLinks(e.id);
  const groups = Object.entries(LINK_KINDS).map(([kind, v]) => [v.label, links.filter(l => l.kind === kind)]).filter(([, ls]) => ls.length);
  return links.length > 0 && h('section', { class: 'xp-block' },
    h('h2', null, 'Connected concepts'),
    groups.map(([label, ls]) => h('div', { class: 'cm-group' },
      h('div', { class: 'cat' }, label),
      h('div', { class: 'chips' }, ls.map(l => {
        const c = all.find(x => x.id === l.to);
        const tag = c.planned ? 'span' : 'a';
        return h(tag, { class: `chip cm-chip ${c.planned ? 'planned' : ''}`, href: !c.planned && `#/explain/${c.id}`, style: `--dc:var(--d${c.domain})` },
          h('strong', null, c.title), c.planned && h('span', { class: 'cm-status' }, ' Planned'),
          l.why && h('span', { class: 'muted small' }, l.why));
      })))));
};
