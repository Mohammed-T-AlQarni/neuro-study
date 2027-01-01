/* Tutorial: MS on MRI. After the MRI basics. Format: see tut.js. Sources: docs/TUT_SOURCES.md */
TUT.add('ms', {n: 'MS on MRI', d: 'The five places, the shapes, old and new, and what is not MS.', ch: [
{h: 'The white spot', s: [
  {v: 'ms2/flair/23', t: 'This is a brain with **multiple sclerosis**.', p: 'A woman of 40. We use **FLAIR**, because it shows the spots best. Each white spot is a place where myelin was lost.'},
  {t: 'One white spot is called a **lesion** or a **plaque**.', p: 'The experts outlined these.', m: [['pv', 'Lesions'], ['jc', ''], ['dw', '']]},
  {t: 'White spots alone do not mean MS.', p: 'Migraine, high blood pressure and age make white spots too. So the question is always: **where are they?**'},
]},
{h: 'The five places', s: [
  {v: 'ms2/flair/19', t: 'Place 1: **periventricular**.', p: 'It means beside the ventricle. The lesion **touches** the ventricle, with no normal tissue between them.', m: [['pv', 'Periventricular']]},
  {ask: 'Tap a **periventricular** lesion.', v: 'ms3/flair/18', hit: ['pv'], m: [['pv', 'Periventricular']], w: 'It touches the dark ventricle.', hint: 'Find the dark ventricles. Then look for white at their edge.'},
  {v: 'ms2/flair/27', t: 'Place 2: **cortical or juxtacortical**.', p: 'The lesion touches the cortex, the grey rim of the brain. Juxta means next to.', m: [['jc', 'Juxtacortical']]},
  {ask: 'Tap a lesion that touches the **cortex**.', v: 'ms2/flair/30', hit: ['jc'], m: [['jc', 'Juxtacortical']], w: 'It lies directly at the grey rim.', hint: 'Look for a white spot close to a fold of the brain surface.'},
  {v: 'ms2/flair/4', t: 'Place 3: **infratentorial**.', p: 'This means the brainstem and the cerebellum. Here is a large one in the brainstem.', m: [['it', 'Infratentorial']]},
  {v: 'ms2/flair/7', t: 'Another one, at the surface of the pons.', p: 'MS likes the edge of the pons and the floor of the fourth ventricle. T2 is often better than FLAIR here, so check both.', m: [['it', 'Infratentorial']]},
  {v: 'f:sc-ms-cord', t: 'Place 4: the **spinal cord**.', p: 'The MS lesion is **short**, less than two vertebrae, and lies at the **edge** of the cord.', m: [['o', 53, 16, 9, 'Short lesion'], ['o', 50, 78.5, 9, 'In one half of the cord']]},
  {v: 'f:ms-on', t: 'Place 5: the **optic nerve**.', p: 'The right nerve is swollen and bright. It was added as the fifth place in 2024.', m: [['o', 37.5, 73, 4, 'Right optic nerve']]},
  {v: 'ms2/flair/23', t: 'This spot touches nothing. It does **not** count.', p: 'It lies in the deep white matter. Many people have a few spots here without MS.', m: [['dw', 'Deep white matter: does not count']]},
]},
{h: 'The rule', s: [
  {v: ['ms2/flair/19', 'ms2/flair/27', 'ms2/flair/4'], names: ['Periventricular', 'Juxtacortical', 'Infratentorial'], t: 'Lesions in at least **2 of the 5 places**.', p: 'Doctors call it **dissemination in space**. You need two places, not two spots. This patient has three places on these pictures.', mm: [['pv'], ['jc'], ['it']]},
  {ask: 'A patient has ten lesions, all beside the ventricles. How many **places** is that?', v: 'ms3/flair/18', o: ['One', 'Two', 'Five', 'Ten'], a: 'One', w: 'Count places, not spots. He needs one more place.'},
  {ask: 'This slice shows two of the five places. Which two?', v: 'ms3/flair/20', o: ['Periventricular and juxtacortical', 'Infratentorial and cord', 'Optic nerve and cord', 'Infratentorial and optic nerve'], a: 'Periventricular and juxtacortical', w: 'Some lesions touch the ventricles. Others touch the cortex.', m: [['pv', 'Periventricular'], ['jc', 'Juxtacortical']]},
  {v: 'ms2/flair/19', t: 'The MRI never makes the diagnosis alone.', p: 'You also need a **typical story**, such as optic neuritis, and **no better explanation**. Time, spinal fluid and special signs on the scan can add proof.'},
]},
{h: 'The typical shape', s: [
  {v: 'f:ms-dawson', t: '**Dawson fingers**: ovals that point away from the ventricle.', p: 'They follow the small veins. This is a very typical sign.', m: [['>', 66, 36, 'Dawson finger', 340], ['>', 32, 43.5, 'Dawson finger', 200]]},
  {v: 'f:ms-cvs', t: 'The **central vein sign**.', p: 'A dark line runs through the middle of the lesion. It is a vein. It helps to separate MS from migraine and small vessel disease.', m: [['o', 25, 67.5, 3.5, 'Vein in the lesion']]},
]},
{h: 'Old or new?', s: [
  {v: ['ms3/flair/26', 'ms3/t1/26'], t: 'Look at the same lesions on **T1**.', p: 'Some are dark holes. They are called **black holes**: old damage with lost nerve fibres.', mm: [[['pv', 'FLAIR: bright']], [['pv', 'T1: dark']]]},
  {v: 'ms3/t1c/18', t: 'A **new** lesion takes up contrast.', p: 'It stays bright for about 2 to 8 weeks. Here no lesion does. The bright parts in the middle are normal veins and choroid plexus.', m: [['>', 51, 57, 'Normal', 90]]},
  {v: ['pair/old/31', 'pair/new/31'], t: 'Or compare with the **old scan**.', p: 'The same slice of the same patient, before and after. A new spot means that the disease is active, even if the patient felt nothing.', mm: [[], [['grow', 'New or bigger']]]},
  {ask: 'This is the new scan of another level. Tap a lesion that the experts called **new or bigger**.', v: 'pair/new/30', hit: ['grow'], m: [['grow', 'New or bigger']], w: 'Both lie on the left side. The bright spot on the right was there before.', hint: 'Think of the picture before this one. The new ones were on the patient\'s left.'},
]},
{h: 'White spots that are not MS', s: [
  {v: 'f:mv-wmh', t: '**Small vessel disease**: age and blood pressure.', p: 'A smooth band along the ventricles and spots in the deep white matter. Both sides look alike. The patient is usually older.', m: [['o', 36, 42, 5, ''], ['o', 62, 46, 5, 'Even bands on both sides']]},
  {v: 'f:sc-nmosd', t: 'A **long** cord lesion is not typical MS.', p: 'If it runs over three vertebrae or more, think of NMOSD and MOGAD, and test the antibodies.', m: [['b', 63, 31, 8, 15, 'Lesion']]},
  {ask: 'A woman of 60 with high blood pressure has small round spots. None touches the ventricle, the cortex or the brainstem. Most likely?', v: 'f:mv-wmh', o: ['Small vessel disease', 'Multiple sclerosis', 'Brain tumour', 'Normal MRI after an attack of MS'], a: 'Small vessel disease', w: 'Wrong places, and there is a better explanation.'},
  {v: 'ms2/flair/19', t: 'Your order for every MS scan.', p: '1. FLAIR: where?\n2. Count the **places**.\n3. Ovals away from the ventricle?\n4. Contrast or old scan: new?\n5. Cord and optic nerve.\n6. Does the **story** fit?'},
]}]});
