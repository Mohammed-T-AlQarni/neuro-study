/* Offline support: pages and scripts are stored on install; scans, EEG and images are stored the first time you open them. */
const V = 'neurostudy-v3';
const CORE = ['./', 'index.html', 'stroke.html', 'brain.html', 'ms.html', 'periph.html', 'epi.html', 'study.html', 'club.html',
  'course.html', 'course.css', 'course.js', 'figs.js', 'c-anat.js', 'c-stroke.js', 'c-ms.js', 'c-epi.js', 'c-periph.js', 'anat.html', 'ui.css', 'ui.js', 'anat.css', 'stroke.css', 'anat.js', 'anat3d.js', 'anat-content.js', 'anat-phys.js', 'lib/three.min.js', 'lib/fonts/sg.woff2',
  'app.js', 'content.js', 'plates.js', 'stroke-scans.js', 'brain.js', 'brain-data.js', 'ms.js', 'ms-content.js', 'ms-scans.js',
  'periph.js', 'periph-content.js', 'epi.js', 'epi-content.js', 'review.js', 'pwa.js', 'study.js', 'club.js', 'lib/niivue.umd.js', 'manifest.json', 'img/icon-192.png', 'img/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const isPage = e.request.mode === 'navigate' || /\.(html|js|css|json)$/.test(u.pathname) && !u.pathname.includes('/data/');
  if (isPage) { e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request, {ignoreSearch: true}))); return; }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; })));
});
