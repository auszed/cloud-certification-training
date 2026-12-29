/* Exam results: estimated pass/fail, per-domain classification, and answer review. */
App.views.results = function (el, params) {
  const h = App.h;
  const s = App.store.data.sessions.find(x => x.id === params[0]);
  if (!s) return App.go('#/dashboard');
  const scaled = App.scaledScore(s.correct / s.total);
  const pass = scaled >= App.scale().pass, target = !App.guide.scale;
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
    h('div', { class: `alert ${pass ? 'ok' : 'bad'}` }, target
      ? [h('strong', null, pass ? 'TARGET MET. ' : 'BELOW TARGET. '), `${scaled}% right. Our practice target is ${App.guide.target}%.`]
      : [h('strong', null, pass ? 'PASS (estimated). ' : 'FAIL (estimated). '),
        `Estimated scaled score ${scaled} of ${App.guide.scale.max.toLocaleString('en-US')}. The pass mark is ${App.guide.scale.pass}.`]),
    h('div', { class: 'kpis' },
      kpi(`${App.pct(s.correct, s.total)}%`, `${s.correct} of ${s.total} correct`),
      !target && kpi(scaled, 'Estimated scaled score'),
      kpi(App.fmtTime(s.seconds), `Time used of ${App.fmtTime(s.limit)}`),
      kpi(App.fmtTime(s.seconds / s.total), 'Average per question'),
      kpi(s.total - answered, 'Unanswered'),
      kpi(s.items.filter(r => r.flagged).length, 'Flagged')),
    h('h2', null, 'Performance by domain'),
    App.domainClassTable(s.items),
    h('p', { class: 'muted small' }, target
      ? `${App.cloud().report} ${App.cloud().company} does not publish a pass mark, so ${App.guide.target}% is our own practice target, not the official one.`
      : `${App.cloud().report} Only the overall score decides pass or fail. The scaled score is an estimate, because ${App.cloud().company} does not publish its scaling.`),
    App.recommendBlock(s.items.filter(r => !r.ok).map(r => App.byId[r.q].skill)),
    h('h2', null, 'Review your answers'),
    bar, list);
  show(s.items.some(r => !r.ok) ? 'wrong' : 'all');
};

/** The guide's score scale. A guide with only our practice target (no published scale) gets 0-100 with the target as pass mark, so its scores are plain percentages. */
App.scale = () => App.guide.scale || { min: 0, max: 100, pass: App.guide.target };

/** Map raw accuracy to the guide's scale (for example 100-1,000), with pass/max accuracy at the pass mark. */
App.scaledScore = function (p) {
  const { min, max, pass } = App.scale(), r = pass / max;
  return Math.round(p <= r ? min + (p / r) * (pass - min) : pass + ((p - r) / (1 - r)) * (max - pass));
};

/** Scored questions needed to pass: the same share as pass/max. */
App.passNeed = function () {
  const scored = App.guide.formats.standard.scored;
  return { scored, need: Math.ceil(scored * App.scale().pass / App.scale().max) };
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
        h('td', null, App.weightText(d)),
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
    App.casePanel(q),
    App.questionTags(q),
    h('div', { class: 'q-stem' }, App.rich(q.question)),
    App.optionList(q, order, r.sel, true, () => {}),
    App.feedback(q, r.sel, order));
};
