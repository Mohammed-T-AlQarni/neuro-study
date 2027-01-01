/* Makes data/y4/<lecture>.json (the questions after each "4th year" lecture) and img/y4/*.webp from a clone of the owner's
   public repo Mohammed-T-AlQarni/Tajmee3at-4th-year, which is only read.
   Use: node tools/y4_questions.js /path/to/Tajmee3at-4th-year [list]      (list = print where each question went)
   Order inside a file: AI-made, then Shaikah, then past years. A question can stand in two lectures; the answer is saved by its id. */
const fs = require('fs'), path = require('path'), {execFileSync} = require('child_process');
const SRC = process.argv[2], LIST = process.argv[3] === 'list'; if (!SRC) { console.error('give the path of the clone'); process.exit(1); }
global.window = {}; const D = path.join(SRC, 'data'); for (const f of fs.readdirSync(D)) if (/\.js$/.test(f)) eval(fs.readFileSync(path.join(D, f), 'utf8'));
const X = window.RQC_X || {}, AI = window.RQC_LEC.q, SH = window.RQC_SH.q, CL = window.RQC_DATA.q, PR = window.RQC_PR.q;
const LEC = {1: 'neurology-01', 2: 'neurology-02', 3: 'neurology-03', 4: 'neurology-04', 5: 'neurology-05', 6: 'neurology-06', 10: 'neurosurgery-01', 11: 'neurosurgery-02', 12: 'neurosurgery-03', 15: 'pathology-b3-03', 16: 'pathology-b3-04', 17: 'pathology-b3-05', 18: 'radiology-b3-03', 19: 'radiology-b3-04'};
const out = {}; for (let n = 1; n <= 19; n++) out[n] = {ai: [], sh: [], past: []};
const txt = q => `${q.s} ${q.o.join(' ')}`, ans = q => `${q.s} ${q.o[q.a]}`, put = (n, set, q) => { if (!out[n][set].includes(q)) out[n][set].push(q); };

/* ---- AI-made: by lecture ---- */
for (const n in LEC) AI.filter(q => q.lid === LEC[n]).forEach(q => put(n, 'ai', q));
/* lectures without college slides borrow the matching questions of the other lectures */
const ids = (n, p, s) => s.split(' ').forEach(k => { const q = AI.find(x => x.i === `lec-${p}-${k}` || x.i.replace(/r\d$/, '') === `lec-${p}-${k}`); if (!q) throw new Error(p + k); put(n, 'ai', q); });
ids(7, 'pathology-b3-04', '15 16'); ids(8, 'pathology-b3-04', '12 13 14 26 17 18');
ids(13, 'neurosurgery-01', '13 23 14 15'); ids(13, 'pathology-b3-05', '01 02 03 07 11 13 15 18 20'); ids(13, 'radiology-b3-04', '17');
ids(14, 'neurosurgery-03', '21 23'); ids(14, 'pathology-b3-03', '13 14 15 20 21 22'); ids(14, 'radiology-b3-04', '07 08 09 15 16 23'); ids(14, 'radiology-b3-03', '06 16');
ids(9, 'pathology-b3-04', '04 05 21 22');
AI.filter(q => q.lid === LEC[6] && /lumbar puncture|\bLP\b|opening pressure|CSF/i.test(ans(q) + q.k)).forEach(q => put(9, 'ai', q));
AI.filter(q => q.lid === LEC[1] && /lumbar puncture|opening pressure/i.test(ans(q) + q.k)).forEach(q => put(9, 'ai', q));

