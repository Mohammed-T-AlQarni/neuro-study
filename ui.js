/* Shared shell: one header with a module menu and the section tabs, on every page. */
/* Opened inside a lecture's slide-over panel (?peek): no header, no Back button, links stay in the panel, Esc closes it. */
const PEEKED = window.top !== window && /[?&]peek\b/.test(location.search);
if (PEEKED) { document.documentElement.classList.add('peek'); if (/[?&]stage\b/.test(location.search)) document.documentElement.classList.add('onstage'); /* Teach mode: the picture fills the stage */
  document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href]'); if (!a || a.target === '_blank' || e.defaultPrevented) return; const u = new URL(a.href, location.href); if (u.origin !== location.origin) return; e.preventDefault(); if (u.pathname !== location.pathname) u.search = '?peek' + (/stage/.test(location.search) ? '&stage' : ''); else u.search = location.search; const old = location.href; if (u.href === old) return; if (u.pathname === location.pathname && window.NSBack) { location.replace(u.href); setTimeout(() => NSBack.push(() => location.replace(old)), 60); } else location.replace(u.href); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !e.defaultPrevented) window.parent.postMessage('pk-close', location.origin); }); }
/* Courses added on the shared tool page: key: [name, short name, what is inside, tools as [key, tab name], lectures] */
const NEWC = {
  y4: ['4th year: neurology and neurosurgery', '4th year', 'Block 3 lectures, exam questions, Teach mode', [], 19],
  trauma: ['Head injury', 'Head injury', 'Course, real trauma CT, pressure monitor, GCS', [['ct', 'CT trainer'], ['icp', 'Pressure monitor'], ['gcs', 'GCS'], ['rule', 'CT or not?'], ['cases', 'Cases']], 8],
  infect: ['Brain infections', 'Infections', 'Course, CSF trainer, ring lesions, picture test', [['csf', 'CSF trainer'], ['ring', 'Ring lesions'], ['pics', 'Pictures'], ['cases', 'Cases']], 7],
  headache: ['Headache', 'Headache', 'Course, red flags, which headache?, pictures', [['flags', 'Red flags'], ['cases', 'Which headache?'], ['pics', 'Pictures']], 6],
  cordem: ['Spinal cord emergencies', 'Cord', 'Course, real spine MRI, cases', [['spine', 'Spine MRI'], ['level', 'Find the level'], ['pics', 'Pictures'], ['cases', 'Cases']], 5],
  move: ['Movement disorders', 'Movement', 'Course, real tremor recordings, name the movement', [['tremor', 'Tremor'], ['pics', 'Pictures'], ['cases', 'Cases']], 6],
  dementia: ['Dementia and delirium', 'Dementia', 'Course, EEG side by side, bedside test, cases', [['eeg', 'EEG'], ['pics', 'Pictures'], ['bed', '4AT'], ['cases', 'Cases']], 6],
  vertigo: ['Dizziness and vertigo', 'Vertigo', 'Course, eye movements, HINTS, cases', [['eyes', 'Eyes and HINTS'], ['hints', 'HINTS check'], ['pics', 'Pictures'], ['cases', 'Cases']], 5],
  tumour: ['Brain tumours', 'Tumours', 'Course, outlined tumour MRI, picture test', [['mri', 'Tumour MRI'], ['pics', 'Pictures'], ['cases', 'Cases']], 6],
  neurop: ['Neuropathies in depth', 'Neuropathy', 'Course, real EMG, pattern finder, cases', [['emg', 'EMG'], ['find', 'Pattern finder'], ['pics', 'Pictures'], ['cases', 'Cases']], 5],
  sleep: ['Sleep, children, functional', 'Sleep and child', 'Course, real sleep studies, functional signs', [['stage', 'Sleep stages'], ['night', 'Whole nights'], ['pics', 'Pictures'], ['cases', 'Cases']], 6],
  nsci: ['Neuroscience', 'Neuroscience', 'Course, live labs, real neurons and place cells, cases', [['volt', 'Voltage lab'], ['spike', 'Spike lab'], ['cells', 'Real neurons'], ['syn', 'Synapse lab'], ['dose', 'Dose lab'], ['rf', 'Find the field'], ['adapt', 'Learn a movement'], ['place', 'Place cells'], ['reward', 'Reward lab'], ['cases', 'Cases']], 26],
  consc: ['Consciousness', 'Consciousness', 'Course, receptor and network maps, live EEG meter, cases', [['maps', 'Brain maps'], ['waves', 'Rhythm meter'], ['erp', 'Find the signal'], ['self', 'On yourself'], ['theory', 'Theories'], ['state', 'Which state?'], ['cases', 'Cases']], 26],
};
/* tutorials (tut.js): which parts each course has, in order, the basics first. Part names are also the files t-<part>.js */
const TUTN = {mri: 'MRI basics', ct: 'CT basics', eeg: 'EEG basics', ms: 'MS on MRI', stroke: 'Stroke', epi: 'Epilepsy on EEG', trauma: 'Head injury', tumour: 'Tumours', infect: 'Infections', cordem: 'Spine and cord', headache: 'Headache', dementia: 'Dementia', move: 'Movement', neurop: 'Nerve and muscle tests', sleep: 'Sleep study', vertigo: 'Eye movements', anat: 'Around the brain', nsci: 'Recording the brain', consc: 'Awake or not'};
const TUTS = {ms: ['mri', 'ms'], stroke: ['ct', 'mri', 'stroke'], epi: ['eeg', 'epi'], trauma: ['ct', 'trauma'], tumour: ['mri', 'tumour'], infect: ['mri', 'infect'], cordem: ['mri', 'cordem'], headache: ['ct', 'mri', 'headache'], dementia: ['mri', 'eeg', 'dementia'], move: ['mri', 'move'], periph: ['neurop'], neurop: ['neurop'], sleep: ['eeg', 'sleep'], vertigo: ['vertigo', 'mri'], anat: ['anat', 'mri'], nsci: ['eeg', 'nsci'], consc: ['eeg', 'consc']};
/* the 4th year lectures use the parts of the matching course */
const TUTY = {1: 'headache', 2: 'neurop', 3: 'stroke', 4: 'epi', 5: 'ms', 6: 'infect', 7: 'move', 8: 'dementia', 9: 'infect', 10: 'anat', 11: 'cordem', 12: 'trauma', 13: 'tumour', 14: 'stroke', 15: 'trauma', 16: 'ms', 17: 'tumour', 18: 'stroke', 19: 'tumour'};
/* the tutorial of a lecture: {parts, n: name of its own part}. TUTOK lists the parts that are written */
const TUTOK = ['mri', 'ct', 'eeg', 'ms', 'stroke', 'trauma', 'epi', 'tumour', 'infect', 'cordem', 'headache', 'dementia', 'move', 'neurop', 'sleep', 'vertigo', 'anat', 'nsci', 'consc'], tutOf = (k, n) => { const c = k === 'y4' ? TUTY[n] : k, p = (TUTS[c] || []).filter(x => TUTOK.includes(x)); return p.length ? {course: k === 'y4' ? `y4/${n}` : k, parts: p} : null; };
const tutOpen = o => { const add = (t, a) => document.querySelector(`[data-tu="${a.src || a.href}"]`) ? Promise.resolve() : new Promise((ok, no) => { const e = Object.assign(document.createElement(t), a, {onload: ok, onerror: () => { e.remove(); no(new Error(a.src || a.href)); }}); e.dataset.tu = a.src ? a.src.split('/').pop() : 'tut.css'; document.head.append(e); }); return Promise.all([document.querySelector('[data-tu="tut.css"]') ? 0 : add('link', {rel: 'stylesheet', href: 'tut.css'}), window.TUT ? 0 : add('script', {src: 'tut.js'})]).then(() => TUT.open(o)); };
const READY = ['y4', 'trauma', 'infect', 'headache', 'cordem', 'move', 'dementia', 'vertigo', 'tumour', 'neurop', 'sleep', 'nsci', 'consc'];
Object.keys(NEWC).forEach(k => { if (!READY.includes(k) && location.hostname !== 'localhost') delete NEWC[k]; });
(() => {
  const NK = Object.keys(NEWC);
  const MODS = [
    ...(NEWC.y4 ? [['new:y4', NEWC.y4[0], NEWC.y4[2]]] : []),
    ['anat.html', 'Anatomy and physiology', 'Course, 3D map, slices, cord, pathways'],
    ['stroke.html', 'Stroke', 'Course, localizer, cases, real scans'],
    ['periph.html', 'Peripheral nerve', 'Course, level finder, cases, nerve studies'],
    ['ms.html', 'Multiple sclerosis', 'Course, real MRI, McDonald 2024, mimics'],
    ['epi.html', 'Epilepsy and EEG', 'Course, semiology, real EEG, microstates'],
    ...NK.filter(k => k !== 'y4').map(k => ['new:' + k, NEWC[k][0], NEWC[k][2]]),
    ['tut.html', 'Tutorials', 'Step by step: read an MRI, a CT, an EEG and more'],
    ['osce.html', 'NeurOSCE', 'Clinical skills: examination, signs, history, practice'],
    ['study.html', 'My study', 'Review deck, progress, install the app'],
    ['club.html', 'Neurology Club', 'Case of the week and group quiz'],
  ];
  const ANAT = [['anat.html#body', '3D map'], ['brain.html#atlas', 'Brain MRI'], ['anat.html#stem', 'Brainstem'], ['anat.html#cord', 'Spinal cord'], ['anat.html#paths', 'Pathways'], ['anat.html#phys', 'Physiology'], ['brain.html#learn', 'Notes'], ['brain.html#plates', 'Plates'], ['anat.html#tools', 'Tools']];
  const TABS = {
    'stroke.html': [['home', 'Overview'], ['map', 'Brain map'], ['brainstem', 'Brainstem'], ['syndromes', 'Syndromes'], ['cases', 'Cases'], ['scans', 'Real scans'], ['exam', 'Exam lab'], ['drills', 'Drills']],
    'periph.html': [['where', 'Where?'], ['atlas', 'Roots & nerves'], ['cases', 'Cases'], ['ncs', 'NCS & EMG'], ['drills', 'Drills']],
    'ms.html': [['mri', 'MRI'], ['compare', 'Old vs new'], ['cord', 'Cord & eye'], ['criteria', 'McDonald'], ['mimics', 'Mimics'], ['learn', 'Summary']],
    'epi.html': [['semio', 'Semiology'], ['eeg', 'Real EEG'], ['syn', 'Syndromes'], ['micro', 'Microstates']],
    'osce.html': [['exam', 'Examination'], ['signs', 'Signs'], ['history', 'History'], ['practice', 'Practice']]};
  NK.forEach(k => { TABS['new:' + k] = NEWC[k][3].map(([t, n]) => [`${k}/${t}`, n]); });
  /* the 4th year tab has no tools of its own: its tabs are pages of the course */
  const Y4 = [['y4', 'Lectures'], ['y4/q', 'Questions'], ['y4/see', 'Scans and tools']];
  const url = f => f.startsWith('new:') ? 'course.html#' + f.slice(4) : f;
  const CK = {...Object.fromEntries(NK.map(k => ['new:' + k, k])), 'anat.html': 'anat', 'stroke.html': 'stroke', 'ms.html': 'ms', 'epi.html': 'epi', 'periph.html': 'periph'};
  const file0 = (location.pathname.split('/').pop() || 'index.html').toLowerCase(), isCourse = file0 === 'course.html' || file0 === 'course', isLab = file0 === 'lab.html' || file0 === 'lab';
  const cm = isCourse || isLab ? (Object.keys(CK).find(f => CK[f] === location.hash.slice(1).split('/')[0]) || 'anat.html') : null;
  if (isCourse || isLab) addEventListener('hashchange', () => { const n = location.hash.slice(1).split('/')[0]; if (n && n !== CK[cm] && Object.values(CK).includes(n)) location.reload(); });
  const file = cm || file0;
  const isAnat = file === 'anat.html' || file === 'brain.html';
  const cur = MODS.find(m => m[0] === (isAnat ? 'anat.html' : file));
  const top = document.querySelector('.top'); if (!top) return;
  const extra = top.querySelector('.depth');
  top.innerHTML = `<a class="homelink" href="index.html" aria-label="Neuro study home"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v9M12 14c0 3-1 4-1 7M12 14c0 3 1 4 1 7M9.5 4A3.5 3.5 0 0 0 6 7.5 3.5 3.5 0 0 0 5 14a3 3 0 0 0 4 1.6A3 3 0 0 0 12 14M14.500 4A3.500 3.500 0 0 1 18 7.500 3.500 3.500 0 0 1 19 14a3 3 0 0 1-4 1.600A3 3 0 0 1 12 14M9.500 4A2.500 2.500 0 0 1 12 6a2.500 2.500 0 0 1 2.500-2"/></svg><span>Neuro study</span></a>
  ${cur ? `<details class="modmenu"><summary><span>${cur[1]}</span></summary><div class="modlist">${MODS.map(m => `<a href="${url(m[0])}"${m === cur ? ' aria-current="page"' : ''}>${m[1]}<small>${m[2]}</small></a>`).join('')}</div></details>` : ''}`;
  if (extra) top.appendChild(extra);
  if (!PEEKED) {
    const sb = document.createElement('button'); sb.className = 'srbtn'; sb.setAttribute('aria-label', 'Search the site'); sb.title = 'Search ( / )'; sb.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.800-3.800"/></svg><span>Search</span>'; top.appendChild(sb);
    const open = q => { if (window.NSFind) return NSFind.open(q); const s = document.createElement('script'); s.src = 'search.js'; s.onload = () => NSFind.open(q); document.head.append(s); };
    sb.onclick = () => open(); document.querySelectorAll('[data-find]').forEach(b => { b.onclick = () => open(); });
    addEventListener('keydown', e => { const t = e.target; if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !e.ctrlKey && !e.metaKey && !(t.closest && t.closest('input,textarea,select,[contenteditable]')))) { e.preventDefault(); open(); } });
  }
  let nav = document.querySelector('.nav');
  const list = isAnat ? ANAT : file === 'new:y4' ? Y4.map(([k, t]) => ['course.html#' + k, t]) : TABS[file] ? TABS[file].map(([k, t]) => [`${file.startsWith('new:') ? 'lab.html' : file}#${k}`, t]) : null;
  if (list) {
    if (!nav) { nav = document.createElement('nav'); nav.className = 'nav'; }
    nav.setAttribute('aria-label', 'Sections');
    /* NeurOSCE has no course of its own, so no Course link there */
    const ck = file === 'new:y4' ? null : CK[isAnat ? 'anat.html' : file];
    nav.innerHTML = (ck ? `<a class="crs${isCourse ? ' on' : ''}" href="course.html#${ck}" data-f="course.html" data-r="course">Course</a>` : '') + list.map(([h, t]) => { const [f, k] = h.split('#'); return `<a href="${f === file0 ? '#' + k : h}" data-f="${f}" data-r="${k}">${t}</a>`; }).join('');
  }
  if (!cur && !nav) { nav = document.createElement('nav'); nav.className = 'nav'; nav.setAttribute('aria-label', 'Modules'); nav.innerHTML = [...(NEWC.y4 ? [['course.html#y4', '4th year']] : []), ['tut.html', 'Tutorials'], ['osce.html', 'NeurOSCE'], ['anat.html', 'Anatomy'], ['stroke.html', 'Stroke'], ['periph.html', 'Peripheral'], ['ms.html', 'MS'], ['epi.html', 'Epilepsy'], ...NK.filter(k => k !== 'y4').map(k => ['course.html#' + k, NEWC[k][1]]), ['study.html', 'My study'], ['club.html', 'Club']].map(m => `<a href="${m[0]}">${m[1]}</a>`).join(''); }
  if (nav) {
    top.appendChild(nav);
    if (file === 'new:y4') { const on = () => { const p = location.hash.slice(1).split('@')[0].split('/'), k = p[1] === 'see' ? 'y4/see' : p[1] === 'q' || p[2] === 'q' ? 'y4/q' : 'y4'; nav.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.dataset.r === k)); }; on(); addEventListener('hashchange', on); }
    const mark = () => { const a = nav.querySelector('a.on'); if (a) nav.scrollTo({left: a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2}); };
    new MutationObserver(mark).observe(nav, {subtree: true, attributes: true, attributeFilter: ['class']});
    addEventListener('load', mark);
  }
  /* a lesson sent the reader here with a task: keep it in view and offer the way back */
  if (PEEKED) {} else if (isCourse) { const cl = () => { try { sessionStorage.removeItem('ns:lesson'); } catch (e) {} }; cl(); addEventListener('pageshow', cl); }
  else { let L = null; try { L = JSON.parse(sessionStorage.getItem('ns:lesson') || 'null'); } catch (e) {}
    if (L && (L.f === file0 || (isAnat && (L.f === 'anat.html' || L.f === 'brain.html')))) { const b = document.createElement('aside'); b.className = 'taskbar'; b.setAttribute('aria-label', 'Task from your lesson');
      b.innerHTML = '<p><b></b><span></span></p><a class="btn"></a><button class="x2" aria-label="Hide task">×</button>'; b.querySelector('b').textContent = L.t; b.querySelector('span').textContent = L.d; const a = b.querySelector('a'); a.href = L.h; a.textContent = 'Back to the lesson';
      const end = () => { try { sessionStorage.removeItem('ns:lesson'); } catch (e) {} }; a.onclick = e => { end(); const i = window.NSBack ? NSBack.index() : -1; if (Number.isInteger(L.i) && i > L.i) { e.preventDefault(); history.go(L.i - i); } }; b.querySelector('button').onclick = () => { end(); b.remove(); document.body.classList.remove('hastask'); }; document.body.appendChild(b); document.body.classList.add('hastask'); } }
  const m = top.querySelector('.modmenu');
  if (m) { document.addEventListener('click', e => { if (m.open && !m.contains(e.target)) m.open = false; }); document.addEventListener('keydown', e => { if (e.key === 'Escape') m.open = false; }); }
})();

