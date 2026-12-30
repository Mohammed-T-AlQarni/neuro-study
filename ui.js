/* Shared shell: one header with a module menu and the section tabs, on every page. */
(() => {
  const MODS = [
    ['anat.html', 'Anatomy and physiology', 'Course, 3D map, slices, cord, pathways'],
    ['stroke.html', 'Stroke', 'Course, localizer, cases, real scans'],
    ['periph.html', 'Peripheral nerve', 'Course, level finder, cases, nerve studies'],
    ['ms.html', 'Multiple sclerosis', 'Course, real MRI, McDonald 2024, mimics'],
    ['epi.html', 'Epilepsy and EEG', 'Course, semiology, real EEG, microstates'],
    ['study.html', 'My study', 'Review deck, progress, install the app'],
    ['club.html', 'Neurology Club', 'Case of the week and group quiz'],
  ];
  const ANAT = [['anat.html#body', '3D map'], ['brain.html#atlas', 'Brain MRI'], ['anat.html#stem', 'Brainstem'], ['anat.html#cord', 'Spinal cord'], ['anat.html#paths', 'Pathways'], ['anat.html#phys', 'Physiology'], ['brain.html#learn', 'Notes'], ['brain.html#plates', 'Plates'], ['anat.html#tools', 'Tools']];
  const TABS = {
    'stroke.html': [['home', 'Overview'], ['map', 'Brain map'], ['brainstem', 'Brainstem'], ['syndromes', 'Syndromes'], ['cases', 'Cases'], ['scans', 'Real scans'], ['exam', 'Exam lab'], ['drills', 'Drills']],
    'periph.html': [['where', 'Where?'], ['atlas', 'Roots & nerves'], ['cases', 'Cases'], ['ncs', 'NCS & EMG'], ['drills', 'Drills']],
    'ms.html': [['mri', 'MRI'], ['compare', 'Old vs new'], ['cord', 'Cord & eye'], ['criteria', 'McDonald'], ['mimics', 'Mimics'], ['learn', 'Summary']],
    'epi.html': [['semio', 'Semiology'], ['eeg', 'Real EEG'], ['syn', 'Syndromes'], ['micro', 'Microstates']]};
  const CK = {'anat.html': 'anat', 'stroke.html': 'stroke', 'ms.html': 'ms', 'epi.html': 'epi', 'periph.html': 'periph'};
  const file0 = (location.pathname.split('/').pop() || 'index.html').toLowerCase(), isCourse = file0 === 'course.html' || file0 === 'course';
  const cm = isCourse ? (Object.keys(CK).find(f => CK[f] === location.hash.slice(1).split('/')[0]) || 'anat.html') : null;
  if (isCourse) addEventListener('hashchange', () => { const n = location.hash.slice(1).split('/')[0]; if (n && n !== CK[cm] && Object.values(CK).includes(n)) location.reload(); });
  const file = cm || file0;
  const isAnat = file === 'anat.html' || file === 'brain.html';
  const cur = MODS.find(m => m[0] === (isAnat ? 'anat.html' : file));
  const top = document.querySelector('.top'); if (!top) return;
  const extra = top.querySelector('.depth');
  top.innerHTML = `<a class="homelink" href="index.html" aria-label="Neuro study home"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v9M12 14c0 3-1 4-1 7M12 14c0 3 1 4 1 7M9.5 4A3.5 3.5 0 0 0 6 7.5 3.5 3.5 0 0 0 5 14a3 3 0 0 0 4 1.6A3 3 0 0 0 12 14M14.500 4A3.500 3.500 0 0 1 18 7.500 3.500 3.500 0 0 1 19 14a3 3 0 0 1-4 1.600A3 3 0 0 1 12 14M9.500 4A2.500 2.500 0 0 1 12 6a2.500 2.500 0 0 1 2.500-2"/></svg><span>Neuro study</span></a>
  ${cur ? `<details class="modmenu"><summary>${cur[1]}</summary><div class="modlist">${MODS.map(m => `<a href="${m[0]}"${m === cur ? ' aria-current="page"' : ''}>${m[1]}<small>${m[2]}</small></a>`).join('')}</div></details>` : ''}`;
  if (extra) top.appendChild(extra);
  let nav = document.querySelector('.nav');
  const list = isAnat ? ANAT : TABS[file] ? TABS[file].map(([k, t]) => [`${file}#${k}`, t]) : null;
  if (list) {
    if (!nav) { nav = document.createElement('nav'); nav.className = 'nav'; }
    nav.setAttribute('aria-label', 'Sections');
    nav.innerHTML = `<a class="crs${isCourse ? ' on' : ''}" href="course.html#${CK[isAnat ? 'anat.html' : file]}" data-f="course.html" data-r="course">Course</a>` + list.map(([h, t]) => { const [f, k] = h.split('#'); return `<a href="${f === file0 ? '#' + k : h}" data-f="${f}" data-r="${k}">${t}</a>`; }).join('');
  }
  if (!cur && !nav) { nav = document.createElement('nav'); nav.className = 'nav'; nav.setAttribute('aria-label', 'Modules'); nav.innerHTML = [['anat.html', 'Anatomy'], ['stroke.html', 'Stroke'], ['periph.html', 'Peripheral'], ['ms.html', 'MS'], ['epi.html', 'Epilepsy'], ['study.html', 'My study'], ['club.html', 'Club']].map(m => `<a href="${m[0]}">${m[1]}</a>`).join(''); }
  if (nav) {
    top.appendChild(nav);
    const mark = () => { const a = nav.querySelector('a.on'); if (a) nav.scrollTo({left: a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2}); };
    new MutationObserver(mark).observe(nav, {subtree: true, attributes: true, attributeFilter: ['class']});
    addEventListener('load', mark);
  }
  /* a lesson sent the reader here with a task: keep it in view and offer the way back */
  if (isCourse) { const cl = () => { try { sessionStorage.removeItem('ns:lesson'); } catch (e) {} }; cl(); addEventListener('pageshow', cl); }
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
  const sg = (k, d) => { try { return JSON.parse(sessionStorage.getItem(k)) ?? d; } catch (e) { return d; } }, sp = (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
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
      const menu = document.querySelector('.modmenu[open]'); if (menu) { menu.open = false; return; }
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
