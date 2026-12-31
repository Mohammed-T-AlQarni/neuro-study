/* Search the whole site: lectures and their parts, tools, and structures you can open. Loaded the first time it is opened. */
(() => {
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
/* one spelling for both sides of the Atlantic, no accents */
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’]s\b/g, '').replace(/[’']/g, '').replace(/haem/g, 'hem').replace(/aem/g, 'em').replace(/oed/g, 'ed').replace(/tumour/g, 'tumor').replace(/aesth/g, 'esth').replace(/paed/g, 'ped').replace(/leuk(a)e/g, 'leuke').replace(/behaviour/g, 'behavior').replace(/([a-z])is(e|ed|ing|ation)\b/g, '$1iz$2').replace(/fibre/g, 'fiber').replace(/centre/g, 'center').replace(/[^a-z0-9]+/g, ' ').trim();
const ALIAS = {babinski: 'plantar', plantar: 'babinski', pronator: 'arm drift', treatment: 'treat', tpa: 'thrombolysis', rtpa: 'thrombolysis', alteplase: 'thrombolysis', tenecteplase: 'thrombolysis', bells: 'facial palsy', diplopia: 'double vision', eyelid: 'ptosis', lid: 'ptosis', footdrop: 'foot drop', hiccups: 'area postrema', nihss: 'nih stroke scale', numb: 'numbness', mg: 'myasthenia gravis', gbs: 'guillain barre', sah: 'subarachnoid', sdh: 'subdural', edh: 'extradural', epidural: 'extradural', extradural: 'epidural', icp: 'intracranial pressure', bppv: 'positional vertigo', als: 'motor neuron disease', mnd: 'motor neuron disease', pd: 'parkinson', tbi: 'head injury', tia: 'transient ischemic', cst: 'corticospinal', nph: 'normal pressure hydrocephalus', iih: 'idiopathic intracranial hypertension', cvt: 'venous sinus thrombosis', cts: 'carpal tunnel', dlb: 'lewy', ftd: 'frontotemporal', rbd: 'rem behavior', rls: 'restless legs', lp: 'lumbar puncture', gcs: 'glasgow coma', tn: 'trigeminal neuralgia', umn: 'upper motor neuron', lmn: 'lower motor neuron', wallenberg: 'lateral medullary', seizure: 'epilepsy', fits: 'seizure', alzheimers: 'alzheimer', parkinsons: 'parkinson', ino: 'internuclear', dm: 'diabetic', csf: 'cerebrospinal', stroke: 'infarct', bleed: 'hemorrhage', clot: 'thrombosis', dizzy: 'dizziness', memory: 'dementia'};
let D = null, IX = null, VOC = null, box = null, sel = -1, last = null, opener = null;
const load = () => new Promise((ok, no) => { if (window.SEARCH) return ok(); const s = document.createElement('script'); s.src = 'search-data.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
function index() {
  if (IX) return; D = window.SEARCH; IX = []; VOC = new Map(); const voc = s => { for (const w of s.split(' ')) if (w.length > 3) VOC.set(w, (VOC.get(w) || 0) + 1); };
  D.l.forEach(([ci, n, t, ps]) => { const nt = ' ' + norm(t); voc(nt); IX.push({k: 'L', nt, nh: '', nb: '', t, d: D.c[ci][1], u: `course.html#${D.c[ci][0]}/${n}`, id: ci + '/' + n});
    ps.forEach(([h, b], i) => { const nh = ' ' + norm(h), nb = ' ' + norm(b); voc(nh); voc(nb); IX.push({k: 'P', nt, nh, nb, t: h, d: `${D.c[ci][1]} · ${t}`, b, u: `course.html#${D.c[ci][0]}/${n}@${i}`, id: ci + '/' + n}); }); });
  D.t.forEach(([t, u, c]) => IX.push({k: 'T', nt: ' ' + norm(t + ' ' + c), nh: '', nb: '', t, d: `Tool · ${c}`, u}));
  document.querySelectorAll('.go a').forEach(a => { const u = a.getAttribute('href'), b = a.querySelector('b'); if (b && !/^lab/.test(u)) IX.push({k: 'T', nt: ' ' + norm(a.textContent), nh: '', nb: '', t: b.textContent, d: 'Tool', u}); });
  D.r.forEach(([t, d, b, u]) => { const nh = ' ' + norm(t), nb = ' ' + norm(b); voc(nh); voc(nb); IX.push({k: 'R', nt: ' ', nh, nb, t, d, b, u}); });
  (D.o || []).forEach(([t, d, b, u]) => { const pr = d === 'Practice patient', nh = pr ? ' practice' : ' ' + norm(t), nb = ' ' + norm(pr ? t + ' ' + b : b); voc(nh); voc(nb); IX.push({k: 'O', nt: ' ', nh, nb, t, d, b, u}); });
  D.s.forEach(([t, u, kd]) => IX.push({k: 'S', nt: ' ' + norm(t), nh: '', nb: '', t, d: kd, u}));
}
const near = (a, b) => { /* one typing slip apart: a letter changed, missing, added or swapped */
  if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; const x = a.slice(i), y = b.slice(i);
  return x.slice(1) === y.slice(1) || x === y.slice(1) || x.slice(1) === y || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2)); };
const fix = w => { if (w.length < 5) return null; let best = null, n = 0; for (const [v, c] of VOC) { if (v[0] !== w[0] && v[1] !== w[1]) continue; if ((near(w, v) || (v.length > w.length + 1 && near(w, v.slice(0, w.length)))) && c > n) { best = v; n = c; } } return best; };
const at = (s, w) => s.includes(' ' + w);
function score(e, W, full) {
  let sc = 0; for (const alts of W) { let m = 0; alts.forEach((w, i) => { const f = i ? .6 : 1; const v = at(e.nt, w) ? (e.k === 'P' ? 5 : 14) : 0, h = at(e.nh, w) ? 11 : 0, c = e.nb.split(' ' + w).length - 1, b = c ? 2 + Math.min(c, 5) * .7 : 0; m = Math.max(m, (v + h + b) * f); }); if (!m) return 0; sc += m; }
  if (full.length > 2) { if (e.nt.trim() === full || e.nh.trim() === full) sc += 16; else if (at(e.nt, full) || at(e.nh, full)) sc += 9; else if (at(e.nb, full)) sc += 5; }
  return e.k === 'P' && W.every(a => at(e.nt, a[0]) && !at(e.nh, a[0]) && !at(e.nb, a[0])) ? 0 : sc;
}
function find(q) {
  const full = norm(q); if (full.length < 2) return null; let ws = full.split(' ').filter(w => !/^(the|a|an|of|in|and|or|to|is|for|with|what|how)$/.test(w)), note = ''; if (!ws.length) ws = full.split(' ');
  const run = ws => { const W = ws.map((w, i) => [w, ...(ALIAS[w] && !(w === 'bells' && ws[i + 1] === 'palsy') ? [ALIAS[w]] : []), ...(w === 'bells' ? ['facial'] : [])]), f = ws.join(' '); return IX.map(e => ({e, s: score(e, W, f)})).filter(x => x.s).sort((a, b) => b.s - a.s); };
  let r = run(ws); if (!r.length) { const w2 = ws.map(w => [...VOC.keys()].some(v => v.startsWith(w)) || ALIAS[w] ? w : fix(w) || w); if (w2.join() !== ws.join()) { r = run(w2); if (r.length) { note = w2.join(' '); ws = w2; } } }
  const per = {}, parts = [], tools = [], see = [], skills = []; for (const {e} of r) { if (e.k === 'O') { if (skills.length < 6) skills.push(e); } else if (e.k === 'T' || e.k === 'R') { if (tools.length < 6) tools.push(e); } else if (e.k === 'S') { if (see.length < 6 && !see.some(x => x.t === e.t && x.d === e.d)) see.push(e); } else { per[e.id] = (per[e.id] || 0) + 1; if (per[e.id] <= 2 && parts.length < 14) parts.push(e); } }
  return {parts, tools, see, skills, first: r.length && r[0].e.k === 'O', note, ws: ws.flatMap(w => [w, ...(ALIAS[w] || '').split(' ').filter(x => x.length > 3)])};
}
/* mark the words in the original text, matching on the normal form of each word */
const mark = (s, ws) => esc(s).replace(/[A-Za-zÀ-ž0-9’']+/g, m => { const n = norm(m); return n && ws.some(w => n.startsWith(w)) ? `<mark>${m}</mark>` : m; });
const snip = (b, ws) => { const T = b.split(' '); let i = T.findIndex(x => { const n = norm(x); return n && ws.some(w => n.startsWith(w)); }); if (i < 0) i = 0; const a = Math.max(0, i - 7); return (a ? '… ' : '') + T.slice(a, a + 26).join(' ') + (a + 26 < T.length ? ' …' : ''); };
const rec = {get() { try { return JSON.parse(localStorage.getItem('ns:find') || '[]'); } catch (e) { return []; } }, add(q) { try { localStorage.setItem('ns:find', JSON.stringify([q, ...rec.get().filter(x => x !== q)].slice(0, 6))); } catch (e) {} }};
function paint() {
  const q = box.querySelector('input').value.trim(), o = box.querySelector('.srr'); sel = -1; box.querySelector('.srx').hidden = !q; if (!IX) return;
  const r = find(q); last = r;
  if (!r) { const p = rec.get(), chip = x => `<button class="chip" data-q="${esc(x)}">${esc(x)}</button>`; o.innerHTML = `${p.length ? `<h4>Last searches</h4><div class="srch">${p.map(chip).join('')}</div>` : ''}<h4>Try</h4><div class="srch">${['Wallenberg', 'red flags', 'ptosis', 'GBS', 'ring lesion', 'herniation', 'triphasic', 'foot drop'].map(chip).join('')}</div>`; return; }
  const row = e => `<a class="sri" href="${esc(e.u)}"><b>${mark(e.t, r.ws)}</b><small>${esc(e.k === 'L' ? 'Lecture · ' + e.d : e.d)}</small>${e.b ? `<span>${mark(snip(e.b, r.ws), r.ws)}</span>` : ''}</a>`, sec = (n, a) => a.length ? `<h4>${n}</h4>${a.map(row).join('')}` : '';
  const n = r.parts.length + r.tools.length + r.see.length + r.skills.length, cs = sec('Clinical skills', r.skills);
  o.innerHTML = n ? (r.note ? `<p class="srn">Nothing for “${esc(q)}”. Showing <b>${esc(r.note)}</b>.</p>` : '') + (r.first ? cs : '') + sec('Lectures', r.parts) + (r.first ? '' : cs) + (r.see.length ? `<h4>See it</h4><div class="srg">${r.see.map(row).join('')}</div>` : '') + sec('Tools and tables', r.tools) : `<p class="srn">Nothing found for “${esc(q)}”. Try one word, or another spelling.</p>`; o.scrollTop = 0;
}
const pick = d => { const a = [...box.querySelectorAll('.sri')]; if (!a.length) return; sel = (sel + d + a.length) % a.length; a.forEach((x, i) => x.classList.toggle('on', i === sel)); a[sel].scrollIntoView({block: 'nearest'}); };
function build() {
  box = document.createElement('div'); box.className = 'srb'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Search');
  box.innerHTML = `<div class="srp"><div class="srt"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.800-3.800"/></svg><input type="text" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Search a disease, sign, drug or structure" aria-label="Search"><button class="srx" aria-label="Clear" hidden>×</button><button class="src">Close</button></div><div class="srr" aria-live="polite"></div></div>`;
  document.body.append(box); const i = box.querySelector('input'); let t; i.oninput = () => { clearTimeout(t); t = setTimeout(paint, 60); };
  box.onclick = e => { const c = e.target.closest('[data-q]'); if (c) { i.value = c.dataset.q; paint(); return; } if (e.target.closest('.srx')) { i.value = ''; i.focus(); paint(); return; } if (e.target === box || e.target.closest('.src')) return close(); const a = e.target.closest('.sri'); if (a) { rec.add(i.value.trim()); if (!(e.ctrlKey || e.metaKey || e.shiftKey)) close(); } };
  box.onkeydown = e => { if (e.key === 'ArrowDown') { e.preventDefault(); pick(1); } else if (e.key === 'ArrowUp') { e.preventDefault(); pick(-1); } else if (e.key === 'Enter' && e.target === i) { e.preventDefault(); clearTimeout(t); if (sel < 0) paint(); const a = box.querySelectorAll('.sri')[Math.max(0, sel)]; if (a) a.click(); } else if (e.key === 'Escape') { e.stopPropagation(); close(); }
    else if (e.key === 'Tab') { const f = [...box.querySelectorAll('input,button:not([hidden]),a')], k = f.indexOf(document.activeElement); if (e.shiftKey ? k <= 0 : k === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } } };
}
const close = () => { if (!box || box.hidden) return false; box.hidden = true; document.documentElement.classList.remove('srl'); if (opener && opener.focus) opener.focus({preventScroll: true}); return true; };
window.NSFind = {async open(q) { if (!box) build(); if (box.hidden) opener = document.activeElement; box.hidden = false; document.documentElement.classList.add('srl'); const i = box.querySelector('input'); if (q !== undefined) i.value = q; i.focus(); i.select(); try { await load(); index(); paint(); } catch (e) { box.querySelector('.srr').innerHTML = '<p class="srn">Search did not load. Check your connection and try again.</p>'; } }, close, isOpen: () => !!box && !box.hidden};
})();
