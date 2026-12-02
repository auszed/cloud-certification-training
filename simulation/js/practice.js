/* Practice mode: filtered question sets at your own pace with instant feedback. */
App.views.practice = function (el, params) {
  if (params[0] === 'run') return App.practiceRun(el);
  if (params[0] === 'skill') return App.startPractice(App.filterQuestions({ skill: params[1] }), 'practice');
  if (params[0] === 'domain') return App.startPractice(App.filterQuestions({ domain: params[1] }), 'practice', 20);
  App.practiceSetup(el);
};

/** Start a practice session over the given questions (unseen first), then open it. */
App.startPractice = function (questions, mode, count, unseenFirst = true) {
  const seen = App.seenIds();
  let list = App.shuffle(questions);
  if (unseenFirst) list = [...list.filter(q => !seen.has(q.id)), ...list.filter(q => seen.has(q.id))];
  App.runPractice(list.slice(0, count || list.length).map(q => q.id), mode);
};

App.runPractice = function (ids, mode) {
  App.store.data.activePractice = { mode, ids, index: 0, results: [], orders: {}, finished: false };
  App.store.save();
  App.go('#/practice/run');
};

App.seenIds = () => new Set(App.store.data.answers.map(a => a.q));

App.practiceSetup = function (el) {
  const h = App.h, g = App.guide, active = App.store.data.activePractice;
  const f = { domain: '', task: '', newOnly: false, unseenFirst: true, count: 20 };
  const seen = App.seenIds();
  const info = h('p', { class: 'muted' });
  const update = () => {
    const pool = App.filterQuestions(f);
    info.textContent = `${pool.length} questions match, ${pool.filter(q => !seen.has(q.id)).length} not seen yet.`;
  };
  const taskSel = h('select', { onchange: e => { f.task = e.target.value; update(); } });
  const fillTasks = () => App.fill(taskSel, h('option', { value: '' }, 'All tasks'),
    ...g.domains.filter(d => !f.domain || d.id === Number(f.domain))
      .flatMap(d => d.tasks.map(t => h('option', { value: t.id }, `Task ${t.id}: ${t.name}`))));
  fillTasks();
  update();

  App.append(el, h('h1', null, 'Practice'),
    h('p', { class: 'muted' }, 'Answer at your own pace. After each question you see the result, the explanation, and a diagram of what went wrong.'));
  if (active && !active.finished) {
    App.append(el, h('div', { class: 'alert info row between' },
      h('span', null, `Unfinished session: question ${active.index + 1} of ${active.ids.length}.`),
      h('span', { class: 'row' },
        h('button', { class: 'btn primary', onclick: () => App.go('#/practice/run') }, 'Continue'),
        h('button', { class: 'btn', onclick: () => { App.store.data.activePractice = null; App.store.save(); App.route(); } }, 'Discard'))));
  }
  App.append(el, h('div', { class: 'card stack' },
    h('div', { class: 'row' },
      h('select', { onchange: e => { f.domain = e.target.value; f.task = ''; fillTasks(); update(); } },
        h('option', { value: '' }, 'All domains'), g.domains.map(d => h('option', { value: d.id }, `Domain ${d.id}: ${d.name}`))),
      taskSel),
    h('div', { class: 'row' },
      App.questions.some(q => q.isNew) && h('label', { class: 'inline' }, h('input', { type: 'checkbox', onchange: e => { f.newOnly = e.target.checked; update(); } }), `${App.newLabel()} skills only`),
      h('label', { class: 'inline' }, h('input', { type: 'checkbox', checked: true, onchange: e => { f.unseenFirst = e.target.checked; } }), 'Unseen questions first'),
      h('label', { class: 'inline' }, 'Questions',
        h('select', { onchange: e => { f.count = Number(e.target.value); } },
          [10, 20, 50, 0].map(n => h('option', { value: n, selected: n === 20 }, n ? String(n) : 'All'))))),
    info,
    h('div', { class: 'row' },
      h('button', { class: 'btn primary', onclick: () => App.startPractice(App.filterQuestions(f), 'practice', f.count, f.unseenFirst) }, 'Start practice'),
      h('a', { class: 'btn', href: '#/missed' }, `Missed questions (${Object.keys(App.store.data.missed).length})`))),
    App.caseCards());
};

