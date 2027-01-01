/* Anatomy and physiology: 3D map, brainstem slices, spinal cord, pathways, physiology, tools. */
(() => {
const A = window.ANAT, B = window.BRAIN, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const app = $('#app'), KEY = 'an:v1', NB = window.NSBack || {push() {}, once() {}};
let S = {quiz: {ok: 0, n: 0}, seen: {}}; try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const sysOf = k => (A.K[k] || [0, 'other'])[1], colOf = k => A.SYS[sysOf(k)].c, nameOf = k => (A.K[k] || [A.N[k] || k])[0];
let BS = null, CD = null;
const getBS = async () => BS || (BS = await (await fetch('data/bs.json')).json());
const getCD = async () => CD || (CD = await (await fetch('data/cord.json')).json());
const seen = k => { S.seen[k] = 1; save(); };
let stop = null; /* clean-up for the open view */

/* ---------------- router ---------------- */
const VIEWS = {body, stem, cord, paths, phys: () => window.PHYS.view(app), tools};
function route() {
  const [k, a, b] = (location.hash || '#body').slice(1).split('/').map(decodeURIComponent), v = VIEWS[k] ? k : 'body';
  $$('.nav a').forEach(x => x.classList.toggle('on', x.dataset.r === v && x.dataset.f === 'anat.html'));
  if (stop) { stop(); stop = null; }
  scrollTo({top: 0}); Promise.resolve(VIEWS[v](a, b)).then(r => { if (typeof r === 'function') stop = r; }).catch(e => { console.error(e); app.innerHTML = `<div class="card"><h3>This part did not load</h3><p class="mute">Check your connection and reload the page.</p></div>`; });
}
const setHash = h => history.replaceState(history.state, '', '#' + h);
const head = (t, p, right = '') => `<div class="vh"><div><h2>${t}</h2><p class="mute" style="margin:0">${p}</p></div>${right}</div>`;

/* ---------------- slice drawings (published plates with the authors' outlines) ---------------- */
const W = 1400;
function halfSvg(o, side, sel, opt = {}) {
  const H = W / o.ar, bb = o.bb[side], x = bb[0] * W, y = bb[1] * H, w = (bb[2] - bb[0]) * W, h = (bb[3] - bb[1]) * H, seenK = {};
  const shapes = o.L.filter(l => l[1] === side).map(l => { const [k, , cx, cy, lw, lh, p] = l, on = sel.includes(k), c = colOf(k);
    if (p) { let d = ''; for (let i = 0; i < p.length; i += 2) d += (i ? 'L' : 'M') + (p[i] * W).toFixed(1) + ' ' + (p[i + 1] * H).toFixed(1); seenK[k] = 1; return `<path class="rg${on ? ' on' : ''}${k === opt.cur ? ' cur' : ''}" data-k="${esc(k)}" d="${d}Z" style="--c:${c}"/>`; }
    return `<ellipse class="rg pt${on ? ' on' : ''}${k === opt.cur ? ' cur' : ''}" data-k="${esc(k)}" cx="${cx * W}" cy="${cy * H}" rx="${lw * W / 2 + 13}" ry="${lh * H / 2 + 11}" style="--c:${c}"/>`; }).join('');
  const cover = opt.hide ? o.L.filter(l => l[1] === side).map(l => `<rect class="cov" x="${(l[2] - l[4] / 2) * W - 6}" y="${(l[3] - l[5] / 2) * H - 5}" width="${l[4] * W + 12}" height="${l[5] * H + 10}" rx="6"/>`).join('') : '';
  return {w, h, svg: `<svg class="slice" viewBox="${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" role="img" aria-label="${side ? 'Fibre' : 'Cell'} stain, slice ${o.n}"><image href="img/bs/p${String(o.n).padStart(2, '0')}.webp" width="${W}" height="${H}"/>${cover}${shapes}</svg>`};
}
function sliceHtml(o, sel, sides = [1, 0], opt) { const p = sides.map(s => halfSvg(o, s, sel, opt)); const hm = Math.max(...p.map(q => q.h));
  return `<div class="halves n${sides.length}">${p.map((q, i) => `<figure style="flex:${(q.w / hm).toFixed(3)} 1 0;aspect-ratio:${q.w.toFixed(0)}/${hm.toFixed(0)}">${q.svg}<figcaption>${sides[i] ? 'Fibres stained blue' : 'Cells stained violet'}</figcaption></figure>`).join('')}</div>`; }
const bsCredit = 'Coulombe et al. 2021, Front Neuroanat 15:627656, CC BY 4.0. One half of the brainstem, midline on the left, back of the brainstem at the top.';

/* cord slice */
function cordSvg(seg, sel, opt = {}) {
  const c = CD.lv[seg]; if (!c) return '';
  const low = CSEG.indexOf(seg) > CSEG.indexOf('T6'), of = i => { for (const k in A.CT) if (A.CT[k].i.includes(i)) return k === 'cu' && low ? 'gr' : k; return null; };
  const shp = Object.entries(c.r).map(([i, ps]) => { i = +i; const k = of(i); if (!k) return ''; const side = i % 2 ? 'R' : 'L', cu = opt.cur === k, on = cu || sel === '*' || sel.includes(k), cut = opt.cut && opt.cut[side].has(k);
    return ps.map(p => { let d = ''; for (let j = 0; j < p.length; j += 2) d += (j ? 'L' : 'M') + p[j] + ' ' + p[j + 1]; return `<path class="cr${on ? ' on' : ''}${cu ? ' cur' : ''}${cut ? ' cut' : ''}" data-k="${k}" data-s="${side}" d="${d}Z" style="--c:${A.SYS[A.CT[k].s].c}"/>`; }).join(''); }).join('');
  return `<svg class="slice cordsl" viewBox="${opt.vb || '40 0 512 420'}" role="img" aria-label="Spinal cord MRI at ${seg}"><image href="img/cord/${seg}.webp" width="${CD.w}" height="${CD.h}"/>${shp}</svg>`;
}
const CSEG = ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', ...Array.from({length: 12}, (_, i) => 'T' + (i + 1)), 'L1', 'L2', 'L3', 'L4', 'L5', 'S1', 'S2', 'S3', 'S4', 'S5'];
const card = (k, o = {}) => { const e = A.K[k]; return `<div class="under"><span class="pill" style="background:${colOf(k)};color:#0b0b0c">${esc(A.SYS[sysOf(k)].n)}</span><h3>${esc(nameOf(k))}</h3>${e ? `<dl class="kv"><dt>Job</dt><dd>${esc(e[2])}</dd><dt>If damaged</dt><dd>${esc(e[3])}</dd></dl>` : '<p class="small mute" style="margin:0">Outlined in the atlas. Rarely tested at the bedside.</p>'}${o.more || ''}</div>`; };

/* ---------------- 3D map ---------------- */
const LOBE = {frontal: '#8fb8d8', parietal: '#e3cd83', temporal: '#8fceaa', occipital: '#dd93b0', limbic: '#b9a4dd'};
const hex = h => [1, 3, 5].map(i => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2));
const DEEP = {thalamus: ['Thalamus', '#e0a458'], caudate: ['Caudate', '#79b8e8'], putamen: ['Putamen', '#6fcf9f'], pallidum: ['Pallidum', '#c0a3ee'], hippocampus: ['Hippocampus', '#ee8f86'], amygdala: ['Amygdala', '#f1d071'], accumbens: ['Accumbens Area', '#9aa8b8']};
const stemPart = z => z > -19 ? 'Midbrain' : z > -46 ? 'Pons' : 'Medulla';
const STEMC = {Midbrain: '#e3b061', Pons: '#7fb5df', Medulla: '#e08a80'};
const BUND = [['CC', 'Corpus callosum', 'Joins the two hemispheres. Cutting it disconnects them: each hand acts without the other hemisphere knowing.', '#e8e8ee'], ['AF_L', 'Arcuate fasciculus (left)', 'Joins the language areas. Damage: poor repetition (conduction aphasia).', '#ffd166'], ['UF_L', 'Uncinate fasciculus (left)', 'Joins the front of the temporal lobe to the orbitofrontal cortex: naming and emotion.', '#8be28b'], ['C_FP_L', 'Cingulum (left)', 'Runs over the corpus callosum: attention and memory.', '#ff9ecb'], ['CST', 'Corticospinal tract', 'Voluntary movement. See Pathways.', '#ff6f61'], ['ML', 'Medial lemniscus and thalamic radiation', 'Touch, vibration and position. See Pathways.', '#4fb0ff'], ['OR', 'Optic radiation', 'From the lateral geniculate to the visual cortex. Its lower loop carries the upper field.', '#c9a7ff'], ['AR', 'Acoustic radiation', 'From the medial geniculate to Heschl gyrus.', '#7fe0e6'], ['MCP', 'Middle cerebellar peduncle', 'Cortex to cerebellum, by way of the pontine nuclei.', '#45d199'], ['SCP', 'Superior cerebellar peduncle', 'Cerebellar output.', '#a4e06a']];
const FOC = [
  {k: 'all', n: 'Whole nervous system', c: [0, -30, -228], h: 690, d: [-1, .75, .12], t: 'Brain, brainstem and spinal cord at true scale. Tap any part, or pick a level to go into.'},
  {k: 'brain', n: 'Cerebral cortex', c: [0, -18, 12], h: 182, d: [-1, .35, .3], t: 'Coloured by lobe. Tap a gyrus to learn its job.'},
  {k: 'deep', n: 'Deep nuclei', c: [0, -10, 0], h: 120, d: [-.8, .8, .35], t: 'Basal ganglia, thalamus, hippocampus and amygdala inside a glass brain.'},
  {k: 'white', n: 'White matter', c: [0, -20, 10], h: 180, d: [-1, .5, .35], t: 'The big fibre bundles, averaged from diffusion MRI of 1,065 people.'},
  {k: 'vent', n: 'Ventricles', c: [0, -20, 5], h: 130, d: [-1, .4, .2], t: 'CSF: lateral ventricles, third ventricle, aqueduct, fourth ventricle.'},
  {k: 'cereb', n: 'Cerebellum', c: [0, -55, -32], h: 130, d: [-.6, -1, .25], t: 'Works for the same side of the body. Three peduncles tie it to the brainstem.'},
  {k: 'stem', n: 'Brainstem', c: [0, -32, -34], h: 100, d: [-.8, 1, .1], t: 'Midbrain, pons and medulla. Tap one, then open its real slices.'},
  {k: 'cn', n: 'Cranial nerves', c: [0, -22, -24], h: 105, d: [-.35, 1, -.35], t: 'The nerves that open tractography can follow: II, III, V, VII and VIII.'},
  {k: 'cord', n: 'Spinal cord', c: [0, -46, -300], h: 520, d: [-1, .5, .1], t: '45 cm long, no wider than a finger. Tracts are coloured; grey matter is inside.'}];
let cns = null, cnsHost = null;
async function stage3d(host, msg) {
  cnsHost = cnsHost || Object.assign(document.createElement('div'), {className: 'glhost'}); host.prepend(cnsHost);
  if (!cns) { msg.textContent = 'Loading the 3D model'; await CNS3D.load(f => { msg.textContent = `Loading the 3D model ${Math.round(f * 100)}%`; }); cns = CNS3D.make(cnsHost); }
  msg.remove(); return cns;
}
function shell(o = {}) { /* glass brain and cord as a backdrop */
  const g = cns; if (o.cortex !== 0) g.glass('cortex', '#cfd6e4', o.a ?? .012, o.r ?? .3); if (o.cbl !== 0) g.glass('cerebellum', '#cfd6e4', .012, .28); if (o.stem !== 0) g.glass('brainstem', '#e8ecf5', .04, .5); if (o.cord !== 0) g.glass('cord', '#e8ecf5', .06, .5);
}
const cordCols = keys => keys.forEach(k => A.CT[k].i.forEach(i => cns.solid('c' + i, A.SYS[A.CT[k].s].c)));
function setFocus(k) {
  const g = cns; foc0 = k; g.clear(); const cbl = f => CBL ? g.paintV('cerebellum', i => hex(f(CBK(CBL[i])))) : g.solid('cerebellum', '#c9bba8'), cbCol = id => (CBI[id.slice(2)] || [])[2] || '#c9bba8';
  const lob = (l) => { const r = B.regions[l]; return hex(r ? LOBE[r.g] || '#a8a8b0' : '#a8a8b0'); };
  const stemPaint = () => g.paint('brainstem', (_, x, y, z) => hex(STEMC[stemPart(z)]));
  const deep = () => Object.entries(DEEP).forEach(([d, [, c]]) => { g.solid(d + '_L', c); g.solid(d + '_R', c); });
  if (k === 'all') { g.paint('cortex', lob); cbl(() => '#c9bfb2'); stemPaint(); g.solid('cord', '#ece6da'); }
  if (k === 'brain') { g.paint('cortex', lob); cbl(() => '#8d8d94'); g.solid('brainstem', '#7c7c84'); }
  if (k === 'deep') { shell({cord: 0}); deep(); }
  if (k === 'white') { shell({cord: 0, r: .22}); BUND.forEach(([b, , , c]) => ['', '_L', '_R'].forEach(s => { if (CNS3D.man.trk[b + s]) g.lines(b + s, c, b === 'CC' ? .09 : .17); })); }
  if (k === 'vent') { shell({cord: 0}); g.solid('ventricles', '#6fa8ff'); g.solid('thalamus_L', '#7d7d86'); g.solid('thalamus_R', '#7d7d86'); }
  if (k === 'cereb') { shell({cbl: 0, stem: 0, cord: 0, r: .16}); cbl(cbCol); g.solid('brainstem', '#9a9aa3'); [['SCP', '#a4e06a'], ['MCP', '#45d199'], ['ICP_L', '#7fe0e6'], ['ICP_R', '#7fe0e6']].forEach(([a, c]) => g.lines(a, c, .22)); }
  if (k === 'stem') { shell({stem: 0, cord: 0, r: .12}); stemPaint(); g.solid('cord', '#ece6da'); g.solid('thalamus_L', '#777780'); g.solid('thalamus_R', '#777780'); }
  if (k === 'cn') { shell({stem: 0, cord: 0, r: .16}); stemPaint(); g.solid('chiasm', '#e9e9ef'); [['CNII', '#c9a7ff'], ['CNIII', '#ffd166'], ['CNV', '#ff9e6d'], ['CNVII', '#8be28b'], ['CNVIII', '#7fe0e6']].forEach(([a, c]) => { g.lines(a + '_L', c, .5); g.lines(a + '_R', c, .5); }); }
  if (k === 'cord') { shell({cord: 0, r: .2}); g.glass('cord', '#ffffff', .05, .35); g.solid('cordgm', '#d9d9df'); cordCols(['lcs', 'gr', 'cu', 'st', 'vsc']); }
  const f = FOC.find(x => x.k === k); g.look(f.c, f.h, f.d);
}
const REGN = {Midbrain: ['Top of the brainstem. Cranial nerves III and IV, the red nucleus, the substantia nigra and the colliculi.', 'Third nerve palsy on one side with weakness on the other.', 5], Pons: ['Middle of the brainstem. Cranial nerves V, VI, VII and VIII, and the bridge to the cerebellum.', 'Gaze palsy, facial weakness, facial numbness, with weakness on the other side of the body.', 21], Medulla: ['Bottom of the brainstem. Cranial nerves IX, X, XI and XII, breathing and blood pressure. Both great crossings, sensory and motor, happen here.', 'Hoarse voice and dysphagia (lateral) or tongue deviation (medial), with signs on the other side of the body.', 33]};
/* ---------------- what can be clicked in 3D: outline, name, highlight ---------------- */
const CBN = [null, 'LI–IV', 'RI–IV', 'LV', 'RV', 'LVI', 'VVI', 'RVI', 'LCrus I', 'VVI', 'RCrus I', 'LCrus II', 'VVII', 'RCrus II', 'LVIIB', 'VVII', 'RVIIB', 'LVIIIA', 'VVIII', 'RVIIIA', 'LVIIIB', 'VVIII', 'RVIIIB', 'LIX', 'VIX', 'RIX', 'LX', 'VX', 'RX'];
const CBI = { /* name, lobe, colour, job, if damaged, artery */
  'I–IV': ['Lobules I to IV', 'Anterior lobe', '#e9c46a', 'Leg and trunk movement on the same side; gait.', 'Broad-based gait and clumsy legs. Long-term alcohol hits this part first.', 'Superior cerebellar artery'],
  V: ['Lobule V', 'Anterior lobe', '#f0a868', 'Arm and hand movement on the same side.', 'Same-side arm ataxia and overshooting.', 'Superior cerebellar artery'],
  VI: ['Lobule VI', 'Posterior lobe', '#8ecae6', 'Hand, face and speech movement, and planning.', 'Slurred speech and same-side limb ataxia.', 'Superior cerebellar artery'],
  'Crus I': ['Crus I', 'Posterior lobe', '#b8a9e3', 'Thinking and language, working with the opposite frontal lobe.', 'Poor planning, word finding and attention with little ataxia (cerebellar cognitive affective syndrome).', 'Superior cerebellar artery and PICA'],
  'Crus II': ['Crus II', 'Posterior lobe', '#9d8fd6', 'Thinking and social reasoning, working with the opposite frontal and temporal lobes.', 'Cognitive and emotional change with little ataxia.', 'PICA'],
  VIIB: ['Lobule VIIB', 'Posterior lobe', '#c6d8a8', 'Attention and working memory.', 'Few bedside signs alone.', 'PICA'],
  VIIIA: ['Lobule VIIIA', 'Posterior lobe', '#8fceaa', 'A second map of the body for movement.', 'Mild same-side limb ataxia that often recovers well.', 'PICA'],
  VIIIB: ['Lobule VIIIB', 'Posterior lobe', '#6fbf96', 'A second map of the body for movement.', 'Mild same-side limb ataxia that often recovers well.', 'PICA'],
  IX: ['Lobule IX (tonsil)', 'Posterior lobe', '#dd93b0', 'Balance and smooth eye movement.', 'Imbalance and nystagmus. Swelling pushes the tonsils through the foramen magnum and presses on the medulla.', 'PICA'],
  X: ['Lobule X (flocculus)', 'Flocculonodular lobe', '#ee8f86', 'Balance and steady gaze, wired straight to the vestibular nuclei.', 'Nystagmus, vertigo and falls.', 'AICA'],
  Vermis: ['Vermis', 'Midline', '#ece2cf', 'Trunk, head and eye movements.', 'Truncal ataxia: the patient sways when sitting, while the limbs can be normal.', 'Superior cerebellar artery above, PICA below']};
const CBK = l => { const n = CBN[l]; return n ? n[0] === 'V' ? 'V:Vermis' : n[0] + ':' + n.slice(1) : ''; };
const TRC = {MCP: ['Middle cerebellar peduncle', 'Cerebellum', '#45d199', 'Carries cortex signals into the cerebellum, through the pons. The biggest of the three.', 'Same-side limb ataxia. A favourite place for MS lesions.'],
  SCP: ['Superior cerebellar peduncle', 'Cerebellum', '#a4e06a', 'The main way out: from the dentate nucleus to the opposite red nucleus and thalamus.', 'Coarse tremor and ataxia.'],
  ICP: ['Inferior cerebellar peduncle', 'Cerebellum', '#7fe0e6', 'Brings in position sense from the cord, and balance and inferior olive signals.', 'Same-side ataxia, as in the lateral medullary syndrome.'],
  CNII: ['Optic nerve (II)', 'Cranial nerve', '#c9a7ff', 'Sight, and the way in for the pupil light reflex.', 'Blind or blurred eye with a relative afferent pupil defect.'],
  CNIII: ['Oculomotor nerve (III)', 'Cranial nerve', '#ffd166', 'Moves the eye up, in and down, lifts the lid, narrows the pupil.', 'Eye down and out, drooping lid. A large pupil means pressure from outside: think of an aneurysm.'],
  CNV: ['Trigeminal nerve (V)', 'Cranial nerve', '#ff9e6d', 'Feeling from the face; chewing.', 'Numb face, lost corneal reflex, jaw drifts to the weak side.'],
  CNVII: ['Facial nerve (VII)', 'Cranial nerve', '#8be28b', 'Face movement, taste from the front of the tongue, tears and saliva.', 'Half the face weak, forehead included.'],
  CNVIII: ['Vestibulocochlear nerve (VIII)', 'Cranial nerve', '#7fe0e6', 'Hearing and balance.', 'Hearing loss, tinnitus and vertigo on one side.']};
BUND.forEach(([k, n, t, c]) => { const q = k.replace(/_[LR]$/, ''); if (!TRC[q]) TRC[q] = [n.replace(' (left)', ''), 'Fibre bundle', c, t, '']; });
let CBL = null; const getCBL = async () => CBL || (CBL = Uint8Array.from(await (await fetch('data/cblobes.json')).json(), c => c.charCodeAt(0) - 48));
const VENTOF = (x, a, z) => z < -14 && Math.abs(x) < 16 && a < -24 ? 3 : Math.abs(x) < 5 && z < 12 ? 2 : 1;
const isPart = {}; /* vertex lists for one region, cached */
function labsOf(k) { /* a string or number label for every vertex of a mesh, and where to cut it exactly */
  if (labsOf[k]) return labsOf[k]; const g = cns.geo(k), n = g.attributes.position.count, y = g.attributes.position.array; let L = null, cuts = null;
  if (k === 'cortex') { const q = {}, nm = {}; let c = 1; for (const l in B.regions) { const r = B.regions[l], id = r.s + ':' + r.n; nm[id] = nm[id] || c++; q[l] = nm[id]; } L = Uint16Array.from(g.userData.lab, l => q[l] || 0); L.names = Object.fromEntries(Object.entries(nm).map(([a, b]) => [b, a])); }
  if (k === 'cerebellum' && CBL) { const nm = {}; let c = 1; L = Uint16Array.from(CBL, l => { const id = CBK(l); return nm[id] = nm[id] || c++; }); L.names = Object.fromEntries(Object.entries(nm).map(([a, b]) => [b, a])); }
  if (k === 'brainstem') { L = new Uint16Array(n); for (let i = 0; i < n; i++) { const z = y[i * 3 + 1]; L[i] = z > -19 ? 1 : z > -46 ? 2 : 3; } L.names = {1: 'Midbrain', 2: 'Pons', 3: 'Medulla'}; cuts = [-19, -46]; }
  if (k === 'cord') { const E = CSEG.map(s => CNSSEG[s]), b = E.slice(1).map((e, i) => (e[1] + E[i][0]) / 2); L = new Uint16Array(n); for (let i = 0; i < n; i++) { const z = y[i * 3 + 1]; let j = 0; while (j < b.length && z < b[j]) j++; L[i] = j + 1; } L.names = Object.fromEntries(CSEG.map((s, i) => [i + 1, s])); cuts = b; }
  if (k === 'ventricles') { L = new Uint8Array(n); for (let i = 0; i < n; i++) L[i] = VENTOF(y[i * 3], -y[i * 3 + 2], y[i * 3 + 1]); L.names = {1: 'Lateral Ventricle', 2: 'Third Ventricle', 3: 'Fourth Ventricle'}; }
  return labsOf[k] = L && {L, cuts};
}
/* where to hang a name: the middle of the part of a region that can be seen from outside. Areas buried in a fold or facing the other hemisphere get no name until selected */
function anchors(ks) {
  const key = ks.join('+'); if (anchors[key]) return anchors[key]; const C = ks.includes('cortex') ? [0, 10, 18] : [0, -32, 56], NB = 72, bin = (x, y, z) => { const R = Math.hypot(x, y, z) || 1; return [Math.min(NB / 2 - 1, Math.floor(Math.acos(y / R) / Math.PI * NB / 2)) * NB + Math.min(NB - 1, Math.floor((Math.atan2(z, x) + Math.PI) / 2 / Math.PI * NB)), R]; }, mx = new Float32Array(NB * NB / 2), out = {};
  const each = f => ks.forEach(k => { const g = cns.geo(k), p = g.attributes.position.array; for (let i = 0; i < p.length; i += 3) f(k, i, p[i], p[i + 1], p[i + 2], ...bin(p[i] - C[0], p[i + 1] - C[1], p[i + 2] - C[2])); });
  each((k, i, x, y, z, b, R) => { if (R > mx[b]) mx[b] = R; });
  each((k, i, x, y, z, b, R) => { const e = labsOf(k); if (!e || !e.L[i / 3]) return; const id = k + '|' + e.L[i / 3], o = out[id] || (out[id] = {all: 0, m: 0, c: [0, 0, 0], v: []}); o.all++; if (R > mx[b] * .955) { o.m++; o.c[0] += x; o.c[1] += y; o.c[2] += z; o.v.push(i, k); } });
  for (const id in out) { const o = out[id], src = o.m ? o : null; if (!src) { o.p = null; continue; } const c = o.c.map(x => x / o.m); let b = 0, bk = '', bd = 1e9; for (let j = 0; j < o.v.length; j += 2) { const p = cns.geo(o.v[j + 1]).attributes.position.array, i = o.v[j], d = Math.hypot(p[i] - c[0], p[i + 1] - c[1], p[i + 2] - c[2]); if (d < bd) { bd = d; b = i; bk = o.v[j + 1]; } } const p = cns.geo(bk).attributes.position.array; o.p = new T3.Vector3(p[b], p[b + 1], p[b + 2]); o.n = new T3.Vector3(p[b] - C[0], p[b + 1] - C[1], p[b + 2] - C[2]).normalize(); o.few = o.m < 45 || o.m / o.all < .14; delete o.v; }
  return anchors[key] = out;
}
function anchorOf(k, id) { const key = k + '|' + id; if (isPart[key]) return isPart[key]; const {L} = labsOf[k], p = cns.geo(k).attributes.position.array, c = [0, 0, 0]; let m = 0, b = 0, bd = 1e9; for (let i = 0; i < L.length; i++) if (L[i] === id) { m++; for (let d = 0; d < 3; d++) c[d] += p[i * 3 + d]; } c.forEach((_, d) => { c[d] /= m || 1; });
  for (let i = 0; i < L.length; i++) if (L[i] === id) { const d = Math.hypot(p[i * 3] - c[0], p[i * 3 + 1] - c[1], p[i * 3 + 2] - c[2]); if (d < bd) { bd = d; b = i; } } return isPart[key] = {p: new T3.Vector3(p[b * 3], p[b * 3 + 1], p[b * 3 + 2]), n: null, m}; }
const SHORT = {'Rostral Middle Frontal': 'Middle frontal (front)', 'Caudal Middle Frontal': 'Middle frontal (back)', 'Transverse Temporal': 'Heschl gyrus', 'Pericalcarine': 'Primary visual', 'Precentral': 'Precentral (motor)', 'Postcentral': 'Postcentral (sensory)', 'Accumbens Area': 'Accumbens'};
const partName = (k, nm) => { if (k === 'cortex') { const n = nm.slice(2); return SHORT[n] || n[0] + n.slice(1).toLowerCase(); } if (k === 'cerebellum') { const n = nm.slice(2); return CBI[n] ? CBI[n][0] : n; } return nm; };
/* targets: {id, n: name, seam: [mesh, label] | hull: [meshes] | trk: [tracts], card(): html} */
const DEEPN = new Set([...Object.values(DEEP).map(d => d[0]), 'Basal Forebrain', 'Ventral Diencephalon']);
function explorer(g, host, o) { /* o: {tell(html, name), step(f), names} */
  let T = {}, sel = null, hov = null, names = o.names !== false; const box = document.createElement('div'); box.className = 'tags'; host.appendChild(box);
  const add = t => { T[t.id] = t; return t; }, sideW = s => s === 'L' ? 'Left ' : s === 'R' ? 'Right ' : '';
  const kv = (pill, col, h, a, b, art, more = '') => `<div class="under"><span class="pill"${col ? ` style="background:${col};color:#0b0b0c"` : ''}>${esc(pill)}</span><h3>${esc(h)}</h3><dl class="kv"><dt>Job</dt><dd>${esc(a)}</dd>${b ? `<dt>If damaged</dt><dd>${esc(b)}</dd>` : ''}${art ? `<dt>Artery</dt><dd>${esc(art)}</dd>` : ''}</dl>${more}</div>`;
  const reg = (n, s) => { const d = B.info[n]; return kv(B.groups[d.g], '', sideW(s) + (s ? n.toLowerCase() : n), d.f, d.d, d.a, `<div class="seg" style="margin-top:14px"><a class="chip" href="brain.html#atlas/${encodeURIComponent(n)}">See it on MRI</a></div>`); };
  function scan() { /* read the scene and list everything that can be clicked */
    T = {}; g.deco.clear(); box.innerHTML = ''; const P = g.parts, solid = k => P[k] && !P[k].userData.glass;
    if (solid('cortex')) { const {L} = labsOf('cortex'); g.seamInto(g.deco, 'cortex', L, .75, 0x0b0b0e, .8, 'cx'); for (const i in L.names) { const nm = L.names[i], n = nm.slice(2); if (B.info[n] && LOBE[B.info[n].g] && !DEEPN.has(n)) add({id: 'cx:' + nm, n: partName('cortex', nm), full: sideW(nm[0]) + n.toLowerCase(), seam: ['cortex', +i], card: () => reg(n, nm[0])}); } }
    if (solid('cerebellum') && CBL) { const {L} = labsOf('cerebellum'); g.seamInto(g.deco, 'cerebellum', L, foc0 === 'cereb' ? .6 : .7, 0x0b0b0e, .85, 'cb' + foc0); for (const i in L.names) { const nm = L.names[i], c = CBI[nm.slice(2)]; if (c) add({id: 'cb:' + nm, n: c[0], full: nm[0] === 'V' ? c[0] : sideW(nm[0]) + c[0].replace(/^[LV](?=[a-z])/, x => x.toLowerCase()), seam: ['cerebellum', +i], card: () => kv(c[1], c[2], nm[0] === 'V' ? c[0] : sideW(nm[0]) + c[0].replace(/^L(?=o)/, 'l'), c[3], c[4], c[5])}); } }
    if (solid('brainstem')) { const {L, cuts} = labsOf('brainstem'); g.seamInto(g.deco, 'brainstem', L, .7, 0x0b0b0e, .85, 'bs', cuts); g.hullInto(g.deco, 'brainstem', .35, 0xffffff, .5); [1, 2, 3].forEach(i => { const p = L.names[i], r = REGN[p]; add({id: 'bs:' + p, n: p, full: p, seam: ['brainstem', i], card: () => `<div class="under"><span class="pill" style="background:${STEMC[p]};color:#0b0b0c">Brainstem</span><h3>${p}</h3><dl class="kv"><dt>What is here</dt><dd>${r[0]}</dd><dt>If damaged</dt><dd>${r[1]}</dd></dl><div class="seg" style="margin-top:14px"><a class="btn" href="anat.html#stem/${r[2]}">Open its real slices</a></div></div>`}); }); }
    if (solid('cord')) { const {L, cuts} = labsOf('cord'); g.seamInto(g.deco, 'cord', L, .55, 0x0b0b0e, .85, 'cd', cuts); CSEG.forEach((s, i) => add({id: 'sg:' + s, n: s, full: 'Segment ' + s, seam: ['cord', i + 1], card: () => { const e = A.SEG[s]; return `<div class="under"><span class="pill">Spinal cord</span><h3>Segment ${s}</h3><dl class="kv"><dt>Moves</dt><dd>${e[0]}</dd><dt>Feels</dt><dd>${e[1]}</dd>${e[2] ? `<dt>Reflex</dt><dd>${e[2]}</dd>` : ''}</dl><div class="seg" style="margin-top:14px"><a class="btn" href="anat.html#cord/${s}">Open this slice</a></div></div>`; }})); }
    Object.keys(P).filter(solid).forEach(k => { const m = k.match(/^([a-z]+)_([LR])$/), s = m && m[2], d = m && DEEP[m[1]];
      if (d) { g.hullInto(g.deco, k, .45, 0xffffff, .55); add({id: 'dp:' + k, n: d[0].replace(' Area', ''), full: sideW(s) + d[0].replace(' Area', '').toLowerCase(), hull: [k], card: () => reg(d[0], s)}); }
      if (k === 'chiasm') { g.hullInto(g.deco, k, .35, 0xffffff, .55); add({id: 'dp:chiasm', n: 'Optic chiasm', full: 'Optic chiasm', hull: [k], card: () => reg('Optic Chiasm', '')}); }
      if (k === 'ventricles') { g.hullInto(g.deco, k, .45, 0xffffff, .55); [['Lateral Ventricle', [18, -30, 22]], ['Third Ventricle', [0, -8, 0]], ['Fourth Ventricle', [0, -46, -32]]].forEach(([n, p], j) => add({id: 'vt:' + n, n: n[0] + n.slice(1).toLowerCase(), full: n[0] + n.slice(1).toLowerCase(), hull: [k], part: j + 1, at: g.V(p), card: () => reg(n, '')})); } });
    CORDK.forEach(k => { const ms = A.CT[k].i.map(i => 'c' + i).filter(solid); if (!ms.length) return; add({id: 'ct:' + k, n: A.CT[k].n.replace(' (anterolateral system)', ''), full: A.CT[k].n, hull: ms, card: () => `<div class="under"><span class="pill" style="background:${A.SYS[A.CT[k].s].c};color:#0b0b0c">${A.SYS[A.CT[k].s].n}</span><h3>${A.CT[k].n}</h3><dl class="kv"><dt>Job</dt><dd>${A.CT[k].t}</dd><dt>If cut</dt><dd>${A.CT[k].x}</dd></dl><div class="seg" style="margin-top:14px"><a class="chip" href="anat.html#cord">Open the slices</a></div></div>`}); });
    const seenT = {}; Object.keys(P).filter(k => k.startsWith('t:')).forEach(k => { const t = k.slice(2), q = t.replace(/_[LR]$/, ''), c = TRC[q]; if (!c) return; const e = seenT[q] || (seenT[q] = add({id: 'tr:' + q, n: c[0], full: c[0], trk: [], card: () => kv(c[1], c[2], c[0], c[3], c[4], '')})); e.trk.push(t); P[k].userData.op = P[k].userData.op || P[k].material.opacity; });
    const big = ['cortex', 'cerebellum'].filter(solid), AN = big.length ? anchors(big) : {};
    Object.values(T).forEach(t => { if (o.only && !o.only.includes(t.id)) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'tag'; b.textContent = t.n; b.dataset.id = t.id; b.tabIndex = -1; t.el = b; box.appendChild(b); t.w = b.offsetWidth; t.h = b.offsetHeight;
      if (!t.at) { if (t.seam) { const q = AN[t.seam.join('|')], a = q && q.p ? q : anchorOf(t.seam[0], t.seam[1]); t.at = a.p; t.nm = a.n; t.m = a.m; t.few = q ? q.few || !q.p : big.length > 0 && foc0 !== 'all' && t.id.startsWith('bs:'); } else if (t.hull) { const q = cns.geo(t.hull[0]); q.boundingSphere || q.computeBoundingSphere(); t.at = q.boundingSphere.center.clone(); if (t.id.startsWith('ct:')) t.at.y = -190 - CORDK.indexOf(t.id.slice(3)) * 14; } else if (t.trk) { t.at = g.trkMid(t.trk[0]); t.few = solid('cerebellum'); } } });
  }
  const paintSel = (grp, t, strong) => { grp.clear(); if (!t) return; const col = strong ? 0xffe14d : 0xffffff;
    if (t.seam) { const {L, cuts} = labsOf(t.seam[0]), key = t.id + strong, on = isPart['on' + t.id] || (isPart['on' + t.id] = Uint8Array.from(L, x => x === t.seam[1] ? 1 : 0)), big = t.seam[0] === 'cord' ? .8 : t.seam[0] === 'brainstem' ? 1.2 : 1.5; g.seamInto(grp, t.seam[0], on, strong ? big : big * .7, col, 1, key, cuts); g.fillInto(grp, t.seam[0], on, 0xffffff, strong ? .3 : .16); }
    if (t.hull) t.hull.forEach(k => { const on = t.part ? isPart['on' + t.id] || (isPart['on' + t.id] = Uint8Array.from(labsOf(k).L, x => x === t.part ? 1 : 0)) : undefined; g.hullInto(grp, k, strong ? 1.3 : .8, col, 1, on); g.fillInto(grp, k, on || null, 0xffffff, strong ? .24 : .13); });
    if (t.trk && !strong) t.trk.forEach(k => g.linesInto(grp, k, 0xffffff, .16)); };
  const lines = () => { const any = sel && T[sel] && T[sel].trk; Object.values(T).filter(t => t.trk).forEach(t => t.trk.forEach(k => { const m = g.parts['t:' + k]; if (m) m.material.opacity = !any ? m.userData.op : t.id === sel ? Math.min(.85, m.userData.op * 2.6) : m.userData.op * .5; })); if (any) T[sel].trk.forEach(k => g.linesInto(g.mk, k, 0xffffff, .14)); const cb = g.parts.cerebellum; if (cb && !cb.userData.glass) { const thin = any && foc0 === 'cereb'; cb.material.transparent = thin; cb.material.opacity = thin ? .28 : 1; cb.material.depthWrite = !thin; cb.material.needsUpdate = true; } };
  function pick(id) { sel = id && T[id] ? id : null; paintSel(g.mk, sel && T[sel], true); lines(); place(); g.redraw(); return !!sel; }
  function place() { /* names: nearest the camera first, never on top of each other */
    if (!box.isConnected) return; const W = host.clientWidth, H = host.clientHeight, cam = g.cam.position, put = [], hide = t => { if (t.vis) { t.el.style.visibility = ''; t.vis = 0; } };
    const L = Object.values(T).filter(t => t.el && t.at), rank = t => t.id === sel ? -1e6 : t.id === hov ? -1e5 : -(t.m || 500) + (t.nm ? 0 : -4000);
    L.sort((a, b) => rank(a) - rank(b)); let n = 0; const cap = W < 520 ? 9 : 26;
    for (const t of L) { const on = t.id === sel || t.id === hov; if (!on && (!names || t.few || n >= cap)) { hide(t); continue; }
      if (t.nm && !on && t.nm.dot(cam.clone().sub(t.at).normalize()) < .3) { hide(t); continue; }
      const [x, y, z] = g.project(t.at), w = t.w || (t.w = t.el.offsetWidth) || 60, h = t.h || 24; if (z > 1 || x < 0 || x > W || y < 0 || y > H) { hide(t); continue; }
      const bx = Math.max(4, Math.min(W - w - 4, x - w / 2)), by = Math.max(4, Math.min(H - h - 4, y - h / 2)); if (!on && put.some(q => bx < q[0] + q[2] + 5 && bx + w + 5 > q[0] && by < q[1] + q[3] + 4 && by + h + 4 > q[1])) { hide(t); continue; }
      put.push([bx, by, w, h]); n++; if (!t.vis) { t.el.style.visibility = 'visible'; t.vis = 1; } t.el.style.transform = `translate(${bx.toFixed(1)}px,${by.toFixed(1)}px)`; t.el.classList.toggle('on', t.id === sel); t.el.style.zIndex = on ? 3 : 1; }
  }
  const idOf = h => { if (!h) return null; if (h.line) { const q = h.k.slice(2).replace(/_[LR]$/, ''); return TRC[q] ? 'tr:' + q : null; }
    if (h.k === 'cortex' || h.k === 'cerebellum' || h.k === 'brainstem' || h.k === 'cord') { const e = labsOf(h.k); if (!e) return null; const nm = e.L.names[e.L[h.v]]; return ({cortex: 'cx:', cerebellum: 'cb:', brainstem: 'bs:', cord: 'sg:'})[h.k] + nm; }
    if (h.k === 'ventricles') return 'vt:' + labsOf('ventricles').L.names[VENTOF(h.mm[0], h.mm[1], h.mm[2])]; if (h.k === 'chiasm') return 'dp:chiasm';
    if (/^c\d/.test(h.k)) { const i = +h.k.slice(1); return 'ct:' + CORDK.find(x => A.CT[x].i.includes(i)); } return 'dp:' + h.k; };
  const el = g.el; let dn = null, raf = 0, ev = null;
  const choose = id => { if (id && T[id]) o.step(id); };
  const pd = e => { dn = [e.clientX, e.clientY]; if (hov) { hov = null; g.hv.clear(); g.redraw(); } }, pu = e => { if (dn && Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) < 6) choose(idOf(g.pick(e))); dn = null; };
  const setHov = id => { if (id === hov) return; hov = id; paintSel(g.hv, id && id !== sel ? T[id] : null, false); el.style.cursor = id ? 'pointer' : ''; g.redraw(); };
  const pm = e => { if (e.pointerType === 'touch' || e.buttons) return; ev = e; if (!raf) raf = setTimeout(() => { raf = 0; if (el.isConnected) { const id = idOf(g.pick(ev, true)); setHov(id && T[id] ? id : null); } }, 45); }, pl = () => setHov(null);
  el.addEventListener('pointerdown', pd); el.addEventListener('pointerup', pu); el.addEventListener('pointermove', pm); el.addEventListener('pointerleave', pl);
  box.onclick = e => { const b = e.target.closest('.tag'); if (b) choose(b.dataset.id); }; box.onpointerover = e => { const b = e.target.closest('.tag'); if (b && e.pointerType !== 'touch') setHov(b.dataset.id); };
  g.after = place;
  /* turn the model so a part chosen from a list faces the reader */
  function face(id, f) { const t = T[id]; if (!t || !t.at || !t.seam) return; const c = g.V(f.c), n = (t.nm ? t.nm.clone() : t.at.clone().sub(c).normalize()), cam = g.eye.sub(t.at).normalize(); if (n.dot(cam) > .5 && !t.few) return; const d = g.V(f.d).normalize(), v = n.multiplyScalar(1.5).add(new T3.Vector3(Math.sign(n.x) * Math.abs(d.x) * .4, Math.max(.1, d.y) * .4, d.z * .4)); g.look(f.c, f.h, [v.x, -v.z, v.y], 900); }
  return {scan, pick, face, get: id => T[id], ids: () => Object.keys(T), get sel() { return sel; }, names(v) { names = v; place(); g.redraw(); }, dispose() { clearTimeout(raf); el.removeEventListener('pointerdown', pd); el.removeEventListener('pointerup', pu); el.removeEventListener('pointermove', pm); el.removeEventListener('pointerleave', pl); el.style.cursor = ''; g.after = null; g.mk.clear(); g.hv.clear(); box.remove(); }};
}
let foc0 = 'all';
async function body(foc, a3) {
  foc = FOC.some(f => f.k === foc) ? foc : 'all';
  app.innerHTML = `<section class="view">${head('The nervous system in 3D', 'Real anatomy: brain and brainstem from an averaged MRI, spinal cord from the PAM50 atlas, fibres from diffusion MRI. Every outlined part can be clicked. Drag to turn, pinch or scroll to zoom.')}
  <div class="stage wide"><div><div class="gl" id="gl"><p class="glmsg" id="glm"></p><div class="mlab" id="lab" hidden></div><button class="chip on nmb" id="nmb">Names</button></div></div>
  <div class="panel"><div class="foc" role="tablist" aria-label="Go into">${FOC.map(f => `<button class="chip" data-f="${f.k}">${f.n}</button>`).join('')}</div><div id="info"></div></div></div>
  <p class="src" style="margin-top:14px">Brain: ICBM 2009c template (Fonov 2011) with CerebrA labels (Manera 2020). Cerebellar lobules: Diedrichsen 2009, CC BY. Cord: PAM50 (De Leener 2018). Fibres: HCP1065 population tractography (Yeh 2022, CC BY-SA 4.0). The two templates share one coordinate system, so brain and cord join without being moved.</p></section>`;
  const g = await stage3d($('#gl'), $('#glm')); if (!$('#info')) return;
  await getCBL(); if (!$('#info')) return;
  const info = $('#info'), lab = $('#lab'); let sel3 = null;
  const tell = (h, l) => { info.innerHTML = h; lab.hidden = true; };
  const X = explorer(g, $('#gl'), {step: id => choose(id)}); let intro = '';
  const open3 = (id, turn) => { sel3 = id; const t = X.get(id); X.pick(id); if (turn && t) X.face(id, FOC.find(x => x.k === foc)); if (t) { tell(t.card() + `<button class="chip" id="unsel" style="margin-top:12px">Clear selection</button>`, t.full); setHash(`body/${foc}/${encodeURIComponent(id)}`); } else { tell(intro); setHash('body/' + foc); } chips(); };
  const choose = (id, turn) => { const o = sel3, k0 = foc; if (id === o) return; NB.push(() => { if (foc !== k0) go(k0); open3(o); }); open3(id, turn); };
  const chips = () => $$('[data-t3]', info).forEach(x => x.classList.toggle('on', x.dataset.t3 === sel3));
  const go = k => { foc = k; sel3 = null; setHash('body/' + k); $$('.foc .chip').forEach(b => b.classList.toggle('on', b.dataset.f === k)); setFocus(k); X.scan(); X.pick(null); const f = FOC.find(x => x.k === k);
    const more = {all: `<div class="seg"><a class="btn" href="#paths">Follow a pathway</a></div>`, brain: `<div class="legend">${Object.entries(LOBE).map(([a, c]) => `<span><i class="sw" style="background:${c}"></i>${esc(B.groups[a])}</span>`).join('')}</div><div class="seg" style="margin-top:14px"><a class="btn" href="brain.html#atlas">See it on MRI</a></div>`,
      deep: `<div class="seg">${Object.entries(DEEP).map(([k, [n, c]]) => `<button class="chip" data-t3="dp:${k}_L"><i class="sw" style="background:${c}"></i>${n.replace(' Area', '')}</button>`).join('')}</div>`,
      white: `<div class="seg">${BUND.map(([b, n, , c]) => `<button class="chip" data-t3="tr:${b.replace(/_[LR]$/, '')}"><i class="sw" style="background:${c}"></i>${n.replace(' (left)', '')}</button>`).join('')}</div>`,
      vent: `<div class="flow">${['Lateral ventricles', 'Third ventricle', 'Aqueduct', 'Fourth ventricle', 'Around the brain and cord'].map(x => `<span>${x}</span>`).join('<i>→</i>')}</div><p class="small" style="margin:12px 0 0">A block anywhere enlarges what is above it.</p>`,
      cereb: `<p class="small mute" style="margin:0 0 8px">Lobules</p><div class="seg">${Object.entries(CBI).map(([k, c]) => `<button class="chip" data-t3="cb:${k === 'Vermis' ? 'V' : 'L'}:${k}"><i class="sw" style="background:${c[2]}"></i>${c[0].replace('Lobules ', '').replace('Lobule ', '')}</button>`).join('')}</div><p class="small mute" style="margin:14px 0 8px">Peduncles, the way in and out</p><div class="seg">${['SCP', 'MCP', 'ICP'].map(k => `<button class="chip" data-t3="tr:${k}"><i class="sw" style="background:${TRC[k][2]}"></i>${TRC[k][0].split(' ')[0]}</button>`).join('')}</div><p class="small mute" style="margin:14px 0 0">Each half works for the same side of the body.</p>`,
      stem: `<div class="seg">${Object.keys(REGN).map(r => `<button class="chip" data-t3="bs:${r}"><i class="sw" style="background:${STEMC[r]}"></i>${r}</button>`).join('')}</div>`,
      cn: `<div class="seg">${['CNII', 'CNIII', 'CNV', 'CNVII', 'CNVIII'].map(k => `<button class="chip" data-t3="tr:${k}"><i class="sw" style="background:${TRC[k][2]}"></i>${TRC[k][0].replace(' nerve', '')}</button>`).join('')}</div>`,
      cord: `<div class="seg">${['lcs', 'gr', 'cu', 'st', 'vsc'].map(x => `<button class="chip" data-t3="ct:${x}"><i class="sw" style="background:${A.SYS[A.CT[x].s].c}"></i>${A.CT[x].n.replace(' (anterolateral system)', '')}</button>`).join('')}</div><div class="seg" style="margin-top:14px"><a class="btn" href="#cord">Open the slices</a></div>`}[k];
    intro = `<div class="under"><h3 style="margin-top:0">${f.n}</h3><p>${f.t}</p>${more}</div>`; tell(intro); };
  $('.foc').onclick = e => { const b = e.target.closest('[data-f]'); if (!b || (b.dataset.f === foc && !sel3)) return; const o = sel3, k0 = foc; NB.push(() => { go(k0); if (o) open3(o); }); go(b.dataset.f); };
  info.onclick = e => { const b = e.target.closest('[data-t3]'); if (b) return choose(b.dataset.t3, true); if (e.target.closest('#unsel')) choose(null); };
  $('#nmb').onclick = e => { const on = e.currentTarget.classList.toggle('on'); X.names(on); NB.skip && NB.skip(); };
  go(foc); if (a3 && X.get(a3)) open3(a3, true);
  return () => X.dispose();
}

