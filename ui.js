/* Shared shell: one header with a module menu and the section tabs, on every page. */
(() => {
  const MODS = [
    ['anat.html', 'Anatomy and physiology', '3D nervous system, brainstem slices, spinal cord, tracts'],
    ['stroke.html', 'Stroke localizer', 'From signs to the artery, with real scans'],
    ['periph.html', 'Peripheral localization', 'Root, plexus, nerve, junction or muscle'],
    ['ms.html', 'Multiple sclerosis', 'Real MRI, McDonald 2024, mimics'],
    ['epi.html', 'Epilepsy and EEG', 'Semiology, real EEG, microstates'],
    ['study.html', 'My study', 'Review deck, progress, offline'],
    ['club.html', 'Neurology Club', 'Case of the week and group quiz'],
  ];
  const ANAT = [['anat.html#body', '3D map'], ['brain.html#atlas', 'Brain MRI'], ['anat.html#stem', 'Brainstem'], ['anat.html#cord', 'Spinal cord'], ['anat.html#paths', 'Pathways'], ['anat.html#phys', 'Physiology'], ['brain.html#learn', 'Notes'], ['brain.html#plates', 'Plates'], ['anat.html#tools', 'Tools']];
  const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const isAnat = file === 'anat.html' || file === 'brain.html';
  const cur = MODS.find(m => m[0] === (isAnat ? 'anat.html' : file));
  const top = document.querySelector('.top'); if (!top) return;
  const extra = top.querySelector('.depth');
  top.innerHTML = `<a class="homelink" href="index.html" aria-label="Neuro study home"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v9M12 14c0 3-1 4-1 7M12 14c0 3 1 4 1 7M9.5 4A3.5 3.5 0 0 0 6 7.5 3.5 3.5 0 0 0 5 14a3 3 0 0 0 4 1.6A3 3 0 0 0 12 14M14.500 4A3.500 3.500 0 0 1 18 7.500 3.500 3.500 0 0 1 19 14a3 3 0 0 1-4 1.600A3 3 0 0 1 12 14M9.500 4A2.500 2.500 0 0 1 12 6a2.500 2.500 0 0 1 2.500-2"/></svg><span>Neuro study</span></a>
  ${cur ? `<details class="modmenu"><summary>${cur[1]}</summary><div class="modlist">${MODS.map(m => `<a href="${m[0]}"${m === cur ? ' aria-current="page"' : ''}>${m[1]}<small>${m[2]}</small></a>`).join('')}</div></details>` : ''}`;
  if (extra) top.appendChild(extra);
  let nav = document.querySelector('.nav');
  if (isAnat) {
    if (!nav) { nav = document.createElement('nav'); nav.className = 'nav'; }
    nav.setAttribute('aria-label', 'Sections');
    nav.innerHTML = ANAT.map(([h, t]) => { const [f, k] = h.split('#'); return `<a href="${f === file ? '#' + k : h}" data-f="${f}" data-r="${k}">${t}</a>`; }).join('');
  }
  if (!cur && !nav) { nav = document.createElement('nav'); nav.className = 'nav'; nav.setAttribute('aria-label', 'Modules'); nav.innerHTML = [['anat.html', 'Anatomy'], ['stroke.html', 'Stroke'], ['periph.html', 'Peripheral'], ['ms.html', 'MS'], ['epi.html', 'Epilepsy'], ['study.html', 'My study'], ['club.html', 'Club']].map(m => `<a href="${m[0]}">${m[1]}</a>`).join(''); }
  if (nav) {
    top.appendChild(nav);
    const mark = () => { const a = nav.querySelector('a.on'); if (a) nav.scrollTo({left: a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2}); };
    new MutationObserver(mark).observe(nav, {subtree: true, attributes: true, attributeFilter: ['class']});
    addEventListener('load', mark);
  }
  const m = top.querySelector('.modmenu');
  if (m) { document.addEventListener('click', e => { if (m.open && !m.contains(e.target)) m.open = false; }); document.addEventListener('keydown', e => { if (e.key === 'Escape') m.open = false; }); }
})();
