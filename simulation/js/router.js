/* Hash router: #/ is the cloud menu, #/builder the Architecture Builder, #/<cloud> its certifications, #/<cloud>/roles its role paths, #/<slug>/<view>/<params> a certification page. */

/** The menu item that stays active on pages that have no menu item of their own. */
const NAV_PARENT = { plan: 'home', missed: 'practice', results: 'dashboard', lessons: 'reference', lesson: 'reference', explain: 'reference', library: 'reference', info: 'reference', roles: 'reference' };

/** Pages that belong to no certification. */
App.OPEN_VIEWS = ['clouds', 'picker', 'roles', 'builder'];

/** URL slug of a credential: its exam code or short name in lower case, or its id while it has no code. */
App.slug = c => (c.code || c.id).toLowerCase().replaceAll(' ', '-');

/** The ready credential behind a URL slug. */
App.certBySlug = slug => App.certifications.find(c => c.status === 'ready' && App.slug(c) === slug);

/** Hash of a page of the loaded certification, for example App.certHash('projects') -> '#/mla-c02/projects'. */
App.certHash = path => `#/${App.slug(App.cert())}/${path}`;

/** Split the hash into [view, ...params] and set the cloud; a slug of another certification switches to it and reloads. */
App.resolveHash = function () {
  if (location.hash === '#/roles') history.replaceState(null, '', '#/aws/roles'); // its address before there were other clouds
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const cert = App.cert();
  App.cloudId = null;
  if (!parts.length) return ['clouds'];
  if (parts[0] === 'builder') {
    App.cloudId = 'builder'; // not a cloud: it only selects the gray colors
    return ['builder'];
  }
  if (App.cloudById(parts[0])) {
    App.cloudId = parts[0];
    return [parts[1] === 'roles' ? 'roles' : 'picker'];
  }
  const target = App.certBySlug(parts[0]);
  if (target) {
    if (target !== cert) {
      App.store.choose(target.id);
      location.reload();
      return null;
    }
    App.cloudId = cert.cloud;
    return parts.length > 1 ? parts.slice(1) : ['home'];
  }
  if (cert && App.views[parts[0]]) {
    App.cloudId = cert.cloud;
    history.replaceState(null, '', App.certHash(parts.join('/')));
    return parts;
  }
  history.replaceState(null, '', '#/');
  return ['clouds'];
};

App.route = function () {
  const resolved = App.resolveHash();
  if (!resolved) return;
  const [name, ...params] = resolved;
  const cert = App.cert(), cloud = App.cloud();
  const view = App.views[name] && (cert || App.OPEN_VIEWS.includes(name)) ? name : 'clouds';
  document.documentElement.dataset.cloud = App.cloudId || '';
  document.body.classList.toggle('no-cert', !cert || view === 'picker' || cert.cloud !== App.cloudId);
  document.body.classList.toggle('micro', App.isMicro());
  App.setBrand('Certification Simulation');
  const page = App.OPEN_VIEWS.includes(view) ? cloud?.name : cert.code;
  document.title = page ? `${page} - Certification Simulation` : 'Certification Simulation';
  if (App.cleanup) App.cleanup();
  App.cleanup = null;
  const el = document.getElementById('view');
  el.replaceChildren();
  if (App.loadErrors.length) {
    el.append(App.h('div', { class: 'alert bad' }, 'Could not load: ' + App.loadErrors.join(', ')));
  }
  App.views[view](el, params.map(decodeURIComponent));
  document.querySelectorAll('.nav a').forEach(a => {
    if (cert) a.setAttribute('href', App.certHash(a.dataset.view));
    a.classList.toggle('active', a.dataset.view === (NAV_PARENT[view] || view));
  });
  window.scrollTo(0, 0);
};

/** The loaded certification (the last one opened), or undefined before any is picked. */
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
