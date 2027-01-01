/* Code drills: fill the one blank in a code snippet from 4 choices, then read what the component does.
   Results are kept in store.data.code and stay out of the exam statistics. */
App.CODE_KINDS = {
  sdk: 'SageMaker Python SDK', boto3: 'boto3', azsdk: 'Azure SDK for Python', cli: 'CLI and JSON policies',
  iac: 'Infrastructure as code', config: 'Config files', query: 'Queries', app: 'Application code', ml: 'ML libraries',
};

App.views.code = function (el, params) {
  if (params[0] === 'run') return App.codeRun(el);
  App.codeSetup(el);
};

/** Per-drill results: {id: {ok, n, t}} with the last result, the number of tries and the time. */
App.codeResults = () => (App.store.data.code ||= {});

App.codeFilter = function (f) {
  const res = App.codeResults();
  return App.codeDrills.filter(d =>
    (!f.domain || App.skills[d.skill].domain === Number(f.domain)) &&
    (!f.kind || d.kind === f.kind) &&
    (!f.missed || (res[d.id] && !res[d.id].ok)));
};

/** Start a session over drills: unseen first when asked, at most count. */
App.startCode = function (drills, count, unseenFirst) {
  const res = App.codeResults();
  let list = App.shuffle(drills);
  if (unseenFirst) list = [...list.filter(d => !res[d.id]), ...list.filter(d => res[d.id])];
  App.store.data.activeCode = { ids: list.slice(0, count || list.length).map(d => d.id), index: 0, results: [], orders: {} };
  App.store.save();
  App.go(App.certHash('code/run'));
};

App.codeSetup = function (el) {
  const h = App.h;
  if (!App.codeDrills.length) {
    return App.append(el, h('h1', null, 'Code'), h('p', { class: 'muted' }, 'No code drills for this certification yet.'));
  }
  const f = { domain: '', kind: '', missed: false, unseenFirst: true, count: 20 };
  const info = h('p', { class: 'muted' });
  const res = App.codeResults();
  const update = () => {
    const pool = App.codeFilter(f);
    info.textContent = `${pool.length} drills match, ${pool.filter(d => !res[d.id]).length} not seen yet.`;
  };
  const select = (key, options) => h('select', { onchange: e => { f[key] = e.target.value; update(); } },
    options.map(([v, label]) => h('option', { value: v }, label)));
  const check = (key, label) => h('label', { class: 'row' },
    h('input', { type: 'checkbox', checked: f[key], onchange: e => { f[key] = e.target.checked; update(); } }), label);
  const tried = Object.values(res), right = tried.filter(r => r.ok).length;
  update();
  App.append(el,
    h('h1', null, 'Code'),
    h('p', null, 'Fill the blank in real cloud code. After each answer you see what the component does and why the other choices are wrong.'),
    h('div', { class: 'kpis' },
      h('div', { class: 'kpi' }, h('div', { class: 'value' }, App.codeDrills.length), h('div', { class: 'label' }, 'drills')),
      h('div', { class: 'kpi' }, h('div', { class: 'value' }, tried.length), h('div', { class: 'label' }, 'tried')),
      h('div', { class: 'kpi' }, h('div', { class: 'value' }, `${App.pct(right, tried.length)}%`), h('div', { class: 'label' }, 'right on the last try'))),
    h('div', { class: 'card' },
      h('div', { class: 'row' },
        select('domain', [['', 'All domains'], ...App.guide.domains.map(d => [d.id, `Domain ${d.id}: ${d.name}`])]),
        select('kind', [['', 'All code kinds'], ...Object.entries(App.CODE_KINDS).filter(([k]) => App.codeDrills.some(d => d.kind === k))]),
        select('count', [[20, '20 drills'], [10, '10 drills'], [50, '50 drills'], [0, 'All matching']])),
      h('div', { class: 'row', style: 'margin-top:10px' }, check('missed', 'Missed only'), check('unseenFirst', 'Unseen first')),
      info,
      h('button', { class: 'btn primary', onclick: () => App.startCode(App.codeFilter(f), Number(f.count), f.unseenFirst) }, 'Start')));
};

/** The snippet with its blank: empty while answering, then the picked option colored right or wrong. */
App.codeBlock = function (d, picked, done) {
  const h = App.h;
  const [before, after] = d.code.split('____');
  const ok = done && picked === d.answer[0];
  const blank = done
    ? h('span', { class: `code-blank ${ok ? 'ok' : 'bad'}` }, d.options[picked], !ok && h('span', { class: 'code-fix' }, ` ${d.options[d.answer[0]]}`))
    : h('span', { class: 'code-blank' }, picked == null ? '____' : d.options[picked]);
  return h('pre', { class: `code-snippet lang-${d.lang}` }, before, blank, after);
};

