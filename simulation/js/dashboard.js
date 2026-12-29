/* Dashboard: pass probability, level, domain meters, score trend, sessions, weak areas, tips. */
App.views.dashboard = function (el) {
  if (App.isMicro()) return App.labProgress(el);
  const h = App.h, st = App.stats, data = App.store.data;
  const all = st.answers(), exam = st.answers('exam');
  const correct = all.filter(a => a.ok).length;
  const seen = App.seenIds();
  const pass = st.passProbability();
  const xp = st.xp(), lvl = st.level(xp);
  const best = data.sessions.reduce((m, s) => Math.max(m, App.pct(s.correct, s.total)), 0);
  const kpi = (value, label) => h('div', { class: 'kpi' }, h('div', { class: 'value' }, value), h('div', { class: 'label' }, label));

  App.append(el, h('h1', null, 'Progress'),
    h('div', { class: 'grid two' },
      h('div', { class: 'card' },
        h('div', { class: 'muted small' }, 'Estimated pass probability'),
        pass.locked
          ? [h('div', { class: 'hero-figure muted' }, 'Locked'),
            h('p', { class: 'small muted' }, `Answer ${pass.need} more questions in exam mode to unlock (${exam.length}/${st.PASS_UNLOCK}).`)]
          : [h('div', { class: 'hero-figure' }, `${Math.round(pass.prob * 100)}%`),
            h('p', { class: 'small muted' }, `Chance of scoring at least ${App.passNeed().need} of ${App.passNeed().scored} scored questions (${App.pct(App.passNeed().need, App.passNeed().scored)}%), based on an expected accuracy of ${Math.round(pass.p * 100)}% from your recent exam answers, weighted by domain. An estimate, not a guarantee.`)]),
      h('div', { class: 'card' },
        h('div', { class: 'muted small' }, 'Level'),
        h('div', { class: 'row between' }, h('strong', { style: 'font-size:1.3rem' }, `${lvl.idx + 1}. ${lvl.name}`), h('span', { class: 'muted' }, `${xp} XP`)),
        App.meter(lvl.next ? (xp - lvl.min) / (lvl.next.min - lvl.min) : 1, 'accent'),
        h('p', { class: 'small muted' }, lvl.next ? `${lvl.next.min - xp} XP to ${lvl.next.name}. Correct answer 10 XP, wrong answer 2 XP, lessons up to 50 XP.` : 'Top level reached.'))),
    h('div', { class: 'kpis', style: 'margin-top:14px' },
      kpi(all.length, 'Questions answered'),
      kpi(all.length ? `${App.pct(correct, all.length)}%` : '-', 'Overall accuracy'),
      kpi(`${seen.size}/${App.questions.length}`, 'Bank questions seen'),
      kpi(data.sessions.length, 'Exam sessions'),
      kpi(data.sessions.length ? `${best}%` : '-', 'Best exam score'),
      kpi(Object.keys(data.missed).length, 'Missed queue')),
    h('h2', null, 'Performance in every domain'),
    App.domainMeters(st.group(all, q => q.domain)),
    h('h2', null, 'Exam scores over time'),
    App.scoreChart(data.sessions),
    App.sessionTable(data.sessions),
    h('div', { class: 'grid two', style: 'margin-top:14px' },
      h('div', { class: 'card' }, h('h3', null, 'Weak domains'),
        st.weakDomains().length
          ? h('ul', { class: 'clean' }, st.weakDomains().map(d => h('li', null, h('a', { href: `#/practice/domain/${d.id}` }, `Domain ${d.id}: ${d.name}`), h('span', { class: 'muted small' }, ' (practice 20)'))))
          : h('p', { class: 'muted small' }, 'No domain below 70% (with at least 10 answers).')),
      h('div', { class: 'card' }, h('h3', null, 'Tips from your results'),
        st.tips().length ? h('ul', { class: 'clean' }, st.tips().map(t => h('li', null, t))) : h('p', { class: 'muted small' }, 'Keep practicing; tips appear as results come in.'))),
    App.recommendBlock(st.recentMissedSkills()),
    h('h2', null, 'Performance by task'),
    App.groupTable(st.group(all, q => q.task), App.guide.domains.flatMap(d => d.tasks.map(t => ({ key: t.id, label: `${t.id} ${t.name}` })))),
    h('details', { class: 'card', style: 'margin-top:14px' }, h('summary', null, 'Performance by skill (107 skills)'),
      App.groupTable(st.group(all, q => q.skill), Object.values(App.skills).map(s => ({ key: s.id, label: `${s.id} ${s.short}${s.new ? ' (new)' : ''}` })), true)));
};