/* ---------------- brainstem slices ---------------- */
const GN = {motor: 'Motor, descending', touch: 'Touch, ascending', pain: 'Pain, ascending', cereb: 'Cerebellar', cn: 'Cranial nerves', sense: 'Hearing, balance', other: 'Other'};
async function stem(a, b) {
  await getBS(); let n = Math.min(45, Math.max(1, parseInt(a) || 33)), [b0, c0] = (b || '').split('~'), sel = b0 ? b0.split('+').filter(x => x[0] !== '*') : [], grp = new Set(b0 ? b0.split('+').filter(x => x[0] === '*').map(x => x.slice(1)) : []), cur = c0 || (sel.length === 1 ? sel[0] : null), both = matchMedia('(min-width:700px)').matches, qz = null, timer = null;
  app.innerHTML = `<section class="view">${head('Brainstem, slice by slice', '45 real slices of one human brainstem, from the top of the midbrain down to the spinal cord. Colour a whole group, then tap any part inside it to read about it. The colours stay until you clear them.')}
  <div class="stage wide"><div><div class="lvl" id="lvl" role="tablist" aria-label="Level">${A.LV.map((l, i) => `<button data-i="${i}" title="${esc(l.n)}"><b>${l.part}</b>${['Top', 'Upper', 'Lower', 'Upper', 'Mid', 'Lower', 'Junction', 'Upper', 'Lower', 'Crossing'][i]}</button>`).join('')}</div>
    <div class="grps" id="gr" role="group" aria-label="Colour a whole group">${Object.entries(A.SYS).map(([k, v]) => `<button class="chip" data-g="${k}"><i class="sw" style="background:${v.c}"></i>${GN[k]}</button>`).join('')}</div>
    <div class="slicebox" id="sl"></div>
    <div class="scrub"><button class="chip" id="pv" aria-label="Slice above">▲ Up</button><input type="range" id="rg" min="1" max="45" step="1" aria-label="Slice"><button class="chip" id="nx" aria-label="Slice below">▼ Down</button><button class="chip" id="pl">Play</button></div>
    <div class="ctl"><button class="chip" id="bt">Cells and fibres</button><button class="chip" id="qz">Quiz me</button><button class="chip" id="cl">Clear colours</button></div>
    <p class="src" style="margin-top:12px">${bsCredit}</p></div>
  <div class="panel" id="side"></div></div>
  <h2 style="margin-top:44px">The same parts on a real specimen</h2><p class="mute" style="max-width:62ch">Dissection photographs. The numbers are printed on the photo.</p><div class="surf">${A.SURF.map(s => `<article class="card"><img src="${s.img}" alt="${esc(s.n)}" loading="lazy"><div><h3>${s.n}</h3><ol>${s.L.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${s.extra ? `<p class="small mute">${s.extra}</p>` : ''}</div></article>`).join('')}</div><p class="src" style="margin-top:12px">Photographs: John A. Beal, LSU Health Shreveport, CC BY 2.5, via Wikimedia Commons.</p></section>`;
  const sl = $('#sl'), side = $('#side'), rg = $('#rg');
  const lvOf = () => A.LV.find(l => n >= l.a && n <= l.b);
  const range = k => { const v = BS.filter(o => o.L.some(l => l[0] === k)).map(o => o.n); return [Math.min(...v), Math.max(...v)]; };
  const pathsOf = k => A.PATHS.filter(p => p.st.some(s => s.bs && s.bs[1].includes(k)));
  const lit = o => [...new Set(o.L.map(l => l[0]))].filter(k => sel.includes(k) || (A.K[k] && grp.has(sysOf(k))));
  function draw() {
    const o = BS[n - 1], l = lvOf(); $$('#gr [data-g]').forEach(b => b.classList.toggle('on', grp.has(b.dataset.g))); sl.innerHTML = sliceHtml(o, qz ? [] : lit(o), both || qz ? [1, 0] : [1], {hide: !!qz, cur: qz ? null : cur}) + `<div class="where"><img src="img/bs/k/${String(n).padStart(2, '0')}.webp" alt="Position of this slice"><span>Slice ${n} of 45</span></div>`;
    rg.value = n; $$('#lvl button').forEach((b, i) => b.classList.toggle('on', A.LV[i] === l)); $('#bt').classList.toggle('on', both);
    if (!qz) { { const q = [...[...grp].map(x => '*' + x), ...sel].join('+'); setHash('stem/' + n + (q || cur ? '/' + encodeURIComponent(q + (cur ? '~' + cur : '')) : '')); } panel(); }
    [n - 1, n + 1].forEach(m => { if (m > 0 && m < 46) new Image().src = `img/bs/p${String(m).padStart(2, '0')}.webp`; });
  }
  function panel() {
    const o = BS[n - 1], l = lvOf(), ks = [...new Set(o.L.map(x => x[0]))], by = Object.keys(A.SYS).map(s => [s, ks.filter(k => A.K[k] && sysOf(k) === s)]).filter(x => x[1].length), rest = ks.filter(k => !A.K[k]), litK = lit(o);
    let top = `<div class="under"><span class="pill">${l.part}</span><h3>${esc(l.n)}</h3><ul class="tight">${l.see.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${l.syn ? `<p class="fb" style="margin-bottom:0">${esc(l.syn)} <a href="stroke.html#brainstem">Stroke module</a></p>` : ''}</div>`;
    if (cur) { const k = cur, r = range(k), here = ks.includes(k), pp = pathsOf(k); top = card(k, {more: `<p class="small mute" style="margin:12px 0 0">${here ? '' : 'Not on this slice. '}Labelled on slices ${r[0]} to ${r[1]}.</p><div class="seg" style="margin-top:12px">${here ? '' : `<button class="chip" data-n="${Math.max(r[0], Math.min(r[1], n))}">Go to it</button>`}${pp.map(p => `<a class="chip" href="#paths/${p.k}">${esc(p.n)}</a>`).join('')}</div>`}); }
    side.innerHTML = top + `<div class="card"><h3>On this slice</h3>${by.map(([s, v]) => `<div class="kgrp"><p><i class="sw" style="background:${A.SYS[s].c}"></i>${A.SYS[s].n}</p><div class="seg">${v.map(k => `<button class="chip${k === cur ? ' on' : litK.includes(k) ? ' lit' : ''}" style="--c:${colOf(k)}" data-k="${esc(k)}">${esc(nameOf(k))}</button>`).join('')}</div></div>`).join('')}${rest.length ? `<details class="g" style="margin-top:10px"><summary>Smaller nuclei (${rest.length})</summary><div class="list">${rest.map(k => `<button class="chip${k === cur ? ' on' : litK.includes(k) ? ' lit' : ''}" data-k="${esc(k)}">${esc(nameOf(k))}</button>`).join('')}</div></details>` : ''}</div>`;
  }
  const mem = t => { const o = [n, [...sel], both, new Set(grp), cur], f = () => { halt(); qz = null; [n, sel, both, grp, cur] = o; draw(); }; t ? NB.once(t, f) : NB.push(f); };
  const setN = m => { m = Math.min(45, Math.max(1, m)); if (m === n && !qz) return draw(); n = m; draw(); };
  const halt = () => { clearInterval(timer); timer = null; const p = $('#pl'); if (p) p.textContent = 'Play'; };
  /* tapping a part never hides the others: it joins the colours and becomes the one described; tapping it again only closes its card */
  const hit = k => { if (cur === k) { cur = null; return; } cur = k; if (!sel.includes(k) && !(A.K[k] && grp.has(sysOf(k)))) sel.push(k); };
  function ask(first) { if (first) mem();
    const lv = A.LV[Math.floor(Math.random() * A.LV.length)]; n = Math.min(lv.b, Math.max(lv.a, lv.best + Math.round(Math.random() * 2 - 1)));
    const o = BS[n - 1], pool = o.L.filter(l => l[6] && A.K[l[0]] && !['tfp', 'Pn'].includes(l[0])), k = pool[Math.floor(Math.random() * pool.length)][0]; qz = {k, done: 0}; draw();
    side.innerHTML = `<div class="quiz"><span class="pill">Quiz ${S.quiz.n ? `${S.quiz.ok} of ${S.quiz.n} right so far` : ''}</span><p class="q">Tap the ${esc(nameOf(k).replace(/^[A-Z](?=[a-z])/, c => c.toLowerCase()))}</p><p class="small mute">${esc(lv.n)}. Printed names are covered. Fibre tracts are on the blue slice, nuclei on the violet one.</p><div id="qf"></div><div class="seg"><button class="chip" id="qs">Show me</button><button class="chip" id="qe">End quiz</button></div></div>`;
    if (first && innerWidth < 900 && !document.documentElement.classList.contains('onstage')) side.scrollIntoView({block: 'nearest'});
  }
  const reveal = (ok, k2) => { if (qz.done) return; qz.done = 1; S.quiz.n++; if (ok) S.quiz.ok++; save(); const k = qz.k; $$(`.rg[data-k="${CSS.escape(k)}"]`, sl).forEach(e => e.classList.add('on')); $$('.cov', sl).forEach(e => e.remove());
    if (!ok) window.NSR && NSR.add({m: 'Anatomy', q: `Brainstem: what does the ${nameOf(k)} do, and what if it is damaged?`, a: A.K[k][2], why: 'If damaged: ' + A.K[k][3]});
    $('#qf').innerHTML = `<div class="fb"><b>${ok ? 'Right.' : k2 ? `That is the ${esc(nameOf(k2))}.` : 'Here it is.'}</b> ${esc(A.K[k][2])} If damaged: ${esc(A.K[k][3])}</div><button class="btn" id="qn" style="margin:12px 0">Next</button>`; $('#qs').hidden = true; };
  sl.onclick = e => { const r = e.target.closest('.rg'); if (!r) return; const k = r.dataset.k; if (qz) { reveal(k === qz.k, k); return; } mem(); hit(k); draw(); };
  sl.addEventListener('wheel', e => { if (!e.ctrlKey && Math.abs(e.deltaY) > 20 && !qz && e.shiftKey) { e.preventDefault(); mem('s'); setN(n + Math.sign(e.deltaY)); } }, {passive: false});
  side.onclick = e => { const k = e.target.closest('[data-k]'), m = e.target.closest('[data-n]'); if (m) { mem(); return setN(+m.dataset.n); } if (e.target.id === 'qn') return ask(); if (e.target.id === 'qs') return reveal(false); if (e.target.id === 'qe') { qz = null; return draw(); } if (k) { mem(); hit(k.dataset.k); draw(); } };
  $('#gr').onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; mem(); qz = null; const g = b.dataset.g; if (grp.has(g)) { grp.delete(g); if (cur && sysOf(cur) === g && !sel.includes(cur)) cur = null; } else grp.add(g); draw(); };
  $('#lvl').onclick = e => { const x = e.target.closest('[data-i]'); if (x) { mem(); halt(); qz = null; setN(A.LV[x.dataset.i].best); } };
  rg.oninput = () => { mem('s'); halt(); qz = null; setN(+rg.value); }; $('#pv').onclick = () => { if (n > 1) mem(); halt(); qz = null; setN(n - 1); }; $('#nx').onclick = () => { if (n < 45) mem(); halt(); qz = null; setN(n + 1); };
  $('#pl').onclick = () => { if (timer) return halt(); mem(); qz = null; if (n === 45) n = 1; $('#pl').textContent = 'Pause'; timer = setInterval(() => { if (n >= 45) return halt(); setN(n + 1); }, 750); };
  $('#bt').onclick = () => { mem(); both = !both; draw(); }; $('#cl').onclick = () => { if (sel.length || grp.size || cur || qz) mem(); sel = []; grp = new Set(); cur = null; qz = null; draw(); }; $('#qz').onclick = () => { halt(); ask(1); };
  const key = e => { if (/INPUT|SELECT/.test(e.target.tagName)) return; if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); mem('k'); qz = null; setN(n + (e.key === 'ArrowDown' ? 1 : -1)); } };
  addEventListener('keydown', key); draw(); seen('stem');
  return () => { halt(); removeEventListener('keydown', key); };
}

