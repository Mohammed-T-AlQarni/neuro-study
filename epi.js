/* Epilepsy and EEG module. EEG data: PhysioNet (ODC-BY 1.0). */
(() => {
const E = window.EPI;
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const KEY = 'epi:v1';
let S = {}; try { S = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
S.missed = S.missed || []; S.cases = S.cases || {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const app = $('#app'), NB = window.NSBack || {push() {}, once() {}, skip() {}};
function route() {
  const k = ['semio', 'eeg', 'syn', 'micro'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'semio';
  document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.dataset.r === k));
  const v = document.createElement('section'); v.className = 'view'; app.replaceChildren(v);
  ({semio, eeg, syn, micro})[k](v); window.scrollTo({top: 0});
}
window.addEventListener('hashchange', route);
let segs = null, ms = null;
const getJSON = async (u) => (await fetch(u)).json();

/* ---------- Semiology ---------- */
const picked = new Set(); let domLeft = true, sci = 0;
function semio(v) {
  v.innerHTML = `<div class="vh"><div><h2>From seizure to lobe</h2><p class="mute" style="margin:0;max-width:720px">What the patient feels first and what witnesses see tell you where a focal seizure starts. Tick what happened and see the lobe and side; then try the cases.</p></div></div>
  <div class="walk">
    <div class="card"><h3>What happened?</h3><div class="opts" id="sg">${E.signs.map(s => `<button class="opt" data-id="${s.id}"><span class="box"></span><span><b>${esc(s.n)}</b><small>${esc(s.d)}</small></span></button>`).join('')}</div>
      <div class="ctl"><span class="small mute">Which side of the body?</span><button class="chip" id="sideL">Signs on the left of the body</button><button class="chip on" id="sideR">Signs on the right of the body</button></div></div>
    <aside><div class="verdict" id="sv"></div></aside>
  </div>
  <div class="card quizc" id="scq" style="margin-top:16px"></div>`;
  v.querySelectorAll('#sg .opt').forEach(b => b.onclick = () => { picked.has(b.dataset.id) ? picked.delete(b.dataset.id) : picked.add(b.dataset.id); syncS(); });
  $('#sideL').onclick = () => { domLeft = false; syncS(); }; $('#sideR').onclick = () => { domLeft = true; syncS(); };
  syncS(); drawSc();
}
function syncS() {
  document.querySelectorAll('#sg .opt').forEach(b => { const on = picked.has(b.dataset.id); b.classList.toggle('on', on); $('.box', b).textContent = on ? '✓' : ''; });
  $('#sideL').classList.toggle('on', !domLeft); $('#sideR').classList.toggle('on', domLeft);
  const sel = E.signs.filter(s => picked.has(s.id)), lob = {}, side = {left: 0, right: 0};
  const body = domLeft ? 'right' : 'left', other = domLeft ? 'left' : 'right';
  for (const s of sel) {
    if (s.lobe) lob[s.lobe] = (lob[s.lobe] || 0) + 1;
    if (s.side === 'contra') side[other]++; else if (s.side === 'ipsi') side[body]++; else if (s.side === 'dom') side.left++; else if (s.side === 'nondom') side.right++;
  }
  const best = Object.entries(lob).sort((a, b) => b[1] - a[1])[0], sv = $('#sv');
  if (!sel.length) { sv.className = 'verdict no'; sv.innerHTML = `<span class="pill">Waiting</span><div class="big">Tick what happened</div><p style="margin:0">Set which side of the body the one-sided signs were on.</p>`; return; }
  const sd = side.left === side.right ? (side.left ? 'conflicting' : 'not lateralised yet') : side.left > side.right ? 'left hemisphere' : 'right hemisphere';
  sv.className = 'verdict ok';
  sv.innerHTML = `<span class="pill">${sel.length} feature${sel.length > 1 ? 's' : ''}</span><div class="big">${best ? esc(E.lobes[best[0]]) : 'Lobe unclear'} · ${esc(sd)}</div><p class="small" style="margin:0">Side reasoning: one-sided signs on the ${body} of the body point to the ${other} hemisphere when they are contralateral (dystonia, clonic jerks, version, Todd paresis) and to the ${body} hemisphere when they are ipsilateral (automatisms, nose wiping). Speech: aphasia afterwards suggests the dominant side (usually left); normal speech during the seizure suggests the non-dominant side.</p><div class="warn">Semiology shows where the seizure is when the sign appears, which may not be where it began. Confirm with EEG and MRI.</div>`;
}
function drawSc() {
  const c = E.semioCases[sci % E.semioCases.length], box = $('#scq');
  const opts = [...new Set(Object.keys(E.lobes).filter(k => k !== 'hyp'))];
  box.innerHTML = `<span class="pill">Case ${sci % E.semioCases.length + 1} of ${E.semioCases.length}</span><p class="q">${esc(c.s)}</p><h3 style="margin:4px 0 8px">Lobe</h3><div class="choice" id="cl">${opts.map(k => `<button data-l="${k}">${esc(E.lobes[k])}</button>`).join('')}</div><h3 style="margin:12px 0 8px">Side</h3><div class="choice" id="cs"><button data-s="left">Left</button><button data-s="right">Right</button></div><div id="sfb"></div>`;
  let L = null, Sd = null;
  const undoPick = (a, set) => { if (L || Sd) NB[(a === 'l' ? L : Sd) ? 'push' : 'skip'](back(a, a === 'l' ? L : Sd, set)); else NB.push(back(a, null, set)); }, back = (a, old, set) => () => { set(old); box.querySelectorAll(`[data-${a}]`).forEach(x => x.classList.toggle('on', x.dataset[a] === old)); };
  const check = () => {
    if (!L || !Sd) return;
    const ok = L === c.lobe && Sd === c.side;
    box.querySelectorAll('[data-l]').forEach(x => x.classList.toggle('right', x.dataset.l === c.lobe)); box.querySelectorAll('[data-s]').forEach(x => x.classList.toggle('right', x.dataset.s === c.side));
    if (L !== c.lobe) box.querySelector(`[data-l="${L}"]`).classList.add('wrong'); if (Sd !== c.side) box.querySelector(`[data-s="${Sd}"]`).classList.add('wrong');
    if (!ok) { window.NSR && NSR.add({m: 'Epilepsy', q: c.s, a: `${E.lobes[c.lobe]}, ${c.side}`, why: c.why}); }
    S.cases[sci % E.semioCases.length] = ok ? 2 : 1; save();
    $('#sfb').innerHTML = `<div class="fb">${ok ? '<b style="color:var(--ok)">Right.</b> ' : `<b>${esc(E.lobes[c.lobe])}, ${c.side}.</b> `}${esc(c.why)}</div><div class="ctl"><button class="btn" id="snx">Next case</button></div>`;
    $('#snx').onclick = () => { NB.push(() => { sci--; drawSc(); }); sci++; drawSc(); };
  };
  $('#cl').onclick = e => { const b = e.target.closest('[data-l]'); if (!b || $('#snx') || b.dataset.l === L) return; undoPick('l', x => { L = x; }); L = b.dataset.l; box.querySelectorAll('[data-l]').forEach(x => x.classList.toggle('on', x === b)); check(); };
  $('#cs').onclick = e => { const b = e.target.closest('[data-s]'); if (!b || $('#snx') || b.dataset.s === Sd) return; undoPick('s', x => { Sd = x; }); Sd = b.dataset.s; box.querySelectorAll('[data-s]').forEach(x => x.classList.toggle('on', x === b)); check(); };
}

/* ---------- Real EEG viewer ---------- */
const REC = {closed: 'Awake, eyes closed', open: 'Awake, eyes open', seizure: 'Recorded seizure'};
const NOTE = {
  closed: 'Healthy adult at rest with eyes closed. Look at the chains ending in O1 and O2 (rows 4, 8, 12 and 16): a regular 8–13 Hz alpha rhythm. In this recording, alpha-band power over the occipital chains was about 18 times higher than with eyes open.',
  open: 'The same person with eyes open. The posterior alpha rhythm has gone ("blocked"): this reactivity is a sign of a normal background. Large slow deflections in the frontal chains (FP1, FP2) are eye blinks, a common artefact. The scale is the same as the eyes-closed recording.',
  seizure: 'A child with epilepsy (CHB-MIT case chb01, file 03). The seizure was annotated from 2996 to 3036 s (white lines). In this site\'s analysis, the activity grew most first over the right temporal chain (F8-T8, T8-P8, P8-O2), then spread to both sides. Some of the large slow activity is movement artefact.',
};
let ev = {rec: 'closed', t: 0, gain: 1, win: 10};
function eeg(v) {
  v.innerHTML = `<div class="vh"><div><h2>Real EEG</h2><p class="mute" style="margin:0;max-width:720px">Three real scalp recordings in a longitudinal bipolar ("double banana") montage, filtered 1–40 Hz. Drag the slider or use the buttons to page through time.</p></div>
  <div class="seg" id="recs">${Object.entries(REC).map(([k, n]) => `<button class="chip ${k === ev.rec ? 'on' : ''}" data-r="${k}">${n}</button>`).join('')}</div></div>
  <div class="card" style="padding:12px"><canvas class="eegc" id="ec"></canvas>
    <div class="ctl"><button class="chip" id="eb">◀ Earlier</button><input type="range" id="et" min="0" max="10" step="0.5" value="0" style="flex:1;accent-color:#fff" aria-label="Time"><button class="chip" id="ef">Later ▶</button><button class="chip" id="eg1">Gain −</button><button class="chip" id="eg2">Gain +</button><button class="chip" id="ew">Window ${ev.win} s</button></div>
    <p class="small" id="enote" style="margin:10px 4px 0"></p></div>
  <h3 style="margin-top:16px">Reading EEG</h3><div class="cards">${E.eegLearn.map(c => `<article class="card lc"><h3>${esc(c.t)}</h3><ul>${c.b.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join('')}</div>
  <div class="card" style="margin-top:16px"><h3>Sources</h3><ul class="small" style="margin:0;padding-left:18px">${E.sources.map(s => `<li style="margin-bottom:6px"><a href="${s.u}" target="_blank" rel="noopener">${esc(s.r)}</a></li>`).join('')}</ul></div>`;
  v.querySelector('#recs').onclick = e => { const b = e.target.closest('[data-r]'); if (!b || b.dataset.r === ev.rec) return; mem(); ev.rec = b.dataset.r; ev.t = ev.rec === 'seizure' ? 15 : 0; v.querySelectorAll('#recs .chip').forEach(c => c.classList.toggle('on', c === b)); drawE(); };
  const mem = t => { const o = {...ev}, f = () => { Object.assign(ev, o); v.querySelectorAll('#recs .chip').forEach(c => c.classList.toggle('on', c.dataset.r === ev.rec)); $('#ew').textContent = `Window ${ev.win} s`; drawE(); }; t ? NB.once(t, f) : NB.push(f); };
  $('#et').oninput = e => { mem('s'); ev.t = +e.target.value; drawE(false); };
  $('#eb').onclick = () => { mem(); ev.t = Math.max(0, ev.t - ev.win / 2); drawE(); }; $('#ef').onclick = () => { mem(); ev.t += ev.win / 2; drawE(); };
  $('#eg1').onclick = () => { mem(); ev.gain /= 1.4; drawE(); }; $('#eg2').onclick = () => { mem(); ev.gain *= 1.4; drawE(); };
  $('#ew').onclick = e => { mem(); ev.win = ev.win === 10 ? 5 : ev.win === 5 ? 20 : 10; e.target.textContent = `Window ${ev.win} s`; drawE(); };
  window.addEventListener('resize', () => drawE(false));
  (segs ? Promise.resolve() : getJSON('data/eeg_segments.json').then(d => { segs = d; })).then(() => { if (ev.rec === 'seizure' && !ev.t) ev.t = 15; drawE(); });
}
function drawE(syncSlider = true) {
  const c = $('#ec'); if (!c || !segs) return;
  const R = segs[ev.rec], sf = R.sf, n = R.data[0].length, dur = n / sf;
  ev.t = Math.max(0, Math.min(ev.t, dur - ev.win));
  const sl = $('#et'); sl.max = Math.max(0, dur - ev.win); if (syncSlider) sl.value = ev.t;
  const dpr = devicePixelRatio || 1, W = c.clientWidth, H = c.clientHeight; c.width = W * dpr; c.height = H * dpr;
  const g = c.getContext('2d'); g.scale(dpr, dpr); g.fillStyle = '#050506'; g.fillRect(0, 0, W, H);
  const L = W < 500 ? 62 : 74, top = 22, rows = R.ch.length, rh = (H - top - 18) / rows, x0 = Math.floor(ev.t * sf), x1 = Math.min(n, Math.floor((ev.t + ev.win) * sf));
  const px = (W - L - 8) / (x1 - x0), scale = rh / (ev.rec === 'seizure' ? 380 : 260) * ev.gain;
  g.font = `${W < 500 ? 10 : 11}px Schibsted Grotesk, system-ui`; g.textBaseline = 'middle';
  for (let s = Math.ceil(ev.t); s <= ev.t + ev.win; s++) { const x = L + (s * sf - x0) * px; g.strokeStyle = 'rgba(255,255,255,.08)'; g.beginPath(); g.moveTo(x, top - 6); g.lineTo(x, H - 14); g.stroke(); g.fillStyle = '#8b8b92'; g.fillText(`${(R.t0 || 0) + s} s`, x + 3, H - 7); }
  if (R.onset) for (const m of [R.onset, R.end]) { const x = L + ((m - R.t0) * sf - x0) * px; if (x >= L && x <= W) { g.strokeStyle = 'rgba(255,255,255,.85)'; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(x, top - 10); g.lineTo(x, H - 14); g.stroke(); g.setLineDash([]); g.fillStyle = '#fff'; g.fillText(m === R.onset ? 'Seizure onset' : 'End', x + 4, top - 12); } }
  for (let r = 0; r < rows; r++) {
    const y = top + rh * (r + 0.5), d = R.data[r];
    g.fillStyle = r % 4 === 3 ? '#f2f2f2' : '#a3a3a8'; g.fillText(R.ch[r], 4, y);
    if (r % 4 === 3 && r < 16) { g.strokeStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.moveTo(L, top + rh * (r + 1)); g.lineTo(W, top + rh * (r + 1)); g.stroke(); }
    g.strokeStyle = '#e8e8ea'; g.lineWidth = 1; g.beginPath();
    for (let i = x0; i < x1; i++) { const x = L + (i - x0) * px, yy = y - d[i] * scale; i === x0 ? g.moveTo(x, yy) : g.lineTo(x, yy); }
    g.stroke();
  }
  const bar = 50 * scale; g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(W - 14, top); g.lineTo(W - 14, top + bar); g.stroke(); g.fillStyle = '#fff'; g.fillText('50 µV', W - 58, top + bar / 2);
  $('#enote').textContent = NOTE[ev.rec];
}

/* ---------- Syndromes and mimics ---------- */
function syn(v) {
  v.innerHTML = `<div class="vh"><div><h2>Epilepsy syndromes and seizure mimics</h2><p class="mute" style="margin:0;max-width:720px">Naming the syndrome guides treatment and prognosis. Telling a seizure from its mimics is the first step.</p></div></div>
  <div class="cards">${E.syndromes.map(c => `<article class="card lc"><h3>${esc(c.n)}</h3><ul>${c.b.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join('')}</div>
  <div class="card" style="margin-top:16px;overflow-x:auto"><h3>Was it a seizure?</h3><table class="ttable" style="min-width:640px"><thead><tr><th></th><th>Before</th><th>During</th><th>After</th></tr></thead><tbody>${E.mimics.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join('')}</tbody></table>
  <p class="small mute" style="margin:10px 0 0">A video of the event on the family's phone is often the single most useful test.</p></div>`;
}

/* ---------- Microstates ---------- */
function topo(canvas, pos, vals) {
  const dpr = devicePixelRatio || 1, S = canvas.clientWidth; canvas.width = S * dpr; canvas.height = S * dpr;
  const g = canvas.getContext('2d'), N = Math.round(S * dpr), img = g.createImageData(N, N);
  let xs = pos.map(p => p[0]), ys = pos.map(p => p[1]); const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2, rad = Math.max(Math.max(...xs) - cx, Math.max(...ys) - cy) * 1.08;
  const P = pos.map(p => [(p[0] - cx) / rad, (p[1] - cy) / rad]), mx = Math.max(...vals.map(Math.abs));
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = (i / N) * 2 - 1, y = 1 - (j / N) * 2, k = (j * N + i) * 4;
    if (x * x + y * y > 1) { img.data[k + 3] = 0; continue; }
    let s = 0, w = 0; for (let e = 0; e < P.length; e++) { const d2 = (x - P[e][0]) ** 2 + (y - P[e][1]) ** 2 + 1e-4, ww = 1 / (d2 * d2); s += ww * vals[e]; w += ww; }
    const v = s / w / mx, a = Math.min(1, Math.abs(v));
    const c = v > 0 ? [255, 255 - 160 * a, 255 - 200 * a] : [255 - 200 * a, 255 - 120 * a, 255];
    img.data[k] = c[0]; img.data[k + 1] = c[1]; img.data[k + 2] = c[2]; img.data[k + 3] = 255;
  }
  g.putImageData(img, 0, 0); g.scale(dpr, dpr);
  g.strokeStyle = '#111'; g.lineWidth = 1.5; g.beginPath(); g.arc(S / 2, S / 2, S / 2 - 1, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(S / 2 - 8, 3); g.lineTo(S / 2, -6 + 3); g.lineTo(S / 2 + 8, 3); g.stroke();
  g.fillStyle = 'rgba(0,0,0,.55)'; for (const p of P) { g.beginPath(); g.arc((p[0] + 1) / 2 * S, (1 - (p[1] + 1) / 2) * S, 1.3, 0, 7); g.fill(); }
}
const MSC = ['#ff6b6b', '#6ec3ff', '#ffd84d', '#78e696'];
function micro(v) {
  v.innerHTML = `<div class="vh"><div><h2>EEG microstates</h2><p class="mute" style="margin:0;max-width:720px">Computed for this site from a real 64-channel resting EEG (eyes closed). Red is positive, blue is negative; the nose is at the top. Polarity does not matter for microstates.</p></div></div>
  <div class="mscards" id="msm"></div>
  <div class="card" style="margin-top:16px"><h3>Four seconds of the recording</h3><p class="small mute" style="margin:0 0 8px">Each colour is the microstate active at that moment; the line is global field power (GFP).</p><canvas id="mseq" style="width:100%;height:130px;display:block"></canvas><p class="small" id="msstat" style="margin:10px 0 0"></p></div>
  <div class="card" style="margin-top:16px"><h3>What they are</h3><ul style="margin:0;padding-left:18px">${E.microLearn.map(x => `<li style="margin-bottom:6px">${esc(x)}</li>`).join('')}</ul><p class="small mute" id="msmeth" style="margin:10px 0 0"></p></div>`;
  (ms ? Promise.resolve() : getJSON('data/eeg_microstates.json').then(d => { ms = d; })).then(() => {
    $('#msm').innerHTML = ms.maps.map((m, i) => `<div class="card" style="padding:12px;text-align:center"><canvas class="topo" id="tp${i}"></canvas><b style="display:inline-flex;align-items:center;gap:6px;margin-top:8px"><i class="dot" style="background:${MSC[i]}"></i>Map ${i + 1}</b><div class="small mute">${Math.round(ms.coverage[i] * 100)}% of the time</div></div>`).join('');
    ms.maps.forEach((m, i) => topo($(`#tp${i}`), ms.pos, m));
    const c = $('#mseq'), dpr = devicePixelRatio || 1, W = c.clientWidth, H = c.clientHeight; c.width = W * dpr; c.height = H * dpr; const g = c.getContext('2d'); g.scale(dpr, dpr);
    const n = ms.seq.length, mxg = Math.max(...ms.gfp);
    for (let i = 0; i < n; i++) { g.fillStyle = MSC[ms.seq[i]]; g.fillRect(i / n * W, 0, W / n + 1, H - 18); }
    g.strokeStyle = '#111'; g.lineWidth = 1.5; g.beginPath(); for (let i = 0; i < n; i++) { const x = i / n * W, y = (H - 18) - ms.gfp[i] / mxg * (H - 26); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    g.fillStyle = '#a3a3a8'; g.font = '11px Schibsted Grotesk, system-ui'; for (let s = 0; s <= 4; s++) g.fillText(`${s} s`, Math.min(W - 22, s / 4 * W + 2), H - 4);
    $('#msstat').textContent = `In this recording the four maps explain ${Math.round(ms.gev * 100)}% of the variance at GFP peaks (global explained variance), and each microstate lasts on average ${Math.round(ms.meandur)} ms.`;
    $('#msmeth').textContent = `Method: ${ms.method} Maps are numbered by how much of the time they cover; matching them to the canonical classes A–D needs a template and was not done here.`;
  });
}

route();
})();
