/* Multiple sclerosis module. Viewer: NiiVue (BSD-2). MRI: Lesjak et al. 2018 (CC BY) via open_ms_data. */
(() => {
const M = window.MS, SC = window.MSSCANS, PR = window.MSPAIRS;
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const loadScript = src => new Promise((res, rej) => { if (window.niivue) return res(); const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.body.appendChild(s); });
const fetchB64 = async (url, onp) => { const res = await fetch(url); if (!res.ok) throw new Error(url + ' ' + res.status); const rd = res.body.getReader(); const ch = []; let got = 0; for (;;) { const {done, value} = await rd.read(); if (done) break; ch.push(value); got += value.length; onp && onp(got); } const t = new TextDecoder().decode(await new Blob(ch).arrayBuffer()).trim(); return Uint8Array.from(atob(t), c => c.charCodeAt(0)).buffer; };
const LOCS = ['pv', 'jc', 'it', 'dw'], LV = {pv: 1, jc: 2, it: 3, dw: 4}, VL = {1: 'pv', 2: 'jc', 3: 'it', 4: 'dw'};
const PAD = 3; /* see brain.js: keeps label 0 transparent in NiiVue's colour table */

const app = $('#app'), NB = window.NSBack || {push() {}};
function route() {
  const k = ['mri', 'compare', 'cord', 'criteria', 'mimics', 'learn'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'mri';
  document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.dataset.r === k));
  ({mri, compare, cord, criteria, mimics, learn})[k]();
  window.scrollTo({top: 0});
}
window.addEventListener('hashchange', route);

/* ================= MRI ================= */
let nv = null, mriNode = null;
const st = {scan: 'case1', seq: 'flair', les: true, op: 0.75, plane: 0, idx: {pv: -1, jc: -1, it: -1, dw: -1}};
const cache = {};
const getBuf = async (name, onp) => cache[name] || (cache[name] = await fetchB64(`data/${name}.b64.txt`, onp));

function mri() {
  if (mriNode) { app.replaceChildren(mriNode); if (nv) requestAnimationFrame(() => nv.drawScene()); return; }
  const v = document.createElement('section'); v.className = 'view'; mriNode = v;
  v.innerHTML = `
  <div class="vh"><div><h2>Real MS MRI</h2><p class="mute" style="margin:0;max-width:720px">Brain MRI from real people with MS. Expert raters outlined every lesion; here each lesion is coloured by where it sits, the way the McDonald criteria count it. Tap a spot, or jump from lesion to lesion.</p></div>
  <div class="seg" id="scans">${Object.entries(SC).map(([k, s]) => `<button class="chip ${k === st.scan ? 'on' : ''}" data-s="${k}">${esc(s.t)}</button>`).join('')}</div></div>
  <div class="stage">
    <div class="viewer">
      <div id="nvwrap"><canvas id="gl"></canvas><div class="mlab" id="mlab">Loading MRI…</div></div>
      <div class="ctl" id="planes">${[['Axial', 0], ['Coronal', 1], ['Sagittal', 2], ['All three', 3]].map(([n, k]) => `<button class="chip ${k === 0 ? 'on' : ''}" data-k="${k}">${n}</button>`).join('')}</div>
      <div class="ctl">
        <div class="seg" id="seq"><button class="chip on" data-q="flair">FLAIR</button><button class="chip" data-q="t1">T1</button></div>
        <button class="chip on" id="lesb">Lesion colours on</button>
        <label class="chip" style="cursor:default">Strength <input type="range" id="op" min="0" max="100" value="75" aria-label="Colour strength"></label>
      </div>
      <div class="legend">${LOCS.map(k => `<span><i class="dot" style="background:rgb(${M.loc[k].c})"></i>${esc(M.loc[k].n)}</span>`).join('')}</div>
      <p class="small mute" style="margin:10px 4px 0">FLAIR shows lesions bright; switch to T1 to look for dark "black holes". Radiological view: the patient's right is on your left. Locations were assigned automatically from the experts' outlines, and spots under about 3 mm are left out, so a few borderline lesions may be in the wrong group: checking them by eye is good practice.</p>
    </div>
    <aside class="panel">
      <div class="card" id="who"></div>
      <div class="under" id="under"><span class="pill">Tap the image</span><h3>Is there a lesion here?</h3><p class="small" style="margin:0">The lesion under the cross and the McDonald location it counts for show here.</p></div>
      <div class="card"><h3 style="margin-bottom:8px">Jump to a lesion</h3><div class="ctl" id="jump" style="margin:0">${LOCS.map(k => `<button class="chip" data-j="${k}"><i class="dot" style="background:rgb(${M.loc[k].c})"></i>${esc(M.loc[k].n)}</button>`).join('')}</div></div>
    </aside>
  </div>`;
  app.replaceChildren(v);
  $('#scans', v).onclick = e => { const b = e.target.closest('[data-s]'); if (!b || b.dataset.s === st.scan) return; st.scan = b.dataset.s; v.querySelectorAll('#scans .chip').forEach(c => c.classList.toggle('on', c === b)); st.idx = {pv: -1, jc: -1, it: -1, dw: -1}; drawWho(); loadScan(); };
  $('#seq', v).onclick = e => { const b = e.target.closest('[data-q]'); if (!b || b.dataset.q === st.seq) return; st.seq = b.dataset.q; v.querySelectorAll('#seq .chip').forEach(c => c.classList.toggle('on', c === b)); loadScan(true); };
  $('#planes', v).onclick = e => { const b = e.target.closest('[data-k]'); if (!b || !nv) return; v.querySelectorAll('#planes .chip').forEach(c => c.classList.toggle('on', c === b)); st.plane = +b.dataset.k; nv.setSliceType(st.plane); };
  $('#lesb', v).onclick = e => { st.les = !st.les; e.target.classList.toggle('on', st.les); e.target.textContent = st.les ? 'Lesion colours on' : 'Lesion colours off'; overlay(); };
  $('#op', v).oninput = e => { st.op = e.target.value / 100; overlay(); };
  $('#jump', v).onclick = e => { const b = e.target.closest('[data-j]'); if (b) jump(b.dataset.j); };
  drawWho();
  loadScript('lib/niivue.umd.js').then(async () => {
    nv = new niivue.Niivue({backColor: [0, 0, 0, 1], crosshairColor: [0.95, 0.95, 0.95, 0.9], crosshairWidth: 0.4, crosshairGap: 12, isResizeCanvas: true, isRadiologicalConvention: true});
    await nv.attachTo('gl');
    nv.onLocationChange = () => report();
    await loadScan();
  }).catch(err => { $('#mlab').textContent = 'The MRI viewer could not start on this device.'; console.log(err); });
}
function drawWho() {
  const s = SC[st.scan], c = s.cnt, have = ['pv', 'jc', 'it'].filter(k => c[k] > 0).length;
  $('#who').innerHTML = `<span class="pill">${esc(s.t)}</span><h3 style="margin:8px 0 4px">${esc(s.who)}</h3><p class="small mute" style="margin:0 0 6px">${esc(s.course)} · EDSS ${esc(s.edss)}</p>
  <p class="small" style="margin:0">Lesions marked: <b>${c.pv + c.jc + c.it + c.dw}</b>. McDonald locations shown on this brain scan:</p>
  <div class="tally">${['pv', 'jc', 'it'].map(k => `<div class="${c[k] ? 'yes' : ''}"><b>${c[k]}</b>${esc(M.loc[k].n.split(' ')[0])}</div>`).join('')}<div class="na"><b>?</b>Spinal cord</div><div class="na"><b>?</b>Optic nerve</div></div>
  <p class="small" style="margin:10px 0 0">${have} of the 3 brain locations are involved${have >= 2 ? ', so dissemination in space is met from the brain alone' : ''}. The cord and optic nerve were not imaged. ${c.dw ? `${c.dw} deep white matter lesion${c.dw === 1 ? ' does' : 's do'} not count towards this.` : ''}</p>`;
}
async function loadScan(keepPos) {
  if (!nv) return;
  const lab = $('#mlab'), pos = keepPos && nv.volumes.length ? nv.frac2mm(nv.scene.crosshairPos) : null;
  try {
    const bg = await getBuf(`ms_${st.scan}_${st.seq}`, g => lab.textContent = `Loading MRI… ${(g / 1048576).toFixed(1)} MB`);
    const ls = await getBuf(`ms_${st.scan}_les`);
    while (nv.volumes.length) nv.removeVolume(nv.volumes[0]);
    await nv.loadFromArrayBuffer(bg.slice(0), 'bg.nii.gz');
    await nv.loadFromArrayBuffer(ls.slice(0), 'les.nii.gz');
    const v1 = nv.volumes[1], im = v1.img; for (let i = 0; i < im.length; i++) if (im[i]) im[i] += PAD;
    v1.global_max = 4 + PAD; v1.cal_max = 4 + PAD;
    const lut = {R: [], G: [], B: [], A: [], I: [], labels: []};
    for (let i = 0; i <= 4 + PAD; i++) { const k = VL[i - PAD], c = k ? M.loc[k].c : [0, 0, 0]; lut.R.push(c[0]); lut.G.push(c[1]); lut.B.push(c[2]); lut.A.push(k ? 255 : 0); lut.I.push(i); lut.labels.push(k ? M.loc[k].n : ''); }
    v1.setColormapLabel(lut);
    overlay(); nv.setSliceType(st.plane);
    const s = SC[st.scan];
    lab.textContent = `${s.t} · ${st.seq === 'flair' ? 'FLAIR' : 'T1'}`;
    if (pos) moveTo(pos); else { const first = s.les.find(l => l.c === 'pv') || s.les[0]; moveTo(first.mm); }
  } catch (e) { lab.textContent = 'This scan could not load.'; console.log(e); }
}
function overlay() { if (!nv || nv.volumes.length < 2) return; nv.volumes[1].opacity = st.les ? st.op : 0; nv.updateGLVolume(); }
let anim = 0;
function moveTo(mm) {
  const from = nv.frac2mm(nv.scene.crosshairPos), t0 = performance.now(), id = ++anim;
  const step = now => { if (id !== anim) return; const k = Math.min(1, (now - t0) / 600), e = 1 - (1 - k) ** 3; nv.scene.crosshairPos = nv.mm2frac([0, 1, 2].map(i => from[i] + (mm[i] - from[i]) * e)); nv.drawScene(); if (k < 1) requestAnimationFrame(step); else report(true); };
  requestAnimationFrame(step);
}
function jump(k) {
  const list = SC[st.scan].les.filter(l => l.c === k);
  const u = $('#under');
  if (!list.length) { u.innerHTML = `<span class="pill">${esc(M.loc[k].n)}</span><h3>None on this scan</h3><p class="small" style="margin:0">${k === 'it' ? 'No brainstem or cerebellar lesions were marked here, so this location does not count for this person.' : 'No lesion of this kind was marked on this scan.'}</p>`; return; }
  { const m = nv.frac2mm(nv.scene.crosshairPos), o = [m[0], m[1], m[2]]; NB.push(() => { st.idx[k]--; moveTo(o); }); }
  st.idx[k] = (st.idx[k] + 1) % list.length;
  moveTo(list[st.idx[k]].mm);
}
let last = -1;
function report(force) {
  if (!nv || nv.volumes.length < 2) return;
  const mm = nv.frac2mm(nv.scene.crosshairPos), vox = nv.volumes[1].mm2vox(mm);
  let v = Math.round(nv.volumes[1].getValue(...vox) || 0); v = v > PAD ? v - PAD : 0;
  if (v === last && !force) return; last = v;
  const u = $('#under'); if (!u) return;
  if (!v) { u.innerHTML = `<span class="pill">No marked lesion</span><h3>Normal-appearing tissue</h3><p class="small" style="margin:0">Move the cross onto a coloured spot, or use the jump buttons.</p>`; return; }
  const k = VL[v], L = M.loc[k];
  u.innerHTML = `<span class="pill" style="background:rgba(${L.c},.35)">${k === 'dw' ? 'Does not count' : 'Counts for dissemination in space'}</span><h3>${esc(L.n)} lesion</h3><p class="small" style="margin:0">${esc(L.d)}</p>`;
  u.classList.remove('flash'); void u.offsetWidth; u.classList.add('flash');
}


/* ================= Old vs new ================= */
let nv2 = null, cmpNode = null;
const cs = {pair: 'pair4', when: 2, reveal: false, flick: null, found: new Set(), guesses: 0, idx: -1};
const CHG = {1: [255, 90, 90], 2: [110, 195, 255], 3: [110, 195, 255]};
function compare() {
  if (cmpNode) { app.replaceChildren(cmpNode); if (nv2) requestAnimationFrame(() => nv2.drawScene()); return; }
  const v = document.createElement('section'); v.className = 'view'; cmpNode = v;
  v.innerHTML = `
  <div class="vh"><div><h2>Old scan vs new scan</h2><p class="mute" style="margin:0;max-width:720px">The same person scanned twice, months apart, lined up voxel for voxel. Flick between them and hunt for lesions that are new or bigger: that is dissemination in time, and in treated patients it means the disease is still active. Then reveal what the experts marked.</p></div>
  <div class="seg" id="pairs">${Object.entries(PR).map(([k, p]) => `<button class="chip ${k === cs.pair ? 'on' : ''}" data-p="${k}">${esc(p.t)}</button>`).join('')}</div></div>
  <div class="stage">
    <div class="viewer">
      <div id="nvwrap"><canvas id="gl2"></canvas><div class="mlab" id="mlab2">Loading scans…</div><div class="when" id="when">New scan</div></div>
      <div class="ctl"><div class="bigtog" id="tog"><button data-w="1">Old</button><button class="on" data-w="2">New</button></div><button class="chip" id="flick">Flicker</button>
        <div class="seg" id="planes2">${[['Axial', 0], ['Coronal', 1], ['Sagittal', 2]].map(([n, k]) => `<button class="chip ${k === 0 ? 'on' : ''}" data-k="${k}">${n}</button>`).join('')}</div></div>
      <div class="legend"><span><i class="dot" style="background:rgb(${CHG[1]})"></i>Brighter on the new scan (new or bigger)</span><span><i class="dot" style="background:rgb(${CHG[2]})"></i>Other marked change (mostly shrinking)</span></div>
      <p class="small mute" style="margin:10px 4px 0">FLAIR, brain only. These scans were taken as thick axial slices, so axial view is sharpest. The experts marked changes on subtraction images; the red and blue split is this site's estimate from brightness.</p>
    </div>
    <aside class="panel">
      <div class="card" id="pwho"></div>
      <div class="quiz" id="hunt"></div>
      <div class="card"><h3 style="margin-bottom:8px">Answer</h3><div class="ctl" style="margin:0"><button class="chip" id="rev">Reveal expert marks</button><button class="chip" id="nxt">Jump to next change</button></div><p class="small mute" id="cinfo" style="margin:10px 0 0">Try to find them yourself first.</p></div>
    </aside>
  </div>`;
  app.replaceChildren(v);
  $('#pairs', v).onclick = e => { const b = e.target.closest('[data-p]'); if (!b || b.dataset.p === cs.pair) return; cs.pair = b.dataset.p; v.querySelectorAll('#pairs .chip').forEach(c => c.classList.toggle('on', c === b)); cs.found.clear(); cs.guesses = 0; cs.idx = -1; cs.reveal = false; $('#rev').classList.remove('on'); $('#rev').textContent = 'Reveal expert marks'; drawPair(); loadPair(); };
  $('#tog', v).onclick = e => { const b = e.target.closest('[data-w]'); if (b) setWhen(+b.dataset.w, true); };
  $('#flick', v).onclick = e => { if (cs.flick) { clearInterval(cs.flick); cs.flick = null; e.target.classList.remove('on'); e.target.textContent = 'Flicker'; } else { cs.flick = setInterval(() => setWhen(cs.when === 1 ? 2 : 1), 700); e.target.classList.add('on'); e.target.textContent = 'Stop flicker'; } };
  $('#planes2', v).onclick = e => { const b = e.target.closest('[data-k]'); if (!b || !nv2) return; v.querySelectorAll('#planes2 .chip').forEach(c => c.classList.toggle('on', c === b)); nv2.setSliceType(+b.dataset.k); };
  $('#rev', v).onclick = e => { cs.reveal = !cs.reveal; e.target.classList.toggle('on', cs.reveal); e.target.textContent = cs.reveal ? 'Hide expert marks' : 'Reveal expert marks'; chgOverlay(); };
  $('#nxt', v).onclick = () => { const L = PR[cs.pair].les; if (!L.length || !nv2) return; { const m = nv2.frac2mm(nv2.scene.crosshairPos), o = [m[0], m[1], m[2]], i0 = cs.idx, r0 = cs.reveal, t0 = $('#cinfo').textContent; NB.push(() => { cs.idx = i0; moveTo2(o); $('#cinfo').textContent = t0; if (cs.reveal !== r0) $('#rev').click(); }); } cs.idx = (cs.idx + 1) % L.length; const l = L[cs.idx]; if (!cs.reveal) $('#rev').click(); moveTo2(l.mm); $('#cinfo').textContent = `Change ${cs.idx + 1} of ${L.length}: ${l.t === 'grow' ? 'brighter on the new scan (new or enlarging lesion)' : 'marked change that is not brighter now (often a lesion shrinking as it heals)'}, about ${l.vol >= 1000 ? (l.vol / 1000).toFixed(1) + ' mL' : l.vol + ' mm³'}.`; };
  drawPair();
  loadScript('lib/niivue.umd.js').then(async () => {
    nv2 = new niivue.Niivue({backColor: [0, 0, 0, 1], crosshairColor: [0.95, 0.95, 0.95, 0.9], crosshairWidth: 0.4, crosshairGap: 12, isResizeCanvas: true, isRadiologicalConvention: true});
    await nv2.attachTo('gl2');
    await loadPair();
  }).catch(err => { $('#mlab2').textContent = 'The MRI viewer could not start on this device.'; console.log(err); });
}
function drawPair() {
  const p = PR[cs.pair], months = Math.round(p.days / 30.4);
  $('#pwho').innerHTML = `<span class="pill">${esc(p.t)}</span><h3 style="margin:8px 0 4px">${esc(p.who)}</h3><p class="small mute" style="margin:0">${esc(p.course)} · second scan ${p.days} days (about ${months} months) later</p>`;
  drawHunt();
}
function drawHunt() {
  const p = PR[cs.pair], z = $('#hunt'); if (!z) return;
  z.innerHTML = `<span class="pill">Lesion hunt</span><div class="q">${cs.found.size} of ${p.grow} found</div><p class="small mute" style="margin:0 0 10px">The experts marked ${p.grow} lesion${p.grow === 1 ? '' : 's'} that ${p.grow === 1 ? 'is' : 'are'} brighter on the new scan. Put the cross on one and press Mark.</p><div class="ctl" style="margin:0"><button class="btn" id="mark">Mark here</button></div><div id="mfb"></div>`;
  $('#mark').onclick = mark;
}
function chgAt(mm) {
  if (!nv2 || nv2.volumes.length < 3) return 0;
  const v = nv2.volumes[2]; let best = 0;
  for (const dx of [0, -3, 3]) for (const dy of [0, -3, 3]) for (const dz of [0, -3, 3]) {
    let x = Math.round(v.getValue(...v.mm2vox([mm[0] + dx, mm[1] + dy, mm[2] + dz])) || 0); x = x > PAD ? x - PAD : 0;
    if (x === 1) return 1; if (x) best = x;
  }
  return best;
}
function mark() {
  if (!nv2) return;
  const mm = nv2.frac2mm(nv2.scene.crosshairPos), p = PR[cs.pair], hit = chgAt(mm); { const o = new Set(cs.found), h = $('#mfb') ? $('#mfb').innerHTML : ''; NB.push(() => { cs.found = o; drawHunt(); if ($('#mfb')) $('#mfb').innerHTML = h; }); }
  let msg;
  if (hit === 1) {
    const i = p.les.findIndex(l => l.t === 'grow' && Math.hypot(...l.mm.map((c, j) => c - mm[j])) < 25 && !cs.found.has(l.mm.join()));
    const near = p.les.filter(l => l.t === 'grow').sort((a, b) => Math.hypot(...a.mm.map((c, j) => c - mm[j])) - Math.hypot(...b.mm.map((c, j) => c - mm[j])))[0];
    const key = (i >= 0 ? p.les[i] : near).mm.join();
    if (cs.found.has(key)) msg = '<b>Already found that one.</b> Look elsewhere.';
    else { cs.found.add(key); msg = `<b style="color:var(--ok)">Found one.</b> It is brighter on the new scan: a new or enlarging lesion.`; }
  } else if (hit) msg = '<b>That spot did change</b>, but it is not brighter on the new scan; it is more likely a lesion shrinking as it heals.';
  else msg = '<b style="color:var(--bad)">No marked change here.</b> Flick between Old and New and look for a spot that appears or grows.';
  drawHunt(); $('#mfb').innerHTML = `<div class="fb">${msg}</div>`;
}
function setWhen(w, stop) {
  if (stop && cs.flick) $('#flick').click();
  cs.when = w; document.querySelectorAll('#tog [data-w]').forEach(b => b.classList.toggle('on', +b.dataset.w === w));
  const t = $('#when'); if (t) t.textContent = w === 1 ? 'Old scan' : 'New scan';
  if (nv2 && nv2.volumes.length > 2) { nv2.volumes[1].opacity = w === 2 ? 1 : 0; nv2.updateGLVolume(); }
}
function chgOverlay() { if (!nv2 || nv2.volumes.length < 3) return; nv2.volumes[2].opacity = cs.reveal ? 0.8 : 0; nv2.updateGLVolume(); }
async function loadPair() {
  if (!nv2) return;
  const lab = $('#mlab2');
  try {
    const a = await getBuf(`ms_${cs.pair}_t1`, g => lab.textContent = `Loading old scan… ${(g / 1048576).toFixed(1)} MB`);
    const b = await getBuf(`ms_${cs.pair}_t2`, g => lab.textContent = `Loading new scan… ${(g / 1048576).toFixed(1)} MB`);
    const c = await getBuf(`ms_${cs.pair}_chg`);
    while (nv2.volumes.length) nv2.removeVolume(nv2.volumes[0]);
    await nv2.loadFromArrayBuffer(a.slice(0), 'old.nii.gz');
    await nv2.loadFromArrayBuffer(b.slice(0), 'new.nii.gz');
    await nv2.loadFromArrayBuffer(c.slice(0), 'chg.nii.gz');
    for (const i of [0, 1]) { nv2.volumes[i].cal_min = 0; nv2.volumes[i].cal_max = 255; }
    const v2 = nv2.volumes[2], im = v2.img; for (let i = 0; i < im.length; i++) if (im[i]) im[i] += PAD;
    v2.global_max = 3 + PAD; v2.cal_max = 3 + PAD;
    const lut = {R: [], G: [], B: [], A: [], I: [], labels: []};
    for (let i = 0; i <= 3 + PAD; i++) { const c2 = CHG[i - PAD] || [0, 0, 0]; lut.R.push(c2[0]); lut.G.push(c2[1]); lut.B.push(c2[2]); lut.A.push(CHG[i - PAD] ? 255 : 0); lut.I.push(i); lut.labels.push(''); }
    v2.setColormapLabel(lut);
    setWhen(cs.when); chgOverlay(); nv2.setSliceType(0);
    lab.textContent = `${PR[cs.pair].t} · FLAIR`;
    const g = PR[cs.pair].les.find(l => l.t === 'grow') || PR[cs.pair].les[0];
    nv2.scene.crosshairPos = nv2.mm2frac([g.mm[0] + 25, g.mm[1] + 20, g.mm[2]]); nv2.drawScene();
  } catch (e) { lab.textContent = 'These scans could not load.'; console.log(e); }
}
let anim2 = 0;
function moveTo2(mm) {
  const from = nv2.frac2mm(nv2.scene.crosshairPos), t0 = performance.now(), id = ++anim2;
  const step = now => { if (id !== anim2) return; const k = Math.min(1, (now - t0) / 600), e = 1 - (1 - k) ** 3; nv2.scene.crosshairPos = nv2.mm2frac([0, 1, 2].map(i => from[i] + (mm[i] - from[i]) * e)); nv2.drawScene(); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}


/* ================= Cord and eye ================= */
let cqI = 0, cqS = {ok: 0, n: 0};
function cord() {
  const v = document.createElement('section'); v.className = 'view'; const T = M.cordtable;
  v.innerHTML = `<div class="vh"><div><h2>Spinal cord and optic nerve</h2><p class="mute" style="margin:0;max-width:720px">Two of the five McDonald locations, and the places where MS, NMOSD and MOGAD look most different. Real MRI from open-access reviews; tap a figure to enlarge it.</p></div></div>
  <div class="card quizc" id="cq" style="margin-bottom:16px"></div>
  <div class="card" style="margin-bottom:16px;overflow-x:auto"><h3>Side by side</h3><table class="ttable" style="min-width:640px"><thead><tr>${T.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${T.rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<td><b>${esc(c)}</b></td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <div class="grid" style="display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(min(100%,520px),1fr))">${M.cordfigs.map((f, i) => `<article class="card" style="padding:0;overflow:hidden"><div data-i="${i}" style="background:#000;cursor:zoom-in"><img src="${f.img}" alt="${esc(f.t)}" loading="lazy" style="width:100%;display:block"></div><div style="padding:16px 18px"><h3 style="margin-bottom:6px">${esc(f.t)}</h3><p class="small" style="margin:0 0 8px">${esc(f.txt)}</p><p class="small mute" style="margin:0">${esc(f.src)}</p></div></article>`).join('')}</div>
  <div id="lb2" style="position:fixed;inset:0;z-index:70;background:rgba(4,4,5,.94);display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px"><button class="chip" id="lbx2" style="position:absolute;top:16px;right:16px">Close</button><img id="lbi2" style="max-width:100%;max-height:80vh;border-radius:12px" alt=""><p class="small mute" id="lbc2" style="max-width:70ch;text-align:center;margin:0"></p></div>`;
  app.replaceChildren(v);
  v.querySelectorAll('[data-i]').forEach(d => d.onclick = () => { const f = M.cordfigs[d.dataset.i]; $('#lbi2').src = f.img; $('#lbc2').textContent = f.src; $('#lb2').style.display = 'flex'; });
  $('#lbx2').onclick = () => $('#lb2').style.display = 'none'; $('#lb2').onclick = e => { if (e.target.id === 'lb2') $('#lb2').style.display = 'none'; };
  drawCq();
}
function drawCq() {
  const q = M.cordquiz[cqI % M.cordquiz.length], box = $('#cq');
  box.innerHTML = `<span class="pill">Which disease? · ${cqS.ok} of ${cqS.n}</span><p class="q">${esc(q.s)}</p><div class="choice">${q.opts.map(o => `<button data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div id="cfb"></div>`;
  box.querySelector('.choice').onclick = e => {
    const b = e.target.closest('[data-o]'); if (!b || box.dataset.done === String(cqI)) return;
    box.dataset.done = String(cqI); cqS.n++; const right = b.dataset.o === q.a; if (right) cqS.ok++;
    box.querySelectorAll('[data-o]').forEach(x => x.classList.toggle('right', x.dataset.o === q.a)); if (!right) b.classList.add('wrong');
    if (!right && window.NSR) NSR.add({m: 'MS', q: q.s, a: q.a, why: q.why});
    $('.pill', box).textContent = `Which disease? · ${cqS.ok} of ${cqS.n}`;
    $('#cfb').innerHTML = `<div class="fb">${right ? '<b style="color:var(--ok)">Right.</b> ' : `<b>It's ${esc(q.a)}.</b> `}${esc(q.why)}</div><div class="ctl"><button class="btn" id="cnext">Next</button></div>`;
    $('#cnext').onclick = () => { NB.push(() => { cqI--; box.dataset.done = ''; drawCq(); }); cqI++; drawCq(); };
  };
}

/* ================= McDonald walkthrough ================= */
const W = {pres: null, pl: new Set(), sc2: false, ex: new Set(), flags: new Set(), pc: null};
function evaluate() {
  const n = W.pl.size, typ = W.pres === 'attack' || W.pres === 'prog', ex = W.ex;
  const any3 = ex.has('dit') || ex.has('csf') || ex.has('cvs');
  const res = {ok: false, row: null, big: '', msg: ''};
  if (!W.pres) return {big: 'Start with step 1', msg: 'Choose how the person presented.', row: null};
  if (W.flags.has('redflag')) return {big: 'Look for the other cause first', msg: 'The criteria only apply when there is no better explanation. Work up the red flag (see Mimics) before counting lesions.', row: null};
  if (typ) {
    const cordDIS = W.pres === 'prog' && W.sc2;
    if (n >= 4) return {ok: true, row: 't4', big: 'Meets the 2024 McDonald criteria', msg: `Lesions in ${n} of 5 locations with a typical ${W.pres === 'prog' ? 'progressive course' : 'attack'}: no DIT, CSF or CVS needed.`};
    if (n >= 2 || cordDIS) {
      const why = cordDIS && n < 2 ? 'Two or more spinal cord lesions in a progressive course' : `Lesions in ${n} locations`;
      return any3 ? {ok: true, row: cordDIS && n < 2 ? 'tp' : 't2', big: 'Meets the 2024 McDonald criteria', msg: `${why} plus ${[...ex].filter(x => x !== 'prl').map(x => ({dit: 'dissemination in time', csf: 'positive CSF', cvs: 'a positive central vein sign'})[x]).join(' and ')}.`}
        : {row: cordDIS && n < 2 ? 'tp' : 't2', big: 'Not yet', msg: `${why} give dissemination in space. Add any one of: dissemination in time, positive CSF (bands or kFLC) or the central vein sign.${ex.has('prl') ? ' A rim lesion alone is not enough at this step.' : ''}`};
    }
    if (n === 1) {
      const a = ex.has('dit') || ex.has('csf'), b = ex.has('cvs') || ex.has('prl');
      return a && b ? {ok: true, row: 't1', big: 'Meets the 2024 McDonald criteria', msg: 'One location is enough when there is both (DIT or positive CSF) and (CVS or a paramagnetic rim lesion).'}
        : {row: 't1', big: 'Not yet', msg: `One location needs ${a ? '' : 'DIT or positive CSF, '}${!a && !b ? 'and ' : ''}${b ? '' : 'a central vein sign or a paramagnetic rim lesion'}. Otherwise follow up with MRI.`};
    }
    return {row: 't0', big: 'Cannot be diagnosed', msg: 'No typical lesion location. Think again about the diagnosis.'};
  }
  if (n >= 2) return any3 ? {ok: true, row: 'n2', big: 'Meets the 2024 McDonald criteria', msg: `${W.pres === 'none' ? 'Incidental MRI (RIS)' : 'Non-specific symptoms'} with ${n} locations plus ${ex.has('dit') ? 'dissemination in time' : ex.has('csf') ? 'positive CSF' : 'the central vein sign'}.`}
    : {row: 'n2', big: 'Not yet', msg: 'Two or more locations, but this group always needs DIT, positive CSF or the central vein sign. The 4-location shortcut does not apply.'};
  return {row: 'n0', big: 'Cannot be diagnosed', msg: 'Without a typical attack or progression, MS needs lesions in at least 2 locations.'};
}
const TBL = [
  ['Typical attack or progression', [['t4', '4–5 locations', 'Nothing more'], ['t2', '2–3 locations', 'Any one: DIT, CSF, CVS'], ['tp', 'Progression ≥12 months with ≥2 cord lesions', 'Any one: DIT, CSF, CVS'], ['t1', '1 location', '(DIT or CSF) and (CVS or PRL)'], ['t0', 'No location', 'Cannot diagnose']]],
  ['Non-specific symptoms or incidental MRI', [['n2', '2–5 locations', 'Any one: DIT, CSF, CVS'], ['n0', '0–1 location', 'Cannot diagnose']]],
];
function criteria() {
  const v = document.createElement('section'); v.className = 'view';
  v.innerHTML = `<div class="vh"><div><h2>McDonald criteria, step by step</h2><p class="mute" style="margin:0;max-width:720px">The 2024 revision, as one walkthrough. Tick what your patient has and the verdict updates as you go. Or load a practice case and check your answer.</p></div></div>
  <div class="card" style="margin-bottom:16px"><h3>Practice cases</h3><div class="pcases" id="pcs">${M.practice.map((p, i) => `<button class="card pcase" data-p="${i}"><b>${esc(p.t)}</b><p class="small mute" style="margin:4px 0 0">${esc(p.s.slice(0, 90))}…</p></button>`).join('')}</div><div id="pcbox"></div></div>
  <div class="walk">
    <div>
      <div class="card stepc"><h3><span class="num">1</span>How did they present?</h3><div class="opts" id="o-pres">${M.pres.map(p => opt(p, 'radio', 'pres')).join('')}</div></div>
      <div class="card stepc"><h3><span class="num">2</span>Where are typical lesions? <span class="small mute" style="font-weight:500">(each at least 3 mm)</span></h3><div class="opts" id="o-pl">${M.places.map(p => opt(p, 'check', 'pl')).join('')}</div>
        <div class="opts" style="margin-top:8px" id="o-sc2" ${W.pres === 'prog' ? '' : 'hidden'}>${opt({id: 'sc2', n: 'Two or more spinal cord lesions', d: 'In a progressive course this alone gives dissemination in space.'}, 'check', 'sc2')}</div></div>
      <div class="card stepc"><h3><span class="num">3</span>What else supports it?</h3><div class="opts" id="o-ex">${M.extras.map(p => opt(p, 'check', 'ex')).join('')}</div></div>
      <div class="card stepc"><h3><span class="num">4</span>Anything that calls for caution?</h3><div class="opts" id="o-fl">${M.flags.map(p => opt(p, 'check', 'flags')).join('')}</div></div>
    </div>
    <aside><div class="verdict" id="verdict"></div>
      <div class="card" style="margin-top:14px"><h3>The rule table</h3>${TBL.map(([h, rows]) => `<p class="small mute" style="margin:10px 0 0">${esc(h)}</p><table class="ttable"><tbody>${rows.map(([id, a, b]) => `<tr data-row="${id}"><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</tbody></table>`).join('')}
      <p class="small mute" style="margin:10px 0 0">DIT: dissemination in time. CSF: oligoclonal bands or kFLC index. CVS: central vein sign (Select 6). PRL: paramagnetic rim lesion.</p></div></aside>
  </div>`;
  app.replaceChildren(v);
  v.querySelectorAll('.opt').forEach(b => b.onclick = () => toggle(b.dataset.g, b.dataset.id));
  $('#pcs', v).onclick = e => { const b = e.target.closest('[data-p]'); if (b) loadCase(+b.dataset.p); };
  sync();
}
function opt(p, kind, g) { return `<button class="opt ${kind}" data-g="${g}" data-id="${p.id}"><span class="box"></span><span><b>${esc(p.n)}</b>${p.d ? `<small>${esc(p.d)}</small>` : ''}</span></button>`; }
const memW = () => { const o = {pres: W.pres, pl: [...W.pl], sc2: W.sc2, ex: [...W.ex], flags: [...W.flags], pc: W.pc}; NB.push(() => { if (o.pc === null) { W.pc = null; $('#pcbox').innerHTML = ''; document.querySelectorAll('.pcase').forEach(b => b.classList.remove('on')); } else if (o.pc !== W.pc) loadCase(o.pc, 1); W.pres = o.pres; W.sc2 = o.sc2; W.pl = new Set(o.pl); W.ex = new Set(o.ex); W.flags = new Set(o.flags); sync(); }); };
function toggle(g, id) {
  if (g === 'pres' && W.pres === id) return; memW();
  if (g === 'pres') W.pres = id;
  else if (g === 'sc2') W.sc2 = !W.sc2;
  else { const s = W[g]; s.has(id) ? s.delete(id) : s.add(id); }
  sync();
}
function sync() {
  document.querySelectorAll('.opt').forEach(b => {
    const g = b.dataset.g, id = b.dataset.id;
    b.classList.toggle('on', g === 'pres' ? W.pres === id : g === 'sc2' ? W.sc2 : W[g].has(id));
    $('.box', b).textContent = b.classList.contains('on') && !b.classList.contains('radio') ? '✓' : '';
  });
  const sc2 = $('#o-sc2'); if (sc2) sc2.hidden = W.pres !== 'prog';
  if (W.pres !== 'prog') W.sc2 = false;
  const r = evaluate(), vd = $('#verdict'); if (!vd) return;
  const warn = [];
  if (W.flags.has('age') || W.flags.has('vasc')) warn.push('Age 50 or over, vascular risk or migraine: these cause white spots of their own. Extra evidence is strongly recommended: spinal cord lesions, positive CSF, or a central vein sign or rim lesions.' + (W.pl.has('sc') || W.ex.has('csf') || W.ex.has('cvs') || W.ex.has('prl') ? ' You have some of it.' : ' You have none of it yet.'));
  if (W.flags.has('child')) warn.push('Children: do not apply the criteria at a first ADEM presentation; test MOG-IgG under age 12 (and in older children with atypical features); the central vein sign needs more than 50% of lesions; rim lesions are not yet validated.');
  if (W.pl.has('on')) warn.push('Optic nerve counts only with no better explanation, on orbital MRI, OCT (inter-eye RNFL difference ≥6 µm or GCIPL ≥4 µm) or a delayed VEP.');
  vd.className = 'verdict ' + (r.ok ? 'ok' : 'no');
  vd.innerHTML = `<span class="pill">${W.pl.size} of 5 locations</span><div class="big">${esc(r.big)}</div><p style="margin:0">${esc(r.msg)}</p>${warn.map(w => `<div class="warn">${esc(w)}</div>`).join('')}<p class="small" style="margin:12px 0 0;opacity:.8">A learning aid, not a diagnosis.</p>`;
  document.querySelectorAll('[data-row]').forEach(tr => tr.classList.toggle('hit', tr.dataset.row === r.row));
  if (W.pc !== null) caseCheck(false);
}
function loadCase(i, quiet) {
  if (!quiet) memW();
  W.pc = i; W.pres = null; W.pl.clear(); W.ex.clear(); W.flags.clear(); W.sc2 = false;
  document.querySelectorAll('.pcase').forEach(b => b.classList.toggle('on', +b.dataset.p === i));
  const p = M.practice[i];
  $('#pcbox').innerHTML = `<div class="rule" style="margin-top:12px"><b>${esc(p.t)}.</b> ${esc(p.s)}<div class="ctl"><button class="btn" id="pcheck">Check my answer</button><button class="chip" id="pshow">Show me</button></div><div id="pfb"></div></div>`;
  $('#pcheck').onclick = () => caseCheck(true);
  $('#pshow').onclick = () => { memW(); const s = p.set; W.pres = s.pres; s.pl.forEach(x => W.pl.add(x)); (s.ex || []).forEach(x => W.ex.add(x)); (s.flags || []).forEach(x => W.flags.add(x)); W.sc2 = !!s.sc2; sync(); caseCheck(true); };
  sync();
  if (!quiet) $('#pcbox').scrollIntoView({behavior: 'smooth', block: 'nearest'});
}
function caseCheck(show) {
  const p = M.practice[W.pc], s = p.set, fb = $('#pfb'); if (!fb || (!show && !fb.dataset.shown)) return;
  fb.dataset.shown = 1;
  const miss = [], extra = [];
  const name = id => (M.places.find(x => x.id === id) || M.extras.find(x => x.id === id) || M.flags.find(x => x.id === id) || {n: id}).n;
  s.pl.forEach(x => !W.pl.has(x) && miss.push(name(x))); W.pl.forEach(x => !s.pl.includes(x) && extra.push(name(x)));
  (s.ex || []).forEach(x => !W.ex.has(x) && miss.push(name(x))); W.ex.forEach(x => !(s.ex || []).includes(x) && extra.push(name(x)));
  const presOk = W.pres === s.pres;
  const all = presOk && !miss.length && !extra.length;
  if (show && !all && !fb.dataset.logged && window.NSR) { fb.dataset.logged = 1; NSR.add({m: 'MS', q: `McDonald case — ${p.t}: ${p.s}`, a: p.a, why: p.why}); }
  fb.innerHTML = `<div class="fb" style="margin-top:10px">${all ? '<b style="color:var(--ok)">Spot on.</b> ' : `<b>Not quite.</b> ${presOk ? '' : `Presentation: ${esc(M.pres.find(x => x.id === s.pres).n)}. `}${miss.length ? `Missed: ${esc(miss.join(', '))}. ` : ''}${extra.length ? `Not in this case: ${esc(extra.join(', '))}. ` : ''}`}<br><b>Answer: ${esc(p.a)}.</b> ${esc(p.why)}</div>`;
}

/* ================= Mimics ================= */
let kind = 'All', spotI = 0, spotScore = {ok: 0, n: 0};
function mimics() {
  const v = document.createElement('section'); v.className = 'view';
  const kinds = ['All', ...new Set(M.mimics.map(m => m.k))];
  v.innerHTML = `<div class="vh"><div><h2>MS or a mimic?</h2><p class="mute" style="margin:0;max-width:720px">Misdiagnosis is common, and white spots on MRI are not MS until a better explanation has been ruled out. Learn the red flags, compare the mimics, then test yourself.</p></div></div>
  <div class="card quizc" id="spot" style="margin-bottom:16px"></div>
  <h3>Red flags</h3><div class="flags" style="margin-bottom:18px">${M.redflags.map(f => `<div class="card"><span class="pill">${esc(f.g)}</span><ul style="margin-top:10px">${f.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>
  <div class="vh" style="margin-bottom:10px"><h3 style="margin:0">The mimics</h3><div class="seg" id="kinds">${kinds.map(k => `<button class="chip ${k === kind ? 'on' : ''}" data-k="${esc(k)}">${esc(k)}</button>`).join('')}</div></div>
  <div class="mgrid" id="mg"></div>`;
  app.replaceChildren(v);
  $('#kinds', v).onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; kind = b.dataset.k; v.querySelectorAll('#kinds .chip').forEach(c => c.classList.toggle('on', c === b)); drawMimics(); };
  drawMimics(); drawSpot();
}
function drawMimics() {
  $('#mg').innerHTML = M.mimics.filter(m => kind === 'All' || m.k === kind).map((m, i) => `<article class="card mc view" style="animation-delay:${i * .03}s"><span class="pill">${esc(m.k)}</span><h3 style="margin:8px 0 10px">${esc(m.n)}</h3><dl><dt>Story</dt><dd>${esc(m.h)}</dd><dt>MRI</dt><dd>${esc(m.m)}</dd><dt>Test</dt><dd>${esc(m.t)}</dd><dt>vs MS</dt><dd>${esc(m.vs)}</dd></dl></article>`).join('');
}
function drawSpot() {
  const q = M.spot[spotI % M.spot.length], box = $('#spot');
  box.innerHTML = `<span class="pill">Spot the mimic · ${spotScore.ok} of ${spotScore.n}</span><p class="q">${esc(q.s)}</p><div class="choice">${q.opts.map(o => `<button data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div id="sfb"></div>`;
  box.querySelector('.choice').onclick = e => {
    const b = e.target.closest('[data-o]'); if (!b || box.dataset.done === String(spotI)) return;
    box.dataset.done = String(spotI); spotScore.n++; const right = b.dataset.o === q.a; if (right) spotScore.ok++;
    box.querySelectorAll('[data-o]').forEach(x => x.classList.toggle('right', x.dataset.o === q.a));
    if (!right) b.classList.add('wrong');
    if (!right && window.NSR) NSR.add({m: 'MS', q: q.s, a: q.a, why: q.why});
    $('.pill', box).textContent = `Spot the mimic · ${spotScore.ok} of ${spotScore.n}`;
    $('#sfb').innerHTML = `<div class="fb">${right ? '<b style="color:var(--ok)">Right.</b> ' : `<b>It's ${esc(q.a)}.</b> `}${esc(q.why)}</div><div class="ctl"><button class="btn" id="snext">Next case</button></div>`;
    $('#snext').onclick = () => { NB.push(() => { spotI--; box.dataset.done = ''; drawSpot(); }); spotI++; drawSpot(); };
  };
}

/* ================= Learn ================= */
function learn() {
  const v = document.createElement('section'); v.className = 'view';
  v.innerHTML = `<div class="vh"><div><h2>Learn MS</h2><p class="mute" style="margin:0;max-width:720px">The essentials behind the criteria and the scans.</p></div></div>
  <div class="cards">${M.learn.map(c => `<article class="card lc"><h3>${esc(c.t)}</h3><ul>${c.b.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join('')}</div>
  <div class="card" style="margin-top:16px"><h3>Sources</h3><ul class="small" style="margin:0;padding-left:18px">${M.sources.map(s => `<li style="margin-bottom:6px"><a href="${s.u}" target="_blank" rel="noopener">${esc(s.r)}</a>${s.note ? ` <span class="mute">(${esc(s.note)})</span>` : ''}</li>`).join('')}</ul>
  <p class="small mute" style="margin:10px 0 0">For learning only, not for clinical decisions. Viewer: NiiVue (BSD 2-clause licence).</p></div>`;
  app.replaceChildren(v);
}

route();
})();
