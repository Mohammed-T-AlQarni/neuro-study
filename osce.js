/* NeurOSCE: clinical skills. Four tabs: exam, signs, history, practice. Content in o-ex*.js, o-sg.js, o-hx*.js, o-pr.js.
   Addresses: #exam, #exam/ul (front), #exam/ul/<step>, #exam/ul/check (full checklist), #exam/ul/present, #signs, #signs/drift, #history, #history/general, #history/headache, #history/headache/migraine, #practice, #practice/p1.
   Every step has its own address, so Back undoes it. Ticks are saved in localStorage under ns:osce as {t: {'ul/drift/0': 1, 'hx/headache/3': 1}, p: {p1: {m: missed, of: all}}}.
   A video is loaded only when it is tapped. */
(() => {
const O = window.OSC, app = document.getElementById('app'), NB = window.NSBack || {push() {}};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const md = s => String(s || '').split(/\n\s*\n/).map(b => /^- /.test(b) ? `<ul>${b.split('\n').map(l => `<li>${inl(l.replace(/^- /, ''))}</li>`).join('')}</ul>` : /^1\. /.test(b) ? `<ol>${b.split('\n').map(l => `<li>${inl(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>` : `<p>${inl(b)}</p>`).join('');
const table = (t, c = '') => `<table${c ? ` class="${c}"` : ''}>${t.h ? `<thead><tr>${t.h.map(x => `<th>${inl(x)}</th>`).join('')}</tr></thead>` : ''}<tbody>${t.r.map(r => `<tr>${r.map(x => `<td>${inl(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

/* ---------- ticks ---------- */
const KEY = 'ns:osce';
const load = () => { try { const d = JSON.parse(localStorage.getItem(KEY)); return d && typeof d === 'object' ? d : {}; } catch (e) { return {}; } };
let S = load(); S.t = S.t || {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const ids = (x, s) => (s.ck || []).map((_, i) => `${x.id}/${s.id}/${i}`), all = x => x.steps.flatMap(s => ids(x, s)), num = a => a.filter(k => S.t[k]).length;
const ticks = (x, s) => `<div class="ocks">${s.ck.map((c, i) => { const k = `${x.id}/${s.id}/${i}`, on = !!S.t[k]; return `<button type="button" class="opt${on ? ' on' : ''}" data-ck="${k}" aria-pressed="${on}"><span class="box">${on ? '✓' : ''}</span><span>${esc(c)}</span></button>`; }).join('')}</div>`;
const wireTicks = (v, after) => $$('[data-ck]', v).forEach(b => { b.onclick = () => { const k = b.dataset.ck, on = !S.t[k]; if (on) S.t[k] = 1; else delete S.t[k]; save(); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); $('.box', b).textContent = on ? '✓' : ''; after && after(); }; });

/* ---------- video ---------- */
const KAL = 'https://cdnapisec.kaltura.com/p/816122';
const poster = c => c.y ? `https://i.ytimg.com/vi/${c.y}/hqdefault.jpg` : c.k ? `${KAL}/thumbnail/entry_id/${c.k}/width/640` : c.f ? c.f.replace(/mp4$/, 'webp') : '';
const player = c => c.y ? `https://www.youtube-nocookie.com/embed/${c.y}?${c.t ? `start=${c.t}&` : ''}rel=0&playsinline=1&autoplay=1`
  : `${KAL}/sp/81612200/embedIframeJs/uiconf_id/44640261/partner_id/816122?iframeembed=true&playerId=k1&entry_id=${c.k}&flashvars[autoPlay]=true`;
const time = t => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
const credit = c => c.i ? (F => F ? `${esc(F[2])}, ${F[4]}${F[5] ? ', cropped' : ''}. <a href="https://doi.org/${esc(F[3])}" target="_blank" rel="noopener">Source</a>` : '')((window.FIGS || {})[c.i]) : c.y ? `<a href="https://www.youtube.com/watch?v=${c.y}${c.t ? `&t=${c.t}s` : ''}" target="_blank" rel="noopener">${esc(c.ch)} on YouTube</a>${c.t ? `. Starts at ${time(c.t)}` : ''}. An advert may come first.`
  : c.k ? `Real recording: <a href="https://neurologicexam.med.utah.edu/" target="_blank" rel="noopener">NeuroLogic Exam, University of Utah</a>, CC BY-NC-SA.${c.cr ? ' ' + esc(c.cr) + '.' : ''}` : esc(c.cr);
const NEED = 'This video needs internet.';
const watch = new Set(); /* what to do when the connection comes or goes, one entry for each screen */
['online', 'offline'].forEach(e => addEventListener(e, () => watch.forEach(f => f())));
function screen(box, c) {
  const off = () => { if (c.f || c.i || $('.ovn', box)) return; const p = document.createElement('p'); p.className = 'ovn'; p.setAttribute('role', 'status'); p.textContent = NEED; box.append(p); };
  const idle = () => {
    if (c.i) { box.className = 'ovf f43 pic'; box.innerHTML = `<img src="img/co/${c.i}.webp" alt="${esc(c.n)}">`; return; }
    box.className = `ovf${c.k ? ' f43' : ''}${c.y ? ' y' : ''}`; box.innerHTML = `<button type="button" class="ovp" aria-label="Play: ${esc(c.n)}"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12.500-7.500z"/></svg></span></button>`;
    if (poster(c)) { const im = new Image(); im.alt = ''; im.decoding = 'async'; im.onerror = () => { im.remove(); off(); }; im.src = poster(c); box.prepend(im); }
    if (!navigator.onLine) off();
    $('.ovp', box).onclick = play;
  };
  const play = () => {
    if (c.f) { box.innerHTML = `<video src="${esc(c.f)}" controls autoplay playsinline></video>`; return; }
    if (!navigator.onLine) { off(); return; }
    const f = document.createElement('iframe'); f.title = c.n; f.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; f.src = player(c); box.replaceChildren(f);
  };
  if (box.owatch) watch.delete(box.owatch);
  box.owatch = () => { if (!box.isConnected) { watch.delete(box.owatch); return; } if (!c.i && !$('iframe,video', box)) idle(); }; watch.add(box.owatch);
  idle();
}
/* the box beside the text: "How to do it" and "What positive looks like", then the clips of that group */
function videos(host, clips, nov) {
  const g = {how: clips.filter(c => !c.p), pos: clips.filter(c => c.p)}, two = g.pos.length || nov;
  host.innerHTML = `${two ? '<div class="ovt" id="vg"><button type="button" data-vg="how" class="on" aria-pressed="true">How to do it</button><button type="button" data-vg="pos" aria-pressed="false">What positive looks like</button></div>' : ''}<div id="vb"></div>`;
  const show = k => {
    const L = g[k], b = $('#vb', host); $$('[data-vg]', host).forEach(x => { const on = x.dataset.vg === k; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    if (!L.length) { b.innerHTML = `<p class="ovw">${esc(nov)}</p>`; return; }
    b.innerHTML = `<div class="ovf"></div><p class="ovc" aria-live="polite"></p>${L.length > 1 ? `<div class="ovl" id="vl">${L.map((c, i) => `<button type="button" class="chip" data-vc="${k}${i}">${esc(c.n)}</button>`).join('')}</div>` : ''}`;
    const pick = i => { const c = L[i]; $$('[data-vc]', b).forEach((x, j) => { x.classList.toggle('on', i === j); x.setAttribute('aria-pressed', i === j); }); screen($('.ovf', b), c); $('.ovc', b).innerHTML = `<b>${esc(c.n)}</b>${c.w ? inl(c.w) : ''}<small>${credit(c)}</small>`; };
    $$('[data-vc]', b).forEach((x, i) => { x.onclick = () => pick(i); }); pick(0);
  };
  $$('[data-vg]', host).forEach(x => { x.onclick = () => { if (!x.classList.contains('on')) show(x.dataset.vg); }; }); show('how');
}

/* ---------- examination ---------- */
function list(v) {
  const next = (O.next || []).filter(n => !O.ex.some(x => x.n === n));
  v.innerHTML = `<div class="vh"><div><h2>Examination</h2><p class="olead">One station for each exam. Every step has a video that starts at that step, the words to say, and what a positive sign means.</p></div></div>
  <div class="cards">${O.ex.map(x => { const a = all(x), n = num(a); return `<a class="card ocard" href="#exam/${x.id}"><h3>${esc(x.n)}</h3><p>${x.steps.length} steps. ${x.time} minutes in the exam.${x.came && x.came.length ? ` Came in batch ${x.came.map(esc).join(' and ')}.` : ''}</p><div class="bar"><i style="width:${100 * n / a.length}%"></i></div><p class="small mute">${n ? `${n} of ${a.length} points ticked` : 'Not started'}</p></a>`; }).join('')}</div>
  ${next.length ? `<h3 style="margin:30px 0 10px">Coming next</h3><ul class="osoon">${next.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}
  <p class="small mute" style="margin:26px 0 0;max-width:80ch">The patients in the tasks are invented for practice. For learning only, not for clinical decisions.</p>`;
}

const row = (x, k) => `<nav class="orow" aria-label="Steps"><a class="tx${k === '' ? ' on' : ''}" href="#exam/${x.id}">${esc(x.n)}</a>${x.steps.map((s, i) => { const a = ids(x, s), ok = a.length && num(a) === a.length; return `<a href="#exam/${x.id}/${s.id}" class="${s.id === k ? 'on' : ''}${ok ? ' ok' : ''}"${s.id === k ? ' aria-current="step"' : ''} data-st="${s.id}"><i>${ok ? '✓' : i + 1}</i>${esc(s.c || s.t)}</a>`; }).join('')}<a class="tx${k === 'present' ? ' on' : ''}" href="#exam/${x.id}/present">Present</a><a class="tx${k === 'check' ? ' on' : ''}" href="#exam/${x.id}/check">Full checklist</a></nav>`;
const centre = v => { const r = $('.orow', v), a = r && $('a.on', r); if (a) r.scrollLeft = a.offsetLeft - r.clientWidth / 2 + a.offsetWidth / 2; };
const mark = (v, x) => $$('.orow [data-st]', v).forEach((a, i) => { const s = x.steps[i], k = ids(x, s), ok = k.length && num(k) === k.length; a.classList.toggle('ok', !!ok); $('i', a).textContent = ok ? '✓' : i + 1; });

function front(v, x) {
  const a = all(x), n = num(a);
  v.innerHTML = `${row(x, '')}<div class="ogrid"><div class="ot"><p class="ph">Examination station, ${x.time} minutes</p><h2>${esc(x.n)}</h2>
  <div class="odoor"><span>Practice task on the door</span><p>${esc(x.door)}</p></div><p>${inl(x.idea)}</p>
  <div class="onext" style="margin:18px 0 26px"><a class="btn" href="#exam/${x.id}/${x.steps[0].id}">Step by step</a><a class="btn ghost" href="#exam/${x.id}/check">Full checklist${n ? ` (${n} of ${a.length})` : ''}</a></div>
  <h3>Bring</h3><p>${esc(x.kit.join(', ').replace(/^./, m => m.toUpperCase()))}.</p>
  <h3>The order</h3><div class="osteps">${x.steps.map((s, i) => `<a href="#exam/${x.id}/${s.id}"><i>${i + 1}</i><span>${esc(s.t)}</span><small>${esc(s.ph)}</small></a>`).join('')}<a href="#exam/${x.id}/present"><i></i><span>Present and answer</span><small>Examiner</small></a></div></div><aside class="ov"></aside></div>`;
  videos($('.ov', v), x.watch);
}

function step(v, x, s) {
  const i = x.steps.indexOf(s), p = x.steps[i - 1], n = x.steps[i + 1], signs = (O.sg || []).filter(g => (g.ex || []).includes(`${x.id}/${s.id}`));
  v.innerHTML = `${row(x, s.id)}<div class="ogrid"><div class="ot"><p class="ph">Step ${i + 1} of ${x.steps.length}. ${esc(s.ph)}</p><h2>${esc(s.t)}</h2>${md(s.do)}${s.tb ? table(s.tb, 'tb3') : ''}
  ${s.say ? `<div class="osay"><span>Say</span><p>“${esc(s.say)}”</p></div>` : ''}
  ${s.ok ? `<h3>Normal</h3><p>${inl(s.ok)}</p>` : ''}${s.pos ? `<h3>What a positive finding means</h3>${table({h: ['You see', 'It means'], r: s.pos}, 'tp')}` : ''}
  ${s.more ? `<details><summary>${esc(s.mt || 'More')}</summary><div>${md(s.more)}</div></details>` : ''}
  ${s.stop ? `<div class="warn"><b>Safety</b>${inl(s.stop)}</div>` : ''}${s.tip ? `<div class="fb"><b>Common mistake</b>${inl(s.tip)}</div>` : ''}
  ${signs.length ? `<h3>The signs</h3><div class="ogo">${signs.map(g => `<a class="chip" href="#signs/${g.id}">${esc(g.n)}</a>`).join('')}</div>` : ''}
  ${s.go ? `<h3>See it on this site</h3><div class="ogo">${s.go.map(([t, h]) => `<a class="chip" href="${esc(h)}">${esc(t)}</a>`).join('')}</div>` : ''}
  <h3>Tick what you did</h3>${ticks(x, s)}
  <div class="onext">${p ? `<a class="btn ghost" href="#exam/${x.id}/${p.id}">Previous</a>` : ''}<a class="btn" href="#exam/${x.id}/${n ? n.id : 'present'}">Next: ${esc(n ? n.c || n.t : 'present')}</a></div></div><aside class="ov"></aside></div>`;
  videos($('.ov', v), s.v, s.nov); wireTicks(v, () => mark(v, x));
}

function check(v, x) {
  const a = all(x);
  v.innerHTML = `${row(x, 'check')}<div class="vh ot"><div><p class="ph">${esc(x.n)}</p><h2>Full checklist</h2><p class="olead" id="cn" aria-live="polite"></p></div><button type="button" class="btn ghost" id="cc">Clear all ticks</button></div>
  <div class="ochk">${x.steps.map((s, i) => `<section><h3><a href="#exam/${x.id}/${s.id}">${i + 1}. ${esc(s.t)}</a></h3>${ticks(x, s)}</section>`).join('')}</div>`;
  const count = () => { const n = num(a); $('#cn', v).textContent = `${n} of ${a.length} done. Ticks are saved on this device.`; $('#cc', v).hidden = !n; mark(v, x); };
  count(); wireTicks(v, count);
  $('#cc', v).onclick = () => { const old = {...S.t}; a.forEach(k => delete S.t[k]); save(); NB.push(() => { S.t = old; save(); route(true); }); check(v, x); };
}

function present(v, x) {
  const f = x.fin;
  v.innerHTML = `${row(x, 'present')}<div class="ogrid"><div class="ot"><p class="ph">${esc(x.n)}</p><h2>Present your findings</h2><p>Say the main finding first, then the pattern, then where the lesion is.</p>
  <h3>Put it together</h3>${table(f.tb)}${f.note ? `<div class="fb"><b>Remember</b>${inl(f.note)}</div>` : ''}
  <h3>${esc(f.nl || 'If it is normal')}</h3><div class="osay"><span>Say</span><p>“${esc(f.norm)}”</p></div><h3>${esc(f.al || 'If it is abnormal: a practice case')}</h3><div class="osay"><span>Say</span><p>“${esc(f.abn)}”</p></div></div>
  <div class="ot oqs"><h2>The examiner asks</h2><p>Answer aloud first, then open it.</p>${x.ask.map(([q, w]) => `<details><summary>${esc(q)}</summary><div><p>${inl(w)}</p></div></details>`).join('')}
  <h3>Often missed</h3><ul>${x.miss.map(m => `<li>${esc(m)}</li>`).join('')}</ul>
  <h3>Sources</h3><ul class="osrc">${x.src.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul>
  <div class="onext"><a class="btn" href="#exam/${x.id}/check">Full checklist</a><a class="btn ghost" href="#exam">All stations</a></div></div></div>`;
}

/* ---------- signs ---------- */
function signList(v) {
  const G = [...new Set(O.sg.map(s => s.g))];
  v.innerHTML = `<div class="vh"><div><h2>Signs</h2><p class="olead">${O.sg.length} signs. Each one shows the normal test beside the abnormal one, where the lesion is, the causes, and how much to trust it.</p></div></div>
  ${G.map(g => `<h3 class="ogh">${esc(g)}</h3><div class="osig">${O.sg.filter(s => s.g === g).map(s => `<a href="#signs/${s.id}"><b>${esc(s.n)}</b><small>${esc(s.see.replace(/\*\*/g, ''))}</small></a>`).join('')}</div>`).join('')}`;
}
function slot(host, title, L) { /* one screen with its caption; more than one clip: small buttons */
  host.innerHTML = `<div class="osh"><b>${title}</b>${L.length > 1 ? `<span id="s${title}">${L.map((c, j) => `<button type="button" data-${title.toLowerCase()}="${j}" aria-label="${esc(c.n)}">${j + 1}</button>`).join('')}</span>` : ''}</div><div class="ovf"></div><p class="ovc"></p>`;
  const pick = j => { const c = L[j]; $$('.osh button', host).forEach((b, n) => b.classList.toggle('on', n === j)); screen($('.ovf', host), c); $('.ovc', host).innerHTML = `<b>${esc(c.n)}</b>${c.w ? inl(c.w) : ''}<small>${credit(c)}</small>`; };
  $$('.osh button', host).forEach((b, j) => { b.onclick = () => pick(j); }); pick(0);
}
function sign(v, s) {
  const i = O.sg.indexOf(s), p = O.sg[i - 1], n = O.sg[i + 1], ex = (s.ex || []).map(a => { const [e, t] = a.split('/'), x = O.ex.find(q => q.id === e), st = x && x.steps.find(q => q.id === t); return st ? [`${x.n}: ${st.c || st.t}`, `#exam/${a}`] : null; }).filter(Boolean), two = s.norm.length && s.abn.length;
  v.innerHTML = `<div class="ogrid"><div class="ot"><p class="ph"><a href="#signs">Signs</a>. ${esc(s.g)}</p><h2>${esc(s.n)}</h2>
  <h3>What you see</h3><p>${inl(s.see)}</p><h3>Where the lesion is</h3><p>${inl(s.site)}</p><h3>Causes</h3><ul>${s.why.map(w => `<li>${inl(w)}</li>`).join('')}</ul>
  <div class="fb"><b>Common mistake</b>${inl(s.trap)}</div>
  ${s.ev ? `<h3>How much to trust it</h3><p>${inl(s.ev.t)} <a href="${esc(s.ev.u)}" target="_blank" rel="noopener">${esc(s.ev.r)}</a></p>` : ''}
  ${ex.length ? `<h3>How to test it</h3><div class="ogo">${ex.map(([t, h]) => `<a class="chip" href="${h}">${esc(t)}</a>`).join('')}</div>` : ''}
  ${s.go ? `<h3>See it on this site</h3><div class="ogo">${s.go.map(([t, h]) => `<a class="chip" href="${esc(h)}">${esc(t)}</a>`).join('')}</div>` : ''}
  <div class="onext">${p ? `<a class="btn ghost" href="#signs/${p.id}">Previous</a>` : ''}${n ? `<a class="btn" href="#signs/${n.id}">Next: ${esc(n.n)}</a>` : '<a class="btn" href="#signs">All signs</a>'}</div></div>
  <aside class="ov hi${two ? ' duo' : ''}">${two ? '<div class="ovt" id="vd"><button type="button" data-vd="n">Normal</button><button type="button" data-vd="p" class="on">Abnormal</button></div>' : ''}${s.norm.length ? '<div class="osl n"></div>' : ''}<div class="osl p"></div></aside></div>`;
  if (s.norm.length) slot($('.osl.n', v), 'Normal', s.norm); slot($('.osl.p', v), two ? 'Abnormal' : 'Watch', s.abn);
  const a = $('.ov', v); $$('[data-vd]', v).forEach(b => { b.onclick = () => { $$('[data-vd]', v).forEach(x => x.classList.toggle('on', x === b)); a.classList.toggle('sn', b.dataset.vd === 'n'); }; });
}

/* ---------- history ---------- */
const hids = x => x.core.map((_, i) => `hx/${x.id}/${i}`);
function hxList(v) {
  const next = (O.hxnext || []).filter(n => !O.hx.some(x => x.n === n));
  v.innerHTML = `<div class="vh"><div><h2>History</h2><p class="olead">Start with the general structure. Then each complaint has the questions and why you ask them, the red flags, and for each disease the answers that fit, the next step and a 30-second presentation.</p></div></div>
  <div class="cards"><a class="card ocard" href="#history/general"><h3>${esc(O.gen.n)}</h3><p>Nine parts, what to say in each, and how to present.</p></a>${O.hx.map(x => { const a = hids(x), n = num(a); return `<a class="card ocard" href="#history/${x.id}"><h3>${esc(x.n)}</h3><p>${x.dz.map(d => esc(d.n)).join(', ')}.</p><div class="bar"><i style="width:${100 * n / a.length}%"></i></div><p class="small mute">${n ? `${n} of ${a.length} questions ticked` : `${a.length} questions`}</p></a>`; }).join('')}</div>
  ${next.length ? `<h3 style="margin:30px 0 10px">Coming next</h3><ul class="osoon">${next.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}
  <p class="small mute" style="margin:26px 0 0;max-width:80ch">The patients in the tasks and presentations are invented for practice. Doses and rules differ by country: follow local guidance.</p>`;
}
function hxGen(v) {
  const g = O.gen;
  v.innerHTML = `<div class="ogrid"><div class="ot"><p class="ph"><a href="#history">History</a></p><h2>${esc(g.n)}</h2><p>${inl(g.idea)}</p>
  ${g.parts.map(([t, d, say, why], i) => `<h3>${i + 1}. ${esc(t)}</h3><p>${inl(d)}</p><div class="osay"><span>Say</span><p>“${esc(say)}”</p></div><p class="mute" style="font-size:15px">${inl(why)}</p>`).join('')}
  <h3>How to talk</h3><ul>${g.talk.map(t => `<li>${inl(t)}</li>`).join('')}</ul>
  <h3>How to present: a practice case</h3><div class="osay"><span>Say</span><p>“${esc(g.pres)}”</p></div>
  <div class="onext"><a class="btn" href="#history/${O.hx[0].id}">Next: ${esc(O.hx[0].n)}</a><a class="btn ghost" href="#history">All complaints</a></div></div><aside class="ov hi"></aside></div>`;
  videos($('.ov', v), g.v);
}
const hrow = (x, k) => `<nav class="orow" aria-label="Diseases"><a class="tx${k ? '' : ' on'}" href="#history/${x.id}">${esc(x.n)}</a>${x.dz.map(d => `<a class="tx${d.id === k ? ' on' : ''}" href="#history/${x.id}/${d.id}"${d.id === k ? ' aria-current="step"' : ''}>${esc(d.n)}</a>`).join('')}</nav>`;
const redT = x => table({h: ['Red flag', 'Think of'], r: x.red}, 'tp');
function hx(v, x) {
  const side = !x.v.length, i = O.hx.indexOf(x), n = O.hx[i + 1];
  v.innerHTML = `${hrow(x, '')}<div class="ogrid"><div class="ot"><p class="ph"><a href="#history">History</a></p><h2>${esc(x.n)}</h2>
  <div class="odoor"><span>Practice task on the door</span><p>${esc(x.door)}</p></div><p>${inl(x.idea)}</p>
  <div class="osay"><span>Open with</span><p>“${esc(x.first)}”</p></div>
  ${side ? '' : `<h3>Red flags</h3>${redT(x)}`}
  <h3>Core questions, and why</h3><p class="small mute" id="cn" aria-live="polite"></p><div class="ocks">${x.core.map(([q, w], j) => { const k = `hx/${x.id}/${j}`, on = !!S.t[k]; return `<button type="button" class="opt${on ? ' on' : ''}" data-ck="${k}" aria-pressed="${on}"><span class="box">${on ? '✓' : ''}</span><span>${esc(q)}<small>${inl(w)}</small></span></button>`; }).join('')}</div>
  <h3>Which disease?</h3><div class="osteps">${x.dz.map(d => `<a href="#history/${x.id}/${d.id}"><span>${esc(d.n)}</span><small class="wr">${esc(d.one)}</small></a>`).join('')}</div>
  <h3>Sources</h3><ul class="osrc">${x.src.map(([t, u]) => `<li><a href="${esc(u)}"${/^http/.test(u) ? ' target="_blank" rel="noopener"' : ''}>${esc(t)}</a></li>`).join('')}</ul>
  <div class="onext">${n ? `<a class="btn" href="#history/${n.id}">Next: ${esc(n.n)}</a>` : ''}<a class="btn ghost" href="#history">All complaints</a></div></div><aside class="ov">${side ? `<div class="card ot"><h3 style="margin-top:0">Red flags</h3>${redT(x)}</div>` : ''}</aside></div>`;
  if (!side) videos($('.ov', v), x.v);
  const a = hids(x), count = () => { $('#cn', v).textContent = `Tick what you asked: ${num(a)} of ${a.length}.`; }; count(); wireTicks(v, count);
}
function hxDz(v, x, d) {
  const i = x.dz.indexOf(d), p = x.dz[i - 1], n = x.dz[i + 1];
  v.innerHTML = `${hrow(x, d.id)}<div class="ogrid"><div class="ot"><p class="ph">${esc(x.n)}</p><h2>${esc(d.n)}</h2><p>${inl(d.one)}</p>
  <h3>What to ask</h3>${table({h: ['Ask', 'Why', 'The answer that fits'], r: d.ask}, 'tb3')}
  <h3>What argues against it</h3><p>${inl(d.not)}</p></div>
  <div class="ot"><h3 class="otop">Next step</h3><p>${inl(d.next)}</p><h3>Present it in 30 seconds: a practice case</h3><div class="osay"><span>Say</span><p>“${esc(d.say)}”</p></div>
  ${d.go ? `<h3>Read more on this site</h3><div class="ogo">${d.go.map(([t, h]) => `<a class="chip" href="${esc(h)}">${esc(t)}</a>`).join('')}</div>` : ''}
  <div class="onext">${p ? `<a class="btn ghost" href="#history/${x.id}/${p.id}">Previous</a>` : ''}${n ? `<a class="btn" href="#history/${x.id}/${n.id}">Next: ${esc(n.n)}</a>` : `<a class="btn" href="#history/${x.id}">Back to ${esc(x.n.toLowerCase())}</a>`}</div></div></div>`;
}

/* ---------- practice: door, talk or examine, say it aloud, then what was missed ---------- */
let tick = 0; const RUN = {}, MIN = 8; S.p = S.p || {};
const key = p => Object.fromEntries(O.bank[p.kind].flatMap(g => g[1]));
const plain = t => String(t).replace(/\*\*/g, '');
const reply = (p, k) => plain(p.ans[k] || (p.kind === 'hx' ? 'No, nothing like that.' : 'Normal.'));
function prList(v) {
  const card = p => { const r = S.p[p.id]; return `<a class="card ocard" href="#practice/${p.id}"><h3>${esc(p.n)}</h3><p>${esc(p.door)}</p><p class="small mute">${r ? `Done. Last time ${r.m ? `${r.m} of ${r.of} important points missed` : 'nothing important missed'}` : 'Not done yet'}</p></a>`; };
  v.innerHTML = `<div class="vh"><div><h2>Practice</h2><p class="olead">Take a history or examine a patient. The patient answers only what you ask. The list of questions is the same for everyone, so it gives no hint. All patients are invented.</p></div></div>
  ${[['hx', 'History'], ['ex', 'Examination']].map(([k, n]) => `<h3 class="ogh">${n}</h3><div class="cards">${O.pr.filter(p => p.kind === k).map(card).join('')}</div>`).join('')}`;
}
function prac(v, p) {
  const r = RUN[p.id] || (RUN[p.id] = {st: 'door', asked: [], left: MIN * 60, on: true}), to = st => { const old = r.st; r.st = st; NB.push(() => { r.st = old; route(true); }); route(); }, hx = p.kind === 'hx';
  const head = `<p class="ph"><a href="#practice">Practice</a>. ${hx ? 'History' : 'Examination'}</p>`;
  if (r.st === 'door') {
    v.innerHTML = `<div class="ot oone">${head}<h2>${esc(p.n)}</h2><div class="odoor"><span>Practice task on the door</span><p>${esc(p.door)}</p></div>
    <h3>How it works</h3><ol><li>${hx ? 'Choose your questions. The patient answers only what you ask.' : 'Choose what you examine. You are told what you find.'}</li><li>When you are done, say your findings, the place of the lesion, the diagnosis and the first step **aloud**.</li><li>Then you see what you missed, a model answer and two examiner questions.</li></ol>
    <h3>Timer</h3><div class="bigtog" id="tm"><button type="button" data-tm="1" class="${r.on ? 'on' : ''}">${MIN} minutes</button><button type="button" data-tm="0" class="${r.on ? '' : 'on'}">Off</button></div>
    <div class="onext"><button type="button" class="btn" id="go">${r.asked.length ? 'Go on' : 'Go in'}</button>${r.asked.length ? '<button type="button" class="btn ghost" id="new">Start again</button>' : ''}</div></div>`.replace('**aloud**', '<b>aloud</b>');
    $$('[data-tm]', v).forEach(b => { b.onclick = () => { r.on = b.dataset.tm === '1'; $$('[data-tm]', v).forEach(x => x.classList.toggle('on', x === b)); }; });
    $('#go', v).onclick = () => to('run'); const nw = $('#new', v); if (nw) nw.onclick = () => { const old = {...r, asked: [...r.asked]}; Object.assign(r, {asked: [], left: MIN * 60}); NB.push(() => { Object.assign(r, old); route(true); }); route(true); };
  } else if (r.st === 'run') {
    const K = key(p);
    v.innerHTML = `<div class="ogrid orun"><div class="ot">${head}<h2>${hx ? 'Ask' : 'Examine'}</h2><p class="odr"><b>The task:</b> ${esc(p.door)}</p>
    ${O.bank[p.kind].map(([g, qs], i) => `<h3>${esc(g)}</h3><div class="obank" id="bk${i}">${qs.map(([k, t]) => `<button type="button" class="chip" data-q="${k}">${esc(t)}</button>`).join('')}</div><p class="oans" data-g="${i}" hidden></p>`).join('')}</div>
    <aside class="ov hi"><div class="opt2"><div class="oph"><b>${esc(p.who)}</b><span id="tl" role="timer"></span></div><div class="olog" id="lg" aria-live="polite" tabindex="0" aria-label="What was said"></div><button type="button" class="btn" id="fin">I am done</button></div></aside></div>`;
    const G = Object.fromEntries(O.bank[p.kind].flatMap(([, qs], i) => qs.map(q => [q[0], i])));
    const paint = () => {
      $$('[data-q]', v).forEach(b => { const on = r.asked.includes(b.dataset.q); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      $('#lg', v).innerHTML = `<p class="pt">${esc(p.open)}</p>${r.asked.map(k => `<p class="me">${esc(K[k])}</p><p class="pt">${esc(reply(p, k))}</p>`).join('')}`; const l = $('#lg', v); l.scrollTop = l.scrollHeight;
      $$('.oans', v).forEach(a => { const k = r.asked.filter(q => G[q] === +a.dataset.g).pop(); a.hidden = !k; if (k) a.innerHTML = `<b>${esc(K[k])}</b>${esc(reply(p, k))}`; });
    };
    $$('[data-q]', v).forEach(b => { b.onclick = () => { const k = b.dataset.q, old = [...r.asked]; r.asked = [...old.filter(q => q !== k), k]; if (!old.includes(k)) NB.push(() => { r.asked = old; if (v.isConnected && r.st === 'run') paint(); }); paint(); }; });
    const clock = () => { const e = $('#tl', v); if (!e) return clearInterval(tick); e.textContent = !r.on ? '' : r.left > 0 ? time(r.left) : 'Time is up'; e.classList.toggle('late', r.on && r.left <= 60); };
    if (r.on) tick = setInterval(() => { if (!document.hidden && r.left > 0) r.left--; clock(); }, 1000);
    $('#fin', v).onclick = () => to('say'); clock(); paint();
  } else if (r.st === 'say') {
    v.innerHTML = `<div class="ot oone">${head}<h2>Now say it aloud</h2><p>The examiner waits. In about 30 seconds say:</p><ol><li>the main finding</li><li>where the lesion is, and why</li><li>the diagnosis, and one other that you must exclude</li><li>the first step</li></ol>
    <div class="onext"><button type="button" class="btn" id="sh">Show the answer</button><button type="button" class="btn ghost" id="bk">${hx ? 'Ask more' : 'Examine more'}</button></div></div>`;
    $('#sh', v).onclick = () => to('res'); $('#bk', v).onclick = () => to('run');
  } else {
    const K = key(p), miss = p.check.filter(([k]) => !r.asked.includes(k)), got = p.check.filter(([k]) => r.asked.includes(k)), n = O.pr[O.pr.indexOf(p) + 1];
    S.p[p.id] = {m: miss.length, of: p.check.length}; save();
    const soft = hx ? ['Introduced myself, checked the name and asked for consent', 'Started with an open question and listened', 'Used plain words, one question at a time', 'Showed that I understood the worry', 'Gave a short summary and asked “did I miss anything?”'] : ['Introduced myself and asked for consent', 'Asked about pain before I touched', 'Compared right with left', 'Kept the patient safe and covered', 'Thanked the patient'];
    v.innerHTML = `<div class="ogrid"><div class="ot">${head}<h2>${esc(p.n)}</h2>
    <h3>${miss.length ? `You missed ${miss.length} of ${p.check.length} important points` : 'You missed nothing important'}</h3>${miss.length ? table({h: [hx ? 'Not asked' : 'Not examined', 'Why it matters'], r: miss.map(([k, w]) => [`${K[k]}`, w])}, 'tp') : ''}
    ${miss.length ? `<details><summary>What you would have ${hx ? 'heard' : 'found'}</summary><div>${miss.map(([k]) => `<p><b>${esc(K[k])}</b><br>${esc(reply(p, k))}</p>`).join('')}</div></details>` : ''}
    ${got.length ? `<h3>You got these</h3>${table({h: [hx ? 'Asked' : 'Examined', 'Why it matters'], r: got.map(([k, w]) => [`${K[k]}`, w])}, 'tp')}` : ''}
    <h3>And how did you do it? Mark yourself</h3><div class="ocks" id="sf">${soft.map((t, i) => `<button type="button" class="opt" data-sf="${i}" aria-pressed="false"><span class="box"></span><span>${esc(t)}</span></button>`).join('')}</div></div>
    <div class="ot"><h3 class="otop">Diagnosis</h3><p class="odx">${esc(p.dx)}</p><h3>Where the lesion is</h3><p>${inl(p.site)}</p>
    <h3>Model presentation</h3><div class="osay"><span>Say</span><p>“${esc(p.model)}”</p></div>
    <h3>The examiner asks</h3><p>Answer aloud first, then open it.</p><div class="oqs">${p.ask.map(([q, a, t, u]) => `<details><summary>${esc(q)}</summary><div><p>${inl(a)}</p><p class="osrc"><a href="${esc(u)}"${/^http/.test(u) ? ' target="_blank" rel="noopener"' : ''}>${esc(t)}</a></p></div></details>`).join('')}</div>
    <h3>Learn it on this site</h3><div class="ogo">${p.go.map(([t, h]) => `<a class="chip" href="${esc(h)}">${esc(t)}</a>`).join('')}</div>
    <div class="onext"><button type="button" class="btn ghost" id="ag">Try again</button><a class="btn" href="#practice${n ? '/' + n.id : ''}">${n ? 'Next patient' : 'All patients'}</a></div></div></div>`;
    $$('[data-sf]', v).forEach(b => { b.onclick = () => { const on = !b.classList.contains('on'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); $('.box', b).textContent = on ? '✓' : ''; }; });
    $('#ag', v).onclick = () => { const old = {...r, asked: [...r.asked]}; Object.assign(r, {st: 'door', asked: [], left: MIN * 60}); NB.push(() => { Object.assign(r, old); route(true); }); route(); };
  }
}

/* ---------- addresses ---------- */
let at = null;
function route(keep) {
  clearInterval(tick);
  const [tab0, id, sub] = location.hash.slice(1).split('/').map(x => { try { return decodeURIComponent(x); } catch (e) { return x; } }), tab = ['exam', 'signs', 'history', 'practice'].includes(tab0) ? tab0 : 'exam';
  $$('.nav a').forEach(a => { const on = a.dataset.r === tab; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  const v = document.createElement('section'); v.className = 'view'; at = null; app.replaceChildren(v); let name = 'Examination';
  if (tab === 'signs') { const s = O.sg.find(e => e.id === id); if (s) { sign(v, s); name = s.n; } else { signList(v); name = 'Signs'; } }
  else if (tab === 'history') { const x = O.hx.find(e => e.id === id), d = x && x.dz.find(e => e.id === sub); if (id === 'general') { hxGen(v); name = O.gen.n; } else if (d) { hxDz(v, x, d); name = `${d.n}, ${x.n}`; } else if (x) { hx(v, x); name = `${x.n} history`; } else { hxList(v); name = 'History'; } centre(v); }
  else if (tab === 'practice') { const p = O.pr.find(e => e.id === id); if (p) { prac(v, p); name = p.n; } else { prList(v); name = 'Practice'; } }
  else { const x = O.ex.find(e => e.id === id), s = x && x.steps.find(e => e.id === sub);
    if (!x) list(v); else { name = x.n; if (s) { step(v, x, s); at = [x, x.steps.indexOf(s)]; name = `${s.t}, ${x.n}`; } else if (sub === 'check') check(v, x); else if (sub === 'present') present(v, x); else front(v, x); centre(v); } }
  document.title = `${name} · NeurOSCE`; if (keep !== true) scrollTo({top: 0, behavior: 'instant'});
}
addEventListener('hashchange', route);
/* left and right arrow keys move between steps */
addEventListener('keydown', e => {
  if (!at || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || !['ArrowLeft', 'ArrowRight'].includes(e.key) || (e.target.closest && e.target.closest('input,textarea,select,video,.srb,.orow'))) return;
  const [x, i] = at, n = x.steps[i + (e.key === 'ArrowRight' ? 1 : -1)]; if (n) location.hash = `exam/${x.id}/${n.id}`;
});
route();
})();