/** Horizontal meter: fraction 0-1 on a track; kind is accent, good, warn or crit. */
App.meter = function (fraction, kind) {
  return App.h('div', { class: `meter ${kind}` }, App.h('span', { style: `width:${Math.round(Math.max(0, Math.min(1, fraction)) * 100)}%` }));
};

/** Meter list per domain with status label and icon (meets at 70%). */
App.domainMeters = function (groups) {
  const h = App.h;
  return h('div', { class: 'card stack' }, App.guide.domains.map(d => {
    const g = groups[d.id];
    if (!g) return h('div', { class: 'meter-row' }, h('span', null, `D${d.id} ${d.name}`), App.meter(0, 'accent'), h('span', { class: 'muted' }, '-'), h('span', { class: 'muted small' }, 'No answers yet'));
    const p = g.c / g.n, meets = p >= 0.7;
    return h('div', { class: 'meter-row' },
      h('span', null, `D${d.id} ${d.name}`),
      App.meter(p, meets ? 'good' : p >= 0.6 ? 'warn' : 'crit'),
      h('strong', null, `${Math.round(p * 100)}%`),
      h('span', { class: 'small status' }, App.icon(meets ? 'check' : 'cross'), meets ? 'Meets competencies' : 'Needs improvement', h('span', { class: 'muted' }, ` (${g.c}/${g.n})`)));
  }));
};

/** Accuracy table for groups; rows = [{key, label}]. Rows without answers are hidden unless showEmpty. */
App.groupTable = function (groups, rows, showEmpty) {
  const h = App.h;
  if (!showEmpty && !Object.keys(groups).length) return h('p', { class: 'muted small' }, 'No answers yet.');
  const bankCount = {};
  App.questions.forEach(q => { bankCount[q.skill] = (bankCount[q.skill] || 0) + 1; bankCount[q.task] = (bankCount[q.task] || 0) + 1; });
  return h('table', { class: 'table' },
    h('tr', null, h('th', null, 'Area'), h('th', null, 'Accuracy'), h('th', null, 'Answered'), h('th', null, 'In bank')),
    rows.map(r => {
      const g = groups[r.key];
      if (!g && !showEmpty) return null;
      return h('tr', null, h('td', null, r.label),
        h('td', null, g ? `${App.pct(g.c, g.n)}%` : '-'),
        h('td', { class: 'num' }, g ? g.n : 0),
        h('td', { class: 'num muted' }, bankCount[r.key] || 0));
    }));
};

App.sessionTable = function (sessions) {
  const h = App.h;
  if (!sessions.length) return null;
  return h('div', { class: 'table-scroll' }, h('table', { class: 'table card' },
    h('tr', null, h('th', null, '#'), h('th', null, 'Date'), h('th', null, 'Exam'), h('th', null, 'Score'), h('th', null, App.guide.scale ? 'Est. scaled' : 'Target'), h('th', null, 'Time'), h('th', null, '')),
    sessions.map((s, i) => h('tr', null,
      h('td', { class: 'num' }, i + 1),
      h('td', null, new Date(s.date).toLocaleDateString()),
      h('td', null, s.label),
      h('td', { class: 'num' }, `${App.pct(s.correct, s.total)}% (${s.correct}/${s.total})`),
      h('td', { class: 'num' }, App.guide.scale ? App.scaledScore(s.correct / s.total) : (App.scaledScore(s.correct / s.total) >= App.scale().pass ? 'met' : 'below')),
      h('td', { class: 'num' }, App.fmtTime(s.seconds)),
      h('td', null, h('a', { href: `#/results/${s.id}` }, 'Results')))).reverse()));
};

/** Create an SVG element. */
App.svg = function (tag, attrs, ...kids) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.entries(attrs || {}).forEach(([k, v]) => el.setAttribute(k, v));
  kids.flat(Infinity).forEach(k => k && el.append(k));
  return el;
};