/* ---------------- spinal cord ---------------- */
function deficits(seg, cut) { /* what is lost on each side of the body, from the regions cut on each side */
  const i = CSEG.indexOf(seg), arm = i <= CSEG.indexOf('T1'), legLv = i >= CSEG.indexOf('L1'), has = (s, k) => cut[s].has(k), O = {L: 'R', R: 'L'}, out = {L: [], R: []}, both = k => has('L', k) && has('R', k);
  for (const s of ['L', 'R']) { const o = O[s], r = out[s];
    if (has(s, 'vh')) r.push(['motor', `Flaccid weakness, wasting and lost reflexes at ${seg}` + (A.SEG[seg][0] !== 'Trunk' ? ` (${A.SEG[seg][0].toLowerCase()})` : '')]);
    if (has(s, 'lcs')) r.push(['motor', `Spastic weakness, brisk reflexes and upgoing plantar ${arm ? 'in the arm (below the level) and leg' : 'in the leg'}`]);
    if (has(s, 'gr') || has(s, 'cu')) { const g = has(s, 'gr'), c = has(s, 'cu') && i <= CSEG.indexOf('T6'); r.push(['touch', `Loss of vibration and position ${g && c ? `below ${seg}` : g ? 'in the leg and lower trunk' : 'in the arm and upper trunk'}`]); }
    if (has(o, 'st')) r.push(['pain', `Loss of pain and temperature from about ${CSEG[Math.min(i + 2, 29)]} down`]);
    if (has(s, 'dh')) r.push(['pain', `Loss of pain and temperature in the ${seg} skin area`]);
    if (both('iz') && !(has(o, 'st') && has(s, 'dh'))) r.push(['pain', `Band of lost pain and temperature around ${seg}; touch is spared`]);
    if (has(s, 'vsc') && !has(s, 'lcs')) r.push(['cereb', 'Limb ataxia']);
    if (i <= CSEG.indexOf('T1') && (has(s, 'ret') || has(s, 'iz') && has(s, 'vh'))) r.push(['other', 'Horner syndrome possible (small pupil, ptosis)']);
  }
  const all = [], n = s => cut[s].size;
  if (both('lcs') && (both('ret') || both('st'))) all.push('Bladder, bowel and sexual function are affected.');
  if (i <= 4 && n('L') > 6 && n('R') > 6) all.push('Breathing is at risk: the diaphragm is supplied by C3, C4 and C5.');
  if (i >= CSEG.indexOf('S2')) all.push('This is the conus: early bladder and bowel trouble with saddle numbness.');
  return {out, all};
}
const CORDK = Object.keys(A.CT).filter(k => A.CT[k].i.length);
async function cord(a, b) {
  await getCD(); const [s0, c0] = (b || '').split('~'); let seg = A.SEG[a] ? a : 'C6', sel = b ? s0.split('+').filter(k => A.CT[k]) : '*', cur = c0 && A.CT[c0] ? c0 : null, mode = 'read', cut = {L: new Set(), R: new Set()};
  const lvl = CNSSEG, y = z => (-z - 66.8) / 495 * 100;
  app.innerHTML = `<section class="view">${head('Spinal cord, level by level', 'Real averaged MRI of the human cord. Pick a level on the left, tap a region to name it, then switch to “Cut the cord” and see what the patient loses.', '<div class="bigtog" role="group" aria-label="Mode"><button data-m="read" class="on">Read the slice</button><button data-m="cut">Cut the cord</button></div>')}
  <div class="cordstage"><div class="sag" id="sag"><img src="img/cord/sag.webp" alt="Side view MRI of the spine">${CSEG.map(s => `<button data-s="${s}" style="top:${y(lvl[s][1]).toFixed(2)}%;height:${((lvl[s][1] - lvl[s][0] + .5) / 495 * 100).toFixed(2)}%" aria-label="Segment ${s}"><span>${s}</span></button>`).join('')}</div>
  <div><div class="slicebox dark" id="cs"></div><div class="ctl" id="cc"></div><p class="src" style="margin-top:12px">MRI and tract outlines: PAM50 template and white matter atlas, Spinal Cord Toolbox (De Leener 2018, Lévy 2015). Front of the cord at the top. As on any MRI, the patient’s left is on your right. The atlas stretches one tract map over all levels, so treat borders below the neck as approximate.</p></div>
  <div class="panel" id="side"></div></div>
  <div id="extra"></div></section>`;
  const cs = $('#cs'), side = $('#side');
  const gset = v => v === '*' ? '*' : v === '0' ? [] : CORDK.filter(k => A.CT[k].d === v), gsel = () => ['*', 'up', 'down', 'grey', '0'].find(v => String(gset(v)) === String(sel)), hit = k => { if (cur === k) { cur = null; return; } cur = k; if (sel !== '*' && !sel.includes(k)) sel = CORDK.filter(x => x === k || sel.includes(x)); };
  function draw() {
    if (mode === 'cut' && !CD.lv[seg]) seg = 'L3';
    setHash('cord/' + seg); $$('#sag button').forEach(b => b.classList.toggle('on', b.dataset.s === seg));
    const has = !!CD.lv[seg], i = CSEG.indexOf(seg);
    if (has) cs.innerHTML = cordSvg(seg, mode === 'cut' ? [] : sel, {cut: mode === 'cut' ? cut : null, cur: mode === 'cut' ? null : cur}) + `<span class="mlab">${seg}</span><span class="ori t">Front</span><span class="ori l">Patient’s right</span><span class="ori r">Patient’s left</span>`;
    else if (/^(L4|L5|S1|S2)$/.test(seg)) cs.innerHTML = `<img class="hi" src="img/cord/x${seg}.webp" alt="Human spinal cord at ${seg}, 4.7 tesla MRI"><span class="mlab">${seg} · 4.7 tesla</span><span class="ori t">Front</span>`;
    else cs.innerHTML = `<div class="nomri"><p><b>${seg}</b></p><p class="mute">No open slice exists for the tip of the cord. S2 is the closest: mostly grey matter with a thin white rim.</p></div>`;
    $('#cc').innerHTML = mode === 'cut' ? A.CORDSYN.map(x => `<button class="chip" data-y="${x.k}">${x.n}</button>`).join('') + '<button class="chip" data-y="none">Heal</button>' : [['*', 'All tracts'], ['up', 'Ascending'], ['down', 'Descending'], ['grey', 'Grey matter'], ['0', 'Plain MRI']].map(([k, t]) => `<button class="chip${k === gsel() ? ' on' : ''}" data-a="${k}">${t}</button>`).join('');
    const e = A.SEG[seg], ctx = `<div class="under"><span class="pill">${i < 8 ? 'Cervical' : i < 20 ? 'Thoracic' : i < 25 ? 'Lumbar' : 'Sacral'}</span><h3>Segment ${seg}</h3><dl class="kv"><dt>Moves</dt><dd>${e[0]}</dd><dt>Feels</dt><dd>${e[1]}</dd>${e[2] ? `<dt>Reflex</dt><dd>${e[2]}</dd>` : ''}<dt>Shape</dt><dd>${i < 3 ? 'Oval, lots of white matter.' : i < 9 ? 'Wide oval: big anterior horns for the arm.' : i < 21 ? 'Small and round, thin H, lateral horn for sympathetic output.' : i < 24 ? 'Round again, fat grey matter for the leg.' : 'Mostly grey matter, thin white rim.'}</dd></dl></div>`;
    if (mode === 'read') { const ks = sel === '*' ? CORDK : sel; side.innerHTML = (cur ? (() => { const t = A.CT[cur]; return `<div class="under"><span class="pill" style="background:${A.SYS[t.s].c};color:#0b0b0c">${t.d === 'up' ? 'Ascending' : t.d === 'down' ? 'Descending' : 'Grey matter'}</span><h3>${t.n}</h3><dl class="kv"><dt>Job</dt><dd>${t.t}</dd><dt>If cut</dt><dd>${t.x}</dd></dl></div>`; })() : ctx) + `<div class="card"><h3>Regions</h3><div class="seg">${CORDK.filter(k => !(k === 'cu' && i > 13)).map(k => `<button class="chip${k === cur ? ' on' : ks.includes(k) ? ' lit' : ''}" style="--c:${A.SYS[A.CT[k].s].c}" data-k="${k}"><i class="sw" style="background:${A.SYS[A.CT[k].s].c}"></i>${A.CT[k].n.replace(' (anterolateral system)', '')}</button>`).join('')}</div></div>`; }
    else { const d = deficits(seg, cut), empty = !cut.L.size && !cut.R.size, li = v => v.length ? `<ul class="tight">${v.map(([s, t]) => `<li><i class="sw" style="background:${A.SYS[s].c}"></i>${t}</li>`).join('')}</ul>` : '<p class="small mute" style="margin:0">Normal</p>', syn = A.CORDSYN.find(x => x.k === cut.name);
      side.innerHTML = empty ? `<div class="under"><h3 style="margin-top:0">Tap regions to cut them</h3><p style="margin:0">Each tap destroys one region on one side. Or start from a known syndrome under the picture.</p></div>` + ctx : `<div class="under"><span class="pill">Lesion at ${seg}</span><h3>${syn ? syn.n : 'What the patient loses'}</h3><div class="lr"><div><h4>Right side of the body</h4>${li(d.out.R)}</div><div><h4>Left side of the body</h4>${li(d.out.L)}</div></div>${d.all.map(x => `<p class="fb">${x}</p>`).join('')}${syn ? `<p class="small mute" style="margin:12px 0 0">Seen in: ${syn.why}</p>` : ''}</div>`; }
  }
  const mem = () => { const o = [seg, sel, mode, {L: new Set(cut.L), R: new Set(cut.R), name: cut.name}, cur]; NB.push(() => { [seg, sel, mode, cut, cur] = o; $$('.bigtog button').forEach(x => x.classList.toggle('on', x.dataset.m === mode)); draw(); }); };
  cs.onclick = e => { const p = e.target.closest('.cr'); if (!p) return; mem(); const {k, s} = p.dataset; if (mode === 'cut') { cut.name = null; cut[s].has(k) ? cut[s].delete(k) : cut[s].add(k); } else hit(k); draw(); };
  $('#sag').onclick = e => { const b = e.target.closest('[data-s]'); if (b && b.dataset.s !== seg) { mem(); seg = b.dataset.s; if (cut.name === 'hemi' || cut.name === 'all') fill(cut.name); draw(); } };
  const fill = k => { const y = A.CORDSYN.find(x => x.k === k), low = CSEG.indexOf(seg) > CSEG.indexOf('T6'); cut = {L: new Set(), R: new Set(), name: y ? k : null}; if (y) for (const s of ['L', 'R']) (y[s][0] === '*' ? CORDK : y[s]).forEach(x => { if (!(x === 'cu' && low)) cut[s].add(x); }); };
  $('#cc').onclick = e => { const y = e.target.closest('[data-y]'), q = e.target.closest('[data-a]'); if (y || q) mem(); if (y) { fill(y.dataset.y); draw(); } if (q) { const v = q.dataset.a; sel = gset(v); if (cur && sel !== '*' && !sel.includes(cur)) cur = null; draw(); } };
  side.onclick = e => { const k = e.target.closest('[data-k]'); if (k) { mem(); hit(k.dataset.k); draw(); } };
  $('.bigtog').onclick = e => { const b = e.target.closest('[data-m]'); if (!b || b.dataset.m === mode) return; mem(); mode = b.dataset.m; $$('.bigtog button').forEach(x => x.classList.toggle('on', x === b)); draw(); };
  $('#extra').innerHTML = `<h2 style="margin-top:44px">Real slices, up close</h2><div class="cards"><article class="card"><div class="lumb"><img src="img/an/lumbar.webp" alt="Human spinal cord slices L1 to S2 at 4.7 tesla" loading="lazy"></div><h3 style="margin-top:14px">L1 to S2 at 4.7 tesla</h3><p class="small" style="margin:0">Human cord after death. Watch the grey matter swell for the leg muscles and the white rim thin out as tracts run dry.</p><p class="src" style="margin:8px 0 0">Toossi et al. 2021, Sci Rep 11:1955, CC BY 4.0.</p></article>
  <article class="card"><img src="img/an/cordhist.webp" alt="Stained cross-section of the spinal cord" loading="lazy" style="background:#fff;border-radius:8px"><h3 style="margin-top:14px">Under the microscope</h3><p class="small" style="margin:0">White matter stains dark because of myelin; the grey H is pale. The thin posterior horns almost reach the surface, the anterior horns are blunt.</p><p class="src" style="margin:8px 0 0">OpenStax Anatomy and Physiology, Fig. 13.13, CC BY 4.0. Micrograph from the University of Michigan.</p></article>
  <article class="card"><h3>Cord level is not bone level</h3><p class="small">The cord stops at about the L1 to L2 vertebra, so segments sit higher than the bones with the same number.</p><table class="ttable"><tr><th>Vertebra</th><th>Cord segment behind it</th></tr>${VERT.map(([v, c]) => `<tr><td>${v}</td><td>${c}</td></tr>`).join('')}</table><p class="src" style="margin:8px 0 0">Read from the PAM50 vertebral and spinal level maps.</p></article></div>`;
  draw(); seen('cord');
}
let CNSSEG = {C1: [-76.8, -69.8], C2: [-87.3, -77.3], C3: [-103.8, -87.8], C4: [-120.3, -104.3], C5: [-136.8, -120.8], C6: [-152.3, -137.3], C7: [-167.8, -152.8], C8: [-183.8, -168.3], T1: [-200.8, -184.3], T2: [-219.3, -201.3], T3: [-239.8, -219.8], T4: [-263.3, -240.3], T5: [-287.8, -263.8], T6: [-314.3, -288.3], T7: [-340.3, -314.8], T8: [-365.8, -340.8], T9: [-390.3, -366.3], T10: [-412.3, -390.8], T11: [-432.8, -412.8], T12: [-451.3, -433.3], L1: [-468.3, -451.8], L2: [-481.3, -468.8], L3: [-492.8, -481.8], L4: [-503.3, -493.3], L5: [-511.3, -503.8], S1: [-518.3, -511.8], S2: [-525.8, -518.8], S3: [-532.3, -526.3], S4: [-538.3, -532.8], S5: [-541.8, -538.8]};
const VB = {C3: -116.8, C5: -152.8, C7: -184.8, T3: -249.3, T6: -323.8, T9: -403.3, T11: -461.8, T12: -490.8, L1: -516.3};
const VERT = Object.entries(VB).map(([v, z]) => [v, (CSEG.find(s => z >= CNSSEG[s][0] - .5 && z <= CNSSEG[s][1] + .5) || '')]);

