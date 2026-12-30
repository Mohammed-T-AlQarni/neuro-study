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
    ['Courses', 'index.html', [['Anatomy and physiology', cn('anat'), 21], ['Stroke', cn('stroke'), 9], ['Multiple sclerosis', cn('ms'), 7], ['Epilepsy', cn('epi'), 8], ['Peripheral', cn('periph'), 7]], ''],
    ['Anatomy and physiology', 'anat.html', [['Pathways followed', Object.keys(an.seen || {}).filter(k => k.startsWith('p:')).length, 11]], an.quiz && an.quiz.n ? `Brainstem quiz: ${an.quiz.ok} of ${an.quiz.n} right` : ''],
    ['Stroke', 'stroke.html', [[`Cases`, stCases, 16], ['Real scans read', stScans, 8], ['Syndromes studied', stStud, 25]], st.drills && st.drills.total ? `Drills: ${st.drills.right} of ${st.drills.total} right` : ''],
    ['Peripheral', 'periph.html', [['Cases', Object.keys(pn.cases || {}).length, 12]], ''],
    ['Epilepsy', 'epi.html', [['Semiology cases', Object.keys(ep.cases || {}).length, 5]], ''],
  ];
  const by = {}; cards.forEach(c => { by[c.m] = (by[c.m] || 0) + 1; });
  v.innerHTML = `<div class="vh"><div><h2>Progress</h2><p class="mute" style="margin:0;max-width:720px">Saved in this browser only. MS and the brain MRI quiz keep no score, but their misses still go to Review.</p></div></div>
  <div class="cards">${rows.map(([n, href, items, extra]) => `<a class="card tool" href="${href}" style="text-decoration:none;color:inherit"><h3 style="margin:0">${esc(n)}</h3>${items.map(([l, a, b]) => `<div><div class="small" style="display:flex;justify-content:space-between"><span>${esc(l)}</span><span>${a} of ${b}</span></div><div class="bar"><i style="width:${Math.min(100, 100 * a / b)}%"></i></div></div>`).join('')}${extra ? `<p class="small mute" style="margin:0">${esc(extra)}</p>` : ''}</a>`).join('')}
  <div class="card"><h3>Review cards by module</h3>${Object.keys(by).length ? Object.entries(by).map(([m, n]) => `<p class="small" style="margin:0 0 4px">${esc(m)}: ${n}</p>`).join('') : '<p class="small mute" style="margin:0">None yet.</p>'}<p class="small" style="margin:8px 0 0">${NSR.due().length} due now.</p></div></div>`;
}

function offline(v) {
  v.innerHTML = `<div class="vh"><div><h2>Use it offline</h2><p class="mute" style="margin:0;max-width:720px">Installed from GitHub Pages, the site works without internet: pages are saved straight away, and each scan, EEG or image is saved the first time you open it.</p></div></div>
  <div class="cards">
    <div class="card lc"><h3>Install now</h3><p class="small" style="margin:0" id="instx">Your browser has not offered an install button on this page yet.</p><div class="ctl" style="margin:0"><button class="btn" id="inst" hidden>Install Neuro study</button></div></div>
    <div class="card lc"><h3>iPhone or iPad (Safari)</h3><ul><li>Open the site in Safari.</li><li>Tap the Share button, then <b>Add to Home Screen</b>.</li><li>Open it from the new icon: it runs full screen.</li></ul></div>
    <div class="card lc"><h3>Android or desktop Chrome</h3><ul><li>Open the site in Chrome.</li><li>Use the install icon in the address bar, or the menu, then <b>Install app</b>.</li><li>Open each module once while online so its scans are saved.</li></ul></div>
    <div class="card lc"><h3>Good to know</h3><ul><li>Offline saving only works on the GitHub Pages address (or a local server), not inside a preview frame.</li><li>Progress and review cards stay in the browser you used; clearing site data removes them.</li></ul></div>
  </div>`;
  const show = () => { if (window.NSInstall) { $('#inst').hidden = false; $('#instx').textContent = 'This browser can install the site as an app.'; } };
  show(); document.addEventListener('ns-installable', show);
  $('#inst').onclick = async () => { if (!window.NSInstall) return; window.NSInstall.prompt(); await window.NSInstall.userChoice; window.NSInstall = null; $('#inst').hidden = true; $('#instx').textContent = 'Done.'; };
}
route();
})();
