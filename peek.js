/* The slide-over panel: a word in a lecture opens the real scan, tracing or tool at the right place, beside the text.
   PEEK.open(spec, {title, text}). Specs:
   mri:case2/pv/1        MS lesion on a real FLAIR (case / place / which one)
   cmp:pair4/3           the same brain, old scan and new scan, at change number 3
   scan:lmca             a real stroke on DWI, outlined
   eeg:t5/3/6            EEG recording, first second, window length
   fig:key~caption       a published picture from figs.js;  img:path~caption~credit
   msfig:0               a cord or optic nerve picture from the MS page
   anything.html#...     the full tool itself, in the panel */
(() => {
const $ = (s, r = document) => r.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const got = {}, js = src => got[src] || (got[src] = document.querySelector(`script[src="${src}"]`) ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete got[src]; no(new Error(src)); }; document.head.appendChild(s); }));
const NB = window.NSBack || {push() {}, trim() {}, depth: () => 0, skip() {}};
const PAD = 3, LV = {1: 'pv', 2: 'jc', 3: 'it', 4: 'dw'}, buf = {};
const load = (n, on) => buf[n] || (buf[n] = (async () => { const r = await fetch(`data/${n}.b64.txt`); if (!r.ok) throw new Error(n); const rd = r.body.getReader(), ch = []; let k = 0; for (;;) { const {done, value} = await rd.read(); if (done) break; ch.push(value); k += value.length; on && on(k); } const t = atob(new TextDecoder().decode(await new Blob(ch).arrayBuffer()).trim()), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return u.buffer; })().catch(e => { delete buf[n]; throw e; }));
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, wait = ms => new Promise(r => setTimeout(r, ms));

/* Teach mode puts the panel into its own stage instead of sliding it over the page */
let docked = null;
function dock(el) { build(); docked = el; if (isOpen) { isOpen = false; root.classList.remove('open'); document.documentElement.classList.remove('haspk'); } job++; stopFlick(); if (eeg) { eeg.dispose(); eeg = null; } root.classList.toggle('dock', !!el); root.inert = true; (el || document.body).appendChild(root); if (frame) { frame.remove(); frame = null; } }
let root, P, V, I, T, mriBox, nv = null, isOpen = false, base = 0, cur = null, eeg = null, frame = null, from = null, slid = Promise.resolve(), onclose = null;
function build() {
  if (root) return; root = document.createElement('div'); root.className = 'pk'; root.inert = true;
  root.innerHTML = `<div class="pkdim"></div><section class="pkp" role="dialog" aria-modal="true" aria-label="Look at it"><header><span class="pkg" aria-hidden="true"></span><h2></h2><button class="pkx" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg><span>Close</span></button></header><div class="pkv"></div><div class="pki"></div></section>`;
  document.body.appendChild(root); P = $('.pkp', root); V = $('.pkv', root); I = $('.pki', root); T = $('h2', root);
  mriBox = document.createElement('div'); mriBox.className = 'pkm'; mriBox.innerHTML = '<canvas id="pkgl"></canvas><i class="pkring" hidden></i><div class="mlab"></div>'; mriBox.hidden = true; V.appendChild(mriBox);
  $('.pkx', root).onclick = () => close(); $('.pkdim', root).onclick = () => close();
  /* swipe the title bar away: to the right on a wide screen, down on a phone */
  const h = $('header', P); let d = null; const wide = () => innerWidth > 900;
  h.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; d = {x: e.clientX, y: e.clientY, m: 0}; h.setPointerCapture(e.pointerId); P.style.transition = 'none'; });
  h.addEventListener('pointermove', e => { if (!d) return; d.m = Math.max(0, wide() ? e.clientX - d.x : e.clientY - d.y); P.style.transform = wide() ? `translateX(${d.m}px)` : `translateY(${d.m}px)`; });
  const up = () => { if (!d) return; const m = d.m; d = null; P.style.transition = ''; P.style.transform = ''; if (m > 90) close(); }; h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up);
  I.addEventListener('click', act);
}
addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen && !document.documentElement.classList.contains('laser')) { e.stopPropagation(); close(); } });
addEventListener('message', e => { if (e.origin === location.origin && e.data === 'pk-close' && isOpen) close(); });

