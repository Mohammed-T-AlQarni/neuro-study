/* Builds search-data.js from the lectures and tools. build-offline.js runs it. */
const fs = require('fs'), R = f => fs.readFileSync(f, 'utf8');
global.window = {}; global.location = {hash: ''};
const run = f => { try { (0, eval)(R(f)); } catch (e) { console.error('search:', f, e.message); } };
global.LAB = undefined; fs.readdirSync('.').filter(f => /^[cl]-[a-z0-9]+\.js$/.test(f)).sort().forEach(run); run('links.js');
const C = window.COURSES, L = window.LAB || {}, ORDER = ['anat', 'stroke', 'ms', 'epi', 'periph'], keys = [...ORDER, ...Object.keys(C).filter(k => !ORDER.includes(k))];
const plain = s => String(s).replace(/\[\[([^\]]+?)::[^\]]*\]\]/g, '$1').replace(/<[^>]+>/g, ' ').replace(/[*_`#]+/g, '').replace(/^\s*\|?[-:| ]+\|\s*$/gm, ' ').replace(/\s*\|\s*/g, ' · ').replace(/(^|\n) · /g, '$1').replace(/ · (\n|$)/g, '. $1').replace(/^\s*[-•]\s+/gm, '').replace(/\s+/g, ' ').trim();
const les = [], see = new Map();
const kind = u => /^anat\.html#body/.test(u) ? '3D map' : /^anat\.html#stem/.test(u) ? 'Brainstem slice' : /^anat\.html#cord/.test(u) ? 'Spinal cord' : /^anat\.html#paths/.test(u) ? 'Pathway' : /^brain\.html#atlas/.test(u) ? 'Brain MRI' : /^stroke/.test(u) ? 'Stroke tool' : /^periph/.test(u) ? 'Nerve tool' : /^epi/.test(u) ? 'Epilepsy tool' : /^ms/.test(u) ? 'MS tool' : /^lab\.html#[a-z]+\/pics/.test(u) ? 'Picture' : 'Tool';
const add = (w, u) => { if (!/^[a-z]+\.html#/.test(u) || /\/cases\//.test(u)) return; w = plain(w).replace(/[.,:;]+$/, ''); if (w.split(' ').length > 4 || w.length < 3) return; const k = w.toLowerCase() + u.split('~')[0]; if (!see.has(k)) see.set(k, [w[0].toUpperCase() + w.slice(1), u, kind(u)]); };
keys.forEach((k, ci) => { let n = 0; for (const u of C[k].units) for (const l of u.l) { n++; les.push([ci, n, l.t, l.s.map(s => { for (const m of String(s.p).matchAll(/\[\[([^\]]+?)::([^\]]+)\]\]/g)) add(m[1], m[2]); return [plain(s.h), plain(s.p)]; })]); }
  for (const p of Object.values((window.LINKS || {})[k] || {})) for (const [w, u] of p) add(w, u); });
const tools = []; for (const k in L) for (const t in L[k].tools) { const T = L[k].tools[t]; tools.push([T.t || t, `lab.html#${k}/${t}`, C[k] ? C[k].n : k]); }
/* the tutorials: one entry per chapter */
const TU = {}; window.TUT = global.TUT = {add: (k, d) => TU[k] = d}; fs.readdirSync('.').filter(f => /^t-[a-z]+\.js$/.test(f)).sort().forEach(run);
/* the reference cards inside the older tool pages: [title, where, text, address] */
const vm = require('vm'), get = (f, n) => { const w = {}, c = vm.createContext({window: w, console}); vm.runInContext(R(f), c); return w[n]; }, ref = [], put = (t, d, b, u) => ref.push([plain(t), d, plain(b), u]);
const D = get('content.js', 'DATA'), M = get('ms-content.js', 'MS'), E = get('epi-content.js', 'EPI'), P = get('periph-content.js', 'PN');
D.syndromes.forEach(x => put(x.name, 'Stroke syndromes', x.findings.map(f => f[1]).join('. '), 'stroke.html#syndromes/' + x.id));
D.exam.forEach(x => put(x.m, 'Stroke bedside exam', x.how + ' ' + x.mean, 'stroke.html#exam/exam')); D.history.forEach(x => put(x.q, 'Stroke history', x.why, 'stroke.html#exam/hx')); put('NIHSS calculator', 'Stroke scales', 'NIH stroke scale ' + D.nihss.map(x => x.t).join('. '), 'stroke.html#exam/nihss'); put('HINTS', 'Stroke bedside exam', 'Head impulse, nystagmus, test of skew in acute vertigo', 'stroke.html#exam/hints');
M.mimics.forEach(x => put(x.n, 'MS mimics', x.h || '', 'ms.html#mimics')); E.syndromes.forEach(x => put(x.n, 'Epilepsy syndromes', x.b.join(' '), 'epi.html#syn')); E.mimics.forEach(x => put(x[0], 'Not epilepsy', x.slice(1).join('. '), 'epi.html#syn')); E.signs.forEach(x => put(x.n, 'Seizure signs', x.d, 'epi.html#semio/' + x.id));
P.nerves.forEach(x => put(x.n + (/nerve/i.test(x.n) ? '' : ' nerve'), 'Roots and nerves', `Roots ${x.root}. ${x.m}. Skin: ${x.s}. Site: ${x.site}`, 'periph.html#atlas/' + encodeURIComponent(x.n))); P.roots.forEach(x => put(x.r + ' root', 'Roots and nerves', `${x.m}. Reflex: ${x.x}. Skin: ${x.s}`, 'periph.html#atlas/' + encodeURIComponent(x.r))); P.levels.forEach(x => put(x.n, 'Nerve level finder', `${x.w}. ${x.s}. ${x.r}. ${x.x}`, 'periph.html#where/' + x.id));
for (const k in TU) { let n = 0; for (const c of TU[k].ch) { put(c.h, 'Tutorial: ' + TU[k].n, c.s.map(s => s.t || s.ask).join(' '), `tut.html#${k}/${n}`); n += c.s.length; } }
/* NeurOSCE: stations, steps, signs, histories, diseases, practice patients: [title, where, text, address] */
const osc = [], ob = (t, d, b, u) => osc.push([plain(t), d, plain([].concat(b).flat(9).filter(x => typeof x === 'string' && x).map(x => x.replace(/[.\s]+$/, '')).join('. ')), 'osce.html#' + u]);
fs.readdirSync('.').filter(f => /^o-[a-z]+\d*\.js$/.test(f)).sort((a, b) => (a !== 'o-ex.js') - (b !== 'o-ex.js') || a.localeCompare(b)).forEach(run);
{ const O = window.OSC; O.ex.forEach(e => { ob(e.n + ' examination', 'Examination station', [e.idea || '', e.door], 'exam/' + e.id); e.steps.forEach(s => ob(s.t, 'Examination · ' + e.n, [s.do, s.ok, s.pos || []], `exam/${e.id}/${s.id}`)); });
  O.sg.forEach(s => ob(s.n, 'Sign · ' + s.g, [s.see, s.site, s.why || ''], 'signs/' + s.id));
  O.hx.forEach(h => { ob(h.n + ' history', 'History', [h.first, h.red || []], 'history/' + h.id); h.dz.forEach(d => ob(d.n, `History · ${h.n}`, [d.ask, d.next], `history/${h.id}/${d.id}`)); });
  ob('Any history: the general structure', 'History', '', 'history/general'); O.pr.forEach(p => ob('Practice: ' + p.n, 'Practice patient', p.door, 'practice/' + p.id)); }
fs.writeFileSync('search-data.js', 'window.SEARCH=' + JSON.stringify({c: keys.map(k => [k, C[k].n]), l: les, s: [...see.values()], t: tools, r: ref, o: osc}) + ';');
console.log('search:', les.length, 'lectures,', les.reduce((a, x) => a + x[3].length, 0), 'parts,', see.size, 'things to see,', tools.length, 'tools,', ref.length, 'reference cards,', osc.length, 'clinical skills');