/* ---- Shaikah ---- */
const shN = {1: 'neurology-01 neurology-02 neurology-03 neurology-04 neurology-05 neurology-06', 3: 'neurology-16 neurology-17 neurology-18 neurology-19', 4: 'neurology-07 neurology-08 neurology-09 neurology-10', 5: 'neurology-20 neurology-21', 6: 'neurology-10 neurology-11 neurology-12 neurology-13 neurology-14 neurology-15', 7: 'neurology-22 neurology-23', 9: 'neurology-10 neurology-13 neurology-21', 10: 'neurosurgery-08 neurosurgery-09 neurosurgery-10 neurosurgery-11 neurosurgery-12 neurosurgery-13', 11: 'neurosurgery-14 neurosurgery-15 neurosurgery-16 neurosurgery-17 neurosurgery-18', 12: 'neurosurgery-01 neurosurgery-02 neurosurgery-04 neurosurgery-05 neurosurgery-06 neurosurgery-07 neurosurgery-13', 13: 'neurology-06', 14: 'neurosurgery-03 neurology-05', 15: 'neurosurgery-04 neurosurgery-01', 16: 'neurology-22 neurology-23 neurology-13', 19: 'neurology-16 neurology-19 neurosurgery-01 neurosurgery-04'};
for (const n in shN) shN[n].split(' ').forEach(k => { const q = SH.find(x => x.i === 'sh-' + k); if (!q) throw new Error(k); put(n, 'sh', q); });
put(3, 'sh', SH.find(x => x.i === 'sh-neurology-24')); /* vertigo: beside the posterior circulation */

/* ---- past years: clinical ---- */
const byL = {'Migraine and approach to headache': 1, 'Peripheral neuropathy': 2, 'Stroke': 3, 'Epilepsy': 4, 'Multiple sclerosis': 5, 'CNS infection': 6, 'Paediatric neurosurgery': 10, 'Spine': 11, 'Spine (Block 2 MSK radiology questions)': 11, 'Head trauma': 12};
const one = {'b3-p019a': 11, 'b3-p019b': 11, 'b3-p019c': 3, 'b3-p019d': 3, 'b3-p019f': 14, 'b3-p019h': 13, 'b3-p019i': 6, 'b3-p019j-13': 7, 'b3-p019j-14': 7, 'b3-p019j-15': 7, 'b3-p019k-25': 0, 'b3-p019k-26': 0, 'b3-p019k-27': 2, 'b3-p019l-30': 4, 'b3-p019l-31': 4, 'b3-p019l-32': 4, 'b3-p019l-33': 2, 'b3-p019m-34': 4, 'b3-p019m-35': 4, 'b3-p019m-36': 4, 'b3-p019n-53': 4, 'b3-p019n-54': 4, 'b3-p021a-28': 3, 'b3-p021a-29': 6, 'b3-p021a-30': 3, 'b3-p022a-54': 3, 'b3-p022a-55': 4, 'b3-p022a-56': 6, 'b3-p022a-57': 2, 'b3-p022a-58': 11,
  'g1-p110a-17': 13, 'g1-p111a': 5, 'g1-p112a': 12, 'g1-p113a': 11, 'g1-p113b': 3, 'g1-p113c': 12, 'g1-p114a': 1, 'g1-p122a-36': 11, 'g1-p122a-37': 10, 'g1-p122a-38': 7, 'g1-p123a-39': 1, 'g1-p123a-40': 1, 'g1-p123a-41': 1, 'g1-p123b-42': 4, 'g1-p123b-43': 4,
  'g2-p008a': 13, 'g2-p016a': 10, 'g2-p016b': 11, 'g2-p017a': 11, 'g2-p017b': 10, 'g2-p017c': 12, 'g2-p018a': 10, 'g2-p019a-16': 12, 'g2-p019a-17': 12, 'g2-p019a-18': 12, 'g2-p022a-24': 10, 'g2-p022a-25': 10, 'g2-p022a-26': 11};
const also = [['g1-p113b', 14], ['b3-p022a-56', 9]];
for (const q of CL.filter(q => /^Neuro(logy|surgery)$/.test(q.r))) { const n = one[q.i] ?? byL[q.l]; if (n === undefined) throw new Error(q.i + ' ' + q.l); if (n) put(n, 'past', q); }
['b12-p058c', 'b12-p060b-1', 'b12-p068c', 'b12-p080a-414', 'b12-p086a-49', 'b12-p086a-50'].forEach(k => put(11, 'past', CL.find(q => q.i === k)));
put(2, 'past', CL.find(q => q.i === 'b4-p016b-142')); also.forEach(([k, n]) => put(n, 'past', CL.find(q => q.i === k)));

