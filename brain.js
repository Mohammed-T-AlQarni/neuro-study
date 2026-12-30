/* Brain study page. Viewer: NiiVue (BSD-2). Head: ICBM 2009c symmetric T1. Labels: CerebrA (CC0). */
(() => {
const B = window.BRAIN;
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const GCOL = {frontal: [110, 195, 255], parietal: [255, 216, 77], temporal: [95, 224, 160], occipital: [255, 111, 159], limbic: [196, 155, 255], deep: [255, 154, 80], stem: [53, 208, 200], csf: [70, 110, 235], visual: [255, 255, 255]};
const ORDER = ['frontal', 'parietal', 'temporal', 'occipital', 'limbic', 'deep', 'stem', 'csf', 'visual'];
const NAMES = [...new Set(Object.values(B.regions).map(r => r.n))];
const MID = ['Optic Chiasm', 'Brainstem', 'Third Ventricle', 'Fourth Ventricle', 'Vermal lobules I-V', 'Vermal lobules VI-VII', 'Vermal lobules VIII-X'];
const title = r => MID.includes(r.n) ? `${r.n} (${r.s === 'R' ? 'right' : 'left'} half)` : `${r.s === 'R' ? 'Right' : 'Left'} ${r.n.toLowerCase()}`;
const byName = n => Object.entries(B.regions).filter(([, r]) => r.n === n);
const regCol = id => { const r = B.regions[id], c = GCOL[r.g], k = (NAMES.indexOf(r.n) % 5 - 2) * 0.09; return c.map(v => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k))))); };
const loadScript = src => new Promise((res, rej) => { if (window.niivue) return res(); const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.body.appendChild(s); });
const fetchB64 = async (url, onp) => { const res = await fetch(url); if (!res.ok) throw new Error(url + ' ' + res.status); const rd = res.body.getReader(); const ch = []; let got = 0; for (;;) { const {done, value} = await rd.read(); if (done) break; ch.push(value); got += value.length; onp && onp(got); } const t = new TextDecoder().decode(await new Blob(ch).arrayBuffer()).trim(); return Uint8Array.from(atob(t), c => c.charCodeAt(0)).buffer; };

let nv = null, nvReady = null, pendingRegion = null;
const PAD = 3;
const st = {plane: 0, labels: true, op: 0.45, iso: null, head3d: false, quiz: null, score: {ok: 0, n: 0}};

/* ---------------- router ---------------- */
const app = $('#app'), NB = window.NSBack || {push() {}, quiet: f => f()};
function route() {
  if (location.hash === '#tools') return location.replace('anat.html#tools');
  const r = (location.hash || '#atlas').slice(1).split('/')[0];
  const known = ['atlas', 'plates', 'learn', 'tools'];
  const k = known.includes(r) ? r : 'atlas', deep = decodeURIComponent((location.hash.split('/')[1] || ''));
  if (k === 'atlas' && deep && byName(deep).length) pendingRegion = deep;
  document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.dataset.r === k && (!a.dataset.f || a.dataset.f === 'brain.html')));
  if (k !== 'atlas' && nv) { /* keep the viewer alive in a detached node so returning is instant */ }
  ({atlas, plates, learn, tools})[k]();
  window.scrollTo({top: 0});
}
window.addEventListener('hashchange', route);