/* ---------- open and close ---------- */
function open(spec, o = {}) {
  build(); if (docked) { isOpen = true; root.inert = false; root.classList.add('open'); slid = Promise.resolve(); return run(spec, o); }
  const first = !isOpen;
  if (first) { isOpen = true; from = document.activeElement; base = NB.depth(); NB.push(() => { hide(); }); root.inert = false; root.classList.add('open'); document.documentElement.classList.add('haspk'); slid = still ? Promise.resolve() : wait(300); $('.pkx', root).focus({preventScroll: true}); }
  else { const was = cur; NB.push(() => run(was[0], was[1])); }
  run(spec, o);
}
function hide() { if (!isOpen) return; isOpen = false; root.classList.remove('open'); root.inert = true; document.documentElement.classList.remove('haspk'); stopFlick(); const f = from; setTimeout(() => { if (isOpen) return; if (eeg) { eeg.dispose(); eeg = null; } if (frame && frame.dataset.heavy) { } V.querySelectorAll('.pkh').forEach(x => x.remove()); }, 320); if (f && f.isConnected && f.focus) f.focus({preventScroll: true}); if (onclose) onclose(); }
function close() { if (!isOpen) return; if (docked) { isOpen = false; root.classList.remove('open'); root.inert = true; job++; stopFlick(); if (eeg) { eeg.dispose(); eeg = null; } V.querySelectorAll('.pkh').forEach(x => x.remove()); return; } NB.trim(base); hide(); }
/* the Back button first undoes steps inside a tool, then closes */
function back() { if (!isOpen || !frame || frame.hidden) return false; try { const n = frame.contentWindow.NSBack; if (n && n.depth() > 0) { n.go(); return true; } } catch (e) {} return false; }

let job = 0;
async function run(spec, o = {}) {
  cur = [spec, o]; const me = ++job; stopFlick(); if (eeg) { eeg.dispose(); eeg = null; } V.querySelectorAll('.pkh').forEach(x => x.remove()); mriBox.hidden = true; if (frame) frame.hidden = true; I.innerHTML = ''; I.hidden = false; P.classList.remove('full', 'phot'); $('.pkring', root).hidden = true;
  const m = /^(mri|cmp|scan|eeg|fig|img|msfig):(.*)$/.exec(spec), k = m ? m[1] : 'page', a = m ? m[2] : spec;
  try { await ({mri: doMri, cmp: doCmp, scan: doScan, eeg: doEeg, fig: doFig, img: doFig, msfig: doMsFig, page: doPage})[k](a, o, me, k); }
  catch (e) { console.error(e); if (me === job) { T.textContent = o.title || 'Not loaded'; I.innerHTML = '<p>This did not load. Check your connection, close this and tap the word again.</p>'; } }
}
const task = o => o.text ? `<p class="pkt">${esc(o.text)}</p>` : '', full = (h, t = 'Open the full tool') => `<a class="chip" href="${h}" data-go="${h}">${t}</a>`;