/* ---- past years: pathology and radiology ---- */
const P = s => s.split(' ').map(k => { const q = PR.find(x => x.i === 'pr-' + k); if (!q) throw new Error('pr-' + k); return q; });
const pick = (from, re, no) => PR.filter(q => q.r === from && re.test(txt(q)) && !(no && no.test(q.i)));
const BRAIN = /\b(brain|cns|csf|mening|cerebr|cerebell|neuro|glio|astrocyt|ependym|medullobl|schwann|hemiplegi|subdural|epidural|extradural|subarach|hydroceph|multiple scler|demyelin|alzheimer|parkinson|dementia|huntington|glasgow|gcs|herniation|head injury|skull|seizure|spinal injur|cervical spine|encephal|negri|axon|contusion|contrecoup|coup injury|headache|ventricl|plaque|lewy|von hippel|tuberous|intracranial|meningit|glioblast|oligodendro|amyotrophic|retraction balls|posterior fossa|substantia)/i;
let path3 = pick('Pathology B3', BRAIN, /path3-(p018-q19|p061-q40|p120-q204|p120-q205|p023-q|p017-q14|p006-q3|p016-q12|p020-q2|p049-q2|p093-q134)/).concat(P('path3-p061-q40 path3-p007-q5 path3-p015-q8 path3-p021-q4 path3-p021-q6 path3-p024-q19 path3-p029-q14 path3-p035-q11 path3-p120-q204 path3-p117-q197'));
path3 = [...new Set(path3)];
const TRAU = /trauma(?!tic stress)|injur|haematoma|hematoma|haemorrhage|hemorrhage|aneurysm|contusion|coup|herniation|raccoon|lucid|boxer|wrestler|fracture|scalp|retraction balls|red neuron|cardiac arrest/i, TUM = /tumou?r|glio|astrocyt|oma\b|ependym|neurocytom|IDH|schwann|paraneoplas|extra-axial|NF1|NF2|von hippel|turcot|plexus/i;
const over = {'pr-path3-p008-q9': 15, 'pr-path3-p014-q1': 15, 'pr-path3-p014-q4': 16, 'pr-path3-p118-q199': 16, 'pr-path3-p118-q200': 16, 'pr-path3-p015-q6': 16, 'pr-path3-p108-q173': 16, 'pr-path3-p111-q183': 16, 'pr-path3-p101-q150': 15, 'pr-path3-p101-q151': 15, 'pr-path3-p007-q8': 15, 'pr-path3-p026-q4': 15, 'pr-path3-p122-qimg3': 16, 'pr-path3-p026-q6': 16, 'pr-path3-p012-q27': 16, 'pr-path3-p013-q30': 17, 'pr-path3-p122-qimg7': 16, 'pr-path3-p116-q194': 17, 'pr-path3-p114-q191': 17, 'pr-path3-p030-q16': 17, 'pr-path3-p098-q143': 15, 'pr-path3-p098-q144': 15, 'pr-path3-p100-q148': 15, 'pr-path3-p105-q163': 15, 'pr-path3-p117-q197': 17};
for (const q of path3) put(over[q.i] || (/multiple sclerosis|plaque|alzheimer|parkinson|huntington|lewy|mening(itis|ococ)|negri|creutz/i.test(ans(q)) ? 16 : TUM.test(q.o[q.a]) || (TUM.test(q.s) && !TRAU.test(q.o[q.a])) ? 17 : TRAU.test(ans(q)) ? 15 : 16), 'past', q);
P('path1-p012-q34 path1-p012-q35 path1-p015-q49').forEach(q => put(15, 'past', q));
for (const q of [...out[16].past]) { if (/parkinson|lewy|substantia nigra|mask-like/i.test(ans(q))) put(7, 'past', q); if (/alzheimer|huntington|dementia|memory|beta-amyloid|cognitive|prion|creutz/i.test(ans(q))) put(8, 'past', q); if (/CSF|meningitis/i.test(q.s + q.o[q.a]) && !/plaque|photo/i.test(q.s)) put(9, 'past', q); }
for (const q of [...out[6].past]) if (/CSF|lumbar puncture|\bLP\b|opening pressure/i.test(ans(q) + q.w)) put(9, 'past', q);
for (const q of [...out[17].past]) if (/meningioma|meninges|glioblastoma|medulloblast|pilocytic|schwannoma|haemangioblast|hemangioblast|NF1|NF2|neurofibro|hippel|extra-axial/i.test(ans(q))) put(13, 'past', q);
for (const q of [...out[15].past]) if (/aneurysm|subarachnoid haem|charcot/i.test(ans(q))) put(14, 'past', q);
const r3no = /rad3-(p010-q12x)/, BASE = /(T1-weighted|T2WI|name the study|radiological study|fontanel|ultrasound|pacemaker|radiofrequency|MRI is better|modality|plane|what is the first|carotid|anatomical|C6 spinous|cervical spine|spinal|spine|disc)/i;
let rad3 = pick('Radiology B3', /\b(brain|cerebell|head|headache|stroke|spin|disc|mri of|neonates|newborn|epilep|temporal|hemorrhage|haemorrhage|hematoma|haematoma|circle of willis|cavernoma|carotid|weakness|white matter|MCA|lumbar puncture|ptosis|back)/i, /rad3-(p006-q|p020-q7|p010-q9|p011-q3|p016-q7|p016-q8|p037-q56|p037-q58|p037-q60|p038-q61|p038-q62|p038-q65|p027|p022|p026|p013|p007-q18|p007-q19|p003-q1$|p009|p008-q4|p028-q23|p029-q23)/);
rad3 = [...new Set(rad3.concat(P('rad3-p014-q12 rad3-p014-q13 rad3-p014-q14 rad3-p015-q1 rad3-p015-q2 rad3-p019-q4 rad3-p019-q5 rad3-p019-q6 rad3-p032-q35 rad3-p032-q36 rad3-p032-q37 rad3-p032-q38 rad3-p032-q39 rad3-p033-q40 rad3-p037-q57 rad3-p037-q59')))];
/* picture questions of one case must stay together, so they follow the case */
const caseAt = {'rad3-p015-q1': 19, 'rad3-p032-q35': 19, 'rad3-p032-q38': 19, 'rad3-p032-q39': 19, 'rad3-p018-q1': 19, 'rad3-p016-q5': 19, 'rad3-p030-q30': 19, 'rad3-p034-q41': 19, 'rad3-p034-q45': 18, 'rad3-p008-q3': 19, 'rad3-p019-q4': 18, 'rad3-p019-q6': 18, 'rad3-p015-q1': 19, 'rad3-p012-q7': 18, 'rad3-p028-q22': 18, 'rad3-p034-q42': 18, 'rad3-p034-q43': 18, 'rad3-p034-q44': 18, 'rad3-p028-q21': 18, 'rad3-p029-q24': 18, 'rad3-p035-q49': 18, 'rad3-p036-q54': 18, 'rad3-p038-q64': 18};
for (const q of rad3) put(caseAt[q.i.slice(3)] || (BASE.test(q.s) || /^(MRI|Ultrasound|Carotid)/.test(q.o[q.a]) && !/stroke|hemorr/i.test(q.s) ? 18 : 19), 'past', q);
P('rad4-p045-q64 rad4-p045-q65 rad4-p045-q68 rad4-p045-q69 rad4-p045-q70 rad4-p045-q71').forEach(q => put(19, 'past', q));
for (const q of [...out[19].past]) { if (/subarach|worst headache|aneurysm|cavernoma/i.test(ans(q))) put(14, 'past', q); }

