/* Course reader. Courses live in c-*.js as window.COURSES[key]. Text uses a small markup:
   blank line = paragraph, "- " list, "1. " numbered list, "|" table, "! " bedside note, **bold**. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], app = $('#app');
/* the signs, stations and patients of NeurOSCE that belong to this lecture */
const bed = at => { const b = (window.BED || {})[at]; return b ? `<h2>At the bedside</h2><p class="mute" style="margin:0 0 10px">See the sign, or practise the history and the examination.</p><div class="bed">${b.split('; ').map(x => { const [u, t] = x.split('='); return `<a class="chip" href="osce.html#${u}">${t}</a>`; }).join('')}</div>` : ''; };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[\[(.+?)::(.+?)\]\]/g, (_, w, p) => `<button type="button" class="pl" data-p="${p}">${w}</button>`); /* [[word::spec]] opens peek.js */
const links = s => [...String(s || '').matchAll(/\[\[.+?::(.+?)\]\]/g)].map(m => m[1]);
const FILES = {anat: 'c-anat.js', stroke: 'c-stroke.js', ms: 'c-ms.js', epi: 'c-epi.js', periph: 'c-periph.js', ...Object.fromEntries(Object.keys(NEWC).map(k => [k, `c-${k}.js`]))}, KEY = 'ns:course';
let S = {done: {}, at: null}; try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
if (!S.v) { /* the EEG unit grew from lecture 5 to lectures 5 to 12: move saved progress with it */ const d = {}; for (const k in S.done) { const [a, n] = k.split('/'); if (a === 'epi' && +n === 5) continue; d[a === 'epi' && +n > 5 ? `epi/${+n + 7}` : k] = S.done[k]; } S.done = d; S.v = 2; if (/^epi\//.test(S.at || '') && +S.at.split('/')[1] > 5) S.at = `epi/${+S.at.split('/')[1] + 7}`; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const loaded = window.NSJS = window.NSJS || {}, js = src => loaded[src] || (loaded[src] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete loaded[src]; no(new Error(src)); }; document.head.appendChild(s); }));
const need3d = async () => { for (const f of ['brain-data.js', 'anat-content.js', 'anat-phys.js', 'lib/three.min.js', 'anat3d.js', 'anat.js']) await js(f); };
const SIZES = {"img/an/sag.jpg":[701,490],"img/an/syn.webp":[1000,925],"img/gray516.png":[600,681],"img/gray517.png":[500,288],"img/gray518.png":[500,288],"img/home_mri.webp":[312,252],"img/ms_brain_evol.jpg":[1084,445],"img/ms_cord_evol.jpg":[957,386],"img/ms_cord_inflam.jpg":[1021,395],"img/ms_cord_mimic.jpg":[1021,373],"img/ms_optic.jpg":[957,744],"img/pn_bplexus.svg":[864,648],"img/pn_gray808.png":[592,500],"img/pn_gray832.png":[344,1000],"img/pn_ulimb_cut.svg":[650,645],"img/stroke_card.webp":[663,990]};
const narrow = matchMedia('(max-width:900px)');

function md(t) {
  const out = []; let m = null, buf = [];
  const flush = () => { if (!m) return; if (m === 'ul' || m === 'ol') out.push(`<${m}>${buf.map(x => `<li>${inl(x)}</li>`).join('')}</${m}>`); if (m === 'tb') { const r = buf.map(x => x.split('|').slice(1, -1).map(c => c.trim())); const cell = (c, t) => `<${t}${c.replace(/\[\[(.+?)::.+?\]\]/g, '$1').length < 13 ? ' class="nw"' : ''}>${inl(c)}</${t}>`; out.push(`<div class="tw"><table><tr>${r[0].map(c => cell(c, 'th')).join('')}</tr>${r.slice(1).map(x => `<tr>${x.map(c => cell(c, 'td')).join('')}</tr>`).join('')}</table></div>`); } m = null; buf = []; };
  for (const raw of t.trim().split('\n')) { const l = raw.trim(); let k = null, v = l;
    if (l.startsWith('- ')) { k = 'ul'; v = l.slice(2); } else if (/^\d+\. /.test(l)) { k = 'ol'; v = l.replace(/^\d+\. /, ''); } else if (l.startsWith('|')) k = 'tb';
    if (k) { if (m !== k) flush(); m = k; buf.push(v); continue; } flush(); if (!l) continue;
    out.push(l.startsWith('! ') ? `<div class="pearl"><b>At the bedside.</b> ${inl(l.slice(2))}</div>` : `<p>${inl(l)}</p>`); }
  flush(); return out.join('');
}
const plain = t => t.replace(/\[\[(.+?)::.+?\]\]/g, '$1').replace(/\*\*/g, '').replace(/^\|.*$/gm, '').replace(/^(- |\d+\. |! )/gm, '').replace(/\n+/g, '. ').replace(/\.\s*\./g, '.');

/* ---------- pictures ---------- */
const credit = k => { const f = FIGS[k]; if (!f) return ''; if (f[2] === 'OS') return 'OpenStax, Anatomy and Physiology 2e, CC BY 4.0'; return `${esc(f[2])}, ${f[4]}${f[5] ? ', cropped' : ''}. <a href="${/^http/.test(f[3]) ? '' : 'https://doi.org/'}${esc(f[3])}" target="_blank" rel="noopener">Source</a>`; };
const DARK = /^(mca|aspects|cta|dwi|ctp|evt|wake|core|basilar|ich|sah|spasm|cvt|decomp|caa|ms-(cvs|prl|new|dawson|on)|ino|hs|fcd|ice|cervdisc|lumbdisc)/;
const zoom = (src, cap) => { const d = document.createElement('div'); d.className = 'lb open'; d.innerHTML = `<img src="${src}" alt=""><p>${cap}</p><button class="chip">Close</button>`; const x = () => { d.remove(); removeEventListener('keydown', k); }, k = e => e.key === 'Escape' && x(); d.onclick = e => { if (!e.target.closest('a')) x(); }; addEventListener('keydown', k); document.body.appendChild(d); };
function hhPlot(box, i) {
  box.innerHTML = `<div class="hhc"><canvas role="img" aria-label="Voltage across the membrane over time"></canvas><div class="seg">${PHYS.PRE.map((p, j) => `<button class="chip${j === i ? ' on' : ''}" data-j="${j}">${p.n}</button>`).join('')}</div><p class="cap" style="margin-top:12px"></p></div>`;
  const cv = $('canvas', box), draw = j => { const o = PHYS.hh(PHYS.PRE[j].p), w = cv.clientWidth || 500, h = Math.min(360, Math.max(200, w * .52)), d = Math.min(devicePixelRatio || 1, 2); cv.width = w * d; cv.height = h * d; cv.style.height = h + 'px'; const x = cv.getContext('2d'); x.scale(d, d); x.font = '13px "Schibsted Grotesk",sans-serif'; const X = t => 44 + t / 45 * (w - 54), Y = v => 14 + (60 - v) / 160 * (h - 40);
    [40, 0, -40, -80].forEach(v => { x.strokeStyle = '#2b2b30'; x.beginPath(); x.moveTo(44, Y(v)); x.lineTo(w - 6, Y(v)); x.stroke(); x.fillStyle = '#a9a9b1'; x.textAlign = 'right'; x.fillText(v, 38, Y(v) + 4); }); x.textAlign = 'left'; x.fillText('mV', 6, 12); x.textAlign = 'center'; [0, 10, 20, 30, 40].forEach(t => x.fillText(t + (t === 40 ? ' ms' : ''), X(t), h - 6));
    x.fillStyle = '#f5c451'; o.forEach(q => { if (q[4]) x.fillRect(X(q[0]), h - 30, 2, 8); }); x.strokeStyle = '#fff'; x.lineWidth = 2.6; x.lineJoin = 'round'; x.beginPath(); o.forEach((q, n) => x[n ? 'lineTo' : 'moveTo'](X(q[0]), Y(q[1]))); x.stroke(); $('.cap', box).textContent = PHYS.PRE[j].t; };
  $('.seg', box).onclick = e => { const b = e.target.closest('[data-j]'); if (!b) return; $$('.chip', box).forEach(c => c.classList.toggle('on', c === b)); draw(+b.dataset.j); }; draw(i);
}
let turn = 0;
async function show(host, v, live) { /* live: this is the step being read, so it may own the single 3D view */
  const me = host.dataset.k = JSON.stringify(v) + (live ? 1 : 0), fr = document.createElement('div'); fr.className = 'fr'; let cap = v.cap ? esc(v.cap) : '', src = '';
  const put = () => { const c = document.createElement('p'); c.className = 'cap'; c.innerHTML = `${cap}${src ? `<span>${src}</span>` : ''}`; host.replaceChildren(fr, c); };
  try {
    if (v.f || v.img) { const u = v.f ? `img/co/${v.f}.webp` : v.img; src = v.f ? credit(v.f) : esc(v.src || ''); fr.classList.toggle('wh', v.f ? !(DARK.test(v.f) || (FIGS[v.f] || [])[6]) : !v.dark); const f = FIGS[v.f] || SIZES[v.img]; if (f) { fr.classList.add('fit'); fr.style.aspectRatio = `${f[0]}/${f[1]}`; } fr.innerHTML = `<img src="${u}" alt="${cap}"${f ? ` width="${f[0]}" height="${f[1]}"` : ''}${live ? '' : ' loading="lazy"'}>`; fr.firstChild.onclick = () => zoom(u, `${cap} ${src}`); put(); return; }
    if (v.tool) { fr.innerHTML = `<div class="shot"><img src="img/co/${v.shot}.webp" alt="${esc(v.tool.n)}" loading="lazy"><a class="btn" href="${v.tool.h}">Open it</a></div>`; $$('a,img', fr).forEach(a => a.onclick = e => { e.preventDefault(); e.stopPropagation(); PEEK.open(v.tool.h, {title: v.tool.n, text: v.tool.d}); }); put(); return; }
    if (v.eeg) { await js('eeg.js'); const m = EEGV.R[v.eeg]; fr.classList.add('eg'); cap = v.cap ? inl(v.cap) : esc(m.note); src = v.marks === false ? 'The recording is real. The short story is written for practice. Its source is shown with the answer.' : `Real recording. ${esc(m.s)}. Negative is up.`; put(); if (live) { if (host._e) host._e.dispose(); host._e = EEGV.view(fr, v.eeg, v); } else EEGV.view(fr, v.eeg, v); return; }
    if (v.mri) { fr.innerHTML = `<div class="shot"><img src="img/co/${v.shot}.webp" alt="${cap}"><button class="btn" type="button" data-p="${esc(v.mri)}">${esc(v.b || 'Open the real scan')}</button></div>`; src = esc(v.src || ''); put(); return; }
    if (v.lab) { await js('lab.js'); fr.classList.add('lv0'); if (host._l) { host._l.dispose(); host._l = null; } const e = await LABV.embed(fr, v.lab, v); host._l = e.view; cap = v.cap ? inl(v.cap) : esc(e.item.n); src = e.credit; put(); return; }
    await need3d();
    if (v.hh !== undefined) { put(); src = 'Computed live from the Hodgkin and Huxley equations (1952)'; put(); hhPlot(fr, v.hh); return; }
    if (v.bs) { await ANVIS.getBS(); fr.classList.add('sl'); fr.innerHTML = ANVIS.sliceHtml(v.bs[0], v.bs[1]); cap = `<span class="lg">${v.bs[1].map(k => `<em><i style="background:${ANVIS.colOf(k)}"></i>${esc(ANVIS.nameOf(k))}</em>`).join('')}</span>`; src = `Real stained slice ${v.bs[0]} of 45. Midline on the left, back at the top. Coulombe et al. 2021, CC BY 4.0`; put(); return; }
    if (v.cd) { await ANVIS.getCD(); fr.classList.add('cd'); fr.innerHTML = ANVIS.cordSvg(v.cd[0], v.cd[1]) ;  cap = `<span class="lg">${v.cd[1].map(k => `<em><i style="background:${ANAT.SYS[ANAT.CT[k].s].c}"></i>${esc(ANAT.CT[k].n)}</em>`).join('')}</span>`; src = `Averaged MRI of the cord at ${v.cd[0]}, front at the top. PAM50, Spinal Cord Toolbox`; put(); return; }
    if (v.cut) { await ANVIS.getCD(); const c = ANVIS.cutHtml(v.cut[0], v.cut[1]), li = a => a.length ? `<ul>${a.map(([s, t]) => `<li><i style="background:${ANAT.SYS[s].c}"></i><span>${t}</span></li>`).join('')}</ul>` : '<p style="margin:0">Nothing lost</p>'; fr.classList.add('cd', 'cut'); fr.innerHTML = c.svg + `<div class="cutr"><div><h4>Right side of the body</h4>${li(c.d.out.R)}</div><div><h4>Left side of the body</h4>${li(c.d.out.L)}</div>${c.d.all.length ? `<p>${c.d.all.join(' ')}</p>` : ''}</div>`; cap = cap || esc(c.n) + ' at ' + v.cut[0]; src = 'Black areas are damaged. As on any MRI, the patient\'s left is on your right. PAM50 cord atlas'; put(); return; }
    fr.classList.add('g3'); src = v.el ? 'Brain: ICBM 2009c MRI template. Electrodes: standard 10-20 positions from MNE-Python. Drag to turn.' : '3D model from real MRI: ICBM 2009c, PAM50 and HCP1065 tractography (CC BY-SA 4.0). Drag to turn.'; put(); if (!live) return; const t = ++turn; await new Promise(r => setTimeout(r, 60)); if (t !== turn || host.dataset.k !== me) return; await ANVIS.scene(fr, v);
  } catch (e) { console.error(e); fr.className = 'fr'; fr.innerHTML = '<p class="mute" style="padding:20px">This picture did not load. The text still works; reload to try again.</p>'; put(); }
}
const setStep = i => { try { history.replaceState(history.state, '', '#' + location.hash.slice(1).split('@')[0] + '@' + i); } catch (e) {} };
const go = t => { if (t.i !== undefined) setStep(t.i); try { sessionStorage.setItem('ns:lesson', JSON.stringify({i: window.NSBack ? NSBack.index() : null, f: t.h.split('#')[0], h: 'course.html' + location.hash.split('@')[0] + '@' + (t.i ?? 0), t: t.l || 'Your lesson', d: t.d || ''})); } catch (e) {} location.href = t.h; };

/* ---------- pages ---------- */
const all = c => c.units.flatMap(u => u.l);
/* the 4th year tab: how many questions each lecture has (data/y4/index.json) and how many are answered */
let QN = null; const qOf = async () => QN || (QN = await fetch('data/y4/index.json').then(r => r.json()).catch(() => ({}))), qDone = () => { try { return JSON.parse(localStorage.getItem('ns:y4')) || {}; } catch (e) { return {}; } };
const doneN = (k, c) => all(c).filter((_, i) => S.done[`${k}/${i + 1}`]).length;
function syllabus(k, c) {
  const L = all(c), n = doneN(k, c), nx = L.findIndex((_, i) => !S.done[`${k}/${i + 1}`]), mins = L.reduce((a, l) => a + l.m, 0); let i = 0;
  app.innerHTML = `<section class="view syl"><h1>${esc(c.n)}</h1><p class="lead">${esc(c.lead)}</p>
  <div class="lbar" style="align-items:center"><a class="btn" href="#${k}/${(nx < 0 ? 0 : nx) + 1}">${n ? nx < 0 ? 'Start again' : `Continue with lecture ${nx + 1}` : 'Start lecture 1'}</a><span class="mute">${L.length} lectures, about ${Math.round(mins / 60 * 2) / 2} hours${n ? `. ${n} done` : ''}</span></div>${n ? `<div class="pbar" style="margin-bottom:24px"><i style="width:${100 * n / L.length}%"></i></div>` : ''}
  ${c.units.map(u => `<div class="unit"><div><h2>${esc(u.n)}</h2><p>${esc(u.d)}</p></div><ol class="lecs">${u.l.map(l => { i++; const d = S.done[`${k}/${i}`]; return `<li><a class="${d ? 'dn' : ''}" href="#${k}/${i}"><i>${i}</i><b>${esc(l.t)}</b><em>${d ? `Done${d.n ? `, ${d.ok} of ${d.n}` : ''}` : l.m + ' min'}</em><small>${esc(l.g[0])}</small></a>${c.qs && QN && QN[i] ? `<a class="lq" href="#${k}/${i}/q">${QN[i].reduce((a, b) => a + b, 0)} questions</a>` : ''}</li>`; }).join('')}</ol></div>`).join('')}
  ${c.note ? `<p class="src" style="border-top:1px solid var(--line2);padding-top:20px;max-width:75ch">${inl(c.note)}</p>` : ''}</section>`;
  scrollTo({top: 0});
}
const card = (q, id) => { const r = q.o.map((o, j) => [o, (j * 7 + id * 5 + q.q.length) % q.o.length]).sort((a, b) => a[1] - b[1]); return `<div class="chk" data-q="${id}"><p>${inl(q.q)}</p><div class="opts">${r.map(([o]) => `<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="fb" hidden aria-live="polite"></div></div>`; };
let obs = null, talk = null;
function lesson(k, c, n, at) {
  const L = all(c), l = L[n - 1], u = c.units.find(x => x.l.includes(l)), qs = [], test = []; S.at = `${k}/${n}`; save();
  const steps = l.s.map((s, i) => { let q = ''; if (s.q) { qs.push(s.q); q = card(s.q, qs.length - 1); } return `<section class="stp" data-i="${i}" id="s${i}"><h2>${esc(s.h)}</h2><div class="slot"></div><div class="rd">${md(s.p)}</div>${s.d ? `<details class="deep"><summary>Go deeper</summary><div class="rd">${md(s.d)}</div></details>` : ''}${s.see ? `<div class="see"><b>See it</b>${s.see.map(([t, p]) => `<button type="button" class="chip" data-p="${esc(p)}" data-n="${esc(t)}">${esc(t)}</button>`).join('')}</div>` : ''}${s.tool ? `<div class="try"><div><b>${esc(s.tool.n)}</b><p>${esc(s.tool.d)}</p></div><a class="btn" href="${s.tool.h}" data-t="${i}">Open</a></div>` : ''}${q}</section>`; }).join('');
  const base = qs.length; l.x.forEach(q => { qs.push(q); test.push(qs.length - 1); });
  app.innerHTML = `<section class="view les"><article><header><p class="crumb"><a href="#${k}">${esc(c.n)}</a>, lecture ${n} of ${L.length}</p><h1>${esc(l.t)}</h1><div class="lbar"><button class="btn tch" id="teach" type="button"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h18M4 4v11h16V4M12 15v3M8.500 21l3.500-3 3.500 3"/></svg>Teach</button>${tutOf(k, n) ? '<button class="btn ghost tubtn" id="tut" type="button"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 8.500l5.500 3.500-5.500 3.500z"/></svg>Tutorial</button>' : ''}${window.speechSynthesis ? '<button class="chip" id="say">Listen to this lecture</button>' : ''}<span class="chip" style="cursor:default">${l.m} min</span></div>${l.s.some(s => links(s.p).length) ? '<p class="plh"><span class="pl">Marked words</span> open the real scan, tracing or model beside the text.</p>' : ''}<div class="goals"><p>After this lecture you can</p><ul>${l.g.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></header>${steps}
  <div class="endb"><h2>Take home</h2><ul class="keys">${l.k.map(x => `<li>${inl(x)}</li>`).join('')}</ul><h2>Test yourself</h2>${l.x.map((q, j) => card(q, base + j)).join('')}<p id="sc" class="mute" style="margin:16px 0 0" aria-live="polite"></p>
  ${c.qs && QN && QN[n] ? `<div class="qgo"><div><h2>Now the exam questions</h2><p>${[['AI-made', 0], ['Shaikah', 1], ['Past years', 2]].filter(x => QN[n][x[1]]).map(([t, j]) => `<span><b>${QN[n][j]}</b> ${t}</span>`).join('')}</p></div><a class="btn" href="#${k}/${n}/q">${Object.keys(qDone()).length ? 'Open the questions' : 'Start the questions'}</a></div>` : ''}${l.full ? `<h2>More depth on this site</h2><div class="bed" style="margin-bottom:22px">${l.full.map(([t, h]) => `<a class="chip" href="${h}">${esc(t)}</a>`).join('')}</div>` : ''}${bed(`${k}/${n}`)}<div class="pn">${n > 1 ? `<a class="btn ghost" href="#${k}/${n - 1}">Previous</a>` : `<a class="btn ghost" href="#${k}">All lectures</a>`}${n < L.length ? `<a class="btn" id="nx" href="#${k}/${n + 1}">Next: ${esc(L[n].t)}</a>` : `<a class="btn" id="nx" href="#${k}">Finish the course</a>`}</div>
  ${l.r && l.r.length ? `<div class="refs"><p style="margin:0 0 4px">Read more</p><ul class="tight">${l.r.map(r => `<li><a href="${r[1]}" target="_blank" rel="noopener">${esc(r[0])}</a></li>`).join('')}</ul></div>` : ''}</div></article><aside class="vis" aria-label="Picture for this part"></aside></section>`;
  const vis = $('.vis'), els = $$('.stp'); let cur = -1;
  const vOf = i => { for (let j = i; j >= 0; j--) if (l.s[j].v) return l.s[j].v; return null; }, tk = v => v && v.tool ? Object.assign({}, v, {tool: Object.assign({l: l.t}, v.tool)}) : v;
  const is3 = v => v && (v.g || v.path || v.ctx || v.el);
  const activate = i => { if (i === cur) return; const old = cur; cur = i; if (old >= 0) setStep(i); if (narrow.matches) { const v = l.s[i].v; if (is3(v)) show($('.slot', els[i]), v, true); } else { const v = vOf(i); if (old < 0 || v !== vOf(old)) show(vis, tk(v), true); } };
  const fill = () => { if (narrow.matches) els.forEach((e, i) => { const v = l.s[i].v; if (v) show($('.slot', e), tk(v), false); }); };
  if (obs) obs.disconnect(); const seen = new Map();
  obs = new IntersectionObserver(es => { es.forEach(e => seen.set(e.target, e.isIntersecting ? e.boundingClientRect.top : null)); const vis2 = els.filter(e => seen.get(e) !== null && seen.get(e) !== undefined); if (vis2.length) activate(+vis2[vis2.length - 1].dataset.i); }, {rootMargin: '-30% 0px -55% 0px'});
  fill(); els.forEach(e => obs.observe(e)); activate(0); narrow.onchange = () => { cur = -1; fill(); activate(0); };
  const lk = l.s.map(s => [...(s.see || []).map(x => x[1]), ...links(s.p), ...links(s.d), ...(s.v && s.v.eeg ? ['eeg:' + s.v.eeg] : []), ...(s.tool ? [s.tool.p || s.tool.h] : [])]).flat(); PEEK.warm(lk); PEEK.leave = (h, t) => go({h, l: l.t, i: Math.max(0, cur)});
  let ok = 0, ans = 0;
  app.onclick = e => {
    const pk = e.target.closest('[data-p]'); if (pk) { e.preventDefault(); if (talk) hush(); return PEEK.open(pk.dataset.p, {title: pk.dataset.n || pk.classList.contains('pl') ? pk.textContent.replace(/^["'(]+|["')]+$/g, '').replace(/^./, x => x.toUpperCase()) : undefined}); }
    const t = e.target.closest('[data-t]'); if (t) { e.preventDefault(); const o = l.s[t.dataset.t].tool; return PEEK.open(o.p || o.h, {title: o.n.replace(/^Try it: /, '').replace(/^./, x => x.toUpperCase()), text: o.d}); }
    const b = e.target.closest('.opt'); if (!b) return; const box = b.closest('[data-q]'); if (box.dataset.done) return; box.dataset.done = 1; const id = +box.dataset.q, q = qs[id], good = b.dataset.o === q.a;
    $$('.opt', box).forEach(x => { x.disabled = true; if (x.dataset.o === q.a) x.classList.add('right'); }); if (!good) { b.classList.add('wrong'); window.NSR && NSR.add({m: c.short, q: q.q.replace(/\*\*/g, ''), a: q.a, why: q.w}); }
    const f = $('.fb', box); f.hidden = false; f.innerHTML = `<b>${good ? 'Right.' : 'Not quite.'}</b> ${inl(q.w)}`;
    if (test.includes(id)) { ans++; ok += good; if (ans === test.length) { S.done[`${k}/${n}`] = {ok, n: test.length}; save(); $('#sc').textContent = `${ok} of ${test.length} right. ${ok === test.length ? 'Lecture done.' : 'Lecture done. The ones you missed are waiting in My study.'}`; } }
  };
  if ($('#tut')) $('#tut').onclick = () => { if (talk) hush(); tutOpen({...tutOf(k, n), after: () => { const i = Math.max(0, cur); cur = -1; activate(i); }}); };
  $('#teach').onclick = async () => { if (talk) hush(); await js('teach.js'); TEACH.open({c, k, n, l, i: Math.max(0, cur), show, card, md, inl, esc, credit, back: j => { cur = -1; setStep(j); els[j].scrollIntoView({block: 'start'}); activate(j); }}); };
  $('#nx').onclick = () => { if (!S.done[`${k}/${n}`]) { S.done[`${k}/${n}`] = {ok: 0, n: 0}; save(); } };
  if ($('#say')) $('#say').onclick = () => { if (talk) return hush(); const bt = $('#say'); bt.textContent = 'Stop listening'; bt.classList.add('on'); let i = Math.max(0, cur); talk = {}; const me = talk;
    const say = () => { if (me !== talk) return; els.forEach((e, j) => e.classList.toggle('say', j === i)); if (i >= els.length) return hush(); els[i].scrollIntoView({behavior: 'smooth', block: 'start'}); const parts = (l.s[i].h + '. ' + plain(l.s[i].p)).match(/[^.!?]+[.!?]*/g) || []; let p = 0;
      const nxt = () => { if (me !== talk) return; if (p >= parts.length) { i++; return setTimeout(say, 500); } const m = new SpeechSynthesisUtterance(parts[p++]); m.lang = 'en-GB'; m.rate = .98; m.onend = nxt; m.onerror = () => me === talk && hush(); speechSynthesis.speak(m); }; nxt(); }; say(); };
  if (at !== undefined && els[at]) setTimeout(() => els[at].scrollIntoView({block: 'start'}), 60); else scrollTo({top: 0});
}
function hush() { talk = null; try { speechSynthesis.cancel(); } catch (e) {} const b = $('#say'); if (b) { b.textContent = 'Listen to this lecture'; b.classList.remove('on'); } $$('.say').forEach(e => e.classList.remove('say')); }
async function route() {
  if (talk) hush(); const [p, at] = (location.hash.slice(1) || 'anat').split('@'), [k0, n, sub] = p.split('/'), k = FILES[k0] ? k0 : 'anat';
  try { await js(FILES[k]); await js('links.js'); applyLinks(k, window.COURSES[k]); } catch (e) { app.innerHTML = '<div class="card"><h3>This course did not load</h3><p class="mute">Check your connection and reload the page.</p></div>'; return; }
  const c = window.COURSES[k], L = all(c); document.title = c.n; if (obs) { obs.disconnect(); obs = null; } if (c.qs) await qOf();
  if (c.qs && (n === 'q' || sub === 'q' || n === 'see')) { try { await js('qbank.js'); } catch (e) { app.innerHTML = '<div class="card"><h3>This page did not load</h3><p class="mute">Check your connection and reload the page.</p></div>'; return; } const H = {c, k, L, QN, esc, inl, zoom, app}; return n === 'see' ? QBANK.see(H) : n === 'q' ? QBANK.home(H) : QBANK.page(H, +n, at); }
  +n >= 1 && +n <= L.length ? lesson(k, c, +n, at === undefined ? undefined : +at) : syllabus(k, c);
}
addEventListener('hashchange', route); addEventListener('pagehide', hush); route();
})();
