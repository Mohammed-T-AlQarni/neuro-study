/* Shared shell: one header with a module menu and the section tabs, on every page. */
(() => {
  const MODS = [
    ['anat.html', 'Anatomy and physiology', 'Course, 3D map, slices, cord, pathways'],
    ['stroke.html', 'Stroke', 'Course, localizer, cases, real scans'],
    ['periph.html', 'Peripheral nerve', 'Course, level finder, cases, nerve studies'],
    ['ms.html', 'Multiple sclerosis', 'Course, real MRI, McDonald 2024, mimics'],
    ['epi.html', 'Epilepsy and EEG', 'Course, semiology, real EEG, microstates'],
    ['study.html', 'My study', 'Review deck, progress, offline'],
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
  if (!isCourse) { let L = null; try { L = JSON.parse(sessionStorage.getItem('ns:lesson') || 'null'); } catch (e) {}
    if (L && (L.f === file0 || (isAnat && (L.f === 'anat.html' || L.f === 'brain.html')))) { const b = document.createElement('aside'); b.className = 'taskbar'; b.setAttribute('aria-label', 'Task from your lesson');
      b.innerHTML = '<p><b></b><span></span></p><a class="btn"></a><button class="x2" aria-label="Hide task">×</button>'; b.querySelector('b').textContent = L.t; b.querySelector('span').textContent = L.d; const a = b.querySelector('a'); a.href = L.h; a.textContent = 'Back to the lesson';
      const end = () => { try { sessionStorage.removeItem('ns:lesson'); } catch (e) {} }; a.onclick = end; b.querySelector('button').onclick = () => { end(); b.remove(); document.body.classList.remove('hastask'); }; document.body.appendChild(b); document.body.classList.add('hastask'); } }
  const m = top.querySelector('.modmenu');
  if (m) { document.addEventListener('click', e => { if (m.open && !m.contains(e.target)) m.open = false; }); document.addEventListener('keydown', e => { if (e.key === 'Escape') m.open = false; }); }
})();
