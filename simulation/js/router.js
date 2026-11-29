/* Hash router: #/view/param -> App.views[view](el, params). */

/** The menu item that stays active on pages that have no menu item of their own. */
const NAV_PARENT = { plan: 'home', missed: 'practice', results: 'dashboard', lessons: 'reference', lesson: 'reference', explain: 'reference', library: 'reference', info: 'reference', roles: 'reference' };

/** Pages that open without a selected certification. */
App.OPEN_VIEWS = ['home', 'roles'];

App.route = function () {
  const [name, ...params] = (location.hash.replace(/^#\/?/, '') || 'home').split('/');
  const cert = App.cert();
  const view = App.views[name] && (cert || App.OPEN_VIEWS.includes(name)) ? name : 'home';
  if (view !== name && location.hash) history.replaceState(null, '', '#/home');
  document.body.classList.toggle('no-cert', !cert);
  App.setBrand('Certification Simulation');
  document.title = cert ? `${cert.code} - Certification Simulation` : 'Certification Simulation';
  if (App.cleanup) App.cleanup();
  App.cleanup = null;
  const el = document.getElementById('view');
  el.replaceChildren();
  if (App.loadErrors.length) {
    el.append(App.h('div', { class: 'alert bad' }, 'Could not load: ' + App.loadErrors.join(', ')));
  }
  App.views[view](el, params.map(decodeURIComponent));
  document.querySelectorAll('.nav a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#/' + (NAV_PARENT[view] || view));
  });
  window.scrollTo(0, 0);
};

/** The selected certification, or undefined until the user picks one on the home page. */
App.cert = () => App.certifications.find(c => c.id === App.store.cert);

/** Redraw the pixel brand in the top bar when its text changes. */
App.setBrand = function (text) {
  if (App.brandText === text) return;
  App.brandText = text;
  const el = document.querySelector('.brand');
  el.textContent = text;
  App.pixel.brand(el);
};

App.go = function (hash) {
  if (location.hash === hash) App.route();
  else location.hash = hash;
};

App.start = function () {
  if (App.cert()) App.indexData();
  App.pixel.watchTitles(document.getElementById('view'));
  window.addEventListener('hashchange', App.route);
  App.route();
};
