/* Stroke localizer — app logic. Reads window.DATA from content.js. */
{
const D = window.DATA;
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const byId = (arr, id) => arr.find(x => x.id === id);
const V = id => byId(D.vessels, id);
const SY = id => byId(D.syndromes, id);
const ST = id => byId(D.structures, id);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const LVN = ['', 'Core', 'Clinical', 'Expert'];
const lvTag = lv => `<span class="lv lv${lv}">${LVN[lv]}</span>`;

/* ---------- saved progress (this device only) ---------- */
const KEY = 'strokeloc:v1';
let S = {depth: 1, studied: {}, cases: {}, drills: {rounds: 0, right: 0, total: 0}};
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const ok = x => (x.lv || 1) <= S.depth;

/* ---------- colours per vessel ---------- */
const VC = {aca:'var(--aca)', mca:'var(--mca)', mcas:'var(--mca)', mcai:'var(--mca)', pca:'var(--pca)', lsa:'#ff963c', acha:'#ff8a5a', thal:'var(--thal)', ica:'#8fa8ff', ba:'var(--vb)', va:'var(--vb)', pica:'var(--vb)', aica:'var(--vb)', sca:'var(--vb)', asa:'var(--vb)', mbp:'var(--vb)'};
const vcol = id => VC[id] || 'var(--blue2)';

/* ---------- shared bits ---------- */
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6b6b72"/><stop offset="1" stop-color="#f2f2f2"/></linearGradient>
<filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs></svg>`);

const toastEl = $('#toast'); let tT;
const toast = m => { toastEl.textContent = m; toastEl.classList.add('show'); clearTimeout(tT); tT = setTimeout(() => toastEl.classList.remove('show'), 1700); };

const sheet = $('#sheet'), sheetBg = $('#sheetBg'), sheetBody = $('#sheetBody');
const NB = window.NSBack || {push() {}, depth: () => 0, trim() {}};
let shAgain = null, shBase = 0;
const openSheet = (html, again) => { if (sheet.classList.contains('open')) { const o = shAgain; if (o) NB.push(o); } else { shBase = NB.depth(); NB.push(closeSheet); } shAgain = again || null; sheetBody.innerHTML = html; sheet.scrollTop = 0; sheet.classList.add('open'); sheetBg.classList.add('open'); };
const closeSheet = () => { if (sheet.classList.contains('open')) NB.trim(shBase); shAgain = null; sheet.classList.remove('open'); sheetBg.classList.remove('open'); };
sheetBg.onclick = closeSheet; $('#sheetX').onclick = closeSheet;
addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });

const ring = (frac, label) => { const r = 23, c = 2 * Math.PI * r; return `<svg class="ring" viewBox="0 0 58 58"><circle class="bgc" cx="29" cy="29" r="${r}"/><circle class="fg" cx="29" cy="29" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${c}" data-off="${c * (1 - Math.min(1, frac))}"/><text x="29" y="33" text-anchor="middle">${esc(label)}</text></svg>`; };
const animateRings = () => requestAnimationFrame(() => requestAnimationFrame(() => document.querySelectorAll('.ring .fg').forEach(el => el.style.strokeDashoffset = el.dataset.off)));

/* ---------- depth switch ---------- */
const depthEl = $('#depth'), pill = $('#pill');
const placePill = () => { const b = depthEl.querySelector(`[data-lv="${S.depth}"]`); depthEl.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); pill.style.left = b.offsetLeft + 'px'; pill.style.width = b.offsetWidth + 'px'; };
depthEl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || +b.dataset.lv === S.depth) return; const set = d => { S.depth = d; save(); placePill(); toast(`${LVN[S.depth]} depth`); render(); }, o = S.depth; closeSheet(); NB.push(() => set(o)); set(+b.dataset.lv); });
addEventListener('resize', placePill);

/* =====================================================================
   DRAWINGS
   ===================================================================== */
/* Real illustrations (see plates.js). Territory outlines come from each plate's own colours. */
const PL = window.PLATES, BI = window.BSIMG;
const hotDot = (id, x, y, r, extra = '') => `<g class="hot" data-s="${id}" ${extra} tabindex="0" role="button" aria-label="${esc((ST(id) || {}).name || id)}"><circle class="pulse" cx="${x}" cy="${y}" r="${r}" fill="#1c1c1f"/><circle class="core" cx="${x}" cy="${y}" r="${r}" fill="rgba(255,255,255,.35)" stroke="#1c1c1f" stroke-width="${r / 3}"/></g>`;
function plateSvg(key, o = {}) {
  const p = PL[key], rr = p.w / 70;
  const order = ['mca', 'aca', 'pca'];
  const terr = order.filter(v => p.terr[v]).map(v => `<path class="terr" data-v="${v}" data-side="L" d="${p.terr[v]}" style="fill:${vcol(v)}"/>`).join('');
  const hs = o.hot === false ? '' : p.hot.filter(h => ST(h[0]) && ok(ST(h[0]))).map(([id, x, y]) => hotDot(id, x, y, rr * .55)).join('');
  return `<figure class="plate"><svg viewBox="0 0 ${p.w} ${p.h}" role="img" aria-label="${esc(p.title)}"><image href="${p.img}" width="${p.w}" height="${p.h}"/>${terr}${hs}</svg><figcaption>${esc(p.credit)}</figcaption></figure>`;
}
function bsPlate(level, mode) {
  const b = BI[level], r = b.r;
  const zone = z => `<polygon class="zone" data-z="${z}" points="${b.zones[z].map(q => q.join(',')).join(' ')}" fill="${z === 'medial' ? 'var(--zm)' : 'var(--zl)'}" fill-opacity="${mode === 'supply' ? .28 : 0}" ${mode === 'supply' ? '' : 'pointer-events="none"'}/>`;
  const parts = D.bsParts[level].concat(level === 'pons' ? [] : []);
  const hs = mode === 'supply' ? '' : b.hot.filter(h => { const pt = parts.find(x => x.id === h[0]); return pt && ok(pt); }).map(([id, x, y, ap]) => `<g class="hot part" data-p="${id}" data-ap="${ap ? 1 : 0}" tabindex="0" role="button" aria-label="${esc(parts.find(x => x.id === id).name)}"><circle class="pulse" cx="${x}" cy="${y}" r="${r}" fill="#1c1c1f"/><circle class="core" cx="${x}" cy="${y}" r="${r}" fill="rgba(255,255,255,${ap ? .15 : .35})" stroke="#1c1c1f" stroke-width="${r / 3}" ${ap ? `stroke-dasharray="${r / 2} ${r / 3}"` : ''}/></g>`).join('');
  return `<figure class="plate"><svg viewBox="0 0 ${b.w} ${b.h}" role="img" aria-label="${level} cross-section"><image href="${b.img}" width="${b.w}" height="${b.h}"/>${zone('medial')}${zone('lateral')}${hs}</svg><figcaption>${esc(b.credit)}</figcaption></figure>`;
}

/* =====================================================================
   VIEWS
   ===================================================================== */
const routes = {home, map, brainstem, syndromes, cases, scans, exam, drills, about};
let pending = {};        // selection handed from one view to another
let P = null;            // active case player state
let DR = null;           // active drill round
let nv = null;           // NiiVue instance

/* everything a view can change, so Back can restore it */
const cp = x => x ? structuredClone(x) : x;
function step() { const o = {P: cp(P), DR: cp(DR), mapView, mapSel: cp(mapSel), bsLevel, bsMode, bsSel: cp(bsSel), synTab, synGrp, exTab, scn: {i: SCN.i, seq: SCN.seq, guess: SCN.guess, side: SCN.side, shown: SCN.shown}, hints: {...hints}, nih: {...nih}};
  NB.push(() => { P = o.P; DR = o.DR; mapView = o.mapView; mapSel = o.mapSel; bsLevel = o.bsLevel; bsMode = o.bsMode; bsSel = o.bsSel; synTab = o.synTab; synGrp = o.synGrp; exTab = o.exTab; hints = o.hints; nih = o.nih; Object.assign(SCN, o.scn); pending = {}; render(); }); }
function render() {
  const r = (location.hash || '#home').slice(1).split(/[-\/]/)[0];
  const f = routes[r] || home;
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === (routes[r] ? r : 'home')));
  app.innerHTML = '';
  const v = document.createElement('div'); v.className = 'view'; app.appendChild(v);
  f(v);
  animateRings();
}
/* links from the lectures: #map/mca, #map/at/thal, #brainstem/medulla/lateral, #syndromes/latmed, #scans/pons, #exam/nihss */
function deep() {
  const [r, a, b] = location.hash.slice(1).split('/'); if (!a) return null;
  if (r === 'map') { if (a === 'at') { pending = {mri: b}; mapView = 'mri'; } else pending = {v: a}; }
  if (r === 'brainstem') pending = {level: a, zone: b};
  if (r === 'exam') exTab = a;
  if (r === 'scans') { const i = window.STSCANS.findIndex(s => s.key === a); if (i >= 0) SCN = {...SCN, i, guess: null, side: null, shown: false, seq: 'dwi'}; }
  if (r === 'syndromes') return () => synSheet(a); return null;
}
addEventListener('hashchange', () => { closeSheet(); window.scrollTo({top: 0}); const f = deep(); render(); if (f) f(); });

