/* Exam simulation: presets, timer, flags, navigator, Help, pause/resume, submit. */
App.views.exam = function (el, params) {
  if (App.isMicro()) return App.go('#/labs');
  if (params[0] === 'run') return App.examRun(el);
  App.examSetup(el);
};

/** Exam forms of the selected certification, from its guide: {standard, beta?}, each with label, count, minutes and note. */
App.examPresets = () => Object.fromEntries(['standard', 'beta'].filter(k => App.guide.formats[k]).map(k => {
  const f = App.guide.formats[k];
  return [k, { label: `${k[0].toUpperCase()}${k.slice(1)} exam`, count: f.questions, minutes: f.minutes, cases: f.cases, note: f.simNote }];
}));

/** Order questions so that skills take turns: one question per skill in each round. */
function bySkillTurns(pool) {
  const lists = {};
  App.shuffle(pool).forEach(q => (lists[q.skill] ||= []).push(q));
  const turns = App.shuffle(Object.values(lists)), out = [];
  for (let i = 0; out.length < pool.length; i++) turns.forEach(l => { if (l[i]) out.push(l[i]); });
  return out;
}

/** Pick question ids by domain weight (largest remainder): unseen questions first, spread evenly over the domain's skills. Case studies come last, each in one piece. */
App.sampleExam = function (count, domainIds, caseCount = 0) {
  const block = App.pickCases(caseCount);
  const domains = App.guide.domains.filter(d => domainIds.includes(d.id));
  const total = domains.reduce((s, d) => s + d.weight, 0);
  const quotas = domains.map(d => ({ d, x: (count * d.weight) / total }));
  quotas.forEach(r => { r.n = Math.floor(r.x); });
  const left = count - quotas.reduce((s, r) => s + r.n, 0);
  [...quotas].sort((a, b) => (b.x - b.n) - (a.x - a.n)).slice(0, left).forEach(r => { r.n++; });
  const seen = App.seenIds(), picked = [], spare = [];
  quotas.forEach(r => {
    r.n -= block.filter(q => q.domain === r.d.id).length;
    const pool = App.filterQuestions({ domain: r.d.id });
    const ordered = [...bySkillTurns(pool.filter(q => !seen.has(q.id))), ...bySkillTurns(pool.filter(q => seen.has(q.id)))];
    picked.push(...ordered.slice(0, r.n));
    spare.push(...ordered.slice(r.n));
  });
  picked.push(...App.shuffle(spare).slice(0, count - block.length - picked.length));
  return [...App.shuffle(picked), ...block].map(q => q.id);
};

App.startExam = function (preset, label, count, minutes, domainIds, showTags, caseCount) {
  const ids = App.sampleExam(count, domainIds, caseCount);
  App.store.data.activeExam = {
    id: `ex-${Date.now()}`, preset, label, ids, showTags,
    orders: Object.fromEntries(ids.map(id => [id, App.shuffle([...App.byId[id].options.keys()])])),
    answers: ids.map(() => []), flags: ids.map(() => false), spent: ids.map(() => 0),
    index: 0, total: minutes * 60, remaining: minutes * 60, started: Date.now(),
  };
  App.store.save();
  App.go('#/exam/run');
};

