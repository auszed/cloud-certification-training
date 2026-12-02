/* Pixel art helpers: SVG pixel titles, the h1 watcher, and a canvas stage that stays crisp at any zoom. */
App.pixel = {
  /** SVG path data with one 1-pixel-high rectangle per run [x, y, length], shifted by dx, dy. */
  path(runs, dx = 0, dy = 0) {
    return runs.map(([x, y, n]) => `M${x + dx} ${y + dy}h${n}v1h-${n}z`).join('');
  },

  /** Parse an SVG string into an element. */
  svg(markup) {
    const t = document.createElement('template');
    t.innerHTML = markup;
    return t.content.firstChild;
  },

  /** Pixel title as inline SVG: wrapped uppercase bitmap text with a 1-pixel drop shadow. */
  titleSvg(text, scale, maxWidthPx) {
    const f = App.pixelFont, step = f.HEIGHT + 3;
    const lines = f.wrap(text.toUpperCase(), Math.floor(maxWidthPx / scale) - 1);
    const runs = lines.flatMap((line, i) => f.runs(line, 0, i * step));
    const w = Math.max(...lines.map(l => f.width(l))) + 1;
    const h = lines.length * step - 2;
    return this.svg(`<svg class="px-title" aria-hidden="true" viewBox="0 0 ${w} ${h}" width="${w * scale}" height="${h * scale}" shape-rendering="crispEdges">`
      + `<path class="px-shade" d="${this.path(runs, 1, 1)}"/><path class="px-ink" d="${this.path(runs)}"/></svg>`);
  },

  /** Draw an h1 as a pixel title; its text stays in the DOM for screen readers. */
  decorate(h1, force) {
    if (!force && h1.querySelector(':scope > svg.px-title')) return;
    const text = h1.textContent.trim();
    if (!text) return;
    const width = h1.clientWidth || 600;
    const scale = width < 560 ? 2 : text.length > 28 ? 3 : 4;
    h1.classList.add('px-h1');
    h1.replaceChildren(App.h('span', { class: 'sr-only' }, text), this.titleSvg(text, scale, width));
  },

  /** Stepped animation at about 12 fps: frame(i) for i = 0..n-1. Reduced motion shows only the last frame. Returns a stop function. */
  animate(n, frame) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || n < 2) {
      frame(n - 1);
      return () => {};
    }
    let i = 0;
    frame(0);
    const timer = setInterval(() => {
      i += 1;
      frame(i);
      if (i >= n - 1) clearInterval(timer);
    }, 83);
    return () => clearInterval(timer);
  },

  /** Brand link: mascot sprite plus the site name in pixel letters. */
  brand(el) {
    const text = el.textContent.trim();
    el.replaceChildren(App.sprite('mascot', 32), App.h('span', { class: 'sr-only' }, text), this.titleSvg(text, 2, 1000));
  },

  /** Decorate every h1 under root, now and whenever views render or the window resizes. */
  watchTitles(root) {
    const all = force => root.querySelectorAll('h1').forEach(h1 => this.decorate(h1, force));
    new MutationObserver(() => all(false)).observe(root, { childList: true, subtree: true });
    let timer;
    window.addEventListener('resize', () => {
      clearTimeout(timer);
      timer = setTimeout(() => all(true), 150);
    });
    all(false);
  },

  /**
   * Canvas of w x h art pixels inside host. Each art pixel is a whole block of device pixels.
   * draw(stage) repaints; it runs on resize and when the color scheme changes.
   */
  stage(host, w, h, draw) {
    const canvas = App.h('canvas', { class: 'px-stage', role: 'img' });
    host.append(canvas);
    const st = { canvas, w, h, unit: 0, dpr: 0, ctx: canvas.getContext('2d'), colors: {} };

    st.fit = () => {
      const dpr = window.devicePixelRatio || 1;
      const unit = Math.max(1, Math.floor((host.clientWidth * dpr) / w));
      if (unit === st.unit && dpr === st.dpr) return;
      Object.assign(st, { unit, dpr });
      canvas.width = w * unit;
      canvas.height = h * unit;
      canvas.style.width = `${(w * unit) / dpr}px`;
      canvas.style.height = `${(h * unit) / dpr}px`;
      st.redraw();
    };
    st.redraw = () => {
      st.colors = {};
      draw(st);
    };
    /** Color of a CSS variable name such as 'text'. 'accent' is the fixed --mark: in a drawing it must differ from ok, bad and warn in every cloud. */
    st.color = name => (st.colors[name] ||= getComputedStyle(document.documentElement).getPropertyValue(`--${name === 'accent' ? 'mark' : name}`).trim());
    st.rect = (x, y, rw, rh, c) => {
      st.ctx.fillStyle = st.color(c);
      st.ctx.fillRect(x * st.unit, y * st.unit, rw * st.unit, rh * st.unit);
    };
    st.px = (x, y, c) => st.rect(x, y, 1, 1, c);
    st.clear = c => st.rect(0, 0, w, h, c);
    st.line = (x0, y0, x1, y1, c) => {
      const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
      let err = dx + dy;
      for (;;) {
        st.px(x0, y0, c);
        if (x0 === x1 && y0 === y1) return;
        const e2 = 2 * err;
        if (e2 >= dy) { err += dy; x0 += sx; }
        if (e2 <= dx) { err += dx; y0 += sy; }
      }
    };
    /** Midpoint circle, outlined or filled. */
    st.circle = (cx, cy, r, c, fill) => {
      for (let x = r, y = 0, err = 1 - r; x >= y;) {
        if (fill) {
          [[x, y], [x, -y], [y, x], [y, -x]].forEach(([a, b]) => st.rect(cx - a, cy + b, 2 * a + 1, 1, c));
        } else {
          [[x, y], [y, x], [-y, x], [-x, y], [-x, -y], [-y, -x], [y, -x], [x, -y]].forEach(([a, b]) => st.px(cx + a, cy + b, c));
        }
        y++;
        if (err < 0) err += 2 * y + 1;
        else { x--; err += 2 * (y - x) + 1; }
      }
    };
    st.outline = (x, y, rw, rh, c) => {
      st.rect(x, y, rw, 1, c); st.rect(x, y + rh - 1, rw, 1, c); st.rect(x, y, 1, rh, c); st.rect(x + rw - 1, y, 1, rh, c);
    };
    st.box = (x, y, rw, rh, fill, line) => { st.rect(x, y, rw, rh, line); st.rect(x + 1, y + 1, rw - 2, rh - 2, fill); };
    /** Horizontal arrow from x to x2 with its head at x2. */
    st.arrow = (x, y, x2, c = 'text') => { st.rect(x, y, x2 - x, 1, c); st.line(x2 - 3, y - 3, x2, y, c); st.line(x2 - 3, y + 3, x2, y, c); };
    st.dither = (x, y, rw, rh, c) => {
      for (let j = 0; j < rh; j++) for (let i = (j % 2); i < rw; i += 2) st.px(x + i, y + j, c);
    };
    st.text = (str, x, y, c) => App.pixelFont.runs(str.toUpperCase(), x, y).forEach(([rx, ry, n]) => st.rect(rx, ry, n, 1, c));
    st.sprite = (name, x, y, domain, scale = 1) => {
      const colors = { ...App.SPRITE_COLORS, d: domain ? `d${domain}` : 'accent' };
      Object.entries(App.spriteRuns(App.sprites[name])).forEach(([ch, runs]) => {
        runs.forEach(([rx, ry, n]) => st.rect(x + rx * scale, y + ry * scale, n * scale, scale, colors[ch]));
      });
    };
    /** Art-pixel coordinates of a pointer event. */
    st.toArt = e => {
      const r = canvas.getBoundingClientRect();
      return { x: Math.floor(((e.clientX - r.left) / r.width) * w), y: Math.floor(((e.clientY - r.top) / r.height) * h) };
    };

    const ro = new ResizeObserver(() => st.fit());
    ro.observe(host);
    const scheme = matchMedia('(prefers-color-scheme: dark)');
    scheme.addEventListener('change', st.redraw);
    st.destroy = () => {
      ro.disconnect();
      scheme.removeEventListener('change', st.redraw);
    };
    st.fit();
    return st;
  },
};
