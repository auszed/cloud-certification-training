/* Labs: a broken cloud system to repair in the browser, for the hands-on microcredentials. */

/** True when the loaded credential is a hands-on microcredential (labs instead of mock exams). */
App.isMicro = () => App.cert()?.type === 'microcredential';

App.views.labs = function (el, params) {
  if (params[0] === 'run') return App.labRunPage(el, params[1]);
  if (params[0] === 'result') return App.labResult(el, Number(params[1]));
  const lab = App.labs.find(l => l.id === params[0]);
  if (!lab) return App.labIndex(el);
  App.append(el, labPage(lab, App.store.data.labs[lab.id] ||= { set: {}, real: {} }, true));
};

const sameSet = (a, b) => a.length === b.length && a.every(i => b.includes(i));

/** Every setting of a lab as [key, setting], with key "resource.setting". */
const labSettings = lab => lab.resources.flatMap(r => r.settings.map(s => [`${r.id}.${s.id}`, s]));

/** Compare the chosen settings with the solution: one result per task, and the right settings that were changed. */
App.checkLab = function (lab, set) {
  const settings = Object.fromEntries(labSettings(lab));
  const right = key => sameSet(set[key] || settings[key].value, settings[key].want);
  const used = new Set(lab.tasks.flatMap(t => t.fix));
  return {
    tasks: lab.tasks.map(t => t.fix.every(right)),
    broken: Object.keys(settings).filter(k => !used.has(k) && !right(k)).map(k => settings[k].label),
  };
};

App.labDone = id => Boolean(App.store.data.labs[id]?.done);
App.labTag = lab => `Lab ${lab.skill.split('.').pop()}`;

/** Labs in objective order. */
App.labsInOrder = () => [...App.labs].sort((a, b) => a.skill.localeCompare(b.skill, undefined, { numeric: true }));

/** Multi-line options and long texts are drawn as cards; short ones as a drop-down list. */
const isLong = s => s.multi || s.options.some(o => o.includes('\n') || o.length > 60);

function optionText(text) {
  const h = App.h;
  return text.includes('\n') ? h('pre', { class: 'lab-code' }, text) : h('span', null, App.rich(text));
}

/** One setting: a drop-down list, or radio cards / check boxes for long options. */
function labSetting(key, s, set, onChange) {
  const h = App.h, chosen = set[key] || s.value;
  if (!isLong(s)) {
    return h('label', { class: 'lab-set' }, h('span', null, s.label),
      h('select', { onchange: e => onChange(key, [Number(e.target.value)]) },
        s.options.map((o, i) => h('option', { value: i, selected: chosen.includes(i) }, o))));
  }
  const pick = (i, on) => {
    const now = set[key] || s.value;
    onChange(key, s.multi ? (on ? [...now, i] : now.filter(x => x !== i)) : [i]);
  };
  return h('fieldset', { class: 'lab-set wide' }, h('legend', null, s.label, s.multi && h('span', { class: 'muted small' }, ' (tick all that should be there)')),
    s.options.map((o, i) => h('label', { class: 'lab-opt' },
      h('input', { type: s.multi ? 'checkbox' : 'radio', name: key, checked: chosen.includes(i), onchange: e => pick(i, e.target.checked) }),
      optionText(o))));
}

function labResource(r, set, onChange) {
  const h = App.h;
  return h('section', { class: 'card lab-res' },
    h('div', { class: 'row' },
      r.icon && h('img', { src: App.iconUrl(r.icon), alt: '', width: 36, height: 36 }),
      h('div', null, h('strong', null, r.name), h('div', { class: 'muted small' }, r.kind))),
    r.settings.map(s => labSetting(`${r.id}.${s.id}`, s, set, onChange)));
}

