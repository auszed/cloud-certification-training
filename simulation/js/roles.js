/* Role paths: pick a job role and see which credentials to earn, in up to 5 steps, and what is left to prepare. */

App.STEP_LABELS = {
  business: 'Business', foundational: 'Foundational', associate: 'Associate',
  microcredential: 'Microcredential hands-on assessment', professional: 'Professional or specialty', deepDive: 'Deep dives',
};

/** The role chosen in the open cloud, or undefined. */
App.role = () => App.roles.find(r => r.cloud === App.cloudId && r.id === App.store.role(App.cloudId));

/** Credential ids of a role in path order, without repeats. */
App.rolePath = role => [...new Set(role.steps.flatMap(s => s.items))];

App.certById = id => App.certifications.find(c => c.id === id);

/** Status line of one credential: planned, not started, or answers saved. */
App.certStatus = function (c) {
  if (c.status !== 'ready') return 'Planned';
  return App.certProgressText(c.id) || 'Ready, not started';
};

/** Small card of one credential inside a path column. */
App.pathItem = function (c) {
  const h = App.h, ready = c.status === 'ready';
  return h('div', { class: `path-item stack ${ready ? '' : 'planned'}` },
    App.certBadge(c),
    h('strong', { class: 'small' }, c.name.replace(/^(AWS|Databricks) Certified /, '')),
    h('span', { class: 'muted small' }, App.certStatus(c)),
    ready ? h('button', { class: 'btn small primary', onclick: () => App.chooseCert(c.id) }, 'Open') : null);
};

/** Role chips grouped like the official page; clicking one saves the choice and redraws. */
App.roleChips = function (el) {
  const h = App.h, chosen = App.store.role(App.cloudId), roles = App.roles.filter(r => r.cloud === App.cloudId);
  const groups = [...new Set(roles.map(r => r.group))];
  return h('div', { class: 'stack role-chips' }, groups.map(g =>
    h('div', { class: 'role-row' },
      h('span', { class: 'kicker' }, g),
      h('div', { class: 'row' }, roles.filter(r => r.group === g).map(r =>
        h('button', { class: `btn small ${r.id === chosen ? 'primary' : 'ghost'}`, onclick: () => { App.store.chooseRole(App.cloudId, r.id); App.route(); } }, r.name))))));
};

/** What is left: credentials in the path, how many are ready in the app, started, and the next one to work on. */
App.rolePrep = function (role) {
  const h = App.h, certs = App.rolePath(role).map(App.certById);
  const ready = certs.filter(c => c.status === 'ready'), micros = certs.filter(c => c.type === 'microcredential').length;
  const started = ready.filter(c => App.certProgressText(c.id));
  const next = certs.find(c => c.status === 'ready' && !App.certProgressText(c.id)) || certs.find(c => c.status !== 'ready');
  return h('div', { class: 'card stack' },
    h('h3', { style: 'margin:0' }, 'What to prepare'),
    h('p', { style: 'margin:0' }, micros
      ? `${certs.length} credentials on this path: ${certs.length - micros} certifications and ${micros} microcredentials.`
      : `${certs.length} certifications on this path.`),
    h('p', { class: 'muted small', style: 'margin:0' }, `${ready.length} of them are ready in this simulator, ${started.length} started. The rest are planned.`),
    next ? h('p', { style: 'margin:0' }, 'Next: ', h('strong', null, next.name), next.status === 'ready' ? '' : ' (planned)') : null);
};

/** The numbered steps of a role, one column each. */
App.roleSteps = function (role) {
  const h = App.h;
  return h('div', { class: 'path-steps' }, role.steps.map((s, i) =>
    h('div', { class: 'card stack path-step' },
      h('span', { class: 'kicker' }, `${i + 1}. ${App.cloud().steps?.[s.step] || App.STEP_LABELS[s.step]}`),
      s.items.map(id => App.pathItem(App.certById(id))))));
};

App.views.roles = function (el) {
  const h = App.h, role = App.role();
  App.append(el,
    h('a', { class: 'btn small ghost', href: `#/${App.cloudId}` }, `All ${App.cloud().name} certifications`),
    h('h1', null, `${App.cloud().name} role paths`),
    h('p', { class: 'muted' }, 'Choose the role you have or want. The path shows which credentials to earn, in order.'),
    App.roleChips(el),
    role ? h('section', { class: 'stack', style: 'margin-top:18px' },
      h('h2', { style: 'margin:0' }, role.name),
      h('p', { class: 'muted', style: 'margin:0' }, role.summary),
      App.roleSteps(role),
      App.rolePrep(role)) : null);
};
