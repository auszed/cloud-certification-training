/* Isometric SVG primitives for project scenes: zones, service blocks, connectors and moving flow dots. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const HX = 34, HY = 17;
  const FLOW_COLORS = { request: 'var(--d2)', response: 'var(--ok)', private: 'var(--mark)', retrieval: 'var(--d1)', ingest: 'var(--d4)', logs: 'var(--muted)', alert: 'var(--bad)' };

  /** Grid coordinates to screen coordinates (2:1 isometric); z lifts a point up. */
  const pt = (gx, gy, z = 0) => [(gx - gy) * HX, (gx + gy) * HY - z];
  const tone = t => (t.startsWith('#') ? t : `var(--${t === 'accent' ? 'mark' : t})`);
  const mix = (t, other, pct) => `color-mix(in srgb, ${tone(t)} ${pct}%, ${other})`;

  function el(tag, attrs = {}, ...kids) {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null) e.setAttribute(k, v);
    e.append(...kids.flat().filter(Boolean));
    return e;
  }
  const poly = (pts, fill, stroke) => el('polygon', { points: pts.map(p => p.join(',')).join(' '), fill, stroke, 'stroke-width': 1, 'stroke-linejoin': 'round' });

  /** A box of half-size a and height ht standing on (gx, gy): top, left and right faces. */
  function box(gx, gy, a, ht, t) {
    const c = (dx, dy, z) => pt(gx + dx, gy + dy, z), edge = mix(t, 'black', 55);
    return [
      poly([c(-a, a, 0), c(a, a, 0), c(a, a, ht), c(-a, a, ht)], mix(t, 'white', 78), edge),
      poly([c(a, -a, 0), c(a, a, 0), c(a, a, ht), c(a, -a, ht)], tone(t), edge),
      poly([c(-a, -a, ht), c(a, -a, ht), c(a, a, ht), c(-a, a, ht)], mix(t, 'white', 55), edge),
    ];
  }

  function cylinder(x, y, rx, ht, t) {
    const ry = rx / 2, edge = mix(t, 'black', 55);
    return [
      el('path', { d: `M${x - rx} ${y - ht}V${y}A${rx} ${ry} 0 0 0 ${x + rx} ${y}V${y - ht}Z`, fill: tone(t), stroke: edge }),
      el('ellipse', { cx: x, cy: y - ht, rx, ry, fill: mix(t, 'white', 55), stroke: edge }),
    ];
  }

  function person(x, y, t) {
    const edge = mix(t, 'black', 55);
    return [
      el('rect', { x: x - 5, y: y - 22, width: 10, height: 18, rx: 5, fill: mix(t, 'white', 70), stroke: edge }),
      el('circle', { cx: x, cy: y - 28, r: 5, fill: mix(t, 'white', 70), stroke: edge }),
    ];
  }

  /** Shape drawers: each returns SVG nodes for a block standing on its grid point. */
  const SHAPES = {
    cube: (n, t) => box(n.at[0], n.at[1], 0.42, 40, t),
    slab: (n, t) => box(n.at[0], n.at[1], 0.45, 14, t),
    stack: (n, t) => [0, 9, 18].flatMap(z => box(n.at[0], n.at[1], 0.4, 6, t).map(f => { f.setAttribute('transform', `translate(0 ${-z})`); return f; })),
    cylinder: (n, t) => { const [x, y] = pt(...n.at); return cylinder(x, y, 24, 30, t); },
    disc: (n, t) => { const [x, y] = pt(...n.at); return cylinder(x, y, 26, 9, t); },
    globe: (n, t) => {
      const [x, y] = pt(...n.at), edge = mix(t, 'black', 55);
      return [
        el('ellipse', { cx: x, cy: y, rx: 20, ry: 8, fill: 'var(--shade)', opacity: 0.6 }),
        el('circle', { cx: x, cy: y - 24, r: 20, fill: mix(t, 'white', 60), stroke: edge }),
        el('ellipse', { cx: x, cy: y - 24, rx: 8, ry: 20, fill: 'none', stroke: edge }),
        el('path', { d: `M${x - 20} ${y - 24}H${x + 20}`, stroke: edge }),
      ];
    },
    shield: (n, t) => {
      const [x, y] = pt(...n.at), edge = mix(t, 'black', 55);
      return [
        el('ellipse', { cx: x, cy: y, rx: 18, ry: 7, fill: 'var(--shade)', opacity: 0.6 }),
        el('path', { d: `M${x} ${y - 44}L${x + 16} ${y - 38}V${y - 22}C${x + 16} ${y - 12} ${x + 8} ${y - 6} ${x} ${y - 2}C${x - 8} ${y - 6} ${x - 16} ${y - 12} ${x - 16} ${y - 22}V${y - 38}Z`, fill: mix(t, 'white', 55), stroke: edge }),
        el('path', { d: `M${x - 6} ${y - 24}l5 5l9 -10`, fill: 'none', stroke: edge, 'stroke-width': 2 }),
      ];
    },
    users: (n, t) => { const [x, y] = pt(...n.at); return [-16, 0, 16].flatMap(dx => person(x + dx, y + (dx ? 4 : 0), t)); },
  };

  /** A product icon standing upright on a platform in its category color. */
  function iconBlock(n, id) {
    const [x, y] = pt(...n.at), size = 40, top = 8;
    return [
      ...box(n.at[0], n.at[1], 0.5, top, App.productIcons[id].color),
      App.cloudById(App.productIcons[id].cloud).iconTile && el('rect', { x: x - size / 2, y: y - top - size, width: size, height: size, fill: '#fff' }),
      el('image', { href: App.iconUrl(id), x: x - size / 2, y: y - top - size, width: size, height: size, class: 'iso-icon' }),
    ];
  }

  /** Screen point where connectors and dots meet a node. */
  const anchor = n => pt(n.at[0], n.at[1], 12);

  function zone(z) {
    const [x0, y0] = z.from, [x1, y1] = z.to;
    const corners = [pt(x0, y0), pt(x1, y0), pt(x1, y1), pt(x0, y1)];
    const [lx, ly] = pt(x0 + (x1 - x0) * (z.labelAt ?? 0.45), y0);
    return el('g', { class: 'iso-zone' },
      el('polygon', { points: corners.map(p => p.join(',')).join(' '), fill: mix(z.tone, 'transparent', 7), stroke: tone(z.tone), 'stroke-dasharray': '6 5', 'stroke-width': 1.5 }),
      el('text', { x: lx + 6, y: ly - 6, fill: tone(z.tone), class: 'iso-zone-label' }, z.label));
  }

  function nodeGroup(n, state) {
    const [x, y] = pt(...n.at), icon = App.nodeIcon(n), dy = icon ? 30 : 24;
    const cls = ['iso-node', state.dim ? 'dim' : '', state.focus ? 'focus' : '', state.picked ? 'picked' : ''].join(' ');
    const g = el('g', { class: cls, 'data-id': n.id, tabindex: 0, role: 'button', 'aria-pressed': String(Boolean(state.picked)), 'aria-label': `${n.label}, ${n.sub}: show details` },
      state.focus ? el('ellipse', { cx: x, cy: y, rx: 40, ry: 20, class: 'iso-ring' }) : null,
      icon ? iconBlock(n, icon) : SHAPES[n.shape](n, n.tone),
      el('text', { x, y: y + dy, class: 'iso-label' }, n.label),
      el('text', { x, y: y + dy + 13, class: 'iso-sub' }, n.sub));
    return g;
  }

  /** Path string through the anchors of a flow's nodes. */
  const flowPath = (f, byId) => f.path.map((id, i) => `${i ? 'L' : 'M'}${anchor(byId[id]).join(' ')}`).join('');

  function dots(f, byId, speed) {
    const d = flowPath(f, byId), color = FLOW_COLORS[f.kind];
    const len = f.path.slice(1).reduce((s, id, i) => s + Math.hypot(...anchor(byId[id]).map((v, k) => v - anchor(byId[f.path[i]])[k])), 0);
    const dur = Math.max(1.5, len / 90) / speed;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    return el('g', { class: 'iso-flow', 'data-flow': f.id },
      el('path', { d, fill: 'none', stroke: color, 'stroke-width': 2, opacity: 0.35 }),
      [0, 1, 2].map(i => {
        if (still) {
          const a = anchor(byId[f.path[i % (f.path.length - 1)]]), b = anchor(byId[f.path[i % (f.path.length - 1) + 1]]);
          return el('circle', { r: 4, fill: color, cx: (a[0] + b[0]) / 2, cy: (a[1] + b[1]) / 2 });
        }
        return el('circle', { r: 4, fill: color },
          el('animateMotion', { path: d, dur: `${dur}s`, begin: `-${(i * dur) / 3}s`, repeatCount: 'indefinite' }));
      }));
  }

  /** Bounding box of every node and zone, so the frame stays still from scene to scene. */
  function frame(p) {
    const pts = [...p.nodes.map(n => pt(...n.at)), ...p.zones.flatMap(z => [pt(...z.from), pt(z.to[0], z.from[1]), pt(...z.to), pt(z.from[0], z.to[1])])];
    const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]);
    const x = Math.min(...xs) - 70, y = Math.min(...ys) - 70;
    return [x, y, Math.max(...xs) + 70 - x, Math.max(...ys) + 60 - y];
  }

  App.iso = {
    pt, frame, FLOW_COLORS,

    /** The SVG for one scene: zones, connectors, active flows, then nodes from back to front. */
    render(p, scene, speed = 1, picked = null) {
      const byId = Object.fromEntries(p.nodes.map(n => [n.id, n]));
      const shown = new Set(scene.show === 'all' ? p.nodes.map(n => n.id) : scene.show);
      const focus = new Set(scene.focus || []);
      const pairs = new Set();
      p.flows.forEach(f => f.path.slice(1).forEach((id, i) => {
        if (shown.has(id) && shown.has(f.path[i])) pairs.add([f.path[i], id].sort().join('|'));
      }));
      const [vx, vy, vw, vh] = frame(p);
      return el('svg', { viewBox: `${vx} ${vy} ${vw} ${vh}`, class: 'iso', role: 'img' },
        p.zones.map(zone),
        [...pairs].map(k => { const [a, b] = k.split('|').map(id => anchor(byId[id])); return el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 'iso-edge' }); }),
        p.flows.filter(f => scene.flows.includes(f.id)).map(f => dots(f, byId, speed)),
        p.nodes.filter(n => shown.has(n.id)).sort((a, b) => a.at[0] + a.at[1] - (b.at[0] + b.at[1]))
          .map(n => nodeGroup(n, { focus: focus.has(n.id), dim: focus.size > 0 && !focus.has(n.id), picked: n.id === picked })));
    },
  };
})();