/* ---------------- pathways ---------------- */
function routeOf(p, s) { /* s: side of the brain, L or R. Points in brain mm. */
  const M = CNS3D.man.mid, o = s === 'L' ? 'R' : 'L', sg = s === 'L' ? -1 : 1, ci = (k, sd) => M['c' + (A.CT[k].i[0] + (sd === 'L' ? 0 : 1))], desc = a => a[0][2] > a[a.length - 1][2] ? a : [...a].reverse(), up = a => desc(a).reverse(), cut = (a, lo, hi) => a.filter(q => q[2] >= lo && q[2] <= hi), thin = a => a.filter((_, i) => i % 2 === 0 || i === a.length - 1);
  if (p.k === 'cst') return [{p: [...thin(desc(M['CST_' + s])), [sg * 1.5, -39, -60], [-sg * 1.5, -44, -68], ...cut(ci('lcs', o), -472, -74)]}];
  if (p.k === 'dcml') return [{p: [...up(cut(ci('gr', o), -472, -72)), [-sg * 2.5, -47.5, -62], [-sg * 1, -44, -56], [sg * 3, -40, -52], ...thin(up(M['ML_' + s])).slice(1)]}];
  if (p.k === 'stt') return [{p: [[-sg * 3, -47, -474], [0, -45.5, -468], ...up(cut(ci('st', s), -455, -68))]}, {p: [[sg * 5, -43.5, -67], [sg * 7, -41, -50], [sg * 9, -36, -28], [sg * 11, -31, -10], [sg * 16, -21, 4]], dash: 1}];
  if (p.k === 'tri') { const n = M['CNV_' + o], a = Math.abs(n[0][0]) > Math.abs(n[n.length - 1][0]) ? n : [...n].reverse(); return [{p: a.filter(q => q[1] > -40)}, {p: [[-sg * 8, -38, -36], [-sg * 7, -42, -48], [-sg * 5, -46, -66], [-sg * 2, -43, -62], [sg * 4, -40, -52], [sg * 8, -36, -28], [sg * 10, -31, -10], [sg * 14, -20, 3]], dash: 1}]; }
  if (p.k === 'cbt') return [{p: thin(desc(M['CBT_' + s]))}];
  if (p.k === 'spc') { const i = M['ICP_' + s], a = desc(i).reverse(); return [{p: [...up(cut(ci('vsc', s), -430, -70)), ...thin(a)]}]; }
  if (p.k === 'dent') return [{p: thin(up(M['DRTT_' + s]))}];
  if (p.k === 'opt') { const n = M['CNII_' + s], r = M['OR_' + s], a = n[0][1] > n[n.length - 1][1] ? n : [...n].reverse(), b = r[0][1] > r[r.length - 1][1] ? r : [...r].reverse(); return [{p: thin(a)}, {p: thin(b)}]; }
  if (p.k === 'aud') { const n = M['CNVIII_' + o], r = M['AR_' + s], a = Math.abs(n[0][0]) > Math.abs(n[n.length - 1][0]) ? n : [...n].reverse(), b = Math.abs(r[0][0]) < Math.abs(r[r.length - 1][0]) ? r : [...r].reverse(); return [{p: a.filter(q => q[2] < -34)}, {p: [[-sg * 8, -40, -40], [sg * 5, -34, -36], [sg * 9, -36, -22], [sg * 6, -37, -12], b[0]], dash: 1}, {p: thin(b)}]; }
  if (p.k === 'ext') return [{p: [[sg * 5, -44, -44], [sg * 4, -43, -58], ...cut(ci('ves', s), -472, -68)]}];
  if (p.k === 'mlf') return [{p: [[sg * 3, -40, -40], [-sg * 1.2, -39, -36], [-sg * 1.2, -38, -24], [-sg * 1.5, -31, -9]], dash: 1}];
  return [];
}
async function paths(k, i0) {
  let p = A.PATHS.find(x => x.k === k) || A.PATHS[0], i = -1, s = 'L', playing = true;
  await Promise.all([getBS(), getCD()]);
  app.innerHTML = `<section class="view">${head('Follow a pathway', 'Pick a tract. Watch the signal run, then step through its stations and see it lit up on the real slice at each level.')}
  <div class="pthl" id="pl" role="tablist" aria-label="Pathway">${A.PATHS.map(x => `<button class="chip" data-p="${x.k}"><i class="sw" style="background:${A.SYS[x.s].c}"></i>${esc(x.n)}</button>`).join('')}</div>
  <div class="stage pathstage"><div><div class="gl tall" id="gl"><p class="glmsg" id="glm"></p><div class="mlab" id="lab" hidden></div></div><div class="ctl"><button class="chip" id="fit">Whole route</button><button class="chip" id="sd">Other side</button><button class="chip" id="pp">Pause signal</button></div><p class="src" id="cr" style="margin-top:10px"></p></div>
  <div class="panel" id="side"></div></div><h2 style="margin-top:44px">Now find the lesion</h2><p class="mute">Ten short patients. Work out which tract, which side and which level.</p><div class="cards" id="qzs"></div></section>`;
  quizCards($('#qzs'));
  const side = $('#side');
  function text() {
    const t = p.st[i], up = p.dir === 'up';
    side.innerHTML = `<div class="under"><span class="pill" style="background:${A.SYS[p.s].c};color:#0b0b0c">${up ? 'Ascending' : 'Descending'}</span><h3>${esc(p.n)}</h3><dl class="kv"><dt>Carries</dt><dd>${esc(p.job)}</dd><dt>Crossing</dt><dd>${esc(p.x)}</dd></dl></div>
    <ol class="stn">${p.st.map((x, j) => `<li class="${j === i ? 'on' : ''}${x.cross ? ' x' : ''}"><button data-i="${j}"><b>${esc(x.n)}</b>${x.cross ? '<em>crosses here</em>' : ''}</button>${j === i ? `<div class="stb"><p>${esc(x.t)}</p>${x.bs ? `<div class="slicebox">${mini(x.bs)}</div>` : x.cd ? `<div class="slicebox dark">${cordSvg(x.cd[0], x.cd[1])}<span class="mlab">${x.cd[0]}</span></div>` : ''}<p class="fb"><b>Cut here:</b> ${esc(x.cut)}</p><div class="seg">${x.bs ? `<a class="chip" href="#stem/${x.bs[0]}/${encodeURIComponent(x.bs[1][0])}">Open slice ${x.bs[0]}</a>` : x.cd ? `<a class="chip" href="#cord/${x.cd[0]}">Open ${x.cd[0]}</a>` : ''}${j < p.st.length - 1 ? `<button class="btn" data-i="${j + 1}">Next station</button>` : ''}</div></div>` : ''}</li>`).join('')}</ol>`;
  }
  const mini = ([n, ks]) => { const o = BS[n - 1], cnt = sd => o.L.filter(l => l[1] === sd && ks.includes(l[0])).length, sd = cnt(1) && cnt(0) ? [1, 0] : cnt(0) ? [0] : [1]; return sliceHtml(o, ks, sd); };
  const VW = {cord: [[0, -30, -200], 620, [-1, .9, .1]], stem: [[0, -26, 0], 190, [-.9, .8, .15]], brain: [[0, -20, 5], 185, [-.75, .9, .5]]};
  function scene() {
    if (!cns) return; cns.clear(); shell({cord: p.cam === 'cord' ? 1 : 0}); const c = A.SYS[p.s].c;
    const both = p.k === 'opt' || p.k === 'aud'; p.trk.forEach(t => ['', '_L', '_R'].forEach(z => { if (CNS3D.man.trk[t + z]) cns.lines(t + z, c, z === '_' + s || both || !z ? .15 : .04); }));
    p.cord.forEach(x => { const crossed = ['lcs', 'gr', 'cu'].includes(x); A.CT[x].i.forEach(j => { const sd = j % 2 ? 'R' : 'L', mine = crossed ? sd !== s : sd === s; if (mine) cns.solid('c' + j, c, {transparent: true, opacity: .55}); }); });
    const r = routeOf(p, s); if (r.length) cns.route(r, c, p.st.map(x => x.z)); cns.play(playing);
    $('#cr').textContent = (p.gap ? p.gap + ' ' : '') + 'Fibres: HCP1065 population tractography, CC BY-SA 4.0. Cord: PAM50 atlas. The bright line is the middle of the bundle.';
  }
  function cam(ms) { if (!cns) return; const v = VW[p.cam]; if (i < 0 || !cns.at) return cns.look(v[0], v[1], v[2], ms); const q = cns.at(p.st[i].z); cns.pan(q, p.st[i].z < -66 ? 74 : p.st[i].z < 0 ? 86 : 130, ms); cns.dots && cns.dots.forEach((d, j) => d.scale.setScalar(j === i ? 1.7 : 1)); }
  const pickP = q => { p = q; i = -1; setHash('paths/' + p.k); $$('#pl .chip').forEach(b => b.classList.toggle('on', b.dataset.p === p.k)); text(); scene(); cam(900); seen('p:' + p.k); };
  const goI = j => { i = j; text(); cam(); const l = $('#lab'); l.hidden = i < 0; if (i >= 0) l.textContent = p.st[i].n; }, mem = () => { const o = [p, i]; NB.push(() => { if (p !== o[0]) pickP(o[0]); goI(o[1]); }); };
  $('#pl').onclick = e => { const b = e.target.closest('[data-p]'); if (b && b.dataset.p !== p.k) mem(), $('#lab').hidden = true, pickP(A.PATHS.find(x => x.k === b.dataset.p)); };
  side.onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const j = +b.dataset.i; mem(); goI(j === i ? -1 : j); if (i >= 0) { const li = $$('.stn li', side)[i]; if (innerWidth < 900) return; li.scrollIntoView({block: 'nearest', behavior: 'smooth'}); } };
  $('#fit').onclick = () => { if (i >= 0) mem(); i = -1; text(); cam(); $('#lab').hidden = true; }; $('#sd').onclick = () => { const f = () => { s = s === 'L' ? 'R' : 'L'; scene(); cam(0); }; f(); NB.push(f); }; $('#pp').onclick = e => { playing = !playing; cns && cns.play(playing); e.target.textContent = playing ? 'Pause signal' : 'Run signal'; };
  $$('#pl .chip').forEach(b => b.classList.toggle('on', b.dataset.p === p.k)); text();
  await stage3d($('#gl'), $('#glm')); if (!$('#side')) return; pickP(p); if (i0 !== undefined && p.st[+i0]) { const q = p; goI(+i0); setTimeout(() => { if (p === q && i === +i0 && $('#side')) cam(700); }, 1000); }
}

