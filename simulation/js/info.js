/* Exam info: every official fact about the selected exam, browsable offline. */
App.views.info = function (el) {
  if (App.isMicro()) return App.labInfo(el);
  const h = App.h, g = App.guide;
  const list = items => h('ul', { class: 'clean' }, items.map(i => h('li', null, i)));
  const section = (title, ...body) => h('details', { class: 'card', open: true }, h('summary', null, title), ...body);

  App.append(el, 
    h('h1', null, `${g.exam} (${g.code})`),
    h('p', null, g.description),
    h('div', { class: 'stack' },
      section('What the exam validates', list(g.validates)),
      g.dates.length > 0 && section('Key dates', App.datesTable(), g.gaRegistration ? h('p', { class: 'muted small' }, `GA registration: ${g.gaRegistration}.`) : null),
      section('Exam formats', App.formatCards()),
      section('Question types and scoring',
        h('div', { class: 'grid wide' }, g.questionTypes.map(t => h('div', null, h('strong', null, t.type), h('p', { class: 'small' }, t.text)))),
        list(g.scoring)),
      section('Domains and weightings', App.domainWeights()),
      section(`Content outline (${g.domains.flatMap(d => d.tasks).length} tasks, ${Object.keys(App.skills).length} skills)`, App.outline()),
      g.whatsNew?.length ? section(`What's new in ${g.code}`, list(g.whatsNew)) : null,
      g.removedTopics?.length ? section(`Removed from ${g.code} (not tested anymore)`,
        list(g.removedTopics.map(r => `Task ${r.task}: ${r.text}`))) : null,
      section('Target candidate',
        h('h3', null, 'Recommended experience'), list(g.targetCandidate),
        h('h3', null, 'Target roles'), list(g.targetRoles),
        h('h3', null, 'General IT knowledge'), list(g.itKnowledge),
        h('h3', null, `${App.cloud().name} knowledge`), list(g.cloudKnowledge || g.awsKnowledge),
        g.outOfScopeTasks && [h('h3', null, 'Out-of-scope job tasks'), list(g.outOfScopeTasks)]),
      g.shortNames && section('Short service names (exam Help button)', App.shortNamesTable(), h('p', { class: 'muted small' }, g.shortNamesNote)),
      section(g.inScopeNote ? `${App.cloud().name} services to know` : `In-scope ${App.cloud().name} services`,
        g.inScopeNote && h('p', { class: 'muted small' }, g.inScopeNote), App.serviceGroups(g.inScope)),
      Object.keys(g.outOfScope).length > 0 && h('details', { class: 'card' }, h('summary', null, `Out-of-scope ${App.cloud().name} services`), App.serviceGroups(g.outOfScope)),
      section('Official prep plan (online resources)', App.prepChecklist()),
      section('Sources', h('ul', { class: 'clean' }, g.sources.map(s => h('li', null, h('a', { href: s, target: '_blank', rel: 'noopener' }, s))))),
    ),
  );
};

App.formatCards = function () {
  const h = App.h, f = App.guide.formats;
  return h('div', { class: 'grid wide' },
    f.beta && h('div', { class: 'card' }, h('h3', null, f.beta.label),
      h('ul', { class: 'clean' },
        h('li', null, `${f.beta.questions} questions, ${f.beta.minutes} minutes`),
        h('li', null, `Price: ${f.beta.price}`), h('li', null, f.beta.language),
        h('li', null, f.beta.delivery), h('li', null, `Results: ${f.beta.results}`)),
      h('p', { class: 'muted small' }, f.beta.note)),
    h('div', { class: 'card' }, h('h3', null, f.standard.label),
      h('ul', { class: 'clean' },
        h('li', null, f.standard.questionsText || `${f.standard.questions} questions: ${f.standard.scored} scored + ${f.standard.unscored} unscored (not identified)`),
        h('li', null, `${f.standard.minutes} minutes`), f.standard.facts?.map(t => h('li', null, t)), h('li', null, App.guide.scale ? `Scaled score ${App.guide.scale.min}-${App.guide.scale.max.toLocaleString('en-US')}, pass at ${App.guide.scale.pass}`
          : `${App.cloud().company} does not publish a pass mark. Practice target here: ${App.guide.target}% (our own)`)),
      f.standard.minutesNote && h('p', { class: 'muted small' }, f.standard.minutesNote)));
};