/** A task with its test result, and in study mode its hint and reason. */
function labTask(t, i, ok, state, study) {
  const h = App.h;
  return h('li', { class: ok === undefined ? '' : ok ? 'ok' : 'bad' },
    h('div', null, App.rich(t.text)),
    ok !== undefined && h('p', { class: 'lab-test' }, h('strong', null, ok ? 'Pass: ' : 'Fail: '), App.rich(ok ? t.ok : t.bad)),
    study && !ok && !state.shown && h('details', { class: 'small' }, h('summary', null, 'Hint'), App.rich(t.hint)),
    study && (ok || state.shown) && h('p', { class: 'small muted' }, App.rich(t.why)));
}

/** The whole lab: story, evidence, resources, tasks. Study mode adds hints, the solution and the real-account steps. */
function labPage(lab, state, study, onCheck) {
  const h = App.h, root = h('div', { class: 'lab' }), tasks = h('div', { class: 'card lab-tasks' });
  let result = null;
  const change = (key, value) => {
    state.set[key] = value;
    result = null;
    App.store.save();
    drawTasks();
  };
  const check = () => {
    result = App.checkLab(lab, state.set);
    if (result.tasks.every(Boolean) && !result.broken.length && !state.shown) state.done = true;
    App.store.save();
    onCheck?.(result);
    drawTasks();
  };
  const solve = () => {
    labSettings(lab).forEach(([k, s]) => { state.set[k] = [...s.want]; });
    state.shown = true;
    result = null;
    App.store.save();
    draw();
  };
  const reset = () => {
    state.set = {};
    state.shown = false;
    result = null;
    App.store.save();
    draw();
  };
  const drawTasks = () => App.fill(tasks,
    h('h3', null, 'Your tasks'),
    h('div', { class: 'row' },
      h('button', { class: 'btn primary', onclick: check }, 'Check my work'),
      study && h('button', { class: 'btn small', onclick: solve }, 'Show solution'),
      h('button', { class: 'btn small', onclick: reset }, 'Start again')),
    result?.broken.length > 0 && h('div', { class: 'alert warn small' }, `You changed something that was already right: ${result.broken.join(', ')}. Put it back.`),
    result && result.tasks.every(Boolean) && !result.broken.length && h('div', { class: 'alert ok' }, 'Every check passes. This lab is solved.'),
    h('ol', null, lab.tasks.map((t, i) => labTask(t, i, result?.tasks[i], state, study))));
  const draw = () => {
    App.fill(root,
      h('div', { class: 'row small' }, h('a', { href: '#/labs' }, 'Labs'), h('span', { class: 'badge' }, App.labTag(lab)), h('span', { class: 'badge' }, `${lab.minutes} min`), state.done && h('span', { class: 'badge ok' }, 'Solved')),
      h('h1', null, lab.title),
      h('p', { class: 'muted small' }, `Objective: ${App.skills[lab.skill].text}`),
      h('div', { class: 'card' }, h('h3', null, 'The situation'), h('p', null, App.rich(lab.story))),
      h('h2', null, 'Evidence'),
      lab.evidence.map((e, i) => h('details', { class: 'card', open: i === 0 }, h('summary', null, e.title), h('pre', { class: 'lab-code' }, e.text))),
      h('h2', null, 'The system'),
      h('p', { class: 'muted small' }, 'These are the settings as they are now. Change only what is wrong, then check your work.'),
      h('div', { class: 'lab-cols' }, h('div', null, lab.resources.map(r => labResource(r, state.set, change))), tasks),
      study && labReal(lab, state),
      study && labNext(lab));
    drawTasks();
  };
  draw();
  return root;
}

/** Steps, checks, cost and cleanup for doing the same work in the learner's own account. */
function labReal(lab, state) {
  const h = App.h, r = lab.real;
  const ticks = (name, items) => items.map((t, i) => {
    const key = `${name}${i}`;
    return h('label', { class: 'lab-opt' },
      h('input', { type: 'checkbox', checked: state.real[key], onchange: e => { state.real[key] = e.target.checked; App.store.save(); } }),
      h('span', null, App.rich(t)));
  });
  return h('details', { class: 'card', style: 'margin-top:18px' }, h('summary', null, `Do it in your own ${App.cloud().name} account (optional)`),
    h('div', { class: 'alert warn small' }, h('strong', null, 'Cost: '), App.rich(r.cost)),
    h('h3', null, 'Build and fix it in the console'), ticks('do', r.steps),
    h('h3', null, 'Check that it works'), ticks('see', r.verify),
    h('h3', null, 'Delete everything'), ticks('del', r.cleanup));
}