App.practiceRun = function (el) {
  const h = App.h, s = App.store.data.activePractice;
  if (!s) return App.go('#/practice');
  if (s.index >= s.ids.length) return App.practiceSummary(el, s);
  const q = App.byId[s.ids[s.index]];
  if (!s.orders[q.id]) s.orders[q.id] = App.shuffle([...q.options.keys()]);
  const order = s.orders[q.id];
  App.store.save();
  let sel = [], done = false, hint = false;
  const started = Date.now();
  const correct = s.results.filter(r => r.ok).length;
  const card = h('div', { class: 'card' });

  const pick = i => {
    if (done) return;
    if (q.type === 'single') sel = [i];
    else if (sel.includes(i)) sel = sel.filter(x => x !== i);
    else sel = [...sel, i].slice(-q.answer.length);
    render();
  };
  const submit = () => {
    if (done || sel.length !== q.answer.length) return;
    done = true;
    const ok = App.isCorrect(q, sel);
    s.results.push({ q: q.id, ok, sel });
    App.store.record(q, sel, ok, s.mode, (Date.now() - started) / 1000);
    App.store.save();
    render();
  };
  const next = () => { s.index++; App.store.save(); App.route(); };

  const render = () => {
    App.fill(card, 
      App.casePanel(q),
      App.questionTags(q),
      h('div', { class: 'q-stem' }, App.rich(q.question)),
      App.optionList(q, order, sel, done, pick),
      hint && !done && h('div', { class: 'hint' }, App.icon('bulb'), ' ', q.hint),
      h('div', { class: 'row', style: 'margin-top:14px' },
        !done && h('button', { class: 'btn primary', disabled: sel.length !== q.answer.length, onclick: submit }, 'Submit answer'),
        !done && h('button', { class: 'btn', onclick: () => { hint = true; render(); } }, App.icon('bulb'), 'Hint'),
        done && h('button', { class: 'btn primary', onclick: next }, s.index + 1 < s.ids.length ? 'Next question' : 'See results'),
        h('span', { class: 'muted small' }, q.type === 'multi' ? `Select ${q.answer.length}. ` : '', 'Keys: 1-6 select, Enter submit/next, H hint.')),
      done && App.feedback(q, sel, order));
  };
  const onKey = e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    const n = '123456'.indexOf(e.key) + 1 || 'abcdef'.indexOf(e.key.toLowerCase()) + 1;
    if (n && n <= order.length) pick(order[n - 1]);
    else if (e.key === 'Enter') (done ? next : submit)();
    else if (e.key.toLowerCase() === 'h' && !done) { hint = true; render(); }
  };
  document.addEventListener('keydown', onKey);
  App.cleanup = () => document.removeEventListener('keydown', onKey);

  App.append(el, 
    h('div', { class: 'row between', style: 'margin-bottom:10px' },
      h('strong', null, `${s.mode === 'missed' ? 'Missed questions' : 'Practice'}: question ${s.index + 1} of ${s.ids.length}`),
      h('span', { class: 'row' }, h('span', { class: 'muted' }, `${correct} correct so far`),
        h('button', { class: 'btn small', onclick: () => { s.ids = s.ids.slice(0, s.index); App.store.save(); App.route(); } }, 'End session'))),
    card);
  render();
};

/** Answer options in display order. After submit they are colored by correctness. */
App.optionList = function (q, order, sel, done, onPick) {
  const h = App.h;
  return h('div', { class: 'options' }, order.map((i, pos) => {
    let cls = sel.includes(i) ? 'selected' : '';
    if (done) {
      if (q.answer.includes(i)) cls = sel.includes(i) || q.type === 'single' ? 'correct' : 'correct missed';
      else if (sel.includes(i)) cls = 'wrong';
      else cls = '';
    }
    return h('button', { class: `option ${cls}`, disabled: done, onclick: () => onPick(i) },
      h('span', { class: 'letter' }, 'ABCDEF'[pos]), h('span', null, App.rich(q.options[i])));
  }));
};