App.domainWeights = function () {
  const h = App.h, prev = App.guide.domains.every(d => d.previousWeight != null);
  const top = Math.max(...App.guide.domains.map(d => d.weight));
  return h('table', { class: 'table' },
    h('tr', null, h('th', null, 'Domain'), h('th', null, App.guide.code), h('th', { style: 'width:35%' }, ''), prev && h('th', null, App.guide.previousCode)),
    App.guide.domains.map(d => h('tr', null,
      h('td', null, h('span', { class: `badge d${d.id}` }, `D${d.id}`), ' ', d.name),
      h('td', null, h('strong', null, App.weightText(d))),
      h('td', null, h('div', { class: 'bar' }, h('span', { style: `width:${d.weight / top * 100}%` }))),
      prev && h('td', { class: 'muted' }, `${d.previousWeight}%`))));
};

/** Official outline with question count (links to skill practice) and your accuracy per skill. */
App.outline = function () {
  const h = App.h;
  const counts = {};
  App.filterQuestions({}).forEach(q => { counts[q.skill] = (counts[q.skill] || 0) + 1; });
  const acc = App.stats.group(App.stats.answers(), q => q.skill);
  return h('div', { class: 'stack' }, App.guide.domains.map(d => h('div', null,
    h('h3', null, h('span', { class: `badge d${d.id}` }, `Domain ${d.id}`), ` ${d.name} (${App.weightText(d)})`),
    d.tasks.map(t => h('div', { style: 'margin: 8px 0 14px' },
      h('strong', null, `Task ${t.id}: ${t.name}`),
      h('table', { class: 'table' }, t.skills.map(s => h('tr', null,
        h('td', { style: 'width:60px' }, s.id),
        h('td', { style: 'overflow-wrap:anywhere' }, s.text, ' ', s.new && h('span', { class: 'badge new' }, 'New')),
        h('td', { class: 'small', style: 'width:110px' }, counts[s.id] ? h('a', { href: `#/practice/skill/${s.id}` }, `${counts[s.id]} questions`) : h('span', { class: 'muted' }, '0 questions')),
        h('td', { class: 'small num', style: 'width:110px' }, acc[s.id] ? `${App.pct(acc[s.id].c, acc[s.id].n)}% (${acc[s.id].c}/${acc[s.id].n})` : h('span', { class: 'muted' }, 'not practiced'))))))))));
};

App.shortNamesTable = function () {
  const h = App.h;
  return h('table', { class: 'table' },
    h('tr', null, h('th', null, 'Short name'), h('th', null, 'Full name')),
    App.guide.shortNames.map(([s, f]) => h('tr', null, h('td', null, h('strong', null, s)), h('td', null, f))));
};

App.serviceGroups = function (groups) {
  const h = App.h;
  return h('div', { class: 'grid' }, Object.entries(groups).map(([cat, items]) =>
    h('div', null, h('strong', { class: 'small' }, cat), h('ul', { class: 'clean small' }, items.map(i => h('li', null, i))))));
};

App.prepChecklist = function () {
  const h = App.h, prep = App.store.data.prep;
  return h('div', { class: 'stack' }, App.guide.prepPlan.map((p, i) => h('div', null,
    h('strong', null, `${i + 1}. ${p.step}`),
    p.items.map(item => {
      const key = `${i}:${item}`;
      return h('div', null, h('label', { class: 'inline' },
        h('input', { type: 'checkbox', checked: prep[key], onchange: e => { prep[key] = e.target.checked; App.store.save(); } }),
        item));
    }))),
  h('p', { class: 'muted small' }, `These official resources are on ${App.cloud().training} and need internet. Check them off as you complete them.`));
};
