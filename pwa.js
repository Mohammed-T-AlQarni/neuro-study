/* Registers the offline helper where the browser allows it (GitHub Pages or a local server). */
(() => {
  try { if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost') && window.self === window.top) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.NSInstall = e; document.dispatchEvent(new Event('ns-installable')); });
})();
/* everything was saved for offline before: after an update, quietly fetch the files that changed (the worker stores them) */
(() => {
  try { if (localStorage.getItem('ns:off') !== '1' || !('serviceWorker' in navigator) || !window.caches || window.self !== window.top) return; } catch (e) { return; }
  addEventListener('load', () => setTimeout(async () => { try {
    if (!navigator.onLine || !navigator.serviceWorker.controller) return; const f = await (await fetch('files.json')).json(), c = await caches.open('neurostudy-media'), base = new URL('./', location.href), have = new Set((await c.keys()).map(r => r.url));
    for (const [p] of f.media) if (!have.has(new URL(p, base).href)) await fetch(p);
  } catch (e) {} }, 4000));
})();
