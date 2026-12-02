/* Case studies: one long scenario (company, environment, requirements) shared by several questions. */
App.caseQuestions = id => App.questions.filter(q => q.case === id);

/** The scenario of a question's case study as tabs; null for every other question. */
App.casePanel = function (q) {
  const h = App.h, c = App.cases.find(x => x.id === q.case);
  if (!c) return null;
  if (App.caseTab?.id !== c.id) App.caseTab = { id: c.id, open: 0 };
  const tabs = h('div', { class: 'row' }), body = h('div', { class: 'case-body' });
  const show = i => {
    App.caseTab.open = i;
    App.fill(tabs, c.sections.map((s, k) => h('button', { class: `btn small ${k === i ? 'primary' : ''}`, 'aria-pressed': String(k === i), onclick: () => show(k) }, s.title)));
    const s = c.sections[i];
    App.fill(body, (s.text || []).map(t => h('p', null, App.rich(t))), s.items && h('ul', { class: 'clean' }, s.items.map(t => h('li', null, App.rich(t)))));
  };
  show(App.caseTab.open);
  return h('section', { class: 'case stack' }, h('strong', null, `Case study: ${c.title}`), tabs, body);
};

/** Practice one case study: its questions in their own order. */
App.startCase = id => App.runPractice(App.caseQuestions(id).map(q => q.id), 'practice');

/** Cards of all case studies for the practice page. */
App.caseCards = function () {
  const h = App.h, seen = App.seenIds();
  return App.cases.length > 0 && h('section', null,
    h('h2', null, `Case studies (${App.cases.length})`),
    h('p', { class: 'muted' }, 'Read one long scenario, then answer its questions. The scenario stays open above every question.'),
    h('div', { class: 'grid wide' }, App.cases.map(c => {
      const qs = App.caseQuestions(c.id);
      return h('div', { class: 'card stack' }, h('h3', null, c.title), h('p', { class: 'muted small' }, c.summary),
        h('p', { class: 'small' }, `${qs.length} questions, ${qs.filter(q => seen.has(q.id)).length} answered before`),
        h('div', null, h('button', { class: 'btn primary', onclick: () => App.startCase(c.id) }, 'Start')));
    })));
};

/** Questions of `count` case studies for a mock exam, case studies without answers first. */
App.pickCases = function (count) {
  const seen = App.seenIds(), fresh = c => !App.caseQuestions(c.id).some(q => seen.has(q.id));
  const list = App.shuffle(App.cases);
  return [...list.filter(fresh), ...list.filter(c => !fresh(c))].slice(0, count).flatMap(c => App.caseQuestions(c.id));
};