/* ---- take out repeats: same question and same answer inside one set ---- */
const norm = s => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(), sim = (a, b) => { const A = new Set(norm(a).split(' ')), B = new Set(norm(b).split(' ')); let k = 0; A.forEach(w => B.has(w) && k++); return k / Math.max(A.size, B.size); };
let gone = 0;
for (const n in out) { const seen = []; out[n].past = out[n].past.filter(q => { const a = norm(q.o[q.a]), d = seen.find(p => (q.fig ? p.fig && p.fig.src === q.fig.src : !p.fig) && norm(p.o[p.a]) === a && sim(p.s, q.s) > .72); if (d) { gone++; return false; } seen.push(q); return true; }); }

/* ---- answers that are disputed, as the reader should see it. Written for this site from handoff/explain/doubts.json ---- */
const NOTE = {
  'b3-p006c-17': '"Aseptic meningitis" could also be defended: most aseptic meningitis is viral.',
  'b3-p006d-46': 'The key follows the traditional table. In many recent series the pneumococcus is as common or commoner at this age.',
  'b3-p006b-9': 'Enterovirus is the commonest cause of this CSF pattern, so two options overlap. The exam wanted the marked one.',
  'g1-p123a-41': 'Five attacks a week is about 20 headache days a month. If this lasts more than 3 months, it is chronic migraine.',
  'b3-p014c-42': 'B12 stores usually last years, so in practice think of thiamine first at two months after bariatric surgery. B12 is the best of the listed options.',
  'b3-p009d': 'In practice thrombolysis is not delayed for the angiogram when CT is clear and there is no contraindication. The words "without further imaging" make the marked answer better.',
  'g2-p016a': 'Modern series are often 5 to 8%. The usual teaching figure is about 10%.',
  'pr-path3-p030-q16': 'IDH mutation alone does not separate astrocytoma from oligodendroglioma. You would need the 1p/19q result or ATRX.',
  'pr-path3-p118-q199': 'Metastases from lung cancer could also look like this. Diffusion MRI helps: an abscess is bright.',
  'pr-path3-p102-q155': 'Two options are defensible. The marked one is more specific.',
  'pr-path3-p102-q154': 'Two options are defensible in standard texts.',
  'pr-path3-p105-q164': 'Trauma is the commonest cause of subarachnoid blood overall. The key is right only for the spontaneous form.',
  'pr-rad3-p010-q11': 'A single enhancing lesion without known cancer can also be a high-grade glioma. The question does not separate them.',
  'lec-neurology-03-16': 'Older keys name andexanet for apixaban. It left the US market in December 2025. Today PCC is used.',
  'lec-neurology-03-05': 'The 2026 American guideline decides case by case when apixaban or a relative was taken in the last 48 hours.',
  'b3-p010c-20': 'Since March 2025 tenecteplase is also FDA approved for stroke.',
  'b3-p019j-15': 'The key follows the older rule for young patients. Today levodopa is also accepted when daily life suffers. At this age also test for Wilson disease.',
  'lec-neurology-06-14': 'The slides give dexamethasone by weight. Guidelines today give adults 10 mg every 6 hours for 4 days.',
  'lec-neurology-06-12': 'British advice from 2026 accepts platelets over 40,000. This patient is below both limits.',
  'b3-p003c': 'Once pneumococcus is proven, ampicillin is usually no longer needed.',
  'sh-neurology-05': 'Vasospasm: many sources say day 4 to 14, your slides say day 3 to 14.',
  'pr-path3-p034-q9': 'The name "anaplastic ependymoma" is no longer used. Today it is ependymoma, grade 3.',
  'pr-path3-p116-q194': 'Today the grade of an astrocytoma also needs the genes: IDH and CDKN2A/B.',
  'sh-neurosurgery-02': 'The 140 target belongs to spontaneous bleeding inside the brain. In a traumatic subdural, avoiding low pressure matters more.',
  'g1-p113b': 'The American guideline of December 2026 says 130 to 140 mmHg.',
  'sh-neurosurgery-01': 'The exam wants decompressive craniectomy. In practice the clot is removed by craniotomy, and whether the bone goes back depends on the swelling.',
  'lec-neurosurgery-03-04': 'The explanation names andexanet for apixaban. It is no longer sold in the USA; PCC is used.',
  'lec-neurosurgery-02-11': 'The key follows the slides. NICE advises against pregabalin and gabapentin in sciatica, because trials showed no benefit.',
  'sh-neurosurgery-13': 'From age 2, vomiting, severe headache and loss of consciousness also count in PECARN. Skull base signs are the strongest answer.',
  'pr-rad3-p018-q2': 'At 10 days the exact term is subacute. "Chronic" is the best choice in this list.'};