App.codeTags = function (d) {
  const h = App.h, s = App.skills[d.skill];
  return h('div', { class: 'tags' },
    h('span', { class: `badge d${s.domain}` }, `Domain ${s.domain}`),
    h('span', { class: 'badge', title: s.text }, `Skill ${d.skill} - ${s.short}`),
    h('span', { class: 'badge' }, App.CODE_KINDS[d.kind]),
    h('span', { class: 'badge new' }, d.component));
};

App.codeRun = function (el) {
  const h = App.h, s = App.store.data.activeCode;
  if (!s) return App.go(App.certHash('code'));
  if (s.index >= s.ids.length) return App.codeSummary(el, s);
  const d = App.codeDrills.find(x => x.id === s.ids[s.index]);
  const order = (s.orders[d.id] ||= App.shuffle([...d.options.keys()]));
  App.store.save();
  let sel = [], done = false;
  const card = h('div', { class: 'card code-card' });

  const pick = i => { if (!done) { sel = [i]; render(); } };
  const submit = () => {
    if (done || !sel.length) return;
    done = true;
    const ok = App.recordCode(d, sel);
    s.results.push({ id: d.id, ok, sel });
    App.store.save();
    render();
  };
  const next = () => { s.index++; App.store.save(); App.route(); };

  const render = () => App.fill(card,
    App.codeTags(d),
    h('div', { class: 'q-stem' }, h('strong', null, d.title), ': choose what goes in the blank.'),
    App.codeBlock(d, sel[0], done),
    App.optionList(d, order, sel, done, pick),
    h('div', { class: 'row', style: 'margin-top:14px' },
      !done && h('button', { class: 'btn primary', disabled: !sel.length, onclick: submit }, 'Check'),
      done && h('button', { class: 'btn primary', onclick: next }, s.index + 1 < s.ids.length ? 'Next drill' : 'See results'),
      h('span', { class: 'muted small' }, 'Keys: 1-4 select, Enter check/next.')),
    done && App.feedback(d, sel, order));

  const onKey = e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    const n = '1234'.indexOf(e.key) + 1 || 'abcd'.indexOf(e.key.toLowerCase()) + 1;
    if (n) pick(order[n - 1]);
    else if (e.key === 'Enter') (done ? next : submit)();
  };
  document.addEventListener('keydown', onKey);
  App.cleanup = () => document.removeEventListener('keydown', onKey);

  App.append(el,
    h('div', { class: 'row between', style: 'margin-bottom:10px' },
      h('strong', null, `Code drill ${s.index + 1} of ${s.ids.length}`),
      h('span', { class: 'row' }, h('span', { class: 'muted' }, `${s.results.filter(r => r.ok).length} right so far`),
        h('button', { class: 'btn small', onclick: () => { s.ids = s.ids.slice(0, s.index); App.store.save(); App.route(); } }, 'End session'))),
    card);
  render();
};

App.codeSummary = function (el, s) {
  const h = App.h;
  const n = s.results.length, c = s.results.filter(r => r.ok).length;
  const wrong = s.results.filter(r => !r.ok);
  const byId = id => App.codeDrills.find(x => x.id === id);
  App.append(el, h('h1', null, 'Code session complete'),
    h('div', { class: 'kpis' },
      h('div', { class: 'kpi' }, h('div', { class: 'value' }, `${App.pct(c, n)}%`), h('div', { class: 'label' }, `${c} of ${n} right`)),
      h('div', { class: 'kpi' }, h('div', { class: 'value' }, wrong.length), h('div', { class: 'label' }, 'to repeat'))),
    h('div', { class: 'row', style: 'margin:16px 0' },
      wrong.length > 0 && h('button', { class: 'btn primary', onclick: () => App.startCode(wrong.map(r => byId(r.id)), 0, false) }, 'Repeat missed'),
      h('a', { class: 'btn', href: App.certHash('code') }, 'New session')),
    wrong.length > 0 && h('h2', null, 'Review missed drills'),
    wrong.map(r => {
      const d = byId(r.id);
      return h('details', { class: 'card', style: 'margin-bottom:10px' },
        h('summary', null, `${d.title} (${d.component})`),
        App.codeTags(d),
        App.codeBlock(d, r.sel[0], true),
        App.feedback(d, r.sel, s.orders[r.id]));
    }));
};

/** Lower-case letters and digits only, so GetObject, get_object and get-object are the same. */
App.plainName = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/** API operations that the drills prove in `verify` and use in their code: {operation: {service: [drills]}}. */
App.codeIndex = function () {
  const index = {};
  for (const d of App.codeDrills) {
    const words = new Set(d.code.replace('____', d.options[d.answer[0]]).match(/[\w-]+/g).map(App.plainName));
    for (const v of d.verify) {
      const [, service, op] = v.match(/^(?:api|iam):([\w-]+):(\w+)/) || [];
      if (!op || !words.has(App.plainName(op))) continue;
      const drills = ((index[op] ||= {})[service] ||= []);
      if (!drills.includes(d)) drills.push(d);
    }
  }
  return index;
};