/* ---------- Back: one button, same place on every page, undoes the last move ----------
   Order: close what is open on top, then undo the last change inside the page, then go to the previous page, then home.
   Pages call NSBack.push(fn) with a function that puts the earlier state back; plain chips and sliders are handled below. */
(() => {
  const sg = (k, d) => { if (PEEKED) return d; try { return JSON.parse(sessionStorage.getItem(k)) ?? d; } catch (e) { return d; } }, sp = (k, v) => { if (PEEKED) return; try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase(), home = file === 'index.html' || file === 'index', stack = [];
  let idx = -1, busy = 0, skip = 0, btn = null;
  const paint = () => { if (btn) { btn.hidden = home && idx <= 0 && !stack.length; document.documentElement.classList.toggle('hasback', !btn.hidden); } };
  const quiet = f => { busy++; try { f(); } catch (e) { console.error(e); } setTimeout(() => { busy--; }, 0); };
  const NB = window.NSBack = {
    push(fn) { if (busy) return; stack.push({fn, y: scrollY, t: Date.now()}); if (stack.length > 200) stack.shift(); paint(); },
    /* same kind of move repeated quickly (dragging a slider, playing slices) counts once */
    once(tag, fn) { const l = stack[stack.length - 1]; if (busy || (l && l.tag === tag && Date.now() - l.t < 900)) { if (l && !busy) l.t = Date.now(); return; } NB.push(fn); stack[stack.length - 1].tag = tag; },
    skip() { skip = 1; }, depth: () => stack.length, trim(n) { if (stack.length > n) { stack.length = n; paint(); } }, index: () => idx, quiet,
    go() {
      if (window.NSFind && NSFind.isOpen()) { NSFind.close(); return; }
      const menu = document.querySelector('.modmenu[open]'); if (menu) { menu.open = false; return; }
      if (window.PEEK && PEEK.isOpen && PEEK.back()) return;
      const over = [...document.querySelectorAll('.lb, #lbp, #lb2')].filter(e => { const s = getComputedStyle(e); return s.display !== 'none' && s.pointerEvents !== 'none'; }).pop();
      if (over) { (over.querySelector('button') || over).click(); return; }
      const m = stack.pop(); if (m) { quiet(m.fn); requestAnimationFrame(() => scrollTo({top: m.y, behavior: 'instant'})); paint(); return; }
      if (idx > 0) return history.back();
      if (!home) { sp('ns:i', -1); location.replace('index.html'); }
    }};
  /* number each history entry, so "is there a previous page of ours?" has a sure answer, and return to the same scroll position */
  try { history.scrollRestoration = 'manual'; } catch (e) {}
  const sync = () => {
    const s = history.state, known = s && Number.isInteger(s.nsi); stack.length = 0;
    if (known) idx = s.nsi; else { idx = (idx < 0 ? sg('ns:i', -1) : idx) + 1; try { history.replaceState({...(s || {}), nsi: idx}, ''); } catch (e) {} }
    sp('ns:i', idx); paint();
    if (known && !/@/.test(location.hash)) { const y = sg('ns:y', {})[idx]; let moved = 0; const stop = () => { moved = 1; }; ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(e => addEventListener(e, stop, {once: true, passive: true}));
      if (y > 0) [30, 160, 450, 1000, 1800].forEach(t => setTimeout(() => { if (!moved && idx === s.nsi && Math.abs(scrollY - y) > 4) { scrollTo({top: y, behavior: 'instant'}); if (Math.abs(scrollY - y) <= 4) moved = 1; } }, t)); }
  };
  sync(); addEventListener('hashchange', sync); addEventListener('pageshow', e => { if (e.persisted) { idx = history.state?.nsi ?? idx; sp('ns:i', idx); paint(); } });
  let yT = null; addEventListener('scroll', () => { const i = idx; clearTimeout(yT); yT = setTimeout(() => { if (i !== idx) return; const m = sg('ns:y', {}); m[i] = Math.round(scrollY); sp('ns:y', m); }, 120); }, {passive: true});

  /* chips, tabs and tick boxes: remember which one was on before */
  const SEL = '#app button, .sheet button', keys = e => Object.keys(e.dataset).join(), same = (a, b) => JSON.stringify(a.dataset) === JSON.stringify(b.dataset);
  const desc = e => { const box = e.id ? e.parentElement : e.parentElement.closest('[id]') || document.body, d = {id: e.id, set: {...e.dataset}, box: box.id, t: e.textContent.trim()}; return {d, box}; };
  const find = d => { if (d.id) return document.getElementById(d.id); const box = (d.box && document.getElementById(d.box)) || document, c = [...box.querySelectorAll('button')].filter(b => JSON.stringify({...b.dataset}) === JSON.stringify(d.set)); return Object.keys(d.set).length ? c[0] : c.find(b => b.textContent.trim() === d.t); };
  document.addEventListener('click', ev => {
    if (busy || !ev.isTrusted) return; const b = ev.target.closest && ev.target.closest(SEL); if (!b || !b.parentElement) return;
    const me = desc(b), was = b.classList.contains('on'), n = stack.length, h = location.href, prev = [...me.box.querySelectorAll('button.on')].filter(x => x !== b && keys(x) === keys(b) && (keys(b) || x.parentElement === b.parentElement)).map(x => desc(x).d);
    const y = scrollY;
    setTimeout(() => {
      if (skip) { skip = 0; return; } if (stack.length !== n || location.href !== h && location.href.split('#')[0] + location.hash.split('/')[0] !== h.split('#')[0] + new URL(h).hash.split('/')[0]) return;
      const now = find(me.d); if (!now) return; const on = now.classList.contains('on'); if (on === was) return;
      const off = prev.find(p => { const e = find(p); return e && !e.classList.contains('on'); }), target = on && off ? off : me.d;
      stack.push({fn: () => { const e = find(target); if (e) e.click(); }, y, t: Date.now()}); paint();
    }, 0);
  }, true);
  /* sliders */
  const val = new WeakMap(), keep = e => { const r = e.target; if (r.matches && r.matches('input[type=range]') && !val.has(r)) val.set(r, [r.value, stack.length]); };
  ['pointerdown', 'keydown'].forEach(t => document.addEventListener(t, keep, true));
  document.addEventListener('change', e => { const r = e.target, o = val.get(r); if (!o) return; val.delete(r); if (busy || o[0] === r.value || stack.length > o[1]) return; NB.push(() => { r.value = o[0]; r.dispatchEvent(new Event('input', {bubbles: true})); }); }, true);

  btn = document.createElement('button'); btn.className = 'backb'; btn.type = 'button'; btn.setAttribute('aria-label', 'Go back one step');
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5l-7 7 7 7M4.500 12H20"/></svg><span>Back</span>';
  btn.onclick = NB.go; document.body.prepend(btn); paint();
})();

/* ---------- mouse or laser pointer ----------
   The switch stays on every page, above everything. In laser mode the light shows only while the button is held down;
   clicks do nothing except on the switch, and the wheel still works.
   L turns the laser on and off, Esc brings the mouse back. P opens the paper. */
if (!PEEKED) (() => {
  const LIFE = 380, root = document.documentElement, box = document.createElement('div'), cv = document.createElement('canvas'), cx = cv.getContext('2d');
  box.className = 'ptr'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Pointer');
  box.innerHTML = `<button type="button" data-ptr="mouse" aria-pressed="true" aria-label="Mouse: select and press" title="Mouse (Esc)"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.500 2.800v15.600l4.100-3.700 2.500 5.900 2.700-1.150-2.500-5.750h5.500z"/></svg></button><button type="button" data-ptr="laser" aria-pressed="false" aria-label="Laser pointer" title="Laser pointer (L)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3.500 20.500L12.500 11.500" /><circle cx="16.500" cy="7.500" r="3.400" fill="currentColor" stroke="none"/><path d="M16.500 1.300v.8M22.700 7.500h-.8M20.900 3.100l-.6.6M20.900 11.900l-.6-.6"/></svg></button><button type="button" data-ptr="paper" aria-pressed="false" aria-label="Paper: write notes by hand" title="Paper (P)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 4H6a1.500 1.500 0 0 0-1.500 1.500v13A1.500 1.500 0 0 0 6 20h11a1.500 1.500 0 0 0 1.500-1.500V13"/><path d="M10.500 14l.6-2.800L18.300 4a1.550 1.550 0 0 1 2.200 2.200l-7.200 7.200z"/></svg></button>`;
  cv.className = 'laserc'; cv.hidden = true; cv.setAttribute('aria-hidden', 'true'); document.body.append(cv, box);
  let on = false, held = false, pts = [], head = null, raf = 0, dpr = 1;
  const size = () => { dpr = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; };
  /* one ribbon that narrows to nothing at the old end */
  const ribbon = (p, now, w, col) => {
    const L = [], R = [];
    for (let i = 0; i < p.length; i++) { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, h = w / 2 * Math.max(0, 1 - (now - p[i].t) / LIFE); L.push([p[i].x - dy / d * h, p[i].y + dx / d * h]); R.push([p[i].x + dy / d * h, p[i].y - dx / d * h]); }
    cx.beginPath(); [...L, ...R.reverse()].forEach((q, i) => i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])); cx.closePath(); cx.fillStyle = col; cx.fill();
  };
  const frame = () => {
    raf = 0; const now = performance.now(); while (pts.length && now - pts[0].t > LIFE) pts.shift();
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, innerWidth, innerHeight); if (!on) return;
    if (pts.length > 1) [[17, 'rgba(255,30,45,.16)'], [10, 'rgba(255,30,45,.34)'], [5.5, 'rgba(255,45,60,.95)'], [2, 'rgba(255,215,215,.95)']].forEach(k => ribbon(pts, now, k[0], k[1]));
    if (head) { const g = cx.createRadialGradient(head.x, head.y, 0, head.x, head.y, 17); g.addColorStop(0, '#fff'); g.addColorStop(.17, '#ffd9d9'); g.addColorStop(.3, 'rgba(255,40,55,1)'); g.addColorStop(.48, 'rgba(255,30,45,.4)'); g.addColorStop(1, 'rgba(255,30,45,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(head.x, head.y, 17, 0, 7); cx.fill(); }
    if (pts.length) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const hold = v => { held = v; root.classList.toggle('beam', v); if (!v) { head = null; kick(); } };
  const set = (v, e) => {
    on = v; hold(false); root.classList.toggle('laser', on); cv.hidden = !on; pts = []; head = null; if (on) { size(); const s = getSelection(); if (s) s.removeAllRanges(); }
    box.querySelectorAll('button:not([data-ptr=paper])').forEach(b => { const a = (b.dataset.ptr === 'laser') === on; b.classList.toggle('on', a); b.setAttribute('aria-pressed', a); }); kick();
  };
  /* the slide-over paper for drawn notes: paper.js, loaded when first used and kept open from page to page */
  const js = (t, a) => new Promise((ok, no) => { const e = Object.assign(document.createElement(t), a, {onload: ok, onerror: () => { e.remove(); no(new Error(a.src || a.href)); }}); document.head.append(e); });
  let pl = null; const paper = quiet => (pl || (pl = (async () => { await js('link', {rel: 'stylesheet', href: 'paper.css'}); await js('script', {src: 'lib/freehand.js'}); await js('script', {src: 'paper.js'}); })().catch(e => { pl = null; throw e; }))).then(() => quiet ? PAPER.open(true) : PAPER.toggle()).catch(e => console.error(e));
  window.NSPaper = paper; try { if (sessionStorage.getItem('ns:paper')) setTimeout(() => paper(true), 400); } catch (e) {}
  const mine = e => e.target instanceof Node && box.contains(e.target);
  box.onclick = e => { const b = e.target.closest('[data-ptr]'); if (!b) return; b.blur(); if (b.dataset.ptr === 'paper') return paper(); set(b.dataset.ptr === 'laser'); };
  addEventListener('pointermove', e => {
    if (!held) return; if (!(e.buttons & 1)) return hold(false); /* let go outside the window */
    const ev = e.getCoalescedEvents ? e.getCoalescedEvents() : [], now = performance.now(), n = ev.length || 1; (ev.length ? ev : [e]).forEach((q, i) => { const l = pts[pts.length - 1]; if (!l || Math.hypot(q.clientX - l.x, q.clientY - l.y) > 1.5) pts.push({x: q.clientX, y: q.clientY, t: now - (n - 1 - i)}); });
    head = {x: e.clientX, y: e.clientY}; kick();
  }, {capture: true, passive: true});
  addEventListener('pointerdown', e => { if (!on || mine(e) || e.button !== 0 || e.pointerType === 'touch') return; hold(true); pts = [{x: e.clientX, y: e.clientY, t: performance.now()}]; head = {x: e.clientX, y: e.clientY}; kick(); }, true);
  ['pointerup', 'pointercancel', 'blur'].forEach(t => addEventListener(t, () => { if (held) hold(false); }, true));
  addEventListener('touchmove', e => { if (held && e.cancelable) e.preventDefault(); }, {capture: true, passive: false}); /* a pen points instead of scrolling */
  ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click', 'dblclick', 'auxclick', 'contextmenu', 'dragstart', 'selectstart'].forEach(t => addEventListener(t, e => { if (on && !mine(e) && (e.isTrusted || t !== 'click')) { e.preventDefault(); e.stopImmediatePropagation(); } }, true));
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || (e.target.matches && e.target.matches('input:not([type=range]):not([type=checkbox]), textarea, select, [contenteditable]'))) return;
    if (e.key === 'p' || e.key === 'P') { paper(); return; } if (e.key === 'l' || e.key === 'L') set(!on); else if (e.key === 'Escape' && on) { e.stopImmediatePropagation(); set(false); }
  }, true);
  addEventListener('resize', () => { if (on) { size(); kick(); } }); set(false);
})();

/* --hh is the real height of the header (one row or two), so pictures and panels that stay in view sit below it */
(() => {
  const t = document.querySelector('.top'); if (!t) return; const set = () => { const h = Math.round(t.getBoundingClientRect().height); if (h) document.documentElement.style.setProperty('--hh', h + 'px'); };
  set(); if (window.ResizeObserver) new ResizeObserver(set).observe(t); else addEventListener('resize', set);
})();
