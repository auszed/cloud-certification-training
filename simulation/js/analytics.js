/* Anonymous page counts with GoatCounter (no cookies), on the public GitHub Pages site only.
   Opened from disk, from the local server or in the desktop app, nothing is loaded or sent. */
if (location.hostname.endsWith('github.io')) {
  /** Count the current route, e.g. "/mla-c02/practice". */
  const countRoute = () => window.goatcounter.count?.({ path: location.hash.slice(1) || '/' });
  window.goatcounter = { no_onload: true };
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = 'https://aelevados.goatcounter.com/count';
  s.onload = countRoute;
  document.head.append(s);
  window.addEventListener('hashchange', countRoute);
}
