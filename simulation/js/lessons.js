/* Courses by exam domain, the lesson player, and lesson results with the best score kept. */
App.views.lessons = function (el) {
  const h = App.h, done = App.store.data.lessons;
  App.append(el, h('h1', null, 'Lessons'),
    h('p', { class: 'muted' }, 'One course per exam domain. Each lesson has key points, a diagram, and hands-on exercises with feedback. Your best score is kept.'),
    App.guide.domains.map(d => {
      const ls = App.lessons.filter(l => l.domain === d.id);
      const finished = ls.filter(l => done[l.id]);
      const avg = finished.length ? Math.round(finished.reduce((s, l) => s + done[l.id].best, 0) / finished.length) : null;
      return h('section', null,
        h('h2', { class: 'domain-head' }, App.sprite(App.DOMAIN_SPRITES[d.id], 32, d.id), h('span', { class: `badge d${d.id}` }, `Domain ${d.id}`), d.name),
        h('p', { class: 'muted small' }, `${finished.length} of ${ls.length} lessons done${avg === null ? '' : `, average best score ${avg}%`}.`),
        ls.length ? h('div', { class: 'grid' }, ls.map(App.lessonCard)) : h('p', { class: 'muted small' }, 'No lessons for this domain yet.'));
    }));
};

App.lessonCard = function (l) {
  const h = App.h, r = App.store.data.lessons[l.id];
  return h('a', { class: 'card link', href: `#/lesson/${l.id}`, style: 'text-decoration:none;color:inherit' },
    h('h3', null, l.title),
    h('p', { class: 'muted small' }, `Skills ${l.skills.join(', ')}. ${l.exercises.length} exercises.`),
    r ? [App.meter(r.best / 100, 'accent'), h('div', { class: 'small', style: 'margin-top:6px' }, `Best ${r.best}%, ${r.attempts} attempt${r.attempts > 1 ? 's' : ''}`)]
      : h('div', { class: 'small muted' }, 'Not started'));
};

App.views.lesson = function (el, params) {
  const h = App.h;
  const l = App.lessons.find(x => x.id === params[0]);
  if (!l) return App.go('#/lessons');
  const scores = [];
  const body = h('div');
  const essays = App.explainers.filter(x => x.skills.some(s => l.skills.includes(s)));
  const step = i => (i === l.exercises.length ? App.lessonResults(body, l, scores) : App.exerciseCard(body, l, i, scores, () => step(i + 1)));
  App.append(el,
    h('p', { class: 'small' }, h('a', { href: '#/lessons' }, 'Lessons'), ` / Domain ${l.domain}`),
    h('h1', null, l.title),
    h('div', { class: 'row' }, l.skills.map(s => h('a', { class: `badge d${l.domain}`, href: `#/practice/skill/${s}` }, `Skill ${s} - ${App.skills[s].short}`))),
    essays.length > 0 && h('div', { class: 'chips' }, App.explainerChips(essays)),
    h('div', { class: 'card', style: 'margin-top:12px' }, h('h3', null, 'Key points'), h('ul', null, l.notes.map(n => h('li', null, App.rich(n))))),
    l.visual && App.diagram.render(App.diagram.resolve({ use: l.visual })),
    h('h2', null, 'Exercises'),
    body);
  step(0);
};

/** One exercise with Check, feedback, and Next. */
App.exerciseCard = function (body, l, i, scores, next) {
  const h = App.h, ex = l.exercises[i];
  const box = h('div'), fb = h('div');
  const widget = App.exercise[ex.type](ex, box);
  const nextBtn = h('button', { class: 'btn primary', hidden: true, onclick: next }, i + 1 < l.exercises.length ? 'Next exercise' : 'See lesson results');
  const checkBtn = h('button', { class: 'btn primary', onclick: () => {
    scores[i] = widget.check();
    checkBtn.hidden = true;
    nextBtn.hidden = false;
    App.fill(fb, App.exerciseFeedback(scores[i], ex.explanation));
    nextBtn.focus();
  } }, 'Check');
  App.fill(body, h('div', { class: 'ex-card' },
    h('div', { class: 'row between' }, h('span', { class: 'ex-type' }, App.EX_LABELS[ex.type]), h('span', { class: 'muted small' }, `Exercise ${i + 1} of ${l.exercises.length}`)),
    h('p', null, h('strong', null, App.rich(ex.prompt))),
    box, fb,
    h('div', { class: 'row', style: 'margin-top:12px' }, checkBtn, nextBtn)));
};

App.exerciseFeedback = function (score, explanation) {
  const h = App.h;
  const [cls, text] = score === 1 ? ['ok', 'Correct.'] : score > 0 ? ['warn', `Partly correct (${Math.round(score * 100)}%).`] : ['bad', 'Not quite.'];
  return h('div', { class: `alert ${cls}`, style: 'margin-top:12px' },
    h('div', { class: 'status' }, App.icon(score === 1 ? 'check' : 'cross'), h('strong', null, text)),
    h('div', { style: 'margin-top:4px' }, App.rich(explanation)));
};

/** Save the attempt, keep the best score, and show the per-exercise breakdown. */
App.lessonResults = function (body, l, scores) {
  const h = App.h;
  const score = Math.round((100 * scores.reduce((a, b) => a + b, 0)) / l.exercises.length);
  const prev = App.store.data.lessons[l.id];
  const rec = { best: Math.max(score, prev ? prev.best : 0), last: score, attempts: (prev ? prev.attempts : 0) + 1, t: Date.now() };
  App.store.data.lessons[l.id] = rec;
  App.store.save();
  const kpi = (value, label) => h('div', { class: 'kpi' }, h('div', { class: 'value' }, value), h('div', { class: 'label' }, label));
  App.fill(body, h('div', { class: 'card' },
    h('h2', null, 'Lesson results'),
    h('div', { class: 'kpis' },
      kpi(`${score}%`, 'This attempt'),
      kpi(`${rec.best}%`, !prev || score > prev.best ? 'New best score' : 'Best score'),
      kpi(rec.attempts, 'Attempts')),
    h('table', { class: 'table', style: 'margin-top:12px' }, l.exercises.map((ex, i) => h('tr', null,
      h('td', null, `${i + 1}. ${App.EX_LABELS[ex.type]}`),
      h('td', { class: 'num' }, `${Math.round(scores[i] * 100)}%`)))),
    h('div', { class: 'row', style: 'margin-top:12px' },
      h('button', { class: 'btn primary', onclick: () => App.go(`#/lesson/${l.id}`) }, 'Retry lesson'),
      h('a', { class: 'btn', href: '#/lessons' }, 'All lessons'),
      l.skills.map(s => h('a', { class: 'btn', href: `#/practice/skill/${s}` }, `Practice skill ${s}`)))));
  window.scrollTo(0, body.offsetTop - 80);
};
