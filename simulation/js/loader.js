/* Load saved progress, the catalog and the selected certification's content, then start the app.
   From the local server they come from SQLite; opened straight from disk (file://) or on GitHub Pages they come from data/offline/. */
App.offline = location.protocol === 'file:' || location.hostname.endsWith('github.io');

(async function () {
  /** One payload from the server API, or from its exported script when offline. */
  function get(path) {
    if (App.offline) return getOffline(path);
    return fetch(path).then(res => {
      if (!res.ok) throw new Error(`${path} (${res.status})`);
      return res.json();
    });
  }

  /** Offline: progress lives only in the browser; other paths load data/offline/<name>.js, which calls App.offlineLoaded. */
  function getOffline(path) {
    if (path === '/api/progress') return Promise.resolve({});
    const name = path.replace('/api/', '').replace('/', '-');
    return new Promise((resolve, reject) => {
      App.offlineLoaded = resolve;
      const s = document.createElement('script');
      s.src = `data/offline/${decodeURIComponent(name)}.js`;
      s.onerror = () => reject(new Error(`${s.src} (missing)`));
      document.head.append(s);
    });
  }

  try {
    App.store.pull(await get('/api/progress'));
    App.store.load();
    const cat = await get('/api/catalog');
    addCertifications(cat.certifications);
    addRoles(cat.roles);
    const linked = App.certBySlug(location.hash.replace(/^#\/?/, '').split('/')[0]);
    if (linked && linked.id !== App.store.cert) {
      App.store.choose(linked.id);
      App.store.load();
    }
    if (App.store.cert) {
      const c = await get(`/api/content/${encodeURIComponent(App.store.cert)}`);
      setGuide(c.guide);
      addQuestions(c.questions);
      addVisuals(c.visuals);
      addLibrary(c.library);
      addLessons(c.lessons);
      addExplainers(c.explainers);
      addExplainerStubs(c.explainerStubs);
      addProjects(c.projects);
      addProjectStubs(c.projectStubs);
      addLabs(c.labs || []); // a server started before labs or cases existed doesn't send these keys
      addCases(c.cases || []);
      addCodeDrills(c.codeDrills || []);
    }
  } catch (e) {
    App.loadErrors.push(e.message);
  }
  App.start();
})();
