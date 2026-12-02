/* Overview, facts, progress and today items of a hands-on microcredential. */

/** Facts about the lab: time, rules and services. */
App.labFacts = function () {
  const h = App.h, lab = App.guide.lab;
  return h('div', { class: 'grid wide' },
    h('div', { class: 'card' }, h('h3', null, `${lab.minutes} minutes, hands-on`), h('ul', { class: 'clean' }, lab.rules.map(r => h('li', null, r)))),
    h('div', { class: 'card' }, h('h3', null, 'Services in the lab'), h('p', null, lab.services.join(', '))));
};

/** Official objectives with links to the lab, project and questions on each one. */
App.labObjectives = function () {
  const h = App.h, acc = App.stats.group(App.stats.answers(), q => q.skill);
  return h('table', { class: 'table card' },
    h('tr', null, h('th', null, 'Objective'), h('th', null, 'Lab'), h('th', null, 'Questions')),
    Object.values(App.skills).map(s => {
      const lab = App.labs.find(l => l.skill === s.id), a = acc[s.id];
      return h('tr', null, h('td', null, s.text),
        h('td', null, lab && h('a', { href: `#/labs/${lab.id}` }, App.labDone(lab.id) ? 'Solved' : 'Open')),
        h('td', { class: 'num' }, h('a', { href: `#/practice/skill/${s.id}` }, a ? `${App.pct(a.c, a.n)}% (${a.c}/${a.n})` : 'Practice')));
    }));
};

App.labOverview = function (el) {
  const h = App.h, g = App.guide, cert = App.cert();
  App.append(el,
    h('section', { class: 'dialog stack' },
      h('span', { class: 'tab' }, 'Overview'),
      App.certBar(),
      h('h1', { style: 'margin:0' }, g.exam),
      h('p', { class: 'muted', style: 'margin:0' }, g.description)),
    h('h2', null, `${cert.code} in 1 minute`),
    cert.video
      ? h('div', { class: 'card cert-video' }, h('video', { src: cert.video, poster: cert.poster, controls: '', preload: 'metadata' }))
      : h('div', { class: 'card muted' }, 'No video for this microcredential yet.'),
    h('h2', null, 'How it works'), App.labFacts(),
    h('h2', null, 'Official objectives'), App.labObjectives(),
    h('p', null, h('a', { class: 'btn', href: '#/info' }, 'All facts'), ' ', h('a', { class: 'btn primary', href: '#/labs' }, 'Go to the labs')));
};

App.labInfo = function (el) {
  const h = App.h, g = App.guide;
  App.append(el,
    h('h1', null, g.exam), h('p', null, g.description),
    h('h2', null, 'How it works'), App.labFacts(),
    h('h2', null, 'Official objectives'), App.labObjectives(),
    h('h2', null, 'Sources'),
    h('div', { class: 'card' },
      h('p', { class: 'small muted' }, `The objectives and facts are from the public AWS page, read on ${g.lab.read}. The companies, systems and faults in this simulator are our own, not AWS's lab. AWS changes these labs, so read its page again before you start.`),
      h('ul', { class: 'clean' }, g.sources.map(s => h('li', null, h('a', { href: s, target: '_blank', rel: 'noopener' }, s))))));
};

App.labProgress = function (el) {
  const h = App.h, data = App.store.data, all = App.stats.answers();
  const kpi = (value, label) => h('div', { class: 'kpi' }, h('div', { class: 'value' }, value), h('div', { class: 'label' }, label));
  const best = Math.max(0, ...data.labRuns.map(r => App.pct(r.passed, r.total)));
  App.append(el, h('h1', null, 'Progress'),
    h('div', { class: 'kpis' },
      kpi(`${App.labs.filter(l => App.labDone(l.id)).length}/${App.labs.length}`, 'Labs solved'),
      kpi(`${App.projects.filter(p => data.projects[p.id]?.done).length}/${App.projects.length}`, 'Projects done'),
      kpi(data.labRuns.length ? `${best}%` : '-', 'Best timed run'),
      kpi(all.length, 'Questions answered'),
      kpi(all.length ? `${App.pct(all.filter(a => a.ok).length, all.length)}%` : '-', 'Accuracy'),
      kpi(Object.keys(data.missed).length, 'Missed queue')),
    h('h2', null, 'By objective'), App.labObjectives(),
    h('h2', null, 'Timed runs'), App.labRunTable() || h('div', { class: 'card muted' }, 'No timed run yet.'),
    App.recommendBlock(App.stats.recentMissedSkills()));
};

/** One sentence on the labs, for the pace card. */
App.labsLine = () => `Labs solved: ${App.labs.filter(l => App.labDone(l.id)).length} of ${App.labs.length}.`;

/** Today's entries for a microcredential: the next two labs, then the timed run once all labs are solved. */
App.labItems = function () {
  const h = App.h, left = App.labsInOrder().filter(l => !App.labDone(l.id));
  const items = left.slice(0, 2).map(l => ({ key: `lab-${l.id}`, done: false, title: `${App.labTag(l)}: ${l.title}`,
    detail: `${l.minutes} min. ${App.skills[l.skill].text}`, action: h('a', { class: 'btn small', href: `#/labs/${l.id}` }, 'Open') }));
  return items.length ? items : [{ key: 'run', title: 'Timed run of all labs', detail: `${App.guide.lab.minutes} minutes, no hints.`, action: h('a', { class: 'btn small', href: '#/labs' }, 'Open') }];
};
