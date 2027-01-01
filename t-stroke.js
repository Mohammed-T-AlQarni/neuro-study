/* Tutorial: stroke on CT and MRI. After the basics. Format: see tut.js. Sources: docs/TUT_SOURCES.md */
TUT.add('stroke', {n: 'Stroke', d: 'Blood or no blood, early signs on CT, the blocked artery, DWI, and which artery.', ch: [
{h: 'First question: blood?', s: [
  {v: 'L:trauma/ct/ct47/brain/11', t: 'Sudden weakness. The first scan is a **CT without contrast**.', p: 'You ask only one thing first: **is there blood?** A CT cannot be replaced by examination here, because both types look the same at the bedside.'},
  {v: 'f:ich', t: 'Yes: this is a **brain haemorrhage**.', p: 'The bright area lies deep, in the basal ganglia. This is the usual place when high blood pressure is the cause.', m: [['o', 60, 41, 14, 'Fresh blood']]},
  {v: 'L:trauma/ct/ct47/brain/11', t: 'No blood, but the arm is weak: think of an **infarct**.', p: 'In the first hours the CT is often normal. A normal CT does **not** exclude a stroke. It tells you that clot-dissolving treatment may be possible.'},
  {ask: 'Weak right arm for 60 minutes. The CT is normal. What does it mean?', o: ['An ischaemic stroke is still likely', 'It is not a stroke', 'It is a haemorrhage', 'The CT must be wrong'], a: 'An ischaemic stroke is still likely', w: 'Early infarcts are hard to see on CT. Treat by the story and the examination.'},
]},
{h: 'Early signs on CT', s: [
  {v: 'f:aspects', t: 'The area of the **middle cerebral artery** is divided into 10 parts.', p: 'The score is called **ASPECTS**. It starts at 10. You take away one point for each part that looks dark and swollen.', m: [['b', 61, 2, 38, 45, 'Level of the basal ganglia'], ['b', 61, 54, 38, 45, 'Level above the ventricles']]},
  {t: 'What changes first: grey and white matter look **the same**.', p: 'The edge of the basal ganglia and of the insula fades. The grooves get narrow. Compare left and right.'},
  {ask: 'ASPECTS is 10. This means', o: ['No early damage can be seen', 'The whole area is lost', 'Ten strokes', 'Blood in ten places'], a: 'No early damage can be seen', w: 'High is good. Low means that much brain is already lost.'},
]},
{h: 'Find the blocked artery', s: [
  {v: 'mratop/mra/0', t: 'First the normal picture: arteries from above.', p: 'The middle cerebral artery runs out to each side.', m: [['>', 31, 31.5, 'Right middle cerebral', 120], ['>', 69, 31.5, 'Left middle cerebral', 60]]},
  {v: 'f:evt', t: 'Now a patient: the artery **stops**.', p: 'The white arrow shows the place in the CT angiogram. Below on the left is the X-ray film before treatment. On the right the artery is open again.', m: [['o', 84, 21, 5, 'Stops here'], ['o', 31, 70, 6, 'Blocked'], ['o', 82, 71, 9, 'Open again']]},
  {t: 'This treatment is called **thrombectomy**.', p: 'A catheter goes up from the groin or the wrist and pulls the clot out. Look for a blocked large artery in every serious stroke.'},
  {v: 'f:ctp', t: '**Perfusion**: what is lost, and what can be saved?', p: 'Purple is lost already. Green is at risk. Here green is much bigger than purple, so there is brain to save.', m: [['b', 3, 20, 46, 56, 'Lost'], ['b', 51, 20, 47, 56, 'At risk']]},
]},
{h: 'DWI finds the infarct', s: [
  {v: 'st_lmca/dwi/10', t: 'On MRI the fresh infarct is a **light bulb**.', p: 'A man of 40. This is a large infarct of the **left middle cerebral artery**.', m: [['inf', 'Infarct']]},
  {v: ['st_lmca/dwi/10', 'st_lmca/adc/10'], t: 'Check the ADC map: it must be **dark**.', p: 'Bright and dark together prove that it is fresh.', mm: [['inf'], ['inf']]},
  {ask: 'The large infarct is on the left side of the brain. What do you expect?', v: 'st_lmca/dwi/12', o: ['Right weakness and loss of language', 'Left weakness and neglect', 'Loss of balance only', 'Weakness of both legs'], a: 'Right weakness and loss of language', w: 'The left brain moves the right side. In most people it also holds language.', m: [['inf', 'Left middle cerebral artery']]},
]},
{h: 'Which artery?', s: [
  {v: 'st_rmca/dwi/12', t: 'Outer side of the brain: **middle cerebral artery**.', p: 'Here on the right. Expect weakness of the left face and arm, and neglect of the left side.', m: [['inf', 'Right middle cerebral artery']]},
  {v: 'st_pca/dwi/9', t: 'Back of the brain: **posterior cerebral artery**.', p: 'The visual cortex lies here. A left infarct takes the right half of the view.', m: [['inf', 'Left occipital lobe']]},
  {v: 'st_lac/dwi/12', t: 'Small and deep: a **lacune**.', p: 'One tiny artery is blocked. The infarct is smaller than 1.5 cm, but it can weaken the whole half of the body.', m: [['inf', 'Lacunar infarct']]},
  {v: 'st_pons/dwi/6', t: 'In the brainstem: the **basilar artery** and its branches.', p: 'Look for it when the patient sees double, speaks badly or has weakness on both sides.', m: [['inf', 'Pons']]},
  {v: 'st_cereb/dwi/4', t: 'In the **cerebellum**.', p: 'The patient is dizzy and cannot walk straight. A CT often misses it. Swelling here can press on the brainstem.', m: [['inf', 'Left cerebellum']]},
  {ask: 'Sudden loss of the right half of the view, no weakness. Which scan fits? Tap it.', v: ['st_lac/dwi/12', 'st_pca/dwi/9'], pick: 1, w: 'The infarct is in the left occipital lobe, where vision arrives.', hint: 'Where is vision? At the back of the brain.'},
  {ask: 'Tap the fresh infarct.', v: 'st_lac/dwi/12', hit: ['inf'], m: [['inf', 'Lacunar infarct']], w: 'It is easy to miss. Go through every slice.', hint: 'Search for one small bright point deep in the brain.'},
]},
{h: 'When the blood is outside the brain', s: [
  {v: 'L:trauma/ct/ct378/brain/8', t: 'White in the cisterns: **subarachnoid haemorrhage**.', p: 'The star should be dark. After a head injury this is common. Without an injury, think of a burst **aneurysm**: the worst headache of life, from one second to the next.', m: [['o', 48, 45, 17, 'Blood in the cisterns']]},
  {v: 'f:cvt', t: 'White in a vein: **venous thrombosis**.', p: 'The clot is bright at the back (a). After contrast the vein is empty in the middle (b): the empty delta sign. Think of it in a young woman with headache and seizures.', m: [['>', 22, 85, 'Clot', 200], ['>', 72.5, 86, 'Empty delta', 340]]},
  {v: 'L:trauma/ct/ct47/brain/11', t: 'Your order in every stroke.', p: '1. CT: blood?\n2. Early dark signs?\n3. Angiogram: a blocked large artery?\n4. Is there brain to save?\n5. MRI with DWI if it is not clear.\nAnd note the **time** the patient was last well.'},
]}]});
