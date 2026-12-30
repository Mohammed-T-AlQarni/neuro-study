/* Neurology Club: case of the week and a presenter-style group quiz, built from the site's own cases. */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const shuffle = (a, rnd = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const seeded = n => () => { n = (n * 1103515245 + 12345) & 0x7fffffff; return n / 0x7fffffff; };
const hashOf = s => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) & 0x7fffffff; return h || 1; };
const D = window.DATA, AN = window.ANAT, MS = window.MS, PN = window.PN, EP = window.EPI;
/* one shared pool: {mod, title, story, q, opts, a, why} */
function pool() {
  /* options are shuffled from the case text itself, so every device shows the same ones */
  const P = [], fix = (a, key) => shuffle(a, (r => { r(); r(); return r; })(seeded(hashOf(key)))), V = id => (D.vessels.find(v => v.id === id) || {}).name || id;
  const vessels = D.vessels.map(v => v.id);
  for (const c of D.cases) {
    if (!c.ans || c.ans.kind !== 'stroke' || !c.ans.vessel) continue;
    const clues = [...(c.hx || []), ...(c.ex || [])].filter(x => x[2]).map(x => `${x[0]}: ${x[1]}`);
    const wrong = fix(vessels.filter(v => v !== c.ans.vessel), c.title).slice(0, 3);
    P.push({mod: 'Stroke', title: c.title, story: `${c.who}. ${c.stem} ${clues.join(' ')}`, q: 'Which artery?', opts: fix([c.ans.vessel, ...wrong], c.stem).map(V), a: V(c.ans.vessel), why: c.why});
  }
  for (const c of PN.cases) P.push({mod: 'Peripheral', title: c.t, story: c.s, q: 'Where is the lesion?', opts: fix([c.which, ...fix(PN.cases.filter(x => x !== c), c.t).slice(0, 3).map(x => x.which)], c.s), a: c.which, why: c.why});
  const lobeOpts = c => { const right = `${EP.lobes[c.lobe]}, ${c.side}`, all = []; for (const k of ['mt', 'lt', 'fr', 'par', 'occ']) for (const s of ['left', 'right']) all.push(`${EP.lobes[k]}, ${s}`); return fix([right, ...fix(all.filter(x => x !== right), c.s).slice(0, 3)], c.why); };
  for (const c of EP.semioCases) P.push({mod: 'Epilepsy', title: 'Where does it start?', story: c.s, q: 'Lobe and side?', opts: lobeOpts(c), a: `${EP.lobes[c.lobe]}, ${c.side}`, why: c.why});
  for (const c of MS.spot) P.push({mod: 'MS', title: 'MS or a mimic?', story: c.s, q: 'Most likely diagnosis?', opts: fix(c.opts, c.s), a: c.a, why: c.why});
  for (const c of MS.cordquiz) P.push({mod: 'MS', title: 'Cord and optic nerve', story: c.s, q: 'Which disease?', opts: fix(c.opts, c.s), a: c.a, why: c.why});
  for (const c of MS.practice) P.push({mod: 'MS', title: `McDonald: ${c.t}`, story: c.s, q: 'Does this meet the 2024 McDonald criteria?', opts: ['MS', 'Not yet', 'Not MS'], a: c.a, why: c.why});
  for (const c of AN.QUIZ) P.push({mod: 'Anatomy', title: c.t, story: c.s, q: c.q, opts: fix(c.o, c.s), a: c.a, why: c.w});
  return P;
}
const POOL = pool();
const app = $('#app'), NB = window.NSBack || {push() {}, depth: () => 0, trim() {}};
function route() {
  const k = ['week', 'quiz'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'week';
  document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.dataset.r === k));
  const v = document.createElement('section'); v.className = 'view'; app.replaceChildren(v); ({week, quiz})[k](v); window.scrollTo({top: 0});
}
window.addEventListener('hashchange', route);
const isoWeek = d => { const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day); const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return [t.getUTCFullYear(), Math.ceil(((t - y0) / 864e5 + 1) / 7)]; };

