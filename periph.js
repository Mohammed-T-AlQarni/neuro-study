/* Peripheral localization module. */
(() => {
const P = window.PN;
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const KEY = 'pn:v1';
let S = {}; try { S = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
S.cases = S.cases || {}; S.missed = S.missed || [];
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const LV = id => P.levels.find(l => l.id === id);
const app = $('#app'), NB = window.NSBack || {push() {}};
function route() {
  const [h0, h1] = location.hash.slice(1).split('/').map(decodeURIComponent), k = ['where', 'atlas', 'cases', 'ncs', 'drills'].includes(h0) ? h0 : 'where';
  if (h1 && k === 'where' && LV(h1)) openLv = h1; if (h1 && k === 'cases' && P.cases[+h1]) ci = +h1;
  document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.dataset.r === k));
  const v = document.createElement('section'); v.className = 'view'; app.replaceChildren(v);
  ({where, atlas, cases, ncs, drills})[k](v); window.scrollTo({top: 0});
  /* a lecture sent the reader to one row or one level: light it up and bring it into view */
  if (h1 && k !== 'cases') setTimeout(() => { const e = k === 'where' ? $('.rung.on') : [...v.querySelectorAll('tr')].find(r => r.cells[0] && r.cells[0].textContent.trim().toLowerCase().startsWith(h1.toLowerCase())); if (e) { e.classList.add('spot'); e.scrollIntoView({block: 'center'}); } }, 80);
}
window.addEventListener('hashchange', route);
const quiz = (box, q, opts, ans, why, onNext, label) => {
  box.innerHTML = `<span class="pill">${esc(label)}</span><p class="q">${esc(q)}</p><div class="choice">${opts.map(o => `<button data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="qfb"></div>`;
  let done = false;
  box.querySelector('.choice').onclick = e => {
    const b = e.target.closest('[data-o]'); if (!b || done) return; done = true;
    const right = b.dataset.o === ans;
    box.querySelectorAll('[data-o]').forEach(x => x.classList.toggle('right', x.dataset.o === ans)); if (!right) b.classList.add('wrong');
    box.querySelector('.qfb').innerHTML = `<div class="fb">${right ? '<b style="color:var(--ok)">Right.</b> ' : `<b>${esc(ans)}.</b> `}${esc(why)}</div><div class="ctl"><button class="btn nx">Next</button></div>`;
    box.querySelector('.nx').onclick = () => onNext(right);
    if (!right) { window.NSR && NSR.add({m: 'Peripheral', q, a: ans, why}); save(); }
  };
};

/* ---------- Where is the lesion? ---------- */
const FIND = [
  {k: 'sens', n: 'Sensory loss', o: [['none', 'None'], ['derm', 'One dermatome, with radiating pain'], ['nerve', 'One nerve\'s area'], ['patchy', 'Patchy over one limb'], ['glove', 'Stocking and glove']]},
  {k: 'weak', n: 'Weakness', o: [['myo', 'One myotome, across nerves'], ['onen', 'Muscles of one nerve'], ['limb', 'Several nerves in one limb'], ['distal', 'Distal and symmetric'], ['prox', 'Proximal and symmetric'], ['fat', 'Fatigable, eyes and bulbar'], ['asym', 'Asymmetric with wasting']]},
  {k: 'refl', n: 'Reflexes', o: [['norm', 'Normal'], ['local', 'One reflex reduced'], ['absent', 'Reduced or absent widely'], ['brisk', 'Brisk in the same weak limbs']]},
  {k: 'fasc', n: 'Fasciculations', o: [['no', 'No'], ['yes', 'Yes']]},
  {k: 'snap', n: 'Sensory nerve responses (if known)', o: [['unk', 'Not known'], ['ok', 'Normal'], ['low', 'Reduced']]},
];
const SCORE = {
  ah: {sens: {none: 2, glove: -2, derm: -2, nerve: -2, patchy: -2}, weak: {asym: 3, myo: 0, prox: 0}, refl: {brisk: 3, absent: 1}, fasc: {yes: 3}, snap: {ok: 1, low: -2}},
  root: {sens: {derm: 3, none: -1, glove: -2}, weak: {myo: 3, onen: -1, limb: 0}, refl: {local: 2}, fasc: {yes: 1}, snap: {ok: 3, low: -3}},
  plexus: {sens: {patchy: 3, derm: 0, glove: -2, none: -2}, weak: {limb: 3, myo: 0}, refl: {local: 1}, snap: {low: 2, ok: -3}},
  nerve: {sens: {nerve: 3, none: 0, glove: -2}, weak: {onen: 3}, refl: {local: 1, absent: -1}, snap: {low: 1, ok: -1}},
  poly: {sens: {glove: 3, none: -1}, weak: {distal: 3, prox: 0}, refl: {absent: 3, brisk: -2}, snap: {low: 1}},
  nmj: {sens: {none: 2, glove: -3, derm: -3, nerve: -3, patchy: -3}, weak: {fat: 4, prox: 1}, refl: {norm: 2, brisk: -2}, fasc: {yes: -2}, snap: {ok: 1, low: -2}},
  muscle: {sens: {none: 2, glove: -3, derm: -3, nerve: -3, patchy: -3}, weak: {prox: 3, fat: 0}, refl: {norm: 2, brisk: -2}, fasc: {yes: -2}, snap: {ok: 1, low: -2}},
};
let F = {sens: null, weak: null, refl: null, fasc: 'no', snap: 'unk'}, openLv = 'root';
function where(v) {
  v.innerHTML = `<div class="vh"><div><h2>Where is the lesion?</h2><p class="mute" style="margin:0;max-width:720px">Weakness outside the brain and cord comes from one of seven levels. Pick what you found at the bedside and see which level fits; then read how each level behaves.</p></div></div>
  <div class="walk">
    <div>${FIND.map((f, i) => `<div class="card stepc"><h3><span class="num">${i + 1}</span>${esc(f.n)}</h3><div class="opts">${f.o.map(([id, n]) => `<button class="opt radio" data-f="${f.k}" data-id="${id}"><span class="box"></span><span><b>${esc(n)}</b></span></button>`).join('')}</div></div>`).join('')}</div>
    <aside><div class="verdict" id="lvv"></div></aside>
  </div>
  <h3 style="margin-top:8px">The seven levels</h3><div class="ladder" id="lad"></div>
  <div class="card" style="margin-top:16px;overflow-x:auto"><h3>Upper vs lower motor neuron</h3><table class="ttable"><thead><tr><th></th><th>Upper (brain, cord)</th><th>Lower (anterior horn to nerve)</th></tr></thead><tbody>${P.umn.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table></div>`;
  v.querySelectorAll('.opt').forEach(b => b.onclick = () => { if (F[b.dataset.f] === b.dataset.id) return; const o = {...F}; NB.push(() => { F = o; syncF(); }); F[b.dataset.f] = b.dataset.id; syncF(); });
  drawLadder(); syncF();
}
function syncF() {
  document.querySelectorAll('.opt[data-f]').forEach(b => b.classList.toggle('on', F[b.dataset.f] === b.dataset.id));
  const box = $('#lvv'); if (!box) return;
  if (!F.sens || !F.weak || !F.refl) { box.className = 'verdict no'; box.innerHTML = `<span class="pill">Waiting</span><div class="big">Pick sensory loss, weakness and reflexes</div><p style="margin:0">The more you tick, the sharper the answer.</p>`; return; }
  const sc = P.levels.map(l => { const t = SCORE[l.id]; let s = 0; for (const k in F) s += ((t[k] || {})[F[k]] || 0); return [l, s]; }).sort((a, b) => b[1] - a[1]);
  const top = sc[0][0], second = sc[1];
  box.className = 'verdict ok';
  box.innerHTML = `<span class="pill">Best fit</span><div class="big">${esc(top.n)}</div><p style="margin:0 0 8px">${esc(top.ncs)}</p><p class="small" style="margin:0">Examples: ${esc(top.e)}.</p>${second[1] >= sc[0][1] - 1 ? `<div class="warn">Close second: ${esc(second[0].n)}. A detail you have not ticked, or nerve conduction studies, will separate them.</div>` : ''}<p class="small" style="margin:12px 0 0;opacity:.8">A teaching aid: a simple scoring of classic patterns.</p>`;
  openLv = top.id; drawLadder();
}
function drawLadder() {
  const L = $('#lad'); if (!L) return;
  L.innerHTML = P.levels.map(l => `<button class="rung ${l.id === openLv ? 'on' : ''}" data-l="${l.id}"><b>${esc(l.n)}</b><span class="small">${l.id === openLv ? `<b>Weakness:</b> ${esc(l.w)}<br><b>Sensation:</b> ${esc(l.s)}<br><b>Reflexes:</b> ${esc(l.r)}<br><b>Clues:</b> ${esc(l.x)}<br><b>Tests:</b> ${esc(l.ncs)}<br><b>Examples:</b> ${esc(l.e)}` : esc(l.w)}</span></button>`).join('');
  L.onclick = e => { const b = e.target.closest('[data-l]'); if (b && b.dataset.l !== openLv) { const o = openLv; NB.push(() => { openLv = o; drawLadder(); }); openLv = b.dataset.l; drawLadder(); } };
}

/* ---------- Roots and nerves ---------- */
function atlas(v) {
  v.innerHTML = `<div class="vh"><div><h2>Roots and nerves</h2><p class="mute" style="margin:0;max-width:720px">The tables you need at the bedside, with real anatomy plates. Tap a plate to enlarge it.</p></div></div>
  <div class="card" style="overflow-x:auto;margin-bottom:16px"><h3>Roots</h3><table class="ttable" style="min-width:560px"><thead><tr><th>Root</th><th>Movement</th><th>Reflex</th><th>Skin</th></tr></thead><tbody>${P.roots.map(r => `<tr><td><b>${r.r}</b></td><td>${esc(r.m)}</td><td>${esc(r.x)}</td><td>${esc(r.s)}</td></tr>`).join('')}</tbody></table></div>
  <div class="card" style="overflow-x:auto;margin-bottom:16px"><h3>Nerves</h3><table class="ttable" style="min-width:760px"><thead><tr><th>Nerve</th><th>Roots</th><th>Muscles</th><th>Skin</th><th>Where it gets hurt</th><th>Bedside clue</th></tr></thead><tbody>${P.nerves.map(n => `<tr><td><b>${esc(n.n)}</b></td><td>${esc(n.root)}</td><td>${esc(n.m)}</td><td>${esc(n.s)}</td><td>${esc(n.site)}</td><td>${esc(n.t)}</td></tr>`).join('')}</tbody></table></div>
  <div class="grid">${P.plates.map((p, i) => `<article class="plate"><div class="im" data-i="${i}"><img src="${p.img}" alt="${esc(p.t)}" loading="lazy"></div><div class="tx"><h3>${esc(p.t)}</h3><p class="small" style="margin:0">${esc(p.txt)}</p><div class="src">${esc(p.src)}</div></div></article>`).join('')}</div>
  <div id="lbp" style="position:fixed;inset:0;z-index:70;background:rgba(4,4,5,.94);display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px"><button class="chip" id="lbpx" style="position:absolute;top:16px;right:16px">Close</button><img id="lbpi" style="max-width:100%;max-height:82vh;background:#fbf8f1;border-radius:12px;padding:8px" alt=""></div>`;
  v.querySelectorAll('[data-i]').forEach(d => d.onclick = () => { $('#lbpi').src = P.plates[d.dataset.i].img; $('#lbp').style.display = 'flex'; });
  $('#lbpx').onclick = () => $('#lbp').style.display = 'none'; $('#lbp').onclick = e => { if (e.target.id === 'lbp') $('#lbp').style.display = 'none'; };
}

/* ---------- Cases ---------- */
let ci = 0;
const goC = i => { const o = ci; NB.push(() => { ci = o; route(); }); ci = i; route(); };
function cases(v) {
  const done = Object.keys(S.cases).length, ok = Object.values(S.cases).filter(x => x === 2).length;
  v.innerHTML = `<div class="vh"><div><h2>Bedside cases</h2><p class="mute" style="margin:0;max-width:720px">Read the story, choose the level, then see which structure and why. ${done ? `${ok} of ${done} done right on this device.` : ''}</p></div>
  <div class="seg" id="cl">${P.cases.map((c, i) => `<button class="chip ${i === ci ? 'on' : ''}" data-i="${i}">${i + 1}${S.cases[i] === 2 ? ' ✓' : ''}</button>`).join('')}</div></div>
  <div class="card quizc" id="cbox"></div>`;
  v.querySelector('#cl').onclick = e => { const b = e.target.closest('[data-i]'); if (b && +b.dataset.i !== ci) goC(+b.dataset.i); };
  const c = P.cases[ci], box = $('#cbox');
  box.innerHTML = `<span class="pill">Case ${ci + 1} · ${esc(c.t)}</span><p class="q">${esc(c.s)}</p><h3 style="margin:4px 0 10px">Which level?</h3><div class="choice" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr))">${P.levels.map(l => `<button data-o="${l.id}">${esc(l.n)}</button>`).join('')}</div><div id="cfb"></div>`;
  let done1 = false;
  box.querySelector('.choice').onclick = e => {
    const b = e.target.closest('[data-o]'); if (!b || done1) return; done1 = true;
    const right = b.dataset.o === c.a;
    box.querySelectorAll('[data-o]').forEach(x => x.classList.toggle('right', x.dataset.o === c.a)); if (!right) b.classList.add('wrong');
    S.cases[ci] = right ? 2 : 1; if (!right) { window.NSR && NSR.add({m: 'Peripheral', q: c.s, a: c.which, why: c.why}); } save();
    $('#cfb').innerHTML = `<div class="fb">${right ? '<b style="color:var(--ok)">Right level.</b> ' : `<b>Level: ${esc(LV(c.a).n)}.</b> `}<br><b>${esc(c.which)}.</b> ${esc(c.why)}</div><div class="ctl">${ci < P.cases.length - 1 ? '<button class="btn" id="cn">Next case</button>' : ''}</div>`;
    const n = $('#cn'); if (n) n.onclick = () => goC(ci + 1);
  };
}

