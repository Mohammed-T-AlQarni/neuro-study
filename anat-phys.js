/* Physiology: live models (published equations) and short notes with open textbook figures. */
window.PHYS = (() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
/* Hodgkin and Huxley 1952, squid axon at 6.3 C, voltages shifted so rest is near -65 mV */
const vt = (x, y) => Math.abs(x / y) < 1e-6 ? y * (1 - x / y / 2) : x / (Math.exp(x / y) - 1);
function hh({amp = 15, dur = 1, two = 0, gap = 12, na = 1, k = 1, ko = 4.5}) {
  const dt = .01, T = 45, t0 = 5, EK = -77 + 26.7 * Math.log(ko / 4.5), ENa = 50, EL = -54.387 + (EK + 77) * .3;
  let V = -65, m = .0529, h = .5961, n = .3177; const out = [];
  for (let i = -6000; i <= T / dt; i++) { const t = i * dt;
    const I = (t >= t0 && t < t0 + dur) || (two && t >= t0 + gap && t < t0 + gap + dur) ? amp : 0;
    const am = .1 * vt(-(V + 40), 10), bm = 4 * Math.exp(-(V + 65) / 18), ah = .07 * Math.exp(-(V + 65) / 20), bh = 1 / (1 + Math.exp(-(V + 35) / 10)), an = .01 * vt(-(V + 55), 10), bn = .125 * Math.exp(-(V + 65) / 80);
    const gNa = 120 * na * m * m * m * h, gK = 36 * k * n * n * n * n;
    V += dt * (I - gNa * (V - ENa) - gK * (V - EK) - .3 * (V - EL)); m += dt * (am * (1 - m) - bm * m); h += dt * (ah * (1 - h) - bh * h); n += dt * (an * (1 - n) - bn * n);
    if (i >= 0 && i % 5 === 0) out.push([t, V, gNa, gK, I, h]); }
  return out;
}
const spikes = o => { let c = 0; for (let i = 1; i < o.length; i++) if (o[i - 1][1] < 0 && o[i][1] >= 0) c++; return c; };
const PRE = [
  {n: 'Normal spike', p: {}, t: 'A short push past threshold opens sodium channels; the rest is automatic. Sodium in: up. Sodium channels lock and potassium leaves: down, with a brief undershoot.'},
  {n: 'Too weak', p: {amp: 5}, t: 'Below threshold nothing travels. A spike is all or nothing.'},
  {n: 'Two shocks, close', p: {two: 1, gap: 6}, t: 'The second shock fails: sodium channels are still locked. This refractory period sets the top firing rate and stops spikes running backwards.'},
  {n: 'Two shocks, apart', p: {two: 1, gap: 18}, t: 'Given time to recover, the second spike comes through.'},
  {n: 'Sodium channels blocked', p: {na: .25}, t: 'Local anaesthetics and tetrodotoxin. No sodium current, no spike: numbness. Phenytoin, carbamazepine and lamotrigine do a gentler version that mainly hits fast-firing neurons.'},
  {n: 'Potassium channels blocked', p: {k: .3}, t: 'The spike lasts longer and the cell can fire again by itself. Fampridine (4-aminopyridine) uses this to push signals past demyelinated stretches in MS.'},
  {n: 'High potassium outside', p: {ko: 14}, t: 'The cell sits closer to zero, so sodium channels stay locked and it cannot fire: the weakness of severe hyperkalaemia. The heart is at risk first.'}];
const TOP = [
  {t: 'Neuron and myelin', img: 'neuron', b: ['Dendrites collect, the axon hillock decides, the axon carries, the terminal releases.', 'Myelin makes the spike jump from node to node. One oligodendrocyte wraps many axons in the brain; one Schwann cell wraps one stretch in a nerve.'], c: 'MS strips central myelin; Guillain-Barré strips peripheral myelin. Conduction slows or fails first; axons die later.'},
  {t: 'Synapse', img: 'syn', b: ['Spike arrives, calcium enters, vesicles fuse, transmitter crosses, receptors open.', 'Glutamate excites. GABA (brain) and glycine (cord) inhibit.', 'Transmitter is cleared by reuptake or enzymes.'], c: 'Benzodiazepines boost GABA. Tetanus toxin stops glycine and GABA release: spasms. SSRIs block serotonin reuptake.'},
  {t: 'Neuromuscular junction', img: 'nmjem', b: ['One nerve spike releases about 100 or more packets of acetylcholine: far more than needed. That spare capacity is the safety margin.', 'In the picture: T is the nerve terminal, M the muscle, and the arrow marks the folds that hold the receptors.'], c: 'Myasthenia gravis: fewer receptors, so strength fades with use. Lambert-Eaton: less release, so it improves briefly with use. Botulinum: no release.'},
  {t: 'Glia', img: 'glia', b: ['Astrocytes feed neurons, mop up potassium and glutamate, and help form the blood-brain barrier.', 'Oligodendrocytes make myelin. Microglia are the resident immune cells. Ependymal cells line the ventricles.'], c: 'AQP4 on astrocyte feet is the target in neuromyelitis optica. Most primary brain tumours in adults come from glia or the meninges.'},
  {t: 'CSF', img: 'csf', b: ['Choroid plexus makes about 500 mL a day; only about 150 mL is present at once, so it is replaced three to four times daily.', 'Path: lateral ventricles, third, aqueduct, fourth, out through the median and lateral apertures, then into the venous sinuses.'], c: 'Block inside: obstructive hydrocephalus, do not do a lumbar puncture. Block at absorption (after meningitis or subarachnoid bleeding): communicating hydrocephalus.'},
  {t: 'Meninges', img: 'men', b: ['Skull, dura, arachnoid, pia. Arteries run in the subarachnoid space; bridging veins cross to the sinuses.'], c: 'Extradural bleed: artery, lens shape. Subdural: bridging vein, crescent. Subarachnoid: aneurysm, blood in the cisterns.'},
  {t: 'Body map in the cortex', img: 'homun', b: ['Leg on the inner surface, hand and face on the outer surface.', 'Space goes to precision, not to size: hands and lips take the most.'], c: 'ACA stroke: leg. MCA stroke: face and arm.'},
  {t: 'Autonomic nervous system', img: 'symp', b: ['Sympathetic: leaves the cord at T1 to L2. Speeds the heart, widens the pupil, makes you sweat.', 'Parasympathetic: cranial nerves III, VII, IX and X, and S2 to S4. Slows the heart, narrows the pupil, empties the bladder.'], c: 'Horner syndrome: sympathetic chain cut anywhere from hypothalamus to T1 to neck to eye. Cord injury above T6: autonomic dysreflexia.'}];
const RACE = [['Aα', 'Muscle power, muscle position', 100, '#ff6f61'], ['Aβ', 'Touch, vibration', 55, '#4fb0ff'], ['Aδ', 'Sharp pain, cold', 15, '#ffb13d'], ['C', 'Dull pain, heat (no myelin)', 1, '#c9c9d1']];
const TONE = [['Weakness', 'Yes: arm extensors and leg flexors most', 'Yes: the muscles of that root or nerve'], ['Wasting', 'Late and mild', 'Early and marked'], ['Tone', 'Raised (spastic), but low at first', 'Low'], ['Reflexes', 'Brisk, clonus', 'Reduced or absent'], ['Plantar', 'Up', 'Down or no response'], ['Fasciculations', 'No', 'Yes'], ['Where', 'Cortex to lateral column of the cord', 'Anterior horn, root, plexus, nerve']];
function view(app) {
  let P = {amp: 15, dur: 1, two: 0, gap: 12, na: 1, k: 1, ko: 4.5}, slow = 0, raf = 0, t0 = 0;
  app.innerHTML = `<section class="view"><div class="vh"><div><h2>How the signal works</h2><p class="mute" style="margin:0">Fire a neuron, block its channels, then race the fibres. The curves are computed live from the published Hodgkin and Huxley equations.</p></div></div>
  <div class="stage"><div class="card"><h3>Fire a neuron</h3><canvas id="hv" class="plot" role="img" aria-label="Membrane voltage over time"></canvas><canvas id="hg" class="plot sm" role="img" aria-label="Sodium and potassium conductance over time"></canvas>
    <div class="legend"><span><i class="sw" style="background:#fff"></i>Voltage inside the cell</span><span><i class="sw" style="background:#ff6f61"></i>Sodium channels open</span><span><i class="sw" style="background:#4fb0ff"></i>Potassium channels open</span><span><i class="sw" style="background:#f5c451"></i>Shock</span></div>
    <div class="sls">${[['amp', 'Shock strength', 0, 40, 1, 'µA/cm²'], ['gap', 'Gap to second shock', 2, 30, 1, 'ms'], ['na', 'Working sodium channels', 0, 1, .05, '%'], ['k', 'Working potassium channels', 0, 1, .05, '%'], ['ko', 'Potassium outside', 2, 20, .5, 'mmol/L']].map(([k, n, a, b, s, u]) => `<label><span>${n}</span><b data-v="${k}"></b><input type="range" data-k="${k}" min="${a}" max="${b}" step="${s}" data-u="${u}"></label>`).join('')}</div></div>
  <div class="panel"><div class="seg" id="pre">${PRE.map((x, i) => `<button class="chip${i ? '' : ' on'}" data-i="${i}">${x.n}</button>`).join('')}</div><div class="under" id="say"></div>
    <div class="card"><h3>Resting voltage</h3><p class="small">At rest the membrane leaks potassium, so the cell sits near the potassium voltage. Open sodium and it swings toward sodium.</p><label class="one"><span>Sodium permeability compared with potassium</span><input type="range" id="pna" min="-2" max="1.4" step=".02" value="-1.4"></label><p class="bigv"><span id="vm"></span></p><p class="small mute" style="margin:0" id="vmt"></p></div></div></div>
  <div class="stage" style="margin-top:20px"><div class="card"><h3>Race to the brain</h3><p class="small mute">One metre of nerve, from toe to cord, slowed 20 times. Thick myelinated fibres win: you feel the touch before the burn.</p><div id="race">${RACE.map(([n, t, v, c], i) => `<div class="lane"><p><b>${n}</b> ${t}<span data-s="${i}"></span></p><div class="trk"><i style="background:${c}" data-r="${i}"></i></div></div>`).join('')}</div><div class="seg" style="margin-top:14px"><button class="btn" id="go">Start</button><button class="chip" id="dem">Strip the myelin</button></div></div>
  <div class="card"><h3>Stretch reflex, and two kinds of weakness</h3><div class="flow" style="margin-bottom:14px">${['Tap the tendon', 'Spindle stretches', 'Ia fibre to the cord', 'One synapse', 'Anterior horn cell', 'Muscle contracts'].map(x => `<span>${x}</span>`).join('<i>→</i>')}</div><div style="overflow-x:auto"><table class="ttable"><tr><th></th><th>Upper motor neuron</th><th>Lower motor neuron</th></tr>${TONE.map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table></div><p class="small mute" style="margin:12px 0 0">The brain normally damps the reflex. Lose that damping and it becomes brisk; lose the arc itself and it disappears.</p></div></div>
  <h2 style="margin-top:44px">The essentials, one picture each</h2><div class="cards">${TOP.map(x => `<article class="card tcard"><img src="img/an/${x.img}.webp" alt="${x.t}" loading="lazy"><h3>${x.t}</h3><ul class="tight">${x.b.map(y => `<li>${y}</li>`).join('')}</ul><p class="fb" style="margin-bottom:0"><b>At the bedside:</b> ${x.c}</p></article>`).join('')}</div>
  <p class="src" style="margin-top:14px">Figures: OpenStax Anatomy and Physiology, CC BY 4.0. Neuromuscular junction micrograph: National Institute of Mental Health, public domain. Model: Hodgkin and Huxley 1952 (squid axon, 6.3 °C); human axons are warmer and faster, but the shape and the rules are the same. For moving ions, open the <a href="https://phet.colorado.edu/en/simulations/neuron" target="_blank" rel="noopener">PhET Neuron simulation</a>.</p></section>`;
  const ctxOf = (c, h) => { const w = c.clientWidth, d = Math.min(devicePixelRatio || 1, 2); c.width = w * d; c.height = h * d; c.style.height = h + 'px'; const x = c.getContext('2d'); x.scale(d, d); return [x, w, h]; };
  function draw() {
    const o = hh(P), X = (t, w) => 44 + t / 45 * (w - 54), font = '13px "Schibsted Grotesk",sans-serif';
    let [x, w, h] = ctxOf($('#hv'), innerWidth < 600 ? 230 : 300); const Y = v => 14 + (60 - v) / 160 * (h - 40);
    x.font = font; x.lineWidth = 1; [40, 0, -40, -80].forEach(v => { x.strokeStyle = '#2b2b30'; x.beginPath(); x.moveTo(44, Y(v)); x.lineTo(w - 6, Y(v)); x.stroke(); x.fillStyle = '#a9a9b1'; x.textAlign = 'right'; x.fillText(v, 38, Y(v) + 4); }); x.textAlign = 'left'; x.fillText('mV', 6, 12); [0, 10, 20, 30, 40].forEach(t => { x.textAlign = 'center'; x.fillText(t + (t === 40 ? ' ms' : ''), X(t, w), h - 6); });
    x.fillStyle = 'rgba(245,196,81,.9)'; o.forEach(q => { if (q[4]) x.fillRect(X(q[0], w), h - 30, 2, 8); });
    x.strokeStyle = '#fff'; x.lineWidth = 2.6; x.lineJoin = 'round'; x.beginPath(); o.forEach((q, i) => x[i ? 'lineTo' : 'moveTo'](X(q[0], w), Y(q[1]))); x.stroke();
    [x, w, h] = ctxOf($('#hg'), 110); const G = v => h - 8 - v / 45 * (h - 16); x.strokeStyle = '#2b2b30'; x.beginPath(); x.moveTo(44, G(0)); x.lineTo(w - 6, G(0)); x.stroke();
    [[2, '#ff6f61'], [3, '#4fb0ff']].forEach(([j, c]) => { x.strokeStyle = c; x.lineWidth = 2.2; x.beginPath(); o.forEach((q, i) => x[i ? 'lineTo' : 'moveTo'](X(q[0], w), G(Math.min(45, q[j])))); x.stroke(); });
    $$('[data-k]', app).forEach(i => { const k = i.dataset.k, v = P[k]; i.value = v; $(`[data-v="${k}"]`, app).textContent = k === 'na' || k === 'k' ? Math.round(v * 100) + '%' : v + ' ' + i.dataset.u; i.closest('label').hidden = k === 'gap' && !P.two; });
    return [spikes(o), o[90][1]];
  }
  const say = (pre) => { const [n, r] = draw(); $('#say').innerHTML = `<span class="pill">${n ? n === 1 ? 'One spike' : n + ' spikes' : 'No spike'}</span><h3>Rest: ${Math.round(r)} mV</h3><p style="margin:0">${pre || 'Your own settings. Pick a preset to read the explanation.'}</p>`; };
  $('#pre').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const q = PRE[b.dataset.i]; P = Object.assign({amp: 15, dur: 1, two: 0, gap: 12, na: 1, k: 1, ko: 4.5}, q.p); $$('#pre .chip').forEach(z => z.classList.toggle('on', z === b)); say(q.t); };
  $$('[data-k]', app).forEach(i => i.oninput = () => { P[i.dataset.k] = +i.value; $$('#pre .chip').forEach(z => z.classList.remove('on')); say(); });
  const vm = () => { const p = Math.pow(10, +$('#pna').value), v = 26.7 * Math.log((4.5 + p * 145 + .45 * 9) / (140 + p * 12 + .45 * 116)); $('#vm').textContent = (v > 0 ? '+' : '') + Math.round(v) + ' mV'; $('#vmt').textContent = p < .08 ? 'A resting neuron.' : p < 1 ? 'Sodium channels opening: approaching threshold and beyond.' : p < 8 ? 'Equal or greater sodium permeability: near zero.' : 'Peak of the action potential.'; };
  $('#pna').oninput = vm; vm();
  const sp = i => slow && i < 3 ? RACE[i][2] / (i === 2 ? 6 : 10) : RACE[i][2];
  const lab = () => RACE.forEach((r, i) => $(`[data-s="${i}"]`, app).textContent = `${sp(i) < 10 ? sp(i).toFixed(1).replace('.0', '') : Math.round(sp(i))} m/s · ${Math.round(1000 / sp(i))} ms`);
  const run = t => { if (!t0) t0 = t; let live = 0; RACE.forEach((r, i) => { const f = Math.min(1, (t - t0) / 1000 / 20 * sp(i)), el = $(`[data-r="${i}"]`, app); if (!el) return; el.style.left = `calc(${f * 100}% - ${f * 16}px)`; if (f < 1) live = 1; }); if (live && $('#race')) raf = requestAnimationFrame(run); };
  $('#go').onclick = () => { cancelAnimationFrame(raf); t0 = 0; raf = requestAnimationFrame(run); $('#go').textContent = 'Again'; };
  $('#dem').onclick = e => { slow = !slow; e.target.classList.toggle('on', slow); lab(); $('#go').click(); };
  lab(); say(PRE[0].t); const rs = () => $('#hv') && draw(); addEventListener('resize', rs);
  return () => { cancelAnimationFrame(raf); removeEventListener('resize', rs); };
}
return {view, hh, spikes, PRE};
})();
window.TOOLS = [
  ['Brainstem and tracts', [
    ['MedullaMentor', 'https://medullamentor.web.app', 'Scroll a high-resolution brainstem MRI in three planes and switch structures on and off. Built on Duke’s brainstem atlas.'],
    ['Neuroanatomy Online, UTHealth', 'https://nba.uth.tmc.edu/neuroanatomy/', 'Lab-style tour: tap structures on stained brainstem and cord slices and trace each pathway.'],
    ['Myelin-stained sections, Neurosurgical Atlas', 'https://neurosurgicalatlas.com/boards/neuroanatomy/myelin-stained-sections', 'Large labelled slices of the medulla, pons and midbrain.'],
    ['HCP1065 tract atlas', 'https://brain.labsolver.org/hcp_trk_atlas.html', 'The source of the fibre bundles here, with every tract to download.'],
    ['WSU neuroanatomy labs', 'https://learning.medicine.wsu.edu/nervous/neuroanatomy/lab-3', 'Lab sessions with real specimens and quizzes.']]],
  ['3D and whole brain', [
    ['Functional Neuroanatomy, UBC', 'https://www.neuroanatomy.ca/', '3D reconstructions, videos, cross-sections and modules from the University of British Columbia.'],
    ['BrainFacts 3D Brain', 'https://www.brainfacts.org/3DBrain', 'Turn a 3D brain and tap parts for a plain explanation.'],
    ['Open Anatomy: SPL/NAC brain atlas', 'https://openanatomy.org/atlas-pages/atlas-spl-nac-brain.html', 'Harvard’s labelled 3D brain, with hundreds of structures to switch on and off.'],
    ['Z-Anatomy', 'https://www.z-anatomy.com/', 'Open-source 3D atlas of the whole body, nerves included.'],
    ['EBRAINS viewer (BigBrain, Julich-Brain)', 'https://atlases.ebrains.eu/viewer/', 'A whole human brain at microscope resolution.'],
    ['Bassett Collection, Stanford', 'https://lane.stanford.edu/biomed-resources/bassett/index.html', 'Classic photographs of real dissections.'],
    ['Allen Human Brain Atlas', 'https://human.brain-map.org/', 'MRI, stained sections and gene expression.'],
    ['Scalable Brain Atlas', 'https://scalablebrainatlas.incf.org/', 'Many published atlases in one viewer.']]],
  ['Physiology and microscope', [
    ['PhET Neuron', 'https://phet.colorado.edu/en/simulations/neuron', 'Watch single ions cross the membrane as the neuron fires.'],
    ['Histology Guide', 'https://histologyguide.com/', 'Zoom real slides of cord, nerve, cerebellum and cortex.'],
    ['Digital Histology: nervous tissue', 'https://digitalhistology.org/tissues/nervous/overview/nervous-tissue-overview-4/', 'Labelled sections of human spinal cord and nerve.'],
    ['Neuroscience Online, UTHealth', 'https://nba.uth.tmc.edu/neuroscience/', 'A free textbook with animations of every system.'],
    ['OpenStax Anatomy and Physiology', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/12-introduction', 'The free textbook behind several figures here.']]],
  ['Exam and imaging', [
    ['NeuroLogic Exam, University of Utah', 'https://neurologicexam.med.utah.edu/adult/html/home_exam.html', 'Videos of every part of the exam, normal and abnormal.'],
    ['Radiopaedia', 'https://radiopaedia.org/', 'Scrollable real MRI and CT cases.'],
    ['Brainchop', 'https://brainchop.org', 'Label your own T1 brain MRI inside the browser. Nothing is uploaded.'],
    ['NiiVue', 'https://niivue.com/', 'The open-source viewer behind the MRI pages here.'],
    ['Spinal Cord Toolbox', 'https://spinalcordtoolbox.com/', 'The open-source project behind the cord atlas here.']]]];
window.CREDITS = [
  'Brainstem slices and outlines: Coulombe V, Saikali S, Goetz L, et al. A topographic atlas of the human brainstem in the ponto-mesencephalic junction plane. Front Neuroanat 2021;15:627656. CC BY 4.0. The outlines were traced from the published figures by software, so a few may be missing or slightly off.',
  'Spinal cord MRI, levels and tracts: PAM50 template, Spinal Cord Toolbox. De Leener et al. NeuroImage 2018; Lévy et al. NeuroImage 2015.',
  'Lumbosacral cord at 4.7 T: Toossi et al. Sci Rep 2021;11:1955. CC BY 4.0.',
  'Cerebellar lobules: Diedrichsen J, et al. NeuroImage 2009;46:39–46, probabilistic cerebellar atlas, CC BY.',
  'Electrode positions in the EEG lectures: standard 10-20 set from MNE-Python, BSD licence.',
  'Fibre bundles: Yeh FC. Nat Commun 2022;13:4933. HCP1065 atlas, CC BY-SA 4.0. Data from the Human Connectome Project. Thinned here for the browser.',
  'Brain surface and deep nuclei: ICBM 2009c template (Fonov et al. 2011) and CerebrA labels (Manera et al. 2020, CC0).',
  'Dissection photographs: John A. Beal, PhD, LSU Health Sciences Center Shreveport, CC BY 2.5.',
  'Textbook figures: OpenStax Anatomy and Physiology, CC BY 4.0.',
  '3D engine: three.js, MIT licence.',
  'Notes were written for this site as a study aid. Check a textbook for detail. Not for clinical decisions.'];
