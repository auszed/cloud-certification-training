/* Recommendations (projects and lessons picked for your mistakes) and the daily study list shown on the Today page. */

/** Projects or lessons ranked by how many of the given (missed) skills they cover. */
App.recommend = function (items, skills, max = 3) {
  const count = {};
  skills.forEach(s => { count[s] = (count[s] || 0) + 1; });
  return items
    .map(l => ({ l, n: l.skills.reduce((t, s) => t + (count[s] || 0), 0) }))
    .filter(x => x.n > 0)
    .sort((a, b) => b.n - a.n)
    .slice(0, max)
    .map(x => x.l);
};

App.recommendLessons = (skills, max) => App.recommend(App.lessons, skills, max);

/** Cards for the projects and lessons that cover a list of missed skills. */
App.recommendBlock = function (missedSkills) {
  const h = App.h;
  const card = (kind, hash, x) => h('a', { class: 'card link', href: hash, style: 'text-decoration:none;color:inherit' },
    h('span', { class: 'kicker' }, kind), h('h3', null, x.title), h('p', { class: 'muted small' }, `Skills ${x.skills.join(', ')}`));
  const cards = [
    ...App.recommend(App.projects, missedSkills).map(p => card(`Project ${p.tag}`, `#/projects/${p.id}`, p)),
    ...App.recommendLessons(missedSkills, 1).map(l => card('Lesson', `#/lesson/${l.id}`, l)),
  ];
  return cards.length > 0 && h('div', null, h('h2', null, 'Study picked for your mistakes'), h('div', { class: 'grid' }, cards));
};


/** The old plan page is now the Today page. */
App.views.plan = () => App.go('#/home');

/** Today's checklist: projects show their own progress, the other items are ticked by hand. */
App.todayList = function () {
  const h = App.h, plan = App.store.data.plan, today = App.today();
  const done = new Set(plan.done[today] || []);
  const tick = (key, on) => {
    if (on) done.add(key); else done.delete(key);
    plan.done[today] = [...done];
    App.store.save();
  };
  return h('div', { class: 'stack' },
    App.planItems(plan.daily).map(it => {
      const isDone = it.done ?? done.has(it.key);
      const quest = h('div', { class: `quest${isDone ? ' done' : ''}` },
        h('label', { class: 'row body' },
          h('input', { type: 'checkbox', checked: isDone, disabled: it.done !== undefined, onchange: e => { tick(it.key, e.target.checked); quest.classList.toggle('done', e.target.checked); } }),
          h('div', null, h('strong', null, it.title), h('div', { class: 'muted small' }, it.detail))),
        it.action);
      return quest;
    }),
    h('p', { class: 'muted small' }, 'A project is ticked when you reach its recap. Tick the other items when you finish them.'));
};

App.planSettings = function (plan) {
  const h = App.h;
  const save = () => { App.store.save(); App.route(); };
  const ga = App.guide.gaDate;
  return h('div', { class: 'card row' },
    h('label', null, 'Exam date ', h('input', { type: 'date', value: plan.examDate || '', onchange: e => { plan.examDate = e.target.value || null; save(); } })),
    ga && h('button', { class: 'btn small', onclick: () => { plan.examDate = ga; save(); } }, `Use GA start: ${new Date(`${ga}T00:00`).toLocaleDateString()}`),
    h('label', null, 'New questions per day ', h('select', { onchange: e => { plan.daily = Number(e.target.value); save(); } },
      [10, 20, 30, 50, 80].map(n => h('option', { value: n, selected: n === plan.daily }, n)))));
};

/** Days left and the pace needed to see every bank question before the exam. */
App.planPace = function (plan) {
  const h = App.h;
  const total = App.questions.length, seen = App.seenIds().size;
  if (!plan.examDate) return h('div', { class: 'alert' }, 'Pick an exam date to see your pace and how many projects to do each day.');
  const days = App.daysUntil(plan.examDate);
  if (days < 0) return h('div', { class: 'alert' }, `Your exam date ${plan.examDate} has passed. Set a new date.`);
  const need = Math.ceil((total - seen) / Math.max(1, days));
  const onTrack = need <= plan.daily;
  return h('div', { class: 'card' },
    h('div', { class: 'row between' },
      h('strong', null, `${days} day${days === 1 ? '' : 's'} until your exam (${new Date(`${plan.examDate}T00:00`).toLocaleDateString()})`),
      h('span', { class: 'small status' }, App.icon(onTrack ? 'check' : 'cross'), onTrack ? 'On track' : 'Behind pace')),
    App.meter(total ? seen / total : 0, 'accent'),
    h('p', { class: 'small muted' }, `Seen ${seen} of ${total} bank questions. To see the rest before the exam, answer about ${need} new questions per day; your goal is ${plan.daily}.`),
    h('p', { class: 'small muted' }, `Projects done: ${App.projects.filter(p => App.store.data.projects[p.id]?.done).length} of ${App.projects.length}. ${App.isMicro() ? App.labsLine() : App.passLine()}`));
};

/** One sentence on the estimated pass probability. */
App.passLine = function () {
  const pass = App.stats.passProbability();
  return pass.locked ? `Pass estimate unlocks after ${pass.need} more exam-mode answers.` : `Estimated chance to pass: ${Math.round(pass.prob * 100)}%.`;
};

