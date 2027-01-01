/* Tools for the newer courses. Each course has one data file, l-<course>.js, that fills window.LAB[course] = {tools: {...}}.
   Tool types: stack (a scan you scroll through), trace (monitor and nerve recordings), hyp (a night of sleep), pics (pictures and
   clips, with side by side and a test), cases, check (tick what you found), score. All pictures and recordings are real; see src. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c])), inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const para = s => String(s || '').split(/\n\n+/).map(p => p.startsWith('- ') ? `<ul>${p.split('\n').map(l => `<li>${inl(l.replace(/^- /, ''))}</li>`).join('')}</ul>` : `<p>${inl(p)}</p>`).join('');
const FONT = '"Schibsted Grotesk",system-ui,sans-serif', YEL = '#f5c451';
const got = {}, js = src => got[src] || (got[src] = document.querySelector(`script[src="${src}"]`) ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete got[src]; no(new Error(src)); }; document.head.appendChild(s); }));
const load = async c => { window.LAB = window.LAB || {}; if (!LAB[c]) await js(`l-${c}.js`); return LAB[c]; };
const store = {}, json = f => store[f] || (store[f] = fetch(f).then(r => { if (!r.ok) throw new Error(f); return r.json(); }).catch(e => { delete store[f]; throw e; }));
const rec = async f => { const j = await json(f); if (j.d && !j.a) { const b = atob(j.d), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); j.a = new Int16Array(u.buffer); j.d = null; j.n = j.a.length / j.ch.length; j.dur = j.n / j.sf; } return j; };
const pic = {}, img = u => pic[u] || (pic[u] = new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { delete pic[u]; no(new Error(u)); }; i.src = u; }));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
const figSrc = k => { const f = (window.FIGS || {})[k]; if (!f) return ''; return `${esc(f[2])}, ${esc(f[4])}${f[5] ? ', cropped' : ''}. <a href="${/^http/.test(f[3]) ? esc(f[3]) : 'https://doi.org/' + esc(f[3])}" target="_blank" rel="noopener">Source</a>`; };

/* ---------- a scan you scroll through ----------
   c: {n: name, base, N: number of slices, cols, W, H: size of one slice in outline units, views: [[suffix, name]], start, show: {slice: [[kind, x, y, w, h] | {k, p: [[x, y]...]}]} or a json file, kinds: {k: [name, colour]}} */
