/* Architecture Builder board: a 10 x 10 isometric floor drawn in SVG, with pieces you drag from cell to cell. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const G = 10, HW = 45.25, HH = 22.63, OX = 480, OY = 290, W = 960, H = 540;

  function el(tag, attrs = {}, ...kids) {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null) e.setAttribute(k, v);
    e.append(...kids.flat().filter(Boolean));
    return e;
  }
  /** Screen point of a grid position; a cell center is at c + 0.5, r + 0.5. */
  const pt = (c, r) => [OX + (c - r) * HW, OY + (c + r - G) * HH];
  const center = n => pt(n.c + 0.5, n.r + 0.5);
  const shade = (hex, pct) => `color-mix(in srgb, ${hex} ${pct}%, black)`;
  const poly = (points, fill) => el('polygon', { points, fill });

  /** Shapes around a footprint center at (24, 37): body faces in the cloud color. */
  const SHAPES = {
    box: b => [poly('2,15 24,26 24,48 2,37', shade(b, 78)), poly('24,26 46,15 46,37 24,48', shade(b, 60)), poly('24,4 46,15 24,26 2,15', b)],
    slab: b => [poly('2,29 24,40 24,48 2,37', shade(b, 78)), poly('24,40 46,29 46,37 24,48', shade(b, 60)), poly('24,18 46,29 24,40 2,29', b)],
    tile: b => [poly('2,34 24,45 24,48 2,37', shade(b, 78)), poly('24,45 46,34 46,37 24,48', shade(b, 60)), poly('24,23 46,34 24,45 2,34', b)],
    cyl: b => [el('path', { d: 'M6 15V37A18 9 0 0 0 42 37V15Z', fill: shade(b, 78) }), el('ellipse', { cx: 24, cy: 15, rx: 18, ry: 9, fill: b })],
    users: b => [[15, 28, 7], [32, 25, 7], [24, 38, 8]].map(([cx, cy, r]) => el('circle', { cx, cy, r, fill: b })),
  };

  function floor() {
    const line = (a, b) => el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1] });
    const lines = [];
    for (let i = 0; i <= G; i++) lines.push(line(pt(i, 0), pt(i, G)), line(pt(0, i), pt(G, i)));
    return el('g', { class: 'bld-floor' }, poly([pt(0, 0), pt(G, 0), pt(G, G), pt(0, G)].map(p => p.join(',')).join(' ')), lines);
  }

  /** Name tag above a piece: product icon and short name. */
  function tag(p, top) {
    const hasIcon = p.id !== 'users', w = p.short.length * 6.7 + (hasIcon ? 28 : 12);
    const tile = hasIcon && App.cloudById(p.cloud).iconTile;
    return el('g', { class: 'bld-tag', transform: `translate(${24 - w / 2} ${top})` },
      el('rect', { width: w, height: 20 }),
      tile && el('rect', { x: 3, y: 3, width: 14, height: 14, fill: '#fff' }),
      hasIcon && el('image', { href: App.iconUrl(p.id), x: 3, y: 3, width: 14, height: 14 }),
      el('text', { x: hasIcon ? 22 : 6, y: 14 }, p.short));
  }

  function piece(n, mark) {
    const B = App.builder, p = B.product(n.pid), shape = B.KINDS[p.kind][1], [x, y] = center(n);
    const ring = mark.sel || mark.target;
    return el('g', {
      class: `bld-piece${mark.sel ? ' sel' : ''}${mark.faded ? ' faded' : ''}${mark.dragging ? ' dragging' : ''}`,
      'data-id': n.id, tabindex: 0, role: 'button', 'aria-label': `${p.name}, ${B.label(p.kind)}`,
      transform: `translate(${x - 24} ${y - 37})`,
    },
      ring && el('ellipse', { class: 'bld-ring', cx: 24, cy: 37, rx: 31, ry: 15.5, 'stroke-dasharray': mark.target ? '5 5' : null }),
      el('g', { stroke: p.color, 'stroke-width': 2, 'stroke-linejoin': 'round' }, SHAPES[shape](B.CLOUD_COLORS[p.cloud])),
      tag(p, shape === 'box' || shape === 'cyl' ? -22 : -6));
  }

  /**
   * The board for a state {nodes, edges, sel}. on.pick(id) is a tap on a piece, on.move(id, c, r) a drop on a free cell,
   * on.back(id) a drop anywhere else, on.remove() the Delete key.
   */
  App.builderBoard = function (state, on) {
    const svg = el('svg', { class: 'bld-svg', viewBox: `0 0 ${W} ${H}`, tabindex: 0, role: 'group', 'aria-label': 'Architecture board, 10 by 10 cells' });
    let drag = null;

    const taken = (c, r, except) => state.nodes.some(n => n.id !== except && n.c === c && n.r === r);
    const linked = (a, b) => state.edges.some(e => (e[0] === a && e[1] === b) || (e[0] === b && e[1] === a));

    function draw() {
      const B = App.builder, sel = state.nodes.find(n => n.id === state.sel);
      const kind = n => B.product(n.pid).kind;
      const at = n => (drag?.inside && drag.id === n.id ? { ...n, c: drag.c, r: drag.r } : n);
      const shown = state.nodes.map(at).sort((a, b) => (a.c + a.r) - (b.c + b.r));
      const byId = Object.fromEntries(shown.map(n => [n.id, n]));
      const edges = state.edges.map(([a, b]) => {
        const p1 = center(byId[a]), p2 = center(byId[b]);
        return el('line', { class: `bld-edge${sel && a !== sel.id && b !== sel.id ? ' faded' : ''}`, x1: p1[0], y1: p1[1] - 10, x2: p2[0], y2: p2[1] - 10 });
      });
      const drop = drag?.inside && el('polygon', {
        class: `bld-drop${taken(drag.c, drag.r, drag.id) ? ' taken' : ''}`,
        points: [[0, 0], [1, 0], [1, 1], [0, 1]].map(([dc, dr]) => pt(drag.c + dc, drag.r + dr).join(',')).join(' '),
      });
      const pieces = shown.map(n => {
        const isSel = sel?.id === n.id, isLinked = !!sel && !isSel && linked(sel.id, n.id);
        const target = !!sel && !isSel && !isLinked && B.can(kind(sel), kind(n));
        return piece(n, { sel: isSel, target, faded: !!sel && !isSel && !isLinked && !target, dragging: drag?.moved && drag.id === n.id });
      });
      svg.replaceChildren(floor(), ...[drop].filter(Boolean), ...edges, ...pieces);
    }

    /** Grid cell under a pointer event. */
    function cellAt(ev) {
      const box = svg.getBoundingClientRect(), k = W / box.width;
      const u = ((ev.clientX - box.left) * k - OX) / HW, v = ((ev.clientY - box.top) * k + 8 - OY) / HH + G;
      return { c: Math.floor((u + v) / 2), r: Math.floor((v - u) / 2) };
    }

    svg.addEventListener('pointerdown', ev => {
      const g = ev.target.closest('[data-id]');
      if (!g) return;
      drag = { id: g.dataset.id, x: ev.clientX, y: ev.clientY, moved: false };
      svg.setPointerCapture(ev.pointerId);
      svg.focus();
    });
    svg.addEventListener('pointermove', ev => {
      if (!drag || (!drag.moved && Math.hypot(ev.clientX - drag.x, ev.clientY - drag.y) < 5)) return;
      const { c, r } = cellAt(ev);
      if (drag.moved && drag.c === c && drag.r === r) return;
      Object.assign(drag, { moved: true, c, r, inside: c >= 0 && c < G && r >= 0 && r < G });
      draw();
    });
    svg.addEventListener('pointerup', () => {
      const d = drag;
      drag = null;
      if (!d) return;
      if (!d.moved) on.pick(d.id);
      else if (d.inside && !taken(d.c, d.r, d.id)) on.move(d.id, d.c, d.r);
      else on.back(d.id);
    });
    svg.addEventListener('pointercancel', () => { drag = null; draw(); });
    svg.addEventListener('keydown', ev => {
      const id = ev.target.closest('[data-id]')?.dataset.id;
      if (ev.key === 'Delete' || ev.key === 'Backspace') { ev.preventDefault(); on.remove(); svg.focus(); }
      else if (id && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); on.pick(id); svg.querySelector(`[data-id="${id}"]`).focus(); }
    });

    draw();
    return { el: svg, draw, size: G };
  };
})();