/* ---------------- atlas ---------------- */
let atlasNode = null;
function atlas() {
  if (atlasNode) { app.replaceChildren(atlasNode); if (nv) { requestAnimationFrame(() => { nv.resizeListener?.(); nv.drawScene(); }); } if (pendingRegion) { selectName(pendingRegion); pendingRegion = null; } return; }
  const v = document.createElement('section'); v.className = 'view'; atlasNode = v;
  v.innerHTML = `
  <div class="vh"><div><h2>MRI atlas</h2><p class="mute" style="margin:0;max-width:680px">A real MRI template of the whole head with 51 brain regions per side outlined in colour. Tap anywhere to name what is under the cross, pick a region from the list, or quiz yourself.</p></div></div>
  <div class="stage">
    <div class="viewer">
      <div id="nvwrap"><canvas id="gl"></canvas><div class="mlab" id="mlab">Loading MRI…</div></div>
      <div class="ctl" id="planes">${[['Axial', 0], ['Coronal', 1], ['Sagittal', 2], ['All three', 3], ['3D', 4]].map(([n, k]) => `<button class="chip ${k === 0 ? 'on' : ''}" data-k="${k}">${n}</button>`).join('')}</div>
      <div class="ctl">
        <button class="chip on" id="lbl">Colours on</button>
        <label class="chip" style="cursor:default">Strength <input type="range" id="op" min="0" max="100" value="45" aria-label="Colour strength"></label>
        <button class="chip" id="iso" hidden>Show all regions</button>
        <button class="chip" id="h3" hidden>Show the head</button>
        <button class="chip" id="cut" hidden>Cut open</button>
      </div>
      <p class="small mute" style="margin:10px 4px 0">Radiological view: the patient's right is on your left. Drag on an image to move the cross; in 3D, drag to turn the brain. The template is an average of many adults, so small structures are smoothed.</p>
    </div>
    <aside class="panel">
      <div class="under" id="under"><span class="pill">Tap the image</span><h3>What is under the cross?</h3><p class="small" style="margin:0">The region's name, side, job and what damage there causes show here.</p></div>
      <div class="quiz" id="quiz"></div>
      <input class="search" id="q" type="search" placeholder="Search regions, e.g. hippocampus" aria-label="Search regions">
      <div class="groups" id="groups"></div>
    </aside>
  </div>`;
  app.replaceChildren(v);
  drawGroups(''); drawQuiz();
  $('#q', v).oninput = e => drawGroups(e.target.value.trim().toLowerCase());
  $('#groups', v).onclick = e => { const b = e.target.closest('[data-n]'); if (!b || !nv) return; const mm = nv.frac2mm(nv.scene.crosshairPos), t = $('#mlab').textContent, on = document.querySelector('#groups [data-n].on'); NB.push(() => { moveTo([mm[0], mm[1], mm[2]], t); document.querySelectorAll('#groups [data-n]').forEach(x => x.classList.toggle('on', x === on)); }); selectName(b.dataset.n); };
  $('#planes', v).onclick = e => { const b = e.target.closest('[data-k]'); if (!b || !nv) return; v.querySelectorAll('#planes .chip').forEach(c => c.classList.toggle('on', c === b)); st.plane = +b.dataset.k; nv.setSliceType(st.plane); show3dControls(); applyOverlay(); };
  $('#lbl', v).onclick = e => { st.labels = !st.labels; e.target.classList.toggle('on', st.labels); e.target.textContent = st.labels ? 'Colours on' : 'Colours off'; applyOverlay(); };
  $('#op', v).oninput = e => { st.op = e.target.value / 100; applyOverlay(); };
  $('#iso', v).onclick = () => { const o = st.iso; NB.push(() => { st.iso = o; setLut(); $('#iso').hidden = !o; }); st.iso = null; setLut(); $('#iso', v).hidden = true; };
  $('#h3', v).onclick = e => { st.head3d = !st.head3d; e.target.textContent = st.head3d ? 'Brain only' : 'Show the head'; applyOverlay(); };
  $('#cut', v).onclick = e => { const on = e.target.classList.toggle('on'); e.target.textContent = on ? 'Close the cut' : 'Cut open'; if (on) nv.setClipPlane([0.0, 270, 0]); else nv.setClipPlane([2, 0, 0]); };
  startViewer();
}
function show3dControls() { const is3 = st.plane === 4; $('#h3').hidden = !is3; $('#cut').hidden = !is3; }
let headImg = null, brainImg = null, maskLoading = null;
async function brainOnly(on) {
  const v0 = nv.volumes[0];
  if (!headImg) headImg = v0.img.slice();
  if (on && !brainImg) {
    maskLoading = maskLoading || (async () => {
      const gz = await fetchB64('data/brainmask.b64.txt');
      const bits = new Uint8Array(await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
      const out = headImg.slice();
      for (let i = 0; i < out.length; i++) if (!((bits[i >> 3] >> (i & 7)) & 1)) out[i] = 0;
      brainImg = out;
    })();
    await maskLoading;
  }
  const want = on ? brainImg : headImg;
  if (v0.img !== want) { v0.img = want; nv.updateGLVolume(); }
}
async function applyOverlay() {
  if (!nv || nv.volumes.length < 2) return;
  const is3 = st.plane === 4;
  try { await brainOnly(is3 && !st.head3d); } catch (e) { console.log(e); }
  nv.volumes[1].opacity = st.labels ? (is3 ? Math.max(st.op, 0.75) : st.op) : 0;
  nv.updateGLVolume();
}
function setLut() {
  /* Labels are shifted up by PAD on load: NiiVue nudges value 0 a little way into the colour table,
     so the first PAD entries are kept transparent and the background stays clear. */
  const lut = {R: [], G: [], B: [], A: [], I: [], labels: []};
  for (let i = 0; i <= 102 + PAD; i++) {
    const id = i - PAD, r = id > 0 ? B.regions[id] : null, c = r ? regCol(id) : [0, 0, 0], on = r && (!st.iso || st.iso === r.n);
    lut.R.push(c[0]); lut.G.push(c[1]); lut.B.push(c[2]); lut.A.push(on ? 255 : 0); lut.I.push(i); lut.labels.push(r ? title(r) : '');
  }
  nv.volumes[1].setColormapLabel(lut); nv.updateGLVolume();
}
function startViewer() {
  const lab = $('#mlab');
  nvReady = loadScript('lib/niivue.umd.js').then(async () => {
    nv = new niivue.Niivue({backColor: [0, 0, 0, 1], crosshairColor: [0.95, 0.95, 0.95, 0.9], crosshairWidth: 0.4, crosshairGap: 12, show3Dcrosshair: true, isResizeCanvas: true, isRadiologicalConvention: true, clipPlaneColor: [0, 0, 0, 0]});
    await nv.attachTo('gl');
    const bg = await fetchB64('data/head_t1.b64.txt', g => lab.textContent = `Loading MRI… ${(g / 1048576).toFixed(1)} of 7.6 MB`);
    await nv.loadFromArrayBuffer(bg, 'head.nii.gz');
    nv.volumes[0].cal_min = 22; nv.volumes[0].cal_max = 250;
    lab.textContent = 'Loading labels…';
    const lb = await fetchB64('data/cerebra.b64.txt');
    await nv.loadFromArrayBuffer(lb, 'cerebra.nii.gz');
    { const v1 = nv.volumes[1], im = v1.img; for (let i = 0; i < im.length; i++) if (im[i]) im[i] += PAD; v1.global_max = 102 + PAD; v1.cal_max = 102 + PAD; }
    setLut(); applyOverlay();
    nv.setSliceType(0);
    nv.onLocationChange = () => report();
    lab.textContent = 'Head MRI, regions in colour';
    if (pendingRegion) { selectName(pendingRegion); pendingRegion = null; } else moveTo([-38, -20, 54], 'Left precentral');
  }).catch(err => { lab.textContent = 'The MRI viewer could not start on this device. The plates and links still work.'; console.log(err); });
}
let anim = 0;
function moveTo(mm, label) {
  if (!nv) return; const from = nv.frac2mm(nv.scene.crosshairPos), t0 = performance.now(), id = ++anim;
  if (label) $('#mlab').textContent = label;
  const step = now => { if (id !== anim) return; const k = Math.min(1, (now - t0) / 650), e = 1 - (1 - k) ** 3; nv.scene.crosshairPos = nv.mm2frac([0, 1, 2].map(i => from[i] + (mm[i] - from[i]) * e)); nv.drawScene(); if (k < 1) requestAnimationFrame(step); else report(true); };
  requestAnimationFrame(step);
}
function labelAt() {
  const mm = nv.frac2mm(nv.scene.crosshairPos), vox = nv.volumes[1].mm2vox(mm);
  const v = Math.round(nv.volumes[1].getValue(...vox) || 0); return v > PAD ? v - PAD : 0;
}
let lastId = -1;
function report(force) {
  if (!nv || nv.volumes.length < 2) return;
  const id = labelAt();
  if (st.quiz && st.quiz.waiting) return;
  if (id === lastId && !force) return; lastId = id;
  const u = $('#under'); if (!u) return;
  if (!id) { u.innerHTML = `<span class="pill">No labelled region</span><h3>White matter, skull or fluid outside the brain</h3><p class="small" style="margin:0">This atlas labels grey matter, deep nuclei, the brainstem, cerebellum and ventricles. The white matter between them is left uncoloured.</p>`; return; }
  const r = B.regions[id], inf = B.info[r.n], c = regCol(id);
  u.innerHTML = `<span class="pill" style="background:rgba(${c},.35)">${esc(B.groups[r.g])}</span><h3>${esc(title(r))}</h3>
  <dl class="kv"><dt>Job</dt><dd>${esc(inf.f)}</dd><dt>If damaged</dt><dd>${esc(inf.d)}</dd><dt>Artery</dt><dd>${esc(inf.a)}</dd></dl>
  <div class="ctl"><button class="chip" data-iso="${esc(r.n)}">Show only this</button></div>`;
  u.classList.remove('flash'); void u.offsetWidth; u.classList.add('flash');
  u.querySelector('[data-iso]').onclick = e => { const o = st.iso; NB.push(() => { st.iso = o; setLut(); $('#iso').hidden = !o; }); st.iso = e.target.dataset.iso; setLut(); $('#iso').hidden = false; };
}
function selectName(n, side) {
  const hits = byName(n); if (!hits.length) return;
  const pick = hits.find(([, r]) => r.s === (side || 'L')) || hits[0];
  if (!nv) { pendingRegion = n; return; }
  moveTo(pick[1].mm, title(pick[1]));
  document.querySelectorAll('#groups [data-n]').forEach(b => b.classList.toggle('on', b.dataset.n === n));
}
function drawGroups(q) {
  const g = $('#groups'); if (!g) return;
  g.innerHTML = ORDER.map(k => {
    const list = NAMES.filter(n => B.info[n].g === k && (!q || n.toLowerCase().includes(q) || B.info[n].f.toLowerCase().includes(q)));
    if (!list.length) return '';
    return `<details class="g" ${q || k === 'frontal' ? 'open' : ''}><summary><i class="sw" style="background:rgb(${GCOL[k]})"></i>${esc(B.groups[k])}<span class="small mute" style="margin-left:auto">${list.length}</span></summary><div class="list">${list.map(n => `<button class="chip" data-n="${esc(n)}">${esc(n)}</button>`).join('')}</div></details>`;
  }).join('') || '<p class="small mute">No region matches.</p>';
}
/* quiz: find the region */
const QPOOL = NAMES.filter(n => !['Cerebellum White Matter', 'Inferior Lateral Ventricle', 'Pars Orbitalis', 'Isthmus Cingulate', 'Ventral Diencephalon', 'Accumbens Area', 'Basal Forebrain'].includes(n));
function drawQuiz() {
  const z = $('#quiz'); if (!z) return;
  const s = st.score;
  if (!st.quiz) { z.innerHTML = `<span class="pill">Quiz</span><div class="q">Find it on the MRI</div><p class="small mute" style="margin:0 0 10px">You get a region name. Move the cross onto it in any plane, then press Check. Colours switch off so it is a real test.</p><button class="btn" id="qgo">Start</button>${s.n ? `<span class="small mute" style="margin-left:10px">${s.ok} of ${s.n} so far</span>` : ''}`; $('#qgo').onclick = () => { if (nv) NB.push(() => { const b = $('#qend'); if (b) b.click(); }); newQ(); }; return; }
  const q = st.quiz;
  z.innerHTML = `<span class="pill">Find · ${s.ok} of ${s.n}</span><div class="q">${esc(q.n)}</div><p class="small mute" style="margin:0 0 10px">Either side counts. Hint: ${esc(B.groups[B.info[q.n].g])}.</p>
  <div class="ctl"><button class="btn" id="qck">Check</button><button class="chip" id="qsk">Show me</button><button class="chip" id="qend">Stop</button></div><div id="qfb"></div>`;
  $('#qck').onclick = () => check(false); $('#qsk').onclick = () => check(true); $('#qend').onclick = () => { st.quiz = null; st.labels = true; $('#lbl').classList.add('on'); $('#lbl').textContent = 'Colours on'; applyOverlay(); drawQuiz(); };
}
function newQ() {
  if (!nv) { $('#quiz').insertAdjacentHTML('beforeend', '<p class="small mute">Wait for the MRI to load.</p>'); return; }
  let n; do n = QPOOL[Math.floor(Math.random() * QPOOL.length)]; while (st.quiz && st.quiz.n === n);
  st.quiz = {n}; st.labels = false; st.iso = null; setLut(); $('#lbl').classList.remove('on'); $('#lbl').textContent = 'Colours off'; applyOverlay();
  $('#under').innerHTML = `<span class="pill">Quiz on</span><h3>Region names are hidden</h3><p class="small" style="margin:0">Move the cross, then press Check.</p>`;
  st.quiz.waiting = true; drawQuiz();
}
function check(reveal) {
  const q = st.quiz, id = labelAt(), r = B.regions[id], fb = $('#qfb');
  const right = !reveal && r && r.n === q.n;
  st.score.n++; if (right) st.score.ok++;
  st.quiz.waiting = false;
  st.labels = true; $('#lbl').classList.add('on'); $('#lbl').textContent = 'Colours on';
  st.iso = q.n; setLut(); applyOverlay(); $('#iso').hidden = false;
  if (!right) selectName(q.n); else { lastId = -1; report(true); }
  if (!right && !reveal && window.NSR) NSR.add({m: 'Brain', q: `Find on MRI: ${q.n}`, a: `${q.n} (${B.groups[B.info[q.n].g]})`, why: B.info[q.n].f});
  fb.innerHTML = `<div class="fb">${right ? `<b style="color:var(--ok)">Found it.</b> ` : reveal ? `<b>Here it is.</b> ` : `<b style="color:var(--bad)">Not quite.</b> You were on ${r ? esc(r.n) : 'an unlabelled spot'}. `}${esc(B.info[q.n].f)}</div><div class="ctl"><button class="btn" id="qnx">Next region</button></div>`;
  $('#qnx').onclick = newQ;
  $('#quiz .pill').textContent = `Find · ${st.score.ok} of ${st.score.n}`;
  ['#qck', '#qsk'].forEach(s => $(s).remove());
}

/* ---------------- plates ---------------- */
function plates() {
  const v = document.createElement('section'); v.className = 'view';
  v.innerHTML = `<div class="vh"><div><h2>Anatomy plates</h2><p class="mute" style="margin:0;max-width:680px">Classic drawings from Gray's Anatomy (1918) and an open stained section. Tap a picture to enlarge it; use the buttons to see the same structures on the MRI.</p></div></div>
  <div class="grid">${B.plates.map((p, i) => `<article class="plate" style="animation-delay:${i * 0.04}s"><div class="im" data-i="${i}"><img src="${p.img}" alt="${esc(p.t)}" loading="lazy"></div><div class="tx"><h3>${esc(p.t)}</h3><p class="small" style="margin:0">${esc(p.txt)}</p><div class="ctl" style="margin:0">${p.reg.map(n => `<button class="chip" data-go="${esc(n)}">${esc(n)} on MRI</button>`).join('')}${p.stroke ? `<a class="chip" href="stroke.html">In the stroke module</a>` : ''}</div><div class="src">${esc(p.src)}</div></div></article>`).join('')}</div>`;
  app.replaceChildren(v);
  v.onclick = e => {
    const im = e.target.closest('[data-i]'); if (im) { const p = B.plates[im.dataset.i]; $('#lbimg').src = p.img; $('#lbimg').alt = p.t; $('#lbcap').textContent = `${p.t}. ${p.src}`; $('#lb').classList.add('open'); return; }
    const g = e.target.closest('[data-go]'); if (g) goMri(g.dataset.go);
  };
}
function goMri(n) { pendingRegion = n; location.hash = '#atlas'; }
$('#lbx').onclick = () => $('#lb').classList.remove('open');
$('#lb').onclick = e => { if (e.target.id === 'lb') $('#lb').classList.remove('open'); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#lb').classList.remove('open'); });

/* ---------------- learn ---------------- */
const LEARN = [
  {t: 'The big picture', b: ['The cerebrum has four lobes on each side: frontal (plan and move), parietal (feel and locate), temporal (hear, remember, understand words) and occipital (see).', 'Grey matter is the cortex on the surface and the deep nuclei; white matter is the wiring between them.', 'Below sit the brainstem (cranial nerves, long tracts, breathing, arousal) and the cerebellum (coordination).', 'Left and right are mirror images, but language lives in the dominant hemisphere, the left in almost all right-handers.'], r: ['Precentral', 'Superior Parietal', 'Superior Temporal', 'Pericalcarine']},
  {t: 'Motor pathway', f: ['Precentral gyrus', 'Corona radiata', 'Internal capsule, posterior limb', 'Cerebral peduncle', 'Basis pontis', 'Medullary pyramid', 'Crosses at the decussation', 'Spinal cord'], b: ['Upper motor neurons start in the precentral gyrus, mapped from leg (top and medial) to face (low and lateral).', 'Because the tract crosses in the lower medulla, a lesion above it weakens the opposite body.', 'Upper motor neuron signs: weakness, spasticity, brisk reflexes and an upgoing plantar.'], r: ['Precentral', 'Paracentral', 'Brainstem']},
  {t: 'Sensory pathways', f: ['Receptor', 'Dorsal column or spinothalamic tract', 'Medial lemniscus', 'Thalamus (VPL, VPM)', 'Postcentral gyrus'], b: ['Fine touch, vibration and position travel up the dorsal columns and cross in the medulla as the medial lemniscus.', 'Pain and temperature cross early in the spinal cord and travel in the spinothalamic tract.', 'Both relay in the thalamus before reaching the postcentral gyrus, so a thalamic lesion numbs the whole opposite side.'], r: ['Postcentral', 'Thalamus']},
  {t: 'Visual pathway', f: ['Retina', 'Optic nerve', 'Optic chiasm', 'Optic tract', 'Lateral geniculate (thalamus)', 'Optic radiation', 'Primary visual cortex'], b: ['Nasal fibres cross at the chiasm, so each hemisphere sees the opposite half of the world.', 'Chiasm lesions cause bitemporal hemianopia; anything behind it causes an opposite homonymous hemianopia.', 'Meyer loop runs through the temporal lobe (upper field) and the parietal radiation carries the lower field.', 'The cuneus sees the lower field and the lingual gyrus the upper field.'], r: ['Optic Chiasm', 'Pericalcarine', 'Cuneus', 'Lingual']},
  {t: 'Language', f: ['Superior temporal (Wernicke)', 'Arcuate fasciculus', 'Inferior frontal (Broca)'], b: ['Broca area (pars opercularis and triangularis) produces speech: damage gives slow, effortful speech with good understanding.', 'Wernicke area (posterior superior temporal gyrus) understands speech: damage gives fluent speech that makes little sense.', 'Damage to the link between them (around the supramarginal gyrus) gives conduction aphasia: poor repetition.', 'The angular gyrus handles reading, writing and calculation.'], r: ['Pars Opercularis', 'Superior Temporal', 'Supramarginal', 'Inferior Parietal']},
  {t: 'Basal ganglia', b: ['Caudate and putamen (the striatum) receive input from the cortex; the globus pallidus sends output back through the thalamus.', 'The loops tune movement, habits, motivation and thinking.', 'Too little movement: Parkinson disease (substantia nigra loss). Too much: chorea (caudate, as in Huntington disease) or hemiballismus (subthalamic nucleus).'], r: ['Caudate', 'Putamen', 'Pallidum', 'Ventral Diencephalon']},
  {t: 'Cerebellum', b: ['It works on the same side of the body, because its pathways cross twice.', 'Vermis (midline): trunk, gait and eye movements. Hemispheres: limb coordination.', 'Signs: ataxia, dysmetria on finger-nose testing, intention tremor, nystagmus and slurred speech.'], r: ['Cerebellum Gray Matter', 'Vermal lobules I-V', 'Vermal lobules VIII-X']},
  {t: 'Memory and emotion (limbic system)', f: ['Entorhinal cortex', 'Hippocampus', 'Fornix', 'Mammillary bodies', 'Thalamus', 'Cingulate gyrus'], b: ['The hippocampus stores new memories; bilateral damage leaves old memories but stops new ones (anterograde amnesia).', 'The amygdala tags memories with fear and emotion.', 'The cingulate and insula link feeling, motivation and body state.'], r: ['Hippocampus', 'Amygdala', 'Entorhinal', 'Caudal Anterior Cingulate', 'Insula']},
  {t: 'Ventricles and CSF', f: ['Lateral ventricles', 'Foramina of Monro', 'Third ventricle', 'Cerebral aqueduct', 'Fourth ventricle', 'Subarachnoid space', 'Arachnoid granulations'], b: ['The choroid plexus makes about 500 mL of CSF a day.', 'A block anywhere along the path enlarges the ventricles above it (obstructive hydrocephalus).', 'On T1 MRI, CSF is dark; on T2 it is bright.'], r: ['Lateral Ventricle', 'Third Ventricle', 'Fourth Ventricle']},
  {t: 'Brainstem and cranial nerves', b: ['Midbrain: nerves III and IV. Pons: V, VI, VII and VIII. Medulla: IX, X, XI and XII.', 'A brainstem lesion gives crossed signs: a cranial nerve problem on the side of the lesion with weakness or numbness on the other side of the body.', 'The stroke module has real cross-sections at each level, with their blood supply.'], r: ['Brainstem', 'Fourth Ventricle'], link: 1},
  {t: 'Blood supply', b: ['The anterior cerebral artery feeds the medial frontal and parietal lobes (leg area).', 'The middle cerebral artery feeds most of the outer surface, the insula and, through the lenticulostriate branches, the deep nuclei.', 'The posterior cerebral artery feeds the occipital lobe, inferior temporal lobe and thalamus.', 'The vertebral and basilar arteries feed the brainstem and cerebellum.'], r: ['Paracentral', 'Insula', 'Pericalcarine', 'Thalamus'], link: 1},
];
function learn() {
  const v = document.createElement('section'); v.className = 'view';
  v.innerHTML = `<div class="vh"><div><h2>Learn the systems</h2><p class="mute" style="margin:0;max-width:680px">Short guides to how the main systems run through the brain. Tap a region button to see it on the MRI.</p></div></div>
  <div class="cards">${LEARN.map(c => `<article class="card lc"><h3>${esc(c.t)}</h3>${c.f ? `<div class="flow">${c.f.map(x => `<span>${esc(x)}</span>`).join('<i>→</i>')}</div>` : ''}<ul>${c.b.map(x => `<li>${esc(x)}</li>`).join('')}</ul><div class="ctl" style="margin:0">${c.r.map(n => `<button class="chip" data-go="${esc(n)}">${esc(n)}</button>`).join('')}${c.link ? '<a class="chip" href="stroke.html">Stroke module</a>' : ''}</div></article>`).join('')}</div>`;
  app.replaceChildren(v);
  v.onclick = e => { const g = e.target.closest('[data-go]'); if (g) goMri(g.dataset.go); };
}

/* ---------------- tools ---------------- */
const TOOLS = [
  {n: 'BrainFacts 3D Brain', u: 'https://www.brainfacts.org/3DBrain', k: '3D', d: 'Turn a 3D brain and tap structures for a plain explanation of what each does. From the Society for Neuroscience.'},
  {n: 'Open Anatomy: SPL/NAC brain atlas', u: 'https://openanatomy.org/atlas-pages/atlas-spl-nac-brain.html', k: '3D + MRI', d: 'Harvard\'s labelled 3D brain built from MRI, with hundreds of structures you can switch on and off.'},
  {n: 'EBRAINS siibra-explorer (Julich-Brain, BigBrain)', u: 'https://atlases.ebrains.eu/viewer/', k: '3D + histology', d: 'Microscopic-resolution BigBrain and probability maps of cortical areas. Best for going deep.'},
  {n: 'Allen Human Brain Atlas', u: 'https://human.brain-map.org/', k: 'MRI + histology', d: 'Gene expression across the adult human brain, with MRI and stained sections.'},
  {n: 'Scalable Brain Atlas', u: 'https://scalablebrainatlas.incf.org/', k: '2D atlases', d: 'Many published brain atlases in one viewer, for humans and lab animals.'},
  {n: 'Bassett Collection (Stanford)', u: 'https://lane.stanford.edu/biomed-resources/bassett/index.html', k: 'Dissections', d: 'Classic stereoscopic photographs of real brain dissections.'},
  {n: 'Neuroscience Online (UTHealth)', u: 'https://nba.uth.tmc.edu/neuroscience/', k: 'Textbook', d: 'A free, open neuroscience textbook with clear diagrams of every system.'},
  {n: 'WSU Neuroanatomy labs', u: 'https://learning.medicine.wsu.edu/nervous/neuroanatomy/lab-3', k: 'Lab guides', d: 'Washington State University lab sessions with real specimens and quizzes.'},
  {n: 'NeuroLogic Exam (University of Utah)', u: 'https://neurologicexam.med.utah.edu/adult/html/home_exam.html', k: 'Videos', d: 'Video demonstrations of each part of the neuro exam, normal and abnormal.'},
  {n: 'Radiopaedia', u: 'https://radiopaedia.org/', k: 'Radiology', d: 'Free radiology reference with scrollable real MRI and CT cases and anatomy articles.'},
  {n: 'NiiVue', u: 'https://niivue.com/', k: 'Viewer', d: 'The open-source viewer this page uses. Drop your own MRI file on its demo pages to view it.'},
];
function tools() {
  const v = document.createElement('section'); v.className = 'view';
  v.innerHTML = `<div class="vh"><div><h2>Free online tools</h2><p class="mute" style="margin:0;max-width:680px">The best public brain atlases and references. All open in a new tab and are free to use.</p></div></div>
  <div class="cards">${TOOLS.map(t => `<a class="card tool" href="${t.u}" target="_blank" rel="noopener"><span class="pill" style="align-self:flex-start">${esc(t.k)}</span><h3 style="margin:0">${esc(t.n)}</h3><p class="small" style="margin:0">${esc(t.d)}</p><span class="u">${esc(t.u.replace(/^https:\/\//, ''))}</span></a>`).join('')}</div>
  <div class="card" style="margin-top:16px"><h3>Sources used on this page</h3><ul class="small" style="margin:0;padding-left:18px">
    <li>Head MRI: ICBM 2009c nonlinear symmetric template, McConnell Brain Imaging Centre, Montreal Neurological Institute (Fonov et al. 2011).</li>
    <li>Region labels: CerebrA atlas, CC0 (Manera et al. 2020).</li>
    <li>Viewer: NiiVue, BSD 2-clause licence.</li>
    <li>Plates: Gray's Anatomy of the Human Body (1918), public domain, via Wikimedia Commons. Pons section by Mcstrother after Patrick J. Lynch, CC BY 3.0.</li>
    <li>Region notes written for this site as a study aid; check a textbook for detail. Not for clinical decisions.</li></ul></div>`;
  app.replaceChildren(v);
}

route();
})();