/* ---------- MRI ---------- */
const viewer = async () => { await js('lib/niivue.umd.js'); if (nv) return nv; mriBox.hidden = false; const n = new niivue.Niivue({backColor: [0, 0, 0, 1], crosshairColor: [1, 1, 1, .75], crosshairWidth: .4, crosshairGap: 14, isResizeCanvas: true, isRadiologicalConvention: true}); await n.attachTo('pkgl'); const d = n.drawScene.bind(n); n.drawScene = (...x) => { const r = d(...x); ring(); return r; }; return nv = n; };
let mark = null, loaded = '', anim = 0;
function ring() { const e = $('.pkring', root); if (!mark || !nv || !nv.volumes.length || S.plane === 3) { e.hidden = true; return; } try { const d = devicePixelRatio || 1, mm = nv.frac2mm(nv.scene.crosshairPos), ax = [2, 1, 0][S.plane], q = nv.frac2canvasPos(nv.mm2frac(mark.mm)), o2 = mark.mm.slice(); o2[ax === 0 ? 1 : 0] += mark.r; const w = nv.frac2canvasPos(nv.mm2frac(o2)); if (!q || !w || Math.abs(mm[ax] - mark.mm[ax]) > mark.r) { e.hidden = true; return; } const R = Math.max(15, Math.hypot(w[0] - q[0], w[1] - q[1]) / d * 1.35); e.hidden = false; e.style.cssText = `left:${q[0] / d - R}px;top:${q[1] / d - R}px;width:${2 * R}px;height:${2 * R}px`; } catch (x) { e.hidden = true; } }
const move = (mm, ms = 650) => { const f = nv.frac2mm(nv.scene.crosshairPos), t0 = performance.now(), id = ++anim; if (still) ms = 1; const st = n => { if (id !== anim) return; const k = Math.min(1, (n - t0) / ms), e = 1 - (1 - k) ** 3; nv.scene.crosshairPos = nv.mm2frac([0, 1, 2].map(i => f[i] + (mm[i] - f[i]) * e)); nv.drawScene(); if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); };
const lut = cs => { const l = {R: [], G: [], B: [], A: [], I: [], labels: []}; for (let i = 0; i <= cs.length + PAD; i++) { const c = cs[i - PAD - 1]; l.R.push(c ? c[0] : 0); l.G.push(c ? c[1] : 0); l.B.push(c ? c[2] : 0); l.A.push(c ? 255 : 0); l.I.push(i); l.labels.push(''); } return l; };
async function volumes(key, names, cols, me) { /* the last one is a label map */
  const lab = $('.mlab', mriBox), n = await viewer(); mriBox.hidden = false; if (loaded === key) { lab.textContent = ''; return true; } lab.textContent = 'Loading the scan';
  const b = []; for (const x of names) b.push(await load(x, g => { if (me === job) lab.textContent = `Loading the scan, ${(g / 1048576).toFixed(1)} MB`; })); await slid; if (me !== job) return false;
  loaded = ''; while (n.volumes.length) n.removeVolume(n.volumes[0]); for (let i = 0; i < b.length; i++) await n.loadFromArrayBuffer(b[i].slice(0), `v${i}.nii.gz`);
  const L = n.volumes[b.length - 1], im = L.img; for (let i = 0; i < im.length; i++) if (im[i]) im[i] += PAD; L.global_max = L.cal_max = cols.length + PAD; L.setColormapLabel(lut(cols)); for (let i = 0; i < b.length - 1; i++) if (!key.startsWith('ms_case')) { n.volumes[i].cal_min = 0; n.volumes[i].cal_max = 255; }
  loaded = key; lab.textContent = ''; return me === job;
}
const S = {kind: '', plane: 0, col: true, seq: 'flair', i: 0};
const planes = () => `<div class="seg">${['Axial', 'Coronal', 'Sagittal'].map((n, i) => `<button class="chip${S.plane === i ? ' on' : ''}" data-a="plane" data-v="${i}">${n}</button>`).join('')}</div>`;
const paint = () => { const L = nv.volumes[nv.volumes.length - 1]; L.opacity = S.col ? S.kind === 'mri' ? .5 : .55 : 0; nv.updateGLVolume(); };
const rad = v => Math.max(4, Math.cbrt(v * 3 / 4 / Math.PI) * 1.25);