/** Projects in study order: by exam domain, the ML track before GenAI, then by number. */
App.projectsInOrder = () => [...App.projects].sort((a, b) =>
  a.domain - b.domain || b.track.localeCompare(a.track) || parseInt(a.tag.split(' ')[1], 10) - parseInt(b.tag.split(' ')[1], 10));

/** Today's projects, fixed for the day: enough each day to finish all of them 2 days before the exam (4 a day without a date). */
App.todayProjects = function () {
  const plan = App.store.data.plan, today = App.today();
  if (plan.projectDay?.date !== today) {
    const left = App.projectsInOrder().filter(p => !App.store.data.projects[p.id]?.done);
    const days = plan.examDate ? Math.max(1, App.daysUntil(plan.examDate) - 2) : left.length / 4;
    plan.projectDay = { date: today, ids: left.slice(0, Math.ceil(left.length / days)).map(p => p.id) };
    App.store.save();
  }
  return plan.projectDay.ids.map(id => App.projects.find(p => p.id === id)).filter(Boolean);
};

/** Today's checklist entries, each with an action button. */
App.planItems = function (daily) {
  const h = App.h, data = App.store.data;
  const missed = Object.entries(data.missed).sort((a, b) => a[1] - b[1]).map(([id]) => App.byId[id]).filter(Boolean);
  const weak = App.weakSkillQuestions(daily);
  return [
    ...(App.isMicro() ? App.labItems() : []),
    ...App.todayProjects().map(p => ({ key: `project-${p.id}`, done: !!data.projects[p.id]?.done,
      title: `Project ${p.tag}: ${p.title}`,
      detail: `${p.minutes} min, skills ${p.skills.join(', ')}. ${App.projectStatus(p)}. ${App.projectScore(p)}`,
      action: h('a', { class: 'btn small', href: `#/projects/${p.id}` }, 'Open') })),
    { key: 'missed', title: `Review missed questions (${Math.min(20, missed.length)})`,
      detail: missed.length ? `${missed.length} in your missed queue; start with the oldest 20.` : 'Your missed queue is empty.',
      action: missed.length > 0 && h('button', { class: 'btn small', onclick: () => App.startPractice(missed.slice(0, 20), 'missed', 0, false) }, 'Start') },
    { key: 'new', title: `New questions from your weakest skills (${daily})`,
      detail: weak.skills.length ? `Skills ${weak.skills.slice(0, 6).join(', ')}${weak.skills.length > 6 ? ' and more' : ''}` : 'No questions available.',
      action: weak.questions.length > 0 && h('button', { class: 'btn small', onclick: () => App.startPractice(weak.questions, 'practice', daily) }, 'Start') },
    ...(App.isMicro() ? [] : [App.mockItem()]),
  ];
};

/** The mock exam entry: due every 7 days, or every 3 days in the last 3 weeks. */
App.mockItem = function () {
  const h = App.h, data = App.store.data, std = App.examPresets().standard;
  const every = data.plan.examDate && App.daysUntil(data.plan.examDate) <= 21 ? 3 : 7;
  const lastMock = Math.max(0, ...data.sessions.map(s => s.date)) || data.answers[0]?.t || Date.now();
  const sinceMock = Math.floor((Date.now() - lastMock) / 86400000);
  const mockDue = sinceMock >= every;
  return { key: 'mock', title: mockDue ? 'Full mock exam (due today)' : `Full mock exam (next in ${every - sinceMock} day${every - sinceMock === 1 ? '' : 's'})`,
    detail: mockDue ? `Take a Standard exam (${std.count} questions, ${std.minutes} minutes) under exam conditions.` : `One mock every ${every} days. Projects and questions come first today.`,
    action: mockDue && h('a', { class: 'btn small', href: '#/exam' }, 'Go to exams') };
};

/** Questions from the weakest skills (smoothed accuracy; untried skills count as 50%) until `count` are unseen. */
App.weakSkillQuestions = function (count) {
  const acc = App.stats.group(App.stats.answers(), q => q.skill);
  const seen = App.seenIds();
  const score = id => (acc[id] ? (acc[id].c + 1) / (acc[id].n + 2) : 0.5);
  const ranked = App.shuffle(Object.keys(App.skills)).sort((a, b) => score(a) - score(b));
  const skills = [], questions = [];
  for (const id of ranked) {
    const qs = App.questions.filter(q => q.skill === id);
    if (!qs.length) continue;
    skills.push(id);
    questions.push(...qs);
    if (questions.filter(q => !seen.has(q.id)).length >= count) break;
  }
  return { skills, questions };
};

/** Answers, accuracy, and ticked plan items for the last 7 days. */
App.planHistory = function () {
  const h = App.h, data = App.store.data;
  const days = [...Array(7).keys()].map(i => App.today(new Date(Date.now() - i * 86400000)));
  return h('table', { class: 'table card' },
    h('tr', null, h('th', null, 'Day'), h('th', null, 'Answered'), h('th', null, 'Accuracy'), h('th', null, 'Plan items ticked')),
    days.map(d => {
      const list = data.answers.filter(a => App.today(new Date(a.t)) === d);
      return h('tr', null, h('td', null, d),
        h('td', { class: 'num' }, list.length),
        h('td', { class: 'num' }, list.length ? `${App.pct(list.filter(a => a.ok).length, list.length)}%` : '-'),
        h('td', { class: 'num' }, (data.plan.done[d] || []).length));
    }));
};