function stack(host, c, o = {}) {
  let i = clamp(o.s ?? c.start ?? c.N >> 1, 0, c.N - 1), v = o.v ?? 0, on = !!o.show, marks = null, dead = false, im = null;
  host.innerHTML = `<div class="stk"><div class="sbar"><button class="chip" data-s="-" aria-label="Lower slice">◀</button><input type="range" min="0" max="${c.N - 1}" step="1" value="${i}" aria-label="Slice"><button class="chip" data-s="+" aria-label="Higher slice">▶</button>${c.views.length > 1 ? c.views.map((w, j) => `<button class="chip${j === v ? ' on' : ''}" data-v="${j}">${esc(w[1])}</button>`).join('') : ''}${c.show ? '<button class="chip" data-m="1" aria-pressed="false">Show the finding</button>' : ''}</div><canvas role="img" tabindex="0"></canvas></div>`;
  const cv = $('canvas', host), sl = $('input', host), mb = $('[data-m]', host);
  const paint = () => { if (dead) return; const W = cv.clientWidth, H = cv.clientHeight, d = Math.min(devicePixelRatio || 1, 2); if (!W || !H) return; cv.width = W * d; cv.height = H * d; const g = cv.getContext('2d'); g.scale(d, d); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.font = `13px ${FONT}`;
    if (!im) { g.fillStyle = '#b4b4bb'; g.fillText('Loading the scan', 14, 24); return; }
    const k = Math.min(W / c.W, H / c.H), x0 = (W - c.W * k) / 2, y0 = (H - c.H * k) / 2, cw = im.width / c.cols, ch = cw * c.H / c.W; g.imageSmoothingQuality = 'high'; g.drawImage(im, i % c.cols * cw + .5, (i / c.cols | 0) * ch + .5, cw - 1, ch - 1, x0, y0, c.W * k, c.H * k);
    const q = marks && marks[i];
    if (on && q) { const seen = []; q.forEach(m => { const kd = Array.isArray(m) ? m[0] : m.k, [nm, col] = c.kinds[kd] || [kd, YEL]; g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); let lx, ly;
      if (Array.isArray(m)) { const [, x, y, w, h] = m; g.roundRect(x0 + x * k, y0 + y * k, w * k, h * k, 6); lx = x0 + x * k; ly = y0 + y * k; } else { m.p.forEach((p, n) => g[n ? 'lineTo' : 'moveTo'](x0 + p[0] * k, y0 + p[1] * k)); g.closePath(); g.fillStyle = col + '33'; g.fill(); }
      g.stroke(); if (lx !== undefined && !seen.includes(nm)) { seen.push(nm); const w = g.measureText(nm).width; lx = clamp(lx, 4, W - w - 12); ly = ly < 24 ? ly + 26 : ly; g.fillStyle = 'rgba(5,5,6,.8)'; g.fillRect(lx, ly - 21, w + 10, 18); g.fillStyle = col; g.fillText(nm, lx + 5, ly - 8); } }); }
    g.fillStyle = '#b4b4bb'; g.textAlign = 'left'; g.fillText(`${i + 1} / ${c.N}`, 10, H - 10); if (c.side !== false) { g.fillText('R', 8, H / 2); g.textAlign = 'right'; g.fillText('L', W - 8, H / 2); } g.textAlign = 'left';
    if (mb) { mb.classList.toggle('on', on); mb.setAttribute('aria-pressed', on); mb.textContent = on ? 'Hide the finding' : 'Show the finding'; } cv.setAttribute('aria-label', `${o.hide ? 'Scan' : esc(c.n)}, slice ${i + 1} of ${c.N}`); };
  const set = n => { i = clamp(n, 0, c.N - 1); sl.value = i; paint(); }, look = n => { v = n; $$('[data-v]', host).forEach(b => b.classList.toggle('on', +b.dataset.v === n)); im = null; const want = c.base + '_' + c.views[n][0] + '.webp'; img(want).then(x => { if (dead || v !== n) return; im = x; paint(); }).catch(() => { host.innerHTML = '<p class="mute" style="padding:20px">This scan did not load. Reload to try again.</p>'; }); };
  if (mb && o.hide) mb.hidden = true; const mid = () => { if (marks && !marks[i]) { const k = Object.keys(marks).map(Number).filter(n => marks[n].length); if (k.length) set(k.reduce((a, b) => Math.abs(b - i) < Math.abs(a - i) ? b : a)); } };
  const reveal = b => { if (mb) mb.hidden = false; on = b; if (b) mid(); paint(); };
  if (c.show) (typeof c.show === 'string' ? json(c.show).then(j => j.o || j) : Promise.resolve(c.show)).then(m => { marks = m; if (on) mid(); paint(); });
  look(v); sl.oninput = () => set(+sl.value);
  host.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.s) set(i + (b.dataset.s === '+' ? 1 : -1)); if (b.dataset.v) look(+b.dataset.v); if (b.dataset.m) reveal(!on); };
  cv.onkeydown = e => { const d = {ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1}[e.key]; if (d) { e.preventDefault(); set(i + d); } };
  let acc = 0; cv.addEventListener('wheel', e => { if (document.documentElement.classList.contains('laser')) return; const d = e.deltaY || e.deltaX; if ((d < 0 && i === c.N - 1) || (d > 0 && i === 0)) return; e.preventDefault(); acc += d; if (Math.abs(acc) > 26) { set(i - Math.sign(acc)); acc = 0; } }, {passive: false});
  let g0 = null; cv.onpointerdown = e => { g0 = {x: e.clientX, y: e.clientY, i}; cv.setPointerCapture(e.pointerId); }; cv.onpointermove = e => { if (!g0) return; const d = e.pointerType === 'touch' ? e.clientX - g0.x : (Math.abs(e.clientX - g0.x) > Math.abs(e.clientY - g0.y) ? e.clientX - g0.x : g0.y - e.clientY); set(g0.i + Math.round(d / 11)); }; cv.onpointerup = cv.onpointercancel = () => { g0 = null; };
  const ro = new ResizeObserver(paint); ro.observe(cv); return {set, reveal, dispose() { dead = true; ro.disconnect(); }};
}

/* ---------- monitor, nerve and wrist recordings ----------
   r: {file, rows: [{c: channel, n, u, lo, hi, h, col}], t, win, mk: [[from, to, label, row]], lines: [[value, label, row]], unit: 's' | 'ms' | 'min'} */
