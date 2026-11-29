/* Load the selected certification's content files (data/manifest.js) in order, then start the app. */
(function () {
  App.store.load();
  const files = App.manifests[App.store.cert] || [];
  let i = 0;
  function next() {
    if (i >= files.length) return App.start();
    const s = document.createElement('script');
    s.src = 'data/' + files[i++];
    s.onload = next;
    s.onerror = () => { App.loadErrors.push(s.getAttribute('src')); next(); };
    document.body.append(s);
  }
  next();
})();