function quizCards(box) {
  box.innerHTML = A.QUIZ.map((c, i) => `<article class="card quizc" data-q="${i}"><h3>${esc(c.t)}</h3><p>${esc(c.s)}</p><p><b>${esc(c.q)}</b></p><div class="opts">${c.o.map((o, j) => [o, (j * 7 + i * 3 + c.t.length) % 4]).sort((x, y) => x[1] - y[1]).map(([o]) => `<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="fb" hidden></div></article>`).join('');
  box.onclick = e => { const b = e.target.closest('.opt'); if (!b) return; const card = b.closest('[data-q]'), c = A.QUIZ[card.dataset.q], ok = b.dataset.o === c.a; if (card.dataset.done) return; card.dataset.done = 1;
    $$('.opt', card).forEach(x => { x.disabled = true; if (x.dataset.o === c.a) x.classList.add('right'); }); if (!ok) { b.classList.add('wrong'); window.NSR && NSR.add({m: 'Anatomy', q: `${c.s} ${c.q}`, a: c.a, why: c.w}); }
    const f = $('.fb', card); f.hidden = false; f.innerHTML = `<b>${ok ? 'Right.' : 'Not quite.'}</b> ${esc(c.w)}`; };
}

/* ---------------- tools ---------------- */
function tools() {
  app.innerHTML = `<section class="view">${head('Ready-made tools worth opening', 'Free atlases, simulators and videos made by universities and open-source teams. Each opens in a new tab.')}
  ${window.TOOLS.map(g => `<h3 style="margin:26px 0 12px;font-size:20px">${g[0]}</h3><div class="cards">${g[1].map(t => `<a class="card tool" href="${t[1]}" target="_blank" rel="noopener"><h3 style="margin:0">${esc(t[0])}</h3><p class="small" style="margin:0">${esc(t[2])}</p><span class="u">${esc(t[1].replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</span></a>`).join('')}</div>`).join('')}
  <div class="card" style="margin-top:28px"><h3>What this module is built from</h3><ul class="small tight">${window.CREDITS.map(c => `<li>${c}</li>`).join('')}</ul></div></section>`;
}
/* scalp electrodes: standard 10-20 positions in template space (MNE-Python, standard_1020, BSD licence) */
const EL = {Fp1: [-29, 84, -7], Fp2: [30, 85, -7], F7: [-70, 42, -11], F3: [-50, 53, 42], Fz: [0, 59, 66], F4: [52, 54, 41], F8: [73, 44, -12], T3: [-84, -16, -9], C3: [-65, -12, 64], Cz: [0, -9, 100], C4: [67, -11, 64], T4: [85, -15, -9], T5: [-72, -73, -2], P3: [-53, -79, 56], Pz: [0, -81, 83], P4: [56, -79, 57], T6: [73, -73, -3], O1: [-29, -112, 9], O2: [30, -112, 9]};
const CHAIN = ['Fp1 F7 T3 T5 O1', 'Fp1 F3 C3 P3 O1', 'Fp2 F4 C4 P4 O2', 'Fp2 F8 T4 T6 O2', 'Fz Cz Pz'].map(x => x.split(' '));
function electrodes(g, host, v) { /* v.el: 1 or a list to light up; v.chain: draw the bipolar chains */
  setFocus('brain'); const on = Array.isArray(v.el) ? v.el : [], box = document.createElement('div'); box.className = 'tags els'; host.querySelectorAll('.els').forEach(x => x.remove()); host.appendChild(box); const T = {};
  for (const k in EL) { const lit = on.includes(k), m = new T3.Mesh(new T3.SphereGeometry(lit ? 4.6 : 3.4, 20, 14), new T3.MeshBasicMaterial({color: lit ? 0xffe14d : 0xffffff})); m.position.copy(g.V(EL[k])); g.deco.add(m); const b = document.createElement('span'); b.className = 'tag' + (lit ? ' on' : ''); b.textContent = k; b.style.pointerEvents = 'none'; box.appendChild(b); T[k] = {b, p: g.V(EL[k]), n: g.V(EL[k]).sub(g.V([0, -14, 20])).normalize()}; }
  if (v.chain) CHAIN.forEach((c, i) => g.deco.add(new T3.Mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3(c.map(k => g.V(EL[k]).multiplyScalar(1.01))), 60, .8, 6), new T3.MeshBasicMaterial({color: v.chain === 'all' || v.chain === i + 1 ? 0xffe14d : 0x9a9aa3, transparent: true, opacity: .9}))));
  g.after = () => { if (!box.isConnected) { g.after = null; return; } const cam = g.cam.position; for (const k in T) { const t = T[k], see = t.n.dot(cam.clone().sub(t.p).normalize()) > -.12, [x, y, z] = g.project(t.p); t.b.style.visibility = see && z < 1 ? 'visible' : 'hidden'; t.b.style.transform = `translate(${(x + 9).toFixed(1)}px,${(y - 12).toFixed(1)}px)`; } };
  const d = v.dir || [-1, .55, .75]; g.look([0, -14, 24], 262, d, 900);
}
/* the course pages reuse these views beside the reading */
window.ANVIS = {
  getBS, getCD, sliceHtml: (n, ks) => { const o = BS[n - 1], cnt = sd => o.L.filter(l => l[1] === sd && ks.includes(l[0])).length, only = sd => ks.some(k => o.L.some(l => l[0] === k && l[1] === sd) && !o.L.some(l => l[0] === k && l[1] !== sd)), sd = !ks.length ? [1] : only(1) && only(0) ? [1, 0] : only(0) ? [0] : cnt(1) >= cnt(0) ? [1] : [0]; return sliceHtml(o, ks, sd); }, cordSvg, nameOf, colOf,
  cutHtml(seg, k) { const c = A.CORDSYN.find(x => x.k === k), all = Object.keys(A.CT), S2 = v => new Set(v[0] === '*' ? all : v), cut = {L: S2(c.L), R: S2(c.R)}, d = deficits(seg, cut); return {svg: cordSvg(seg, [], {cut}), n: c.n, d}; },
  async scene(host, v) { /* v: {g: focus} | {ctx: [regions], c} | {path, i} */
    const msg = document.createElement('p'); msg.className = 'glmsg'; host.appendChild(msg); const g = await stage3d(host, msg); if (!host.isConnected) return; g.after = null;
    if (v.el) return electrodes(g, host, v);
    if (v.path) { const p = A.PATHS.find(x => x.k === v.path), c = A.SYS[p.s].c, s = v.s || 'L', VW = {cord: [[0, -30, -200], 620, [-1, .9, .1]], stem: [[0, -26, 0], 190, [-.9, .8, .15]], brain: [[0, -20, 5], 185, [-.75, .9, .5]]};
      g.clear(); shell({cord: p.cam === 'cord' ? 1 : 0}); const both = p.k === 'opt' || p.k === 'aud';
      p.trk.forEach(t => ['', '_L', '_R'].forEach(z => { if (CNS3D.man.trk[t + z]) g.lines(t + z, c, z === '_' + s || both || !z ? .15 : .04); }));
      p.cord.forEach(x => { const cr = ['lcs', 'gr', 'cu'].includes(x); A.CT[x].i.forEach(j => { const sd = j % 2 ? 'R' : 'L'; if (cr ? sd !== s : sd === s) g.solid('c' + j, c, {transparent: true, opacity: .55}); }); });
      const r = routeOf(p, s); if (r.length) g.route(r, c, p.st.map(x => x.z)); const w = VW[p.cam];
      if (v.i === undefined || !g.at) g.look(w[0], w[1], w[2], 900); else { const z = p.st[v.i].z; g.look(g.at(z), z < -66 ? 74 : z < 0 ? 86 : 130, w[2], 900); g.dots && g.dots.forEach((d, j) => d.scale.setScalar(j === v.i ? 1.7 : 1)); }
    } else if (v.ctx) { g.clear(); const on = hex(v.c || '#ffb13d'), off = hex('#5b5b63'); g.paint('cortex', l => { const r = B.regions[l]; return r && v.ctx.includes(r.n) && (!v.side || r.s === v.side) ? on : off; }); g.solid('cerebellum', '#4a4a51'); g.solid('brainstem', '#55555d'); g.look([0, -18, 12], 182, v.dir || [-1, .35, .3], 900); }
    else setFocus(v.g);
  }};
if (!document.body.dataset.course) { addEventListener('hashchange', route); route(); }
})();
