/* Home ("Today"): the day's study list, pace to the exam, key dates, and progress backup. */
App.views.home = function (el) {
  const h = App.h, data = App.store.data;

  App.append(el, h('section', { class: 'dialog stack' },
    h('span', { class: 'tab' }, 'Player 1'),
    App.certBar(),
    h('h1', { style: 'margin:0' }, 'Today'),
    h('p', { class: 'muted', style: 'margin:0' }, `Your study list for today: projects to learn, questions to practise, and ${App.isMicro() ? 'labs to solve' : 'a mock exam when one is due'}. Everything runs in this browser without internet.`)),
    App.planSettings(data.plan),
    App.planPace(data.plan));

  if (data.activeExam) {
    const ex = data.activeExam;
    const answered = ex.answers.filter(a => a.length).length;
    App.append(el, h('div', { class: 'alert info row between' },
      h('span', null, h('strong', null, 'Exam in progress: '), `${answered}/${ex.ids.length} answered, ${App.fmtTime(ex.remaining)} left.`),
      h('button', { class: 'btn primary', onclick: () => App.go('#/exam/run') }, 'Resume exam')));
  }
  const pr = data.activePractice;
  if (pr && !pr.finished) {
    App.append(el, h('div', { class: 'alert info row between' },
      h('span', null, h('strong', null, 'Practice in progress: '), `question ${pr.index + 1} of ${pr.ids.length}.`),
      h('button', { class: 'btn', onclick: () => App.go('#/practice/run') }, 'Continue practice')));
  }

  App.append(el, h('h2', null, `Today's list (${new Date().toLocaleDateString()})`), App.todayList(),
    h('h2', null, 'Last 7 days'), App.planHistory());

  if (App.guide.dates.length) App.append(el, h('h2', null, 'Key dates'), App.datesTable());

  const file = h('input', { type: 'file', accept: 'application/json', style: 'display:none', onchange: async e => {
    await App.store.importFile(e.target.files[0]);
    App.route();
  } });
  App.append(el,
    h('h2', null, 'Your progress'),
    h('div', { class: 'card' },
      h('p', { class: 'muted small' }, 'Progress is saved in the local database (data/progress.db) and in this browser. Export a backup file to move it to another computer.'),
      h('div', { class: 'row' },
        h('button', { class: 'btn', onclick: () => App.store.exportFile() }, 'Export backup'),
        h('button', { class: 'btn', onclick: () => file.click() }, 'Import backup'), file,
        h('button', { class: 'btn danger', onclick: App.confirmReset }, 'Reset progress'))),
  );
};

/** Open a certification's Today page (the router loads its content). */
App.chooseCert = function (id) {
  location.hash = `#/${App.slug(App.certById(id))}/home`;
};

/** Own-drawn badge: a hexagon for certifications, a circle for microcredentials, coloured by level. */
App.certBadge = function (c) {
  const label = c.badge || c.name.replace(App.cloudById(c.cloud).nameParts, '').split(' - ')[0];
  return App.h('span', { class: `cert-badge ${c.type} lv-${c.level.toLowerCase()}` }, label);
};

/** Answers, finished projects and solved labs in a credential's saved progress. */
App.certProgress = function (id) {
  const d = JSON.parse(localStorage.getItem(`examSim.${id}`) || '{}');
  const done = o => Object.values(o || {}).filter(x => x.done).length;
  return { answers: (d.answers || []).length, projects: done(d.projects), labs: done(d.labs) };
};

/** Short progress text of a ready credential, or null when nothing is saved. */
App.certProgressText = function (id) {
  const { answers, projects, labs } = App.certProgress(id);
  return answers || projects || labs ? `${labs ? `${labs} labs solved, ` : ''}${answers} answers, ${projects} projects done` : null;
};

/** One picker card: selectable when the credential is ready, greyed out while it is planned. */
App.certCard = function (c) {
  const h = App.h, ready = c.status === 'ready', progress = ready ? App.certProgressText(c.id) : null;
  return h('div', { class: `card stack cert-card ${ready ? 'accent' : 'planned'}` },
    App.certBadge(c),
    h('p', { style: 'margin:0' }, h('strong', null, c.name)),
    h('p', { class: 'muted small', style: 'margin:0' }, c.summary),
    ready
      ? h('div', { class: 'row', style: 'align-items:center' },
          h('button', { class: 'btn primary', onclick: () => App.chooseCert(c.id) }, `Select ${c.code}`),
          h('span', { class: 'muted small' }, progress || 'Not started'))
      : h('div', { class: 'row small' }, c.code && h('strong', null, c.code), h('span', { class: 'badge' }, 'Planned'),
          h('a', { href: c.page, target: '_blank', rel: 'noopener' }, 'Official page')));
};