/* ---------- home ---------- */
function home(v) {
  const syn = D.syndromes.filter(ok), studied = syn.filter(s => S.studied[s.id]).length;
  const cs = D.cases.filter(ok), done = cs.filter(c => S.cases[c.id]).length;
  const acc = S.drills.total ? Math.round(100 * S.drills.right / S.drills.total) : 0;
  const nextCase = cs.find(c => !S.cases[c.id]) || cs[0];
  v.innerHTML = `
  <section class="hero">
    <div>
      <h1>Find the lesion.</h1>
      <p class="lead">Learn what each part of the brain does, which artery feeds it, and how a patient's story and examination tell you exactly where a stroke has hit.</p>
      <div class="acts"><a class="btn" href="#cases" id="goCase">Solve a case</a><a class="btn ghost" href="#map">Explore the brain</a></div>
      <p class="small mute" style="margin-top:14px">Depth: <b>${LVN[S.depth]}</b>. Switch at the top at any time; every screen adapts.</p>
    </div>
    <div>${plateSvg('lat')}</div>
  </section>
  <h2 style="margin-top:30px">Every case, ${['', 'one', 'two', 'three', 'four'][D.questions.filter(ok).length]} questions</h2>
  <div class="ladder stagger">${D.questions.filter(ok).map(q => `<div class="step"><b>${q.n}</b><h3>${esc(q.q)}</h3><p class="mute small">${esc(q.a)}</p></div>`).join('')}</div>
  <div class="tiles stagger">
    <a class="tile" href="#syndromes">${ring(syn.length ? studied / syn.length : 0, `${studied}/${syn.length}`)}<div><h3>Syndromes</h3><p class="mute small">Opened and studied at this depth</p></div></a>
    <a class="tile" href="#cases">${ring(cs.length ? done / cs.length : 0, `${done}/${cs.length}`)}<div><h3>Cases</h3><p class="mute small">Patients worked through</p></div></a>
    <a class="tile" href="#drills">${ring(acc / 100, `${acc}%`)}<div><h3>Drills</h3><p class="mute small">${S.drills.total ? `${S.drills.right} of ${S.drills.total} right` : 'Quick rounds of ten'}</p></div></a>
    <a class="tile" href="#brainstem">${ring(1, '3')}<div><h3>Brainstem</h3><p class="mute small">Midbrain, pons, medulla: tap to explore</p></div></a>
    <a class="tile" href="#exam">${ring(1, 'NIH')}<div><h3>Exam lab</h3><p class="mute small">Bedside exam, HINTS, NIHSS</p></div></a>
    <a class="tile" href="#about">${ring(1, 'i')}<div><h3>About and sources</h3><p class="mute small">References, licences, what's next</p></div></a>
  </div>`;
  v.querySelector('#goCase').onclick = e => { e.preventDefault(); if (nextCase) startCase(nextCase.id); };
  v.querySelectorAll('.hot').forEach(h => h.onclick = () => structSheet(h.dataset.s));
}

/* ---------- brain map ---------- */
let mapView = 'side', mapSel = null;
const VCENTER = {aca:[-10,3,34], mca:[-44,-40,40], mcas:[-37,21,18], mcai:[-47,-21,-13], lsa:[-20,-2,7], thal:[-11,-23,1], acha:[-27,-26,-14], pca:[-17,-77,7], ba:[-6,-33,-38], sca:[-18,-56,-23], pica:[-22,-66,-44], aica:[-22,-56,-38], va:[-6,-44,-50], asa:[-2,-40,-50], mbp:[-6,-20,-14], ica:[-44,-40,40]};
function map(v) {
  if (pending.v) { mapSel = {v: pending.v, side: 'L'}; mapView = ['thal','lsa','acha','ba','sca','pica','aica','va','asa','mbp'].includes(pending.v) ? 'mri' : (pending.v === 'aca' ? 'inner' : 'side'); if (mapView === 'mri') pending = {mriV: pending.v}; else pending = {}; }
  const views = [['side','Side view'],['inner','Inner view'],['mri','MRI territories'],['willis','Arteries']];
  v.innerHTML = `
  <div class="vh"><div><h2>Brain map</h2><p class="mute" style="margin:0">Real plates and a real territory atlas. Tap a coloured area to see what a stroke there does; the rings are key areas.</p></div>
  <div class="seg" id="mv">${views.map(([k, n]) => `<button class="chip ${mapView === k ? 'on' : ''}" data-k="${k}">${n}</button>`).join('')}</div></div>
  <div class="stage"><div class="canvas" id="cv"></div><aside class="panel"><div class="card info" id="info"></div></aside></div>`;
  v.querySelector('#mv').onclick = e => { const b = e.target.closest('button'); if (!b || b.dataset.k === mapView) return; step(); mapView = b.dataset.k; mapSel = null; render(); };
  const cv = v.querySelector('#cv'), info = v.querySelector('#info');
  if (mapView === 'mri') return mriView(cv, info);
  const key = mapView === 'side' ? 'lat' : mapView === 'inner' ? 'med' : 'willis';
  cv.innerHTML = plateSvg(key) + (key === 'willis' ? '' : `<div class="legend">${[['aca','Anterior cerebral'],['mca','Middle cerebral'],['pca','Posterior cerebral']].map(([k, n]) => `<span><i class="dot" style="background:${vcol(k)}"></i>${n}</span>`).join('')}</div>`);
  const svg = cv.querySelector('svg');
  const showSel = () => svg.querySelectorAll('.terr').forEach(t => t.classList.toggle('sel', !!mapSel && t.dataset.v === mapSel.v));
  svg.addEventListener('click', e => {
    const h = e.target.closest('.hot'); if (h) return structSheet(h.dataset.s);
    const t = e.target.closest('.terr'); if (!t) return;
    if (mapSel && mapSel.v === t.dataset.v) return; step(); mapSel = {v: t.dataset.v, side: 'L'}; showSel(); vesselInfo(info, mapSel);
  });
  showSel();
  if (key === 'willis') info.innerHTML = `<h3>Where the territories come from</h3><p class="mute">The two internal carotids and the basilar artery meet in the circle of Willis around the pituitary. The anterior and middle cerebral arteries leave it from each carotid; the posterior cerebral arteries leave the top of the basilar.</p><div class="hint">Open <b>MRI territories</b> to see each artery's area on real brain slices.</div>`;
  else if (mapSel) vesselInfo(info, mapSel); else info.innerHTML = `<h3>Pick a territory</h3><p class="mute">Each colour on the plate is one artery's supply. Tap one, then press <b>Simulate a stroke</b> to see which signs appear.</p><div class="hint">The plate shows the left hemisphere. Deep perforating arteries and the brainstem are in <b>MRI territories</b>.</div>`;
}
const MAINSYN = {mca:'mca', mcas:'mcas', mcai:'mcai', aca:'aca', pca:'pca', lsa:'pmh', thal:'pss', acha:'acha', ica:'ica', ba:'lis', pica:'picacb', sca:'sca', aica:'latpons', va:'latmed', asa:'medmed', mbp:'weber'};
function vesselInfo(info, sel) {
  const ve = V(sel.v); if (!ve) return;
  const sideW = sel.side === 'R' ? 'right' : 'left', opp = sel.side === 'R' ? 'left' : 'right';
  const syns = D.syndromes.filter(s => s.vessel === sel.v && ok(s));
  info.innerHTML = `<div class="vname"><i class="dot" style="background:${vcol(sel.v)}"></i><h3 style="margin:0">${esc(ve.name)}</h3>${lvTag(ve.lv)}</div>
  <dl class="kv" style="margin-top:14px"><dt>Feeds</dt><dd>${esc(ve.supplies)}</dd><dt>Stroke here</dt><dd>${esc(ve.deficit)}</dd></dl>
  <div id="sim"></div>
  <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px"><button class="btn" id="simB">Simulate a stroke</button>${syns.map(s => `<button class="chip" data-syn="${s.id}">${esc(s.name)}</button>`).join('')}</div>`;
  info.querySelectorAll('[data-syn]').forEach(b => b.onclick = () => synSheet(b.dataset.syn));
  info.querySelector('#simB').onclick = () => {
    const sy = SY(MAINSYN[sel.v]); const box = info.querySelector('#sim');
    document.querySelectorAll('.terr.sel').forEach(t => { t.classList.remove('lesionfx'); void t.getBBox(); t.classList.add('lesionfx'); });
    if (!sy) { box.innerHTML = ''; return; }
    const lines = sy.findings.map(([k, t]) => `<li style="animation:clue .45s ${0.12 * Math.random()}s both">${k === 'c' ? `<b>${opp}</b> ` : k === 'i' ? `<b>${sideW}</b> ` : ''}${esc(t)}</li>`).join('');
    box.innerHTML = `<div class="verdict" style="margin-top:14px"><b>A ${sideW} ${esc(ve.short)} stroke gives:</b><ul style="margin:8px 0 0;padding-left:18px">${lines}</ul><p class="small mute" style="margin:8px 0 0">${esc(sy.tell)}</p></div>`;
    if (sy.level) box.insertAdjacentHTML('beforeend', `<button class="chip" style="margin-top:10px" id="toBs">See it in the brainstem</button>`), box.querySelector('#toBs').onclick = () => { pending = {level: sy.level, zone: sy.zone}; location.hash = 'brainstem'; };
  };
}
function structSheet(id) {
  const s = ST(id); if (!s) return;
  openSheet(`<h2>${esc(s.name)}</h2>${lvTag(s.lv)}
  <dl class="kv" style="margin-top:16px"><dt>Job</dt><dd>${esc(s.job)}</dd><dt>Stroke here</dt><dd>${esc(s.lesion)}</dd><dt>Fed by</dt><dd>${s.supply.map(x => `<span class="chip" style="margin:2px" data-v="${x}"><i class="dot" style="background:${vcol(x)}"></i>${esc(V(x).short)}</span>`).join('')}</dd></dl>
  ${s.mni ? `<button class="btn" style="margin-top:18px" id="onMri">Find it on a real MRI</button>` : ''}`, () => structSheet(id));
  sheetBody.querySelectorAll('[data-v]').forEach(c => c.onclick = () => { pending = {v: c.dataset.v}; mapView = 'side'; location.hash === '#map' ? (closeSheet(), render()) : (location.hash = 'map'); });
  const b = sheetBody.querySelector('#onMri'); if (b) b.onclick = () => { pending = {mri: id}; mapView = 'mri'; location.hash === '#map' ? (closeSheet(), render()) : (location.hash = 'map'); };
}