async function doMri(a, o, me) {
  await Promise.all([js('ms-content.js'), js('ms-scans.js')]); if (me !== job) return; const [c, k, i, pl, sq] = a.split('/'), C = MSSCANS[c]; Object.assign(S, {kind: 'mri', c, k, i: +i || 0, plane: +pl || 0, seq: sq || 'flair', col: false}); infoMri(o);
  if (!await volumes(`ms_${c}_${S.seq}`, [`ms_${c}_${S.seq}`, `ms_${c}_les`], [1, 2, 3, 4].map(x => MS.loc[LV[x]].c), me)) return; goMri(true);
}
function goMri(first) { const L = MSSCANS[S.c].les.filter(l => l.c === S.k), l = L[S.i % L.length]; mark = {mm: l.mm, r: rad(l.v)}; nv.setSliceType(S.plane); paint(); if (first) { const s = l.mm.slice(); s[[2, 1, 0][S.plane]] += 18; nv.scene.crosshairPos = nv.mm2frac(s); } move(l.mm, first ? 800 : 600); }
function infoMri(o = cur[1]) {
  const C = MSSCANS[S.c], L = C.les.filter(l => l.c === S.k), m = MS.loc[S.k]; T.textContent = `${m.n} lesion`;
  I.innerHTML = task(o) + `<p class="pkl"><i class="dot" style="background:rgb(${m.c})"></i><b>${S.k === 'dw' ? 'Does not count for McDonald' : 'Counts for McDonald'}</b><span>Lesion ${S.i % L.length + 1} of ${L.length} here</span></p><p>${esc(m.d)}</p>
  <div class="pkc"><button class="btn" data-a="next">Next one</button><button class="chip${S.col ? ' on' : ''}" data-a="col">Colour every lesion</button><div class="seg"><button class="chip${S.seq === 'flair' ? ' on' : ''}" data-a="seq" data-v="flair">FLAIR</button><button class="chip${S.seq === 't1' ? ' on' : ''}" data-a="seq" data-v="t1">T1</button></div>${planes()}</div>
  <div class="pkc"><span class="mute">Other places</span>${['pv', 'jc', 'it', 'dw'].filter(k => k !== S.k && C.cnt[k]).map(k => `<button class="chip" data-a="loc" data-v="${k}"><i class="dot" style="background:rgb(${MS.loc[k].c})"></i>${esc(MS.loc[k].n)}</button>`).join('')}${full('ms.html#mri')}</div>
  <p class="src">Real MRI, ${esc(C.who.toLowerCase())}. The patient's right is on your left. Experts drew the lesions; the place was assigned by software. Lesjak et al. 2018, CC BY.</p>`;
}
async function doCmp(a, o, me) {
  await js('ms-scans.js'); if (me !== job) return; const [p, i] = a.split('/'); Object.assign(S, {kind: 'cmp', p, i: +i || 0, plane: 0, col: false, w: 1}); infoCmp(o);
  if (!await volumes(`ms_${p}`, [`ms_${p}_t1`, `ms_${p}_t2`, `ms_${p}_chg`], [[255, 90, 90], [110, 195, 255], [110, 195, 255]], me)) return; nv.setSliceType(0); when(1); goCmp(true); setTimeout(() => { if (me === job && isOpen && S.kind === 'cmp' && S.w === 1) when(2); }, 1500);
}
const when = w => { S.w = w; if (!nv || nv.volumes.length < 3) return; nv.volumes[1].opacity = w === 2 ? 1 : 0; paint(); I.querySelectorAll('[data-a=when]').forEach(b => b.classList.toggle('on', +b.dataset.v === w)); $('.mlab', mriBox).textContent = w === 1 ? 'Old scan' : 'New scan'; };
let fl = 0; const stopFlick = () => { clearInterval(fl); fl = 0; };
function goCmp(first) { const G = MSPAIRS[S.p].les.filter(l => l.t === 'grow'), l = G[S.i % G.length]; mark = {mm: l.mm, r: rad(l.vol)}; move(l.mm, first ? 500 : 600); }
function infoCmp(o = cur[1]) { const C = MSPAIRS[S.p], G = C.les.filter(l => l.t === 'grow'); T.textContent = 'Old scan and new scan';
  I.innerHTML = task(o) + `<p class="pkl"><b>Change ${S.i % G.length + 1} of ${G.length}</b><span>${Math.round(C.days / 30.4)} months between the scans</span></p><p>The ring marks a place the experts called new or bigger. Switch between the two scans and watch it.</p>
  <div class="pkc"><div class="seg"><button class="chip${S.w === 1 ? ' on' : ''}" data-a="when" data-v="1">Old</button><button class="chip${S.w === 2 ? ' on' : ''}" data-a="when" data-v="2">New</button></div><button class="chip" data-a="flick">Flicker</button><button class="btn" data-a="next">Next change</button>${full('ms.html#compare')}</div>
  <p class="src">Real MRI, ${esc(C.who.toLowerCase())}, ${esc(C.course)}. The patient's right is on your left. open_ms_data, CC BY.</p>`; }