/** Line chart of exam scores (%) by session, with a 72% pass line and a crosshair tooltip. */
App.scoreChart = function (sessions) {
  const h = App.h, s = App.svg;
  if (!sessions.length) return h('div', { class: 'card muted' }, 'No exams yet. Your score trend appears here after your first exam.');
  const W = 640, H = 220, L = 40, R = 56, T = 14, B = 30;
  const pts = sessions.map((x, i) => ({ i, y: (100 * x.correct) / x.total, x }));
  const px = i => (pts.length === 1 ? L + (W - L - R) / 2 : L + (i * (W - L - R)) / (pts.length - 1));
  const py = v => T + ((100 - v) * (H - T - B)) / 100;
  const grid = [0, 25, 50, 75, 100].map(v => [
    s('line', { x1: L, x2: W - R, y1: py(v), y2: py(v), class: v ? 'grid' : 'axis' }),
    s('text', { x: L - 8, y: py(v) + 4, 'text-anchor': 'end' }, `${v}%`)]);
  const passY = py(72);
  const line = s('polyline', { points: pts.map(p => `${px(p.i)},${py(p.y)}`).join(' '), class: 'series' });
  const dots = pts.map(p => s('rect', { x: px(p.i) - 4, y: py(p.y) - 4, width: 8, height: 8, class: 'dot' }));
  const lastP = pts[pts.length - 1];
  const cross = s('line', { y1: T, y2: H - B, class: 'crosshair', visibility: 'hidden' });
  const xLabels = pts.length <= 12 ? pts.map(p => s('text', { x: px(p.i), y: H - B + 18, 'text-anchor': 'middle' }, `#${p.i + 1}`)) : [];
  const svgEl = s('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', tabindex: 0, 'aria-label': `Exam scores for ${pts.length} sessions; the latest is ${Math.round(lastP.y)}%` },
    grid,
    s('line', { x1: L, x2: W - R, y1: passY, y2: passY, class: 'passline' }),
    s('text', { x: W - R + 6, y: passY + 4, class: 'label-strong' }, '72% pass'),
    line, dots, cross,
    s('text', { x: px(lastP.i) + 8, y: Math.abs(py(lastP.y) - 8 - passY) < 14 ? py(lastP.y) + 18 : py(lastP.y) - 8, class: 'label-strong' }, `${Math.round(lastP.y)}%`),
    xLabels);
  const tip = h('div', { class: 'tooltip', hidden: true });
  const wrap = h('div', { class: 'card chart' }, h('div', { class: 'muted small', style: 'margin-bottom:6px' }, 'Score per exam session (percent correct). The table below lists every session.'), h('div', { class: 'chart-box' }, svgEl, tip));
  const show = i => {
    const p = pts[i], box = svgEl.getBoundingClientRect(), k = box.width / W;
    cross.setAttribute('x1', px(i)); cross.setAttribute('x2', px(i)); cross.setAttribute('visibility', 'visible');
    App.fill(tip, h('strong', null, `${Math.round(p.y)}%`), h('div', { class: 'muted small' }, `#${i + 1} ${p.x.label}, ${new Date(p.x.date).toLocaleDateString()}, ${p.x.correct}/${p.x.total}`));
    tip.hidden = false;
    tip.style.left = `${Math.min(px(i) * k + 12, box.width - 170)}px`;
    tip.style.top = `${py(p.y) * k - 10}px`;
    svgEl.dataset.idx = i;
  };
  const nearest = e => {
    const box = svgEl.getBoundingClientRect(), x = ((e.clientX - box.left) * W) / box.width;
    return pts.reduce((b, p) => (Math.abs(px(p.i) - x) < Math.abs(px(b.i) - x) ? p : b), pts[0]).i;
  };
  svgEl.addEventListener('pointermove', e => show(nearest(e)));
  svgEl.addEventListener('pointerleave', () => { tip.hidden = true; cross.setAttribute('visibility', 'hidden'); });
  svgEl.addEventListener('focus', () => show(pts.length - 1));
  svgEl.addEventListener('blur', () => { tip.hidden = true; cross.setAttribute('visibility', 'hidden'); });
  svgEl.addEventListener('keydown', e => {
    const cur = Number(svgEl.dataset.idx || pts.length - 1);
    if (e.key === 'ArrowLeft') show(Math.max(0, cur - 1));
    if (e.key === 'ArrowRight') show(Math.min(pts.length - 1, cur + 1));
  });
  return wrap;
};