App.practiceSummary = function (el, s) {
  const h = App.h;
  s.finished = true;
  App.store.save();
  const n = s.results.length, c = s.results.filter(r => r.ok).length;
  const wrong = s.results.filter(r => !r.ok);
  App.append(el, h('h1', null, 'Session complete'),
    h('div', { class: 'kpis' },
      h('div', { class: 'kpi' }, h('div', { class: 'value' }, `${App.pct(c, n)}%`), h('div', { class: 'label' }, `${c} of ${n} correct`)),
      h('div', { class: 'kpi' }, h('div', { class: 'value' }, wrong.length), h('div', { class: 'label' }, 'added to missed questions'))),
    App.domainTable(s.results),
    h('div', { class: 'row', style: 'margin:16px 0' },
      wrong.length > 0 && h('button', { class: 'btn primary', onclick: () => App.startPractice(wrong.map(r => App.byId[r.q]), s.mode, 0, false) }, 'Retry the wrong ones'),
      h('a', { class: 'btn', href: '#/missed' }, 'All missed questions'),
      h('a', { class: 'btn', href: '#/practice' }, 'New session')),
    wrong.length > 0 && h('h2', null, 'Review wrong answers'),
    wrong.map(r => App.reviewItem(App.byId[r.q], r.sel, s.orders[r.q])));
};

/** Score table per domain for a list of {q, ok} results. */
App.domainTable = function (results) {
  const h = App.h;
  return h('table', { class: 'table card', style: 'margin-top:14px' },
    h('tr', null, h('th', null, 'Domain'), h('th', null, 'Score'), h('th', { style: 'width:40%' }, '')),
    App.guide.domains.map(d => {
      const rs = results.filter(r => App.byId[r.q].domain === d.id);
      if (!rs.length) return null;
      const p = App.pct(rs.filter(r => r.ok).length, rs.length);
      return h('tr', null, h('td', null, h('span', { class: `badge d${d.id}` }, `D${d.id}`), ' ', d.name),
        h('td', null, `${p}% (${rs.filter(r => r.ok).length}/${rs.length})`),
        h('td', null, h('div', { class: `bar ${p >= 70 ? 'ok' : 'bad'}` }, h('span', { style: `width:${p}%` }))));
    }));
};

/** Collapsible review of one answered question with full feedback. */
App.reviewItem = function (q, sel, order) {
  const h = App.h;
  return h('details', { class: 'card', style: 'margin-bottom:10px' },
    h('summary', null, App.snippet(q.question, 140)),
    App.casePanel(q),
    App.questionTags(q),
    h('div', { class: 'q-stem' }, App.rich(q.question)),
    App.optionList(q, order, sel, true, () => {}),
    App.feedback(q, sel, order));
};

/* Missed questions: wrong answers stay here until answered correctly. */
App.views.missed = function (el) {
  const h = App.h, missed = App.store.data.missed;
  const ids = Object.keys(missed).filter(id => App.byId[id]).sort((a, b) => missed[a] - missed[b]);
  const qs = ids.map(id => App.byId[id]);
  App.append(el, h('h1', null, `Missed questions (${qs.length})`),
    h('p', { class: 'muted' }, 'Every question you answer wrong, in practice or in an exam, lands here. It leaves the list as soon as you answer it correctly.'));
  if (!qs.length) return App.append(el, h('div', { class: 'alert ok' }, 'Nothing to repeat right now.'));
  App.append(el,
    h('div', { class: 'row', style: 'margin-bottom:14px' },
      h('button', { class: 'btn primary', onclick: () => App.startPractice(qs, 'missed', 0, false) }, `Practice all ${qs.length}`),
      qs.length > 10 && h('button', { class: 'btn', onclick: () => App.startPractice(qs.slice(0, 10), 'missed', 0, false) }, 'Practice the 10 oldest'),
      App.guide.domains.map(d => {
        const dq = qs.filter(q => q.domain === d.id);
        return dq.length > 0 && h('button', { class: 'btn', onclick: () => App.startPractice(dq, 'missed', 0, false) }, `Domain ${d.id} (${dq.length})`);
      })),
    h('table', { class: 'table card' },
      h('tr', null, h('th', null, 'Question'), h('th', null, 'Skill'), h('th', null, 'Missed on')),
      qs.map(q => h('tr', null,
        h('td', null, App.snippet(q.question, 110)),
        h('td', { class: 'small' }, h('span', { class: `badge d${q.domain}` }, q.skill), ' ', App.skills[q.skill].short),
        h('td', { class: 'small muted' }, new Date(missed[q.id]).toLocaleDateString())))));
};
