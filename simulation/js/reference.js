/* Reference: the study material behind the projects and questions, in one place. */
App.views.reference = function (el) {
  const h = App.h;
  const card = (title, text, hash) => h('a', { class: 'card link', href: hash, style: 'text-decoration:none;color:inherit' },
    h('h3', null, title), h('p', { class: 'muted small' }, text));
  App.append(el, h('h1', null, 'Reference'),
    h('p', { class: 'muted' }, 'Look things up here. Projects and questions link to these pages when you need them.'),
    h('div', { class: 'grid' },
      card(`Explain (${App.explainers.length})`, 'Visual, step-by-step explanations of the main ideas, with small simulators.', '#/explain'),
      card(`Library (${Object.keys(App.library).length})`, `One page per ${App.cloud().name} service or concept: when to use it, when not, and exam tips.`, '#/library'),
      card(`Lessons (${App.lessons.length})`, 'Short courses with hands-on exercises.', '#/lessons'),
      card('Role paths', 'Which credentials to earn for a job role, and what is left to prepare.', `#/${App.cloudId}/roles`),
      card('Exam info', 'The official facts: format, scoring, domains, every skill, and key dates.', '#/info')));
};
