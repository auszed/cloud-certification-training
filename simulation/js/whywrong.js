/* Answer feedback: verdict, explanation, and the "why it's wrong" graphic. */

/** Full feedback block for an answered question. `order` is the option order the user saw. */
App.feedback = function (q, sel, order) {
  const h = App.h, ok = App.isCorrect(q, sel);
  const spec = q.visual && App.diagram.resolve(q.visual);
  return h('div', null,
    h('div', { class: `verdict ${ok ? 'ok' : 'bad'}` }, App.icon(ok ? 'check' : 'cross'), ok ? 'Correct' : 'Incorrect'),
    ok ? null : App.whyWrong(q, sel, order),
    h('div', { class: 'explain' }, h('strong', null, 'Explanation. '), App.rich(q.explanation)),
    !q.code && App.codeRow(q, !ok),
    ok && spec && h('details', null, h('summary', { class: 'small' }, 'Show the diagram'),
      App.diagram.render(spec, App.answerMarks(q, sel, order))),
    ok && App.studyLinks(q),
    q.refs && h('div', { class: 'refs' }, 'Docs: ', q.refs.map(r => h('a', { href: r, target: '_blank', rel: 'noopener' }, r.replace(/^https:\/\/(docs\.)?aws\.amazon\.com\//, '')))));
};

/** The graphic shown on a wrong answer: answer map, highlighted diagram, study links. */
App.whyWrong = function (q, sel, order) {
  const h = App.h;
  return h('div', { class: 'whywrong' },
    h('h3', null, App.icon('cross'), 'Why your answer is wrong'),
    App.answerMap(q, sel, order),
    q.visual && App.diagram.render(App.diagram.resolve(q.visual), App.answerMarks(q, sel, order)),
    App.studyLinks(q));
};

/** Option cards in the order the user saw them, colored by correctness, each with its note. */
App.answerMap = function (q, sel, order) {
  const h = App.h, multi = q.type === 'multi';
  return h('div', { class: 'amap' }, order.map((i, pos) => {
    const correct = q.answer.includes(i), picked = sel.includes(i);
    let cls = '', head = 'Not chosen', icon = null;
    if (correct && picked) { cls = 'ok'; head = 'Correct - your answer'; icon = 'check'; }
    else if (correct) { cls = multi ? 'missed' : 'ok'; head = multi ? 'Correct - you missed it' : 'Correct answer'; icon = 'check'; }
    else if (picked) { cls = 'bad'; head = 'Your answer - wrong'; icon = 'cross'; }
    return h('div', { class: `amap-card ${cls}` },
      h('div', { class: 'head' }, icon && App.icon(icon), `${'ABCDEF'[pos]}. ${head}`),
      h('div', null, App.rich(q.options[i])),
      q.optionNotes && h('div', { class: 'note' }, App.rich(q.optionNotes[i])));
  }));
};

/** Diagram marks: ids of correct options, ids of wrong picks, and wrong picks not drawn in the diagram. */
App.answerMarks = function (q, sel, order) {
  const spec = App.diagram.resolve(q.visual);
  const map = spec.map || [], labels = spec.labels || [];
  const wrong = sel.filter(i => !q.answer.includes(i));
  return {
    ok: new Set(q.answer.map(i => map[i]).filter(Boolean)),
    bad: new Set(wrong.map(i => map[i]).filter(Boolean)),
    ghosts: wrong.filter(i => !map[i]).map(i => ({
      label: labels[i] || `Option ${'ABCDEF'[order.indexOf(i)]}`,
      note: q.optionNotes && q.optionNotes[i],
    })),
  };
};

/** Links to the library, the lesson, explainers and projects that cover the skill, and skill practice. */
App.studyLinks = function (q) {
  const h = App.h, s = App.skills[q.skill];
  const lesson = App.lessons.find(l => l.skills.includes(q.skill));
  return h('div', { class: 'chips small', style: 'align-items:center' },
    h('strong', null, 'Study: '),
    (q.library || []).map(id => h('a', { class: 'chip', href: `#/library/${id}` }, App.library[id].name)),
    lesson && h('a', { class: 'chip', href: `#/lesson/${lesson.id}` }, `Lesson: ${lesson.title}`),
    App.explainerChips(App.explainersFor(q.skill)),
    App.projects.filter(p => p.skills.includes(q.skill)).map(p => h('a', { class: 'chip', href: `#/projects/${p.id}` }, `Project: ${p.title}`)),
    h('a', { class: 'chip', href: `#/practice/skill/${q.skill}` }, `Practice skill ${q.skill}: ${s.short}`));
};