/* real MRI with NiiVue (loaded on demand) */
const loadScript = src => new Promise((res, rej) => { if (window.niivue) return res(); const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.body.appendChild(s); });
const ATL = {1:'aca',2:'aca',3:'lsa',4:'lsa',5:'lsa',6:'lsa',7:'mca',8:'mca',9:'mca',10:'mca',11:'mca',12:'mca',13:'mca',14:'mca',15:'mca',16:'mca',17:'pca',18:'pca',19:'pca',20:'pca',21:'thal',22:'thal',23:'acha',24:'acha',25:'ba',26:'ba',27:'sca',28:'sca',29:'pica',30:'pica'};
const ATLCOL = {aca:[110,195,255], lsa:[255,150,60], mca:[255,111,159], pca:[255,216,77], thal:[214,160,255], acha:[255,138,90], ba:[53,208,200], sca:[70,190,235], pica:[40,170,140]};
const ATLNAME = {lsa:'Lenticulostriate (deep perforators)', thal:'Thalamic perforators and posterior choroidal', acha:'Anterior choroidal and thalamic perforators', ba:'Basilar (pontine branches)', sca:'Superior cerebellar', pica:'Inferior cerebellar (PICA and AICA)'};
const fetchB64 = async (url, onp) => { const res = await fetch(url); const rd = res.body.getReader(); const ch = []; let got = 0; for (;;) { const {done, value} = await rd.read(); if (done) break; ch.push(value); got += value.length; onp && onp(got); } const t = new TextDecoder().decode(await new Blob(ch).arrayBuffer()).trim(); return Uint8Array.from(atob(t), c => c.charCodeAt(0)).buffer; };
function mriView(cv, info) {
  const list = D.structures.filter(s => s.mni && ok(s));
  cv.innerHTML = `<div id="nvwrap"><canvas id="gl"></canvas><div class="mrilabel" id="mlab">Loading template brain…</div></div>
  <div class="seg" style="margin-top:10px" id="planes">${[['Axial',0],['Coronal',1],['Sagittal',2],['All three',3]].map(([n, k], i) => `<button class="chip ${i === 0 ? 'on' : ''}" data-k="${k}">${n}</button>`).join('')}<button class="chip on" id="ovl">Territories on</button></div>
  <div class="legend">${Object.entries(ATLCOL).filter(([k]) => ok(V(k))).map(([k, c]) => `<span><i class="dot" style="background:rgb(${c})"></i>${esc(V(k).short)}</span>`).join('')}</div>
  <p class="hint">MNI ICBM152 template with the JHU arterial territory atlas (Liu et al. 2023), built from the strokes of 1,298 patients. Tap the image to ask which artery feeds that spot. Radiological view: the patient's right is on your left.</p>`;
  info.innerHTML = `<div id="under" class="verdict" style="margin-bottom:14px"><b>Tap anywhere on the brain</b><p class="small mute" style="margin:6px 0 0">The artery that feeds the spot under the cross shows here.</p></div><h3>Find a structure</h3><div class="find" id="find">${list.map(s => `<button class="chip" data-s="${s.id}">${esc(s.name)}</button>`).join('')}</div><div id="mdesc" class="hint"></div>`;
  const lab = cv.querySelector('#mlab'), under = info.querySelector('#under');
  const moveTo = (mm, label) => { const from = nv.frac2mm(nv.scene.crosshairPos), t0 = performance.now(); lab.textContent = label; const step = now => { const k = Math.min(1, (now - t0) / 700), e = 1 - (1 - k) ** 3; nv.scene.crosshairPos = nv.mm2frac([0, 1, 2].map(i => from[i] + (mm[i] - from[i]) * e)); nv.drawScene(); if (k < 1) requestAnimationFrame(step); else report(); }; requestAnimationFrame(step); };
  const go = id => { const s = ST(id); if (!s || !nv) return; info.querySelectorAll('[data-s]').forEach(b => b.classList.toggle('on', b.dataset.s === id)); info.querySelector('#mdesc').innerHTML = `<b>${esc(s.name)}</b>: ${esc(s.job)}. Stroke here: ${esc(s.lesion)}. Position approximate.`; moveTo(s.mni, s.name); };
  let lastV = null;
  const report = () => {
    if (!nv || nv.volumes.length < 2) return;
    const mm = nv.frac2mm(nv.scene.crosshairPos), vox = nv.volumes[1].mm2vox(mm), val = Math.round(nv.volumes[1].getValue(...vox) || 0), vid = ATL[val];
    if (vid === lastV) return; lastV = vid;
    if (!vid) { under.innerHTML = `<b>No arterial territory here</b><p class="small mute" style="margin:6px 0 0">Outside the brain, or a ventricle.</p>`; return; }
    const ve = V(vid), side = mm[0] < 0 ? 'left' : 'right';
    under.innerHTML = `<div class="vname"><i class="dot" style="background:rgb(${ATLCOL[vid]})"></i><b>${side[0].toUpperCase() + side.slice(1)} ${esc(ATLNAME[vid] || ve.name)}</b></div><p class="small" style="margin:6px 0 8px">${esc(ve.deficit)}</p><button class="chip" id="uv">What a stroke here does</button>`;
    under.querySelector('#uv').onclick = () => { const box = document.createElement('div'); info.prepend(box); NB.push(() => box.remove()); mapSel = {v: vid, side: side === 'left' ? 'L' : 'R'}; vesselInfo(box, mapSel); box.className = 'card'; box.style.marginBottom = '14px'; box.querySelector('#simB')?.click(); };
  };
  info.querySelector('#find').onclick = e => { const b = e.target.closest('[data-s]'); if (b) go(b.dataset.s); };
  cv.querySelector('#planes').onclick = e => {
    if (!nv) return;
    if (e.target.id === 'ovl') { const on = e.target.classList.toggle('on'); e.target.textContent = on ? 'Territories on' : 'Territories off'; nv.volumes[1].opacity = on ? .5 : 0; nv.updateGLVolume(); return; }
    const b = e.target.closest('[data-k]'); if (!b) return; cv.querySelectorAll('#planes [data-k]').forEach(c => c.classList.toggle('on', c === b)); nv.setSliceType(+b.dataset.k);
  };
  loadScript('lib/niivue.umd.js').then(async () => {
    nv = new niivue.Niivue({backColor: [0.04, 0.04, 0.045, 1], crosshairColor: [0.95, 0.95, 0.95, 0.9], crosshairWidth: 0.4, crosshairGap: 12, show3Dcrosshair: true, isResizeCanvas: true, isRadiologicalConvention: true});
    await nv.attachTo('gl');
    const bg = await fetchB64('data/mni152.b64.txt', g => lab.textContent = `Loading template brain… ${(g / 1048576).toFixed(1)} MB`);
    await nv.loadFromArrayBuffer(bg, 'mni152.nii.gz');
    lab.textContent = 'Loading territory atlas…';
    const at = await fetchB64('data/arterial1.b64.txt');
    await nv.loadFromArrayBuffer(at, 'arterial.nii.gz');
    const lut = {R: [0], G: [0], B: [0], A: [0], I: [0], labels: ['']};
    for (let i = 1; i <= 32; i++) { const c = ATLCOL[ATL[i]] || [0, 0, 0]; lut.R.push(c[0]); lut.G.push(c[1]); lut.B.push(c[2]); lut.A.push(ATL[i] ? 255 : 0); lut.I.push(i); lut.labels.push(ATL[i] || ''); }
    nv.volumes[1].setColormapLabel(lut); nv.volumes[1].opacity = .5; nv.updateGLVolume();
    nv.setSliceType(0);
    nv.onLocationChange = () => report();
    lab.textContent = 'Template brain with territories';
    const want = pending.mri, wantV = pending.mriV; pending = {};
    if (want) go(want); else if (wantV && VCENTER[wantV]) moveTo(VCENTER[wantV], V(wantV).name); else moveTo([-44, -20, 8], 'Template brain with territories');
  }).catch(err => { lab.textContent = 'MRI viewer could not start on this device'; console.log(err); });
}

