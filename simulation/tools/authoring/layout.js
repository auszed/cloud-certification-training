async (project) => {
  const hit = (a, b) => a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 2 && b.top < a.bottom - 2;
  const union = rs => rs.reduce((u, r) => ({ left: Math.min(u.left, r.left), top: Math.min(u.top, r.top), right: Math.max(u.right, r.right), bottom: Math.max(u.bottom, r.bottom) }));
  App.store.save = () => {}; App.store.send = () => {};
  const i = App.projects.findIndex(x => x.id === project.id);
  if (i < 0) App.projects.push(project); else App.projects[i] = project;
  const p = project, view = document.querySelector('#view');
  const draw = async n => { view.replaceChildren(); App.projectPage(view, p, n); await new Promise(r => requestAnimationFrame(() => r())); };
  const measure = n => {
    const out = [];
    const nodes = [...document.querySelectorAll('.iso-node')].map(g => ({ id: g.dataset.id,
      shape: union([...g.children].filter(c => c.tagName !== 'text' && !c.classList.contains('iso-ring')).map(c => c.getBoundingClientRect())),
      labels: [...g.querySelectorAll('.iso-label, .iso-sub')].map(t => t.getBoundingClientRect()) }));
    const canvas = document.querySelector('.pj-canvas').getBoundingClientRect();
    const svg = document.querySelector('svg.iso').getBoundingClientRect();
    const zones = [...document.querySelectorAll('.iso-zone-label')].map(z => ({ t: z.textContent, b: z.getBoundingClientRect() }));
    for (const e of document.querySelectorAll('.pj-callout, .pj-cheat')) {
      const box = e.getBoundingClientRect(), kind = e.classList.contains('pj-cheat') ? 'cheat' : 'callout';
      for (const nd of nodes) if ([nd.shape, ...nd.labels].some(b => hit(box, b))) out.push(`${n}: ${kind} covers ${nd.id}`);
      for (const z of zones) if (hit(box, z.b)) out.push(`${n}: ${kind} covers zone ${z.t}`);
      if (box.left < canvas.left || box.right > canvas.right || box.top < canvas.top || box.bottom > canvas.bottom) out.push(`${n}: ${kind} leaves the canvas`);
    }
    for (const a of nodes) for (const b of nodes) if (a !== b) for (const l of a.labels) if ([b.shape, ...b.labels].some(x => hit(l, x))) out.push(`${n}: label of ${a.id} hits ${b.id}`);
    zones.forEach((z, k) => {
      for (const nd of nodes) if ([nd.shape, ...nd.labels].some(b => hit(z.b, b))) out.push(`${n}: zone ${k} hits ${nd.id}`);
      if (z.b.left < canvas.left || z.b.right > canvas.right || z.b.top < canvas.top) out.push(`${n}: zone ${k} leaves the canvas`);
      zones.forEach((y, j) => { if (j > k && hit(z.b, y.b)) out.push(`${n}: zone ${k} hits zone ${j}`); });
    });
    for (const nd of nodes) for (const l of nd.labels) if (l.left < svg.left || l.right > svg.right || l.bottom > svg.bottom) out.push(`${n}: label of ${nd.id} leaves the frame`);
    return out;
  };
  // Zone labels: try positions along the edge until none hits a block.
  for (let k = 0; k < p.zones.length; k++) {
    for (const at of [0.5, 0.4, 0.3, 0.2, 0.1, 0.02, 0.6, 0.7, 0.8]) {
      p.zones[k].labelAt = at;
      await draw(2);
      if (!measure(2).some(m => m.includes(`zone ${k} `))) break;
    }
  }
  const all = [];
  for (let n = 1; n <= p.scenes.length; n++) {
    await draw(n);
    let bad = measure(n);
    const c = p.scenes[n - 1].callout;
    if (c && bad.some(m => m.includes('callout'))) {
      let best = [c.side, bad];
      for (const side of ['bottom', 'right', 'left', 'top']) {
        c.side = side;
        await draw(n);
        const b = measure(n);
        if (b.length < best[1].length) best = [side, b];
        if (!b.length) break;
      }
      [c.side, bad] = best;
    }
    all.push(...bad);
  }
  return { problems: [...new Set(all)], project: p };
}