let wkOff = 0;
function week(v) {
  const d = new Date(Date.now() + wkOff * 7 * 864e5), [y, w] = isoWeek(d), order = shuffle(POOL.map((_, i) => i), seeded(2026)), c = POOL[order[(y * 53 + w) % POOL.length]];
  const tally = {};
  v.innerHTML = `<div class="vh"><div><h2>Case of the week</h2><p class="mute" style="margin:0;max-width:720px">Week ${w}, ${y}. Everyone in the club sees the same case this week. Discuss, vote, then reveal.</p></div><div class="seg"><button class="chip" id="wp">◀ Previous week</button><button class="chip" id="wn">Next week ▶</button></div></div>
  <div class="card quizc"><span class="pill">${esc(c.mod)} · ${esc(c.title)}</span><p style="font-size:18px;margin:10px 0">${esc(c.story)}</p><h3>${esc(c.q)}</h3>
  <p class="small mute" style="margin:0 0 8px">Tap an option for each vote in the room.</p><div class="choice" id="wv">${c.opts.map(o => `<button data-o="${esc(o)}">${esc(o)} <span class="small mute" data-c></span></button>`).join('')}</div>
  <div class="ctl"><button class="btn" id="wr">Reveal answer</button><button class="chip" id="wcopy">Copy case text</button></div><div id="wfb"></div></div>`;
  const goW = d => { NB.push(() => { wkOff -= d; route(); }); wkOff += d; route(); }; $('#wp').onclick = () => goW(-1); $('#wn').onclick = () => goW(1);
  $('#wv').onclick = e => { const b = e.target.closest('[data-o]'); if (!b || $('#wfb').dataset.done) return; tally[b.dataset.o] = (tally[b.dataset.o] || 0) + 1; $('[data-c]', b).textContent = `· ${tally[b.dataset.o]}`; };
  $('#wr').onclick = () => { $('#wfb').dataset.done = 1; v.querySelectorAll('#wv [data-o]').forEach(x => x.classList.toggle('right', x.dataset.o === c.a)); $('#wfb').innerHTML = `<div class="fb"><b>${esc(c.a)}.</b> ${esc(c.why)}</div>`; };
  $('#wcopy').onclick = async () => { const txt = `Neuro study, case of the week ${w}/${y} (${c.mod})\n\n${c.story}\n\n${c.q}\n${c.opts.map((o, i) => `${'ABCD'[i]}. ${o}`).join('\n')}`; try { await navigator.clipboard.writeText(txt); $('#wcopy').textContent = 'Copied'; } catch (e) { $('#wcopy').textContent = 'Copy not allowed here'; } };
}