function trace(host, r, o = {}) {
  let D = null, dead = false, t = o.t ?? r.t ?? 0, win = o.win ?? r.win ?? 10, on = o.marks !== false; const u = r.unit || 's', K = {s: 1, ms: .001, min: 60}[u];
  host.innerHTML = '<div class="eeg trc"><canvas role="img"></canvas><div class="ectl"><button class="chip" data-e="b" aria-label="Earlier">◀</button><input type="range" min="0" step="any" value="0" aria-label="Time"><button class="chip" data-e="f" aria-label="Later">▶</button><button class="chip" data-e="m">Marks</button><button class="chip" data-e="i" aria-label="Closer">+</button><button class="chip" data-e="o" aria-label="Wider">−</button></div></div>';
  const cv = $('canvas', host), sl = $('input', host), q = x => $(`[data-e="${x}"]`, host), nice = v => [.001, .002, .005, .01, .02, .05, .1, .2, .5, 1, 2, 5, 10, 20, 30, 60, 120, 300, 600, 1800, 3600].find(s => s >= v) || 3600;
  const paint = () => { if (!D || dead) return; const W = cv.clientWidth, H = cv.clientHeight, d = Math.min(devicePixelRatio || 1, 2); if (!W || !H) return; win = Math.min(win, D.dur); t = clamp(t, 0, D.dur - win); sl.max = Math.max(0, D.dur - win); sl.value = t; sl.disabled = D.dur - win < 1e-6; q('m').hidden = !(r.mk && r.mk.length) || (o.hide && !on); q('m').classList.toggle('on', on);
    cv.width = W * d; cv.height = H * d; const g = cv.getContext('2d'); g.scale(d, d); g.fillStyle = '#050506'; g.fillRect(0, 0, W, H); g.font = `12.5px ${FONT}`; g.textBaseline = 'middle';
    const L = 62, top = 22, bot = 22, R = 8, tot = r.rows.reduce((a, x) => a + (x.h || 1), 0), X = s => L + (s - t) / win * (W - L - R); let y = top; const st = nice(win / Math.max(3, (W - L) / 90));
    for (let s = Math.ceil(t / st) * st; s <= t + win + 1e-9; s += st) { g.strokeStyle = 'rgba(255,255,255,.08)'; g.beginPath(); g.moveTo(X(s), top); g.lineTo(X(s), H - bot); g.stroke(); if (X(s) < W - 34) { g.fillStyle = '#8b8b92'; g.fillText(`${+(s / K).toFixed(2)} ${u}`, X(s) + 3, H - 10); } }
    r.rows.forEach((w, n) => { const h = (H - top - bot) * (w.h || 1) / tot, a = y + 8, b = y + h - 8, Y = v => b - (v - w.lo) / (w.hi - w.lo) * (b - a), ci = typeof w.c === 'string' ? D.ch.indexOf(w.c) : w.c ?? n, off = ci * D.n, k = Array.isArray(D.k) ? D.k[ci] : D.k;
      if (n) { g.strokeStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      if (on) (r.mk || []).filter(m => (m[3] ?? n) === n).forEach(m => { const x0 = Math.max(L, X(m[0])), x1 = Math.min(W - R, X(m[1])); if (x1 <= x0) return; g.fillStyle = 'rgba(245,196,81,.15)'; g.fillRect(x0, y + 1, x1 - x0, h - 2); if (m[3] === undefined && n) return; g.fillStyle = YEL; const tw = g.measureText(m[2]).width; g.fillText(m[2], clamp((x0 + x1 - tw) / 2, L, W - tw - 4), m[3] ? y + 10 : 11); });
      (r.lines || []).filter(l => (l[2] ?? 0) === n).forEach(l => { g.strokeStyle = 'rgba(143,207,176,.75)'; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(L, Y(l[0])); g.lineTo(W - R, Y(l[0])); g.stroke(); g.setLineDash([]); g.fillStyle = '#8fcfb0'; const tw = g.measureText(l[1]).width; g.fillText(l[1], W - R - tw - 4, Y(l[0]) - 9); });
      g.fillStyle = '#f1f1f3'; g.font = `600 13px ${FONT}`; g.fillText(w.n, 6, (a + b) / 2 - 8); g.font = `12px ${FONT}`; g.fillStyle = '#9a9aa2'; g.fillText(w.u || '', 6, (a + b) / 2 + 9); if (w.ax !== false) { g.textAlign = 'right'; g.fillText(w.hi, L - 5, a + 2); g.fillText(w.lo, L - 5, b - 2); g.textAlign = 'left'; }
      g.save(); g.beginPath(); g.rect(L, y, W - L - R, h); g.clip(); g.strokeStyle = w.col || '#fff'; g.lineWidth = 1.5; g.lineJoin = 'round'; g.beginPath(); const i0 = Math.max(0, Math.floor(t * D.sf)), i1 = Math.min(D.n, Math.ceil((t + win) * D.sf) + 1), px = W - L - R, sg = w.flip ? -1 : 1;
      if ((i1 - i0) > px * 3) for (let p = 0; p < px; p++) { let lo = 1e9, hi = -1e9; for (let i = i0 + Math.floor(p * (i1 - i0) / px); i < i0 + (p + 1) * (i1 - i0) / px; i++) { const z = D.a[off + i] * k * sg; if (z < lo) lo = z; if (z > hi) hi = z; } g.moveTo(L + p, Y(lo)); g.lineTo(L + p, Y(hi) - .6); }
      else for (let i = i0; i < i1; i++) { const z = Y(D.a[off + i] * k * sg); i === i0 ? g.moveTo(X(i / D.sf), z) : g.lineTo(X(i / D.sf), z); }
      g.stroke(); g.restore(); y += h; }); cv.setAttribute('aria-label', `${r.n}. ${r.note || ''}`); };
  rec(r.file).then(j => { D = j; paint(); }).catch(() => { host.innerHTML = '<p class="mute" style="padding:20px">This recording did not load. Reload to try again.</p>'; });
  sl.oninput = () => { t = +sl.value; paint(); }; host.onclick = e => { const b = e.target.closest('[data-e]'); if (!b) return; const k = b.dataset.e; if (k === 'b') t -= win * .8; if (k === 'f') t += win * .8; if (k === 'm') on = !on; if (k === 'i' || k === 'o') { const c = t + win / 2; win = clamp(win * (k === 'i' ? .5 : 2), 6 / (D ? D.sf : 100) * 4, D ? D.dur : win); t = c - win / 2; } paint(); };
  let g0 = null; cv.onpointerdown = e => { g0 = [e.clientX, t]; cv.setPointerCapture(e.pointerId); }; cv.onpointermove = e => { if (g0) { t = g0[1] - (e.clientX - g0[0]) / (cv.clientWidth - 70) * win; paint(); } }; cv.onpointerup = cv.onpointercancel = () => { g0 = null; };
  const ro = new ResizeObserver(paint); ro.observe(cv); return {reveal(b) { on = b; paint(); }, dispose() { dead = true; ro.disconnect(); }};
}

/* ---------- one night of sleep ---------- r: {hyp: file, note} */
function hyp(host, r) {
  host.innerHTML = '<div class="eeg trc"><canvas role="img"></canvas></div>'; const cv = $('canvas', host); let J = null, dead = false;
  const paint = () => { if (!J || dead) return; const W = cv.clientWidth, H = cv.clientHeight, d = Math.min(devicePixelRatio || 1, 2); if (!W || !H) return; cv.width = W * d; cv.height = H * d; const g = cv.getContext('2d'); g.scale(d, d); g.fillStyle = '#050506'; g.fillRect(0, 0, W, H); g.font = `13px ${FONT}`; g.textBaseline = 'middle';
    const L = 58, top = 22, bot = 28, E = J.e, ord = {0: 0, 4: 1, 1: 2, 2: 3, 3: 4}, Y = s => top + 12 + ord[s] * (H - top - bot - 24) / 4, X = n => L + n / E.length * (W - L - 10), hm = n => { const [a, b] = J.start.split(':').map(Number), m = a * 60 + b + n / 2; return `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(Math.floor(m % 60)).padStart(2, '0')}`; };
    [['Awake', 0], ['REM', 4], ['N1', 1], ['N2', 2], ['N3', 3]].forEach(([n, s]) => { g.fillStyle = s === 4 ? '#8fcfb0' : '#b4b4bb'; g.fillText(n, 8, Y(s)); g.strokeStyle = 'rgba(255,255,255,.08)'; g.beginPath(); g.moveTo(L, Y(s)); g.lineTo(W - 10, Y(s)); g.stroke(); });
    const step = W < 560 ? 240 : 120; for (let n = 0; n < E.length; n += step) { g.fillStyle = '#8b8b92'; g.fillText(hm(n), X(n), H - 12); }
    g.strokeStyle = '#d8d8dd'; g.lineWidth = 1.4; g.beginPath(); let on = false; E.forEach((s, n) => { if (!(s in ord)) { on = false; return; } on ? g.lineTo(X(n), Y(s)) : g.moveTo(X(n), Y(s)); g.lineTo(X(n + 1), Y(s)); on = true; }); g.stroke(); g.strokeStyle = '#8fcfb0'; g.lineWidth = 5; g.beginPath(); E.forEach((s, n) => { if (s === 4) { g.moveTo(X(n), Y(4)); g.lineTo(X(n + 1), Y(4)); } }); g.stroke(); cv.setAttribute('aria-label', `${r.n}. ${r.note || ''}`); };
  json(r.hyp).then(j => { J = j; paint(); }).catch(() => { host.innerHTML = '<p class="mute" style="padding:20px">This recording did not load.</p>'; }); const ro = new ResizeObserver(paint); ro.observe(cv); return {reveal() {}, dispose() { dead = true; ro.disconnect(); }};
}

/* ---------- any item, drawn into a box ---------- */
function media(host, T, it, o = {}) {
  if (it.v) { host.innerHTML = `<video src="${esc(it.v)}"${it.poster ? ` poster="${esc(it.poster)}"` : ''} controls loop muted playsinline ${o.play === false ? '' : 'autoplay'} aria-label="${esc(o.hide ? 'Clip' : it.n)}"></video>`; return {reveal() {}, dispose() {}}; }
  if (it.f) { const f = FIGS[it.f] || [4, 3]; host.innerHTML = `<img src="img/co/${it.f}.webp" width="${f[0]}" height="${f[1]}" alt="${esc(o.hide ? 'Picture to read' : it.n)}"${f[6] ? '' : ' class="wh"'}>`; return {reveal() {}, dispose() {}}; }
  if (it.eeg) { let e = null; js('eeg.js').then(() => { Object.assign(EEGV.R, T.R || {}); e = EEGV.view(host, it.eeg, o.hide ? {marks: false} : {}); }); return {reveal() {}, dispose() { e && e.dispose && e.dispose(); }}; }
  if (it.hyp) return hyp(host, it); if (it.file) return trace(host, it, o); return stack(host, it, o);
}
const credit = it => it.f ? figSrc(it.f) : inl(it.src || '');
const isPic = it => !!(it.f || it.v);

/* ---------- pages ---------- */
let app, C, T, tk, live = [], seen = {}; try { seen = JSON.parse(localStorage.getItem('ns:lab')) || {}; } catch (e) {}
const mark = id => { seen[id] = 1; try { localStorage.setItem('ns:lab', JSON.stringify(seen)); } catch (e) {} };
const drop = () => { live.forEach(x => x && x.dispose && x.dispose()); live = []; }, miss = (q, a, w) => window.NSR && NSR.add({m: C.short || C.n, q: q.replace(/\*\*/g, ''), a, why: w});
const head = right => `<div class="vh"><div><h2>${esc(T.t)}</h2><p class="lead">${inl(T.d)}</p></div>${right || ''}</div>`;
const tabs = cur => T.test === false ? '' : `<div class="seg"><a class="chip${cur ? '' : ' on'}" href="#${tk}">Learn</a><a class="chip${cur === 'test' ? ' on' : ''}" href="#${tk}/test">Test me</a>${T.compare ? `<a class="chip${cur === 'compare' ? ' on' : ''}" href="#${tk}/compare">Side by side</a>` : ''}</div>`;
const ask = (box, q, done) => { box.innerHTML = `<div class="chk"><p>${inl(q.q)}</p><div class="opts">${(q.keep ? q.o : shuffle(q.o)).map(x => `<button class="opt" data-o="${esc(x)}">${inl(x)}</button>`).join('')}</div><div class="fb" hidden aria-live="polite"></div></div>`;
  box.onclick = e => { const b = e.target.closest('.opt'); if (!b || b.disabled) return; const ok = b.dataset.o === q.a; $$('.opt', box).forEach(x => { x.disabled = true; if (x.dataset.o === q.a) x.classList.add('right'); }); if (!ok) { b.classList.add('wrong'); miss(q.ctx ? q.ctx + ' ' + q.q : q.q, q.a, q.w); } const f = $('.fb', box); f.hidden = false; f.innerHTML = `<b>${ok ? 'Right.' : 'Not quite.'}</b> ${inl(q.w)}`; done && done(ok); }; };

let AT = {};
function learn(items, id) { /* stack, trace, hyp, pics: a list on the side, the thing itself in the middle */
  const g = [...new Set(items.map(x => x.g || ''))], it = items.find(x => x.id === id) || items[0], gallery = T.type === 'pics' && !id && T.grid !== false;
  if (gallery) { app.innerHTML = `<section class="view">${head(tabs())}${g.map(n => `${n ? `<h3 class="lgh">${esc(n)}</h3>` : ''}<div class="lgal">${items.filter(x => (x.g || '') === n).map(x => `<a href="#${tk}/${x.id}"><span class="${x.f && !(FIGS[x.f] || [])[6] ? 'wh' : ''}"><img src="${x.f ? `img/co/${x.f}.webp` : esc(x.poster)}" alt="" loading="lazy">${x.v ? '<i>▶</i>' : ''}</span><b>${esc(x.n)}</b></a>`).join('')}</div>`).join('')}</section>`; return; }
  app.innerHTML = `<section class="view">${head(tabs())}<div class="lab"><div class="lst${isPic(it) ? ' pic' : ''}${it.tall ? ' tall' : ''}"></div><div class="lside">${g.map(n => `${n ? `<h4>${esc(n)}</h4>` : ''}<div class="seg">${items.filter(x => (x.g || '') === n).map(x => `<a class="chip${x === it ? ' on' : ''}" href="#${tk}/${x.id}">${esc(x.c || x.n)}</a>`).join('')}</div>`).join('')}<div class="card"><h3>${esc(it.n)}</h3>${it.st ? `<p class="mute">${inl(it.st)}</p>` : ''}${para(it.note || it.w)}${(it.find || []).length ? `<div class="lfind">${it.find.map((f, j) => `<button data-j="${j}">${inl(f[0])}<em>slice ${f[1] + 1}</em></button>`).join('')}</div>` : ''}<p class="src">${credit(it)}</p></div></div></div></section>`;
  const m = media($('.lst', app), T, it, AT); live.push(m); app.onclick = e => { const b = e.target.closest('[data-j]'); if (b && m.set) m.set(it.find[b.dataset.j][1]); };
}
function test(items) {
  const Q = shuffle(items.filter(x => x.a)).slice(0, T.max || 10); let n = 0, ok = 0;
  const go = () => { drop(); if (n >= Q.length) { app.innerHTML = `<section class="view">${head(tabs('test'))}<div class="card" style="max-width:640px"><h3>${ok} of ${Q.length} right</h3><p>${ok === Q.length ? 'All of them. Try the next tool.' : 'The ones you missed are waiting in My study.'}</p><div class="seg"><button class="btn" id="again">Try again</button><a class="btn ghost" href="#${tk}">Back to learning</a></div></div></section>`; $('#again').onclick = () => test(items); return; }
    const it = Q[n]; app.innerHTML = `<section class="view">${head(tabs('test'))}<div class="lab"><div class="lst${isPic(it) ? ' pic' : ''}"></div><div class="lside"><p class="mute" style="margin:0">${n + 1} of ${Q.length}</p>${it.qs ? `<p style="margin:0">${inl(it.qs)}</p>` : ''}<div id="qb"></div><button class="btn" id="nx" hidden>${n + 1 < Q.length ? 'Next' : 'See the result'}</button></div></div></section>`;
    const m = media($('.lst', app), T, it, {marks: false, hide: true}); live.push(m); ask($('#qb'), {q: it.q || T.q || 'What is it?', o: it.o || T.o, a: it.a, w: it.w || it.note, ctx: it.qs || it.n}, r => { ok += r; m.reveal(true); $('#nx').hidden = false; $('#qb').insertAdjacentHTML('beforeend', `<p class="src" style="margin-top:10px">${credit(it)}</p>`); }); $('#nx').onclick = () => { n++; go(); scrollTo({top: 0}); }; };
  if (window.NSBack) NSBack.trim(0); go();
}
function compare(items) {
  const p = (T.pair || [items[0].id, items[1].id]).slice(); app.innerHTML = `<section class="view">${head(tabs('compare'))}<div class="lcmp">${[0, 1].map(j => `<div><select aria-label="Picture ${j + 1}" data-c="${j}">${items.map(x => `<option value="${x.id}"${x.id === p[j] ? ' selected' : ''}>${esc(x.n)}</option>`).join('')}</select><div class="lst pic"></div><div class="card"></div></div>`).join('')}</div></section>`;
  const put = j => { const h = $$('.lcmp>div', app)[j], it = items.find(x => x.id === p[j]); media($('.lst', h), T, it, {}); $('.card', h).innerHTML = `${para(it.w || it.note)}<p class="src">${credit(it)}</p>`; }; put(0); put(1);
  $$('select', app).forEach(s => s.onchange = () => { const j = +s.dataset.c, old = p[j]; p[j] = s.value; put(j); window.NSBack && NSBack.push(() => { p[j] = old; s.value = old; put(j); }); });
}
function cases(id) {
  const L = T.cases, i = Math.max(0, L.findIndex(c => c.id === id)), c = L[i];
  if (!id) { app.innerHTML = `<section class="view">${head()}<div class="lcs">${L.map((x, j) => `<a class="card" href="#${tk}/${x.id}"><small>Case ${j + 1}${seen[tk + '/' + x.id] ? '<em>Done</em>' : ''}</small><h3>${esc(x.n)}</h3><p>${inl(x.who)}</p></a>`).join('')}</div></section>`; return; }
  app.innerHTML = `<section class="view lcase"><p class="mute" style="margin:0 0 6px"><a href="#${tk}">All cases</a>, case ${i + 1} of ${L.length}</p><h2>${esc(c.n)}</h2><p class="who">${inl(c.who)}</p><div class="rd">${para(c.s)}</div>${c.clues ? `<h3>${esc(c.ct || 'Ask and examine')}</h3><div class="lcl">${c.clues.map((x, j) => `<button data-k="${j}"><b>${inl(x[0])}</b><span hidden>${inl(x[1])}</span></button>`).join('')}</div>` : ''}<div id="qs"></div></section>`;
  $$('.lcl button', app).forEach((b, j) => b.onclick = () => { b.classList.add('open'); $('span', b).hidden = false; });
  const step = n => { const d = document.createElement('div'); $('#qs').appendChild(d);
    if (n >= c.q.length) { mark(tk + '/' + c.id); d.innerHTML = `<div class="card lend"><h3>${esc(c.dx || 'What this case teaches')}</h3>${para(c.end)}${c.f ? '<div class="lst pic"></div><p class="src"></p>' : ''}<div class="seg">${i + 1 < L.length ? `<a class="btn" href="#${tk}/${L[i + 1].id}">Next case</a>` : `<a class="btn" href="#${tk}">All cases</a>`}${c.link ? `<a class="btn ghost" href="course.html#${esc(c.link)}">Read the lecture</a>` : ''}</div></div>`; if (c.f) { media($('.lst', d), T, {f: c.f, n: c.dx || c.n}); $('.src', d).innerHTML = figSrc(c.f); } return; }
    const q = c.q[n]; if (q.f || q.tbl) { const m = document.createElement('div'); m.className = 'lq'; m.innerHTML = q.tbl ? labs(q.tbl) : `<div class="lst pic"></div><p class="src">${figSrc(q.f)}</p>`; d.appendChild(m); if (q.f) media($('.lst', m), T, {f: q.f, n: 'Picture for this question'}, {hide: true}); }
    const b = document.createElement('div'); d.appendChild(b); ask(b, {...q, ctx: `${c.who}. ${c.s.split('\n')[0]}`.slice(0, 240)}, () => { step(n + 1); }); }; step(0);
}
const labs = t => `<div class="tw"><table class="ttable labs"><tr>${(t.h || ['Test', 'Result', 'Normal']).map(x => `<th>${esc(x)}</th>`).join('')}</tr>${t.r.map(r => `<tr class="${r[3] ? 'ab' : ''}">${r.slice(0, 3).map(x => `<td>${inl(x)}</td>`).join('')}</tr>`).join('')}</table></div>`;
function check() { /* groups: [{n, one: true for a single choice, items: [[key, label, small text]]}], out(selected keys) -> {lv: 'bad' | 'warn' | 'ok' | '', h, p, list} */
  const S = new Set(); app.innerHTML = `<section class="view">${head()}<div class="lab lck"><div>${T.groups.map((g, j) => `<h3>${esc(g.n)}</h3>${g.d ? `<p class="mute">${inl(g.d)}</p>` : ''}<div class="opts" data-g="${j}">${g.items.map(x => `<button class="opt${g.one ? ' radio' : ''}" data-k="${esc(x[0])}" aria-pressed="false"><span class="box"></span><span>${inl(x[1])}${x[2] ? `<small>${inl(x[2])}</small>` : ''}</span></button>`).join('')}</div>`).join('')}</div><div class="lside"><div class="lout" aria-live="polite"></div><button class="btn ghost" id="clr">Start again</button>${T.src ? `<p class="src">${inl(T.src)}</p>` : ''}</div></div></section>`;
  const paint = () => { $$('.opt', app).forEach(b => { const on = S.has(b.dataset.k); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); $('.box', b).textContent = on ? '✓' : ''; }); const r = T.out(S); $('.lout', app).className = 'lout ' + (r.lv || ''); $('.lout', app).innerHTML = `<h3>${inl(r.h)}</h3>${para(r.p)}${r.list && r.list.length ? `<ul>${r.list.map(x => `<li>${inl(x)}</li>`).join('')}</ul>` : ''}`; }; paint();
  app.onclick = e => { const b = e.target.closest('.opt[data-k]'); if (b) { const g = T.groups[b.closest('[data-g]').dataset.g], k = b.dataset.k; if (S.has(k)) S.delete(k); else { if (g.one) g.items.forEach(x => S.delete(x[0])); S.add(k); } paint(); } if (e.target.id === 'clr') { const o = [...S]; S.clear(); paint(); window.NSBack && NSBack.push(() => { o.forEach(k => S.add(k)); paint(); }); } };
}
function score() { /* parts: [{n, o: [[points, label, small]]}], read(total, values) -> text, practice: [{s, v: [points...], w}] */
  const V = T.parts.map(() => null); let P = null, deck = [];
  app.innerHTML = `<section class="view">${head(T.practice ? '<div class="seg"><button class="chip on" data-md="f">Score</button><button class="chip" data-md="p">Practise on patients</button></div>' : '')}<div class="lab lck"><div><div id="pt"></div>${T.parts.map((p, j) => `<h3>${esc(p.n)}</h3><div class="opts" data-g="${j}">${p.o.map(x => `<button class="opt radio" data-v="${x[0]}"><span class="box"></span><span>${inl(x[1])}${x[2] ? `<small>${inl(x[2])}</small>` : ''}</span><em>${x[0]}</em></button>`).join('')}</div>`).join('')}</div><div class="lside"><div class="lout" aria-live="polite"></div>${T.src ? `<p class="src">${inl(T.src)}</p>` : ''}</div></div></section>`;
  const paint = () => { $$('[data-g]', app).forEach((g, j) => $$('.opt', g).forEach(b => { const on = V[j] !== null && +b.dataset.v === V[j]; b.classList.toggle('on', on); b.classList.remove('right', 'wrong'); if (P && P.done) { if (+b.dataset.v === P.v[j]) b.classList.add('right'); else if (on) b.classList.add('wrong'); } })); const full = V.every(x => x !== null), t = V.reduce((a, b) => a + (b || 0), 0), o = $('.lout', app); o.className = 'lout';
    if (P) { $('#pt').innerHTML = `<div class="card" style="margin-bottom:14px"><h3>Score this patient</h3><p style="margin:0">${inl(P.s)}</p></div>`; o.innerHTML = P.done ? `<h3>${V.every((x, j) => x === P.v[j]) ? 'Right' : 'Not quite'}: ${P.v.reduce((a, b) => a + b, 0)}</h3>${para(P.w)}<button class="btn" data-n="1">Next patient</button>` : `<h3>${full ? 'Your score: ' + t : 'Choose one in each group'}</h3>${full ? '<button class="btn" data-ck="1">Check</button>' : ''}`; }
    else { $('#pt').innerHTML = ''; o.innerHTML = full ? `<h3>${esc(T.name || 'Total')} ${t}</h3>${para(T.read(t, V))}` : `<h3>Choose one in each group</h3><p class="mute">The total and what it means appear here.</p>`; } };
  const next = () => { if (!deck.length) deck = shuffle(T.practice); P = {...deck.pop()}; V.fill(null); paint(); scrollTo({top: 0}); };
  app.onclick = e => { const m = e.target.closest('[data-md]'); if (m) { $$('[data-md]', app).forEach(b => b.classList.toggle('on', b === m)); V.fill(null); P = null; m.dataset.md === 'p' ? next() : paint(); return; } if (e.target.closest('[data-n]')) return next(); if (e.target.closest('[data-ck]')) { P.done = 1; if (!V.every((x, j) => x === P.v[j])) miss(`${T.t}: ${P.s}`, String(P.v.reduce((a, b) => a + b, 0)), P.w); return paint(); } const b = e.target.closest('.opt'); if (!b || (P && P.done)) return; V[+b.closest('[data-g]').dataset.g] = +b.dataset.v; paint(); }; paint();
}
async function page() {
  /* an address can also say where to stand: course/tool/item/slice/view/1 (1 = draw the finding), or for a recording course/tool/item/second/seconds shown */
  const [c, t, id, a1, a2, a3] = location.hash.slice(1).split('/').map(decodeURIComponent); drop(); AT = a1 ? {s: +a1, t: +a1, v: +a2 || 0, show: a3 === '1', ...(+a2 ? {win: +a2} : {})} : {}; app.onclick = null;
  try { C = await load(c); } catch (e) { app.innerHTML = '<p>This page did not load. Reload to try again.</p>'; return; }
  const key = C.tools[t] ? t : Object.keys(C.tools)[0]; T = C.tools[key]; tk = `${c}/${key}`; document.title = `${T.t} · ${C.n}`; $$('.nav a').forEach(a => a.classList.toggle('on', a.dataset.r === tk));
  if (T.files) await Promise.all(T.files.map(js)); const L = T.items;
  if (T.type === 'cases') cases(id); else if (T.type === 'check') check(); else if (T.type === 'score') score(); else if (T.type === 'custom') T.render(app, id, {head, ask, media, figSrc, js, json, rec, tk, live, miss}); else if (id === 'test') test(L); else if (id === 'compare') compare(L); else learn(L, id);
  if (!history.state || history.state.nsi === undefined) scrollTo({top: 0});
}
window.LABV = {load, stack, trace, hyp, figSrc,
  /* a tool item inside a lecture: spec "course/tool/item" */
  async embed(host, spec, o = {}) { const [c, t, id] = spec.split('/'), C = await load(c), T = C.tools[t], it = T.items.find(x => x.id === id); return {item: it, credit: credit(it), view: media(host, T, it, o)}; }};
if (document.body && document.body.dataset.lab) { app = $('#app'); addEventListener('hashchange', page); page(); }
})();
