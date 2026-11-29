/* Explain: visual essays. Step cards scroll past a sticky pixel stage; each step sets the stage's state. */
App.views.explain = function (el, params) {
  const e = params[0] && App.explainers.find(x => x.id === params[0]);
  if (params[0] && !e) return App.go('#/explain');
  return e ? App.explainPage(el, e) : App.explainIndex(el);
};

/** Explainers that cover a skill. */
App.explainersFor = skill => App.explainers.filter(e => e.skills.includes(skill));

/** Link chips to explainers, for why-wrong panels, library entries and lessons. */
App.explainerChips = list => list.map(e => App.h('a', { class: 'chip', href: `#/explain/${e.id}` }, `Explainer: ${e.title}`));

const hasQuestions = skill => App.filterQuestions({ skill }).length > 0;

App.explainSteps = e => e.sections.reduce((n, s) => n + s.steps.length, 0);

/** Read status of an explainer for cards and links. */
App.explainStatus = function (e) {
  const p = App.store.data.explainers[e.id];
  if (!p) return 'Not started';
  return p.done ? 'Read' : `Step ${p.maxStep} of ${App.explainSteps(e)}`;
};

App.explainIndex = function (el) {
  const h = App.h;
  App.append(el,
    h('h1', null, 'Explain'),
    h('p', { class: 'xp-lead' }, 'Visual essays for the exam concepts. Scroll through an essay and the picture changes with the text. Use the controls under the picture to try the settings yourself.'),
    h('h2', null, 'Concept map'),
    App.conceptMap(),
    App.guide.domains.map(d => {
      const list = App.allConcepts().filter(e => e.domain === d.id);
      return list.length > 0 && h('section', null,
        h('h2', { class: 'domain-head' }, App.sprite(App.DOMAIN_SPRITES[d.id], 32, d.id), h('span', { class: `badge d${d.id}` }, `Domain ${d.id}`), d.name),
        h('div', { class: 'grid wide' }, list.map(e => (e.planned ? App.plannedCard(e) : App.explainCard(e)))));
    }));
};

/** A locked card for an explainer that is not written yet. */
App.plannedCard = function (e) {
  const h = App.h;
  return h('div', { class: 'card xp-card planned' },
    h('h3', null, e.title),
    h('div', { class: 'row small' },
      h('span', { class: 'badge' }, 'Planned'),
      e.skills.map(s => h('span', { class: 'badge', title: App.skills[s].text }, `Skill ${s}`))));
};

App.explainCard = function (e) {
  const h = App.h;
  return h('a', { class: 'card link xp-card', href: `#/explain/${e.id}` },
    h('div', { class: 'xp-art' }, App.sprite(e.sprite, 64, e.domain)),
    h('h3', null, e.title),
    h('p', { class: 'muted small' }, e.subtitle),
    h('div', { class: 'row small' },
      h('span', { class: 'badge' }, `${e.minutes} min`),
      h('span', { class: 'badge' }, `${e.skills.length} skills`),
      h('span', { class: 'muted' }, App.explainStatus(e))),
    h('span', { class: 'btn primary small' }, 'Dive in'));
};

App.explainPage = function (el, e) {
  const h = App.h, data = App.store.data;
  const progress = (data.explainers[e.id] ||= { maxStep: 0, done: false });
  const lens = h('div', { class: 'card xp-lens' }, h('h2', null, 'Exam lens'), h('ul', null, e.examLens.map(t => h('li', null, App.rich(t)))));
  const sections = e.sections.map((sec, i) => App.explainSection(sec, i));
  App.append(el,
    h('p', { class: 'small' }, h('a', { href: '#/explain' }, 'Explain'), ` / Domain ${e.domain}`),
    h('h1', null, e.title),
    h('p', { class: 'xp-lead' }, e.subtitle),
    h('div', { class: 'row' }, h('span', { class: 'badge' }, `${e.minutes} min read`),
      e.skills.map(s => h(hasQuestions(s) ? 'a' : 'span', { class: `badge d${App.skills[s].domain}`, href: hasQuestions(s) && `#/practice/skill/${s}`, title: App.skills[s].text }, `Skill ${s}`))),
    h('div', { class: 'xp-intro' }, e.intro.map(p => h('p', null, App.rich(p)))),
    App.explainWorkflow(e),
    sections.map(s => s.el),
    App.explainServices(e),
    App.explainMetrics(e),
    lens,
    App.conceptStrip(e),
    App.explainLinks(e),
    h('h2', null, 'References'),
    h('ul', { class: 'clean refs' }, e.refs.map(u => h('li', null, h('a', { href: u, target: '_blank', rel: 'noopener' }, u.replace('https://docs.aws.amazon.com/', ''))))));

  let offset = 0;
  const stops = sections.map((s, si) => {
    const base = offset, sec = e.sections[si];
    offset += sec.steps.length;
    const widget = App.widgets[sec.widget](s.stage, s.controls);
    const stop = App.scrolly(s.steps, i => {
      widget.show(sec.steps[i].state);
      if (base + i + 1 > progress.maxStep) {
        progress.maxStep = base + i + 1;
        App.store.save();
      }
    });
    return () => { stop(); widget.destroy(); };
  });
  stops.push(App.onSeen(lens, () => { progress.done = true; App.store.save(); }));
  App.cleanup = () => stops.forEach(f => f());
};

