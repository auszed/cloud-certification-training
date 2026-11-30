/* Home ("Today"): the day's study list, pace to the exam, the video, key dates, and progress backup. */
App.views.home = function (el) {
  if (!App.cert()) return App.certPicker(el);
  const h = App.h, data = App.store.data, cert = App.cert();

  App.append(el, h('section', { class: 'dialog stack' },
    h('span', { class: 'tab' }, 'Player 1'),
    App.certBar(),
    h('h1', { style: 'margin:0' }, 'Today'),
    h('p', { class: 'muted', style: 'margin:0' }, 'Your study list for today: projects to learn, questions to practise, and a mock exam when one is due. Everything runs in this browser without internet.')),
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

  if (cert.video) {
    App.append(el, h('h2', null, `The ${cert.code} exam in 2 minutes`),
      h('div', { class: 'card cert-video' },
        h('video', { src: cert.video, poster: cert.poster, controls: '', preload: 'metadata' })));
  }

  App.append(el, h('h2', null, 'Key dates'), App.datesTable());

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

/** Open a certification's Today page (the router loads its content), or the picker with null. */
App.chooseCert = function (id) {
  location.hash = id ? `#/${App.slug(App.certById(id))}/home` : '#/';
};

App.views.picker = el => App.certPicker(el);

/** Order of the level groups on the picker. */
App.CERT_LEVELS = ['Business', 'Foundational', 'Associate', 'Professional', 'Specialty', 'Microcredential'];

/** Own-drawn badge: a hexagon for certifications, a circle for microcredentials, coloured by level. */
App.certBadge = function (c) {
  const label = c.name.replace('AWS Certified ', '').split(' - ')[0];
  return App.h('span', { class: `cert-badge ${c.type} lv-${c.level.toLowerCase()}` }, label);
};

/** Answers and finished projects in a credential's saved progress. */
App.certProgress = function (id) {
  const d = JSON.parse(localStorage.getItem(`examSim.${id}`) || '{}');
  return { answers: (d.answers || []).length, projects: Object.values(d.projects || {}).filter(p => p.done).length };
};

/** Short progress text of a ready credential, or null when nothing is saved. */
App.certProgressText = function (id) {
  const { answers, projects } = App.certProgress(id);
  return answers || projects ? `${answers} answers, ${projects} projects done` : null;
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
      : h('span', { class: 'badge' }, 'Planned'));
};

/** Home before a credential is chosen: the catalog grouped by level; choosing a ready one opens its simulator. */
App.certPicker = function (el) {
  const h = App.h, ready = App.certifications.filter(c => c.status === 'ready').length;
  App.append(el, h('section', { class: 'dialog stack' },
    h('span', { class: 'tab' }, 'Select player'),
    h('span', { class: 'kicker' }, 'Certification Simulation'),
    h('h1', { style: 'margin:0' }, 'Choose your certification'),
    h('p', { class: 'muted', style: 'margin:0' }, `${ready} of ${App.certifications.length} credentials are ready. Pick one to open its simulator (today plan, projects, exam, practice).`),
    h('div', { class: 'row' }, h('a', { class: 'btn', href: '#/roles' }, App.role() ? 'Change my role' : 'Find my path by role'))),
    App.role() ? h('section', { class: 'stack cert-group' },
      h('h2', { style: 'margin:0' }, `My path: ${App.role().name}`),
      h('div', { class: 'grid cert-grid' }, App.rolePath(App.role()).map(id => App.certCard(App.certById(id))))) : null,
    App.CERT_LEVELS.map(level => {
      const list = App.certifications.filter(c => c.level === level);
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
    h('strong', null, `${cert.code}: ${cert.name}`),
    h('button', { class: 'btn small ghost', onclick: () => App.chooseCert(null) }, 'Change certification'));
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