/* ---- "See it": opens the real scan, tracing or model of the site. First rules win, two at most ---- */
const SEE = require('./y4_see.js');
const figs = q => (Array.isArray(q.fig) ? q.fig : q.fig ? [q.fig] : []), made = new Set();
const pic = f => { const m = f.src.replace(/^assets\/(lec|fig)\//, '').replace(/[\/]/g, '_').replace(/\.\w+$/, ''), to = `img/y4/${m}.webp`; if (!made.has(m)) { made.add(m); if (!LIST && !fs.existsSync(to)) execFileSync('python3', ['-c', 'import sys;from PIL import Image;i=Image.open(sys.argv[1]).convert("RGB");i.thumbnail((1100,1100));i.save(sys.argv[2],quality=80,method=6)', path.join(SRC, f.src), to]); } const s = execFileSync('python3', ['-c', 'import sys;from PIL import Image;print(*Image.open(sys.argv[1]).size)', LIST ? path.join(SRC, f.src) : to]).toString().trim().split(' ').map(Number); return [m, s[0], s[1], f.alt || f.c || '']; };
const clean = s => String(s || '').replace(/According to the Q ?bank, what/gi, 'What').replace(/ according to the Q ?bank/gi, '').replace(/\u2014|\u2013/g, '-').replace(/ ?\(file [^)]*\)/g, '');
const pack = (q, set) => { const x = X[q.i] || {}, r = {i: q.i, s: clean(q.s), o: q.o.map(clean), a: q.a, w: clean(q.w)};
  if (q.e && q.e.st && !norm(q.s).includes(norm(q.e.st))) r.th = clean(q.e.st);
  const g = figs(q); if (g.length) r.p = g.map(pic); const fa = Array.isArray(q.fa) ? q.fa : q.fa ? [q.fa] : []; if (fa.length) r.pa = fa.map(pic);
  const why = q.o.map((_, j) => j === q.a ? '' : clean((q.wo && q.wo[j]) || (x.d && x.d[j]))); if (why.some(Boolean)) r.wo = why;
  if (q.wo && x.d && x.d.some(Boolean)) r.if = x.d.map(clean);
  const k = clean(q.k || q.pt || ''); if (k) r.k = k; if (q.m && !q.lc) r.m = clean(q.m);
  if (x.c && x.c.length) r.c = x.c.map(c => c.map(clean)); if (x.l && x.l.length) r.l = x.l.map(clean); if (x.n && x.n.length) r.n = x.n.map(clean);
  if (q.v && q.v.length) r.v = q.v.map(clean); if (NOTE[q.i]) r.x = NOTE[q.i];
  if (q.src && q.src.ed) r.ed = String(q.src.ed); if (/224 Final/.test(q.l || '')) r.ed = '224 final';
  if (q.f && q.f.length && !q.lc) r.f = q.f.map(clean).slice(0, 2);
  const see = SEE(q); if (see.length) r.see = see; return r; };
let total = new Set();
const index = {};
for (const n in out) { const o = out[n], sets = {ai: o.ai.map(q => pack(q, 'ai')), sh: o.sh.map(q => pack(q, 'sh')), past: o.past.map(q => pack(q, 'past'))}; index[n] = [sets.ai.length, sets.sh.length, sets.past.length]; Object.values(o).flat().forEach(q => total.add(q.i));
  if (LIST) { console.log(`\n===== ${n}: AI ${o.ai.length}, Shaikah ${o.sh.length}, past ${o.past.length}`); ['ai', 'sh', 'past'].forEach(k => o[k].forEach((q, j) => console.log(k, q.i, '|', q.s.slice(0, 90).replace(/\n/g, ' '), '=>', q.o[q.a].slice(0, 45), '| see:', (sets[k][j].see || []).map(s => s[0]).join(', ')))); }
  else fs.writeFileSync(`data/y4/${n}.json`, JSON.stringify(sets)); }
if (!LIST) { fs.writeFileSync('data/y4/index.json', JSON.stringify(index)); const keep = new Set([...made].map(m => m + '.webp')); fs.readdirSync('img/y4').forEach(f => { if (!keep.has(f)) fs.unlinkSync('img/y4/' + f); }); }
console.log('\n', JSON.stringify(index), 'different questions', total.size, 'repeats out', gone, 'pictures', made.size);