/** What to open after a lab: the project and questions on the same objective, and the docs. */
function labNext(lab) {
  const h = App.h, project = App.projects.find(p => p.skills.includes(lab.skill));
  return h('div', { class: 'card', style: 'margin-top:18px' }, h('h3', null, 'Keep going'),
    h('div', { class: 'row' },
      project && h('a', { class: 'btn small', href: `#/projects/${project.id}` }, 'See the architecture'),
      h('button', { class: 'btn small', onclick: () => App.startPractice(App.filterQuestions({ skill: lab.skill }), 'practice') }, 'Check yourself with questions')),
    h('ul', { class: 'clean small' }, lab.refs.map(u => h('li', null, h('a', { href: u, target: '_blank', rel: 'noopener' }, u.replace(App.cloud().docs, `${App.cloud().name} docs: `))))));
}

App.labIndex = function (el) {
  const h = App.h, labs = App.labsInOrder(), lab = App.guide.lab;
  App.append(el,
    h('h1', null, 'Labs'),
    h('p', { class: 'xp-lead' }, `Each lab is a system with something wrong in it. Read the evidence, change the settings that are wrong and check your work, as you do in the ${App.cloud().name} console.`),
    h('p', { class: 'muted small' }, `${labs.filter(l => App.labDone(l.id)).length} of ${labs.length} labs solved. Nothing here touches a real ${App.cloud().name} account.`),
    h('div', { class: 'grid wide' }, labs.map(l => h('a', { class: 'card link xp-card', href: `#/labs/${l.id}` },
      h('div', { class: 'row small' }, h('span', { class: 'badge' }, App.labTag(l)), h('span', { class: 'badge' }, `${l.minutes} min`), App.labDone(l.id) && h('span', { class: 'badge ok' }, 'Solved')),
      h('div', { class: 'pj-icons' }, [...new Set(l.resources.map(r => r.icon).filter(Boolean))].slice(0, 5).map(i => h('img', { src: App.iconUrl(i), alt: '', width: 32, height: 32 }))),
      h('h3', null, l.title),
      h('p', { class: 'muted small' }, App.skills[l.skill].text)))),
    h('h2', null, 'Timed run'),
    h('div', { class: 'card stack' },
      h('p', { style: 'margin:0' }, `All ${labs.length} labs in ${lab.minutes} minutes, the time AWS gives. No hints and no solutions. The clock stops when you leave the page here; in the real lab it can't be paused.`),
      App.store.data.labRun
        ? h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#/labs/run' }, `Continue, ${App.fmtTime(App.store.data.labRun.remaining)} left`))
        : h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: startRun }, 'Start the timed run'))),
    App.labRunTable());
};

/** Finished timed runs, newest first. */
App.labRunTable = function () {
  const h = App.h, runs = App.store.data.labRuns;
  return runs.length > 0 && h('table', { class: 'table card', style: 'margin-top:14px' },
    h('tr', null, h('th', null, 'Date'), h('th', null, 'Tasks passed'), h('th', null, 'Time'), h('th', null, '')),
    runs.map((r, i) => h('tr', null, h('td', null, new Date(r.date).toLocaleDateString()),
      h('td', { class: 'num' }, `${r.passed} of ${r.total} (${App.pct(r.passed, r.total)}%)`),
      h('td', { class: 'num' }, App.fmtTime(r.seconds)),
      h('td', null, h('a', { href: `#/labs/result/${i}` }, 'Results')))).reverse());
};

function startRun() {
  const total = App.guide.lab.minutes * 60;
  App.store.data.labRun = { remaining: total, total, order: App.shuffle(App.labs.map(l => l.id)), labs: {} };
  App.store.save();
  App.go('#/labs/run');
}

