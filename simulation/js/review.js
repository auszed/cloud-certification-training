/* Exam results: estimated pass/fail, per-domain classification, and answer review. */
App.views.results = function (el, params) {
  const h = App.h;
  const s = App.store.data.sessions.find(x => x.id === params[0]);
  if (!s) return App.go('#/dashboard');
  const scaled = App.scaledScore(s.correct / s.total);
  const pass = scaled >= 720;
  const answered = s.items.filter(r => r.sel.length).length;
  const kpi = (value, label) => h('div', { class: 'kpi' }, h('div', { class: 'value' }, value), h('div', { class: 'label' }, label));
  const list = h('div', { class: 'stack' });
  const filters = { all: () => true, wrong: r => !r.ok, flagged: r => r.flagged, correct: r => r.ok };
  const bar = h('div', { class: 'row' });
  const show = key => {
    App.fill(bar, Object.keys(filters).map(k => h('button', { class: `btn small ${k === key ? 'primary' : ''}`, onclick: () => show(k) },
      `${k[0].toUpperCase()}${k.slice(1)} (${s.items.filter(filters[k]).length})`)));
    App.fill(list, s.items.map((r, i) => (filters[key](r) ? App.examReviewItem(s, r, i) : null)));
  };

  App.append(el,
    h('h1', null, `${s.label}: results`),
    h('p', { class: 'muted' }, new Date(s.date).toLocaleString()),
    h('div', { class: `alert ${pass ? 'ok' : 'bad'}` },
      h('strong', null, pass ? 'PASS (estimated). ' : 'FAIL (estimated). '),
      `Estimated scaled score ${scaled} of 1,000. The pass mark is 720.`),
    h('div', { class: 'kpis' },
      kpi(`${App.pct(s.correct, s.total)}%`, `${s.correct} of ${s.total} correct`),
      kpi(scaled, 'Estimated scaled score'),
      kpi(App.fmtTime(s.seconds), `Time used of ${App.fmtTime(s.limit)}`),
      kpi(App.fmtTime(s.seconds / s.total), 'Average per question'),
      kpi(s.total - answered, 'Unanswered'),
      kpi(s.items.filter(r => r.flagged).length, 'Flagged')),
    h('h2', null, 'Performance by domain'),
    App.domainClassTable(s.items),
    h('p', { class: 'muted small' }, 'As on the real score report, a section "Meets competencies" at 70% or more. Scoring is compensatory: only the overall score decides pass or fail. The scaled score is an estimate, because AWS does not publish its scaling.'),
    App.recommendBlock(s.items.filter(r => !r.ok).map(r => App.byId[r.q].skill)),
    h('h2', null, 'Review your answers'),
    bar, list);
  show(s.items.some(r => !r.ok) ? 'wrong' : 'all');
};

/** Map raw accuracy to an estimated 100-1,000 scale with 72% at the 720 pass mark. */
App.scaledScore = function (p) {
  return Math.round(p <= 0.72 ? 100 + (p / 0.72) * 620 : 720 + ((p - 0.72) / 0.28) * 280);
};

/** Domain table with the score-report style classification. */
App.domainClassTable = function (items) {
  const h = App.h;
  return h('table', { class: 'table card' },
    h('tr', null, h('th', null, 'Domain'), h('th', null, 'Weight'), h('th', null, 'Score'), h('th', null, 'Classification'), h('th', { style: 'width:22%' }, '')),
    App.guide.domains.map(d => {
      const rs = items.filter(r => App.byId[r.q].domain === d.id);
      if (!rs.length) return null;
      const c = rs.filter(r => r.ok).length, p = App.pct(c, rs.length), meets = p >= 70;
      return h('tr', null,
        h('td', null, h('span', { class: `badge d${d.id}` }, `D${d.id}`), ' ', d.name),
        h('td', null, `${d.weight}%`),
        h('td', null, `${p}% (${c}/${rs.length})`),
        h('td', null, h('span', { class: `badge ${meets ? 'ok' : 'bad'}` }, meets ? 'Meets competencies' : 'Needs improvement')),
        h('td', null, h('div', { class: `bar ${meets ? 'ok' : 'bad'}` }, h('span', { style: `width:${p}%` }))));
    }));
};

/** One exam question in review: status line, question, colored options, and feedback. */
App.examReviewItem = function (s, r, i) {
  const h = App.h, q = App.byId[r.q], order = s.orders[r.q];
  const status = !r.sel.length ? 'Unanswered' : r.ok ? 'Correct' : 'Incorrect';
  return h('details', { class: 'card' },
    h('summary', null,
      h('span', { class: `badge ${r.ok ? 'ok' : 'bad'}` }, `Q${i + 1} ${status}`), ' ',
      r.flagged && h('span', { class: 'badge multi' }, 'Flagged'), ' ',
      App.snippet(q.question, 120)),
    App.questionTags(q),
    h('div', { class: 'q-stem' }, App.rich(q.question)),
    App.optionList(q, order, r.sel, true, () => {}),
    App.feedback(q, r.sel, order));
};