App.examSetup = function (el) {
  const h = App.h, active = App.store.data.activeExam;
  const allDomains = App.guide.domains.map(d => d.id);
  const custom = { count: 30, minutes: 60, domains: [...allDomains] };
  let showTags = true;
  App.append(el, h('h1', null, 'Exam simulation'),
    h('p', { class: 'muted' }, `Questions are drawn by the official domain weights (${App.guide.domains.map(d => d.range || d.weight).join('/')}), unseen questions first and spread over the skills. No feedback until you submit. You can pause and continue later.`));
  if (active) {
    App.append(el, h('div', { class: 'alert info row between' },
      h('span', null, `Exam in progress: ${active.label}, ${App.fmtTime(active.remaining)} left.`),
      h('span', { class: 'row' },
        h('button', { class: 'btn primary', onclick: () => App.go('#/exam/run') }, 'Resume'),
        h('button', { class: 'btn danger', onclick: () => { App.store.data.activeExam = null; App.store.save(); App.route(); } }, 'Abandon'))));
  }
  const available = App.questions.length;
  const start = (preset, p) => App.startExam(preset, p.label, Math.min(p.count, available), p.minutes, allDomains, showTags, p.cases);
  const presetCard = ([key, p]) => h('div', { class: 'card' }, h('h3', null, p.label),
    h('p', null, h('strong', null, `${p.count} questions, ${p.minutes} minutes`)),
    h('p', { class: 'muted small' }, p.note),
    h('button', { class: 'btn primary', disabled: !!active, onclick: () => start(key, p) }, 'Start'));
  App.append(el, h('div', { class: 'grid wide' },
    Object.entries(App.examPresets()).map(presetCard),
    h('div', { class: 'card stack' }, h('h3', null, 'Custom exam'),
      h('div', { class: 'row' },
        h('label', { class: 'inline' }, 'Questions', h('input', { type: 'number', min: 5, max: 200, value: custom.count, style: 'width:80px', oninput: e => { custom.count = Number(e.target.value); } })),
        h('label', { class: 'inline' }, 'Minutes', h('input', { type: 'number', min: 5, max: 300, value: custom.minutes, style: 'width:80px', oninput: e => { custom.minutes = Number(e.target.value); } }))),
      h('div', { class: 'row small' }, App.guide.domains.map(d => h('label', { class: 'inline' },
        h('input', { type: 'checkbox', checked: true, onchange: e => {
          custom.domains = e.target.checked ? [...custom.domains, d.id] : custom.domains.filter(x => x !== d.id);
        } }), `D${d.id}`))),
      h('div', null, h('button', { class: 'btn primary', disabled: !!active, onclick: () => {
        const pool = App.filterQuestions({}).filter(q => custom.domains.includes(q.domain)).length;
        App.startExam('custom', 'Custom exam', Math.min(custom.count, pool), custom.minutes, custom.domains, showTags);
      } }, 'Start custom exam')))),
    h('p', null, h('label', { class: 'inline' }, h('input', { type: 'checkbox', checked: true, onchange: e => { showTags = e.target.checked; } }),
      'Show domain and skill tags during the exam (turn off for a more realistic exam)')),
    h('p', { class: 'muted small' }, `${available} questions available in the bank.`));
};

App.examRun = function (el) {
  const h = App.h, ex = App.store.data.activeExam;
  if (!ex) return App.go('#/exam');
  const card = h('div', { class: 'card' }), nav = h('div', { class: 'navgrid' });
  const timer = h('span', { class: 'timer' }), flagBtn = h('button', { class: 'btn small' });

  const q = () => App.byId[ex.ids[ex.index]];
  const go = i => { ex.index = Math.max(0, Math.min(ex.ids.length - 1, i)); App.store.save(); render(); window.scrollTo(0, 0); };
  const pick = i => {
    const cur = q(), sel = ex.answers[ex.index];
    if (cur.type === 'single') ex.answers[ex.index] = [i];
    else if (sel.includes(i)) ex.answers[ex.index] = sel.filter(x => x !== i);
    else ex.answers[ex.index] = [...sel, i].slice(-cur.answer.length);
    App.store.save();
    render();
  };
  const toggleFlag = () => { ex.flags[ex.index] = !ex.flags[ex.index]; App.store.save(); render(); };

  const render = () => {
    const cur = q();
    App.fill(card,
      h('div', { class: 'row between' }, h('strong', null, `Question ${ex.index + 1} of ${ex.ids.length}`),
        cur.type === 'multi' && h('span', { class: 'badge multi' }, `Select ${cur.answer.length}`)),
      App.casePanel(cur),
      ex.showTags && App.questionTags(cur),
      h('div', { class: 'q-stem' }, App.rich(cur.question)),
      App.optionList(cur, ex.orders[cur.id], ex.answers[ex.index], false, pick),
      h('div', { class: 'row between', style: 'margin-top:14px' },
        h('span', { class: 'row' },
          h('button', { class: 'btn', disabled: ex.index === 0, onclick: () => go(ex.index - 1) }, 'Previous'),
          h('button', { class: 'btn primary', disabled: ex.index === ex.ids.length - 1, onclick: () => go(ex.index + 1) }, 'Next')),
        h('span', { class: 'muted small' }, 'Keys: 1-6 select, arrows move, F flag.')));
    App.fill(flagBtn, App.icon('flag'), ex.flags[ex.index] ? 'Flagged' : 'Flag for review');
    flagBtn.className = `btn small ${ex.flags[ex.index] ? 'on' : ''}`;
    App.fill(nav, ex.ids.map((id, i) => h('button', {
      class: [ex.answers[i].length ? 'answered' : '', ex.flags[i] ? 'flagged' : '', i === ex.index ? 'current' : ''].join(' '),
      title: `${ex.answers[i].length ? 'Answered' : 'Unanswered'}${ex.flags[i] ? ', flagged' : ''}`,
      onclick: () => go(i),
    }, i + 1)));
  };
  const tick = () => {
    ex.remaining -= 1;
    ex.spent[ex.index] += 1;
    App.fill(timer, App.icon('clock'), App.fmtTime(ex.remaining));
    timer.classList.toggle('low', ex.remaining <= 300);
    if (ex.remaining % 5 === 0) App.store.save();
    if (ex.remaining <= 0) App.submitExam();
  };
  const onKey = e => {
    if (document.querySelector('.modal-back') || e.target.tagName === 'INPUT') return;
    const order = ex.orders[q().id];
    const n = '123456'.indexOf(e.key) + 1;
    if (n && n <= order.length) pick(order[n - 1]);
    else if (e.key === 'ArrowRight') go(ex.index + 1);
    else if (e.key === 'ArrowLeft') go(ex.index - 1);
    else if (e.key.toLowerCase() === 'f') toggleFlag();
  };
  const interval = setInterval(tick, 1000);
  document.addEventListener('keydown', onKey);
  App.cleanup = () => { clearInterval(interval); document.removeEventListener('keydown', onKey); App.store.save(); };

  flagBtn.addEventListener('click', toggleFlag);
  App.fill(timer, App.icon('clock'), App.fmtTime(ex.remaining));
  App.append(el,
    h('div', { class: 'exam-bar' },
      h('strong', null, ex.label), timer, flagBtn,
      App.guide.shortNames && h('button', { class: 'btn small', onclick: App.examHelp }, App.icon('help'), 'Help'),
      h('span', { style: 'flex:1' }),
      h('button', { class: 'btn small', onclick: () => App.go('#/home') }, App.icon('pause'), 'Pause'),
      h('button', { class: 'btn small primary', onclick: App.confirmSubmit }, 'End exam')),
    card,
    h('div', { class: 'card', style: 'margin-top:14px' },
      h('div', { class: 'row between' }, h('strong', null, 'Question navigator'),
        h('span', { class: 'muted small' }, 'Blue = answered, dot = flagged')),
      h('div', { style: 'margin-top:10px' }, nav)));
  render();
};