/** Score the run: a task counts when its settings are right and nothing else in that lab was broken. */
function endRun() {
  App.cleanup?.();
  App.cleanup = null;
  const data = App.store.data, run = data.labRun;
  const items = run.order.map(id => {
    const r = App.checkLab(App.labs.find(l => l.id === id), run.labs[id]?.set || {});
    return { lab: id, ok: r.tasks.map(t => t && !r.broken.length), broken: r.broken };
  });
  const all = items.flatMap(x => x.ok);
  data.labRuns.push({ date: Date.now(), passed: all.filter(Boolean).length, total: all.length, seconds: run.total - run.remaining, items });
  data.labRun = null;
  App.store.save();
  App.go(`#/labs/result/${data.labRuns.length - 1}`);
}

App.labRunPage = function (el, id) {
  const h = App.h, run = App.store.data.labRun;
  if (!run) return App.go('#/labs');
  const lab = App.labs.find(l => l.id === (id || run.order[0]));
  const state = (run.labs[lab.id] ||= { set: {}, real: {} });
  const timer = h('span', { class: 'timer' }), nav = h('div', { class: 'row' });
  const paint = () => {
    App.fill(timer, App.icon('clock'), App.fmtTime(run.remaining));
    timer.classList.toggle('low', run.remaining <= 600);
  };
  const drawNav = () => App.fill(nav, run.order.map((x, i) =>
    h('a', { class: `btn small ${x === lab.id ? 'on' : ''}`, href: `#/labs/run/${x}` }, `${i + 1}${run.labs[x]?.done ? ' ok' : ''}`)));
  const tick = setInterval(() => {
    run.remaining -= 1;
    paint();
    if (run.remaining % 5 === 0) App.store.save();
    if (run.remaining <= 0) endRun();
  }, 1000);
  App.cleanup = () => { clearInterval(tick); App.store.save(); };
  paint();
  drawNav();
  App.append(el,
    h('div', { class: 'exam-bar' }, h('strong', null, 'Timed run'), timer, nav, h('span', { style: 'flex:1' }),
      h('a', { class: 'btn small', href: '#/labs' }, 'Pause'),
      h('button', { class: 'btn small primary', onclick: confirmEnd }, 'End run')),
    labPage(lab, state, false, drawNav));
};

function confirmEnd() {
  const h = App.h;
  const close = App.modal('End the timed run?', h('div', null,
    h('p', null, 'All labs are checked as they are now.'),
    h('div', { class: 'row' },
      h('button', { class: 'btn primary', onclick: () => { close(); endRun(); } }, 'End and check'),
      h('button', { class: 'btn', onclick: () => close() }, 'Keep working'))));
}

App.labResult = function (el, n) {
  const h = App.h, run = App.store.data.labRuns[n];
  if (!run) return App.go('#/labs');
  App.append(el,
    h('div', { class: 'row small' }, h('a', { href: '#/labs' }, 'Labs')),
    h('h1', null, `Timed run: ${run.passed} of ${run.total} tasks passed`),
    h('p', { class: 'muted' }, `Time used: ${App.fmtTime(run.seconds)}. AWS doesn't publish the pass mark of this lab, so aim for every task.`),
    run.items.map(x => {
      const lab = App.labs.find(l => l.id === x.lab);
      return h('div', { class: 'card', style: 'margin-top:14px' },
        h('div', { class: 'row between' }, h('h3', null, lab.title), h('a', { class: 'btn small', href: `#/labs/${lab.id}` }, 'Open lab')),
        x.broken.length > 0 && h('p', { class: 'small muted' }, `Changed although it was right: ${x.broken.join(', ')}. No task in this lab counts.`),
        h('ul', { class: 'lab-list' }, lab.tasks.map((t, i) => h('li', { class: x.ok[i] ? 'ok' : 'bad' },
          App.rich(t.text), h('p', { class: 'small muted' }, App.rich(t.why))))));
    }));
};