/* ---------- brainstem ---------- */
let bsLevel = 'medulla', bsMode = 'parts', bsSel = null;
function brainstem(v) {
  if (pending.level) { bsLevel = pending.level; bsMode = 'supply'; bsSel = {z: pending.zone}; pending = {}; }
  v.innerHTML = `
  <div class="vh"><div><h2>Brainstem</h2><p class="mute" style="margin:0">Real cross-sections. Tap a ring on a labelled structure, or switch to <b>Blood supply</b> and tap a zone to make a stroke.</p></div>
  <div class="seg"><div class="seg" id="lvls">${[['midbrain','Midbrain'],['pons','Pons'],['medulla','Medulla']].map(([k, n]) => `<button class="chip ${bsLevel === k ? 'on' : ''}" data-k="${k}">${n}</button>`).join('')}</div>
  <div class="seg" id="modes">${[['parts','Structures'],['supply','Blood supply']].map(([k, n]) => `<button class="chip ${bsMode === k ? 'on' : ''}" data-k="${k}">${n}</button>`).join('')}</div></div></div>
  <div class="stage"><div class="canvas" id="bcv"></div><aside class="panel"><div class="card info" id="binfo"></div></aside></div>`;
  v.querySelector('#lvls').onclick = e => { const b = e.target.closest('button'); if (!b || b.dataset.k === bsLevel) return; step(); bsLevel = b.dataset.k; bsSel = null; render(); };
  v.querySelector('#modes').onclick = e => { const b = e.target.closest('button'); if (!b || b.dataset.k === bsMode) return; step(); bsMode = b.dataset.k; bsSel = null; render(); };
  const cv = v.querySelector('#bcv'), info = v.querySelector('#binfo');
  cv.innerHTML = bsPlate(bsLevel, bsMode) + (bsMode === 'supply' ? `<div class="legend"><span><i class="dot" style="background:var(--zm)"></i>Medial zone (paramedian branches)</span><span><i class="dot" style="background:var(--zl)"></i>Lateral zone (circumferential branches)</span></div>` : `<div class="legend"><span><i class="dot" style="background:#fff;border:2px solid var(--pink)"></i>Labelled on the plate</span><span><i class="dot" style="background:rgba(255,255,255,.6);border:2px dashed var(--pink)"></i>Approximate position, not labelled</span></div>`) + `<p class="hint">Back of the brainstem at the top, front at the bottom. Zones are drawn on one half; the other half mirrors it.</p>`;
  const svg = cv.querySelector('svg');
  const paint = () => {
    svg.querySelectorAll('.part').forEach(p => p.classList.toggle('sel', !!bsSel && bsSel.p === p.dataset.p));
    svg.querySelectorAll('.zone').forEach(z => z.setAttribute('fill-opacity', bsMode !== 'supply' ? 0 : (!bsSel ? .28 : (z.dataset.z === bsSel.z ? .5 : .08))));
  };
  svg.addEventListener('click', e => {
    const p = e.target.closest('.part'), z = e.target.closest('.zone');
    if (p) { step(); bsSel = {p: p.dataset.p, ap: p.dataset.ap === '1'}; paint(); partInfo(info); }
    else if (z) { step(); bsSel = {z: z.dataset.z}; paint(); zoneInfo(info); }
  });
  paint();
  if (bsSel?.p) partInfo(info); else if (bsSel?.z) zoneInfo(info);
  else info.innerHTML = bsMode === 'parts' ? `<h3>${bsLevel[0].toUpperCase() + bsLevel.slice(1)}</h3><p class="mute">Each ring sits on a structure the plate labels. Tap one to see its job and what damage there causes.</p><div class="hint">Rule of 4: medial syndromes hit the motor pathway, medial lemniscus, MLF and motor nuclei; lateral syndromes hit the spinocerebellar, spinothalamic, sensory V and sympathetic fibres.</div>` : `<h3>Make a stroke</h3><p class="mute">Tap the pink (medial) or blue (lateral) zone. Each is fed by a different group of branches.</p>`;
}
function partInfo(info) {
  const p = D.bsParts[bsLevel].find(x => x.id === bsSel.p);
  info.innerHTML = `<h3>${esc(p.name)}</h3>${lvTag(p.lv)}<dl class="kv" style="margin-top:14px"><dt>Job</dt><dd>${esc(p.job)}</dd><dt>Damage here</dt><dd>${esc(p.lesion)}</dd><dt>Zone</dt><dd>${p.zone === 'none' ? 'Midline' : p.zone === 'medial' ? 'Medial (paramedian supply)' : 'Lateral (circumferential supply)'}</dd></dl>${bsSel.ap ? `<p class="hint">This plate does not label this tract; the dot marks its usual position.</p>` : ''}`;
}
function zoneInfo(info) {
  const z = D.bsZones[bsLevel][bsSel.z], sy = z.syn && SY(z.syn);
  const hit = D.bsParts[bsLevel].filter(p => p.zone === bsSel.z && ok(p));
  info.innerHTML = `<h3>${bsSel.z === 'medial' ? 'Medial' : 'Lateral'} ${bsLevel}</h3><p class="mute small">${esc(z.name)}</p>
  <p style="margin-top:10px"><b>Structures hit:</b> ${hit.map(p => esc(p.name)).join(', ')}.</p>
  ${sy ? `<div class="verdict"><b>${esc(sy.name)}</b> ${lvTag(sy.lv)}<ul style="margin:8px 0 0;padding-left:18px">${sy.findings.map(([k, t]) => `<li>${k === 'i' ? '<b>Same side:</b> ' : k === 'c' ? '<b>Opposite side:</b> ' : ''}${esc(t)}</li>`).join('')}</ul></div><button class="chip" style="margin-top:12px" id="openSyn">Open syndrome card</button>` : `<p class="mute">No classic named syndrome for this zone at this depth.</p>`}`;
  const b = info.querySelector('#openSyn'); if (b) b.onclick = () => synSheet(sy.id);
}

/* ---------- syndromes ---------- */
let synTab = 'cards', synGrp = 'all', synQ = '';
const GRP = [['all','All'],['ant','Anterior circulation'],['lac','Lacunar'],['bs','Brainstem and cerebellum'],['post','Posterior cortex']];
function syndromes(v) {
  v.innerHTML = `
  <div class="vh"><div><h2>Syndromes</h2><p class="mute" style="margin:0">Every syndrome splits into same-side and opposite-side signs. Open a card to study it.</p></div>
  <div class="seg" id="st">${[['cards','Syndrome cards'],['signs','Sign → lesion']].map(([k, n]) => `<button class="chip ${synTab === k ? 'on' : ''}" data-k="${k}">${n}</button>`).join('')}</div></div>
  <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:16px"><input class="search" id="q" type="search" placeholder="Search" value="${esc(synQ)}" aria-label="Search">${synTab === 'cards' ? `<div class="seg" id="sg">${GRP.map(([k, n]) => `<button class="chip ${synGrp === k ? 'on' : ''}" data-k="${k}">${n}</button>`).join('')}</div>` : ''}</div>
  <div id="list"></div>`;
  v.querySelector('#st').onclick = e => { const b = e.target.closest('button'); if (!b || b.dataset.k === synTab) return; step(); synTab = b.dataset.k; render(); };
  const sg = v.querySelector('#sg'); if (sg) sg.onclick = e => { const b = e.target.closest('button'); if (!b) return; synGrp = b.dataset.k; sg.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b)); draw(); };
  const q = v.querySelector('#q'); q.oninput = () => { synQ = q.value; draw(); };
  const list = v.querySelector('#list');
  const draw = () => {
    const ql = synQ.toLowerCase();
    if (synTab === 'cards') {
      const items = D.syndromes.filter(s => ok(s) && (synGrp === 'all' || s.grp === synGrp) && (!ql || (s.name + ' ' + s.findings.map(f => f[1]).join(' ')).toLowerCase().includes(ql)));
      list.innerHTML = `<div class="grid stagger">${items.map(s => `<button class="card syn" data-id="${s.id}"><div class="row"><span class="dot" style="background:${vcol(s.vessel)}"></span>${S.studied[s.id] ? '<span class="tick">✓</span>' : lvTag(s.lv)}</div><h3 style="margin:0">${esc(s.name)}</h3><span class="mute small">${esc(V(s.vessel).short)} · ${esc(s.tell)}</span></button>`).join('') || '<p class="mute">Nothing matches.</p>'}</div>`;
      list.querySelectorAll('.syn').forEach(b => b.onclick = () => synSheet(b.dataset.id));
    } else {
      const items = D.signs.filter(s => ok(s) && (!ql || (s.s + s.to).toLowerCase().includes(ql)));
      list.innerHTML = `<div class="stagger">${items.map((s, i) => `<div class="sign" data-i="${D.signs.indexOf(s)}"><div><b>${esc(s.s)}</b></div><div>${esc(s.to)}</div><div class="mute small">${esc(s.side)}</div></div>`).join('')}</div>`;
      const signSheet = s => { const syn = s.syn.map(SY).filter(x => x && ok(x)); openSheet(`<h2>${esc(s.s)}</h2><p>Points to <b>${esc(s.to)}</b>. Side of lesion: ${esc(s.side)}.</p><h3 style="margin-top:16px">Seen in</h3><div style="display:flex;flex-wrap:wrap;gap:8px">${syn.map(x => `<button class="chip" data-syn="${x.id}">${esc(x.name)}</button>`).join('')}</div>`, () => signSheet(s)); sheetBody.querySelectorAll('[data-syn]').forEach(b => b.onclick = () => synSheet(b.dataset.syn)); };
      list.querySelectorAll('.sign').forEach(r => r.onclick = () => signSheet(D.signs[r.dataset.i]));
    }
  };
  draw();
}
function synSheet(id) {
  const s = SY(id); if (!s) return;
  if (!S.studied[id]) { S.studied[id] = 1; save(); }
  const col = k => s.findings.filter(f => f[0] === k).map(f => `<li>${esc(f[1])}</li>`).join('');
  const rel = D.cases.filter(c => c.syn === id && ok(c));
  openSheet(`<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span class="dot" style="background:${vcol(s.vessel)}"></span>${lvTag(s.lv)}${S.depth > 1 ? `<span class="lv">${esc(s.ocsp)}</span>` : ''}</div>
  <h2 style="margin-top:10px">${esc(s.name)}</h2><p class="mute">Artery: <b style="color:var(--ink)">${esc(V(s.vessel).name)}</b></p>
  <div class="sides">${col('i') ? `<div class="side i"><h4>Same side as the lesion</h4><ul>${col('i')}</ul></div>` : ''}${col('c') ? `<div class="side c"><h4>Opposite side</h4><ul>${col('c')}</ul></div>` : ''}${col('n') ? `<div class="side"><h4>Not one-sided</h4><ul>${col('n')}</ul></div>` : ''}</div>
  <p><b>Telling feature:</b> ${esc(s.tell)}</p>${s.pearl && S.depth > 1 ? `<p class="mute"><b style="color:var(--pink2)">Pearl.</b> ${esc(s.pearl)}</p>` : ''}
  <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:16px">${s.level ? `<button class="btn" id="goBs">See it in the brainstem</button>` : `<button class="btn" id="goMap">See it on the brain map</button>`}${rel.map(c => `<button class="chip" data-c="${c.id}">Case: ${esc(c.title)}</button>`).join('')}</div>`, () => synSheet(id));
  const gb = sheetBody.querySelector('#goBs'), gm = sheetBody.querySelector('#goMap');
  if (gb) gb.onclick = () => { pending = {level: s.level, zone: s.zone}; location.hash === '#brainstem' ? (closeSheet(), render()) : (location.hash = 'brainstem'); };
  if (gm) gm.onclick = () => { pending = {v: s.vessel}; location.hash === '#map' ? (closeSheet(), render()) : (location.hash = 'map'); };
  sheetBody.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { closeSheet(); startCase(b.dataset.c); });
}

