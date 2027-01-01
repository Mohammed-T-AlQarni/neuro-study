/* Tutorial: infections, on the scan and in the spinal fluid. After the MRI basics. Format: see tut.js. Sources: docs/TUT_SOURCES.md */
TUT.add('infect', {n: 'Infections', d: 'Read the spinal fluid, then the scan: abscess, herpes, tuberculosis, rings.', ch: [
{h: 'The spinal fluid', s: [
  {v: 'f:in-lp', t: 'A **lumbar puncture** takes fluid from the lower back.', p: 'The needle goes in below the end of the cord, at L3/4 or L4/5. Fever with a stiff neck or confusion: do not delay antibiotics for it.'},
  {v: 'f:in-csf-normal', t: 'First **look**. Normal fluid is clear like water.', p: 'Clear does not mean normal. It can still hold hundreds of cells.'},
  {v: 'f:in-csf-pus', t: 'Cloudy or thick: **bacteria**.', p: 'Here it is pus from pneumococci. Treatment should have started already.', m: [['o', 43, 44, 7, 'Pus']]},
  {v: 'f:in-csf-xantho', t: 'Yellow: **old blood**.', p: 'It means that there was a bleed some hours to days ago, such as a subarachnoid haemorrhage. Fresh blood from the needle does not turn the fluid yellow.', m: [['b', 4, 24, 24, 62, 'Yellow'], ['b', 53, 24, 16, 62, 'Normal']]},
  {t: 'Then three numbers: **cells, protein, glucose**.', p: 'Normal: under 5 white cells, protein under about 0.4 g/L, and glucose about two thirds of the **blood** glucose. So take blood at the same time.', v: 'f:in-csf-normal'},
  {ask: '2,000 white cells, mostly neutrophils, and a very **low** glucose. This is', o: ['Bacterial meningitis', 'Viral meningitis', 'Normal', 'Multiple sclerosis'], a: 'Bacterial meningitis', w: 'Neutrophils and low glucose: bacteria. Lymphocytes with normal glucose: virus.'},
  {ask: '200 white cells, mostly **lymphocytes**, high protein and **low** glucose, ill for three weeks. Think of', v: 'f:in-tb-basal', o: ['Tuberculous meningitis', 'Viral meningitis', 'A migraine', 'A needle error'], a: 'Tuberculous meningitis', w: 'Lymphocytes look like a virus, but the low glucose and the long story do not fit. The scan shows thick white lining at the base of the brain.', m: [['o', 50, 42, 13, 'Base of the brain']]},
]},
{h: 'Encephalitis', s: [
  {v: 'f:in-hsv', t: 'Bright **temporal lobe** and fever: herpes, until proven otherwise.', p: 'FLAIR. The patient is confused, speaks strangely or has seizures. Give **aciclovir** at once, before any result.', m: [['o', 18, 50, 6, 'Inner temporal lobe'], ['o', 67, 50, 5, 'Insula']]},
  {v: 'f:in-hsv-dwi', t: 'It is often on both sides, but **not equal**.', p: 'DWI of another patient. Temporal lobes, insula and the cingulate. The basal ganglia are usually spared.'},
  {ask: 'Tap the diseased temporal lobe.', v: 'f:in-hsv', hit: [['o', 17, 50, 8]], m: [['o', 18, 50, 7, 'Right temporal lobe']], w: 'It is on the patient\'s right.', hint: 'Look at the left picture. Compare its two sides.'},
]},
{h: 'Rings', s: [
  {v: 'f:in-abscess', t: '**Abscess**: a thin smooth ring, full of pus.', p: 'a: swelling on T2. b: bright on DWI. c and d: the ring after contrast. The patient may have no fever.', m: [['o', 70, 27, 7, 'Bright on DWI'], ['o', 17, 77, 7, 'Smooth ring']]},
  {v: 'f:in-otogenic', t: 'Ask where it came from: **ear, sinus, tooth, heart**.', p: 'This one lies in the temporal lobe, just above an infected ear.', m: [['o', 8, 55, 5, 'Bright on DWI'], ['o', 77, 55, 6, 'Swelling']]},
  {v: 'f:in-toxo-target', t: 'HIV and rings in the basal ganglia: **toxoplasmosis**.', p: 'You see a ring inside a ring, like a target. Treat and scan again after two weeks.', m: [['o', 29.5, 43, 5, 'Target'], ['o', 78, 42, 4.5, 'Ring']]},
  {v: 'f:in-tbma', t: 'Small rings in groups: **tuberculomas**.', p: 'Typical where tuberculosis is common. Look for the lung disease too.', m: [['o', 40, 77, 6, 'Group of rings'], ['o', 36, 90, 5, '']]},
  {v: 'f:in-ring-ncc', t: 'One small ring and a first seizure: think of a **tapeworm**.', p: 'This is neurocysticercosis. Ask where the patient lived and travelled.', m: [['o', 91, 63, 3, 'Small ring']]},
  {ask: 'Which finding speaks most for an **abscess** and against a tumour?', v: 'f:in-abscess', o: ['The centre is bright on DWI', 'The ring takes up contrast', 'There is swelling around it', 'It is in the brain'], a: 'The centre is bright on DWI', w: 'Ring and swelling happen in both. Pus is what stops the water.'},
]},
{h: 'Pus on the surface', s: [
  {v: 'f:in-empyema', t: 'A bright strip along the brain: **empyema**.', p: 'Pus between the dura and the brain. It is an emergency: the neurosurgeon must drain it.', m: [['>', 97, 45, 'Strip of pus', 200]]},
  {v: 'f:in-abscess', t: 'Your order in a patient with fever.', p: '1. Sick and stiff neck: blood cultures, then **antibiotics now**.\n2. Confused or seizure: add **aciclovir**.\n3. Focal sign or falling consciousness: scan before the puncture.\n4. Spinal fluid: look, cells, protein, glucose.\n5. Ring: DWI.'},
]}]});