/** True when text names the operation. One-word names are also English words, so they need "API", "operation" or "call" after them. */
App.namesMethod = (text, op) =>
  new RegExp(/[a-z][A-Z]/.test(op) ? `\\b${op}\\b` : `\\b${op}\`? (API|operation|call)\\b`).test(text);

/** The services a question means by an operation that several services have: the one written before it (`ecr:PutImage`,
    "Glue CreateTable"), else those that share a docs guide with the question, else those it mentions, else all of them. */
App.methodServices = function (q, text, op, services) {
  const names = Object.keys(services);
  const written = [...text.matchAll(new RegExp(`(\\w+)[: ]${op}\\b`, 'g'))].map(m => m[1].toLowerCase());
  const guides = refs => (refs || []).map(r => r.split('/')[3]);
  const named = names.filter(s => written.some(w => s.startsWith(w)));
  const shared = names.filter(s => services[s].some(d => guides(d.refs).some(g => guides(q.refs).includes(g))));
  const mentioned = names.filter(s => new RegExp(`\\b${s.split('-')[0]}\\b`, 'i').test(text));
  return [named, shared, mentioned, names].find(list => list.length);
};

/** True if the text uses this name as code. A plain word such as `table` only counts as a call or in backticks of its own. */
App.namesCode = (text, name) => new RegExp(/^[A-Z]?[a-z]+$/.test(name)
  ? `(?<!\\w)${name}\\(|(?<!\`)\`\\.?${name}\`(?!\`)` : `(?<!\\w)${name}(?!\\w)`).test(text);

/** Drills that list the functions and statements they show in `names`, for clouds without an API index: [{ops, drill}]. */
App.codeByName = function (q, text) {
  const best = new Map();
  for (const d of App.codeDrills) {
    for (const name of d.names || []) {
      if (!App.namesCode(text, name)) continue;
      if (!best.has(name) || (d.skill === q.skill && best.get(name).skill !== q.skill)) best.set(name, d);
    }
  }
  return [...new Set(best.values())].map(drill => ({ ops: [...best.keys()].filter(n => best.get(n) === drill), drill }));
};

/** The best drill for each method named in a question: [{ops, drill}]. Methods with the same drill share one entry. */
App.codeFor = function (q) {
  const text = [q.question, ...q.options, ...(q.optionNotes || []), q.explanation].join('\n');
  const found = App.codeByName(q, text);
  for (const [op, services] of Object.entries(App.codeIndex())) {
    if (!App.namesMethod(text, op)) continue;
    const score = d => 2 * (App.plainName(d.options[d.answer[0]]) === App.plainName(op)) + (d.skill === q.skill);
    for (const service of App.methodServices(q, text, op, services)) {
      const drill = services[service].reduce((best, d) => (score(d) > score(best) ? d : best));
      const entry = found.find(f => f.drill === drill);
      if (!entry) found.push({ ops: [op], drill });
      else if (!entry.ops.includes(op)) entry.ops.push(op);
    }
  }
  return found;
};

/** The code of every method named in a question, open after a wrong answer. */
App.codeRow = function (q, open) {
  const h = App.h;
  return App.codeFor(q).map(({ ops, drill }) => {
    const body = h('div');
    App.fill(body,
      App.codeBlock(drill, drill.answer[0], true),
      h('p', { class: 'small' }, App.rich(drill.explanation)),
      h('button', { class: 'btn small', onclick: () => App.codePractice(body, drill) }, 'Practice this code'));
    return h('details', { class: 'code-row', open },
      h('summary', null, 'Code: ', ops.map((op, i) => [i > 0 && ', ', h('code', null, op)]), ` - ${drill.component}`), body);
  });
};

/** One drill answered in place, without starting a Code session. */
App.codePractice = function (el, d) {
  const h = App.h, order = App.shuffle([...d.options.keys()]);
  const render = picked => App.fill(el,
    App.codeBlock(d, picked, picked != null),
    App.optionList(d, order, picked == null ? [] : [picked], picked != null, i => { App.recordCode(d, [i]); render(i); }),
    picked != null && App.feedback(d, [picked], order));
  render();
};

/** Save the result of one drill; returns whether it was right. */
App.recordCode = function (d, sel) {
  const ok = App.isCorrect(d, sel), res = App.codeResults();
  res[d.id] = { ok, n: (res[d.id]?.n || 0) + 1, t: Date.now() };
  App.store.save();
  return ok;
};