/* ---------- cases ---------- */
function startCase(id) { if (location.hash === '#cases') step(); P = {id, rev: [], stage: 'gather', step: 0, res: []}; if (location.hash !== '#cases') location.hash = 'cases'; else render(); }
function cases(v) {
  if (P) return player(v);
  const all = D.cases, vis = all.filter(ok), hidden = all.length - vis.length;
  v.innerHTML = `<div class="vh"><div><h2>Cases</h2><p class="mute" style="margin:0">Take the history, examine, then make your call one step at a time.</p></div></div>
  <div class="grid stagger">${vis.map((c, i) => { const r = S.cases[c.id]; return `<button class="card case" data-id="${c.id}"><div style="display:flex;justify-content:space-between;align-items:center"><span class="num">Case ${all.indexOf(c) + 1}</span>${r ? `<span class="tick">✓</span>` : lvTag(c.lv)}</div><h3 style="margin:0">${esc(c.title)}</h3><span class="mute small">${esc(c.who)}</span>${r ? `<span class="small" style="color:var(--ok)">${r.right} of ${r.total} calls right</span>` : ''}</button>`; }).join('')}</div>
  ${hidden ? `<p class="mute small" style="margin-top:16px">${hidden} more case${hidden > 1 ? 's' : ''} at higher depth.</p>` : ''}`;
  v.querySelectorAll('.case').forEach(b => b.onclick = () => startCase(b.dataset.id));
}
const LEVELS = [['cortex','Cortex'],['deep','Deep (subcortical)'],['brainstem','Brainstem'],['cerebellum','Cerebellum']];
const LEVELWHY = {cortex:'Cortical signs (aphasia, neglect, gaze deviation, field loss) place it in the cortex.', deep:'No cortical signs, with face, arm and leg equally affected or pure sensory loss: a deep lacune.', brainstem:'Crossed signs, cranial nerve on one side and body on the other, place it in the brainstem.', cerebellum:'Ataxia with central HINTS and no crossed signs points to the cerebellum.'};
function steps(c) {
  const st = [{k:'kind', q:'Is this a stroke?', o:[['stroke','Stroke'],['mimic','Stroke mimic']], a:c.ans.kind, why: c.ans.kind === 'mimic' ? 'The story has a clear alternative explanation.' : 'Sudden, maximal at onset, loss of function in a vascular pattern.'}];
  if (c.ans.kind === 'mimic') {
    const opts = shuffle([c.ans.mimic, ...pick(D.mimics.map(m => m.m).filter(m => m !== c.ans.mimic), 3)]);
    st.push({k:'mimic', q:'Which mimic?', o:opts.map(m => [m, m]), a:c.ans.mimic, why:(D.mimics.find(m => m.m === c.ans.mimic) || {}).clue || ''});
    return st;
  }
  st.push({k:'level', q:'What level?', o:LEVELS, a:c.ans.level, why:LEVELWHY[c.ans.level]});
  st.push({k:'side', q:'Which side is the lesion on?', o:[['L','Left'],['R','Right'],['B','Both sides']], a:c.ans.side, why:'Limb weakness and field loss are opposite the lesion; cranial nerve signs and Horner syndrome are on the same side.'});
  const correct = V(c.ans.vessel), pool = D.vessels.filter(x => x.id !== correct.id && x.lv <= Math.max(S.depth, correct.lv));
  const near = pool.filter(x => x.circ === correct.circ), far = pool.filter(x => x.circ !== correct.circ);
  const dis = [...pick(near, 3), ...pick(far, 1)].slice(0, 4);
  st.push({k:'vessel', q:'Which artery?', o:shuffle([correct, ...dis]).map(x => [x.id, x.name]), a:correct.id, why:`${correct.name}: ${correct.deficit}.`});
  if (S.depth > 1) {
    st.push({k:'toast', q:'Most likely mechanism (TOAST)?', o:D.toast.map(t => [t.id, t.name]), a:c.ans.toast, why:''});
    st.push({k:'ocsp', q:'Oxfordshire class?', o:[['TACI','TACI, total anterior'],['PACI','PACI, partial anterior'],['LACI','LACI, lacunar'],['POCI','POCI, posterior']], a:c.ans.ocsp, why:''});
  }
  return st;
}
function player(v) {
  const c = byId(D.cases, P.id); if (!c) { P = null; return cases(v); }
  P.st = P.st || steps(c);
  const hx = c.hx.map((h, i) => ['h' + i, ...h]), ex = c.ex.map((e, i) => ['e' + i, ...e]);
  const all = [...hx, ...ex], keyN = all.filter(x => x[3]).length;
  const found = P.rev.filter(k => all.find(x => x[0] === k)?.[3]).length;
  v.innerHTML = `<div class="vh"><div><button class="chip" id="back">← All cases</button></div><div class="mute small">${P.rev.length} of ${all.length} clues checked</div></div>
  <div class="player">
    <div>
      <div class="card file"><span class="lv">${LVN[c.lv]}</span><h2 style="margin-top:10px">${esc(c.title)}</h2><p class="mute" style="margin-bottom:6px">${esc(c.who)}</p><p style="font-size:17px">${esc(c.stem)}</p><span class="vitals">${esc(c.vitals)}</span></div>
      ${P.stage === 'gather' ? `<h3 style="margin-top:20px">Ask</h3><div class="deck" id="dh">${hx.map(([k, l]) => `<button class="chip ${P.rev.includes(k) ? 'used' : ''}" data-k="${k}">${esc(l)}</button>`).join('')}</div>
      <h3>Examine</h3><div class="deck" id="de">${ex.map(([k, l]) => `<button class="chip ${P.rev.includes(k) ? 'used' : ''}" data-k="${k}">${esc(l)}</button>`).join('')}</div>
      <button class="btn" id="callB" style="width:100%">Make the call</button>` : ''}
    </div>
    <div>
      <div id="call"></div>
      <h3 style="margin-top:${P.stage === 'gather' ? 0 : 20}px">Clue log</h3>
      <div class="log" id="log">${P.rev.length ? P.rev.map(k => clueHtml(all.find(x => x[0] === k), P.stage === 'done')).join('') : `<p class="mute">Tap a question or an exam step to reveal what you find.</p>`}</div>
    </div>
  </div>`;
  v.querySelector('#back').onclick = () => { step(); P = null; render(); };
  const reveal = e => { const b = e.target.closest('[data-k]'); if (!b || P.rev.includes(b.dataset.k)) return; P.rev.push(b.dataset.k); b.classList.add('used'); const log = v.querySelector('#log'); if (P.rev.length === 1) log.innerHTML = ''; log.insertAdjacentHTML('beforeend', clueHtml(all.find(x => x[0] === b.dataset.k), false)); v.querySelector('.vh .mute').textContent = `${P.rev.length} of ${all.length} clues checked`; };
  if (P.stage === 'gather') {
    v.querySelector('#dh').onclick = reveal; v.querySelector('#de').onclick = reveal;
    v.querySelector('#callB').onclick = () => { if (P.rev.length < 2) toast('Gather a few clues first'); step(); P.stage = 'call'; render(); };
  } else callUi(v.querySelector('#call'), c, keyN, found);
}
const clueHtml = (x, showKey) => `<div class="clue ${showKey && x[3] ? 'key' : ''}"><small>${x[0][0] === 'h' ? 'History' : 'Exam'} · ${esc(x[1])}${showKey && x[3] ? ' · key clue' : ''}</small>${esc(x[2])}</div>`;
function callUi(box, c, keyN, found) {
  const st = P.st;
  if (P.stage === 'done') {
    const right = P.res.filter(Boolean).length;
    const sy = c.syn && SY(c.syn);
    box.innerHTML = `<div class="verdict"><h2>${right === st.length ? 'Spot on.' : right >= st.length - 1 ? 'Nearly there.' : 'Worth another look.'}</h2><p><b>${right} of ${st.length}</b> calls right · <b>${found} of ${keyN}</b> key clues found</p><p>${esc(c.why)}</p>
    <div style="display:flex;flex-wrap:wrap;gap:8px">${sy ? `<button class="btn" id="vs">Open ${esc(sy.name)}</button>` : ''}<button class="btn ghost" id="nx">Next case</button><button class="chip" id="again">Try again</button></div></div>`;
    const vs = box.querySelector('#vs'); if (vs) vs.onclick = () => synSheet(sy.id);
    box.querySelector('#again').onclick = () => startCase(c.id);
    box.querySelector('#nx').onclick = () => { const vis = D.cases.filter(ok); const i = vis.findIndex(x => x.id === c.id); const n = vis.slice(i + 1).find(x => !S.cases[x.id]) || vis[(i + 1) % vis.length]; startCase(n.id); };
    return;
  }
  const s = st[P.step];
  box.innerHTML = `<div class="card call"><div style="display:flex;justify-content:space-between" class="small mute"><span>Step ${P.step + 1} of ${st.length}</span><span>${P.res.filter(Boolean).length} right so far</span></div>
  <div class="progress"><i style="width:${100 * P.step / st.length}%"></i></div>
  <h3 style="margin-top:12px">${esc(s.q)}</h3><div class="opts">${s.o.map(([k, n], i) => `<button class="opt" data-k="${esc(k)}"><span class="mute small">${i + 1}</span> ${esc(n)}</button>`).join('')}</div><div id="fb"></div></div>`;
  const answer = (b, again) => {
    if (box.querySelector('.opt[disabled]')) return;
    const good = b.dataset.k === s.a; P.res[P.step] = good; P.pk = P.pk || []; P.pk[P.step] = b.dataset.k;
    box.querySelectorAll('.opt').forEach(o => { o.disabled = true; if (o.dataset.k === s.a) o.classList.add('right'); });
    if (!good) b.classList.add('wrong');
    const name = (s.o.find(o => o[0] === s.a) || [])[1];
    if (!good && !again && window.NSR) NSR.add({m: 'Stroke', q: `${c.title}: ${c.stem} — ${s.q}`, a: name, why: s.why});
    box.querySelector('#fb').innerHTML = `<div class="why">${good ? '<b style="color:var(--ok)">Right.</b> ' : `<b style="color:var(--bad)">Not quite.</b> It's <b>${esc(name)}</b>. `}${esc(s.why)}</div><button class="btn" id="go" style="margin-top:12px">${P.step + 1 < st.length ? 'Next step' : 'See the verdict'}</button>`;
    const go = box.querySelector('#go'); go.focus({preventScroll: true});
    go.onclick = () => {
      step(); P.step++;
      if (P.step >= st.length) { P.stage = 'done'; S.cases[c.id] = {right: P.res.filter(Boolean).length, total: st.length}; save(); render(); return; }
      box.firstElementChild.style.animation = 'none'; callUi(box, c, keyN, found); box.firstElementChild.style.animation = 'card .4s cubic-bezier(.2,1.1,.3,1) both';
    };
  };
  box.querySelector('.opts').onclick = e => { const b = e.target.closest('.opt'); if (b) answer(b); };
  if (P.pk && P.pk[P.step] !== undefined) { const b = [...box.querySelectorAll('.opt')].find(x => x.dataset.k === P.pk[P.step]); if (b) answer(b, true); }
  box.onkeydown = null;
  window.onkeydown = e => { if (location.hash !== '#cases' || !P || P.stage !== 'call') return; const n = +e.key; const opts = box.querySelectorAll('.opt'); if (n >= 1 && n <= opts.length) answer(opts[n - 1]); };
}

