/* Offline support. Pages and scripts are stored on install. Scans, pictures and 3D files are stored when opened,
   or all at once from My study > Offline. VERSION is written by build-offline.js: run it after any change. */
const VERSION = '5b361d78f1', CORE = 'neurostudy-core-' + VERSION, MEDIA = 'neurostudy-media';
self.addEventListener('install', e => e.waitUntil((async () => {
  const list = await (await fetch('files.json', {cache: 'no-cache'})).json(), c = await caches.open(CORE);
  await c.addAll(['./', 'files.json', ...list.core].map(u => new Request(u, {cache: 'no-cache'}))); await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  /* drop only the saved pictures and scans that changed, so an update never downloads everything again */
  const names = await caches.keys(), now = await (await caches.match('files.json', {cacheName: CORE})).json(), next = Object.fromEntries(now.media.map(x => [x[0], x[2]])), media = await caches.open(MEDIA);
  for (const n of names.filter(n => n.startsWith('neurostudy-core-') && n !== CORE)) { const o = await caches.match('files.json', {cacheName: n}); if (o) for (const [f, , h] of (await o.json()).media) if (next[f] !== h) await media.delete(f); }
  await Promise.all(names.filter(n => n.startsWith('neurostudy-') && n !== CORE && n !== MEDIA).map(n => caches.delete(n))); await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const page = e.request.mode === 'navigate' || /\.(html|js|css|json)$/.test(u.pathname) && !u.pathname.includes('/data/');
  if (page) { e.respondWith((async () => {
    const saved = () => caches.match(e.request, {cacheName: CORE, ignoreSearch: true});
    const net = fetch(e.request).then(async r => { if (r.ok) { const c = await caches.open(CORE); await c.put(e.request, r.clone()); } return r; });
    /* newest copy when the network answers within 3 s, otherwise the saved one */
    try { const r = await Promise.race([net, new Promise(ok => setTimeout(ok, 3000))]); if (r) return r; } catch (x) {}
    net.catch(() => {}); return (await saved()) || (e.request.mode === 'navigate' && await caches.match('index.html', {cacheName: CORE})) || net;
  })()); return; }
  const rg = /bytes=(\d+)-(\d*)/.exec(e.request.headers.get('range') || '');
  if (rg) { e.respondWith((async () => { /* video: Safari only plays a saved clip when it is handed the part that it asks for */
    const hit = await caches.match(u.href); if (!hit) return fetch(e.request);
    const b = await hit.blob(), from = +rg[1], to = Math.min(rg[2] ? +rg[2] : b.size - 1, b.size - 1); if (from >= b.size) return new Response(null, {status: 416, headers: {'Content-Range': `bytes */${b.size}`}});
    return new Response(b.slice(from, to + 1), {status: 206, headers: {'Content-Type': hit.headers.get('Content-Type') || 'video/mp4', 'Content-Range': `bytes ${from}-${to}/${b.size}`, 'Content-Length': String(to - from + 1), 'Accept-Ranges': 'bytes'}});
  })()); return; }
  e.respondWith((async () => { const hit = await caches.match(e.request); if (hit) return hit; const r = await fetch(e.request); if (r.ok && r.status === 200) { const c = await caches.open(/lib\/|icon-/.test(u.pathname) ? CORE : MEDIA); c.put(e.request, r.clone()).catch(() => {}); } return r; })());
});
