/* Overview: a short introduction to the loaded certification, with its explainer video. */
App.views.overview = function (el) {
  if (App.isMicro()) return App.labOverview(el);
  const h = App.h, g = App.guide, cert = App.cert();
  App.append(el,
    h('section', { class: 'dialog stack' },
      h('span', { class: 'tab' }, 'Overview'),
      App.certBar(),
      h('h1', { style: 'margin:0' }, `${g.exam} (${g.code})`),
      h('p', { class: 'muted', style: 'margin:0' }, g.description)),
    h('h2', null, `The ${cert.code} exam in 2 minutes`),
    cert.video
      ? h('div', { class: 'card cert-video' },
          h('video', { src: cert.video, poster: cert.poster, controls: '', preload: 'metadata' }))
      : h('div', { class: 'card muted' }, 'No video for this certification yet.'),
    h('h2', null, 'What the exam validates'),
    h('div', { class: 'card' }, h('ul', { class: 'clean' }, g.validates.map(v => h('li', null, v)))),
    h('h2', null, 'Format'), App.formatCards(),
    h('h2', null, 'Domains'), h('div', { class: 'card' }, App.domainWeights()),
    g.dates.length > 0 && [h('h2', null, 'Key dates'), App.datesTable()],
    h('p', null, h('a', { class: 'btn', href: App.certHash('info') }, 'All exam facts'), ' ',
      h('a', { class: 'btn primary', href: App.certHash('home') }, 'Start studying')));
};