/* ---------- exam lab ---------- */
let exTab = 'exam', nih = {}, hints = {hi: null, ny: null, sk: null};
function exam(v) {
  const tabs = [['exam','Bedside exam'],['hx','History'],['hints','HINTS'],['nihss','NIHSS'],['mimics','Mimics'],['scales','Scales']].filter(t => S.depth > 1 || t[0] === exTab || !['hints'].includes(t[0]));
  if (!tabs.find(t => t[0] === exTab)) exTab = 'exam';
  v.innerHTML = `<div class="vh"><div><h2>Exam lab</h2><p class="mute" style="margin:0">What to ask, what to examine, and what each finding means.</p></div>
  <div class="seg" id="et">${tabs.map(([k, n]) => `<button class="chip ${exTab === k ? 'on' : ''}" data-k="${k}">${n}</button>`).join('')}</div></div><div id="eb"></div>`;
  v.querySelector('#et').onclick = e => { const b = e.target.closest('button'); if (!b || b.dataset.k === exTab) return; step(); exTab = b.dataset.k; render(); };
  const eb = v.querySelector('#eb');
  if (exTab === 'exam') eb.innerHTML = `<div class="grid stagger">${D.exam.filter(ok).map(x => `<div class="card ex"><div style="display:flex;justify-content:space-between;gap:8px"><h3 style="margin:0">${esc(x.m)}</h3>${lvTag(x.lv)}</div><p class="mute small" style="margin:0">${esc(x.how)}</p><p style="margin:0">${esc(x.mean)}</p>${x.video ? `<a class="small" href="${x.video}" target="_blank" rel="noopener">Watch a normal exam (University of Utah) ↗</a>` : ''}</div>`).join('')}</div>`;
  if (exTab === 'hx') eb.innerHTML = `<div class="grid stagger">${D.history.filter(ok).map(x => `<div class="card ex"><div style="display:flex;justify-content:space-between;gap:8px"><h3 style="margin:0">${esc(x.q)}</h3>${lvTag(x.lv)}</div><p style="margin:0" class="mute">${esc(x.why)}</p></div>`).join('')}</div>`;
  if (exTab === 'mimics') eb.innerHTML = `<p class="mute">Stroke mimics make up as much as a quarter of admissions for suspected stroke, so question 1 is never skipped.</p><div class="grid stagger">${D.mimics.filter(ok).map(x => `<div class="card ex"><h3 style="margin:0">${esc(x.m)}</h3><p style="margin:0" class="mute">${esc(x.clue)}</p></div>`).join('')}</div>`;
  if (exTab === 'scales') eb.innerHTML = `<div class="grid stagger">
    <div class="card"><h3>BE-FAST</h3><p class="mute">Balance, Eyes, Face, Arm, Speech, Time. Adding balance and eye symptoms to FAST cut missed ischaemic strokes from 14% to 4.4% in one stroke centre's records.</p></div>
    <div class="card"><h3>Oxfordshire (OCSP)</h3><table><tr><th>Class</th><th>Criteria</th></tr><tr><td>TACI</td><td>Higher cortical dysfunction, homonymous hemianopia and motor or sensory deficit in two of face, arm, leg</td></tr><tr><td>PACI</td><td>Two of the three, or cortical dysfunction alone</td></tr><tr><td>LACI</td><td>Classic lacunar syndrome, no cortical signs</td></tr><tr><td>POCI</td><td>Brainstem or cerebellar signs, isolated hemianopia</td></tr></table></div>
    <div class="card"><h3>TOAST mechanism</h3><ol style="padding-left:20px;margin:0">${D.toast.map(t => `<li>${esc(t.name)}</li>`).join('')}</ol></div></div>`;
  if (exTab === 'hints') {
    const row = (k, label, opts) => `<div class="hrow"><b>${label}</b><div class="seg">${opts.map(([val, n]) => `<button class="chip ${hints[k] === val ? 'on' : ''}" data-k="${k}" data-val="${val}">${n}</button>`).join('')}</div></div>`;
    const done = hints.hi && hints.ny && hints.sk, central = done && (hints.hi === 'normal' || hints.ny === 'changing' || hints.sk === 'present');
    eb.innerHTML = `<div class="stage"><div class="hints">${row('hi', 'Head impulse', [['abnormal','Corrective saccade'],['normal','Normal']])}${row('ny', 'Nystagmus', [['uni','One direction'],['changing','Changes with gaze']])}${row('sk', 'Test of skew', [['absent','No skew'],['present','Vertical skew']])}
    <div class="result" style="background:${!done ? 'rgba(255,255,255,.06)' : central ? 'rgba(255,107,107,.2)' : 'rgba(62,224,168,.18)'}">${!done ? 'Set all three findings' : central ? 'Central pattern: treat as stroke' : 'Peripheral pattern: vestibular neuritis likely'}</div></div>
    <div class="card"><h3>How to read HINTS</h3><p class="mute">Use only for acute, continuous vertigo with nystagmus. Any one of a normal head impulse, direction-changing nystagmus or skew deviation is a central sign.</p><p class="mute">In 101 high-risk patients, that rule was 100% sensitive and 96% specific for stroke, and early diffusion MRI missed 12% of strokes in the first 48 hours (Kattah 2009).</p></div></div>`;
    eb.onclick = e => {
      const b = e.target.closest('[data-k]'); if (!b) return; step();
      hints[b.dataset.k] = b.dataset.val;
      eb.querySelectorAll(`[data-k="${b.dataset.k}"]`).forEach(c => c.classList.toggle('on', c === b));
      const done = hints.hi && hints.ny && hints.sk, central = done && (hints.hi === 'normal' || hints.ny === 'changing' || hints.sk === 'present');
      const r = eb.querySelector('.result');
      r.style.background = !done ? 'rgba(255,255,255,.06)' : central ? 'rgba(255,107,107,.2)' : 'rgba(62,224,168,.18)';
      r.textContent = !done ? 'Set all three findings' : central ? 'Central pattern: treat as stroke' : 'Peripheral pattern: vestibular neuritis likely';
      if (done) { r.style.animation = 'none'; void r.offsetWidth; r.style.animation = 'pop .5s'; }
    };
  }
  if (exTab === 'nihss') {
    const tot = Object.values(nih).reduce((a, b) => a + b, 0);
    const band = tot === 0 ? 'No stroke symptoms' : tot <= 4 ? 'Minor stroke' : tot <= 15 ? 'Moderate stroke' : tot <= 20 ? 'Moderate to severe' : 'Severe stroke';
    eb.innerHTML = `<div class="score"><div><div class="small">NIH Stroke Scale</div><b id="tot">${tot}</b><span class="small"> / 42</span></div><div style="text-align:right"><div style="font-weight:700">${band}</div><button class="chip" id="rs" style="margin-top:6px">Reset</button></div></div>
    <div class="nih">${D.nihss.map(it => `<div class="nrow"><b>${esc(it.id)}. ${esc(it.t)}</b><div class="o">${it.o.map((o, i) => `<button class="chip ${nih[it.id] === i ? 'on' : ''}" data-id="${it.id}" data-i="${i}">${i} · ${esc(o)}</button>`).join('')}</div></div>`).join('')}</div>
    <p class="hint">Items and wording follow the NINDS form (public domain). Severity bands are the commonly used ones. Note: the scale weighs language and limb items, so a posterior circulation stroke can score low.</p>`;
    const upd = () => {
      const t = Object.values(nih).reduce((a, b) => a + b, 0);
      const bd = t === 0 ? 'No stroke symptoms' : t <= 4 ? 'Minor stroke' : t <= 15 ? 'Moderate stroke' : t <= 20 ? 'Moderate to severe' : 'Severe stroke';
      const el = eb.querySelector('#tot'); el.textContent = t; el.style.animation = 'none'; void el.offsetWidth; el.style.animation = 'pop .4s';
      eb.querySelector('.score div[style] div').textContent = bd;
    };
    eb.onclick = e => {
      const b = e.target.closest('[data-id]');
      if (b || e.target.id === 'rs') step();
      if (b) { nih[b.dataset.id] = +b.dataset.i; eb.querySelectorAll(`[data-id="${b.dataset.id}"]`).forEach(c => c.classList.toggle('on', c === b)); upd(); }
      if (e.target.id === 'rs') { nih = {}; eb.querySelectorAll('[data-id].on').forEach(c => c.classList.remove('on')); upd(); }
    };
  }
}

