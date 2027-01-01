/* Global namespace, content registration and small DOM helpers. */
window.App = {
  guide: null,
  certifications: [],
  roles: [],
  questions: [],
  visuals: {},
  library: {},
  lessons: [],
  explainers: [],
  explainerStubs: [],
  projects: [],
  projectStubs: [],
  labs: [],
  cases: [],
  codeDrills: [],
  widgets: {},
  views: {},
  byId: {},
  skills: {},
  loadErrors: [],
  cleanup: null,
};

function setGuide(guide) { App.guide = guide; }
function addQuestions(list) { App.questions.push(...list); }
function addVisuals(list) { list.forEach(v => { App.visuals[v.id] = v; }); }
function addLibrary(list) { list.forEach(e => { App.library[e.id] = e; }); }
function addLessons(list) { App.lessons.push(...list); }
function addExplainers(list) { App.explainers.push(...list); }
function addExplainerStubs(list) { App.explainerStubs.push(...list); }
function addProjects(list) { App.projects.push(...list); }
function addProjectStubs(list) { App.projectStubs.push(...list); }
function addLabs(list) { App.labs.push(...list); }
function addCases(list) { App.cases.push(...list); }
function addCodeDrills(list) { App.codeDrills.push(...list); }
function addCertifications(list) { App.certifications = list; }
function addRoles(list) { App.roles = list; }

/** Create an element. Strings become text nodes; `on*` attributes become listeners. */
App.h = function (tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  return App.append(el, kids);
};

/** Append children, flattening arrays and skipping null/false. */
App.append = function (el, ...kids) {
  for (const kid of kids.flat(Infinity)) {
    if (kid == null || kid === false) continue;
    el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return el;
};

/** Replace all children of el. */
App.fill = function (el, ...kids) {
  el.replaceChildren();
  return App.append(el, kids);
};

/** Text with `inline code` rendered as <code>, and ```several lines of code``` as a block. */
App.rich = function (text) {
  const inline = t => t.split('`').map((part, i) => (i % 2 ? App.h('code', null, part) : part));
  return String(text).split('```').flatMap((part, i) => (i % 2 ? App.h('span', { class: 'code-block' }, part) : inline(part)));
};

App.shuffle = function (arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

App.pct = (c, n) => (n ? Math.round((100 * c) / n) : 0);

/** True when the selection exactly matches the correct option set. */
App.isCorrect = function (q, sel) {
  return sel.length === q.answer.length && q.answer.every(i => sel.includes(i));
};

App.fmtTime = function (sec) {
  const s = Math.max(0, Math.round(sec));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  const mm = String(m).padStart(2, '0'), ss = String(r).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
};

App.today = function (d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

App.daysUntil = function (isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  return Math.ceil((new Date(y, m - 1, d) - new Date(new Date().toDateString())) / 86400000);
};

/** Build lookup tables after all content files are loaded. */
App.indexData = function () {
  for (const d of App.guide.domains) {
    for (const t of d.tasks) {
      for (const s of t.skills) App.skills[s.id] = { ...s, task: t.id, taskName: t.name, domain: d.id };
    }
  }
  for (const q of App.questions) {
    const s = App.skills[q.skill];
    App.byId[q.id] = q;
    q.domain = s.domain;
    q.task = s.task;
    q.isNew = s.new;
  }
};

App.domainName = id => App.guide.domains.find(d => d.id === Number(id)).name;

App.snippet = function (text, n) {
  const plain = text.replace(/`+/g, m => (m.length > 2 ? ' ' : ''));
  return plain.length > n ? plain.slice(0, n - 1) + '...' : plain;
};

/** Share of the exam: the official range such as "25-30%" where the provider publishes one. */
App.weightText = d => d.range || `${d.weight}%`;

/** Questions matching {domain, task, skill, newOnly}; empty fields match everything. Case study questions stay with their case. */
App.filterQuestions = function (f) {
  return App.questions.filter(q => !q.case &&
    (!f.domain || q.domain === Number(f.domain)) &&
    (!f.task || q.task === f.task) &&
    (!f.skill || q.skill === f.skill) &&
    (!f.newOnly || q.isNew));
};

/** Label for skills that are new in this exam version, for example "New in C02". */
App.newLabel = () => `New in ${App.guide.code.split('-')[1]}`;

/** Tag line shown on every question: domain, task, skill, and the new-skill label. */
App.questionTags = function (q) {
  const h = App.h, s = App.skills[q.skill];
  return h('div', { class: 'tags' },
    h('span', { class: `badge d${q.domain}` }, `Domain ${q.domain}`),
    h('span', { class: 'badge' }, `Task ${q.task}`),
    h('span', { class: 'badge', title: s.text }, `Skill ${q.skill} - ${s.short}`),
    q.isNew && h('span', { class: 'badge new' }, App.newLabel()),
    q.type === 'multi' && h('span', { class: 'badge multi' }, 'Multiple response'));
};

/** Simple modal dialog; returns a close function. */
App.modal = function (title, body) {
  const h = App.h;
  const onKey = e => { if (e.key === 'Escape') close(); };
  const close = () => { back.remove(); document.removeEventListener('keydown', onKey); };
  document.addEventListener('keydown', onKey);
  const back = h('div', { class: 'modal-back', onclick: e => { if (e.target === back) close(); } },
    h('div', { class: 'modal', role: 'dialog', 'aria-label': title },
      h('div', { class: 'modal-head' }, h('h3', null, title), h('button', { class: 'btn ghost', onclick: close }, 'Close')),
      h('div', { class: 'modal-body' }, body)));
  document.body.append(back);
  return close;
};