/** The whole system as a flow; each stage scrolls to the section that explains it. */
App.explainWorkflow = function (e) {
  const h = App.h;
  const spec = { kind: 'flow', ...e.workflow, nodes: e.workflow.nodes.map(n => ({ ...n, href: `#xp-s${n.section}` })) };
  const jump = ev => {
    const a = ev.target.closest('a.dg-node');
    if (!a) return;
    ev.preventDefault();
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(a.getAttribute('href').slice(1)).scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
  };
  return h('section', { class: 'xp-block', onclick: jump },
    h('h2', null, 'The system end to end'),
    App.diagram.render(spec),
    h('p', { class: 'muted small' }, 'Select a stage to jump to the section that explains it.'));
};

/** AWS products in this workflow: what each one does here, linked to its library entry. */
App.explainServices = function (e) {
  const h = App.h;
  return h('section', { class: 'xp-block' },
    h('h2', null, 'AWS services in this workflow'),
    h('div', { class: 'grid wide' }, e.services.map(s => {
      const l = App.library[s.id];
      return h('a', { class: 'card link lib-card xp-svc', href: `#/library/${s.id}` },
        h('div', { class: 'cat' }, l.category),
        h('h3', null, l.name),
        h('p', { class: 'xp-role' }, App.rich(s.role)),
        h('p', { class: 'muted small' }, App.rich(l.summary)));
    })));
};

/** What to measure, where the number lives, and what a bad value means. */
App.explainMetrics = function (e) {
  const h = App.h;
  return h('section', { class: 'xp-block' },
    h('h2', null, 'Metrics to watch'),
    h('div', { class: 'card xp-table' }, h('table', { class: 'table' },
      h('tr', null, h('th', null, 'Metric'), h('th', null, 'What it measures'), h('th', null, 'Where'), h('th', null, 'Watch for')),
      e.metrics.map(m => h('tr', null,
        h('td', null, h('strong', null, App.rich(m.name))),
        h('td', null, App.rich(m.measures)),
        h('td', { class: 'muted' }, App.rich(m.where)),
        h('td', null, App.rich(m.watch)))))));
};

/** One scrolly section: step cards beside a sticky stage (canvas host plus controls). */
App.explainSection = function (sec, index) {
  const h = App.h;
  const stage = h('div', { class: 'xp-canvas' }), controls = h('div', { class: 'xp-controls' });
  const steps = sec.steps.map((s, i) => h('div', { class: 'card xp-step' },
    h('div', { class: 'xp-step-n' }, `Step ${i + 1} of ${sec.steps.length}`),
    h('h3', null, s.title),
    h('p', null, App.rich(s.text))));
  const el = h('section', { class: 'xp-section', id: `xp-s${index + 1}` }, h('h2', null, sec.heading),
    h('div', { class: 'xp-scrolly' },
      h('div', { class: 'xp-steps' }, steps),
      h('div', { class: 'xp-stage-col' }, h('div', { class: 'xp-stage' }, stage, controls))));
  return { el, stage, controls, steps };
};

/** Ordered list of chunks for a widget readout. rows: [chunk, value, note]; value and note are optional. */
App.chunkList = function (rows) {
  const h = App.h;
  return h('ol', { class: 'xp-results' }, rows.map(([c, value, note]) => h('li', null,
    h('span', { class: 'xp-key', style: `--key: var(--${c.doc.color})` }, c.title),
    h('span', { class: 'muted' }, c.doc.file),
    value && h('span', { class: 'mono' }, value),
    note && h('span', { class: 'badge' }, note))));
};

/** Practice buttons, library chips and lessons for the skills an explainer covers. */
App.explainLinks = function (e) {
  const h = App.h;
  const lessons = App.lessons.filter(l => l.skills.some(s => e.skills.includes(s)));
  return h('div', null,
    h('h2', null, 'Keep going'),
    h('div', { class: 'row' }, e.skills.filter(hasQuestions).map(s => h('a', { class: 'btn small', href: `#/practice/skill/${s}`, title: App.skills[s].text }, `Practice ${s}`))),
    h('div', { class: 'chips' },
      e.library.map(id => h('a', { class: 'chip', href: `#/library/${id}` }, App.library[id].name)),
      lessons.map(l => h('a', { class: 'chip', href: `#/lesson/${l.id}` }, `Lesson: ${l.title}`))));
};