/* ---------- NCS ---------- */
let ni = 0, nOrder = shuffle(P.ncsCases.map((_, i) => i));
function ncs(v) {
  v.innerHTML = `<div class="vh"><div><h2>Nerve conduction and EMG</h2><p class="mute" style="margin:0;max-width:720px">What the tests measure and the patterns that place a lesion. Then read some reports.</p></div></div>
  <div class="card quizc" id="nq" style="margin-bottom:16px"></div>
  <div class="cards">${P.ncsBasics.map(c => `<article class="card lc"><h3>${esc(c.t)}</h3><ul>${c.b.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join('')}</div>`;
  drawN();
}
function drawN() {
  const c = P.ncsCases[nOrder[ni % nOrder.length]];
  const others = shuffle(P.ncsCases.filter(x => x !== c).map(x => x.a)).slice(0, 3);
  quiz($('#nq'), c.s, shuffle([c.a, ...others]), c.a, c.why, () => { NB.push(() => { ni--; drawN(); }); ni++; drawN(); }, `Read the report · ${ni % nOrder.length + 1} of ${nOrder.length}`);
}

/* ---------- Drills ---------- */
let dr = null;
function makeDrill() {
  const qs = [];
  for (const r of shuffle(P.roots).slice(0, 5)) { const opts = shuffle([r.r, ...shuffle(P.roots.filter(x => x.r !== r.r && x.r[0] === r.r[0])).slice(0, 3).map(x => x.r)]); qs.push({q: `Which root? ${r.m}. Reflex: ${r.x}. Skin: ${r.s}.`, opts, a: r.r, why: `${r.r}: ${r.m}.`}); }
  for (const n of shuffle(P.nerves).slice(0, 5)) { const opts = shuffle([n.n, ...shuffle(P.nerves.filter(x => x !== n)).slice(0, 3).map(x => x.n)]); qs.push({q: `Which nerve? ${n.t}.`, opts, a: n.n, why: `${n.n} (${n.root}): ${n.site}.`}); }
  return {qs: shuffle(qs), i: 0, r: []};
}
function drills(v) {
  if (!dr || dr.i >= dr.qs.length) dr = dr && dr.i >= dr.qs.length ? dr : makeDrill();
  v.innerHTML = `<div class="vh"><div><h2>Drills</h2><p class="mute" style="margin:0;max-width:720px">Ten quick questions mixing roots and nerves. A new set each round.</p></div></div><div class="card quizc" id="dq"></div>`;
  drawD();
}
function drawD() {
  const box = $('#dq');
  if (dr.i >= dr.qs.length) { box.innerHTML = `<span class="pill">Round done</span><div class="q">${dr.r.filter(Boolean).length} of ${dr.qs.length}</div><div class="ctl"><button class="btn" id="dnew">New round</button></div>`; $('#dnew').onclick = () => { const o = dr; NB.push(() => { dr = o; drawD(); }); dr = makeDrill(); drawD(); }; return; }
  const q = dr.qs[dr.i];
  quiz(box, q.q, q.opts, q.a, q.why, right => { dr.r[dr.i] = right; NB.push(() => { dr.i--; drawD(); }); dr.i++; drawD(); }, `Question ${dr.i + 1} of ${dr.qs.length} · ${dr.r.filter(Boolean).length} right`);
}

route();
})();