async function doScan(a, o, me) {
  await js('stroke-scans.js'); if (me !== job) return; const [key, sq] = a.split('/'), c = STSCANS.find(s => s.key === key); Object.assign(S, {kind: 'scan', key, plane: 0, col: false, seq: sq || 'dwi'}); infoScan(o);
  if (!await volumes(`st_${key}_${S.seq}`, [`st_${key}_${S.seq}`, `st_${key}_les`], [[255, 80, 80]], me)) return; nv.setSliceType(0); mark = {mm: c.mm, r: Math.min(26, rad(c.vol * 1000))}; paint(); const s = c.mm.slice(); s[2] += 24; nv.scene.crosshairPos = nv.mm2frac(s); move(c.mm, 900);
}
function infoScan(o = cur[1]) { const c = STSCANS.find(s => s.key === S.key); T.textContent = c.t;
  I.innerHTML = task(o) + `<p><b>Where.</b> ${esc(c.where)}</p><p><b>Expect.</b> ${esc(c.expect)}</p><div class="pkc"><button class="chip${S.col ? ' on' : ''}" data-a="col">Show the infarct</button>${c.adc ? `<div class="seg"><button class="chip${S.seq === 'dwi' ? ' on' : ''}" data-a="sseq" data-v="dwi">DWI</button><button class="chip${S.seq === 'adc' ? ' on' : ''}" data-a="sseq" data-v="adc">ADC</button></div>` : ''}<div class="seg"><button class="chip" data-a="z" data-v="6">Slice up</button><button class="chip" data-a="z" data-v="-6">Slice down</button></div>${full('stroke.html#scans')}</div>
  <p class="src">Real acute stroke MRI, ${c.sex === 'M' ? 'man' : 'woman'} aged ${esc(c.age)}, NIHSS ${c.nihss ?? 'not recorded'}. The patient's right is on your left. SOOP, OpenNeuro ds004889, CC0. The artery reading is this site's.</p>`; }

/* ---------- buttons under the picture ---------- */
function act(e) {
  const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); const f = document.querySelector('.les h1'); close(); if (PEEK.leave) PEEK.leave(g.dataset.go, f ? f.textContent : ''); else location.href = g.dataset.go; return; }
  const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a, v = b.dataset.v, p = {...S}, cp = nv && nv.volumes.length ? [...nv.frac2mm(nv.scene.crosshairPos)] : null, me = job; if (!nv || !nv.volumes.length) return;
  if (a === 'flick') { if (fl) { stopFlick(); b.classList.remove('on'); } else { b.classList.add('on'); fl = setInterval(() => when(S.w === 1 ? 2 : 1), 650); } return; }
  NB.push(() => { if (me !== job) return; const rl = p.seq !== S.seq; Object.assign(S, p); if (rl) return run(cur[0], cur[1]); if (S.kind === 'mri') { infoMri(); goMri(); } if (S.kind === 'cmp') { infoCmp(); when(S.w); goCmp(); } if (S.kind === 'scan') { infoScan(); paint(); move(cp); } });
  if (a === 'z') { cp[2] += +v; move(cp, 200); return; }
  if (a === 'when') { stopFlick(); I.querySelector('[data-a=flick]').classList.remove('on'); return when(+v); }
  if (a === 'plane') { S.plane = +v; infoMri(); return goMri(); }
  if (a === 'col') { S.col = !S.col; paint(); b.classList.toggle('on', S.col); return; }
  if (a === 'next') { S.i++; if (S.kind === 'mri') { infoMri(); goMri(); } else { infoCmp(); goCmp(); } return; }
  if (a === 'loc') { S.k = v; S.i = 0; infoMri(); return goMri(); }
  if (a === 'seq') { S.seq = v; infoMri(); volumes(`ms_${S.c}_${v}`, [`ms_${S.c}_${v}`, `ms_${S.c}_les`], [1, 2, 3, 4].map(x => MS.loc[LV[x]].c), me).then(ok => { if (ok) { nv.scene.crosshairPos = nv.mm2frac(cp); goMri(); } }); return; }
  if (a === 'sseq') { S.seq = v; infoScan(); volumes(`st_${S.key}_${v}`, [`st_${S.key}_${v}`, `st_${S.key}_les`], [[255, 80, 80]], me).then(ok => { if (ok) { nv.scene.crosshairPos = nv.mm2frac(cp); paint(); } }); }
}

/* ---------- EEG, pictures, full tools ---------- */
const slot = c => { const d = document.createElement('div'); d.className = 'pkh ' + (c || ''); V.appendChild(d); return d; };
async function doEeg(a, o, me) { await js('eeg.js'); if (me !== job) return; const [k, t, w] = a.split('/'), m = EEGV.R[k], op = {}; if (t !== undefined && t !== '') op.t = +t; if (w) op.win = +w; T.textContent = m.n;
  I.innerHTML = task(o) + `<p>${esc(m.note)}</p><div class="pkc">${full('epi.html#eeg/' + k, 'All recordings')}</div><p class="src">Real recording. ${esc(m.s)}. Negative is up.</p>`; const h = slot(); await slid; if (me !== job) return; eeg = EEGV.view(h, k, op); }
