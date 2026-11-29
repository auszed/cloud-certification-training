/*
 * Shared scaffold for explainer widgets: state, controls, a 160 x 100 pixel stage, aria label and readout.
 * spec: {defaults, views: {name(S, kit) => {label, readout}}, tools: {name(kit) => [controls]}}.
 */
App.xpWidget = function (stageEl, controlsEl, spec) {
  const h = App.h, f = App.pixelFont, ui = { ...spec.defaults };
  const readout = h('div', { class: 'xp-readout' }), tools = h('div', { class: 'xp-tools' });
  controlsEl.append(tools, readout);

  const kit = {
    ui,
    /** Button group that sets ui[key]. */
    seg: (label, key, options) => h('div', { class: 'xp-seg', role: 'group', 'aria-label': label },
      h('span', { class: 'xp-label' }, label),
      options.map(([v, text]) => h('button', {
        class: `btn small${ui[key] === v ? ' primary' : ''}`, 'aria-pressed': String(ui[key] === v), 'data-k': key, 'data-v': String(v),
        onclick: () => { ui[key] = v; refresh(); tools.querySelector(`[data-k="${key}"][data-v="${v}"]`).focus(); },
      }, text))),
    /** Range input that sets ui[key] and redraws. */
    slider: (label, key, min, max, step, fmt = String) => {
      const out = h('output', null, fmt(ui[key]));
      return h('label', { class: 'xp-slider' }, h('span', { class: 'xp-label' }, label),
        h('input', { type: 'range', min, max, step, value: ui[key], 'data-k': key,
          oninput: e => { ui[key] = Number(e.target.value); out.textContent = fmt(ui[key]); st.redraw(); } }),
        out);
    },
    /** A 13 px tall box with centered pixel text. */
    labelBox: (S, x, y, w, text, line = 'line', fill = 'surface2') => {
      S.box(x, y, w, 13, fill, line);
      S.text(text, x + Math.floor((w - f.width(text)) / 2), y + 3, 'text');
    },
    /** Pixel text aligned to the right edge. */
    right: (S, text, y, c) => S.text(text, 158 - f.width(text), y, c),
    dashed: (S, x, y, w, ht, c) => {
      for (let i = 0; i < w; i += 4) { S.rect(x + i, y, 2, 1, c); S.rect(x + i, y + ht - 1, 2, 1, c); }
      for (let j = 0; j < ht; j += 4) { S.rect(x, y + j, 1, 2, c); S.rect(x + w - 1, y + j, 1, 2, c); }
    },
    /** Horizontal bar of value / max over width w; returns its pixel width. */
    bar: (S, x, y, w, ht, value, max, c) => {
      const bw = Math.max(value > 0 ? 1 : 0, Math.round((Math.min(value, max) / max) * w));
      if (bw) S.rect(x, y, bw, ht, c);
      return bw;
    },
    p: (...kids) => h('p', null, kids.map(k => (typeof k === 'string' ? App.rich(k) : k))),
  };

  function draw(S) {
    S.clear('surface');
    const out = spec.views[ui.view](S, kit);
    S.canvas.setAttribute('aria-label', out.label);
    App.fill(readout, out.readout);
  }
  function refresh() {
    tools.replaceChildren(...(spec.tools[ui.view] ? spec.tools[ui.view](kit) : []));
    st.redraw();
  }

  const st = App.pixel.stage(stageEl, 160, 100, draw);
  return {
    show(state) { Object.assign(ui, spec.defaults, state); refresh(); },
    destroy() { st.destroy(); },
  };
};
