/* Library of services and concepts: searchable list with a category filter, and a detail page per entry. */
App.views.library = function (el, params) {
  if (params[0]) return App.libraryEntry(el, App.library[params[0]]);
  const h = App.h;
  const entries = Object.values(App.library).sort((a, b) => a.name.localeCompare(b.name));
  const categories = [...new Set(entries.map(e => e.category))].sort();
  const f = { text: '', category: '' };
  const results = h('div');
  const haystack = e => [e.name, e.category, e.summary, ...e.useWhen, ...e.notWhen, ...e.examTips].join(' ').toLowerCase();
  const update = () => {
    const words = f.text.toLowerCase().split(/\s+/).filter(Boolean);
    const list = entries.filter(e => (!f.category || e.category === f.category) && words.every(w => haystack(e).includes(w)));
    App.fill(results,
      h('p', { class: 'muted small' }, `${list.length} of ${entries.length} entries`),
      h('div', { class: 'grid' }, list.map(e => h('a', { class: 'card link', href: `#/library/${e.id}`, style: 'text-decoration:none;color:inherit' },
        h('strong', null, e.name),
        h('div', { style: 'margin-top:6px' }, h('span', { class: 'badge' }, e.category)),
        h('p', { class: 'small muted' }, App.snippet(e.summary, 130))))));
  };
  App.append(el, h('h1', null, 'Library'),
    h('p', { class: 'muted' }, 'Services and concepts for the exam: when to use them, when not to, and exam tips. Questions and lessons link here.'),
    h('div', { class: 'row', style: 'margin-bottom:12px' },
      h('input', { type: 'search', placeholder: 'Search services and concepts', style: 'flex:1;min-width:220px', oninput: e => { f.text = e.target.value; update(); } }),
      h('select', { onchange: e => { f.category = e.target.value; update(); } },
        h('option', { value: '' }, 'All categories'), categories.map(c => h('option', { value: c }, c)))),
    results);
  update();
};

App.libraryEntry = function (el, e) {
  if (!e) return App.go('#/library');
  const h = App.h;
  const questions = App.questions.filter(q => (q.library || []).includes(e.id));
  const essays = App.explainers.filter(x => x.library.includes(e.id));
  const list = (title, items) => h('div', { class: 'card' }, h('h3', null, title), h('ul', null, items.map(t => h('li', null, App.rich(t)))));
  App.append(el,
    h('p', { class: 'small' }, h('a', { href: '#/library' }, 'Library'), ` / ${e.category}`),
    h('h1', null, e.name),
    e.icon && h('div', { class: 'pj-logo lib-logo', style: `--cat:${App.productIcons[e.icon].color}` },
      h('img', { src: App.iconUrl(e.icon), alt: `${App.productIcons[e.icon].name} icon`, width: 56, height: 56 }),
      h('div', null, h('span', null, App.productIcons[e.icon].category), h('small', null, `Icon: ${App.productIcons[e.icon].name}`))),
    h('p', null, App.rich(e.summary)),
    h('div', { class: 'grid two' }, list('Use when', e.useWhen), list('Not when', e.notWhen)),
    h('div', { style: 'margin-top:14px' }, list('Exam tips', e.examTips)),
    e.visual && App.diagram.render(App.diagram.resolve({ use: e.visual })),
    e.related.length > 0 && h('div', { class: 'chips', style: 'align-items:center' },
      h('strong', { class: 'small' }, 'Related: '),
      e.related.map(id => h('a', { class: 'chip', href: `#/library/${id}` }, App.library[id].name))),
    essays.length > 0 && h('div', { class: 'chips' }, App.explainerChips(essays)),
    h('div', { class: 'row', style: 'margin-top:12px' },
      questions.length > 0 && h('button', { class: 'btn primary', onclick: () => App.startPractice(questions, 'practice') }, `Practice ${questions.length} question${questions.length > 1 ? 's' : ''} on this topic`),
      h('a', { class: 'btn', href: e.docs, target: '_blank', rel: 'noopener' }, `${App.cloud().name} documentation (needs internet)`)));
};