/* ---------- drills ---------- */
let drMode = 'mixed';
const DMODES = [['mixed','Mixed'],['sign','Sign → lesion'],['vessel','Syndrome → artery'],['deficit','Lesion → deficit'],['supply','Area → artery'],['name','Findings → syndrome']];
function makeQ(mode) {
  const m = mode === 'mixed' ? pick(['sign','vessel','deficit','supply','name'], 1)[0] : mode;
  const opt4 = (right, pool) => shuffle([right, ...pick([...new Set(pool.filter(x => x && x !== right))], 3)]);
  if (m === 'sign') { const s = pick(D.signs.filter(ok), 1)[0]; return {tag:'Sign → lesion', q:s.s, sub:'Where is the lesion?', a:s.to, o:opt4(s.to, D.signs.map(x => x.to)), why:`Side: ${s.side}.`}; }
  if (m === 'vessel') { const s = pick(D.syndromes.filter(ok), 1)[0]; const a = V(s.vessel).name; return {tag:'Syndrome → artery', q:s.name, sub:'Which artery is blocked?', a, o:opt4(a, D.vessels.filter(x => x.lv <= S.depth + 1).map(x => x.name)), why:s.tell}; }
  if (m === 'deficit') { const s = pick(D.structures.filter(ok), 1)[0]; return {tag:'Lesion → deficit', q:s.name, sub:'A stroke hits it. What do you expect?', a:s.lesion, o:opt4(s.lesion, D.structures.map(x => x.lesion)), why:s.job}; }
  if (m === 'supply') { const s = pick(D.structures.filter(x => ok(x) && x.g !== 'tract'), 1)[0]; const a = V(s.supply[0]).name; return {tag:'Area → artery', q:s.name, sub:'Which artery feeds it?', a, o:opt4(a, D.vessels.filter(x => !s.supply.includes(x.id)).map(x => x.name)), why:`Fed by ${s.supply.map(x => V(x).short).join(', ')}.`}; }
  const s = pick(D.syndromes.filter(x => ok(x) && x.findings.length > 1), 1)[0];
  return {tag:'Findings → syndrome', q:s.findings.slice(0, 3).map(f => (f[0] === 'i' ? 'Same side: ' : f[0] === 'c' ? 'Opposite: ' : '') + f[1]).join(' · '), sub:'Name the syndrome', a:s.name, o:opt4(s.name, D.syndromes.filter(ok).map(x => x.name)), why:s.tell};
}
function drills(v) {
  if (!DR) {
    v.innerHTML = `<div class="drill"><div class="vh"><div><h2>Drills</h2><p class="mute" style="margin:0">Ten quick cards. Tap, or press 1 to 4.</p></div></div>
    <div class="seg" id="dm" style="margin-bottom:18px">${DMODES.map(([k, n]) => `<button class="chip ${drMode === k ? 'on' : ''}" data-k="${k}">${n}</button>`).join('')}</div>
    <div class="flash"><span class="lv">${LVN[S.depth]} depth</span><div class="q">Ready for a round?</div><p class="mute">Questions come from the same map as the syndromes and cases, filtered to your depth.</p><button class="btn" id="start">Start round</button></div>
    ${S.drills.rounds ? `<p class="mute small" style="margin-top:14px">${S.drills.rounds} round${S.drills.rounds > 1 ? 's' : ''} done · ${S.drills.right} of ${S.drills.total} right overall</p>` : ''}</div>`;
    v.querySelector('#dm').onclick = e => { const b = e.target.closest('button'); if (!b) return; drMode = b.dataset.k; v.querySelectorAll('#dm .chip').forEach(c => c.classList.toggle('on', c === b)); };
    v.querySelector('#start').onclick = () => { step(); const seen = new Set(), qs = []; let guard = 0; while (qs.length < 10 && guard++ < 200) { const q = makeQ(drMode); if (!seen.has(q.q)) { seen.add(q.q); qs.push(q); } } DR = {qs, i: 0, res: []}; render(); };
    return;
  }
  if (DR.i >= DR.qs.length) {
    const right = DR.res.filter(Boolean).length;
    const miss = DR.qs.filter((q, i) => !DR.res[i]);
    v.innerHTML = `<div class="drill"><div class="flash" style="text-align:center"><div class="q">${right} of ${DR.qs.length}</div><p class="mute">${right === 10 ? 'Clean round.' : right >= 7 ? 'Solid. Review the misses below.' : 'Good practice. The misses are below.'}</p><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="btn" id="again">Another round</button><button class="btn ghost" id="done">Change type</button></div></div>
    ${miss.length ? `<h3 style="margin-top:22px">To review</h3>${miss.map(q => `<div class="card" style="margin-bottom:10px"><span class="mute small">${esc(q.tag)}</span><p style="margin:4px 0"><b>${esc(q.q)}</b></p><p style="margin:0">${esc(q.a)}</p></div>`).join('')}` : ''}</div>`;
    v.querySelector('#again').onclick = () => { step(); const f = () => { DR = null; render(); $('#start')?.click(); }; window.NSBack ? NSBack.quiet(f) : f(); };
    v.querySelector('#done').onclick = () => { step(); DR = null; render(); };
    return;
  }
  const q = DR.qs[DR.i];
  v.innerHTML = `<div class="drill"><div class="vh"><button class="chip" id="quit">← Stop</button><span class="mute small">${DR.i + 1} / ${DR.qs.length}</span></div>
  <div class="progress"><i style="width:${100 * DR.i / DR.qs.length}%"></i></div>
  <div class="flash" style="margin-top:14px"><span class="lv">${esc(q.tag)}</span><div class="q">${esc(q.q)}</div><p class="mute" style="margin:0">${esc(q.sub)}</p>
  <div class="opts" style="grid-template-columns:1fr">${q.o.map((o, i) => `<button class="opt" data-i="${i}"><span class="mute small">${i + 1}</span> ${esc(o)}</button>`).join('')}</div><div id="fb"></div></div></div>`;
  v.querySelector('#quit').onclick = () => { step(); DR = null; render(); };
  const ans = (b, again) => {
    if (v.querySelector('.opt[disabled]')) return;
    const good = q.o[b.dataset.i] === q.a; DR.res[DR.i] = good; DR.pk = DR.pk || []; DR.pk[DR.i] = b.dataset.i; if (!again) { S.drills.total++; if (good) S.drills.right++; }
    v.querySelectorAll('.opt').forEach(o => { o.disabled = true; if (q.o[o.dataset.i] === q.a) o.classList.add('right'); }); if (!good) b.classList.add('wrong');
    if (!good && !again && window.NSR) NSR.add({m: 'Stroke', q: q.q + (q.sub ? ' ' + q.sub : ''), a: q.a, why: q.why});
    v.querySelector('#fb').innerHTML = `<div class="why">${good ? '<b style="color:var(--ok)">Right.</b> ' : '<b style="color:var(--bad)">Not quite.</b> '}${esc(q.why)}</div><button class="btn" id="nx" style="margin-top:12px;width:100%">${DR.i + 1 < DR.qs.length ? 'Next' : 'Finish'}</button>`;
    const nx = v.querySelector('#nx'); nx.focus({preventScroll: true});
    nx.onclick = () => { step(); DR.i++; if (DR.i >= DR.qs.length && !DR.end) { DR.end = 1; S.drills.rounds++; } save(); render(); };
  };
  v.querySelector('.opts').onclick = e => { const b = e.target.closest('.opt'); if (b) ans(b); };
  if (DR.pk && DR.pk[DR.i] !== undefined) ans(v.querySelector(`.opt[data-i="${DR.pk[DR.i]}"]`), true);
  window.onkeydown = e => { if (location.hash !== '#drills' || !DR) return; const n = +e.key, os = v.querySelectorAll('.opt'); if (n >= 1 && n <= os.length) ans(os[n - 1]); };
}

/* ---------- about ---------- */