let Q = {mods: new Set(['Anatomy', 'Stroke', 'MS', 'Peripheral', 'Epilepsy']), n: 10, secs: 45, teams: ['Team A', 'Team B']};
function quiz(v) {
  const mods = ['Anatomy', 'Stroke', 'MS', 'Peripheral', 'Epilepsy'];
  v.innerHTML = `<div class="vh"><div><h2>Group quiz</h2><p class="mute" style="margin:0;max-width:720px">For club sessions: put this on the projector. Questions fill the screen with a countdown, you reveal the answer and score the teams.</p></div></div>
  <div class="cards">
    <div class="card lc"><h3>Modules</h3><div class="ctl" style="margin:0" id="qm">${mods.map(m => `<button class="chip ${Q.mods.has(m) ? 'on' : ''}" data-m="${m}">${m} (${POOL.filter(p => p.mod === m).length})</button>`).join('')}</div></div>
    <div class="card lc"><h3>Settings</h3><div class="ctl" style="margin:0">Questions <button class="chip" data-n="-">−</button><b id="qn">${Q.n}</b><button class="chip" data-n="+">+</button></div><div class="ctl" style="margin:0">Seconds <button class="chip" data-s="-">−</button><b id="qs">${Q.secs}</b><button class="chip" data-s="+">+</button></div></div>
    <div class="card lc"><h3>Teams</h3><input class="search" id="qt" value="${esc(Q.teams.join(', '))}" aria-label="Team names, separated by commas"><p class="small mute" style="margin:0">Separate team names with commas.</p></div>
  </div><div class="ctl" style="margin-top:16px"><button class="btn" id="qgo">Start on full screen</button></div>
  <p class="small mute">Keys while presenting: Space reveals, → next question, Esc ends.</p>`;
  $('#qm').onclick = e => { const b = e.target.closest('[data-m]'); if (!b) return; Q.mods.has(b.dataset.m) ? Q.mods.delete(b.dataset.m) : Q.mods.add(b.dataset.m); if (!Q.mods.size) Q.mods.add(b.dataset.m); route(); };
  v.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { const o = Q.n; NB.push(() => { Q.n = o; $('#qn').textContent = o; }); Q.n = Math.max(3, Math.min(30, Q.n + (b.dataset.n === '+' ? 1 : -1))); $('#qn').textContent = Q.n; });
  v.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { const o = Q.secs; NB.push(() => { Q.secs = o; $('#qs').textContent = o; }); Q.secs = Math.max(10, Math.min(180, Q.secs + (b.dataset.s === '+' ? 15 : -15))); $('#qs').textContent = Q.secs; });
  $('#qgo').onclick = () => { Q.teams = $('#qt').value.split(',').map(x => x.trim()).filter(Boolean).slice(0, 6); if (!Q.teams.length) Q.teams = ['Room']; present(); };
}
function present() {
  const qs = shuffle(POOL.filter(p => Q.mods.has(p.mod))).slice(0, Q.n), score = Object.fromEntries(Q.teams.map(t => [t, 0]));
  let i = 0, timer = null, left = 0, shown = false;
  const st = document.createElement('div'); st.className = 'stage2'; document.body.appendChild(st);
  try { document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {}); } catch (e) {}
  const base = NB.depth(), end = () => { NB.trim(base); clearInterval(timer); document.removeEventListener('keydown', key); try { document.fullscreenElement && document.exitFullscreen(); } catch (e) {} st.remove(); };
  NB.push(() => end()); const fwd = () => { if (i >= qs.length) return; NB.push(() => { i--; draw(); }); i++; draw(); };
  const teams = () => `<div class="teams">${Q.teams.map(t => `<div class="team"><b>${esc(t)}</b><span class="timer" style="font-size:28px">${score[t]}</span><button class="chip" data-t="${esc(t)}" data-d="1">+1</button><button class="chip" data-t="${esc(t)}" data-d="-1">−1</button></div>`).join('')}</div>`;
  const draw = () => {
    clearInterval(timer);
    if (i >= qs.length) { const best = Math.max(...Object.values(score)); st.innerHTML = `<div class="q">Final scores</div>${teams()}<p class="q" style="font-size:28px">${(w => best ? `${w.map(esc).join(' and ')} ${w.length > 1 ? 'tie' : 'wins'}` : 'No points scored')(Object.entries(score).filter(([, s]) => s === best).map(([t]) => t))}</p><div class="ctl"><button class="btn" id="pend">Close</button></div>`; bind(); return; }
    const c = qs[i]; shown = false; left = Q.secs;
    st.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><span class="pill">${i + 1} of ${qs.length} · ${esc(c.mod)}</span><span class="timer" id="pt">${left}</span><button class="chip" id="pend">End</button></div>
    <div class="q">${esc(c.story)}</div><div class="q" style="font-size:clamp(18px,2.2vw,28px);opacity:.85">${esc(c.q)}</div>
    <div class="choice">${c.opts.map((o, k) => `<button data-o="${esc(o)}"><b>${'ABCD'[k]}</b> ${esc(o)}</button>`).join('')}</div><div id="pfb"></div>
    <div class="ctl"><button class="btn" id="prev">Reveal</button><button class="chip" id="pnext">Next</button></div>${teams()}`;
    timer = setInterval(() => { left--; const t = $('#pt', st); if (t) t.textContent = Math.max(0, left); if (left <= 0) { clearInterval(timer); reveal(); } }, 1000);
    bind();
  };
  const reveal = () => { if (shown || i >= qs.length) return; shown = true; clearInterval(timer); const c = qs[i]; st.querySelectorAll('[data-o]').forEach(x => x.classList.toggle('right', x.dataset.o === c.a)); $('#pfb', st).innerHTML = `<div class="fb" style="font-size:clamp(16px,1.8vw,22px)"><b>${esc(c.a)}.</b> ${esc(c.why)}</div>`; };
  const bind = () => {
    const e1 = $('#pend', st); if (e1) e1.onclick = end;
    const r = $('#prev', st); if (r) r.onclick = reveal; const n = $('#pnext', st); if (n) n.onclick = fwd;
    st.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { score[b.dataset.t] += +b.dataset.d; st.querySelectorAll('.team').forEach((el, k) => { el.querySelector('.timer').textContent = score[Q.teams[k]]; }); });
  };
  const key = e => { if (e.key === 'Escape') end(); else if (e.key === ' ') { e.preventDefault(); reveal(); } else if (e.key === 'ArrowRight') fwd(); };
  document.addEventListener('keydown', key);
  draw();
}
route();
})();
