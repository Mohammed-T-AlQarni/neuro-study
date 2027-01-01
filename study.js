/* My study: review deck, progress and offline. */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const get = k => { try { return JSON.parse(localStorage.getItem(k) || '{}'); } catch (e) { return {}; } };
const app = $('#app');
function route() {
  const k = ['review', 'progress', 'offline'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'review';
  document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.dataset.r === k));
  const v = document.createElement('section'); v.className = 'view'; app.replaceChildren(v); ({review, progress, offline})[k](v); window.scrollTo({top: 0});
}
window.addEventListener('hashchange', route);
const when = t => { const d = Math.round((t - Date.now()) / 864e5); return d <= 0 ? 'now' : d === 1 ? 'tomorrow' : `in ${d} days`; };

function review(v) {
  const due = NSR.due(), all = NSR.list();
  v.innerHTML = `<div class="vh"><div><h2>Review</h2><p class="mute" style="margin:0;max-width:720px">Every question you get wrong in any module lands here. Cards you get right come back after 1, 3, 7, 16 and then 35 days; cards you miss come back today.</p></div></div>
  <div class="card flip" id="rc"></div>
  <div class="card" style="margin-top:16px"><h3>All cards (${all.length})</h3>${all.length ? `<div style="overflow-x:auto"><table class="ttable" style="min-width:520px"><thead><tr><th>Module</th><th>Question</th><th>Next</th><th></th></tr></thead><tbody>${all.map(x => `<tr><td>${esc(x.m)}</td><td>${esc(x.q.length > 110 ? x.q.slice(0, 110) + '…' : x.q)}</td><td>${when(x.due)}</td><td><button class="chip" data-del="${x.id}">Remove</button></td></tr>`).join('')}</tbody></table></div><div class="ctl"><button class="chip" id="clr">Clear all cards</button></div>` : '<p class="small mute" style="margin:0">No cards yet. Answer questions in the modules: the ones you miss appear here.</p>'}</div>`;
  v.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { NSR.remove(b.dataset.del); route(); });
  const clr = $('#clr'); if (clr) clr.onclick = () => { if (confirm('Remove every review card on this device?')) { NSR.clear(); route(); } };
  let i = 0; const draw = () => {
    const box = $('#rc'), list = NSR.due();
    if (!list.length) { box.innerHTML = `<span class="pill">All done</span><div class="q" style="font-size:22px;font-weight:800">Nothing due right now</div><p class="small mute" style="margin:0">${all.length ? `Next card ${when(Math.min(...NSR.list().map(x => x.due)))}.` : 'Start with any module from the home page.'}</p><div class="ctl"><a class="btn" href="index.html">Go to modules</a></div>`; return; }
    const c = list[0];
    box.innerHTML = `<span class="pill">${esc(c.m)} · ${list.length} due</span><p style="font-size:18px;margin:0">${esc(c.q)}</p><div id="ans"></div><div class="ctl" id="rb"><button class="btn" id="show">Show answer</button></div>`;
    $('#show').onclick = () => {
      $('#ans').innerHTML = `<div class="fb"><b>${esc(c.a)}</b>${c.why ? `<br>${esc(c.why)}` : ''}</div>`;
      $('#rb').innerHTML = `<button class="chip" id="again">Again</button><button class="btn" id="good">Got it</button>`;
      $('#again').onclick = () => { NSR.grade(c.id, false); draw(); }; $('#good').onclick = () => { NSR.grade(c.id, true); draw(); };
    };
  };
  draw();
}

