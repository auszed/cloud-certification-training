/* Load saved progress, the catalog and the selected certification's content from the local server (SQLite), then start the app. */
(async function () {
  async function get(path) {
    const res = await fetch(path);
    if (!res.ok) throw new Error(`${path} (${res.status})`);
    return res.json();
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
    }
  } catch (e) {
    App.loadErrors.push(e.message);
  }
  App.start();
})();
