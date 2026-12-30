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
  const h0 = location.hash.slice(1).split('/')[0], k = ['semio', 'eeg', 'syn', 'micro'].includes(h0) ? h0 : 'semio';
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
  { const w = (location.hash.split('/')[1] || '').split('+').filter(x => E.signs.some(s => s.id === x)); if (w.length) { picked.clear(); w.forEach(x => picked.add(x)); setTimeout(() => { const o = $('#sg .opt.on'); if (o) o.scrollIntoView({block: 'center'}); }, 80); } }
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
const ER = EEGV.R, GR = ['Normal', 'Artefact', 'Focal discharges', 'Generalised discharges', 'Seizures'];
const ASK = {closed: 'Normal', open: 'Normal', s1: 'Normal', s2: 'Normal', s3: 'Normal', rem: 'Normal', mus: 'Artefact', pop: 'Artefact', ecg: 'Artefact', t5: 'Focal discharge', t4: 'Focal discharge', alt: 'Focal discharge', occ: 'Focal discharge', g3: 'Generalised discharge', gfr: 'Generalised discharge', gslow: 'Generalised discharge', szl: 'Seizure', szr: 'Seizure', seizure: 'Seizure'};
let cur = 'closed', V = null, quiz = null;
function eeg(v) {
  const want = location.hash.split('/')[1]; if (ER[want]) cur = want; quiz = null;
  v.innerHTML = `<div class="vh"><div><h2>Real EEG</h2><p class="mute" style="margin:0;max-width:760px">${Object.keys(ER).length} real scalp recordings, drawn the way a hospital draws them: bipolar chains, negative up. Drag the tracing or the slider to move through time.</p></div><div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn ghost" href="course.html#epi/5">Learn to read EEG</a><button class="btn" id="eq">Test me</button></div></div>
  <div class="eegp"><nav class="card eegl" id="recs" aria-label="Recordings">${GR.map(g => `<h3>${g}</h3>${Object.entries(ER).filter(([, m]) => m.g === g).map(([k, m]) => `<button class="rowb" data-r="${k}">${esc(m.n)}</button>`).join('')}`).join('')}</nav>
  <div class="card eegm"><div class="eegh" id="eh"></div><div id="en" class="eegn" aria-live="polite"></div></div></div>
  <h3 style="margin-top:20px">Reading EEG in short</h3><div class="cards">${E.eegLearn.map(c => `<article class="card lc"><h3>${esc(c.t)}</h3><ul>${c.b.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join('')}</div>
  <div class="card" style="margin-top:16px"><h3>Sources</h3><ul class="small" style="margin:0;padding-left:18px">${E.sources.map(s => `<li style="margin-bottom:6px"><a href="${s.u}" target="_blank" rel="noopener">${esc(s.r)}</a></li>`).join('')}</ul></div>`;
  if (V) V.dispose(); V = EEGV.view($('#eh'), cur);
  const note = () => { $('#en').innerHTML = `<h3>${esc(ER[cur].n)}</h3><p>${esc(ER[cur].note)}</p><p class="src">${esc(ER[cur].s)}</p>`; v.querySelectorAll('#recs .rowb').forEach(b => b.classList.toggle('on', b.dataset.r === cur)); };
  const pick = k => { cur = k; quiz = null; V.set(k, {marks: true}); note(); try { history.replaceState(history.state, '', '#eeg/' + k); } catch (e) {} };
  note();
  $('#recs').onclick = e => { const b = e.target.closest('[data-r]'); if (!b || (b.dataset.r === cur && !quiz)) return; const old = cur; NB.push(() => pick(old)); pick(b.dataset.r); };
  const ask = () => { const ks = Object.keys(ASK).filter(k => k !== cur); cur = ks[Math.random() * ks.length | 0]; quiz = 1; V.set(cur, {marks: false}); v.querySelectorAll('#recs .rowb').forEach(b => b.classList.remove('on'));
    $('#en').innerHTML = `<h3>What do you see?</h3><p class="mute">Move through it first. The marks are hidden.</p><div class="seg" id="ea">${['Normal', 'Artefact', 'Focal discharge', 'Generalised discharge', 'Seizure'].map(x => `<button class="chip" data-a="${x}">${x}</button>`).join('')}</div>`;
    $('#ea').onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; NB.skip(); const ok = b.dataset.a === ASK[cur]; V.put({marks: true}); if (!ok && window.NSR) NSR.add({m: 'Epilepsy', q: `Real EEG: how would you recognise "${ER[cur].n}"?`, a: ASK[cur], why: ER[cur].note}); note(); $('#en').insertAdjacentHTML('afterbegin', `<p class="verd ${ok ? 'ok' : 'no'}">${ok ? 'Right.' : `Not quite. This is: ${ASK[cur].toLowerCase()}.`}</p>`); $('#en').insertAdjacentHTML('beforeend', '<button class="btn" id="en2">Next one</button>'); $('#en2').onclick = ask; }; };
  $('#eq').onclick = () => { const old = cur; NB.push(() => pick(old)); ask(); };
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