function progress(v) {
  const st = get('strokeloc:v1'), pn = get('pn:v1'), ep = get('epi:v1'), an = get('an:v1'), cards = NSR.list();
  const stCases = Object.keys(st.cases || {}).length, stScans = Object.keys(st.scans || {}).length, stStud = Object.keys(st.studied || {}).length;
  const co = get('ns:course').done || {}, cn = k => Object.keys(co).filter(x => x.startsWith(k + '/')).length;
  const rows = [
    ['Courses', 'index.html', [['Anatomy and physiology', cn('anat'), 21], ['Stroke', cn('stroke'), 9], ['Multiple sclerosis', cn('ms'), 7], ['Epilepsy', cn('epi'), 15], ['Peripheral', cn('periph'), 7], ...Object.keys(NEWC).map(k => [NEWC[k][0], cn(k), NEWC[k][4]])], ''],
    ['Anatomy and physiology', 'anat.html', [['Pathways followed', Object.keys(an.seen || {}).filter(k => k.startsWith('p:')).length, 11]], an.quiz && an.quiz.n ? `Brainstem quiz: ${an.quiz.ok} of ${an.quiz.n} right` : ''],
    ['Stroke', 'stroke.html', [[`Cases`, stCases, 16], ['Real scans read', stScans, 8], ['Syndromes studied', stStud, 25]], st.drills && st.drills.total ? `Drills: ${st.drills.right} of ${st.drills.total} right` : ''],
    ['Peripheral', 'periph.html', [['Cases', Object.keys(pn.cases || {}).length, 12]], ''],
    ['Epilepsy', 'epi.html', [['Semiology cases', Object.keys(ep.cases || {}).length, 5]], ''],
  ];
  const by = {}; cards.forEach(c => { by[c.m] = (by[c.m] || 0) + 1; });
  v.innerHTML = `<div class="vh"><div><h2>Progress</h2><p class="mute" style="margin:0;max-width:720px">Saved on this device only. MS and the brain MRI quiz keep no score, but their misses still go to Review.</p></div></div>
  <div class="cards">${rows.map(([n, href, items, extra]) => `<a class="card tool" href="${href}" style="text-decoration:none;color:inherit"><h3 style="margin:0">${esc(n)}</h3>${items.map(([l, a, b]) => `<div><div class="small" style="display:flex;justify-content:space-between"><span>${esc(l)}</span><span>${a} of ${b}</span></div><div class="bar"><i style="width:${Math.min(100, 100 * a / b)}%"></i></div></div>`).join('')}${extra ? `<p class="small mute" style="margin:0">${esc(extra)}</p>` : ''}</a>`).join('')}
  <div class="card"><h3>Review cards by module</h3>${Object.keys(by).length ? Object.entries(by).map(([m, n]) => `<p class="small" style="margin:0 0 4px">${esc(m)}: ${n}</p>`).join('') : '<p class="small mute" style="margin:0">None yet.</p>'}<p class="small" style="margin:8px 0 0">${NSR.due().length} due now.</p></div>
  <div class="card lc"><h3>Move progress to another device</h3><p class="small" style="margin:0">Export a small file here, send it to the other device and import it there. Importing adds to what is already on the device.</p><div class="ctl" style="margin:0"><button class="btn" id="pex">Export</button><button class="btn ghost" id="pim">Import</button><input type="file" id="pif" accept=".json,application/json" hidden></div><p class="small mute" id="pmsg" style="margin:0" aria-live="polite"></p></div></div>`;
  const say = t => { $('#pmsg').textContent = t; };
  $('#pex').onclick = async () => say(await exportP()); $('#pim').onclick = () => $('#pif').click();
  $('#pif').onchange = async e => { const f = e.target.files[0]; if (!f) return; const r = await importP(f); if (r === 'ok') { route(); $('#pmsg').textContent = 'Progress imported.'; } else say(r); };
}

