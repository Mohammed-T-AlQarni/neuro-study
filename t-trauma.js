/* Tutorial: head injury on CT, and the pressure monitor. After the CT basics. Format: see tut.js. Sources: docs/TUT_SOURCES.md */
TUT.add('trauma', {n: 'Head injury', d: 'Lens, crescent, blood in the grooves, bruised brain, shift, and the pressure monitor.', ch: [
{h: 'Lens or crescent', s: [
  {v: 'L:trauma/ct/ct434/brain/16', t: 'A **lens**: epidural haematoma.', p: 'It bulges inwards. The blood lies between bone and dura, and the dura holds it in place. Often an artery is torn under a fracture.', m: [['edh', 'Epidural']]},
  {t: 'The story to remember: awake at first, then worse.', p: 'This is the **lucid interval**. Not every patient has it. An operation in time saves the patient.'},
  {v: 'L:trauma/ct/ct61/brain/15', t: 'A **crescent**: subdural haematoma.', p: 'It follows the brain from front to back, because nothing stops it there. Veins are torn. The brain itself is often hurt too.', m: [['>', 17, 50, 'Subdural', 180]]},
  {ask: 'Which one is the **epidural**? Tap it.', v: ['L:trauma/ct/ct61/brain/15', 'L:trauma/ct/ct434/brain/15'], pick: 1, w: 'A short lens that bulges inwards. The other one is a long crescent.', hint: 'Epidural is a lens.'},
  {v: 'L:trauma/ct/ct155/brain/14', t: 'A **dark** crescent is old blood.', p: 'This is a chronic subdural. Typical: an older person, a small fall weeks ago, now slow or confused.', m: [['>', 79, 33, 'Old blood', 20]]},
  {ask: 'White, grey or dark: which subdural is the **freshest**?', v: 'L:trauma/ct/ct86/brain/17', o: ['White', 'Grey', 'Dark', 'The colour says nothing'], a: 'White', w: 'Days: white. About one to three weeks: grey like brain. Later: dark.'},
]},
{h: 'Blood in and around the brain', s: [
  {v: 'L:trauma/ct/ct378/brain/8', t: 'Blood in the cisterns and grooves: **subarachnoid**.', p: 'Injury is the most common cause of it.', m: [['o', 48, 45, 17, 'Subarachnoid blood']]},
  {v: 'f:tb-contusion', t: 'A bruise of the brain itself: **contusion**.', p: 'Spots of blood with a dark edge of swelling. Usual places: the front and the tip of the temporal lobe, where the brain hits rough bone.', m: []},
  {t: 'A contusion can grow in the first day.', p: 'If the patient gets worse, scan again.'},
  {v: 'f:tb-dai-swi', t: 'The CT looks fine, but the patient does not wake up.', p: 'Think of torn nerve fibres: **diffuse axonal injury**. On SWI you see many small black dots.', m: []},
]},
{h: 'Is the brain being pushed?', s: [
  {v: 'L:trauma/ct/ct61/brain/15', t: 'Measure the **midline shift**.', p: 'The dashed line is where the midline should be. More than 5 mm is serious.', m: [['l', 42, 17, 56, 92, 'Should be here'], ['>', 57, 52, 'Really here', 20]]},
  {v: 'L:trauma/ct/ct61/brain/8', t: 'Look for the cisterns. Here they are closed.', p: 'The temporal lobe is pressed against the midbrain. At the bedside the **pupil gets wide** on that side.', m: [['o', 46, 54, 14, 'Closed']]},
  {ask: 'Which scan shows dangerous **pressure**? Tap it.', v: ['L:trauma/ct/ct99/brain/12', 'L:trauma/ct/ct61/brain/16'], pick: 1, w: 'Large clot, squeezed ventricle and shift.', hint: 'Look at the midline.'},
]},
{h: 'Bone', s: [
  {v: 'L:trauma/ct/ct28/bone/7', t: 'Always open the **bone window**.', p: 'Here is a step in the skull on the left.', m: [['o', 78, 35, 6, 'Fracture']]},
  {t: 'A suture is not a fracture.', p: 'Sutures are zigzag and the same on both sides. A fracture is a straight dark line, and the skin over it is often swollen.'},
]},
{h: 'The pressure monitor', s: [
  {v: 'tr:trauma/icp/normal', t: 'A thin sensor in the brain shows the **pressure**.', p: 'ICP means intracranial pressure. In an adult it is normally below about 15 mmHg. This is a real patient in intensive care.'},
  {t: 'Above **22 mmHg** for some minutes: treat.', p: 'This is the limit in the Brain Trauma Foundation guideline.'},
  {t: 'The brain needs a pressure difference to get blood.', p: '**CPP = MAP minus ICP**. MAP is the mean arterial pressure. The usual target is 60 to 70 mmHg.'},
  {ask: 'MAP is 80 and ICP is 30. What is the CPP?', o: ['50 mmHg, too low', '110 mmHg, too high', '80 mmHg, good', '30 mmHg, good'], a: '50 mmHg, too low', w: '80 minus 30 is 50. Lower the ICP or raise the blood pressure.'},
]}]});