/* ---------- real scans (SOOP, CC0) ---------- */
const TERR = [['mca', 'MCA'], ['aca', 'ACA'], ['pca', 'PCA'], ['lac', 'Deep perforator (lacune)'], ['pons', 'Brainstem perforator'], ['cereb', 'Cerebellar artery']];
let SCN = {i: 0, seq: 'dwi', guess: null, side: null, shown: false, nvs: null};
function scans(v) {
  const L = window.STSCANS, c = L[SCN.i];
  v.innerHTML = `<div class="vh" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;align-items:end;margin-bottom:14px"><div><h2>Real scans</h2><p class="mute" style="margin:0;max-width:720px">Diffusion MRI from real people admitted with acute stroke. Read the story, look at the scan, decide which artery and which side, then reveal the outline.</p></div>
  <div style="display:flex;flex-wrap:wrap;gap:8px" id="scs">${L.map((x, i) => `<button class="chip ${i === SCN.i ? 'on' : ''}" data-i="${i}">Patient ${i + 1}</button>`).join('')}</div></div>
  <div class="scangrid">
    <div class="card" style="padding:12px">
      <div id="nvwrap3" style="position:relative;aspect-ratio:1/1;max-height:70vh;border-radius:18px;overflow:hidden;background:#000"><canvas id="gl3" style="width:100%;height:100%;display:block;touch-action:none"></canvas><div class="mlab" id="mlab3" style="position:absolute;left:12px;top:12px;padding:6px 12px;border-radius:999px;background:rgba(11,11,13,.82);font-size:13px;font-weight:700">Loading…</div></div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px"><button class="chip ${SCN.seq === 'dwi' ? 'on' : ''}" data-q="dwi">DWI</button>${c.adc ? `<button class="chip ${SCN.seq === 'adc' ? 'on' : ''}" data-q="adc">ADC</button>` : ''}<button class="chip" id="scup">Slice up</button><button class="chip" id="scdn">Slice down</button></div>
      <p class="small mute" style="margin:10px 4px 0">Acute infarcts are bright on DWI and dark on ADC (restricted diffusion). Bright on DWI but not dark on ADC is "T2 shine-through", not a new stroke. Radiological view: the patient's left is on your right.${c.adc ? '' : ' The ADC map for this scan could not be used.'}</p>
    </div>
    <div style="display:flex;flex-direction:column;gap:12px">
      <div class="card"><span class="lv">${esc(c.sex === 'M' ? 'Man' : 'Woman')}, ${esc(c.age)}</span><h3 style="margin:8px 0 6px">NIHSS ${c.nihss ?? 'not recorded'}</h3><p class="small" style="margin:0">Cause recorded: ${esc(c.etiology.replace(/^\d+:\s*/, '').replace(/\s*\(e\.g\.[^)]*\)/, ''))}. Infarct volume about ${c.vol} mL.</p></div>
      <div class="card" id="scq"></div>
    </div>
  </div>`;
  v.querySelector('#scs').onclick = e => { const b = e.target.closest('[data-i]'); if (!b || +b.dataset.i === SCN.i) return; step(); SCN = {...SCN, i: +b.dataset.i, guess: null, side: null, shown: false, seq: 'dwi'}; render(); };
  v.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { SCN.seq = b.dataset.q; v.querySelectorAll('[data-q]').forEach(x => x.classList.toggle('on', x === b)); loadScanVol(c); });
  v.querySelector('#scup').onclick = () => stepSlice(1); v.querySelector('#scdn').onclick = () => stepSlice(-1);
  drawScanQ(c);
  loadScript('lib/niivue.umd.js').then(async () => {
    SCN.nvs = new niivue.Niivue({backColor: [0, 0, 0, 1], crosshairColor: [0.95, 0.95, 0.95, 0.6], crosshairWidth: 0.4, crosshairGap: 12, isResizeCanvas: true, isRadiologicalConvention: true});
    await SCN.nvs.attachTo('gl3'); SCN.nvs.setSliceType(0);
    await loadScanVol(c);
  }).catch(e => { $('#mlab3').textContent = 'The MRI viewer could not start on this device.'; console.log(e); });
}
const scanCache = {};
async function loadScanVol(c) {
  const nvs = SCN.nvs; if (!nvs) return; const lab = $('#mlab3');
  const get = async n => scanCache[n] || (scanCache[n] = await fetchB64(`data/${n}.b64.txt`, g => lab && (lab.textContent = `Loading… ${(g / 1048576).toFixed(1)} MB`)));
  try {
    const first = !nvs.volumes.length, pos = first ? null : nvs.frac2mm(nvs.scene.crosshairPos);
    const bg = await get(`st_${c.key}_${SCN.seq}`), ls = await get(`st_${c.key}_les`);
    while (nvs.volumes.length) nvs.removeVolume(nvs.volumes[0]);
    await nvs.loadFromArrayBuffer(bg.slice(0), 'bg.nii.gz'); await nvs.loadFromArrayBuffer(ls.slice(0), 'les.nii.gz');
    const v1 = nvs.volumes[1], im = v1.img; for (let i = 0; i < im.length; i++) if (im[i]) im[i] += 3; v1.global_max = 4; v1.cal_max = 4;
    v1.setColormapLabel({R: [0, 0, 0, 0, 255], G: [0, 0, 0, 0, 80], B: [0, 0, 0, 0, 80], A: [0, 0, 0, 0, 255], I: [0, 1, 2, 3, 4], labels: ['', '', '', '', 'Infarct']});
    v1.opacity = SCN.shown ? 0.55 : 0; nvs.volumes[0].cal_min = 0; nvs.volumes[0].cal_max = 255; nvs.updateGLVolume();
    if (first) { const f = nvs.mm2frac(c.mm); nvs.scene.crosshairPos = [0.5, 0.5, f[2]]; if (SCN.shown) nvs.scene.crosshairPos = f; } else nvs.scene.crosshairPos = nvs.mm2frac(pos);
    nvs.drawScene();
    if (lab) lab.textContent = SCN.seq === 'dwi' ? 'DWI (b1000)' : 'ADC map';
  } catch (e) { if (lab) lab.textContent = 'This scan could not load.'; console.log(e); }
}
function stepSlice(d) { const nvs = SCN.nvs; if (!nvs || !nvs.volumes.length) return; const mm = nvs.frac2mm(nvs.scene.crosshairPos); mm[2] += d * 6; nvs.scene.crosshairPos = nvs.mm2frac(mm); nvs.drawScene(); }
function drawScanQ(c) {
  const q = $('#scq'); if (!q) return;
  if (!SCN.shown) {
    q.innerHTML = `<h3 style="margin-bottom:8px">Which artery?</h3><div style="display:flex;flex-wrap:wrap;gap:8px" id="sct">${TERR.map(([k, n]) => `<button class="chip ${SCN.guess === k ? 'on' : ''}" data-t="${k}">${esc(n)}</button>`).join('')}</div>
    <h3 style="margin:14px 0 8px">Which side?</h3><div style="display:flex;flex-wrap:wrap;gap:8px" id="scsd">${['left', 'right', 'both'].map(k => `<button class="chip ${SCN.side === k ? 'on' : ''}" data-s="${k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}</div>
    <div style="display:flex;gap:8px;margin-top:14px"><button class="btn" id="scgo" ${SCN.guess && SCN.side ? '' : 'disabled style="opacity:.5"'}>Reveal</button><button class="chip" id="scskip">Just show me</button></div>`;
    q.querySelector('#sct').onclick = e => { const b = e.target.closest('[data-t]'); if (b) { const o = SCN.guess; NB.push(() => { SCN.guess = o; drawScanQ(c); }); SCN.guess = b.dataset.t; drawScanQ(c); } };
    q.querySelector('#scsd').onclick = e => { const b = e.target.closest('[data-s]'); if (b) { const o = SCN.side; NB.push(() => { SCN.side = o; drawScanQ(c); }); SCN.side = b.dataset.s; drawScanQ(c); } };
    q.querySelector('#scgo').onclick = () => reveal(c, true); q.querySelector('#scskip').onclick = () => reveal(c, false);
    return;
  }
  const tOk = SCN.guess === c.terr, sOk = SCN.side === c.side, tried = SCN.guess && SCN.side;
  q.innerHTML = `${tried ? `<p style="margin:0 0 8px"><b style="color:${tOk ? 'var(--ok)' : 'var(--bad)'}">${tOk ? 'Artery right' : 'Artery: ' + esc(TERR.find(t => t[0] === c.terr)[1])}</b> · <b style="color:${sOk ? 'var(--ok)' : 'var(--bad)'}">${sOk ? 'side right' : 'side: ' + c.side}</b></p>` : ''}<h3 style="margin-bottom:6px">${esc(c.t)}</h3>
  <p class="small" style="margin:0 0 8px"><b>Where:</b> ${esc(c.where)}</p><p class="small" style="margin:0 0 8px"><b>Expect:</b> ${esc(c.expect)}</p><p class="small" style="margin:0 0 10px"><b>Lesson:</b> ${esc(c.teach)}</p>
  <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="chip" id="scsyn">Open the syndrome</button>${SCN.i < window.STSCANS.length - 1 ? '<button class="btn" id="scnext">Next patient</button>' : ''}</div>
  <p class="small mute" style="margin:10px 0 0">The outline is the dataset's expert lesion mask; the artery reading is this site's.</p>`;
  q.querySelector('#scsyn').onclick = () => synSheet(c.syn);
  const nx = q.querySelector('#scnext'); if (nx) nx.onclick = () => { step(); SCN = {...SCN, i: SCN.i + 1, guess: null, side: null, shown: false, seq: 'dwi'}; render(); };
}
function reveal(c, tried) {
  if (!tried) { SCN.guess = null; SCN.side = null; }
  if (tried && !(SCN.guess === c.terr && SCN.side === c.side) && window.NSR) NSR.add({m: 'Stroke', q: `Real scan: ${c.sex === 'M' ? 'man' : 'woman'}, ${c.age}, NIHSS ${c.nihss ?? '?'}. Which artery and side?`, a: `${c.t} (${c.side})`, why: c.where});
  { const o = [SCN.guess, SCN.side]; NB.push(() => { SCN.shown = false; [SCN.guess, SCN.side] = o; if (SCN.nvs && SCN.nvs.volumes.length > 1) { SCN.nvs.volumes[1].opacity = 0; SCN.nvs.updateGLVolume(); } drawScanQ(c); }); }
  SCN.shown = true; S.scans = S.scans || {}; S.scans[c.key] = tried ? (SCN.guess === c.terr && SCN.side === c.side ? 2 : 1) : 1; save();
  const nvs = SCN.nvs; if (nvs && nvs.volumes.length > 1) { nvs.volumes[1].opacity = 0.55; nvs.scene.crosshairPos = nvs.mm2frac(c.mm); nvs.updateGLVolume(); nvs.drawScene(); }
  drawScanQ(c);
}

function about(v) {
  v.innerHTML = `<div style="max-width:820px"><h2>About and sources</h2>
  <p>This tool teaches stroke localization in layers: <b>Core</b> for the essentials, <b>Clinical</b> for clerkship and exam depth, <b>Expert</b> for detail and pitfalls. Everything on the site comes from one content map, so the syndromes, cases and drills always agree.</p>
  <div class="card" style="margin:16px 0"><b>For learning only.</b> Not for clinical decisions. The content is awaiting review by a neurologist. Structure positions on the MRI are approximate; territory outlines on the plates were traced from the plates’ own colours. The bedside anatomy is standard textbook material; the papers below were read as abstracts.</div>
  <h3>References</h3><ul>${D.sources.map(s => `<li><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.t)}</a></li>`).join('')}</ul>
  <h3 style="margin-top:20px">Images</h3><ul class="mute"><li>Gray’s Anatomy of the Human Body, 20th edition (1918), Figs. 516, 517, 518, 695 and 712, via Wikimedia Commons. Public domain.</li><li>Lower pons, Klüver-Barrera diagram by Mcstrother after Patrick J. Lynch, via Wikimedia Commons. CC BY 3.0.</li><li>JHU arterial territory atlas, Liu et al. 2023 (Scientific Data), distributed on NITRC with attribution.</li><li>MNI ICBM152 template brain, McConnell Brain Imaging Centre.</li></ul><h3 style="margin-top:20px">Licences</h3><p class="mute">NiiVue is BSD-2 licensed. The NIH Stroke Scale is a public-domain NINDS document. Exam videos are linked, not copied, from the University of Utah NeuroLogic Exam (CC BY-NC-SA). The MNI ICBM152 template is © McConnell Brain Imaging Centre, Montreal Neurological Institute.</p>
  <h3 style="margin-top:20px">Your progress</h3><p class="mute">Progress is kept on this device only.</p><button class="chip" id="wipe">Clear my progress</button></div>`;
  v.querySelector('#wipe').onclick = () => { S.studied = {}; S.cases = {}; S.drills = {rounds: 0, right: 0, total: 0}; save(); toast('Progress cleared'); };
}

/* ---------- boot ---------- */
const start = data => { if (data && data.P) P = data.P; if (data && data.DR) DR = data.DR; placePill(); const f = deep(); render(); if (f) f(); };
window.claude?.hot?.snapshot?.(() => ({P, DR}));
if (document.fonts && document.fonts.ready) document.fonts.ready.then(placePill);
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