/* ---------- progress file: move between devices ---------- */
const KEYS = ['ns:course', 'ns:review', 'strokeloc:v1', 'pn:v1', 'epi:v1', 'an:v1', 'ns:lab', 'ns:osce', 'ns:y4', 'ns:tut'];
/* drawn notes of the slide-over paper (paper.js) travel in the same file */
const paper = async (mode, f) => { const d = await new Promise((ok, no) => { const r = indexedDB.open('ns-paper', 1); r.onupgradeneeded = () => r.result.createObjectStore('notes', {keyPath: 'key'}); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); try { return await new Promise((ok, no) => { const t = d.transaction('notes', mode), r = f(t.objectStore('notes')); t.oncomplete = () => ok(r && r.result); t.onerror = () => no(t.error); }); } finally { d.close(); } };
const note = n => n && typeof n.key === 'string' && Array.isArray(n.pages) ? {key: n.key.slice(0, 120), title: String(n.title || 'Note').slice(0, 120), sub: String(n.sub || '').slice(0, 160), link: /^[a-z]+\.html(#[\w/.-]*)?$/.test(n.link || '') ? n.link : '', t: +n.t || 0, bg: n.bg === 'white' ? 'white' : 'dark', rule: ['lines', 'grid'].includes(n.rule) ? n.rule : 'plain', ...(n.named ? {named: 1} : {}), ...(n.kept ? {kept: 1} : {}), pages: n.pages.filter(Array.isArray).map(p => p.filter(s => s && Array.isArray(s.pts) && s.pts.every(Number.isFinite)).map(s => ({k: s.k === 'h' ? 'h' : 'p', c: String(s.c), w: +s.w || 5, ...(s.m ? {m: 1} : {}), ...(s.l ? {l: 1} : {}), pts: s.pts})))} : null;
const exportP = async () => {
  const d = {app: 'neuro-study', v: 1, saved: new Date().toISOString(), data: {}}; KEYS.forEach(k => { const x = localStorage.getItem(k); if (x) d.data[k] = JSON.parse(x); });
  try { const a = await paper('readonly', s => s.getAll()); if (a.length) d.notes = a; } catch (e) {}
  const name = `neuro-study-progress-${d.saved.slice(0, 10)}.json`, file = new File([JSON.stringify(d)], name, {type: 'application/json'}), touch = matchMedia('(pointer:coarse)').matches;
  try { if (touch && navigator.canShare && navigator.canShare({files: [file]})) { await navigator.share({files: [file], title: 'Neuro study progress'}); return 'Progress file shared.'; } } catch (e) { if (e.name === 'AbortError') return 'Cancelled.'; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); return `Saved as ${name}.`;
};
/* joining keeps the best of both devices, so importing never loses work */
const join = (a, b) => { if (a === undefined || a === null) return b; if (b === undefined || b === null) return a; if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b); if (typeof a === 'boolean') return a || b; if (Array.isArray(a) || typeof a !== 'object' || typeof b !== 'object') return a; const o = {...a}; for (const k of Object.keys(b)) o[k] = join(a[k], b[k]); return o; };
const joinCards = (a, b) => { const m = new Map((a || []).map(c => [c.id, c])); for (const c of b || []) { if (!c || typeof c.id !== 'string' || typeof c.q !== 'string' || typeof c.a !== 'string') continue; const o = m.get(c.id); if (!o || (c.due || 0) > (o.due || 0)) m.set(c.id, {id: c.id, m: String(c.m || ''), q: c.q, a: c.a, why: String(c.why || ''), box: +c.box || 0, due: +c.due || 0, added: +c.added || 0, lapses: +c.lapses || 0}); } return [...m.values()]; };
const importP = async file => {
  let d; try { d = JSON.parse(await file.text()); } catch (e) { return 'That file could not be read.'; }
  if (!d || d.app !== 'neuro-study' || typeof d.data !== 'object') return 'That is not a Neuro study progress file.';
  let n = 0; for (const k of KEYS) { const b = d.data[k]; if (!b || typeof b !== 'object') continue; let a = null; try { a = JSON.parse(localStorage.getItem(k)); } catch (e) {} 
    let r; if (k === 'ns:review') r = joinCards(a, Array.isArray(b) ? b : []); else { if (k === 'ns:course' && b && !b.v) { const d = {}; for (const l in b.done || {}) { const [c, n] = l.split('/'); if (c === 'epi' && +n === 5) continue; d[c === 'epi' && +n > 5 ? `epi/${+n + 7}` : l] = b.done[l]; } b.done = d; b.v = 2; } /* files saved before the EEG unit grew */ r = join(a || {}, b); if (k === 'ns:course' && a) for (const l of Object.keys(b.done || {})) { const x = (a.done || {})[l], y = b.done[l]; if (x && y) r.done[l] = (y.n ? y.ok / y.n : -1) > (x.n ? x.ok / x.n : -1) ? y : x; } }
    localStorage.setItem(k, JSON.stringify(r)); n++; }
  if (Array.isArray(d.notes)) try { const old = new Map((await paper('readonly', s => s.getAll())).map(x => [x.key, x.t])); const a = d.notes.map(note).filter(x => x && !(old.get(x.key) >= x.t)); if (a.length) await paper('readwrite', s => { a.forEach(x => s.put(x)); }); n += d.notes.length; } catch (e) { console.error(e); }
  return n ? 'ok' : 'That file holds no progress.';
};

/* ---------- install and offline ---------- */
const MEDIA = 'neurostudy-media', mb = b => (b / 1048576).toFixed(b < 1e7 ? 1 : 0) + ' MB';
async function offState() { const f = await (await fetch('files.json')).json(), have = new Map(); const c = await caches.open(MEDIA); (await c.keys()).forEach(r => have.set(decodeURIComponent(new URL(r.url).pathname), 1)); const base = new URL('./', location.href).pathname; const miss = f.media.filter(x => !have.has(decodeURIComponent(base) + x[0])); return {f, c, miss, size: miss.reduce((a, x) => a + x[1], 0)}; }
function offline(v) {
  const app1 = matchMedia('(display-mode: standalone)').matches || navigator.standalone, can = 'serviceWorker' in navigator && 'caches' in window && window.self === window.top && (location.protocol === 'https:' || location.hostname === 'localhost');
  v.innerHTML = `<div class="vh"><div><h2>Use it as an app</h2><p class="mute" style="margin:0;max-width:720px">${app1 ? 'You are in the installed app.' : 'Install it once and it gets its own icon and window.'} Save everything and it also works with no internet.</p></div></div>
  <div class="cards">
    <div class="card lc"><h3>Save everything for offline</h3><p style="margin:0" id="offx">Checking what is saved.</p><div class="bar" id="offb" hidden><i style="width:0"></i></div><div class="ctl" style="margin:0"><button class="btn" id="off" hidden>Save everything</button></div></div>
    ${app1 ? '' : `<div class="card lc"><h3>On a PC or Mac</h3><p class="small" style="margin:0" id="instx">In Chrome or Edge, press the install icon at the right end of the address bar, then <b>Install</b>.</p><div class="ctl" style="margin:0"><button class="btn" id="inst" hidden>Install Neuro study</button></div></div>
    <div class="card lc"><h3>On an iPad or iPhone</h3><ol style="margin:0;padding-left:18px"><li>Open the site in Safari.</li><li>Tap Share, then <b>Add to Home Screen</b>.</li><li>Open it from the new icon, come back to this page and press <b>Save everything</b> there. The app keeps its own copy, separate from Safari.</li></ol></div>
    <div class="card lc"><h3>On Android</h3><p class="small" style="margin:0">Open the site in Chrome, then the menu, then <b>Install app</b>.</p></div>`}
    <div class="card lc"><h3>Your progress</h3><p class="small" style="margin:0">Each device keeps its own. To move it, use <a href="#progress">Export and Import</a>.</p></div>
  </div>`;
  const tx = $('#offx'), bt = $('#off'), bar = $('#offb');
  const look = async () => { try { const s = await offState(); if (!s.miss.length) { tx.innerHTML = '<b>Everything is saved.</b> It works with no internet on this device.'; bt.hidden = true; bar.hidden = true; } else { const part = s.miss.length < s.f.media.length; tx.textContent = part ? `${s.f.media.length - s.miss.length} of ${s.f.media.length} files saved. ${mb(s.size)} left.` : `Lectures and pages are saved already. Scans, 3D models and pictures are ${mb(s.size)}.`; bt.textContent = part ? 'Save the rest' : 'Save everything'; bt.hidden = false; } } catch (e) { tx.textContent = 'Could not check. Connect to the internet and reload this page.'; } };
  if (!can) tx.textContent = 'This works on your GitHub Pages address, not in a preview or from a file on disk.'; else navigator.serviceWorker.ready.then(look);
  bt.onclick = async () => {
    bt.disabled = true; bar.hidden = false; try { navigator.storage && navigator.storage.persist && await navigator.storage.persist(); } catch (e) {}
    const s = await offState(), all = s.size, q = [...s.miss]; let got = 0, bad = 0;
    const work = async () => { for (let x; (x = q.shift());) { try { const r = await fetch(x[0], {cache: 'no-cache'}); if (!r.ok) throw 0; await s.c.put(x[0], r); } catch (e) { bad++; if (e && e.name === 'QuotaExceededError') { q.length = 0; tx.textContent = 'This device has no room left for the rest.'; return; } } got += x[1]; if (tx.isConnected) { bar.firstElementChild.style.width = 100 * got / all + '%'; tx.textContent = `Saving ${mb(got)} of ${mb(all)}. Keep this page open.`; } } };
    await Promise.all(Array.from({length: 6}, work)); bt.disabled = false; if (!bad) try { localStorage.setItem('ns:off', '1'); } catch (e) {} await look(); if (bad && tx.isConnected) tx.textContent += ` ${bad} files did not download. Press the button to try them again.`;
  };
  const show = () => { if (window.NSInstall && $('#inst')) { $('#inst').hidden = false; $('#instx').textContent = 'Press the button, then Install.'; } };
  show(); document.addEventListener('ns-installable', show);
  if ($('#inst')) $('#inst').onclick = async () => { if (!window.NSInstall) return; window.NSInstall.prompt(); const r = await window.NSInstall.userChoice; window.NSInstall = null; $('#inst').hidden = true; $('#instx').textContent = r.outcome === 'accepted' ? 'Installed. Open it from its icon.' : 'Not installed. Reload this page to try again.'; };
}
route();
})();
