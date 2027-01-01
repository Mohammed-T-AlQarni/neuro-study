/* Tutorial: brain tumours on MRI. After the MRI basics. Format: see tut.js. Sources: docs/TUT_SOURCES.md */
TUT.add('tumour', {n: 'Tumours on MRI', d: 'Inside or outside the brain, swelling, contrast, and the looks you must know.', ch: [
{h: 'The mass and its swelling', s: [
  {v: 'L:tumour/mri/ring/flair/15', t: 'Something takes up space: a **mass**.', p: 'This is a real glioma in the right frontal lobe, on FLAIR. Do not think of the name yet. Describe it.'},
  {t: 'The wide bright area around it is **oedema**.', p: 'It is swelling. It runs through the white matter like fingers and mostly leaves the cortex alone.', m: [['oedema', 'Oedema']]},
  {v: 'L:tumour/mri/ring/t1c/15', t: 'Now with contrast: a bright **ring**.', p: 'The wall is thick and uneven. The centre is dark, because the tissue there is dead. This look suggests a high-grade glioma.', m: [['enh', 'Ring']]},
  {v: ['L:tumour/mri/ring/flair/16', 'L:tumour/mri/ring/t1c/16'], names: ['FLAIR', 'T1 with contrast'], t: 'Tumour and swelling are two different things.', p: 'FLAIR shows both together. Contrast shows the active part.', mm: [[['oedema', 'Swelling']], [['enh', 'Tumour']]]},
  {ask: 'Tap the part that takes up **contrast**.', v: 'L:tumour/mri/left/t1c/15', hit: ['enh', 'core'], m: [['enh', 'Takes up contrast']], w: 'Several rings that join, in the left hemisphere, close to the language area.', hint: 'Look for bright walls on one side.'},
]},
{h: 'No contrast does not mean harmless', s: [
  {v: ['L:tumour/mri/nonenh/t2/13', 'L:tumour/mri/nonenh/t1c/13'], names: ['T2', 'T1 with contrast'], t: 'This mass takes up **no** contrast.', p: 'It is large and bright on T2, and simply dark after contrast. This is typical of a lower-grade glioma.', mm: [[['core', 'Mass']], [['core', 'No bright part']]]},
  {ask: 'No contrast uptake. What decides the grade?', o: ['Tissue and gene tests', 'The size on T2', 'The age alone', 'A second MRI the next day'], a: 'Tissue and gene tests', w: 'Some fast tumours do not take up contrast at first. The scan gives a hint. The tissue gives the answer.'},
  {v: 'f:tu-butterfly', t: 'If it crosses the midline: the **butterfly**.', p: 'It grows through the corpus callosum into both halves. Think of glioblastoma or lymphoma.', m: [['o', 40, 39, 8, ''], ['o', 61, 37, 8, 'Both sides']]},
]},
{h: 'Inside or outside the brain?', s: [
  {v: 'f:tu-cleft', t: 'This mass lies **outside** the brain.', p: 'It pushes the brain away. Look for a thin line of fluid between the mass and the brain.', m: [['o', 38, 30, 18, 'Outside the brain']]},
  {v: 'f:tu-mening', t: 'The usual one is a **meningioma**.', p: 'It sits on the dura, lights up evenly, and grows slowly. Most are benign.', m: [['o', 21.5, 60, 4, 'Even contrast'], ['o', 67, 65, 5.5, 'On the dura']]},
  {v: 'f:tu-tail', t: 'The **dural tail** helps.', p: 'A thin bright line runs along the dura from the edge of the mass.', m: [['>', 81, 35, 'Dural tail', 330]]},
  {ask: 'Which one is **outside** the brain? Tap it.', v: ['L:tumour/mri/ring/t1c/16', 'f:tu-mening'], pick: 1, w: 'It sits on the dura with a broad base. The other one grows inside the brain.', hint: 'Look for a mass that sits on the surface.'},
]},
{h: 'The place gives the name', s: [
  {v: 'f:tu-vs', t: 'Beside the brainstem, into the ear canal: **vestibular schwannoma**.', p: 'The patient slowly loses hearing on one side. Ask for an MRI in every one-sided hearing loss without a clear cause.', m: [['>', 37, 41, 'Ear canal', 90], ['o', 37, 55, 12, 'Schwannoma']]},
  {v: 'f:tu-pit', t: 'In the middle, above the sella: **pituitary tumour**.', p: 'It lifts the optic chiasm. The patient loses the outer half of the view on both sides.', m: [['o', 20.5, 60, 4, 'Tumour'], ['>', 75, 44, 'Chiasm, lifted', 60]]},
  {v: 'f:tu-medullo', t: 'In a **child**, look at the back of the brain.', p: 'This mass fills the fourth ventricle. The fluid cannot leave, so the pressure rises: headache in the morning, vomiting, unsteady walking.', m: [['o', 71, 75, 10, 'Mass in the fourth ventricle']]},
  {v: 'f:tu-mets', t: 'One or **several** rings with much swelling: metastases.', p: 'The most common brain tumours in adults come from elsewhere: lung, breast, skin, kidney. Always look for a second one.', m: [['o', 55.5, 39, 5, 'Ring']]},
]},
{h: 'The same ring, another disease', s: [
  {v: 'f:in-abscess', t: 'An **abscess** also makes a ring.', p: 'Its wall is thin and smooth. The pus in the middle is bright on DWI (b). The centre of a tumour is usually dark there.', m: [['o', 70, 27, 7, 'Pus: bright on DWI'], ['o', 17, 77, 7, 'Thin, smooth ring']]},
  {ask: 'A ring after contrast, and the **centre is bright on DWI** and dark on ADC. Think first of', v: 'f:in-abscess', o: ['An abscess', 'A meningioma', 'A normal vessel', 'An old stroke'], a: 'An abscess', w: 'Pus is thick and stops the water. An abscess needs surgery and antibiotics, so do not miss it.'},
  {v: 'L:tumour/mri/ring/t1c/15', t: 'Describe every mass in the same order.', p: '1. Inside or outside the brain?\n2. Where exactly?\n3. Contrast: none, even, or ring?\n4. Swelling and shift?\n5. One or several?\n6. DWI in the centre?\nThen the age, and only then the name.'},
]}]});
