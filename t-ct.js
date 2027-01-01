/* Tutorial: how to read a head CT, from zero. Format: see tut.js. Scans: CQ500, see l-trauma.js. Sources: docs/TUT_SOURCES.md */
TUT.add('ct', {n: 'Head CT from zero', d: 'The greys, the windows, every part by name, five things to check, and what is normally white.', ch: [
{h: 'What a CT shows', s: [
  {v: 'L:trauma/ct/ct47/brain/11', t: 'This is a **CT**: X-rays, turned into slices.', p: 'It takes about a minute. That is why it comes first in an emergency. This scan is normal.'},
  {v: ['L:trauma/ct/ct47/brain/11', 'hax/t1/15'], names: ['CT', 'MRI'], t: 'CT is fast and good for blood and bone.', p: 'MRI shows the brain itself better. Easy way to tell them apart: on CT the skull is a thick **white** ring.'},
  {ask: 'Which one is the **CT**? Tap it.', v: ['hax/t2/13', 'L:trauma/ct/ct99/brain/9'], pick: 1, w: 'The skull is white, so it is a CT.', hint: 'Look at the skull.'},
  {v: 'L:trauma/ct/ct47/brain/11', t: 'The left of the picture is the right of the patient.', p: 'The same as on MRI. Look for the letters R and L.', m: [['l', 48, 4, 49.5, 95, 'Midline']]},
]},
{h: 'The greys', s: [
  {v: 'L:trauma/ct/ct47/brain/5', t: 'White means dense. Black means light.', p: 'The order, from black to white: **air, fat, water, brain, fresh blood, bone**.'},
  {t: '**Air** is black.', p: 'Here it fills the sinuses of the nose. Air inside the skull is never normal without surgery or a break.', m: [['o', 47, 27, 9, 'Air']]},
  {t: '**Bone** is white.', p: 'The skull is a closed ring.', m: [['>', 14, 62, 'Bone', 180]]},
  {v: 'L:trauma/ct/ct47/brain/13', t: '**Brain fluid** is dark grey, nearly black.', p: 'These are the lateral ventricles. Water is zero on the scale. The scale is called Hounsfield units.', m: [['o', 42.5, 41, 6, ''], ['o', 55.5, 41, 6, 'Fluid in the ventricles']]},
  {v: 'L:trauma/ct/ct47/brain/20', t: 'White matter is a little **darker** than grey matter.', p: 'White matter holds more fat. The difference is small. When it disappears, think of a stroke or swelling.', m: [['o', 40, 55, 6, 'White matter']]},
  {v: 'L:trauma/ct/ct434/brain/16', t: 'Fresh **blood** is bright, between brain and bone.', p: 'This white lens on the patient\'s right is a fresh bleed after an injury.', m: [['edh', 'Fresh blood']]},
  {ask: 'Fresh blood on a CT without contrast is', v: 'L:trauma/ct/ct434/brain/16', o: ['Brighter than brain', 'Darker than brain', 'Black like air', 'The same as brain fluid'], a: 'Brighter than brain', w: 'It gets darker week by week. After about one to three weeks it can look just like brain.'},
]},
{h: 'The windows', s: [
  {v: ['L:trauma/ct/ct137/brain/14', 'L:trauma/ct/ct137/blood/14', 'L:trauma/ct/ct137/bone/14'], names: ['Brain', 'Blood', 'Bone'], t: 'One scan, three ways to look: **windows**.', p: 'A window only changes which greys you can see. It is the same scan. Look at all three every time.'},
  {v: 'L:trauma/ct/ct137/bone/14', t: 'The **bone window** shows a fracture.', p: 'The brain disappears and the skull becomes sharp. The dark line in the front is a break.', m: [['>', 35, 11.5, 'Fracture', 120]], z: [40, 25, 1.7]},
  {v: 'L:trauma/ct/ct137/blood/10', t: 'The **blood window** separates blood from bone.', p: 'A thin bleed along the skull can hide in the brain window.', m: [['edh', 'Small bleed']]},
  {ask: 'You look for a thin bleed along the skull. Which window helps most?', o: ['Blood window', 'Bone window', 'Only the brain window', 'None, CT cannot show it'], a: 'Blood window', w: 'It is wider, so bone and clot no longer look equally white.'},
]},
{h: 'Walk up through the head', s: [
  {v: 'L:trauma/ct/ct47/brain/3', t: 'Low: eyes, nose, and the back of the brain.', p: 'The **cerebellum** fills the back. The **temporal lobes** lie at the sides.', m: [['>', 33, 66, 'Cerebellum', 200], ['>', 30, 41, 'Temporal lobe', 160], ['>', 62, 17, 'Eye', 30]]},
  {t: 'The small black holes beside the ear are the **mastoid air cells**.', p: 'If they are grey, they hold fluid or blood. Think of infection or a skull base fracture.', m: [['o', 78, 59, 6, 'Mastoid air cells']]},
  {v: 'L:trauma/ct/ct47/brain/5', t: 'The **pons** and the **fourth ventricle** behind it.', p: 'The fourth ventricle should be in the middle.', m: [['o', 50, 56, 9, 'Pons'], ['>', 50, 63.5, 'Fourth ventricle', 300]]},
  {v: 'L:trauma/ct/ct47/brain/7', t: 'The dark star is the **suprasellar cistern**.', p: 'It is fluid above the pituitary. Learn this star. If it is gone, the brain is swelling. If it is white, it is full of blood.', m: [['o', 50, 43, 11, 'Suprasellar cistern']]},
  {t: 'Behind the star sits the **midbrain**.', p: 'Dark fluid should go all the way around it.', m: [['o', 51.5, 55, 11, 'Midbrain']]},
  {ask: 'Tap the **suprasellar cistern** on another normal scan.', v: 'L:trauma/ct/ct99/brain/6', hit: [['o', 49, 42, 12]], m: [['o', 49, 42, 11, 'Suprasellar cistern']], w: 'The dark star in the middle, in front of the brainstem.', hint: 'Look for a dark star in the middle of the picture.'},
  {v: 'L:trauma/ct/ct47/brain/9', t: 'The **Sylvian fissure** lies at each side.', p: 'The middle cerebral artery runs in it. Compare both sides.', m: [['>', 31, 43, 'Sylvian fissure', 170], ['>', 69, 42, 'Sylvian fissure', 10]]},
  {v: 'L:trauma/ct/ct47/brain/11', t: 'The **lateral ventricles**: front horns and back horns.', p: 'Left and right should match. Between them you see the thin third ventricle.', m: [['o', 42.5, 38, 5.5, ''], ['o', 53.5, 37, 5.5, 'Front horns'], ['>', 48.5, 54, 'Third ventricle', 200]]},
  {v: 'L:trauma/ct/ct47/brain/20', t: 'At the top you see the **sulci**, the grooves.', p: 'They should be dark and reach the skull all the way around. If one side has lost them, ask why.', m: [['>', 31, 60, 'Sulcus', 180], ['>', 64, 51, 'Sulcus', 0]]},
]},
{h: 'White, but normal', s: [
  {v: 'L:trauma/ct/ct47/brain/11', t: 'Two white dots in the back horns are **calcium**.', p: 'They sit in the choroid plexus, which makes the fluid. Many healthy adults have them. They are equal on both sides.', m: [['o', 37.3, 63.6, 3, ''], ['o', 59.3, 63.6, 3, 'Calcium, normal']]},
  {v: 'L:trauma/ct/ct47/brain/20', t: 'The thin white line in the middle is the **falx**.', p: 'It is a fold of the dura between the two halves. It should be thin and straight.', m: [['>', 46.5, 38, 'Falx', 120]]},
  {ask: 'This is a normal scan. Tap the **calcium** in the choroid plexus.', v: 'L:trauma/ct/ct99/brain/12', hit: [['o', 36.5, 60, 4], ['o', 60, 58.5, 4]], m: [['o', 36.5, 60, 3.5, ''], ['o', 60, 58.5, 3.5, 'Calcium']], w: 'White, small, in the ventricles and on both sides.', hint: 'Look at the back part of the ventricles, on both sides.'},
]},
{h: 'The five checks', s: [
  {v: 'L:trauma/ct/ct378/brain/8', t: '1. **Blood.** Is anything white that should not be?', p: 'Here the star is not dark. It is filled with blood. This is a subarachnoid haemorrhage.', m: [['o', 48, 45, 17, 'Blood in the cisterns']]},
  {v: 'L:trauma/ct/ct61/brain/8', t: '2. **Cisterns.** Is there dark fluid around the midbrain?', p: 'Here it is almost gone. The brain is being pressed down. This is an emergency.', m: [['o', 46, 54, 14, 'No open cistern']]},
  {v: 'L:trauma/ct/ct61/brain/15', t: '3. **Brain.** Is the midline straight?', p: 'Here the brain is pushed across to the other side. The dashed line is where the midline should be.', m: [['l', 42, 17, 56, 92, 'Should be here'], ['>', 17, 50, 'Blood', 180]]},
  {t: '4. **Ventricles.** Are they equal, in place, not too big?', p: 'One is pressed flat here. The other one is stretched, because its way out is blocked.', m: [['o', 63, 50, 13, 'Stretched ventricle']]},
  {v: 'L:trauma/ct/ct28/bone/7', t: '5. **Bone.** Look at the skull in the bone window.', p: 'Here there is a step in the bone on the patient\'s left.', m: [['o', 78, 35, 6, 'Fracture']]},
  {t: 'Blood, cisterns, brain, ventricles, bone.', p: 'Memory help: **Blood Can Be Very Bad**. Say it each time, in the same order.', v: 'L:trauma/ct/ct47/brain/7'},
  {ask: 'Which scan is **not** normal?', v: ['L:trauma/ct/ct47/brain/13', 'L:trauma/ct/ct86/brain/17'], pick: 1, w: 'On one side the grooves are gone and a grey band lies along the skull. It is a subdural bleed that is nearly as grey as the brain.', hint: 'Compare the left and the right side of each brain.'},
  {v: 'L:trauma/ct/ct86/brain/17', t: 'This is the trap of the **older bleed**.', p: 'It is not white any more. You find it because the grooves are missing on one side only.', m: [['>', 17, 42, 'Grey band of blood', 190], ['o', 72, 50, 11, 'Normal grooves']]},
]}]});
