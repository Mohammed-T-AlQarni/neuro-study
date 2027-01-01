/* Questions of the "4th year" tab. Order in every lecture: AI-made, Shaikah, past years. Data: data/y4/<lecture>.json (made by tools/y4_questions.js).
   One question: i id, s story, o options, a right one, w why, wo why not (per option), if when that option would be right, k to remember, c clues, l explanation,
   n extra, m more, v "changed story -> answer", x note on a disputed answer, p / pa pictures before / after the answer, see [label, what peek.js opens], th heading, ed batch.
   Saved on this device in ns:y4: {question id: option chosen}. */
(() => {
const SETS = [['ai', 'AI-made', 'Written by AI from the college slides, then checked by a second AI.'], ['sh', 'Shaikah', 'From the Shaikah collection.'], ['past', 'Past years', 'From past college exams, with the answer key.']], KEY = 'ns:y4';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
let A = {}; const read = () => { try { A = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { A = {}; } }, save = () => { try { localStorage.setItem(KEY, JSON.stringify(A)); } catch (e) {} };
const got = {}, load = n => got[n] || (got[n] = fetch(`data/y4/${n}.json`).then(r => { if (!r.ok) throw new Error(n); return r.json(); }).catch(e => { delete got[n]; throw e; }));
const flat = D => SETS.flatMap(([k]) => D[k].map((q, j) => ({q, k, j})));
const LET = 'ABCDEFGHIJKLMNOP';
let keys = null;

/* ---------- one lecture ---------- */
async function page(H, n, at) {
  const {k, L, esc, inl, app, c} = H, l = L[n - 1]; read(); let D; try { D = await load(n); } catch (e) { app.innerHTML = '<div class="card"><h3>The questions did not load</h3><p class="mute">Check your connection and reload the page.</p></div>'; return; }
  const all = flat(D), N = all.length; let i = at !== undefined ? Math.min(N - 1, Math.max(0, +at || 0)) : Math.max(0, all.findIndex(x => A[x.q.i] === undefined)), miss = false, show = false, tmp = {};
  app.innerHTML = `<section class="view qz"><div class="qm"><p class="crumb"><a href="#${k}">${esc(c.short)}</a>, lecture ${n}: <a href="#${k}/${n}">${esc(l.t)}</a></p><div class="qset seg" role="group" aria-label="Which questions"></div><article class="qq" aria-live="polite"></article></div>
  <aside class="qa"><div class="qo"><button class="chip" type="button" data-b="miss" aria-pressed="false">Only the ones I missed</button><button class="chip" type="button" data-b="big" aria-pressed="false">Show to a group</button><button class="chip" type="button" data-b="reset">Clear my answers here</button></div><p class="src" id="qs"></p><div class="qg"></div></aside></section>`;
  const Q = $('.qq'), G = $('.qg'), val = q => show ? tmp[q.i] : A[q.i];
  const list = () => miss ? all.map((x, j) => [x, j]).filter(([x]) => A[x.q.i] !== undefined && A[x.q.i] !== x.q.a) : all.map((x, j) => [x, j]);
  const side = () => { const cur = all[i].k;
    $('.qset').innerHTML = SETS.filter(([s]) => D[s].length).map(([s, t]) => { const d = D[s].filter(q => A[q.i] !== undefined).length; return `<button class="chip${s === cur ? ' on' : ''}" data-s="${s}">${t}<span class="ct">${d ? `${d} of ` : ''}${D[s].length}</span></button>`; }).join('');
    const li = list(); G.innerHTML = SETS.filter(([s]) => li.some(([x]) => x.k === s)).map(([s, t]) => `<div><h3>${t}</h3><div class="qn">${li.filter(([x]) => x.k === s).map(([x, j]) => { const v = val(x.q); return `<button data-j="${j}" class="${v === undefined ? '' : v === x.q.a ? 'ok' : 'no'}${j === i ? ' on' : ''}" aria-label="Question ${x.j + 1}${v === undefined ? '' : v === x.q.a ? ', right' : ', wrong'}"${j === i ? ' aria-current="true"' : ''}>${x.j + 1}</button>`; }).join('')}</div></div>`).join('') || '<p class="mute">Nothing missed so far.</p>';
    $('#qs').textContent = SETS.find(s => s[0] === cur)[2]; };
  const pics = (p, cls) => p ? `<div class="qp ${cls || ''}">${p.map(f => `<img src="img/y4/${f[0]}.webp" width="${f[1]}" height="${f[2]}" alt="${esc(f[3])}" loading="lazy">`).join('')}</div>` : '';
  const draw = (keep) => { const {q, k: s, j} = all[i], v = val(q), d = v !== undefined, t = SETS.find(x => x[0] === s);
    Q.innerHTML = `<p class="qh"><b>${t[1]}, question ${j + 1} of ${D[s].length}</b>${q.ed ? `<span>Batch ${esc(q.ed)}</span>` : ''}</p>${q.th ? `<p class="qth">${esc(q.th)}</p>` : ''}<h1 class="qst">${inl(q.s)}</h1>${pics(q.p)}
    <div class="opts">${q.o.map((o, x) => `<button class="opt${d ? x === q.a ? ' right' : x === v ? ' wrong' : '' : ''}" data-x="${x}"${d ? ' disabled' : ''}><i>${LET[x]}</i><span>${esc(o)}</span></button>`).join('')}</div>${d ? answer(q, v) : ''}
    <div class="qnav"><button class="btn ghost" data-go="-1"${i === 0 ? ' disabled' : ''}>Previous</button>${i < N - 1 ? `<button class="btn" data-go="1">${d ? 'Next question' : 'Skip'}</button>` : `<a class="btn" href="#${k}/${n}">Back to the lecture</a>`}</div>`;
    side(); if (!keep) { scrollTo({top: 0}); try { history.replaceState(history.state, '', `#${k}/${n}/q@${i}`); } catch (e) {} } };
  const answer = (q, v) => { const good = v === q.a, why = q.o.map((o, x) => x !== q.a && ((q.wo && q.wo[x]) || (q.if && q.if[x])) ? `<li><b>${LET[x]}. ${esc(o)}</b> ${esc((q.wo && q.wo[x]) || '')}${q.if && q.if[x] ? ` <span class="mute">${esc(q.if[x])}</span>` : ''}</li>` : '').join('');
    return `<div class="qr"><p class="qv ${good ? 'ok' : 'no'}"><b>${good ? 'Right.' : `Not quite. The answer is ${LET[q.a]}.`}</b> ${esc(q.w)}</p>${q.k ? `<p class="qk"><b>Remember</b> ${esc(q.k)}</p>` : ''}${q.x ? `<p class="qx"><b>About this answer</b> ${esc(q.x)}</p>` : ''}${pics(q.pa, 'aft')}
    ${q.see ? `<div class="see"><b>See it</b>${q.see.map(([t, p]) => `<button type="button" class="chip" data-p="${esc(p)}" data-n="${esc(t)}">${esc(t)}</button>`).join('')}<a class="chip" href="#${k}/${n}">Read the lecture</a></div>` : ''}
    ${why ? `<details class="deep" open><summary>Why not the others</summary><ul class="qw">${why}</ul></details>` : ''}
    ${q.c || q.l ? `<details class="deep"><summary>Full explanation</summary><div class="rd">${q.c ? `<h3>What the clues mean</h3><dl>${q.c.map(x => `<dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd>`).join('')}</dl>` : ''}${q.l ? `<h3>The idea</h3>${q.l.map(x => `<p>${esc(x)}</p>`).join('')}` : ''}${q.m ? `<p>${esc(q.m)}</p>` : ''}${q.n ? `<h3>Also know</h3><ul>${q.n.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${q.v ? `<h3>If the story changes</h3><ul>${q.v.map(x => `<li>${esc(x).replace(/ ?-&gt; ?/g, ' <b class="ar">&rarr;</b> ')}</li>`).join('')}</ul>` : ''}${q.f ? `<p class="src">${q.f.map(esc).join('<br>')}</p>` : ''}</div></details>` : ''}</div>`; };
  const move = d => { const li = list().map(x => x[1]); let j; if (miss) { const p = li.indexOf(i); j = p < 0 ? li.find(x => x > i) ?? li[0] : li[p + d]; } else j = i + d; if (j === undefined || j < 0 || j >= N) return; const old = i; i = j; if (show) tmp = {}; draw(); window.NSBack && NSBack.push(() => { i = old; draw(); }); };
  const pick = x => { const {q} = all[i]; if (val(q) !== undefined || x >= q.o.length) return; if (show) tmp[q.i] = x; else { read(); A[q.i] = x; save(); if (x !== q.a) window.NSR && NSR.add({m: '4th year', q: q.s, a: q.o[q.a], why: q.w}); } draw(true); const r = $('.qr'); if (r) { const b = r.getBoundingClientRect(); if (b.top > innerHeight - 120) r.scrollIntoView({block: 'center', behavior: 'smooth'}); } };
  app.onclick = e => { const t = e.target;
    const im = t.closest('.qp img'); if (im) return H.zoom(im.getAttribute('src'), esc(im.alt || ''));
    const p = t.closest('[data-p]'); if (p) return PEEK.open(p.dataset.p, {title: p.dataset.n}); const o = t.closest('[data-x]'); if (o) return pick(+o.dataset.x);
    const g = t.closest('[data-go]'); if (g) return move(+g.dataset.go); const j = t.closest('[data-j]'); if (j) { const old = i; i = +j.dataset.j; if (show) tmp = {}; draw(); return window.NSBack && NSBack.push(() => { i = old; draw(); }); }
    const s = t.closest('[data-s]'); if (s) { window.NSBack && NSBack.skip(); const of = D[s.dataset.s], fi = all.findIndex(x => x.k === s.dataset.s), un = all.findIndex(x => x.k === s.dataset.s && A[x.q.i] === undefined), old = i; i = un < 0 ? fi : un; draw(); return window.NSBack && NSBack.push(() => { i = old; draw(); }); }
    const b = t.closest('[data-b]'); if (!b) return; if (b.dataset.b === 'reset') { if (b.dataset.sure) { read(); all.forEach(x => delete A[x.q.i]); save(); b.dataset.sure = ''; b.textContent = 'Clear my answers here'; i = 0; draw(); } else { b.dataset.sure = 1; b.textContent = 'Tap again to clear'; setTimeout(() => { b.dataset.sure = ''; b.textContent = 'Clear my answers here'; }, 3000); } return; }
    window.NSBack && NSBack.skip(); const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on);
    if (b.dataset.b === 'miss') { miss = on; if (on) { const li = list(); if (li.length && !li.some(x => x[1] === i)) i = li[0][1]; } draw(true); }
    if (b.dataset.b === 'big') { show = on; tmp = {}; document.documentElement.classList.toggle('qbig', on); b.textContent = on ? 'Leave group view' : 'Show to a group'; draw(true); } };
  if (keys) removeEventListener('keydown', keys); keys = e => { if (!$('.qz') || (window.PEEK && PEEK.isOpen) || e.ctrlKey || e.metaKey || e.altKey || /input|textarea|select/i.test(e.target.tagName) || document.querySelector('.srx.open')) return; if (e.key === 'ArrowRight') move(1); else if (e.key === 'ArrowLeft') move(-1); else if (/^[1-9]$/.test(e.key)) pick(+e.key - 1); };
  addEventListener('keydown', keys); document.documentElement.classList.remove('qbig'); draw(true); scrollTo({top: 0});
  try { if (sessionStorage.getItem('ns:qbig')) { sessionStorage.removeItem('ns:qbig'); $('[data-b=big]').click(); } } catch (e) {}
  PEEK.leave = h => { location.href = h; };
}

/* ---------- all lectures ---------- */
async function home(H) { const {k, c, QN, esc, app, L} = H; read(); app.onclick = null; let i = 0; const T = [0, 0, 0]; Object.values(QN).forEach(a => a.forEach((x, j) => T[j] += x));
  app.innerHTML = `<section class="view syl"><h1>Questions</h1><p class="lead">After each lecture, in this order: AI-made, then Shaikah, then past years. Every answer is explained, and many open the real scan.</p>
  ${c.units.map(u => `<div class="unit"><div><h2>${esc(u.n)}</h2></div><ul class="ql">${u.l.map(l => { i++; const q = QN[i] || [0, 0, 0]; return `<li><a href="#${k}/${i}/q"><b>${esc(l.t)}</b><span>${SETS.map(([, t], j) => q[j] ? `${q[j]} ${j === 2 ? 'past years' : t}` : '').filter(Boolean).join(', ')}</span><em data-n="${i}"></em></a></li>`; }).join('')}</ul></div>`).join('')}
  <p class="src" style="border-top:1px solid var(--line2);padding-top:20px;max-width:75ch">A few questions fit two lectures and stand in both. Your answer counts in both. Answers are saved on this device and are part of the backup in My study.</p></section>`; scrollTo({top: 0});
  if (!Object.keys(A).length) return;
  for (let n = 1; n <= L.length; n++) load(n).then(D => { const a = flat(D), d = a.filter(x => A[x.q.i] !== undefined), ok = d.filter(x => A[x.q.i] === x.q.a).length, e = $(`em[data-n="${n}"]`); if (e && d.length) e.textContent = `${d.length} of ${a.length} done, ${Math.round(100 * ok / d.length)}% right`; }).catch(() => {}); }

/* ---------- everything that can be shown, by lecture ---------- */
function see(H) { const {k, c, esc, app} = H; let i = 0;
  app.innerHTML = `<section class="view syl"><h1>Scans and tools</h1><p class="lead">Everything the 4th year lectures can put on the screen. Tap one to open it at the right place. Good for teaching without the text.</p>
  ${c.units.map(u => `<div class="unit"><div><h2>${esc(u.n)}</h2></div><div>${u.l.map(l => { i++; const s = new Map(); l.s.forEach(x => (x.see || []).forEach(([t, p]) => s.has(p) || s.set(p, t))); return s.size ? `<h3 class="sh"><a href="#${k}/${i}">${esc(l.t)}</a></h3><div class="see all">${[...s].map(([p, t]) => `<button type="button" class="chip" data-p="${esc(p)}" data-n="${esc(t)}">${esc(t)}</button>`).join('')}</div>` : ''; }).join('')}</div></div>`).join('')}</section>`; scrollTo({top: 0});
  app.onclick = e => { const p = e.target.closest('[data-p]'); if (p) PEEK.open(p.dataset.p, {title: p.dataset.n}); }; PEEK.leave = h => { location.href = h; }; }
addEventListener('hashchange', () => { if (!/\/q(@|$)/.test(location.hash)) document.documentElement.classList.remove('qbig'); });
window.QBANK = {page, home, see};
})();
