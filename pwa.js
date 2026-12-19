/* Registers the offline helper where the browser allows it (GitHub Pages or a local server). */
(() => {
  try { if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost') && window.self === window.top) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.NSInstall = e; document.dispatchEvent(new Event('ns-installable')); });
})();