async function doFig(a, o, me, kind) { const [k, cap, cr] = a.split('~'); let src = k, credit = cr || '', sz = null; if (kind === 'fig') { src = `img/co/${k}.webp`; const f = FIGS[k]; sz = f; credit = f ? f[2] === 'OS' ? 'OpenStax, Anatomy and Physiology 2e, CC BY 4.0' : `${esc(f[2])}, ${f[4]}${f[5] ? ', cropped' : ''}. <a href="${/^http/.test(f[3]) ? '' : 'https://doi.org/'}${esc(f[3])}" target="_blank" rel="noopener">Source</a>` : ''; }
  P.classList.add('phot'); T.textContent = o.title || 'Published picture'; const h = slot('pic'); h.innerHTML = `<img src="${src}" alt="${esc(cap || '')}">`; I.innerHTML = task(o) + `<p>${esc(cap || '')}</p><p class="src">${kind === 'fig' ? credit : esc(credit)}</p>`; }
async function doMsFig(a, o, me) { await js('ms-content.js'); if (me !== job) return; const f = MS.cordfigs[+a]; P.classList.add('phot'); T.textContent = f.t; slot('pic').innerHTML = `<img src="${f.img}" alt="${esc(f.t)}">`; I.innerHTML = task(o) + `<p>${esc(f.txt)}</p><div class="pkc">${full('ms.html#cord', 'Cord and eye page')}</div><p class="src">${esc(f.src)}</p>`; }
const TN = {'anat.html': 'Anatomy', 'brain.html': 'Brain MRI', 'stroke.html': 'Stroke', 'ms.html': 'Multiple sclerosis', 'epi.html': 'Epilepsy', 'periph.html': 'Peripheral nerve'};
const mk = () => { if (frame) return; frame = document.createElement('iframe'); frame.className = 'pkf'; frame.title = 'Tool'; frame.hidden = true; };
async function doPage(h, o, me) { const [f, hash = ''] = h.split('#'), url = `${f}?peek${docked ? '&stage' : ''}#${hash}`; P.classList.add('full'); T.textContent = o.title || TN[f] || 'Tool'; I.innerHTML = task(o) + `<div class="pkc">${full(h, 'Open as a page')}</div>`; const w = slot('wait'); w.innerHTML = '<p>Opening</p>'; mk();
  if (!frame.isConnected || frame.dataset.f !== f) { frame.remove(); frame.dataset.f = f; frame.dataset.ok = ''; await slid; if (me !== job) return; frame.onload = () => { frame.dataset.ok = 1; }; frame.src = url; V.appendChild(frame); } else { try { frame.contentWindow.location.replace(new URL(url, location.href).href); } catch (e) { frame.src = url; } }
  frame.hidden = false; for (let i = 0; i < 80 && me === job; i++) { let ok = false; try { ok = frame.contentDocument && frame.contentDocument.querySelector('#app')?.children.length > 0; } catch (e) {} if (ok) { w.remove(); return; } await wait(100); }
  if (me === job) w.innerHTML = '<p>This tool is slow to open here. Use "Open as a page" below.</p>'; }

/* ---------- get ready while the reader reads ---------- */
const idle = f => (window.requestIdleCallback || (x => setTimeout(x, 600)))(f, {timeout: 4000});
function warm(specs) { const s = new Set(specs); if (!s.size) return; idle(async () => { try { build();
  for (const x of s) { const m = /^(mri|cmp|scan|eeg):([^/]+)/.exec(x); if (!m) continue; if (m[1] === 'eeg') { await js('eeg.js'); await EEGV.load(m[2]); continue; } await js('lib/niivue.umd.js'); const c = m[2]; if (m[1] === 'mri') { await js('ms-content.js'); await js('ms-scans.js'); await load(`ms_${c}_flair`); await load(`ms_${c}_les`); } if (m[1] === 'scan') { await js('stroke-scans.js'); await load(`st_${c}_dwi`); await load(`st_${c}_les`); } }
  const p = [...s].find(x => /^[a-z]+\.html/.test(x)); if (p && !isOpen && !frame && !docked) { const [f, h = ''] = p.split('#'); mk(); frame.dataset.f = f; frame.src = `${f}?peek#${h}`; V.appendChild(frame); frame.hidden = false; }
} catch (e) { console.warn('warm', e); } }); }
window.PEEK = {open, close, dock, back, warm, get isOpen() { return isOpen; }, set onclose(f) { onclose = f; }, leave: null};
})();