/** One card of the cloud menu, in the colors of its cloud. */
App.cloudCard = function (cloud) {
  const h = App.h, certs = App.cloudCerts(cloud.id), ready = certs.filter(c => c.status === 'ready');
  const started = ready.filter(c => App.certProgressText(c.id)).length;
  return h('a', { class: 'card link accent stack cloud-card', 'data-cloud': cloud.id, href: `#/${cloud.id}` },
    App.sprite(cloud.sprite, 80),
    h('h2', { style: 'margin:0' }, cloud.name),
    h('p', { class: 'small', style: 'margin:0' }, cloud.summary),
    h('p', { class: 'muted small', style: 'margin:0' }, `${ready.length} of ${certs.length} ready${started ? `, ${started} started` : ''}`),
    h('span', { class: 'btn primary' }, `Select ${cloud.name}`));
};

/** First page: choose a cloud. */
App.views.clouds = function (el) {
  const h = App.h;
  App.append(el, h('section', { class: 'dialog stack' },
    h('span', { class: 'tab' }, 'Select world'),
    h('span', { class: 'kicker' }, 'Certification Simulation'),
    h('h1', { style: 'margin:0' }, 'Choose your cloud'),
    h('p', { class: 'muted', style: 'margin:0' }, 'Each cloud has its own certifications and role paths. You can change it at any time. Your progress in every cloud is kept.')),
    h('div', { class: 'grid cert-grid' }, App.clouds.map(App.cloudCard), App.builderCard()));
};

/** Certifications of the open cloud, grouped by level; choosing a ready one opens its simulator. */
App.views.picker = function (el) {
  const h = App.h, cloud = App.cloud(), certs = App.cloudCerts(cloud.id), ready = certs.filter(c => c.status === 'ready').length;
  App.append(el, h('section', { class: 'dialog stack' },
    h('span', { class: 'tab' }, 'Select player'),
    h('span', { class: 'kicker' }, cloud.fullName),
    h('h1', { style: 'margin:0' }, 'Choose your certification'),
    h('p', { class: 'muted', style: 'margin:0' }, ready
      ? `${ready} of ${certs.length} ${cloud.name} credentials are ready. Pick one to open its simulator (today plan, projects, exam, practice).`
      : `${certs.length} ${cloud.name} certifications are planned. None is ready yet.`),
    h('div', { class: 'row' },
      h('a', { class: 'btn', href: `#/${cloud.id}/roles` }, App.role() ? 'Change my role' : 'Find my path by role'),
      h('a', { class: 'btn ghost', href: '#/' }, 'Change cloud'))),
    App.role() ? h('section', { class: 'stack cert-group' },
      h('h2', { style: 'margin:0' }, `My path: ${App.role().name}`),
      h('div', { class: 'grid cert-grid' }, App.rolePath(App.role()).map(id => App.certCard(App.certById(id))))) : null,
    cloud.levels.map(level => {
      const list = certs.filter(c => c.level === level);
      return list.length ? h('section', { class: 'stack cert-group' },
        h('h2', { style: 'margin:0' }, level === 'Microcredential' ? 'Microcredentials' : level),
        h('div', { class: 'grid cert-grid' }, list.map(App.certCard))) : null;
    }));
};

/** Bar inside the simulator home showing the chosen certification, with a way back to the picker. */
App.certBar = function () {
  const h = App.h, cert = App.cert();
  return h('div', { class: 'cert-menu row' },
    h('span', { class: 'kicker' }, 'Certification'),
    h('strong', null, App.isMicro() ? cert.name : `${cert.code}: ${cert.name}`),
    h('button', { class: 'btn small ghost', onclick: () => App.go(`#/${cert.cloud}`) }, 'Change certification'));
};

/** Table of official key dates with a countdown. */
App.datesTable = function () {
  const h = App.h;
  return h('table', { class: 'table card' },
    h('tr', null, h('th', null, 'Date'), h('th', null, 'Event'), h('th', null, 'Days')),
    App.guide.dates.map(d => {
      const days = App.daysUntil(d.date);
      return h('tr', null, h('td', null, d.date), h('td', null, d.event),
        h('td', { class: 'muted' }, days > 0 ? `in ${days}` : 'passed'));
    }));
};

App.confirmReset = function () {
  const h = App.h;
  const close = App.modal('Reset all progress?', h('div', null,
    h('p', null, 'This deletes all answers, exam sessions, lesson scores and plan settings in this browser. Export a backup first if you want to keep them.'),
    h('div', { class: 'row' },
      h('button', { class: 'btn danger', onclick: () => { App.store.reset(); close(); App.route(); } }, 'Yes, reset'),
      h('button', { class: 'btn', onclick: () => close() }, 'Cancel'))));
};