/** Exam Help: the short service names shown in the real exam. */
App.examHelp = function () {
  const h = App.h;
  App.modal(`Help: ${App.cloud().name} service short names`, h('div', null,
    h('p', { class: 'small muted' }, 'The real exam uses these short names. The same list is in its Help feature.'),
    App.shortNamesTable(),
    h('p', { class: 'small muted' }, App.guide.shortNamesNote)));
};

App.confirmSubmit = function () {
  const h = App.h, ex = App.store.data.activeExam;
  const unanswered = ex.answers.filter(a => !a.length).length, flagged = ex.flags.filter(Boolean).length;
  const close = App.modal('End the exam?', h('div', null,
    h('p', null, `${ex.ids.length - unanswered} of ${ex.ids.length} answered. ${unanswered} unanswered (scored as incorrect), ${flagged} flagged for review.`),
    h('div', { class: 'row' },
      h('button', { class: 'btn primary', onclick: () => { close(); App.submitExam(); } }, 'Submit exam'),
      unanswered > 0 && h('button', { class: 'btn', onclick: () => { close(); App.jumpTo(ex.answers.findIndex(a => !a.length)); } }, 'Go to first unanswered'),
      flagged > 0 && h('button', { class: 'btn', onclick: () => { close(); App.jumpTo(ex.flags.indexOf(true)); } }, 'Go to first flagged'),
      h('button', { class: 'btn', onclick: () => close() }, 'Return to exam'))));
};

App.jumpTo = function (i) {
  App.store.data.activeExam.index = i;
  App.store.save();
  App.route();
};

/** Score the active exam, record every answer, save the session, and show results. */
App.submitExam = function () {
  if (App.cleanup) App.cleanup();
  App.cleanup = null;
  const ex = App.store.data.activeExam, store = App.store;
  const items = ex.ids.map((id, i) => {
    const q = App.byId[id], sel = ex.answers[i];
    const ok = App.isCorrect(q, sel);
    store.record(q, sel, ok, 'exam', ex.spent[i]);
    return { q: id, sel, ok, flagged: ex.flags[i], sec: ex.spent[i] };
  });
  store.data.sessions.push({
    id: ex.id, preset: ex.preset, label: ex.label, date: Date.now(),
    total: items.length, correct: items.filter(r => r.ok).length,
    seconds: ex.total - ex.remaining, limit: ex.total, items, orders: ex.orders,
  });
  store.data.activeExam = null;
  store.save();
  App.go(`#/results/${ex.id}`);
};
